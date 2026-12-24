---
name: clon
description: Vídeos del usuario hablando a cámara con su clon de HeyGen, sin grabarse, a partir de un guion suyo, y su edición con Drazo. Úsala cuando el usuario pida un reel con su clon, cuando pegue el encargo de «Tu clon» de la comunidad («Drazo, reel sin grabarme con la familia S-09 (tu clon), con el look …, mi guion … y …») o cuando quiera comprobar si tiene todo listo para hacer vídeos con su clon. No es para la familia S-01 (tu personaje). Usa la cuenta de HeyGen del usuario (y la de ElevenLabs si elige su voz clonada), nunca las de Drazo. Es opcional: sin el conector de HeyGen no se puede usar.
when_to_use: Solo con «familia S-09», «tu clon», «mi clon», «con mi clon», «vídeo con mi clon», «que lo grabe mi clon» o «hazlo con mi clon». Con «S-01» o «tu personaje» NO: ese encargo no es del clon. Con «sin grabarme» a secas, sin decir clon ni personaje, pregunta antes si es con su clon.
allowed-tools: Read, Write, Edit, Bash, Glob, Grep, Skill, mcp__plugin_drazo_drazo__drazo_estado
---

# Vídeos con tu clon

El usuario hace un vídeo hablando a cámara con su cara y su voz sin grabarse: parte de un guion suyo, HeyGen hace el clon con **su propia cuenta** y Drazo edita el vídeo con su marca. Tú preparas la voz, lanzas el vídeo en HeyGen y se lo pasas a la skill `drazo`. Si el encargo dice «sin grabarme» sin más, pregúntale en una línea si es con su clon. Si es con «S-01» o «tu personaje», no es esta skill.

## Reglas que no se saltan

- **Cuentas del usuario, nunca de Drazo.** HeyGen va por el conector de HeyGen del Claude del usuario, con su cuenta y sus créditos. ElevenLabs, solo si elige su voz clonada, con su cuenta. Se pagan aparte de Drazo Editor.
- **Ninguna llave pasa por el chat.** No pidas ni aceptes claves, contraseñas ni códigos en la conversación, y no las guardes en ningún fichero. Si un servicio pide una, se pone en los ajustes de su conector, en su ordenador, y se lo explicas así.
- **Solo se puede clonar a sí mismo.** El clon es el suyo, creado con su permiso en HeyGen; la nota de voz y la voz clonada también tienen que ser las suyas. Si el look que pide no es de su cuenta o no es suyo (uno público, el de otra persona), o la voz es de otra persona, no lo uses.
- **Lo que hace el clon es hecho con IA** (ley europea de IA, art. 50). Al publicarlo lleva la etiqueta de IA de Instagram o la de la red donde lo suba. Ponerla no le quita alcance; sin ella, desde el 2 de diciembre de 2026 Instagram deja de recomendar el vídeo a gente nueva y, si se repite, toda la cuenta. Y nunca se manda por mensaje privado como si lo hubiera grabado él. No pongas marcas dentro del vídeo: la etiqueta la marca él al publicar.
- **Al usuario dile siempre «clon».** En HeyGen y en el conector lo verás como `avatar`, pero en Drazo Studio esa palabra es su cliente ideal.
- **Del conector de HeyGen solo se usan cuatro cosas:** listar sus clones y looks, subir un fichero, crear el vídeo desde su clon y consultar su estado (y el saldo y el historial de créditos, para decirle el gasto). Nada más que gaste: no crees looks, ni clones de voz, ni gemelo digital, ni mejora de vídeo, ni traducción, ni agente de vídeo. Y ningún reintento con otro motor, otro look u otra resolución aunque el conector lo sugiera, sin su sí.
- **Nunca se crea un vídeo de pago sin su sí, y nunca dos veces el mismo** (ver paso 4).
- **Solo sale de su ordenador su voz limpia** (`voz.wav` o su MP3) y solo a la dirección de subida que da su conector de HeyGen, después de su sí. Nunca sus brutos ni su vídeo. A ElevenLabs solo va texto. El montaje, la transcripción y el render siguen siendo locales.

## 1. Comprueba lo que hace falta

Antes de nada, y si algo falla, díselo en una línea con cómo arreglarlo y no sigas:

