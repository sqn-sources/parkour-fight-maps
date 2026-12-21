// Amager Strandpark, Kodaň: skutečné hřiště ve skutečné velikosti (1 : 1) a orientaci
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
  type Text,
} from '#sdk'
import { cesty, dily, obrys, okoli, povrch, trasa, vstupy, zony } from './prvky.ts'

const NAME = 'Amager Strandpark'
const CITY: Text = { en: 'Copenhagen', cs: 'Kodaň' }
const HW = 14.5
const HD = 15.84
/** Park kolem hřiště, kam hráč smí (poloviční rozměry). */
const PARK = { x: 26.5, z: 27.84 }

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
  [-45.83, 49.92, 13.19],
  [-17.61, 28.77, 14.33],
  [-16.52, 38.4, 11.16],
  [-53.43, -42.97, 12.27],
  [-45.79, -32.63, 8.2],
  [-55.59, 54.73, 9.43],
  [-58.16, -8.68, 11.49],
  [-33.15, 17.59, 15.39],
  [-46.01, -48.46, 9.37],
  [-35.06, -19.34, 10],
  [-23.07, 51.99, 13.64],
  [-20.56, -29.51, 14.76],
  [-44.2, 30.22, 8.44],
  [-31.47, -35.07, 15.81],
  [-59.97, -28.15, 9.1],
  [-27.01, 21.77, 9.5],
  [-32.23, 7.06, 10.48],
  [-49.49, -7.5, 13.61],
  [-37.84, 34.43, 15.67],
  [-54.58, -51.96, 8.37],
  [-47.09, 18.99, 12],
  [-36.74, -44.19, 12.12],
  [-53.34, 32.38, 11.65],
  [-37.23, -9.2, 9.88],
  [-23.49, -40.99, 9.23],
  [-53.38, -35.64, 10.17],
  [-60.78, 37.85, 12.85],
  [-38.77, 24.37, 10.22],
  [-26.92, -18.95, 11.27],
  [-60.93, 1.07, 15.93],
  [-30.04, -59.35, 11.11],
  [-54.69, 40.65, 15.09],
  [-26.02, -11.31, 11.36],
  [-59.76, 21.29, 8.92],
  [-52.6, 48.49, 14.53],
  [-26.66, -26.42, 13.39],
  [-21.29, -62.1, 15.16],
  [-46.23, 9.82, 15.43],
  [-28.18, -2.28, 12.99],
  [-40.3, 0.87, 14.25],
  [-42.64, -21.17, 13.59],
  [-52.23, 62.65, 9.39],
  [-25.13, -53.03, 15.62],
  [-18.52, -36.49, 11.66],
  [-38.86, -37.09, 9.55],
  [-17, 61.41, 8.71],
  [-55.64, 16.25, 13.17],
  [-61.49, 58.94, 11.1],
  [-59.19, -39.29, 11.16],
  [-27.94, 36.37, 12.2],
  [-14.26, 53, 15.78],
  [-30.44, 43.1, 8.76],
  [-24.91, 7.96, 9.48],
  [-23.21, 42.44, 14.78],
  [-61.45, -56.11, 13.97],
  [-39.78, -52.35, 14.76],
  [-44.09, -12.16, 14.76],
  [-56.04, -62.81, 11.11],
  [-16.9, -45.5, 8.78],
  [-36.98, 55.45, 15.26],
  [-24.02, 30.86, 12.14],
  [-39.7, -29.29, 13.92],
  [-51.12, -16.73, 14.64],
  [-52.96, 3.3, 13.61],
  [-28.75, 57.7, 11.47],
  [-30.6, -49.13, 9.84],
  [-50.21, -59.37, 8.07],
  [-49.32, -23.8, 13.16],
  [-39.83, -60.81, 14.83],
  [-48.24, 56.74, 13.4],
]

const LAWN = 0xd6ccb4
const CURB = 0xb9b09b
const PATH = 0xc8c6bf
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

  equipment(scene, b, dily, { facades: [0xc9c6bd, 0xb3afa5], pitch: 2.6, joints: 0x8f8b82 })
  markings(scene, time, plan.route, plan.pads)

  const rand = randomSequence(2300)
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
  id: 'kodan-amager-strandpark',
  name: NAME,
  city: CITY,
  description: {
    en: 'Parkour walls and a block on the sand by the Amager Strandpark promenade',
    cs: 'Parkourové stěny a blok na písku u promenády Amager Strandparku',
  },
  author: 'Parkour & Fight',
  order: 33,
  spots,
  court: plan,
  build,
  walker: (solids) => new ParkWalk(solids),
  bots: {
    zones: [
      [4.5, -2.84, 1.9],
      [13.5, 13.16, 1.9],
      [1.5, 9.16, 1.9],
      [12.5, 3.16, 1.9],
      [-1.5, -7.84, 1.9],
      [-0.5, 2.16, 1.9],
      [6.5, 14.16, 1.9],
      [4.5, 4.16, 1.9],
    ],
  },
  preview: () =>
    isoPreview({
      pieces: dily,
      zoom: 3.25,
      grass: '#d6ccb4',
      surface,
      trees: stromy
        .filter(([x, z]) => Math.abs(x) < HW + 12 && Math.abs(z) < HD + 10)
        .map(([x, z]) => [x, z]),
    }),
  minimap: (view) => courtMinimap({ ...plan, name: NAME, city: CITY, surface, spots }, view),
  status: () => 'Amager Strandpark' + '   /   ' + t('Free training'),
})
