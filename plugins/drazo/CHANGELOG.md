# Registro de cambios

Una entrada por versión, la última arriba. Las líneas con `- ` son para el miembro: español llano, de 100 caracteres como mucho, sin nombres de herramientas ni de ficheros. Lo interno va después de `Equipo:`. Lo lee `scripts/paquete/generar.mjs` y lo exige el revisor.

## 0.41.0 · 2026-12-26

- Si te falta entrar en Hazlo Viral, tu Claude te lo dice y te explica cómo.
- Quien revisa tu vídeo ahora lo mira: los fotogramas, los golpes y los detalles.
- Cada reel te llega con su portada y su pie de foto, listos para publicar.
- Si vienes de Drazo Studio sin estilo elegido, se te ofrece elegirlo al empezar un reel.
- Los carruseles y «Tú decides» se escriben con el método y se comprueban antes de enseñártelos.
- Cambios pequeños, los que quieras durante los 14 días siguientes a empezar cada vídeo.

Equipo: sale del repaso del 24-dic. El conector va dentro del plugin, pero cada miembro entra con /mcp y el aviso de arranque mandaba callarse: ahora se dice una vez (marca aviso-entrar-hazlo-viral en la carpeta de Drazo). El revisor recibe en la petición el apartado imagenes y las abre él; no van a Drazo. El instalador y el doctor bajan el navegador y las skills de HyperFrames de la 0.8.145, la de los motores. Los 14 días ya eran el plazo del servidor: la skill decía «sin límite». El 26-dic se pone al día con el servidor: la skill pasa las puertas (comprobar.py) antes de enseñar un corte y el revisor puede abrir su resultado; drazo_empezar trae antes_de_seguir (elegir estilo) y cambios_hasta; con el vídeo cerrado se explica y se pregunta, también para los efectos; la caricatura mira primero si el ordenador puede; el doctor avisa, sin fallar, si el ffmpeg no trae drawtext. La portada y el pie los entrega el servidor.

## 0.40.4 · 2026-12-23

- Más música con ritmo para tus vídeos: enérgica, con groove, electrónica y de humor.
- Si eliges una hecha con IA, tu Claude te dice qué etiqueta marcar al publicar.

