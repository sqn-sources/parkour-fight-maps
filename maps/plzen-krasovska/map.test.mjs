// Testy specifické pro Krašovskou. Obecné kontroly každé mapy (trasa, odrazové
// desky, hrazdy, boti, plánek) jsou v tests/maps.test.mjs.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import map from './index.ts'
import { obrys, prekazky } from './prvky.ts'
import { planSvg } from './plan.ts'

const { court } = map

test('the court is six times the bounding box of the real surface', () => {
  assert.ok(Math.abs(court.halfWidth * 2 - 6 * 44.6) < 0.001)
  assert.ok(Math.abs(court.halfDepth * 2 - 6 * 15.7) < 0.001)
})

test('every obstacle has a stable id, a source and sits inside the real outline', () => {
  const inside = (x, z) => {
    let hit = false
    for (let i = 0, j = obrys.length - 1; i < obrys.length; j = i++) {
      const [xi, zi] = obrys[i]
      const [xj, zj] = obrys[j]
      if (zi > z !== zj > z && x < ((xj - xi) * (z - zi)) / (zj - zi) + xi) hit = !hit
    }
    return hit
  }
  prekazky.forEach((p, i) => {
    assert.equal(p.id, 'P' + String(i + 1).padStart(2, '0'))
    assert.ok(p.zdroj.length > 0 && p.dily.length > 0)
    for (const e of p.dily)
      for (const [dx, dz] of [
        [-1, -1],
        [1, -1],
        [-1, 1],
        [1, 1],
      ])
        assert.ok(inside(e.x + (dx * e.w) / 2, e.z + (dz * e.d) / 2), p.id + ' leaves the real surface')
  })
})

test('real obstacles do not overlap each other except inside one assembly', () => {
  const parts = prekazky.flatMap((p) => p.dily.filter((e) => e.bottom === 0).map((e) => ({ ...e, id: p.id })))
  for (let i = 0; i < parts.length; i++)
    for (let j = i + 1; j < parts.length; j++) {
      const a = parts[i]
      const b = parts[j]
      if (a.id === b.id) continue
      const apart = Math.abs(a.x - b.x) >= (a.w + b.w) / 2 || Math.abs(a.z - b.z) >= (a.d + b.d) / 2
      assert.ok(apart || a.kind === 'rail' || b.kind === 'rail', a.id + ' overlaps ' + b.id)
    }
})

test('the numbered route stays clear of the real playground', () => {
  const real = court.pieces.filter((p) => p.kind !== 'tower' && p.kind !== 'deck' && p.number === undefined)
  for (const p of court.route)
    for (const q of real)
      assert.ok(
        Math.abs(p.x - q.x) > (p.w + q.w) / 2 || Math.abs(p.z - q.z) > (p.d + q.d) / 2,
        'route step ' + p.number + ' overlaps a real piece at ' + q.x + ', ' + q.z,
      )
})

test('plan.svg is generated from the same inventory as the game', () => {
  const file = readFileSync(new URL('./plan.svg', import.meta.url), 'utf8')
  assert.equal(file, planSvg())
  for (const p of prekazky) assert.ok(file.includes('>' + p.id + '<'))
})
