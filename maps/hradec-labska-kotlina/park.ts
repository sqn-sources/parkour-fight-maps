import * as T from 'three'
import { Batch, equipment, grove, railFeet, randomSequence, texture } from '#sdk'
import {
  banks,
  courtBounds,
  courtBase,
  hradecPieces,
  paths,
  trails,
  elevation,
  land,
  obstacles,
  parkourCount,
  scale,
  point,
  X,
  Z,
  type Point,
} from './plan.ts'

function ground(scene: T.Scene) {
  const rand = randomSequence(891)
  const map = texture(2048, (c) => {
    c.translate(200, 200)
    c.fillStyle = '#809751'
    c.fillRect(-200, -200, 2048, 2048)
    for (let i = 0; i < 46000; i++) {
      c.fillStyle = i % 2 ? '#bccc6020' : '#324f240e'
      c.beginPath()
      c.arc(rand() * 2048 - 200, rand() * 2048 - 200, rand() * 22, 0, Math.PI * 2)
      c.fill()
    }
    function line(p: Point[], width: number, tone: string) {
      c.strokeStyle = tone
      c.lineWidth = width
      c.lineCap = c.lineJoin = 'round'
      c.beginPath()
      p.forEach(([x, z]) => c.lineTo(x, z))
      c.stroke()
    }
    line(
      [
        [-84, 88],
        [47, 472],
        [53, 780],
        [181, 1114],
        [364, 1410],
      ],
      38,
      '#777874',
    )
    for (const p of paths) line(p, 17, '#918765')
    for (const p of paths) line(p, 14, '#dbc7a3')
    for (let i = 0; i < 170000; i++) {
      c.fillStyle = i % 2 ? '#dad28e36' : '#31342226'
      c.fillRect(rand() * 2048 - 200, rand() * 2048 - 200, rand() * 2.2, rand() * 1.7)
    }
  })
  const { left, north, right, south } = courtBounds
  const mat = new T.MeshLambertMaterial({ map })
  mat.onBeforeCompile = (shader) => {
    shader.vertexShader =
      'varying vec3 groundPos;\n' +
      shader.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\n groundPos=position;')
    shader.fragmentShader =
      'varying vec3 groundPos;\n' +
      shader.fragmentShader.replace(
        '#include <map_fragment>',
        `
      #include <map_fragment>
      vec2 pad = abs(groundPos.xz - vec2(${X((left + right) / 2)}, ${Z((north + south) / 2)}))
                - vec2(${((right - left) * scale) / 2}, ${((south - north) * scale) / 2});
      float edge = max(pad.x,pad.y);
      float aa = max(fwidth(edge)*.65,.002);
      diffuseColor.rgb = mix(diffuseColor.rgb,vec3(.49,.43,.33),1.-smoothstep(.085-aa,.085+aa,edge));
      diffuseColor.rgb = mix(diffuseColor.rgb,vec3(.54,.18,.12),1.-smoothstep(-aa,aa,edge));
      vec2 cell=floor(groundPos.xz*78.);
      float grain=fract(52.982*fract(dot(cell,vec2(.06711056,.00583715))));
      diffuseColor.rgb*=1.+(grain-.5)*.37*(1.-smoothstep(5.,29.,distance(cameraPosition,groundPos)));`,
      )
  }
  const pos: number[] = [],
    uv: number[] = [],
    sides: number[] = []
  function vertex(x: number, z: number) {
    pos.push(x, elevation(z), z)
    uv.push((x / scale + 800) / 2048, 1 - (z / scale + 900) / 2048)
  }
  // Slice the polygons into horizontal bands so the rendered slopes follow the walkable surface.
  for (const ring of banks) {
    const cuts = [
      ...new Set([...ring.map((p) => p[1]), ...Array.from({ length: 31 }, (_, i) => -48 + i)]),
    ].sort((a, b) => a - b)
    const edges = ring.map((a, i) => [a, ring[(i + 1) % ring.length]])
    for (let i = 1; i < cuts.length; i++) {
      const lo = cuts[i - 1],
        hi = cuts[i],
        mid = (lo + hi) / 2
      const pairs = edges
        .filter(([a, b]) => a[1] > mid !== b[1] > mid)
        .map(([a, b]) => {
          const at = (z: number) => a[0] + ((b[0] - a[0]) * (z - a[1])) / (b[1] - a[1])
          return [at(lo), at(hi)]
        })
        .sort((a, b) => a[0] + a[1] - b[0] - b[1])
      for (let j = 0; j < pairs.length; j += 2) {
        const [l, u] = pairs[j],
          [r, v] = pairs[j + 1]
        vertex(l, lo)
        vertex(u, hi)
        vertex(r, lo)
        vertex(r, lo)
        vertex(u, hi)
        vertex(v, hi)
      }
      for (const [x, a] of pairs)
        sides.push(
          x,
          elevation(lo),
          lo,
          a,
          elevation(hi),
          hi,
          x,
          -5,
          lo,
          x,
          -5,
          lo,
          a,
          elevation(hi),
          hi,
          a,
          -5,
          hi,
        )
    }
  }
  function geometry(values: number[]) {
    const g = new T.BufferGeometry()
    g.setAttribute('position', new T.Float32BufferAttribute(values, 3))
    g.computeVertexNormals()
    return g
  }
  const top = geometry(pos)
  top.setAttribute('uv', new T.Float32BufferAttribute(uv, 2))
  const lawn = new T.Mesh(top, mat)
  lawn.receiveShadow = true
  scene.add(
    lawn,
    new T.Mesh(geometry(sides), new T.MeshLambertMaterial({ color: 0x736750, side: T.DoubleSide })),
  )
}
function nearPath(x: number, z: number) {
  for (const trail of trails) {
    for (let i = 1; i < trail.length; i++) {
      const [a, b] = trail[i - 1],
        [u, v] = trail[i]
      const dx = u - a,
        dz = v - b
      const t = Math.max(0, Math.min(1, ((x - a) * dx + (z - b) * dz) / (dx * dx + dz * dz)))
      if (Math.hypot(x - a - dx * t, z - b - dz * t) < 2.1) return true
    }
  }
  return false
}
function vegetation(scene: T.Scene, b: Batch, solids: typeof obstacles) {
  const rand = randomSequence(525)
  const { tree, trunks, leaves, plane, finish } = grove(scene, b, solids, rand, (_x, z) => elevation(z))
  for (let i = 0; i < 1880; i++) {
    const u = -180 + rand() * 1940,
      v = -210 + rand() * 2150
    const [x, z] = point([u, v])
    if (
      land(x, z) < 0 ||
      (v < 440 && u > 435 && u < 902 && v > 174) ||
      (v < 839 && v > 425 && u > 47 && u < 389) ||
      Math.hypot(x - X(884), z - Z(563)) < 10 ||
      Math.hypot(x - X(663), z - Z(1000)) < 10 ||
      Math.hypot(x - X(822), z - Z(652)) < 8 ||
      (v > 1206 && u > 550 && u < 683) ||
      (v > 540 && v < 632 && u > 1051 && u < 1150) ||
      nearPath(x, z) ||
      solids.some((o) => Math.abs(x - o.x) < o.w / 2 + 2 && Math.abs(z - o.z) < o.d / 2 + 2) ||
      trunks.some(([a, c]) => Math.hypot(x - a, z - c) < 6.6)
    )
      continue
    tree(x, z, 7 + rand() * 8, rand() < 0.13)
  }
  for (let i = 0; i < 24; i++) {
    const u = 155 + rand() * 240,
      v = 45 + rand() * 359
    if (!nearPath(X(u), Z(v))) tree(X(u), Z(v), 8 + rand() * 7, false)
  }
  for (const [u, v] of [
    [620, 1201],
    [639, 1127],
    [570, 1040],
    [863, 384],
    [435, 492],
    [413, 545],
  ])
    tree(X(u), Z(v), 13, true)
  for (const ring of banks)
    for (let i = 1; i < ring.length; i++) {
      const [a, c] = ring[i - 1],
        [u, v] = ring[i],
        l = Math.hypot(a - u, c - v)
      for (let d = 0; d < l; d += 0.44) {
        const x = a + ((u - a) * d) / l,
          z = c + ((v - c) * d) / l
        if (x < X(10) || x > X(1700) || z < Z(-100) || z > Z(1650)) continue
        const y = elevation(z),
          size = 0.24 + rand() * 0.43
        if (y < 1.6 && !nearPath(x, z) && rand() < 0.19) {
          for (let j = 0; j < 7; j++) {
            leaves.add(
              plane,
              x + rand() - 0.5,
              y + 0.17 + rand() * 0.26,
              z + rand() - 0.5,
              1.17,
              0.73 + rand() * 0.42,
              1,
              [0x597533, 0x82934e, 0x556532][j % 3],
              j * 2.37,
              rand() - 0.5,
              rand() - 0.5,
            )
          }
        }
        b.stone(
          x,
          y - size * 0.72,
          z,
          size,
          size * 0.84,
          size * 0.95,
          [0x796f5b, 0x948677, 0x605847, 0x8c8672][Math.floor(rand() * 4)],
          rand() * 6,
        )
        b.stone(x, y * 0.22, z, size * 1.5, y * 0.65, size * 1.5, 0x67624e, rand() * 6)
      }
    }
  for (const [x, z] of trunks) {
    if (nearPath(x, z) || rand() > 0.57) continue
    for (let j = 0; j < 12; j++) {
      leaves.add(
        plane,
        x + rand() * 3 - 1.5,
        elevation(z) + 0.39 + rand() * 0.58,
        z + rand() * 3 - 1.5,
        2.45,
        1.78,
        1,
        [0x506829, 0x486736, 0x75923c][j % 3],
        j * 2.4,
        rand() - 0.5,
        rand() - 0.5,
      )
    }
  }
  for (const [u, v, h] of [
    [111, 582, 9],
    [135, 680, 12],
    [103, 717, 10],
    [151, 812, 9],
    [299, 822, 11],
    [362, 589, 9],
    [221, 532, 11],
  ]) {
    tree(X(u), Z(v), h, false, elevation(Z(v)), true)
  }
  finish()
}
function landmarks(b: Batch, solids: typeof obstacles) {
  function solid(x: number, z: number, w: number, d: number, bottom: number, top: number) {
    solids.push({ x, z, w, d, bottom, top })
  }
  const roof = 0x443b32,
    wood = 0x71442b,
    green = 0x4c7a69
  const x = X(1148),
    z = Z(515),
    y = elevation(z)
  b.box(x, y + 2.03, z, 8.4, 4.06, 12.4, wood)
  for (let i = 0; i < 22; i++) b.box(x, y + 0.13 + i * 0.18, z, 8.48, 0.05, 12.55, 0x482e1f)
  b.hip(x, y + 5.25, z, 10.5, 2.7, 14.4, roof)
  b.box(x, y + 1.36, z + 6.32, 1.66, 2.72, 0.25, 0x2f2922)
  for (const s of [-1, 1]) {
    for (let j = -1; j < 2; j++) b.box(x + s * 4.29, y + 2.45, z + j * 2.8, 0.12, 1.28, 0.93, 0x263034)
    b.box(x + s * 2.7, y + 2.45, z + 6.33, 1.1, 1.28, 0.12, 0x263034)
  }
  for (const s of [-1, 1]) {
    b.box(x + s * 2.7, y + 2.45, z + 6.42, 0.075, 1.28, 0.05, 0xb69864)
    b.box(x + s * 2.7, y + 2.45, z + 6.42, 1.18, 0.075, 0.05, 0xb69864)
    b.box(x + s * 1.05, y + 1.32, z + 6.71, 0.19, 2.64, 0.19, wood)
    for (let j = -1; j < 2; j++) {
      b.box(x + s * 4.38, y + 2.45, z + j * 2.8, 0.08, 1.33, 0.061, 0xb69864)
      b.box(x + s * 4.38, y + 2.45, z + j * 2.8, 0.08, 0.063, 1.03, 0xb69864)
    }
  }
  b.hip(x, y + 3.09, z + 6.61, 3.13, 1.02, 2.15, roof)
  b.box(x, y + 0.13, z + 6.85, 2.76, 0.26, 1.36, 0x887968)
  const dome = new T.LatheGeometry(
    [
      [0.42, 0],
      [0.82, 0.19],
      [1, 0.49],
      [0.92, 0.88],
      [0.54, 1.19],
      [0.24, 1.47],
      [0.04, 1.93],
    ].map(([r, y]) => new T.Vector2(r, y)),
    16,
  )
  for (let i = 0; i < 3; i++) {
    const a = z + 4.25 - i * 4.25,
      base = y + 8.8 - i * 1.27,
      w = 3.45 - i * 0.58
    b.box(x, base - 2.15, a, w, 4.3, w, wood)
    for (const s of [-1, 1]) {
      for (let j = -1; j <= 1; j++) {
        b.box(x + s * (w * 0.5 + 0.02), base - 0.81, a + j * 0.58, 0.07, 0.87, 0.29, 0x211c1a)
        b.box(x + j * 0.58, base - 0.81, a + s * (w * 0.5 + 0.02), 0.29, 0.87, 0.07, 0x211c1a)
      }
    }
    b.hip(x, base + 0.6, a, w + 1.2, 1.36, w + 1.2, roof)
    b.cylinder(x, base + 1.54, a, w * 0.27, 0.92, wood)
    b.add(dome, x, base + 1.75, a, w * 0.36, 0.96, w * 0.36, roof)
    b.cylinder(x, base + 3.91, a, 0.055, 1.54, 0xd7b369)
    b.box(x, base + 4.25, a, 0.79, 0.07, 0.07, 0xd7b369)
  }
  const px = X(822),
    pz = Z(652)
  b.cylinder(px, 1.08, pz, 4.6, 0.4, 0xb09e85)
  solid(px, pz, 7.75, 7.75, 4.14, 5.62)
  for (let i = 0; i < 12; i++) {
    const a = (i * Math.PI) / 6
    solid(px + 3.9 * Math.sin(a), pz + 3.9 * Math.cos(a), 0.18, 0.18, 0.88, 4.58)
    b.cylinder(px + 3.9 * Math.sin(a), 2.98, pz + 3.9 * Math.cos(a), 0.089, 3.45, green)
    const b1 = new T.Vector3(px + 3.9 * Math.sin(a), 4.58, pz + 3.9 * Math.cos(a))
    const b2 = new T.Vector3(px + 3.9 * Math.sin(a + Math.PI / 6), 4.58, pz + 3.9 * Math.cos(a + Math.PI / 6))
    b.rod(b1, b2, 0.119, green)
    b.rod(b1, new T.Vector3(px, 6.87, pz), 0.079, 0x305642)
    for (const j of [0, 1, 2, 3]) {
      const mid = b1.clone().lerp(b2, j / 4 + 0.125)
      b.cylinder(mid.x, 4.36, mid.z, 0.032, 0.44, green)
    }
    b1.y = b2.y = 4.14
    b.rod(b1, b2, 0.043, green)
  }
  b.add(new T.ConeGeometry(5, 2.24, 12), px, 5.75, pz, 1, 1, 1, green)
  b.cylinder(px, 7.05, pz, 0.074, 0.97, 0xe4c082)
  for (const [u, v] of [
    [663, 1000],
    [884, 563],
  ]) {
    const [a, c] = point([u, v])
    solid(a, c, 3.8, 3.8, 0.88, 1.4)
    solid(a, c, 1.78, 1.78, 1.38, 2.34)
    b.cylinder(a, 1.13, c, 2.23, 0.52, 0xc3ac8e)
    b.cylinder(a, 1.44, c, 0.92, 0.78, 0xa69578)
    b.cylinder(a, 1.95, c, 0.22, 0.71, green)
    b.cylinder(a, 2.27, c, 0.83, 0.14, green)
    for (let j = 0; j < 64; j++) {
      const ang = (j * Math.PI) / 32
      b.stone(
        a + 1.68 * Math.cos(ang),
        1.47,
        c + 1.68 * Math.sin(ang),
        0.21,
        0.19,
        0.21,
        [0xcf3852, 0xffbc47, 0xf6e2cb][j % 3],
      )
    }
  }
  // The footbridge over the Orlice completes the walk to the far bank.
  const a = X(1316),
    c = Z(682),
    r = Math.atan2(22, 164)
  b.box(a, 0.665, c, 3.7, 0.43, 30, 0xafa998, r)
  for (const s of [-1, 1]) {
    b.box(a + s * 1.78, 1.87, c, 0.09, 0.08, 27.2, green, r)
    for (let j = -13; j <= 13; j++) b.box(a + s * 1.78 + j * Math.tan(r), 1.37, c + j, 0.07, 1, 0.07, green)
  }
  // The downstream road bridge has a pavement facing the tip of the park.
  const cz = Z(1490),
    cx = X(572)
  b.box(cx, 4.41, cz, 67, 0.76, 9.6, 0x948e86)
  b.box(cx, 4.8, cz, 67, 0.02, 6.12, 0x525459)
  for (let i = -16; i <= 16; i++) b.box(cx + i * 2, 4.816, cz, 0.85, 0.009, 0.085, 0xffefd0)
  for (const sign of [-1, 1]) {
    for (const dy of [5.26, 5.84]) b.box(cx, dy, cz + 4.64 * sign, 62, 0.064, 0.08, 0x596a70)
    for (let i = -31; i <= 31; i++) b.box(cx + i, 5.32, cz + 4.64 * sign, 0.048, 1.05, 0.048, 0x596a70)
    b.box(cx, 4.07, cz + 4.6 * sign, 62, 0.5, 0.37, 0x655f59)
    for (const j of [0, 1, 2, 3]) {
      const a = cx + sign * (10 + j * 5.7)
      b.cylinder(a, 7.19, cz + 4.5 * sign, 0.059, 4.8, 0x596a70)
      b.box(a, 9.6, cz + 4.15 * sign, 0.28, 0.14, 1.21, 0x47535d)
    }
  }
  for (const u of [435, 660]) b.box(X(u), 1.25, cz, 1.6, 6.1, 8.35, 0x86867e)
  // Buildings and the pump track beside the promenade.
  for (const [i, o] of obstacles.entries()) {
    if (i <= parkourCount) continue
    if (i === parkourCount + 1) {
      b.box(o.x, 2.58, o.z, o.w, 3.48, o.d, 0xe7d8b8)
      b.hip(o.x, 4.85, o.z, o.w + 0.94, 1.35, o.d + 0.82, 0x90412e)
      for (const s of [-1, 1])
        for (let n = -2; n <= 2; n++) {
          b.box(o.x + n * 2.35, 2.63, o.z + s * 3.01, 1.35, 2.09, 0.11, 0xf5eddb)
          b.box(o.x + n * 2.35, 2.63, o.z + s * 3.08, 1.13, 1.84, 0.06, 0x466064)
        }
      continue
    }
    const height = o.top - o.bottom
    const brick = o.x < X(0) && o.z > Z(603)
    b.box(
      o.x,
      o.top - height / 2,
      o.z,
      o.w,
      height,
      o.d,
      brick ? 0xa35d49 : [0xdfc9a7, 0xd4c0aa, 0xe1dfd3][i % 3],
    )
    b.box(o.x, o.top + 0.01, o.z, o.w + 0.14, 0.11, o.d + 0.14, 0x685a53)
    for (let k = 0; k < Math.floor(height / 2.65); k++) {
      const y = o.bottom + 1.65 + k * 2.65
      for (const s of [-1, 1]) {
        for (let j = 1; j < o.w / 2.5; j++)
          b.box(o.x - o.w * 0.5 + j * 2.5, y, o.z + s * o.d * 0.5, 1.4, 1.56, 0.14, 0x516671)
        if (o.d < 40)
          for (let j = 1; j < o.d / 2.7; j++) {
            const z = o.z - o.d / 2 + j * 2.7
            b.box(o.x + (s * o.w) / 2, y, z, 0.1, 1.57, 1.84, 0xe1ded4)
            b.box(o.x + s * (o.w / 2 + 0.05), y, z, 0.07, 1.38, 1.66, 0x536874)
            b.box(o.x + s * (o.w / 2 + 0.09), y, z, 0.04, 1.42, 0.07, 0xe1ded4)
          }
      }
    }
  }
  for (let i = 0; i < 80; i++) {
    const r = (i * Math.PI) / 40
    const h = 0.55 + 0.35 * Math.cos(8 * r)
    const tx = X(318) + 5 * Math.cos(r),
      tz = Z(496) + 8 * Math.sin(r)
    const base = elevation(tz)
    solid(
      tx,
      tz,
      1.2 + 1.33 * Math.abs(Math.cos(r)),
      1.2 + 1.33 * Math.abs(Math.sin(r)),
      base - 0.3,
      base + h,
    )
    b.box(tx, base + h * 0.5 - 0.15, tz, 2.6, h + 0.3, 1.2, 0x514f4b, -r)
  }
  for (const [u, v] of [
    [614, 1104],
    [718, 966],
    [580, 841],
    [683, 832],
    [934, 520],
    [863, 748],
    [694, 581],
    [476, 361],
    [414, 586],
    [577, 770],
    [641, 1090],
    [947, 658],
    [816, 482],
  ]) {
    const [a, c] = point([u, v]),
      h = elevation(c)
    solid(a, c, 2.13, 0.53, h, h + 0.52)
    solid(a, c + 0.26, 2.13, 0.07, h + 0.48, h + 1.03)
    solid(a + 1.65, c, 0.13, 0.13, h, h + 3.78)
    for (const s of [-1, 1]) b.box(a + s * 0.77, h + 0.24, c, 0.11, 0.47, 0.52, green)
    for (let k = 0; k < 4; k++) b.box(a, h + 0.48, c + k * 0.147 - 0.21, 2.13, 0.07, 0.12, wood)
    for (let k = 0; k < 3; k++) b.box(a, h + 0.67 + k * 0.15, c + 0.26, 2.13, 0.116, 0.07, wood)
    b.cylinder(a + 1.65, h + 1.77, c, 0.058, 3.5, 0x364947)
    b.cylinder(a + 1.65, h + 3.53, c, 0.195, 0.44, 0xffedc4)
    b.cylinder(a + 1.65, h + 3.78, c, 0.275, 0.08, 0x314541)
  }
}
export function park(scene: T.Scene) {
  ground(scene)
  const b = new Batch()
  const solids = obstacles.slice()
  const base = courtBase
  equipment(scene, b, hradecPieces, { facades: [0x838684, 0x69757a], pitch: 2.08 }, base)
  for (const piece of hradecPieces)
    if (piece.kind === 'rail') {
      for (const foot of railFeet(piece)) solids.push({ ...foot, bottom: base, top: base + foot.top })
    }
  vegetation(scene, b, solids)
  landmarks(b, solids)
  b.build(scene)
  return solids
}
