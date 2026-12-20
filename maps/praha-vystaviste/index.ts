import { defineCourt, piece, rail, type Equipment, type SceneryContext, type Step } from '#sdk'

// Oválné hřiště u Výstaviště v Praze 7. Souřadnice jsou v metrech, x míří na
// východ a z na jih. 3D modely, kolize i plánek ve hře používají stejné rozměry.
const training: Equipment[] = [
  piece('panel', 0, 0, 3.05, 3.05, 2.45),
  piece('panel', 0, 4.1, 2, 1.15, 1.36),
  piece('slope', 0, 7.25, 2.2, 1.1, 0.73),
  piece('panel', -3.4, 1.95, 0.45, 3.2, 1.76),
  piece('panel', -4.65, 0.57, 2.05, 0.44, 2.54),
  piece('panel', 3.6, -2.52, 0.5, 3.05, 2.16),
  piece('panel', 5.3, -3.79, 2.9, 0.51, 1.37),
  piece('panel', 1.1, -6.65, 2.7, 0.49, 1.84),
  piece('panel', 2.2, -8.13, 0.49, 2.45, 2.53),
  piece('slope', -4.9, 6, 2.5, 1.5, 0.97),
  piece('slope', -8.7, 4.1, 1.35, 2.55, 1.49),
  piece('slope', -9.1, -0.5, 1.4, 2.1, 2.06),
  piece('slope', -7.5, -4.7, 2.35, 1.11, 1.35),
  piece('slope', -4.32, -6.32, 1.2, 1.2, 0.82),
  piece('slope', -1.6, -3.72, 1.31, 1.31, 1.23),
  rail(5, 2.3, 3.4, 0, 2.42),
  rail(5, 4.9, 3.4, 0, 2.15),
  rail(6.7, 3.6, 0, 2.6, 2.15),
  rail(4.5, 7.5, 2.8, 0, 0.92),
  rail(4.5, 8.6, 2.8, 0, 0.73),
]
// Kmeny na balancování a trámy kolem oválu.
for (let i = 0; i < 5; i++) {
  training.push(piece('post', -12.1 + Math.cos(i * 1.1) * 0.7, -3.6 + i * 1.78, 0.48, 0.48, 0.48 + i * 0.23))
  training.push(
    piece('beam', 10.2 + Math.sin(i * 1.6) * 1.25, -6.52 + i * 3.13, 3.3, 0.45, 0.52 + (i % 3) * 0.43),
  )
}
for (const s of [-1, 1]) {
  training.push(
    piece('beam', s * 5.7, -9.2, 3.45, 0.43, 0.47),
    piece('beam', s * 4.4, 10.1, 3.36, 0.43, 0.47),
  )
}

// Číslovaná trasa stoupá od nízkého přeskoku k plošině ve 25 metrech a zase klesá.
const route: Step[] = [
  [0, 54, 1.05, 3.8, 2.4],
  [0, 46, 2.9],
  [8, 46, 4.6],
  [16, 46, 6.6],
  [16, 38, 8.7],
  [24, 38, 10.8],
  [24, 30, 12.4],
  [24, 22, 14.8],
  [16, 22, 16],
  [8, 22, 17.8],
  [8, 14, 19.1],
  [0, 14, 20.5],
  [0, 4, 22, 10, 10],
  [-10, 4, 23.5],
  [-18, 4, 25],
  [-18, -4, 25.5, 7, 7],
  [-18, -12, 24.5],
  [-18, -20, 22.4],
  [-10, -20, 20],
  [-2, -20, 18],
  [6, -20, 15.8],
  [14, -20, 13.7],
  [22, -20, 12],
  [22, -28, 10.2],
  [14, -28, 8.3],
  [6, -28, 6.8],
  [6, -36, 5.3],
  [6, -44, 3.6],
  [6, -52, 1.8],
]

// Ocelová a skleněná výstavní hala za hájem.
function exhibitionHall({ batch: b, court }: SceneryContext) {
  const green = 0x34615b
  const hall = -court.bounds.z - 24
  b.box(-4, 6, hall, 72, 12, 16, 0xd4c59f)
  b.box(-4, 8, hall + 8.1, 69, 6.1, 0.1, 0x80999e)
  for (let i = -17; i <= 17; i++) b.box(-4 + i * 2, 7, hall + 8.3, 0.17, 10.3, 0.16, green)
  for (const side of [-1, 1]) {
    b.box(-4 + side * 7.5, 16, hall + 1, 17.4, 0.5, 17, green, 0, 0, -0.5 * side)
    b.box(-4 + side * 15, 9.3, hall + 8.5, 1.7, 18.6, 2.1, green)
    b.hip(-4 + side * 15, 19.65, hall + 8.5, 4, 2.5, 4, green)
  }
  b.box(-4, 21, hall + 1, 4.2, 6.5, 4.2, green)
  b.hip(-4, 27, hall + 1, 7, 5.8, 7, green)
  b.cylinder(-4, 30.6, hall + 1, 0.12, 4, green)
}

export default defineCourt({
  id: 'praha',
  name: 'Výstaviště',
  city: 'Praha 7',
  description: 'Oválné hřiště s betonovou kostkou, trámy a hrazdami',
  author: 'Parkour & Fight',
  order: 2,
  shape: 'oval',
  size: [16.8, 11.8],
  training,
  trainingAt: [-17, 29],
  route,
  sideRuns: [
    [-34, 29, -1, -1, 17],
    [35, -25, 1, 1, 17],
    [-10, -50, 1, -1, 11],
  ],
  starter: 'slope',
  towers: { facades: [0x9e8d77, 0x826752], pitch: 1.16 },
  colors: { lawn: '#79954a', surface: '#a1594b', edge: '#97978a', plan: '#b8624a', menuGrass: '#507657' },
  trees: {
    seed: 795,
    height: 8,
    menu: [
      [-10, -9],
      [-8, -11],
      [-3, -13],
      [8, -11],
      [13, -9],
      [16, -6],
      [-14, -8],
      [-17, -3],
    ],
  },
  menuZoom: 5.65,
  scenery: exhibitionHall,
})
