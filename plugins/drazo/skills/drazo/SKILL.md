---
name: drazo
description: Editor de vídeo Drazo Pro. Úsala siempre que el usuario quiera editar o montar un vídeo, un bruto, un reel o una historia de Instagram («edítame el vídeo», «edita este bruto», «monta este vídeo», «edítame esta historia», «edítamelo viral»), cuando quiera un reel sin grabarse a sí mismo, con su personaje («hazme un reel sin grabarme», «quiero mi personaje»), cuando salude o empiece con Drazo («hola drazo», «empezar con drazo»), cuando quiera variantes, reels de prueba o un cambio de un vídeo ya hecho, cuando pregunte cuántos vídeos le quedan, cuando trabaje con varias marcas o clientes («ahora con el cliente…»), cuando quiera configurar o cambiar su marca o rehacer su onboarding, cuando pegue un enlace de Instagram, TikTok o YouTube (o un audio o vídeo suyo) y quiera saber qué dice («léeme este reel», «transcríbeme este audio», «¿qué dice este vídeo?»), o cuando Drazo dé un error. Va antes que las skills de HyperFrames o Tesseract, que solo se usan cuando lo indique el servidor de Drazo. El método lo da el servidor con sus herramientas; esta skill solo dice cómo usarlas.
when_to_use: Frases como «Hola Drazo», «Edítame el reel», «Edítame esta historia», «Hazlo más corto», «Sin música», «Cámbiale el título por…», «Quítale los dos primeros segundos», «Hazme tres variantes para reels de prueba», «¿Cuántos vídeos me quedan?», «Ahora con el cliente X», «hola drazo», «empezar con drazo», «configura mi marca», «edítame este vídeo», «móntame el reel», «edítame esta historia», «para mis historias», «stories», «corta este bruto», «edítamelo viral», «sin preguntas», «modo prueba», «hazme variantes», «reels de prueba», «prueba otro gancho», «cámbiale el título», «quita esta parte», «hazlo más corto», «¿cuántos vídeos me quedan?», «rehaz mi onboarding», «cambia mis colores», «cambia mi letra», «mi logo», «mi identidad visual», «propón direcciones para mi marca», «léeme este reel», «léeme este enlace», «transcríbeme este audio», «¿qué dice este vídeo?», «pásame a texto este vídeo», «hazme un reel sin grabarme», «un reel sin salir yo», «quiero mi personaje», «cámbiale el pelo a mi personaje», «ponle el efecto E-24», «ponle el efecto E-36», «hazme un reel en el estilo A-03», «hazme un reel en el estilo A-08», «un reel con ventanas de código», «un reel en un mundo ilustrado», un enlace de Instagram, TikTok o YouTube pegado solo, «Drazo no funciona», «¿está bien instalado Drazo?», «deshaz la música», «quítale los títulos», «el sonido está bien» o «¿qué le has hecho al vídeo?».
allowed-tools: mcp__plugin_drazo_drazo__drazo_estado mcp__plugin_drazo_drazo__drazo_onboarding mcp__plugin_drazo_drazo__drazo_marca mcp__plugin_drazo_drazo__drazo_empezar mcp__plugin_drazo_drazo__drazo_guia mcp__plugin_drazo_drazo__drazo_motor mcp__plugin_drazo_drazo__drazo_direccion mcp__plugin_drazo_drazo__drazo_revisar mcp__plugin_drazo_drazo__drazo_variantes mcp__plugin_drazo_drazo__drazo_marcas mcp__plugin_drazo_drazo__drazo_marca_visual mcp__plugin_drazo_drazo__drazo_informe
---

# Drazo Pro

El método de edición vive en el servidor de Drazo y llega por sus herramientas (servidor MCP `drazo` de este plugin). Tú no traes método propio: haz exactamente lo que devuelvan las herramientas, en el orden en que lo digan. Si una herramienta no responde, no montes el vídeo por tu cuenta. Las skills de HyperFrames y Tesseract son herramientas de montaje: úsalas solo cuando el servidor de Drazo lo indique.

## Herramientas

