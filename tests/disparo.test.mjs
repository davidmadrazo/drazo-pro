// Medida estática de las frases de ejemplo: están escritas en la skill que toca y no chocan con otra.
// No llama a ningún modelo: NO prueba que Claude atienda cada frase (eso es un eval vivo, pendiente).
// Uso: node --test tests/disparo.test.mjs
import assert from "node:assert/strict"
import { test } from "node:test"
import { frasesDeWhenToUse, json, norm, PLUGIN, skillsDelPaquete } from "./ayuda.mjs"
import { join } from "node:path"

const skills = skillsDelPaquete()
const ejemplos = json(new URL("./disparo/ejemplos.json", import.meta.url).pathname).skills
const dispara = (id) => (ejemplos[id].dispara === "@when_to_use" ? frasesDeWhenToUse(skills[id].fm) : ejemplos[id].dispara)

test("cada skill del paquete tiene sus ejemplos y al revés", () => {
  assert.deepEqual(Object.keys(ejemplos).sort(), Object.keys(skills).sort())
})

test("hazlo-viral tiene 12 frases como mínimo y drazo todas las de su when_to_use", () => {
  assert.ok(dispara("hazlo-viral").length >= 12)
  assert.ok(dispara("drazo").length >= 30)
})

for (const id of Object.keys(ejemplos)) {
  test(`${id}: cada frase de ejemplo está en su skill y en ninguna otra`, () => {
    for (const frase of dispara(id)) {
      assert.ok(skills[id].anuncio.includes(norm(frase)), `«${frase}» no está en el description ni en el when_to_use de ${id}`)
      for (const otra of Object.keys(skills)) {
        if (otra !== id) assert.ok(!skills[otra].anuncio.includes(norm(frase)), `«${frase}» (de ${id}) también aparece en ${otra}`)
      }
    }
  })
  test(`${id}: ninguna frase de no_dispara aparece en ninguna skill`, () => {
    for (const frase of ejemplos[id].no_dispara) {
      for (const otra of Object.keys(skills)) assert.ok(!skills[otra].anuncio.includes(norm(frase)), `«${frase}» aparece en ${otra}`)
    }
  })
}

test("las pendientes no cuentan: no están en ninguna skill ni en los usos", () => {
  const usos = json(join(PLUGIN, "paquete.json")).usos.map(norm)
  for (const e of Object.values(ejemplos)) {
    for (const frase of e.pendiente || []) {
      assert.ok(!usos.includes(norm(frase)))
      for (const s of Object.values(skills)) assert.ok(!s.anuncio.includes(norm(frase)))
    }
  }
})

test("los usos de paquete.json son frases de ejemplo de alguna skill", () => {
  const todas = new Set(Object.keys(ejemplos).flatMap((id) => dispara(id).map(norm)))
  for (const u of json(join(PLUGIN, "paquete.json")).usos) assert.ok(todas.has(norm(u)), `«${u}» no dispara ninguna skill`)
})

test("la frase «Pruébala» de cada skill es una de sus frases de ejemplo", () => {
  for (const s of json(join(PLUGIN, "paquete.json")).skills) assert.ok(dispara(s.id).map(norm).includes(norm(s.prueba)), `${s.id}: «${s.prueba}»`)
})
