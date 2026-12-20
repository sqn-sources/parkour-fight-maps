import * as T from 'three'
import { land, waterHeight, X, Z } from './plan.ts'
import { randomSequence } from '#sdk'

export const species = ['Okoun říční', 'Kapr obecný', 'Štika obecná', 'Plotice obecná']
const lengths = [0.52, 0.88, 1.12, 0.39]
const profiles = [
  [0.021, 0.09, 0.134, 0.159, 0.165, 0.155, 0.134, 0.101, 0.078, 0.052, 0.045],
  [0.02, 0.096, 0.141, 0.174, 0.18, 0.18, 0.158, 0.121, 0.092, 0.063, 0.054],
  [0.03, 0.037, 0.049, 0.078, 0.093, 0.092, 0.082, 0.077, 0.064, 0.041, 0.032],
  [0.018, 0.072, 0.113, 0.132, 0.138, 0.129, 0.11, 0.088, 0.063, 0.044, 0.038],
]
// Longitudinal sections, from the mouth at +X to the caudal peduncle.
// Both sides of the fish, the forked tail and fin rays share one bending field.
export function anatomy(id: number) {
  const pos: number[] = [],
    uv: number[] = [],
    index: number[] = [],
    parts: number[] = []
  const profile = profiles[id]
  const height = (t: number) => {
    const p = t * 10,
      i = Math.min(9, Math.floor(p))
    return profile[i] + (profile[i + 1] - profile[i]) * (p - i)
  }
  const width = id === 1 ? 0.62 : id === 2 ? 0.76 : 0.51
  function vertex(x: number, y: number, z: number, u: number, v: number, part: number) {
    pos.push(x, y, z)
    uv.push(u, v)
    parts.push(part)
    return parts.length - 1
  }
  for (let i = 0; i <= 40; i++)
    for (let j = 0; j <= 24; j++) {
      const a = (j * Math.PI) / 12,
        t = i / 40,
        h = height(t)
      const n = vertex(0.5 - t * 0.818, h * Math.cos(a), h * Math.sin(a) * width, t, Math.cos(a), 0)
      if (i && j) index.push(n - 26, n - 1, n, n - 26, n, n - 25)
    }
  function fin(start: number, end: number, span: number, sweep: number, side: number, part: number) {
    for (let i = 0; i <= 22; i++) {
      const t = i / 22,
        k = start + (end - start) * t
      const x = 0.5 - 0.818 * k,
        y = (side ? -0.19 : Math.sign(span) * 0.88) * height(k),
        z = side * height(k) * width * 0.9
      const a = vertex(x, y, z, t, 0, part)
      const curve = Math.sin(Math.PI * t) ** 0.54
      vertex(x - sweep * curve, y + span * curve, z + side * 0.084 * curve, t, 1, part)
      if (i) index.push(a - 2, a - 1, a, a, a - 1, a + 1)
    }
  }
  fin(id === 2 ? 0.69 : 0.27, id === 0 ? 0.585 : 0.83, id === 2 ? 0.083 : 0.102, 0.069, 0, 1)
  if (id === 0) fin(0.61, 0.85, 0.063, 0.046, 0, 2)
  fin(0.69, 0.88, -0.062, 0.056, 0, 2)
  for (const s of [-1, 1]) {
    fin(0.242, 0.367, -0.063, 0.128, s, 3)
    fin(0.43, 0.58, -0.06, 0.06, s, 2)
    const ez = height(0.152) * width * 0.98
    for (const [part, r, offset] of [
      [4, 0.023, 0],
      [5, 0.014, 0.003],
      [6, 0.005, 0.006],
    ]) {
      const eyeX = 0.376 + (part === 6 ? 0.004 : 0),
        eyeY = height(0.152) * 0.39 + (part === 6 ? 0.004 : 0)
      const c = vertex(eyeX, eyeY, s * (ez + 0.007 + offset), 0, 0, part)
      for (let j = 0; j <= 16; j++) {
        const a = (j * Math.PI) / 8
        vertex(eyeX + Math.cos(a) * r, eyeY + Math.sin(a) * r, s * (ez + offset), 0, 0, part)
        if (j) index.push(c, c + j, c + j + 1)
      }
    }
  }
  for (let i = 0; i <= 32; i++) {
    const t = i / 16 - 1
    const a = vertex(-0.302, t * height(0.98), 0, i / 32, 0, 2)
    vertex(-0.435 - 0.067 * Math.abs(t) + 0.028 * t ** 8, t * 0.145, 0, i / 32, 1, 2)
    if (i) index.push(a - 2, a - 1, a, a, a - 1, a + 1)
  }
  // Close the snout and tail instead of leaving open rings seen head-on.
  for (const [x, rim] of [
    [0.5, 0],
    [-0.318, 40 * 25],
  ]) {
    const c = vertex(x, 0, 0, x > 0 ? 0 : 1, 0, 0)
    for (let j = 0; j < 24; j++) index.push(c, rim + j, rim + j + 1)
  }
  const g = new T.BufferGeometry()
  g.setAttribute('position', new T.Float32BufferAttribute(pos, 3))
  g.setAttribute('uv', new T.Float32BufferAttribute(uv, 2))
  g.setAttribute('part', new T.Float32BufferAttribute(parts, 1))
  g.setIndex(index)
  g.computeVertexNormals()
  return g
}

