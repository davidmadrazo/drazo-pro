// Activar y quitar una skill opcional, en carpetas temporales y con HOME/USERPROFILE apuntando a ellas.
// Nada toca el ~/.claude real. Uso: node --test tests/opcionales.test.mjs
import assert from "node:assert/strict"
import { spawnSync } from "node:child_process"
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs"
import { tmpdir } from "node:os"
import { join } from "node:path"
import { after, test } from "node:test"
import { PLUGIN } from "./ayuda.mjs"

const script = join(PLUGIN, "scripts", "opcional.mjs")
const temporales = []
after(() => temporales.forEach((t) => rmSync(t, { recursive: true, force: true })))

const FICHA_BUENA = { nombre: "Fotos", para: "Fotos.", grupo: "editar", prueba: "Hazme una foto.", tipo_de_opcional: "foto", servicio: "Un servicio", coste: "1 euro por foto", coste_revisado_el: "2026-12-01" }

// Un plugin de mentira con una opcional «foto-x» (con la ficha que se le diga), una «sin-ficha» y una «por-medir»
function entorno(fichaDeFoto = FICHA_BUENA) {
  const base = mkdtempSync(join(tmpdir(), "drazo-opc-"))
  temporales.push(base)
  const raiz = join(base, "plugin"), casa = join(base, "casa")
  mkdirSync(join(raiz, ".claude-plugin"), { recursive: true })
  mkdirSync(join(raiz, "scripts", "paquete"), { recursive: true })
  mkdirSync(casa, { recursive: true })
  writeFileSync(join(raiz, ".claude-plugin", "plugin.json"), JSON.stringify({ name: "drazo", version: "7.7.7" }))
  for (const id of ["foto-x", "sin-ficha", "por-medir"]) {
    mkdirSync(join(raiz, "opcionales", id), { recursive: true })
    writeFileSync(join(raiz, "opcionales", id, "SKILL.md"), `---\nname: ${id}\ndescription: x\n---\n`)
  }
  mkdirSync(join(raiz, "skills", "incluida"), { recursive: true })
  writeFileSync(join(raiz, "skills", "incluida", "SKILL.md"), "---\nname: incluida\ndescription: x\n---\n")
  writeFileSync(join(raiz, "scripts", "paquete", "skills.json"), JSON.stringify({ skills: { "foto-x": fichaDeFoto, "por-medir": { ...FICHA_BUENA, coste: "por medir" }, incluida: { nombre: "I" } } }))
  return { raiz, casa, destino: (id) => join(casa, ".claude", "skills", id) }
}

function correr(e, ...args) {
  const r = spawnSync(process.execPath, [script, ...args], {
    env: { PATH: process.env.PATH, HOME: e.casa, USERPROFILE: e.casa, CLAUDE_PLUGIN_ROOT: e.raiz },
    encoding: "utf8",
  })
  return { codigo: r.status, salida: `${r.stdout}${r.stderr}` }
}

test("activar copia la skill y deja la marca con la versión del paquete", () => {
  const e = entorno()
  assert.equal(correr(e, "activar", "foto-x").codigo, 0)
  assert.ok(existsSync(join(e.destino("foto-x"), "SKILL.md")))
  assert.equal(JSON.parse(readFileSync(join(e.destino("foto-x"), ".drazo-opcional"), "utf8")).paquete, "7.7.7")
})

test("activar dos veces no pisa nada", () => {
  const e = entorno()
  correr(e, "activar", "foto-x")
  writeFileSync(join(e.destino("foto-x"), "mio.txt"), "mío")
  assert.equal(correr(e, "activar", "foto-x").codigo, 1)
  assert.equal(readFileSync(join(e.destino("foto-x"), "mio.txt"), "utf8"), "mío")
})

