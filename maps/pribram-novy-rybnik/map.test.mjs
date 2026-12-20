// Testy specifické pro tuto mapu. Obecné kontroly každé mapy (trasa, odrazové
// desky, hrazdy, boti, plánek) jsou v tests/maps.test.mjs.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import map from './index.ts'

const { court } = map

test('the court keeps 6 times the width and length of the real playground', () => {
  assert.ok(Math.abs(court.halfWidth * 2 - 6 * 25) < 0.001)
  assert.ok(Math.abs(court.halfDepth * 2 - 6 * 16.8) < 0.001)
})

test('the numbered route is long and high, with many tall towers around it', () => {
  assert.ok(court.route.length >= 25 && Math.max(...court.route.map((p) => p.top)) >= 22)
  assert.ok(court.pieces.filter((p) => p.kind === 'tower' && p.top >= 8).length >= 20)
  assert.ok(court.pads.length >= 2)
})

test('the real playground sits apart from the numbered route', () => {
  const real = court.pieces.filter((p) => p.kind !== 'tower' && p.kind !== 'deck' && p.number === undefined)
  for (const p of court.route)
    for (const q of real)
      assert.ok(
        Math.abs(p.x - q.x) > (p.w + q.w) / 2 || Math.abs(p.z - q.z) > (p.d + q.d) / 2,
        'route step ' + p.number + ' overlaps a real piece at ' + q.x + ', ' + q.z,
      )
})
