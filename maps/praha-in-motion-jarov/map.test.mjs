// Testy specifické pro halu In Motion na Jarově. Obecné kontroly každé mapy
// (trasa, hrazdy, boti, místa na plánku) jsou v tests/maps.test.mjs.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import map from './index.ts'
import { hala, prekazky } from './prvky.ts'
import { planSvg } from './plan.ts'

test('the hall has the documented floor area of 504 m²', () => {
  assert.ok(Math.abs(hala.x * 2 * hala.z * 2 - hala.plocha) < 0.5)
  assert.equal(map.court.halfWidth, hala.x)
  assert.equal(map.court.halfDepth, hala.z)
})

test('every obstacle has a stable id, a source and stays inside the hall', () => {
  prekazky.forEach((p, i) => {
    assert.equal(p.id, 'P' + String(i + 1).padStart(2, '0'))
    assert.ok(p.zdroj.length > 0)
    assert.ok(
      Math.abs(p.x) + p.w / 2 <= hala.x && Math.abs(p.z) + p.d / 2 <= hala.z,
      p.id + ' leaves the hall',
    )
  })
})

test('obstacles stand apart and nothing reaches the roof trusses', () => {
  const parts = prekazky.flatMap((p) =>
    (p.dily.length ? p.dily : [{ ...p, kind: 'floor' }]).map((e) => ({ ...e, id: p.id })),
  )
  for (const e of parts) assert.ok(e.top === undefined || e.top < hala.vazniky - 2.5, e.id + ' is too tall')
  const solid = parts.filter((e) => e.kind !== 'floor' || e.id === 'P02')
  for (let i = 0; i < solid.length; i++)
    for (let j = i + 1; j < solid.length; j++) {
      const a = solid[i]
      const b = solid[j]
      if (a.id === b.id) continue
      const apart = Math.abs(a.x - b.x) >= (a.w + b.w) / 2 || Math.abs(a.z - b.z) >= (a.d + b.d) / 2
      assert.ok(apart, a.id + ' overlaps ' + b.id)
    }
})

test('the numbered route uses only real blocks of the hall', () => {
  const ids = new Set(prekazky.flatMap((p) => p.dily))
  assert.equal(map.court.route.length, 8)
  for (const step of map.court.route) assert.ok(ids.has(step))
  assert.equal(map.court.route[0].x, 0)
})

test('plan.svg is generated from the same inventory as the game', () => {
  const file = readFileSync(new URL('./plan.svg', import.meta.url), 'utf8')
  assert.equal(file, planSvg())
  for (const p of prekazky) assert.ok(file.includes('>' + p.id + '<'))
})