test("al-dia: vuelve a copiar la activada con otra versión y respeta lo demás", () => {
  const e = entorno()
  correr(e, "activar", "foto-x")
  const destino = e.destino("foto-x")
  writeFileSync(join(destino, "mio.txt"), "mío")
  writeFileSync(join(e.raiz, "opcionales", "foto-x", "SKILL.md"), "la nueva")
  assert.match(correr(e, "al-dia").salida, /ya están al día/)
  assert.notEqual(readFileSync(join(destino, "SKILL.md"), "utf8"), "la nueva")
  writeFileSync(join(e.raiz, ".claude-plugin", "plugin.json"), JSON.stringify({ name: "drazo", version: "7.7.8" }))
  assert.match(correr(e, "al-dia").salida, /Puestas al día: foto-x/)
  assert.equal(readFileSync(join(destino, "SKILL.md"), "utf8"), "la nueva")
  assert.equal(readFileSync(join(destino, "mio.txt"), "utf8"), "mío")
  assert.equal(JSON.parse(readFileSync(join(destino, ".drazo-opcional"), "utf8")).paquete, "7.7.8")
})

test("al-dia: ni activa lo que no estaba ni toca una skill del miembro que se llama igual", () => {
  const e = entorno()
  assert.equal(correr(e, "al-dia").codigo, 0)
  assert.ok(!existsSync(e.destino("foto-x")))
  mkdirSync(e.destino("foto-x"), { recursive: true })
  writeFileSync(join(e.destino("foto-x"), "SKILL.md"), "la mía")
  assert.equal(correr(e, "al-dia").codigo, 0)
  assert.equal(readFileSync(join(e.destino("foto-x"), "SKILL.md"), "utf8"), "la mía")
})

