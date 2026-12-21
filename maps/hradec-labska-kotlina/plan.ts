import { localize, rail, type Box, type Equipment, type Text } from '#sdk'

// Survey points traced from the north-up plan. Keep the same shoreline for
// rendering, navigation, swimming, the fish and the in-game map.
export type Point = [number, number]
export const scale = 0.17
export const X = (u: number) => (u - 600) * scale
export const Z = (v: number) => (v - 700) * scale
export const point = ([u, v]: Point): Point => [X(u), Z(v)]
export const west: Point[] = [
  [-800, -900],
  [1530, -900],
  [1008, -275],
  [786, 0],
  [694, 112],
  [600, 216],
  [540, 313],
  [495, 405],
  [459, 510],
  [436, 617],
  [425, 730],
  [422, 845],
  [427, 971],
  [440, 1098],
  [445, 1214],
  [445, 1340],
  [432, 1450],
  [399, 1600],
  [280, 2300],
  [-800, 2300],
]
export const gardens: Point[] = [
  [1780, -900],
  [1235, -250],
  [1000, 0],
  [921, 100],
  [800, 366],
  [730, 416],
  [640, 477],
  [594, 551],
  [555, 661],
  [537, 771],
  [536, 892],
  [547, 1005],
  [566, 1111],
  [580, 1214],
  [587, 1281],
  [592, 1296],
  [602, 1301],
  [613, 1296],
  [622, 1283],
  [689, 1156],
  [765, 1017],
  [831, 915],
  [900, 836],
  [989, 760],
  [1088, 700],
  [1194, 651],
  [1310, 616],
  [1465, 595],
  [1720, 578],
  [2600, 555],
  [2600, -900],
]
export const east: Point[] = [
  [2600, 666],
  [1680, 686],
  [1480, 702],
  [1335, 735],
  [1210, 778],
  [1108, 833],
  [1009, 906],
  [920, 1010],
  [847, 1119],
  [763, 1264],
  [699, 1398],
  [650, 1550],
  [526, 2300],
  [2600, 2300],
]
export const banks = [west, gardens, east].map((ring) => ring.map(point))
export const paths: Point[][] = [
  [
    [1000, -220],
    [810, -20],
    [600, 216],
    [494, 380],
    [404, 594],
    [382, 819],
    [401, 1110],
    [406, 1330],
    [355, 1660],
  ],
  [
    [243, 442],
    [490, 327],
    [600, 216],
    [320, 152],
  ],
  [
    [332, 688],
    [377, 695],
    [395, 747],
  ],
  [
    [66, 381],
    [171, 498],
    [217, 611],
  ],
  [
    [220, 1490],
    [908, 1490],
  ],
  [
    [600, 216],
    [800, 366],
    [880, 216],
    [1016, 151],
    [1230, 190],
    [1264, 393],
    [1305, 620],
  ],
  [
    [800, 366],
    [687, 455],
    [611, 576],
    [578, 693],
    [568, 833],
    [578, 970],
    [598, 1114],
    [608, 1230],
    [604, 1285],
  ],
  [
    [800, 366],
    [714, 543],
    [604, 678],
    [578, 715],
  ],
  [
    [800, 366],
    [853, 438],
    [884, 517],
    [1025, 407],
    [1180, 299],
    [1230, 190],
  ],
  [
    [714, 543],
    [785, 613],
    [846, 587],
  ],
  [
    [884, 517],
    [925, 560],
    [1025, 407],
  ],
  [
    [885, 608],
    [847, 703],
    [797, 812],
    [743, 912],
    [663, 952],
  ],
  [
    [785, 613],
    [731, 701],
    [714, 817],
    [663, 952],
  ],
  [
    [847, 703],
    [784, 694],
    [731, 701],
  ],
  [
    [797, 812],
    [760, 828],
    [714, 817],
  ],
  [
    [743, 912],
    [682, 886],
    [578, 948],
  ],
  [
    [578, 948],
    [663, 952],
    [760, 988],
  ],
  [
    [925, 560],
    [938, 615],
    [1026, 573],
    [1107, 535],
    [1144, 490],
    [1185, 480],
    [1220, 563],
    [1210, 591],
    [1155, 618],
  ],
  [
    [1180, 299],
    [1170, 396],
    [1220, 563],
    [1088, 585],
    [969, 646],
    [847, 703],
    [918, 790],
  ],
  [
    [604, 1285],
    [638, 1186],
    [703, 1085],
    [760, 988],
    [855, 855],
    [983, 742],
    [1090, 671],
    [1220, 608],
    [1305, 600],
  ],
  [
    [595, 1085],
    [663, 1000],
    [703, 1085],
  ],
  [
    [601, 1165],
    [638, 1186],
  ],
  [
    [609, 1220],
    [638, 1186],
  ],
  [
    [1305, 600],
    [1327, 764],
    [1452, 833],
  ],
  [
    [1830, 710],
    [1485, 730],
    [1327, 764],
    [1127, 850],
    [982, 987],
    [850, 1194],
    [715, 1450],
    [646, 1690],
  ],
]
export const circles: Point[] = [
  [884, 563],
  [663, 1000],
]
for (const [x, z] of circles) {
  paths.push(
    Array.from({ length: 41 }, (_, i) => [
      x + 48 * Math.cos((i * Math.PI) / 20),
      z + 48 * Math.sin((i * Math.PI) / 20),
    ]),
  )
}
for (let i = 0; i < 5; i++) {
  const a = (i * Math.PI * 2) / 5
  paths.push([
    [663, 1000],
    [663 + Math.sin(a) * 48, 1000 - Math.cos(a) * 48],
  ])
}
export const trails = paths.map((p) => p.map(point))
export function inside(x: number, z: number, ring: Point[]) {
  let inRing = false
  for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
    const [ax, az] = ring[i],
      [bx, bz] = ring[j]
    if (az > z !== bz > z && x < ((bx - ax) * (z - az)) / (bz - az) + ax) inRing = !inRing
  }
  return inRing
}
export const land = (x: number, z: number) => banks.findIndex((r) => inside(x, z, r))
export function elevation(z: number) {
  const k = Math.max(0, Math.min(1, (-z - 18) / 30))
  const south = Math.max(0, Math.min(1, (z - Z(1360)) / (100 * scale)))
  return 0.88 + 2.32 * k * k * (3 - 2 * k) + 3.92 * south * south * (3 - 2 * south)
}
export const bridgeLength = 250 * scale
export const bridgeY = 3.2
export function bridgePoint(s: number, t: number): Point {
  return [X(600) + 0.8 * s - 0.6 * t, Z(216) + 0.6 * s + 0.8 * t]
}
export const across = (x: number, z: number) => 0.8 * (x - X(600)) + 0.6 * (z - Z(216))
export const along = (x: number, z: number) => -0.6 * (x - X(600)) + 0.8 * (z - Z(216))
export const waterHeight = (x: number, z: number) => (along(x, z) < 0 && z < Z(367) ? 1.86 : 0)
export function deck(x: number, z: number) {
  const s = across(x, z)
  return s >= -2 && s <= bridgeLength + 2 && Math.abs(along(x, z)) <= 2.6
}
export function footbridge(x: number, z: number) {
  const v = z / scale + 700
  return v >= 595 && v <= 770 && Math.abs(x - X(1305 + ((v - 600) * 22) / 164)) < 1.85
}
export const southBridge = (x: number, z: number) => Math.abs(z - Z(1490)) < 4.8 && x > X(374) && x < X(770)
export function floor(x: number, z: number) {
  if (deck(x, z)) return bridgeY
  if (Math.hypot(x - X(822), z - Z(652)) <= 4.6) return 1.28
  if (footbridge(x, z) || southBridge(x, z) || land(x, z) >= 0) return elevation(z)
  return -Infinity
}
export const obstacles: Box[] = []
function block(u: number, v: number, w: number, d: number, h: number) {
  const bottom = elevation(Z(v))
  obstacles.push({ x: X(u), z: Z(v), w, d, top: bottom + h, bottom: bottom - 0.08 })
}
export const courtBounds = { left: 213, right: 332, north: 611, south: 751 }
function wall(
  u: number,
  v: number,
  w: number,
  d: number,
  top: number,
  kind: 'panel' | 'vault' = 'panel',
): Equipment {
  return { kind, x: X(u), z: Z(v), w, d, top, bottom: 0 }
}
export const hradecPieces: Equipment[] = [
  wall(277, 728, 2.4, 2, 0.64, 'vault'),
  wall(277, 698, 1.48, 1.49, 1.08, 'vault'),
  wall(277, 668, 1.55, 1.42, 1.48),
  wall(277, 639, 1.5, 1.43, 2.02),
  wall(248, 639, 1.4, 1.42, 2.56),
  wall(248, 669, 1.41, 1.42, 2.05),
  wall(248, 700, 1.35, 0.32, 1.16),
  wall(248, 728, 1.2, 0.3, 0.94),
  wall(291, 620, 3.2, 0.32, 1.15),
]
for (const [v, h] of [
  [736, 2.32],
  [636, 2.41],
  [651, 2.24],
  [702, 1.02],
  [717, 0.82],
])
  hradecPieces.push(rail(X(309), Z(v), 3.15, 0, h))
