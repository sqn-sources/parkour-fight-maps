import { defineCourt, type Equipment, type SceneryContext, type Step } from '#sdk'
import { obrys, prekazky, vstupy, zony } from './prvky.ts'

// Furuset, Oslo. Tréninkové jádro je skutečné hřiště z prvky.ts
// ve skutečné velikosti a orientaci. Kolem něj je herní plocha 9krát
// větší než opsaný obdélník hřiště, s věžemi číslované trasy (jen ve hře).
const training: Equipment[] = prekazky.flatMap((p) => p.dily)

// Střed skutečného hřiště na herní ploše.
const CORE: [number, number] = [-52, 0]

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
  [56, 48, 17],
  [56, 40, 19],
  [56, 32, 21],
  [56, 24, 23],
  [56, 16, 25],
  [56, 8, 23.5],
  [56, 0, 22],
  [56, -8, 20.5],
  [56, -16, 19],
  [56, -24, 17.5],
  [56, -32, 16],
  [56, -40, 14.5],
  [56, -48, 13],
  [56, -56, 11.5],
  [56, -64, 10],
  [48, -64, 8.5],
  [40, -64, 7],
  [32, -64, 5.5],
  [24, -64, 4],
  [16, -64, 2.5],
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
      0x9c9483,
      -Math.atan2(z2 - z1, x2 - x1),
    )
  }
  for (const s of zony) b.box(cx + s.x, 0.012, cz + s.z, s.w, 0.024, s.d, parseInt(s.barva.slice(1), 16))
  for (const v of vstupy) b.box(cx + v.x, 0.02, cz + v.z, 2.4, 0.04, 2.4, 0xa9a79f)
}

export default defineCourt({
  id: 'oslo-furuset',
  name: 'Furuset',
  city: 'Oslo',
  description: 'Parkourové lešení z ocelových tyčí a vysoké kůly na štěrku ve Verdensparken',
  author: 'Parkour & Fight',
  order: 32,
  shape: 'rect',
  size: [8.25, 8.52],
  scale: 9,
  training,
  trainingAt: CORE,
  route,
  starter: 'vault',
  towers: { facades: [0xb9b4aa, 0x9f9a90], pitch: 2.8, joints: 0x7b776f },
  colors: { lawn: '#5f8a3e', surface: '#d8cba4', edge: '#9c9483', plan: '#cbbd95', menuGrass: '#4f7f38' },
  trees: {
    seed: 1001,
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
