// PKGen Republic, Londýn: krytá parkourová hala podle fotek provozovatele. Číslovaná
// trasa vede jen po skutečných blocích haly, žádné věže tu nejsou. Podklady
// a míra jistoty jsou v prvky.ts a README.md.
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
  surfaceSvg,
  type Box,
  type CourtPlan,
  type Equipment,
  type GraphicsPass,
  t,
  type Text,
} from '#sdk'
import { dily, hala, trasa, vstupy, zony } from './prvky.ts'

export const plan: CourtPlan = {
  pieces: dily,
  route: trasa,
  pads: [],
  halfWidth: hala.x,
  halfDepth: hala.z,
  spawn: trasa[0].z + 6,
  bounds: { x: hala.x - 0.05, z: hala.z - 0.05 },
}

const spots = [t('Start'), t('West side'), t('East side')]
const NAME = 'PKGen Republic'
const CITY: Text = { en: 'London', cs: 'Londýn' }
const FLOOR = 0x2a2b2e
const WALL = 0xeeeeec
const WAINSCOT = 0xdcdcd8
const BLOCK = 0xd2b27e
const BLOCK_TOP = 0xdcc093
const STEEL = 0x8f969c
const hex = (c: string) => parseInt(c.slice(1), 16)

/** Blok s tmavší hranou a světlejší horní deskou. */
function block(b: Batch, e: Equipment) {
  const h = e.top - e.bottom
  b.box(e.x, e.bottom + h / 2, e.z, e.w, h, e.d, BLOCK)
  b.box(e.x, e.top - 0.015, e.z, e.w + 0.02, 0.03, e.d + 0.02, BLOCK_TOP)
}

/** Svítidla: jeden instancovaný mesh bez stínů a bez osvětlení. */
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
  const b = new Batch()
  b.box(0, -0.05, 0, X * 2, 0.1, Z * 2, FLOOR)
  for (const s of zony) b.box(s.x, 0.02 + s.h / 2, s.z, s.w, s.h, s.d, hex(s.barva))
  for (const s of zony) if (s.h > 0.05) solids.push({ x: s.x, z: s.z, w: s.w, d: s.d, bottom: 0, top: s.h })
  for (const e of dily) if (e.kind === 'print') block(b, e)
  equipment(
    scene,
    b,
    dily.filter((e) => e.kind !== 'print'),
    { facades: [BLOCK, BLOCK_TOP], pitch: 1.22, joints: BLOCK_TOP },
  )
  markings(scene, time, plan.route, plan.pads)
  b.build(scene)

  // Stěny se soklem, strop, vazníky a dveře.
  const shell = new Batch()
  const top = hala.strecha
  const t = 0.3
  shell.box(0, top / 2, -Z - t / 2, X * 2 + 2 * t, top, t, WALL)
  shell.box(0, top / 2, Z + t / 2, X * 2 + 2 * t, top, t, WALL)
  shell.box(-X - t / 2, top / 2, 0, t, top, Z * 2, WALL)
  shell.box(X + t / 2, top / 2, 0, t, top, Z * 2, WALL)
  const o = hala.obklad
  shell.box(0, o / 2, -Z + 0.03, X * 2, o, 0.06, WAINSCOT)
  shell.box(0, o / 2, Z - 0.03, X * 2, o, 0.06, WAINSCOT)
  shell.box(-X + 0.03, o / 2, 0, 0.06, o, Z * 2, WAINSCOT)
  shell.box(X - 0.03, o / 2, 0, 0.06, o, Z * 2, WAINSCOT)
  shell.box(0, top + 0.15, 0, X * 2 + 2 * t, 0.3, Z * 2 + 2 * t, 0xd4d6d8)
  for (const v of vstupy) {
    const onX = Math.abs(Math.abs(v.x) - X) < 0.5
    shell.box(
      onX ? Math.sign(v.x) * (X - 0.07) : v.x,
      1.05,
      onX ? v.z : Math.sign(v.z) * (Z - 0.07),
      onX ? 0.06 : 1.6,
      2.1,
      onX ? 1.6 : 0.06,
      0x3b3f44,
    )
  }
  for (let x = -X + 3; x < X; x += 6) shell.box(x, hala.vazniky, 0, 0.18, 0.4, Z * 2, STEEL)
  for (const z of [-Z / 2, 0, Z / 2]) shell.box(0, hala.vazniky + 0.3, z, X * 2, 0.12, 0.12, STEEL)
  shell.build(scene, undefined, false)

  const tubes: [number, number, number, number, number, number][] = []
  for (let x = -X + 2; x < X - 1; x += 3)
    for (let z = -Z + 2; z < Z - 1; z += 3) tubes.push([x, hala.vazniky - 0.3, z, 1.4, 0.05, 0.14])
  glowing(scene, tubes, 0xffffff)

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
    const spot = [undefined, { x: -10.5, z: 0, yaw: -Math.PI / 2 }, { x: 4.5, z: 0, yaw: Math.PI / 2 }][index]
    if (!spot) return
    this.body.x = spot.x
    this.body.z = spot.z
    this.body.yaw = spot.yaw
  }
}

const surface = surfaceSvg('rect', hala.x, hala.z, '#2a2b2e')

export default defineMap({
  id: 'londyn-pkgen-republic',
  name: NAME,
  city: CITY,
  description: {
    en: 'Parkour Generations hall: plywood walls with red scaffolding, a scaffold cube and rings on black rubber',
    cs: 'Hala Parkour Generations: překližkové stěny s červeným lešením, lešenářská krychle a ringy na černé pryži',
  },
  author: 'Parkour & Fight',
  order: 40,
  spots,
  court: plan,
  build,
  walker: (solids) => new HallWalk(solids),
  bots: {
    zones: [
      [-6.5, -1.5, 1.8],
      [9.5, 4.5, 1.8],
      [0.5, 4.5, 1.8],
      [6, -0.5, 1.8],
      [-3, 2, 1.8],
      [-9.5, -4.5, 1.8],
      [-9.5, 0.5, 1.8],
      [-9, -2, 1.8],
    ],
  },
  preview: () => isoPreview({ pieces: dily, zoom: 8.33, grass: '#3b3a37', surface, trees: [] }),
  minimap: (view) => courtMinimap({ ...plan, name: NAME, city: CITY, surface, spots }, view),
  status: () => 'Parkour Generations, Republic' + '   /   ' + t('Free training'),
})
