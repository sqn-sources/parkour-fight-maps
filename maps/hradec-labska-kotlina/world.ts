import * as T from 'three'
import { waterHeight } from './plan.ts'
import { park } from './park.ts'
import { hucak } from './hucak.ts'
import { river, spillway } from './river.ts'
import { outdoors, type GraphicsPass, type MapWorld } from '#sdk'

export function kotlina(fx: GraphicsPass): MapWorld {
  const { scene, time } = outdoors(170)
  const solids = park(scene)
  spillway(hucak(scene), time)
  const stream = river(fx.reflection.texture, time)
  scene.add(stream.water)
  const empty = new T.Group()
  return {
    scene,
    solids,
    render(r: T.WebGLRenderer, cam: T.PerspectiveCamera, t: number, quality: number) {
      time.value = t
      const dive = stream.update(r, cam, quality, scene)
      const world = dive ? stream.underwater : scene
      if (stream.water.parent !== world) world.add(stream.water)
      r.shadowMap.enabled = quality > 0
      try {
        fx.render(world, cam, t, dive ? empty : stream.water, waterHeight(cam.position.x, cam.position.z))
      } finally {
        r.shadowMap.enabled = false
      }
    },
  }
}
