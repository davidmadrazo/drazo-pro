// Ayudas comunes de las pruebas del paquete (no es una prueba).
import { readdirSync, readFileSync } from "node:fs"
import { dirname, join } from "node:path"
import { fileURLToPath } from "node:url"
import { frontmatter } from "../plugins/drazo/scripts/revisor/revisar.mjs"

export const RAIZ = join(dirname(fileURLToPath(import.meta.url)), "..")
export const PLUGIN = join(RAIZ, "plugins", "drazo")
export const leer = (ruta) => readFileSync(ruta, "utf8").replace(/\r\n/g, "\n")
export const json = (ruta) => JSON.parse(leer(ruta))

export const norm = (t) =>
  t.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9ñ ]+/g, " ").replace(/\s+/g, " ").trim()

export function skillsDelPaquete() {
  const salida = {}
  for (const donde of ["skills", "opcionales"]) {
    let nombres = []
    try { nombres = readdirSync(join(PLUGIN, donde), { withFileTypes: true }).filter((e) => e.isDirectory()).map((e) => e.name) } catch { /* sin carpeta */ }
    for (const id of nombres) {
      const texto = leer(join(PLUGIN, donde, id, "SKILL.md"))
      const fm = frontmatter(texto)
      salida[id] = { id, donde, texto, fm, anuncio: norm(`${fm.description} ${fm.when_to_use || ""}`) }
    }
  }
  return salida
}

// Las frases entre «» del when_to_use de una skill
export const frasesDeWhenToUse = (fm) => [...(fm.when_to_use || "").matchAll(/«([^»]+)»/g)].map((m) => m[1])

// Lo que se lee de la sección con ese título: desde su «## » hasta el siguiente
export function seccion(texto, titulo) {
  const m = texto.match(new RegExp(`^## ${titulo.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\s*\\n([\\s\\S]*?)(?=^## |(?![\\s\\S]))`, "m"))
  return m ? m[1] : null
}

// La primera herramienta (entre comillas inversas) que nombra un texto, de las conocidas
export function primeraHerramienta(texto, conocidas) {
  const re = /`([a-z_]+)`/g
  for (const m of texto.matchAll(re)) if (conocidas.has(m[1])) return m[1]
  return null
}