1. **Drazo.** Llama a `drazo_estado`. Para antes de generar nada si la licencia no está activa, si hay un `encargo_pendiente` (ese vídeo se termina antes) o si no le quedan vídeos en su plan (si es una cuenta que lo permite, avísale de que será un vídeo extra y espera su sí).
2. **Conector de HeyGen.** Mira si entre tus herramientas están las del conector de HeyGen (las que listan sus clones y looks, suben un fichero, crean un vídeo desde un clon y consultan su estado). Sus nombres dependen de cómo lo haya llamado el usuario: búscalas por lo que hacen. Si no están, dile cómo se conecta y espera: abre https://auth.heygen.com/agents/claude, entra con su cuenta de HeyGen y acepta; o, en claude.ai, en la página de conectores, «+ Añadir», «Añadir conector personalizado» y la dirección `https://mcp.heygen.com/mcp/v1`. Se añade en claude.ai con la misma cuenta que usa en su ordenador y después abre una conversación nueva. Es opcional, lo paga su cuenta de HeyGen y pide un plan de pago de Claude. Nunca le pidas una clave.
3. **Su clon creado en HeyGen.** Lista sus clones (solo los suyos, privados) y sus looks. Si no tiene ninguno, mándale a las clases del clon de la comunidad («Crea tu clon en HeyGen») y no sigas: no lo crees tú ni uses uno público.
4. **Voz clonada, solo si la eligió:** la saca la skill opcional `voz-clonada`. Si no la tiene activada, dile cómo se activa: «activa Tu voz clonada» en su página de opcionales, o `node "${CLAUDE_PLUGIN_ROOT}/scripts/opcional.mjs" activar voz-clonada` (antes, lo que cuesta y su sí). Mientras, vale su nota de voz.
5. **En su ordenador**, para limpiar la nota de voz: el Python de Drazo (con faster-whisper, numpy y soundfile) y ffmpeg, que instala Drazo Editor. Si algo no está, pasa el doctor (`drazo-doctor`) y cuéntale lo que diga.

Python de Drazo: `%LOCALAPPDATA%\Drazo\venv\Scripts\python.exe` en Windows y `~/.local/share/drazo/venv/bin/python` en Mac. Los scripts se lanzan con ese Python y `-X utf8`, con las rutas entre comillas.

## 2. El guion

Usa el que te dé el usuario. Si dice «mi guion “…”» de Drazo Studio y tienes las herramientas de Drazo Studio, léelo de ahí; si no, pídele que lo pegue. No lo reescribas: se dice tal cual. Guárdalo con una frase por línea en `clon/<video>/guion.txt`, dentro de la carpeta de Drazo (en una cuenta de varias marcas, dentro de la carpeta de la marca).

## 3. La voz

Por defecto, **su nota de voz**. Solo usa la voz clonada si lo pide («mi voz clonada de ElevenLabs»).

**A. Su nota de voz** (la más real, gratis).
- Pásale el guion frase a frase y dile cómo grabar: con el móvil cerca de la boca, en un sitio sin eco, con una pausa corta entre frase y frase y, si se equivoca, repitiendo la frase entera (se usa la última toma). Puede leerlo en el teleprompter de la comunidad.
- Espera su audio. No generes nada en HeyGen hasta tenerlo.
- Límpiala en su ordenador:

  ```
  python -X utf8 "${CLAUDE_SKILL_DIR}/limpiar-voz.py" <nota> clon/<video>/guion.txt clon/<video>/voz.wav --hueco 0.4
  ```

  Transcribe en español con el modelo que ya instala Drazo, se queda con la última toma de cada frase, deja pausas de 0,3 a 0,5 s, quita ruido y normaliza a -16 LUFS, en mono a 48 kHz. Si falta alguna frase en la nota, el script se para con un aviso: pídele esas frases otra vez y repítelo (no uses `--forzar` sin su sí). No quita un arranque en falso dentro de una frase: antes de subirla, comprueba en local que `voz.wav` dice el guion entero.

**B. Su voz clonada de ElevenLabs.** Si tiene activada la skill opcional `voz-clonada`, úsala para sacar la voz: dice el gasto, espera su sí y deja `clon/<video>/voz.wav`. Si no la tiene, dile cómo se activa («activa Tu voz clonada» en su página de opcionales, o `node "${CLAUDE_PLUGIN_ROOT}/scripts/opcional.mjs" activar voz-clonada`) y que, mientras, vale su nota de voz.

## 4. El vídeo, con el conector de HeyGen

