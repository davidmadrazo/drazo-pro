---
name: clon
description: Vídeos del usuario hablando a cámara con su clon de HeyGen, sin grabarse, a partir de un guion suyo, y su edición con Drazo. Úsala cuando el usuario pida un reel con su clon o «sin grabarme», cuando pegue el encargo de «Tu clon» de la comunidad («Drazo, reel sin grabarme con la familia S-09 (tu clon), con el look …, mi guion … y …») o cuando quiera comprobar si tiene todo listo para hacer vídeos con su clon. Usa la cuenta de HeyGen del usuario (y la de ElevenLabs si elige su voz clonada), nunca las de Drazo. Es opcional: sin el conector de HeyGen no se puede usar.
when_to_use: Frases como «reel sin grabarme», «vídeo con mi clon», «con mi clon», «que lo grabe mi clon», «hazlo con mi clon», «sin grabarme», «familia S-09», «tu clon», «con el look …, mi guion … y la nota de voz que te paso» o «con mi voz clonada de ElevenLabs».
allowed-tools: Read, Write, Edit, Bash, Glob, Grep, Skill
---

# Vídeos con tu clon

El usuario hace un vídeo hablando a cámara con su cara y su voz sin grabarse: parte de un guion suyo, HeyGen hace el clon con **su propia cuenta** y Drazo edita el vídeo con su marca. Tú preparas la voz, lanzas el vídeo en HeyGen y se lo pasas a la skill `drazo`.

## Reglas que no se saltan

- **Cuentas del usuario, nunca de Drazo.** HeyGen va por el conector de HeyGen del Claude del usuario, con su cuenta y sus créditos. ElevenLabs, solo si elige su voz clonada, con su cuenta. Los créditos y suscripciones de esas cuentas los paga él y se pagan aparte de Drazo Pro.
- **Ninguna llave pasa por el chat.** No pidas ni aceptes claves, contraseñas ni códigos en la conversación, y no las guardes en ningún fichero. Si un servicio pide una, se pone en los ajustes de su conector, en su ordenador, y se lo explicas así.
- **Solo se puede clonar a sí mismo.** El clon es el suyo, creado con su permiso en HeyGen. Si el look que pide no es de su cuenta o no es suyo (uno público, el de otra persona), no lo uses: dile que solo puede hacer vídeos con su propio clon.
- **Lo que hace el clon es hecho con IA** (ley europea de IA, art. 50). Al publicarlo lleva la etiqueta de IA de Instagram, y nunca se manda por mensaje privado como si lo hubiera grabado él. No pongas marcas dentro del vídeo: la etiqueta la marca él al publicar.
- **Di siempre «clon»** para hablar de su cara y su voz en HeyGen: en Drazo Studio la otra palabra que usa HeyGen es la de su cliente ideal.
- **Gasto antes de lanzar.** Antes de generar el vídeo en HeyGen dile qué va a gastar (ver paso 4) y espera su sí. Nunca generes ni regeneres sin él.
- **La voz sale de su ordenador una sola vez y solo hacia su HeyGen**: es el único audio que se sube a un servicio, porque HeyGen lo necesita para mover el clon. El montaje, la transcripción y el render siguen siendo locales, como siempre en Drazo.

## 1. Comprueba lo que hace falta

Hazlo antes de nada y, si algo falta, díselo en una línea con cómo arreglarlo, y no sigas:

