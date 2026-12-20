// Pruebas del comprobador de páginas, con carpetas de mentira en tests/fixtures/paginas/.
// Sin red y sin modelo. NO prueban que una página escrita por Claude lo pase: no se ha generado ninguna.
// Uso: node --test tests/paginas.test.mjs
import assert from "node:assert/strict"
import { spawnSync } from "node:child_process"
import { cpSync, existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs"
import { tmpdir } from "node:os"
import { dirname, join } from "node:path"
import { test } from "node:test"
import { comprobar, LIMITE_BYTES } from "../plugins/drazo/scripts/paginas/comprobar-pagina.mjs"
import { PLUGIN, RAIZ } from "./ayuda.mjs"

const F = join(RAIZ, "tests", "fixtures", "paginas")
const SCRIPT = join(PLUGIN, "scripts", "paginas", "comprobar-pagina.mjs")
const de = (n, opciones) => comprobar(join(F, n), opciones)
const dice = (r, re) => r.fallos.some((f) => re.test(f))

// Una copia de la buena en una carpeta temporal, con cambios: { fichero: texto nuevo, o función que recibe el de antes }
function conVariante(cambios, fn) {
  const tmp = mkdtempSync(join(tmpdir(), "pagina-"))
  try {
    cpSync(join(F, "buena"), tmp, { recursive: true })
    for (const [fichero, contenido] of Object.entries(cambios)) {
      const ruta = join(tmp, fichero)
      mkdirSync(dirname(ruta), { recursive: true })
      const antes = existsSync(ruta) ? readFileSync(ruta, "utf8") : ""
      writeFileSync(ruta, typeof contenido === "function" ? contenido(antes) : contenido)
    }
    return fn(tmp)
  } finally {
    rmSync(tmp, { recursive: true, force: true })
  }
}
const enMain = (extra) => ({ "index.html": (h) => h.replace("</main>", `${extra}\n</main>`) })
const enHead = (extra) => ({ "index.html": (h) => h.replace("</head>", `${extra}\n</head>`) })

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
  assert.ok(dice(final, /huecos? \[FALTA/))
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

const MALAS_DE_MAS = [
  ["un <base> que manda la página a otro sitio", enHead('<base href="https://otro.ejemplo.test/">'), /<base>/],
  ["un enlace con ping", enMain('<a href="https://example.com/pago" ping="https://medidor.ejemplo.test/">Pagar</a>'), /ping/],
  ["una imagen de <picture> que se pide fuera", enMain('<picture><source srcset="https://imagenes.ejemplo.test/a.webp"><img src="assets/foto.svg" alt="Foto"></picture>'), /<source> carga/],
  ["la portada del vídeo de fuera", enMain('<video src="https://videos.ejemplo.test/mio.mp4" poster="https://imagenes.ejemplo.test/p.jpg" controls></video>'), /<video> carga https:\/\/imagenes/],
  ["un style con comillas simples que carga fuera", enMain("<p style='background: url(https://imagenes.ejemplo.test/f.jpg)'>Hola</p>"), /style con url\(\)/],
  ["una dirección escondida con &#58;", enMain('<img src="https&#58;//imagenes.ejemplo.test/a.jpg" alt="Foto">'), /<img> carga https:\/\//],
  ["un <use> de un dibujo de fuera", enMain('<svg width="10" height="10"><use href="https://iconos.ejemplo.test/s.svg#a"/></svg>'), /<use> carga/],
  ["un dibujo de assets que carga una imagen de fuera", { "assets/foto.svg": '<svg xmlns="http://www.w3.org/2000/svg"><image href="https://imagenes.ejemplo.test/a.png"/></svg>' }, /assets\/foto\.svg con un href/],
  ["un formulario en otra página de la carpeta", { "aviso-legal.html": (h) => h.replace("</main>", '<form action="/baja"><input name="correo"></form></main>') }, /^aviso-legal\.html: Hay un formulario/],
  ["un script que abre una conexión", enMain('<script>new EventSource("/eventos")</script>'), /peticiones de red/],
  ["una petición escondida en un onclick", enMain(`<a href="#" onclick="fetch('/clic')">Ver</a>`), /peticiones de red/],
  ["un script que pide una imagen de fuera para medir", enMain('<script>new Image().src = "https://medidor.ejemplo.test/p.gif"</script>'), /dirección de otro sitio/],
  ["un script que guarda cookies", enMain('<script>document.cookie = "visto=1"</script>'), /guarda cookies/],
  ["un fichero de script que llama fuera", { "assets/app.js": 'window.open("https://medidor.ejemplo.test/")', ...enMain('<script src="assets/app.js"></script>') }, /assets\/app\.js usa una dirección/],
]
for (const [que, cambios, regla] of MALAS_DE_MAS) {
  test(`${que}: falla por su regla y por ninguna otra`, () =>
    conVariante(cambios, (tmp) => {
      const r = comprobar(tmp)
      assert.equal(r.ok, false)
      assert.equal(r.fallos.length, 1, r.fallos.join(" | "))
      assert.ok(dice(r, regla), r.fallos.join(" | "))
    }))
}

test("un hueco sin los dos puntos ([FALTA precio]) también cuenta", () =>
  conVariante(enMain("<p>[FALTA precio]</p>"), (tmp) => {
    assert.ok(comprobar(tmp).avisos.some((a) => /hueco \[FALTA/.test(a)))
    assert.ok(dice(comprobar(tmp, { final: true }), /hueco \[FALTA/))
  }))

test("una cita con su propio <footer> no se confunde con el pie legal", () =>
  conVariante(enMain("<blockquote><p>«Ahora entreno sin pensarlo.»</p><footer>Ana, clienta</footer></blockquote>"), (tmp) => {
    const r = comprobar(tmp, { final: true })
    assert.equal(r.ok, true, r.fallos.join(" | "))
  }))

test("los datos para buscadores (JSON-LD) con su dirección no fallan", () =>
  conVariante(enHead('<script type="application/ld+json">{"@context": "https://schema.org", "@type": "Product", "name": "Entreno"}</script>'), (tmp) => {
    assert.equal(comprobar(tmp, { final: true }).ok, true)
  }))

test("un enlace a un fichero que no está en la carpeta avisa, y con --final falla", () =>
  conVariante(enMain('<a href="precios.html">Precios</a><img src="assets/Foto.SVG" alt="Foto">'), (tmp) => {
    const r = comprobar(tmp)
    assert.equal(r.ok, true, r.fallos.join(" | "))
    assert.ok(r.avisos.some((a) => /2 ficheros que no están en la carpeta: precios\.html, assets\/Foto\.SVG/.test(a)), r.avisos.join(" | "))
    assert.ok(dice(comprobar(tmp, { final: true }), /no están en la carpeta/))
  }))

test("con --final, el pie que enlaza a una página legal que no existe falla", () =>
  conVariante({}, (tmp) => {
    rmSync(join(tmp, "privacidad.html"))
    assert.equal(comprobar(tmp).ok, true)
    assert.ok(dice(comprobar(tmp, { final: true }), /privacidad\.html/))
  }))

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
  const otraOpcion = spawnSync(process.execPath, [SCRIPT, join(F, "con-form"), "--sin-reglas"], { encoding: "utf8" })
  assert.equal(otraOpcion.status, 2, "una opción que no conoce no se salta nada: no comprueba y sale con 2")
})
