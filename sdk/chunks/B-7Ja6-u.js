import { c as F, B as k, t as S, r as V, a as L, b as X, C as H, d as Y } from "./ChiGfqMa.js";
import * as w from "three";
const D = [], xe = (e) => D.find((a) => a.id === e);
function U(e) {
  D.splice(0, D.length, ...F(e));
}
const R = `uniform float time,waterline;
float hash(vec2 p) {
  vec3 q=fract(p.xyx*vec3(.1031,.103,.0973));
  q+=dot(q,q.yzx+33.33);
  return fract((q.x+q.y)*q.z);
}
float noise(vec2 p){
  vec2 i=floor(p),f=fract(p);
  f=f*f*(3.-2.*f);
  return mix(mix(hash(i),hash(i+vec2(1.,0.)),f.x),mix(hash(i+vec2(0.,1.)),hash(i+1.),f.x),f.y);
}
vec3 submerged(vec3 color,vec3 p){
  vec3 ray=p-cameraPosition;
  float dist=length(ray);
  float path=dist*clamp((waterline-p.y)/max(.001,cameraPosition.y-p.y),0.,1.);
  if(cameraPosition.y<waterline)path=dist;
  vec2 q=p.xz+p.y*vec2(.36,.21);
  vec2 caustic=q*2.7;
  caustic+=sin(caustic.yx*1.3+time)*.53+sin(caustic.yx*.74-time*.49)*.87;
  float ca=sin(caustic.x+.62*time)+cos(caustic.y-time*.72)+sin(dot(caustic,vec2(.89,1.17)));
  float rays=noise(q*.34+time*.026)+.42*noise(q*.92-time*.055);
  float shimmer=.53+.69*rays+.65*exp(-abs(ca)*2.9);
  vec3 lit=color*vec3(.82,1.,.91)*shimmer;
  vec3 haze=vec3(.028,.177,.204)*(.9+.52*normalize(ray).y);
  if(cameraPosition.y<waterline) {
    // Integrate light shafts along the view ray up to the nearest surface.
    vec3 stride=normalize(ray)*min(dist,17.)*.2;
    vec3 sampleAt=cameraPosition+stride*.45;
    float beam=0.;
    for(int i=0;i<5;i++){
      vec2 uv=sampleAt.xz+sampleAt.y*vec2(.36,.21);
      beam+=smoothstep(.44,.84,noise(.62*uv+time*.033));
      sampleAt+=stride;
    }
    haze+=vec3(.029,.069,.061)*beam*.31;
  }
  haze+=vec3(.08,.27,.25)*pow(max(0.,dot(normalize(ray),normalize(vec3(-.44,.78,.26)))),7.);
  vec3 water=mix(haze,lit,exp(-vec3(.206,.129,.117)*max(0.,path-1.6)));
  return mix(water,vec3(.024,.151,.177),smoothstep(12.,32.,path));
}
`;
function ue(e) {
  return e;
}
const Z = 5;
function _([e, a, f, r = 5.8, m = 5.8], x = !1) {
  return { x: e, z: a, top: f, w: r, d: m, bottom: x ? f - 0.64 : 0, kind: x ? "deck" : "tower" };
}
function K(e, a = [], f = "slope") {
  const r = [], m = [], x = e.map((s, i) => {
    const n = _(s);
    return n.number = i + 1, i === 0 && (n.kind = f), n;
  });
  r.push(...x);
  function h(s, i, n, v, l) {
    const o = [1.55, 3.7, 6, 8.2, 10.1, 12.5, 14.2, 16.4, 17.8, 16, 14, 11.8, 9.7, 7.2, 5, 3.1, 1.5], t = [];
    for (let d = 0; d < l; d++) {
      const c = Math.floor(d / 3), y = c % 2 ? 2 - d % 3 : d % 3, g = o[Math.round(d * (o.length - 1) / (l - 1))], u = _([s + v * y * 8, i + n * c * 8, g, 5.6, 5.6]);
      if (t.push(u), r.push(u), d > 0 && d % 3 === 1 && g >= 6) {
        const b = t[d - 1];
        r.push(_([(u.x + b.x) / 2, u.z, Math.min(u.top, b.top), 2.4, 2.25], !0));
      }
    }
    const p = t[3];
    m.push({ x: p.x + v * 7.7, z: p.z, y: 0, yaw: v * Math.PI / 2 });
  }
  for (const s of a) h(...s);
  return { pieces: r, route: x, pads: m };
}
function N(e, a) {
  return `<polyline points="${e.map((f) => f.x + "," + f.z).join(" ")}" fill="none" stroke="#dcff41" stroke-width="1.35" stroke-linejoin="round"/>
    ${e.map((f) => `<circle cx="${f.x}" cy="${f.z}" r="1" fill="#243429"/>`).join("")}
    ${a.map((f) => `<g transform="translate(${f.x} ${f.z}) rotate(${-f.yaw * 180 / Math.PI})">
      <rect x="-2.3" y="-2.3" width="4.6" height="4.6" fill="#087990" stroke="#5bf9ff" stroke-width=".34"/>
      <path d="M-1.6 1.3 0 0 1.6 1.3 M-1.6 -.2 0 -1.5 1.6 -.2" fill="none" stroke="#adffff" stroke-width=".52"/>
    </g>`).join("")}`;
}
function O() {
  const e = V(8123);
  return S(256, (a) => {
    for (let f = 0; f < 98; f++) {
      const r = e() * 6.28, m = Math.sqrt(e()) * 101, x = 128 + m * Math.sin(r), h = 128 + m * Math.cos(r);
      for (let s = 0; s < 52; s++) {
        const i = Math.round(145 + e() * 74 + (128 - h) * 0.37);
        a.fillStyle = "rgb(" + i + "," + i + "," + i + ")", a.beginPath(), a.ellipse(x + e() * 46 - 23, h + e() * 36 - 18, 1.3 + e() * 5, 1.1 + e() * 2, r + s, 0, Math.PI * 2), a.fill();
      }
    }
  });
}
function J(e, a, f, r, m = () => 0) {
  const x = new k(), h = new w.PlaneGeometry(), s = [6521659, 9019190, 9742665, 4482864, 4284983, 11972937, 12416812, 5866801, 6458698], i = new w.MeshLambertMaterial({ map: O(), side: w.DoubleSide, alphaTest: 0.47 });
  i.onBeforeCompile = (l) => {
    l.vertexShader = l.vertexShader.replace("#include <defaultnormal_vertex>", "vec3 transformedNormal=mat3(viewMatrix)*vec3(0.,1.,0.);"), l.fragmentShader = l.fragmentShader.replace("#include <normal_fragment_begin>", `#include <normal_fragment_begin>
      normal *= faceDirection;`);
  };
  const n = [];
  function v(l, o, t, p, d = m(l, o), c = !1) {
    const y = c ? 13485747 : 6179122, g = new w.Color(s[Math.floor(r() * s.length)]), u = t * (p ? 0.135 : 0.334), b = t * (c ? 0.013 : 0.03);
    if (n.push([l, o]), f.push({ x: l, z: o, bottom: d, top: d + t * 0.54, d: b * 1.72, w: b * 1.72 }), a.cylinder(l, d + t * 0.28, o, b, t * 0.56, y), c) for (let M = 0; M < 20; M++) a.cylinder(l, d + 0.12 + r() * t * 0.46, o, b + 3e-3, r() * 0.06 + 0.01, 6577746);
    for (let M = 0; M < 9; M++) {
      const $ = M * 2.4, q = M === 8 ? 0 : u * (0.43 + 0.32 * r()), I = l + Math.sin($) * q, C = o + Math.cos($) * q, P = d + t * (M === 8 ? 0.98 : 0.52 + 0.37 * r());
      a.rod(new w.Vector3(l, d + t * (0.25 + 0.21 * r()), o), new w.Vector3(I, P, C), b * 0.35, y);
      const E = g.clone().multiplyScalar(0.77 + r() * 0.45 + (P - d) / t * 0.26);
      for (let j = 0; j < 4; j++) x.add(h, I, P, C, u * (1.12 + 0.55 * r()), p ? t * 0.46 : u * 1.53, 1, E, $ + j * 1.83, (r() - 0.5) * 1.44, 0.42 * r());
    }
  }
  return { tree: v, trunks: n, leaves: x, plane: h, finish: () => x.build(e, i) };
}
const Q = `varying vec2 coord;
void main(){
  coord=uv*2.-1.;
  gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
}
`, ee = `varying vec2 coord;
uniform float time;
void main(){
  vec2 uv=coord;
  float d=max(abs(uv.x),abs(uv.y));
  float a=abs(fract((uv.y+abs(uv.x)*.58)*2.-time*1.35)-.5);
  float mask=step(a,.21)*step(abs(uv.x),.65)*step(abs(uv.y),.78);
  mask+=step(.9,d)+.25*step(.79,d);
  gl_FragColor=vec4(mix(vec3(.025,.046,.054),vec3(.60,1.,.002),min(1.,mask)),1.);
  #include <colorspace_fragment>
}
`, G = /* @__PURE__ */ new Map();
function te(e) {
  let a = G.get(e);
  if (!a) {
    const f = S(256, (r) => {
      r.fillStyle = "#192832", r.fillRect(6, 54, 244, 148), r.fillStyle = "#ccff28", r.fillRect(6, 54, 9, 148), r.fillStyle = "#f6faf3", r.textAlign = "center", r.font = "italic 900 142px Arial", r.fillText(String(e).padStart(2, "0"), 128, 178);
    });
    a = new w.MeshBasicMaterial({ map: f, alphaTest: 0.5 }), G.set(e, a);
  }
  return a;
}
const A = new w.PlaneGeometry(2.15, 2.15), oe = new w.PlaneGeometry(3.35, 3.35);
function ae(e, a, f, r, m = 0) {
  const x = new w.ShaderMaterial({ vertexShader: Q, fragmentShader: ee, uniforms: { time: a } });
  for (const { x: i, y: n, z: v, yaw: l } of r) {
    const o = new w.Mesh(oe, x);
    o.position.set(i, n + 0.018, v), o.rotation.set(-Math.PI / 2, l, 0, "YXZ"), e.add(o);
  }
  const h = new w.MeshBasicMaterial({ map: S(256, (i) => {
    i.fillStyle = "#223239", i.fillRect(0, 0, 256, 256), i.strokeStyle = "#c9ff1e", i.lineWidth = 22;
    for (let n = 0; n < 2; n++) i.beginPath(), i.moveTo(29, 125 + n * 81), i.lineTo(128, 49 + n * 81), i.lineTo(227, 125 + n * 81), i.stroke();
  }) }), s = new w.PlaneGeometry(1.42, 1.42);
  for (const [i, n] of f.entries()) {
    const v = f[i - 1], l = f[i + 1], o = m + n.top, t = v ? Math.atan2(v.x - n.x, v.z - n.z) : 0, p = Math.sin(t), d = Math.cos(t), c = te(i + 1);
    if (v) {
      const g = new w.Mesh(A, c);
      g.rotation.y = t, g.position.set(n.x + p * (n.w / 2 + 0.02), o - 1.28, n.z + d * (n.d / 2 + 0.02)), e.add(g);
    }
    const y = new w.Mesh(A, c);
    if (y.rotation.set(-Math.PI / 2, t, 0, "YXZ"), y.position.set(n.x + p * (v ? 0.86 : 0), o + 0.022, n.z + d * (v ? 0.86 : 0)), e.add(y), l && v) {
      const g = new w.Mesh(s, h), u = Math.atan2(n.x - l.x, n.z - l.z);
      g.rotation.set(-Math.PI / 2, u, 0, "YXZ"), g.position.set(n.x - 1.42 * Math.sin(u), o + 0.02, n.z - 1.42 * Math.cos(u)), e.add(g);
    }
  }
}
const ie = `varying vec3 vDir;
void main(){
  vDir = position;
  gl_Position = projectionMatrix * viewMatrix * vec4(cameraPosition + position,1.0);
}
`;
function re(e) {
  const a = new w.Scene(), f = { value: 0 }, r = new w.DirectionalLight(16772296, 2.24);
  r.position.set(-88, 156, 52), r.castShadow = !0;
  const m = e > 100 ? 4096 : 2048;
  r.shadow.mapSize.set(m, m), Object.assign(r.shadow.camera, { left: -e, right: e, top: e, bottom: -e, near: 1, far: 420 }), r.shadow.camera.updateProjectionMatrix(), r.shadow.bias = -16e-5, r.shadow.normalBias = e > 100 ? 0.071 : 0.022, r.shadow.autoUpdate = !1, r.shadow.needsUpdate = !0, a.fog = new w.FogExp2(13033196, 63e-4), a.add(r, new w.HemisphereLight(15004671, 14007955, 1.63));
  const x = new w.Mesh(new w.SphereGeometry(343, 48, 32), new w.ShaderMaterial({ uniforms: { time: f }, vertexShader: ie, side: w.BackSide, depthWrite: !1, fragmentShader: R + `
    varying vec3 vDir;
    void main(){
      vec3 d=normalize(vDir);
      vec3 c=mix(vec3(.81,1.01,1.18),vec3(.09,.35,.74),pow(max(d.y,0.),.59));
      vec2 p=d.xz/(max(d.y,.0)+.17)*3.+time*.009;
      float cloud=.47*noise(p)+.275*noise(p*2.08)+.15*noise(p*4.4)+.079*noise(p*8.6)+.036*noise(p*17.9);
      c=mix(c,vec3(1.47,1.38,1.34),smoothstep(.48,.75,cloud)*smoothstep(.02,.23,d.y));
      float a=max(0.,dot(d,normalize(vec3(-.44,.78,.26))));
      c+=vec3(1.,.86,.68)*(.45*pow(a,9.)+4.*pow(a,730.));
      gl_FragColor=vec4(c,1.);
      #include <colorspace_fragment>
    }` }));
  return x.frustumCulled = !1, a.add(x), { scene: a, time: f };
}
const B = new w.BoxGeometry(), z = B.getAttribute("position");
for (let e = 0; e < z.count; e++) z.getY(e) < 0 && z.setX(e, z.getX(e) * 1.32);
B.computeVertexNormals();
function ne(e, a, f, r, m, x) {
  const { x: h, z: s, w: i, d: n, top: v, bottom: l } = r, o = v - l, t = x + v, p = t - o / 2, d = 2701120, c = 5464683, y = r.number ? 13038377 : 7398120, g = m.facades[Math.floor(h + s) & 1];
  if (a.box(h, p, s, i, o, n, r.kind === "deck" ? d : g), e.box(h, t - 0.18, s, i + 0.07, 0.32, n + 0.07, d), e.box(h, t - 0.045, s, i + 0.13, 0.082, n + 0.13, c), f.box(h, t - 0.13, s, i + 0.09, 0.088, n + 0.09, y), r.kind !== "deck") {
    for (let u = 0.28; u < o - 0.43; u += m.pitch) e.box(h, x + u, s, i + 0.012, 0.024, n + 0.012, m.joints ?? c);
    for (const u of [-1, 1]) {
      f.box(h, t + 8e-3, s + u * (n / 2 - 0.25), i - 0.5, 0.012, 0.085, y), f.box(h + u * (i / 2 - 0.25), t + 8e-3, s, 0.085, 0.012, n - 0.5, y);
      for (const b of [-1, 1]) {
        const M = h + u * (i / 2 - 0.12), $ = s + b * (n / 2 - 0.12);
        e.box(M, p - 0.1, $, 0.33, o - 0.22, 0.33, d), e.box(M, p - 0.1, $, 0.36, o - 0.46, 0.22, c), f.box(M, t - 0.82, $, 0.085, 0.94, 0.365, y);
      }
      if (o > 4) {
        const b = h + u * (i / 2 - 0.78), M = s + u * n / 2;
        e.box(b, t - 1.04, M, 0.78, 0.9, 0.064, d);
        for (let $ = 0; $ < 5; $++) e.box(b, t - 0.73 - $ * 0.15, M + u * 0.046, 0.68, 0.057, 0.07, c);
        e.box(h + u * i / 2, p, s - 0.28 * n, 0.055, o - 0.82, 0.34, d), f.box(h + u * i / 2, p, s - 0.28 * n, 0.071, o * 0.52, 0.064, y);
      }
    }
  }
}
const se = { facades: [8619652, 6911354], pitch: 2.08 };
function ce(e, a, f, r = se, m = 0) {
  const x = new k(), h = new k(), s = 10398125, i = 6842727, n = (l, o) => {
    for (const t of [-1, 1]) for (const p of [-1, 1]) {
      const d = l.x + t * (l.w / 2 - (l.kind === "vault" ? 0.065 : 0.125)), c = l.z + p * l.d / 2;
      if (a.rod(new w.Vector3(d, o, c), new w.Vector3(d, o, c + p * 0.014), 0.051, s), a.rod(new w.Vector3(d, o, c), new w.Vector3(d, o, c + p * 0.018), 0.017, i), l.d < 0.44) continue;
      const y = l.x + t * l.w / 2;
      a.rod(new w.Vector3(y, o, c - p * 0.12), new w.Vector3(y + t * 0.014, o, c - p * 0.12), 0.05, s);
    }
  };
  for (const l of f) {
    const { x: o, z: t, w: p, d, top: c, kind: y } = l, g = m + c / 2;
    if (y === "tower" || y === "deck") ne(a, x, h, l, r, m);
    else if (y === "rail") {
      const u = L(l).map((b) => (a.cylinder(b.x, g, b.z, 0.038, c, s), a.cylinder(b.x, m + 0.07, b.z, 0.057, 0.14, i), a.cylinder(b.x, m + c - 0.041, b.z, 0.051, 0.095, s), new w.Vector3(b.x, m + c - 0.038, b.z)));
      a.rod(u[0], u[1], 0.037, s);
    } else if (y === "beam" || y === "post") {
      const u = y === "post", b = u ? c : Math.min(0.39, c);
      if (a.box(o, m + c - b / 2, t, p, b, d, 9855803), a.box(o, m + c - 0.013, t, p, 0.026, d, 12423008), !u) for (const M of [-1, 1]) a.box(o + M * p * 0.37, g, t, 0.26, c - 0.04, 0.33, 6898985), a.cylinder(o + M * p * 0.37, m + c, t, 0.03, 9e-3, i);
    } else if (y === "print") {
      x.box(o, g, t, p, c, d, 14670542);
      for (let u = 0.052; u < c - 0.04; u += 0.053) a.box(o, m + u, t, p + 4e-3, 8e-3, d + 4e-3, 12038826);
    } else if (y === "slope") x.add(B, o, g, t, p, c, d, 11643808);
    else {
      if (y === "vault") {
        for (const b of [-1, 1]) x.box(o + b * (p - 0.13) / 2, g, t, 0.13, c - 5e-3, d, 8947584);
        x.box(o, m + c - 0.13 / 2, t, p, 0.13, d, 8947584);
      } else x.box(o, g, t, p, c - 5e-3, d, 8947584);
      const u = Math.ceil(c / 1.26);
      for (let b = 0; b < u; b++) {
        const M = m + b * c / u;
        n(l, M + 0.12), n(l, M + c / u - 0.12), b && a.box(o, M, t, p + 9e-3, 0.019, d + 9e-3, 4933957);
      }
      for (const b of [-1, 1]) for (const M of [-1, 1]) a.box(o + b * (p / 2 - 0.024), g, t + M * (d / 2 - 0.024), 0.057, c - 0.025, 0.057, s);
      a.box(o, m + c - 0.029, t, p + 0.036, 0.052, d + 0.036, i), x.box(o, m + c - 9e-3, t, p - 0.064, 0.021, d - 0.064, 11184545);
    }
  }
  const v = new w.MeshLambertMaterial();
  v.onBeforeCompile = (l) => {
    l.vertexShader = `varying vec3 surface;
` + l.vertexShader.replace("#include <begin_vertex>", `#include <begin_vertex>
 surface=(instanceMatrix*vec4(position,1.)).xyz;`), l.fragmentShader = `varying vec3 surface;
` + l.fragmentShader.replace("#include <color_fragment>", `
      #include <color_fragment>
      vec3 cell=floor(surface*190.);
      float fleck=fract(52.982*fract(dot(cell,vec3(.06711056,.00583715,.023835))));
      diffuseColor.rgb*=1.+(fleck-.5)*.49*(1.-smoothstep(2.,11.,distance(cameraPosition,surface)));`);
  }, x.build(e, v), h.build(e, new w.MeshBasicMaterial(), !1);
}
function T(e, a, f, r) {
  return e === "oval" ? `<ellipse rx="${a}" ry="${f}" fill="${r}"/>` : `<rect x="${-a}" y="${-f}" width="${a * 2}" height="${f * 2}" rx=".45" fill="${r}"/>`;
}
function le(e) {
  const { pieces: a, factor: f = 1, zoom: r, grass: m, trees: x } = e, h = a.map((i) => ({ ...i, x: i.x / f, z: i.z / f, w: i.w / f, d: i.d / f, top: i.top / f })), s = (i, n, v = 0) => [160 + (i - n) * r, 96 + (i + n) * r * 0.47 - v * 10].map((l) => l.toFixed(1)).join(",");
  return `<svg viewBox="0 0 320 194" aria-hidden="true">
    <g transform="${`matrix(${r} ${r * 0.47} ${-r} ${r * 0.47} 160 96)`}">
      <rect x="-32" y="-32" width="64" height="64" fill="${m}"/>
      <path d="M-24 13H24 M-20 -17H22 M-19 -25V26" fill="none" stroke="#edd8ae" stroke-width="1.7" opacity=".8"/>
      ${e.decoration ?? ""}
      ${e.surface}
      ${h.map(({ x: i, z: n, w: v, d: l, top: o }) => `<rect x="${i - v / 2 + o * 0.56}" y="${n - l / 2}" width="${v}" height="${l}" fill="#352327" opacity=".24"/>`).join("")}
    </g>
    ${x.map(([i, n], v) => `<g transform="translate(${s(i, n)})">
        <ellipse rx="15" ry="5" cx="7" fill="#152b29" opacity=".28"/>
        <path d="M0 0V-22" stroke="#513d31" stroke-width="2.8"/>
        <ellipse cy="-23" rx="11" ry="${13 + v % 3 * 3}" fill="#294d36"/>
        <ellipse cx="-3" cy="-27" rx="9" ry="${11 + v % 3 * 3}" fill="${["#81a34d", "#b0b652", "#57804a"][v % 3]}"/>
      </g>`).join("")}
    ${[...h].sort((i, n) => i.x + i.z - n.x - n.z).map(({ kind: i, x: n, z: v, w: l, d: o, top: t, number: p }) => {
    const d = n - l / 2, c = v - o / 2, y = n + l / 2, g = v + o / 2;
    if (i === "rail") return `<polyline points="${s(d, c)} ${s(d, c, t)} ${s(y, g, t)} ${s(y, g)}" fill="none" stroke="#233742" stroke-width="2" stroke-linejoin="round"/>`;
    const u = i === "beam" || i === "post", b = (M, $) => `<polygon points="${M.join(" ")}" fill="${$}"/>`;
    return b([s(d, g), s(y, g), s(y, g, t), s(d, g, t)], u ? "#98613c" : "#b0b3ac") + b([s(y, c), s(y, g), s(y, g, t), s(y, c, t)], u ? "#674027" : "#707779") + b([s(d, c, t), s(y, c, t), s(y, g, t), s(d, g, t)], p ? "#d3fc51" : u ? "#fdc581" : "#fff4d9");
  }).join("")}
  </svg>`;
}
function fe(e, { x: a, z: f, yaw: r, enemies: m }) {
  const { pieces: x, bounds: h, route: s, pads: i, name: n, city: v } = e, l = h.x + 4, o = h.z + 4;
  return `<div class="mapBody">
    <svg class="radar" viewBox="${-l} ${-o} ${l * 2} ${o * 2}" role="img" aria-label="${n}">
      <rect x="${-l}" y="${-o}" width="${l * 2}" height="${o * 2}" fill="#233e34"/>
      <rect x="${-h.x}" y="${-h.z}" width="${h.x * 2}" height="${h.z * 2}" stroke="#92af86" stroke-width=".15" fill="none"/>
      ${e.surface}
      ${x.map((t) => `<rect x="${t.x - t.w / 2}" y="${t.z - t.d / 2}" width="${t.w}" height="${t.d}" fill="${t.number ? "#d1f942" : t.kind === "tower" ? "#75bec7" : t.kind === "beam" || t.kind === "post" ? "#885333" : "#e3dfd3"}" stroke="#283339" stroke-width=".14"/>`).join("")}
      ${N(s, i)}
      ${m.map((t) => `<circle cx="${t.x}" cy="${t.z}" r="1.12" fill="#ff674d" stroke="#351c21" stroke-width=".34"/>`).join("")}
      <g transform="translate(${a} ${f}) rotate(${-r * 180 / Math.PI}) scale(2.2)">
        <path d="M0 0 -4 -7Q0 -9 4 -7Z" fill="white" opacity=".28"/>
        <path d="M0 -1.7 1.22 1.12 0 .58 -1.22 1.12Z" fill="white" stroke="#10252e" stroke-width=".22"/>
      </g>
    </svg>
    <div class="mapKey riverKey"><small>${v}</small><h3>${n}</h3>
      <div><i class="you"></i>Jste zde</div>
      <div><i class="bot"></i>Boti</div>
      <div><i></i>Hlavní trasa</div>
      <div><i class="pad"></i>Odrazová deska</div>
      <small>Přesunout se</small>
      ${e.spots.map((t, p) => X("visit-" + p, t, "row")).join("")}
    </div>
  </div>`;
}
function de(e, a, f) {
  const r = a.shape === "oval", { halfWidth: m, halfDepth: x } = f, h = 2 * (m + 31), s = V(370), i = S(2048, (o) => {
    o.fillStyle = a.colors.lawn, o.fillRect(0, 0, 2048, 2048);
    for (let t = 0; t < 38e3; t++) o.fillStyle = t % 2 ? "#b8c85b24" : "#314b3020", o.beginPath(), o.arc(s() * 2048, s() * 2048, s() * 36, 0, Math.PI * 2), o.fill();
    o.translate(1024, 1024), o.scale(2048 / h, 2048 / h), o.beginPath(), r ? o.ellipse(0, 0, m + 5, x + 5, 0, 0, Math.PI * 2) : (o.moveTo(-h / 2, x + 5), o.bezierCurveTo(-15, x + 2, 0, x + 10, h / 2, x + 3)), o.lineWidth = 2.3, o.strokeStyle = "#b9ac8c", o.stroke(), o.beginPath(), r ? o.ellipse(0, 0, m, x, 0, 0, Math.PI * 2) : o.roundRect(-m, -x, m * 2, x * 2, 0.65), o.strokeStyle = a.colors.edge, o.lineWidth = 0.28, o.stroke(), o.fillStyle = a.colors.surface, o.fill();
    for (let t = 0; t < 14e4; t++) {
      const p = (s() - 0.5) * h, d = (s() - 0.5) * h;
      o.fillStyle = t % 2 ? "#1f1b1137" : "#fffad437", o.fillRect(p, d, s() * 0.13, s() * 0.068);
    }
  }), n = new w.MeshLambertMaterial({ map: i });
  n.onBeforeCompile = (o) => {
    o.fragmentShader = o.fragmentShader.replace("#include <map_fragment>", `
      #include <map_fragment>
      vec2 cell=floor(vMapUv*${(h * 78).toFixed(1)});
      float grain=fract(52.982*fract(dot(cell,vec2(.06711056,.00583715))));
      diffuseColor.rgb*=1.+(grain-.5)*.49*(1.-smoothstep(4.,22.,length(vViewPosition)));`);
  };
  const v = new w.Mesh(new w.PlaneGeometry(h, h), n), l = new w.Mesh(new w.PlaneGeometry(390, 390), new w.MeshLambertMaterial({ color: 7373642 }));
  v.rotation.x = l.rotation.x = -Math.PI / 2, l.position.y = -0.06, v.receiveShadow = l.receiveShadow = !0, e.add(v, l);
}
function he(e, a, f, r, m) {
  const x = f.shape === "oval", { halfWidth: h, halfDepth: s, bounds: i } = r, n = V(f.trees.seed), { tree: v, finish: l, trunks: o } = J(e, a, m, n);
  for (let t = 0; t < 1150; t++) {
    const p = (n() * 2 - 1) * (i.x + 36), d = (n() * 2 - 1) * (i.z + 32);
    (x ? (p / (h + 8)) ** 2 + (d / (s + 8)) ** 2 < 1 : Math.abs(p) < h + 7 && Math.abs(d) < s + 7) || Math.abs(p) < 3 && d > 0 || f.trees.clearing?.(p, d) || o.some(([c, y]) => Math.hypot(c - p, y - d) < 7.3) || v(p, d, f.trees.height + n() * 8, n() < 0.18, 0, t % 9 === 1);
  }
  l();
  for (const t of [-1, 1]) {
    for (let c = -Math.ceil(i.x / 2); c <= Math.ceil(i.x / 2); c++) a.box(c * 2, 0.55, t * (i.z + 0.38), 0.1, 1.1, 0.1, 6968382), Math.abs(c) * 2 <= i.z && a.box(t * (i.x + 0.4), 0.55, c * 2, 0.1, 1.1, 0.1, 6968382);
    for (const c of [0.46, 0.96]) a.box(0, c, t * (i.z + 0.38), i.x * 2 + 1, 0.13, 0.09, 9729369), a.box(t * (i.x + 0.4), c, 0, 0.09, 0.13, i.z * 2 + 1, 9729369);
    const p = s + 3, d = t * 9;
    for (let c = -1; c <= 1; c++) a.box(d, 0.49, p + c * 0.17, 2.4, 0.086, 0.15, 9328953);
    for (const c of [-1, 1]) a.box(d + c * 0.91, 0.23, p, 0.09, 0.47, 0.46, 3360073);
    m.push({ x: d, z: p, bottom: 0, top: 0.53, w: 2.4, d: 0.49 });
  }
  f.scenery?.({ scene: e, batch: a, solids: m, rand: n, court: r });
}
function pe(e) {
  const a = e.scale ?? Z, f = K(e.route, e.sideRuns, e.starter), r = e.size[0] * a, m = e.size[1] * a, [x, h] = e.trainingAt;
  return f.pieces.push(...e.training.map((s) => ({ ...s, x: s.x + x, z: s.z + h }))), { ...f, halfWidth: r, halfDepth: m, spawn: f.route[0].z + 6, bounds: { x: Math.ceil(r) + 10, z: Math.ceil(m) + 10 } };
}
const W = ["Start", "Západní strana", "Východní strana"];
function ve(e) {
  const a = pe(e), { halfWidth: f, halfDepth: r } = a, m = e.scale ?? Z;
  return { id: e.id, name: e.name, city: e.city, description: e.description, author: e.author, order: e.order, spots: W, court: a, bots: { zones: e.zones ?? [[-10, r - 6, 9], [12, r - 7, 9], [-f + 10, 0, 10], [f - 10, 0, 10], [-6, 8, 11], [8, -13, 10], [-16, -r + 8, 9], [17, -r + 8, 10]] }, walker: (x) => new H(a, x), build(x) {
    const { scene: h, time: s } = re(a.bounds.x + 4), i = Y(a), n = new k();
    de(h, e, a), ce(h, n, a.pieces, e.towers), ae(h, s, a.route, a.pads), he(h, n, e, a, i), n.build(h);
    const v = new w.Group();
    return { scene: h, solids: i, render(l, o, t, p) {
      s.value = t, l.shadowMap.enabled = p > 0;
      try {
        x.render(h, o, t, v);
      } finally {
        l.shadowMap.enabled = !1;
      }
    } };
  }, preview: () => le({ pieces: a.pieces, factor: m, zoom: e.menuZoom ?? 6.25, grass: e.colors.menuGrass, surface: T(e.shape, f / m, r / m, e.colors.plan), trees: e.trees.menu }), minimap: (x) => fe({ ...a, name: e.name, city: e.city, surface: T(e.shape, f, r, e.colors.plan), spots: W }, x) };
}
const we = R;
async function ye(e) {
  U(e), await import("./DmSKZPSL.js");
}
export {
  Q as a,
  pe as b,
  fe as c,
  ve as d,
  ue as e,
  xe as f,
  Z as g,
  ce as h,
  J as i,
  le as j,
  ae as k,
  ye as l,
  D as m,
  T as n,
  re as o,
  ee as p,
  N as r,
  ie as s,
  K as t,
  we as w
};