1. **Conector de HeyGen.** Mira si entre tus herramientas hay las del conector de HeyGen (las que listan sus clones y looks, suben un fichero y crean un vídeo desde un clon). Sus nombres dependen de cómo lo haya llamado el usuario: búscalas por lo que hacen, no por un nombre fijo. Si no están: «Conecta HeyGen en tu Claude (Ajustes, Conectores, HeyGen) e inicia sesión con tu cuenta de HeyGen en la ventana que se abre. Es opcional y lo paga tu cuenta. Después, abre una conversación nueva». Nunca le pidas una clave.
2. **Su clon creado en HeyGen.** Lista sus clones (solo los suyos, privados) y sus looks. Si no tiene ninguno, mándale a las clases del clon de la comunidad («Crea tu clon en HeyGen») y no sigas: no lo crees tú ni uses un clon público.
3. **ElevenLabs, solo si eligió su voz clonada.** Mira si tienes el conector de ElevenLabs del usuario. Si no, dile cómo conectarlo (Ajustes, Conectores) con su cuenta, o que use su nota de voz, que es gratis y es lo que pasa mejor por él. Nunca una clave en el chat.
4. **En su ordenador**, para limpiar la nota de voz: el Python de Drazo con faster-whisper, numpy y soundfile, y ffmpeg, que ya instala Drazo Pro. Si algo no está, pasa el doctor (`drazo-doctor`) y cuéntale lo que diga.

## 2. El guion

Usa el que te dé el usuario. Si dice «mi guion “…”» de Drazo Studio y tienes las herramientas de Drazo Studio, léelo de ahí. Si no las tienes, pídele que lo pegue. No lo reescribas: se dice tal cual. Pásalo a un fichero de texto, una frase por línea, en la carpeta de trabajo del vídeo (`clon/<video>/guion.txt`, dentro de la carpeta de Drazo; en una cuenta de varias marcas, dentro de la de la marca).

## 3. La voz

Por defecto, **su nota de voz**. Solo usa la voz clonada si lo pide («mi voz clonada de ElevenLabs»).

**A. Su nota de voz** (la más real, gratis).
- Pásale el guion frase a frase y dile cómo grabar: con el móvil cerca de la boca, en un sitio sin eco, con una pausa corta entre frase y frase y, si se equivoca, repitiendo la frase entera (se usa la última toma). Puede leerlo en el teleprompter de la comunidad.
- Espera su audio. No generes nada en HeyGen hasta tenerlo.
- Límpiala en su ordenador, con el Python de Drazo (rutas entre comillas):

  ```
  python "${CLAUDE_SKILL_DIR}/limpiar-voz.py" <nota> <guion.txt> <voz.wav> --hueco 0.4
  ```

  Con el Python de Drazo: `%LOCALAPPDATA%\Drazo\venv\Scripts\python.exe` en Windows y `~/.local/share/drazo/venv/bin/python` en Mac. Se queda con la última toma de cada frase, deja pausas de 0,3 a 0,5 s, quita ruido y normaliza a -16 LUFS, en mono a 48 kHz. Avisa de las frases que no encuentra o que repitió: pídele esas frases otra vez. No quita un arranque en falso dentro de una frase: antes de subirla, vuelve a transcribirla en local y comprueba que dice el guion entero.
- HeyGen admite el WAV si pesa menos de 10 MB (unos 100 s en mono a 48 kHz). Si pesa más, expórtalo a MP3 de 192 kbps en mono con ffmpeg.

**B. Su voz clonada de ElevenLabs.** Con su conector de ElevenLabs y su cuenta, genera el guion entero con su voz clonada, escrito como habla él (tildes, incisos, su forma de decir las cosas), y guarda el audio en `voz.wav`. Dile antes cuántos caracteres va a gastar de su plan de ElevenLabs y espera su sí. Después comprueba en local que el audio dice el guion entero. Si el conector no permite elegir su voz clonada, dile qué falta y ofrécele la nota de voz.

## 4. El vídeo, con el conector de HeyGen

