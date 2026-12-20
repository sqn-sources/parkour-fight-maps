import { defineCourt, piece, rail, type Equipment, type SceneryContext, type Step } from '#sdk'

// Dash parkourové hřiště v areálu Nový rybník v Příbrami. Dřevěné a ocelové rámy
// stojí na monolitické pryžové drti. Rozměry jsou odhadnuté z fotek. Souřadnice
// jsou v metrech, x míří na východ a z na jih.
const training: Equipment[] = [
  // Středový rám s vysokou hrazdou.
  piece('panel', 0, 0, 2.4, 2.4, 2),
  rail(0, -2.4, 3.2, 0, 2.4),
  piece('vault', -4, 0, 0.5, 2.6, 1.1),
  piece('vault', 4, 0, 0.5, 2.6, 1.1),
  // Boční bedny s nízkou a vysokou hrazdou.
  piece('panel', -8, -4, 2, 2, 1.5),
  piece('panel', 8, -4, 2, 2, 1.5),
  rail(-8, -1.6, 2.6, 0, 1.6),
  rail(8, -1.6, 2.6, 0, 2.2),
  // Šikmé bloky, kladina a balanční tyče.
  piece('slope', -6, 5, 2.2, 1.4, 1),
  piece('slope', 6, 5, 2.2, 1.4, 1.2),
  piece('beam', 0, 5.5, 3.6, 0.45, 0.5),
  rail(-10.5, 4, 0, 3, 0.6),
  rail(10.5, 4, 0, 3, 0.9),
  // Zadní stěna a kůly na přesnost.
  piece('panel', 0, -6.5, 3.4, 0.4, 1.8),
  piece('post', -4.5, -6, 0.5, 0.5, 0.8),
  piece('post', -3, -6, 0.5, 0.5, 1.1),
  piece('post', 3, -6, 0.5, 0.5, 1.1),
  piece('post', 4.5, -6, 0.5, 0.5, 0.8),
]

// Číslovaná trasa stoupá od nízkého bloku k plošině ve výšce 23,9 m a zase klesá.
const route: Step[] = [
  [0, 41, 1.05, 3.8, 2.4],
  [0, 33, 2.9],
  [-8, 33, 5],
  [-8, 25, 7],
  [-8, 17, 8.9],
  [0, 17, 11],
  [8, 17, 13.2],
  [16, 17, 14.6],
  [16, 9, 16.4],
  [16, 1, 18.1],
  [8, 1, 20],
  [0, 1, 21.7],
  [0, -7, 23.9, 7, 7],
  [-8, -7, 22.7],
  [-16, -7, 20.6],
  [-16, -15, 18.4],
  [-16, -23, 16.6],
  [-8, -23, 14.7],
  [0, -23, 12.9],
  [8, -23, 11],
  [16, -23, 8.9],
  [16, -31, 7],
  [8, -31, 4.8],
  [0, -31, 3],
  [0, -39, 1.5],
]

// Rybník za plotem a poutní areál Svatá Hora na kopci nad městem.
function holyMountain({ batch: b, court }: SceneryContext) {
  b.box(0, 0.03, court.bounds.z + 45, 180, 0.06, 60, 0x3f6f86)
  const z = -court.bounds.z - 110
  b.stone(0, -6, z, 190, 34, 90, 0x5f7a4c)
  b.box(0, 16, z, 46, 10, 46, 0xe9e3d3)
  b.box(0, 18, z, 30, 14, 30, 0xf1ecdf)
  b.hip(0, 27, z, 32, 4, 32, 0x4f6d62)
  for (const [dx, dz] of [
    [-23, -23],
    [23, -23],
    [-23, 23],
    [23, 23],
  ]) {
    b.cylinder(dx, 20, z + dz, 3, 18, 0xf1ecdf)
    b.hip(dx, 30.5, z + dz, 6.5, 3, 6.5, 0x4f6d62)
  }
}

export default defineCourt({
  id: 'pribram-novy-rybnik',
  name: 'Nový rybník',
  city: 'Příbram',
  description: 'Největší Dash parkourové hřiště v ČR na pryžovém povrchu',
  author: 'Parkour & Fight',
  order: 11,
  shape: 'rect',
  size: [12.5, 8.4],
  scale: 6,
  training,
  trainingAt: [48, 20],
  route,
  sideRuns: [
    [-42, 25, -1, -1, 17],
    [30, -12, -1, 1, 13],
  ],
  starter: 'slope',
  towers: { facades: [0xb7a58a, 0x998a72], pitch: 0.7 },
  colors: { lawn: '#7a9a4c', surface: '#55595c', edge: '#3e4244', plan: '#6b6f72', menuGrass: '#5f8450' },
  trees: {
    seed: 378,
    height: 7,
    menu: [
      [-12.5, -10.9],
      [-7.5, -10.9],
      [-2.5, -10.9],
      [2.5, -10.9],
      [7.5, -10.9],
      [12.5, -10.9],
      [-15.5, -2.8],
      [15.5, -2.8],
    ],
  },
  menuZoom: 5.6,
  scenery: holyMountain,
})
