// Comprueba la carpeta de una página de venta (index.html, estilos.css y assets/) antes de dársela al miembro.
// Sin dependencias, sin red y sin modelo: solo lee ficheros. No sube ni publica nada.
//   node comprobar-pagina.mjs <carpeta> [--final]
// Falla (salida 1) si la página no cumple una regla; los avisos no cambian la salida. Con --final, también falla
// si queda algún hueco por rellenar, si los dos pies legales siguen vacíos o si la página usa un fichero que no está
// en la carpeta. Las reglas de recoger datos y de cargar cosas de fuera valen para cada página de la carpeta.
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs"
import { dirname, extname, join, relative, resolve, sep } from "node:path"
import { fileURLToPath } from "node:url"

export const LIMITE_BYTES = 3 * 1024 * 1024
const RED = /\bfetch\s*\(|\b(?:XMLHttpRequest|sendBeacon|WebSocket|EventSource|importScripts)\b|\bimport\s*\(/
const COOKIES = /\bdocument\s*\.\s*cookie\b/
const DIRECCION_EN_COMILLAS = /["'`]\s*(?:https?:)?\/\/[^"'`\s]/i
const TEXTOS = new Set([".html", ".htm", ".css", ".js", ".mjs", ".svg", ".txt", ".md", ".json"])
const PAGINAS = new Set([".html", ".htm"])
const EXTERNA = /^\s*(?:https?:)?\/\//i
const ESQUEMA = /^[a-z][a-z0-9+.-]*:/i
const HUECO = /\[\s*FALTA\b[^\]]*\]/gi
const HUECO_DE_ENLACE = /\[\s*ENLACE\b[^\]]*\]/gi
// Los enlaces <link> que no cargan nada
const LINK_SIN_CARGA = /\b(?:canonical|alternate|me)\b/
// Lo que se carga de un atributo, por etiqueta. El <video src> y su <source src> no están: el vídeo del miembro puede ir ahí.
const CARGAS = [
  ["script", ["src"]], ["img", ["src", "srcset"]], ["source", ["srcset"]], ["video", ["poster"]],
  ["iframe", ["src"]], ["frame", ["src"]], ["embed", ["src"]], ["object", ["data"]], ["audio", ["src"]], ["track", ["src"]],
  ["input", ["src"]], ["image", ["href", "xlink:href"]], ["use", ["href", "xlink:href"]], ["feimage", ["href", "xlink:href"]],
]
// Lo que la página usa de la propia carpeta
const LOCALES = [["a", "href"], ["img", "src"], ["link", "href"], ["script", "src"], ["video", "src"], ["video", "poster"], ["source", "src"]]

function recorrer(dir, salida = []) {
  for (const e of readdirSync(dir, { withFileTypes: true })) {
    const ruta = join(dir, e.name)
    if (e.isDirectory()) recorrer(ruta, salida)
    else if (e.isFile()) salida.push(ruta)
  }
  return salida
}

const caracter = (n) => (Number.isFinite(n) && n > 0 && n <= 0x10ffff ? String.fromCodePoint(n) : "")
const descodificar = (v) =>
  v
    .replace(/&#x([0-9a-f]+);?/gi, (_, h) => caracter(parseInt(h, 16)))
    .replace(/&#(\d+);?/g, (_, d) => caracter(Number(d)))
    .replace(/&colon;/gi, ":")
    .replace(/&sol;/gi, "/")
    .replace(/&period;/gi, ".")
    .replace(/&amp;/gi, "&")

const atributo = (etiqueta, nombre) => {
  const m = etiqueta.match(new RegExp(`\\s${nombre}\\s*=\\s*(?:"([^"]*)"|'([^']*)'|([^\\s>]+))`, "i"))
  return m ? descodificar(m[1] ?? m[2] ?? m[3] ?? "") : null
}
const tieneAtributo = (etiqueta, nombre) => new RegExp(`\\s${nombre}(?=[\\s=/>])`, "i").test(etiqueta)
const etiquetasDe = (html, nombre) => [...html.matchAll(new RegExp(`<${nombre}(?=[\\s>/])[^>]*>`, "gi"))].map((m) => m[0])
const sinComentarios = (html) => html.replace(/<!--[\s\S]*?-->/g, "")
// Los datos para buscadores (JSON-LD) llevan direcciones pero no se ejecutan
const sinDatos = (html) => html.replace(/<script\b[^>]*\btype\s*=\s*["']?application\/(?:ld\+)?json["']?[^>]*>[\s\S]*?<\/script>/gi, "")
const scriptsDentro = (html) => [...sinDatos(html).matchAll(/<script\b(?![^>]*\ssrc\s*=)[^>]*>([\s\S]*?)<\/script>/gi)].map((m) => m[1])
const cuantos = (n, uno, varios) => (n === 1 ? uno : varios.replace("{n}", n))

// Lo que carga una hoja de estilos, un bloque <style> o un atributo style hacia fuera: @import, url(...) e image-set(...)
function cargasDeCss(css) {
  const salida = []
  const pon = (que, u) => {
    if (EXTERNA.test(u) && !salida.some(([, v]) => v === u)) salida.push([que, u])
  }
  for (const m of css.matchAll(/@import\s+(?:url\(\s*)?["']?([^"')\s;]+)/gi)) pon("@import", m[1])
  for (const m of css.matchAll(/url\(\s*["']?([^"')]+)["']?\s*\)/gi)) pon("url()", m[1])
  for (const m of css.matchAll(/image-set\(([^)]*)\)/gi)) for (const s of m[1].matchAll(/["']([^"']+)["']/g)) pon("image-set()", s[1])
  return salida
}
const urlsDeCss = (css) => [...css.matchAll(/url\(\s*["']?([^"')]+)["']?\s*\)/gi)].map((m) => m[1])

// La ruta de un fichero de la carpeta que usa un enlace, o null si no es de la carpeta (otra web, un ancla, un correo, un hueco)
function rutaLocal(valor) {
  const v = (valor || "").trim()
  if (!v || /^[#?/\\]/.test(v) || v.includes("[") || ESQUEMA.test(v)) return null
  let limpio = v.split(/[?#]/)[0]
  try {
    limpio = decodeURIComponent(limpio)
  } catch {
    // se queda como está
  }
  return limpio || null
}

export function comprobar(carpeta, { final = false } = {}) {
  const fallos = []
  const avisos = []
  const falla = (t) => fallos.push(t)
  const avisa = (t) => avisos.push(t)

  if (!existsSync(carpeta) || !statSync(carpeta).isDirectory()) {
    return { ok: false, fallos: ["La carpeta no existe."], avisos: [] }
  }
  const raiz = resolve(carpeta)
  const index = join(raiz, "index.html")
  if (!existsSync(index)) return { ok: false, fallos: ["Falta index.html en la carpeta: es la página que se abre."], avisos: [] }

  const ficheros = recorrer(raiz)
  const nombre = (f) => relative(raiz, f).split(sep).join("/")
  const enCarpeta = new Set(ficheros.map(nombre))
  const peso = ficheros.reduce((s, f) => s + statSync(f).size, 0)
  if (peso > LIMITE_BYTES) falla(`La carpeta pesa ${(peso / 1048576).toFixed(1)} MB y el tope es 3 MB: reduce imágenes o quita lo que no uses.`)

  const texto = new Map(ficheros.filter((f) => TEXTOS.has(extname(f).toLowerCase())).map((f) => [f, readFileSync(f, "utf8")]))
  const deTipo = (...ext) => ficheros.filter((f) => ext.includes(extname(f).toLowerCase()))

  // La página principal
  const html = sinComentarios(texto.get(index))
  const etiquetas = (n) => etiquetasDe(html, n)
  const abre = html.match(/<html(?=[\s>])[^>]*>/i)
  const lang = abre ? atributo(abre[0], "lang") : null
  if (!lang || !/^es(-|$)/i.test(lang)) falla('La etiqueta html no lleva lang="es": sin él, los lectores de pantalla y los buscadores no saben que está en español.')
  if (!/<title[^>]*>\s*\S[\s\S]*?<\/title>/i.test(html)) falla("Falta el título de la página (<title>) o está vacío: es lo que sale en la pestaña y en los buscadores.")
  if (!etiquetas("meta").some((m) => (atributo(m, "name") || "").toLowerCase() === "viewport")) falla('Falta <meta name="viewport">: sin él, en el móvil se ve mal.')
  const h1 = (html.match(/<h1(?=[\s>])/gi) || []).length
  if (h1 > 1) falla(`Hay ${h1} títulos principales (<h1>); tiene que haber uno solo.`)
  if (h1 === 0) falla("No hay título principal (<h1>); tiene que haber uno.")
  for (const img of etiquetas("img")) {
    if (!tieneAtributo(img, "alt")) falla(`Una imagen no tiene texto alternativo (alt), que es lo que oye quien no la ve: ${(atributo(img, "src") || "sin src").slice(0, 60)}.`)
  }

  // Lo que no puede hacer ninguna página de la carpeta: recoger datos, cargar cosas de fuera, medir ni guardar cookies
  const cargasExternas = []
  const marca = (pre, que, url) => cargasExternas.push(`${pre}${que} carga ${url.trim().slice(0, 80)}`)
  const rotos = new Set()
  const usa = (desde, valor) => {
    const r = rutaLocal(valor)
    if (!r) return
    const destino = relative(raiz, resolve(desde, r)).split(sep).join("/")
    const esta = !destino.startsWith("..") && (enCarpeta.has(destino) || enCarpeta.has(destino ? `${destino}/index.html` : "index.html"))
    if (!esta) rotos.add(r)
  }

  for (const f of deTipo(".html", ".htm")) {
    const pre = f === index ? "" : `${nombre(f)}: `
    const h = sinComentarios(texto.get(f))
    const de = (n) => etiquetasDe(h, n)

    if (de("form").length) falla(`${pre}Hay un formulario (<form>): la página no recoge datos de nadie. Cámbialo por un enlace a su contacto.`)
    for (const [etiqueta, campos] of CARGAS) {
      for (const e of de(etiqueta)) {
        for (const campo of campos) {
          const v = atributo(e, campo)
          if (v !== null && v.split(",").some((p) => EXTERNA.test(p))) marca(pre, `Un <${etiqueta}>`, v)
        }
      }
    }
    for (const l of de("link")) {
      const href = atributo(l, "href")
      const rel = (atributo(l, "rel") || "").toLowerCase()
      if (href !== null && EXTERNA.test(href) && !LINK_SIN_CARGA.test(rel)) marca(pre, `Un <link rel="${rel}">`, href)
    }
    for (const b of de("base")) {
      const href = atributo(b, "href")
      if (href !== null && EXTERNA.test(href)) marca(pre, "Un <base> (que manda a otro sitio todo lo que la página carga)", href)
    }
    for (const [, bloque] of h.matchAll(/<style[^>]*>([\s\S]*?)<\/style>/gi)) {
      for (const [q, u] of cargasDeCss(bloque)) marca(pre, `Un <style> con ${q}`, u)
      for (const u of urlsDeCss(bloque)) usa(dirname(f), u)
    }
    for (const e of h.matchAll(/\sstyle\s*=\s*(?:"([^"]*)"|'([^']*)')/gi)) for (const [q, u] of cargasDeCss(descodificar(e[1] ?? e[2]))) marca(pre, `Un style con ${q}`, u)

    for (const a of de("a")) {
      if (/^\s*javascript:/i.test(atributo(a, "href") || "")) falla(`${pre}Un enlace usa javascript: en vez de una dirección.`)
      if (tieneAtributo(a, "ping")) falla(`${pre}Un enlace lleva ping, que avisa a otra dirección cada vez que alguien lo pulsa: la página no mide a nadie.`)
    }
    const codigo = sinDatos(h)
    if (RED.test(codigo)) falla(`${pre}Un script de la página hace peticiones de red: no manda ni pide datos a ningún sitio.`)
    else if (scriptsDentro(h).some((s) => DIRECCION_EN_COMILLAS.test(s))) falla(`${pre}Un script de la página usa una dirección de otro sitio: la página no carga ni manda nada fuera.`)
    if (COOKIES.test(codigo)) falla(`${pre}Un script de la página guarda cookies: la página no guarda nada de quien la visita.`)

    for (const [etiqueta, campo] of LOCALES) for (const e of de(etiqueta)) usa(dirname(f), atributo(e, campo))
    for (const v of [...de("video"), ...de("source")]) {
      const src = atributo(v, "src")
      if (src !== null && /\[\s*ENLACE/i.test(src)) avisa(`${pre}El vídeo sigue con su hueco [ENLACE …] sin rellenar.`)
    }
  }

  for (const f of deTipo(".css")) {
    const css = texto.get(f)
    for (const [q, u] of cargasDeCss(css)) marca("", `${nombre(f)} con ${q}`, u)
    for (const u of urlsDeCss(css)) usa(dirname(f), u)
  }
  for (const f of deTipo(".svg")) {
    const svg = texto.get(f)
    for (const e of svg.matchAll(/<[a-z][\w:-]*(?=[\s>/])[^>]*>/gi)) {
      for (const campo of ["href", "xlink:href", "src"]) {
        const v = atributo(e[0], campo)
        if (v !== null && EXTERNA.test(v)) marca("", `${nombre(f)} con un ${campo}`, v)
      }
    }
    for (const [q, u] of cargasDeCss(svg)) marca("", `${nombre(f)} con ${q}`, u)
    if (RED.test(svg)) falla(`${nombre(f)} hace peticiones de red: la página no manda datos a ningún sitio.`)
  }
  for (const f of deTipo(".js", ".mjs")) {
    const js = texto.get(f)
    if (RED.test(js)) falla(`${nombre(f)} hace peticiones de red: la página no manda datos a ningún sitio.`)
    else if (DIRECCION_EN_COMILLAS.test(js)) falla(`${nombre(f)} usa una dirección de otro sitio: la página no carga ni manda nada fuera.`)
    if (COOKIES.test(js)) falla(`${nombre(f)} guarda cookies: la página no guarda nada de quien la visita.`)
  }
  for (const c of cargasExternas) falla(`${c}: no puede pedir nada a otro sitio. Copia el recurso a assets/ o quítalo; si es su vídeo, pon un enlace a él.`)

  if (rotos.size) {
    const lista = [...rotos].slice(0, 5).join(", ")
    const m = `La página usa ${cuantos(rotos.size, "un fichero que no está", "{n} ficheros que no están")} en la carpeta: ${lista}. Al publicarla, ${cuantos(rotos.size, "ese enlace saldría roto", "esos enlaces saldrían rotos")}.`
    if (final) falla(m)
    else avisa(m)
  }

  let huecos = 0
  let enlaces = 0
  for (const t of texto.values()) {
    huecos += (t.match(HUECO) || []).length
    enlaces += (t.match(HUECO_DE_ENLACE) || []).length
  }
  if (huecos) {
    const m = cuantos(huecos, "Queda 1 hueco [FALTA: …] por rellenar.", "Quedan {n} huecos [FALTA: …] por rellenar.")
    if (final) falla(m)
    else avisa(`${m} Es lo normal antes de entregarla; cuando estén rellenos, se vuelve a comprobar con --final.`)
  }
  if (enlaces) {
    const m = cuantos(enlaces, "Queda 1 hueco [ENLACE …] sin su dirección.", "Quedan {n} huecos [ENLACE …] sin su dirección.")
    if (final) falla(m)
    else avisa(m)
  }

  // El pie de la página es el último <footer>: los de antes pueden ser de una cita (quién lo dice)
  const pies = [...html.matchAll(/<footer(?=[\s>])[^>]*>([\s\S]*?)<\/footer>/gi)]
  const pie = pies.length ? pies[pies.length - 1][1] : null
  if (final) {
    if (pie === null) falla("Falta el pie de la página (<footer>) con el aviso legal y la privacidad.")
    else {
      const t = descodificar(pie.replace(/<[^>]*>/g, " ")).replace(/&nbsp;|\u00a0/gi, " ").replace(/\s+/g, " ").toLowerCase()
      if (!t.includes("aviso legal")) falla("El pie no trae «aviso legal».")
      if (!t.includes("privacidad")) falla("El pie no trae «privacidad».")
      if (/\[\s*FALTA/i.test(pie)) falla("Los pies legales (aviso legal y privacidad) siguen siendo un hueco: los tiene que escribir él, con quien sepa de eso.")
    }
  } else if (pie === null) {
    avisa("No hay pie de página (<footer>) con aviso legal y privacidad.")
  }

  return { ok: fallos.length === 0, fallos, avisos, peso }
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const args = process.argv.slice(2)
  const desconocida = args.find((a) => a.startsWith("-") && a !== "--final")
  const carpeta = args.find((a) => !a.startsWith("-"))
  if (desconocida || !carpeta) {
    if (desconocida) console.error(`No conozco la opción ${desconocida}.`)
    console.error("Uso: node comprobar-pagina.mjs <carpeta> [--final]")
    process.exit(2)
  }
  const r = comprobar(carpeta, { final: args.includes("--final") })
  for (const f of r.fallos) console.log(`FALLA: ${f}`)
  for (const a of r.avisos) console.log(`AVISO: ${a}`)
  console.log(r.ok ? `La página cumple las reglas${r.avisos.length ? ", con avisos" : ""}.` : `La página no cumple: ${cuantos(r.fallos.length, "1 cosa por arreglar", "{n} cosas por arreglar")}.`)
  process.exitCode = r.ok ? 0 : 1
}
