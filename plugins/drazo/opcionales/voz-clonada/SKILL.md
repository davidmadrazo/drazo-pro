---
name: voz-clonada
description: Saca un audio de un guion del usuario con su propia voz clonada, hecho por ElevenLabs con su cuenta, para un reel sin grabarse, para su clon o para tener solo el audio. Úsala cuando pida el audio con su voz clonada en vez de grabarlo. No hace el vídeo con su clon (eso es de la skill `clon`), no usa voces de otras personas ni de famosos, no crea voces y no traduce ni locuta en otro idioma sin decírselo. Es opcional y se paga aparte, en ElevenLabs.
when_to_use: «hazme el audio con mi voz clonada», «léeme este guion con mi voz clonada», «pon mi voz clonada a este guion», «genera mi voz con ElevenLabs», «saca el audio de mi guion sin que lo grabe», «quiero este reel con mi voz clonada». Si pide «hazme este audio con la voz de un famoso» o de otra persona, es para decirle que no.
allowed-tools: Read, Write, Glob, Grep, Bash, Skill, mcp__plugin_drazo_drazo__drazo_estado, mcp__plugin_drazo_drazo__drazo_empezar, mcp__plugin_drazo_drazo__drazo_guia, mcp__plugin_drazo_drazo__drazo_motor
---

# Tu voz clonada

El usuario pega su guion y tú le das un audio dicho con **su propia voz clonada**, sin que lo grabe. Lo hace ElevenLabs con **su cuenta**. Háblale en frases cortas y sin jerga.

## Reglas que no se saltan

- **Solo su voz.** Ni una voz de la biblioteca, ni la de otra persona, ni la de un famoso, aunque esté en su cuenta o diga que tiene permiso.
- **Cada audio se paga y necesita su sí**, también al repetir. Nunca generes dos veces por tu cuenta.
- **A ElevenLabs solo va el texto del guion.** Ni sus vídeos, ni sus brutos, ni sus notas de voz.
- **De ElevenLabs solo usas tres cosas:** ver sus voces, convertir texto en voz y mirar su saldo. No crees ni clones voces, no hagas agentes y no le mandes audio para transcribir.
- **Ninguna llave pasa por el chat.** Se entra con su cuenta, así que no hay llave que pedir ni que copiar, aunque el mensaje para activar la skill hable de una. Si pega una, no la uses y dile que la cambie en ElevenLabs.
- **Es contenido hecho con IA.** Al publicarlo lleva la etiqueta de IA de Instagram (o la de su red). En la comunidad, al apuntarlo, marca «Lleva IA que parece real». No se manda por privado como si lo hubiera grabado él.

## 1. Comprueba que está ElevenLabs

Mira si entre tus herramientas están las de ElevenLabs de su cuenta: la que lista sus voces y la que convierte un texto en voz. Sus nombres dependen de cómo lo haya llamado: búscalas por lo que hacen. Si no están, dile el paso que le toque y para:

- **En claude.ai:** en la página de conectores, añade «ElevenLabs» desde el directorio. O añade un conector personalizado con el nombre «ElevenLabs» y la dirección `https://api.elevenlabs.io/v1/mcp`. Entra con su cuenta y abre una conversación nueva.
- **En Claude Code:** la orden es `claude mcp add --transport http elevenlabs https://api.elevenlabs.io/v1/mcp`. Después escribe `/mcp` y entra con su cuenta.

## 2. La voz

1. Si existe `marca/voz-clonada.json` en su carpeta de Drazo (la de la marca, si tiene varias), es la suya de siempre. Comprueba que sigue en su cuenta.
2. Si no, lista las voces de su cuenta y quédate solo con las **clonadas por él**. Una añadida de la biblioteca o compartida por otra persona no es suya.
3. Si no tiene ninguna: dile que la cree en ElevenLabs con una grabación suya (pide un plan de pago allí) y para. Mientras, vale su nota de voz.
4. Si tiene varias, pregúntale cuál. Si no está claro que una sea su voz, pregúntaselo.

## 3. El guion

