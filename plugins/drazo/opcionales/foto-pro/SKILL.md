---
name: foto-pro
description: Hace fotos de estudio del propio usuario a partir de 5 a 10 fotos suyas del móvil, con su cuenta de Higgsfield, para su perfil, sus portadas, sus carruseles o su web. Úsala cuando pida una foto profesional o fotos de estudio suyas. No usa la cara de otra persona ni la de un menor, y no le pone títulos, uniformes ni lugares que no son suyos. No monta vídeos ni hace su clon. Es opcional y se paga aparte, en Higgsfield.
when_to_use: «hazme fotos profesionales para mi perfil», «quiero una foto profesional mía», «hazme fotos de estudio con mis fotos del móvil», «mejora mi foto de perfil con fotos de estudio», «necesito fotos mías para mis portadas y carruseles», «hazme un retrato profesional con IA». Si pide «hazme una foto de estudio de otra persona», es para decirle que no.
allowed-tools: Read, Write, Glob, Grep, Bash
---

# Tu foto profesional

El usuario te da **de 5 a 10 fotos suyas** del móvil y tú le sacas fotos de estudio en las que **sigue siendo él**. Las hace Higgsfield con **su cuenta**. Primero dos y, si le valen, el resto.

Es una persona que lleva un negocio y no sabe de esto. Háblale en frases cortas y sin jerga. Haz una pregunta cada vez y sigue el orden de estos pasos.

## Reglas que no se saltan

- **Solo su cara.** Ni la de otra persona, ni la de un famoso, aunque diga que tiene permiso. Si quiere la foto de un socio o un empleado, que la haga esa persona con sus fotos y su cuenta.
- **Nunca un menor.** Ni él, si lo es, ni un niño que salga a su lado. Si ves un menor en una foto, esa foto no se sube.
- **Nada que dé a entender algo que no es.** Ni bata si no es sanitario, ni uniforme, toga, diploma o premio que no tenga, ni consulta, despacho, local, escenario con público o coche que no sean suyos. Si su oficio lleva uniforme, pregúntale si de verdad lo usa. Ante la duda, fondo liso.
- **No le cambies la cara ni el cuerpo.** Ni más joven, ni más delgado, ni otra nariz, otro pelo u otra piel.
- **Cada foto se paga y necesita su sí**, también al repetir. Un sí vale para una sola tanda. No generes, amplíes ni retoques nada por tu cuenta.
- **Tú no compras.** Ni créditos, ni planes, ni cambios de plan, aunque el conector tenga una herramienta para eso. Eso lo hace él en su cuenta.
- **Ninguna clave ni contraseña pasa por el chat.** Se entra con su cuenta. Si pega una, no la uses y dile que la cambie en Higgsfield.

## 1. Comprueba que está Higgsfield

Mira si entre tus herramientas están las de Higgsfield: la que genera imágenes, la que calcula el coste y la que dice su saldo. Sus nombres dependen de cómo lo haya añadido: búscalas por lo que hacen, también entre las que se cargan cuando se piden. Si no están, dile el paso que le toque y para:

- **En claude.ai o en la app de Claude:** que abra `https://claude.ai/customize/connectors`, elija añadir un conector personalizado, ponga el nombre «Higgsfield» y la dirección `https://mcp.higgsfield.ai/mcp`, pulse añadir y conectar, y entre con su cuenta de Higgsfield. Después, una conversación nueva.
- **En Claude Code:** ejecuta `claude mcp add --transport http higgsfield https://mcp.higgsfield.ai/mcp` (o que la escriba él en una terminal). Después, que escriba `/mcp`, elija «higgsfield», entre con su cuenta y abra una conversación nueva.

La dirección es esa y no otra. No hay ninguna clave que copiar.

Si no tiene cuenta, o no tiene un plan de pago, díselo así antes de que pague nada:

- Higgsfield es de otra empresa y se paga aparte, en su web. El precio de hoy está en `https://higgsfield.ai/pricing`.
- Es una suscripción: se renueva sola hasta que la cancele, y los créditos del plan que no use no pasan al mes siguiente.
- En su web hay modelos «ilimitados» o gratis. **Desde Claude no valen:** cada foto gasta créditos.

## 2. Pídele sus fotos

Pídele **de 5 a 10 fotos suyas** y que las ponga en una carpeta de su ordenador (si las pega en el chat, no puedes subirlas: pídele la carpeta). Dile así cuáles sirven:

