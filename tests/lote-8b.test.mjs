// Pruebas del lote 8b (estrategia y oferta, parte A): sin red y sin modelo.
// Uso: node --test tests/lote-8b.test.mjs
// La comprobación de frases de fuera necesita DRAZO_TEXTOS_DE_FUERA (carpeta o fichero local, fuera del repo); sin ella se salta.
import assert from "node:assert/strict"
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs"
import { join } from "node:path"
import { test } from "node:test"
import { primerTrozoComun, trozosDeOcho } from "../plugins/drazo/scripts/revisor/revisar.mjs"
import { json, leer, PLUGIN, RAIZ, skillsDelPaquete } from "./ayuda.mjs"

const LOTE = ["tu-estrategia", "pon-a-prueba-tu-idea"]
const skills = skillsDelPaquete()
const ficha = json(join(PLUGIN, "scripts", "paquete", "skills.json")).skills
const ejemplos = json(join(RAIZ, "tests", "disparo", "ejemplos.json")).skills
const conector = new Set(json(join(PLUGIN, "herramientas", "conector.json")).herramientas.map((h) => h.nombre))
const PREFIJO = json(join(PLUGIN, "herramientas", "conector.json")).prefijo

const PROHIBIDAS = [
  /hazlo real/i, /\breto\b/i, /\bretos\b/i, /(?<![\wáéíóúñ])bots?(?![\wáéíóúñ])/i, /\bgarant[ií]a/i, /\btandas?\b/i, /metas? semanal/i,
  /cada semana/i, /a la semana/i, /por semana/i, /semana \d/i, /plan de 30 d[ií]as/i, /cr[eé]ditos?\b/i, /\bcurso\b/i,
  /te lo hace todo/i, /no tienes que hacer nada/i, /primera venta/i, /\bfake\b/i, /12 v[ií]deos al mes/i, /\bclon\b/i,
  /experto-de-ventas/i, /\bCRECER\b/, /\bMONTAR\b/, /\bHERRAMIENTAS\b/,
]

function ficherosDelLote(id) {
  const salida = []
  const andar = (r) => (statSync(r).isDirectory() ? readdirSync(r).forEach((e) => andar(join(r, e))) : salida.push(r))
  const dir = join(RAIZ, "tests", "referencias", id)
  if (existsSync(dir)) andar(dir)
  return salida
}

// Todo el texto que escribe el lote, por id
function textosDe(id) {
  const t = [leer(join(PLUGIN, "skills", id, "SKILL.md")), JSON.stringify(ficha[id]), (ejemplos[id].dispara || []).join("\n"), (ejemplos[id].no_dispara || []).join("\n")]
  for (const f of ficherosDelLote(id)) t.push(leer(f))
  return t
}

for (const id of LOTE) {
  test(`${id}: 6 frases de when_to_use y de ejemplos como mínimo, y 3 de no_dispara`, () => {
    assert.ok(skills[id], `no existe la skill ${id}`)
    assert.ok([...skills[id].fm.when_to_use.matchAll(/«([^»]+)»/g)].length >= 6)
    assert.ok(ejemplos[id].dispara.length >= 6)
    assert.ok(ejemplos[id].no_dispara.length >= 3)
  })

  test(`${id}: description y when_to_use en una sola línea y sin ficheros hermanos`, () => {
    const fm = skills[id].texto.match(/^---\n([\s\S]*?)\n---/)[1].split("\n")
    for (const campo of ["name", "description", "when_to_use", "allowed-tools"]) assert.equal(fm.filter((l) => l.startsWith(`${campo}:`)).length, 1, campo)
    assert.equal(fm.filter((l) => l.trim() && !/^[a-z_-]+:/.test(l)).length, 0, "el frontmatter tiene líneas sueltas")
    assert.deepEqual(readdirSync(join(PLUGIN, "skills", id)), ["SKILL.md"])
  })

  test(`${id}: no nombra una herramienta que no esté en su allowed-tools`, () => {
    const permitidas = new Set(skills[id].fm["allowed-tools"].split(/\s+/).map((h) => h.replace(PREFIJO, "")))
    for (const h of permitidas) assert.ok(conector.has(h), `«${h}» no está en conector.json`)
    const cuerpo = skills[id].texto.replace(/^---[\s\S]*?\n---\n/, "")
    for (const m of cuerpo.matchAll(/`([a-z_]+)`/g)) if (conector.has(m[1])) assert.ok(permitidas.has(m[1]), `«${m[1]}» no está en allowed-tools de ${id}`)
    assert.ok(!/mcp__/.test(cuerpo), "el cuerpo nombra una herramienta con su prefijo")
  })

  test(`${id}: ninguna palabra que el miembro no lee, en nada del lote`, () => {
    for (const t of textosDe(id)) for (const p of PROHIBIDAS) assert.ok(!p.test(t), `${id} dice ${p}`)
  })

  test(`${id}: ni «usa la skill» ni rutas de ficheros`, () => {
    const t = skills[id].texto
    assert.ok(!/usar? la skill|usa la skill/i.test(t))
    assert.ok(!/(\w+\/)+\w+\.(md|json|mjs)/.test(t))
  })
}

