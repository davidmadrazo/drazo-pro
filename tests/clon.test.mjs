// La skill del clon: existe con su cabecera y no lleva nada personal. Sin llamar a HeyGen ni a ElevenLabs.
// Uso: node --test tests/clon.test.mjs
import assert from "node:assert/strict"
import { existsSync, readFileSync } from "node:fs"
import { dirname, join } from "node:path"
import { test } from "node:test"
import { fileURLToPath } from "node:url"

const skills = join(dirname(fileURLToPath(import.meta.url)), "..", "plugins", "drazo", "skills")
const carpeta = join(skills, "clon")
const ficheros = ["SKILL.md", "limpiar-voz.py", "recortar.py"]
const leer = (f) => readFileSync(join(carpeta, f), "utf8")
const sinCodigo = (t) => t.replace(/```[\s\S]*?```/g, "").replace(/`[^`\n]*`/g, "")

test("la skill clon tiene su cabecera con name, description y when_to_use", () => {
  const cab = leer("SKILL.md").match(/^---\n([\s\S]*?)\n---\n/)
  assert.ok(cab, "falta la cabecera")
  assert.match(cab[1], /^name: clon$/m)
  assert.match(cab[1], /^description: .{80,}/m)
  assert.match(cab[1], /^when_to_use: .*sin grabarme/m)
  assert.match(cab[1], /^allowed-tools: /m)
})

test("allowed-tools no fija herramientas de HeyGen ni de ElevenLabs", () => {
  const linea = leer("SKILL.md").match(/^allowed-tools: (.*)$/m)[1]
  assert.doesNotMatch(linea, /heygen|eleven|mcp__/i)
})

test("no lleva llaves, ids de look ni rutas personales de ningún sistema", () => {
  for (const f of ficheros) {
    const t = leer(f)
    assert.doesNotMatch(t, /\b[0-9a-f]{32}\b/i, `${f}: id de look`)
    assert.doesNotMatch(t, /\b(sk[-_][A-Za-z0-9]{10,}|xi-api-key|drz_[A-Za-z0-9]{6,}|hf_[A-Za-z0-9]{10,}|api[_-]?key\s*[:=]\s*\S{8,})/i, `${f}: llave`)
    assert.doesNotMatch(t, /\/Users\/|\/home\/|[A-Za-z]:\\Users|C:\\|Escritorio|Documents|OneDrive|Downloads|\.env/i, `${f}: ruta personal`)
    assert.doesNotMatch(t, /davidmadrazo|david clon|mini-david|gmail\.com/i, `${f}: dato de David`)
  }
})

test("en los textos para el miembro se dice clon, nunca avatar (salvo en código)", () => {
  assert.doesNotMatch(sinCodigo(leer("SKILL.md")), /avatar/i)
})

test("menciona la etiqueta de IA de Instagram y que no se manda por privado", () => {
  const t = leer("SKILL.md")
  assert.match(t, /etiqueta de IA/)
  assert.match(t, /Instagram/)
  assert.match(t, /privado/)
})

test("dice que las llaves no pasan por el chat y que solo se clona a sí mismo", () => {
  const t = leer("SKILL.md")
  assert.match(t, /Ninguna llave pasa por el chat/)
  assert.match(t, /Solo se puede clonar a sí mismo/)
})

test("la skill drazo pasa los encargos del clon a la skill clon", () => {
  const t = readFileSync(join(skills, "drazo", "SKILL.md"), "utf8")
  assert.match(t, /skill `clon`/)
})

test("los scripts de la skill existen", () => {
  for (const f of ficheros) assert.ok(existsSync(join(carpeta, f)), f)
})