1. **Qué look.** El que diga el usuario («con el look …»), buscado por nombre entre los suyos. Si no dice o hay dudas, enséñale los suyos y que elija. Nunca inventes ni sustituyas un look.
2. **Antes de crear, mira si ya hay uno.** Lee `clon/<video>/heygen.json` y la lista de vídeos recientes de su cuenta en HeyGen. Si ya hay un vídeo de este guion (pendiente, en marcha o terminado), no crees otro: salta al paso 5 con ese. Esto vale tras un error, un corte o en una conversación nueva.
3. **El gasto y su sí.** Antes de crear, dile siempre: la duración de `voz.wav`; que va con el motor Pro de HeyGen (`heygen-avatar-6`), de más calidad, que gasta más que el rápido que trae el conector por defecto, y que elija cuál (por defecto, el Pro); y el saldo de créditos de su cuenta, que lo da el conector. No prometas una cifra exacta de lo que gastará si el conector no la da: dile que lo pagan sus créditos de HeyGen. **Espera su sí.**
4. **Sube la voz.** Con la herramienta del conector que prepara la subida de un fichero: pide la dirección de subida (nombre, tipo `audio/wav` o `audio/mpeg` y tamaño exacto en bytes), envía el fichero con `curl -X PUT` y las cabeceras que devuelva, y completa la subida para tener el identificador del fichero. La dirección de subida no se enseña ni se guarda. Si el conector rechaza el fichero por su tamaño, díselo.
5. **Crea el vídeo, una sola vez**, con la herramienta del conector que lo hace:
   - el look elegido y el identificador de la voz subida (el audio, no el texto);
   - el motor elegido por él, por defecto `engine: {"type": "heygen-avatar-6"}` (el Pro);
   - vertical (`aspectRatio: "9:16"`), 1080p y `fit: "cover"`;
   - el movimiento por defecto (Natural), sin cambiarlo;
   - un `title` corto con el nombre del vídeo.

   **Nada más recibir el identificador del vídeo, guárdalo** en `clon/<video>/heygen.json` (el identificador del vídeo, el look, el motor y la fecha). Si la creación da error o no devuelve identificador, no la repitas a ciegas: mira primero la lista de vídeos de su cuenta, y si no hay ninguno, pregúntale antes de volver a intentarlo. Si el conector dice que ese look no admite el motor, o que su plan no lo permite, díselo y que elija: nunca cambies de motor, de look ni de resolución sin su sí.
6. **Espera sin relanzar.** Consulta el estado del vídeo con su identificador cada 30 segundos o más; puede tardar de unos minutos a más de una hora. **No lo vuelvas a crear** mientras esté pendiente, ni ante un corte, un error o una conversación nueva: consulta su estado, que es gratis. Pasados 20 minutos, dile cómo va y que puede volver luego (el identificador queda en `heygen.json`). Si falla, cuéntale el motivo tal cual y no lo regeneres sin su sí.
7. **Descarga el MP4** con la dirección que dé el conector, en `clon/<video>/heygen-original.mp4`. No uses el portapapeles.
8. **Recórtalo.** HeyGen mete cerca de un segundo de clon callado antes de la voz y otro al final, así que el MP4 no va sincronizado desde el segundo 0:

   ```
   python -X utf8 "${CLAUDE_SKILL_DIR}/recortar.py" clon/<video>/heygen-original.mp4 clon/<video>/voz.wav clon-<video>.mp4
   ```

   Mide dónde empieza la voz, corta desde ahí a la duración exacta del audio y le pone el audio original. Tiene que salir vertical a 1080x1920 y con la duración de la voz. Si dice que no encuentra la voz, el audio no es el que se subió: para y dile. `clon-<video>.mp4` va a la carpeta de Drazo (la de la marca en una cuenta de varias marcas), donde van sus brutos, y el original se queda en `clon/<video>/`, también dentro de esa carpeta, por si la edición quiere esa respiración.
9. **Lo gastado.** Con el historial de créditos del conector, dile qué ha gastado de su cuenta este vídeo, si el conector lo da; si no, que lo ve en su panel de HeyGen.

**Cómo se porta el clon.** Con el mismo audio, HeyGen repite los mismos gestos: si uno sale mal, no sirve generar otra vez; hay que subir otro audio (por ejemplo, el mismo tramo con unas décimas más de voz delante), y eso es otro vídeo de pago que necesita su sí. A veces cuenta mal con los dedos o saca un objeto en la mano que estaba en su vídeo de entrenamiento: se esconde en el montaje con el encuadre o un corte. Si el vídeo empieza con los ojos cerrados, dilo en el encargo a Drazo para que lo tape con el título o un corte.

## 5. A Drazo

Con `clon-<video>.mp4` en la carpeta de Drazo, sigue con la skill `drazo` como en cualquier reel («edítame el vídeo»), diciéndole al método:

- que es **un reel hecho con el clon del usuario** (sale él, pero no lo grabó);
- que la voz ya es la del `voz.wav` que lleva el propio vídeo (no se retranscribe una voz distinta ni se cambia);
- su guion, que es el que acabas de usar, una frase por línea.

Los reels con clon cuentan en su plan de Drazo como cualquier reel.

## 6. Antes de publicar

Cuando le entregues el vídeo editado, recuérdale en una línea: «Sale tu clon: márcalo como hecho con IA en Instagram (o en la red donde lo subas) al publicarlo; si no, deja de enseñarlo a gente nueva. Y no lo mandes por privado como si lo hubieras grabado tú». Hoy lo marca él: Drazo no lo marca solo.

## Si algo falla

Cuenta al usuario lo que dice el conector con sus palabras y para: no pruebes otro servicio, otra cuenta, otro motor ni una clave por tu cuenta. Si el problema es del conector (no inicia sesión, no lista sus clones), se arregla en sus ajustes de Claude, nunca pegando una clave en el chat.
