import * as T from 'three'
import { randomSequence, Batch, waterShader as submerged } from '#sdk'
import { land, waterHeight, bridgePoint, X, Z, banks } from './plan.ts'
import { school } from './fish.ts'
import surface from './river.frag.glsl?raw'

const waterVertex = `
  varying vec3 world;
  varying vec4 clip;
  void main(){
    world=(modelMatrix*vec4(position,1.)).xyz;
    clip=projectionMatrix*viewMatrix*vec4(world,1.);
    gl_Position=clip;
  }`
function channel(scene: T.Scene, time: { value: number }, waterline: { value: number }) {
  const rand = randomSequence(1227)
  const bottom = new T.PlaneGeometry(460, 520, 230, 260)
  bottom.rotateX(-Math.PI / 2)
  const attr = bottom.attributes.position
  const depth = (x: number, z: number) =>
    -4.49 + 0.12 * Math.sin(x * 1.3 + z * 0.5) + 0.19 * Math.sin(z * 0.78 - x * 0.21)
  for (let i = 0; i < attr.count; i++) attr.setY(i, depth(attr.getX(i), attr.getZ(i)))
  const sand = new T.Mesh(
    bottom,
    new T.ShaderMaterial({
      uniforms: { time, waterline },
      vertexShader: waterVertex,
      fragmentShader:
        submerged +
        `
    varying vec3 world;
    void main(){
      vec2 p=world.xz;
      float shadow=noise(p*.73)*.44+.26*noise(p*2.6)+.14*noise(p*11.)+.16*hash(floor(p*160.));
      vec3 sand=mix(vec3(.23,.193,.107),vec3(1.,.905,.701),smoothstep(.17,.74,shadow));
      vec2 st=p*4.8;
      vec2 i=floor(st);
      float r=hash(i);
      vec2 off=fract(st)-.23-.54*vec2(hash(i+32.),hash(i-18.));
      float d=length(off*vec2(.79,1.27));
      if(r>.82) sand=mix(sand,vec3(.09,.078,.051)+r*.36*(.38-d+off.y),1.-smoothstep(.061,.098,d*hash(i+3.)+.31*d));
      sand*=1.+.23*noise(p*21.);
      gl_FragColor=vec4(submerged(sand,world),1.);
      #include <colorspace_fragment>
    }`,
    }),
  )
  scene.add(sand)
  const stones = new Batch(),
    grass = new Batch()
  const boulder = new T.IcosahedronGeometry(1, 1)
  const shore: number[] = []
  for (const ring of banks)
    for (let i = 1; i < ring.length; i++) {
      const [x, z] = ring[i - 1],
        [u, v] = ring[i]
      shore.push(x, -5, z, u, -5, v, x, 2, z, u, -5, v, x, 2, z, u, 2, v)
      for (let d = 0; d < Math.hypot(u - x, v - z); d += 1.3) {
        const k = d / Math.hypot(u - x, v - z)
        const a = x + (u - x) * k,
          c = z + (v - z) * k
        if (a < X(310) || a > X(1640) || c < Z(-70) || c > Z(1690)) continue
        stones.add(
          boulder,
          a,
          -3.18,
          c,
          1.25 + rand(),
          1.42 + rand() * 1.55,
          1.22 + rand(),
          0x555940,
          rand() * 6.28,
          rand(),
          rand(),
        )
      }
    }
  const bankWall = new T.BufferGeometry()
  bankWall.setAttribute('position', new T.Float32BufferAttribute(shore, 3))
  scene.add(
    new T.Mesh(
      bankWall,
      new T.ShaderMaterial({
        uniforms: { time, waterline },
        vertexShader: waterVertex,
        side: T.DoubleSide,
        fragmentShader:
          submerged +
          `
    varying vec3 world;
    void main(){
      vec3 mud=vec3(.08,.095,.059)*(.52+noise(world.xz*4.+world.y*5.));
      gl_FragColor=vec4(submerged(mud,world),1.);
      #include <colorspace_fragment>
    }`,
      }),
    ),
  )
  const blade = new T.PlaneGeometry(1, 1, 1, 4).translate(0, 0.5, 0)
  const leaf = blade.attributes.position
  for (let j = 0; j < leaf.count; j++) leaf.setX(j, leaf.getX(j) * (1 - leaf.getY(j) * 0.98))
  for (let i = 0; i < 15200; i++) {
    const x = X(388 + rand() * 1200),
      z = Z(-34 + rand() * 1640)
    if (land(x, z) >= 0) continue
    const bank =
      land(x + 3.3, z) >= 0 || land(x - 3.3, z) >= 0 || land(x, z - 3.3) >= 0 || land(x, z + 3.3) >= 0
    const size = bank ? 0.37 + rand() ** 2 * 1.8 : 0.066 + rand() ** 3 * 0.36
    const y = depth(x, z)
    stones.add(
      boulder,
      x,
      y - 0.07,
      z,
      size * 1.1,
      size * 0.8,
      size,
      [0x71664a, 0x899361, 0x595c40, 0x918777][i % 4],
      rand() * 6.28,
    )
    if (!bank && rand() > 0.31) continue
    for (let j = 0; j < 19; j++) {
      grass.add(
        blade,
        x + rand() - 0.5,
        y - 0.23,
        z + rand() - 0.5,
        0.041 + rand() * 0.067,
        0.64 + rand() * 1.08,
        1,
        [0x819d37, 0x688432, 0x356538, 0x99a33f][j % 4],
        rand() * 6.28,
        rand() - 0.5,
        rand() - 0.5,
      )
    }
  }
  const plants = new T.ShaderMaterial({
    uniforms: { time, waterline },
    side: T.DoubleSide,
    vertexShader: `
    uniform float time;
    varying vec3 world,col;
    void main(){
      vec4 p=instanceMatrix*vec4(position,1.);
      col=instanceColor*(.5+.6*normal.y);
      #ifdef LEAF
        col=instanceColor*(.18+uv.y)*(.74+.44*uv.x);
        p.xz+=(vec2(.17,.18)+vec2(.12,.17)*sin(p.x+p.z+time*1.3))*uv.y*uv.y;
      #endif
      world=p.xyz;
      gl_Position=projectionMatrix*viewMatrix*p;
    }`,
    fragmentShader:
      submerged +
      `
      varying vec3 world,col;
      void main(){
        vec3 c=col;
        #ifndef LEAF
          c*=.7+.51*noise(world.xz*5.+world.y*2.)+.18*noise(world.xz*29.);
        #endif
        gl_FragColor=vec4(submerged(c,world),1.);
        #include <colorspace_fragment>
      }`,
  })
  const stoneMat = plants.clone()
  stoneMat.uniforms.time = time
  stoneMat.uniforms.waterline = waterline
  plants.defines = { LEAF: 1 }
  stones.build(scene, stoneMat, false)
  grass.build(scene, plants, false)
  const dust = new T.BufferGeometry()
  const specks = Array.from({ length: 2600 }, () => [rand() * 30, rand() * 6, rand() * 30]).flat()
  dust.setAttribute('position', new T.Float32BufferAttribute(specks, 3))
  const particles = new T.Points(
    dust,
    new T.ShaderMaterial({
      uniforms: { time },
      transparent: true,
      depthWrite: false,
      vertexShader: `
      uniform float time;
      varying float strength;
      void main(){
        vec3 p=position;
        p.xz=mod(p.xz-cameraPosition.xz+time*vec2(-.09,.12),30.)-15.+cameraPosition.xz;
        p.y=mod(p.y+time*.062,6.)-5.;
        float d=length(cameraPosition-p);
        strength=.51*(1.-smoothstep(1.,12.,d));
        gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
        gl_PointSize=clamp(10./d,1.,6.);
      }`,
      fragmentShader: `varying float strength; void main(){gl_FragColor=vec4(.8,1.,.97,strength*(1.-smoothstep(.1,.5,length(gl_PointCoord-.5))));}`,
    }),
  )
  particles.frustumCulled = false
  scene.add(particles)
  return school(scene, time, waterline, submerged)
}
export function spillway(root: T.Group, time: { value: number }) {
  const mat = new T.ShaderMaterial({
    uniforms: { time },
    side: T.DoubleSide,
    vertexShader: `varying vec2 coord;
    void main(){coord=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
    fragmentShader:
      submerged +
      `
    varying vec2 coord;
    void main(){
      vec2 q=coord*vec2(156.,3.)+vec2(0.,time*3.);
      float stripe=noise(q)*.7+noise(q*vec2(3.1,1.3))*.4;
      vec3 water=mix(vec3(.085,.174,.198),vec3(1.,1.1,1.12),stripe*.87+pow(coord.y,8.)+.7*pow(1.-coord.y,4.));
      gl_FragColor=vec4(water,1.);
      #include <colorspace_fragment>
    }`,
  })
  const curtain = new T.PlaneGeometry(11.51, 2, 32, 14)
  const p = curtain.attributes.position
  for (let i = 0; i < p.count; i++) {
    const a = curtain.attributes.uv.getY(i)
    p.setY(i, 1.88 - 2 * (1 - a) ** 2)
    p.setZ(i, 1.88 * (1 - a))
  }
  for (const s of [6.5, 19.5]) {
    const mesh = new T.Mesh(curtain, mat)
    mesh.position.x = s
    root.add(mesh)
  }
}
export function river(reflection: T.Texture, time: { value: number }) {
  const underwater = new T.Scene()
  underwater.background = new T.Color().setRGB(0.024, 0.151, 0.177)
  const waterline = { value: 0 }
  const animate = channel(underwater, time, waterline)
  const through = new T.WebGLRenderTarget(1, 1)
  const water = new T.Group()
  const reflectScene = { value: true }
  const mat = new T.ShaderMaterial({
    uniforms: {
      time,
      waterline,
      reflection: { value: reflection },
      transmission: { value: through.texture },
      reflectScene,
    },
    vertexShader: waterVertex,
    fragmentShader: submerged + surface,
    side: T.DoubleSide,
  })
  const lower = new T.Mesh(new T.PlaneGeometry(660, 660).rotateX(-Math.PI / 2), mat)
  water.add(lower)
  const upper = new T.Mesh(new T.PlaneGeometry(70, 220).rotateX(-Math.PI / 2), mat)
  const [x, z] = bridgePoint(19, -110)
  upper.position.set(x, 1.86, z)
  upper.rotation.y = -Math.atan2(0.6, 0.8)
  water.add(upper)
  return {
    water,
    underwater,
    update(r: T.WebGLRenderer, cam: T.PerspectiveCamera, q: number, shore: T.Scene) {
      const pos = cam.position
      const surfaceLevel = waterHeight(pos.x, pos.z)
      waterline.value = surfaceLevel
      const dive = pos.y < surfaceLevel && land(pos.x, pos.z) < 0
      reflectScene.value = q >= 2 && !dive
      animate(pos)
      // Render the far side of the interface. Keep water out of its own texture.
      const width = Math.min(q < 2 ? 640 : 1280, r.domElement.width)
      through.setSize(width, Math.ceil(width / cam.aspect))
      const old = r.getRenderTarget()
      water.visible = false
      try {
        r.setRenderTarget(through)
        r.clear()
        r.render(dive ? shore : underwater, cam)
      } finally {
        r.setRenderTarget(old)
        water.visible = true
      }
      lower.visible = !(dive && surfaceLevel > 0)
      return dive
    },
  }
}
