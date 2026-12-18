// El entorno de Python de Drazo trae yt-dlp (con el que se leen los enlaces que pega el usuario) y el doctor lo comprueba.
// Uso: node --test tests/requisitos-python.test.mjs
import assert from "node:assert/strict"
import { copyFileSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs"
import { spawnSync } from "node:child_process"
import { tmpdir } from "node:os"
import { dirname, join } from "node:path"
import { test } from "node:test"
import { fileURLToPath } from "node:url"

const plugin = join(dirname(fileURLToPath(import.meta.url)), "..", "plugins", "drazo")
const scripts = join(plugin, "scripts")
const json = (ruta) => JSON.parse(readFileSync(join(plugin, ruta), "utf8"))
const paquetes = () =>
  readFileSync(join(scripts, "requisitos-python.txt"), "utf8")
    .split(/\r?\n/)
    .map((linea) => linea.split("#")[0].trim())
    .filter(Boolean)

test("los requisitos de Python traen yt-dlp y faster-whisper", () => {
  const lineas = paquetes()
  assert.ok(lineas.some((l) => /^yt-dlp\b/.test(l)), "falta yt-dlp en requisitos-python.txt")
  assert.ok(lineas.some((l) => /^faster-whisper\b/.test(l)), "falta faster-whisper en requisitos-python.txt")
})

test("yt-dlp se instala con [default]: sin yt-dlp-ejs, YouTube no resuelve sus pruebas de JavaScript", () => {
  assert.ok(paquetes().some((l) => /^yt-dlp\[[^\]]*\bdefault\b[^\]]*\]/.test(l)))
})

test("comprobar-python.py conoce el módulo de yt-dlp", () => {
  const codigo = readFileSync(join(scripts, "comprobar-python.py"), "utf8")
  assert.match(codigo, /"yt-dlp":\s*"yt_dlp"/)
})

test("comprobar-python.py quita extras y versiones: yt-dlp[default] se comprueba como yt-dlp", (t) => {
  const carpeta = mkdtempSync(join(tmpdir(), "drazo-requisitos-"))
  t.after(() => rmSync(carpeta, { recursive: true, force: true }))
  copyFileSync(join(scripts, "comprobar-python.py"), join(carpeta, "comprobar-python.py"))
  writeFileSync(
    join(carpeta, "requisitos-python.txt"),
    "# un comentario\nyt-dlp[default]>=2020.1.1\n\npaquete-que-no-existe ; python_version >= '3'\n",
  )
  const r = spawnSync("python3", ["-X", "utf8", join(carpeta, "comprobar-python.py")], { encoding: "utf8" })
  if (r.error || r.status === null) return t.skip("no hay python3 en este equipo")
  assert.equal(r.status, 0, r.stderr)
  const lineas = r.stdout.split(/\r?\n/).filter(Boolean)
  assert.ok(lineas.some((l) => /^(OK|MAL) yt-dlp( |$)/.test(l)), `sin línea de yt-dlp en: ${r.stdout}`)
  assert.ok(lineas.some((l) => /^MAL paquete-que-no-existe /.test(l)), `sin línea del paquete que no existe en: ${r.stdout}`)
  assert.ok(!lineas.some((l) => /[[\]<>=;]/.test(l.split(" ").slice(0, 2).join(" "))), `el nombre trae extras o versión: ${r.stdout}`)
})

test("la versión del plugin es la 0.8.0 o posterior y es la de la cabecera de .mcp.json", () => {
  const version = json(".claude-plugin/plugin.json").version
  const [a, b] = version.split(".").map(Number)
  assert.ok(a > 0 || b >= 8, `la versión es la ${version}`)
  assert.equal(json(".mcp.json").mcpServers.drazo.headers["X-Drazo-Plugin"], version)
})
