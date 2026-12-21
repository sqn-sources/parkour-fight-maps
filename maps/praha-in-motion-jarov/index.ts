// Parkourová hala In Motion Academy, Na Jarově 2424/2, Praha 3 – Žižkov.
//
// Vnitřní hala o ploše 504 m²: překližkové obložení stěn a plošiny po obvodu,
// černá pryžová podlaha, modrý gymnastický pás, molitanová jáma pod vysokou
// plošinou, schodiště, trojboké bloky, žluté hrazdy a ocelové vazníky se
// zářivkami. Číslovaná trasa vede jen po skutečných blocích haly, žádné věže
// nejsou potřeba. Podklady a míra jistoty jsou v prvky.ts a README.md.
import * as T from 'three'
import {
  Batch,
  CourtWalk,
  courseBlocks,
  courtMinimap,
  defineMap,
  equipment,
  isoPreview,
  markings,
  outdoors,
  randomSequence,
  surfaceSvg,
  texture,
  type Box,
  type CourtPlan,
  type Equipment,
  type GraphicsPass,
  t,
  localize,
  type Text,
} from '#sdk'
import { dily, hala, prekazky, trasa, vstup } from './prvky.ts'

export const plan: CourtPlan = {
  pieces: dily,
  route: trasa,
  pads: [],
  halfWidth: hala.x,
  halfDepth: hala.z,
  spawn: trasa[0].z + 6,
  bounds: { x: hala.x - 0.05, z: hala.z - 0.05 },
}

const spots: Text[] = [
  t('Start'),
  { en: 'Front of the hall', cs: 'Čelo haly' },
  { en: 'Entrance and pit', cs: 'Vstup a jáma' },
]
const atPit: Text = { en: 'By the foam pit', cs: 'U molitanové jámy' }
const hall: Text = { en: 'Parkour hall', cs: 'Parkourová hala' }
const NAME = 'In Motion Jarov'
const CITY: Text = { en: 'Prague', cs: 'Praha' }
const pit = prekazky.find((p) => p.id === 'P02')!
const carpet = prekazky.find((p) => p.id === 'P01')!

const PLY = 0xd6bb8c
const PLY_TOP = 0xe2cba2
const PLY_EDGE = 0xb8996a
const WALL = 0xe9e8e3
const STEEL = 0x8f969c

/** Překližka: světlé dřevo, spáry desek 1,22 m a řady vrutů. */
function plywood(repeatX: number, repeatY: number) {
  const tex = texture(256, (c) => {
    const rand = randomSequence(2424)
    c.fillStyle = '#d8bd8e'
    c.fillRect(0, 0, 256, 256)
    for (let i = 0; i < 60; i++) {
      c.strokeStyle = `rgba(150,110,60,${0.05 + rand() * 0.08})`
      c.lineWidth = 1 + rand() * 2
      c.beginPath()
      const y = rand() * 256
      c.moveTo(0, y)
      c.bezierCurveTo(80, y + rand() * 12 - 6, 170, y + rand() * 12 - 6, 256, y)
      c.stroke()
    }
    c.fillStyle = 'rgba(90,70,40,0.55)'
    for (let i = 8; i < 256; i += 40) {
      c.fillRect(6, i, 3, 3)
      c.fillRect(247, i, 3, 3)
    }
    c.fillStyle = 'rgba(120,90,50,0.6)'
    c.fillRect(0, 0, 2, 256)
    c.fillRect(0, 0, 256, 2)
  })
  tex.wrapS = tex.wrapT = T.RepeatWrapping
  tex.repeat.set(repeatX, repeatY)
  return tex
}

/** Pryžová podlaha z desek 1 × 1 m. */
function rubber() {
  const tex = texture(256, (c) => {
    const rand = randomSequence(2)
    c.fillStyle = '#26272a'
    c.fillRect(0, 0, 256, 256)
    for (let i = 0; i < 1400; i++) {
      c.fillStyle = rand() < 0.5 ? '#303135' : '#1d1e21'
      c.fillRect(rand() * 256, rand() * 256, 2, 2)
    }
    c.fillStyle = '#16171a'
    c.fillRect(0, 0, 256, 3)
    c.fillRect(0, 0, 3, 256)
  })
  tex.wrapS = tex.wrapT = T.RepeatWrapping
  tex.repeat.set(hala.x * 2, hala.z * 2)
  return tex
}

function plane(
  scene: T.Scene,
  w: number,
  h: number,
  mat: T.Material,
  x: number,
  y: number,
  z: number,
  ry = 0,
  rx = 0,
) {
  const m = new T.Mesh(new T.PlaneGeometry(w, h), mat)
  m.position.set(x, y, z)
  m.rotation.set(rx, ry, 0, 'YXZ')
  m.receiveShadow = true
  scene.add(m)
  return m
}

