// Výstaviště, Praha 7: skutečné hřiště ve skutečné velikosti (1 : 1) a orientaci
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
  localize,
  type Text,
} from '#sdk'
import { cesty, dily, obrys, okoli, povrch, trasa, vstupy, zony } from './prvky.ts'

const NAME = 'Výstaviště'
const CITY: Text = { en: 'Prague 7', cs: 'Praha 7' }
const HW = 31.15
const HD = 6.75
/** Park kolem hřiště, kam hráč smí (poloviční rozměry). */
const PARK = { x: 43.15, z: 18.75 }

export const plan: CourtPlan = {
  pieces: dily,
  route: trasa,
  pads: [],
  halfWidth: HW,
  halfDepth: HD,
  spawn: trasa[0].z + 6,
  bounds: PARK,
}

const spotName: Text = { en: 'Na Výstavišti parkour park', cs: 'Parkourové hřiště Na Výstavišti' }
const spots = [t('Start'), t('West side'), t('East side')]

/** Stromy parku. Do hřiště ani na cesty nezasahují. */
const stromy: [number, number, number][] = [
  [6.9, -12.03, 9.3],
  [-63.16, -29.59, 8.42],
  [-75.31, 51.78, 15.49],
  [-38.55, 0.93, 9.31],
  [-44, 8.61, 12.21],
  [-68.7, -3.73, 11.17],
  [40.4, 14.55, 15.51],
  [76.69, -28.45, 10.05],
  [-33.41, 42.65, 11.9],
  [-24.32, -31.8, 11.67],
  [63.07, -31.09, 12.69],
  [25.55, -27.76, 8.37],
  [-5.45, -22.8, 9.67],
  [-6.9, 21.69, 10.24],
  [-62.81, -51.91, 8.26],
  [34.56, -53.75, 14.81],
  [35.91, -22.8, 15.34],
  [-76.45, 32.21, 15.62],
  [-76.82, -41.59, 9.11],
  [-12.49, -34.63, 10.85],
  [-39.19, 49.47, 14.56],
  [-49.47, -32.25, 9.33],
  [61.22, 41.71, 14.18],
  [73.74, -21.8, 15.29],
  [-0.79, -50.93, 11.36],
  [1.28, 12.71, 12.1],
  [71.09, 47.69, 15.19],
  [75.52, -41.9, 12.31],
  [55.87, 30.29, 12.86],
  [50.78, 13, 12.68],
  [11.33, -19.53, 12.76],
  [-66.04, -15.29, 9.67],
  [49.67, -3.19, 10.6],
  [74.72, 26.58, 8.45],
  [35.95, -4.33, 14.03],
  [-44.61, -23.89, 9.13],
  [-70.7, 11.69, 14.71],
  [-41.09, -10.15, 11.83],
  [18.03, 31.42, 13.06],
  [-33.5, 53.14, 13.29],
  [8.9, -50.38, 8.96],
  [-20.58, 27.63, 8.87],
  [-41.98, 23.49, 14.27],
  [45.01, -52.19, 12.03],
  [-12.43, 30.14, 15.04],
  [-58.37, -1.13, 8.87],
  [27.37, -49.65, 10.64],
  [8.86, 45.72, 15.99],
  [39.7, -45.17, 9.75],
  [54.88, 50.97, 14.76],
  [-55.75, 13.71, 11.6],
  [75.42, 42.43, 14.63],
  [-13.88, 51.39, 15.15],
  [25.32, 47, 14.37],
  [-60.93, 38.84, 9.51],
  [46.1, 27.56, 15.85],
  [-36.71, -24.53, 13.44],
  [-53.25, 24.66, 9.57],
  [-44.92, -44.63, 9.71],
  [64.27, 15.31, 9.05],
  [33.56, 52.27, 9.61],
  [-76.69, -25.03, 8.55],
  [71.05, 13.54, 8.86],
  [59.45, 5.98, 12.91],
  [74.24, 4.17, 9.2],
  [-18.47, -41.09, 12.67],
  [-66.92, 30.46, 15.42],
  [54.37, -20.57, 8.59],
  [-69.47, -38.91, 9.62],
  [-11.9, 16.57, 12.41],
  [-1.24, 43.25, 10.92],
  [42.06, 42.7, 12.36],
  [-21.46, -48.8, 8.66],
  [19.11, -19.95, 10.79],
  [-30.51, -26.89, 14.86],
  [45.42, 49.72, 10.18],
  [-34.44, 35.9, 10.97],
  [-23.4, 17.33, 8.64],
  [43.46, -31.39, 8.73],
  [-35.04, -40.9, 13.96],
  [57.75, 24.02, 15.56],
  [42.34, -17.44, 10.99],
  [-33.01, -14.98, 14.38],
  [42.88, -24.44, 14.57],
  [-72.34, 19.62, 12.42],
  [-3.96, -10.83, 12.49],
  [-53.02, 41.95, 11.83],
  [12.56, 12.44, 8.04],
  [75.61, -11.4, 14.08],
  [47.59, 35.85, 13.24],
  [-17.72, 41.65, 12.82],
  [-2.78, 36.87, 10.22],
  [-40.57, 40.92, 15.37],
  [-59.82, 46.12, 8.17],
  [-64.94, -22.37, 14.77],
  [37.19, 2.75, 11.93],
  [25.77, 32.02, 8.1],
  [-56.7, 52.23, 15.25],
  [2.17, -42.56, 13.82],
  [-9.3, -41.27, 10.06],
  [42.49, -1.1, 15.17],
  [75.56, -51.39, 12.26],
  [-56.85, 30.71, 10.1],
  [68.89, -35.71, 14.14],
  [-77.87, 9.59, 8.08],
  [32.9, -10.96, 11.5],
  [-31.01, 12.49, 13.32],
  [30.6, -33.84, 12.28],
  [-8.11, 43, 8.6],
  [-68.82, 47.05, 11.98],
]

const LAWN = 0x4f6b3a
const CURB = 0x97978a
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

  equipment(scene, b, dily, { facades: [0x9e8d77, 0x826752], pitch: 1.16 })
  markings(scene, time, plan.route, plan.pads)

  const rand = randomSequence(795)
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
  id: 'praha',
  name: NAME,
  city: CITY,
  description: {
    en: 'A long tartan park in the shade of trees: a concrete cube, angled walls, wooden frames and bars',
    cs: 'Protáhlé tartanové hřiště ve stínu stromů: betonová kostka, lomené stěny, dřevěné rámy a hrazdy',
  },
  author: 'Parkour & Fight',
  order: 2,
  spots,
  court: plan,
  build,
  walker: (solids) => new ParkWalk(solids),
  bots: {
    zones: [
      [25.85, 1.25, 1.9],
      [4.85, 2.25, 1.9],
      [17.85, -0.75, 1.9],
      [11.85, 3.25, 1.9],
      [25.85, -5.75, 1.9],
      [30.85, 0.25, 1.9],
      [22.85, -1.75, 1.9],
      [20.85, 1.25, 1.9],
    ],
  },
  preview: () =>
    isoPreview({
      pieces: dily,
      zoom: 3.18,
      grass: '#4f6b3a',
      surface,
      trees: stromy
        .filter(([x, z]) => Math.abs(x) < HW + 12 && Math.abs(z) < HD + 10)
        .map(([x, z]) => [x, z]),
    }),
  minimap: (view) => courtMinimap({ ...plan, name: NAME, city: CITY, surface, spots }, view),
  status: () => localize(spotName) + '   /   ' + t('Free training'),
})
