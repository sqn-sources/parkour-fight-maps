// Testy specifické pro tuto mapu. Obecné kontroly každé mapy (trasa, odrazové
// desky, hrazdy, boti, plánek) jsou v tests/maps.test.mjs.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import map from './index.ts'

const { court } = map

test('the court keeps five times the width and length of the real playground', () => {
  assert.ok(Math.abs(court.halfWidth * 2 - 5 * 33.6) < 0.001)
  assert.ok(Math.abs(court.halfDepth * 2 - 5 * 23.6) < 0.001)
})

test('the numbered route is long and high, with many tall towers around it', () => {
  assert.ok(court.route.length >= 25 && Math.max(...court.route.map((p) => p.top)) >= 24)
  assert.ok(court.pieces.filter((p) => p.kind === 'tower' && p.top >= 8).length >= 20)
  assert.ok(court.pads.length >= 2)
})