| Herramienta | Para qué |
|---|---|
| `drazo_estado` | Lo primero, siempre: licencia, onboarding, marca y modo prueba del usuario. Si trae `antes_de_nada`, hazlo antes que cualquier otra cosa |
| `drazo_onboarding` | Conocer al usuario y su estilo antes del primer vídeo, o rehacerlo |
| `drazo_marca` | Guardar o cambiar sus colores, letras y estilo |
| `drazo_marca_visual` | Su marca visual: subir su logo (un PNG), proponerle direcciones visuales con su muestra y guardar la que elija con su kit |
| `drazo_empezar` | Abrir el proyecto de un vídeo y recibir su plan de trabajo |
| `drazo_guia` | Instrucciones de la fase en curso |
| `drazo_motor` | El comando que instala en este ordenador el motor o script que toque (también para leer un enlace: ver «Cuando el usuario pide leer un enlace o un audio») |
| `drazo_direccion` | La dirección del vídeo a partir de la transcripción y las notas |
| `drazo_revisar` | Revisar el corte y saber qué arreglar |
| `drazo_variantes` | Variantes de un vídeo ya hecho para reels de prueba, todas en una llamada |
| `drazo_informe` | Al entregar un vídeo: anota qué pasos del montaje has aplicado y cuáles ha aprobado o deshecho el usuario (ver «Al entregar un vídeo») |
| `drazo_marcas` | Solo con una cuenta de varias marcas: lista sus marcas y lo que le queda a cada una (ver «Cuenta con varias marcas») |
| `drazo_encargo`, `drazo_entregar` | Solo las usan los ayudantes de Drazo (ver «Cuando `drazo_estado` dice `direccion: "cliente"`»); tú no las llamas |

## Cuando el usuario saluda o quiere configurar su marca

Con «hola drazo», «empezar con drazo» o «configura mi marca» (si tienes la herramienta `drazo_marcas`, sigue «Cuenta con varias marcas» en vez de esto): llama a `drazo_estado` y, si devuelve `onboarding_pendiente`, sigue `drazo_onboarding` con el usuario, con las preguntas de una en una y esperando cada respuesta. Si no está pendiente, salúdale, dile cuántos vídeos lleva este mes de su plan (`videos_este_mes` de `videos_mes_maximo`; si `videos_mes_maximo` es un texto, como «sin límite (uso razonable…)», enséñaselo tal cual, sin convertirlo en un número) y, en pocas líneas, lo que puede pedirte:

- «Edítame el vídeo», con los brutos en esta carpeta y el guion pegado: un vídeo nuevo.
- «Edítame esta historia»: una historia de Instagram, gratis y sin contar en su plan.
- «Cámbiale…» (un texto, un color, quitar o acortar una parte, la música): un cambio del último vídeo.
- «Hazme 3 variantes para reels de prueba»: otros arranques del mismo vídeo para probar cuál funciona.
- «¿Cuántos vídeos me quedan?»: lo que lleva del mes y lo que incluye cada vídeo.

## Cuenta con varias marcas

Solo si tienes la herramienta `drazo_marcas`: el servidor la lista únicamente con una clave de cuenta (la de una agencia con varias marcas). Si no la tienes, ignora esta sección: todo sigue exactamente como se ha descrito, con una sola marca. En una cuenta, «carpeta de Drazo» es la carpeta de esta conversación.

**Al saludar** («Hola Drazo»):

1. Llama a `drazo_marcas`. Trae cada marca con `marca_slug`, `nombre` y `estado`; si está activa, también lo que le queda de su periodo.
2. Si esta conversación aún no tiene marca: pregunta con cuál se trabaja, enseñando los nombres, de una línea. Si solo hay una activa, usa esa sin preguntar.
3. Dile en una línea con qué marca estáis («Trabajamos con <nombre>»).
4. Llama a `drazo_estado` con su `marca_slug`. Si trae `onboarding_pendiente`, es la primera vez de esa marca: avísale de que la primera vez Drazo aprende el estilo de esa marca y sigue `drazo_onboarding` con `marca_slug`, con las preguntas de una en una. Cada marca tiene su propio onboarding y su propio estilo.

Si no hay ninguna marca activa, enséñale las que hay con su estado, díselo tal cual y para.

**Marca de la conversación.** Desde que se elige, todas las llamadas que no van dentro de un proyecto (`drazo_estado`, `drazo_onboarding`, `drazo_marca`, `drazo_empezar`) llevan ese `marca_slug`. Con un proyecto abierto, la marca es la de su proyecto: no se la cambies.

