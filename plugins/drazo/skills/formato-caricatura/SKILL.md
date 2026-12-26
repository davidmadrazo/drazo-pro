---
name: formato-caricatura
description: Drazo Editor, formato «caricatura». Un reel sin grabarse protagonizado por la caricatura del usuario, dibujada desde su propia foto con su cara, su pelo y su ropa, en las poses que pide el guion. Lo que dice se ve: el músculo o la zona se enciende en su cuerpo, los días salen en pastillas, la lista entra línea a línea, la barra se llena y las personas de la encuesta se ponen en rojo. Fondos de rayos rojos, claro con cuadrícula o marino, titulares gruesos y subtítulos de tres en tres. Cuatro plantillas: la rutina por días, «¿X es normal?» con su dato y su fuente, N ejercicios o pasos y la lección con sus checks. Monta en su ordenador con el motor caricatura.
when_to_use: «hazme un vídeo con mi caricatura», «hazme mi caricatura para los vídeos», «con mi muñeco dibujado», «una rutina por días», «¿100 kg es normal?», «¿es normal…?», «los 4 ejercicios para…», «los pasos para…», «la lección de…», «un vídeo de mitos de mi oficio con un dato».
allowed-tools: mcp__plugin_drazo_drazo__drazo_estado mcp__plugin_drazo_drazo__drazo_empezar mcp__plugin_drazo_drazo__drazo_guia mcp__plugin_drazo_drazo__drazo_motor mcp__plugin_drazo_drazo__drazo_informe
---

# Formato caricatura

Un reel sin grabarse: el usuario graba solo el audio y tú montas el vídeo en su ordenador con el motor `caricatura`.
El protagonista es su caricatura, sacada de su propia foto. El método entero está en `motores/caricatura/METODO.md`:
léelo al instalar el motor y síguelo; lo de aquí es el orden. El plan que devuelve `drazo_empezar` lo recoge en su
apartado 6.2, «Su caricatura».

## Reglas que no se saltan

- **Solo su propia foto.** Pregúntale si la foto es suya. Nunca se dibuja desde la foto de otra persona (su pareja, un
  cliente, un amigo, un famoso) ni para que se parezca a nadie, aunque lo pida: el motor se niega y tú también.
- **Un dato, con su fuente.** Si sale un dato, su cita, su enlace y su resumen se guardan tal cual. Si no lo
  encuentras, no hay dato: nunca inventes autor, año ni cifra.
- **Sin voces sintéticas ni servicios de imagen de pago.** Única excepción: su propia voz clonada, solo si él la
  pide y tiene activada la skill opcional `voz-clonada`. Tú no subes a ningún servicio su foto, su voz, su
  caricatura ni el vídeo. Si la dibuja él con su propia herramienta de imagen, la foto la sube él a la suya.
- **Un render cada vez**, y la hoja de fotogramas se mira entera antes de enseñárselo.

## 1. Empieza

Si no hay `marca/personajes/`, mira antes de nada si su ordenador puede dibujar la caricatura: pide un Mac con chip M
y 24 GB de memoria (con 16 GB va, pero muy lento) o una tarjeta NVIDIA de 12 GB, y unos 16 GB de disco. Míralo tú (en
Mac, `sysctl -n machdep.cpu.brand_string hw.memsize` y `df -h ~`; en Windows, `nvidia-smi` y el espacio libre del
disco). Si no llega, díselo antes de pedirle el guion o la voz: la trae él dibujada con su propia herramienta de
imagen (un PNG por pose), o elige su avatar (`formato-avatar`) o su mini (`formato-tu-mini`), que también se le
parecen. Si lo descubre con la voz ya grabada, habrá perdido el rato.

1. Llama a `drazo_estado` (licencia, onboarding y marca). Si trae `antes_de_nada`, eso primero.
2. Llama a `drazo_empezar` con `formato` «sin_grabar» y sigue su plan para la voz y las reglas. El plano a plano de este
   formato es `plan.json`, no `reel.json`, y su caricatura no sale del motor `personaje`.
3. Pide los motores con `drazo_motor` y el `proyecto_id` del vídeo: `caricatura`, `hyperframes-base` (después,
   `npm install` dentro), `sonido` (con su biblioteca instalada), `transcribir` y `tiempos`. Ejecuta cada comando tal
   cual.

## 2. Su caricatura (si no hay `marca/personajes/`)

1. Sale de una foto suya, con la cara bien vista. Pregúntale también la ropa de su oficio.
2. Si su ordenador puede (Mac con chip M de 24 GB o más, o tarjeta NVIDIA de 12 GB): `dibujar.py comprobar`,
   `dibujar.py base presentador --foto <su foto> --es-mi-foto --ropa "…"`, elige con él la propuesta más parecida y
   después `dibujar.py poses` con las poses que pida la plantilla. De una en una y nunca a la vez que un render.
3. Si no, que la haga con su propia herramienta de imagen, desde su foto, con los dos textos de `METODO.md` (la base y
   cada pose), y deje un PNG por pose en `marca/personajes/_fuentes/presentador/`.
4. `personajes.mjs hacer todos` y **mira el muestrario** y las zonas antes de enseñárselo.

## 3. El vídeo

1. **La plantilla.** Según lo que pida, una de las cuatro de `motores/caricatura/formatos/`. Si no sabe, propón una en
   una línea. La serie del fondo claro es suya, nunca la de otra cuenta.
2. **El guion** lo escribe Drazo Studio. No lo reescribas.
3. **La voz**: la graba él con el móvil y la preparas como dice el plan (`voz_sola.py`, `transcribir.py`, `tiempos.py`).
   Si `timing.json` trae cifras («100»), cámbialas por palabras («cien») para los subtítulos.
4. **El plan**: copia la plantilla a `plan.json`, cambia los textos y ancla cada bloque a sus palabras
   (`montar.mjs palabras`). Lo que se dice es lo que se ve.
5. **Montar**: `comprobar.mjs` hasta PASA; `montar.mjs --fotos …` y mira los fotogramas; `montar.mjs --workers 2`;
   mira la hoja y `comprobar.mjs --video final.mp4`.

## 4. Entrega

Enséñale el vídeo con su portada y su pie de foto, deja los tres en `videos/` como dice su plan y llama a
`drazo_informe` con los pasos aplicados. Los cambios se hacen en `plan.json` y se vuelve a montar.
