---
name: formato-tu-mini
description: Drazo Editor, formato «Tu mini». Un reel sin grabarse con su mini, un muñeco de vóxeles que se parece al usuario (sale de una foto suya) y habla con su voz desde su mesa, en un cuarto de noche con luz naranja. Dos formas: pantalla entera (un sitio y un gag por frase) o con la pantalla dividida (él abajo en su mesa y arriba una pieza 3D por frase). Incluye crear el mini con una sola foto del propio usuario. Lo monta su Claude en este ordenador con el motor mini, sin IA de imágenes ni de voz: es gratis y no cuenta en su plan. Va antes que las skills de HyperFrames o Tesseract.
when_to_use: «hazme un vídeo con mi mini», «formato Tu mini», «crea mi mini», «hazme mi mini con esta foto», «quiero mi personaje», «hazme mi muñeco», «un reel con mi muñeco de vóxeles», «mi mini con la pantalla dividida», «mi mini a pantalla entera», «cámbiale el pelo a mi mini», «cámbiale la ropa a mi mini». Con sin grabarme a secas, sin decir cuál, pregunta antes qué formato quiere.
allowed-tools: mcp__plugin_drazo_drazo__drazo_estado mcp__plugin_drazo_drazo__drazo_empezar mcp__plugin_drazo_drazo__drazo_guia mcp__plugin_drazo_drazo__drazo_motor
---

# Tu mini

El usuario hace un reel sin grabarse: su mini, un muñeco de vóxeles con su pelo, su barba, sus colores y su ropa, lo
cuenta desde su mesa con la voz que graba él. Tú lo montas en este ordenador con el motor `mini` y su método
(`MONTAR.md`), plano a plano, hasta que pase sus puertas. El resto del trabajo (voz, sonido, render) es el del plan que
devuelve `drazo_empezar`; el apartado 6.1, «Su mini», dice lo que cambia.

## Reglas que no se saltan

- **Solo su propia foto.** El mini sale de una foto del usuario y de nadie más. Si la foto es de otra persona, de un
  famoso, salen varios o no sabes si es él, no la uses: díselo en una línea y haz el mini a mano, preguntándole rasgo a
  rasgo. Nunca hagas un mini para que se parezca a otro.
- **La foto no se guarda ni se manda a nadie.** Solo la miras y sacas sus colores: no la copies al proyecto ni al mini
  ni la subas a ningún servicio. Si pregunta quién la ve, dile la verdad: tú, como cualquier foto que te pase.
- **Su voz, la de verdad.** El reel lleva el audio que grabó él, sin voces sintéticas ni frases que no dijo.
  Única excepción: su propia voz clonada, solo si él la pide y tiene activada la skill opcional `voz-clonada`.
- **Las marcas, solo para nombrarlas.** Si la voz nombra una app o una herramienta, sale su logo; nada de logos de
  adorno. Ventanas y chats son genéricos y el asistente tiene su propia cara.
- **Nada se sube a ningún servicio:** ni la foto, ni el audio, ni el mini, ni el reel.
- **Un render cada vez**, y nada se da por bueno sin mirar la hoja de fotogramas.

## 1. Empieza

1. Llama a `drazo_estado` (licencia, onboarding y marca). Si trae `antes_de_nada`, eso primero.
2. Llama a `drazo_empezar` con `formato` «sin_grabar» y sigue su plan: la voz con `transcribir` y `tiempos`, y el
   montaje con el motor `mini` (pídelo con `drazo_motor`). Si dice que en la prueba gratis no se puede, díselo con sus
   palabras y para.
3. El guion lo trae de Drazo Studio: guárdalo en `guion.txt`, una frase por línea. No lo reescribas.

## 2. Crea su mini (si no hay `marca/mini.json`)

1. `node motores/mini/mini.mjs opciones`: las listas de pelo, barba, cejas, gafas, prenda y accesorios.
2. Pídele **una foto suya**, de frente, con buena luz y sin filtros. Mírala y elige de las listas lo que más se le
   parezca.
3. Saca sus colores: `node motores/mini/mini.mjs color <foto> x,y[,r] …` con un punto en la mejilla, el pelo, la barba,
   las cejas, el iris, los labios y la ropa (sin puntos, te dice el tamaño de la foto).
4. Escribe `marca/mini.json` con `"origen": "mi-foto"` (el ejemplo está en el uso del motor) y dibuja
   `node motores/mini/mini.mjs retrato`. Mira `marca/mini-retrato.png` al lado de la foto y corrige lo que no se le
   parezca. Después enséñaselo: si dice «vale», queda para todos sus reels. Si cambia algo, otro retrato.

Sin foto, o si no quiere darla, haz lo mismo preguntándole rasgo a rasgo y pon `"origen": "a-mano"`.

## 3. El reel

1. **La forma.** Si no la dice: pantalla partida para una herramienta, unos pasos, datos o una comparación; pantalla
   entera para una historia o una sola idea con gags. `node motores/mini/mini.mjs nuevo` o `nuevo --partida`.
2. **El audio.** Que lea el guion con el móvil cerca, sin eco, y te pase el fichero original. Prepáralo con la fase de
   voz del plan (`montaje/voz.wav` y `montaje/timing.json`).
3. **El montaje.** Lee `mini/MONTAR.md` entero y síguelo: `guion.json`, `voz`, `IDEAS.md`, `planos.json`, `gags.js`,
   `sonido.json` y `portada.json`. Mira cada plano con `hoja` hasta que no avise.
4. **El vídeo.** `portada`, `video` y `puertas`. Acaba cuando dice «pasa» y has visto el vídeo entero. Enséñaselo con
   su portada y dile qué puede cambiar: un plano, un gesto, un efecto o su mini.

Los cambios se hacen en `mini/` y se renderiza otra versión entera: el MP4 no se edita nunca.
