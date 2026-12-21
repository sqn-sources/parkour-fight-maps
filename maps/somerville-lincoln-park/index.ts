// Lincoln Park, Somerville: skutečné hřiště ve skutečné velikosti (1 : 1) a orientaci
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

const NAME = 'Lincoln Park'
const CITY = 'Somerville'
const HW = 16.65
const HD = 2.9
/** Park kolem hřiště, kam hráč smí (poloviční rozměry). */
const PARK = { x: 28.65, z: 14.9 }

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
  [-59.17, -25.76, 11.02],
  [-21.25, 40.28, 15.3],
  [-35.45, 18.2, 8.98],
  [27.98, 47.25, 14.49],
  [56.02, 26.15, 14.14],
  [-58.19, -44.14, 11.13],
  [36.71, -43.51, 10.48],
  [-44.03, 24.77, 8.06],
  [29.46, -26.88, 9.84],
  [-35.32, -48.3, 12.42],
  [3.33, -44.42, 13.21],
  [-53.77, 37.42, 9.77],
  [-35.32, 40.51, 9.78],
  [12.29, 17.52, 9.62],
  [52.34, 0.89, 12.22],
  [-47.86, 43.32, 14.78],
  [-23.13, -30.19, 13.1],
  [10.15, 29.24, 14.96],
  [-61.01, 0.46, 12.83],
  [-42.38, -47.25, 10.44],
  [4.12, 16.51, 11.58],
  [-32.29, -0.39, 9.95],
  [-18.19, -41.21, 14.97],
  [-11.75, 39.71, 14.57],
  [-55.71, 7.43, 13.81],
  [-33.88, -38.71, 12.97],
  [20.68, 16.94, 12.53],
  [6.01, -36.3, 10.22],
  [24.42, 26.87, 13.59],
  [32.56, -34.87, 15.66],
  [11.14, -45, 14.45],
  [-28.28, 34.73, 12.07],
  [-51.33, -49.83, 12.95],
  [4.73, -28.57, 11.35],
  [47.57, -35.45, 15.09],
  [-42.58, -36.45, 15.15],
  [43.99, 42.59, 8.99],
  [32.71, 35.37, 15.28],
  [41.48, 11.8, 10.79],
  [53.98, 34.54, 9.2],
  [-34.51, -12.88, 11.38],
  [57.45, 18.2, 9.43],
  [-53.8, -1.6, 15.02],
  [37.02, 42.55, 9.94],
  [-5.36, -41.83, 11.93],
  [59.91, 41.87, 11.95],
  [49.82, -44.89, 8.75],
  [-52.77, -40.5, 8.17],
  [53.23, -12.08, 11.79],
  [23.17, -18.62, 12.48],
  [-48.25, -26.47, 9.12],
  [-35.11, 49.63, 13.5],
  [20.58, 47.04, 10.78],
  [-50.86, 17.18, 10.86],
  [-0.09, 38.94, 14.83],
  [60.34, 11.67, 15.02],
  [-23.65, 29.9, 11.6],
  [-52.08, -20.57, 13.02],
  [29.83, 19.45, 15.45],
  [26.28, -0.39, 15.9],
  [-41.04, 32.65, 14.32],
  [-60.95, -6.97, 13.52],
  [63.5, 29.4, 13.66],
  [27.96, 12.63, 9.22],
  [39.11, 0.59, 14.82],
  [-61.95, 31.47, 9.02],
  [57.33, -44.65, 13.07],
  [34.34, -7.58, 15.73],
  [63.47, -12.12, 15.03],
  [0.06, 46.19, 15.27],
]

const LAWN = 0x6f8f4a
const CURB = 0xa3a098
const PATH = 0xc4bfb3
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

  const rand = randomSequence(290)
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
  id: 'somerville-lincoln-park',
  name: NAME,
  city: CITY,
  description: {
    en: 'Parkour area between the basketball court and the skatepark: a stepped concrete wall, bars and blocks',
    cs: 'Parkourová plocha mezi basketbalem a skateparkem: stupňovitá betonová zeď, hrazdy a bloky',
  },
  author: 'Parkour & Fight',
  order: 31,
  spots,
  court: plan,
  build,
  walker: (solids) => new ParkWalk(solids),
  bots: {
    zones: [
      [4.35, 2.1, 1.9],
      [-22.65, -8.9, 1.9],
      [22.35, -8.9, 1.9],
      [-13.65, 8.1, 1.9],
      [20.35, 8.1, 1.9],
      [-6.65, -8.9, 1.9],
      [9.35, -8.9, 1.9],
      [-22.65, 2.1, 1.9],
    ],
  },
  preview: () =>
    isoPreview({
      pieces: dily,
      zoom: 5.31,
      grass: '#6f8f4a',
      surface,
      trees: stromy
        .filter(([x, z]) => Math.abs(x) < HW + 12 && Math.abs(z) < HD + 10)
        .map(([x, z]) => [x, z]),
    }),
  minimap: (view) => courtMinimap({ ...plan, name: NAME, city: CITY, surface, spots }, view),
  status: () => 'Lincoln Park' + '   /   ' + t('Free training'),
})
