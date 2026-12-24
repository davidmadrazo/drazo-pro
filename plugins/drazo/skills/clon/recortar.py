"""Deja el MP4 de HeyGen listo para editar.

HeyGen mete unos 0,8 s de clon callado antes de la voz y otros tantos al final, así que su MP4 dura más que el
audio subido y no va sincronizado desde el 0. Esto mide por correlación dónde empieza la voz, recorta el vídeo
desde ese fotograma a la duración exacta de la voz y le pone como audio el WAV original.

Uso: python -X utf8 recortar.py <mp4 de HeyGen> <voz subida> <salida.mp4>
"""
import os
import subprocess
import sys
from fractions import Fraction

import numpy as np

SR = 16000


def leer(ruta, segundos):
    crudo = subprocess.run(["ffmpeg", "-v", "error", "-i", ruta, "-t", str(segundos), "-ac", "1", "-ar", str(SR),
                            "-f", "f32le", "-"], capture_output=True, check=True).stdout
    return np.frombuffer(crudo, dtype=np.float32)


def sonda(ruta, campos, flujo=None):
    args = ["ffprobe", "-v", "error", "-show_entries", campos, "-of", "csv=p=0"]
    if flujo:
        args += ["-select_streams", flujo]
    return subprocess.run(args + [ruta], capture_output=True, text=True, check=True).stdout.strip()


def inicio_voz(video, voz):
    a, b = leer(video, 20), leer(voz, 12)
    n = 1 << int(np.ceil(np.log2(len(a) + len(b))))
    c = np.fft.irfft(np.fft.rfft(a, n) * np.conj(np.fft.rfft(b, n)), n)[:len(a)]
    lag = int(np.argmax(c))
    return lag / SR, c[lag] / (np.linalg.norm(a) * np.linalg.norm(b) + 1e-9)


def salir(mensaje):
    sys.exit(f"Error: {mensaje}")


def principal():
    if len(sys.argv) != 4:
        salir("uso: recortar.py <mp4 de HeyGen> <voz subida> <salida.mp4>")
    video, voz, salida = sys.argv[1:4]
    for ruta, que in ((video, "el vídeo de HeyGen"), (voz, "la voz subida")):
        if not os.path.isfile(ruta):
            salir(f"no existe {que}: {ruta}")
    if os.path.abspath(salida) in (os.path.abspath(video), os.path.abspath(voz)):
        salir("la salida no puede ser el vídeo de entrada ni la voz: usa otro nombre.")
    fps = Fraction(sonda(video, "stream=r_frame_rate", "v:0"))
    inicio, parecido = inicio_voz(video, voz)
    if parecido < 0.3:
        sys.exit(f"La voz no se encuentra en el vídeo (parecido {parecido:.2f}): ¿es el audio que se subió?")
    cuadro = round(inicio * fps)
    cuadros = round(float(sonda(voz, "format=duration")) * fps)
    desde, dura = cuadro / fps, cuadros / fps
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-ss", f"{float(desde):.6f}", "-i", video, "-i", voz,
                    "-map", "0:v:0", "-map", "1:a:0", "-frames:v", str(cuadros), "-t", f"{float(dura):.6f}",
                    "-c:v", "libx264", "-preset", "medium", "-crf", "14", "-pix_fmt", "yuv420p",
                    "-c:a", "aac", "-b:a", "256k", "-movflags", "+faststart", salida], check=True)
    print(f"La voz empieza en {inicio:.3f} s (cuadro {cuadro}, parecido {parecido:.2f}). "
          f"{salida}: {cuadros} cuadros, {float(dura):.2f} s a {float(fps):g} fps, "
          f"{sonda(salida, 'stream=width,height', 'v:0').replace(',', 'x')}")


if __name__ == "__main__":
    try:
        principal()
    except FileNotFoundError as e:
        salir(f"no encuentro {e.filename or e}: pasa el doctor de Drazo (drazo-doctor).")
    except subprocess.CalledProcessError:
        salir("ffmpeg o ffprobe fallaron: ¿el fichero es un MP4 y un audio válidos?")
