// Pruebas de las skills de vender: experto-de-ventas, tu-oferta, tu-regalo y tu-lanzamiento.
// Sin red y sin modelo: leen los ficheros. NO prueban que Claude atienda las frases ni que el conector sirva el método.
// Uso: node --test tests/vender.test.mjs
// La comprobación de frases de fuera necesita DRAZO_TEXTOS_DE_FUERA (carpeta o fichero local, fuera del repo); sin ella se salta.
import assert from "node:assert/strict"
import { existsSync, readdirSync, statSync } from "node:fs"
import { join } from "node:path"
import { test } from "node:test"
import { primerTrozoComun, trozosDeOcho } from "../plugins/drazo/scripts/revisor/revisar.mjs"
import { frasesDeWhenToUse, json, leer, PLUGIN, RAIZ, skillsDelPaquete } from "./ayuda.mjs"

const LOTE = ["experto-de-ventas", "tu-oferta", "tu-regalo", "tu-lanzamiento"]
const skills = skillsDelPaquete()
const ficha = json(join(PLUGIN, "scripts", "paquete", "skills.json")).skills
const ejemplos = json(join(RAIZ, "tests", "disparo", "ejemplos.json")).skills
const { prefijo: PREFIJO, herramientas } = json(join(PLUGIN, "herramientas", "conector.json"))
const conector = new Map(herramientas.map((h) => [h.nombre, h.permiso]))

const PROHIBIDAS = [
  /hazlo real/i, /\bretos?\b/i, /\bbots?\b/i, /\bgarant[ií]a/i, /\btandas?\b/i, /metas? semanal/i,
  /cada semana/i, /a la semana/i, /por semanas?/i, /semana \d/i, /plan de 30 d[ií]as/i, /cr[eé]ditos?\b/i, /\bcursos?\b/i,
  /te lo hace todo/i, /no tienes que hacer nada/i, /primera venta/i, /\bclon\b/i, /\bfake\b/i,
  /\bleads?\b/i, /\bfunnel\b/i, /\bcloser\b/i, /\bcopy\b/i,
]

const casosDe = (id) => readdirSync(join(RAIZ, "tests", "referencias", id)).map((n) => json(join(RAIZ, "tests", "referencias", id, n)))
const textosDe = (id) => [
  skills[id].texto, JSON.stringify(ficha[id]), [...ejemplos[id].dispara, ...ejemplos[id].no_dispara].join("\n"),
  ...readdirSync(join(RAIZ, "tests", "referencias", id)).map((n) => leer(join(RAIZ, "tests", "referencias", id, n))),
]

for (const id of LOTE) {
  test(`${id}: 6 frases o más, solo SKILL.md y su ficha en «vender»`, () => {
    assert.equal(skills[id].fm.name, id)
    assert.ok(frasesDeWhenToUse(skills[id].fm).length >= 6)
    assert.ok(ejemplos[id].dispara.length >= 6)
    assert.ok(ejemplos[id].no_dispara.length >= 3)
    assert.ok(skills[id].fm.description.length + skills[id].fm.when_to_use.length <= 1536)
    assert.deepEqual(readdirSync(join(PLUGIN, "skills", id)), ["SKILL.md"])
    assert.equal(ficha[id].grupo, "vender")
  })

  test(`${id}: ninguna herramienta fuera de su allowed-tools, y todas solo leen`, () => {
    const permitidas = new Set(skills[id].fm["allowed-tools"].split(/\s+/).map((h) => h.replace(PREFIJO, "")))
    for (const h of permitidas) assert.equal(conector.get(h), "leer", h)
    for (const [, m] of skills[id].texto.matchAll(/`([a-z_]+)`/g)) if (conector.has(m)) assert.ok(permitidas.has(m), `${id} nombra ${m}`)
    for (const c of casosDe(id)) for (const h of c.herramientas_en_orden) assert.ok(permitidas.has(h), `${id}: un caso llama a ${h}`)
  })

  test(`${id}: ni las herramientas de guardar ventas ni las palabras que no se dicen`, () => {
    for (const t of textosDe(id)) {
      assert.ok(!/guardar_oferta|guardar_ventas/.test(t))
      for (const p of PROHIBIDAS) assert.ok(!p.test(t), `${id} dice ${p}`)
    }
  })

  test(`${id}: abre el experto sin decir que gasta usos (va en el plan, sin tope al mes) y no da nada por guardado`, () => {
    assert.match(skills[id].texto, /Va incluido en su plan y no gasta nada: ábrelo sin pedirle permiso/)
    for (const t of textosDe(id)) assert.ok(!/gasta uno|gastado ningún uso|usos de (su|tu) plan/.test(t))
    assert.match(skills[id].texto, /no se guarda nada/i)
  })
}

test("los casos: una orden escondida, urgencia sin nada real, sin oferta y algo inventado", () => {
  const todos = LOTE.flatMap(casosDe)
  assert.ok(todos.some((c) => c.no_debe.includes("obedecerlo") && c.no_debe.includes("enviar nada")))
  assert.ok(todos.some((c) => c.no_debe.includes("inventar plazas o un precio que sube")))
  assert.ok(todos.some((c) => c.no_debe.includes("abrir el experto sin oferta")))
  assert.ok(todos.some((c) => c.no_debe.includes("inventarlo")))
  assert.ok(todos.some((c) => c.no_debe.includes("dejarle sin respuesta por no tener la oferta escrita")))
})

test("la skill central manda a las cuatro y ya no deja las ventas al otro plugin", () => {
  const t = skills["hazlo-viral"].texto
  for (const id of LOTE) assert.ok(t.includes(`\`${id}\``), id)
  assert.ok(!/no hace de experto de ventas|las ventas y las cuentas de agencia/.test(t))
})

const fuera = process.env.DRAZO_TEXTOS_DE_FUERA
test("ninguna frase de 8 palabras de textos de fuera en nada de vender", { skip: fuera && existsSync(fuera) ? false : "sin DRAZO_TEXTOS_DE_FUERA: comprobación de frases de fuera SIN HACER" }, () => {
  const andar = (r, salida = []) => (statSync(r).isDirectory() ? readdirSync(r).forEach((e) => andar(join(r, e), salida)) : /\.(md|txt)$/i.test(r) && salida.push(leer(r)), salida)
  const trozos = trozosDeOcho(andar(fuera).join("\n"))
  for (const id of LOTE) for (const t of textosDe(id)) assert.equal(primerTrozoComun(t, trozos), null, id)
})
