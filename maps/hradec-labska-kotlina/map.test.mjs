// Testy specifické pro Labskou kotlinu. Obecné kontroly každé mapy jsou v tests/maps.test.mjs.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { localize } from '#sdk'
import { kit, standAtBar, step, barsOf } from '#sdk/testing'
import { RiverWalk } from './walk.ts'
import { anatomy, shoals, species } from './fish.ts'
import {
  bridgePoint,
  bridgeLength,
  deck,
  land,
  X,
  Z,
  destinations,
  waterHeight,
  floor,
  obstacles,
  parkourCount,
  along,
  courtBounds,
  courtBase,
  hradecPieces,
  scale,
  trails,
} from './plan.ts'
import { riverMap } from './map.ts'

const spec = kit()
function walkTo(start, end, validate, solids) {
  const walk = new RiverWalk(solids)
  const p = walk.body
  const [x, z] = start
  Object.assign(p, { x, z, y: floor(x, z), yaw: Math.atan2(x - end[0], z - end[1]) })
  const keys = new Set(['KeyW'])
  for (let i = 0; i < 2400; i++) {
    walk.update(1 / 120, keys, spec)
    validate(walk)
    if (Math.hypot(p.x - end[0], p.z - end[1]) < 0.08) return
  }
  assert.fail('Failed to reach ' + end + ' from ' + start)
}
test('Hučák crosses open water on foot both ways, with no jump or swim', () => {
  const a = bridgePoint(-3, 0),
    b = bridgePoint(bridgeLength + 3, 0)
  assert.equal(land(...a), 0)
  assert.equal(land(...b), 1)
  assert.equal(land(...bridgePoint(17, 0)), -1)
  for (const [from, to] of [
    [a, b],
    [b, a],
  ])
    walkTo(from, to, ({ body: p, swimming }) => {
      assert.equal(swimming, false)
      assert.equal(p.grounded, true)
      assert.ok(Math.abs(p.y - 3.2) < 0.01)
      assert.ok(Math.abs(along(p.x, p.z)) < 0.01)
    })
})
test('the Orlice footbridge and downstream bridge connect the other banks', () => {
  for (const [a, b] of [
    [
      [1305, 600],
      [1327, 764],
    ],
    [
      [385, 1490],
      [750, 1490],
    ],
  ]) {
    walkTo([X(a[0]), Z(a[1])], [X(b[0]), Z(b[1])], (w) => assert.ok(w.body.grounded && !w.swimming))
  }
})
test('the two channels merge downstream of the tip of the park', () => {
  assert.deepEqual(
    [471, 605, 667].map((u) => land(X(u), Z(1240))),
    [-1, 1, -1],
  )
  assert.deepEqual(
    [471, 605, 667].map((u) => land(X(u), Z(1350))),
    [-1, -1, -1],
  )
  assert.ok(obstacles.slice(0, parkourCount).every((o) => land(o.x, o.z) === 0))
  assert.equal(deck(X(482), Z(855)), false)
})
test('every map destination has a valid spawn and matching travel action', () => {
  const html = riverMap(0, 0, 0)
  destinations.forEach((s, i) => {
    const walk = new RiverWalk()
    walk.visit(i)
    assert.ok(Number.isFinite(walk.body.y))
    assert.equal(!!s.depth, walk.swimming)
    assert.ok(html.includes('data-action="visit-' + i + '"'))
    assert.ok(html.includes(localize(s.name)))
  })
})
test('walk into the river, dive, surface and swim ashore', () => {
  const w = new RiverWalk(),
    p = w.body
  Object.assign(p, { x: X(405), z: Z(845), y: 0.88, yaw: -Math.PI / 2 })
  function tick(n, ...keys) {
    const held = new Set(keys)
    for (let i = 0; i < n; i++) w.update(1 / 120, held, spec)
  }
  tick(172, 'KeyW')
  assert.ok(w.swimming)
  tick(250, 'KeyC')
  assert.ok(p.y + p.viewHeight < -2.9)
  tick(250, 'Space')
  assert.ok(p.y + p.viewHeight > 0)
  tick(725, 'KeyW')
  assert.ok(!w.swimming && p.grounded)
  assert.equal(land(p.x, p.z), 1)
})
test('fish stay in the water over complete circuits and have finite 3D geometry', () => {
  const fish = shoals()
  for (let i = 0; i < species.length; i++) {
    assert.ok(fish.some((f) => f.id === i))
    const g = anatomy(i)
    for (const a of Object.values(g.attributes)) assert.ok(a.array.every(Number.isFinite))
    assert.ok(g.index.array.every((v) => v < g.attributes.position.count))
  }
  for (const f of fish) {
    for (let t = 0; t < 150; t += 0.67) {
      const p = f.position(t)
      assert.ok(p.y < waterHeight(p.x, p.z) && p.y > -4)
      assert.equal(land(p.x, p.z), -1)
      assert.ok(p.distanceTo(f.position(t + 0.1)) < 0.42)
    }
  }
})
test('the first parkour wall supports a vault and a landing', () => {
  const w = new RiverWalk()
  w.visit(1)
  const p = w.body,
    forward = new Set(['KeyW'])
  for (let i = 0; i < 148; i++) w.update(1 / 120, forward, spec)
  const wall = obstacles[0]
  assert.ok(p.z > wall.z + wall.d / 2)
  p.jump()
  forward.add('Space')
  for (let i = 0; i < 36; i++) w.update(1 / 120, forward, spec)
  assert.ok(p.grounded)
  assert.equal(p.y, wall.top)
})
test('the park scenery leaves both bridge approaches and map destinations unobstructed', async () => {
  const { park } = await import('./park.ts')
  const { Scene } = await import('three')
  const ctx = new Proxy({}, { get: () => () => {} })
  const original = globalThis.document
  try {
    globalThis.document = { createElement: () => ({ getContext: () => ctx }) }
    const solids = park(new Scene())
    for (const [i, s] of destinations.entries()) {
      const w = new RiverWalk(solids)
      w.visit(i)
      const p = w.body
      for (let j = 0; j < 60; j++) w.update(1 / 120, new Set(), spec)
      assert.ok(Math.hypot(p.x - X(s.u), p.z - Z(s.v)) < 0.01, localize(s.name))
    }
    for (const [start, end] of [
      [bridgePoint(-3, 0), bridgePoint(bridgeLength + 3, 0)],
      [
        [X(1305), Z(600)],
        [X(1327), Z(764)],
      ],
      [
        [X(385), Z(1490)],
        [X(750), Z(1490)],
      ],
    ]) {
      walkTo(start, end, (w) => assert.ok(w.body.grounded && !w.swimming), solids)
    }
  } finally {
    if (original === undefined) delete globalThis.document
    else globalThis.document = original
  }
})

