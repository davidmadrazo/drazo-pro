// La versión del plugin y la que viaja en la cabecera X-Drazo-Plugin tienen que ser la misma (se cambian a mano en dos sitios).
// Uso: node --test tests/version.test.mjs
import assert from "node:assert/strict"
import { readFileSync } from "node:fs"
import { dirname, join } from "node:path"
import { test } from "node:test"
import { fileURLToPath } from "node:url"

const plugin = join(dirname(fileURLToPath(import.meta.url)), "..", "plugins", "drazo")
const json = (ruta) => JSON.parse(readFileSync(join(plugin, ruta), "utf8"))

test("la versión de plugin.json es la de la cabecera X-Drazo-Plugin de .mcp.json", () => {
  const version = json(".claude-plugin/plugin.json").version
  assert.match(version, /^\d+\.\d+\.\d+$/)
  assert.equal(json(".mcp.json").mcpServers.drazo.headers["X-Drazo-Plugin"], version)
})

test("la versión es la 0.7.0 o posterior (las cuentas con varias marcas)", () => {
  const [a, b] = json(".claude-plugin/plugin.json").version.split(".").map(Number)
  assert.ok(a > 0 || b >= 7)
})

test("el plugin pide la instalación en userConfig (opcional) y la manda en su cabecera", () => {
  const campo = json(".claude-plugin/plugin.json").userConfig.instalacion
  assert.equal(campo.type, "string")
  assert.notEqual(campo.required, true)
  assert.equal(json(".mcp.json").mcpServers.drazo.headers["X-Drazo-Instalacion"], "${user_config.instalacion}")
  assert.match(json(".claude-plugin/plugin.json").userConfig.licencia.description, /drzc_/)
})

test("una sola versión en tres cabeceras y dos ficheros: plugin.json, X-Drazo-Plugin, X-Drazo-Paquete, registro de cambios y paquete.json", () => {
  const version = json(".claude-plugin/plugin.json").version
  const mcp = json(".mcp.json").mcpServers
  assert.equal(mcp.drazo.headers["X-Drazo-Plugin"], version)
  assert.equal(mcp["hazlo-viral"].headers["X-Drazo-Paquete"], version)
  assert.equal(json("paquete.json").version, version)
  assert.match(readFileSync(join(plugin, "CHANGELOG.md"), "utf8"), new RegExp(`^## ${version.replace(/\./g, "\\.")} · \\d{4}-\\d{2}-\\d{2}$`, "m"))
  const primera = readFileSync(join(plugin, "CHANGELOG.md"), "utf8").match(/^## (\d+\.\d+\.\d+)/m)[1]
  assert.equal(primera, version)
})

test("README.md e INSTALAR.md dicen la versión del plugin", () => {
  const version = json(".claude-plugin/plugin.json").version
  for (const f of ["README.md", "INSTALAR.md"]) {
    assert.match(readFileSync(join(plugin, "..", "..", f), "utf8"), new RegExp(`\\(${version.replace(/\./g, "\\.")}\\)|versión ${version.replace(/\./g, "\\.")}`), f)
  }
})

test("el conector de la comunidad: dirección por defecto, sistema y opciones no obligatorias", () => {
  const cfg = json(".claude-plugin/plugin.json").userConfig
  const servidor = json(".mcp.json").mcpServers["hazlo-viral"]
  assert.equal(servidor.type, "http")
  assert.equal(servidor.url, "${user_config.conector}")
  assert.equal(servidor.headers["X-Drazo-Sistema"], "${user_config.sistema}")
  assert.equal(cfg.conector.default, "https://hazloviral.profimaxia.com/claude")
  assert.ok(!cfg.conector.default.endsWith("/"))
  for (const c of ["conector", "sistema"]) {
    assert.equal(cfg[c].type, "string")
    assert.notEqual(cfg[c].required, true)
  }
  assert.equal(json(".mcp.json").mcpServers.drazo.url, "https://drazo.vercel.app/api/mcp")
})