export function shoals() {
  const rand = randomSequence(809)
  const fish = []
  // Schools in the shallows of each river, with solitary pike lower in the channel.
  for (const [u, v, rx, rz, angle] of [
    [676, 166, 5, 10, 0.64],
    [609, 341, 5, 7, 0.6],
    [532, 476, 5, 9, 0.36],
    [478, 675, 6, 12, 0.14],
    [481, 818, 6, 13, 0.08],
    [488, 963, 6, 12, -0.12],
    [510, 1103, 6, 14, -0.16],
    [526, 1246, 7, 10, -0.1],
    [589, 1352, 12, 8, 0.12],
    [565, 1469, 12, 14, 0.12],
    [681, 1290, 5, 11, 0.5],
    [750, 1149, 6, 12, 0.48],
    [847, 989, 6, 13, 0.66],
    [968, 838, 6, 12, 0.83],
    [1102, 752, 6, 12, 1.1],
    [1231, 696, 5, 11, 1.28],
    [1425, 665, 5, 15, 1.42],
  ]) {
    for (let i = 0; i < 15; i++) {
      const id = i === 0 ? 2 : i < 4 ? 1 : i < 9 ? 0 : 3
      const centerX = X(u),
        centerZ = Z(v),
        size = lengths[id] * (0.79 + rand() * 0.45)
      const w = rx * (0.5 + 0.47 * rand()),
        d = rz * (0.6 + 0.39 * rand())
      const speed = (id === 2 ? 0.54 : id === 1 ? 0.82 : 1.04) / Math.sqrt(w * d)
      const phase = (id === 3 ? 1.8 : id === 0 ? 3.8 : rand() * 6.28) + rand() * 1.08
      const depth = i === 0 ? 2.45 : 0.47 + rand() * 1.96
      const water = waterHeight(centerX, centerZ)
      const position = (t: number) => {
        const a = phase + t * speed + 0.09 * Math.sin(t * 0.72 + phase)
        const x = w * Math.sin(a),
          z = d * Math.cos(a)
        return new T.Vector3(
          centerX + x * Math.cos(angle) - z * Math.sin(angle),
          water - depth + 0.17 * Math.sin(a * 3 + phase),
          centerZ + x * Math.sin(angle) + z * Math.cos(angle),
        )
      }
      let safe = true
      for (let j = 0; j < 48; j++) {
        const { x, z } = position((j * 2 * Math.PI) / (speed * 48))
        if (land(x, z) >= 0 || waterHeight(x, z) !== water) {
          safe = false
          break
        }
      }
      if (safe) fish.push({ id, size, position })
    }
  }
  // Shorter feeding circuits close to the observation point in the Labe.
  for (let i = 0; i < 14; i++) {
    const id = [0, 0, 1, 3, 3, 3, 0, 1, 0, 3, 0, 3, 3, 2][i]
    const phase = i * 2.399
    const radius = 1.12 + rand() * 1.87
    const depth = 1.41 + rand() * 1.34
    const speed = (0.38 + rand() * 0.32) / radius
    const position = (t: number) => {
      const a = phase + t * speed + 0.065 * Math.sin(t * 0.79 + phase)
      return new T.Vector3(
        X(477) + radius * Math.sin(a),
        -depth + 0.15 * Math.sin(2 * a + phase),
        Z(818) + (radius - 0.4) * Math.cos(a),
      )
    }
    fish.push({ id, size: lengths[id] * (0.91 + rand() * 0.27), position })
  }
  return fish
}
export function school(scene: T.Scene, time: { value: number }, waterline: { value: number }, fog: string) {
  const all = shoals()
  function avoidSwimmer(p: T.Vector3, cam: T.Vector3, size: number) {
    const range = 1.54 + size * 0.7
    const d = p.distanceTo(cam)
    if (d >= range) return p
    const offset = 1 - T.MathUtils.smoothstep(d, 0.14, range)
    // Veer below a swimmer near the surface, and above one near the riverbed.
    const delta = 2 * T.MathUtils.smoothstep(waterHeight(p.x, p.z) - cam.y, 1.4, 2.4) - 1
    p.y += offset * delta * (0.68 + size * 0.45)
    p.y = T.MathUtils.clamp(p.y, -3.85, waterHeight(p.x, p.z) - 0.24)
    return p
  }
  const transform = new T.Object3D()
  const groups = species.map((_, id) => {
    const group = all.filter((f) => f.id === id)
    const material = new T.ShaderMaterial({
      uniforms: { time, waterline, kind: { value: id } },
      side: T.DoubleSide,
      vertexShader: `
      attribute float part,phase;
      uniform float time;
      varying vec2 coord;
      varying vec3 world,n;
      varying float organ;
      void main(){
        coord=uv;
        organ=part;
        vec3 p=position;
        float cycle=time*(6.4+1.6*sin(phase))+phase+sin(time*2.+phase)*.7;
        float bend=.5-p.x;
        p.z+=sin(cycle-bend*5.)*(.006+.14*bend*bend);
        if(part==3.)p.z+=sign(position.z)*uv.y*.048*sin(cycle*.67);
        vec4 pt=modelMatrix*instanceMatrix*vec4(p,1.);
        world=pt.xyz;
        n=normalize(mat3(instanceMatrix)*normal);
        gl_Position=projectionMatrix*viewMatrix*pt;
      }`,
      fragmentShader:
        fog +
        `
      varying vec2 coord;
      varying vec3 world,n;
      varying float organ;
      uniform float kind;
      void main(){
        float u=coord.x,v=coord.y;
        vec3 base=kind==0.?vec3(.39,.384,.142):kind==1.?vec3(.49,.31,.117):kind==2.?vec3(.19,.254,.109):vec3(.52,.575,.55);
        vec3 c=mix(vec3(.82,.756,.55),base,smoothstep(-.86,-.11,v));
        c*=1.-.77*smoothstep(-.15,1.,v);
        if(kind==0.){
          float stripe=sin(u*38.+v*.43+sin(u*19.)*.26+noise(coord*12.)*.55);
          c*=1.-.75*smoothstep(.15,.83,stripe)*smoothstep(-.83,-.21,v+sin(u*45.)*.18);
        }
        vec2 st=coord*vec2(kind==1.?23.:40.,9.);
        st.x+=mod(floor(st.y),2.)*.5;
        if(kind==2.)st+=vec2(noise(coord*21.),noise(coord.yx*18.))*.65;
        float edge=length(fract(st)-.5);
        if(kind==2.)c+=vec3(.24,.23,.09)*(1.-smoothstep(.13,.41,edge+noise(coord*17.)*.11));
        if(u>.22)c*=.69+.38*(1.-smoothstep(.15,.43,edge))+.26*smoothstep(.42,.51,edge);
        else c*=.77+.2*cos(v*5.);
        c*=1.-.48*exp(-abs(u-.23+.057*v*v)*155.);
        if(u<.13)c*=1.-.8*exp(-abs(v+.21-u*.93)*33.);
        vec3 view=normalize(cameraPosition-world);
        vec3 norm=normalize(n);
        c+=pow(max(0.,1.-abs(dot(norm,view))),3.)*.085;
        float glint=pow(abs(dot(norm,normalize(view+vec3(-.44,.78,.26)))),23.);
        c+=vec3(.31,.28,.22)*glint*(.48+.65*edge);
        c*=.93+.14*hash(floor(coord*vec2(440.,134.)));
        if(organ>.5)c=(kind==0.||kind==3. ? vec3(.76,.19,.042):vec3(.37,.255,.11))*(.8+.24*sin(u*98.))*(1.-v*.33);
        if(organ==1.)c=vec3(.22,.19,.099)*(.8+.34*cos(u*112.));
        if(organ==4.)c=vec3(.89,.59,.19);
        if(organ==5.)c=vec3(.008,.015,.013);
        if(organ==6.)c=vec3(1.);
        gl_FragColor=vec4(submerged(c,world),1.);
        #include <colorspace_fragment>
      }`,
    })
    const shape = anatomy(id)
    const phase = new T.InstancedBufferAttribute(new Float32Array(group.length), 1)
    shape.setAttribute('phase', phase)
    const mesh = new T.InstancedMesh(shape, material, group.length)
    mesh.frustumCulled = false
    mesh.instanceMatrix.setUsage(T.DynamicDrawUsage)
    scene.add(mesh)
    return { group, mesh, phase }
  })
  return (cam: T.Vector3) => {
    for (const { group, mesh, phase } of groups) {
      let visible = 0
      for (const [i, f] of group.entries()) {
        const p = f.position(time.value)
        if (p.distanceToSquared(cam) > 44 * 44) continue
        avoidSwimmer(p, cam, f.size)
        const delta = avoidSwimmer(f.position(time.value + 0.08), cam, f.size).sub(p)
        transform.position.copy(p)
        transform.rotation.set(
          0,
          Math.atan2(-delta.z, delta.x),
          Math.atan2(delta.y, Math.hypot(delta.x, delta.z)),
          'YXZ',
        )
        transform.scale.setScalar(f.size)
        transform.updateMatrix()
        phase.setX(visible, i * 2.399)
        mesh.setMatrixAt(visible++, transform.matrix)
      }
      phase.needsUpdate = true
      mesh.count = visible
      mesh.instanceMatrix.needsUpdate = true
    }
  }
}
