import { c as Y, B as S, t as P, r as I, a as H, l as B, b as z, d as U, C as E, e as K } from "./Dl9V1Isx.js";
import * as w from "three";
const q = [], ve = (e) => q.find((a) => a.id === e);
function N(e) {
  q.splice(0, q.length, ...Y(e));
}
const Z = `uniform float time,waterline;\r
float hash(vec2 p) {\r
  vec3 q=fract(p.xyx*vec3(.1031,.103,.0973));\r
  q+=dot(q,q.yzx+33.33);\r
  return fract((q.x+q.y)*q.z);\r
}\r
float noise(vec2 p){\r
  vec2 i=floor(p),f=fract(p);\r
  f=f*f*(3.-2.*f);\r
  return mix(mix(hash(i),hash(i+vec2(1.,0.)),f.x),mix(hash(i+vec2(0.,1.)),hash(i+1.),f.x),f.y);\r
}\r
vec3 submerged(vec3 color,vec3 p){\r
  vec3 ray=p-cameraPosition;\r
  float dist=length(ray);\r
  float path=dist*clamp((waterline-p.y)/max(.001,cameraPosition.y-p.y),0.,1.);\r
  if(cameraPosition.y<waterline)path=dist;\r
  vec2 q=p.xz+p.y*vec2(.36,.21);\r
  vec2 caustic=q*2.7;\r
  caustic+=sin(caustic.yx*1.3+time)*.53+sin(caustic.yx*.74-time*.49)*.87;\r
  float ca=sin(caustic.x+.62*time)+cos(caustic.y-time*.72)+sin(dot(caustic,vec2(.89,1.17)));\r
  float rays=noise(q*.34+time*.026)+.42*noise(q*.92-time*.055);\r
  float shimmer=.53+.69*rays+.65*exp(-abs(ca)*2.9);\r
  vec3 lit=color*vec3(.82,1.,.91)*shimmer;\r
  vec3 haze=vec3(.028,.177,.204)*(.9+.52*normalize(ray).y);\r
  if(cameraPosition.y<waterline) {\r
    // Integrate light shafts along the view ray up to the nearest surface.\r
    vec3 stride=normalize(ray)*min(dist,17.)*.2;\r
    vec3 sampleAt=cameraPosition+stride*.45;\r
    float beam=0.;\r
    for(int i=0;i<5;i++){\r
      vec2 uv=sampleAt.xz+sampleAt.y*vec2(.36,.21);\r
      beam+=smoothstep(.44,.84,noise(.62*uv+time*.033));\r
      sampleAt+=stride;\r
    }\r
    haze+=vec3(.029,.069,.061)*beam*.31;\r
  }\r
  haze+=vec3(.08,.27,.25)*pow(max(0.,dot(normalize(ray),normalize(vec3(-.44,.78,.26)))),7.);\r
  vec3 water=mix(haze,lit,exp(-vec3(.206,.129,.117)*max(0.,path-1.6)));\r
  return mix(water,vec3(.024,.151,.177),smoothstep(12.,32.,path));\r
}\r
`;
function we(e) {
  return e;
}
const F = 5;
function V([e, a, f, i = 5.8, m = 5.8], x = !1) {
  return { x: e, z: a, top: f, w: i, d: m, bottom: x ? f - 0.64 : 0, kind: x ? "deck" : "tower" };
}
function O(e, a = [], f = "slope") {
  const i = [], m = [], x = e.map((n, r) => {
    const s = V(n);
    return s.number = r + 1, r === 0 && (s.kind = f), s;
  });
  i.push(...x);
  function h(n, r, s, v, l) {
    const o = [1.55, 3.7, 6, 8.2, 10.1, 12.5, 14.2, 16.4, 17.8, 16, 14, 11.8, 9.7, 7.2, 5, 3.1, 1.5], t = [];
    for (let d = 0; d < l; d++) {
      const c = Math.floor(d / 3), y = c % 2 ? 2 - d % 3 : d % 3, g = o[Math.round(d * (o.length - 1) / (l - 1))], u = V([n + v * y * 8, r + s * c * 8, g, 5.6, 5.6]);
      if (t.push(u), i.push(u), d > 0 && d % 3 === 1 && g >= 6) {
        const b = t[d - 1];
        i.push(V([(u.x + b.x) / 2, u.z, Math.min(u.top, b.top), 2.4, 2.25], !0));
      }
    }
    const p = t[3];
    m.push({ x: p.x + v * 7.7, z: p.z, y: 0, yaw: v * Math.PI / 2 });
  }
  for (const n of a) h(...n);
  return { pieces: i, route: x, pads: m };
}
function Q(e, a) {
  return `<polyline points="${e.map((f) => f.x + "," + f.z).join(" ")}" fill="none" stroke="#dcff41" stroke-width="1.35" stroke-linejoin="round"/>
    ${e.map((f) => `<circle cx="${f.x}" cy="${f.z}" r="1" fill="#243429"/>`).join("")}
    ${a.map((f) => `<g transform="translate(${f.x} ${f.z}) rotate(${-f.yaw * 180 / Math.PI})">
      <rect x="-2.3" y="-2.3" width="4.6" height="4.6" fill="#087990" stroke="#5bf9ff" stroke-width=".34"/>
      <path d="M-1.6 1.3 0 0 1.6 1.3 M-1.6 -.2 0 -1.5 1.6 -.2" fill="none" stroke="#adffff" stroke-width=".52"/>
    </g>`).join("")}`;
}
function J() {
  const e = I(8123);
  return P(256, (a) => {
    for (let f = 0; f < 98; f++) {
      const i = e() * 6.28, m = Math.sqrt(e()) * 101, x = 128 + m * Math.sin(i), h = 128 + m * Math.cos(i);
      for (let n = 0; n < 52; n++) {
        const r = Math.round(145 + e() * 74 + (128 - h) * 0.37);
        a.fillStyle = "rgb(" + r + "," + r + "," + r + ")", a.beginPath(), a.ellipse(x + e() * 46 - 23, h + e() * 36 - 18, 1.3 + e() * 5, 1.1 + e() * 2, i + n, 0, Math.PI * 2), a.fill();
      }
    }
  });
}
function ee(e, a, f, i, m = () => 0) {
  const x = new S(), h = new w.PlaneGeometry(), n = [6521659, 9019190, 9742665, 4482864, 4284983, 11972937, 12416812, 5866801, 6458698], r = new w.MeshLambertMaterial({ map: J(), side: w.DoubleSide, alphaTest: 0.47 });
  r.onBeforeCompile = (l) => {
    l.vertexShader = l.vertexShader.replace("#include <defaultnormal_vertex>", "vec3 transformedNormal=mat3(viewMatrix)*vec3(0.,1.,0.);"), l.fragmentShader = l.fragmentShader.replace("#include <normal_fragment_begin>", `#include <normal_fragment_begin>
      normal *= faceDirection;`);
  };
  const s = [];
  function v(l, o, t, p, d = m(l, o), c = !1) {
    const y = c ? 13485747 : 6179122, g = new w.Color(n[Math.floor(i() * n.length)]), u = t * (p ? 0.135 : 0.334), b = t * (c ? 0.013 : 0.03);
    if (s.push([l, o]), f.push({ x: l, z: o, bottom: d, top: d + t * 0.54, d: b * 1.72, w: b * 1.72 }), a.cylinder(l, d + t * 0.28, o, b, t * 0.56, y), c) for (let M = 0; M < 20; M++) a.cylinder(l, d + 0.12 + i() * t * 0.46, o, b + 3e-3, i() * 0.06 + 0.01, 6577746);
    for (let M = 0; M < 9; M++) {
      const $ = M * 2.4, D = M === 8 ? 0 : u * (0.43 + 0.32 * i()), G = l + Math.sin($) * D, T = o + Math.cos($) * D, j = d + t * (M === 8 ? 0.98 : 0.52 + 0.37 * i());
      a.rod(new w.Vector3(l, d + t * (0.25 + 0.21 * i()), o), new w.Vector3(G, j, T), b * 0.35, y);
      const X = g.clone().multiplyScalar(0.77 + i() * 0.45 + (j - d) / t * 0.26);
      for (let _ = 0; _ < 4; _++) x.add(h, G, j, T, u * (1.12 + 0.55 * i()), p ? t * 0.46 : u * 1.53, 1, X, $ + _ * 1.83, (i() - 0.5) * 1.44, 0.42 * i());
    }
  }
  return { tree: v, trunks: s, leaves: x, plane: h, finish: () => x.build(e, r) };
}
const te = `varying vec2 coord;\r
void main(){\r
  coord=uv*2.-1.;\r
  gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);\r
}\r
`, oe = `varying vec2 coord;\r
uniform float time;\r
void main(){\r
  vec2 uv=coord;\r
  float d=max(abs(uv.x),abs(uv.y));\r
  float a=abs(fract((uv.y+abs(uv.x)*.58)*2.-time*1.35)-.5);\r
  float mask=step(a,.21)*step(abs(uv.x),.65)*step(abs(uv.y),.78);\r
  mask+=step(.9,d)+.25*step(.79,d);\r
  gl_FragColor=vec4(mix(vec3(.025,.046,.054),vec3(.60,1.,.002),min(1.,mask)),1.);\r
  #include <colorspace_fragment>\r
}\r
`, W = /* @__PURE__ */ new Map();
function ae(e) {
  let a = W.get(e);
  if (!a) {
    const f = P(256, (i) => {
      i.fillStyle = "#192832", i.fillRect(6, 54, 244, 148), i.fillStyle = "#ccff28", i.fillRect(6, 54, 9, 148), i.fillStyle = "#f6faf3", i.textAlign = "center", i.font = "italic 900 142px Arial", i.fillText(String(e).padStart(2, "0"), 128, 178);
    });
    a = new w.MeshBasicMaterial({ map: f, alphaTest: 0.5 }), W.set(e, a);
  }
  return a;
}
const A = new w.PlaneGeometry(2.15, 2.15), re = new w.PlaneGeometry(3.35, 3.35);
function ie(e, a, f, i, m = 0) {
  const x = new w.ShaderMaterial({ vertexShader: te, fragmentShader: oe, uniforms: { time: a } });
  for (const { x: r, y: s, z: v, yaw: l } of i) {
    const o = new w.Mesh(re, x);
    o.position.set(r, s + 0.018, v), o.rotation.set(-Math.PI / 2, l, 0, "YXZ"), e.add(o);
  }
  const h = new w.MeshBasicMaterial({ map: P(256, (r) => {
    r.fillStyle = "#223239", r.fillRect(0, 0, 256, 256), r.strokeStyle = "#c9ff1e", r.lineWidth = 22;
    for (let s = 0; s < 2; s++) r.beginPath(), r.moveTo(29, 125 + s * 81), r.lineTo(128, 49 + s * 81), r.lineTo(227, 125 + s * 81), r.stroke();
  }) }), n = new w.PlaneGeometry(1.42, 1.42);
  for (const [r, s] of f.entries()) {
    const v = f[r - 1], l = f[r + 1], o = m + s.top, t = v ? Math.atan2(v.x - s.x, v.z - s.z) : 0, p = Math.sin(t), d = Math.cos(t), c = ae(r + 1);
    if (v) {
      const g = new w.Mesh(A, c);
      g.rotation.y = t, g.position.set(s.x + p * (s.w / 2 + 0.02), o - 1.28, s.z + d * (s.d / 2 + 0.02)), e.add(g);
    }
    const y = new w.Mesh(A, c);
    if (y.rotation.set(-Math.PI / 2, t, 0, "YXZ"), y.position.set(s.x + p * (v ? 0.86 : 0), o + 0.022, s.z + d * (v ? 0.86 : 0)), e.add(y), l && v) {
      const g = new w.Mesh(n, h), u = Math.atan2(s.x - l.x, s.z - l.z);
      g.rotation.set(-Math.PI / 2, u, 0, "YXZ"), g.position.set(s.x - 1.42 * Math.sin(u), o + 0.02, s.z - 1.42 * Math.cos(u)), e.add(g);
    }
  }
}
const se = `varying vec3 vDir;\r
void main(){\r
  vDir = position;\r
  gl_Position = projectionMatrix * viewMatrix * vec4(cameraPosition + position,1.0);\r
}\r
`;
function ne(e) {
  const a = new w.Scene(), f = { value: 0 }, i = new w.DirectionalLight(16772296, 2.24);
  i.position.set(-88, 156, 52), i.castShadow = !0;
  const m = e > 100 ? 4096 : 2048;
  i.shadow.mapSize.set(m, m), Object.assign(i.shadow.camera, { left: -e, right: e, top: e, bottom: -e, near: 1, far: 420 }), i.shadow.camera.updateProjectionMatrix(), i.shadow.bias = -16e-5, i.shadow.normalBias = e > 100 ? 0.071 : 0.022, i.shadow.autoUpdate = !1, i.shadow.needsUpdate = !0, a.fog = new w.FogExp2(13033196, 63e-4), a.add(i, new w.HemisphereLight(15004671, 14007955, 1.63));
  const x = new w.Mesh(new w.SphereGeometry(343, 48, 32), new w.ShaderMaterial({ uniforms: { time: f }, vertexShader: se, side: w.BackSide, depthWrite: !1, fragmentShader: Z + `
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
const C = new w.BoxGeometry(), k = C.getAttribute("position");
for (let e = 0; e < k.count; e++) k.getY(e) < 0 && k.setX(e, k.getX(e) * 1.32);
C.computeVertexNormals();
function ce(e, a, f, i, m, x) {
  const { x: h, z: n, w: r, d: s, top: v, bottom: l } = i, o = v - l, t = x + v, p = t - o / 2, d = 2701120, c = 5464683, y = i.number ? 13038377 : 7398120, g = m.facades[Math.floor(h + n) & 1];
  if (a.box(h, p, n, r, o, s, i.kind === "deck" ? d : g), e.box(h, t - 0.18, n, r + 0.07, 0.32, s + 0.07, d), e.box(h, t - 0.045, n, r + 0.13, 0.082, s + 0.13, c), f.box(h, t - 0.13, n, r + 0.09, 0.088, s + 0.09, y), i.kind !== "deck") {
    for (let u = 0.28; u < o - 0.43; u += m.pitch) e.box(h, x + u, n, r + 0.012, 0.024, s + 0.012, m.joints ?? c);
    for (const u of [-1, 1]) {
      f.box(h, t + 8e-3, n + u * (s / 2 - 0.25), r - 0.5, 0.012, 0.085, y), f.box(h + u * (r / 2 - 0.25), t + 8e-3, n, 0.085, 0.012, s - 0.5, y);
      for (const b of [-1, 1]) {
        const M = h + u * (r / 2 - 0.12), $ = n + b * (s / 2 - 0.12);
        e.box(M, p - 0.1, $, 0.33, o - 0.22, 0.33, d), e.box(M, p - 0.1, $, 0.36, o - 0.46, 0.22, c), f.box(M, t - 0.82, $, 0.085, 0.94, 0.365, y);
      }
      if (o > 4) {
        const b = h + u * (r / 2 - 0.78), M = n + u * s / 2;
        e.box(b, t - 1.04, M, 0.78, 0.9, 0.064, d);
        for (let $ = 0; $ < 5; $++) e.box(b, t - 0.73 - $ * 0.15, M + u * 0.046, 0.68, 0.057, 0.07, c);
        e.box(h + u * r / 2, p, n - 0.28 * s, 0.055, o - 0.82, 0.34, d), f.box(h + u * r / 2, p, n - 0.28 * s, 0.071, o * 0.52, 0.064, y);
      }
    }
  }
}
const le = { facades: [8619652, 6911354], pitch: 2.08 };
function fe(e, a, f, i = le, m = 0) {
  const x = new S(), h = new S(), n = 10398125, r = 6842727, s = (l, o) => {
    for (const t of [-1, 1]) for (const p of [-1, 1]) {
      const d = l.x + t * (l.w / 2 - (l.kind === "vault" ? 0.065 : 0.125)), c = l.z + p * l.d / 2;
      if (a.rod(new w.Vector3(d, o, c), new w.Vector3(d, o, c + p * 0.014), 0.051, n), a.rod(new w.Vector3(d, o, c), new w.Vector3(d, o, c + p * 0.018), 0.017, r), l.d < 0.44) continue;
      const y = l.x + t * l.w / 2;
      a.rod(new w.Vector3(y, o, c - p * 0.12), new w.Vector3(y + t * 0.014, o, c - p * 0.12), 0.05, n);
    }
  };
  for (const l of f) {
    const { x: o, z: t, w: p, d, top: c, kind: y } = l, g = m + c / 2;
    if (y === "tower" || y === "deck") ce(a, x, h, l, i, m);
    else if (y === "rail") {
      const u = H(l).map((b) => (a.cylinder(b.x, g, b.z, 0.038, c, n), a.cylinder(b.x, m + 0.07, b.z, 0.057, 0.14, r), a.cylinder(b.x, m + c - 0.041, b.z, 0.051, 0.095, n), new w.Vector3(b.x, m + c - 0.038, b.z)));
      a.rod(u[0], u[1], 0.037, n);
    } else if (y === "beam" || y === "post") {
      const u = y === "post", b = u ? c : Math.min(0.39, c);
      if (a.box(o, m + c - b / 2, t, p, b, d, 9855803), a.box(o, m + c - 0.013, t, p, 0.026, d, 12423008), !u) for (const M of [-1, 1]) a.box(o + M * p * 0.37, g, t, 0.26, c - 0.04, 0.33, 6898985), a.cylinder(o + M * p * 0.37, m + c, t, 0.03, 9e-3, r);
    } else if (y === "print") {
      x.box(o, g, t, p, c, d, 14670542);
      for (let u = 0.052; u < c - 0.04; u += 0.053) a.box(o, m + u, t, p + 4e-3, 8e-3, d + 4e-3, 12038826);
    } else if (y === "slope") x.add(C, o, g, t, p, c, d, 11643808);
    else {
      if (y === "vault") {
        for (const b of [-1, 1]) x.box(o + b * (p - 0.13) / 2, g, t, 0.13, c - 5e-3, d, 8947584);
        x.box(o, m + c - 0.13 / 2, t, p, 0.13, d, 8947584);
      } else x.box(o, g, t, p, c - 5e-3, d, 8947584);
      const u = Math.ceil(c / 1.26);
      for (let b = 0; b < u; b++) {
        const M = m + b * c / u;
        s(l, M + 0.12), s(l, M + c / u - 0.12), b && a.box(o, M, t, p + 9e-3, 0.019, d + 9e-3, 4933957);
      }
      for (const b of [-1, 1]) for (const M of [-1, 1]) a.box(o + b * (p / 2 - 0.024), g, t + M * (d / 2 - 0.024), 0.057, c - 0.025, 0.057, n);
      a.box(o, m + c - 0.029, t, p + 0.036, 0.052, d + 0.036, r), x.box(o, m + c - 9e-3, t, p - 0.064, 0.021, d - 0.064, 11184545);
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
function L(e, a, f, i) {
  return e === "oval" ? `<ellipse rx="${a}" ry="${f}" fill="${i}"/>` : `<rect x="${-a}" y="${-f}" width="${a * 2}" height="${f * 2}" rx=".45" fill="${i}"/>`;
}
function de(e) {
  const { pieces: a, factor: f = 1, zoom: i, grass: m, trees: x } = e, h = a.map((r) => ({ ...r, x: r.x / f, z: r.z / f, w: r.w / f, d: r.d / f, top: r.top / f })), n = (r, s, v = 0) => [160 + (r - s) * i, 96 + (r + s) * i * 0.47 - v * 10].map((l) => l.toFixed(1)).join(",");
  return `<svg viewBox="0 0 320 194" aria-hidden="true">
    <g transform="${`matrix(${i} ${i * 0.47} ${-i} ${i * 0.47} 160 96)`}">
      <rect x="-32" y="-32" width="64" height="64" fill="${m}"/>
      <path d="M-24 13H24 M-20 -17H22 M-19 -25V26" fill="none" stroke="#edd8ae" stroke-width="1.7" opacity=".8"/>
      ${e.decoration ?? ""}
      ${e.surface}
      ${h.map(({ x: r, z: s, w: v, d: l, top: o }) => `<rect x="${r - v / 2 + o * 0.56}" y="${s - l / 2}" width="${v}" height="${l}" fill="#352327" opacity=".24"/>`).join("")}
    </g>
    ${x.map(([r, s], v) => `<g transform="translate(${n(r, s)})">
        <ellipse rx="15" ry="5" cx="7" fill="#152b29" opacity=".28"/>
        <path d="M0 0V-22" stroke="#513d31" stroke-width="2.8"/>
        <ellipse cy="-23" rx="11" ry="${13 + v % 3 * 3}" fill="#294d36"/>
        <ellipse cx="-3" cy="-27" rx="9" ry="${11 + v % 3 * 3}" fill="${["#81a34d", "#b0b652", "#57804a"][v % 3]}"/>
      </g>`).join("")}
    ${[...h].sort((r, s) => r.x + r.z - s.x - s.z).map(({ kind: r, x: s, z: v, w: l, d: o, top: t, number: p }) => {
    const d = s - l / 2, c = v - o / 2, y = s + l / 2, g = v + o / 2;
    if (r === "rail") return `<polyline points="${n(d, c)} ${n(d, c, t)} ${n(y, g, t)} ${n(y, g)}" fill="none" stroke="#233742" stroke-width="2" stroke-linejoin="round"/>`;
    const u = r === "beam" || r === "post", b = (M, $) => `<polygon points="${M.join(" ")}" fill="${$}"/>`;
    return b([n(d, g), n(y, g), n(y, g, t), n(d, g, t)], u ? "#98613c" : "#b0b3ac") + b([n(y, c), n(y, g), n(y, g, t), n(y, c, t)], u ? "#674027" : "#707779") + b([n(d, c, t), n(y, c, t), n(y, g, t), n(d, g, t)], p ? "#d3fc51" : u ? "#fdc581" : "#fff4d9");
  }).join("")}
  </svg>`;
}
function he(e, { x: a, z: f, yaw: i, enemies: m }) {
  const { pieces: x, bounds: h, route: n, pads: r } = e, s = B(e.name), v = B(e.city), l = h.x + 4, o = h.z + 4;
  return `<div class="mapBody">
    <svg class="radar" viewBox="${-l} ${-o} ${l * 2} ${o * 2}" role="img" aria-label="${s}">
      <rect x="${-l}" y="${-o}" width="${l * 2}" height="${o * 2}" fill="#233e34"/>
      <rect x="${-h.x}" y="${-h.z}" width="${h.x * 2}" height="${h.z * 2}" stroke="#92af86" stroke-width=".15" fill="none"/>
      ${e.surface}
      ${x.map((t) => `<rect x="${t.x - t.w / 2}" y="${t.z - t.d / 2}" width="${t.w}" height="${t.d}" fill="${t.number ? "#d1f942" : t.kind === "tower" ? "#75bec7" : t.kind === "beam" || t.kind === "post" ? "#885333" : "#e3dfd3"}" stroke="#283339" stroke-width=".14"/>`).join("")}
      ${Q(n, r)}
      ${m.map((t) => `<circle cx="${t.x}" cy="${t.z}" r="1.12" fill="#ff674d" stroke="#351c21" stroke-width=".34"/>`).join("")}
      <g transform="translate(${a} ${f}) rotate(${-i * 180 / Math.PI}) scale(2.2)">
        <path d="M0 0 -4 -7Q0 -9 4 -7Z" fill="white" opacity=".28"/>
        <path d="M0 -1.7 1.22 1.12 0 .58 -1.22 1.12Z" fill="white" stroke="#10252e" stroke-width=".22"/>
      </g>
    </svg>
    <div class="mapKey riverKey"><small>${v}</small><h3>${s}</h3>
      <div><i class="you"></i>${z("You are here")}</div>
      <div><i class="bot"></i>${z("Bots")}</div>
      <div><i></i>${z("Main route")}</div>
      <div><i class="pad"></i>${z("Launch pad")}</div>
      <small>${z("Travel")}</small>
      ${e.spots.map((t, p) => U("visit-" + p, B(t), "row")).join("")}
    </div>
  </div>`;
}
function pe(e, a, f) {
  const i = a.shape === "oval", { halfWidth: m, halfDepth: x } = f, h = 2 * (m + 31), n = I(370), r = P(2048, (o) => {
    o.fillStyle = a.colors.lawn, o.fillRect(0, 0, 2048, 2048);
    for (let t = 0; t < 38e3; t++) o.fillStyle = t % 2 ? "#b8c85b24" : "#314b3020", o.beginPath(), o.arc(n() * 2048, n() * 2048, n() * 36, 0, Math.PI * 2), o.fill();
    o.translate(1024, 1024), o.scale(2048 / h, 2048 / h), o.beginPath(), i ? o.ellipse(0, 0, m + 5, x + 5, 0, 0, Math.PI * 2) : (o.moveTo(-h / 2, x + 5), o.bezierCurveTo(-15, x + 2, 0, x + 10, h / 2, x + 3)), o.lineWidth = 2.3, o.strokeStyle = "#b9ac8c", o.stroke(), o.beginPath(), i ? o.ellipse(0, 0, m, x, 0, 0, Math.PI * 2) : o.roundRect(-m, -x, m * 2, x * 2, 0.65), o.strokeStyle = a.colors.edge, o.lineWidth = 0.28, o.stroke(), o.fillStyle = a.colors.surface, o.fill();
    for (let t = 0; t < 14e4; t++) {
      const p = (n() - 0.5) * h, d = (n() - 0.5) * h;
      o.fillStyle = t % 2 ? "#1f1b1137" : "#fffad437", o.fillRect(p, d, n() * 0.13, n() * 0.068);
    }
  }), s = new w.MeshLambertMaterial({ map: r });
  s.onBeforeCompile = (o) => {
    o.fragmentShader = o.fragmentShader.replace("#include <map_fragment>", `
      #include <map_fragment>
      vec2 cell=floor(vMapUv*${(h * 78).toFixed(1)});
      float grain=fract(52.982*fract(dot(cell,vec2(.06711056,.00583715))));
      diffuseColor.rgb*=1.+(grain-.5)*.49*(1.-smoothstep(4.,22.,length(vViewPosition)));`);
  };
  const v = new w.Mesh(new w.PlaneGeometry(h, h), s), l = new w.Mesh(new w.PlaneGeometry(390, 390), new w.MeshLambertMaterial({ color: 7373642 }));
  v.rotation.x = l.rotation.x = -Math.PI / 2, l.position.y = -0.06, v.receiveShadow = l.receiveShadow = !0, e.add(v, l);
}
function me(e, a, f, i, m) {
  const x = f.shape === "oval", { halfWidth: h, halfDepth: n, bounds: r } = i, s = I(f.trees.seed), { tree: v, finish: l, trunks: o } = ee(e, a, m, s);
  for (let t = 0; t < 1150; t++) {
    const p = (s() * 2 - 1) * (r.x + 36), d = (s() * 2 - 1) * (r.z + 32);
    (x ? (p / (h + 8)) ** 2 + (d / (n + 8)) ** 2 < 1 : Math.abs(p) < h + 7 && Math.abs(d) < n + 7) || Math.abs(p) < 3 && d > 0 || f.trees.clearing?.(p, d) || o.some(([c, y]) => Math.hypot(c - p, y - d) < 7.3) || v(p, d, f.trees.height + s() * 8, s() < 0.18, 0, t % 9 === 1);
  }
  l();
  for (const t of [-1, 1]) {
    for (let c = -Math.ceil(r.x / 2); c <= Math.ceil(r.x / 2); c++) a.box(c * 2, 0.55, t * (r.z + 0.38), 0.1, 1.1, 0.1, 6968382), Math.abs(c) * 2 <= r.z && a.box(t * (r.x + 0.4), 0.55, c * 2, 0.1, 1.1, 0.1, 6968382);
    for (const c of [0.46, 0.96]) a.box(0, c, t * (r.z + 0.38), r.x * 2 + 1, 0.13, 0.09, 9729369), a.box(t * (r.x + 0.4), c, 0, 0.09, 0.13, r.z * 2 + 1, 9729369);
    const p = n + 3, d = t * 9;
    for (let c = -1; c <= 1; c++) a.box(d, 0.49, p + c * 0.17, 2.4, 0.086, 0.15, 9328953);
    for (const c of [-1, 1]) a.box(d + c * 0.91, 0.23, p, 0.09, 0.47, 0.46, 3360073);
    m.push({ x: d, z: p, bottom: 0, top: 0.53, w: 2.4, d: 0.49 });
  }
  f.scenery?.({ scene: e, batch: a, solids: m, rand: s, court: i });
}
function xe(e) {
  const a = e.scale ?? F, f = O(e.route, e.sideRuns, e.starter), i = e.size[0] * a, m = e.size[1] * a, [x, h] = e.trainingAt;
  return f.pieces.push(...e.training.map((n) => ({ ...n, x: n.x + x, z: n.z + h }))), { ...f, halfWidth: i, halfDepth: m, spawn: f.route[0].z + 6, bounds: { x: Math.ceil(i) + 10, z: Math.ceil(m) + 10 } };
}
const R = [z("Start"), z("West side"), z("East side")];
function ye(e) {
  const a = xe(e), { halfWidth: f, halfDepth: i } = a, m = e.scale ?? F;
  return { id: e.id, name: e.name, city: e.city, description: e.description, author: e.author, order: e.order, spots: R, court: a, bots: { zones: e.zones ?? [[-10, i - 6, 9], [12, i - 7, 9], [-f + 10, 0, 10], [f - 10, 0, 10], [-6, 8, 11], [8, -13, 10], [-16, -i + 8, 9], [17, -i + 8, 10]] }, walker: (x) => new E(a, x), build(x) {
    const { scene: h, time: n } = ne(a.bounds.x + 4), r = K(a), s = new S();
    pe(h, e, a), fe(h, s, a.pieces, e.towers), ie(h, n, a.route, a.pads), me(h, s, e, a, r), s.build(h);
    const v = new w.Group();
    return { scene: h, solids: r, render(l, o, t, p) {
      n.value = t, l.shadowMap.enabled = p > 0;
      try {
        x.render(h, o, t, v);
      } finally {
        l.shadowMap.enabled = !1;
      }
    } };
  }, preview: () => de({ pieces: a.pieces, factor: m, zoom: e.menuZoom ?? 6.25, grass: e.colors.menuGrass, surface: L(e.shape, f / m, i / m, e.colors.plan), trees: e.trees.menu }), minimap: (x) => he({ ...a, name: e.name, city: e.city, surface: L(e.shape, f, i, e.colors.plan), spots: R }, x) };
}
const be = Z;
async function ge(e) {
  N(e), await import("./CWmCQLdQ.js");
}
export {
  te as a,
  xe as b,
  he as c,
  ye as d,
  we as e,
  ve as f,
  F as g,
  fe as h,
  ee as i,
  de as j,
  ie as k,
  ge as l,
  q as m,
  L as n,
  ne as o,
  oe as p,
  Q as r,
  se as s,
  O as t,
  be as w
};
