import { c as Z, B as S, t as A, r as B, a as H, l as j, b as z, d as U, C as X, e as Y } from "./DyC3hRqK.js";
import * as y from "three";
const q = [], me = (e) => q.find((a) => a.id === e);
function E(e) {
  q.splice(0, q.length, ...Z(e));
}
const F = `uniform float time,waterline;\r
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
function ue(e) {
  return e;
}
const R = 5;
function V([e, a, p, s = 5.8, h = 5.8], m = !1) {
  return { x: e, z: a, top: p, w: s, d: h, bottom: m ? p - 0.64 : 0, kind: m ? "deck" : "tower" };
}
function K(e, a = [], p = "slope") {
  const s = [], h = [], m = e.map((r, i) => {
    const d = V(r);
    return d.number = i + 1, i === 0 && (d.kind = p), d;
  });
  s.push(...m);
  function f(r, i, d, w, l) {
    const o = [1.55, 3.7, 6, 8.2, 10.1, 12.5, 14.2, 16.4, 17.8, 16, 14, 11.8, 9.7, 7.2, 5, 3.1, 1.5], t = [];
    for (let c = 0; c < l; c++) {
      const n = Math.floor(c / 3), b = n % 2 ? 2 - c % 3 : c % 3, $ = o[Math.round(c * (o.length - 1) / (l - 1))], x = V([r + w * b * 8, i + d * n * 8, $, 5.6, 5.6]);
      if (t.push(x), s.push(x), c > 0 && c % 3 === 1 && $ >= 6) {
        const v = t[c - 1];
        s.push(V([(x.x + v.x) / 2, x.z, Math.min(x.top, v.top), 2.4, 2.25], !0));
      }
    }
    const u = t[3];
    h.push({ x: u.x + w * 7.7, z: u.z, y: 0, yaw: w * Math.PI / 2 });
  }
  for (const r of a) f(...r);
  return { pieces: s, route: m, pads: h };
}
function N(e, a) {
  return a.map((p) => `<g transform="translate(${p.x} ${p.z}) rotate(${-p.yaw * 180 / Math.PI})">
      <rect x="-2.3" y="-2.3" width="4.6" height="4.6" fill="#087990" stroke="#5bf9ff" stroke-width=".34"/>
      <path d="M-1.6 1.3 0 0 1.6 1.3 M-1.6 -.2 0 -1.5 1.6 -.2" fill="none" stroke="#adffff" stroke-width=".52"/>
    </g>`).join("");
}
function O() {
  const e = B(8123);
  return A(256, (a) => {
    for (let p = 0; p < 98; p++) {
      const s = e() * 6.28, h = Math.sqrt(e()) * 101, m = 128 + h * Math.sin(s), f = 128 + h * Math.cos(s);
      for (let r = 0; r < 52; r++) {
        const i = Math.round(145 + e() * 74 + (128 - f) * 0.37);
        a.fillStyle = "rgb(" + i + "," + i + "," + i + ")", a.beginPath(), a.ellipse(m + e() * 46 - 23, f + e() * 36 - 18, 1.3 + e() * 5, 1.1 + e() * 2, s + r, 0, Math.PI * 2), a.fill();
      }
    }
  });
}
function Q(e, a, p, s, h = () => 0) {
  const m = new S(), f = new y.PlaneGeometry(), r = [6521659, 9019190, 9742665, 4482864, 4284983, 11972937, 12416812, 5866801, 6458698], i = new y.MeshLambertMaterial({ map: O(), side: y.DoubleSide, alphaTest: 0.47 });
  i.onBeforeCompile = (l) => {
    l.vertexShader = l.vertexShader.replace("#include <defaultnormal_vertex>", "vec3 transformedNormal=mat3(viewMatrix)*vec3(0.,1.,0.);"), l.fragmentShader = l.fragmentShader.replace("#include <normal_fragment_begin>", `#include <normal_fragment_begin>
      normal *= faceDirection;`);
  };
  const d = [];
  function w(l, o, t, u, c = h(l, o), n = !1) {
    const b = n ? 13485747 : 6179122, $ = new y.Color(r[Math.floor(s() * r.length)]), x = t * (u ? 0.135 : 0.334), v = t * (n ? 0.013 : 0.03);
    if (d.push([l, o]), p.push({ x: l, z: o, bottom: c, top: c + t * 0.54, d: v * 1.72, w: v * 1.72 }), a.cylinder(l, c + t * 0.28, o, v, t * 0.56, b), n) for (let g = 0; g < 20; g++) a.cylinder(l, c + 0.12 + s() * t * 0.46, o, v + 3e-3, s() * 0.06 + 0.01, 6577746);
    for (let g = 0; g < 9; g++) {
      const M = g * 2.4, D = g === 8 ? 0 : x * (0.43 + 0.32 * s()), I = l + Math.sin(M) * D, G = o + Math.cos(M) * D, P = c + t * (g === 8 ? 0.98 : 0.52 + 0.37 * s());
      a.rod(new y.Vector3(l, c + t * (0.25 + 0.21 * s()), o), new y.Vector3(I, P, G), v * 0.35, b);
      const T = $.clone().multiplyScalar(0.77 + s() * 0.45 + (P - c) / t * 0.26);
      for (let _ = 0; _ < 4; _++) m.add(f, I, P, G, x * (1.12 + 0.55 * s()), u ? t * 0.46 : x * 1.53, 1, T, M + _ * 1.83, (s() - 0.5) * 1.44, 0.42 * s());
    }
  }
  return { tree: w, trunks: d, leaves: m, plane: f, finish: () => m.build(e, i) };
}
const J = `varying vec2 coord;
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
`, te = new y.PlaneGeometry(3.35, 3.35);
function oe(e, a, p, s, h = 0) {
  const m = new y.ShaderMaterial({ vertexShader: J, fragmentShader: ee, uniforms: { time: a } });
  for (const { x: f, y: r, z: i, yaw: d } of s) {
    const w = new y.Mesh(te, m);
    w.position.set(f, r + 0.018, i), w.rotation.set(-Math.PI / 2, d, 0, "YXZ"), e.add(w);
  }
}
const ae = `varying vec3 vDir;
void main(){
  vDir = position;
  gl_Position = projectionMatrix * viewMatrix * vec4(cameraPosition + position,1.0);
}
`;
function re(e) {
  const a = new y.Scene(), p = { value: 0 }, s = new y.DirectionalLight(16772296, 2.24);
  s.position.set(-88, 156, 52), s.castShadow = !0;
  const h = e > 100 ? 4096 : 2048;
  s.shadow.mapSize.set(h, h), Object.assign(s.shadow.camera, { left: -e, right: e, top: e, bottom: -e, near: 1, far: 420 }), s.shadow.camera.updateProjectionMatrix(), s.shadow.bias = -16e-5, s.shadow.normalBias = e > 100 ? 0.071 : 0.022, s.shadow.autoUpdate = !1, s.shadow.needsUpdate = !0, a.fog = new y.FogExp2(13033196, 63e-4), a.add(s, new y.HemisphereLight(15004671, 14007955, 1.63));
  const m = new y.Mesh(new y.SphereGeometry(343, 48, 32), new y.ShaderMaterial({ uniforms: { time: p }, vertexShader: ae, side: y.BackSide, depthWrite: !1, fragmentShader: F + `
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
  return m.frustumCulled = !1, a.add(m), { scene: a, time: p };
}
const C = new y.BoxGeometry(), k = C.getAttribute("position");
for (let e = 0; e < k.count; e++) k.getY(e) < 0 && k.setX(e, k.getX(e) * 1.32);
C.computeVertexNormals();
function ie(e, a, p, s, h, m) {
  const { x: f, z: r, w: i, d, top: w, bottom: l } = s, o = w - l, t = m + w, u = t - o / 2, c = 2701120, n = 5464683, b = 7398120, $ = h.facades[Math.floor(f + r) & 1];
  if (a.box(f, u, r, i, o, d, s.kind === "deck" ? c : $), e.box(f, t - 0.18, r, i + 0.07, 0.32, d + 0.07, c), e.box(f, t - 0.045, r, i + 0.13, 0.082, d + 0.13, n), p.box(f, t - 0.13, r, i + 0.09, 0.088, d + 0.09, b), s.kind !== "deck") {
    for (let x = 0.28; x < o - 0.43; x += h.pitch) e.box(f, m + x, r, i + 0.012, 0.024, d + 0.012, h.joints ?? n);
    for (const x of [-1, 1]) {
      p.box(f, t + 8e-3, r + x * (d / 2 - 0.25), i - 0.5, 0.012, 0.085, b), p.box(f + x * (i / 2 - 0.25), t + 8e-3, r, 0.085, 0.012, d - 0.5, b);
      for (const v of [-1, 1]) {
        const g = f + x * (i / 2 - 0.12), M = r + v * (d / 2 - 0.12);
        e.box(g, u - 0.1, M, 0.33, o - 0.22, 0.33, c), e.box(g, u - 0.1, M, 0.36, o - 0.46, 0.22, n), p.box(g, t - 0.82, M, 0.085, 0.94, 0.365, b);
      }
      if (o > 4) {
        const v = f + x * (i / 2 - 0.78), g = r + x * d / 2;
        e.box(v, t - 1.04, g, 0.78, 0.9, 0.064, c);
        for (let M = 0; M < 5; M++) e.box(v, t - 0.73 - M * 0.15, g + x * 0.046, 0.68, 0.057, 0.07, n);
        e.box(f + x * i / 2, u, r - 0.28 * d, 0.055, o - 0.82, 0.34, c), p.box(f + x * i / 2, u, r - 0.28 * d, 0.071, o * 0.52, 0.064, b);
      }
    }
  }
}
const se = { facades: [8619652, 6911354], pitch: 2.08 };
function ne(e, a, p, s = se, h = 0) {
  const m = new S(), f = new S(), r = 10398125, i = 6842727, d = (l, o) => {
    for (const t of [-1, 1]) for (const u of [-1, 1]) {
      const c = l.x + t * (l.w / 2 - (l.kind === "vault" ? 0.065 : 0.125)), n = l.z + u * l.d / 2;
      if (a.rod(new y.Vector3(c, o, n), new y.Vector3(c, o, n + u * 0.014), 0.051, r), a.rod(new y.Vector3(c, o, n), new y.Vector3(c, o, n + u * 0.018), 0.017, i), l.d < 0.44) continue;
      const b = l.x + t * l.w / 2;
      a.rod(new y.Vector3(b, o, n - u * 0.12), new y.Vector3(b + t * 0.014, o, n - u * 0.12), 0.05, r);
    }
  };
  for (const l of p) {
    const { x: o, z: t, w: u, d: c, top: n, kind: b } = l, $ = h + n / 2;
    if (b === "tower" || b === "deck") ie(a, m, f, l, s, h);
    else if (b === "rail") {
      const x = H(l).map((v) => (a.cylinder(v.x, $, v.z, 0.038, n, r), a.cylinder(v.x, h + 0.07, v.z, 0.057, 0.14, i), a.cylinder(v.x, h + n - 0.041, v.z, 0.051, 0.095, r), new y.Vector3(v.x, h + n - 0.038, v.z)));
      a.rod(x[0], x[1], 0.037, r);
    } else if (b === "beam" || b === "post") {
      const x = b === "post", v = x ? n : Math.min(0.39, n);
      if (a.box(o, h + n - v / 2, t, u, v, c, 9855803), a.box(o, h + n - 0.013, t, u, 0.026, c, 12423008), !x) for (const g of [-1, 1]) a.box(o + g * u * 0.37, $, t, 0.26, n - 0.04, 0.33, 6898985), a.cylinder(o + g * u * 0.37, h + n, t, 0.03, 9e-3, i);
    } else if (b === "print") {
      m.box(o, $, t, u, n, c, 14670542);
      for (let x = 0.052; x < n - 0.04; x += 0.053) a.box(o, h + x, t, u + 4e-3, 8e-3, c + 4e-3, 12038826);
    } else if (b === "slope") m.add(C, o, $, t, u, n, c, 11643808);
    else {
      if (b === "vault") {
        for (const v of [-1, 1]) m.box(o + v * (u - 0.13) / 2, $, t, 0.13, n - 5e-3, c, 8947584);
        m.box(o, h + n - 0.13 / 2, t, u, 0.13, c, 8947584);
      } else m.box(o, $, t, u, n - 5e-3, c, 8947584);
      const x = Math.ceil(n / 1.26);
      for (let v = 0; v < x; v++) {
        const g = h + v * n / x;
        d(l, g + 0.12), d(l, g + n / x - 0.12), v && a.box(o, g, t, u + 9e-3, 0.019, c + 9e-3, 4933957);
      }
      for (const v of [-1, 1]) for (const g of [-1, 1]) a.box(o + v * (u / 2 - 0.024), $, t + g * (c / 2 - 0.024), 0.057, n - 0.025, 0.057, r);
      a.box(o, h + n - 0.029, t, u + 0.036, 0.052, c + 0.036, i), m.box(o, h + n - 9e-3, t, u - 0.064, 0.021, c - 0.064, 11184545);
    }
  }
  const w = new y.MeshLambertMaterial();
  w.onBeforeCompile = (l) => {
    l.vertexShader = `varying vec3 surface;
` + l.vertexShader.replace("#include <begin_vertex>", `#include <begin_vertex>
 surface=(instanceMatrix*vec4(position,1.)).xyz;`), l.fragmentShader = `varying vec3 surface;
` + l.fragmentShader.replace("#include <color_fragment>", `
      #include <color_fragment>
      vec3 cell=floor(surface*190.);
      float fleck=fract(52.982*fract(dot(cell,vec3(.06711056,.00583715,.023835))));
      diffuseColor.rgb*=1.+(fleck-.5)*.49*(1.-smoothstep(2.,11.,distance(cameraPosition,surface)));`);
  }, m.build(e, w), f.build(e, new y.MeshBasicMaterial(), !1);
}
function W(e, a, p, s) {
  return e === "oval" ? `<ellipse rx="${a}" ry="${p}" fill="${s}"/>` : `<rect x="${-a}" y="${-p}" width="${a * 2}" height="${p * 2}" rx=".45" fill="${s}"/>`;
}
function ce(e) {
  const { pieces: a, factor: p = 1, zoom: s, grass: h, trees: m } = e, f = a.map((i) => ({ ...i, x: i.x / p, z: i.z / p, w: i.w / p, d: i.d / p, top: i.top / p })), r = (i, d, w = 0) => [160 + (i - d) * s, 96 + (i + d) * s * 0.47 - w * 10].map((l) => l.toFixed(1)).join(",");
  return `<svg viewBox="0 0 320 194" aria-hidden="true">
    <g transform="${`matrix(${s} ${s * 0.47} ${-s} ${s * 0.47} 160 96)`}">
      <rect x="-32" y="-32" width="64" height="64" fill="${h}"/>
      <path d="M-24 13H24 M-20 -17H22 M-19 -25V26" fill="none" stroke="#edd8ae" stroke-width="1.7" opacity=".8"/>
      ${e.decoration ?? ""}
      ${e.surface}
      ${f.map(({ x: i, z: d, w, d: l, top: o }) => `<rect x="${i - w / 2 + o * 0.56}" y="${d - l / 2}" width="${w}" height="${l}" fill="#352327" opacity=".24"/>`).join("")}
    </g>
    ${m.map(([i, d], w) => `<g transform="translate(${r(i, d)})">
        <ellipse rx="15" ry="5" cx="7" fill="#152b29" opacity=".28"/>
        <path d="M0 0V-22" stroke="#513d31" stroke-width="2.8"/>
        <ellipse cy="-23" rx="11" ry="${13 + w % 3 * 3}" fill="#294d36"/>
        <ellipse cx="-3" cy="-27" rx="9" ry="${11 + w % 3 * 3}" fill="${["#81a34d", "#b0b652", "#57804a"][w % 3]}"/>
      </g>`).join("")}
    ${[...f].sort((i, d) => i.x + i.z - d.x - d.z).map(({ kind: i, x: d, z: w, w: l, d: o, top: t, number: u }) => {
    const c = d - l / 2, n = w - o / 2, b = d + l / 2, $ = w + o / 2;
    if (i === "rail") return `<polyline points="${r(c, n)} ${r(c, n, t)} ${r(b, $, t)} ${r(b, $)}" fill="none" stroke="#233742" stroke-width="2" stroke-linejoin="round"/>`;
    const x = i === "beam" || i === "post", v = (g, M) => `<polygon points="${g.join(" ")}" fill="${M}"/>`;
    return v([r(c, $), r(b, $), r(b, $, t), r(c, $, t)], x ? "#98613c" : "#b0b3ac") + v([r(b, n), r(b, $), r(b, $, t), r(b, n, t)], x ? "#674027" : "#707779") + v([r(c, n, t), r(b, n, t), r(b, $, t), r(c, $, t)], u ? "#d3fc51" : x ? "#fdc581" : "#fff4d9");
  }).join("")}
  </svg>`;
}
function le(e, { x: a, z: p, yaw: s, enemies: h }) {
  const { pieces: m, bounds: f, route: r, pads: i } = e, d = j(e.name), w = j(e.city), l = f.x + 4, o = f.z + 4;
  return `<div class="mapBody">
    <svg class="radar" viewBox="${-l} ${-o} ${l * 2} ${o * 2}" role="img" aria-label="${d}">
      <rect x="${-l}" y="${-o}" width="${l * 2}" height="${o * 2}" fill="#233e34"/>
      <rect x="${-f.x}" y="${-f.z}" width="${f.x * 2}" height="${f.z * 2}" stroke="#92af86" stroke-width=".15" fill="none"/>
      ${e.surface}
      ${m.map((t) => `<rect x="${t.x - t.w / 2}" y="${t.z - t.d / 2}" width="${t.w}" height="${t.d}" fill="${t.kind === "tower" ? "#75bec7" : t.kind === "beam" || t.kind === "post" ? "#885333" : "#e3dfd3"}" stroke="#283339" stroke-width=".14"/>`).join("")}
      ${N(r, i)}
      ${h.map((t) => `<circle cx="${t.x}" cy="${t.z}" r="1.12" fill="#ff674d" stroke="#351c21" stroke-width=".34"/>`).join("")}
      <g transform="translate(${a} ${p}) rotate(${-s * 180 / Math.PI}) scale(2.2)">
        <path d="M0 0 -4 -7Q0 -9 4 -7Z" fill="white" opacity=".28"/>
        <path d="M0 -1.7 1.22 1.12 0 .58 -1.22 1.12Z" fill="white" stroke="#10252e" stroke-width=".22"/>
      </g>
    </svg>
    <div class="mapKey riverKey"><small>${w}</small><h3>${d}</h3>
      <div><i class="you"></i>${z("You are here")}</div>
      <div><i class="bot"></i>${z("Bots")}</div>
      <div><i class="pad"></i>${z("Launch pad")}</div>
      <small>${z("Travel")}</small>
      ${e.spots.map((t, u) => U("visit-" + u, j(t), "row")).join("")}
    </div>
  </div>`;
}
function fe(e, a, p) {
  const s = a.shape === "oval", { halfWidth: h, halfDepth: m } = p, f = 2 * (h + 31), r = B(370), i = A(2048, (o) => {
    o.fillStyle = a.colors.lawn, o.fillRect(0, 0, 2048, 2048);
    for (let t = 0; t < 38e3; t++) o.fillStyle = t % 2 ? "#b8c85b24" : "#314b3020", o.beginPath(), o.arc(r() * 2048, r() * 2048, r() * 36, 0, Math.PI * 2), o.fill();
    o.translate(1024, 1024), o.scale(2048 / f, 2048 / f), o.beginPath(), s ? o.ellipse(0, 0, h + 5, m + 5, 0, 0, Math.PI * 2) : (o.moveTo(-f / 2, m + 5), o.bezierCurveTo(-15, m + 2, 0, m + 10, f / 2, m + 3)), o.lineWidth = 2.3, o.strokeStyle = "#b9ac8c", o.stroke(), o.beginPath(), s ? o.ellipse(0, 0, h, m, 0, 0, Math.PI * 2) : o.roundRect(-h, -m, h * 2, m * 2, 0.65), o.strokeStyle = a.colors.edge, o.lineWidth = 0.28, o.stroke(), o.fillStyle = a.colors.surface, o.fill();
    for (let t = 0; t < 14e4; t++) {
      const u = (r() - 0.5) * f, c = (r() - 0.5) * f;
      o.fillStyle = t % 2 ? "#1f1b1137" : "#fffad437", o.fillRect(u, c, r() * 0.13, r() * 0.068);
    }
  }), d = new y.MeshLambertMaterial({ map: i });
  d.onBeforeCompile = (o) => {
    o.fragmentShader = o.fragmentShader.replace("#include <map_fragment>", `
      #include <map_fragment>
      vec2 cell=floor(vMapUv*${(f * 78).toFixed(1)});
      float grain=fract(52.982*fract(dot(cell,vec2(.06711056,.00583715))));
      diffuseColor.rgb*=1.+(grain-.5)*.49*(1.-smoothstep(4.,22.,length(vViewPosition)));`);
  };
  const w = new y.Mesh(new y.PlaneGeometry(f, f), d), l = new y.Mesh(new y.PlaneGeometry(390, 390), new y.MeshLambertMaterial({ color: 7373642 }));
  w.rotation.x = l.rotation.x = -Math.PI / 2, l.position.y = -0.06, w.receiveShadow = l.receiveShadow = !0, e.add(w, l);
}
function de(e, a, p, s, h) {
  const m = p.shape === "oval", { halfWidth: f, halfDepth: r, bounds: i } = s, d = B(p.trees.seed), { tree: w, finish: l, trunks: o } = Q(e, a, h, d);
  for (let t = 0; t < 1150; t++) {
    const u = (d() * 2 - 1) * (i.x + 36), c = (d() * 2 - 1) * (i.z + 32);
    (m ? (u / (f + 8)) ** 2 + (c / (r + 8)) ** 2 < 1 : Math.abs(u) < f + 7 && Math.abs(c) < r + 7) || Math.abs(u) < 3 && c > 0 || p.trees.clearing?.(u, c) || o.some(([n, b]) => Math.hypot(n - u, b - c) < 7.3) || w(u, c, p.trees.height + d() * 8, d() < 0.18, 0, t % 9 === 1);
  }
  l();
  for (const t of [-1, 1]) {
    for (let n = -Math.ceil(i.x / 2); n <= Math.ceil(i.x / 2); n++) a.box(n * 2, 0.55, t * (i.z + 0.38), 0.1, 1.1, 0.1, 6968382), Math.abs(n) * 2 <= i.z && a.box(t * (i.x + 0.4), 0.55, n * 2, 0.1, 1.1, 0.1, 6968382);
    for (const n of [0.46, 0.96]) a.box(0, n, t * (i.z + 0.38), i.x * 2 + 1, 0.13, 0.09, 9729369), a.box(t * (i.x + 0.4), n, 0, 0.09, 0.13, i.z * 2 + 1, 9729369);
    const u = r + 3, c = t * 9;
    for (let n = -1; n <= 1; n++) a.box(c, 0.49, u + n * 0.17, 2.4, 0.086, 0.15, 9328953);
    for (const n of [-1, 1]) a.box(c + n * 0.91, 0.23, u, 0.09, 0.47, 0.46, 3360073);
    h.push({ x: c, z: u, bottom: 0, top: 0.53, w: 2.4, d: 0.49 });
  }
  p.scenery?.({ scene: e, batch: a, solids: h, rand: d, court: s });
}
function pe(e) {
  const a = e.scale ?? R, p = K(e.route, e.sideRuns, e.starter), s = e.size[0] * a, h = e.size[1] * a, [m, f] = e.trainingAt;
  return p.pieces.push(...e.training.map((r) => ({ ...r, x: r.x + m, z: r.z + f }))), { ...p, halfWidth: s, halfDepth: h, spawn: p.route[0].z + 6, bounds: { x: Math.ceil(s) + 10, z: Math.ceil(h) + 10 } };
}
const L = [z("Start"), z("West side"), z("East side")];
function xe(e) {
  const a = pe(e), { halfWidth: p, halfDepth: s } = a, h = e.scale ?? R;
  return { id: e.id, name: e.name, city: e.city, description: e.description, author: e.author, order: e.order, spots: L, court: a, bots: { zones: e.zones ?? [[-10, s - 6, 9], [12, s - 7, 9], [-p + 10, 0, 10], [p - 10, 0, 10], [-6, 8, 11], [8, -13, 10], [-16, -s + 8, 9], [17, -s + 8, 10]] }, walker: (m) => new X(a, m), build(m) {
    const { scene: f, time: r } = re(a.bounds.x + 4), i = Y(a), d = new S();
    fe(f, e, a), ne(f, d, a.pieces, e.towers), oe(f, r, a.route, a.pads), de(f, d, e, a, i), d.build(f);
    const w = new y.Group();
    return { scene: f, solids: i, render(l, o, t, u) {
      r.value = t, l.shadowMap.enabled = u > 0;
      try {
        m.render(f, o, t, w);
      } finally {
        l.shadowMap.enabled = !1;
      }
    } };
  }, preview: () => ce({ pieces: a.pieces, factor: h, zoom: e.menuZoom ?? 6.25, grass: e.colors.menuGrass, surface: W(e.shape, p / h, s / h, e.colors.plan), trees: e.trees.menu }), minimap: (m) => le({ ...a, name: e.name, city: e.city, surface: W(e.shape, p, s, e.colors.plan), spots: L }, m) };
}
const ve = F;
async function we(e) {
  E(e), await import("./CYeEP6gV.js");
}
export {
  J as a,
  pe as b,
  le as c,
  xe as d,
  ue as e,
  me as f,
  R as g,
  ne as h,
  Q as i,
  ce as j,
  oe as k,
  we as l,
  q as m,
  W as n,
  re as o,
  ee as p,
  N as r,
  ae as s,
  K as t,
  ve as w
};
