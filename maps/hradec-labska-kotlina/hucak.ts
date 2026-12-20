import * as T from 'three'
import { bridgeLength, bridgePoint, bridgeY } from './plan.ts'
import { Batch, texture } from '#sdk'

const cream = 0xffebc3,
  brick = 0xb3482e,
  red = 0x8c3424,
  slate = 0x433e42,
  stone = 0x9f9080
const iron = 0x506969,
  glass = 0x33474e
export function hucak(scene: T.Scene) {
  const root = new T.Group()
  const [x, z] = bridgePoint(0, 0)
  root.position.set(x, 0, z)
  root.rotation.y = -Math.atan2(0.6, 0.8)
  scene.add(root)
  const b = new Batch()
  const length = bridgeLength
  // Two spillways, a turbine bay and a continuous public footway.
  b.box(length / 2, bridgeY - 0.17, 0, length + 3, 0.34, 5.25, 0xc3b9a6)
  for (const s of [-1, 1]) {
    b.box(length / 2, 2.88, s * 2.52, length + 0.6, 0.24, 0.21, iron)
    b.box(length / 2, 3.32, s * 2.46, length, 0.24, 0.29, 0xdedacc)
    for (const y of [3.52, 4.14, 4.23]) b.box(length / 2, y, s * 2.46, length, 0.068, 0.078, iron)
    for (let i = 0; i < 170; i++) {
      const u = i * 0.25
      b.box(u, 3.84, s * 2.46, 0.035, 0.68, 0.035, 0x71928b)
      if (i % 10 === 0) {
        b.box(u, 3.76, s * 2.46, 0.26, 1.14, 0.28, 0xe9e5d7)
        b.box(u, 4.33, s * 2.46, 0.33, 0.09, 0.36, stone)
      }
    }
  }
  for (const i of [0, 1, 2, 3]) {
    const u = i === 3 ? length : i * 13
    b.box(u, -0.76, 0, 1.7, 6.65, 7, 0x84756a)
    b.box(u, 2.55, 0, 1.97, 0.45, 6.25, stone)
    for (let j = 0; j < 7; j++) b.box(u, 0.12 + j * 0.35, 0, 1.75, 0.035, 7.045, 0x675e56)
    for (const s of [-1, 1]) {
      b.box(u, 3.81, s * 2.49, 0.72, 1.26, 0.72, stone)
      b.box(u, 4.45, s * 2.49, 0.88, 0.17, 0.88, 0xbfb5a4)
      b.cylinder(u, 4.87, s * 2.49, 0.065, 0.75, iron)
      b.cylinder(u, 5.27, s * 2.49, 0.195, 0.46, 0xffedb5)
      b.cylinder(u, 5.54, s * 2.49, 0.24, 0.1, iron)
    }
    if (i === 3) continue
    const width = i === 2 ? length - u : 13
    const arch = new T.Shape()
    arch.moveTo(0, 0.1)
    arch.quadraticCurveTo(0.8, 2.75, width / 2, 2.75)
    arch.quadraticCurveTo(width - 0.8, 2.75, width, 0.1)
    arch.lineTo(width, 3)
    arch.lineTo(0, 3)
    const mesh = new T.Mesh(
      new T.ExtrudeGeometry(arch, { depth: 4.85, bevelEnabled: false }),
      new T.MeshLambertMaterial({ color: 0x827d72 }),
    )
    mesh.position.set(u, 0, -2.425)
    mesh.castShadow = mesh.receiveShadow = true
    root.add(mesh)
    if (i < 2) {
      b.box(u + 6.5, -1.23, -1.4, 13, 6.16, 2.8, 0x535552)
    } else {
      b.box(u + width / 2, -0.6, -1.55, width, 5.7, 2.4, 0x26282a)
      for (let j = 0; j < 4; j++) b.box(u + 2 + j * 4, 1, 0, 0.63, 3.5, 4.9, stone)
    }
  }
  for (let i = 0; i < length; i++) b.box(i, 3.205, 0, 0.018, 0.012, 4.66, stone)

  function windowAt(u: number, y: number, v: number, w: number, h: number) {
    b.box(u, y, v, w + 0.32, h + 0.32, 0.16, cream)
    b.box(u, y, v + 0.1, w, h, 0.08, glass)
    for (const k of [-0.24, 0, 0.24]) b.box(u + w * k, y, v + 0.16, 0.049, h, 0.065, 0xe1cab1)
    b.box(u, y + h * 0.22, v + 0.16, w, 0.07, 0.07, cream)
    b.box(u, y - h * 0.5 - 0.17, v + 0.1, w + 0.48, 0.19, 0.38, stone)
  }
  // Red-and-cream generating hall on the upstream side of the eastern abutment.
  b.box(35.5, 3, -13.75, 20, 6, 21.5, red)
  b.box(35.5, 7.75, -13.75, 20, 4.15, 21.5, cream)
  for (const y of [3.35, 5.68, 6.01, 9.78, 10.05]) {
    b.box(35.5, y, -13.75, 20.56, 0.18, 22.07, y === 5.68 ? brick : 0xe9d2ac)
  }
  b.hip(35.5, 11.67, -13.75, 20.9, 3.2, 22.25, slate)
  for (let j = 0; j < 6; j++) {
    const u = 27.35 + 3.26 * j
    windowAt(u, 4.59, -2.97, 1.3, 1.95)
    windowAt(u, 7.85, -2.97, 1.35, 2.36)
    for (const h of [6.55, 10.45]) b.box(u - 1.6, h, -2.92, 0.38, h === 6.55 ? 6.55 : 1.04, 0.45, brick)
    b.box(u, 10.38, -2.92, 3.33, 0.16, 0.35, cream)
    for (let k = -3; k <= 3; k++) b.box(u + k * 0.4, 10.26, -2.92, 0.08, 0.51, 0.14, red)
    const v = -4.85 - j * 3.5
    for (const side of [-1, 1]) {
      const a = 35.5 + side * 10.08
      b.box(a, 7.65, v, 0.17, 2.4, 1.7, glass)
      b.box(a, 5.15, v, 0.17, 2.04, 1.35, glass)
      b.box(a, 7.63, v - 1.58, 0.34, 4.23, 0.5, brick)
      for (let k = -1; k <= 1; k++) b.box(a + side * 0.12, 7.65, v + k * 0.43, 0.08, 2.5, 0.05, cream)
    }
  }
  for (const u of [30, 39]) {
    b.box(u, 13, -15, 0.82, 3, 0.78, brick)
    b.box(u, 14.54, -15, 1.08, 0.22, 1.06, cream)
  }
  const tower = 37.3
  b.box(tower, 11, -6.02, 6.7, 15.46, 6.42, brick)
  b.box(tower, 12, -2.79, 5.9, 3.65, 0.17, cream)
  for (let j = -2; j <= 2; j++) {
    b.box(tower + j * 1.14, 12.05, -2.62, 0.36, 4.05, 0.25, red)
    b.box(tower + j * 1.14, 11.49, -2.47, 0.23, 1.85, 0.055, glass)
  }
  for (const y of [9.78, 13.89, 14.14, 18.75]) b.box(tower, y, -6.02, 6.99, 0.18, 6.73, cream)
  for (const s of [-1, 1]) {
    b.box(tower + s * 3.15, 16.3, -2.74, 0.44, 4.7, 0.32, cream)
    b.box(tower + s * 2.8, 7.63, -2.77, 0.67, 4.34, 0.4, cream)
    for (let j = -2; j <= 2; j++) b.box(tower + s * 3.38, 12.01, -6.02 + j * 1.04, 0.15, 3.63, 0.65, cream)
  }
  // The mansard ends in a high, clipped gable with an inset clock.
  const gable = new T.Shape()
  gable.moveTo(-3.53, 18.73)
  for (const [a, y] of [
    [-1.65, 22.31],
    [0, 23.05],
    [1.65, 22.31],
    [3.53, 18.73],
  ])
    gable.lineTo(a, y)
  const cap = new T.Mesh(
    new T.ExtrudeGeometry(gable, { depth: 6.99, bevelEnabled: false }),
    new T.MeshLambertMaterial({ color: slate }),
  )
  cap.position.set(tower, 0, -9.6)
  cap.castShadow = true
  root.add(cap)
  const front = new T.Mesh(
    new T.ShapeGeometry(gable),
    new T.MeshLambertMaterial({ color: cream, side: T.DoubleSide }),
  )
  front.position.set(tower, 0, -2.59)
  root.add(front)
  b.box(tower, 17, -2.64, 3.5, 4, 0.2, cream)
  b.cylinder(tower, 23.47, -6, 0.095, 1.16, iron)
  b.cylinder(tower, 23.64, -6, 0.55, 0.09, slate)
  b.cylinder(tower, 24.3, -6, 0.025, 1.99, iron)
  for (const side of [-1, 1]) {
    b.box(tower + side * 2.52, 20.53, -2.523, 0.21, 4.14, 0.11, brick, 0, 0, side * 0.48)
    b.box(tower + side * 0.83, 22.64, -2.52, 1.96, 0.21, 0.115, brick, 0, 0, -side * 0.41)
  }
  const relief = texture(256, (c) => {
    c.fillStyle = '#ffebc3'
    c.fillRect(0, 0, 256, 256)
    c.translate(128, 128)
    c.strokeStyle = '#c9855e'
    c.lineWidth = 7
    c.beginPath()
    c.moveTo(-93, -93)
    c.lineTo(93, -93)
    c.lineTo(93, 20)
    c.quadraticCurveTo(85, 77, 0, 112)
    c.quadraticCurveTo(-85, 77, -93, 20)
    c.closePath()
    c.stroke()
    c.fillStyle = '#c9855e'
    c.textAlign = 'center'
    c.font = 'bold 145px Georgia'
    c.fillText('G', 0, 48)
  })
  const crest = new T.Mesh(new T.PlaneGeometry(2.42, 2.54), new T.MeshLambertMaterial({ map: relief }))
  crest.position.set(tower, 16.56, -2.51)
  root.add(crest)
  // Small gatehouse on the upstream pier.
  b.box(13, 2.81, -4.06, 2.65, 2.62, 2.35, cream)
  b.hip(13, 5.01, -4.06, 3.2, 1.88, 2.96, slate)
  for (const s of [-1, 1]) b.box(13 + s * 1.14, 3.32, -2.85, 0.22, 1.6, 0.18, brick)
  b.box(13, 3.36, -2.84, 0.85, 1.47, 0.12, red)
  const face = texture(256, (c) => {
    c.fillStyle = '#ffedcd'
    c.fillRect(0, 0, 256, 256)
    c.translate(128, 128)
    c.strokeStyle = c.fillStyle = '#393233'
    c.lineWidth = 11
    c.beginPath()
    c.arc(0, 0, 122, 0, Math.PI * 2)
    c.stroke()
    for (let j = 0; j < 60; j++) {
      c.fillRect(-2, -112, j % 5 === 0 ? 8 : 3, j % 5 === 0 ? 26 : 9)
      c.rotate(Math.PI / 30)
    }
    c.rotate(-Math.PI / 3)
    c.fillRect(-6, -71, 12, 76)
    c.rotate((Math.PI * 2) / 3)
    c.fillRect(-4, -94, 8, 105)
  })
  for (const side of [-1, 0, 1]) {
    const dial = new T.Mesh(new T.CircleGeometry(1.11, 48), new T.MeshBasicMaterial({ map: face }))
    dial.position.set(tower + 3.39 * side, side ? 16.51 : 20.13, side ? -6 : -2.52)
    dial.rotation.y = (side * Math.PI) / 2
    root.add(dial)
  }
  windowAt(tower, 7.05, -2.69, 2.61, 1.77)
  for (let i = 0; i <= 24; i++) {
    const a = (Math.PI * i) / 24
    b.box(tower + Math.cos(a) * 1.57, 7.55 + Math.sin(a) * 1.57, -2.51, 0.35, 0.27, 0.25, cream, 0, 0, a)
  }
  b.build(root)
  return root
}
