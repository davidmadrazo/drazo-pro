# Registro de cambios

Una entrada por versión, la última arriba. Las líneas con `- ` son para el miembro: español llano, de 100 caracteres como mucho, sin nombres de herramientas ni de ficheros. Lo interno va después de `Equipo:`. Lo lee `scripts/paquete/generar.mjs` y lo exige el revisor.

## 0.16.0 · 2026-12-20

- Ya puedes montar vídeos de YouTube en horizontal, con el mismo estilo que tus reels.
- Drazo te prepara la miniatura, el título y los capítulos de cada vídeo de YouTube.
- Puedes pedir una pizarra dibujada a rotulador para explicar una idea.

Equipo: lienzo horizontal en el servidor (d046), motores en 1920x1080, motor youtube (miniaturas, capítulos, pizarra) y fase empaque (encargo 18d). Sin cambios para los reels.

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
