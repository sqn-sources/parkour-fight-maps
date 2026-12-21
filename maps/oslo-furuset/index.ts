// Furuset, Oslo: skutečné hřiště ve skutečné velikosti (1 : 1) a orientaci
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

const NAME = 'Furuset'
const CITY = 'Oslo'
const HW = 16.75
const HD = 8.52
/** Park kolem hřiště, kam hráč smí (poloviční rozměry). */
const PARK = { x: 28.75, z: 20.52 }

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
  [15.81, -47.41, 9.7],
  [28.21, 1.87, 8.64],
  [39.75, 23.22, 13.85],
  [-52.56, 52.87, 9.88],
  [-6.13, 17.16, 12.49],
  [-54.05, -53.84, 12.22],
  [-29.73, -20.85, 10.42],
  [55.25, -21.85, 8.23],
  [52.26, -5.05, 8.93],
  [-55.7, 3.83, 10.4],
  [33.48, -22.53, 8.32],
  [63.21, -19.78, 9.83],
  [30.54, 48.97, 12.95],
  [-29.04, -2.05, 8.97],
  [-5.27, 50.98, 13.21],
  [44.03, -12.15, 14.94],
  [9.42, -36.49, 12.44],
  [10.48, 39.12, 10.26],
  [39.62, -44.22, 13.68],
  [57.65, -11.48, 9.45],
  [26.53, -16.25, 11.8],
  [-5.04, -54.96, 10.31],
  [46.75, 8.2, 13.28],
  [-18.24, 37.09, 13.84],
  [-19.35, -54.51, 9.46],
  [35.48, -7.52, 8.05],
  [-3.5, -31.56, 11.56],
  [61.77, 6.56, 15.13],
  [-21.71, -16.41, 11.48],
  [4.81, 24.17, 12.68],
  [-50.1, -20.47, 13.12],
  [21.26, 17.72, 14.96],
  [-51.41, 37.08, 14.09],
  [22.39, -31.11, 11.26],
  [-6, 32.16, 15.84],
  [-14.04, -46.8, 13.5],
  [-27.9, -11.24, 15.31],
  [50.58, 29.95, 14.72],
  [43.04, 54.51, 12.3],
  [-45.49, 40.3, 11.6],
  [57.79, -50.14, 12.07],
  [-39.84, 50.95, 10.49],
  [37.84, -32.02, 12.56],
  [-36.16, 16.22, 13.52],
  [39.55, 35.64, 13.27],
  [7.36, -24.82, 14.23],
  [27.37, 32.39, 10.01],
  [47.23, -30.68, 11.76],
  [-43.94, -47.03, 12.3],
  [-17.24, 50.72, 15.21],
  [-35.82, -33.51, 12.92],
  [6.21, -53.2, 11.88],
  [38.16, -52.53, 12.41],
  [-62.53, 19.91, 15.93],
  [-57.19, -3.42, 8.6],
  [-46.29, -27.72, 15.16],
  [-38.81, -13.72, 8.71],
  [38.42, 7.29, 10.36],
  [-53.18, 19, 10.8],
  [-15.1, -18.63, 13.8],
  [-2.71, -25.03, 8.39],
  [26.99, -52.43, 13.42],
  [27.22, 39.13, 13.22],
  [61.09, 29.37, 15.47],
  [46.42, 39.67, 11.7],
  [-18.28, -40.31, 9.96],
  [-49.49, -37.42, 15.37],
  [-52.68, 25.66, 15.39],
  [28.44, 23.81, 9.32],
  [-14.2, 19.31, 11.22],
]

const LAWN = 0x5f8a3e
const CURB = 0x9c9483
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

  equipment(scene, b, dily, { facades: [0xb9b4aa, 0x9f9a90], pitch: 2.8, joints: 0x7b776f })
  markings(scene, time, plan.route, plan.pads)

  const rand = randomSequence(1001)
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
  id: 'oslo-furuset',
  name: NAME,
  city: CITY,
  description: {
    en: 'Steel pole parkour scaffolding and tall posts on gravel in Verdensparken',
    cs: 'Parkourové lešení z ocelových tyčí a vysoké kůly na štěrku ve Verdensparken',
  },
  author: 'Parkour & Fight',
  order: 32,
  spots,
  court: plan,
  build,
  walker: (solids) => new ParkWalk(solids),
  bots: {
    zones: [
      [-8.75, 6.48, 1.9],
      [-15.75, -7.52, 1.9],
      [-2.75, -5.52, 1.9],
      [-0.75, 3.48, 1.9],
      [-11.75, -0.52, 1.9],
      [-8.75, -7.52, 1.9],
      [-3.75, 7.48, 1.9],
      [-14.75, -3.52, 1.9],
    ],
  },
  preview: () =>
    isoPreview({
      pieces: dily,
      zoom: 5,
      grass: '#5f8a3e',
      surface,
      trees: stromy
        .filter(([x, z]) => Math.abs(x) < HW + 12 && Math.abs(z) < HD + 10)
        .map(([x, z]) => [x, z]),
    }),
  minimap: (view) => courtMinimap({ ...plan, name: NAME, city: CITY, surface, spots }, view),
  status: () => 'Furuset parkourpark' + '   /   ' + t('Free training'),
})
