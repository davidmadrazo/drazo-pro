// El revisor rechaza cada skill de mentira por su regla y deja pasar el paquete real.
// Uso: node --test tests/revisor.test.mjs
import assert from "node:assert/strict"
import { cpSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs"
import { tmpdir } from "node:os"
import { join } from "node:path"
import { after, test } from "node:test"
import { revisar } from "../plugins/drazo/scripts/revisor/revisar.mjs"
import { RAIZ } from "./ayuda.mjs"

const fixtures = join(RAIZ, "tests", "fixtures", "revisor")
const temporales = []
after(() => temporales.forEach((t) => rmSync(t, { recursive: true, force: true })))

function montar(caso) {
  const dir = mkdtempSync(join(tmpdir(), "drazo-revisor-"))
  temporales.push(dir)
  cpSync(join(fixtures, "base"), dir, { recursive: true })
  if (caso) cpSync(join(fixtures, caso), dir, { recursive: true })
  return dir
}

test("el paquete de mentira de base pasa", () => {
  assert.deepEqual(revisar({ raiz: montar() }).fallos, [])
})

const CASOS = {
  "nombra-experto-de-ventas": 1,
  "herramienta-inventada": 2,
  "nombre-distinto-de-su-carpeta": 3,
  "sin-entrada-en-el-registro": 4,
  "palabra-prohibida": 5,
  "opcional-sin-coste": 6,
  "licencias-sin-fecha": 7,
  "skill-fuera-de-skills-json": 8,
}

for (const [caso, regla] of Object.entries(CASOS)) {
  test(`${caso}: falla solo por la regla ${regla}`, () => {
    const { fallos } = revisar({ raiz: montar(caso) })
    assert.ok(fallos.length > 0, "tendría que fallar")
    assert.deepEqual([...new Set(fallos.map((f) => f.regla))], [regla], JSON.stringify(fallos))
  })
}

test("la versión de una cabecera distinta falla (regla 4)", () => {
  const dir = montar()
  const ruta = join(dir, ".mcp.json")
  const texto = JSON.parse(readFileSync(ruta, "utf8"))
  texto.mcpServers["hazlo-viral"].headers["X-Drazo-Paquete"] = "0.9.0"
  writeFileSync(ruta, JSON.stringify(texto))
  assert.deepEqual([...new Set(revisar({ raiz: dir }).fallos.map((f) => f.regla))], [4])
})

test("--estricto falla si la nota de licencias tiene más de 120 días", () => {
  const dir = montar()
  assert.deepEqual(revisar({ raiz: dir, estricto: true, hoy: "2026-03-01" }).fallos, [])
  assert.deepEqual(revisar({ raiz: dir, estricto: true, hoy: "2026-06-01" }).fallos.map((f) => f.regla), [7])
})

test("el paquete real pasa el revisor", () => {
  const { fallos } = revisar({ raiz: join(RAIZ, "plugins", "drazo") })
  assert.deepEqual(fallos, [])
})

test("textos de fuera: 8 palabras seguidas de uno de ellos hacen fallar la regla 5, y 7 no", () => {
  const frase = "Esta frase de prueba tiene justo ocho palabras"
  const raiz = montar()
  const skill = join(raiz, "skills", "hazlo-viral", "SKILL.md")
  writeFileSync(skill, `${readFileSync(skill, "utf8")}\n${frase}, y sigue.\n`)
  const fuera = mkdtempSync(join(tmpdir(), "drazo-fuera-"))
  temporales.push(fuera)
  writeFileSync(join(fuera, "estudiado.md"), `Antes. ${frase.toUpperCase()} después.`)
  assert.deepEqual(revisar({ raiz, textosDeFuera: fuera }).fallos.map((f) => f.regla), [5])
  writeFileSync(join(fuera, "estudiado.md"), "frase de prueba tiene justo ocho palabras")
  assert.deepEqual(revisar({ raiz, textosDeFuera: fuera }).fallos, [])
})

test("sin textos de fuera, la regla 5 solo avisa", () => {
  const { fallos, avisos } = revisar({ raiz: montar(), textosDeFuera: "" })
  assert.deepEqual(fallos, [])
  assert.ok(avisos.some((a) => a.includes("DRAZO_TEXTOS_DE_FUERA")))
})