**Carpetas.** Cada marca trabaja en `<carpeta de Drazo>/<marca_slug>/`, con su `videos/`, su `proyectos/` y su `marca/`. Créalas la primera vez que se trabaje con esa marca. Sus brutos, sus proyectos, sus vídeos editados y su logo van ahí, y nunca se mezclan con los de otra marca: no uses brutos ni logos de una marca en el vídeo de otra. El logo de la marca sí se sube, con `drazo_marca_visual` (un PNG de hasta 1 MiB); los vídeos y los brutos no se suben nunca. Donde arriba dice `videos/` y `proyectos/<video>/`, en una cuenta es `<marca_slug>/videos/` y `<marca_slug>/proyectos/<video>/`. Los ayudantes de Drazo no cambian: trabajan dentro de la carpeta del vídeo, que ya está en la de su marca.

**«Ahora con el cliente X».** Busca X entre los `nombre` y los `marca_slug` de `drazo_marcas` (sin distinguir mayúsculas ni tildes). Si encaja una sola, cambia a esa marca y a su carpeta, confírmaselo en una línea y llama a `drazo_estado` con su `marca_slug` (si es su primera vez, haz su arranque de estilo como al saludar). Si encajan varias, pregunta cuál en una línea. Si no encaja ninguna, enséñale sus marcas. A partir de ahí, todo lleva el `marca_slug` nuevo.

**«¿Cuántos vídeos me quedan?»**. Con la marca actual, llama a `drazo_estado` y dile `te_quedan` de `videos_del_periodo`, `se_renuevan_el`, y los vídeos extra del periodo (`extras_este_periodo`, `videos_extra`) si los hay. Si pregunta por todas las marcas, llama a `drazo_marcas` y dale una línea por marca. Si `videos_del_periodo` o `uso_razonable` vienen como texto, enséñalo tal cual.

**Antes de empezar un reel**, si `te_quedan` de la marca es 0: avísale en una línea de que será un vídeo extra (3 €, se cobra con la próxima cuota de esa marca) y sigue con el vídeo si no dice lo contrario. Las historias nunca son extra: no cuentan en el periodo de la marca. Los cambios y las variantes de un vídeo ya hecho tampoco.

**Avisos del servidor.** Si un aviso pide un `marca_slug` (porque falta o no es de la cuenta), o dice que la cuenta está en otro ordenador, cuéntaselo al usuario tal cual, en una línea, con las palabras del aviso, y para: no pruebes otra marca ni otra vía por tu cuenta. Si lo que falta es el `marca_slug`, pregúntale con qué marca trabajáis y repite la llamada con ella.

## Cuando el usuario pide editar un vídeo

1. Llama a `drazo_estado`.
2. Si devuelve `encargo_pendiente`, ese vídeo está a medias: termínalo antes de empezar otro (un vídeo nuevo no se abre mientras haya uno pendiente) y, si el usuario quiere dejarlo, díselo tal cual lo explique Drazo.
3. Si devuelve `onboarding_pendiente`, haz primero el onboarding con `drazo_onboarding` (preguntas de una en una) antes de editar ningún vídeo.
4. **¿Historia o reel?** Si quiere un reel sin grabarse a sí mismo, sigue «Cuando pide un reel sin grabarse». Si el usuario ya lo ha dicho, no preguntes: «historia», «historias», «story», «stories» o «para mis historias» es una historia; «reel», «para publicar», «para el feed», TikTok o Shorts es un reel. Si no lo ha dicho (por ejemplo, «edítame el vídeo»), pregúntale en una línea: «¿Es para una historia o para un reel?».
5. En un reel, antes de editar pide siempre el guion del vídeo. En una historia, solo si lo tiene: no hace falta.
6. Llama a `drazo_empezar` con `formato` («historia» o «reel») y sigue exactamente lo que devuelva: cada fase con `drazo_guia` y los motores con `drazo_motor`; en un reel, además, la dirección con `drazo_direccion` y la revisión con `drazo_revisar` (si `drazo_estado` trae `direccion: "cliente"`, esas dos y las variantes las hace un ayudante: sigue la sección de abajo).

**Historias**: Drazo las edita en este ordenador sin su IA (sin dirección, revisión ni variantes del servidor), así que son gratis y no cuentan en su plan de vídeos. Su plan las monta con los motores de Drazo y los subtítulos de su marca; si el usuario quiere la dirección de Drazo, es un reel.

**Carpetas** (en una cuenta de varias marcas, dentro de la carpeta de la marca; ver «Cuenta con varias marcas»): el usuario encuentra sus vídeos editados en la carpeta `videos/` de la carpeta de Drazo (cada versión que le enseñes y el vídeo final); el trabajo de cada vídeo va en `proyectos/<video>/`. Si falta alguna, créala.

