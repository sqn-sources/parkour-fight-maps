// Žlutý kopec, Brno: skutečné hřiště ve skutečné velikosti (1 : 1) a orientaci
// uprostřed parku. Číslovaná trasa vede jen po skutečných prvcích, žádné herní
// věže tu nejsou. Podklady a míra jistoty jsou v prvky.ts a README.md.
import * as T from 'three'
import {
  Batch,
  CourtWalk,
  courseBlocks,
  courtMinimap,
  defineMap,
  equipment,
  grove,
  isoPreview,
  markings,
  outdoors,
  randomSequence,
  type Box,
  type CourtPlan,
  type GraphicsPass,
  t,
} from '#sdk'
import { cesty, dily, obrys, okoli, povrch, trasa, vstupy, zony } from './prvky.ts'

const NAME = 'Žlutý kopec'
const CITY = 'Brno'
const HW = 10.2
const HD = 9.25
/** Park kolem hřiště, kam hráč smí (poloviční rozměry). */
const PARK = { x: 22.2, z: 21.25 }

export const plan: CourtPlan = {
  pieces: dily,
  route: trasa,
  pads: [],
  halfWidth: HW,
  halfDepth: HD,
  spawn: trasa[0].z + 6,
  bounds: PARK,
}

const spots = [t('Start'), t('West side'), t('East side')]

/** Stromy parku. Do hřiště ani na cesty nezasahují. */
const stromy: [number, number, number][] = [
  [-1.86, -29.44, 10.78],
  [-20.44, -27.45, 11.27],
  [31.62, -49.3, 12.61],
  [-23.87, 25.58, 10.66],
  [37.54, -45.39, 15.26],
  [-17.21, 8.24, 8.2],
  [-36.68, -22.77, 9.04],
  [-35.54, 20.14, 8.56],
  [-53.82, 9.31, 15.63],
  [31.26, 50.53, 12.77],
  [48.9, 40.68, 15.31],
  [-27.23, 51.79, 11.45],
  [-47.58, -34.94, 10.35],
  [6.62, -37.13, 11.71],
  [56.61, 10.68, 14.17],
  [47.52, 11.38, 10.69],
  [-38.54, -31.46, 10.07],
  [27.15, 10.84, 14.84],
  [42.09, 24.6, 15.12],
  [-18.45, -2.72, 14.2],
  [48.34, -55.63, 11.68],
  [-6.65, 43.71, 13.21],
  [-29.57, 30.44, 15.7],
  [-57.17, 39.09, 15.82],
  [34.92, -19.49, 8.71],
  [-50.51, -40.91, 10.65],
  [39.91, 2.8, 14.61],
  [49.72, 51.57, 14.89],
  [-12.57, -56.04, 14.59],
  [-36.74, -40.29, 10.33],
  [16.59, 29.8, 9.99],
  [22.55, -42.48, 8.13],
  [53.37, 25.15, 12.6],
  [-11.69, 21.71, 8.32],
  [-6.24, -47.13, 13.05],
  [-55.69, -49.55, 15.08],
  [-11.83, -30.16, 14.52],
  [5.35, 41.47, 9.91],
  [-34.85, -1.43, 11.92],
  [10.11, 24.75, 12.97],
  [21.17, 1.84, 11.93],
  [23.13, 37.99, 15.36],
  [0.96, -45.85, 15.54],
  [55.7, 2.22, 10.2],
  [38.14, -53.06, 8.46],
  [26.92, -22.57, 11.57],
  [26.33, -15.95, 12.84],
  [-49.22, -55.63, 14.39],
  [17.5, -28.87, 14.27],
  [-39.37, 13.55, 11.22],
  [-36.64, 27.41, 13.52],
  [-31.54, -48.37, 14.27],
  [-1.67, 55.2, 11.52],
  [-53.72, 31.84, 15.53],
  [15.04, 36.48, 9.98],
  [-43.63, 34.01, 8.85],
  [-43.56, -5.32, 10.34],
  [26.24, -4.79, 8.35],
  [-13.43, -22.51, 10.05],
  [-28.17, 0.51, 9.48],
  [-2.28, -21.45, 15.95],
  [-45.71, 41.25, 14.96],
  [-13.97, 34.7, 14.53],
  [23.82, 30.86, 13.11],
  [42.09, -16.22, 8.06],
  [-56.14, 23.9, 11.2],
  [-48.27, -18.77, 15.25],
  [12.67, -52.91, 9.12],
  [38.53, 39.31, 13.38],
  [-3.01, -13.55, 15.37],
  [-35.89, 35.83, 15.18],
  [-6.95, 50.44, 15.64],
  [-22.21, -17.14, 15.07],
  [45.53, -41.7, 10.56],
  [25, -55.13, 14.24],
  [-42.97, 6.39, 15.37],
  [-5, 14.44, 15.4],
  [55.22, -16.87, 9.66],
  [-28.08, -6.22, 10.38],
  [50.81, 18.8, 13.31],
  [-2.87, -37.1, 9.56],
  [-19.17, -41.94, 14.55],
  [47.56, -3.31, 14.14],
  [-39.54, 56.12, 14.53],
  [-12.69, -40.92, 11.13],
  [51.81, -37.56, 14.38],
  [15.77, 21.19, 8.05],
  [-41.57, -17.78, 13.64],
  [-56.71, -0.67, 15.72],
  [-42.02, 47.62, 10.03],
]

