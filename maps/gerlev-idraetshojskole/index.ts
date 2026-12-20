import { defineCourt, piece, rail, type Equipment, type SceneryContext, type Step } from '#sdk'

// Parkourové hřiště sportovní lidové vysoké školy Gerlev Idrætshøjskole u Slagelse,
// první parkourové tréninkové zařízení v Dánsku (2007). Dřevěné a ocelové prvky
// jsou odhadnuté z fotek. Souřadnice jsou v metrech, x míří na východ a z na jih.
const training: Equipment[] = [
  piece('panel', 0, 0, 2.8, 2.8, 2.1),
  piece('beam', -4, -3, 3, 0.5, 1.4),
  piece('beam', 4, -3, 3, 0.5, 1.8),
  // Řada kůlů s rostoucí výškou.
  ...Array.from({ length: 5 }, (_, i) => piece('post', -6 + i * 1.5, 4, 0.5, 0.5, 0.5 + i * 0.2)),
  rail(5, 3, 3, 0, 2.3),
  rail(5, 5.4, 3, 0, 1.4),
  piece('vault', -9, -6, 2.6, 0.5, 1),
  piece('vault', 9, -6, 2.6, 0.5, 1.1),
  piece('slope', -10, 2, 1.6, 2.4, 1.2),
  piece('panel', 10, 1, 0.5, 3.4, 2.4),
  piece('beam', 0, -6.5, 3.6, 0.45, 0.6),
]

// Číslovaná trasa stoupá od nízkého bloku k plošině ve výšce 22,9 m a zase klesá.
const route: Step[] = [
  [0, 41, 1.05, 3.8, 2.4],
  [0, 33, 2.8],
  [8, 33, 4.8],
  [8, 25, 6.7],
  [8, 17, 8.5],
  [0, 17, 10.6],
  [-8, 17, 12.6],
  [-16, 17, 14],
  [-16, 9, 15.7],
  [-16, 1, 17.3],
  [-8, 1, 19.1],
  [0, 1, 20.8],
  [0, -7, 22.9, 7, 7],
  [8, -7, 21.7],
  [16, -7, 19.7],
  [16, -15, 17.6],
  [16, -23, 15.8],
  [8, -23, 14.1],
  [0, -23, 12.3],
  [-8, -23, 10.6],
  [-16, -23, 8.5],
  [-16, -31, 6.7],
  [-8, -31, 4.6],
  [0, -31, 2.9],
  [0, -39, 1.4],
]

// Bílé statky školy s červenými taškovými střechami a vikingská dlouhá síň.
function folkHighSchool({ batch: b, court }: SceneryContext) {
  const z = -court.bounds.z - 26
  for (const [x, w, d] of [
    [-60, 44, 12],
    [0, 52, 12],
    [62, 40, 12],
  ]) {
    b.box(x, 3.5, z, w, 7, d, 0xf2efe6)
    b.hip(x, 9.4, z, w + 1, 4.8, d + 1.2, 0xa2462f)
    for (let dx = -w / 2 + 3; dx < w / 2 - 2; dx += 4)
      b.box(x + dx, 3.5, z + d / 2 + 0.02, 1.4, 1.6, 0.06, 0x4d5a60)
  }
  b.box(-20, 2, z - 40, 34, 4, 10, 0x6b4a33)
  b.hip(-20, 6, z - 40, 36, 5, 12, 0x5a4a32)
}

export default defineCourt({
  id: 'gerlev-idraetshojskole',
  name: 'Gerlev',
  city: 'Slagelse, Dánsko',
  description: 'První parkourové hřiště v Dánsku ze dřeva a oceli z roku 2007',
  author: 'Parkour & Fight',
  order: 24,
  shape: 'rect',
  size: [13.5, 10],
  training,
  trainingAt: [-48, 20],
  route,
  sideRuns: [
    [42, 25, -1, 1, 17],
    [-30, -12, -1, -1, 13],
  ],
  starter: 'vault',
  towers: { facades: [0xe8e4d8, 0xc9c3b2], pitch: 1.6 },
  colors: { lawn: '#7f9e51', surface: '#c9a87c', edge: '#7a5f40', plan: '#deb88b', menuGrass: '#6a8f4f' },
  trees: {
    seed: 2007,
    height: 7,
    menu: [
      [-13.5, -12.5],
      [-8.1, -12.5],
      [-2.7, -12.5],
      [2.7, -12.5],
      [8.1, -12.5],
      [13.5, -12.5],
      [-16.5, -3.3],
      [16.5, -3.3],
    ],
  },
  menuZoom: 5.3,
  scenery: folkHighSchool,
})