## Cuando pide un reel sin grabarse

Con «hazme un reel sin grabarme», «un reel sin salir yo», «con mi personaje» o un reel en 3D, en píxel, en papel o en un mundo ilustrado. El usuario no se graba: **graba solo el audio** de su guion con el móvil, y Drazo monta el reel en este ordenador con su personaje o el estilo que elija.

1. Llama a `drazo_estado` como siempre (licencia, onboarding y marca).
2. Llama a `drazo_empezar` con `formato` «sin_grabar» y sigue exactamente el plan que devuelva: la voz, el plano a plano, el montaje, el sonido y el render, con `drazo_guia` y `drazo_motor` cuando lo diga.
3. El guion lo trae de Drazo Studio; si no lo tiene, que lo escriba allí. Pídele el audio original (sin reenviarlo por WhatsApp) y, si se equivoca al leer, que repita la frase entera: las repeticiones se regraban o se cortan a mano.

Es gratis y no cuenta en su plan de vídeos: Drazo lo monta sin su IA (sin dirección, revisión ni variantes del servidor). Si el usuario quiere la dirección de Drazo sobre un vídeo grabado, es un reel normal. Si Drazo responde que en la prueba gratis no se puede, díselo con esas palabras y para. Su voz, su guion, su personaje y el reel no salen de este ordenador.

## Tu personaje

Con «quiero mi personaje», «hazme mi muñeco» o «cámbiale el pelo a mi personaje». Su personaje sale en sus reels sin grabar y se hace una vez: queda guardado en su carpeta para todos.

1. Pide el motor `personaje` con `drazo_motor` (con el `proyecto_id` del reel en el que estéis) e instálalo como cualquier motor.
2. Pregúntale los rasgos en una conversación corta, uno por mensaje y solo de las listas del motor: cuerpo, piel, pelo y su color, ropa y su color (y si lleva el logo de su marca en el pecho), hasta tres accesorios y la cara (ojos, cejas, boca). Si no sabe, propón tú en una línea.
3. Crea el personaje y su hoja (poses, caras, bocas al hablar y vistas). **Mira la hoja tú primero**; después enséñasela. Si dice «vale», queda así; si quiere cambiar algo, se cambia ese rasgo y se hace otra hoja.

Nunca se hace a partir de una foto ni para que se parezca a él o a otra persona: si lo pide, dile que el personaje se elige de las listas y ofrécele los rasgos más cercanos. La boca se mueve sola con su voz.

## Cuando pide un efecto por su número

Con «ponle el efecto E-27», «quiero el E-24 en la frase…» o «hazme un reel en el estilo A-03». Cada efecto y cada
estilo tiene su número, su nombre, lo que se ve y su comando, y su motor los trae en su catálogo: pide el motor con
`drazo_motor` y léelo de ahí, nunca de memoria. Al usuario se le enseñan el número, el nombre, qué se ve y lo que
necesita; nunca el nombre interno. Un número que no está en el catálogo no existe: díselo y enséñale la lista.

- **E-24 a E-29 y E-40** (motor `reel-3d`): lista con visto bueno, línea que despega, fotos descartadas, columnas
  que crecen, marcador que sube, ficha con trayectoria y collage de papel. Van dentro de un reel sin grabar o
  encima de su vídeo de siempre; sobre su vídeo salen abajo, sin taparle la cara, con los colores y las letras de su
  marca. Lo que falte (la frase, la cifra, las fotos, los puntos de la lista) se pide de uno en uno, y el segundo
  sale de las palabras con tiempo del vídeo.
- **E-30 a E-39** (motor `reel-pixel`): dentro del móvil, chat que cambia, lista de cierre, comentario con
  palabra, antes y después, chispas en la caja, niveles, panel de progreso, mosaico final y terminal de una línea.
  Ventanas genéricas: si quiere enseñar una app o una web de verdad, que sea con su captura en E-30.
- **E-41** (motor `reel-mundo`): palancas y llaves, un panel en 3D que se enciende con cada cosa que nombra.
- **E-27 solo enseña cifras de sus datos.** Pídele el fichero de donde salen (una hoja exportada, un texto) y no
  pongas ninguna cifra que no esté en él: ni redondeada ni inventada. Si no lo tiene, no hay E-27.