const LAWN = 0x6f8a45
const CURB = 0x936c48
const PATH = 0xb9b2a2
const hex = (c: string) => parseInt(c.slice(1), 16)

/** Rovná plocha podle obrysu těsně nad trávníkem. */
function flat(scene: T.Scene, body: [number, number][], color: number, y: number) {
  const shape = new T.Shape(body.map(([x, z]) => new T.Vector2(x, -z)))
  const geo = new T.ShapeGeometry(shape).rotateX(-Math.PI / 2)
  const m = new T.Mesh(geo, new T.MeshLambertMaterial({ color }))
  m.position.y = y
  m.receiveShadow = true
  scene.add(m)
}

/** Úsečky s obrubníkem nebo cestou. */
function strip(b: Batch, body: [number, number][], width: number, h: number, color: number, closed: boolean) {
  const n = closed ? body.length : body.length - 1
  for (let i = 0; i < n; i++) {
    const [x1, z1] = body[i]
    const [x2, z2] = body[(i + 1) % body.length]
    const len = Math.hypot(x2 - x1, z2 - z1)
    b.box((x1 + x2) / 2, h / 2, (z1 + z2) / 2, len + width, h, width, color, -Math.atan2(z2 - z1, x2 - x1))
  }
}

function build(fx: GraphicsPass) {
  const { scene, time } = outdoors(Math.max(PARK.x, PARK.z) + 60)
  const solids = courseBlocks(plan)

  const lawn = new T.Mesh(
    new T.PlaneGeometry(PARK.x * 2 + 160, PARK.z * 2 + 160),
    new T.MeshLambertMaterial({ color: LAWN }),
  )
  lawn.rotation.x = -Math.PI / 2
  lawn.receiveShadow = true
  scene.add(lawn)

  const b = new Batch()
  // Sousední plochy parku (hřiště, chodníky) a cesty podle leteckého snímku.
  okoli.forEach((o, i) => flat(scene, o.body, hex(o.barva), 0.004 + i * 0.001))
  for (const c of cesty) strip(b, c.body, c.sirka, 0.02, PATH, false)
  // Skutečný povrch hřiště, jeho obruba a plochy jiného povrchu.
  flat(scene, obrys, hex(povrch.barva), 0.012)
  strip(b, obrys, 0.3, 0.08, CURB, true)
  for (const s of zony) b.box(s.x, 0.02, s.z, s.w, 0.016, s.d, hex(s.barva))
  for (const v of vstupy) b.box(v.x, 0.016, v.z, 2.4, 0.012, 2.4, PATH)

  equipment(scene, b, dily, { facades: [0xd2cfc0, 0xafa99c], pitch: 0.55, joints: 0x928e87 })
  markings(scene, time, plan.route, plan.pads)

  const rand = randomSequence(639)
  const { tree, finish } = grove(scene, b, solids, rand)
  for (const [x, z, h] of stromy) tree(x, z, h, rand() < 0.2)
  finish()
  b.build(scene)

  const empty = new T.Group()
  return {
    scene,
    solids,
    render(r: T.WebGLRenderer, cam: T.PerspectiveCamera, tm: number, quality: number) {
      time.value = tm
      r.shadowMap.enabled = quality > 0
      try {
        fx.render(scene, cam, tm, empty)
      } finally {
        r.shadowMap.enabled = false
      }
    },
  }
}

/** Pohyb po rovném parku. Místa na plánku leží na volném trávníku vedle hřiště. */
class ParkWalk extends CourtWalk {
  constructor(solids: Box[]) {
    super(plan, solids)
  }
}

const svgPoly = (body: [number, number][], fill: string) =>
  `<polygon points="${body.map(([x, z]) => x + ',' + z).join(' ')}" fill="${fill}"/>`
const surface =
  okoli.map((o) => svgPoly(o.body, o.barva)).join('') +
  svgPoly(obrys, povrch.barva) +
  zony
    .map(
      (s) =>
        `<rect x="${s.x - s.w / 2}" y="${s.z - s.d / 2}" width="${s.w}" height="${s.d}" fill="${s.barva}"/>`,
    )
    .join('')

export default defineMap({
  id: 'brno',
  name: NAME,
  city: CITY,
  description: {
    en: 'Grey 3D-printed concrete blocks on wood chips in the gardens above the city',
    cs: 'Šedé bloky z 3D tištěného betonu na štěpce v zahradách nad městem',
  },
  author: 'Parkour & Fight',
  order: 3,
  spots,
  court: plan,
  build,
  walker: (solids) => new ParkWalk(solids),
  bots: {
    zones: [
      [1.8, -9.25, 1.9],
      [-10.2, 8.75, 1.9],
      [9.8, 8.75, 1.9],
      [-10.2, -4.25, 1.9],
      [9.8, -2.25, 1.9],
      [-2.2, 8.75, 1.9],
      [-5.2, -9.25, 1.9],
      [8.8, -9.25, 1.9],
    ],
  },
  preview: () =>
    isoPreview({
      pieces: dily,
      zoom: 4.75,
      grass: '#6f8a45',
      surface,
      trees: stromy
        .filter(([x, z]) => Math.abs(x) < HW + 12 && Math.abs(z) < HD + 10)
        .map(([x, z]) => [x, z]),
    }),
  minimap: (view) => courtMinimap({ ...plan, name: NAME, city: CITY, surface, spots }, view),
  status: () => 'Žlutý kopec' + '   /   ' + t('Free training'),
})