test('Hradec keeps a compact court with low walls and full-height exercise bars', () => {
  const { left, right, north, south } = courtBounds
  assert.ok(Math.abs((right - left) * scale - 20.23) < 0.001)
  assert.ok(Math.abs((south - north) * scale - 23.8) < 0.001)
  assert.ok(hradecPieces.every((p) => p.top < 3))
  assert.ok(hradecPieces.filter((p) => p.kind === 'rail' && p.top >= 2).length >= 3)
})
test('the Hradec training surface has a clear lawn separating it from apartment buildings', () => {
  const { left, right, north, south } = courtBounds
  const gap = (x, z, halfW = 0, halfD = 0) =>
    Math.hypot(
      Math.max(0, X(left) - x - halfW, x - X(right) - halfW),
      Math.max(0, Z(north) - z - halfD, z - Z(south) - halfD),
    )
  for (const p of hradecPieces) {
    assert.ok(p.x - p.w / 2 > X(left) && p.x + p.w / 2 < X(right))
    assert.ok(p.z - p.d / 2 > Z(north) && p.z + p.d / 2 < Z(south))
  }
  for (const b of obstacles.slice(parkourCount)) assert.ok(gap(b.x, b.z, b.w / 2, b.d / 2) >= 30)
  for (const trail of trails)
    for (let j = 1; j < trail.length; j++) {
      const [x, z] = trail[j - 1],
        [xx, zz] = trail[j]
      for (let i = 0; i <= 100; i++) {
        const u = x + ((xx - x) * i) / 100,
          v = z + ((zz - z) * i) / 100
        assert.ok(u <= X(left) || u >= X(right) || v <= Z(north) || v >= Z(south))
      }
    }
})
test('only high bars trigger a grip and Space kicks away without an immediate re-grab', () => {
  const w = new RiverWalk(),
    p = w.body
  const low = hradecPieces.find((o) => o.kind === 'rail' && o.top < 1.2)
  standAtBar(w, { x: low.x, z: low.z, base: courtBase, horizontal: low.w > low.d })
  step(w, 70, 'KeyE')
  assert.ok(!p.bar)
  standAtBar(w, barsOf(w)[0])
  step(w, 120, 'KeyE')
  const z = p.z
  p.jump()
  step(w, 15, 'Space', 'KeyE')
  assert.ok(!p.bar && p.vy > 0 && p.z > z)
  step(w, 240)
  assert.ok(p.grounded && !p.stowed)
})
