// Pruebas de las once skills de formato (reel sin grabar): existen, caben en el listado, no llevan palabras
// prohibidas, claves ni rutas, ninguna pide sacar el personaje de la foto de otra persona y la skill drazo las nombra.
// Sin red y sin modelo: leen los ficheros. NO prueban que Claude atienda las frases.
// Uso: node --test tests/skills-formatos.test.mjs
import assert from "node:assert/strict"
import { existsSync, readdirSync } from "node:fs"
import { join } from "node:path"
import { test } from "node:test"
import { primerTrozoComun, trozosDeOcho } from "../plugins/drazo/scripts/revisor/revisar.mjs"
import { json, leer, PLUGIN, RAIZ, skillsDelPaquete } from "./ayuda.mjs"

const LOTE = [
  "formato-tu-mini", "formato-caricatura", "formato-pizarra", "formato-avatar", "formato-siluetas",
  "formato-mundo-dibujado", "formato-fichas", "formato-carton", "formato-por-dentro", "formato-maniqui",
  "formato-tu-decides",
]
const CON_FOTO = ["formato-tu-mini", "formato-caricatura", "formato-pizarra", "formato-avatar"]
const LIMITE = 1536
const PREFIJO = "mcp__plugin_drazo_drazo__"
const skills = skillsDelPaquete()
const editor = new Set(json(join(PLUGIN, "herramientas", "editor.json")).herramientas)
const ejemplos = json(join(RAIZ, "tests", "disparo", "ejemplos.json")).skills
const ficha = json(join(PLUGIN, "scripts", "paquete", "skills.json")).skills