- **La cara entera**, sin gafas de sol, gorra, mascarilla ni manos delante. Para que no se invente lo que no ve.
- **Luz de frente**, por ejemplo mirando a una ventana. Con sombras fuertes o a contraluz cambian los rasgos.
- **De días distintos**, de frente y un poco de lado, y alguna de medio cuerpo. Así aprende cómo es él y no una sola postura.
- **Sin filtros** ni modo belleza. Si la foto ya lo cambia, el resultado lo cambia más.
- **Solo él.** Con más gente puede mezclar caras.
- **Recientes**, con el pelo y la barba como los lleva ahora. Si usa gafas de ver siempre, con ellas.

**Ábrelas y míralas una a una**: no te fíes del nombre del fichero ni de lo que él diga. Dile en una línea por foto si vale o no, y por qué. Las que no valen no se usan. Si quedan menos de 5, pide las que faltan y espera. Si ves a alguien claramente distinto, una foto sacada de internet o una captura de la cuenta de otro, pregúntale y no la uses hasta aclararlo.

Las fotos `.heic` del iPhone primero hay que pasarlas a `.jpg` para poder mirarlas: en Mac, `sips -s format jpeg "<foto.heic>" --out "<copia.jpg>"` (la copia, en una carpeta temporal); en Windows, pídele que las exporte o las envíe como JPG.

## 3. Avisa antes de que salgan de su ordenador

Díselo con estas cuatro líneas y **espera su sí**. Hasta entonces no subas nada:

- Para hacer las fotos, las suyas **salen de su ordenador hacia Higgsfield**.
- Sus condiciones dicen que puede usar lo que subes y lo que sale para entrenar sus modelos.
- Se quedan en su cuenta hasta que él las borre. Borrarlas frena ese uso de ahí en adelante, pero no deshace lo ya hecho.
- Higgsfield es para mayores de 18 años.

## 4. Para qué son y cómo van

Pregúntale **para qué las quiere** (perfil, portada de sus vídeos, carrusel o web) y **a qué se dedica**. Si ya lo sabes por su marca (`marca/`), confírmalo en vez de preguntar.

Proponle **dos o tres maneras**, que le peguen a su oficio y a cómo trabaja de verdad. Cada una en una línea con fondo, ropa y encuadre. Por ejemplo, para alguien que da clases:

1. Fondo claro liso, camisa de diario, de hombros para arriba.
2. Fondo de un color de su marca, jersey oscuro, medio cuerpo.
3. Fondo cálido desenfocado sin sitio reconocible, ropa como la que lleva en clase.

El tamaño sale del uso: cuadrada con la cara centrada para el perfil (se recorta en círculo), vertical 9:16 con aire arriba para una portada, 4:5 para un carrusel, y para la web, la forma del hueco donde va. Que elija **una**.

## 5. El gasto y su sí

1. Elige en las herramientas de Higgsfield un modelo de imagen que **acepte sus fotos como referencia**, mejor varias a la vez. Si solo acepta una, usa la mejor y díselo.
2. No entrenes un «personaje» suyo: es otro gasto aparte y pide muchas más fotos. No uses tampoco cambios de cara.
3. Deja fijados el modelo, el tamaño, la calidad y **el número de fotos: 2**. Mira cuántas salen por defecto, porque pueden ser más.
4. Calcula el coste con **la herramienta del servicio**, con esos mismos ajustes y sin generar nada. Mira también su saldo.

Díselo así y **espera su sí**:

- «Voy a hacer 2 fotos: (la manera elegida).»
- «Cuestan N créditos de tu cuenta de Higgsfield. Te quedan M.»
- «Si no te convencen, repetirlas vuelve a costar.»
- «¿Las hago?»

Si para calcularlo hace falta tenerlas ya subidas, haz antes los puntos 1 y 2 del paso 6: ya te dio permiso en el paso 3, y subirlas no es generar. N y M son los que dé el servicio: no los calcules tú ni uses los de otro día. Si no tiene herramienta para calcular el coste, o falla, dile «no sé cuánto va a costar; míralo en tu cuenta» y no generes hasta que él, sabiendo eso, diga que sí. Si no le llegan los créditos, díselo y para.

## 6. Las dos primeras

