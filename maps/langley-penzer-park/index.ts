import * as T from 'three'
import { defineCourt, piece, rail, type Equipment, type SceneryContext, type Step } from '#sdk'

// Parkourový park v Penzer Action Parku v Langley u Vancouveru, otevřený v roce 2017.
// Dvě dráhy s překážkami ze žlutého cedru stojí na pryžovém povrchu. Rozměry
// jsou odhadnuté z fotek. Souřadnice jsou v metrech, x míří na východ a z na jih.
const training: Equipment[] = [
  // Dvě dráhy s cedrovými stěnami a zídkami.
  ...Array.from({ length: 6 }, (_, i) => piece('beam', -12 + i * 4.8, -4, 0.5, 3, 0.7 + (i % 3) * 0.35)),
  ...Array.from({ length: 6 }, (_, i) => piece('vault', -12 + i * 4.8, 4, 0.5, 3, 0.9 + (i % 2) * 0.3)),
  rail(-6, -9, 3, 0, 1.5),
  rail(0, -9, 4, 0, 2.3),
  rail(6, -9, 3, 0, 2.1),
  piece('panel', -14, 9, 3, 0.5, 2.2),
  piece('panel', 14, 9, 3, 0.5, 1.8),
  piece('slope', 0, 9.5, 3, 1.6, 1.2),
  piece('post', -7, 10, 0.5, 0.5, 0.6),
  piece('post', -5.5, 10, 0.5, 0.5, 0.9),
  piece('post', -4, 10, 0.5, 0.5, 1.2),
  rail(7, 11, 3, 0, 0.5),
]

// Číslovaná trasa stoupá od nízkého bloku k plošině ve výšce 24,7 m a zase klesá.
const route: Step[] = [
  [0, 41, 1.05, 3.8, 2.4],
  [0, 33, 3],
  [-8, 33, 5.1],
  [-8, 25, 7.2],
  [-8, 17, 9.2],
  [0, 17, 11.4],
  [8, 17, 13.6],
  [16, 17, 15.1],
  [16, 9, 16.9],
  [16, 1, 18.7],
  [8, 1, 20.6],
  [0, 1, 22.4],
  [0, -7, 24.7, 7, 7],
  [-8, -7, 23.5],
  [-16, -7, 21.3],
  [-16, -15, 19],
  [-16, -23, 17.1],
  [-8, -23, 15.2],
  [0, -23, 13.3],
  [8, -23, 11.4],
  [16, -23, 9.2],
  [16, -31, 7.2],
  [8, -31, 4.9],
  [0, -31, 3.1],
  [0, -39, 1.5],
]

// Douglasky kolem parku, pumptrack a zasněžená sopka Mount Baker na obzoru.
function pacificNorthwest({ batch: b, court, rand }: SceneryContext) {
  const cone = new T.ConeGeometry(1, 1, 8)
  for (let i = 0; i < 60; i++) {
    const x = rand() * 300 - 150
    const z = -court.bounds.z - 12 - rand() * 60
    const h = 18 + rand() * 14
    b.cylinder(x, h * 0.15, z, 0.5, h * 0.3, 0x5a4330)
    b.add(cone, x, h * 0.6, z, h * 0.22, h * 0.8, h * 0.22, 0x2f5134)
  }
  for (let i = 0; i < 8; i++) b.stone(-40 + i * 11, -0.4, court.bounds.z + 18, 6, 2, 5, 0x8a6f4c)
  b.add(cone, 240, 60, -420, 260, 140, 260, 0x6f7f8a)
  b.add(cone, 240, 112, -420, 80, 36, 80, 0xf2f4f5)
}

export default defineCourt({
  id: 'langley-penzer-park',
  name: 'Penzer Park',
  city: 'Langley, Kanada',
  description: 'Největší venkovní parkourový park v Kanadě z cedrového dřeva',
  author: 'Parkour & Fight',
  order: 25,
  shape: 'rect',
  size: [17, 13.5],
  training,
  trainingAt: [48, 20],
  route,
  sideRuns: [
    [-42, 25, -1, -1, 17],
    [30, -12, -1, 1, 13],
  ],
  starter: 'slope',
  towers: { facades: [0xc9b48a, 0xa8926a], pitch: 0.8 },
  colors: { lawn: '#5f8a45', surface: '#4f6b5a', edge: '#6b5a40', plan: '#5f7d6a', menuGrass: '#4a7540' },
  trees: {
    seed: 2017,
    height: 9,
    menu: [
      [-17, -16],
      [-10.2, -16],
      [-3.4, -16],
      [3.4, -16],
      [10.2, -16],
      [17, -16],
      [-20, -4.5],
      [20, -4.5],
    ],
  },
  menuZoom: 4.6,
  scenery: pacificNorthwest,
})
