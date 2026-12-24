---
name: formato-avatar
description: Drazo Editor, formato «avatar y trazo». Un reel sin grabarse que explica una herramienta o un proceso como un esquema de pizarra: fondo crema con grano, título en negro con una palabra en cursiva roja, etiquetas de código arriba, piezas de interfaz dibujadas con línea negra y acentos rojos (tarjetas de app, teléfono con chat, ventanas con interruptores, calendario, gráfico, sellos, un cable rojo que las enchufa) y abajo el propio usuario dibujado de busto, con sus gestos y la boca moviéndose con su voz. El avatar sale de una foto del propio usuario, nunca de otra persona. Lo monta el motor reel-trazo en su ordenador, sin IA de imágenes. Va antes que las skills de HyperFrames.
when_to_use: «hazme un reel de avatar y trazo», «un reel con mi avatar dibujado», «hazme en dibujo», «con pantallas de línea roja y negra», «explícalo como un esquema con mi avatar», «quiero mi avatar», «hazme el avatar con esta foto», «cámbiale las gafas a mi avatar», «como el del cable rojo que conecta las apps», «un reel explicando cómo conecto X con Y sin grabarme».
allowed-tools: mcp__plugin_drazo_drazo__drazo_estado mcp__plugin_drazo_drazo__drazo_empezar mcp__plugin_drazo_drazo__drazo_guia mcp__plugin_drazo_drazo__drazo_motor
---

# Avatar y trazo

Es un reel **sin grabarse**: sigue el plan que devuelve `drazo_empezar` (apartado 6.4, «Su avatar») en todo lo que no
diga aquí. El usuario graba solo el audio de su guion; tú montas el reel en su ordenador con el motor `reel-trazo`. No
necesita el motor `personaje` ni `reel-3d`: su avatar es otro, dibujado.

## Reglas que no se saltan

- **Solo con una foto del propio usuario, nunca de otra persona.** Ni para que se parezca a otra. Si te da la de un
  famoso, un amigo, un cliente o un creador, no la uses y pídele la suya; si no quiere dar foto, se elige de las listas
  en una conversación corta.
- **La foto se mira y nada más:** no se copia, no se guarda en el proyecto y no se sube a ningún servicio. Si pregunta
  quién la ve, dile la verdad: tú, como cualquier foto que te pase.
- Ni logos ni marcas de nadie en las piezas, ni capturas de apps que no sean suyas.
- Ninguna cifra que no diga en el audio, ni pieza que no nombre.
- Su foto, su voz, su avatar y el reel no se suben a ningún servicio. Un render cada vez.

## 1. Empieza

1. Llama a `drazo_estado` (licencia, onboarding y marca). Si trae `antes_de_nada`, eso primero.
2. Llama a `drazo_empezar` con `formato` «sin_grabar» y sigue su plan. Pide el motor con `drazo_motor` (`reel-trazo`,
   que trae `hyperframes-base` y `sonido` si faltan).

## 2. Su avatar (una vez, queda para todos sus reels)

- `node motores/reel-trazo/avatar.mjs opciones` dice lo que se puede elegir; `avatar.mjs nuevo` deja `marca/avatar.json`
  de partida. Mira la foto y cambia: piel (o su color exacto en hex), forma de cara, pelo, su color y su volumen, cejas,
  ojos, nariz, barba, gafas, pendientes y ropa.
- `avatar.mjs hoja` dibuja sus 6 gestos en `salidas/avatar/hoja.png`. **Ponla al lado de la foto tú primero** y afina
  hasta que se le reconozca; después enséñasela. Si dice «vale», queda así; si quiere cambiar algo, se cambia ese rasgo
  y otra hoja. `avatar.mjs validar` dice en llano lo que no está en las listas.

## 3. Qué le preguntas (una cosa por mensaje, solo lo que no haya dicho)

1. **El guion**, de Drazo Studio: un gancho con lo que consigue, el problema en una frase, el cómo en pasos cortos y
   el cierre con su palabra. Guárdalo en `guion.txt`.
2. **Las herramientas que nombra**, por su nombre. En las piezas van escritas y con un icono genérico. Si quiere
   enseñar su propia app, su nombre y su color sí.

## 4. El reel

1. La voz, como en el plan: `voz_sola.py`, `transcribir.py` y `tiempos.py` hasta `montaje/timing.json`.
2. Lee `motores/reel-trazo/piezas.json` y escribe `reel.json` (el formato exacto está en el `uso` de su `motor.json`).
   Así se reparte un reel de 20 a 45 s:
   - **Un plano por idea, de 3 a 5 s**, numerado arriba (`etiqueta`) con un `estado` a la derecha si ayuda. En el que
     abre un bloque nuevo, `"transicion": "puntos"`.
   - **De 3 a 8 piezas por plano**, cada una en la palabra que la nombra (`p3`, `p3.fin` o `p3+0.4`): tarjetas con el
     nombre de cada herramienta y un `cable` que las enchufa en «conecto»; un `telefono` con sus mensajes; una
     `ventana` con interruptores para «activas» o «permisos»; un `sello` para el veredicto; `siluetas` para «la
     mayoría»; un `contador` solo con una cifra que se dice.
   - **El título** sale solo de la voz, en tramos de hasta 6 palabras con una en cursiva roja. `claves` elige la
     palabra roja; `fuera_del_titulo` quita las que ya enseña una pieza; `titulo` pone los tramos a mano.
   - **Los gestos**: `pulgar` o `saluda` casi siempre, `senala` cuando apunta a una pieza, `piensa` o `sorpresa` en el
     problema y `celebra` en el remate.
   - **El cierre**: un plano con la `publicacion` y su hueco de comentario con la palabra.
3. `node motores/reel-trazo/montar.mjs`. Lo que el catálogo no tiene queda en `faltan.json`: díselo al usuario en
   llano y cámbialo por la pieza más cercana.
4. `node motores/reel-trazo/comprobar.mjs` hasta que todo salga en verde. Después, en `composicion/`: `node build.mjs`,
   `node hf.mjs check` (0 errores) y `node hf.mjs snapshot --at …` con un fotograma de cada plano. **Míralos tú antes
   de renderizar**: nada tapa la cara del avatar ni el título, cada pieza entra cuando se nombra y ninguna se corta por
   el borde.
5. El sonido y el render, como en el plan. Con el MP4 hecho, `node motores/reel-trazo/comprobar.mjs --video <reel.mp4>`.

Si quiere ver el estilo antes, `node motores/reel-trazo/montar.mjs muestra --salida salidas/muestras/avatar-y-trazo.mp4`.
