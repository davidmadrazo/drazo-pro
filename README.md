# Drazo Editor

Drazo Editor edita tus vídeos dentro de Claude, en tu propio ordenador. Le dices «edítame el vídeo» y Claude lo monta siguiendo el método de Drazo: cortes, subtítulos con tu estilo, ritmo, sonido y render final.

## Qué necesitas

- Un ordenador con **Windows 10 u 11** (64 bits) o un **Mac con macOS 13** o superior.
- Una suscripción de pago a Claude: **Max 5x recomendado**. Con Pro también funciona, pero editar un vídeo gasta mucho y puede pausarse hasta que se renueve tu cupo.
- Tu **clave de licencia de Drazo**. Empieza por `drz_` (o por `drzc_` si es una cuenta de agencia con varias marcas) y te la enviamos al darte de alta.
- Unos **10 GB libres** en el disco y, mejor, 16 GB de memoria (mínimo 8).

## Instalar sin tocar la terminal

1. Descarga la **app de escritorio de Claude** desde [claude.com/download](https://claude.com/download), instálala como cualquier programa y entra con tu cuenta de Claude.
2. En la app, abre la pestaña **Code** y elige una carpeta, por ejemplo una carpeta «Drazo» dentro de Documentos.
3. Pega este mensaje en el chat, con tu clave al final:

   > Instala Drazo Editor siguiendo https://raw.githubusercontent.com/davidmadrazo/drazo-pro/main/INSTALAR.md. Mi clave de licencia es drz_…

4. Claude lo instala todo sin preguntarte. Tú solo aceptas los permisos que te pida en el chat. En Windows verás también ventanas «¿Quieres permitir que esta aplicación haga cambios?»: pulsa **Sí**. En Mac puede abrirse una ventana de Apple para instalar las herramientas de desarrollo: pulsa **Instalar**.
5. Cuando Claude te lo diga, **cierra la app del todo y vuelve a abrirla**.

## Tu primer vídeo

1. Abre una conversación nueva en la pestaña **Code**, en la misma carpeta donde instalaste Drazo.
2. Entra en Hazlo Viral, una sola vez: escribe **/mcp**, elige **plugin:drazo:hazlo-viral** y entra con tu cuenta. No salta solo. Si /mcp no te abre nada, díselo a Claude.
3. Escribe **«Hola Drazo»**. Si vienes de Drazo Studio, ya tiene tu marca y te ofrece elegir tu estilo al empezar tu primer reel; si no, la primera vez te pedirá tu @ de Instagram y te hará unas preguntas, una a una, para aprenderlo (letra, colores, subtítulos, ritmo). Solo se hace una vez.
4. Después, dile **«edítame el vídeo»** y si es para un **reel** o para una **historia** (si no lo dices, te lo pregunta). En los reels, **pega siempre el guion del vídeo: sale mejor.**
5. Tus vídeos editados aparecen en la carpeta **videos** de esa carpeta.

¿Quieres probar antes de las preguntas? Di **«edítamelo viral»**: Drazo edita con un estilo de prueba y, al entregarte el vídeo, te ofrece hacer el onboarding.

Cuando quieras, puedes decir «rehaz mi onboarding», «cambia mis colores» o «cambia mi letra».

## Qué le puedes pedir

Escríbeselo con tus palabras; estos son ejemplos:

| Escribe | Qué hace | ¿Cuenta como vídeo de tu plan? |
|---|---|---|
| «Edítame el reel» (con los brutos en tu carpeta de Drazo y el guion pegado) | Un vídeo nuevo, de principio a fin, con la dirección de Drazo | Sí |
| «Edítame esta historia» (con los brutos en tu carpeta de Drazo) | Una historia de Instagram con tus subtítulos y la voz a punto, en partes de un minuto si es larga | No: las historias son gratis |
| «Cámbiale el título por…», «pon el texto en azul», «quita la parte de…», «hazlo más corto», «sin música» | Un cambio pequeño del último vídeo | No |
| «Cambia el orden: empieza por…», «otra llamada final: …» | Un cambio grande del mismo vídeo | No |
| «Hazme 3 variantes para reels de prueba» (o «prueba otro gancho», «otra primera frase», «una versión más corta») | Otros arranques del mismo vídeo, en `videos/<vídeo>-prueba-A.mp4`, `-B`… | No |
| «¿Cuántos vídeos me quedan?» | Lo que llevas del mes y lo que incluye cada vídeo | — |

Si quieres cambiar un vídeo que no es el último, dile cuál. Cada vídeo admite cambios durante 14 días desde que se empieza; después se sigue como vídeo nuevo.

### Vídeos con tu clon (opcional)

Drazo Editor trae la skill `clon`: hace vídeos con tu cara y tu voz hablando a cámara, sin que te grabes, a partir de un guion tuyo, y después Drazo los edita con tu marca. Pídelo con «con mi clon», «que lo grabe mi clon» o pegando el encargo de «Tu clon» en la comunidad.

Es opcional y pide cuentas tuyas, que se pagan aparte de Drazo Editor:

- **HeyGen**, que hace el clon. Lo conectas en tu Claude con tu cuenta, y el clon lo creas una vez en HeyGen con tu permiso: solo puedes clonarte a ti. Los vídeos gastan créditos de tu cuenta de HeyGen, y Claude te dice antes qué gastará y espera tu sí.
- **ElevenLabs**, solo si quieres tu voz clonada. Con tu nota de voz, que es lo que mejor pasa por ti, no hace falta.

Ninguna clave pasa por el chat: si un servicio la pide, se pone en los ajustes de su conector. De tus grabaciones, lo único que sale de tu ordenador es tu voz limpia, y solo hacia tu cuenta de HeyGen y con tu sí. Lo que hace tu clon está hecho con IA: al publicarlo, márcalo con la etiqueta de IA de Instagram o la de la red donde lo subas.

### Tu voz clonada (opcional)

Pegas tu guion y tu Claude te da un audio dicho con tu propia voz clonada, sin que lo grabes. Vale para un reel sin grabarte y para tu clon.

No viene activada: pide a Claude «activa Tu voz clonada». Necesitas tu cuenta de ElevenLabs con tu voz ya clonada, que se paga aparte de Drazo Editor. Se conecta entrando con tu cuenta, sin copiar ninguna clave. Antes de cada audio Claude te dice cuántos caracteres gasta y espera tu sí. A ElevenLabs solo va el texto del guion. Al publicarlo, márcalo con la etiqueta de IA.

### Tu foto profesional (opcional)

Le das a tu Claude de 5 a 10 fotos tuyas del móvil y te hace fotos de estudio en las que sigues siendo tú, para tu perfil, tus portadas, tus carruseles o tu web.

No viene activada: pide a Claude «activa Tu foto profesional». Necesitas tu cuenta de Higgsfield, que se paga aparte de Drazo Editor. Se conecta entrando con tu cuenta, sin copiar ninguna clave. Claude te dice cuántos créditos gasta y espera tu sí, también si hay que repetir: primero dos fotos y, si te valen, el resto. Tus fotos salen de tu ordenador hacia Higgsfield, que según sus condiciones puede usarlas para entrenar sus modelos hasta que las borres. Solo fotos tuyas y siendo mayor de 18 años. Al publicarlas, márcalas con la etiqueta de IA.

### Lo que incluye tu plan

Con Hazlo Viral editas hasta tres vídeos nuevos al día y, aparte, hasta siete reels sin grabarte. Si tu plan es uno de los de antes, solo del editor, sigues con tus vídeos al mes. Cada vídeo incluye:

- cambios pequeños, los que quieras durante los 14 días siguientes a empezar cada vídeo;
- dos cambios grandes;
- cuatro revisiones de Drazo;
- dos tandas de variantes para reels de prueba, de hasta 6 cada una.

Si agotas algo de un vídeo, Drazo te lo dice y puedes empezar ese vídeo de nuevo, que cuenta como otro vídeo. Pregunta «¿cuántos vídeos me quedan?» para ver los números de tu plan.

Las historias no cuentan en tu plan: Drazo las edita en tu ordenador con tu estilo, sin su dirección ni sus revisiones.

Claude te pedirá permiso para usar las herramientas de Drazo y para ejecutar los comandos con los que descarga sus motores: elige la opción de permitirlo siempre para que no te pregunte cada vez.

### Tus vídeos no salen de tu ordenador

La transcripción, el montaje y el render se hacen en tu equipo. Los reels que nos enseñes para aprender tu estilo también se descargan y se analizan en tu ordenador. Al servidor de Drazo solo viaja texto, como la transcripción de lo que dices, para preparar la dirección del vídeo.

### Qué se instala

- Git, Node.js 24 (siempre la última, con sus parches de seguridad), ffmpeg (la versión completa), Google Chrome y Python con un entorno propio de Drazo, que no toca tus otros programas. En Mac, sin contraseña de administrador: todo va en la carpeta de Drazo.
- yt-dlp (licencia Unlicense, dominio público), dentro del Python de Drazo: solo lee los enlaces de Instagram, TikTok o YouTube que le pegas a Claude, sin usar tu sesión ni tus cookies. El vídeo se baja y se transcribe en tu ordenador.
- El modelo de transcripción (large-v3-turbo, unos 1,6 GB), para que la primera transcripción no tarde ni se corte.
- HyperFrames, el motor con el que se montan los vídeos (su navegador y sus guías).
- Las fuentes libres de las plantillas: Anton, Caveat, Poppins, Inter y JetBrains Mono (de Google Fonts, licencia OFL).
- Opcional: Tesseract, de Mirage. Si lo instalas, aceptas sus condiciones de uso.
- El plugin de Drazo para Claude (versión 0.41.0), conectado con tu clave. Incluye dos ayudantes internos, `drazo-director` y `drazo-revisor`, que Claude lanza solo cuando hace falta; el instalador también deja permitidas en tu configuración de Claude las herramientas de Drazo. Con esta versión, el paquete lleva ahora también la ayuda de la entrevista, tu historia, las ideas de tus comentarios y la lectura de capturas. Lleva también tu página de venta, su vídeo y tu producto propio: tu Claude los escribe en tu ordenador y los publicas tú, en tu propia cuenta.
- El paquete lleva ahora también Hazlo Viral: tu ruta, tu racha, tu semana y el método; para usarlo entras una vez con tu cuenta de Hazlo Viral (paso 2 de «Tu primer vídeo»). Es un solo paquete con un solo registro de cambios (`plugins/drazo/CHANGELOG.md`). Las licencias de lo que instala están en [`plugins/drazo/LICENCIAS.md`](plugins/drazo/LICENCIAS.md).

Lo de Drazo se guarda en su propia carpeta: `%LOCALAPPDATA%\Drazo` en Windows y `~/.local/share/drazo` en Mac.

## Si algo falla

1. **Pregúntale a Claude**: «comprueba mi instalación de Drazo». Pasa el doctor, que revisa tu equipo, tu clave y la conexión con Drazo, y te dice qué falta y cómo arreglarlo.
2. **Vuelve a pegar el mensaje de instalación**: Claude comprueba todo otra vez e instala solo lo que falte.

| Qué ves | Qué hacer |
|---|---|
| «Licencia inactiva» o «clave no válida» | Tu suscripción no está activa o la clave no es correcta. Escríbenos. |
| Claude no conoce Drazo | Cierra la app del todo y vuelve a abrirla. Si sigue, vuelve a pegar el mensaje de instalación. |
| Claude no consigue descargar un motor de Drazo | Cierra la app y vuelve a abrirla. Si sigue, pídele que compruebe la instalación. |
| El render va muy lento o se corta | Cierra otros programas pesados y comprueba que tienes más de 10 GB libres. |
| Drazo avisa de que tu Node.js no tiene el último parche de seguridad | Puedes seguir editando. Para ponerlo al día, dile a Claude «actualiza el Node.js de Drazo». |

## Contacto

Soporte de **ProfimaxIA**: escríbenos a davidmadrazo@profimaxia.com o por el WhatsApp de soporte que recibiste al darte de alta. Si nos mandas lo que dice el doctor, lo resolvemos antes.

## Desinstalar

Pídele a Claude: «Desinstala Drazo Editor: quita sus entradas de mis ajustes de Claude (extraKnownMarketplaces.drazo, enabledPlugins drazo@drazo y pluginConfigs drazo@drazo) con copia de seguridad, y borra la carpeta de Drazo». En Mac, que quite también las líneas «Drazo Editor» de `~/.zshenv`, `~/.zprofile` y `~/.zshrc`.

## Alternativa: instalar desde la terminal

Si prefieres hacerlo tú, el instalador te pregunta antes de cada paso y te pide la clave al final.

Windows (PowerShell):

```powershell
irm https://raw.githubusercontent.com/davidmadrazo/drazo-pro/main/instalar.ps1 -OutFile "$env:TEMP\instalar-drazo.ps1"; powershell -NoProfile -ExecutionPolicy Bypass -File "$env:TEMP\instalar-drazo.ps1"
```

Mac (Terminal):

```bash
/bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/davidmadrazo/drazo-pro/main/instalar.sh)"
```

Para ver qué falta sin cambiar nada, añade `-SoloComprobar` al final del comando de Windows, o `-- --solo-comprobar` al final del de Mac.
