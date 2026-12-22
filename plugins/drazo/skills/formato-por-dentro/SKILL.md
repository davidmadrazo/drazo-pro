---
name: formato-por-dentro
description: Drazo Editor, formato «por dentro». Un explicador sin grabarse, con la voz del usuario: una persona dibujada en su sitio de cada día (baño, cocina, despacho) y, con una lupa, el corte por la mitad de lo que explica (una muela, una hogaza, la piel, un músculo, un tubo), donde partículas con cara, etiquetas, listas de pasos y tarjetas oscuras cuentan lo que pasa dentro. Ilustración plana de noche, en azul y morado, con subtítulos blancos de una línea. Se monta en su ordenador con el motor reel-por-dentro, sin IA de imágenes ni servicios de pago.
when_to_use: «explícame qué pasa por dentro de…», «un vídeo de dibujos que explique…», «como esos que cortan un diente por la mitad», «hazme un explicador sin grabarme», «qué le pasa a la masa cuando fermenta», «qué pasa en el músculo cuando entreno», o un reel sin grabarse cuyo guion explica algo que no se ve (dentro del cuerpo, de un alimento, de una casa o de una máquina).
allowed-tools: mcp__plugin_drazo_drazo__drazo_estado mcp__plugin_drazo_drazo__drazo_empezar mcp__plugin_drazo_drazo__drazo_guia mcp__plugin_drazo_drazo__drazo_motor
---

# Formato «por dentro»

Es un reel sin grabarse: se abre con `drazo_empezar` y se sigue su plan, con el apartado 6.9, «El explicador "por
dentro"». El usuario graba solo el audio, es gratis y no cuenta en su plan. Este formato cambia solo las fases 2 y 3 del
plan: el plano a plano y el montaje. No lleva su personaje: la persona se elige de las listas del catálogo y no se
parece a nadie.

## Reglas que no se saltan

- **La persona sale de las listas del catálogo;** nunca de una foto ni para que se parezca a alguien.
- La voz es la del usuario; nada de voz sintética, IA de imágenes ni servicios de pago. Única excepción: su
  propia voz clonada, solo si él la pide y tiene activada la skill opcional `voz-clonada`.
- Lo que se dice es lo que se ve: cada imagen y cada etiqueta entran en la palabra que las nombra.
- Ni su audio ni el reel se suben a ningún servicio; `snapshot` siempre con `--describe false`. Un render cada vez.

## 1. Empieza

1. Llama a `drazo_estado` (licencia, onboarding y marca). Si trae `antes_de_nada`, eso primero.
2. Llama a `drazo_empezar` con `formato` «sin_grabar» y sigue su plan. Si dice que en la prueba gratis no se puede,
   díselo con esas palabras y para.
3. Pide los motores con `drazo_motor`: `reel-por-dentro`, `hyperframes-base`, `sonido` y `master`. La letra del formato
   viene dentro del motor, con su licencia.

## 2. El reel

1. **Voz.** Como dice el plan: `transcribir` y `tiempos` dejan `montaje/voz.wav` y `montaje/timing.json`.
2. **Catálogo.** `node motores/reel-por-dentro/montar.mjs catalogo` da los sitios y los cortes con sus anclas, las
   poses, las partículas, las piezas y los momentos. Al usuario se le enseña lo que se ve, nunca el id. Pregúntale solo
   lo que su guion no diga: dónde pasa (el sitio), qué se corta y cómo es la persona.
3. **`reel.json`.** Un plano por idea, de una palabra a otra (`desde`, `hasta`: `p1`, `p2`… de `timing.json`). Un plano
   es de un sitio (`"sitio": "bano"` con sus `poses`) o de un corte (`"corte": "muela"`). Cada momento entra en la
   palabra que lo nombra (`"en": "p12"`): `pregunta`, `etiqueta`, `particulas`, `gotea`, `pieza`, `manchas`, `agujero`,
   `brillo`, `recubre`, `camara`, `lupa`, `lista`, `marca`, `tarjeta` y `resalta` (qué pide cada uno: `montar.mjs
   catalogo` y el `uso` del motor).
4. **Montaje.** `node motores/reel-por-dentro/montar.mjs` valida `reel.json` y monta `composicion/` con los sonidos de
   cada momento y los subtítulos ya cortados en golpes (de 1 a 3 palabras). Lo que el catálogo no tiene queda en
   `faltan.json`: cámbialo por lo más cercano y díselo en una línea.
5. **Puertas.** `node motores/reel-por-dentro/comprobar.mjs`, todas en verde. Después, en `composicion/`:
   `node build.mjs`, `node hf.mjs check` (0 errores) y `node hf.mjs snapshot --describe false`. Mira los fotogramas de
   cada plano antes de renderizar.
6. **Sonido y render.** La mezcla con `sonido` (los efectos ya están en `audio/cues.json`) y el máster a -14 LUFS; con
   el MP4 hecho, `node motores/reel-por-dentro/comprobar.mjs --video <reel.mp4>` y su hoja de fotogramas antes de
   enseñárselo.

## Cómo queda bien

- **Empieza en el sitio:** la persona hace lo de cada día (cepillarse, amasar, teclear) mientras la voz plantea el
  tema. La pregunta del gancho va arriba (`pregunta`, con `acento` en su última palabra).
- **La lupa abre el corte:** en el plano del sitio, `lupa` en la palabra de «mirar» o «por dentro», con su ancla en la
  boca, la mano o el objeto. El plano siguiente es el corte.
- **En el corte, una cosa cada vez:** una etiqueta corta (dos a cuatro palabras de la frase) por idea; los `bicho` son
  lo malo, los `escudo` lo que protege, `cubo` el azúcar o la sal, `grano` la harina. Lo que sueltan los bichos es
  `gotea` en esa palabra; el daño, `manchas` con `"trozos": true`.
- **Para cerrar,** `lista` de pasos con su visto o una `tarjeta` (momentos del día, barras o dos cajas).
- **Ritmo:** de 10 a 120 s; ningún plano más de 6,5 s sin que cambie algo.