const PROHIBIDAS = [
  /hazlo real/i, /\breto\b/i, /\bretos\b/i, /(?<![\wáéíóúñ])bots?(?![\wáéíóúñ])/i, /\bgarant[ií]a/i, /\btandas?\b/i, /metas? semanal/i,
  /cada semana/i, /a la semana/i, /por semana/i, /semana \d/i, /cr[eé]ditos?\b/i, /\bcurso\b/i, /primera venta/i, /\bfake\b/i,
  /12 v[ií]deos al mes/i, /\bclon\b/i, /te lo hace todo/i, /no tienes que hacer nada/i, /claude max|plan max|max (5|20)x/i,
  /experto-de-ventas/i, /\bCRECER\b/, /\bHERRAMIENTAS\b/,
]
// «MONTAR» a secas era una ruta de la comunidad; aquí solo sale como el nombre del fichero MONTAR.md de los motores mini y reel-dilema.
const CLAVES = [/drzc_[A-Za-z0-9]/, /\bsk-[A-Za-z0-9_-]{10,}/, /\bAKIA[A-Z0-9]{8,}/, /api[_-]?key\s*[:=]/i, /bearer\s+[A-Za-z0-9._-]{20,}/i]
const RUTAS = [/\/Users\//, /[A-Z]:\\/, /~\/\./, /\/home\/[a-z]/]

const casosDe = (id) => readdirSync(join(RAIZ, "tests", "referencias", id)).map((n) => json(join(RAIZ, "tests", "referencias", id, n)))
function textosDe(id) {
  const e = ejemplos[id]
  return [
    [`skills/${id}/SKILL.md`, leer(join(PLUGIN, "skills", id, "SKILL.md"))],
    [`skills.json:${id}`, JSON.stringify(ficha[id])],
    [`ejemplos.json:${id}`, [...e.dispara, ...e.no_dispara].join("\n")],
    ...casosDe(id).map((c, i) => [`referencias/${id}/${i}`, JSON.stringify(c)]),
  ]
}

test("las once skills existen, solo con su SKILL.md, y están en el paquete en el grupo editar", () => {
  for (const id of LOTE) {
    assert.ok(skills[id], `falta ${id}`)
    assert.deepEqual(readdirSync(join(PLUGIN, "skills", id)), ["SKILL.md"])
    assert.equal(ficha[id].grupo, "editar")
    assert.ok(ficha[id].nombre && ficha[id].para && ficha[id].prueba)
  }
})

for (const id of LOTE) {
  test(`${id}: cabecera, límite de ${LIMITE} caracteres y herramientas del editor`, () => {
    const { fm } = skills[id]
    assert.equal(fm.name, id)
    assert.ok(fm.description.startsWith("Drazo Editor, formato «"), "la descripción empieza por «Drazo Editor, formato «…».»")
    assert.match(fm.description, /^Drazo Editor, formato «[^»]+»(?: \([^)]+\))?(?:, [^.]+)?\./)
    assert.ok(fm.when_to_use)
    const total = fm.description.length + fm.when_to_use.length
    assert.ok(total <= LIMITE, `${id}: description + when_to_use suman ${total}, el tope es ${LIMITE}`)
    assert.ok([...fm.when_to_use.matchAll(/«([^»]+)»/g)].length >= 6, "al menos 6 frases en when_to_use")
    assert.ok(!/[*?]/.test(fm["allowed-tools"]))
    for (const t of fm["allowed-tools"].split(/\s+/)) {
      // «Tú decides» es el único formato en el que el guion lo escribe Claude: pide el método y lo verifica
      if (id === "formato-tu-decides" && /^mcp__plugin_drazo_hazlo-viral__(metodo|verificar_guion)$/.test(t)) continue
      assert.ok(t.startsWith(PREFIJO) && editor.has(t.slice(PREFIJO.length)), `${id}: herramienta inesperada ${t}`)
    }
    assert.ok(ejemplos[id].dispara.length >= 6 && ejemplos[id].no_dispara.length >= 3)
  })

  test(`${id}: ni claves, ni rutas, ni correos o usuarios, ni palabras prohibidas`, () => {
    for (const [donde, texto] of textosDe(id)) {
      for (const r of [...CLAVES, ...RUTAS]) assert.ok(!r.test(texto), `${donde} casa con ${r}`)
      assert.ok(!/[\w.-]+@[\w-]+\.\w+/.test(texto), `${donde} lleva un correo`)
      assert.ok(!/(?<![\w`])@[a-z0-9_.]{3,}/i.test(texto), `${donde} lleva un usuario`)
      for (const p of PROHIBIDAS) assert.ok(!p.test(texto), `${donde} dice «${(texto.match(p) || [])[0]}»`)
      assert.ok(!/\bMONTAR\b(?!\.md)/.test(texto), `${donde} dice «MONTAR» fuera del nombre de su fichero`)
    }
  })

  test(`${id}: ninguna pide sacar el personaje de la foto de otra persona`, () => {
    const t = skills[id].texto.replace(/\s+/g, " ")
    // lo que se pide con la foto de otro solo puede aparecer negado
    for (const m of t.matchAll(/(?:foto|fotos) de (?:otra persona|un famoso|su pareja|un cliente|un amigo|un creador|otro)/gi)) {
      const antes = t.slice(Math.max(0, m.index - 120), m.index).toLowerCase()
      assert.match(antes, /nunca|no (la )?(uses|use|dibujes|hagas)|no se dibuja|si (te da|la foto es|sale)|si es|si sale/, `${id}: «${m[0]}» sin negar`)
    }
    assert.ok(!/(para que se parezca a (?:otro|otra|un|una|alguien))(?!.*nunca)/i.test(t) || /nunca|ni para que se parezca/i.test(t))
    if (CON_FOTO.includes(id)) {
      assert.match(t, /otra persona/, `${id}: usa una foto y no dice que no vale la de otra persona`)
      assert.match(t, /no (la )?(uses|use|copi|guard)|nunca|no se guarda|no la guardes|no se dibuja/i)
    } else {
      assert.ok(!/(?:a partir de|desde|con) (?:su|la|una) foto/i.test(t.replace(/(?:nunca|ninguna|ni) [^.]*foto[^.]*\./gi, "")), `${id}: no usa foto y habla de usarla`)
    }
  })

  test(`${id}: nada de personas, cuentas o marcas de fuera y nada sale del ordenador`, () => {
    const t = skills[id].texto
    assert.match(t, /ordenador/)
    assert.match(t, /drazo_estado/)
    assert.match(t, /sin_grabar/)
    assert.match(t, /apartado 6\.\d+/, `${id} no cita su apartado del plan`)
  })

  test(`${id}: tres casos de referencia con sus cinco líneas y la sección existe`, () => {
    const casos = casosDe(id)
    assert.ok(casos.length >= 3)
    for (const c of casos) {
      assert.equal(c.skill, id)
      assert.equal(c.respuesta_de_referencia.length, 5)
      assert.ok(skills[id].texto.includes(`## ${c.seccion}`), `${id}: sin la sección «${c.seccion}»`)
    }
  })
}

test("el apartado que cita cada skill es el suyo del plan (6.1 a 6.11)", () => {
  const esperado = Object.fromEntries(LOTE.map((id, i) => [id, i + 1]))
  // el orden de la lista es el del plan: mini, caricatura, pizarra, avatar, siluetas, mundo dibujado, fichas, cartón, por dentro, maniquí, tú decides
  for (const id of LOTE) assert.match(skills[id].texto, new RegExp(`apartado 6\\.${esperado[id]}\\b`), `${id} debería citar el 6.${esperado[id]}`)
})

test("la skill drazo nombra los once formatos con su skill y su cabecera sigue dentro del límite", () => {
  const { fm, texto } = skills.drazo
  const seccion = texto.split("## Cuando pide un reel sin grabarse")[1].split(/^## /m)[0]
  for (const id of LOTE) assert.ok(seccion.includes(`\`${id}\``), `drazo no nombra ${id}`)
  assert.match(seccion, /11 formatos/)
  assert.ok(fm.description.length + fm.when_to_use.length <= LIMITE)
})

test("ninguna frase de las once es de otra skill ni al revés", () => {
  for (const id of LOTE) {
    for (const otra of Object.keys(skills).filter((k) => k !== id)) {
      for (const f of ejemplos[id].dispara) assert.ok(!skills[otra].anuncio.includes(f.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9ñ ]+/g, " ").replace(/\s+/g, " ").trim()), `«${f}» (de ${id}) está en ${otra}`)
    }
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
  andar(ruta)
  const trozos = trozosDeOcho(textos.join("\n"))
  for (const id of LOTE) assert.equal(primerTrozoComun(skills[id].texto, trozos), null, `${id} repite 8 palabras de un texto de fuera`)
})