/** Překližkový blok s tmavší hranou a světlejší horní deskou. */
function plyBlock(b: Batch, e: Equipment) {
  const h = e.top - e.bottom
  b.box(e.x, e.bottom + h / 2, e.z, e.w, h, e.d, PLY)
  b.box(e.x, e.top - 0.015, e.z, e.w + 0.02, 0.03, e.d + 0.02, PLY_TOP)
  for (const [dx, dz] of [
    [-1, -1],
    [1, -1],
    [-1, 1],
    [1, 1],
  ])
    b.box(e.x + (dx * e.w) / 2, e.bottom + h / 2, e.z + (dz * e.d) / 2, 0.05, h, 0.05, PLY_EDGE)
}

/** Svítidla a okna: jeden instancovaný mesh bez stínů a bez osvětlení. */
function glowing(scene: T.Scene, boxes: [number, number, number, number, number, number][], color: number) {
  const mesh = new T.InstancedMesh(
    new T.BoxGeometry(1, 1, 1),
    new T.MeshBasicMaterial({ color }),
    boxes.length,
  )
  const m = new T.Matrix4()
  boxes.forEach(([x, y, z, w, h, d], i) =>
    mesh.setMatrixAt(i, m.compose(new T.Vector3(x, y, z), new T.Quaternion(), new T.Vector3(w, h, d))),
  )
  scene.add(mesh)
}