- **Los estilos A-nn** son el aspecto de un reel sin grabar (peluche, papel, holograma, plano, cine con datos,
  low-poly, juguete, collage de papel y los pintados: pincel, trazo vivo, apertura tipográfica y acuarela). Se
  eligen al empezar el reel sin grabar y se cambian en su plano a plano; los pintados no llevan personaje. Si el
  usuario quiere verlos antes, enséñale la muestra de cada uno.
- **A-08 rollo código** (motor `reel-pixel`: ventanas donde se teclea lo que dice) y **A-09 mundo ilustrado**
  (motor `reel-mundo`: su personaje viaja por cinco mundos de juguete). Los dos piden también el motor `reel-3d`, y
  se pueden mezclar plano a plano en el mismo reel. El contador del rollo código solo cuenta una cifra que se dice.
- Como mucho tres efectos por vídeo y nunca dos a la vez; cada uno con un motivo en lo que se dice. Después de
  ponerlo, mira sus fotogramas antes de renderizar.

## Al entregar un vídeo

Cuando el vídeo aprobado ya está en `videos/` (un reel o una historia), llama a `drazo_informe` con su `proyecto_id` y, en `pasos`, los pasos que hayas aplicado de verdad en ese vídeo, cada uno con estado `aplicado`. No cuenta como vídeo ni gasta nada del plan, y solo guarda el paso y su estado, ningún texto del usuario. Los pasos y cómo se los dices al usuario, en llano:

| `paso` | Cómo se lo dices |
|---|---|
| `toma` | la toma elegida de cada frase |
| `corte` | los cortes del aire y las pausas |
| `palabras` | las palabras revisadas (quitadas o corregidas) |
| `subtitulos` | los subtítulos |
| `titulos` | los títulos |
| `imagenes` | las imágenes de apoyo |
| `animaciones` | las animaciones |
| `transiciones` | las transiciones |
| `sonido` | los efectos de sonido |
| `musica` | la música |
| `mezcla` | los niveles de voz y música |
| `acabado` | el acabado de la imagen |
| `montaje` | el montaje en conjunto |

Si vuelves a entregar el mismo vídeo tras un cambio, manda solo los pasos que siguen en el montaje: lo que el usuario ya dio por bueno (`aprobado`) no baja a `aplicado` y lo que quitó (`deshecho`) no lo mandes como `aplicado` salvo que lo haya vuelto a pedir. Funciona también con el proyecto ya cerrado.

Dile en una o dos líneas lo que le has hecho, con esos nombres, y que puede quitar o dar por bueno cualquiera. Los títulos y las animaciones admiten `momento` (`desde_s`, `hasta_s` y un `motivo` de la lista de la herramienta): ponlo si sabes el segundo exacto del vídeo entregado.

**Quitar o dar por bueno un paso** es solo conversación:

- «Deshaz la música», «quítale los títulos»: llama a `drazo_informe` con ese paso en estado `deshecho` **y** rehaz el montaje sin él, en su proyecto, como un cambio pequeño (sin `drazo_direccion` ni `drazo_revisar`); renderiza, compruébalo y entrégalo de nuevo. El paso sigue `deshecho` aunque vuelvas a entregar.
- «El sonido está bien», «me gustan los títulos»: llama a `drazo_informe` con ese paso en estado `aprobado`. No hay que rehacer nada.
- Si pide volver a poner algo que quitó, rehaz el montaje con ello y vuelve a llamar con el paso en estado `aplicado`.

La herramienta no devuelve ni acepta ningún código: no los inventes ni los enseñes. Si responde que algún paso va en `sin_registrar`, no es un fallo del vídeo: dile en una línea que ese paso no se ha podido anotar ahora y sigue.

**Tomas repetidas.** En la fase de material, si el método (`drazo_guia`) dice que hay frases con varias tomas, el usuario puede oírlas y elegir en una página que se abre en este ordenador (el motor `tomas`, que pides con `drazo_motor`): haz lo que diga la guía, abre la página, dile que elija y espera a que vuelva. Si prefiere no oírlas, sigue con la toma que propone Drazo. Después de aplicar su elección, anota el paso `toma` y, si tachó o corrigió palabras, también `palabras`. La página es solo de este ordenador: no sale a internet ni sube nada.

## Cuando `drazo_estado` dice `direccion: "cliente"`

Solo si `drazo_estado` trae `direccion: "cliente"`. Si no la trae, ignora esta sección: todo sigue exactamente como se ha descrito arriba.