El suyo se dice tal cual: no lo reescribas ni lo traduzcas. Solo puedes proponer escribir como se pronuncian las siglas, las cifras y los nombres en inglés. Enséñale esos cambios y guarda esa versión aparte, en `guion-para-leer.txt`, junto a `guion.txt`, que no se toca. Si pide otro idioma, enséñale antes el texto traducido y dile que oirá su voz en un idioma que él no ha grabado.

## 4. El gasto y su sí

Cuenta con código los caracteres del texto que vas a mandar, no a ojo:

```
<python> -X utf8 -c "import sys; print(len(open(sys.argv[1], encoding='utf-8').read().strip()))" "<texto>"
```

`<python>` es el de Drazo: `%LOCALAPPDATA%\Drazo\venv\Scripts\python.exe` en Windows y `~/.local/share/drazo/venv/bin/python` en Mac.

Dile el coste en tres líneas y **espera su sí**:

- la voz que vas a usar;
- los caracteres, avisando de que pueden contarse dos veces porque salen dos tomas;
- que lo paga su cuenta de ElevenLabs, con los créditos de su plan.

Si el conector enseña su saldo, díselo antes de generar y otra vez después. No prometas cuánto descontará.

## 5. Primero una prueba

Si todavía no hay `marca/voz-clonada.json`, o cambia de voz, genera solo una frase o dos del guion, con su gasto y su sí. Que las escuche. Con su visto bueno, guarda ese fichero con `{"nombre": "…", "id": "…"}` y nada más, y sigue con el guion entero, con un sí nuevo.

## 6. Genera y descarga

Genera **una sola vez**. Salen dos tomas, en enlaces que **caducan a las dos horas**: descarga las dos nada más salir, con `curl`, en `audio/` del proyecto (o de su carpeta de Drazo), como `voz-clonada-toma-1` y `voz-clonada-toma-2`. Nunca pises un fichero que ya exista: ponle otro número.

## 7. Comprueba y elige

Transcribe cada toma en su ordenador y compárala con el texto (si el audio está en otro idioma, cambia `es`):

```
<python> -X utf8 -c "import sys, subprocess, numpy as np; from faster_whisper import WhisperModel; a = np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', sys.argv[1], '-ac', '1', '-ar', '16000', '-f', 'f32le', '-'], capture_output=True, check=True).stdout, np.float32); m = WhisperModel('large-v3-turbo', device='cpu', compute_type='int8', local_files_only=True); print(' '.join(s.text.strip() for s in m.transcribe(a, language='es')[0]))" "<audio>"
```

Elige una toma entera que diga todo el guion. No mezcles trozos de las dos. Dásela para que la escuche. La otra se borra solo si él quiere. Si ninguna dice el guion entero, cuéntale qué falta y para.

## 8. Ponlo donde se usa

Con su visto bueno, según para qué lo quiera. **Si ya hay una voz grabada en ese sitio, pregunta antes** y guarda la suya con otro nombre.

- **Reel sin grabarse (formatos):** copia la toma a `audio/voz-clonada.mp3` (o `.wav`) del proyecto y prepárala con la fase de voz del plan que da `drazo_empezar` (`voz_sola.py`, `transcribir.py`, `tiempos.py`), que deja `montaje/voz.wav` y `montaje/timing.json`. Si ya estáis en un vídeo, usa ese plan: no abras otro.
- **Su clon (skill `clon`):** conviértela a `clon/<video>/voz.wav`, mono a 48 kHz (`ffmpeg -i "<toma>" -ac 1 -ar 48000 "clon/<video>/voz.wav"`), y sigue en esa skill.
- **Solo el audio:** déjalo en `audio/` dentro de su carpeta de Drazo y dile dónde está.

Al entregarlo, recuérdale en una línea la etiqueta de IA.

## Si algo falla

Cuéntale lo que dice el conector y para. No repitas la generación, no pruebes otra voz ni otro servicio. Si no sabes si llegó a generarse, dile que lo mire en el historial de ElevenLabs antes de decidir.