function build(fx: GraphicsPass) {
  const { scene, time } = outdoors(hala.x + 6)
  scene.add(new T.HemisphereLight(0xfffaf0, 0x3a3630, 0.9))
  const solids = courseBlocks(plan)
  const X = hala.x
  const Z = hala.z

  // Podlaha, gymnastický pás a molitanová jáma.
  const floor = plane(
    scene,
    X * 2,
    Z * 2,
    new T.MeshLambertMaterial({ map: rubber() }),
    0,
    0.002,
    0,
    0,
    -Math.PI / 2,
  )
  floor.receiveShadow = true
  plane(
    scene,
    carpet.w,
    carpet.d,
    new T.MeshLambertMaterial({ color: 0x4a7fc9 }),
    carpet.x,
    0.012,
    carpet.z,
    0,
    -Math.PI / 2,
  )

  const b = new Batch()
  // Žluté žíněnky u posuvných beden a plošin.
  b.box(-6, 0.04, -5.4, 1.6, 0.08, 1, 0xf0c419)
  b.box(-3.4, 0.04, -5.5, 1.4, 0.08, 0.9, 0xf0c419)
  b.box(9.4, 0.05, 5.8, 0.6, 0.1, 4.6, 0x3d6db3)

  // Rám jámy a molitanové kostky.
  const rim = 0.15
  b.box(pit.x, 0.45, pit.z + pit.d / 2 - rim / 2, pit.w, 0.9, rim, PLY)
  b.box(pit.x - pit.w / 2 + rim / 2, 0.45, pit.z, rim, 0.9, pit.d, PLY)
  b.box(pit.x + pit.w / 2 - rim / 2, 0.45, pit.z, rim, 0.9, pit.d, PLY)
  const rand = randomSequence(504)
  for (let i = 0; i < 230; i++) {
    const s = 0.3 + rand() * 0.08
    const x = pit.x - pit.w / 2 + rim + s / 2 + rand() * (pit.w - 2 * rim - s)
    const z = pit.z - pit.d / 2 + s / 2 + rand() * (pit.d - rim - s)
    b.box(
      x,
      0.15 + rand() * 0.65,
      z,
      s,
      s,
      s,
      rand() < 0.15 ? 0xcfd2cf : 0xe9ebe6,
      rand() * 6,
      rand() - 0.5,
      rand() - 0.5,
    )
  }
  solids.push({ x: pit.x, z: pit.z, w: pit.w, d: pit.d, bottom: 0, top: 0.8 })

  // Překližkové bloky vlastním modelem, hrazdy a trojboké bloky z SDK.
  for (const e of dily) if (e.kind === 'print') plyBlock(b, e)
  // Šikmá stěna plošiny nad jámou a hrazda na čelní stěně.
  b.box(12.05, 1.2, 3.35, 5.1, 2.4, 0.1, PLY_EDGE)
  equipment(
    scene,
    b,
    dily.filter((e) => e.kind !== 'print'),
    { facades: [PLY, PLY_EDGE], pitch: 1.22, joints: PLY_EDGE },
  )
  markings(scene, time, plan.route, plan.pads)
  b.build(scene)

  // Stěny haly: překližkové obložení do 3,2 m, nad ním bílá omítka a pás oken.
  const shell = new Batch()
  const ply = new T.MeshLambertMaterial({ map: plywood((X * 2) / 1.22, 1) })
  const plyShort = new T.MeshLambertMaterial({ map: plywood((Z * 2) / 1.22, 1) })
  const o = hala.obklad
  plane(scene, X * 2, o, ply, 0, o / 2, -Z + 0.01)
  plane(scene, X * 2, o, ply, 0, o / 2, Z - 0.01, Math.PI)
  plane(scene, Z * 2, o, plyShort, -X + 0.01, o / 2, 0, Math.PI / 2)
  plane(scene, Z * 2, o, plyShort, X - 0.01, o / 2, 0, -Math.PI / 2)
  const top = hala.strecha
  const t = 0.3
  shell.box(0, top / 2, -Z - t / 2, X * 2 + 2 * t, top, t, WALL)
  shell.box(0, top / 2, Z + t / 2, X * 2 + 2 * t, top, t, WALL)
  shell.box(-X - t / 2, top / 2, 0, t, top, Z * 2, WALL)
  shell.box(X + t / 2, top / 2, 0, t, top, Z * 2, WALL)
  shell.box(0, top + 0.15, 0, X * 2 + 2 * t, 0.3, Z * 2 + 2 * t, 0xd4d6d8)
  shell.box(0, 0.1, Z + 0.4, X * 2 + 1, 0.2, 0.2, 0x111111)
  // Dveře do zázemí.
  shell.box(X - 0.02, 1.05, vstup.z, 0.06, 2.1, vstup.d, 0x3b3f44)
  // Ocelové příhradové vazníky napříč halou, vaznice a vzduchotechnika.
  for (let x = -X + 2.5; x < X; x += 5) {
    shell.box(x, hala.vazniky, 0, 0.14, 0.14, Z * 2, STEEL)
    shell.box(x, top - 0.1, 0, 0.14, 0.14, Z * 2, STEEL)
    for (let z = -Z; z < Z - 0.1; z += 1.4) {
      const a = new T.Vector3(x, hala.vazniky, z)
      const c = new T.Vector3(x, top - 0.1, z + 1.4)
      shell.rod(a, c, 0.06, STEEL)
    }
  }
  for (const z of [-5, 0, 5]) shell.box(0, top - 0.25, z, X * 2, 0.12, 0.12, STEEL)
  shell.box(0, 6.4, -Z + 0.6, X * 2 - 1, 0.6, 0.8, 0xa9aeb2)
  shell.build(scene, undefined, false)

  const tubes: [number, number, number, number, number, number][] = []
  for (let x = -X + 1.6; x < X - 1; x += 2.6)
    for (const z of [-5.6, -2.8, 0, 2.8, 5.6]) tubes.push([x, hala.vazniky - 0.12, z, 1.5, 0.05, 0.12])
  glowing(scene, tubes, 0xffffff)
  const windows: [number, number, number, number, number, number][] = []
  for (let x = -X + 1.6; x < X - 1; x += 2.6) windows.push([x, 5.3, Z - 0.02, 2.2, 1.4, 0.04])
  glowing(scene, windows, 0xdcebf5)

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

/** Pohyb po rovné podlaze haly. Místa na plánku leží na volné podlaze uvnitř. */
class HallWalk extends CourtWalk {
  constructor(solids: Box[]) {
    super(plan, solids)
  }
  visit(index: number) {
    super.visit(index)
    const spot = [
      undefined,
      { x: -10.9, z: -4.4, yaw: -Math.PI / 2 },
      { x: 13.4, z: -6.6, yaw: Math.PI / 2 },
    ][index]
    if (!spot) return
    this.body.x = spot.x
    this.body.z = spot.z
    this.body.yaw = spot.yaw
  }
}

const surface = surfaceSvg('rect', hala.x, hala.z, '#2b2c30')

export default defineMap({
  id: 'praha-in-motion-jarov',
  name: NAME,
  city: CITY,
  description: {
    en: 'Indoor plywood hall: platforms around the edge, a foam pit and a tumbling track',
    cs: 'Krytá hala z překližky: plošiny po obvodu, molitanová jáma a gymnastický pás',
  },
  author: 'Parkour & Fight',
  spots,
  court: plan,
  build,
  walker: (solids) => new HallWalk(solids),
  bots: {
    zones: [
      [4.5, -5.8, 2],
      [8, -2, 2],
      [11.8, -6.4, 1.9],
      [-2, 5.6, 2],
      [-6.3, 6.6, 1.6],
      [-0.5, -4.2, 1.8],
      [-9.2, -6.2, 1.8],
      [5.5, -2.6, 2],
    ],
  },
  preview: () =>
    isoPreview({
      pieces: dily,
      zoom: 6.4,
      grass: '#3b3a37',
      surface,
      trees: [],
    }),
  minimap: (view) => courtMinimap({ ...plan, name: NAME, city: CITY, surface, spots }, view),
  status: (x, z) =>
    localize(Math.hypot(x - pit.x, z - pit.z) < 4 ? atPit : hall) + '   /   ' + t('Free training'),
})
