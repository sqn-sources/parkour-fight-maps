import { exerciseBars, Movement, eye, type Box, type Stats } from '#sdk'
import {
  X,
  Z,
  scale,
  destinations,
  floor,
  along,
  across,
  obstacles,
  hradecPieces,
  courtBase,
  waterHeight,
  land,
  bridgeLength,
} from './plan.ts'

export class RiverWalk {
  readonly body: Movement
  swimming = false
  private ground: Box = { x: 0, z: 0, w: 1, d: 1, top: 0, bottom: -8 }
  constructor(solids = obstacles) {
    this.body = new Movement(
      { blocks: [this.ground, ...solids], pads: [] },
      exerciseBars(hradecPieces, courtBase),
    )
    this.visit(0)
  }
  visit(index: number) {
    const spot = destinations[index]
    const x = X(spot.u),
      z = Z(spot.v)
    this.swimming = !!spot.depth
    const y = spot.depth ? -spot.depth - eye : floor(x, z)
    Object.assign(this.body, {
      x,
      z,
      y,
      peak: y,
      grounded: !this.swimming,
      yaw: Math.atan2(spot.u - spot.aim[0], spot.v - spot.aim[1]),
      pitch: spot.pitch,
    })
  }
  update(dt: number, keys: Set<string>, stats: Stats, firing = false) {
    const p = this.body
    const { x, z, y } = p
    const level = waterHeight(x, z)
    if (this.swimming) {
      const dive = keys.has('KeyC') || keys.has('ControlLeft') || keys.has('ControlRight')
      const f = Number(keys.has('KeyW')) - Number(keys.has('KeyS'))
      const s = Number(keys.has('KeyD')) - Number(keys.has('KeyA'))
      const speed = (keys.has('ShiftLeft') || keys.has('ShiftRight') ? 5 : 3) / Math.max(1, Math.hypot(f, s))
      const mix = 1 - Math.exp(-dt * 5)
      p.vx += (speed * (s * Math.cos(p.yaw) - f * Math.sin(p.yaw)) - p.vx) * mix
      p.vz += (speed * (-s * Math.sin(p.yaw) - f * Math.cos(p.yaw)) - p.vz) * mix
      p.vy += ((Number(keys.has('Space')) - Number(dive)) * 2.5 - p.vy) * mix
      p.x += dt * p.vx
      p.z += dt * p.vz
      p.y = Math.max(-3.48 - eye, Math.min(level + 0.38 - eye, p.y + dt * p.vy))
      p.damage = 0
      p.sound = ''
      p.stamina = Math.min(1, p.stamina + dt * 0.16)
    } else {
      // The bank is smooth rather than a staircase of axis-aligned colliders.
      const surface = floor(x, z)
      this.ground.x = x
      this.ground.z = z
      this.ground.top = Math.min(surface, p.y + 0.00001)
      this.ground.bottom = this.ground.top - 1
      p.update(dt, keys, stats, firing)
      if (p.bar) return
    }
    const a = across(p.x, p.z),
      v = along(p.x, p.z)
    const rail =
      a > 0 && a < bridgeLength && y >= 3.19 && y < 4.24 && Math.abs(along(x, z)) < 2.1 && Math.abs(v) >= 2.1
    const dam = this.swimming && a > 0 && a < bridgeLength && Math.abs(v) < 2.9
    const plant = a > 25 && a < 46 && v < -2.6 && v > -25
    const footRail =
      z > Z(608) &&
      z < Z(750) &&
      y >= 0.87 &&
      y < 1.88 &&
      Math.abs(x - X(1305 + ((z / scale + 100) * 22) / 164)) < 1.52 &&
      Math.abs(p.x - X(1305 + ((p.z / scale + 100) * 22) / 164)) >= 1.52
    const southRail =
      x > X(386) &&
      x < X(753) &&
      y >= 4.79 &&
      y < 5.87 &&
      Math.abs(z - Z(1490)) <= 4.32 &&
      Math.abs(p.z - Z(1490)) > 4.32
    if (rail || dam || plant || footRail || southRail) {
      p.x = x
      p.z = z
    }
    p.x = Math.max(X(55), Math.min(X(1520), p.x))
    p.z = Math.max(Z(15), Math.min(Z(1530), p.z))
    const h = floor(p.x, p.z)
    if (this.swimming) {
      if (land(p.x, p.z) >= 0) {
        if (p.y + eye > level - 0.35) {
          this.swimming = false
          p.y = p.peak = h
          p.vy = 0
          p.grounded = true
        } else {
          p.x = x
          p.z = z
        }
      }
    } else if (Number.isFinite(h) && p.y < h + 0.04 && (p.grounded || p.y < h)) {
      p.y = p.peak = h
      p.vy = 0
      p.grounded = true
    } else if (!Number.isFinite(h) && p.y <= waterHeight(p.x, p.z) + 0.38 - eye) {
      this.swimming = true
      p.crouch = p.roll = p.sliding = p.rolling = p.vy = 0
      p.climbing = p.running = p.exhausted = false
    }
  }
}