test("tu-estrategia nombra tu_marca antes que guardar_marca", () => {
  const cuerpo = skills["tu-estrategia"].texto.replace(/^---[\s\S]*?\n---\n/, "")
  assert.ok(cuerpo.indexOf("`tu_marca`") >= 0 && cuerpo.indexOf("`tu_marca`") < cuerpo.indexOf("`guardar_marca`"))
})

test("tu-estrategia: las seis herramientas de estrategia, informe y voz, con su permiso, y nunca sube un audio", () => {
  const permisos = Object.fromEntries(json(join(PLUGIN, "herramientas", "conector.json")).herramientas.map((h) => [h.nombre, h.permiso]))
  const esperadas = { tu_estrategia: "leer", guardar_estrategia: "escribir", informe_del_nicho: "leer", guardar_informe_del_nicho: "escribir", tu_voz: "leer", guardar_voz: "escribir" }
  const permitidas = skills["tu-estrategia"].fm["allowed-tools"]
  for (const [h, p] of Object.entries(esperadas)) {
    assert.equal(permisos[h], p, h)
    assert.ok(permitidas.includes(`${PREFIJO}${h}`), `${h} no está en allowed-tools`)
  }
  const cuerpo = skills["tu-estrategia"].texto
  assert.match(cuerpo, /Nunca subas ni mandes un audio ni un v[ií]deo/)
  assert.match(cuerpo, /Ninguna frase copiada de un gancho/)
  assert.ok(cuerpo.indexOf("`tu_voz`") < cuerpo.indexOf("`guardar_voz`") && cuerpo.indexOf("`informe_del_nicho`") < cuerpo.indexOf("`guardar_informe_del_nicho`"))
  assert.ok(cuerpo.indexOf("`tu_estrategia`") < cuerpo.indexOf("`guardar_estrategia`"))
})

test("pon-a-prueba-tu-idea no guarda nada: ninguna herramienta de escribir", () => {
  const escribir = new Set(json(join(PLUGIN, "herramientas", "conector.json")).herramientas.filter((h) => h.permiso === "escribir").map((h) => h.nombre))
  for (const h of skills["pon-a-prueba-tu-idea"].fm["allowed-tools"].split(/\s+/)) assert.ok(!escribir.has(h.replace(PREFIJO, "")))
})

test("la entrada del registro de cambios del lote no dice nada prohibido", () => {
  const entrada = leer(join(PLUGIN, "CHANGELOG.md")).split(/^## /m)[1]
  for (const p of PROHIBIDAS) assert.ok(!p.test(entrada), String(p))
})

const fuera = process.env.DRAZO_TEXTOS_DE_FUERA
test("ninguna frase de 8 palabras de textos de fuera en nada del lote", { skip: fuera && existsSync(fuera) ? false : "sin DRAZO_TEXTOS_DE_FUERA: comprobación de frases de fuera SIN HACER" }, () => {
  const andar = (r, salida = []) => (statSync(r).isDirectory() ? readdirSync(r).forEach((e) => andar(join(r, e), salida)) : /\.(md|txt)$/i.test(r) && salida.push(leer(r)), salida)
  const trozos = trozosDeOcho(andar(fuera).join("\n"))
  for (const id of LOTE) for (const t of textosDe(id)) assert.equal(primerTrozoComun(t, trozos), null, id)
})
