// Activa o quita una skill opcional del paquete en la carpeta de skills del miembro.
//   node opcional.mjs activar <id>
//   node opcional.mjs quitar <id>
// Copia opcionales/<id> a ~/.claude/skills/<id> (Windows: %USERPROFILE%\.claude\skills\<id>), sin pisar nada que ya haya,
// y deja un .drazo-opcional con la versión del paquete. Quitar solo borra lo que lleva esa marca. No usa la red.
import { cpSync, existsSync, readFileSync, rmSync, writeFileSync } from "node:fs"
import { homedir } from "node:os"
import { dirname, join, resolve } from "node:path"
import { fileURLToPath } from "node:url"

const MARCA = ".drazo-opcional"
const ID = /^[a-z][a-z0-9-]{1,63}$/
const raizDelPlugin = () => process.env.CLAUDE_PLUGIN_ROOT || resolve(dirname(fileURLToPath(import.meta.url)), "..")
const carpetaDeSkills = () => join(process.env.USERPROFILE || process.env.HOME || homedir(), ".claude", "skills")

export function fichaDe(raiz, id) {
  const skills = JSON.parse(readFileSync(join(raiz, "scripts", "paquete", "skills.json"), "utf8")).skills || {}
  return skills[id]
}

function comprobar(raiz, id) {
  if (!ID.test(id || "")) return "Falta el nombre de la skill opcional."
  if (!existsSync(join(raiz, "opcionales", id, "SKILL.md"))) {
    return existsSync(join(raiz, "skills", id, "SKILL.md"))
      ? `«${id}» no es una skill opcional: ya viene con el paquete.`
      : `No hay ninguna skill opcional llamada «${id}».`
  }
  const f = fichaDe(raiz, id)
  const completa = f && ["video", "imagen", "foto"].includes(f.tipo_de_opcional) && f.servicio && f.coste && f.coste_revisado_el
  if (!completa) return `La skill opcional «${id}» no tiene su ficha completa (servicio, coste y fecha): no se puede activar.`
  if (/^por medir$/i.test(String(f.coste).trim())) return `El coste de «${id}» está por medir: no se puede activar todavía.`
  return ""
}

export function activar(id, raiz = raizDelPlugin()) {
  const fallo = comprobar(raiz, id)
  if (fallo) return { ok: false, mensaje: fallo }
  const destino = join(carpetaDeSkills(), id)
  if (existsSync(destino)) {
    return { ok: false, mensaje: existsSync(join(destino, MARCA)) ? `«${id}» ya estaba activada.` : `Ya hay algo en ${destino} que no es de este paquete: no se toca.` }
  }
  const version = JSON.parse(readFileSync(join(raiz, ".claude-plugin", "plugin.json"), "utf8")).version
  cpSync(join(raiz, "opcionales", id), destino, { recursive: true })
  writeFileSync(join(destino, MARCA), JSON.stringify({ id, paquete: version }) + "\n", "utf8")
  return { ok: true, mensaje: `«${id}» activada en ${destino}. Cierra la app de Claude del todo y vuelve a abrirla.` }
}

export function quitar(id, raiz = raizDelPlugin()) {
  if (!ID.test(id || "")) return { ok: false, mensaje: "Falta el nombre de la skill opcional." }
  const destino = join(carpetaDeSkills(), id)
  if (!existsSync(destino)) return { ok: false, mensaje: `«${id}» no estaba activada.` }
  if (!existsSync(join(destino, MARCA))) return { ok: false, mensaje: `${destino} no la activó este paquete: no se borra.` }
  rmSync(destino, { recursive: true, force: true })
  return { ok: true, mensaje: `«${id}» quitada.` }
}

function principal(argv) {
  const [orden, id] = argv
  if (orden !== "activar" && orden !== "quitar") {
    console.error("Uso: node opcional.mjs activar <id> | quitar <id>")
    return 2
  }
  const r = orden === "activar" ? activar(id) : quitar(id)
  ;(r.ok ? console.log : console.error)(r.mensaje)
  return r.ok ? 0 : 1
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) process.exitCode = principal(process.argv.slice(2))