Equipo: la música nueva la pidió David el 23-dic. Es de HoliznaCC0, desde su página de OpenGameArt (CC0), y hecha con ACE-Step 1.5, un programa libre que deja usar su música para vender. La hecha con IA solo suena si se pide por su número, y la mezcla avisa (drazo#90): la skill lo cuenta y lo apunta en el LEEME del vídeo. En LICENCIAS.md, de dónde sale cada una; las 189 de antes ya están comprobadas en su página.

## 0.40.3 · 2026-12-23

- Tu Claude te avisa: sin la etiqueta de IA, Instagram deja de enseñar tu vídeo a gente nueva.
- Al preparar tu lanzamiento te pregunta también por qué cierras ese día.

Equipo: norma de Instagram del 2-dic-2026, leída en su página para creadores: el vídeo, el audio y ahora también la imagen que parecen reales van con etiqueta; sin ella no se recomiendan y, si se repite, tampoco la cuenta; llevarla no penaliza. Entra en las tres skills que sacan algo que parece real: la foto, la voz y el vídeo con la cara de la persona. El motivo del cierre es la primera de las cinco reglas de urgencia que aprobó David el 23-dic: el resto llega del servidor con el enfoque de siempre. La 0.40.0 y la 0.40.2 no se publicaron: la primera traía los planos de recurso, que David quitó tras verlos.

## 0.40.1 · 2026-12-23

- Tu Claude te guía paso a paso para subir tu página de venta a tu propia cuenta.
- El botón de tu página abre la conversación: lleva a tu privado o a tu WhatsApp.

Equipo: la skill tu-pagina gana «Guiarle para subirla» y deja de remitir a una guía de la comunidad que no existe. David quiso el 23-dic las tres reglas que estaban fuera (quién la sube, a dónde lleva el botón y qué esperar de la página), a la medida del miembro y sin sus porcentajes. Nombra los botones como están hoy en «Tu página». Mira en la página oficial del servicio qué cuesta y si el plan vale para un negocio: no se nombra ningún alojamiento.

## 0.39.0 · 2026-12-23

- Nuevo formato sin grabarte: «Tú decides», una historia de tu oficio con un reloj y dos salidas.
- Tu Claude te propone tres dilemas de tu trabajo; eliges uno y grabas solo el audio.
- Tres estilos de carrusel dibujados: viñetas, frase con dibujo y guía ilustrada. No piden fotos.

Equipo: skill formato-tu-decides (motor reel-dilema del editor, apartado 6.11 del plan del reel sin grabar), la undécima de formato, con su ficha, sus frases y tres casos de referencia. Es la única en la que el guion lo escribe Claude, porque sale del dilema elegido. La skill drazo la nombra y cuenta 11 formatos. Los carruseles dibujados son H-17 a H-19 (drazo#84): los dibuja el motor carruseles con código desde `dibujos.json`; cuatro letras nuevas de Google Fonts, todas OFL.

## 0.38.0 · 2026-12-23

- Nuevo y opcional: fotos tuyas de estudio a partir de unas del móvil.
- Usa tu cuenta de Higgsfield, que se paga aparte, y espera tu sí antes de cada foto.

Equipo: segunda skill opcional, opcionales/foto-pro (conector alojado de Higgsfield, entrando con la cuenta, sin llaves). Limpia la ubicación y los datos del móvil antes de subir, avisa de que Higgsfield puede entrenar con lo que se sube y pide 18 años (leído en sus condiciones el 23-dic). Precio del plan, leído en higgsfield.ai/pricing.md el 23-dic. Sin probar con una cuenta real: que el plan de entrada deje usar el conector y qué modelo acepta varias fotos de referencia.

## 0.37.0 · 2026-12-22

- Nuevo y opcional: un audio de tu guion con tu voz clonada, sin tener que grabarlo.
- Usa tu cuenta de ElevenLabs, que se paga aparte, y espera tu sí antes de cada audio.
- «Hazlo todo por mí» llega ya hasta tu perfil: tu bio, tus destacadas y tus vídeos fijados.
- Pide cualquier canción del catálogo por su número: si no la tienes, se baja sola.

Equipo: primera skill opcional, opcionales/voz-clonada (conector alojado de ElevenLabs, sin llaves). Se activa con scripts/opcional.mjs, y «al-dia», en el aviso de arranque, la actualiza con el paquete. La skill de los vídeos con HeyGen la usa para la voz; cinco skills de formato dejan esa única excepción a «sin voces sintéticas»; la skill drazo la nombra en una línea. Precio del plan, leído en las páginas de ElevenLabs el 22-dic. hazlo-todo-por-mi hace el cuarto paso, el perfil, con la skill del experto (su recorrido del perfil), y pide antes la oferta si falta. «Música por número» ya no dice que las pistas están todas en el ordenador: el motor sonido baja la que falte y dice si una se ha retirado.

## 0.36.0 · 2026-12-22

- Tu Claude te ayuda a vender: qué contestar, tu oferta, tu regalo y tu lanzamiento.
- Los carruseles se hacen con 16 estilos sacados de carruseles virales, con tus fotos.
- Pídele qué viral grabar de los de tu semana, y que te planee una serie.
- Pídele que mire una cuenta concreta, con tu cuenta de Apify.
- YouTube entra en todos los planes.

Equipo: cuatro skills nuevas del grupo vender (el experto, la oferta, el regalo y el lanzamiento) sobre ventas_contexto del conector, de solo lectura: entregan el texto y no dicen que guardan nada; con el plugin de Studio delante le dejan a él el recorrido, que sí lo guarda. Abrir el experto no gasta usos (en Studio no tiene tope al mes, solo el freno diario). El regalo va directo (David, 22-dic). «Hazme un carrusel» usa H-01 a H-16 del motor; sale el efecto E-46. La skill central recomienda, planea series (tus_series y guardar_serie) y mira cuentas (mirar_cuenta, permiso investigar); tus-dias archiva guiones. Al guardar un guion van también su palabra, su familia de gancho, su formato y su escena. Tres efectos como mucho por vídeo, salvo al copiar una referencia. La skill de los vídeos con HeyGen dice cómo se conecta (developers.heygen.com/mcp, leído el 22-dic). Las herramientas nuevas del conector esperan a sus interruptores: sin ellas, cada skill dice que aún no está abierto.

## 0.35.0 · 2026-12-21

- Los reels sin grabar se hacen con los diez formatos; si pides tu muñeco, es tu mini.

Equipo: fuera de la skill drazo los 14 estilos A-nn y la sección «Tu personaje» (decisión de David del 21-dic). «Quiero mi personaje» y «hazme mi muñeco» pasan a formato-tu-mini, con dos casos de disparo nuevos. Los efectos E-24 a E-41 van solo sobre el vídeo de siempre. El editor quita lo mismo del plan del reel sin grabar y de las fichas de sus motores.

## 0.34.0 · 2026-12-21

- Diez formatos de vídeo nuevos sin grabarte: pide uno por su nombre y el editor lo monta igual.

Equipo: diez skills nuevas, una por formato de reel sin grabar (formato-tu-mini, formato-caricatura, formato-pizarra, formato-avatar, formato-siluetas, formato-mundo-dibujado, formato-fichas, formato-carton, formato-por-dentro y formato-maniqui), con el método del apartado 6 del plan del reel sin grabar. La skill drazo manda a ellas cuando el usuario nombra un formato; su cabecera no cambia. Cada una con sus frases de ejemplo, su ficha en skills.json y tres casos de referencia.

## 0.33.0 · 2026-12-21

- El editor se llama ahora Drazo Editor. Funciona igual y con tu misma clave.

Equipo: «Drazo Pro» pasa a «Drazo Editor» en todo lo que ve el usuario (README, INSTALAR, instaladores, doctor, avisos, plugin.json, marketplace.json, paquete y skills). No cambian el repo davidmadrazo/drazo-pro, el identificador drazo@drazo, las licencias drz_ ni las rutas de instalación. Lo decidió David el 21-dic («se llama drazo editor para todos»).

## 0.32.0 · 2026-12-21

- Graba una vez tu cierre y Drazo lo pega al final de los vídeos que piden algo.

Equipo: motor nuevo cierre en el editor (guardar, ver, pegar y borrar sobre marca/cierre/, con ffmpeg) y sección «Tu cierre» en la skill drazo, con sus frases en when_to_use. Se pregunta una vez al empezar un reel o un vídeo de YouTube si hay cierre guardado y se pega en la entrega, tras la versión aprobada y masterizada. Lo enseña la clase de vender 4.4 (EMB-147).

## 0.31.0 · 2026-12-21

- Pide la música por su número («ponle la música M-12») y suena esa pista exacta.

Equipo: el motor sonido del editor reparte musica-numeros.json y mezcla.py --musica-pista acepta M-nn (drazo 826e549); la skill drazo ya no pide musica-lista.json, que no se reparte. Si el número no existe, la mezcla avisa y no suena otra. Lo pidió la Terminal para «Montar» (tramo 6, fase 6).

## 0.30.0 · 2026-12-21

- Las escenas de tu historia se guardan en tu ficha en cuanto les das tu sí.

Equipo: la comunidad guarda la historia directa con guardar_historia de Studio, sin propuesta (por_revisar_en: null), como acordamos con la Terminal el 21-dic. tu-historia no quita ni cambia escenas que ya tenía salvo que él lo pida y dice dónde verla según la respuesta: si trae dónde revisarla, como propuesta; si no, ya guardada. La entrevista sigue como propuesta por revisar.

## 0.29.0 · 2026-12-21

- Tu Claude lee entero el guion de tu vídeo antes de revisarlo, multiplicarlo o cambiar su gancho.
- Si algo aún no está abierto en tu Hazlo Viral, tu Claude te lo dice, sin mandarte a reconectar.
- «Hazlo todo por mí» mira tu estrategia y tu voz directamente para saber por qué paso vas.

Equipo: leer_guion entra en conector.json (leer; la comunidad lo registra cuando Studio despliegue el 16j, contra leer_propuesta) y lo usan revisa-mi-guion, multiplica-tu-guion, ganchos y guion-de-reel, con la salida de pegarlo si no está. Las ocho skills que usan tu_ficha, guardar_en_tu_ficha, tus_comentarios, guardar_ideas o guardar_cifras (sin registrar en la comunidad a 21-dic) distinguen «sin conexión» (a /mcp) de «falta esta herramienta» (todavía no abierto). hazlo-todo-por-mi lee el estado con tu_estrategia, tu_voz y tu_marca; tu_ficha solo para avisar de la entrevista si existe. Texto del paquete de hazlo-todo-por-mi al día: la voz ya la hace.

## 0.28.0 · 2026-12-20

- En «Hazlo todo por mí», tu Claude ya hace también tu voz.
- Tu página y el guion de tu vídeo de venta pasan la verificación del método antes de enseñártelos.

Equipo: junta de los anexos 16f y 16g. El hub manda los encargos con desde estrategia, informe-del-nicho o voz a tu-estrategia; hazlo-todo-por-mi hace la voz con tu-estrategia (el perfil sigue sin skill); tu-pagina y video-de-venta llaman a verificar_guion, para que las aperturas de pagina_venta y video_venta no se queden sin verificar y no acaben en verifica_antes.

## 0.27.0 · 2026-12-20

- Tu Claude te hace la estrategia entera y la pone al día si cambia tu negocio.
- Te saca el informe de tu nicho comparado con otro y aprende cómo hablas, sin subir tus audios.

Equipo: encargo 16g, anexo de la fase 14. tu-estrategia hace los encargos de estrategia, informe del nicho y voz; pon-a-prueba-tu-idea lee el informe si existe. conector.json suma tu_estrategia, guardar_estrategia, informe_del_nicho, guardar_informe_del_nicho, tu_voz y guardar_voz (contrato de la comunidad). La 0.26.0 es la del anexo de la caja del guion.

## 0.26.0 · 2026-12-20

- Tu Claude hace los encargos de la caja de guiones: guion, variantes, más piezas y guion por enlace.
- De un vídeo ajeno coge solo la forma, nunca sus frases; si no lo puede leer, te pide el texto.

Equipo: anexo de la fase 12 de la comunidad al encargo 16f. Sección «Si viene de un encargo» en guion-de-reel, ganchos, multiplica-tu-guion y revisa-mi-guion, con tus_encargos y encargo_estado (ya estaban en conector.json) y tus_cifras en multiplica-tu-guion. Una frase de encargo en las tres primeras. Una línea en el hub para repartir los encargos por su origen. leer_guion no está registrada en el conector todavía: las skills piden que pegue el guion si no la tienen. La 0.27.0 es la del anexo de estrategia.

## 0.25.0 · 2026-12-20

- Tu Claude te escribe la página de venta de tu oferta y la deja en una carpeta de tu ordenador.
- Te escribe el guion del vídeo de tu página y te ayuda con la escalera de tu producto propio.

Equipo: encargo 18l. Skills tu-pagina, video-de-venta y producto-propio (grupo vender) y scripts/paginas/comprobar-pagina.mjs, sin red. conector.json no cambia. No se crea seminario-y-lanzamiento: ni el lote 8c ni Studio sirven método de seminario ni de lanzamiento. Las tareas pagina_venta y video_venta de metodo son las del encargo 18h y aún no están servidas; los estilos llegan en el texto que copia la comunidad. La 0.23.0 es la del 18i y la 0.24.0 la del 18j. Línea nueva en la lista de lo que no hace el hub.

## 0.24.0 · 2026-12-20

- Tu Claude puede dejarte programadas tres rutinas: tu nicho, tus comentarios y tus próximos días.
- Las crea con tu sí, a la hora que elijas, y no publican ni mandan nada por ti.

Equipo: encargo 18j. Skill rutinas con tareas.md (el texto de las tres tareas, para crearlas con la herramienta de tareas programadas de la app o guiar a Cowork). Sin herramientas nuevas en el conector. Sin tareas del sistema ni claude -p. Sin última ejecución: apuntar_rutina queda pendiente de David. Una línea nueva en la lista de lo que no hace el hub. La 0.23.0 es la del 18i; la 0.25.0 será la del 18l.

## 0.23.0 · 2026-12-20

- Tu Claude te ayuda con la entrevista de tu negocio y a contar tu historia en escenas.
- «Hazlo todo por mí»: tu Claude te lleva paso a paso, con tu sí en cada uno.
- Saca ideas de tus comentarios y lee una captura de tus cifras si no conectas Instagram.

Equipo: encargo 18i. Skills ayuda-entrevista, tu-historia, hazlo-todo-por-mi, ideas-de-comentarios y leer-captura; conector.json suma tu_ficha, tus_comentarios, guardar_en_tu_ficha, guardar_ideas y guardar_cifras (contrato de la comunidad, aún sin construir: salen apagadas hasta entonces). La cadena solo nombra tu-estrategia y drazo; voz y perfil salen «todavía no disponibles». La 0.22.0 es la del lote de guiones y ganchos. Línea nueva en la lista de lo que no hace el hub.

## 0.22.0 · 2026-12-20

- Tu Claude escribe tus guiones y tus ganchos y los guarda en tus vídeos propuestos.
- Tu Claude revisa tu guion para que suene a ti y saca más piezas de un guion.

Equipo: lote 8a (encargo 16f): skills guion-de-reel, ganchos, revisa-mi-guion y multiplica-tu-guion, finas, con el método servido por el conector; el hub hazlo-viral les cede las frases del guion y los ganchos. 

## 0.21.0 · 2026-12-20

- Al abrir Claude Code, Drazo mira si tienes encargos de Hazlo Viral y te avisa del primero.

Equipo: encargo 16d. Segundo hook en SessionStart (scripts/aviso-encargos.sh, solo escribe un contexto fijo; no mira la bandeja porque un hook no llega al conector). Por defecto avisa y espera un sí. Conector: tus_encargos y encargo_estado en conector.json, en la skill hazlo-viral y en el allowed-tools de la skill del editor (la cabecera description y when_to_use no cambia). Sección «Cuando hay un encargo de la comunidad» corregida contra el contrato real.

## 0.20.0 · 2026-12-20

- Todos los efectos se piden igual, por su número: del E-01 al E-46.
- Tu Claude pone día a tus vídeos y te escribe las historias de cada día.
- Tu Claude te ayuda con tu estrategia y pone a prueba tus ideas antes de grabarlas.

Equipo: integración para el lanzamiento (integra/editor-lanzamiento). Junta #12, #15, #16, #18, #19, #17, #20, #21 y #10 sobre integra/tramo-5: una sola sección de efectos con la tabla E-01 a E-46 y un apartado por tramo, la cabecera de la skill del editor dentro de los 1.536 caracteres del listado, las skills tus-dias, historias-por-dias, tu-estrategia y pon-a-prueba-tu-idea (lotes 8c y 8b, parte A; su 0.24.0 provisional no llegó a existir) y la skill de la #10 (vídeos con HeyGen, con la cuenta del miembro) en skills/, sin ficha de coste y sin anunciar todavía en las novedades.

## 0.19.0 · 2026-12-20

- Haz capturas de una web o de una app, con lo privado tapado, para meterlas en tu vídeo.
- Tus carruseles pueden usar un estilo guardado en un fichero: cambia cómo se ven, no lo que dicen.

Equipo: encargo 18e (f18, f20 y f14): motor capturas con Playwright (sin teclear) y estilos de carrusel; sin herramienta MCP nueva (drazo_carrusel gana el campo estilo). La música por número (skill y motor listos) no se anuncia: la lista musica-lista.json aún no llega al miembro. Salta de la 0.14.0 a la 0.19.0 porque 0.15 a 0.18 las llevan otros encargos.

## 0.18.0 · 2026-12-20

- Reels sin grabarte: grabas solo tu voz y Drazo monta el reel con tu personaje.
- Crea tu personaje eligiendo su pelo, su ropa y su cara, y mira su hoja antes de darlo por bueno.
- Los reels sin grabar son gratis y no cuentan en tu plan de vídeos.
- Elige el estilo de tu reel sin grabar: peluche, papel, holograma, juguete, acuarela y más.
- Siete efectos nuevos con número para explicar: listas, curvas, marcadores, columnas y collage.
- Dos estilos nuevos, ventanas de código y mundo ilustrado, y once efectos más con número.

Equipo: formato sin_grabar (d042, encargo 18b sesiones B1 y B2), secciones «Cuando pide un reel sin grabarse», «Tu personaje» y «Cuando pide un efecto por su número» (E-24 a E-29, E-40 y A-nn); motor reel-3d con three 0.187.0 (MIT) en LICENCIAS.md. B3: motores reel-pixel (A-08, E-30 a E-39) y reel-mundo (A-09, E-41), sin dependencias nuevas (three se comparte desde reel-3d). Auditoría: las letras de los estilos (Google Fonts por HyperFrames) en LICENCIAS.md.

## 0.17.0 · 2026-12-20

- Pantalla partida: arriba lo que enseñas y abajo tú, con tu cabeza asomando si quieres.
- Notitas alrededor de ti que nunca te tapan la cara (E-23).
- Tú sobre otro fondo (E-21) y una palabra detrás de ti (E-22).

Equipo: motor persona (encargo 18a): composición partida y E-21 a E-23 sobre el motor recorte; secciones de la skill «Cuando pide un efecto por su número» y la de pantalla partida y notitas; MediaPipe en LICENCIAS.md.

## 0.16.0 · 2026-12-20

- Ya puedes montar vídeos de YouTube en horizontal, con el mismo estilo que tus reels.
- Drazo te prepara la miniatura, el título y los capítulos de cada vídeo de YouTube.
- Puedes pedir una pizarra dibujada a rotulador para explicar una idea.

Equipo: lienzo horizontal en el servidor (d046), motores en 1920x1080, motor youtube (miniaturas, capítulos, pizarra) y fase empaque (encargo 18d). Sin cambios para los reels.

## 0.15.0 · 2026-12-20

- Pide un efecto por su número (del E-42 al E-46) y Claude lo pone siguiendo tu mano o una pared.
- Antes de montarlo, ves una muestra de unos segundos del efecto que has pedido.
- Para actualizar, dile a tu Claude «Actualiza el paquete de Hazlo Viral a la última versión».

Equipo: motores seguimiento y anclar (18c), sección «Cuando pide un efecto por su número» en la skill; mediapipe y su modelo en LICENCIAS.md; requisitos-python.txt pendiente de decisión (mediapipe y opencv-python-headless chocan en cv2).

## 0.14.0 · 2026-12-19

- Una sola instalación para el editor de vídeo y para Hazlo Viral.
- Tu Claude lee tu ruta, tu racha y tu semana sin que abras Studio.
- Para actualizar, dile a tu Claude «Actualiza el paquete de Hazlo Viral a la última versión».

Equipo: paquete único «drazo» (16e): skill hazlo-viral con el conector de la comunidad, paquete.json, revisor, pruebas de frases y de referencia, opcionales y LICENCIAS.md.

## 0.13.0 · 2026-12-19

- Pega el enlace de un vídeo que te gusta y Drazo monta el tuyo con esa misma edición.
- Los pedidos que dejas en la comunidad los recoge tu Claude y te los devuelve hechos.

Equipo: secciones «Cuando pide un vídeo como una referencia» y «Cuando hay un encargo de la comunidad» (encargo 17e); el encargo solo se recoge si el conector de la comunidad trae sus herramientas.

## 0.12.0 · 2026-12-19

- Drazo dibuja tus carruseles de Instagram con tu marca, en tu ordenador.

Equipo: drazo_carrusel y la sección «Cuando el usuario pide un carrusel» (encargo 17d); el texto lo escribe Claude y los PNG no se suben.

## 0.11.1 · 2026-12-20

- Los efectos con número se ponen también en un vídeo ya entregado.

Equipo: la sección de efectos se ejecuta desde la carpeta del proyecto y cubre el motor ya instalado y el proyecto cerrado (auditoría del 17c).

## 0.11.0 · 2026-12-19

- Pide un efecto por su número, del E-01 al E-20, y Drazo lo pone en la frase que digas.

Equipo: motor efectos y la sección «Cuando pide un efecto por su número» (encargo 17c); como mucho tres por vídeo.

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
