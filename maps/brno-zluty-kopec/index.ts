import * as T from 'three'
import { defineCourt, piece, rail, type Equipment, type SceneryContext, type Step } from '#sdk'

// Hřiště na Žlutém kopci v Brně se světlými bloky z 3D tisku. Souřadnice jsou
// v metrech, x míří na východ a z na jih.
const training: Equipment[] = [
  piece('print', 0, 6.2, 1.73, 1, 0.65),
  piece('print', -0.64, 3.28, 1.6, 1.08, 1.1),
  piece('print', 0, 0.17, 2.24, 1.66, 1.58),
  piece('print', -2.82, -0.9, 1.6, 1.6, 2.05),
  piece('print', -5.42, -3, 1.21, 3.1, 2.57),
  piece('print', -3.18, -4, 3.27, 1.1, 1.29),
  piece('print', -6.5, 1.58, 1.32, 2.09, 1.64),
  piece('print', -7.69, 4.73, 2.53, 0.72, 0.89),
  piece('print', 5.86, 0.88, 1.25, 2.8, 1.18),
  piece('print', 6.12, -2.1, 1.75, 1.7, 1.84),
  piece('print', 3.23, -4.6, 2.52, 1.11, 2.4),
  piece('print', 0.39, -5.48, 1.32, 1.32, 1.68),
  piece('print', -1.8, -7.5, 2.37, 1.12, 0.86),
  rail(8.15, 2.4, 0, 3.6, 2.32),
  rail(-4.83, 4.36, 0, 3.6, 0.92),
  rail(-3.52, 4.36, 0, 3.6, 1.16),
  rail(3.43, 1, 0, 4.22, 1.3),
  rail(4.9, 5.67, 3.35, 0, 0.9),
  rail(1.34, -2.15, 3.55, 0, 1.75),
]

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

// Plot zahrádkářské kolonie, domy ve svahu a dvě věže katedrály nad městem.
function hillside({ batch: b, court, rand }: SceneryContext) {
  for (let j = -80; j <= 80; j++)
    b.box(j * 0.36, 0.88, court.bounds.z + 2, 0.32, 1.75, 0.12, j % 3 === 0 ? 0x997054 : 0x755941)
  for (let j = 0; j < 90; j++) {
    const x = rand() * 145 - 72,
      z = -65 - rand() * 54,
      h = 3 + rand() * 6
    const w = 6 + rand() * 6
    b.box(x, h / 2, z, w, h, 7, [0xdac6a0, 0xdab889, 0xbfb8ab][j % 3])
    b.hip(x, h + 1.6, z, w + 1.5, 3.55, 8.2, 0x934930)
    for (let y = 1.6; y < h - 0.65; y += 2.6) {
      for (let dx = 1.2; dx < w - 0.8; dx += 2.55)
        b.box(x - w / 2 + dx, y, z + 3.51, 1.12, 1.31, 0.07, 0x535f64)
    }
  }
  for (const x of [-18, -11]) {
    b.box(x, 9, -100, 4, 18, 4, 0x9c9484)
    b.add(new T.ConeGeometry(3.35, 12, 4), x, 24, -100, 1, 1, 1, 0x434d51, Math.PI / 4)
  }
  b.box(-14.5, 6.5, -100, 11, 13, 7, 0xb9a689)
  for (let i = 0; i < 38; i++) {
    const a = (i / 38) * Math.PI * 2
    b.stone(Math.cos(a) * 126, -10, Math.sin(a) * 145, 53, 18 + rand() * 20, 38, 0x566e50)
  }
}

export default defineCourt({
  id: 'brno',
  name: 'Žlutý kopec',
  city: 'Brno',
  description: 'Světlé bloky z 3D tisku a výhled na město',
  author: 'Parkour & Fight',
  order: 3,
  shape: 'rect',
  size: [10.2, 9.25],
  training,
  trainingAt: [-31, 30],
  route,
  sideRuns: [
    [-26, 12, -1, -1, 17],
    [26, -29, 1, 1, 17],
  ],
  starter: 'print',
  towers: { facades: [0xd2cfc0, 0xafa99c], pitch: 0.55, joints: 0x928e87 },
  colors: { lawn: '#899950', surface: '#d5bb94', edge: '#936c48', plan: '#deb88b', menuGrass: '#948c4b' },
  trees: {
    seed: 639,
    height: 5,
    // Výhled na město zůstává otevřený.
    clearing: (x, z) => z < -8 && Math.abs(x) < 20,
    menu: [
      [-6, -11],
      [2, -11],
      [6, -11],
      [-12, -5],
      [-12, 0],
    ],
  },
  scenery: hillside,
})