test("el aviso de arranque pone al día las opcionales activadas, sin decir nada", () => {
  assert.match(readFileSync(join(PLUGIN, "scripts", "aviso-node.sh"), "utf8"), /opcional\.mjs" al-dia >\/dev\/null 2>&1/)
})

test("no pisa una skill del miembro que se llama igual", () => {
  const e = entorno()
  mkdirSync(e.destino("foto-x"), { recursive: true })
  writeFileSync(join(e.destino("foto-x"), "SKILL.md"), "la mía")
  assert.equal(correr(e, "activar", "foto-x").codigo, 1)
  assert.equal(readFileSync(join(e.destino("foto-x"), "SKILL.md"), "utf8"), "la mía")
})

test("quitar solo borra lo marcado", () => {
  const e = entorno()
  correr(e, "activar", "foto-x")
  assert.equal(correr(e, "quitar", "foto-x").codigo, 0)
  assert.ok(!existsSync(e.destino("foto-x")))
  mkdirSync(e.destino("foto-x"), { recursive: true })
  writeFileSync(join(e.destino("foto-x"), "SKILL.md"), "la mía")
  assert.equal(correr(e, "quitar", "foto-x").codigo, 1)
  assert.ok(existsSync(join(e.destino("foto-x"), "SKILL.md")))
})

test("una opcional sin ficha, sin coste o con el coste por medir no se activa", () => {
  const e = entorno()
  assert.equal(correr(e, "activar", "sin-ficha").codigo, 1)
  assert.equal(correr(e, "activar", "por-medir").codigo, 1)
  const sinCoste = entorno({ ...FICHA_BUENA, coste: "" })
  assert.equal(correr(sinCoste, "activar", "foto-x").codigo, 1)
  for (const [x, id] of [[e, "sin-ficha"], [e, "por-medir"], [sinCoste, "foto-x"]]) assert.ok(!existsSync(x.destino(id)))
})

test("una carpeta de skills/ no es una opcional", () => {
  const e = entorno()
  const r = correr(e, "activar", "incluida")
  assert.equal(r.codigo, 1)
  assert.match(r.salida, /no es una skill opcional/)
  assert.ok(!existsSync(e.destino("incluida")))
})

test("un nombre con rutas no sale de la carpeta de skills", () => {
  const e = entorno()
  assert.equal(correr(e, "activar", "a/b").codigo, 1)
  assert.equal(correr(e, "quitar", "..").codigo, 1)
})

test("con una orden desconocida, uso incorrecto", () => {
  assert.equal(correr(entorno(), "borrar", "foto-x").codigo, 2)
})

// El paquete de verdad: la opcional «voz-clonada».
test("«voz-clonada» del paquete se activa y se quita", () => {
  const e = entorno()
  const real = { casa: e.casa, raiz: PLUGIN }
  const activada = correr(real, "activar", "voz-clonada")
  assert.equal(activada.codigo, 0, activada.salida)
  assert.equal(readFileSync(join(e.destino("voz-clonada"), "SKILL.md"), "utf8"), readFileSync(join(PLUGIN, "opcionales", "voz-clonada", "SKILL.md"), "utf8"))
  const version = JSON.parse(readFileSync(join(PLUGIN, ".claude-plugin", "plugin.json"), "utf8")).version
  assert.equal(JSON.parse(readFileSync(join(e.destino("voz-clonada"), ".drazo-opcional"), "utf8")).paquete, version)
  assert.equal(correr(real, "quitar", "voz-clonada").codigo, 0)
  assert.ok(!existsSync(e.destino("voz-clonada")))
})

test("«voz-clonada» no pierde lo que protege al miembro", () => {
  const t = readFileSync(join(PLUGIN, "opcionales", "voz-clonada", "SKILL.md"), "utf8")
  assert.match(t, /\*\*espera su sí\*\*/)
  assert.match(t, /también al repetir/)
  assert.match(t, /dos tomas/)
  assert.match(t, /caducan a las dos horas/)
  assert.match(t, /\*\*Solo su voz\.\*\* Ni una voz de la biblioteca, ni la de otra persona, ni la de un famoso/)
  assert.match(t, /etiqueta de IA/)
  assert.match(t, /solo va el texto del guion/)
  assert.doesNotMatch(t, /€|£|\d\s*\$|\$\s*\d|\b(euros?|d[oó]lar(es)?|USD|EUR)\b/i)
})

test("«foto-pro» del paquete se activa y se quita", () => {
  const e = entorno()
  const real = { casa: e.casa, raiz: PLUGIN }
  const activada = correr(real, "activar", "foto-pro")
  assert.equal(activada.codigo, 0, activada.salida)
  assert.equal(readFileSync(join(e.destino("foto-pro"), "SKILL.md"), "utf8"), readFileSync(join(PLUGIN, "opcionales", "foto-pro", "SKILL.md"), "utf8"))
  assert.equal(correr(real, "quitar", "foto-pro").codigo, 0)
  assert.ok(!existsSync(e.destino("foto-pro")))
})

test("«foto-pro» no pierde lo que protege al miembro", () => {
  const t = readFileSync(join(PLUGIN, "opcionales", "foto-pro", "SKILL.md"), "utf8")
  assert.match(t, /\*\*espera su sí\*\*/)
  assert.match(t, /también al repetir/)
  assert.match(t, /\*\*Solo su cara\.\*\* Ni la de otra persona, ni la de un famoso/)
  assert.match(t, /\*\*Nunca un menor\.\*\*/)
  assert.match(t, /Ni bata si no es sanitario/)
  assert.match(t, /\*\*salen de su ordenador hacia Higgsfield\*\*/)
  assert.match(t, /entrenar sus modelos/)
  assert.match(t, /de 5 a 10 fotos suyas/i)
  assert.match(t, /el número de fotos: 2/)
  assert.match(t, /\*\*Tú no compras\.\*\*/)
  assert.match(t, /Nunca pises un fichero/)
  assert.match(t, /hecho con IA/)
  assert.doesNotMatch(t, /€|£|\d\s*\$|\$\s*\d|\b(euros?|d[oó]lar(es)?|USD|EUR)\b/i)
})
