import { defineCourt, piece, rail, type Equipment, type SceneryContext, type Step } from '#sdk'

// Parkourové hřiště Krašovská v Plzni-Bolevci, podle provozovatele největší v ČR
// (asi 600 m²). Rozměry prvků jsou odhadnuté z fotek. Souřadnice jsou v metrech,
// x míří na východ a z na jih.
const training: Equipment[] = [
  // Dominantní betonová soustava krychlí uprostřed.
  piece('panel', 0, 0, 3, 3, 2.6),
  piece('panel', 3.2, 0.4, 1.8, 1.8, 1.7),
  piece('panel', -3, -0.6, 1.6, 1.6, 1.2),
  piece('panel', 0.2, 3.1, 1.4, 1.4, 0.9),
  // Čtyři sestavy stěn.
  piece('panel', -9, -5.5, 3.4, 0.4, 2.2),
  piece('panel', -11.2, -3.8, 0.4, 2.6, 1.6),
  piece('panel', 9.5, -5.8, 3.2, 0.4, 1.9),
  piece('panel', 11.6, -3.6, 0.4, 2.8, 1.4),
  piece('vault', -7.5, 5.8, 2.6, 0.5, 1.1),
  piece('vault', 7.4, 6.2, 2.6, 0.5, 1),
  // Dvě sestavy stěn s hrazdami a samostatná hrazda.
  piece('panel', -4.5, -7.6, 2.4, 0.4, 1.5),
  rail(-4.5, -5.8, 2.4, 0, 2.3),
  piece('panel', 4.6, -7.8, 2.4, 0.4, 1.3),
  rail(4.6, -6, 2.4, 0, 2.1),
  rail(13, 3, 0, 3, 2.4),
  rail(13, 7.4, 0, 2.4, 1.3),
  // Tři balanční trubky různých délek.
  rail(-13, 2.5, 0, 3.6, 0.45),
  rail(-13, 7.5, 0, 2.4, 0.6),
  rail(-1, 8.2, 3.2, 0, 0.5),
  // Šest dřevěných sestav z akátu a dubu.
  piece('beam', -6, 1.8, 2.8, 0.45, 0.6),
  piece('beam', 6.4, 2.4, 2.8, 0.45, 0.75),
  piece('post', -1.6, -4.6, 0.5, 0.5, 0.7),
  piece('post', 0, -4.6, 0.5, 0.5, 1),
  piece('post', 1.6, -4.6, 0.5, 0.5, 1.3),
  piece('beam', 9.2, -1.4, 0.45, 2.4, 0.55),
]

// Číslovaná trasa stoupá od nízkého bloku k plošině ve výšce 26 m a zase klesá.
const route: Step[] = [
  [0, 41, 1.05, 3.8, 2.4],
  [0, 33, 3.2],
  [8, 33, 5.4],
  [8, 25, 7.6],
  [8, 17, 9.7],
  [0, 17, 12],
  [-8, 17, 14.3],
  [-16, 17, 15.9],
  [-16, 9, 17.8],
  [-16, 1, 19.7],
  [-8, 1, 21.7],
  [0, 1, 23.6],
  [0, -7, 26, 7, 7],
  [8, -7, 24.7],
  [16, -7, 22.4],
  [16, -15, 20],
  [16, -23, 18],
  [8, -23, 16],
  [0, -23, 14],
  [-8, -23, 12],
  [-16, -23, 9.7],
  [-16, -31, 7.6],
  [-8, -31, 5.2],
  [0, -31, 3.3],
  [0, -39, 1.6],
]

// Panelové domy sídliště Bolevec za stromy.
function housingEstate({ batch: b, court }: SceneryContext) {
  const z = -court.bounds.z - 30
  for (let i = 0; i < 5; i++) {
    const x = -96 + i * 48
    const h = i % 2 ? 24 : 36
    const zz = z - (i % 2) * 12
    b.box(x, h / 2, zz, 40, h, 12, i % 2 ? 0xd9d2c1 : 0xc8cfd4)
    for (let y = 2; y < h - 1; y += 2.8) b.box(x, y, zz + 6.02, 38, 1.2, 0.06, 0x56636b)
    b.box(x, h + 0.4, zz, 40.4, 0.8, 12.4, 0x6b6e70)
  }
}

export default defineCourt({
  id: 'plzen-krasovska',
  name: 'Krašovská',
  city: 'Plzeň',
  description: 'Největší parkourové hřiště v ČR s betonovými krychlemi a dřevem',
  author: 'Parkour & Fight',
  order: 10,
  shape: 'rect',
  size: [15, 10],
  training,
  trainingAt: [-48, 20],
  route,
  sideRuns: [
    [42, 25, -1, 1, 17],
    [-30, -12, -1, -1, 13],
  ],
  starter: 'vault',
  towers: { facades: [0xc9c6bd, 0xa8a49a], pitch: 0.9 },
  colors: { lawn: '#7d9450', surface: '#9b5a48', edge: '#8f8f86', plan: '#b8624a', menuGrass: '#5a7a4f' },
  trees: {
    seed: 1696,
    height: 7,
    menu: [
      [-15, -12.5],
      [-9, -12.5],
      [-3, -12.5],
      [3, -12.5],
      [9, -12.5],
      [15, -12.5],
      [-18, -3.3],
      [18, -3.3],
    ],
  },
  menuZoom: 5.2,
  scenery: housingEstate,
})
