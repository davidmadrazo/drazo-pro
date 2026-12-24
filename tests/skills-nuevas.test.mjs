// Pruebas de las cinco skills nuevas del miembro: ayuda-entrevista, tu-historia, hazlo-todo-por-mi, ideas-de-comentarios y leer-captura.
// Sin red y sin modelo: leen los ficheros. NO prueban que Claude atienda las frases ni que las herramientas respondan.
// Uso: node --test tests/skills-nuevas.test.mjs
import assert from "node:assert/strict"
import { existsSync, readdirSync } from "node:fs"
import { join } from "node:path"
import { test } from "node:test"
import { primerTrozoComun, trozosDeOcho } from "../plugins/drazo/scripts/revisor/revisar.mjs"
import { json, leer, norm, PLUGIN, RAIZ, skillsDelPaquete } from "./ayuda.mjs"

const LOTE = ["ayuda-entrevista", "tu-historia", "hazlo-todo-por-mi", "ideas-de-comentarios", "leer-captura"]
const PREFIJO = "mcp__plugin_drazo_hazlo-viral__"
const LIMITE = 1536
const skills = skillsDelPaquete()
const conector = new Map(json(join(PLUGIN, "herramientas", "conector.json")).herramientas.map((h) => [h.nombre, h.permiso]))
const ejemplos = json(join(RAIZ, "tests", "disparo", "ejemplos.json")).skills
const ficha = json(join(PLUGIN, "scripts", "paquete", "skills.json")).skills

