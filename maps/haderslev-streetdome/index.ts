import * as T from 'three'
import { defineCourt, piece, rail, type Equipment, type SceneryContext, type Step } from '#sdk'

// Venkovní betonová krajina u StreetDome v Haderslevu, s bankami, lavicemi,
// zídkami a hrazdami pro parkour i skateboard. Prvky jsou odhadnuté z fotek.
// Souřadnice jsou v metrech, x míří na východ a z na jih.
const training: Equipment[] = [
  piece('slope', 0, 0, 4, 3, 1.4),
  piece('panel', -5, -1, 3, 1, 0.6),
  piece('panel', 5, -1, 3, 1, 0.9),
  piece('panel', -9, 3, 1, 4, 1.6),
  piece('panel', 9, 3, 1, 4, 2.2),
  rail(0, 4, 4, 0, 0.8),
  rail(0, -4.5, 4, 0, 2.3),
  piece('vault', -5, 6, 3, 0.5, 1.1),
  piece('vault', 5, 6, 3, 0.5, 1.2),
  piece('slope', -11, -5, 2.6, 2, 1.8),
  piece('slope', 11, -5, 2.6, 2, 1.2),
  piece('print', -5, -6, 1.6, 1.6, 1.3),
  piece('print', 5, -6, 1.6, 1.6, 1.9),
  rail(-12, 4, 0, 3, 2.1),
]

// Číslovaná trasa stoupá od nízkého bloku k plošině ve výšce 25,2 m a zase klesá.
const route: Step[] = [
  [0, 41, 1.05, 3.8, 2.4],
  [0, 33, 3.1],
  [-8, 33, 5.2],
  [-8, 25, 7.4],
  [-8, 17, 9.4],
  [0, 17, 11.6],
  [8, 17, 13.9],
  [16, 17, 15.4],
  [16, 9, 17.3],
  [16, 1, 19.1],
  [8, 1, 21],
  [0, 1, 22.9],
  [0, -7, 25.2, 7, 7],
  [-8, -7, 24],
  [-16, -7, 21.7],
  [-16, -15, 19.4],
  [-16, -23, 17.5],
  [-8, -23, 15.5],
  [0, -23, 13.6],
  [8, -23, 11.6],
  [16, -23, 9.4],
  [16, -31, 7.4],
  [8, -31, 5],
  [0, -31, 3.2],
  [0, -39, 1.6],
]

// Kopule StreetDome s plochou 1 500 m² a voda přístavu na jihu.
function dome({ batch: b, court }: SceneryContext) {
  const z = -court.bounds.z - 36
  const half = new T.SphereGeometry(1, 32, 12, 0, Math.PI * 2, 0, Math.PI / 2)
  b.add(half, 0, 0, z, 26, 10, 19, 0x6f7f85)
  b.add(half, 0, 0.05, z, 25, 9.6, 18.4, 0x84959b)
  b.box(0, 2, z + 18.6, 10, 4, 0.4, 0x2f3b40)
  b.box(0, 0.03, court.bounds.z + 40, 240, 0.06, 50, 0x3d6c80)
  for (let x = -100; x <= 100; x += 20) b.box(x, 0.6, court.bounds.z + 15, 0.4, 1.2, 0.4, 0x5b5f60)
}

export default defineCourt({
  id: 'haderslev-streetdome',
  name: 'StreetDome',
  city: 'Haderslev, Dánsko',
  description: 'Betonová krajina u přístavu vedle kopule pro městské sporty',
  author: 'Parkour & Fight',
  order: 23,
  shape: 'oval',
  size: [14, 10],
  training,
  trainingAt: [48, 20],
  route,
  sideRuns: [
    [-42, 25, -1, -1, 17],
    [30, -12, -1, 1, 13],
  ],
  starter: 'slope',
  towers: { facades: [0xc2c0b8, 0x9f9d95], pitch: 1.2 },
  colors: { lawn: '#72944d', surface: '#b3b0a8', edge: '#8c8a83', plan: '#bdbab2', menuGrass: '#5d824f' },
  trees: {
    seed: 2014,
    height: 7,
    menu: [
      [-14, -12.5],
      [-8.4, -12.5],
      [-2.8, -12.5],
      [2.8, -12.5],
      [8.4, -12.5],
      [14, -12.5],
      [-17, -3.3],
      [17, -3.3],
    ],
  },
  menuZoom: 5.2,
  scenery: dome,
})
