import { defineCourt, piece, rail, type Equipment, type SceneryContext, type Step } from '#sdk'

// Parkourové hřiště u ZŠ Kupeckého na Jižním Městě, první v Česku tištěné z betonu
// na 3D tiskárně (2021). Čtrnáct bloků je odhadnutých z fotek. Souřadnice jsou
// v metrech, x míří na východ a z na jih.
const training: Equipment[] = [
  piece('print', 0, 0, 2.2, 1.6, 1.6),
  piece('print', -3, -1, 1.5, 1.5, 2.1),
  piece('print', 3, -1, 1.5, 1.5, 1.2),
  piece('print', -6, 1.5, 1.3, 2, 1.6),
  piece('print', 6, 1.5, 1.3, 2, 1.9),
  piece('print', 0, 3.6, 1.8, 1, 0.7),
  piece('print', -3.2, 4.4, 1.6, 1, 1),
  piece('print', 3.2, 4.4, 1.6, 1, 0.9),
  piece('print', -6.6, -3.6, 2.2, 1, 1.3),
  piece('print', 6.6, -3.6, 2.2, 1, 2.4),
  piece('print', 0, -3.8, 2.6, 1, 1.8),
  piece('print', -3.4, -4.6, 1.6, 1, 1.4),
  piece('print', 3.4, -4.6, 1.6, 1, 1.1),
  piece('print', -6.8, 4.6, 1.2, 1.2, 0.6),
  rail(0, -5.6, 3, 0, 2.2),
]

// Číslovaná trasa stoupá od nízkého bloku k plošině ve výšce 25 m a zase klesá.
const route: Step[] = [
  [0, 41, 1.05, 3.8, 2.4],
  [0, 33, 3.1],
  [8, 33, 5.2],
  [8, 25, 7.3],
  [8, 17, 9.3],
  [0, 17, 11.5],
  [-8, 17, 13.7],
  [-16, 17, 15.3],
  [-16, 9, 17.1],
  [-16, 1, 18.9],
  [-8, 1, 20.8],
  [0, 1, 22.7],
  [0, -7, 25, 7, 7],
  [8, -7, 23.7],
  [16, -7, 21.5],
  [16, -15, 19.2],
  [16, -23, 17.3],
  [8, -23, 15.4],
  [0, -23, 13.4],
  [-8, -23, 11.5],
  [-16, -23, 9.3],
  [-16, -31, 7.3],
  [-8, -31, 5],
  [0, -31, 3.2],
  [0, -39, 1.5],
]

// Věžáky a dlouhé panelové domy Jižního Města, nízká budova školy.
function southTown({ batch: b, court, rand }: SceneryContext) {
  const z = -court.bounds.z - 28
  b.box(0, 5, z, 60, 10, 14, 0xe3d7b8)
  for (let i = -12; i <= 12; i++) b.box(i * 2.3, 5.5, z + 7.02, 1.4, 1.7, 0.06, 0x4d5a60)
  for (let i = 0; i < 9; i++) {
    const x = -140 + i * 35 + rand() * 6
    const h = 30 + Math.round(rand() * 3) * 6
    const zz = z - 40 - (i % 3) * 18
    b.box(x, h / 2, zz, 18, h, 18, [0xd6d0c4, 0xc3ccd2, 0xd9c9a6][i % 3])
    for (let y = 2; y < h - 1; y += 2.8) b.box(x, y, zz + 9.02, 16, 1.1, 0.06, 0x56636b)
  }
}

export default defineCourt({
  id: 'praha-jizni-mesto',
  name: 'Kupeckého',
  city: 'Praha 11',
  description: 'Parkourové hřiště ze 14 bloků 3D tištěného betonu',
  author: 'Parkour & Fight',
  order: 12,
  shape: 'rect',
  size: [9, 6.4],
  scale: 8,
  training,
  trainingAt: [-48, 20],
  route,
  sideRuns: [
    [42, 25, -1, 1, 17],
    [-30, -12, -1, -1, 13],
  ],
  starter: 'print',
  towers: { facades: [0xd8d4c8, 0xb9b4a6], pitch: 0.05, joints: 0xa29d91 },
  colors: { lawn: '#83984f', surface: '#b5674f', edge: '#a8a69c', plan: '#b8624a', menuGrass: '#6f8a52' },
  trees: {
    seed: 2021,
    height: 7,
    menu: [
      [-9, -8.9],
      [-5.4, -8.9],
      [-1.8, -8.9],
      [1.8, -8.9],
      [5.4, -8.9],
      [9, -8.9],
      [-12, -2.1],
      [12, -2.1],
    ],
  },
  menuZoom: 6.6,
  scenery: southTown,
})
