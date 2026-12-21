---
name: formato-siluetas
description: Drazo Editor, formato «siluetas al atardecer». Un reel sin grabarse que cuenta una curiosidad o un dato que sorprende de su nicho o de su ciudad con ilustración vectorial: cielos en degradado de la tarde a la noche, un sol grande que se pone en el agua, siluetas negras de edificios, ciudades, personas e interiores, diagramas sencillos y cifras en píldoras oscuras. Subtítulo arriba en dos líneas con la palabra clave enmarcada. Solo su voz, sin personaje ni música. Monta en su ordenador con el motor reel-silueta. Va antes que las skills de HyperFrames.
when_to_use: «hazme un reel de curiosidades de mi ciudad», «cuéntalo con siluetas», «un dato curioso con dibujos al atardecer», «el estilo de las siluetas», «¿sabías que…? sin grabarme», «explica esta cifra con un dibujo», «un reel de datos con el sol poniéndose», «con edificios en silueta y el cielo de colores».
allowed-tools: mcp__plugin_drazo_drazo__drazo_estado mcp__plugin_drazo_drazo__drazo_empezar mcp__plugin_drazo_drazo__drazo_guia mcp__plugin_drazo_drazo__drazo_motor
---

# Formato de siluetas al atardecer

Un reel sin grabarse: el usuario graba solo el audio de su guion y tú montas el vídeo en su ordenador con el motor
`reel-silueta`. El método está en el plan que devuelve `drazo_empezar` (apartado 6.5, «Siluetas al atardecer») y en el
uso del motor: léelos al instalarlo y síguelos; lo de aquí es el orden.

## Reglas que no se saltan

- **No lleva su personaje:** las personas son siluetas. No pidas el motor `personaje` ni uses ninguna foto.
- **Las cifras son suyas y ciertas.** Si una no sale de su voz o de sus datos, no va.
- **Sin música ni efectos de sonido** salvo que los pida: el formato es su voz sola.
- Nada sale de su ordenador: ni el audio, ni la transcripción, ni el reel.
- Al usuario se le enseñan los nombres y lo que se ve de las escenas, nunca los ids internos.
- Los cambios se hacen en `reel.json` y se vuelve a montar; el MP4 no se edita. Un render cada vez.

## 1. Empieza

1. Llama a `drazo_estado`, como siempre (licencia, onboarding y marca). Si trae `antes_de_nada`, eso primero.
2. Llama a `drazo_empezar` con `formato` «sin_grabar» y sigue su plan para la voz, las fases y las reglas.
3. Pide los motores con `drazo_motor` y el `proyecto_id` del reel: `reel-silueta`, `hyperframes-base`, `transcribir`,
   `tiempos`, `master` y `revision`. Ejecuta cada comando tal cual.

## 2. El guion y la voz

1. **El guion** lo escribe Drazo Studio: una curiosidad o un dato de su nicho o su ciudad, una frase por línea y
   `*palabra*` en la clave (como mucho una de cada seis).
2. **La voz**: su audio original, preparado con `voz_sola.py`, transcrito y con `montaje/timing.json` (fase 1 del plan).

## 3. El reel

1. **El plano a plano**: `node motores/reel-silueta/montar.mjs catalogo` y escribe `reel.json` con
   `"estilo": "silueta"`, un plano por idea, atado a palabras. Cada cosa que dice la frase pasa en su palabra: el sol se
   pone, la ciudad aparece, se encienden las luces, la cámara sube, el ascensor cuenta, la línea llega al horizonte, el
   reloj gira, la cifra entra en su píldora. La fachada que corre es el golpe entre bloques.
2. **Montaje y puertas**: `node motores/reel-silueta/montar.mjs`, `node motores/reel-silueta/comprobar.mjs` en verde y,
   en `composicion/`, `node build.mjs` y `node hf.mjs check` con 0 errores. Haz una foto de cada plano con
   `node hf.mjs snapshot --at …` y **míralas tú** antes de renderizar.
3. **Render y voz**: `node hf.mjs render`, su voz masterizada a -14 LUFS pegada al MP4 y `comprobar.mjs --video` en
   verde. Mira la hoja de fotogramas y enséñale el reel.
