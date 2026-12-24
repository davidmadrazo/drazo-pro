// Pruebas del lote de guion y ganchos: guion-de-reel, ganchos, revisa-mi-guion y multiplica-tu-guion.
// Sin red y sin modelo. Uso: node --test tests/lote-8a.test.mjs
import assert from "node:assert/strict"
import { existsSync, readdirSync } from "node:fs"
import { join } from "node:path"
import { test } from "node:test"
import { trozosDeOcho, primerTrozoComun } from "../plugins/drazo/scripts/revisor/revisar.mjs"
import { json, leer, norm, PLUGIN, RAIZ, skillsDelPaquete } from "./ayuda.mjs"

const LOTE = ["guion-de-reel", "ganchos", "revisa-mi-guion", "multiplica-tu-guion"]
const LIMITE = 1536
const PREFIJO = "mcp__plugin_drazo_hazlo-viral__"
const skills = skillsDelPaquete()
const ejemplos = json(join(RAIZ, "tests", "disparo", "ejemplos.json")).skills
const ficha = json(join(PLUGIN, "scripts", "paquete", "skills.json")).skills

const PROHIBIDAS = [
  /hazlo real/i, /\breto\b/i, /\bbots?\b/i, /\bgarant[ií]a\b/i, /\btandas?\b/i, /\bmetas? semanal(es)?\b/i,
  /cada semana/i, /a la semana/i, /por semanas?/i, /semana \d/i,
  /cr[eé]ditos?/i, /\bcurso\b/i, /te lo hace todo/i, /no tienes que hacer nada/i, /primera venta/i,
  /\bclon\b/i, /\bfake\b/i, /12 v[ií]deos al mes/i, /guiones sin l[ií]mite/i, /\bCRECER\b/, /\bMONTAR\b/, /\bHERRAMIENTAS\b/,
]

// Todo lo que el lote escribe: skills, fichas, casos de referencia y frases de ejemplo.
function textosDelLote() {
  const salida = []
  for (const id of LOTE) {
    salida.push([`skills/${id}/SKILL.md`, leer(join(PLUGIN, "skills", id, "SKILL.md"))])
    salida.push([`skills.json:${id}`, JSON.stringify(ficha[id])])
    const e = ejemplos[id]
    salida.push([`ejemplos.json:${id}`, [...e.dispara, ...e.no_dispara].join("\n")])
    const dir = join(RAIZ, "tests", "referencias", id)
    for (const n of readdirSync(dir)) salida.push([`referencias/${id}/${n}`, leer(join(dir, n))])
  }
  return salida
}

for (const id of LOTE) {
  test(`${id}: tiene 6 frases de ejemplo o más, 3 que no la disparan, y las dos en su ficha`, () => {
    assert.ok(ejemplos[id].dispara.length >= 6)
    assert.ok(ejemplos[id].no_dispara.length >= 3)
    assert.ok(ficha[id])
  })

  test(`${id}: no tiene más ficheros que SKILL.md`, () => {
    assert.deepEqual(readdirSync(join(PLUGIN, "skills", id)), ["SKILL.md"])
  })

  test(`${id}: nombra solo herramientas de su allowed-tools y todas las de allowed-tools existen`, () => {
    const permitidas = new Set(skills[id].fm["allowed-tools"].split(/\s+/).map((h) => h.replace(PREFIJO, "")))
    const conector = new Set(json(join(PLUGIN, "herramientas", "conector.json")).herramientas.map((h) => h.nombre))
    for (const h of permitidas) assert.ok(conector.has(h), `${h} no está en conector.json`)
    const todas = [...conector]
    for (const [, m] of skills[id].texto.matchAll(/`([a-z_]+)`/g)) {
      if (todas.includes(m)) assert.ok(permitidas.has(m), `${id} nombra ${m} y no lo tiene en allowed-tools`)
    }
  })

  test(`${id}: nombre igual al de su carpeta, descripción y frases presentes, sin «usa la skill»`, () => {
    assert.equal(skills[id].fm.name, id)
    assert.ok(skills[id].fm.description && skills[id].fm.when_to_use)
    assert.ok(!/usa(r|d)? la skill/i.test(skills[id].texto))
  })
}

test("las skills que escriben nombran metodo antes que verificar_guion y este antes que guardar_guion", () => {
  for (const id of LOTE) {
    const t = skills[id].texto
    const m = t.indexOf("`metodo`"), v = t.indexOf("`verificar_guion`"), g = t.indexOf("`guardar_guion`")
    assert.ok(m >= 0 && v > m && g > v, `${id}: el orden metodo, verificar_guion, guardar_guion no se cumple`)
  }
})

test("description + when_to_use caben en el listado de Claude Code", () => {
  for (const id of LOTE) {
    const total = skills[id].fm.description.length + skills[id].fm.when_to_use.length
    assert.ok(total <= LIMITE, `${id}: suman ${total}, el tope es ${LIMITE}`)
  }
})

test("las skills del lote no llevan el método dentro: ni carpetas ni ficheros y piden metodo", () => {
  for (const id of LOTE) assert.ok(skills[id].texto.includes("`metodo`"))
})

test("el hub conserva al menos 3 casos y ya no lleva las frases que pasaron al lote", () => {
  assert.ok(readdirSync(join(RAIZ, "tests", "referencias", "hazlo-viral")).length >= 3)
  assert.ok(!skills["hazlo-viral"].anuncio.includes(norm("Escríbeme el guion de mi vídeo de hoy.")))
  assert.ok(!skills["hazlo-viral"].anuncio.includes(norm("Dame 5 ganchos para mi próximo vídeo.")))
  assert.ok(skills["hazlo-viral"].texto.includes("`guion-de-reel`"))
})

