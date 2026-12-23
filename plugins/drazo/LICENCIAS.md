Revisada el: 2026-12-20

# Licencias de lo que instala o usa el paquete

Nota hecha sin red: solo se rellena lo que se puede comprobar con ficheros del repositorio. Lo que no, va como **[SIN COMPROBAR]** y no se completa de memoria: se mira en la fuente antes de darlo por bueno. La revisión se repite antes de cada versión; el revisor avisa con `--estricto` si pasan más de 120 días.

El método, las guías, las plantillas y los motores de Drazo son de ProfimaxIA y de uso con licencia: solo valen para editar los vídeos del miembro en su ordenador, con una licencia activa.
La skill del editor lo recuerda en su sección «Propiedad»; esta nota no concede ningún derecho sobre ellos.

| Qué | Para qué | Licencia | Dónde se comprobó | Quién lo pone |
|---|---|---|---|---|
| yt-dlp | Leer los enlaces de Instagram, TikTok y YouTube que pega el miembro | Unlicense (dominio público) | `README.md`, «Qué se instala»; `scripts/requisitos-python.txt` | El paquete (Python de Drazo) |
| yt-dlp-ejs (extra de yt-dlp) | Lo que YouTube necesita junto a Node | [SIN COMPROBAR] | `scripts/requisitos-python.txt` solo dice que viene con el extra `default` | El paquete (Python de Drazo) |
| Anton, Caveat, Poppins, Inter, JetBrains Mono | Fuentes de las plantillas de vídeo | SIL OFL | `scripts/fuentes.txt`: salen de la carpeta `ofl/` de google/fonts, fijadas a un commit y con su SHA-256 | El paquete |
| faster-whisper y el modelo large-v3-turbo | Transcribir en el ordenador | [SIN COMPROBAR] | Solo está nombrado en `scripts/requisitos-python.txt` y en `README.md` | El paquete (Python de Drazo) |
| MediaPipe (Hand Landmarker, 1.5.0) | Seguir la mano en el ordenador (efectos E-42 a E-44) | Apache 2.0 | Metadatos de PyPI leídos el 19-dic-2026; la rueda no existe para Mac Intel | El paquete (Python de Drazo), si se decide (ver CHANGELOG) |
| Modelo hand_landmarker.task | Detectar la mano y sus 21 puntos | Apache 2.0 según la ficha del modelo en Hugging Face (19-dic-2026); su model card en PDF **[SIN COMPROBAR]** | Se baja una vez, fijado a un commit y a su SHA-256 | El motor seguimiento, la primera vez |
| OpenCV (flujo óptico y homografía) | Seguir objetos y superficies | Apache 2.0, leído en metadatos de PyPI [SIN COMPROBAR en su fuente] | `motores/seguimiento/AVISOS-TERCEROS.md` | El paquete (Python de Drazo) |
| numpy, scipy, soundfile, opencv-python-headless, fonttools, librosa, Pillow | Audio e imagen de los motores | [SIN COMPROBAR] | `scripts/requisitos-python.txt` | El paquete (Python de Drazo) |
| MediaPipe 1.5.0 | Recortar a la persona en el ordenador (pantalla partida, otro fondo, palabra detrás, notitas) | Apache 2.0 | PyPI, metadatos del paquete (licencia y clasificador), 20-dic-2026 | El motor recorte, la primera vez que hace falta |
| Modelo selfie_multiclass_256x256 de MediaPipe | El modelo del recorte (16 MB, se baja una vez) | Apache 2.0 | Su ficha en Hugging Face (litert-community), enlazada desde la documentación de MediaPipe de Google, 20-dic-2026 | El motor recorte, la primera vez que recorta |
| playwright-core (Microsoft) | Renderizar y hacer capturas con el Chrome instalado | Apache-2.0 | Leída el 2026-12-20 en `package.json` (campo `license`), `LICENSE` y `NOTICE` de una copia de la 1.61.1; el instalador la fija en esa versión (1.61.1) | El paquete |
| Música de la biblioteca (FreePD y HoliznaCC0, vía Free Music Archive) | Música de los vídeos, por ánimo o por su número M-nn | CC0 1.0 según el campo `licencia` de cada pista en el manifest de la biblioteca; solo entran las marcadas como redistribuibles | Manifest local de la biblioteca (2026-12-20). **[SIN COMPROBAR]** en la web de cada fuente | El paquete (la biblioteca de sonido de Drazo) |
| Familias de letras de los estilos de carrusel (57 de Google Fonts y tres libres fuera de Google Fonts) | Letras de los estilos H-nn | OFL, Apache-2.0 o UFL según la carpeta de github.com/google/fonts donde está cada familia (ofl, apache o ufl), mirada el 2026-12-20 (Delius, Grandstander, Patrick Hand y Shantell Sans, el 2026-12-23); las tres libres, OFL según `letras-libres.json` del motor estilo | La carpeta del repositorio de Google Fonts es la licencia que declara, no una lectura del fichero de licencia de cada familia. `fuentes.py` lee la licencia al bajar cada letra y no baja las que no sean OFL, Apache o UFL | El miembro, al bajar la letra con el motor estilo |
| HyperFrames | Motor con el que se montan los vídeos | **Por confirmar:** su repositorio no declara licencia según el plan del tramo 4 | Sin comprobar aquí | El paquete |
| Tesseract (de Mirage) | Opcional: motor de animación | **Por confirmar:** se rige por las condiciones de uso de Mirage, que acepta quien lo instala | `README.md`, «Qué se instala» | El miembro, si lo pide |
| three (0.187.0) | Los escenarios 3D de los reels sin grabar: va dentro del motor reel-3d, solo con las partes que usa | MIT (Copyright 2010-2026 three.js authors), comprobada el 2026-12-20 | Su `LICENSE` en el paquete de npm, y copiada en `AVISOS-TERCEROS.md` del motor | El motor reel-3d (Drazo) |
| Archivo Black, Nunito, Playfair Display, Outfit, Oswald, League Gothic, Lato, JetBrains Mono | Letras de los estilos y efectos de los reels sin grabar (motores reel-3d, reel-pixel y reel-mundo) | SIL OFL 1.1, comprobada el 2026-12-20 | En la tabla de nombres de cada fichero que baja HyperFrames 0.8.145 (enlace a scripts.sil.org/OFL y su copyright) | HyperFrames: las baja de Google Fonts la primera vez y las guarda en su caché (el primer render con cada una necesita red) |
| Space Mono, Montserrat, EB Garamond | Lo mismo | [SIN COMPROBAR]: el recorte que sirve Google Fonts no lleva el texto de la licencia, solo su copyright | Su fichero en la caché de HyperFrames | HyperFrames, igual que las de arriba |
| ffmpeg | Cortes, audio y render | **Por confirmar:** depende de la compilación que se instale (LGPL o GPL) | Sin comprobar aquí | El paquete |
| Git, Node.js, Python | Programas base del instalador | [SIN COMPROBAR] | `INSTALAR.md`, bloque A | El paquete |
| Google Chrome | Lo usa el render | Condiciones de Google (no es código libre) [SIN COMPROBAR] | `README.md`, «Qué se instala» | El paquete, si no lo tiene el miembro |
| HeyGen y, solo para la voz clonada, ElevenLabs | Los vídeos con el clon del miembro (skill `clon`) y los audios con su voz (skill opcional `voz-clonada`) | Servicios de pago de otras empresas, con sus condiciones [SIN COMPROBAR] | `skills/clon/SKILL.md` y `opcionales/voz-clonada/SKILL.md`, «Reglas que no se saltan» | El miembro (sus cuentas y sus conectores; el paquete no instala nada suyo) |
| Claude Code y Claude | Donde corre el paquete | Condiciones de Anthropic [SIN COMPROBAR] | — | El miembro (su suscripción) |
