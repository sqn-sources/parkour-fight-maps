import { defineCourt, piece, rail, type Equipment, type SceneryContext, type Step } from '#sdk'

// LEAP Parkour Park ve Westbourne Green u Harrow Road v Londýně, asi 700 m²
// lešení z hrazd, betonových bloků a stěn. Rozměry jsou odhadnuté z fotek.
// Souřadnice jsou v metrech, x míří na východ a z na jih.
const training: Equipment[] = [
  piece('panel', 0, 0, 3, 3, 2.2),
  // Lešení z hrazd ve třech výškách.
  rail(-6, -4, 3, 0, 2.6),
  rail(-6, -2, 3, 0, 2),
  rail(-6, 0, 3, 0, 1.4),
  rail(6, -4, 3, 0, 2.3),
  rail(6, -2, 3, 0, 1.6),
  // Stěny, zídky a šikmé bloky.
  piece('panel', -11, -5, 3.6, 0.5, 1.8),
  piece('panel', 11, -5, 3.6, 0.5, 2.4),
  piece('vault', -11, 0, 2.4, 0.5, 1.1),
  piece('vault', 11, 0, 2.4, 0.5, 1),
  piece('slope', -4, 5, 2.4, 1.4, 1.2),
  piece('slope', 4, 5, 2.4, 1.4, 0.9),
  piece('panel', -14.5, 5, 0.5, 4, 2.1),
  piece('panel', 14.5, 5, 0.5, 4, 1.7),
  rail(0, 7, 3, 0, 0.5),
  rail(-9, 7, 0, 2.4, 0.6),
  piece('beam', 9, 7.5, 3, 0.45, 0.6),
  piece('panel', 0, -6.5, 4, 0.5, 1.5),
]

// Číslovaná trasa stoupá od nízkého bloku k plošině ve výšce 24,4 m a zase klesá.
const route: Step[] = [
  [0, 41, 1.05, 3.8, 2.4],
  [0, 33, 3],
  [8, 33, 5.1],
  [8, 25, 7.1],
  [8, 17, 9.1],
  [0, 17, 11.3],
  [-8, 17, 13.4],
  [-16, 17, 14.9],
  [-16, 9, 16.7],
  [-16, 1, 18.5],
  [-8, 1, 20.4],
  [0, 1, 22.2],
  [0, -7, 24.4, 7, 7],
  [8, -7, 23.2],
  [16, -7, 21.1],
  [16, -15, 18.8],
  [16, -23, 16.9],
  [8, -23, 15],
  [0, -23, 13.2],
  [-8, -23, 11.3],
  [-16, -23, 9.1],
  [-16, -31, 7.1],
  [-8, -31, 4.9],
  [0, -31, 3.1],
  [0, -39, 1.5],
]

// Estakáda Westway na pilířích a brutalistní Trellick Tower nad parkem.
function westway({ batch: b, court }: SceneryContext) {
  const z = -court.bounds.z - 22
  b.box(0, 9, z, 320, 1.6, 22, 0x9a958b)
  b.box(0, 10.3, z - 10.6, 320, 1, 0.4, 0x7d786f)
  b.box(0, 10.3, z + 10.6, 320, 1, 0.4, 0x7d786f)
  for (let x = -150; x <= 150; x += 25) b.box(x, 4.1, z, 3, 8.2, 8, 0x8e897f)
  const t = z - 70
  b.box(70, 49, t, 40, 98, 12, 0x8e8a80)
  for (let y = 3; y < 96; y += 3) b.box(70, y, t + 6.02, 38, 1.3, 0.06, 0x4b5257)
  b.box(96, 53, t - 4, 8, 106, 8, 0x8e8a80)
  b.box(96, 103, t - 4, 12, 6, 12, 0x7f7b72)
  for (let y = 9; y < 96; y += 9) b.box(91, y, t - 4, 10, 2.4, 3, 0x7f7b72)
}

export default defineCourt({
  id: 'londyn-leap',
  name: 'LEAP Parkour Park',
  city: 'Londýn, Velká Británie',
  description: 'Lešení z hrazd, betonové bloky a stěny ve Westbourne Green',
  author: 'Parkour & Fight',
  order: 21,
  shape: 'rect',
  size: [17.5, 10],
  training,
  trainingAt: [-48, 20],
  route,
  sideRuns: [
    [42, 25, -1, 1, 17],
    [-30, -12, -1, -1, 13],
  ],
  starter: 'slope',
  towers: { facades: [0xa39d92, 0x847e74], pitch: 1.4 },
  colors: { lawn: '#6e8d4b', surface: '#46484b', edge: '#7c7f80', plan: '#5c5f62', menuGrass: '#557a4e' },
  trees: {
    seed: 2011,
    height: 7,
    menu: [
      [-17.5, -12.5],
      [-10.5, -12.5],
      [-3.5, -12.5],
      [3.5, -12.5],
      [10.5, -12.5],
      [17.5, -12.5],
      [-20.5, -3.3],
      [20.5, -3.3],
    ],
  },
  menuZoom: 4.8,
  scenery: westway,
})
