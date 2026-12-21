// Vzorová mapa: vlastní svět postavený přímo z Map SDK.
//
// Na rozdíl od defineCourt() tady máš celou scénu ve svých rukou: terén,
// budovy, světla, vlastní pohyb hráče, plánek i text v HUD. Hra od mapy
// potřebuje jen objekt podle rozhraní MapDefinition (viz docs/map-api.md).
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
  texture,
  type GraphicsPass,
  localize,
  t,
  type Text,
} from '#sdk'
import { fountain, plan } from './plan.ts'

// Texty pro hráče píšeš anglicky, překlady jsou volitelné: { en: '…', cs: '…' }.
// t() přeloží texty, které už hra zná, např. t('Start') nebo t('Free training').
const NAME: Text = { en: 'My world', cs: 'Můj svět' }
const CITY: Text = { en: 'City', cs: 'Město' }
const spots = [t('Start'), t('West side'), t('East side')]

function build(fx: GraphicsPass) {
  // Obloha se sluncem, mlhou a stíny pokrývajícími ±25 m.
  const { scene, time } = outdoors(plan.bounds.x + 5)
  const solids = courseBlocks(plan)

  // Dlažba náměstí jako textura namalovaná na canvas.
  const paving = texture(512, (c) => {
    c.fillStyle = '#9a948a'
    c.fillRect(0, 0, 512, 512)
    c.strokeStyle = '#7c776f'
    c.lineWidth = 3
    for (let i = 0; i <= 512; i += 32) {
      c.beginPath()
      c.moveTo(i, 0)
      c.lineTo(i, 512)
      c.moveTo(0, i)
      c.lineTo(512, i)
      c.stroke()
    }
  })
  paving.wrapS = paving.wrapT = T.RepeatWrapping
  paving.repeat.set(12, 12)
  const ground = new T.Mesh(new T.PlaneGeometry(120, 120), new T.MeshLambertMaterial({ map: paving }))
  ground.rotation.x = -Math.PI / 2
  ground.receiveShadow = true
  scene.add(ground)

  // Prvky z plánu, čísla trasy a odrazové desky.
  const b = new Batch()
  equipment(scene, b, plan.pieces, { facades: [0xb9b2a5, 0xa39c90], pitch: 0.9 })
  markings(scene, time, plan.route, plan.pads)

  // Kašna (s kolizí) a domy kolem náměstí.
  b.cylinder(fountain.x, fountain.height / 2, fountain.z, fountain.radius, fountain.height, 0xc9c1b1)
  b.cylinder(fountain.x, 1.2, fountain.z, 0.25, 1.6, 0x7d8a8f)
  solids.push({
    x: fountain.x,
    z: fountain.z,
    w: fountain.radius * 2,
    d: fountain.radius * 2,
    bottom: 0,
    top: fountain.height,
  })
  const colors = [0xe0c9a6, 0xc98f6b, 0xd9d3bf, 0xb7c4c9]
  for (let i = 0; i < 9; i++) {
    const x = -24 + i * 6
    for (const z of [-plan.bounds.z - 6, plan.bounds.z + 6]) {
      const h = 9 + ((i * 7) % 5)
      b.box(x, h / 2, z, 5.8, h, 8, colors[i % colors.length])
      b.hip(x, h + 1.5, z, 6.2, 3, 8.4, 0x8a4532)
    }
  }
  b.build(scene)

  const empty = new T.Group()
  return {
    scene,
    solids,
    render(r: T.WebGLRenderer, cam: T.PerspectiveCamera, t: number, quality: number) {
      time.value = t
      r.shadowMap.enabled = quality > 0
      try {
        fx.render(scene, cam, t, empty)
      } finally {
        r.shadowMap.enabled = false
      }
    },
  }
}

export default defineMap({
  id: 'muj-svet',
  name: NAME,
  city: CITY,
  description: {
    en: 'A square with concrete blocks and a fountain',
    cs: 'Náměstí s betonovými bloky a kašnou',
  },
  author: 'Tvoje jméno',
  spots,
  // Volitelné: zapne obecné testy trasy, odrazových desek a plotu pro hřiště.
  court: plan,
  build,
  walker: (solids) => new CourtWalk(plan, solids),
  bots: {
    zones: [
      [-10, 10, 4],
      [-14, -10, 4],
      [12, -8, 4],
      [14, 4, 3],
      [-4, -11, 4],
      [3, 12, 3],
      [-15, 3, 3],
      [12, -13, 3],
    ],
  },
  preview: () =>
    isoPreview({
      pieces: plan.pieces,
      factor: 1.6,
      zoom: 6.25,
      grass: '#6d7f58',
      surface: surfaceSvg('rect', plan.halfWidth / 1.6, plan.halfDepth / 1.6, '#a49d92'),
      trees: [
        [-12, -12],
        [9, -13],
      ],
    }),
  minimap: (view) =>
    courtMinimap(
      { ...plan, name: NAME, city: CITY, surface: surfaceSvg('rect', 16, 14, '#a49d92'), spots },
      view,
    ),
  // Vlastní text pod názvem mapy v HUD.
  status: (x, z) =>
    localize(
      Math.hypot(x - fountain.x, z - fountain.z) < 5
        ? { en: 'By the fountain', cs: 'U kašny' }
        : { en: 'Square', cs: 'Náměstí' },
    ) +
    '   /   ' +
    t('Free training'),
})
