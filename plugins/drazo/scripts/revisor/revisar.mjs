// El revisor del paquete: no deja salir una versión que se contradiga o que prometa lo que el paquete no lleva.
//   node scripts/revisor/revisar.mjs [--contra <rama>] [--estricto]
// Sale con 1 si algo falla y dice, en llano, qué fichero y qué regla. No usa la red ni ningún modelo.
import { execFileSync } from "node:child_process"
import { existsSync, readFileSync, readdirSync, statSync } from "node:fs"
import { dirname, join, relative, resolve } from "node:path"
import { fileURLToPath } from "node:url"
import { carpetasDeSkills, primeraEntrada } from "../paquete/generar.mjs"

const RAIZ_POR_DEFECTO = resolve(dirname(fileURLToPath(import.meta.url)), "..", "..")
const leer = (ruta) => readFileSync(ruta, "utf8").replace(/\r\n/g, "\n")
const json = (ruta) => JSON.parse(leer(ruta))
// Los límites de palabra miran letras con tilde: con \b a secas, «botón» contaba como «bot».
const PROHIBIDAS = [/hazlo real/i, /(?<![\p{L}\p{N}_])retos?(?![\p{L}\p{N}_])/iu, /(?<![\p{L}\p{N}_])bots?(?![\p{L}\p{N}_])/iu, /(?<![\p{L}\p{N}_])garant[ií]as?(?![\p{L}\p{N}_])/iu]
const GRUPOS = ["escribir", "editar", "investigar", "vender"]
const MAXIMO_NOVEDAD = 100
const normalizar = (t) =>
  t.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9ñ\s]/g, " ").split(/\s+/).filter(Boolean)

function leerTextos(ruta) {
  const salida = []
  const andar = (r) => {
    if (statSync(r).isDirectory()) for (const e of readdirSync(r)) andar(join(r, e))
    else if (/\.(md|txt)$/i.test(r)) salida.push(leer(r))
  }
  andar(ruta)
  return salida.join("\n")
}

export function trozosDeOcho(texto) {
  const p = normalizar(texto)
  const trozos = new Set()
  for (let i = 0; i + 8 <= p.length; i++) trozos.add(p.slice(i, i + 8).join(" "))
  return trozos
}

export function primerTrozoComun(texto, trozos) {
  const p = normalizar(texto)
  for (let i = 0; i + 8 <= p.length; i++) {
    const t = p.slice(i, i + 8).join(" ")
    if (trozos.has(t)) return t
  }
  return null
}
const escapar = (t) => t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")

export function frontmatter(texto) {
  const m = texto.match(/^---\n([\s\S]*?)\n---\n?/)
  if (!m) return null
  const campos = {}
  for (const linea of m[1].split("\n")) {
    const kv = linea.match(/^([A-Za-z_-]+):\s*(.*)$/)
    if (kv) campos[kv[1]] = kv[2].trim()
  }
  return campos
}

export function ficherosDeUnaSkill(carpeta) {
  const salida = []
  const andar = (dir) => {
    for (const e of readdirSync(dir, { withFileTypes: true })) {
      const ruta = join(dir, e.name)
      if (e.isDirectory()) andar(ruta)
      else if (/\.(md|txt|json|mjs|sh|ps1|py)$/i.test(e.name)) salida.push(ruta)
    }
  }
  andar(carpeta)
  return salida
}

