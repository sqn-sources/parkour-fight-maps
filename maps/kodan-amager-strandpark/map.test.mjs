// Testy specifické pro mapu Amager Strandpark. Obecné kontroly každé mapy (trasa,
// hrazdy, boti, plánek) jsou v tests/maps.test.mjs.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import map from './index.ts'
import { dily, obrys, prekazky, trasa } from './prvky.ts'
import { planSvg } from './plan.ts'

const { court } = map

test('the playground is shown at its real size, without game towers', () => {
  assert.equal(court.halfWidth, Math.max(...obrys.map((p) => Math.abs(p[0]))))
  assert.equal(court.halfDepth, Math.max(...obrys.map((p) => Math.abs(p[1]))))
  assert.equal(court.pieces, dily)
  assert.ok(court.pieces.every((e) => e.kind !== 'tower' && e.kind !== 'deck'))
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

test('real obstacles do not overlap each other', () => {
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

test('the numbered route uses only real obstacles', () => {
  assert.equal(court.route, trasa)
  assert.ok(trasa.length >= 1)
  trasa.forEach((e, i) => {
    assert.equal(e.number, i + 1)
    assert.ok(dily.includes(e))
  })
  assert.equal(trasa[0].x, 0)
})

test('plan.svg is generated from the same inventory as the game', () => {
  const file = readFileSync(new URL('./plan.svg', import.meta.url), 'utf8')
  assert.equal(file, planSvg())
  for (const p of prekazky) assert.ok(file.includes('>' + p.id + '<'))
})
