// paquete.json (lo que lee la comunidad) está al día y cumple el contrato de la fase 7.
// Uso: node --test tests/paquete.test.mjs
import assert from "node:assert/strict"
import { readFileSync } from "node:fs"
import { join } from "node:path"
import { test } from "node:test"
import { aTexto, generar, primeraEntrada } from "../plugins/drazo/scripts/paquete/generar.mjs"
import { json, PLUGIN } from "./ayuda.mjs"

test("paquete.json es exactamente lo que genera generar.mjs (regenerado en memoria)", () => {
  assert.equal(readFileSync(join(PLUGIN, "paquete.json"), "utf8"), aTexto(generar(PLUGIN)))
})

test("paquete.json cumple el contrato: campos, grupos y opcionales con su ficha", () => {
  const p = json(join(PLUGIN, "paquete.json"))
  assert.deepEqual(Object.keys(p), ["esquema", "nombre", "version", "publicado_el", "novedades", "skills", "usos", "licencias_revisadas_el"])
  assert.equal(p.esquema, 1)
  assert.match(p.version, /^\d{1,3}\.\d{1,3}\.\d{1,3}$/)
  for (const f of [p.publicado_el, p.licencias_revisadas_el]) assert.match(f, /^\d{4}-\d{2}-\d{2}$/)
  assert.ok(p.novedades.length > 0 && p.novedades.every((n) => n.length <= 100))
  assert.ok(p.usos.length > 0)
  for (const s of p.skills) {
    assert.ok(["incluida", "opcional"].includes(s.tipo))
    assert.ok(["escribir", "editar", "investigar", "vender"].includes(s.grupo))
    for (const c of ["id", "nombre", "para", "prueba"]) assert.ok(s[c], `${s.id}: falta ${c}`)
    if (s.tipo === "opcional") for (const c of ["tipo_de_opcional", "coste", "servicio", "coste_revisado_el"]) assert.ok(s[c], `${s.id}: falta ${c}`)
  }
  assert.ok(p.skills.some((s) => s.id === "drazo") && p.skills.some((s) => s.id === "hazlo-viral"))
})

test("novedades y fecha salen de la primera entrada del registro de cambios", () => {
  const e = primeraEntrada(readFileSync(join(PLUGIN, "CHANGELOG.md"), "utf8"))
  const p = json(join(PLUGIN, "paquete.json"))
  assert.equal(p.version, e.version)
  assert.equal(p.publicado_el, e.fecha)
  assert.deepEqual(p.novedades, e.novedades)
})

test("primeraEntrada: las líneas de «Equipo:» no son novedades", () => {
  const e = primeraEntrada("## 2.0.0 · 2027-01-01\n\n- Para ti.\n\nEquipo: cosas\n- interno\n\n## 1.0.0 · 2026-01-01\n\n- Vieja.\n")
  assert.deepEqual(e, { version: "2.0.0", fecha: "2027-01-01", novedades: ["Para ti."] })
})
