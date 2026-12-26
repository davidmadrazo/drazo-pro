// El aviso de arranque sobre Hazlo Viral: la primera vez encarga decir que falta entrar, y solo la primera.
// Uso: node --test tests/aviso-encargos.test.mjs
import assert from "node:assert/strict"
import { spawnSync } from "node:child_process"
import { existsSync, mkdtempSync, rmSync } from "node:fs"
import { tmpdir } from "node:os"
import { join } from "node:path"
import { test } from "node:test"
import { json, PLUGIN } from "./ayuda.mjs"

const guion = join(PLUGIN, "scripts", "aviso-encargos.sh")

function arrancar(entorno) {
  const r = spawnSync("bash", [guion], { encoding: "utf8", env: { PATH: process.env.PATH, ...entorno } })
  assert.equal(r.status, 0, r.stderr)
  return JSON.parse(r.stdout).hookSpecificOutput.additionalContext
}

for (const [sistema, variable, carpeta] of [["mac", "HOME", [".local", "share", "drazo"]], ["windows", "LOCALAPPDATA", ["Drazo"]]]) {
  test(`${sistema}: avisa de que falta entrar la primera vez y no en el segundo arranque`, (t) => {
    const casa = mkdtempSync(join(tmpdir(), "drazo-aviso-"))
    t.after(() => rmSync(casa, { recursive: true, force: true }))
    const entorno = { HOME: casa, [variable]: casa }
    const primero = arrancar(entorno)
    assert.match(primero, /Te falta entrar en Hazlo Viral: escribe \/mcp, elige plugin:drazo:hazlo-viral/)
    assert.ok(existsSync(join(casa, ...carpeta, "aviso-entrar-hazlo-viral")))
    const segundo = arrancar(entorno)
    assert.ok(!segundo.includes("en tu primera respuesta"))
    assert.match(segundo, /no digas nada al empezar/)
    for (const texto of [primero, segundo]) assert.match(texto, /tus_encargos/)
  })
}

test("el nombre que se dice en /mcp es el del plugin y su servidor", () => {
  const nombre = `plugin:${json(join(PLUGIN, ".claude-plugin", "plugin.json")).name}:hazlo-viral`
  assert.ok(json(join(PLUGIN, ".mcp.json")).mcpServers["hazlo-viral"])
  assert.equal(nombre, "plugin:drazo:hazlo-viral")
})
