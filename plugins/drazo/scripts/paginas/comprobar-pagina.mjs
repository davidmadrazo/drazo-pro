// Comprueba la carpeta de una página de venta (index.html, estilos.css y assets/) antes de dárselo al miembro.
// Sin dependencias, sin red y sin modelo: solo lee ficheros. No sube ni publica nada.
//   node comprobar-pagina.mjs <carpeta> [--final]
// Falla (salida 1) si la página no cumple una regla; los avisos no cambian la salida. Con --final, también falla
// si queda algún hueco por rellenar o si los dos pies legales siguen vacíos.
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs"
import { extname, join, relative } from "node:path"
import { fileURLToPath } from "node:url"

export const LIMITE_BYTES = 3 * 1024 * 1024
const RED = /\bfetch\s*\(|\b(?:XMLHttpRequest|sendBeacon|WebSocket)\b/
const TEXTOS = new Set([".html", ".htm", ".css", ".js", ".mjs", ".svg", ".txt", ".md", ".json"])
const EXTERNA = /^\s*(?:https?:)?\/\//i

function recorrer(raiz, dir = raiz, salida = []) {
  for (const e of readdirSync(dir, { withFileTypes: true })) {
    const ruta = join(dir, e.name)
    if (e.isDirectory()) recorrer(raiz, ruta, salida)
    else if (e.isFile()) salida.push(ruta)
  }
  return salida
}

const atributo = (etiqueta, nombre) => {
  const m = etiqueta.match(new RegExp(`\\s${nombre}\\s*=\\s*(?:"([^"]*)"|'([^']*)'|([^\\s>]+))`, "i"))
  return m ? (m[1] ?? m[2] ?? m[3] ?? "") : null
}

const sinComentarios = (html) => html.replace(/<!--[\s\S]*?-->/g, "")

// Lo que carga una hoja de estilos o un bloque <style>: @import y url(...) hacia fuera
function cargasDeCss(css) {
  const salida = []
  for (const m of css.matchAll(/@import\s+(?:url\(\s*)?["']?([^"')\s;]+)/gi)) if (EXTERNA.test(m[1])) salida.push(["@import", m[1]])
  for (const m of css.matchAll(/url\(\s*["']?([^"')]+)["']?\s*\)/gi)) if (EXTERNA.test(m[1])) salida.push(["url()", m[1]])
  return salida.filter((x, i) => salida.findIndex((y) => y[1] === x[1]) === i)
}

export function comprobar(carpeta, { final = false } = {}) {
  const fallos = []
  const avisos = []
  const falla = (t) => fallos.push(t)
  const avisa = (t) => avisos.push(t)

  if (!existsSync(carpeta) || !statSync(carpeta).isDirectory()) {
    return { ok: false, fallos: ["La carpeta no existe."], avisos: [] }
  }
  const index = join(carpeta, "index.html")
  if (!existsSync(index)) return { ok: false, fallos: ["Falta index.html en la carpeta."], avisos: [] }

  const ficheros = recorrer(carpeta)
  const peso = ficheros.reduce((s, f) => s + statSync(f).size, 0)
  if (peso > LIMITE_BYTES) falla(`La carpeta pesa ${(peso / 1048576).toFixed(1)} MB y el tope es 3 MB: reduce imágenes o quita lo que no uses.`)

  const html = sinComentarios(readFileSync(index, "utf8"))
  const etiquetas = (nombre) => [...html.matchAll(new RegExp(`<${nombre}(?=[\\s>/])[^>]*>`, "gi"))].map((m) => m[0])

  const abre = html.match(/<html(?=[\s>])[^>]*>/i)
  const lang = abre ? atributo(abre[0], "lang") : null
  if (!lang || !/^es(-|$)/i.test(lang)) falla('La etiqueta html no lleva lang="es".')
  if (!/<title[^>]*>\s*\S[\s\S]*?<\/title>/i.test(html)) falla("Falta el título de la página (<title>) o está vacío.")
  if (!etiquetas("meta").some((m) => (atributo(m, "name") || "").toLowerCase() === "viewport")) falla('Falta <meta name="viewport">: sin él, en el móvil se ve mal.')

  const h1 = (html.match(/<h1(?=[\s>])/gi) || []).length
  if (h1 > 1) falla(`Hay ${h1} títulos principales (<h1>); tiene que haber uno solo.`)
  if (h1 === 0) falla("No hay título principal (<h1>); tiene que haber uno.")

  for (const img of etiquetas("img")) {
    if (atributo(img, "alt") === null) falla(`Una imagen no tiene texto alternativo (alt): ${(atributo(img, "src") || "sin src").slice(0, 60)}.`)
  }
  if (etiquetas("form").length) falla("Hay un formulario (<form>): la página no recoge datos de nadie. Cámbialo por un botón a su enlace de contacto.")

  const cargasExternas = []
  const marca = (que, url) => cargasExternas.push(`${que} carga ${url.trim().slice(0, 80)}`)
  for (const s of etiquetas("script")) {
    const src = atributo(s, "src")
    if (src !== null && EXTERNA.test(src)) marca("Un <script>", src)
  }
  for (const l of etiquetas("link")) {
    const href = atributo(l, "href")
    const rel = (atributo(l, "rel") || "").toLowerCase()
    if (href !== null && EXTERNA.test(href) && !/\b(canonical|alternate)\b/.test(rel)) marca(`Un <link rel="${rel}">`, href)
  }
  for (const i of etiquetas("img")) {
    for (const campo of ["src", "srcset"]) {
      const v = atributo(i, campo)
      if (v !== null && v.split(",").some((p) => EXTERNA.test(p))) marca("Una <img>", v)
    }
  }
  for (const nombre of ["iframe", "embed", "object", "audio"]) {
    for (const e of etiquetas(nombre)) {
      const v = atributo(e, "src") ?? atributo(e, "data")
      if (v !== null && EXTERNA.test(v)) marca(`Un <${nombre}>`, v)
    }
  }
  // El vídeo del miembro puede ir en un <video src> si ya ha sustituido su hueco por su enlace
  for (const v of [...etiquetas("video"), ...etiquetas("source")]) {
    const src = atributo(v, "src")
    if (src !== null && /\[ENLACE/i.test(src)) avisa("El vídeo sigue con su hueco [ENLACE …] sin rellenar.")
  }
  for (const [, bloque] of html.matchAll(/<style[^>]*>([\s\S]*?)<\/style>/gi)) for (const [q, u] of cargasDeCss(bloque)) marca(`Un <style> con ${q}`, u)
  for (const e of html.matchAll(/\sstyle\s*=\s*"([^"]*)"/gi)) for (const [q, u] of cargasDeCss(e[1])) marca(`Un style con ${q}`, u)
  for (const f of ficheros.filter((f) => extname(f).toLowerCase() === ".css")) {
    for (const [q, u] of cargasDeCss(readFileSync(f, "utf8"))) marca(`${relative(carpeta, f)} con ${q}`, u)
  }
  for (const c of cargasExternas) falla(`${c}: no puede pedir nada a otro sitio. Copia el recurso a assets/ o quítalo.`)

  for (const a of etiquetas("a")) {
    if (/^\s*javascript:/i.test(atributo(a, "href") || "")) falla("Un enlace usa javascript: en vez de una dirección.")
  }
  for (const f of ficheros.filter((f) => [".js", ".mjs"].includes(extname(f).toLowerCase()))) {
    if (RED.test(readFileSync(f, "utf8"))) falla(`${relative(carpeta, f)} hace peticiones de red: la página no manda datos a ningún sitio.`)
  }
  for (const [, cuerpo] of html.matchAll(/<script(?![^>]*\ssrc)[^>]*>([\s\S]*?)<\/script>/gi)) {
    if (RED.test(cuerpo)) falla("Un script de la página hace peticiones de red: no manda datos a ningún sitio.")
  }

  const textos = ficheros.filter((f) => TEXTOS.has(extname(f).toLowerCase())).map((f) => [relative(carpeta, f), readFileSync(f, "utf8")])
  let huecos = 0
  let enlaces = 0
  for (const [, t] of textos) {
    huecos += (t.match(/\[FALTA:[^\]]*\]/g) || []).length
    enlaces += (t.match(/\[ENLACE[^\]]*\]/g) || []).length
  }
  if (huecos) {
    const m = `Quedan ${huecos} huecos [FALTA: …] por rellenar.`
    if (final) falla(m)
    else avisa(`${m} Es lo normal antes de entregarla; rellénalos y vuelve a comprobar con --final.`)
  }
  if (enlaces) {
    const m = `Quedan ${enlaces} huecos [ENLACE …] sin su dirección.`
    if (final) falla(m)
    else avisa(m)
  }

  if (final) {
    const pie = html.match(/<footer(?=[\s>])[\s\S]*?<\/footer>/i)
    if (!pie) falla("Falta el pie de la página (<footer>) con el aviso legal y la privacidad.")
    else {
      const t = pie[0].toLowerCase()
      if (!t.includes("aviso legal")) falla("El pie no trae «aviso legal».")
      if (!t.includes("privacidad")) falla("El pie no trae «privacidad».")
      if (/\[FALTA/i.test(pie[0])) falla("Los pies legales (aviso legal y privacidad) siguen siendo un hueco: los tiene que escribir él, con quien sepa de eso.")
    }
  } else if (!/<footer(?=[\s>])/i.test(html)) {
    avisa("No hay pie de página (<footer>) con aviso legal y privacidad.")
  }

  return { ok: fallos.length === 0, fallos, avisos, peso }
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const args = process.argv.slice(2)
  const final = args.includes("--final")
  const carpeta = args.find((a) => !a.startsWith("--"))
  if (!carpeta) {
    console.error("Uso: node comprobar-pagina.mjs <carpeta> [--final]")
    process.exit(2)
  }
  const r = comprobar(carpeta, { final })
  for (const f of r.fallos) console.log(`FALLA: ${f}`)
  for (const a of r.avisos) console.log(`AVISO: ${a}`)
  console.log(r.ok ? `La página cumple las reglas${r.avisos.length ? ", con avisos" : ""}.` : `La página no cumple: ${r.fallos.length} cosa(s) por arreglar.`)
  process.exitCode = r.ok ? 0 : 1
}