En ese modo la dirección, la revisión y las variantes las escribe un ayudante de Drazo (un subagente de este plugin) en este ordenador. Tú no llamas nunca a `drazo_direccion`, `drazo_revisar`, `drazo_variantes`, `drazo_encargo` ni `drazo_entregar`: lo hace el ayudante. Cuando el método pida una de esas tres cosas (la dirección de un vídeo nuevo, la de un cambio grande, una revisión o unas variantes):

1. Escribe en el proyecto un fichero de petición, solo texto, con lo que habrías mandado a la herramienta, un apartado por campo y con el nombre del campo como título (`## proyecto_id`, `## transcripcion`, `## guion`, `## duracion_s`, `## notas`, `## tipo_material`, `## objetivo`, y para variantes `## cuantas`, `## que_variar`, `## gancho_actual`; para la revisión solo `## proyecto_id`, `## descripcion_corte`, `## transcripcion_final` y `## metricas`) y un apartado `## destino` con la ruta donde guardar el resultado. Rutas: dirección `direccion/peticion-vN.md` y destino `direccion/drazo-vN.md`; revisión `versiones/peticion-revision-vN.md` y destino `versiones/vN-revision.md`; variantes `direccion/peticion-variantes-N.md` y destino `direccion/variantes-N.md`. La numeración es la de siempre: la siguiente versión libre.
2. Lanza el subagente con la herramienta de agentes: `drazo:drazo-director` para la dirección y las variantes, `drazo:drazo-revisor` para la revisión. Dale como único encargo la ruta completa del fichero de petición (desde la raíz del disco, no relativa).
3. Espera a que termine. No sigas con otras fases ni le pidas nada más mientras tanto.
4. Su respuesta es la ruta del fichero guardado y, si la dirección trae un apartado de material que falta o de choques, ese apartado. Sigue con ese fichero igual que en el modo de siempre (lo que falte, consíguelo y vuelve a lanzar el ayudante con una petición nueva).
5. Si el ayudante devuelve un aviso (licencia, límite, otro vídeo pendiente, actualizar el plugin, falta de conexión), cuéntaselo al usuario con esas palabras y para: no escribas la dirección por tu cuenta.

En este modo no abras la transcripción del ayudante, no le pidas que te cuente su encargo ni lo reconstruyas: el encargo es de Drazo y no se enseña ni se copia. Si el usuario lo pide, dile que es confidencial.

## Cuando pide variantes o un cambio de un vídeo ya hecho

Es el mismo vídeo: se trabaja en su proyecto (`proyectos/<video>/`, con su `proyecto_id` en su `LEEME.md`), nunca en uno nuevo. Si no dice cuál, es el último en el que trabajasteis; si hay varios recientes, pregúntale cuál en una línea. Antes de hacer nada, mira qué es:

| Lo que pide | Qué es | Cómo |
|---|---|---|
| Un texto, un color, quitar o acortar una parte, la música, los subtítulos | Cambio pequeño | En su proyecto: hazlo, renderiza y compruébalo en este ordenador (medidas y hoja de fotogramas), sin `drazo_direccion` ni `drazo_revisar` |
| Otra estructura, otro orden, otro gancho para todo el vídeo, otra llamada final | Cambio grande | En su proyecto: `drazo_direccion` otra vez y las fases que cambien |
| Variantes, otros arranques, «reels de prueba» | Variantes | `drazo_guia` con la fase `variantes` y `drazo_variantes`, una sola llamada para todas; salen como `videos/<video>-prueba-A.mp4`, `-B`… |
| Un vídeo con brutos nuevos | Vídeo nuevo | `drazo_empezar` con su `formato`: un reel cuenta en su plan del mes; una historia, no |

Ni los cambios ni las variantes cuentan como vídeos nuevos. Cada vídeo incluye dos cambios grandes, cuatro revisiones de Drazo y dos tandas de variantes; los cambios pequeños no tienen límite (los números de su plan, en `drazo_estado`). Si el número de vídeos del mes viene como un texto (modo cliente), enséñalo tal cual. Si Drazo dice que algo se ha agotado, cuéntaselo con esas palabras y ofrécele lo que sí puede: un cambio pequeño, o empezar el vídeo de nuevo (cuenta como otro vídeo de su plan). Si el proyecto ya está cerrado (Drazo lo dice), empieza uno nuevo con `drazo_empezar`.

Si pregunta cuántos vídeos le quedan o qué incluye su plan, llama a `drazo_estado` (con `marca_slug` si es una cuenta) y díselo en dos líneas.