for (const s of [-1, 1]) {
  hradecPieces.push(rail(X(309) + s * 1.575, Z(709.5), 0, 15 * scale, 0.82))
  hradecPieces.push(rail(X(227) + s * 0.68, Z(683), 0, 4.65, 0.77))
}
hradecPieces.push({ kind: 'beam', x: X(226), z: Z(637), w: 3.2, d: 0.34, top: 0.38, bottom: 0 })
export const courtBase = elevation(Z(courtBounds.north))
for (const o of hradecPieces) {
  const ground = elevation(o.z)
  obstacles.push({ x: o.x, z: o.z, w: o.w, d: o.d, bottom: ground + o.bottom, top: ground + o.top })
}
export const parkourCount = obstacles.length
block(1148, 515, 8.4, 12.4, 8)
block(938, 684, 12, 6, 4.6)
block(1480, 395, 46, 54, 13)
// Keep the apartment fronts behind the road, clear of the lawn on all sides.
for (const [u, v, w, d, h] of [
  [105, 212, 21, 13, 12],
  [10, 371, 21, 13, 14],
  [-33, 508, 14, 28, 12],
  [-29, 721, 14, 34, 11],
  [14, 926, 16, 22, 12],
  [97, 1060, 21, 13, 13],
  [141, 1210, 21, 13, 12],
])
  block(u, v, w, d, h)
