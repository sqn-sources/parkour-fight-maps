import { defineCourt, piece, rail, type Equipment, type SceneryContext, type Step } from '#sdk'

// Betonové zídky, zábradlí a schody v Parc du Lac v Évry-Courcouronnes, kde
// v okolí Lisses trénovali zakladatelé parkouru. Prvky jsou volně podle fotek
// z okolí sochy Dame du Lac. Souřadnice jsou v metrech, x míří na východ a z na jih.
const training: Equipment[] = [
  // Zídky a vysoké stěny na výběh.
  piece('panel', 0, 0, 4, 1.2, 2.4),
  piece('panel', -5, -3, 1, 4, 3),
  piece('panel', 5, -3, 1, 4, 2.6),
  // Dvojice zábradlí na přesné skoky a vysoká hrazda.
  rail(0, -4, 5, 0, 1.1),
  rail(0, -6, 5, 0, 1.1),
  rail(0, 4, 4, 0, 2.4),
  piece('vault', -8, 4, 3, 0.5, 1),
  piece('vault', 8, 4, 3, 0.5, 1),
  piece('slope', -9, -6, 2.4, 1.6, 1.4),
  piece('slope', 9, -6, 2.4, 1.6, 1.4),
  // Betonové sloupky různé výšky.
  piece('post', -3, 7, 0.6, 0.6, 0.9),
  piece('post', -1, 7, 0.6, 0.6, 1.2),
  piece('post', 1, 7, 0.6, 0.6, 1.5),
  piece('post', 3, 7, 0.6, 0.6, 1.2),
  piece('panel', -10.5, 1, 0.5, 3, 1.8),
  piece('panel', 10.5, 1, 0.5, 3, 1.8),
]

// Číslovaná trasa stoupá od nízkého bloku k plošině ve výšce 26 m a zase klesá.
const route: Step[] = [
  [0, 41, 1.05, 3.8, 2.4],
  [0, 33, 3.2],
  [-8, 33, 5.4],
  [-8, 25, 7.6],
  [-8, 17, 9.7],
  [0, 17, 12],
  [8, 17, 14.3],
  [16, 17, 15.9],
  [16, 9, 17.8],
  [16, 1, 19.7],
  [8, 1, 21.7],
  [0, 1, 23.6],
  [0, -7, 26, 7, 7],
  [-8, -7, 24.7],
  [-16, -7, 22.4],
  [-16, -15, 20],
  [-16, -23, 18],
  [-8, -23, 16],
  [0, -23, 14],
  [8, -23, 12],
  [16, -23, 9.7],
  [16, -31, 7.6],
  [8, -31, 5.2],
  [0, -31, 3.3],
  [0, -39, 1.6],
]

// Jezero a socha Dame du Lac: věž z odsazených betonových bloků vysoká 17 m.
function ladyOfTheLake({ batch: b, court }: SceneryContext) {
  const z = -court.bounds.z - 34
  b.box(0, 0.03, z - 30, 220, 0.06, 70, 0x4e7f8f)
  const stone = 0xd9d1bf
  b.box(0, 1, z, 10, 2, 8, stone)
  for (let i = 0; i < 7; i++) {
    const w = 7.5 - (i % 3) * 1.6
    const d = 5.5 - (i % 2) * 1.4
    b.box(
      Math.sin(i * 1.9) * 1.6,
      3 + i * 2.1,
      z + Math.cos(i * 1.3) * 1.2,
      w,
      2.1,
      d,
      i % 2 ? stone : 0xc9c0ab,
    )
    b.box(Math.sin(i * 1.9) * 1.6 + w / 2 - 0.6, 3 + i * 2.1, z + 2.9, 0.9, 1.2, 0.3, 0x3d4447)
  }
  b.box(0.8, 17.6, z, 3, 1.2, 3, stone)
}

export default defineCourt({
  id: 'evry-dame-du-lac',
  name: 'Dame du Lac',
  city: 'Évry-Courcouronnes, Francie',
  description: 'Kolébka parkouru u sedmnáctimetrové sochy na lezení',
  author: 'Parkour & Fight',
  order: 20,
  shape: 'oval',
  size: [13, 10],
  training,
  trainingAt: [48, 20],
  route,
  sideRuns: [
    [-42, 25, -1, -1, 17],
    [30, -12, -1, 1, 13],
  ],
  starter: 'vault',
  towers: { facades: [0xcfc8b8, 0xb3ab99], pitch: 2.1 },
  colors: { lawn: '#6f9147', surface: '#a9a59b', edge: '#8a867c', plan: '#b4b0a5', menuGrass: '#55784a' },
  trees: {
    seed: 1975,
    height: 7,
    menu: [
      [-13, -12.5],
      [-7.8, -12.5],
      [-2.6, -12.5],
      [2.6, -12.5],
      [7.8, -12.5],
      [13, -12.5],
      [-16, -3.3],
      [16, -3.3],
    ],
  },
  menuZoom: 5.4,
  scenery: ladyOfTheLake,
})
