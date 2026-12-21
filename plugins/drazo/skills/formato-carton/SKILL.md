---
name: formato-carton
description: Drazo Editor, formato «mundo de cartón y papel». Un reel sin grabarse que cuenta un truco o un método en pasos en 3D de cartón y papel: un protagonista de cartón con cara de cinta (caja, tubo o brik del color que elija), un secundario de papel según el tema, la mesa con portátil, libreta y boli, la clase con pizarra o la ventana de noche, títulos en papel con cinta, subtítulos en píldora blanca y cierre con «comenta PALABRA». Lo monta el motor reel-carton en su ordenador, sin IA de imágenes. Va antes que las skills de HyperFrames.
when_to_use: «hazme un reel en el mundo de cartón y papel», «un reel de cartón», «como el de la caja de cartón con cara», «estilo cartón», «con personajes de papel», «cuenta mi truco en pasos con muñecos de cartón», «que salga mi app en el portátil del reel de cartón», «hazme el de la caja con el profesor», «cambia el color de la caja», «que el protagonista sea un tubo».
allowed-tools: mcp__plugin_drazo_drazo__drazo_estado mcp__plugin_drazo_drazo__drazo_empezar mcp__plugin_drazo_drazo__drazo_guia mcp__plugin_drazo_drazo__drazo_motor
---

# Mundo de cartón y papel

Es un reel **sin grabarse**: sigue el plan que devuelve `drazo_empezar` (apartado 6.8, «El mundo de cartón y papel») en
todo lo que no diga aquí. El usuario graba solo el audio de su guion; tú montas el reel en su ordenador con el motor
`reel-carton`.

## Reglas que no se saltan

- **Su protagonista es de cartón, no de nadie más.** Forma (caja con solapas, tubo o brik) y color del catálogo. Nunca
  el personaje de otra cuenta: ni su nombre ni su cara. Ninguna foto.
- **Lo que sale en el portátil** es un chat genérico, una lista, preguntas o una captura suya. Nunca el logo ni el
  nombre de un producto que no sea suyo.
- Lo que se dice es lo que se ve: cada cifra del calendario o de la hoja se dice en ese plano y cada recorte entra en
  la palabra que lo nombra.
- Nada de nombres de cuentas, creadores ni personajes de otros. Nada sale del ordenador del usuario.
- Los cambios se hacen en `reel.json` y se vuelve a montar. Un render cada vez.

## 1. Empieza

1. Llama a `drazo_estado` (licencia, onboarding y marca). Si trae `antes_de_nada`, eso primero.
2. Llama a `drazo_empezar` con `formato` «sin_grabar» y sigue su plan. Pide el motor con `drazo_motor` (`reel-carton`,
   que trae también `reel-3d`, `hyperframes-base` y `sonido` si faltan).

## 2. Qué le preguntas (una cosa por mensaje, solo lo que no haya dicho)

1. **El guion**, de Drazo Studio: un gancho con un resultado, el truco en pasos cortos y el cierre «Comenta PALABRA y te
   paso…». Guárdalo en `guion.txt`.
2. **Su protagonista**: forma y color (`colores` del catálogo). Si no sabe, caja azul.
3. **El secundario de papel** que pega con su tema (`papeles`: profesor, profesora, jefa, jefe, entrenador, panadera,
   médica, abogada, cliente). Si su tema no tiene ninguno, el que más se le parezca, y dilo.
4. **Lo que sale en el portátil**: un chat genérico (por defecto), una lista que se marca en rojo y verde, preguntas una
   a una, o una captura suya (`.png` o `.jpg` en la carpeta del reel).

## 3. El reel

1. La voz, como en el plan: `voz_sola.py`, `transcribir.py` y `tiempos.py` hasta `montaje/timing.json`.
2. Lee `motores/reel-carton/catalogo.json` y escribe `reel.json` (el formato exacto está en el `uso` de su
   `motor.json`). Así se reparte un reel de 20 a 30 s:
   - **Gancho** en la clase (`aula`, cámara `frente`): el secundario enseña la hoja con la cifra mala (`ensena`) y la
     cambia por la buena en la palabra del giro (`cambia`); el protagonista, `preocupado` y luego `sorpresa`.
   - Un **vuelo** al `picado` del mismo decorado con la hoja buena en la mesa y el protagonista que salta.
   - **El truco** en la mesa de noche (`mesa`): la libreta abierta, la mano que la empuja o la cierra, tiras de papel
     con palabras que le salen de la boca.
   - **Los pasos numerados**, alternando el estudio (`estudio`, la pantalla grande con lo que pasa en la app: `foto`,
     `voz`, `escucha`, `lista`, `pregunta`, `limpio`, `chat` o `captura`) y la mesa (el calendario con la cifra que se
     dice, el protagonista que reacciona). Entre decorados, corte o `barrido`.
   - **El resultado** en verde (`limpio` con confeti) y de vuelta a la clase con la cifra buena.
   - **El cierre**: el último plano en la clase con `"comentario": "PALABRA"` y `"comentario_en"` en la palabra donde la
     dice. Los acentos de color de los subtítulos van en `acentos`.
3. `node motores/reel-carton/montar.mjs` y `node motores/reel-carton/comprobar.mjs` hasta tener todas las puertas en
   verde. Si dice que algo no está en el catálogo, cámbialo por lo que hay (lo pendiente queda en `faltan.json`).
4. En `composicion/`: `node build.mjs`, `node hf.mjs check` (0 errores) y `node hf.mjs snapshot --at <un segundo por
   plano> --describe false`. **Mira tú los fotogramas**: que se lean el título y los subtítulos, que la hoja y la
   pantalla digan lo que dice la voz y que el protagonista no tape al secundario.
5. Sonido y render como en el plan (los efectos ya están en `audio/cues.json`), `comprobar.mjs --video` y la hoja de
   fotogramas antes de enseñárselo.