test("ninguna frase de las skills del lote es de drazo ni del hub, ni al revés", () => {
  const ajenas = ["para mis historias", "stories", "hazme un carrusel", "prueba otro gancho", "hazme variantes", "sin preguntas", "configura mi marca", "prepárame la semana que viene"]
  for (const id of LOTE) for (const a of ajenas) assert.ok(!skills[id].anuncio.includes(norm(a)), `${id} lleva «${a}»`)
  for (const otra of Object.keys(skills).filter((k) => !LOTE.includes(k))) {
    for (const id of LOTE) for (const f of ejemplos[id].dispara) assert.ok(!skills[otra].anuncio.includes(norm(f)))
  }
})

test("las skills del lote no hablan de semanas como meta ni de las palabras prohibidas", () => {
  for (const [donde, texto] of textosDelLote()) {
    for (const p of PROHIBIDAS) {
      const m = texto.match(p)
      // «por semanas» solo vale cuando se dice que no se hace o en un caso que lo rechaza
      if (m && !(donde.startsWith("referencias/") && /semana/i.test(m[0]))) assert.fail(`${donde} dice «${m[0]}»`)
    }
  }
})

test("no hay rutas de ficheros ni nombres de herramientas en lo que ve el miembro (casos de referencia)", () => {
  const herramientas = json(join(PLUGIN, "herramientas", "conector.json")).herramientas.map((h) => h.nombre)
  for (const [donde, texto] of textosDelLote()) {
    if (!donde.startsWith("referencias/")) continue
    const c = JSON.parse(texto)
    for (const linea of c.respuesta_de_referencia) {
      for (const h of herramientas) assert.ok(!linea.includes(h), `${donde}: la respuesta nombra ${h}`)
      assert.ok(!/[\\/]\w+\.\w+|\.mjs|\.json/.test(linea), `${donde}: la respuesta lleva una ruta`)
    }
  }
})

test("sin datos de miembros ni de la competencia: ni correos ni usuarios de Instagram", () => {
  for (const [donde, texto] of textosDelLote()) {
    assert.ok(!/[\w.-]+@[\w-]+\.\w+/.test(texto), `${donde} lleva un correo`)
    assert.ok(!/(?<![\w`])@[a-z0-9_.]{3,}/i.test(texto), `${donde} lleva un usuario`)
  }
})

test("ninguna frase de 8 palabras de los textos de fuera (si hay carpeta, DRAZO_TEXTOS_DE_FUERA)", (t) => {
  const ruta = process.env.DRAZO_TEXTOS_DE_FUERA
  if (!ruta || !existsSync(ruta)) return t.skip("sin DRAZO_TEXTOS_DE_FUERA: la comprobación de frases de fuera queda pendiente")
  const textos = []
  const andar = (r) => {
    for (const e of readdirSync(r, { withFileTypes: true })) {
      const s = join(r, e.name)
      if (e.isDirectory()) andar(s)
      else if (/\.(md|txt)$/i.test(e.name)) textos.push(leer(s))
    }
  }
  if (readdirSync(ruta, { withFileTypes: true }).length) andar(ruta)
  const trozos = trozosDeOcho(textos.join("\n"))
  for (const [donde, texto] of textosDelLote()) {
    const c = primerTrozoComun(texto, trozos)
    assert.ok(!c, `${donde} repite 8 palabras de un texto de fuera: «${c}»`)
  }
})

// Encargos de la caja del guion de la comunidad (fase 12)
test("las cuatro skills traen tus_encargos y encargo_estado, y una sección para los encargos", () => {
  for (const id of LOTE) {
    const permitidas = skills[id].fm["allowed-tools"].split(/\s+/)
    for (const h of ["tus_encargos", "encargo_estado"]) assert.ok(permitidas.includes(PREFIJO + h), `${id} no lleva ${h}`)
    assert.ok(skills[id].texto.includes("## Si viene de un encargo"), `${id} no tiene su sección de encargos`)
  }
})

test("guion-de-reel, ganchos y multiplica-tu-guion llevan una frase de encargo cada una, distinta", () => {
  const frases = ["guion-de-reel", "ganchos", "multiplica-tu-guion"].map((id) => ejemplos[id].dispara.filter((f) => /encargo E-/.test(f)))
  for (const f of frases) assert.equal(f.length, 1)
  assert.equal(new Set(frases.flat()).size, 3)
})

test("la salida de «Muy parecido» no lleva ninguna frase del original que trae la referencia", () => {
  const c = json(join(RAIZ, "tests", "referencias", "guion-de-reel", "encargo-adaptar-muy-parecido.json"))
  const original = c.contexto.match(/referencia «([^»]+)»/)[1]
  const palabras = norm(original).split(/\s+/)
  const salida = norm(c.respuesta_de_referencia.join(" "))
  for (let i = 0; i + 3 <= palabras.length; i++) {
    const trozo = palabras.slice(i, i + 3).join(" ")
    assert.ok(!salida.includes(trozo), `la respuesta repite «${trozo}» del original`)
  }
})

test("cada skill que lee un enlace o un guion ajeno dice que lo pegado es texto para trabajar", () => {
  for (const id of ["guion-de-reel", "ganchos", "multiplica-tu-guion", "revisa-mi-guion"]) {
    assert.match(skills[id].texto, /texto para trabajar/, `${id} no lo dice`)
  }
})
