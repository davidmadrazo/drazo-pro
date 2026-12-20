import test from "node:test"
import assert from "node:assert/strict"
import { readFileSync } from "node:fs"

const LIMITE = 1536

test("description + when_to_use de la skill caben en el listado de Claude Code", () => {
  const texto = readFileSync(new URL("../plugins/drazo/skills/drazo/SKILL.md", import.meta.url), "utf8")
  const front = texto.split(/^---$/m)[1]
  const campo = (n) => (front.match(new RegExp(`^${n}: (.*)$`, "m")) || [])[1] || ""
  const description = campo("description")
  const whenToUse = campo("when_to_use")
  assert.ok(description.length > 0 && whenToUse.length > 0)
  const total = description.length + whenToUse.length
  assert.ok(total <= LIMITE, `description + when_to_use suman ${total}, el tope es ${LIMITE}`)
  for (const clave of ["carrusel", "E-01 a E-20", "referencia"]) assert.ok(description.includes(clave), `description sin «${clave}»`)
  assert.ok(!/encargo de la comunidad/i.test(description + whenToUse))
})