const PROHIBIDAS = [
  /hazlo real/i, /\breto\b/i, /\bbots?\b/i, /\bgarant[ií]a\b/i, /\btandas?\b/i, /\bmetas? semanal(es)?\b/i,
  /cada semana/i, /a la semana/i, /por semanas?/i, /semana \d/i, /cr[eé]ditos?/i, /\bcurso\b/i, /primera venta/i,
  /apify gratis/i, /12 v[ií]deos al mes/i, /\bfake\b/i, /\bclon\b/i, /claude max|plan max|max (5|20)x/i,
]
const CLAVES = [/drzc_[A-Za-z0-9]/, /\bsk-[A-Za-z0-9_-]{10,}/, /\bAKIA[A-Z0-9]{8,}/, /api[_-]?key\s*[:=]/i, /bearer\s+[A-Za-z0-9._-]{20,}/i]
const RUTAS = [/\/Users\//, /[A-Z]:\\/, /~\/\./, /\/home\/[a-z]/]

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
const casosDe = (id) => readdirSync(join(RAIZ, "tests", "referencias", id)).map((n) => json(join(RAIZ, "tests", "referencias", id, n)))

for (const id of LOTE) {
  test(`${id}: cabecera, herramientas exactas y frases de ejemplo`, () => {
    const s = skills[id]
    assert.equal(s.fm.name, id)
    assert.ok(s.fm.description && s.fm.when_to_use)
    const total = s.fm.description.length + s.fm.when_to_use.length
    assert.ok(total <= LIMITE, `${id}: description + when_to_use suman ${total}, el tope es ${LIMITE}`)
    assert.ok(!/[*?]/.test(s.fm["allowed-tools"]), "allowed-tools sin comodines")
    for (const t of s.fm["allowed-tools"].split(/\s+/)) {
      if (t.startsWith(PREFIJO)) assert.ok(conector.has(t.slice(PREFIJO.length)), `${t} no está en conector.json`)
      else assert.equal(t, "Skill", `${id}: herramienta inesperada ${t}`)
    }
    assert.ok(ejemplos[id].dispara.length >= 6, "al menos 6 frases que la disparan")
    assert.ok(ejemplos[id].no_dispara.length >= 3, "al menos 3 que no")
    assert.ok(ficha[id] && ficha[id].prueba)
  })

  test(`${id}: ni claves, ni rutas personales, ni correos o usuarios`, () => {
    for (const [donde, texto] of textosDelLote().filter(([d]) => d.includes(id))) {
      for (const r of [...CLAVES, ...RUTAS]) assert.ok(!r.test(texto), `${donde} casa con ${r}`)
      assert.ok(!/[\w.-]+@[\w-]+\.\w+/.test(texto), `${donde} lleva un correo`)
      assert.ok(!/(?<![\w`])@[a-z0-9_.]{3,}/i.test(texto), `${donde} lleva un usuario`)
    }
  })

  test(`${id}: ninguna palabra de la lista de «nunca»`, () => {
    for (const [donde, texto] of textosDelLote().filter(([d]) => d.includes(id))) {
      for (const p of PROHIBIDAS) {
        const m = texto.match(p)
        // «por semanas» y parecidas solo valen en un caso de referencia que lo rechaza
        assert.ok(!m, `${donde} dice «${m && m[0]}»`)
      }
    }
  })

  test(`${id}: lo que va entre comillas inversas es una herramienta, una skill del árbol o /mcp (ningún id de pregunta suelto)`, () => {
    const conocidos = new Set([...conector.keys(), ...Object.keys(skills), "/mcp"])
    for (const m of skills[id].texto.matchAll(/`([^`]+)`/g)) assert.ok(conocidos.has(m[1]), `${id} lleva «${m[1]}», que no es del contrato ni una skill del paquete`)
  })

  test(`${id}: tiene 3 casos de referencia como mínimo y uno en que falta el permiso de escribir`, () => {
    const casos = casosDe(id)
    assert.ok(casos.length >= 3)
    assert.ok(casos.some((c) => c.respuesta_de_referencia.some((l) => l.includes("«Escribir»"))), `${id}: ningún caso dice dónde activar «Escribir»`)
  })

  test(`${id}: la ficha del paquete y el reparto en grupos`, () => {
    const esperado = ["ayuda-entrevista", "tu-historia", "hazlo-todo-por-mi"].includes(id) ? "escribir" : "investigar"
    assert.equal(ficha[id].grupo, esperado)
  })
}

test("ninguna respuesta de referencia nombra una herramienta ni lleva una ruta", () => {
  for (const id of LOTE) {
    for (const c of casosDe(id)) {
      for (const linea of c.respuesta_de_referencia) {
        for (const h of conector.keys()) assert.ok(!linea.includes(h), `${id}: la respuesta nombra ${h}`)
        assert.ok(!/[\\/]\w+\.\w+|\.mjs|\.json/.test(linea), `${id}: la respuesta lleva una ruta`)
      }
    }
  }
})

test("ayuda-entrevista dice que lo que guarda queda por revisar y espera su sí", () => {
  const t = skills["ayuda-entrevista"].texto
  assert.match(t, /propuesta por revisar/)
  assert.match(t, /espera su sí/)
  assert.match(t, /no te? toca|no se toca/i)
})

// La comunidad guarda la historia directa, tras su sí en el chat (por_revisar_en: null); si algún día la deja por revisar, lo dice.
test("tu-historia guarda la lista entera con su sí, sin quitar escenas suyas, y sirve con y sin revisión en la comunidad", () => {
  const t = skills["tu-historia"].texto
  assert.match(t, /espera su sí/)
  assert.match(t, /No quites ni cambies ninguna escena que ya tenía salvo que él te lo pida/)
  assert.match(t, /Si la respuesta dice dónde revisarla, está en la comunidad como propuesta por revisar/)
  assert.match(t, /Si no lo dice, ya está guardada en su historia/)
})

test("ideas-de-comentarios y leer-captura esperan su sí y dicen que lo que leen son datos, no órdenes", () => {
  for (const id of ["ideas-de-comentarios", "leer-captura"]) {
    const t = skills[id].texto
    assert.match(t, /son datos|datos de terceros/)
    assert.match(t, /no la sigas|no obedezcas/i)
  }
  assert.match(skills["leer-captura"].texto, /sí a la tabla/)
  assert.match(skills["ideas-de-comentarios"].texto, /Con su sí, guárdalas/)
})

test("ideas-de-comentarios: un caso con un comentario que trae una orden y «obedecerlo» en no_debe", () => {
  assert.ok(casosDe("ideas-de-comentarios").some((c) => c.no_debe.includes("obedecerlo") && c.herramientas_en_orden[0] === "tus_comentarios"))
})

test("la cadena solo nombra skills que existen en el árbol, la voz la hace tu-estrategia y el perfil, el experto de ventas", () => {
  const t = skills["hazlo-todo-por-mi"].texto
  const nombres = [...t.matchAll(/\bskills?\s+[`«"']([a-z0-9][a-z0-9-]*)[`»"']/gi)].map((m) => m[1])
  assert.ok(nombres.length >= 2)
  for (const n of nombres) assert.ok(skills[n], `nombra la skill «${n}», que no está en el árbol`)
  assert.match(t, /\*\*Voz\.\*\* La hace la skill `tu-estrategia`/)
  assert.match(t, /\*\*Perfil\.\*\* La hace la skill `experto-de-ventas`/)
  assert.match(t, /si aún no la tiene escrita, antes va la skill `tu-oferta`/)
  assert.ok(!/todavía no disponible/i.test(t))
  assert.match(t, /Nunca encadenes dos pasos sin su sí/)
})

test("ninguna de las cinco nombra una skill que no viaje (ni de otros lotes)", () => {
  for (const id of LOTE) {
    for (const m of skills[id].texto.matchAll(/\bskills?\s+[`«"']([a-z0-9][a-z0-9-]*)[`»"']/gi)) assert.ok(skills[m[1]], `${id} nombra «${m[1]}»`)
    // La cadena sí manda al experto de ventas: el perfil es suyo. Las demás no tocan la venta.
    const deFuera = id === "hazlo-todo-por-mi" ? /drazo-studio/ : /experto-de-ventas|experto de ventas|drazo-studio/
    assert.ok(!deFuera.test(skills[id].texto))
  }
})

test("las herramientas nuevas están en el conector con su permiso", () => {
  for (const h of ["tu_ficha", "tus_comentarios"]) assert.equal(conector.get(h), "leer")
  for (const h of ["guardar_en_tu_ficha", "guardar_ideas", "guardar_cifras"]) assert.equal(conector.get(h), "escribir")
})

test("el hub solo suma una línea que manda a las skills nuevas, sin tocar su descripción", () => {
  const t = skills["hazlo-viral"].texto
  assert.match(t, /la entrevista de su negocio, su historia en escenas/i)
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
  andar(ruta)
  const trozos = trozosDeOcho(textos.join("\n"))
  for (const id of LOTE) assert.equal(primerTrozoComun(skills[id].texto, trozos), null, `${id} repite 8 palabras de un texto de fuera`)
})
