---
name: formato-fichas
description: Drazo Editor, formato «fichas». Un reel sin grabarse con una lista de apps, herramientas o recursos de su nicho, en serie por partes («parte 1 de 3»): gancho sobre rojo con el título grande, un monigote de gorra azul con su gato, una ficha por app con su móvil, su nombre y piezas que entran con cada palabra, la barra fija de la serie abajo y subtítulos amarillos y naranjas. Lo monta el motor reel-fichas en este ordenador, con su voz y sin servicios de pago. Va antes que las skills de HyperFrames o Tesseract.
when_to_use: «hazme un vídeo de fichas sobre…», «una lista de apps para…», «5 apps que…», «herramientas para mi negocio, en partes», «parte 2 de la serie de apps», «como el del monigote y las fichas», «ponle la barra de la serie», «enséñame la muestra de las fichas».
allowed-tools: mcp__plugin_drazo_drazo__drazo_estado mcp__plugin_drazo_drazo__drazo_empezar mcp__plugin_drazo_drazo__drazo_guia mcp__plugin_drazo_drazo__drazo_motor
---

# Formato de fichas

Es un reel sin grabarse: el usuario graba solo el audio de su guion y tú montas el reel en este ordenador con el motor
`reel-fichas`. Es gratis y no cuenta en su plan. El método llega del servidor (apartado 6.7, «Las fichas de apps», del
plan): haz lo que digan las herramientas, en su orden.

## Reglas que no se saltan

- **Las apps las nombra él.** No te inventes ninguna, ni su precio ni lo que hace.
- **El monigote y su gato son los del formato:** no es su personaje ni se cambia por el de nadie; solo el color de la
  gorra. Ninguna foto.
- Al usuario se le enseña qué se ve, nunca el id interno. El motor y su catálogo se leen siempre, nunca de memoria.
- Su voz, sus capturas y el reel no se suben a ningún servicio. Un render cada vez.

## 1. Empieza

1. Llama a `drazo_estado` (licencia, onboarding y marca) y después a `drazo_empezar` con `formato` «sin_grabar» y, en
   `descripcion`, «formato de fichas» y el tema. Sigue su plan: voz, plano a plano, montaje, sonido y render.
2. Pide el motor con `drazo_motor` (`reel-fichas`, y también `hyperframes-base` y `sonido`) y lee su uso y su
   catálogo (`node motores/reel-fichas/montar.mjs catalogo`).

## 2. Qué le preguntas (una cosa por mensaje, solo lo que no haya dicho)

- Las apps de esta parte.
- Cuántas partes tiene la serie y qué pone la barra de abajo (de 1 a 3 etiquetas cortas).
- Si tiene una captura de cada app (su icono o su pantalla). Con captura, la ficha enseña la app de verdad; sin ella,
  su nombre con un icono del catálogo.
- Si no es la primera parte, cuál fue la última app de la anterior: su ficha se ve pasar al empezar (`anterior` en
  `reel.json`).

## 3. El reel

1. El guion lo trae de Drazo Studio: una app por bloque, cada una nombrada en voz alta. Pídele el audio original.
2. Escribe `reel.json` con el uso del motor: todo atado a palabras, cada app en la palabra que la nombra, ninguna ficha
   más de 6,5 s sin cambiar.
3. Monta, pasa las puertas (`comprobar.mjs`), `node hf.mjs check` sin errores y mira los fotogramas del gancho, de cada
   ficha y del cierre antes de renderizar. Enséñale el reel y su hoja de fotogramas.

Si quiere verlo antes: `node motores/reel-fichas/montar.mjs muestra --salida salidas/muestras/fichas.mp4`.
Los cambios (otra app, otra pieza, otra etiqueta) se hacen en `reel.json` y se vuelve a montar: no cuentan.