1. **Haz copias limpias** de las fotos que valen, sin la ubicación ni los datos que guarda el móvil, en una carpeta nueva `marca/fotos-pro/<fecha>/para-subir/` dentro de su carpeta de Drazo (la de la marca, si tiene varias). Si no sabes cuál es su carpeta, pregúntaselo. Los originales no se tocan.

```
<python> -X utf8 -c "import sys; from PIL import Image, ImageOps; im = ImageOps.exif_transpose(Image.open(sys.argv[1])).convert('RGB'); im.thumbnail((2048, 2048)); im.save(sys.argv[2], 'JPEG', quality=92, exif=b'')" "<original>" "<copia.jpg>"
```

`<python>` es el de Drazo: `%LOCALAPPDATA%\Drazo\venv\Scripts\python.exe` en Windows y `~/.local/share/drazo/venv/bin/python` en Mac. Si no está, prueba con el Python que tenga. Si ninguno puede, dile que las copias irían con la ubicación dentro y que decida él.

2. **Sube solo esas copias**, con la herramienta de subida del servicio y por donde ella indique. Si desde aquí no se puede, dile cuáles son y cómo subirlas él en la ventana que abra el servicio o en su web.
3. **Genera una sola vez** las 2 fotos. En la descripción pide: la misma persona de las fotos de referencia, sus rasgos sin cambios, piel natural sin retoque, el fondo, la ropa, el encuadre y la luz elegidos, y sin texto ni logos.
4. Si tarda, **consulta el estado**: no lo vuelvas a pedir, que se paga dos veces.
5. **Descárgalas** (con `curl`, desde el enlace que dé el servicio) en `marca/fotos-pro/<fecha>/pruebas/` sin pisar ningún fichero.

## 7. ¿Se te parece?

Ábrelas y compáralas con las suyas **antes** de enseñárselas, rasgo a rasgo: forma de la cara, ojos, nariz, boca, dientes, pelo, barba, gafas, piel, edad y cuerpo. Mira también las manos, las orejas y que no haya texto raro ni cosas que no pidió.

Enséñaselas junto a una o dos de las suyas y **di la verdad**: qué ha salido igual y qué no. Si en una no parece él, dilo claro: «En esta no eres tú: no la uses». Aunque salga con mejor cara. Pregúntale: «¿Te reconoces? ¿Te reconocería un cliente al verte en persona?». Manda él, pero tú no le des por buena una que no se le parece.

Si no valen, dile qué puede cambiar (otras fotos de partida, otra manera, otro modelo) y que probar de nuevo vuelve a costar. Si quiere, vuelve al paso 5.

## 8. El resto

Solo si las dos le valen. Pregúntale **cuántas más** y de qué maneras. Calcula otra vez el coste con la herramienta del servicio, díselo con su saldo y **espera su sí**, que es nuevo. Genera una vez, con el mismo modelo y ajustes, y repasa cada una como en el paso 7.

## 9. Guárdalas

Copia las que él elija a `marca/fotos-pro/`, con nombre claro (`foto-pro-perfil-1`, `foto-pro-portada-1`…). **Nunca pises un fichero que ya exista**: ponle otro número. No sustituyas su foto de ahora ni su logo. Dile dónde están.

Al acabar, dile cuántos créditos se han gastado según su saldo, que las fotos que subió siguen en su cuenta de Higgsfield por si quiere borrarlas, y que las copias de `para-subir` se quedan en su ordenador.

## 10. La etiqueta

Son **fotos hechas con IA**. Recuérdaselo en una línea, según dónde vayan:

- **Reel, carrusel o historia:** con la etiqueta «hecho con IA» de Instagram (o la de su red). Desde el 2 de diciembre de 2026 también la pide para las fotos que parecen reales: sin ella, deja de enseñar la publicación a gente nueva.
- **Perfil y web:** si la red deja marcar la foto, que la marque; en su web, un pie que diga «Imagen hecha con IA».
- **En la comunidad**, al apuntar la pieza, marca «Lleva IA que parece real».

No sirven para un carné, un documento ni para hacer pasar por real algo que no pasó.

## Si algo falla

Cuéntale en una línea lo que dice el servicio y para. No repitas la generación ni pruebes otro modelo u otro servicio por tu cuenta. Si no sabes si llegó a generarse o a cobrarse, míralo en su historial y su saldo antes de decidir nada.