for (let i = 0; i < 4; i++) block(1160 + i * 125, 1120 + (i % 2) * 110, 18, 14, 10)
export const destinations: {
  name: Text
  u: number
  v: number
  aim: [number, number]
  pitch: number
  depth?: number
}[] = [
  { name: 'Hučák', u: 480, v: 401, aim: [715, 296], pitch: 0.065 },
  { name: 'Parkour', u: 277, v: 766, aim: [277, 638], pitch: -0.1 },
  { name: 'Jiráskovy sady', u: 748, v: 584, aim: [844, 637], pitch: 0.04 },
  { name: { en: 'St. Nicholas', cs: 'Sv. Mikuláš' }, u: 1060, v: 600, aim: [1148, 515], pitch: 0.228 },
  { name: { en: 'Confluence', cs: 'Soutok' }, u: 566, v: 1465, aim: [607, 1180], pitch: -0.123 },
  {
    name: { en: 'Under the surface', cs: 'Pod hladinou' },
    u: 475,
    v: 840,
    aim: [482, 731],
    pitch: -0.15,
    depth: 2.1,
  },
  { name: { en: 'Across Hučák', cs: 'Přes Hučák' }, u: 584, v: 204, aim: [800, 366], pitch: -0.045 },
  { name: { en: 'Tip of the gardens', cs: 'Cíp sadů' }, u: 606, v: 1252, aim: [596, 1410], pitch: -0.14 },
]
/** Name of the place at x, z for the HUD. */
export function location(x: number, z: number) {
  return localize(place(x, z))
}
function place(x: number, z: number): Text {
  if (southBridge(x, z)) return { en: 'U Soutoku bridge', cs: 'Most U Soutoku' }
  if (deck(x, z)) return { en: 'Hučák bridge', cs: 'Most Hučák' }
  if (footbridge(x, z)) return { en: 'Footbridge over the Orlice', cs: 'Lávka přes Orlici' }
  if (z > Z(1160) && x > X(500) && x < X(720))
    return { en: 'Confluence of the Elbe and the Orlice', cs: 'Soutok Labe a Orlice' }
  if (z < Z(404) && Math.abs(across(x, z) - 25) < 33)
    return { en: 'Hučák hydroelectric plant', cs: 'Malá vodní elektrárna Hučák' }
  if (Math.hypot(x - X(270), z - Z(680)) < 17) return { en: 'Parkour park', cs: 'Parkourové hřiště' }
  if (Math.hypot(x - X(1148), z - Z(515)) < 22)
    return { en: 'St. Nicholas Church', cs: 'Kostel sv. Mikuláše' }
  const areas: Text[] = ['Labská kotlina', 'Jiráskovy sady', { en: 'Orlice avenue', cs: 'Alej u Orlice' }]
  return (
    areas[land(x, z)] ?? (x > X(620) && z < Z(1290) && z > Z(450) ? 'Orlice' : { en: 'Elbe', cs: 'Labe' })
  )
}
