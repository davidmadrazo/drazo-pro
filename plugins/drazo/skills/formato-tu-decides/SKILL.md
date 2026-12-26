---
name: formato-tu-decides
description: Drazo Editor, formato «Tú decides». Un reel sin grabarse que cuenta una historia corta en 3D, de noche y con muñecos de vinilo: alguien del oficio del usuario se mete en un lío, un reloj va contando y al final hay que elegir entre A y B, para que la gente conteste con su letra en los comentarios. Pregunta el oficio, propone tres dilemas y espera a que elija. Siete decorados (tienda, consulta, cocina de restaurante, oficina, taller, casa y calle), de 45 a 90 segundos, con su voz y los colores de su marca. Se monta en su ordenador con el motor reel-dilema, sin IA de imágenes ni de vídeo; es gratis y no cuenta en su plan. Va antes que las skills de HyperFrames o Tesseract.
when_to_use: «hazme uno de tú decides sobre mi oficio», «formato tú decides», «un reel de elegir entre A y B», «una historia en 3D con un reloj y dos salidas», «un dilema de mi trabajo», «¿tú qué harías?, pero en vídeo», «el de los muñecos de noche con la cuenta atrás», «ponlos a elegir en los comentarios». No es para una historia de Instagram ni para un dato o una lista.
allowed-tools: mcp__plugin_drazo_drazo__drazo_estado mcp__plugin_drazo_drazo__drazo_empezar mcp__plugin_drazo_drazo__drazo_guia mcp__plugin_drazo_drazo__drazo_motor mcp__plugin_drazo_hazlo-viral__metodo mcp__plugin_drazo_hazlo-viral__verificar_guion
---

# Tú decides

Una historia de 45 a 90 segundos sobre el trabajo del usuario: un lío, un reloj que cuenta y dos salidas. Quien la ve
contesta con su letra. El usuario graba solo el audio y tú la montas en este ordenador con el motor `reel-dilema` y su
método (`MONTAR.md`). La voz es la del plan que devuelve `drazo_empezar`; su apartado 6.11, «Tú decides», dice lo que
cambia.

## Reglas que no se saltan

- **El dilema es de su oficio y elige él.** Propón tres y espera. No montes nada hasta que diga cuál.
- **Las dos salidas valen.** Si una es claramente la buena, busca otra. El final pregunta: no dice cuál era la correcta.
- **Nada de sangre, violencia, muertes ni miedo a algo médico.** La tensión sale del reloj y de tener que elegir. En
  salud, dinero o leyes, la historia no aconseja qué hacer con un caso.
- **Gente inventada.** Ni clientes suyos con su nombre, ni famosos, ni marcas. Las cifras, creíbles en su oficio: si
  dudas, pregúntale.
- **Su voz, la de verdad.** El reel lleva el audio que grabó él, sin voces sintéticas ni frases que no dijo.
  Única excepción: su propia voz clonada, solo si él la pide y tiene activada la skill opcional `voz-clonada`; esa se
  paga con su cuenta, así que no le digas que ese reel es gratis.
- **Sin música**, salvo que la pida: entonces, de la biblioteca de Drazo y por su número.
- **Nada se sube a ningún servicio:** ni el audio ni el reel.
- **Un render cada vez**, y nada se da por bueno sin mirar la hoja de fotogramas.

## 1. Empieza

1. Llama a `drazo_estado` (licencia, onboarding y marca). Si trae `antes_de_nada`, eso primero.
2. **El oficio.** Si no lo sabes por su marca o por lo que ha dicho, una pregunta: a qué se dedica y qué situación de
   su trabajo le ha tenido en vilo.
3. **Tres dilemas**, cada uno en tres líneas: la situación con su reloj, la A y la B. Que sean distintos entre sí (uno de
   dinero, uno de tiempo y uno de personas). Di con cuál te quedarías y por qué, en una línea, y espera a que elija o
   los cambie.
4. Con su elección, llama a `drazo_empezar` con `formato` «sin_grabar» y sigue su plan. Si dice que en la prueba gratis
   no se puede, díselo con sus palabras y para.

## 2. El guion y la voz

1. Pide con `drazo_motor` los motores `reel-dilema`, `sonido`, `transcribir` y `tiempos`. Mira los decorados con
   `node motores/reel-dilema/montar.mjs catalogo`, elige el que le pega a su oficio y crea `dilema/` con
   `node motores/reel-dilema/montar.mjs nuevo <decorado>`.
2. Lee `dilema/MONTAR.md` entero. **Aquí el guion lo escribes tú**, porque sale del dilema que ha elegido (si trae uno de
   Drazo Studio, ese va tal cual): `dilema/guion.json`, y pásale `revisa`. Antes de escribirlo, pide el método con
   `metodo` y la tarea `guion`: `revisa` mira la forma, pero no si el dilema engancha. Dile antes que eso gasta uno de
   los usos de su plan. En la forma del reel manda `MONTAR.md`.
3. Pasa el texto por `verificar_guion` con las reglas que has aplicado de verdad, corrige lo que diga y deja en
   `guion.json` el texto que devuelve. Si no ves esas herramientas (le falta entrar en Hazlo Viral desde `/mcp`) o no le
   quedan usos, sigue sin verificar y díselo en una línea. Enséñaselo seguido, como se lee, y pregúntale si algo no pasa así en su oficio. Con su sí, guárdalo en `guion.txt`,
   una frase por línea.
4. Que lo lea en voz alta con el móvil cerca, sin eco, despacio y sin actuar de más, y te pase el fichero original.
   Prepáralo con la fase de voz del plan (`montaje/voz.wav` y `montaje/timing.json`).

## 3. El reel

1. **El montaje.** Sigue `dilema/MONTAR.md`: `voz`, `escena.json` (quién sale, el reloj, los planos y las dos tarjetas),
   `revisa`, `sonido.json` y `portada.json`. Mira cada plano con `hoja --planos` y corrige: lo que se dice es lo que se ve.
2. **El vídeo.** `portada`, `video` y `puertas`. Acaba cuando dice «pasa» y has visto el vídeo entero.
3. **Enséñaselo** con su portada y dile qué puede cambiar: una frase, un plano, el decorado, la ropa de alguien o las
   tarjetas. Recuérdale que conteste a los primeros comentarios con su letra: ahí sigue la historia.

Los cambios se hacen en `dilema/` y se monta otra versión entera: el MP4 no se edita nunca.
