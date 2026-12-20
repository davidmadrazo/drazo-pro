// Genera paquete.json (lo que lee la comunidad) desde plugin.json, CHANGELOG.md, LICENCIAS.md y paquete/skills.json.
//   node scripts/paquete/generar.mjs               escribe plugins/drazo/paquete.json
//   node scripts/paquete/generar.mjs --comprobar   no escribe; sale con 1 si el fichero no coincide
import { existsSync, readdirSync, readFileSync, writeFileSync } from "node:fs"
import { dirname, join, resolve } from "node:path"
import { fileURLToPath } from "node:url"

const RAIZ_POR_DEFECTO = resolve(dirname(fileURLToPath(import.meta.url)), "..", "..")
const leerJson = (ruta) => JSON.parse(readFileSync(ruta, "utf8"))

export function primeraEntrada(texto) {
  const m = texto.replace(/\r\n/g, "\n").match(/^## (\d+\.\d+\.\d+) · (\d{4}-\d{2}-\d{2})\s*\n([\s\S]*?)(?=^## |(?![\s\S]))/m)
  if (!m) return null
  const novedades = []
  for (const linea of m[3].split("\n")) {
    if (/^Equipo:/.test(linea)) break
    const b = linea.match(/^- (.+)$/)
    if (b) novedades.push(b[1].trim())
  }
  return { version: m[1], fecha: m[2], novedades }
}

export function carpetasDeSkills(raiz, donde) {
  const dir = join(raiz, donde)
  if (!existsSync(dir)) return []
  return readdirSync(dir, { withFileTypes: true }).filter((e) => e.isDirectory() && existsSync(join(dir, e.name, "SKILL.md"))).map((e) => e.name).sort()
}

export function generar(raiz = RAIZ_POR_DEFECTO) {
  const plugin = leerJson(join(raiz, ".claude-plugin", "plugin.json"))
  const entrada = primeraEntrada(readFileSync(join(raiz, "CHANGELOG.md"), "utf8"))
  if (!entrada) throw new Error("CHANGELOG.md no tiene ninguna entrada «## x.y.z · AAAA-MM-DD»")
  const licencias = readFileSync(join(raiz, "LICENCIAS.md"), "utf8").match(/^Revisada el: (\d{4}-\d{2}-\d{2})/m)
  if (!licencias) throw new Error("LICENCIAS.md no tiene la fecha «Revisada el: AAAA-MM-DD» en la primera línea")
  const ficha = leerJson(join(raiz, "scripts", "paquete", "skills.json"))
  const skills = []
  const incluidas = carpetasDeSkills(raiz, "skills")
  const opcionales = carpetasDeSkills(raiz, "opcionales")
  const orden = Object.keys(ficha.skills)
  for (const [tipo, ids] of [["incluida", incluidas], ["opcional", opcionales]]) {
    for (const id of [...ids].sort((a, b) => orden.indexOf(a) - orden.indexOf(b))) {
      const f = ficha.skills[id]
      if (!f) throw new Error(`la skill ${id} no está en scripts/paquete/skills.json`)
      const extra = tipo === "opcional"
        ? { tipo_de_opcional: f.tipo_de_opcional, coste: f.coste, servicio: f.servicio, coste_revisado_el: f.coste_revisado_el }
        : {}
      skills.push({ id, tipo, nombre: f.nombre, para: f.para, grupo: f.grupo, prueba: f.prueba, ...extra })
    }
  }
  return {
    esquema: 1,
    nombre: plugin.displayName || plugin.name,
    version: plugin.version,
    publicado_el: entrada.fecha,
    novedades: entrada.novedades,
    skills,
    usos: ficha.usos,
    licencias_revisadas_el: licencias[1],
  }
}

export const aTexto = (datos) => JSON.stringify(datos, null, 2) + "\n"

function principal() {
  const raiz = RAIZ_POR_DEFECTO
  const ruta = join(raiz, "paquete.json")
  let texto
  try {
    texto = aTexto(generar(raiz))
  } catch (err) {
    console.error(`No se pudo generar paquete.json: ${err.message}`)
    return 1
  }
  if (process.argv.includes("--comprobar")) {
    if (existsSync(ruta) && readFileSync(ruta, "utf8") === texto) {
      console.log("paquete.json está al día.")
      return 0
    }
    console.error("paquete.json no coincide con el registro de cambios y las skills: ejecuta node plugins/drazo/scripts/paquete/generar.mjs")
    return 1
  }
  writeFileSync(ruta, texto, "utf8")
  console.log(`Escrito ${ruta}`)
  return 0
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) process.exitCode = principal()
