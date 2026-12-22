---
name: formato-pizarra
description: Drazo Editor, formato «pizarra», el de «explícamelo como si tuviera cinco años». Un reel sin grabarse en el que el usuario, hecho personaje 3D parecido a él, charla con su IA en una habitación y la IA le explica el tema en una pizarra que se rellena sola, con un remate de humor al final. Lo monta el motor reel-pizarra en este ordenador, gratis y sin contar en su plan. Va antes que las skills de HyperFrames o Tesseract.
when_to_use: «explícamelo como si tuviera cinco años», «hazme el de la pizarra», «formato pizarra», «que mi IA lo explique en una pizarra», «un reel charlando con mi IA», «quiero salir yo en 3D con mi IA», «explica qué es X como a un niño», «hazme mi persona en 3D a partir de esta foto».
allowed-tools: mcp__plugin_drazo_drazo__drazo_estado mcp__plugin_drazo_drazo__drazo_empezar mcp__plugin_drazo_drazo__drazo_guia mcp__plugin_drazo_drazo__drazo_motor
---

# Formato pizarra

Un reel sin grabarse de un solo formato: el usuario y su IA en una habitación 3D de acabado low-poly suave, la IA
explicando en una pizarra lo que él pregunta, y el diálogo en cajas oscuras arriba. El método está en el servidor de
Drazo: haz lo que devuelvan sus herramientas, en su orden.

## Reglas que no se saltan

- **Su persona se le parece, con su foto y solo con la suya.** Si la foto es de otra persona o salen varios, no la uses.
  No la copies ni la guardes: solo queda `marca/persona-pizarra.json`. Sin foto, pregúntale los rasgos uno a uno.
- **Su voz, la de verdad.** Él graba los dos papeles, el suyo y el de la IA; nunca una voz sintética. Única
  excepción: su propia voz clonada, solo si él la pide y tiene activada la skill opcional `voz-clonada`.
- **La IA y la habitación son las del formato:** nunca el nombre, la cara ni el aspecto de un producto o de otra
  cuenta, aunque lo pida.
- Su voz, su foto, su persona y el reel no se suben a ningún servicio. La foto la ves tú, para elegir los rasgos.
- Un render cada vez.

## 1. Empieza

1. Llama a `drazo_estado` como siempre. Después a `drazo_empezar` con `formato` «sin_grabar» y sigue su plan; el
   apartado 6.3, «El formato pizarra», dice lo que cambia. Si dice que en la prueba gratis no se puede, díselo con esas
   palabras y para.
2. Pide los motores con `drazo_motor`: `reel-pizarra`, `reel-3d`, `hyperframes-base`, `transcribir`, `tiempos`,
   `sonido`, `master` y `revision`.

## 2. El guion y su persona

1. **El guion es una charla** y sale de Drazo Studio: él pide la explicación como a un niño de cinco años, la IA
   arranca con jerga, él la corta («no, más fácil»), la IA lo explica con un ejemplo de casa y cierra con un remate de
   humor. Frases cortas: cada turno es una caja del diálogo.
2. **Su persona.** Mira su foto y elige los rasgos de las listas del motor (`persona.mjs opciones`, `nueva`). Mira la
   hoja (`persona.mjs hoja`) tú primero y después enséñasela.

## 3. El reel

1. Escribe `charla.json` atado a palabras (turnos, planos si quieres, y lo que sale en la pizarra en la palabra que lo
   nombra) y revísalo con `montar.mjs planos`.
2. Monta, pasa `comprobar.mjs` y `node hf.mjs check`, y mira los fotogramas de cada plano antes de renderizar.
3. Enséñale el reel con su hoja de fotogramas. Los cambios se hacen en `charla.json` y se vuelve a montar.
