"""Limpia tu nota de voz para tu clon: de la grabación con tomas falsas a un WAV con una toma por frase.

  python -X utf8 limpiar-voz.py <grabacion> <guion.txt> <salida.wav> [--hueco 0.4] [--forzar]

<guion.txt> lleva una frase por línea, como la dices. Todo ocurre en este ordenador, sin ninguna API.
1. Transcribe en local (faster-whisper, el modelo large-v3-turbo que ya instala Drazo, en español: language="es") con tiempos por palabra.
2. Para cada frase busca dónde la dices y se queda con la última toma que la cubre bien.
3. Corta midiendo la onda y une las frases con un hueco parejo.
4. Limpia: paso alto, ruido de fondo suave y -16 LUFS. Exporta en mono a 48 kHz.
Deja <salida>.json con cada frase y su toma. Si no encuentra alguna frase, sale con error y sin dar la voz por buena
(--forzar la deja pasar); avisa también de las que dijiste más de una vez.

No quita un arranque en falso dentro de una frase: escucha el WAV o retranscríbelo antes de usarlo.
"""
import argparse
import difflib
import json
import re
import subprocess
import sys
import unicodedata
from pathlib import Path

import numpy as np
import soundfile as sf

VOCABULARIO = "Claude, Drazo, HeyGen, Instagram."
# Whisper escribe unas veces «10» y otras «diez»: las cifras se comparan como palabras.
CIFRAS = {"0": "cero", "1": "uno", "2": "dos", "3": "tres", "4": "cuatro", "5": "cinco", "6": "seis", "7": "siete",
          "8": "ocho", "9": "nueve", "10": "diez", "20": "veinte", "30": "treinta", "50": "cincuenta", "100": "cien",
          "1000": "mil"}


def norm(t):
    t = unicodedata.normalize("NFD", t.lower())
    t = "".join(c for c in t if unicodedata.category(c) != "Mn")
    t = re.sub(r"\d+", lambda m: f" {CIFRAS.get(m.group(), m.group())} ", t)
    return re.sub(r"[^a-z0-9 ]+", " ", t).split()


def ejecutar(orden):
    try:
        subprocess.run(orden, check=True, capture_output=True)
    except FileNotFoundError:
        salir(f"no encuentro {orden[0]}: pasa el doctor de Drazo (drazo-doctor).")
    except subprocess.CalledProcessError as e:
        salir(f"{orden[0]} falló: {e.stderr.decode('utf-8', 'replace').strip().splitlines()[-1:] or ['sin detalle']}"[:300])


def decodificar(entrada, destino, sr):
    ejecutar(["ffmpeg", "-v", "error", "-y", "-i", str(entrada), "-ac", "1", "-ar", str(sr), "-c:a", "pcm_f32le",
              str(destino)])
    x, _ = sf.read(str(destino), dtype="float32")
    return x


def salir(mensaje):
    sys.exit(f"Error: {mensaje}")


def palabras(audio16):
    try:
        from faster_whisper import WhisperModel
    except ImportError:
        salir("falta faster-whisper: usa el Python de Drazo o pasa el doctor (drazo-doctor).")
    try:
        m = WhisperModel("large-v3-turbo", device="cpu", compute_type="int8", local_files_only=True)
    except Exception:
        salir("no está el modelo de transcripción de Drazo en este ordenador: pasa el doctor (drazo-doctor).")
    segs, _ = m.transcribe(audio16, language="es", word_timestamps=True, vad_filter=False, beam_size=5,
                           initial_prompt=VOCABULARIO)
    out = []
    for s in segs:
        for w in s.words or []:
            for n in norm(w.word):
                out.append({"w": n, "start": w.start, "end": w.end, "texto": w.word})
    return out


def buscar_tomas(frase, ws):
    """Ventanas de la transcripción que se parecen a la frase; devuelve (inicio, fin, parecido) de cada toma buena."""
    objetivo = norm(frase)
    n = len(objetivo)
    tomas = []
    for i in range(len(ws)):
        for largo in (n - 1, n, n + 1, n + 2):
            j = i + largo
            if largo < 1 or j > len(ws):
                continue
            trozo = [x["w"] for x in ws[i:j]]
            r = difflib.SequenceMatcher(None, objetivo, trozo).ratio()
            if r >= 0.72:
                tomas.append((i, j, r))
    # Se queda con la mejor de cada zona y, entre zonas, la última (la última toma buena es la que vale).
    zonas = []
    for t in sorted(tomas, key=lambda t: (t[0], -t[2])):
        if zonas and t[0] < zonas[-1][1]:
            if t[2] > zonas[-1][2]:
                zonas[-1] = t
            continue
        zonas.append(t)
    return zonas


def nivel_db(x, sr, t, ancho=0.01):
    a = int(t * sr)
    trozo = x[max(0, a):max(0, a) + int(ancho * sr)]
    return 20 * np.log10(np.sqrt(np.mean(trozo ** 2)) + 1e-9) if len(trozo) else -120.0


def arranque(x, sr, w_ini):
    """Primer instante con voz (por encima de -35 dB, para dejar fuera la respiración) cerca de donde Whisper la
    pone, con 30 ms de margen."""
    t = w_ini - 0.20
    while t < w_ini + 0.08:
        if nivel_db(x, sr, t) > -35:
            return max(0.0, t - 0.03)
        t += 0.005
    return max(0.0, w_ini - 0.03)