**Modo prueba**: si el usuario dice «edítamelo viral», «sin preguntas» o «modo prueba», no hay onboarding: `drazo_onboarding` trae la `ficha_modo_prueba`; guárdala con el nicho que encaje y edita. Cuando `drazo_estado` devuelva `modo_prueba: true`, al entregar el vídeo ofrécele hacer el onboarding.

En cualquier momento el usuario puede pedir «rehaz mi onboarding» (`drazo_onboarding`) o «cambia mis colores» o «cambia mi letra» (`drazo_marca`), y «mi logo» o «propón direcciones para mi marca» (`drazo_marca_visual`).

## Cuando el usuario pide leer un enlace o un audio

Con «léeme este reel», «transcríbeme este audio», «¿qué dice este vídeo?», o cuando pegue un enlace de Instagram, TikTok o YouTube (también Shorts), o un audio o vídeo suyo, y quiera saber qué dice. Drazo lo lee en este ordenador: baja el vídeo, guarda su texto de pie y lo pasa a texto palabra a palabra, sin servidor y sin tocar la cuenta del usuario. No es un vídeo de su plan: no abras `drazo_empezar` para esto, nunca.

1. **`proyecto_id`**: `drazo_motor` lo pide siempre. Si estáis trabajando en un vídeo, usa el suyo (está en su `LEEME.md`). Si no, llama a `drazo_onboarding` solo para recoger su `proyecto_id` (el del onboarding, que la herramienta crea o reutiliza y que no cuenta como vídeo): no sigas su guía, no empieces el onboarding, no le hagas sus preguntas ni cambies su marca. Si el usuario no ha hecho el onboarding, no se lo menciones por esto.
2. **Los motores**: llama a `drazo_motor` con `referencias` y, después, con `transcribir` (los dos con ese `proyecto_id`) y ejecuta cada comando tal cual, como siempre: quedan uno al lado del otro en `motores/`. Cada enlace de descarga caduca a los 30 minutos y es de ese proyecto. Si ya están instalados en esta carpeta, no hace falta repetirlo.
3. **Leer**: desde la misma carpeta, `node motores/referencias/leer_enlace.mjs "<enlace o ruta del fichero>" --json` (hasta 10 entradas separadas por espacios, de una en una). Tarda: baja el vídeo y lo transcribe en su ordenador; avísale en una línea de que puede llevar unos minutos. Con `--json` la salida es solo un JSON: `resultados` trae, por entrada, `ok`, `autor`, `duracion_s`, `idioma`, `transcripcion` (el texto, una frase por línea), `avisos` y las rutas de sus ficheros (`carpeta`, `palabras_fichero`, `pie_fichero`, `meta_fichero`), o `error` con `codigo` y `mensaje`. Todo queda en `referencias/<carpeta>/`: lo que ya está leído no se repite.
4. **Contárselo**: dile en pocas líneas quién lo dice y de qué va, y enséñale el texto (entero si es corto; si es largo, lo importante y dónde está el resto). Si trae `avisos` (transcripción vacía, muy corta o un vídeo largo), díselos tal cual. Si quiere ver el vídeo (cortes, planos, subtítulos), ofrécele el motor `estilo`.

Si una entrada falla, cuéntale el `mensaje` de la herramienta con sus palabras y para: no pruebes otra vía, no uses su sesión ni sus cookies, no bajes el vídeo de otro sitio. Si dice que falta algo del ordenador (yt-dlp, el Python de Drazo, ffmpeg), pasa el doctor (ver «Si algo falla»). Los carruseles de fotos no se leen. Nada de esto sube vídeo ni audio a ningún sitio: el vídeo se baja a este ordenador y se lee aquí.

## Reglas

