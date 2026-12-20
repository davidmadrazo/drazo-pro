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
| numpy, scipy, soundfile, opencv-python-headless, fonttools, librosa, Pillow | Audio e imagen de los motores | [SIN COMPROBAR] | `scripts/requisitos-python.txt` | El paquete (Python de Drazo) |
| playwright-core | Renderizar con el Chrome instalado | [SIN COMPROBAR] | `skills/drazo/SKILL.md`, «En este ordenador» | El paquete |
| HyperFrames | Motor con el que se montan los vídeos | **Por confirmar:** su repositorio no declara licencia según el plan del tramo 4 | Sin comprobar aquí | El paquete |
| Tesseract (de Mirage) | Opcional: motor de animación | **Por confirmar:** se rige por las condiciones de uso de Mirage, que acepta quien lo instala | `README.md`, «Qué se instala» | El miembro, si lo pide |
| three (0.187.0) | Los escenarios 3D de los reels sin grabar: va dentro del motor reel-3d, solo con las partes que usa | MIT (Copyright 2010-2026 three.js authors), comprobada el 2026-12-20 | Su `LICENSE` en el paquete de npm, y copiada en `AVISOS-TERCEROS.md` del motor | El motor reel-3d (Drazo) |
| Archivo Black, Nunito, Playfair Display, Outfit, Oswald, League Gothic, Lato, JetBrains Mono | Letras de los estilos y efectos de los reels sin grabar (motores reel-3d, reel-pixel y reel-mundo) | SIL OFL 1.1, comprobada el 2026-12-20 | En la tabla de nombres de cada fichero que baja HyperFrames 0.8.145 (enlace a scripts.sil.org/OFL y su copyright) | HyperFrames: las baja de Google Fonts la primera vez y las guarda en su caché (el primer render con cada una necesita red) |
| Space Mono, Montserrat, EB Garamond | Lo mismo | [SIN COMPROBAR]: el recorte que sirve Google Fonts no lleva el texto de la licencia, solo su copyright | Su fichero en la caché de HyperFrames | HyperFrames, igual que las de arriba |
| ffmpeg | Cortes, audio y render | **Por confirmar:** depende de la compilación que se instale (LGPL o GPL) | Sin comprobar aquí | El paquete |
| Git, Node.js, Python | Programas base del instalador | [SIN COMPROBAR] | `INSTALAR.md`, bloque A | El paquete |
| Google Chrome | Lo usa el render | Condiciones de Google (no es código libre) [SIN COMPROBAR] | `README.md`, «Qué se instala» | El paquete, si no lo tiene el miembro |
| Claude Code y Claude | Donde corre el paquete | Condiciones de Anthropic [SIN COMPROBAR] | — | El miembro (su suscripción) |
