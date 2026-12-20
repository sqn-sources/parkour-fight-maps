import { defineCourt, type Equipment, type SceneryContext, type Step } from '#sdk'
import { obrys, piskoveZony, prekazky, vstupy } from './prvky.ts'

// Parkourové hřiště Krašovská v Plzni-Bolevci. Tréninkové jádro je skutečné
// hřiště z prvky.ts ve skutečné velikosti a orientaci. Kolem něj je herní
// plocha šestkrát větší než opsaný obdélník hřiště, s věžemi číslované trasy.
const training: Equipment[] = prekazky.flatMap((p) => p.dily)

// Střed skutečného hřiště na herní ploše.
const CORE: [number, number] = [-70, 22]

// Číslovaná trasa vede od jihu podél východní strany k plošině ve 25 m a po
// severní straně zpět na západ. Skutečné hřiště leží jihozápadně od ní.
const route: Step[] = [
  [0, 38, 1.05, 3.8, 2.4],
  [0, 30, 3],
  [8, 30, 5],
  [16, 30, 7],
  [24, 30, 9],
  [32, 30, 11],
  [32, 22, 13],
  [40, 22, 15],
  [48, 22, 17],
  [56, 22, 19],
  [56, 14, 21],
  [64, 14, 23],
  [64, 6, 25, 7, 7],
  [64, -2, 24],
  [56, -2, 22.5],
  [48, -2, 21],
  [40, -2, 19.5],
  [32, -2, 18],
  [24, -2, 16.5],
  [16, -2, 15],
  [8, -2, 13.5],
  [0, -2, 12],
  [-8, -2, 10.5],
  [-16, -2, 9],
  [-16, -10, 7.5],
  [-24, -10, 6],
  [-32, -10, 4.5],
  [-32, -18, 3],
  [-32, -26, 1.6],
]

const TARTAN_EDGE = 0x8e8d86
const SAND = 0xd9b77a

// Obrubník skutečného povrchu, písek, schody k ulici a okolí: ulice Krašovská,
// přízemní budovy Krašovská Aktivity centra a panelové domy sídliště Bolevec.
function bolevec({ batch: b, court }: SceneryContext) {
  const [cx, cz] = CORE
  for (let i = 0; i < obrys.length; i++) {
    const [x1, z1] = obrys[i]
    const [x2, z2] = obrys[(i + 1) % obrys.length]
    const len = Math.hypot(x2 - x1, z2 - z1)
    b.box(
      cx + (x1 + x2) / 2,
      0.04,
      cz + (z1 + z2) / 2,
      len + 0.3,
      0.08,
      0.3,
      TARTAN_EDGE,
      -Math.atan2(z2 - z1, x2 - x1),
    )
  }
  for (const s of piskoveZony) b.box(cx + s.x, 0.01, cz + s.z, s.w, 0.02, s.d, SAND)
  for (const v of vstupy) {
    for (let k = 0; k < 4; k++)
      b.box(cx + v.x, 0.02, cz + v.z + 0.9 + k * 0.4, v.w, 0.04, 0.38, k % 2 ? 0xb4b2aa : 0xa9a79f)
  }

  const south = court.bounds.z
  b.box(0, 0.02, south + 9, 400, 0.04, 8, 0x55575a)
  b.box(0, 0.08, south + 4.6, 400, 0.16, 0.3, 0xb7b5ad)
  b.box(0, 0.08, south + 13.4, 400, 0.16, 0.3, 0xb7b5ad)
  // Přízemní pavilony centra s dřevěným obkladem a tmavým soklem.
  for (let i = 0; i < 4; i++) {
    const x = -120 + i * 34
    b.box(x, 1.8, south + 26, 28, 3.6, 12, 0xc9a66b)
    b.box(x, 0.5, south + 26, 28.2, 1, 12.2, 0x3f4448)
    b.box(x, 3.75, south + 26, 28.6, 0.3, 12.6, 0x55595c)
    for (let dx = -12; dx <= 12; dx += 3) b.box(x + dx, 2, south + 19.98, 1.8, 1.5, 0.06, 0x2f3a40)
  }
  // Panelové domy: okrové a bělorůžové dvanáctipatrové bloky.
  const blocks: [number, number, number, number][] = [
    [-150, 58, 60, 0xd9a24e],
    [-80, 70, 60, 0xe2b866],
    [-10, 62, 48, 0xe7d9d4],
    [60, 74, 60, 0xd9a24e],
    [130, 60, 48, 0xe7d9d4],
  ]
  for (const [x, dz, w, c] of blocks) {
    const z = south + dz
    const h = 37
    b.box(x, h / 2, z, w, h, 12, c)
    for (let y = 2.2; y < h - 1; y += 2.9) {
      b.box(x, y, z - 6.02, w - 2, 1.2, 0.06, 0x4d5a60)
      b.box(x, y - 0.95, z - 6.04, w, 0.25, 0.06, 0xf1ece0)
    }
    b.box(x, h + 0.5, z, w + 0.4, 1, 12.4, 0x6b6e70)
  }
}

export default defineCourt({
  id: 'plzen-krasovska',
  name: 'Krašovská',
  city: 'Plzeň',
  description:
    'Největší parkourové hřiště v Česku: ocelové krychle, betonové rámy a akátové trámy na tartanu',
  author: 'Parkour & Fight',
  order: 10,
  shape: 'rect',
  size: [22.3, 7.85],
  scale: 6,
  training,
  trainingAt: CORE,
  route,
  sideRuns: [
    [96, 30, -1, 1, 13],
    [-60, -6, -1, -1, 11],
  ],
  starter: 'vault',
  towers: { facades: [0xd9a24e, 0xc7c2b6], pitch: 2.9, joints: 0x8f8a7f },
  colors: { lawn: '#8b9a52', surface: '#a85540', edge: '#9a9a92', plan: '#b05a45', menuGrass: '#6f8a4a' },
  trees: {
    seed: 1696,
    height: 7,
    // Na jihu, kde je ulice a centrum, stromy nestojí.
    clearing: (_x, z) => z > 40,
    menu: [
      [-24, -12],
      [-14, -11],
      [-4, -11],
      [8, -12],
      [18, -12],
      [27, -8],
      [-27, -4],
    ],
  },
  menuZoom: 3.4,
  scenery: bolevec,
})
