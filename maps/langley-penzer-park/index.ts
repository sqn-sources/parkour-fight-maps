// Penzer Park, Langley: skutečné hřiště ve skutečné velikosti (1 : 1) a orientaci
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

const NAME = 'Penzer Park'
const CITY = 'Langley'
const HW = 41.09
const HD = 15.18
/** Park kolem hřiště, kam hráč smí (poloviční rozměry). */
const PARK = { x: 53.09, z: 27.18 }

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
  [-74.67, 54.72, 14.52],
  [-13.82, 33.06, 14.02],
  [71.8, 4.27, 15.1],
  [-26.91, -51.47, 9.81],
  [44.22, -47.86, 8.81],
  [6.14, 47.75, 11.86],
  [-77.19, -52.28, 14.45],
  [62.2, 20.54, 13.79],
  [-14.66, 60.25, 12.71],
  [-64.85, -26.64, 12.34],
  [-56.69, 3.51, 13.78],
  [-81.92, 37.55, 9.83],
  [-63.1, -57.13, 12.02],
  [76.2, -62.08, 9.57],
  [11.4, 27.9, 10.2],
  [28.72, 59.61, 13.87],
  [-79.02, 49.29, 12.69],
  [28.54, -46.76, 12.22],
  [-75.98, -60.23, 13.45],
  [22.33, 23.93, 8.78],
  [-53.19, -30.12, 10.56],
  [34.56, 53.55, 14.66],
  [9.65, -39.39, 10.09],
  [1.86, 58.79, 10.45],
  [45.85, 58.28, 11.82],
  [-85.53, 8.23, 11.81],
  [-30.02, 44.1, 9.55],
  [22.02, 35.72, 13.55],
  [-69.61, 40.14, 13.48],
  [36.63, 25.43, 12.94],
  [-10.53, 46.49, 10.39],
  [21.63, 43.52, 11.01],
  [84.85, 32.69, 9.29],
  [82.24, 53.08, 14.1],
  [80.23, 5.29, 15.93],
  [1.66, -44.63, 11.37],
  [-87.77, 55.27, 13.14],
  [-41.23, -30.87, 11.74],
  [28.43, 29.38, 9.05],
  [-29.1, 30.36, 10.46],
  [61.9, 56.65, 8.25],
  [-32.26, -26.98, 13.93],
  [-57.32, -50.72, 9.67],
  [57.38, 2.01, 12.88],
  [-4.02, 51.99, 15.19],
  [-58.49, 54.04, 13.5],
  [-76.03, 12.6, 12.73],
  [28.72, 41.49, 11.9],
  [27.53, -31.74, 13.22],
  [68.66, -43.38, 8.35],
  [7.93, -49.49, 8.37],
  [11.52, -31.99, 9.95],
  [-15.73, -45.23, 13.34],
  [-82.01, 25.66, 11.34],
  [59.91, -41.63, 14.26],
  [51.32, -33.67, 11.22],
  [87.26, 7.22, 11.01],
  [2.26, 26.42, 10.98],
  [10.47, 57.62, 12.42],
  [-42.32, -61.16, 8.03],
  [-52.11, 51.95, 13.88],
  [-83.23, -22.62, 15.63],
  [59.24, -48.97, 9.16],
  [-49.05, 42.56, 14.51],
  [87.65, -49.96, 14.68],
  [60.71, -7.5, 14.33],
  [-66.32, 21.58, 8.94],
  [-56.97, 41.61, 15.49],
  [75.59, 59.21, 9.82],
  [44.66, -55.47, 9.66],
]

const LAWN = 0x7f9a4e
const CURB = 0x8a8780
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

  equipment(scene, b, dily, { facades: [0xc9a46e, 0xb08a5a], pitch: 2.4, joints: 0x7d6a4f })
  markings(scene, time, plan.route, plan.pads)

  const rand = randomSequence(4748)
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
  id: 'langley-penzer-park',
  name: NAME,
  city: CITY,
  description: {
    en: "Canada's largest outdoor parkour park: yellow cedar beams and platforms on rubber",
    cs: 'Největší venkovní parkourový park Kanady: trámy a plošiny ze žlutého cedru na pryži',
  },
  author: 'Parkour & Fight',
  order: 30,
  spots,
  court: plan,
  build,
  walker: (solids) => new ParkWalk(solids),
  bots: {
    zones: [
      [-5.09, 8.82, 1.9],
      [-40.09, -9.18, 1.9],
      [-8.09, -13.18, 1.9],
      [11.91, -5.18, 1.9],
      [-23.09, -3.18, 1.9],
      [10.91, 11.82, 1.9],
      [-1.09, -3.18, 1.9],
      [-29.09, -13.18, 1.9],
    ],
  },
  preview: () =>
    isoPreview({
      pieces: dily,
      zoom: 2.5,
      grass: '#7f9a4e',
      surface,
      trees: stromy
        .filter(([x, z]) => Math.abs(x) < HW + 12 && Math.abs(z) < HD + 10)
        .map(([x, z]) => [x, z]),
    }),
  minimap: (view) => courtMinimap({ ...plan, name: NAME, city: CITY, surface, spots }, view),
  status: () => 'Penzer Park' + '   /   ' + t('Free training'),
})
