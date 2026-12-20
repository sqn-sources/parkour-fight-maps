import { defineCourt, type Equipment, type SceneryContext, type Step } from '#sdk'
import { obrys, prekazky, vstupy, zony } from './prvky.ts'

// Lincoln Park, Somerville. Tréninkové jádro je skutečné hřiště z prvky.ts
// ve skutečné velikosti a orientaci. Kolem něj je herní plocha 14krát
// větší než opsaný obdélník hřiště, s věžemi číslované trasy (jen ve hře).
const training: Equipment[] = prekazky.flatMap((p) => p.dily)

// Střed skutečného hřiště na herní ploše.
const CORE: [number, number] = [-107.94, 0]

// Číslovaná trasa po věžích obíhá východní část herní plochy, skutečné
// hřiště leží na západě mimo ni.
const route: Step[] = [
  [0, 24, 1.05, 3.8, 2.4],
  [8, 24, 3],
  [16, 24, 5],
  [24, 24, 7],
  [32, 24, 9],
  [40, 24, 11],
  [48, 24, 13],
  [56, 24, 15],
  [64, 24, 17],
  [72, 24, 19],
  [80, 24, 21],
  [88, 24, 23],
  [96, 24, 25],
  [104, 24, 23.5],
  [112, 24, 22],
  [112, 16, 20.5],
  [112, 8, 19],
  [112, 0, 17.5],
  [112, -8, 16],
  [112, -16, 14.5],
  [112, -24, 13],
  [104, -24, 11.5],
  [96, -24, 10],
  [88, -24, 8.5],
  [80, -24, 7],
  [72, -24, 5.5],
  [64, -24, 4],
  [56, -24, 2.5],
]

// Obrubník skutečného povrchu, plochy jiného povrchu a vstupy.
function okoli({ batch: b }: SceneryContext) {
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
      0xa3a098,
      -Math.atan2(z2 - z1, x2 - x1),
    )
  }
  for (const s of zony) b.box(cx + s.x, 0.012, cz + s.z, s.w, 0.024, s.d, parseInt(s.barva.slice(1), 16))
  for (const v of vstupy) b.box(cx + v.x, 0.02, cz + v.z, 2.4, 0.04, 2.4, 0xa9a79f)
}

export default defineCourt({
  id: 'somerville-lincoln-park',
  name: 'Lincoln Park',
  city: 'Somerville',
  description: 'Parkourová plocha mezi basketbalem a skateparkem: stupňovitá betonová zeď, hrazdy a bloky',
  author: 'Parkour & Fight',
  order: 31,
  shape: 'rect',
  size: [9.38, 2.9],
  scale: 14,
  training,
  trainingAt: CORE,
  route,
  starter: 'vault',
  towers: { facades: [0xc9c6bd, 0xb3afa5], pitch: 2.6, joints: 0x8f8b82 },
  colors: { lawn: '#6f8f4a', surface: '#c9c6bd', edge: '#a3a098', plan: '#bdb9ae', menuGrass: '#5f8a45' },
  trees: {
    seed: 290,
    height: 7,
    menu: [
      [-20, -14],
      [-8, -15],
      [6, -14],
      [18, -13],
      [-26, 6],
      [26, 8],
    ],
  },
  menuZoom: 3.4,
  scenery: okoli,
})
