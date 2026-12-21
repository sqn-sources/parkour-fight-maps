// Krašovská, Plzeň: skutečné hřiště ve skutečné velikosti (1 : 1) a orientaci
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

const NAME = 'Krašovská'
const CITY = 'Plzeň'
const HW = 28.5
const HD = 7.85
/** Park kolem hřiště, kam hráč smí (poloviční rozměry). */
const PARK = { x: 40.5, z: 19.85 }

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
  [59.4, -42.55, 8.68],
  [-7.91, 23.13, 13.92],
  [-31.91, -53.27, 10.52],
  [-48.47, -14.21, 9.34],
  [-6.45, -44.82, 14.26],
  [-60.49, -42.24, 14.93],
  [-57.54, 8.45, 11.54],
  [10.83, 50.88, 8.76],
  [-53.05, 34.93, 15.5],
  [16.26, -15.46, 10.29],
  [36.6, -48.46, 12.38],
  [59.64, 16.55, 14.05],
  [-22.5, 16.76, 11.11],
  [41.38, -2.64, 8.4],
  [4.49, 45.8, 10.79],
  [65.57, -35.16, 13.29],
  [-14.33, 45.45, 15.96],
  [24.79, 28.79, 13.86],
  [-69.33, 34.24, 8.76],
  [28.58, -40.14, 8.03],
  [-74.77, 25.08, 10.77],
  [-3.83, 31.34, 9.07],
  [-65.48, 46.36, 15.76],
  [74.14, -41.04, 15.96],
  [-67.71, 10.37, 11.06],
  [35.47, 31.79, 10.13],
  [-61, -1.9, 10.07],
  [-70.94, -36.7, 13.46],
  [44.65, -17.52, 11.69],
  [24.26, 43.94, 15.78],
  [-65, -28.31, 10.37],
  [-2.32, -34.99, 9.61],
  [-40.87, 12.64, 13.85],
  [-52.84, 28.27, 10.37],
  [51.62, 37.96, 10.32],
  [-30.82, 40.04, 12.75],
  [-27.08, -26.75, 8.72],
  [-38.63, -30.66, 8.38],
  [-57.06, 18.3, 13.17],
  [46.62, -37.11, 9.21],
  [37.89, 19.29, 9.56],
  [28.12, -33.54, 15.7],
  [-65.37, 24.76, 11.09],
  [57.43, -12.37, 11.34],
  [46.79, -27.4, 15.11],
  [13.97, -21.84, 15.27],
  [-61.9, 39.54, 14.77],
  [-27.62, 24.77, 12.4],
  [-19.66, -28.89, 11.05],
  [24.26, 36.57, 9.41],
  [-11.53, 51.59, 9.6],
  [-44.97, 33.72, 13.25],
  [-63.27, -52.27, 9.58],
  [-48.97, -6.28, 8.57],
  [-27.5, 33.03, 12.03],
  [-15.94, -51.67, 8.89],
  [-25.17, 47, 8.76],
  [59.99, -20.29, 11.45],
  [-72.66, -51.41, 15.71],
  [-57.28, -49.49, 13.88],
  [5.48, -25.22, 8.16],
  [0.44, 54.5, 9.31],
  [-45.05, 52.72, 8.9],
  [-47.1, 22.34, 8.42],
  [56.42, 27.29, 12.51],
  [-70.48, -6.65, 15.35],
  [54.29, 48.04, 10.11],
  [4.22, -52.05, 14.6],
  [60.31, -1.35, 8.25],
  [29.45, -25.76, 9.12],
  [-51.87, 46.96, 10.46],
  [11.84, -41.05, 8.38],
  [-67.65, -46.31, 8.87],
  [67.7, 47.48, 12.36],
  [37.22, 49.76, 9.9],
  [-37.12, 46.47, 11.14],
  [71.71, 10.13, 14.04],
  [-14.06, 30.33, 8.58],
  [-59.99, -20.32, 15.33],
  [-54.09, 53.93, 10.63],
]

const LAWN = 0x6e8c46
const CURB = 0x8f8a80
const PATH = 0xb9b4a8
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

  equipment(scene, b, dily, { facades: [0xbfb8a8, 0xa39b8a], pitch: 1.2, joints: 0x7c766b })
  markings(scene, time, plan.route, plan.pads)

  const rand = randomSequence(1696)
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
  id: 'plzen-krasovska',
  name: NAME,
  city: CITY,
  description: {
    en: 'The largest parkour park in Czechia: steel cubes, concrete frames, grey blocks and beams on tartan',
    cs: 'Největší parkourové hřiště v Česku: ocelové krychle, betonové rámy, šedé bloky a trámy na tartanu',
  },
  author: 'Parkour & Fight',
  order: 10,
  spots,
  court: plan,
  build,
  walker: (solids) => new ParkWalk(solids),
  bots: {
    zones: [
      [3.5, 6.15, 1.9],
      [27.5, -6.85, 1.9],
      [-8.5, -3.85, 1.9],
      [11.5, 6.15, 1.9],
      [-2.5, 7.15, 1.9],
      [0.5, 7.15, 1.9],
      [25.5, -6.85, 1.9],
      [2.5, 7.15, 1.9],
    ],
  },
  preview: () =>
    isoPreview({
      pieces: dily,
      zoom: 3.43,
      grass: '#6e8c46',
      surface,
      trees: stromy
        .filter(([x, z]) => Math.abs(x) < HW + 12 && Math.abs(z) < HD + 10)
        .map(([x, z]) => [x, z]),
    }),
  minimap: (view) => courtMinimap({ ...plan, name: NAME, city: CITY, surface, spots }, view),
  status: () => 'Krašovská' + '   /   ' + t('Free training'),
})