1. **Qué look.** El que diga el usuario («con el look …»), buscado por nombre entre los looks de su clon. Si no dice o hay dudas, enséñale los suyos y que elija. Nunca inventes ni sustituyas un look, ni uses uno que no sea suyo.
2. **Cuánto gasta.** Mira en el conector si su cuenta dice los créditos que le quedan y cuánto cuesta un vídeo de la duración de su voz (`voz.wav`). Dile la cifra, o que el conector no la da, y que lo paga su cuenta de HeyGen. Espera su sí.
3. **Sube la voz.** Con la herramienta del conector que prepara la subida de un fichero: pide la URL firmada (nombre, tipo `audio/wav` o `audio/mpeg` y tamaño exacto en bytes), envía el fichero con `curl -X PUT` y las cabeceras que devuelva, y completa la subida para tener el identificador del fichero. La URL firmada no se enseña ni se guarda.
4. **Crea el vídeo desde su clon** con la herramienta del conector que lo hace, con:
   - el look elegido y el identificador de la voz subida (el audio, no el texto del guion);
   - el motor de más calidad de HeyGen, `engine: {"type": "heygen-avatar-6"}` (el motor «6 Pro»), no el rápido que trae por defecto;
   - vertical (`aspectRatio: "9:16"`), 1080p y `fit: "cover"`;
   - el movimiento por defecto (Natural): no lo cambies;
   - un `title` corto con el nombre del vídeo.

   Si el conector dice que ese look no admite ese motor, o que el plan de su cuenta no lo permite, díselo y que elija: nunca cambies de motor, de look ni de resolución sin decírselo.
5. **Espera sin relanzar.** Consulta el estado del vídeo cada 30 segundos o más. Puede tardar de unos minutos a más de una hora. No lo vuelvas a crear mientras esté pendiente: duplicas el gasto. Si pasan 20 minutos, dile cómo va y que puede volver luego. Si falla, cuéntale el motivo tal cual y no lo regeneres sin su sí.
6. **Descarga el MP4** con la dirección que dé el conector, en `clon/<video>/heygen-original.mp4`. No uses el portapapeles.
7. **Recórtalo.** HeyGen mete cerca de un segundo de clon callado antes de la voz y otro al final, así que el MP4 no va sincronizado desde el segundo 0. Con el Python de Drazo:

   ```
   python "${CLAUDE_SKILL_DIR}/recortar.py" clon/<video>/heygen-original.mp4 <voz.wav> clon-<video>.mp4
   ```

   Mide dónde empieza la voz, corta desde ahí a la duración exacta del audio y le pone el audio original. Tiene que salir vertical a 1080x1920 y con la duración de la voz. Si dice que no encuentra la voz, el audio no es el que se subió: para y dile. Guarda el resultado en la carpeta de Drazo (donde van sus brutos), y deja el original al lado, por si la edición quiere esa respiración.
8. Dile al usuario que su cuenta de HeyGen ha gastado créditos y que los ve en su panel.

**Cómo se porta el clon.** Con el mismo audio, HeyGen repite los mismos gestos: si uno sale mal, no sirve generar otra vez; hay que subir otro audio (por ejemplo, el mismo tramo con unas décimas más de voz delante). A veces cuenta mal con los dedos o saca un objeto en la mano que estaba en su vídeo de entrenamiento: se esconde en el montaje con el encuadre o un corte, o se regenera solo ese tramo con su sí. Si el vídeo empieza con los ojos cerrados, dilo en el encargo a Drazo para que lo tape con el título o un corte.

## 5. A Drazo

Con `clon-<video>.mp4` en la carpeta de Drazo, sigue con la skill `drazo` como en cualquier reel («edítame el vídeo»), diciéndole al método:

- que es **un reel hecho con el clon del usuario** (sale él, pero no lo grabó);
- que la voz ya es la del WAV que lleva el propio vídeo (no se retranscribe una voz distinta ni se cambia);
- su guion, que es el que acabas de usar, una frase por línea.

Los reels con clon cuentan en su plan de Drazo como cualquier reel.

## 6. Antes de publicar

Cuando le entregues el vídeo editado, recuérdale en una línea: «Sale tu clon: márcalo como hecho con IA en Instagram al subirlo (configuración avanzada), y no lo mandes por privado como si lo hubieras grabado tú». Hoy esto lo marca él: Drazo no lo marca solo.

## Si algo falla

Cuenta al usuario lo que dice el conector con sus palabras y para: no pruebes otro servicio, otra cuenta ni una clave por tu cuenta. Si el problema es del conector (no inicia sesión, no lista sus clones), se arregla en sus ajustes de Claude, nunca pegando una clave en el chat.