def final(x, sr, w_fin):
    """Último instante con voz (por encima de -40 dB) cerca del final que da Whisper, con 70 ms de cola."""
    t = w_fin + 0.30
    while t > w_fin - 0.08:
        if nivel_db(x, sr, t) > -40:
            return t + 0.07
        t -= 0.005
    return w_fin + 0.07


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("grabacion")
    ap.add_argument("guion")
    ap.add_argument("salida")
    ap.add_argument("--hueco", type=float, default=0.4)
    ap.add_argument("--forzar", action="store_true", help="seguir aunque falte alguna frase")
    a = ap.parse_args()
    grabacion, guion, salida = Path(a.grabacion), Path(a.guion), Path(a.salida)
    if not grabacion.is_file():
        salir(f"no existe la grabación: {grabacion}")
    if not guion.is_file():
        salir(f"no existe el guion: {guion}")
    if not 0 <= a.hueco <= 2:
        salir("--hueco tiene que estar entre 0 y 2 segundos.")
    frases = [l.strip() for l in guion.read_text(encoding="utf-8").splitlines() if l.strip()]
    if not frases:
        salir("el guion está vacío: una frase por línea.")
    trabajo = salida.with_suffix("")
    trabajo.mkdir(parents=True, exist_ok=True)

    x16 = decodificar(grabacion, trabajo / "voz16.wav", 16000)
    x48 = decodificar(grabacion, trabajo / "voz48.wav", 48000)
    est = grabacion.stat()
    clave = f"{est.st_size}-{est.st_mtime_ns}"
    cache = trabajo / "transcripcion.json"
    ws = None
    if cache.exists():
        try:
            guardada = json.loads(cache.read_text(encoding="utf-8"))
            if isinstance(guardada, dict) and guardada.get("clave") == clave:
                ws = guardada["palabras"]
        except (ValueError, KeyError):
            ws = None
    if ws is None:
        ws = palabras(x16)
        cache.write_text(json.dumps({"clave": clave, "palabras": ws}, ensure_ascii=False), encoding="utf-8")

    sr = 48000
    elegidas, faltan = [], []
    for k, frase in enumerate(frases, 1):
        zonas = buscar_tomas(frase, ws)
        if not zonas:
            faltan.append(k)
            continue
        i, j, r = zonas[-1]
        w_ini, w_fin = ws[i]["start"], ws[j - 1]["end"]
        elegidas.append({"n": k, "frase": frase, "tomas": len(zonas), "parecido": round(r, 2),
                         "oido": " ".join(x["texto"].strip() for x in ws[i:j]), "w_ini": w_ini, "w_fin": w_fin,
                         "desde": round(arranque(x48, sr, w_ini), 3), "hasta": round(final(x48, sr, w_fin), 3)})
    if not elegidas:
        salir("no encuentro ninguna frase del guion en la grabación: ¿es la nota de este guion?")
    if faltan:
        print("FALTAN frases (no las encuentro en la grabación):", faltan, file=sys.stderr)
        if not a.forzar:
            salir("faltan frases del guion en la nota de voz: pídele esas frases otra vez (o usa --forzar).")

    # Frases dichas de corrido (menos de 0,30 s entre una y otra en la grabación) van en un solo bloque, como las
    # dijo: cortarlas y meter un hueco artificial las solapaba o les cambiaba el ritmo.
    bloques = []
    for e in elegidas:
        if bloques and 0 <= e["w_ini"] - bloques[-1][-1]["w_fin"] < 0.30:
            bloques[-1].append(e)
        else:
            bloques.append([e])
    hueco = np.zeros(int(a.hueco * sr), dtype="float32")
    piezas, pos = [], 0
    for b in bloques:
        ini, fin = b[0]["desde"], b[-1]["hasta"]
        trozo = x48[int(ini * sr):int(fin * sr)].copy()
        f = min(int(0.008 * sr), len(trozo) // 4)
        if f:
            trozo[:f] *= np.linspace(0, 1, f)
            trozo[-f:] *= np.linspace(1, 0, f)
        for e in b:
            e["en_final"] = round((pos + (max(e["desde"], ini) - ini) * sr) / sr, 3)
        piezas += [trozo, hueco]
        pos += len(trozo) + len(hueco)
    unida = np.concatenate(piezas[:-1]) if piezas else np.zeros(1, dtype="float32")
    crudo = trabajo / "unida.wav"
    sf.write(str(crudo), unida, sr, subtype="FLOAT")

    filtros = ["highpass=f=80", "afftdn=nr=10:nf=-45:tn=1", "loudnorm=I=-16:TP=-1.5:LRA=7"]
    ejecutar(["ffmpeg", "-v", "error", "-y", "-i", str(crudo), "-af", ",".join(filtros), "-ar", "48000", "-ac", "1",
              "-c:a", "pcm_s16le", str(salida)])
    dur = sf.info(str(salida)).duration
    informe = {"grabacion": str(grabacion), "salida": str(salida), "duracion_s": round(dur, 2),
               "hueco_s": a.hueco, "faltan": faltan, "frases": elegidas}
    salida.with_suffix(".json").write_text(json.dumps(informe, ensure_ascii=False, indent=1), encoding="utf-8")
    print(f"{'OK' if not faltan else 'INCOMPLETO'} {salida} · {dur:.2f} s · {len(elegidas)}/{len(frases)} frases")
    for e in elegidas:
        if e["parecido"] < 0.85 or e["tomas"] > 1:
            print(f"  frase {e['n']}: {e['tomas']} tomas, parecido {e['parecido']} · oído: {e['oido']}")


if __name__ == "__main__":
    try:
        main()
    except FileNotFoundError as e:
        salir(f"no encuentro {e.filename or e}.")
    except subprocess.CalledProcessError as e:
        salir(f"falló {e.cmd[0] if e.cmd else 'una orden'}.")
