---
name: formato-mundo-dibujado
description: Drazo Editor, formato «mundo dibujado». Un reel sin grabarse que cuenta una historia o una curiosidad de su nicho con personajes planos de línea negra (ojos de punto, boca de línea, cuerpo de rectángulo, brazos de palo) dentro de escenarios 3D pintados (colinas, prado, cima de noche, plaza del pueblo, calle, taller, obrador, oficina, salón), con carteles de pergamino, la ficha del nombre y subtítulos de una o dos palabras. Su reparto se elige de listas (edad, pelo, ropa, colores, extras). Se monta en su ordenador con el motor mundo-dibujado, sin IA de imágenes.
when_to_use: «hazme un reel de dibujitos», «cuéntalo con muñecos dibujados», «una historia con personajes dibujados en 3D», «el formato mundo dibujado», «explícalo con muñequitos dibujados», «hazme el reparto», «quiero un personaje de línea con moño y delantal», «otra historia de mi panadería con dibujos». No sirve para su personaje 3D de siempre ni para vídeos grabados.
allowed-tools: mcp__plugin_drazo_drazo__drazo_estado mcp__plugin_drazo_drazo__drazo_empezar mcp__plugin_drazo_drazo__drazo_guia mcp__plugin_drazo_drazo__drazo_motor
---

# Mundo dibujado

Un reel sin grabarse con personajes de línea dentro de escenarios 3D pintados. Su plan es el que devuelve
`drazo_empezar` (apartado 6.6, «El mundo dibujado») y manda sobre esta skill. Este formato solo cambia el estilo y el
motor (`mundo-dibujado`, que pide además `reel-3d` y `hyperframes-base`).

## Reglas que no se saltan

- **Los personajes salen de las listas, nunca de una foto,** ni para que se parezcan a alguien, ni copiando a
  personajes de series, libros o cuentas (ni su nombre): si lo pide, ofrécele los rasgos más cercanos de las listas.
- Al usuario le enseñas el plan en llano (escenario y qué pasa), nunca los ids.
- El HTML no se toca a mano: se arregla en `reel.json` y se vuelve a montar.
- Todo pasa en su ordenador: ni su voz, ni el guion, ni el reparto, ni el reel salen de él. Es gratis y no cuenta en su
  plan de vídeos.

## 1. Empieza

1. Llama a `drazo_estado` como siempre (licencia, onboarding y marca). Si trae `antes_de_nada`, eso primero.
2. Llama a `drazo_empezar` con `formato` «sin_grabar» y sigue su plan. Pide el motor con `drazo_motor`
   (`mundo-dibujado`). Si dice que en la prueba gratis no se puede, díselo con esas palabras y para.

## 2. El guion y el reparto

1. **El guion.** Lo trae de Drazo Studio: una historia o una curiosidad con personajes y lugares. No lo reescribas. Con
   voz, sigue la fase de voz del plan (`transcribir`, `tiempos`). Si no quiere grabar su voz, el reel puede ir sin voz:
   los subtítulos van solos a ritmo de lectura (`"voz": false`).
2. **El reparto.** Enséñale las listas (`node motores/mundo-dibujado/personaje.mjs opciones`). Un personaje por persona
   de la historia: edad, pelo y su color, ropa y sus colores, extras (gafas, bigote, pañuelo…) y un objeto en la mano
   si lo pide la historia. Si no sabe, propón tú en una línea. `nuevo <id> …` lo guarda en `marca/reparto/`;
   `hoja <id> --imagen` dibuja sus poses y caras. **Mira la hoja tú primero**; después enséñasela.

## 3. El reel

1. **El plano a plano.** `node motores/mundo-dibujado/montar.mjs catalogo` da los escenarios con lo que se ve. Escribe
   `reel.json` con el uso del motor: un plano por frase o idea, atado a palabras; cambia de escenario o de encuadre
   cada 2 a 4 s; presenta a cada personaje de cuerpo entero con su ficha; las cifras y los saltos de tiempo van en un
   pergamino que entra en la palabra que los dice (con `cuenta` si la cifra sube); un primer plano (`cara`) para el
   momento clave y un fundido para saltar en el tiempo. Con voz, el del foco mueve la boca con ella en los planos
   cercanos (`"habla"` lo cambia); sin voz, las bocas quedan quietas.
2. **El montaje.** `montar.mjs` y `comprobar.mjs` con todas las puertas en verde; en `composicion/`, `node build.mjs`,
   `node hf.mjs check` (0 errores) y `node hf.mjs snapshot --describe false`. Mira un fotograma de cada plano: que se
   lea el cartel, que nadie quede cortado y que la pose cuadre con lo que se dice.
3. **Sonido, render y entrega.** Como en el plan: efectos atados a palabras, la voz a su nivel, un render cada vez,
   `comprobar.mjs --video` y la hoja de fotogramas antes de enseñarlo.
