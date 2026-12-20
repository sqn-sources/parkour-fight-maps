import { defineCourt, type Equipment, type SceneryContext, type Step } from '#sdk'
import { obrys, prekazky, vstupy, zony } from './prvky.ts'

// Penzer Park, Langley. Tréninkové jádro je skutečné hřiště z prvky.ts
// ve skutečné velikosti a orientaci. Kolem něj je herní plocha 5krát
// větší než opsaný obdélník hřiště, s věžemi číslované trasy (jen ve hře).
const training: Equipment[] = prekazky.flatMap((p) => p.dily)

// Střed skutečného hřiště na herní ploše.
const CORE: [number, number] = [-97.44, 0]

// Číslovaná trasa po věžích obíhá východní část herní plochy, skutečné
// hřiště leží na západě mimo ni.
const route: Step[] = [
  [0, 56, 1.05, 3.8, 2.4],
  [8, 56, 3],
  [16, 56, 5],
  [24, 56, 7],
  [32, 56, 9],
  [40, 56, 11],
  [48, 56, 13],
  [56, 56, 15],
  [64, 56, 17],
  [72, 56, 19],
  [80, 56, 21],
  [88, 56, 23],
  [96, 56, 25],
  [104, 56, 23.5],
  [112, 56, 22],
  [120, 56, 20.5],
  [120, 48, 19],
  [120, 40, 17.5],
  [120, 32, 16],
  [120, 24, 14.5],
  [120, 16, 13],
  [120, 8, 11.5],
  [120, 0, 10],
  [120, -8, 8.5],
  [120, -16, 7],
  [120, -24, 5.5],
  [120, -32, 4],
  [120, -40, 2.5],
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
      0x8a8780,
      -Math.atan2(z2 - z1, x2 - x1),
    )
  }
  for (const s of zony) b.box(cx + s.x, 0.012, cz + s.z, s.w, 0.024, s.d, parseInt(s.barva.slice(1), 16))
  for (const v of vstupy) b.box(cx + v.x, 0.02, cz + v.z, 2.4, 0.04, 2.4, 0xa9a79f)
}

export default defineCourt({
  id: 'langley-penzer-park',
  name: 'Penzer Park',
  city: 'Langley',
  description: 'Největší venkovní parkourový park Kanady: trámy a plošiny ze žlutého cedru na pryži',
  author: 'Parkour & Fight',
  order: 30,
  shape: 'rect',
  size: [27.86, 15.18],
  scale: 5,
  training,
  trainingAt: CORE,
  route,
  starter: 'vault',
  towers: { facades: [0xc9a46e, 0xb08a5a], pitch: 2.4, joints: 0x7d6a4f },
  colors: { lawn: '#8d9a55', surface: '#45474b', edge: '#8a8780', plan: '#4b4d52', menuGrass: '#6f8a4a' },
  trees: {
    seed: 4748,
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
