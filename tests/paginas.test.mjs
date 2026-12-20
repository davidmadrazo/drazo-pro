// Pruebas del comprobador de páginas, con carpetas de mentira en tests/fixtures/paginas/.
// Sin red y sin modelo. NO prueban que una página escrita por Claude lo pase: no se ha generado ninguna.
// Uso: node --test tests/paginas.test.mjs
import assert from "node:assert/strict"
import { spawnSync } from "node:child_process"
import { mkdtempSync, rmSync, writeFileSync, cpSync } from "node:fs"
import { tmpdir } from "node:os"
import { join } from "node:path"
import { test } from "node:test"
import { comprobar, LIMITE_BYTES } from "../plugins/drazo/scripts/paginas/comprobar-pagina.mjs"
import { PLUGIN, RAIZ } from "./ayuda.mjs"

const F = join(RAIZ, "tests", "fixtures", "paginas")
const SCRIPT = join(PLUGIN, "scripts", "paginas", "comprobar-pagina.mjs")
const de = (n, opciones) => comprobar(join(F, n), opciones)
const dice = (r, re) => r.fallos.some((f) => re.test(f))

test("la página buena pasa, también con --final", () => {
  const r = de("buena")
  assert.equal(r.ok, true, r.fallos.join(" | "))
  assert.deepEqual(r.fallos, [])
  assert.equal(de("buena", { final: true }).ok, true)
})

const MALAS = [
  ["sin-index", /index\.html/],
  ["sin-lang", /lang="es"/],
  ["sin-viewport", /viewport/],
  ["sin-titulo", /título de la página/],
  ["dos-h1", /2 títulos principales/],
  ["sin-h1", /No hay título principal/],
  ["img-sin-alt", /alt/],
  ["con-form", /formulario/],
  ["script-externo", /<script> carga https:\/\/cdn/],
  ["import-externo", /@import/],
  ["url-externa", /url\(\)/],
  ["imagen-externa", /<img> carga/],
  ["peticion-de-red", /peticiones de red/],
]
for (const [carpeta, regla] of MALAS) {
  test(`${carpeta}: falla por su regla y por ninguna otra`, () => {
    const r = de(carpeta)
    assert.equal(r.ok, false)
    assert.equal(r.fallos.length, 1, r.fallos.join(" | "))
    assert.ok(dice(r, regla), r.fallos.join(" | "))
  })
}

test("un hueco [FALTA: …] avisa sin fallar, y con --final falla", () => {
  const normal = de("hueco-falta")
  assert.equal(normal.ok, true)
  assert.ok(normal.avisos.some((a) => /\[FALTA/.test(a)))
  const final = de("hueco-falta", { final: true })
  assert.equal(final.ok, false)
  assert.ok(dice(final, /huecos \[FALTA/))
})

test("un hueco [ENLACE …] avisa sin fallar, y con --final falla", () => {
  assert.equal(de("hueco-enlace").ok, true)
  assert.ok(de("hueco-enlace").avisos.some((a) => /\[ENLACE/.test(a)))
  assert.ok(dice(de("hueco-enlace", { final: true }), /\[ENLACE/))
})

test("el vídeo del miembro en un <video src> con su enlace puesto pasa", () => {
  assert.equal(de("video-con-enlace").ok, true)
})

test("con --final, los pies legales como hueco o sin una de las dos palabras fallan", () => {
  assert.equal(de("pie-vacio").ok, true)
  const vacio = de("pie-vacio", { final: true })
  assert.ok(dice(vacio, /siguen siendo un hueco/))
  assert.ok(dice(de("pie-sin-privacidad", { final: true }), /privacidad/))
})

test("una carpeta de más de 3 MB falla por su peso", () => {
  const tmp = mkdtempSync(join(tmpdir(), "pagina-grande-"))
  try {
    cpSync(join(F, "buena"), tmp, { recursive: true })
    writeFileSync(join(tmp, "assets", "relleno.bin"), Buffer.alloc(LIMITE_BYTES + 1))
    const r = comprobar(tmp)
    assert.equal(r.ok, false)
    assert.equal(r.fallos.length, 1)
    assert.ok(dice(r, /pesa .* MB/))
  } finally {
    rmSync(tmp, { recursive: true, force: true })
  }
})

test("una carpeta que no existe falla sin romper", () => {
  assert.equal(comprobar(join(F, "no-existe")).ok, false)
})

test("por la línea de órdenes: sale 0 con la buena y 1 con una mala, y dice qué falla", () => {
  const buena = spawnSync(process.execPath, [SCRIPT, join(F, "buena")], { encoding: "utf8" })
  assert.equal(buena.status, 0)
  const mala = spawnSync(process.execPath, [SCRIPT, join(F, "con-form")], { encoding: "utf8" })
  assert.equal(mala.status, 1)
  assert.match(mala.stdout, /FALLA: Hay un formulario/)
  const sinArgs = spawnSync(process.execPath, [SCRIPT], { encoding: "utf8" })
  assert.equal(sinArgs.status, 2)
})
