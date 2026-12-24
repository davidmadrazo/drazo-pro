---
name: formato-maniqui
description: Drazo Editor, formato «El maniquí que explica» (F-MQ). Un reel sin grabarse en el que figuras de arcilla color crema, sin cara, cuentan la idea del usuario en un estudio azul marino con luz cálida, suelo que refleja y bocadillos de cristal con iconos; un baño con ducha y mampara para la calma y un escenario con telón y taburete; cuando toca la ciencia, planos macro de dentro del cuerpo (neuronas, cerebro, músculo, capilares, piel, la figura de cristal con sus órganos). Subtítulos de dos en dos trozos abajo y el nombre de su cuenta arriba. Con la voz del usuario grabada con su móvil; se monta en su ordenador con el motor maniqui, sin IA de imágenes ni servicios de pago.
when_to_use: «hazme un vídeo del maniquí», «formato F-MQ», «el de los muñecos de arcilla», «con figuras sin cara que expliquen», «un reel de muñequitos 3D explicando», «estilo maniquí sobre…», o cuando describe una referencia con figuras crema sin cara en un estudio azul y pide hacerla de su tema.
allowed-tools: mcp__plugin_drazo_drazo__drazo_estado mcp__plugin_drazo_drazo__drazo_empezar mcp__plugin_drazo_drazo__drazo_guia mcp__plugin_drazo_drazo__drazo_motor mcp__plugin_drazo_drazo__drazo_marca
---

# El maniquí que explica (F-MQ)

Es un reel sin grabarse: el usuario graba solo el audio de su guion y tú montas el vídeo en este ordenador con el motor
`maniqui` (apartado 6.10, «El maniquí que explica», del plan). Las figuras son las del formato, crema y sin cara.
Es gratis y no cuenta en su plan de vídeos.

## Reglas que no se saltan

- **No se usa su personaje ni se hace ninguna figura a partir de una foto.**
- **Su voz, la de verdad,** y nada que no dijo. Nunca una voz sintética. Única excepción: su propia voz clonada,
  solo si él la pide y tiene activada la skill opcional `voz-clonada`. Ni cifras ni datos inventados en los
  bocadillos.
- El nombre de arriba es el de su marca (`cuenta`), nunca el de otra cuenta.
- Ni su audio ni el reel se suben a ningún servicio. `snapshot` siempre con `--describe false`.
- El MP4 no se edita: se cambia `reel.json` y se renderiza otra versión entera.

## 1. Empieza

1. Llama a `drazo_estado`, como siempre: licencia, onboarding y marca. Si trae `antes_de_nada`, eso primero.
2. Llama a `drazo_empezar` con `formato` «sin_grabar» y sigue su plan (voz, plano a plano, montaje, sonido y render)
   con `drazo_guia` y `drazo_motor`. En el paso del estilo, el estilo ya está elegido: F-MQ. Pide con `drazo_motor` los
   motores `maniqui`, `hyperframes-base`, `transcribir`, `tiempos`, `sonido` y `master`.

## 2. El guion y la voz

1. **El guion** lo trae de Drazo Studio. Este formato funciona con esta forma: una pregunta de gancho, la persona en su
   problema emoción a emoción, el consejo de siempre que le dan, su reacción, el giro (la acción concreta) y lo que
   pasa por dentro del cuerpo o de la cabeza, y un cierre en calma. Si su guion no la tiene, díselo en una línea; no lo
   reescribas tú.
2. **Su audio**: que lo lea despacio, como quien se lo explica a un amigo, con el móvil cerca y sin eco, y te pase el
   original.

## 3. El reel

1. **El plano a plano**: lee `motores/maniqui/metodo.md` y `motores/maniqui/catalogo.json` y escribe `reel.json`: un
   plano por idea, de 1 a 3 s, atado a las palabras; cada emoción con su pose, cada consejo en un bocadillo con su
   icono, la duda con la interrogación roja y la ciencia en macro.
2. **El montaje**: `node motores/maniqui/montar.mjs` y `node motores/maniqui/comprobar.mjs` (todas en verde); en
   `composicion/`, `node build.mjs`, `node hf.mjs check` (0 errores) y `node hf.mjs snapshot --describe false` con un
   instante por plano. **Mira los fotogramas tú** antes de seguir: figura entera donde toca, bocadillo dentro del
   cuadro, subtítulos legibles.
3. **El render**, uno cada vez: `node hf.mjs render --salida renders/v1.mp4`. Pinta en 3D con la tarjeta gráfica: unos
   3 min por cada 30 s de reel en un Mac con chip M, más en un ordenador antiguo. Díselo antes de empezar.
4. **El sonido**: su voz, los efectos que deja el montaje en `audio/cues.json` y, si la quiere, una música suave muy
   baja; después el máster a -14 LUFS.
5. **La revisión**: `node motores/maniqui/comprobar.mjs --video videos/<reel>.mp4`, mira la hoja de fotogramas entera y
   enséñale el reel. Los cambios (un plano, una pose, otro bocadillo) se hacen en `reel.json` y se vuelve a montar: no
   cuentan.