export function revisar({ raiz = RAIZ_POR_DEFECTO, contra, estricto = false, hoy, textosDeFuera = process.env.DRAZO_TEXTOS_DE_FUERA } = {}) {
  const fallos = []
  const avisos = []
  const fallo = (regla, fichero, mensaje) => fallos.push({ regla, fichero: fichero ? relative(raiz, fichero) || fichero : "", mensaje })
  const f = (...partes) => join(raiz, ...partes)

  const plugin = json(f(".claude-plugin", "plugin.json"))
  const mcp = json(f(".mcp.json"))
  const incluidas = carpetasDeSkills(raiz, "skills")
  const opcionales = carpetasDeSkills(raiz, "opcionales")
  const propias = [...incluidas, ...opcionales]
  const ficha = json(f("scripts", "paquete", "skills.json"))
  const conocidas = json(f("scripts", "paquete", "skills-conocidas.json"))
  const editor = json(f("herramientas", "editor.json"))
  const conector = json(f("herramientas", "conector.json"))
  const agentes = existsSync(f("agents")) ? readdirSync(f("agents")).filter((n) => n.endsWith(".md")).map((n) => n.replace(/\.md$/, "")) : []

  const lista = [
    ...incluidas.map((id) => ({ id, ruta: f("skills", id), donde: "skills" })),
    ...opcionales.map((id) => ({ id, ruta: f("opcionales", id), donde: "opcionales" })),
  ]
  const externas = (conocidas.externas_permitidas || []).map((e) => e.nombre)
  const fuera = (conocidas.fuera || []).map((e) => e.nombre).filter((n) => !propias.includes(n))
  const comandos = conocidas.comandos_de_claude || []

  const herramientasEditor = new Set(editor.herramientas)
  const herramientasConector = new Map((conector.herramientas || []).map((h) => [h.nombre, h.permiso]))

  for (const s of lista) {
    const fichero = join(s.ruta, "SKILL.md")
    const texto = leer(fichero)
    const fm = frontmatter(texto)

    // 3. Frontmatter
    if (!fm) fallo(3, fichero, "no tiene frontmatter")
    else {
      if (fm.name !== s.id) fallo(3, fichero, `el nombre «${fm.name}» no es el de su carpeta «${s.id}»`)
      if (!fm.description) fallo(3, fichero, "la descripción está vacía")
      if (fm["allowed-tools"] && /[*?]/.test(fm["allowed-tools"])) fallo(3, fichero, "allowed-tools lleva comodines")
    }

    // 8. Cada skill, en skills.json
    if (!ficha.skills?.[s.id]) fallo(8, fichero, `la skill «${s.id}» no está en scripts/paquete/skills.json`)

    for (const archivo of ficherosDeUnaSkill(s.ruta)) {
      const t = leer(archivo)

      // 1. Skills que no viajan
      const nombradas = new Set()
      for (const m of t.matchAll(/(?<![\w/:.~%\\-])\/([a-z][a-z0-9-]{1,})(?![\w/.:-])/g)) nombradas.add(m[1])
      for (const m of t.matchAll(/\b(drazo|drazo-studio|hyperframes|tesseract|hazlo-viral)(?:@[a-z-]+)?:([a-z][a-z0-9-]*)/g)) nombradas.add(m[2])
      for (const m of t.matchAll(/\bskills?\s+[`«"']([a-z0-9][a-z0-9-]*)[`»"']/gi)) nombradas.add(m[1].toLowerCase())
      for (const m of t.matchAll(/\busa(?:r|d)? la skill ([a-z0-9][a-z0-9-]*)/gi)) nombradas.add(m[1].toLowerCase())
      for (const n of nombradas) {
        if (propias.includes(n) || externas.includes(n) || agentes.includes(n) || comandos.includes(n)) continue
        fallo(1, archivo, `nombra la skill «${n}», que no viaja en el paquete`)
      }
      for (const n of fuera) {
        if (new RegExp(`(?<![\\w-])${escapar(n)}(?![\\w-])`, "i").test(t)) fallo(1, archivo, `nombra «${n}», que no viaja en el paquete`)
      }

      // 2. Las herramientas existen
      for (const m of t.matchAll(/mcp__plugin_drazo_(drazo|hazlo-viral)__([A-Za-z0-9_]+)/g)) {
        const ok = m[1] === "drazo" ? herramientasEditor.has(m[2]) : herramientasConector.has(m[2])
        if (!ok) fallo(2, archivo, `usa la herramienta ${m[1] === "drazo" ? "del editor" : "del conector de Hazlo Viral"} «${m[2]}», que no está en herramientas/${m[1] === "drazo" ? "editor" : "conector"}.json`)
      }

      // 5. Palabras que el miembro no debe ver
      for (const p of PROHIBIDAS) if (p.test(t)) fallo(5, archivo, `dice «${t.match(p)[0]}», que no se le dice al miembro`)
    }

    // 6. Opcionales
    if (s.donde === "opcionales") {
      const fi = ficha.skills?.[s.id] || {}
      for (const campo of ["tipo_de_opcional", "servicio", "coste", "coste_revisado_el"]) {
        if (!fi[campo]) fallo(6, fichero, `la ficha de la opcional «${s.id}» no tiene «${campo}» en scripts/paquete/skills.json`)
      }
      if (fi.tipo_de_opcional && !["video", "imagen", "foto"].includes(fi.tipo_de_opcional)) fallo(6, fichero, "tipo_de_opcional tiene que ser video, imagen o foto")
      if (!(/coste|cuesta/i.test(texto) && /espera\w* (a )?su s[ií]/i.test(texto))) {
        fallo(6, fichero, "la skill opcional no dice el coste antes de cada uso ni espera el sí del miembro")
      }
    }
  }

  // 8 al revés
  for (const id of Object.keys(ficha.skills || {})) {
    if (!propias.includes(id)) fallo(8, f("scripts", "paquete", "skills.json"), `«${id}» está en skills.json pero no hay carpeta de skill con ese nombre`)
  }

  // 5. skills.json y registro de cambios
  const textoFicha = leer(f("scripts", "paquete", "skills.json"))
  for (const p of PROHIBIDAS) if (p.test(textoFicha)) fallo(5, f("scripts", "paquete", "skills.json"), `dice «${textoFicha.match(p)[0]}», que no se le dice al miembro`)
  for (const [id, fi] of Object.entries(ficha.skills || {})) {
    if (!GRUPOS.includes(fi.grupo)) fallo(5, f("scripts", "paquete", "skills.json"), `el grupo de «${id}» no es ninguno de ${GRUPOS.join(", ")}`)
  }

  // 4. Versión única y registro de cambios
  const rutaCambios = f("CHANGELOG.md")
  const entrada = existsSync(rutaCambios) ? primeraEntrada(leer(rutaCambios)) : null
  const version = plugin.version
  if (!entrada) fallo(4, rutaCambios, "CHANGELOG.md no tiene ninguna entrada de versión")
  else {
    if (entrada.version !== version) fallo(4, rutaCambios, `la primera entrada es la ${entrada.version} y el plugin es la ${version}: falta la entrada de la ${version}`)
    if (!entrada.novedades.length) fallo(4, rutaCambios, `la entrada de la ${entrada.version} no tiene ninguna novedad para el miembro`)
    for (const n of entrada.novedades) {
      if (n.length > MAXIMO_NOVEDAD) fallo(5, rutaCambios, `una novedad pasa de ${MAXIMO_NOVEDAD} caracteres (${n.length}): «${n}»`)
      if (/`|\.mjs|\.json|drazo_|mcp__/.test(n)) fallo(5, rutaCambios, `una novedad nombra una herramienta o un fichero: «${n}»`)
      for (const p of PROHIBIDAS) if (p.test(n)) fallo(5, rutaCambios, `una novedad dice «${n.match(p)[0]}»`)
    }
  }
  const cab = (servidor, clave) => mcp.mcpServers?.[servidor]?.headers?.[clave]
  if (cab("drazo", "X-Drazo-Plugin") !== version) fallo(4, f(".mcp.json"), `la cabecera X-Drazo-Plugin (${cab("drazo", "X-Drazo-Plugin")}) no es la versión del plugin (${version})`)
  if (cab("hazlo-viral", "X-Drazo-Paquete") !== version) fallo(4, f(".mcp.json"), `la cabecera X-Drazo-Paquete (${cab("hazlo-viral", "X-Drazo-Paquete")}) no es la versión del plugin (${version})`)
  if (!existsSync(f("paquete.json"))) fallo(4, f("paquete.json"), "falta paquete.json")
  else if (json(f("paquete.json")).version !== version) fallo(4, f("paquete.json"), `paquete.json dice la ${json(f("paquete.json")).version} y el plugin es la ${version}`)

  if (contra) {
    try {
      const antes = JSON.parse(execFileSync("git", ["show", `${contra}:plugins/drazo/.claude-plugin/plugin.json`], { cwd: raiz, encoding: "utf8", stdio: ["ignore", "pipe", "pipe"] })).version
      const cambios = execFileSync("git", ["diff", "--name-only", contra, "--", "plugins/drazo"], { cwd: raiz, encoding: "utf8" }).trim()
      const mayor = (a, b) => { const x = a.split(".").map(Number), y = b.split(".").map(Number); for (let i = 0; i < 3; i++) if (x[i] !== y[i]) return x[i] > y[i]; return false }
      if (cambios && !mayor(version, antes)) fallo(4, f(".claude-plugin", "plugin.json"), `hay cambios en plugins/drazo respecto a ${contra} y la versión (${version}) no es mayor que la de allí (${antes})`)
    } catch (err) {
      fallo(4, "", `no se pudo comparar con ${contra}: ${String(err.message).split("\n")[0]}`)
    }
  }

  // 2. Las herramientas del conector llevan permiso
  for (const [n, p] of herramientasConector) if (!["leer", "escribir", "investigar"].includes(p)) fallo(2, f("herramientas", "conector.json"), `la herramienta «${n}» no tiene permiso leer, escribir o investigar`)

  // 5. Textos de fuera: ninguna frase de 8 palabras seguidas puede salir de lo que se estudió fuera. Esos textos no
  // entran en el repo (es público): se leen de una carpeta o un fichero local, DRAZO_TEXTOS_DE_FUERA.
  if (textosDeFuera && existsSync(textosDeFuera)) {
    const trozos = trozosDeOcho(leerTextos(textosDeFuera))
    for (const s of lista) {
      const ruta = join(s.ruta, "SKILL.md")
      const copiado = primerTrozoComun(leer(ruta), trozos)
      if (copiado) fallo(5, ruta, `repite 8 palabras seguidas de un texto de fuera: «${copiado}»`)
    }
  } else avisos.push("Textos de fuera sin comprobar: no hay DRAZO_TEXTOS_DE_FUERA (una carpeta o un fichero local, fuera del repo).")

  // 7. Licencias
  const rutaLic = f("LICENCIAS.md")
  const fecha = existsSync(rutaLic) ? leer(rutaLic).match(/^Revisada el: (\d{4}-\d{2}-\d{2})/m) : null
  if (!fecha) fallo(7, rutaLic, "LICENCIAS.md no tiene la fecha «Revisada el: AAAA-MM-DD» en la primera línea")
  else if (estricto) {
    let referencia = hoy ? new Date(hoy) : null
    if (!referencia) {
      try { referencia = new Date(execFileSync("git", ["log", "-1", "--format=%cI"], { cwd: raiz, encoding: "utf8" }).trim()) } catch { referencia = new Date() }
    }
    const dias = (referencia - new Date(fecha[1])) / 86_400_000
    if (dias > 120) fallo(7, rutaLic, `la nota de licencias es de hace ${Math.floor(dias)} días (más de 120): hay que revisarla`)
  }

  // Los usos de paquete.json: cada uno es una frase de ejemplo que dispara una skill (sin las pendientes)
  const rutaEjemplos = resolve(raiz, "..", "..", "tests", "disparo", "ejemplos.json")
  if (existsSync(rutaEjemplos)) {
    const norm = (t) => t.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9ñ ]+/g, " ").replace(/\s+/g, " ").trim()
    const ej = json(rutaEjemplos)
    const validas = new Set()
    for (const e of Object.values(ej.skills || {})) for (const fr of e.dispara || []) if (typeof fr === "string") validas.add(norm(fr))
    for (const u of ficha.usos || []) if (!validas.has(norm(u))) fallo(5, f("scripts", "paquete", "skills.json"), `el uso «${u}» no es una frase de ejemplo que dispare ninguna skill del paquete`)
  }

  return { fallos, avisos }
}

function principal(argv) {
  const i = argv.indexOf("--contra")
  const { fallos, avisos } = revisar({ contra: i >= 0 ? argv[i + 1] : undefined, estricto: argv.includes("--estricto") })
  for (const a of avisos) console.log(`Aviso: ${a}`)
  for (const x of fallos) console.error(`FALLA regla ${x.regla}${x.fichero ? ` en ${x.fichero}` : ""}: ${x.mensaje}`)
  if (fallos.length) {
    console.error(`El revisor encontró ${fallos.length} fallo(s).`)
    return 1
  }
  console.log("El revisor no encuentra nada que corregir.")
  return 0
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) process.exitCode = principal(process.argv.slice(2))