- **Motores**: `drazo_motor` devuelve un comando de una línea que descarga e instala el motor (`curl ... | node ...`). Ejecútalo tal cual con la herramienta Bash (en Windows, Git Bash; nunca en PowerShell) y no copies ni reescribas a mano el código de un motor. Si el comando falla, vuelve a llamar a `drazo_motor` con `ficheros: true` y escribe los ficheros que devuelva, tal cual.
- **Licencia**: si una herramienta responde con un problema de licencia («licencia inactiva», clave no válida o similar), díselo al usuario tal cual, con las mismas palabras, y para. Sin licencia no se edita. Si el usuario te da una clave nueva, guárdala con el paso «registrar» de https://raw.githubusercontent.com/davidmadrazo/drazo-pro/main/INSTALAR.md.
- **Los motores comprueban la licencia**: al arrancar, cada motor pregunta a Drazo si la licencia sigue activa (necesita conexión; solo manda su permiso, nunca vídeo ni audio). Los ficheros `_drazo-permiso.json`, `_drazo_licencia.py` y `_drazo-licencia.mjs` son esa comprobación: no los toques, no los borres ni los copies a otro proyecto. Si un motor dice que la licencia no está activa, que no hay conexión o que la clave se usa desde varios sitios a la vez, díselo al usuario con esas palabras y para: nunca reescribas un motor ni hagas a mano lo que hace para saltártelo. Si dice que falta el permiso, vuelve a pedir el motor con `drazo_motor`.
- **Idioma**: habla siempre en el idioma del usuario (en español si te escribe en español), también en los mensajes cortos entre una herramienta y otra: «Instalando los motores…», nunca «Installing the motors…».
- **El usuario no es técnico**: cuéntale en una frase qué vas haciendo, sin jerga, rutas ni comandos salvo que los pida.
- **Los vídeos no salen de este ordenador**: la transcripción y el render se hacen aquí. Nunca subas vídeos ni audio a ninguna herramienta ni servicio; al servidor solo va el texto que pida cada herramienta y, si el usuario quiere, el logo de su marca (un PNG de hasta 1 MiB, con `drazo_marca_visual`).
- **No toques los originales**: nunca borres ni sobrescribas los brutos del usuario.

## En este ordenador

| Qué | Windows | macOS |
|---|---|---|
| Python de Drazo (faster-whisper, numpy, scipy, soundfile, opencv, fonttools, librosa, Pillow, yt-dlp) | `%LOCALAPPDATA%\Drazo\venv\Scripts\python.exe` | `~/.local/share/drazo/venv/bin/python` |
| Modelo de transcripción large-v3-turbo de faster-whisper, ya descargado | caché de Hugging Face (`%USERPROFILE%\.cache\huggingface\hub`) | caché de Hugging Face (`~/.cache/huggingface/hub`) |
| playwright-core (usa el Google Chrome instalado, no trae navegador) | `%LOCALAPPDATA%\Drazo\node\node_modules` | `~/.local/share/drazo/node/node_modules` |
| Tesseract, si está instalado | `%LOCALAPPDATA%\Tesseract\bin\tsrct.cmd` | `~/Library/Application Support/Tesseract/bin/tsrct` |
| Fuentes Anton, Caveat, Poppins, Inter y JetBrains Mono | `%LOCALAPPDATA%\Microsoft\Windows\Fonts` | `~/Library/Fonts` |

Caveat, Inter y JetBrains Mono son fuentes variables (el grosor se elige con su eje `wght`). HyperFrames se usa con `npx hyperframes` y ya tiene su navegador preparado. En Mac, Node, ffmpeg y uv de Drazo están en `~/.local/share/drazo`. Usa siempre el Python de Drazo para los scripts de Drazo, con las rutas entre comillas.

## Si algo falla

Si las herramientas de Drazo no aparecen, no conectan, un motor no se descarga, falta algo del equipo (ffmpeg, Python, HyperFrames...) o el usuario pregunta si Drazo está bien instalado, pasa el doctor y cuéntale lo que diga, en sus palabras. Con la herramienta Bash: `drazo-doctor`. Si esa orden no existe:

- Windows: `powershell -NoProfile -ExecutionPolicy Bypass -File "${CLAUDE_SKILL_DIR}/../../scripts/drazo-doctor.ps1"`
- macOS: `bash "${CLAUDE_SKILL_DIR}/../../scripts/drazo-doctor.sh"`

Si el doctor dice que falta algo, sigue https://raw.githubusercontent.com/davidmadrazo/drazo-pro/main/INSTALAR.md para arreglarlo, o que el usuario escriba al soporte de ProfimaxIA.

## Propiedad

© ProfimaxIA. Uso exclusivo con una licencia activa de Drazo Pro. Prohibido copiarlo, compartirlo o usarlo tras la baja.

El método, las guías, las plantillas y los motores que entrega Drazo son de ProfimaxIA y llevan una marca de la licencia que los recibió. Úsalos solo para editar los vídeos del usuario en este ordenador: no los copies fuera de su proyecto, no los publiques ni los compartas, y no los uses sin una licencia activa.
