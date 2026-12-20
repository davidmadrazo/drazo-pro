# Registro de cambios

Una entrada por versión, la última arriba. Las líneas con `- ` son para el miembro: español llano, de 100 caracteres como mucho, sin nombres de herramientas ni de ficheros. Lo interno va después de `Equipo:`. Lo lee `scripts/paquete/generar.mjs` y lo exige el revisor.

## 0.18.0 · 2026-12-20

- Reels sin grabarte: grabas solo tu voz y Drazo monta el reel con tu personaje.
- Crea tu personaje eligiendo su pelo, su ropa y su cara, y mira su hoja antes de darlo por bueno.
- Los reels sin grabar son gratis y no cuentan en tu plan de vídeos.
- Elige el estilo de tu reel sin grabar: peluche, papel, holograma, juguete, acuarela y más.
- Siete efectos nuevos con número para explicar: listas, curvas, marcadores, columnas y collage.
- Dos estilos nuevos, ventanas de código y mundo ilustrado, y once efectos más con número.

Equipo: formato sin_grabar (d042, encargo 18b sesiones B1 y B2), secciones «Cuando pide un reel sin grabarse», «Tu personaje» y «Cuando pide un efecto por su número» (E-24 a E-29, E-40 y A-nn); motor reel-3d con three 0.187.0 (MIT) en LICENCIAS.md. B3: motores reel-pixel (A-08, E-30 a E-39) y reel-mundo (A-09, E-41), sin dependencias nuevas (three se comparte desde reel-3d). Auditoría: las letras de los estilos (Google Fonts por HyperFrames) en LICENCIAS.md.

## 0.14.0 · 2026-12-19

- Una sola instalación para el editor de vídeo y para Hazlo Viral.
- Tu Claude lee tu ruta, tu racha y tu semana sin que abras Studio.
- Para actualizar, dile a tu Claude «Actualiza el paquete de Hazlo Viral a la última versión».

Equipo: paquete único «drazo» (16e): skill hazlo-viral con el conector de la comunidad, paquete.json, revisor, pruebas de frases y de referencia, opcionales y LICENCIAS.md.

## 0.10.0 · 2026-12-18

- Cuando entregas un vídeo, Drazo te dice qué le ha hecho y puedes quitar o dar por bueno cada paso.
- Si hay frases con varias tomas, puedes oírlas y elegir la que te gusta.

Equipo: drazo_informe y la sección «Al entregar un vídeo» (#9, encargo 17b); un paso aprobado no baja a aplicado.

## 0.9.0 · 2026-12-18

- Drazo guarda tu logo y te propone direcciones visuales para tu marca.

Equipo: drazo_marca_visual (#8, encargo 17a); el logo se sube (PNG de hasta 1 MiB), los vídeos nunca.

## 0.8.0 · 2026-12-18

- Pega un enlace de Instagram, TikTok o YouTube, o un audio tuyo, y Claude te dice qué se dice.

Equipo: yt-dlp[default] en el Python de Drazo y la sección de leer enlaces (#7, encargo 16c); sin herramienta MCP nueva.
