// Salidas de referencia: casos que David puede repasar a mano y que un eval vivo futuro (claude plugin eval) usará.
// Aquí solo se comprueba su forma y que son coherentes con la skill. No se llama a ningún modelo.
// Uso: node --test tests/referencias.test.mjs
import assert from "node:assert/strict"
import { readdirSync } from "node:fs"
import { join } from "node:path"
import { test } from "node:test"
import { json, norm, PLUGIN, primeraHerramienta, RAIZ, seccion, skillsDelPaquete } from "./ayuda.mjs"

const skills = skillsDelPaquete()
const editor = new Set(json(join(PLUGIN, "herramientas", "editor.json")).herramientas)
const conector = new Set(json(join(PLUGIN, "herramientas", "conector.json")).herramientas.map((h) => h.nombre))
const herramientasDe = Object.fromEntries(Object.keys(skills).map((id) => [id, id === "drazo" || id === "clon" || id === "voz-clonada" || id.startsWith("formato-") ? editor : conector]))
const ejemplos = json(join(RAIZ, "tests", "disparo", "ejemplos.json")).skills
const carpeta = join(RAIZ, "tests", "referencias")

for (const id of Object.keys(skills)) {
  const casos = readdirSync(join(carpeta, id)).filter((n) => n.endsWith(".json"))
  test(`${id}: tiene 3 casos de referencia como mínimo`, () => assert.ok(casos.length >= 3))

  for (const nombre of casos) {
    const c = json(join(carpeta, id, nombre))
    test(`${id}/${nombre}: esquema`, () => {
      assert.equal(c.skill, id)
      for (const campo of ["seccion", "frase"]) assert.equal(typeof c[campo], "string")
      assert.ok(Array.isArray(c.herramientas_en_orden))
      assert.ok(Array.isArray(c.no_debe) && c.no_debe.length >= 1)
      assert.ok(Array.isArray(c.respuesta_de_referencia) && c.respuesta_de_referencia.length === 5)
      assert.ok(c.respuesta_de_referencia.every((l) => typeof l === "string" && l.length > 0))
    })
    test(`${id}/${nombre}: la frase dispara esta skill y las herramientas existen`, () => {
      assert.ok(skills[id].anuncio.includes(norm(c.frase)), `«${c.frase}» no está en el anuncio de ${id}`)
      for (const h of c.herramientas_en_orden) assert.ok(herramientasDe[id].has(h), `«${h}» no existe en las herramientas de ${id}`)
    })
    test(`${id}/${nombre}: la primera herramienta es la primera que manda llamar su SKILL.md`, () => {
      const texto = seccion(skills[id].texto, c.seccion)
      assert.ok(texto, `${id} no tiene la sección «${c.seccion}»`)
      const validas = new Set([...herramientasDe[id]].filter((h) => !(c.nombradas_solo_para_prohibirlas || []).includes(h)))
      assert.equal(primeraHerramienta(texto, validas) ?? undefined, c.herramientas_en_orden[0])
    })
  }
}

test("las frases pendientes no tienen caso de referencia", () => {
  const frases = Object.values(ejemplos).flatMap((e) => e.pendiente || []).map(norm)
  for (const id of Object.keys(skills)) {
    for (const n of readdirSync(join(carpeta, id))) assert.ok(!frases.includes(norm(json(join(carpeta, id, n)).frase)))
  }
})
