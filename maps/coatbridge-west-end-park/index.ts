import { defineCourt, piece, rail, type Equipment, type SceneryContext, type Step } from '#sdk'

// Parkourový park ve West End Parku v Coatbridge u Glasgow, otevřený v roce 2011
// jako první ve Skotsku a v roce 2014 rozšířený na čtyřnásobek. Ocelové a betonové
// prvky jsou odhadnuté z fotek. Souřadnice jsou v metrech, x míří na východ a z na jih.
const training: Equipment[] = [
  piece('panel', 0, -1, 3.2, 2.4, 2.4),
  piece('panel', -4, 1, 1.4, 1.4, 1.4),
  piece('panel', 4, 1, 1.4, 1.4, 1.6),
  rail(0, 3.2, 3.6, 0, 2.4),
  piece('panel', -9, -5, 0.5, 4, 2.2),
  rail(-11, -5, 0, 4, 2.1),
  piece('panel', 9, -5, 0.5, 4, 1.9),
  rail(11, -5, 0, 4, 1.2),
  piece('vault', -6, 6, 3, 0.5, 1.1),
  piece('vault', 6, 6, 3, 0.5, 0.95),
  piece('slope', -13, 4, 2.4, 1.6, 1.3),
  piece('slope', 13, 4, 2.4, 1.6, 1.6),
  rail(0, 7.8, 4, 0, 0.5),
  piece('post', -2, -6.5, 0.5, 0.5, 0.6),
  piece('post', 0, -6.5, 0.5, 0.5, 0.9),
  piece('post', 2, -6.5, 0.5, 0.5, 1.2),
  piece('beam', 13, -6, 0.45, 3, 0.6),
]

// Číslovaná trasa stoupá od nízkého bloku k plošině ve výšce 23,4 m a zase klesá.
const route: Step[] = [
  [0, 41, 1.05, 3.8, 2.4],
  [0, 33, 2.9],
  [8, 33, 4.9],
  [8, 25, 6.8],
  [8, 17, 8.7],
  [0, 17, 10.8],
  [-8, 17, 12.9],
  [-16, 17, 14.3],
  [-16, 9, 16],
  [-16, 1, 17.7],
  [-8, 1, 19.5],
  [0, 1, 21.2],
  [0, -7, 23.4, 7, 7],
  [8, -7, 22.2],
  [16, -7, 20.2],
  [16, -15, 18],
  [16, -23, 16.2],
  [8, -23, 14.4],
  [0, -23, 12.6],
  [-8, -23, 10.8],
  [-16, -23, 8.7],
  [-16, -31, 6.8],
  [-8, -31, 4.7],
  [0, -31, 3],
  [0, -39, 1.4],
]

// Činžáky z červeného pískovce a věž kostela nad parkem.
function tenements({ batch: b, court }: SceneryContext) {
  const z = -court.bounds.z - 26
  for (let i = 0; i < 8; i++) {
    const x = -140 + i * 40
    b.box(x, 7, z, 36, 14, 11, 0xa8654c)
    b.hip(x, 15.4, z, 37, 2.8, 12, 0x4e5458)
    for (let y = 2; y < 13; y += 3.4) {
      for (let dx = -15; dx <= 15; dx += 3.4) b.box(x + dx, y, z + 5.52, 1.3, 1.9, 0.06, 0x3f4649)
    }
  }
  const c = z - 30
  b.box(-30, 8, c, 12, 16, 24, 0x9a5a44)
  b.hip(-30, 19, c, 13, 6, 25, 0x4e5458)
  b.box(-30, 16, c + 15, 6, 32, 6, 0x9a5a44)
  b.hip(-30, 38, c + 15, 6.5, 12, 6.5, 0x4e5458)
}

export default defineCourt({
  id: 'coatbridge-west-end-park',
  name: 'West End Park',
  city: 'Coatbridge, Skotsko',
  description: 'Největší parkourový park ve Velké Británii po rozšíření v roce 2014',
  author: 'Parkour & Fight',
  order: 22,
  shape: 'rect',
  size: [16, 10.5],
  training,
  trainingAt: [-48, 20],
  route,
  sideRuns: [
    [42, 25, -1, 1, 17],
    [-30, -12, -1, -1, 13],
  ],
  starter: 'vault',
  towers: { facades: [0xb07a62, 0x925f4b], pitch: 0.6 },
  colors: { lawn: '#66894a', surface: '#505457', edge: '#8a8b86', plan: '#62666a', menuGrass: '#4f7449' },
  trees: {
    seed: 2014,
    height: 7,
    menu: [
      [-16, -13],
      [-9.6, -13],
      [-3.2, -13],
      [3.2, -13],
      [9.6, -13],
      [16, -13],
      [-19, -3.5],
      [19, -3.5],
    ],
  },
  menuZoom: 5,
  scenery: tenements,
})
