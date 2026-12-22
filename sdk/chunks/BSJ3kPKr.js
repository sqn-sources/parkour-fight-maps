import { o as hs, q as K, u as Da, b as c, d as U, w as me, x as xo, y as Ss, z as $a, A as ae, D as Xi, E as Cn, F as Ws, G as Vt, H as Dn, I as Lo, J as Pa, K as qe, L as zi, N as Fe, O as ai, P as Yt, Q as at, R as St, S as kt, T as Rt, U as Ge, V as pt, W as je, X as Ta, Y as At, Z as wo, _ as Ft, $ as Ai, a0 as Xs, s as Bi, a1 as di, a2 as Es, a3 as ko, a4 as $n, a5 as ds, a6 as Xe, a7 as Li, a8 as It, h as us, a9 as Ke, aa as Ze, ab as Ht, ac as is, n as Js, k as jo, M as Ro, ad as Fo, t as za, ae as Aa, af as qo, ag as Io, ah as Ba, ai as La, aj as ja, ak as Di, al as ss, am as _o, an as Bs, g as Ra, l as Ls, ao as $i, ap as Cs, aq as Pn, ar as Fa, as as qa, at as Ia, au as Tn, av as _a, aw as Ut, ax as Na, ay as Ga, az as Oa, aA as ji, m as Va, aB as Ha, aC as Ua, aD as Wa, aE as zn, aF as Ri, aG as Xa, aH as An, aI as No, aJ as Bn, aK as Ln, aL as Go, aM as Zs, aN as jn, aO as Ja, aP as Rn, aQ as Za, aR as Ya, i as Ka, aS as Qa, aT as er, aU as tr, aV as ir } from "./BrnRnIvy.js";
import * as d from "three";
import { RoomEnvironment as sr } from "three/addons/environments/RoomEnvironment.js";
import { mergeGeometries as Et } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { RoundedBoxGeometry as oi } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { OrbitControls as or } from "three/addons/controls/OrbitControls.js";
import { p as nr, g as ar } from "./C7Cticai.js";
import { s as rr, p as lr, a as cr, f as hr, m as dr } from "./IX2gDq7t.js";
const mt = 100, Vi = 10, Ie = (t) => 1 + Math.floor(t / mt), Fi = (t) => t % mt;
function ur(t, e) {
  return typeof t == "number" && Number.isSafeInteger(t) && t >= 0 ? t : Number.isSafeInteger(e) && e > 0 ? e * Vi : 0;
}
const pr = (t, e) => Math.max(0, (e - 1) * mt - t), mr = ['<path d="M4 4h16v16H4zm24 0h16v16H28zM4 28h16v16H4zm24 0h16v16H28z"/>', '<circle cx="24" cy="24" r="10"/><path d="M24 2v8m0 28v8M2 24h8m28 0h8M8 8l6 6m20 20 6 6M8 40l6-6m20-20 6-6"/>', '<path d="M6 9v9q0 12 18 12t18-12V9M24 4v40M3 14l3-6 4 6m10-4 4-7 4 7m10 4 4-6 3 6M17 37l7 6 7-6"/>', '<path d="m24 3 4 16 15 5-15 4-4 17-4-17-15-4 15-5z"/><circle cx="24" cy="24" r="15"/>', '<path stroke-width="5" d="m5 10 13 14L5 38m12-28 13 14-13 14m12-28 13 14-13 14"/>', '<path d="M24 41Q5 26 24 4q19 22 0 37Zm0 0Q5 42 3 15q12 4 12 10m9 16q19 1 21-26-12 4-12 10"/>', '<path d="M24 2v44M5 13l38 22M5 35l38-22M17 6l7 7 7-7M17 42l7-7 7 7M7 21l8-2-2-8m28 16-8 2 2 8M7 27l8 2-2 8m28-16-8-2 2-8"/>', '<path d="M3 24h8l5-16 7 32 7-28 6 24 4-12h5"/>', '<path d="m3 38 14-25 5 10L32 6l14 32zM12 23l7-2 3 4m3-7 5 2 5-5"/>', '<path d="m8 14 17-9 13 6 6 15-9 13-21 4L4 29Zm7 4 9-6 10 5 3 11-9 8-11-3-7-8zm4 5 6-4 5 5-4 6-6-2z"/>', '<circle cx="24" cy="24" r="20"/><path d="m16 6 4 14 10 6-5 5 5 11M20 20l-7 8-9 1m26-3 5-11h7"/>', '<path d="M4 27a20 20 0 0 1 40 0ZM6 32h36M11 37h26M16 42h16M8 16h32M6 22h36"/>', '<circle cx="24" cy="24" r="14"/><ellipse cx="24" cy="24" rx="24" ry="6" transform="rotate(-32 24 24)"/><path d="M7 4v8M3 8h8"/>', '<path d="m24 3 18 10v22L24 45 6 35V13Zm0 42V24L6 13m18 11 18-11m-26 5 17-10"/>', '<path stroke-width="3" d="m27 3-18 25h13l-3 17 20-26H26z"/>', '<path d="M2 29Q22 25 25 5q12 16-5 25 15 4 21-9M4 37q6 5 13 0t14 0 13 0"/>', '<path d="M24 3 2 42h44ZM24 3v26m-22 13 22-13 22 13M12 24h24"/>', '<path d="M22 39 5 23 2 9l21 8M26 39l17-16 3-14-21 8M5 18l13 6m25-6-13 6M24 20v22"/><ellipse cx="24" cy="8" rx="9" ry="3"/>', '<path d="M5 3q0 11 13 13h12Q43 14 43 3q7 12-5 20l-3 13-11 9-11-9-3-13Q-2 15 5 3ZM14 24l6 4m14-4-6 4M20 38l4-4 4 4"/>', '<path d="M24 2C21 10 8 20 8 29a16 16 0 0 0 32 0C40 20 27 10 24 2ZM8 30q6-7 16 0t16 0M15 31q0 5 6 7"/>', '<path d="M21 45C3 41 2 25 14 14q-1 8 6 9Q30 11 22 2q17 8 13 24l5-8q9 22-12 27 8-7-3-16-9 10-4 16Z"/>', '<path d="M4 17h21a7 7 0 1 0-7-7M1 24h38a6 6 0 1 0-6-6M6 31h22a6 6 0 1 1-6 6"/>'], js = (t) => "#" + t.toString(16).padStart(6, "0");
function Ys(t) {
  return `<svg viewBox="0 0 48 48" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round">${mr[t]}</svg>`;
}
const ni = hs.map((t, e) => {
  const i = K.map((a, r) => r).filter((a) => K[a].price && !K[a].blade && (!e || K[a].series === e)), s = K[i[i.length - 1]], o = e ? i.map((a) => `<i style="--swatch:${js(K[a].trim)}"></i>`).join("") : "", n = "--glow:" + js(e ? s.trim : 12582708) + ";--base:" + js(e ? s.paint : 596003);
  return { name: t, items: i, swatches: o, style: n, summary: Da[e].split(" — ")[1] ?? "" };
});
function fr(t) {
  return `<div class="galleryHeader"><div><h3>${c("Collections")}</h3><span>${c("5 skins per set · Pick a skin to see its exact bonus")}</span></div>${U("collection-0", c("All skins") + " · " + ni[0].items.length + me("arrow"), "row")}</div>
    <div class="collectionGrid">${ni.map((e, i) => ({ ...e, i })).sort((e, i) => +(i.i >= 17) - +(e.i >= 17)).map(({ name: e, items: i, style: s, swatches: o, summary: n, i: a }) => a ? `<button style="${s}" data-action="collection-${a}" title="${e} · ${n}" aria-label="${e} · ${n}">
        <div class="seal">${Ys(a)}</div><div class="identity"><small>${a >= 17 ? "ANIMATED" : String(a).padStart(2, "0")} &nbsp; / &nbsp; ${c("{owned} of {count}", { owned: i.filter(t).length, count: i.length })}</small><b>${e}</b>
        <span>${n.split(" · ")[0]}</span><em>${n.split(" · ")[1]}</em><em>${n.split(" · ").slice(2).join(" · ")}</em></div><div class="chips">${o}</div>
      </button>` : "").join("")}</div>`;
}
function vr(t, e) {
  const i = ni[t];
  return `<div class="setHeader" style="${i.style}">
    ${U("collections", Ys(0) + c("Collections"), "row")}
    <div class="setTitle">${t ? Ys(t) : ""}<div><b>${i.name} <small>${c("{owned} / {count} owned", { owned: i.items.filter(e).length, count: i.items.length })}</small></b><span>${i.summary}</span></div></div>
    <div class="changeSet">${U("collection-" + (t - 1 + ni.length) % ni.length, me("arrow"), "row", c("Previous collection"))}${U("collection-" + (t + 1) % ni.length, me("arrow"), "row", c("Next collection"))}</div>
  </div>`;
}
function gr(t, e) {
  const i = xo(t, Ss(t.gun)), s = Ie(e) < Vt;
  return `<div class="opticTools">
    ${U("reticle", (i ? Cn(i) : me("practice")) + c("Crosshair") + " <em>" + (i ? Ws[i.shape] : c("Iron sights")) + "</em>" + me("edit"), "row")}
    <button class="row${t.laser ? " lit" : ""}" data-action="laser" ${s ? 'disabled title="' + pr(e, Vt) + ' XP"' : 'aria-pressed="' + !!t.laser + '"'}>${s ? me("lock") : "<i></i>"}${c("Laser")} <em>${s ? "LV " + Vt : t.laser ? c("ON") : c("OFF")}</em></button>
  </div>`;
}
function br(t, e, i) {
  const s = document.createElement("dialog"), o = { ...xo(e, Ss(e.gun)) ?? { ...$a, shape: 1 } }, n = ["shape", "ink", "size"], a = (h, u) => `<div class="choice ${h}Keys">${u.map((m, f) => `<button data-key="${h}" data-index="${f}" aria-label="${m}" title="${m}">${h === "ink" ? '<i style="background:' + Xi[f][1] + '"></i>' : (h === "shape" ? Cn({ ...o, shape: f }) : "") + m}</button>`).join("")}</div>`;
  s.className = "sightLab", s.setAttribute("aria-label", c("Crosshair")), s.innerHTML = `<div class="panelHead"><div><small>${ae[e.gun].name} &nbsp; / &nbsp; ${c("{zoom}× optic", { zoom: e.scope })}</small><h2>${c("Crosshair")}</h2></div>
    <button class="tool" aria-label="${c("Cancel")}">${me("close")}</button></div>
    <div class="sightWorkspace">
      <div class="scopeTest"><div class="sightWindow"><svg viewBox="-200 -200 400 400" aria-hidden="true"></svg></div>
        <small aria-live="polite"></small></div>
      <div class="sightSetup"><label>${c("Shape")}</label>${a("shape", Ws)}
        <label>${c("Color")}</label>${a("ink", Xi.map((h) => h[0]))}
        <label>${c("Size")}</label>${a("size", Lo)}
        <div class="sightActions"><button class="row">${c("Reset")}</button><button class="solid">${c("Apply")} · ${e.scope}×</button></div>
      </div>
    </div>`;
  const r = () => {
    s.querySelector(".sightWindow svg").innerHTML = Dn(o, e.scope === 1), s.querySelector(".scopeTest small").textContent = Ws[o.shape] + "  /  " + Xi[o.ink][0] + "  /  " + Lo[o.size];
    for (const h of n) s.querySelectorAll('[data-key="' + h + '"]').forEach((u, m) => {
      const f = o[h] === m;
      u.classList.toggle("chosen", f), u.setAttribute("aria-pressed", String(f)), h === "shape" && u.querySelector("g").setAttribute("color", Xi[o.ink][1]);
    });
  };
  s.querySelectorAll("[data-key]").forEach((h) => {
    h.onclick = () => {
      o[h.dataset.key] = Number(h.dataset.index), r();
    };
  });
  const l = (h) => {
    const u = { ...e.sights };
    h ? delete u[e.scope] : u[e.scope] = o, e.sights = u, s.close(), i();
  };
  s.querySelector(".tool").onclick = () => s.close(), s.querySelector(".row").onclick = () => l(!0), s.querySelector(".solid").onclick = () => l(!1), s.onclose = () => s.remove(), t.append(s), r(), s.showModal();
}
function yr(t, e, i = e + 1) {
  const s = Oo(t), o = [2, 10, 20, 30, 40, 50, 60, 70, 80, 90, 100];
  if (e >= 100) {
    const n = Math.floor(e / 10) * 10 + 10, a = Math.min(n, Math.max(101, i)), r = Math.max(101, Math.min(Math.ceil(n / 100) * 100 - 299, Math.floor((a - 1) / 100) * 100 - 99)), l = Math.min(n, r + 299);
    for (let h = r; h <= l; h += 100) s.push(...Oo(t, h).filter((u) => u.level <= l));
    r > 101 && o.push(r - 1);
    for (let h = r + 9; h <= l; h += 10) o.push(h);
    l < n && o.push(l + 10, ...l + 10 < n ? [n] : []);
  }
  return { track: s, jumps: o };
}
function Oo(t, e = 2) {
  const i = Math.floor((Math.max(2, e) - 1) / 100) * 100, s = Math.max(2, i + 1);
  return Array.from({ length: i + 101 - s }, (o, n) => {
    const a = s + n, r = Pa.find((v) => v.level + t - 1 === a), l = qe.findIndex((v, p) => v === a && !zi.has(p)), h = Fe.findIndex((v) => v.level === a && v.price === 0), u = r?.skin ?? 0, m = a === Vt, f = ai + (r?.coins ?? 0), w = [...Yt.filter((v) => v.level === a).map((v) => v.name), ...at.filter((v) => v.level === a).map((v) => v.name + " frame"), ...Object.entries(St).filter(([, v]) => v === a).map(([v]) => v + "× optic")], y = m ? "Laser" : h >= 0 ? Fe[h].name : l >= 0 ? ae[l].name : u ? K[u].name : w[0] ?? "+" + f + " coins", x = [m ? "Laser" : "", h >= 0 ? Fe[h].name : "", l >= 0 ? ae[l].name : "", u ? K[u].name : "", ...w, "+" + f + " coins"].filter(Boolean);
    return { level: a, gun: l, avatar: h, skin: u, coins: f, laser: m, title: y, rewards: x };
  });
}
function Fn(t) {
  if (t.index) return t;
  const e = t.attributes.position.count, i = e > 65535 ? new Uint32Array(e) : new Uint16Array(e);
  for (let s = 0; s < e; s++) i[s] = s;
  return t.setIndex(new d.BufferAttribute(i, 1));
}
function xr(t, e, i, s, o) {
  const n = e.variant ?? 0, a = e.series, r = Math.min(0.48, o - s - 0.032), l = o - 0.013, h = i * 0.5, { paint: u, trim: m } = e;
  for (const f of [-1, 1]) {
    const w = (v, p, g = 0) => new d.Vector3(f * (h + g), p, l - r * v), y = (v, p, g) => {
      t(new d.TubeGeometry(new d.CatmullRomCurve3(v), Math.max(14, v.length * 2), g, 7, !1), p, 0, 0, 0);
    }, x = (v, p, g, P, A) => {
      const S = new d.CatmullRomCurve3(v), E = new d.PlaneGeometry(1, 1, 18, 8), D = E.attributes.position, T = [];
      for (let k = 0; k <= 18; k++) {
        const b = k / 18, M = S.getPoint(b), C = S.getTangent(b), L = new d.Vector3(0, -C.z, C.y).normalize().applyAxisAngle(C, P * f), G = C.clone().cross(L).multiplyScalar(f), F = p * (0.05 + Math.pow(Math.sin(Math.PI * b), 0.78)) * (1.15 - 0.43 * b);
        for (let W = 0; W <= 8; W++) {
          const j = W * 0.25 - 1, ve = M.clone().addScaledVector(L, F * j).addScaledVector(G, F * (1 - j * j) * 0.51);
          D.setXYZ((f === 1 ? W : 8 - W) * 19 + k, ve.x, ve.y, ve.z), W === 8 && T.push(ve);
        }
      }
      E.computeVertexNormals();
      const $ = E.toNonIndexed(), z = $.clone();
      for (const k of Object.values(z.attributes)) {
        const b = k.array;
        for (let M = 0; M < b.length; M += k.itemSize * 3) for (let C = 0; C < k.itemSize; C++) {
          const L = M + C, G = L + 2 * k.itemSize, F = b[L];
          b[L] = b[G], b[G] = F;
        }
      }
      z.computeVertexNormals(), t($, g, 0, 0, 0), t(z, g, 0, 0, 0), y(T, A, 14e-4);
    };
    if (y([w(0.015, 0.028, 1e-3), w(0.14, 0.036, 3e-3), w(0.72, 0.035, 2e-3), w(0.99, 0.035, -2e-3)], 2569280, 0.013), a === 17) {
      for (let v = 0; v < 6 + n; v++) {
        const p = v / (5 + n);
        x([w(0.61 + p * 0.27, 0.043, 2e-3), w(0.32 + 0.45 * p, 0.038, 0.013), w(-0.09 + 0.77 * p, 0.11 - 0.096 * p, 0.025 + 0.018 * (1 - p))], 0.018, v % 2 ? u : 15131092, 0.41, m);
      }
      t(new d.TorusGeometry(0.026, 26e-4, 8, 42), m, f * (h + 0.032), 0.041, l - 0.68 * r, 0, Math.PI / 2);
    } else if (a === 18) for (let v = 0; v < 4 + n; v++) {
      const p = v / (4 + n), g = [w(0.14 + p * 0.84, 0.034, 2e-3), w(0.08 + p * 0.84, 0.049, 0.022), w(p * 0.85, 0.062, 0.025), w(-0.07 + p * 0.85, 0.1 - 0.06 * p, 0.028)];
      x(g, 0.026, u, 0.72, m), y(g, 2167843, 4e-3);
    }
    else if (a === 19) {
      for (let v = 0; v < 3; v++) {
        const p = Array.from({ length: 31 }, (g, P) => {
          const A = P / 30, S = A * 8 + v * 2.08;
          return w(A, 0.039 + 0.017 * Math.sin(S), 7e-3 + 9e-3 * Math.cos(S));
        });
        y(p, u, 8e-3), y(p.map((g) => g.clone().add(new d.Vector3(f * 7e-3, 2e-3, 0))), m, 14e-4);
      }
      for (let v = 0; v < 5 + n; v++) {
        const p = w(0.1 + v / (6 + n), 0.047 + 0.017 * Math.sin(1.7 * v), 0.019);
        t(new d.SphereGeometry(5e-3 + 2e-3 * Math.cos(v), 12, 8), m, p.x, p.y, p.z);
      }
    } else if (a === 20) for (let v = 0; v < 5 + n; v++) {
      const p = 0.98 - v * 0.8 / (4 + n);
      x([w(p, 0.017, 2e-3), w(p - 0.108, 0.037, 0.014), w(p - 0.1, 0.059, 9e-3), w(p - 0.23, 0.095 + 0.014 * Math.sin(4 * v), 0.023)], 0.018, u, -0.43, m);
    }
    else for (let v = 0; v < 3 + n; v++) {
      const p = 0.025 + 0.011 * v;
      x([w(0.99, p, 1e-3), w(0.69, p - 0.014, 0.017), w(0.27, p + 0.011, 0.024), w(-0.075 + 0.03 * v, p + 0.015, 0.014)], 85e-4, u, 0.72, m);
    }
  }
}
function wr(t, e, i) {
  const s = Math.min((e - t) * 0.32, i * 0.22, 24e-4), o = i * 0.5, n = [[t, -o + s], [t + s, -o], [e - s, -o], [e, -o + s], [e, o - s], [e - s, o], [t + s, o], [t, o - s], [t, -o + s]];
  return new d.LatheGeometry(n.map(([a, r]) => new d.Vector2(a, r)), 56).rotateX(Math.PI / 2);
}
const qn = new d.ShaderMaterial({ transparent: !0, depthWrite: !1, side: d.DoubleSide, uniforms: { feed: { value: null }, live: { value: !1 } }, vertexShader: `
    varying vec2 disc;
    varying vec4 projected, center;
    void main(){
      disc=uv*2.-1.;
      center=projectionMatrix*modelViewMatrix*vec4(0.,0.,0.,1.);
      projected=projectionMatrix*modelViewMatrix*vec4(position,1.);
      gl_Position=projected;
    }`, fragmentShader: `
    varying vec2 disc;
    varying vec4 projected,center;
    uniform sampler2D feed;
    uniform bool live;
    void main(){
      float r=length(disc);
      vec2 uv=projected.xy/projected.w*.5+.5;
      vec2 axis=center.xy/center.w*.5+.5;
      vec3 color=vec3(.11,.35,.37);
      if(live){
        color=texture2D(feed,clamp(axis+(uv-axis)*(.85+.07*r*r),.001,.999)).rgb;
        color=color/(1.+color*.5)*vec3(.84,.99,1.05);
      }
      float flare=max(0.,1.-abs(disc.y-.51+disc.x*.43)*8.);
      float fringe=smoothstep(.72,1.,r);
      color*=1.-.55*fringe;
      color+=vec3(.19,.62,.75)*(.045+.16*flare+.19*fringe);
      color+=vec3(.84,.34,.09)*smoothstep(.76,1.,-disc.y)*.25;
      gl_FragColor=vec4(color,live?.92:.16+.32*fringe);
      #include <colorspace_fragment>
    }` }), kr = new d.CircleGeometry(0.0406, 64);
function Mr(t) {
  const e = new d.Mesh(kr, qn);
  return e.position.set(0, 0.145, t), e.name = "Coated glass", e.renderOrder = 2, e;
}
function Sr(t, e) {
  const i = t.getObjectByName("Coated glass");
  i instanceof d.Mesh && (i.material = e);
}
function In(t) {
  const e = kt(t);
  return new d.Vector3(e ? -0.055 : t === 16 ? -0.114 : t === 17 || t === 19 ? -0.101 : -0.08, e ? 0.022 : 0.046, e ? 0.068 - ae[t].length + 0.018 : -Math.min(0.48, ae[t].length - 0.135));
}
function Vo(t) {
  const e = new d.ShaderMaterial({ transparent: !0, blending: d.AdditiveBlending, depthWrite: !1, depthTest: !0, side: d.DoubleSide, forceSinglePass: !0, uniforms: { start: { value: new d.Vector3() }, end: { value: new d.Vector3() }, screenSize: { value: new d.Vector2() } }, vertexShader: `
    uniform vec3 start,end;
    uniform vec2 screenSize;
    varying vec2 st;
    void main(){
      vec4 a=projectionMatrix*viewMatrix*vec4(start,1.);
      vec4 b=projectionMatrix*viewMatrix*vec4(end,1.);
      vec2 delta=(b.xy/b.w-a.xy/a.w)*screenSize;
      vec2 axis=delta/max(length(delta),.001);
      st=uv*2.-1.;
      vec4 p=${t ? "b" : "mix(a,b,uv.x)"};
      vec2 offset=${t ? "st*12." : "vec2(-axis.y,axis.x)*st.y*4.5"};
      p.xy+=offset*2./screenSize*p.w;
      gl_Position=p;
    }`, fragmentShader: `
    varying vec2 st;
    void main(){
      float r=${t ? "length(st)" : "abs(st.y)"};
      float hot=exp(-r*r*85.);
      float halo=exp(-r*r*5.);
      vec3 color=vec3(2.6,.018,.009)*halo+vec3(6.,.46,.26)*hot;
      gl_FragColor=vec4(color,${t ? "1." : "(.21-.1*st.x)"});
      #include <colorspace_fragment>
    }` }), i = new d.Mesh(new d.PlaneGeometry(1, 1), e);
  return i.frustumCulled = !1, i;
}
class Er {
  model = new d.Group();
  beam = Vo(!1);
  dot = Vo(!0);
  start = new d.Vector3();
  end = new d.Vector3();
  constructor() {
    this.model.add(this.beam, this.dot), this.model.visible = !1;
  }
  aim(e, i, s, o, n, a) {
    this.model.visible = !0, i.updateMatrix(), this.start.copy(e).applyMatrix4(i.matrix);
    const r = s.projectionMatrix.elements[5] / o.projectionMatrix.elements[5];
    this.start.x *= r, this.start.y *= r, this.start.multiplyScalar(0.26 / Math.max(0.05, -this.start.z)).applyQuaternion(o.quaternion).add(o.position), this.end.set(0, 0, -Math.max(0.05, n - 0.045)).applyQuaternion(o.quaternion).add(o.position), this.dot.visible = n < o.far;
    for (const l of [this.beam, this.dot]) {
      const h = l.material.uniforms;
      h.start.value.copy(this.start), h.end.value.copy(this.end), h.screenSize.value.set(o.aspect * a, a);
    }
  }
}
const Ho = `// Object-space paint stays attached to the gun as it turns, recoils and is holstered.\r
uniform vec3 paintColor, detailColor;\r
uniform float patternId,seriesId,variant,coatTime;\r
float coatGlow=0.;\r
float star(vec2 cell){\r
  return fract(sin(dot(cell,vec2(34.56,187.47)))*39261.74);\r
}\r
// Elemental finishes are evaluated in receiver space, including on the raised trim.\r
vec3 lightInk=vec3(0.);\r
vec2 waterSlope=vec2(0.);\r
float liquid=0.;\r
float mistField(vec2 p){\r
  vec2 i=floor(p),f=fract(p);\r
  f=f*f*(3.-2.*f);\r
  return mix(mix(star(i),star(i+vec2(1.,0.)),f.x),\r
             mix(star(i+vec2(0.,1.)),star(i+1.),f.x),f.y);\r
}\r
float turbulence(vec2 p){\r
  mat2 m=mat2(1.61,1.17,-1.17,1.61);\r
  return .57*mistField(p)+.29*mistField(m*p+3.1)+.14*mistField(m*m*p+7.7);\r
}\r
vec3 elementCoat(vec2 p){\r
  float t=coatTime*(.76+variant*.12)+variant*2.9;\r
  p*=.91+.06*variant;\r
  if(seriesId<17.5){\r
    // Angel: pearlescent pinions and a travelling line of gold leaf.\r
    vec2 a=vec2(p.x*1.9,p.y*5.2);\r
    a.y+=.86*sin(a.x*1.4)+a.x*.79;\r
    float barb=pow(.5+.5*cos(a.y*6.28+.5*cos(a.x*3.1)),4.);\r
    float halo=pow(.5+.5*sin(p.x*2.6+t*2.+a.y*.21),8.);\r
    lightInk=(vec3(.17,.21,.26)+detailColor*.62)*barb*halo;\r
    return mix(paintColor,detailColor,.34*barb+.44*halo);\r
  }\r
  if(seriesId<18.5){\r
    // Demon: pulsing magma between charred hexagonal scales.\r
    vec2 q=vec2(p.x*4.,p.y*4.8);\r
    q+=.34*sin(q.yx+t*.59);\r
    vec2 m=vec2(1.,1.732);\r
    vec2 a=mod(q,m)-.5*m,b=mod(q+.5*m,m)-.5*m;\r
    vec2 cell=abs(dot(a,a)<dot(b,b)?a:b);\r
    float seam=smoothstep(.35,.50,max(cell.x,dot(cell,vec2(.5,.866))));\r
    float pulse=.55+.45*sin(5.*p.x+3.*t+p.y+sin(q.y));\r
    lightInk=detailColor*seam*(.37+1.6*pulse);\r
    return mix(paintColor*.73,detailColor,seam*.6);\r
  }\r
  if(seriesId<19.5){\r
    // Water: two counter-moving wave trains refract the environment.\r
    vec2 q=vec2(p.x*.87+t*.97,p.y*2.5);\r
    float a=sin(q.x*4.+q.y+.73*sin(q.x*2.3+t));\r
    float b=cos(q.y*5.3+.97*a+q.x*1.7-t*1.7);\r
    float c=sin(q.x*7.9+q.y*2.+1.4*b+t);\r
    float caustic=pow(max(0.,1.-abs(.55*a+.45*b+.23*c)),6.);\r
    float foam=smoothstep(.79,.99,.47*b+.53*c);\r
    liquid=1.;\r
    waterSlope=.14*vec2(c+.58*a,b);\r
    lightInk=detailColor*(.085+.49*caustic)+vec3(.51,.81,1.)*foam*.55;\r
    return mix(mix(paintColor,detailColor,.22+.15*b+.38*caustic),vec3(.74,.98,1.),foam*.57);\r
  }\r
  if(seriesId<20.5){\r
    // Fire: layered curls rise over a cooler metal base.\r
    vec2 q=vec2(p.x*3.,p.y*1.8-2.65*t);\r
    float f=turbulence(q+vec2(sin(p.y*4.+t)*.48,.29*sin(p.x*5.-t)));\r
    float flame=smoothstep(.22,.84,f+.18-.41*p.y+.11*cos(5.*p.x+.8*t));\r
    float tip=pow(flame,3.);\r
    vec3 core=variant>1.5&&variant<2.5?vec3(.6,.95,1.):vec3(1.,.72,.24);\r
    lightInk=detailColor*flame*1.38+core*tip*.95;\r
    return mix(paintColor,detailColor,flame);\r
  }\r
  // Wind: tapering ribbons moving at independent speeds.\r
  float y=p.y+.21*sin(p.x*2.4+t*2.)+.057*cos(p.x*4.9-t);\r
  float streak=.5+.5*sin(y*44.+2.*sin(p.x*3.14+t*4.));\r
  float air=pow(streak,6.)*smoothstep(.04,.89,mistField(vec2(p.x*2.1+t*3.,floor(y*9.))));\r
  lightInk=detailColor*(.07+.88*air);\r
  return mix(paintColor,detailColor,.21*streak+.7*air);\r
}\r
vec3 finishCoat(vec3 color,vec3 p){\r
  if(patternId<.5 || distance(color,paintColor)>.002)return color;\r
  vec2 q=vec2(p.z+p.x*.47,p.y-p.x*.63)*14.;\r
  if(seriesId>16.5)return elementCoat(q);\r
  float mask;\r
  if(seriesId>.5){\r
    float phase=coatTime*.54+variant*1.77;\r
    q*=.94+variant*.08;\r
    if(seriesId<1.5){\r
      vec2 f=q*3.1;\r
      f.y+=.39*sin(f.x*1.4+phase);\r
      float vein=abs(sin(f.x+sin(2.17*f.y+phase)+.47*sin(f.x*3.37+f.y)));\r
      coatGlow=1.-smoothstep(.015,.16,vein);\r
      mask=1.-smoothstep(.04,.65,vein);\r
    }else if(seriesId<2.5){\r
      float ripple=sin(q.x*4.+sin(q.y*7.+phase))+sin(q.y*12.+cos(q.x*3.-phase));\r
      mask=smoothstep(-1.4,1.3,ripple);\r
      coatGlow=1.-smoothstep(0.,.26,abs(ripple-.69));\r
    }else if(seriesId<3.5){\r
      vec2 cell=q*4.;\r
      float t=star(floor(cell));\r
      vec2 a=fract(cell)-.5;\r
      float stars=(1.-smoothstep(.01,.165,length(a)))*step(.72,t);\r
      float cloud=.5+.4*cos(q.x*2.+3.*q.y+sin(q.x*3.-phase));\r
      mask=cloud*.69+stars;\r
      coatGlow=stars*(1.5+sin(phase*4.+t*12.));\r
    }else{\r
      // Collection artwork is applied in the receiver's local coordinates.\r
      float angle=(variant-2.)*.13;\r
      q=mat2(cos(angle),sin(angle),-sin(angle),cos(angle))*q;\r
      q+=vec2(variant*.38,.34);\r
      vec2 tile=fract(q*1.35)-.5;\r
      float radius=length(tile);\r
      float polar=atan(tile.y,tile.x+.00001);\r
      if(seriesId<4.5){\r
        float lane=fract((q.x+.52*q.y)*.87);\r
        mask=1.-smoothstep(.2,.22,lane)+.93*step(.28,lane)*step(lane,.336);\r
        coatGlow=step(.51,lane)*step(lane,.566)*smoothstep(.15,.83,cos(q.x*2.7-phase*3.));\r
      }else if(seriesId<5.5){\r
        float petal=cos(5.*polar+star(floor(q*1.35))*6.)*.11;\r
        mask=1.-smoothstep(.235,.254,radius-petal);\r
        mask*=.61+.39*cos(radius*27.);\r
        coatGlow=1.-smoothstep(.035,.076,radius);\r
      }else if(seriesId<6.5){\r
        vec2 shard=q*vec2(2.5,1.35);\r
        shard.y+=sin(shard.x)*.5;\r
        float id=star(floor(shard));\r
        mask=id*.57+.4*step(fract(shard.x),fract(shard.y));\r
        coatGlow=pow(abs(cos(q.x+q.y*2.+phase)),12.)*mask*.38;\r
      }else if(seriesId<7.5){\r
        vec2 block=q*vec2(4.,8.);\r
        float row=star(vec2(floor(block.y),.1));\r
        block.x+=floor(row*8.)*.24;\r
        mask=step(.57,star(floor(block)))*(.33+.67*row);\r
        coatGlow=step(.8,row)*step(.71,cos(phase*4.+q.x*4.));\r
      }else if(seriesId<8.5){\r
        vec2 flow=vec2(q.x*8.+q.y*4.,q.y*3.);\r
        float fur=cos(flow.x+1.24*sin(flow.y+q.x*4.)+.4*sin(q.x*12.));\r
        mask=smoothstep(.15,.31,fur-.64*cos(q.y*13.+q.x));\r
      }else if(seriesId<9.5){\r
        float h=sin(q.x*2.+cos(q.y*3.))+sin(3.*q.y+q.x)+.31*cos(6.*q.x-4.*q.y);\r
        float contour=abs(fract(h*2.6)-.5);\r
        mask=1.-smoothstep(.04,.115,contour);\r
        coatGlow=mask*smoothstep(.5,.91,sin(phase+h*2.));\r
      }else if(seriesId<10.5){\r
        vec2 cell=q*1.52;\r
        float first=4.,second=4.;\r
        for(int i=-1;i<=1;i++)for(int j=-1;j<=1;j++){\r
          vec2 offset=vec2(float(i),float(j));\r
          vec2 base=floor(cell)+offset;\r
          float d=distance(fract(cell),offset+.1+.8*vec2(star(base),star(base+13.8)));\r
          second=min(second,max(first,d));\r
          first=min(first,d);\r
        }\r
        mask=1.-smoothstep(.016,.052,second-first);\r
        coatGlow=.53*mask;\r
      }else if(seriesId<11.5){\r
        float line=abs(fract(q.y*5.+sin(q.x*3.+phase)*.72)-.5);\r
        mask=1.-smoothstep(.08,.15,line);\r
        coatGlow=mask*(.46+.47*sin(q.x*2.+phase));\r
      }else if(seriesId<12.5){\r
        vec2 a=fract(q*.83)-.5;\r
        float moon=length(a);\r
        float orbit=abs(length(a*vec2(.88,2.4))-.39);\r
        mask=(1.-smoothstep(.21,.23,moon))*(.5+.5*sin(a.y*26.+a.x*9.));\r
        coatGlow=1.-smoothstep(.008,.04,orbit);\r
      }else if(seriesId<13.5){\r
        float hazard=fract((q.x+q.y*.77)*2.1);\r
        mask=smoothstep(.49,.54,hazard);\r
        mask*=1.-smoothstep(.28,.29,abs(fract(q.y)-.5));\r
        coatGlow=1.-smoothstep(.016,.04,abs(abs(fract(q.y)-.5)-.36));\r
      }else if(seriesId<14.5){\r
        float current=q.y+.18*sin(q.x*7.+phase)+.087*sin(q.x*19.)+.025*sin(q.x*71.);\r
        mask=exp(-abs(current)*6.);\r
        coatGlow=exp(-abs(current)*42.)+exp(-abs(current-.17*sin(q.x*10.))*88.)*.61;\r
      }else if(seriesId<15.5){\r
        vec2 uv=q*vec2(1.7,2.8);\r
        uv.x+=.5*mod(floor(uv.y),2.);\r
        float wave=length((fract(uv)-vec2(.5,.9))*vec2(1.,.51));\r
        mask=.5+.5*sin(wave*41.);\r
        coatGlow=smoothstep(.42,.51,wave)*.36;\r
      }else{\r
        float facets=floor((polar+3.142)*1.59155);\r
        mask=.5+.5*cos(facets*2.3+phase);\r
        mask*=.4+.6*smoothstep(.18,.22,radius);\r
        coatGlow=(1.-smoothstep(0.,.05,abs(radius-.31)))*.5;\r
      }\r
    }\r
    return mix(color,detailColor,clamp(mask*.78+coatGlow*.32,0.,1.));\r
  }\r
  if(patternId<1.5){\r
    float t=q.y*3.+1.2*sin(2.7*q.x)+.62*cos(7.*q.x+q.y);\r
    mask=.5+.5*sin(t+sin(2.3*t));\r
  } else if(patternId<2.5){\r
    vec2 cell=floor(q*vec2(4.,8.));\r
    mask=fract(sin(dot(cell,vec2(17.2,81.1)))*3497.9);\r
  } else if(patternId<3.5){\r
    mask=1.-abs(fract(q.x+.52*q.y)*2.-1.);\r
  } else if(patternId<4.5){\r
    float wave=q.x+sin(2.3*q.y+q.x*.9)*.35;\r
    mask=sin(21.*wave)*.36+.5+.17*cos(8.*q.y);\r
  } else if(patternId<5.5){\r
    vec2 a=fract(q*1.6)-.5;\r
    mask=smoothstep(.03,.16,abs(length(a)-.29));\r
  } else if(patternId<6.5){\r
    mask=.5+.5*sin(q.y*13.+sin(q.x*4.)+.7*cos(q.y*5.+q.x*3.));\r
  } else if(patternId<7.5){\r
    vec2 tile=vec2(1.732,1.);\r
    vec2 a=mod(q*2.,tile)-tile*.5;\r
    vec2 b=mod(q*2.+tile*.5,tile)-tile*.5;\r
    vec2 c=abs(dot(a,a)<dot(b,b)?a:b);\r
    mask=smoothstep(.38,.47,max(dot(c,vec2(.866,.5)),c.y));\r
  } else {\r
    mask=.5+.5*cos(q.x*3.6+q.y*2.+2.7*sin(q.y*4.-q.x));\r
  }\r
  return mix(color,detailColor,smoothstep(.38,.82,mask)*.89);\r
}\r
`;
function Cr({ part: t, profile: e, stud: i }, s, o) {
  const n = s ? -0.085 : 0, a = s ? -0.085 : -0.102, r = o.name === "Feather", l = o.name === "Mantis", h = o.name === "Stingray", u = o.name === "Night Shard", m = o.name === "Sundial", f = 1777700, w = 856342, y = 7897997, x = 14411244, v = o.trim || 11502676, p = o.paint || 9018022, g = (E, D, T, $ = 2e-3) => e(E, D, T.map(([z, k]) => [z, n + k]), $);
  if (s) {
    g(y, 0.027, [[0.031, 0.083], [0.011, 0.092], [-0.016, 0.087], [-0.02, 0.024], [-0.105, 0.016], [-0.105, -0.016], [-0.02, -0.024], [-0.016, -0.087], [0.011, -0.092], [0.031, -0.083], [0.041, 0]], 4e-3);
    for (const E of [-1, 1]) {
      g(f, 0.049, [[0.029, 0], [0.035, E * 0.058], [0.015, E * 0.084], [-0.01, E * 0.084], [-0.023, E * 0.064], [-0.018, E * 0.024], [-0.026, 0]], 6e-3);
      for (const D of [-1, 1]) i(v, D * 0.0255, n + E * 0.061, 7e-3, 8e-3, 3e-3), i(w, D * 0.027, n + E * 0.061, 7e-3, 4e-3, 2e-3, 6);
    }
    g(v, 0.035, [[-0.067, 0.011], [-0.084, 0.046], [-0.092, 0.029], [-0.092, -0.029], [-0.084, -0.046], [-0.067, -0.011]]);
  } else {
    const E = [[-0.1, 0.023], [-0.096, 0.026], [-0.089, 0.027], [-0.084, 0.022], [-0.064, 0.023], [-0.053, 0.026], [-0.02, 0.029], [0.03, 0.03], [0.058, 0.026], [0.08, 0.025], [0.09, 0.029], [0.096, 0.028], [0.101, 0.022]], D = new d.LatheGeometry(E.map(([T, $]) => new d.Vector2($, T)), 36);
    D.scale(0.79, 1, 1), t(D, f, 0, n, 0, Math.PI / 2);
    for (const [T, $, z, k] of [[-0.102, 0.01, 0.031, y], [-0.091, 4e-3, 0.028, v], [0.094, 5e-3, 0.03, v], [0.101, 0.012, 0.029, y]]) t(new d.CylinderGeometry(z, z, $, 36).scale(0.81, 1, 1), k, 0, n, T, Math.PI / 2);
    g(w, 0.04, [[-0.078, 0.014], [-0.069, 0.018], [0.081, 0.018], [0.088, -7e-3], [0.069, -0.018], [-0.063, -0.018], [-0.081, -9e-3]], 4e-3);
    for (let T = 0; T < 17; T++) {
      const $ = -0.04 + T * 5e-3;
      for (const z of [-1, 1]) {
        const k = new d.CatmullRomCurve3([new d.Vector3(0.016 * z, 0.019, $ - 8e-3), new d.Vector3(0.0242 * z, 0, $), new d.Vector3(0.016 * z, -0.019, $ + 8e-3)]);
        t(new d.TubeGeometry(k, 10, 12e-4, 5, !1), T % 8 === 0 ? y : f, 0, 0, 0);
      }
    }
    for (const T of [-1, 1]) for (const $ of [-0.062, 0.062]) i(y, T * 0.021, n, $, 9e-3, 5e-3, 32), i(v, T * 0.023, n, $, 6e-3, 3e-3, 24), i(w, T * 0.025, n, $, 3e-3, 15e-4, 6);
    g(y, 0.044, [[-0.114, 0.035], [-0.102, 0.038], [-0.097, 0.03], [-0.1, -0.027], [-0.089, -0.05], [-0.099, -0.055], [-0.113, -0.043]], 3e-3);
  }
  const P = (s ? 0.188 : 0.265) * (r ? 1.18 : u ? 1.09 : 1);
  if (r) {
    g(v, 0.017, [[a, 0.01], [a - P, 0.026], [a, -8e-3]]);
    for (const E of [-1, 1]) for (let D = 0; D < 16; D++) {
      const T = D / 16, $ = a - T * P * 0.85, z = T * 0.022, k = E * (0.03 + 0.032 * Math.sin(T * Math.PI)) * (1 - T * T), b = Math.min(0.26, 1 - 0.85 * T) * P;
      g(D % 5 === 0 ? 16771001 : p, 8e-3, [[$, z], [$ - 0.024, z], [$ - b, z + k], [$ - 0.53 * b, z + 0.79 * k], [$ - 0.01, z + 0.34 * k]], 9e-4);
    }
    return;
  }
  const A = (E) => {
    const D = Math.sin(E * Math.PI), T = l ? -0.081 * E * E : h ? 0.044 * E * E : s ? 0 : 0.013 * E * E, $ = s ? 0.039 * (1 - E ** 1.25) : (0.029 + 3e-3 * D) * (1 - E ** 4), z = s ? $ : u ? 0.032 * Math.min(1, (1 - E) * 3) : 0.027 * (1 - E ** 5), k = s ? -$ : -$ * (0.79 + 0.21 * D), b = (s ? 0.012 : 9e-3) * (1 - E ** 3), M = a - 5e-3 - E * P, C = n + T;
    return [[0, C + z, M], [b * 0.76, C + z * (s ? 0.87 : 0.97), M], [b, C + z * (s ? 0 : 0.54), M], [b * 0.86, C + k * 0.37, M], [b * 0.42, C + k * 0.84, M], [0, C + k, M]];
  }, S = [x, s ? p : y, p, o.paint ? v : 11452105, x];
  for (let E = 0; E < 5; E++) for (const D of [-1, 1]) {
    const T = new d.PlaneGeometry(1, 1, 48, 1), $ = T.attributes.position;
    for (let z = 0; z <= 48; z++) {
      const k = A(z / 48);
      for (let b = 0; b < 2; b++) {
        const [M, C, L] = k[E + b];
        $.setXYZ(z + 49 * (D === 1 ? b : 1 - b), M * D, C, L);
      }
    }
    T.computeVertexNormals(), t(T, S[E], 0, 0, 0);
  }
  for (const E of [-1, 1]) {
    const D = Array.from({ length: 18 }, (T, $) => {
      const [z, k, b] = A(0.056 + $ * 0.034)[2];
      return new d.Vector3(E * z, k, b);
    });
    for (const [T, $, z] of [[28e-4, w, 0], [11e-4, o.paint ? v : y, 19e-4]]) {
      const k = new d.CatmullRomCurve3(D.map((b) => new d.Vector3(b.x + E * z, b.y, b.z)));
      t(new d.TubeGeometry(k, 24, T, 7, !1), $, 0, 0, 0);
    }
    if (m) for (let T = 0; T < 8; T++) {
      const $ = T * Math.PI / 4;
      i(v, E * 0.01, n + 0.012 * Math.sin($), a - 0.031 + 0.012 * Math.cos($), 25e-4, 18e-4, 9);
    }
  }
}
const N = 1053723, ue = 2172722, Y = 3686220, pe = 7568775, he = 14738915, J = 12974860, Pe = 2697771, Mo = 7430998, Me = 987928, ui = { value: 2 }, Uo = /* @__PURE__ */ new Map();
function _n(t) {
  const e = Uo.get(t);
  if (e) return e;
  const i = Fe[t] ?? Fe[0], s = new d.MeshPhysicalMaterial({ sheen: 0.19, sheenColor: new d.Color(6781068), sheenRoughness: 0.78, clearcoat: 0.055, clearcoatRoughness: 0.43, vertexColors: !0, roughness: 0.74, metalness: 0.06, side: d.DoubleSide });
  return s.userData.textile = !0, s.onBeforeCompile = (o) => {
    o.uniforms.detailLevel = ui, o.uniforms.clothTint = { value: new d.Color(i.cloth) }, o.uniforms.plateTint = { value: new d.Color(i.plate) }, o.uniforms.safetyTint = { value: new d.Color(i.tape) }, o.uniforms.lensTint = { value: new d.Color(i.visor) }, o.uniforms.suitStyle = { value: t % 4 }, o.vertexShader = `attribute float panelType; varying float zone; varying vec3 vFabric;
` + o.vertexShader.replace("#include <begin_vertex>", `#include <begin_vertex>
 vFabric=position; zone=panelType;`), o.fragmentShader = `uniform float detailLevel;
varying float zone; varying vec3 vFabric; uniform vec3 clothTint,plateTint,safetyTint,lensTint; uniform float suitStyle;
` + o.fragmentShader.replace("#include <color_fragment>", `#include <color_fragment>
      vec3 weave=vFabric*1100.;
      float visibleThread=1.-smoothstep(1.7,5.3,length(fwidth(weave)));
      float grain=fract(52.982*fract(dot(floor(vFabric*810.),vec3(.06711,.005837,.011923))))-.5;
      vec2 uv=vec2(vFabric.x-vFabric.z*.62,vFabric.y+vFabric.z*.49);
      vec2 textileUV=uv*1680.;
      float knit=sin(textileUV.x+textileUV.y)*sin(textileUV.x-textileUV.y*.78);
      float ripstop=smoothstep(.87,.99,max(cos(uv.x*794.),cos(uv.y*794.)));
      bool shield=zone>4.5 && zone<5.5;
      bool glove=zone>5.5;
      bool napa=zone>5.5&&zone<6.5;
      bool rubberGrip=zone>7.5;
      bool shell=zone>1.5 && zone<2.5;
      bool tape=zone>2.5 && zone<3.5;
      bool steel=zone>3.5 && zone<4.5;
      if(zone>.5 && zone<1.5) {
        float motif=0.;
        if(suitStyle>.5 && suitStyle<1.5) motif=step(.51,fract(sin(dot(floor(uv*58.),vec2(54.5,31.7)))*782.8));
        if(suitStyle>1.5 && suitStyle<2.5) motif=smoothstep(.18,.22,abs(sin(uv.y*94.+sin(uv.x*52.)*1.78)));
        if(suitStyle>2.5) motif=step(.67,fract((uv.x+abs(uv.y))*17.));
        diffuseColor.rgb=clothTint*(1.-motif*.32);
      }
      if(shell)diffuseColor.rgb=plateTint*.76;
      if(tape)diffuseColor.rgb=safetyTint;
      if(shield)diffuseColor.rgb=lensTint*.12;
      // Directional fibres, changing scale with distance instead of crawling moire.
      vec2 biasUV=vec2(uv.x+.56*uv.y,uv.y-.45*uv.x);
      float herring=sin(biasUV.y*970.+1.9*abs(fract(biasUV.x*81.)-.5));
      float dye=sin(uv.y*82.+cos(uv.x*114.))*sin(uv.x*137.-uv.y*22.);
      if(detailLevel>1.5 && !shield && !tape){
        if(shell||steel){
           float satin=sin(uv.y*1428.+sin(uv.x*20.)*2.);
           diffuseColor.rgb*=.965+.065*visibleThread*satin+.038*dye;
        }else diffuseColor.rgb*=.965+.10*visibleThread*herring+.039*dye;
      }
      float abrasion=visibleThread*(.39*grain+.31*knit+.15*ripstop);
      // Tumbled hide, suede piping and moulded rubber take light differently.
      vec2 pores=uv*712.;
      float visibleGrain=1.-smoothstep(.85,3.8,length(fwidth(pores)));
      float dotGrid=1.-smoothstep(.16,.33,length(fract(uv*338.)-.5));
      float skinGrain=fract(89.391*fract(dot(floor(pores+sin(pores.yx*.93)*.61),vec2(.07877,.85319))))-.5;
      if(glove){
        float twill=sin((uv.x+uv.y)*1060.)*sin((uv.x-uv.y)*607.);
        abrasion=visibleGrain*(rubberGrip?dotGrid*.29:skinGrain*.42+grain*.19)+visibleThread*twill*(napa?.09:.21);
        diffuseColor.rgb=mix(diffuseColor.rgb,clothTint,rubberGrip?.02:.06);
        diffuseColor.rgb*=.87+abrasion;
      }else diffuseColor.rgb*=1.+abrasion*(shell||steel?.38:shield?0.:1.);
    `).replace("#include <roughnessmap_fragment>", `#include <roughnessmap_fragment>
      roughnessFactor=shield?.072:steel?.213:shell?.332+.095*abrasion:.78-.21*abrasion;
      if(glove)roughnessFactor=(rubberGrip?.64:napa?.77:.89)-abrasion*.24;
    `).replace("#include <metalnessmap_fragment>", `#include <metalnessmap_fragment>
      metalnessFactor=shield?.91:steel?.82:shell?.44:.04;
    `).replace("#include <normal_fragment_maps>", `#include <normal_fragment_maps>
      vec3 fibre=dFdx(vViewPosition)+dFdy(vViewPosition);
       if(detailLevel>1.5 && !shield && !tape){
         // Small concavities between folds and seams occlude the light.
         vec3 dx=dFdx(vViewPosition),dy=dFdy(vViewPosition);
         float curve=dot(dFdx(normal),dx)+dot(dFdy(normal),dy);
         float crease=clamp(.004*curve/max(1e-8,dot(dx,dx)+dot(dy,dy)),0.,1.);
         diffuseColor.rgb*=1.-.36*crease;
       }
      if(detailLevel>1.5&&!shield){
        vec2 warp=vec2(uv.x+uv.y,uv.y-uv.x)*640.;
        vec2 thread=vec2(sin(warp.x)*cos(warp.y),cos(warp.x)*sin(warp.y));
        float amp=glove?.058:(steel||shell?.015:.09);
        vec3 tangent=normalize(dFdx(vViewPosition)+vec3(.000001));
        vec3 bitangent=normalize(dFdy(vViewPosition)+vec3(.000001));
        normal=normalize(normal+visibleThread*amp*(tangent*thread.x+bitangent*thread.y));
      }
      if(!shield)normal=normalize(normal+fibre/max(length(fibre),.00001)*abrasion*(shell?.06:.17));
    `).replace("#include <emissivemap_fragment>", `#include <emissivemap_fragment>
      vec3 eyeDir=normalize(vViewPosition);
      float edge=pow(max(0.,1.-abs(dot(normal,eyeDir))),3.);
      if(detailLevel>1.5&&(shell||steel||napa)){
        vec3 r=reflect(-eyeDir,normal);
        float glint=exp(-abs(r.x+.4*r.y-.37)*22.);
        totalEmissiveRadiance+=vec3(.32,.68,.94)*(glint*.25+edge*.18)*(napa?.39:1.);
      }
      if(tape)totalEmissiveRadiance+=safetyTint*.31;
      if(shield){
        vec3 ray=reflect(-eyeDir,normal);
        float fresnel=pow(1.-clamp(abs(dot(eyeDir,normal)),0.,1.),2.);
        float tint=clamp(.19+.24*ray.y+.36*fresnel,.04,.65);
        float highlight=exp(-abs(ray.y-.28+.15*ray.x)*39.);
        totalEmissiveRadiance+=lensTint*tint+vec3(.11,.18,.21)*edge+vec3(.45,.65,.82)*highlight*.32;
      }
      totalEmissiveRadiance+=vec3(.028,.046,.069)*edge*(glove?.15:1.);
    `);
  }, Uo.set(t, s), s;
}
function Bt(t, e) {
  const i = _n(e);
  t.traverse((s) => {
    if (!(s instanceof d.Mesh) || !s.material?.userData?.textile) return;
    s.material = i;
    const o = ps.get(s.geometry);
    if (!o?.accents.length) return;
    const n = s.children.find((r) => r.name === "glove trim");
    if (n?.userData.outfit === e) return;
    n?.removeFromParent();
    const a = ze("trim:" + o.key + ":" + e, (r) => {
      for (const l of o.accents) l(r, e);
    });
    a.name = "glove trim", a.userData.outfit = e, a.material = i, s.add(a);
  });
}
class Nn {
  accents = [];
  parts = [];
  distant;
  constructor(e = !1) {
    this.distant = e;
  }
  add(e, i) {
    const s = Fn(e);
    s.deleteAttribute("uv");
    const o = new d.Color(i), n = new d.BufferAttribute(new Float32Array(s.attributes.position.count * 3), 3);
    for (let r = 0; r < n.count; r++) n.setXYZ(r, o.r, o.g, o.b);
    s.setAttribute("color", n);
    const a = i === ue ? 1 : i === he ? 2 : i === J ? 3 : i === pe ? 4 : i === 16711538 ? 5 : i === Pe ? 6 : i === Mo ? 7 : i === Me ? 8 : 0;
    s.setAttribute("panelType", new d.BufferAttribute(new Float32Array(n.count).fill(a), 1)), this.parts.push(s);
  }
  shell(e, i, s = 0, o = 20) {
    const n = i.length > 3 && (e === ue || e === Pe || e === Me || e === he || e === N), a = n && !this.distant ? s > 0.025 ? 5 : 3 : 1;
    if (this.distant) o = Math.min(o, 12);
    else if (n) {
      o = Math.max(s > 0.025 ? 42 : 32, o);
      const u = [];
      for (let m = 0; m < i.length - 1; m++) {
        const f = i[Math.max(0, m - 1)], w = i[m], y = i[m + 1], x = i[Math.min(m + 2, i.length - 1)];
        for (let v = 0; v < a; v++) {
          const p = v / a, g = (P) => {
            const A = f[P] ?? 0, S = w[P] ?? 0, E = y[P] ?? 0, D = x[P] ?? 0;
            return 0.5 * (2 * S + (E - A) * p + (2 * A - 5 * S + 4 * E - D) * p * p + (3 * S - A - 3 * E + D) * p * p * p);
          };
          u.push([w[0] + (y[0] - w[0]) * p, Math.max(5e-4, g(1)), Math.max(5e-4, g(2)), g(3), g(4)]);
        }
      }
      u.push(i[i.length - 1]), i = u;
    }
    const r = [], l = [];
    for (let u = 0; u < i.length; u++) {
      const [m, f, w, y = 0, x = 0] = i[u];
      for (let v = 0; v < o; v++) {
        const p = v / o * Math.PI * 2, g = u / a, P = e === ue ? Math.pow(0.5 + 0.5 * Math.cos(m * 105 + 1.6 * Math.sin(p * 3) + 0.8 * Math.sin(p * 5)), 4) : 0, A = s * (0.64 * Math.sin(p * 5 + g * 0.8) + 0.36 * Math.cos(p * 8 - g * 1.14) + 0.92 * P);
        if (r.push(x + Math.sin(p) * f * (1 + A), m + A * 0.068, y - Math.cos(p) * w * (1 + A)), u === 0) continue;
        const S = (u - 1) * o + v, E = (u - 1) * o + (v + 1) % o;
        l.push(S, S + o, E, E, S + o, E + o);
      }
    }
    for (const [u, m] of [[0, 0], [i.length - 1, 1]]) {
      const f = r.length / 3, [w, , , y = 0, x = 0] = i[u];
      r.push(x, w, y);
      for (let v = 0; v < o; v++) {
        const p = (u * o + v) * 3;
        r.push(r[p], r[p + 1], r[p + 2]);
        const g = f + v + 1, P = f + 1 + (v + 1) % o;
        l.push(f, m ? g : P, m ? P : g);
      }
    }
    const h = new d.BufferGeometry();
    h.setAttribute("position", new d.Float32BufferAttribute(r, 3)), h.setIndex(l), h.computeVertexNormals(), this.add(h, e);
  }
  pad(e, i, s, o = [0, 0, 0], n = 6e-3) {
    const a = this.distant ? new d.BoxGeometry(...s) : new oi(...s, s[0] > 0.065 && n > 4e-3 ? 2 : 1, n);
    a.rotateX(o[0]), a.rotateY(o[1]), a.rotateZ(o[2]), this.add(a.translate(...i), e);
  }
  patch(e, i, s, o = 9e-3) {
    const n = new d.Shape(i.map(([r, l]) => new d.Vector2(r, l)));
    n.closePath();
    const a = new d.ExtrudeGeometry(n, { depth: o, bevelEnabled: !this.distant, bevelSegments: 3, bevelSize: 15e-4, bevelThickness: 15e-4 });
    this.add(a.translate(0, 0, s), e);
  }
  visor() {
    const e = (o, n) => {
      const a = Math.abs(o), r = -0.048 + 0.036 * a + 0.021 * Math.exp(-o * o * 54);
      return [0.116 * o, r + (0.032 + 0.013 * a - r) * n, -0.204 + 0.051 * o * o + 8e-3 * (2 * n - 1) ** 2];
    }, i = new d.PlaneGeometry(1, 1, this.distant ? 12 : 44, this.distant ? 4 : 10), s = i.attributes.position;
    for (let o = 0; o < s.count; o++) s.setXYZ(o, ...e(-2 * s.getX(o), s.getY(o) + 0.5));
    i.computeVertexNormals(), this.add(i, 16711538);
    for (const o of [0, 1]) {
      const n = Array.from({ length: 25 }, (a, r) => e(r / 12 - 1, o));
      this.piping(N, n, 6e-3), this.piping(Y, n.map(([a, r, l]) => [a, r - 2e-3, l - 5e-3]), 15e-4);
    }
  }
  oval(e, i, s, o = 0) {
    this.add(new d.SphereGeometry(1, this.distant ? 7 : 14, this.distant ? 5 : 10).scale(...s).rotateX(o).translate(...i), e);
  }
  piping(e, i, s = 3e-3) {
    if (this.distant && s < 3e-3) return;
    const o = new d.CatmullRomCurve3(i.map((a) => new d.Vector3(...a))), n = this.distant ? i.length : i.length * 3;
    this.add(new d.TubeGeometry(o, n, s, this.distant ? 4 : 7, !1), e), !this.distant && this.oval(e, i.at(-1), [s, s, s]);
  }
  stitch(e, i, s = 72e-5, o = 58e-4) {
    if (this.distant) return;
    const n = new d.CatmullRomCurve3(i.map((r) => new d.Vector3(...r))), a = Math.max(1, Math.floor(n.getLength() / o));
    for (let r = 0; r < a; r++) {
      const l = n.getPointAt(r / a), h = n.getPointAt((r + 0.61) / a), u = new d.CylinderGeometry(s, s, l.distanceTo(h), 5, 1, !0), m = new d.Quaternion().setFromUnitVectors(new d.Vector3(0, 1, 0), h.clone().sub(l).normalize()), f = l.lerp(h, 0.5);
      this.add(u.applyQuaternion(m).translate(f.x, f.y, f.z), e);
    }
  }
  sheet(e, i, s, o) {
    this.distant && (i = Math.min(6, i), s = Math.min(8, s));
    const n = new d.PlaneGeometry(1, 1, i, s), a = n.attributes.position;
    for (let r = 0; r < a.count; r++) a.setXYZ(r, ...o(a.getX(r) + 0.5, a.getY(r) + 0.5));
    n.computeVertexNormals(), this.add(n, e);
  }
  digit(e, i, s) {
    const o = new d.CatmullRomCurve3(i.map((y) => new d.Vector3(...y))), n = [[0, 0.94], [0.13, 1.08], [0.217, 1.025], [0.25, 1.04], [0.283, 0.99], [0.32, 0.93], [0.36, 1.01], [0.43, 1.04], [0.56, 0.915], [0.58, 0.86], [0.601, 0.82], [0.627, 0.86], [0.64, 0.91], [0.71, 0.92], [0.775, 0.88], [0.802, 0.78], [0.83, 0.79], [0.88, 0.8], [0.93, 0.755], [0.972, 0.59], [0.992, 0.35], [1, 0.035]], a = this.distant ? 8 : 24, r = [], l = [], h = new d.Vector3(), u = new d.Vector3(), m = new d.Vector3(), f = new d.Vector3();
    for (const [y, [x, v]] of n.entries()) {
      const p = o.getPointAt(x);
      o.getTangentAt(x, u), y || h.set(0, 0, 1), Math.abs(h.dot(u)) > 0.97 && h.set(1, 0, 0), m.crossVectors(u, h).normalize(), h.crossVectors(m, u).normalize();
      for (let g = 0; g < a; g++) {
        const P = g * 2 * Math.PI / a, A = (T) => Math.sign(T) * Math.pow(Math.abs(T), 0.64 + x * 0.14), S = 1 - 0.18 * Math.max(0, Math.sin(P)) * (1 - x) - 0.055 * Math.cos(2 * P) * Math.sin(Math.PI * x);
        if (f.copy(p).addScaledVector(h, A(Math.cos(P)) * s * v).addScaledVector(m, A(Math.sin(P)) * s * v * S), r.push(f.x, f.y, f.z), !y) continue;
        const E = (y - 1) * a + g, D = (y - 1) * a + (g + 1) % a;
        l.push(E, D, E + a, D, D + a, E + a);
      }
    }
    const w = new d.BufferGeometry();
    w.setAttribute("position", new d.Float32BufferAttribute(r, 3)), w.setIndex(l), w.computeVertexNormals(), this.add(w, e);
  }
  mesh() {
    return new d.Mesh(Et(this.parts), _n(0));
  }
}
const ps = /* @__PURE__ */ new WeakMap();
function Dr(t, e) {
  t.traverse((i) => {
    if (!(i instanceof d.Mesh)) return;
    const s = ps.get(i.geometry);
    if (s) {
      if (!e) {
        i.geometry = s.near;
        return;
      }
      if (!s.far) {
        const o = new Nn(!0);
        s.make(o), s.far = o.mesh().geometry, ps.set(s.far, s);
      }
      i.geometry = s.far;
    }
  });
}
const Wo = /* @__PURE__ */ new Map();
function ze(t, e) {
  let i = Wo.get(t);
  if (!i) {
    const s = new Nn();
    e(s), i = s.mesh(), ps.set(i.geometry, { key: t, accents: s.accents, near: i.geometry, make: e }), Wo.set(t, i);
  }
  return i.clone();
}
const Gn = () => ze("utility-belt", (t) => {
  t.shell(Me, [[-0.072, 0.199, 0.162], [-0.059, 0.208, 0.168], [-5e-3, 0.211, 0.167], [8e-3, 0.204, 0.163]], 7e-3, 44);
  for (const e of [-1, 1]) {
    for (let i = 0; i < 2; i++) {
      const s = e * (0.081 + 0.068 * i), o = -0.165 + i * 0.035;
      t.pad(Pe, [s, -0.035, o], [0.065, 0.115, 0.051], [0, -e * (0.34 + 0.42 * i), 0], 0.011), t.pad(ue, [s, -6e-3, o - 0.023], [0.067, 0.053, 0.019], [0.17, -e * (0.34 + 0.42 * i), 0], 6e-3), t.pad(Y, [s, -0.03, o - 0.032], [0.019, 0.05, 9e-3], [0, -e * 0.37, 0], 2e-3), t.stitch(pe, [[s - 0.021, -0.077, o - 0.026], [s + 0.021, -0.077, o - 0.026]], 8e-4, 4e-3);
    }
    t.pad(N, [e * 0.19, -0.039, -0.093], [0.042, 0.125, 0.082], [0, e * 0.4, 0.04], 0.011), t.pad(pe, [e * 0.204, -0.029, -0.104], [0.027, 0.023, 0.052], [0, e * 0.4, 0.04], 4e-3);
  }
  t.pad(pe, [0, -0.033, -0.18], [0.081, 0.059, 0.022], [0, 0, 0], 6e-3), t.pad(N, [0, -0.033, -0.193], [0.066, 0.046, 6e-3], [0, 0, 0], 3e-3), t.pad(J, [0, -0.032, -0.197], [0.034, 6e-3, 3e-3], [0, 0, 0], 1e-3);
}), $r = () => ze("woven-carrier", (t) => {
  for (const e of [-1, 1]) {
    const i = (s, o) => [e * (0.021 + 0.155 * s + 0.018 * o), 0.069 + o * 0.252 + 0.014 * s, -0.162 - 0.036 * Math.sin(Math.PI * o) + 0.033 * s ** 2];
    t.sheet(N, 12, 16, i);
    for (let s = 0; s < 4; s++) {
      const o = 0.1 + s * 0.21;
      t.sheet(s === 3 ? Y : ue, 20, 6, (n, a) => {
        const [r, l, h] = i(n, o + a * 0.113);
        return [r, l, h - 9e-3 - 3e-3 * Math.abs(Math.sin(n * 4 * Math.PI))];
      });
      for (let n = 0; n < 4; n++) {
        const [a, r, l] = i((n + 0.5) / 4, o + 0.059);
        t.pad(s === 3 && n === 1 ? J : Me, [a, r, l - 0.015], [0.028, 0.018, 6e-3], [0, -e * 0.16, 0], 2e-3);
      }
    }
    for (const s of [0.015, 0.972]) t.stitch(pe, Array.from({ length: 12 }, (o, n) => {
      const [a, r, l] = i(s, n / 11);
      return [a, r, l - 8e-3];
    }), 12e-4, 8e-3);
  }
}), Pr = () => ze("hood", (t) => {
  t.shell(N, [[-0.131, 0.109, 0.114, 0.019], [-0.086, 0.126, 0.137, 0.025], [-0.032, 0.137, 0.148, 0.019], [0.015, 0.137, 0.154, 0.01], [0.057, 0.128, 0.145, 0.01], [0.11, 0.105, 0.116, 0.013], [0.14, 0.056, 0.073, 0.02]], 8e-3, 40);
  const e = (s, o) => {
    const n = 2 * Math.PI * s, a = Math.PI * 0.5 * o, r = Math.max(0, Math.cos(n)), l = 0.011 + 0.043 * r * r - 0.059 * (1 - r), h = Math.cos(a), u = h * (5e-3 * Math.sin(6 * n + o * 3.1) + 27e-4 * Math.sin(11 * n - o * 4)) * (1 - o), m = 7e-3 * Math.exp(-((o - 0.042) ** 2) * 185), f = Math.sin(n) * (0.153 + u + m) * h, w = 5e-3 + 0.024 * Math.sin(a) - Math.cos(n) * (0.185 + m + u + 0.014 * r) * h;
    return [f, l + (0.206 - l) * Math.sin(a) - 8e-3 * r ** 6 * (1 - o), w];
  };
  t.sheet(ue, 64, 22, e);
  const i = (s, o, n, a, r = 18) => Array.from({ length: r + 1 }, (l, h) => e(s + n * h / r, o + a * h / r));
  t.piping(N, i(-0.33, 0.012, 0.66, 0, 45), 6e-3), t.stitch(Y, i(-0.31, 0.04, 0.62, 0, 44), 84e-5, 7e-3);
  for (const s of [-1, 1]) {
    const o = [...i(s * 0.086, 0.02, s * 0.042, 0.9), ...i(s * 0.37, 0.92, s * 0.059, -0.86)];
    t.piping(N, o, 27e-4), t.stitch(Y, o.map(([n, a, r]) => [n + s * 2e-3, a + 2e-3, r]), 75e-5, 7e-3);
  }
  t.patch(Y, [[-0.099, 0.02], [0.099, 0.02], [0.079, -0.077], [0.034, -0.123], [-0.031, -0.123], [-0.082, -0.081]], -0.15, 0.098), t.patch(N, [[-0.124, 0.05], [0, 0.09], [0.124, 0.05], [0.092, -0.041], [0.03, -0.076], [-0.03, -0.076], [-0.092, -0.041]], -0.164, 0.07), t.patch(1384230, [[-0.091, -0.031], [0, -0.061], [0.091, -0.031], [0.044, -0.111], [0, -0.135], [-0.044, -0.111]], -0.168, 0.044), t.visor(), t.patch(N, [[-0.038, -0.049], [0, -0.021], [0.038, -0.049], [0.04, -0.083], [0.023, -0.122], [-0.023, -0.122], [-0.04, -0.083]], -0.192, 0.051), t.patch(Y, [[-0.031, -0.052], [0, -0.03], [0.031, -0.052], [0.023, -0.076], [-0.023, -0.076]], -0.197, 0.01);
  for (let s = 0; s < 5; s++) t.pad(s === 4 ? pe : Y, [0, -0.079 - s * 8e-3, -0.194], [0.051 - s * 4e-3, 35e-4, 4e-3]);
  for (const s of [-1, 1]) {
    t.piping(Y, [[0, 0.054, -0.193], [0.076 * s, 0.058, -0.162], [0.128 * s, 0.05, -0.101], [0.143 * s, 0.014, -0.055]], 3e-3), t.piping(ue, [[0.093 * s, 0.14, -0.066], [0.136 * s, 0.101, -0.071], [0.159 * s, 0.026, -0.058], [0.164 * s, -0.086, -0.072]], 0.012), t.pad(N, [s * 0.071, -0.077, -0.161], [0.066, 0.072, 0.052], [0.14, -s * 0.38, -s * 0.32], 0.016), t.oval(Y, [s * 0.075, -0.077, -0.182], [0.036, 0.035, 0.015]), t.oval(N, [s * 0.075, -0.077, -0.187], [0.03, 0.03, 0.014]);
    for (let a = -3; a <= 3; a++) t.pad(a === 0 ? pe : ue, [s * 0.075, -0.077 + a * 6e-3, -0.201 + 8e-4 * a * a], [0.048 - a * a * 2e-3, 28e-4, 3e-3], [0, 0, 0.24 * s]);
    t.pad(J, [s * 0.105, -0.039, -0.159], [5e-3, 0.014, 6e-3]);
    const o = (a, r) => {
      const l = a * 1.52, h = 0.069 + 0.05 * r, u = 4e-3 * Math.sin(6 * l - 3 * r);
      return [s * (h + (0.16 - h) * Math.sin(l) + u), -0.137 + (0.185 - 0.044 * a) * r - 0.012 * Math.sin(a * 3.14), -0.154 + 0.14 * (1 - Math.cos(l)) - 8e-3 * r + u];
    };
    t.sheet(ue, 22, 14, o);
    const n = (a) => Array.from({ length: 13 }, (r, l) => o(a, l / 12));
    t.piping(N, n(0), 7e-3), t.piping(J, n(0).slice(2, 12).map(([a, r, l]) => [a, r, l - 6e-3]), 21e-4), t.stitch(Y, n(0.125)), t.piping(Y, [[s * 0.08, -0.041, -0.171], [s * 0.044, -0.064, -0.174], [0, -0.126, -0.174]], 4e-3);
    for (let a = 0; a < 3; a++) t.pad(N, [s * (0.046 - a * 5e-3), -0.079 - a * 9e-3, -0.172], [0.021, 4e-3, 4e-3], [0, 0, s * 0.55]);
    t.pad(Y, [0.146 * s, 2e-3, -0.018], [0.027, 0.1, 0.079], [0.26, 0, 0], 0.01);
    for (let a = 0; a < 4; a++) t.pad(pe, [0.161 * s, 0.024 - a * 0.013, -0.012], [4e-3, 3e-3, 0.041], [0.26, 0, 0]);
    t.oval(N, [s * 0.139, -6e-3, 0], [0.021, 0.058, 0.043]);
  }
}), Tr = () => ze("jacket", (t) => {
  t.shell(ue, [[-0.09, 0.194, 0.145], [0.01, 0.169, 0.13], [0.052, 0.179, 0.147], [0.091, 0.161, 0.132], [0.19, 0.197, 0.133], [0.27, 0.23, 0.155], [0.33, 0.242, 0.145], [0.377, 0.204, 0.123], [0.42, 0.104, 0.108]], 0.045), t.shell(N, [[0.18, 0.199, 0.151], [0.283, 0.242, 0.169], [0.31, 0.237, 0.17], [0.36, 0.196, 0.137]], 0.02), t.shell(J, [[0.36, 0.118, 0.128], [0.423, 0.159, 0.154], [0.471, 0.164, 0.169]], 0.058), t.shell(N, [[0.337, 0.157, 0.15], [0.385, 0.185, 0.164], [0.415, 0.178, 0.182], [0.443, 0.188, 0.181]], 0.047), t.shell(ue, [[0.425, 0.149, 0.153], [0.454, 0.176, 0.162], [0.478, 0.161, 0.148], [0.49, 0.129, 0.124]], 0.047, 34);
  for (const e of [-1, 1]) {
    t.pad(N, [e * 0.065, 0.158, -0.16], [0.114, 0.119, 0.052], [0.05, 0, e * 0.08], 0.012);
    for (let i = 0; i < 4; i++) t.pad(ue, [e * 0.065, 0.124 + i * 0.023, -0.189], [0.106, 0.015, 8e-3], [0, 0, e * 0.08]), t.pad(Y, [e * 0.062, 0.124 + i * 0.023, -0.194], [3e-3, 0.014, 3e-3]);
    t.pad(pe, [e * 0.137, 0.195, -0.187], [0.037, 0.033, 0.01], [0, 0, -e * 0.19]), t.pad(N, [e * 0.137, 0.195, -0.193], [0.026, 0.018, 6e-3], [0, 0, -e * 0.19]);
    for (let i = 0; i < 7; i++) t.pad(Y, [e * (0.155 + 3e-3 * i), 0.304 + 0.012 * i, -0.167], [0.027, 2e-3, 3e-3], [0, 0, -e * 0.19]);
  }
  t.shell(N, [[-0.04, 0.206, 0.153], [0.017, 0.205, 0.157]]), t.pad(pe, [0, -0.011, -0.157], [0.083, 0.049, 0.015]), t.pad(N, [0, -0.011, -0.166], [0.065, 0.033, 0.011]), t.pad(J, [0, -0.011, -0.173], [0.038, 6e-3, 3e-3]), t.pad(Y, [0, 0.212, -0.159], [9e-3, 0.357, 0.01]);
  for (const e of [-1, 1]) {
    t.patch(he, [[e * 0.061, 0.349], [e * 0.132, 0.392], [e * 0.244, 0.35], [e * 0.194, 0.276], [e * 0.137, 0.266]], -0.152, 0.064), t.pad(N, [e * 0.147, 0.226, -0.151], [0.049, 0.366, 0.022], [0, 0, -e * 0.19]), t.pad(pe, [e * 0.153, 0.261, -0.166], [0.054, 0.064, 0.014], [0, 0, -e * 0.19]), t.pad(N, [e * 0.153, 0.261, -0.176], [0.037, 0.044, 9e-3], [0, 0, -e * 0.19]), t.pad(J, [e * 0.146, 0.19, -0.17], [0.029, 0.056, 0.012], [0, 0, -e * 0.19]), t.piping(N, [[e * 0.124, 0.382, -0.127], [e * 0.179, 0.411, -0.03], [e * 0.169, 0.328, 0.13], [e * 0.115, 0.117, 0.105]], 0.024), t.piping(N, [[e * 0.072, 0.398, -0.164], [e * 0.061, 0.315, -0.195], [e * 0.079, 0.217, -0.182]], 5e-3), t.pad(pe, [e * 0.079, 0.215, -0.183], [8e-3, 0.037, 8e-3]);
    for (let i = 0; i < 2; i++) t.pad(N, [e * (0.082 + i * 0.072), 0.031, -0.146 + i * 0.033], [0.066, 0.118, 0.062], [0, -e * 0.25, 0], 0.014), t.pad(Y, [e * (0.082 + i * 0.072), 0.071, -0.175 + i * 0.033], [0.06, 0.044, 0.024], [0, -e * 0.25, 0]);
    t.pad(he, [e * 0.049, 0.28, -0.176], [0.016, 0.057, 6e-3], [0, 0, -0.55]);
  }
});
function zr(t) {
  return ze("thigh" + t, (e) => {
    e.shell(ue, [[-0.44, 0.079, 0.084], [-0.373, 0.088, 0.09], [-0.347, 0.102, 0.107], [-0.31, 0.091, 0.106], [-0.205, 0.108, 0.122], [-0.115, 0.115, 0.126], [-0.065, 0.106, 0.114], [2e-3, 0.097, 0.096], [0.068, 0.068, 0.068]], 0.043), e.shell(N, [[-0.19, 0.115, 0.129], [-0.155, 0.117, 0.132]]), e.pad(Y, [t * 0.096, -0.219, 0], [0.056, 0.184, 0.16], [0.09, 0, t * 0.042], 0.019), e.pad(N, [t * 0.126, -0.169, -5e-3], [0.016, 0.061, 0.159], [0.09, 0, 0]), e.pad(J, [t * 0.137, -0.15, -0.025], [4e-3, 0.012, 0.077], [0.09, 0, 0]), e.pad(N, [t * 0.065, -0.25, -0.094], [0.04, 0.188, 0.029], [0.03, 0, t * -0.093]), e.pad(pe, [t * 0.063, -0.264, -0.111], [0.039, 0.044, 8e-3]), e.pad(N, [t * 0.063, -0.264, -0.118], [0.023, 0.024, 4e-3]), e.piping(Y, [[t * 0.044, -0.06, -0.095], [t * 0.012, -0.208, -0.124], [-t * 0.046, -0.359, -0.087]], 3e-3), e.shell(N, [[-0.381, 0.095, 0.105], [-0.354, 0.106, 0.113]]);
  });
}
function Ar(t) {
  return ze("shin" + t, (e) => {
    e.shell(ue, [[-0.39, 0.06, 0.073], [-0.32, 0.074, 0.073], [-0.296, 0.07, 0.07], [-0.234, 0.079, 0.084, 0.013], [-0.146, 0.089, 0.092, 0.013], [-0.066, 0.078, 0.079], [0, 0.081, 0.083], [0.047, 0.07, 0.078]], 0.05);
    const i = (o, n) => {
      const a = 2 * n - 1, r = (2 * o - 1) * 1.14, l = 1 - 0.27 * a * a + 0.07 * a;
      return [0.099 * l * Math.sin(r), 0.098 * a + 9e-3 * Math.cos(r), -0.036 - 0.099 * l * Math.cos(r)];
    };
    e.sheet(Me, 28, 18, (o, n) => {
      const [a, r, l] = i(o, n);
      return [a * 1.08, r * 1.11, l + 0.017];
    }), e.sheet(Y, 28, 18, i);
    const s = (o) => Array.from({ length: 17 }, (n, a) => i(a / 16, o));
    for (const o of [0, 1]) e.piping(N, s(o), 4e-3), e.piping(N, Array.from({ length: 13 }, (n, a) => i(o, a / 12)), 5e-3);
    e.sheet(1382688, 20, 16, (o, n) => {
      const [a, r, l] = i(0.15 + 0.7 * o, 0.13 + 0.74 * n);
      return [a, r, l - 3e-3 - 6e-3 * Math.sin(Math.PI * o) * Math.sin(Math.PI * n)];
    });
    for (let o = 0; o < 4; o++) {
      const n = s(0.305 + 0.068 * o).slice(5, 12).map(([a, r, l]) => [a, r, l - 0.01]);
      e.piping(o === 3 ? pe : N, n, 23e-4);
    }
    e.piping(J, s(0.742).slice(6, 11).map(([o, n, a]) => [o, n, a - 9e-3]), 25e-4), e.shell(N, [[-0.174, 0.09, 0.097, 0.014], [-0.14, 0.093, 0.099, 0.013]]), e.shell(J, [[-0.241, 0.083, 0.09, 9e-3], [-0.23, 0.084, 0.091, 0.01]], 0.018), e.pad(N, [t * 0.055, -0.246, -0.059], [0.039, 0.108, 0.018], [0, -t * 0.5, 0]), e.shell(N, [[-0.381, 0.075, 0.078], [-0.316, 0.079, 0.083]]);
  });
}
function Br(t) {
  return ze("shoe" + t, (e) => {
    e.shell(N, [[-0.083, 0.074, 0.153, -0.069], [-0.055, 0.081, 0.164, -0.065], [-0.04, 0.08, 0.16, -0.065]]), e.shell(he, [[-0.069, 0.082, 0.162, -0.065], [-0.039, 0.084, 0.166, -0.065], [-0.018, 0.079, 0.154, -0.061]]), e.shell(ue, [[-0.022, 0.08, 0.16, -0.061], [6e-3, 0.077, 0.155, -0.061], [0.036, 0.075, 0.128, -0.046], [0.059, 0.071, 0.089, -7e-3], [0.095, 0.075, 0.074, 3e-3]], 0.025);
    const i = (o, n) => {
      const a = (o - 0.5) * Math.PI * 0.78;
      return [0.078 * Math.sin(a) * (1 - 0.21 * n), -0.029 + 0.066 * n - 0.016 * n * Math.sin(a) ** 2, -0.088 - (0.144 - 0.052 * n * n) * Math.cos(a)];
    };
    e.sheet(Me, 30, 10, i);
    const s = Array.from({ length: 23 }, (o, n) => i(n / 22, 0.97));
    e.piping(N, s, 3e-3), e.stitch(Y, s.map(([o, n, a]) => [o, n - 4e-3, a - 3e-3]), 8e-4, 8e-3);
    for (let o = 0; o < 5; o++) {
      const n = -0.139 + o * 0.022, a = 0.041 + o * 8e-3;
      e.piping(o === 4 ? J : he, [[-0.045, a - 0.012, n], [0, a, n + 4e-3], [0.045, a - 0.012, n + 0.013]], 4e-3);
    }
    for (const o of [-1, 1]) e.pad(he, [o * 0.066, 0.017, -0.057], [0.02, 0.051, 0.098], [-0.49, 0, 0]), e.pad(J, [o * 0.079, 0.016, -0.05], [9e-3, 0.019, 0.084], [-0.49, 0, 0]);
    e.pad(J, [0, 0.071, 0.069], [0.04, 0.068, 0.012]);
  });
}
class On {
  model = new d.Group();
  joints = [-1, 1].map((e) => {
    const i = new d.Group(), s = new d.Group(), o = new d.Group();
    return i.add(zr(e), s), s.position.y = -0.428, s.add(Ar(e), o), o.position.y = -0.397, o.add(Br(e)), { hip: i, knee: s, ankle: o, side: e };
  });
  firstPerson;
  constructor(e = !1) {
    this.firstPerson = e, e ? this.model.add(ze("waist", (i) => {
      i.shell(N, [[-0.128, 0.175, 0.094], [-0.029, 0.222, 0.153], [0.09, 0.205, 0.148], [0.227, 0.202, 0.152], [0.379, 0.19, 0.156]], 0.036), i.shell(Y, [[0.049, 0.221, 0.16], [0.098, 0.213, 0.163]]), i.pad(N, [0, 0.07, -0.16], [0.133, 0.075, 0.037]), i.pad(pe, [0, 0.074, -0.183], [0.081, 0.036, 0.014]);
    })) : this.model.add(ze("hips", (i) => {
      i.shell(N, [[-0.139, 0.12, 0.099], [-0.094, 0.193, 0.139], [0.011, 0.199, 0.143], [0.083, 0.167, 0.128]], 0.025), i.shell(Y, [[0.019, 0.201, 0.154], [0.051, 0.201, 0.156]]);
    }));
    for (const { hip: i } of this.joints) this.model.add(i);
  }
  pose(e, i, s, o = 0, n = 0, a = 0) {
    const r = this.firstPerson ? 0 : Math.max(0, 1 - i - s - o - a);
    this.model.position.y = 0.902 - 0.031 * r - 0.019 * i * Math.abs(Math.cos(e));
    for (const { hip: l, knee: h, ankle: u, side: m } of this.joints) {
      const f = m * Math.sin(e), w = Math.max(0, m * Math.cos(e)), y = 0.14 + r * (0.31 - m * 0.08) + w * 0.99 * i + s * (m < 0 ? 1.12 : 0.59) + o * 0.77 + a * 2.15, x = (this.firstPerson ? 0.37 : 0.07) + m * 0.095 + r * (0.16 - m * 0.32) + i * (f * 0.61 + w * 0.31) + s * (m < 0 ? 1.03 : 0.31) + o * (0.72 + f * 0.42) + a * 1.14;
      l.position.set(m * (this.firstPerson ? 0.135 : 0.106), 0, 0), l.rotation.set(x, m * -0.09, m * (0.063 + 0.054 * r) + n * f * 0.31), h.rotation.x = -y, u.rotation.x = y - x - s * 0.24 - w * i * 0.41, u.rotation.y = -m * 0.055;
    }
  }
}
const O = 1053723, ye = 2501940, ge = 5397344, Rs = 14483348, os = new d.TextureLoader().load("/materials.webp");
os.wrapS = os.wrapT = d.RepeatWrapping, os.anisotropy = 8;
const Ks = { value: null }, Vn = { value: new d.Vector2() }, Qs = { value: !1 };
function Lr(t, e, i, s, o) {
  e.environmentRotation.setFromQuaternion(s.quaternion.clone().invert()), Vn.value.set(s.projectionMatrix.elements[0], s.projectionMatrix.elements[5]), Ks.value = o, Qs.value = !!o && ui.value >= 2;
  try {
    t.render(e, i);
  } finally {
    Ks.value = null, Qs.value = !1;
  }
}
const qi = { value: 0 }, Hn = K.map((t, e) => {
  const i = new d.MeshPhysicalMaterial({ roughness: 0.37, metalness: 0.54, vertexColors: !0, clearcoat: t.paint ? 0.39 : 0.18, clearcoatRoughness: t.blade ? 0.12 : 0.235, envMapIntensity: 1.13 });
  return i.name = "PFWeapon", Ho.includes("vec3 finishCoat") && (i.onBeforeCompile = (s) => {
    s.uniforms.worldColor = Ks, s.uniforms.realProjection = Vn, s.uniforms.worldReady = Qs, s.uniforms.detailLevel = ui, s.uniforms.paintColor = { value: new d.Color(t.paint) }, s.uniforms.detailColor = { value: new d.Color(t.trim) }, s.uniforms.patternId = { value: e === 0 ? 0 : 1 + (e - 1) % 8 }, s.uniforms.seriesId = { value: t.series ?? 0 }, s.uniforms.variant = { value: t.variant ?? 0 }, s.uniforms.coatTime = qi, s.uniforms.grain = { value: os }, s.vertexShader = `attribute float substrate; varying float frameFinish; varying vec3 vMetal;
` + s.vertexShader.replace("#include <begin_vertex>", `#include <begin_vertex>
 vMetal=position; frameFinish=substrate;`), s.fragmentShader = `uniform float detailLevel; uniform sampler2D worldColor; uniform vec2 realProjection; uniform bool worldReady;
uniform sampler2D grain; varying float frameFinish; varying vec3 vMetal;
` + Ho + `
` + s.fragmentShader.replace("#include <color_fragment>", `#include <color_fragment>
    vec2 metalUv=vec2(vMetal.x+vMetal.z*.88,vMetal.y+vMetal.z*.68-vMetal.x*.17);
    vec3 wear=texture2D(grain,vec2(.51,.01)+fract(metalUv*4.25)*.48).rgb;
    float brushed=texture2D(grain,vec2(.01,.01)+fract(metalUv*vec2(4.,15.))*.48).r;
    float scratch=clamp(wear.r*.64+brushed*.58,0.,1.);
    diffuseColor.rgb=finishCoat(diffuseColor.rgb,vMetal);
    float grooves=sin(vMetal.z*1770.+wear.r*3.1)*(1.-smoothstep(.8,3.,fwidth(vMetal.z*1770.)));
    diffuseColor.rgb*=.63+scratch*1.29+.048*grooves;
    diffuseColor.rgb+=vec3(.055)*smoothstep(.42,.77,scratch);
    float grainFade=1.-smoothstep(.25,1.6,length(fwidth(vMetal*600.)));
    float scuff=grainFade*step(.91,fract(sin(dot(floor(metalUv*vec2(67.,1400.)),vec2(11.45,3.8)))*4337.));
    diffuseColor.rgb+=scuff*.029;
    float microSheen=dot(wear,vec3(.24,.57,.19))+.09*grooves;
    float finishMetal=-1.,finishRough=.5;
    if(frameFinish>.5){
      vec2 twill=vec2(metalUv.x+metalUv.y,metalUv.y-metalUv.x)*178.;
      vec2 weave=fract(twill);
      float fibre=mix(weave.x,weave.y,mod(floor(twill.x)+floor(twill.y),2.));
      float carbon=.58+.72*sin(3.14159*fibre);
      if(frameFinish<1.5){
        diffuseColor.rgb*=mix(1.,carbon,grainFade);
        finishMetal=.42;finishRough=.19;
      }else if(frameFinish<2.5){
        diffuseColor.rgb*=1.+.14*grooves;
        finishMetal=.86;finishRough=.18;
      }else if(frameFinish<3.5){
        diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.45),.048);
        finishMetal=.035;finishRough=.31;
      }else if(frameFinish<4.5){
        diffuseColor.rgb*=1.+grainFade*(.16*cos(metalUv.y*420.)+.24*scuff);
        finishMetal=.71;finishRough=.37;
      }else if(frameFinish>5.5){
        finishMetal=.89;finishRough=.16+.08*scratch;
      }else{
        diffuseColor.rgb*=.72+.35*brushed;
        finishMetal=.018;finishRough=.79;
      }
    }
    `).replace("#include <roughnessmap_fragment>", `#include <roughnessmap_fragment>
    roughnessFactor=finishMetal<0.?clamp(.19+scratch*.68,.2,.62):finishRough+.07*grooves;
    if(liquid>.5)roughnessFactor=.098+.057*scratch;
    `).replace("#include <metalnessmap_fragment>", `#include <metalnessmap_fragment>
    metalnessFactor=finishMetal<0.?.48+.2*smoothstep(.03,.25,length(diffuseColor.rgb)):finishMetal;
    `).replace("#include <normal_fragment_maps>", `#include <normal_fragment_maps>
    vec3 gx=dFdx(vViewPosition),gy=dFdy(vViewPosition);
    normal=normalize(normal+vec3(waterSlope,0.));
    normal=normalize(normal+grainFade*.21*(normalize(gx+vec3(.000001))*dFdx(microSheen)+normalize(gy+vec3(.000001))*dFdy(microSheen)));
    `).replace("#include <emissivemap_fragment>", `#include <emissivemap_fragment>
    totalEmissiveRadiance+=lightInk;
    if(seriesId>.5){
      float glow=.46+.23*sin(4.*coatTime+vMetal.z*21.+variant);
      if(distance(vColor.rgb,detailColor)<.002)totalEmissiveRadiance+=detailColor*glow;
      if(distance(vColor.rgb,paintColor)<.002)totalEmissiveRadiance+=detailColor*.51*coatGlow;
    }
    else if(vColor.g>.91&&vColor.b<.45)totalEmissiveRadiance+=vec3(.69,1.,.05);
    vec3 reflected=reflect(-normalize(vViewPosition),normal);
    float edgeLight=pow(max(0.,1.-abs(dot(normal,normalize(vViewPosition)))),3.);
    float smoothCoat=1.-roughnessFactor;
    if(worldReady){
      // Project reflected rays into the real resolved scene. Fade smoothly to the
      // physical environment map where a ray exits the player's field of view.
      vec2 uvR=.5+.5*realProjection*reflected.xy/max(.055,-reflected.z);
      float border=max(abs(uvR.x-.5),abs(uvR.y-.5));
      float coverage=(1.-smoothstep(.38,.5,border))*smoothstep(.03,.24,-reflected.z);
      vec2 dx=vec2(1./float(textureSize(worldColor,0).x),0.)*(1.5+roughnessFactor*10.);
      vec2 dy=dx.yx*realProjection.y/realProjection.x;
      vec2 q=clamp(uvR,.025,.975);
      vec3 ambient=texture2D(worldColor,q).rgb*.4;
      ambient+=.15*(texture2D(worldColor,q-dx).rgb+texture2D(worldColor,q+dx).rgb+texture2D(worldColor,q-dy).rgb+texture2D(worldColor,q+dy).rgb);
      float polish=frameFinish>.5&&frameFinish<1.5?.7:metalnessFactor;
      vec3 coatTint=mix(vec3(1.),diffuseColor.rgb,.26);
      totalEmissiveRadiance+=coatTint*min(ambient,vec3(3.))*coverage*(.24+.81*edgeLight)*polish*smoothCoat*smoothCoat;
    }
    totalEmissiveRadiance+=vec3(.021,.036,.055)*edgeLight;
    `);
  }), i;
});
function Un(t) {
  const e = t.debug.onShaderError;
  t.debug.onShaderError = (i, s, o, n) => {
    const a = i.getShaderSource(n) ?? "";
    if (a.includes("PFWeapon") || a.includes("vec3 finishCoat")) for (const r of Hn) r.onBeforeCompile = d.MeshStandardMaterial.prototype.onBeforeCompile, r.needsUpdate = !0;
    e?.(i, s, o, n);
  };
}
const jr = new d.BoxGeometry();
let Fs;
function Hi(t, e = !0) {
  if (e) {
    if (!Fs) {
      const n = new d.PMREMGenerator(bi()), a = new sr();
      Fs = n.fromScene(a, 0.035), a.dispose(), n.dispose();
    }
    t.environment = Fs.texture, t.environmentIntensity = 0.68;
  }
  t.add(new d.HemisphereLight(15069951, 5863320, 1.65));
  const i = new d.DirectionalLight(11001855, 3.8);
  i.position.set(3, 5, 3), t.add(i);
  const s = new d.DirectionalLight(9296639, 5.1), o = new d.DirectionalLight(16750156, 1.9);
  o.position.set(-5, 0.9, 1.2), t.add(o), s.position.set(-5, 3, -4), t.add(s);
}
function Rr(t, e, i) {
  const s = [], o = [];
  let n = 0;
  const a = () => {
    n = s.length;
  }, r = () => {
    o.push(...s.splice(n));
  };
  function l(y, x, v, p, g, P = 0, A = 0, S = 0) {
    const E = Fn(y);
    E.rotateX(P), E.rotateY(A), E.rotateZ(S), E.translate(v, p, g);
    const D = new d.Color(x);
    t.paint && (x === ge || x === 8743242 ? D.set(t.trim) : x === ye && D.lerp(new d.Color(t.paint), t.triple ? 0.34 : 0.13));
    const T = x === i || x === ye || x === 3292486 || x === 3422782;
    T && e && x !== i && D.lerp(new d.Color(at[e].tint), 0.48), E.setAttribute("substrate", new d.BufferAttribute(new Float32Array(E.attributes.position.count).fill(x === 14411244 || x === 9018022 || x === 11452105 ? 6 : T ? e : 0), 1));
    const $ = new d.BufferAttribute(new Float32Array(E.attributes.position.count * 3), 3);
    for (let z = 0; z < $.count; z++) $.setXYZ(z, D.r, D.g, D.b);
    E.setAttribute("color", $), s.push(E);
  }
  function h(y, x, v, p, g, P, A, S = 0, E = 4e-3, D = 0) {
    const T = E ? new oi(g, P, A, 1, E) : jr.clone().scale(g, P, A);
    l(T, y, x, v, p, S, 0, D);
  }
  function u(y, x, v, p, g) {
    l(new d.CylinderGeometry(p, p, g, 32), y, 0, x, v, Math.PI / 2);
  }
  function m() {
    const y = new d.Mesh(Et(s), Hn[K.indexOf(t)]);
    if (o.length) {
      const x = new d.Mesh(Et(o), y.material);
      x.name = "magazine", y.add(x);
    }
    return y;
  }
  function f(y, x, v, p = 4e-3) {
    const g = new d.Shape(v.map(([A, S]) => new d.Vector2(-A, S)));
    g.closePath();
    const P = new d.ExtrudeGeometry(g, { depth: x - p * 2, bevelEnabled: !0, bevelSegments: 3, bevelSize: p, bevelThickness: p });
    l(P, y, -x * 0.5 + p, 0, 0, 0, Math.PI / 2);
  }
  function w(y, x, v, p, g, P, A = 16) {
    l(new d.CylinderGeometry(g, g, P, A), y, x, v, p, 0, 0, Math.PI / 2);
  }
  return { box: h, barrel: u, mesh: m, profile: f, stud: w, part: l, begin: a, detach: r };
}
const Nt = /* @__PURE__ */ new Map();
function Mt(t) {
  const e = Rt(t), i = [t.gun, e, t.scope, t.mod ?? 0, t.skin ?? 0, +!!t.laser].join(":"), s = Nt.get(i);
  if (s) return s.clone();
  const o = K[t.skin ?? 0] ?? K[0], n = t.gun, a = kt(n), r = pt[n] === 1, l = Ss(n), h = pt[n] === 4, u = pt[n] === 5, m = o.paint || (e ? at[e].tint : [6515052, 4409935, 7761499, 5529690, 6906701, 9149342, 4810864, 7685691, 7754042, 4346469, 7826265, 7640195, 5728084, 9602933, 3622990, 5854064, 5986130, 13752285, 8209968, 3172727, 11847375, 11847375][t.gun]), { box: f, barrel: w, mesh: y, profile: x, stud: v, part: p, begin: g, detach: P } = Rr(o, e, m);
  if (Ge(n)) {
    Cr({ part: p, profile: x, stud: v }, n === je, o);
    const k = y();
    return k.name = "blade", Xo(i, k);
  }
  const A = a ? 0.069 : h ? 0.098 : 0.085, S = a ? 0.068 : 0.089, E = S - ae[t.gun].length, D = a ? E + 0.022 : [0, -0.346, -0.515, -0.545, -0.58, -0.776, -0.419, -0.59, -0.583, -0.49, 0, -0.566, -0.594, 0, -0.369, -0.399, -0.62, -0.803, -0.414, -0.515][n], T = (D + S) / 2;
  x(ye, 0.069, [[0.064, 8e-3], [0.079, -0.027], [0.05, -0.045], [0.066, -0.108], [0.095, -0.205], [0.09, -0.218], [-1e-3, -0.203], [-0.021, -0.085], [-0.035, -0.068], [-0.05, -0.068], [-0.064, -0.025]], 9e-3), x(O, 0.078, [[0.098, -0.203], [0.102, -0.223], [-4e-3, -0.211], [-9e-3, -0.192]]);
  for (let k = 0; k < 15; k++) f(3751490, 0, -0.091 - k * 68e-4, 0.017 + k * 18e-4, 0.072, 2e-3, 0.078, -0.14, 1e-3);
  if (x(ye, 0.031, [[-0.127, 0.01], [-0.118, -0.069], [-0.107, -0.085], [-0.016, -0.083], [-0.022, -0.075], [-0.098, -0.072], [-0.109, -0.065], [-0.107, 0]], 2e-3), x(O, 0.016, [[-0.063, -0.012], [-0.068, -0.046], [-0.081, -0.067], [-0.061, -0.057], [-0.05, -0.03], [-0.051, -0.01]], 2e-3), a) {
    g(), f(2501684, 0, -0.153, 0.033, 0.052, 0.14, 0.068, -0.14, 5e-3), f(O, 0, -0.224, 0.044, 0.074, 0.016, 0.093, -0.1, 3e-3);
    for (let k = 0; k < 5; k++) f(ge, -0.026, -0.112 - k * 0.019, 0.017 + k * 26e-4, 3e-3, 6e-3, 0.02, -0.14, 1e-3);
    f(12817750, 0, -0.084, 0.025, 0.023, 0.014, 0.049, 0, 5e-3), P(), x(3422782, 0.073, [[0.052, 8e-3], [0.056, -0.024], [-0.115, -0.026], [-0.132, -0.013], [-0.245, -9e-3], [-0.257, 3e-3], [-0.253, 0.013]], 4e-3), f(O, 0, 0.014, T, A - 2e-3, 0.014, S - D, 0, 5e-3), f(m, 0, 0.047, T, A, 0.057, S - D, 0, 0.011), f(ye, 0, 0.073, T, 0.044, 8e-3, S - D - 8e-3, 0, 3e-3), f(O, 0, 0.048, S + 1e-3, 0.05, 0.05, 9e-3, 0, 7e-3), f(4475212, 0, 0.045, S + 6e-3, 0.037, 0.038, 4e-3, 0, 4e-3), w(O, 0.049, S + 9e-3, 0.01, 4e-3), w(ge, 0.049, S + 0.012, 7e-3, 2e-3), w(10113340, 0.049, S + 0.013, 35e-4, 3e-3);
    for (const k of [-1, 1]) {
      const b = k * 0.014;
      p(new d.CylinderGeometry(25e-4, 25e-4, 2e-3, 8), ge, b, 0.032, S + 9e-3, Math.PI * 0.5), p(new d.CylinderGeometry(15e-4, 15e-4, 2e-3, 6), O, b, 0.032, S + 0.01, Math.PI * 0.5), f(ye, k * 0.024, 0.047, S + 3e-3, 3e-3, 0.041, 4e-3, 0, 1e-3), f(O, 0.018 * k, 0.079, 0.049, 0.015, 9e-3, 0.021, 0, 1e-3), f(14994569, 0.018 * k, 0.079, 0.06, 8e-3, 3e-3, 1e-3, 0, 0);
    }
    for (let k = 0; k < 5; k++) f(1383201, 0, 0.03 + k * 18e-4, S + 85e-4, 0.017, 7e-4, 1e-3, 0, 0);
    f(1383201, 0, 0.071, -0.069, 0.058, 0.017, 0.089, 0, 4e-3), f(7831169, 0, 0.074, -0.068, 0.053, 0.015, 0.077, 0, 5e-3), f(ge, 0, 0.079, -0.033, 0.056, 5e-3, 0.014, 0, 2e-3);
    for (let k = 0; k < 6; k++) f(ge, 0, 0.077, -0.143 - k * 0.016, 0.028, 25e-4, 0.01, 0, 1e-3);
    for (const k of [-1, 1]) {
      const b = A * 0.5 * k;
      for (const [M, C] of [[0.055, 10], [-0.182, 7]]) for (let L = 0; L < C; L++) f(1383201, b, 0.046, M - L * 8e-3, 3e-3, 0.042, 4e-3, -0.24, 1e-3), f(9145737, b, 0.046, M - L * 8e-3 + 24e-4, 32e-4, 0.042, 1e-3, -0.24, 0);
      for (let M = 0; M < 6; M++) f(O, b, -4e-3, -0.155 - M * 0.015, 5e-3, 0.017, 6e-3, 0, 1e-3);
      f(ye, b, 0.021, -0.048, 8e-3, 0.012, 0.09, 0, 3e-3), f(O, b, 2e-3, 7e-3, 0.014, 0.017, 0.033, -0.12, 4e-3);
      for (let M = 0; M < 5; M++) f(ge, b + k * 7e-3, 3e-3, 0.019 - M * 5e-3, 3e-3, 0.013, 2e-3, -0.12, 1e-3);
      for (const M of [-0.099, -0.036, 0.037]) v(O, b, -5e-3, M, 6e-3, 7e-3), v(ge, b + k * 4e-3, -5e-3, M, 37e-4, 2e-3, 6);
      for (let M = 0; M < 2; M++) f(ye, b, 0.048, -0.124 - M * 9e-3, 3e-3, 0.025, 4e-3, -0.45, 1e-3);
    }
    w(O, 0.05, E + 0.013, 0.023, 0.034), w(ge, 0.05, E, 0.018, 9e-3), w(O, 0.05, E - 6e-3, 0.015, 4e-3), w(O, 0.012, D, 0.015, 0.019);
  } else {
    const k = h ? -0.17 : -0.157;
    if (g(), h) {
      v(4409410, 0, -0.132, k, 0.105, 0.173, 26);
      for (const b of [-1, 1]) for (let M = 0; M < 4; M++) v(M % 2 ? ye : ge, (0.087 + M * 2e-3) * b, -0.132, k, 0.1 - M * 0.023, 6e-3, 28);
    } else if (n !== 8 && n !== 18) {
      const b = r ? 0.057 : 0.094, M = l ? 0.137 : r ? 0.275 : 0.218, C = l ? 8e-3 : r ? -0.023 : 0.039;
      x(2238768, 0.057, [[k, -0.02], [k - 5e-3, -M * 0.6], [k - C, -M], [k - b - C, -M + 0.01], [k - b - 6e-3, -M * 0.6], [k - b, -0.012]], 6e-3);
      for (let L = 0; L < 4; L++) f(4409163, 0, -M * 0.54, k - b * 0.13 - L * b * 0.235 - C * 0.38, 0.063, M * 0.66, 6e-3, C / M, 2e-3);
      f(O, 0, -M, k - C - b / 2, 0.067, 0.017, b + 0.012, -0.08, 3e-3);
    }
    P(), x(3292486, A, [[-0.27, 0.018], [-0.254, -0.044], [-0.138, -0.062], [-0.121, -0.028], [0.049, -0.031], [0.082, -6e-3], [0.085, 0.024]], 6e-3), w(ye, 0.04, -0.093, A * 0.52, 0.351), f(m, 0, 0.036, -0.089, A + 3e-3, 0.075, 0.347, 0, 0.014), w(O, 0.039, S + 0.079, 0.034, 0.198), x(ye, 0.073, [[0.113, 0.062], [0.24, 0.062], [0.336, 0.031], [0.336, -0.106], [0.292, -0.107], [0.159, -8e-3], [0.121, -5e-3]], 9e-3), f(O, 0, -0.036, 0.34, 0.084, 0.173, 0.025, 0.046, 6e-3);
    for (let b = 0; b < 10; b++) {
      const M = 0.302 + b * 4e-3;
      f(1514788, 0, 0.038 - b * 2e-3, M, 0.074, 6e-3, 2e-3, 0, 1e-3), f(ye, 0, -0.086 + b * 0.014, 0.352, 0.081, 6e-3, 4e-3, 0, 1e-3);
    }
    for (const b of [-1, 1]) {
      const M = 0.037 * b;
      v(ge, M, 0.014, 0.214, 0.011, 8e-3, 12), v(O, M + b * 4e-3, 0.014, 0.214, 6e-3, 2e-3, 6), f(O, M, 6e-3, 0.282, 5e-3, 0.021, 0.064, 0.16, 2e-3);
      for (let C = 0; C < 7; C++) f(7503227, M + b * 3e-3, 0.011 - C * 14e-4, 0.258 + C * 8e-3, 2e-3, 0.013, 2e-3, 0.18, 0);
      f(2435632, b * 0.039, 0.049, 0.202, 5e-3, 0.022, 0.101, 0, 2e-3);
      for (let C = 0; C < 3; C++) f(C === 0 ? 13011526 : 5003100, b * 0.042, 0.049, 0.23 - C * 0.014, 2e-3, 0.016, 6e-3, 0.44, 6e-4);
    }
    f(m, 0, 0.055, 0.207, 0.079, 0.04, 0.176, 0, 0.015), w(4080972, 0.032, (D - 0.233) / 2, A * 0.56, -D - 0.227), w(ye, 0.032, (E + D) / 2, 0.022, D - E + 0.04), w(O, 0.032, E + 0.043, l ? 0.039 : 0.03, l ? 0.18 : 0.091), w(ge, 0.032, E + 0.016, 0.032, 0.014), w(O, 0.032, E - 5e-3, 0.018, 9e-3);
    for (const b of [-1, 1]) {
      const M = (A * 0.5 + 2e-3) * b;
      for (let C = 0; C < Math.floor((-D - 0.246) / 0.031); C++) {
        const L = D + 0.014 + C * 0.031;
        f(ye, 0, 0.029, L, A + 5e-3, 0.095, 0.03, 0, 0.011), f(O, M, 0.039, L, 0.011, 0.022, 0.023, 0, 4e-3), f(ge, M, 7e-3, L, 0.012, 0.024, 0.016, 0, 3e-3);
      }
      f(O, M, 0.046, -0.091, 0.011, 0.033, 0.145, 0, 7e-3), f(6976375, M + b * 6e-3, 0.046, -0.104, 4e-3, 0.024, 0.094, 0, 4e-3);
      for (const C of [-0.22, -0.167, -0.037, 0.044]) v(O, M, 0.016, C, 9e-3, 0.012), v(ge, M + b * 6e-3, 0.016, C, 6e-3, 4e-3, 8), v(O, M + b * 9e-3, 0.016, C, 3e-3, 2e-3, 6);
      v(O, M, 0.045, 9e-3, 0.018, 0.019), f(ye, M + b * 0.013, 0.039, -5e-3, 0.014, 0.016, 0.044, 0.4, 3e-3), f(16738601, M + b * 0.016, 0.065, 0.016, 5e-3, 4e-3, 8e-3);
    }
    f(O, 0, 0.078, T, 0.053, 0.018, S - D);
    for (let b = S - 0.012; b > D + 0.01; b -= 0.016) f(4343882, 0, 0.089, b, 0.064, 0.012, 0.011, 0, 2e-3);
    f(ye, 0, 0.066, 0.088, 0.119, 0.018, 0.033, 0, 4e-3);
    for (let b = 0; b < 7; b++) f(O, 0, 0.064, 0.077 + b * 4e-3, 0.123, 0.016, 2e-3, 0, 1e-3);
  }
  if (t.gun === 5) {
    w(ge, 0.032, E + 0.206, 0.042, 0.32), w(O, 0.032, E + 0.074, 0.063, 0.149);
    for (let k = 0; k < 5; k++) w(6124157, 0.032, E + 0.02 + k * 0.026, 0.066, 9e-3);
    for (const k of [-1, 1]) f(O, 0.063 * k, -0.021, -0.602, 0.034, 0.045, 0.36, 0.04, 0.01), f(m, 0.064 * k, -0.053, -0.735, 0.044, 0.084, 0.093, 0.12, 0.012), f(14987588, 0.047 * k, 0.054, -0.51, 0.012, 0.026, 0.148);
    f(m, 0, 0.082, 0.208, 0.081, 0.047, 0.155, 0, 0.014), v(ge, 0.082, 0.027, -0.036, 0.025, 0.134), v(O, 0.16, 0.027, -0.036, 0.033, 0.047);
  }
  if (t.gun === 6 || t.gun === 7) {
    const k = t.gun === 6;
    w(O, 0.032, E + 0.054, k ? 0.034 : 0.044, 0.12);
    for (const b of [-1, 1]) {
      f(m, b * 0.046, 0.011, -0.14, 0.017, 0.089, 0.2, 0, 5e-3);
      for (let M = 0; M < 4; M++) f(k ? 8646382 : 16758373, b * 0.056, 0.015, -0.09 - M * 0.028, 5e-3, 0.051, 9e-3, -0.31);
    }
    k || f(O, 0, -0.116, -0.206, 0.087, 0.134, 0.112, 0.12, 0.012);
  }
  if (u) {
    const k = n === 8, b = n === 18, M = E + 0.037, C = -M - 0.24;
    w(ge, 0.032, M + C * 0.5, 0.037, C), w(O, -0.048, M + C * 0.5 + 0.047, 0.032, C - 0.035);
    for (const L of [-1, 1]) if (b && (p(new d.CylinderGeometry(0.036, 0.036, C, 24), ge, L * 0.037, 0.035, M + C * 0.5, Math.PI * 0.5), p(new d.CylinderGeometry(0.03, 0.03, 0.044, 24), O, L * 0.037, 0.035, M, Math.PI * 0.5), f(m, L * 0.056, -0.015, -0.293, 0.026, 0.057, 0.243, 0.07)), k || b) {
      f(O, 0.052 * L, 0.027, -0.139, 0.034, 0.104, 0.219, 0, 0.012);
      for (let G = 0; G < 4; G++) {
        const F = -0.063 - 0.047 * G;
        p(new d.CylinderGeometry(0.018, 0.018, 0.104, 10), 9973283, 0.073 * L, 0.024, F), p(new d.CylinderGeometry(0.019, 0.019, 0.021, 10), 11635267, 0.073 * L, 0.079, F);
      }
    } else {
      g(), f(5332587, 0.05 * L, -0.104, -0.209, 0.027, 0.175, 0.1, -0.06, 8e-3);
      for (let G = 0; G < 3; G++) f(15109170, 0.065 * L, -0.072 - G * 0.029, -0.204, 7e-3, 0.012, 0.084);
      P();
    }
    if (!b) {
      const L = k ? -0.449 : -0.376;
      f(k ? m : ye, 0, -0.016, L, 0.127, 0.123, 0.251, 0, 0.029);
      for (let G = 0; G < 10; G++) f(O, 0, -0.018, L + 0.098 - G * 0.022, 0.132, 0.124, 8e-3, 0, 4e-3);
      w(O, 0.033, E + 0.025, 0.046, 0.062), w(725525, 0.033, E - 0.01, 0.033, 0.013);
    }
  }
  if (n === 10) {
    f(O, 0, -0.224, 0.043, 0.081, 0.099, 0.085, -0.13, 9e-3), f(m, 0, -0.273, 0.048, 0.095, 0.026, 0.107);
    for (let k = 0; k < 4; k++) f(14526791, 0, 0.08, -0.212 - k * 0.022, 0.065, 0.01, 9e-3);
  }
  if (n === 13) {
    w(m, 0.018, -0.073, 0.081, 0.145);
    for (let k = 0; k < 6; k++) {
      const b = k * Math.PI / 3;
      p(new d.CylinderGeometry(0.015, 0.015, 0.129, 12), ye, 0.07 * Math.cos(b), 0.018 + 0.07 * Math.sin(b), -0.068, Math.PI * 0.5);
    }
    f(ge, 0, 0.087, -0.257, 0.047, 0.015, 0.307), f(m, 0, -0.015, -0.293, 0.071, 0.047, 0.253, 0, 0.012), f(O, 0, 0.086, 0.049, 0.026, 0.05, 0.037, -0.47);
  }
  if (n === 11 || n === 12) {
    const k = n === 12;
    f(m, 0, 0.092, 0.218, 0.088, 0.05, 0.159, 0.05, 0.015);
    for (const b of [-1, 1]) {
      f(m, b * 0.046, 0.016, -0.398, 0.029, 0.092, 0.259, 0, 0.016);
      for (let M = 0; M < 6; M++) f(O, b * 0.062, 0.033, -0.31 - M * 0.032, 9e-3, 0.025, 0.02, 0.4);
      k && f(O, b * 0.049, -0.051, -0.62, 0.022, 0.035, 0.272, 0.058);
    }
    k ? w(O, 0.032, E + 0.101, 0.031, 0.18) : f(ye, 0, 0.109, -0.124, 0.043, 0.056, 0.218, 0, 0.012);
  }
  if (n === 14) {
    w(1777700, 0.032, E + 0.116, 0.046, 0.239);
    for (let k = 0; k < 4; k++) w(ge, 0.032, E + 0.025 + k * 0.01, 0.047, 4e-3);
  }
  if (n === 15) {
    f(2696761, 0, 0.066, -0.237, 0.103, 0.08, 0.28, 0, 0.022), f(O, 0, 0.108, -0.229, 0.063, 0.024, 0.299);
    for (const k of [-1, 1]) {
      for (let b = 0; b < 6; b++) f(11175420, k * 0.054, 0.073, -0.121 - b * 0.037, 9e-3, 0.029, 0.013, 0.21);
      f(m, k * 0.048, -0.037, -0.326, 0.023, 0.163, 0.072, -0.29, 0.018);
    }
  }
  if (n === 16) {
    for (let k = 0; k < 6; k++) {
      const b = Math.PI * k / 3;
      p(new d.CylinderGeometry(0.021, 0.021, 0.41, 14), ge, 0.061 * Math.cos(b), 0.031 + 0.061 * Math.sin(b), E + 0.205, Math.PI * 0.5);
    }
    for (const k of [0.059, 0.158, 0.33]) w(O, 0.032, E + k, 0.091, 0.042);
    f(m, 0, 0.096, -0.338, 0.137, 0.071, 0.312, 0, 0.016);
  }
  if (n === 17 || n === 19) {
    const k = n === 17;
    for (const b of [-1, 1]) {
      f(m, b * 0.052, 0.05, k ? -0.637 : -0.397, 0.041, 0.107, k ? 0.81 : 0.39, 0, 0.019), f(O, b * 0.073, 0.061, -0.398, 0.012, 0.056, 0.284, 0, 8e-3);
      for (let M = 0; M < 7; M++) f(k ? 13958983 : 6416127, b * 0.081, 0.066, -0.303 - M * 0.031, 7e-3, 0.029, 0.013, 0.27);
      f(O, b * 0.051, 0.022, E + 0.069, 0.063, 0.153, 0.156, 0, 0.014), f(k ? Rs : 8388607, b * 0.051, 0.022, E + 0.015, 0.067, 0.145, 0.015);
    }
  }
  if (t.mod === 1) {
    const k = a ? 0.016 : -0.314;
    f(2964285, 0, a ? -0.13 : -0.079, k, 0.082, 0.14, 0.076, 0.12, 0.014);
    for (let b = 0; b < 5; b++) f(ge, 0, (a ? -0.1 : -0.058) - 0.016 * b, k, 0.085, 6e-3, 0.079, 0.12);
  }
  if ((n === 8 || n === 18) && t.mod && t.mod >= 2) w(t.mod === 2 ? 11830343 : ye, -0.048, E + 0.071, 0.036, 0.16);
  else if (t.mod === 2 || t.mod === 3) {
    g();
    const k = a ? -0.222 : h ? -0.22 : l ? -0.137 : r ? -0.265 : -0.216, b = a ? 0.046 : h ? -0.17 : r ? -0.168 : -0.226, M = t.mod === 3 ? 0.091 : 0.028;
    f(O, 0, k - M * 0.35, b, 0.084, M, 0.091, 0, 9e-3), f(t.mod === 2 ? 14195256 : 7374221, 0, k - M * 0.83, b, 0.091, 0.012, 0.1), P();
  }
  if (t.laser) {
    const { x: k, y: b, z: M } = In(n);
    f(O, k * 0.5, b, M + 0.064, -k, 0.029, 0.073), f(ye, k, b, M + 0.067, 0.04, 0.039, 0.096, 0, 8e-3);
    for (const [C, L, G, F] of [[0.023, 0.018, 0.032, O], [0.012, 0.019, 6e-3, ge], [5e-3, 0.016, 9e-3, O], [0, 0.01, 4e-3, 16722196]]) p(new d.CylinderGeometry(L, L, G, 24), F, k, b, M + C, Math.PI / 2);
    for (const C of [0.041, 0.092]) v(O, k - 0.02, b, M + C, 6e-3, 3e-3, 8);
    f(16722196, k, b + 0.02, M + 0.067, 0.01, 2e-3, 0.025), f(16724770, k, b, M + 0.116, 0.017, 7e-3, 3e-3);
  }
  let $ = 0;
  if (t.scope === 1) {
    const k = a ? 0.081 : 0.097;
    f(O, 0, k, D + 0.023, 0.028, 0.012, 0.025, 0, 2e-3), f(ye, 0, k + 0.013, D + 0.023, 0.012, 0.026, 0.015, 0, 3e-3), w(Rs, k + 0.02, D + 0.032, 33e-4, 4e-3), f(ye, 0, k, S - 0.032, 0.065, 0.012, 0.034, 0, 3e-3);
    for (const b of [-1, 1]) {
      f(O, 0.0215 * b, k + 9e-3, S - 0.029, 0.022, 0.025, 0.025, 0, 3e-3);
      for (let M = 0; M < 4; M++) f(ye, 0.0215 * b, k + 2e-3 + M * 5e-3, S - 0.015, 0.02, 15e-4, 2e-3, 0, 0);
      p(new d.CylinderGeometry(31e-4, 31e-4, 3e-3, 16), Rs, 0.018 * b, k + 0.015, S - 0.013, Math.PI / 2);
    }
  } else {
    const k = t.scope === 8 ? 0.35 : t.scope === 5 ? 0.26 : 0.129;
    f(O, 0, 0.097, -0.038, 0.052, 0.04, 0.102);
    const b = (M, C, L, G, F) => p(wr(L, G, F), M, 0, 0.145, C);
    b(O, -0.046, 0.031, 0.038, k * 0.78), $ = -0.046 + k * 0.43 + 0.038;
    for (const M of [-1, 1]) {
      const C = -0.046 + M * k * 0.43;
      b(ye, C, 0.039, 0.055, 0.064);
      for (let L = 0; L < 7; L++) b(L === 1 ? 11235653 : L === 5 ? ge : O, C + 0.014 - L * 6e-3, 0.053, 0.056, 24e-4);
      b(1514273, C + M * 0.033, 0.04, 0.054, 9e-3), b(ge, C + M * 0.038, 0.0405, 0.0425, 2e-3);
      for (let L = 0; L < 32; L++) {
        const G = L * Math.PI / 16;
        f(L % 4 === 0 ? 12762289 : 5594470, Math.sin(G) * 0.047, 0.145 + Math.cos(G) * 0.047, C + M * 0.038, 16e-4, L % 4 === 0 ? 6e-3 : 32e-4, 9e-4, 0, 0, -G), L % 4 === 0 && f(O, Math.sin(G) * 0.055, 0.145 + Math.cos(G) * 0.055, C + 0.02, 9e-3, 2e-3, 0.013, 0, 7e-4, -G);
      }
    }
    for (const M of [-1, 1]) {
      v(ye, M * 0.048, 0.145, -0.035, 0.022, 0.028, 28), v(ge, M * 0.064, 0.145, -0.035, 0.019, 5e-3, 28), v(O, M * 0.067, 0.145, -0.035, 0.012, 3e-3, 8);
      for (let C = 0; C < 5; C++) f(C === 2 ? 16625458 : 9213851, M * 0.039, 0.139 + C * 4e-3, -0.012, 3e-3, 15e-4, C === 2 ? 0.012 : 6e-3, 0, 0);
    }
    p(new d.CylinderGeometry(0.024, 0.024, 0.035, 32), ye, 0, 0.195, -0.04);
    for (let M = 0; M < 4; M++) p(new d.CylinderGeometry(0.025, 0.025, 2e-3, 32), ge, 0, 0.21 - M * 6e-3, -0.04);
  }
  if ((o.series ?? 0) >= 17) xr(p, o, A, D, S);
  else if (o.paint) for (const k of [-1, 1]) {
    for (let M = 0; M < 3; M++) f(o.trim, (A / 2 + 3e-3) * k, 0.041, -0.06 - 0.025 * M, 7e-3, 0.048, 9e-3, -0.44, 1e-3);
    if (o.series) {
      const M = A * 0.5 + 0.013, C = o.variant ?? 0, L = a ? 0.8 : 1, G = k * M;
      if (v(O, G, 0.036, -0.018, 0.036, 0.032), v(o.trim, k * (M + 0.017), 0.036, -0.018, 0.029, 8e-3), v(o.paint, k * (M + 0.022), 0.036, -0.018, 0.022, 6e-3), o.series === 1) for (let F = 0; F < 3 + C; F++) {
        const W = (0.07 + 0.036 * Math.sin(Math.PI * (F + 1) / (4 + C)) + 7e-3 * C) * L, j = new d.OctahedronGeometry(1).scale(0.015, W * 0.59, 0.026);
        p(j, F % 2 ? o.paint : o.trim, G + k * 8e-3, 0.055 + W * 0.22, -0.119 + F * 0.031, 0.45, 0, -k * 0.19);
      }
      else if (o.series === 2) {
        for (let F = 0; F < 4 + C; F++) {
          const W = new d.Shape(), j = L * (0.088 + F * 8e-3);
          W.moveTo(0, 0), W.bezierCurveTo(0.014, 0.028, 0.043, j * 0.7, 0.024, j), W.quadraticCurveTo(-0.022, j * 0.43, 0, 0);
          const ve = new d.ExtrudeGeometry(W, { depth: 6e-3, bevelEnabled: !1, curveSegments: 7 });
          p(ve.rotateY(-Math.PI / 2), F % 2 ? o.paint : o.trim, G + k * 6e-3, 0.04, 0.031 - 0.027 * F, 0.84, 0, -k * 0.3);
        }
        p(new d.IcosahedronGeometry(0.019, 0), o.trim, k * (M + 0.029), 0.036, -0.018);
      } else if (o.series === 3) {
        const F = k * (M + 0.023);
        for (let W = 0; W < 2 + Math.floor(C / 2); W++) {
          const j = L * (0.046 + W * 0.018), ve = new d.TorusGeometry(j, 39e-4, 6, 40, Math.PI * (1.34 + 0.1 * W));
          p(ve.rotateZ(0.44 + W * 2.7), o.trim, F, 0.049, -0.018, 0, Math.PI / 2);
          const X = 0.44 + W * 2.7;
          p(new d.OctahedronGeometry(0.011), o.trim, F, 0.049 + Math.sin(X) * j, -0.018 - Math.cos(X) * j);
        }
        p(new d.IcosahedronGeometry(0.021, 1), o.trim, F, 0.036, -0.018);
      } else {
        const F = 3 + (o.series - 4) % 6, W = k * (M + 0.026);
        v(O, W, 0.036, -0.018, 0.021, 4e-3, F);
        for (let j = 0; j < F; j++) {
          const ve = 2 * Math.PI * j / F + o.series * 0.71;
          f(o.trim, W + k * 25e-4, 0.036 + 0.013 * Math.cos(ve), -0.018 + 0.013 * Math.sin(ve), 2e-3, 0.01, 4e-3, ve + 0.27, 7e-4);
        }
        v(o.trim, W + k * 3e-3, 0.036, -0.018, 5e-3 + 1e-3 * C, 5e-3, F);
      }
      continue;
    }
    if (!o.series) {
      const M = (t.skin ?? 0) % 5, C = k * (A * 0.5 + 6e-3);
      for (let L = 0; L < 3 + M; L++) {
        const G = L * Math.PI * 2 / (3 + M);
        f(L % 2 === 0 ? o.trim : ge, C, 0.03 + 0.026 * Math.cos(G), -0.011 + 0.026 * Math.sin(G), 0.01, 0.021, 8e-3, G + 0.35, 2e-3);
      }
      v(o.trim, C, 0.03, -0.011, 0.013, 0.012, 3 + M);
    }
    if (o.jumps === 4) for (let M = 0; M < 4; M++) p(new d.OctahedronGeometry(0.034).scale(0.48, 1 + M * 0.25, 0.73), M % 2 ? m : o.trim, k * (A * 0.5 + 0.014), 0.049, -0.129 + M * 0.037, 0.55, 0, -k * 0.19);
    if (!o.triple) continue;
    const b = A / 2 + 0.012;
    v(o.trim, k * b, 0.036, -0.036, 0.029, 0.03), v(1526915, k * (b + 0.016), 0.036, -0.036, 0.016, 5e-3);
    for (let M = 0; M < 7; M++) {
      const C = new d.Shape(), L = (0.216 - 0.013 * M) * (a ? 0.82 : 1);
      C.moveTo(0, 0), C.bezierCurveTo(0.039, 0.032, 0.029, L * 0.68, -9e-3, L), C.bezierCurveTo(-0.01, L * 0.63, -0.045, 0.045, 0, 0);
      const G = new d.ExtrudeGeometry(C, { depth: 4e-3, curveSegments: 9, bevelSegments: 2, bevelThickness: 1e-3, bevelSize: 1e-3 });
      p(G.rotateY(Math.PI * 0.5), M === 0 ? o.trim : M % 2 ? 16383487 : 11919615, k * (b + 3e-3 * M), 0.045, -0.042 + 6e-3 * M, 0.59 + M * 0.142, k * 0.29, -k * 0.148);
    }
  }
  const z = y();
  return $ && z.add(Mr($)), Xo(i, z);
}
function Xo(t, e) {
  if (Nt.size >= 20) {
    const i = Nt.keys().next().value;
    Nt.get(i).geometry.dispose();
    const s = Nt.get(i).getObjectByName("magazine");
    s instanceof d.Mesh && s.geometry.dispose(), Nt.delete(i);
  }
  return Nt.set(t, e), e.clone();
}
let Ji;
const Qt = /* @__PURE__ */ new Map();
function bi() {
  return Ji || (Ji = new d.WebGLRenderer({ antialias: !0, alpha: !0 }), Un(Ji)), Ji;
}
function Lt(t) {
  const e = JSON.stringify({ ...t, sights: void 0 });
  if (Qt.has(e)) return Qt.get(e);
  const i = bi();
  i.setSize(840, 360, !1);
  const { scene: s, camera: o } = Wn(t);
  i.render(s, o);
  const n = i.domElement.toDataURL();
  return Qt.size >= 60 && Qt.delete(Qt.keys().next().value), Qt.set(e, n), n;
}
function Wn(t) {
  const e = new d.Scene();
  Hi(e);
  const i = Mt(t);
  i.rotation.set(0.04, 1.28, -0.05);
  const s = new d.Box3().setFromObject(i);
  i.position.sub(s.getCenter(new d.Vector3()));
  const o = s.getSize(new d.Vector3()), n = Math.max(o.x * 1.08, o.y * 2.45), a = new d.OrthographicCamera(-n / 2, n / 2, n * 3 / 14, -n * 3 / 14, 0.01, 10);
  return a.position.z = 3, e.add(i), { scene: e, camera: a };
}
function Fr(t, e) {
  if ((K[e.skin ?? 0].series ?? 0) < 17) return;
  const i = Wn(e), s = bi(), o = t.querySelector("img");
  if (!o) return;
  const n = document.createElement("canvas");
  n.className = "liveSkin", n.width = 840, n.height = 360;
  const a = n.getContext("2d");
  if (!a) return;
  t.append(n);
  let r = 0;
  const l = (h) => {
    n.isConnected && (requestAnimationFrame(l), !(s.domElement.isConnected || document.hidden || h - r < 40 || !n.clientWidth) && (r = h, qi.value = h * 1e-3, (s.domElement.width !== 840 || s.domElement.height !== 360) && s.setSize(840, 360, !1), s.render(i.scene, i.camera), a.clearRect(0, 0, 840, 360), a.drawImage(s.domElement, 0, 0), o.style.visibility = "hidden"));
  };
  requestAnimationFrame(l);
}
const eo = (t) => "#" + t.toString(16).padStart(6, "0");
function Xn(t) {
  const e = K[t], i = At(t);
  return `<i class="swatch" style="--ink:${eo(e.paint || 5333876)};--rim:${eo(e.trim || 11977933)}"></i><span><small style="color:${wo[i]}">${t ? Ft[i] : "Factory"}</small><b>${e.name}</b></span>`;
}
function qr(t, e, i, s, o) {
  const n = document.createElement("dialog");
  n.className = "finishPicker", n.setAttribute("aria-label", "Skin library");
  const a = Ge(e.gun), r = K.map((x, v) => v).filter((x) => Ta(x, a) && s(x));
  n.innerHTML = `<header><div><small>${ae[e.gun].name} &nbsp; / &nbsp; ${r.length - 1} owned</small><h2>Skin library</h2></div><button aria-label="Close skin library">✕</button></header>
 <div class="pickerBody"><div class="skinIndex"><input type="search" aria-label="Search owned skins" placeholder="Search name, collection or perk"><div class="skinList"></div></div>
 <div class="skinStage"></div></div>`, t.append(n);
  const l = n.querySelector(".skinList"), h = n.querySelector(".skinStage"), u = n.querySelector("input"), m = e.skin ?? 0;
  let f = m;
  const w = (x) => {
    f = x;
    for (const p of l.querySelectorAll("button")) p.setAttribute("aria-pressed", String(Number(p.dataset.id) === x));
    const v = K[x];
    h.style.setProperty("--rim", eo(v.trim || 11977933)), h.innerHTML = `<small style="color:${wo[At(x)]}">${x ? Ft[At(x)] : "Factory"} &nbsp; / &nbsp; ${v.series ? hs[v.series] : v.level > 1 ? "Battle Pass" : x ? "Shop" : "Standard"}</small>
   <div class="skinArt">${i ? '<img alt="" src="' + Lt({ ...e, skin: x }) + '">' : ""}</div>
   <h3>${v.name}</h3><div class="skinBonuses">${(x ? Ai(x) : "Standard handling").split(" · ").map((p) => "<span>" + p + "</span>").join("")}</div>
   <button class="solid" ${x === m ? "disabled" : ""}>${x === m ? "Equipped" : "Equip skin"}</button>`, h.querySelector("button").onclick = () => {
      n.close(), o(x);
    };
  }, y = () => {
    const x = u.value.toLowerCase().trim(), v = r.filter((p) => [K[p].name, hs[K[p].series ?? 0], Ai(p), Ft[At(p)]].join(" ").toLowerCase().includes(x));
    l.innerHTML = v.map((p) => `<button data-id="${p}" aria-pressed="${p === f}">${Xn(p)}${p === m ? "<em>✓</em>" : ""}</button>`).join("") || "<p>No matching skin.</p>", v.length && !v.includes(f) && w(v[0]);
  };
  u.oninput = y, l.onclick = (x) => {
    const v = x.target.closest("button");
    v && w(Number(v.dataset.id));
  }, n.querySelector("header button").addEventListener("click", () => n.close()), n.onclose = () => n.remove(), y(), w(m), n.showModal(), l.querySelector('[aria-pressed="true"]')?.scrollIntoView({ block: "nearest" });
}
function Ir(t, e) {
  return '<div class="numberBar" aria-label="Bind slot">' + t.map((i, s) => `<button title="${ae[i].name} · Assign ${ae[e].name}" data-action="bind-${s}" aria-pressed="${i === e}">${(s + 1) % 10}</button>`).join("") + "</div>";
}
function _r(t, e) {
  const [i, s] = e.split("-"), o = Number(s);
  return Number.isInteger(o) ? i === "frame" && at[o] ? { ...t, material: o, carbon: o === 1 } : i === "zoom" && [1, 2, 5, 8].includes(o) ? { ...t, scope: o } : i === "mod" && Yt[o] ? { ...t, mod: o } : t : t;
}
function Nr(t, e, i = 0) {
  const s = Bi(t, i), o = Bi(e, i), n = [s.pellets > 1 ? ["pellets", c("Pellets × damage"), " × " + s.damage, 12] : ["damage", c("Damage"), "", 100], ["rpm", c("Rate of fire"), " rpm", 1200], ["sprint", c("Sprint"), " m/s", 11.2], ["height", c("Jump height"), " m", 3.5], ["endurance", c("Sprint time"), " s", 10.4], ["climb", c("Climb"), " m/s", 7], ["reach", c("Climb limit"), " m", 9], ["safe", c("Safe drop"), " m", 11.5], ["kick", c("Recoil"), "", 3.3, !0], ["ammo", c("Magazine"), "", 112], ["reload", c("Reload"), " s", 4.2, !0], ["mass", c("Weight"), " kg", 8.5, !0]];
  return s.health > 100 && n.unshift(["health", "Solo HP", "", 120]), s.jumps > 2 && n.unshift(["jumps", "Jumps", "×", 5]), n.filter(([a]) => s.type !== "Knife" || !["kick", "reload", "ammo"].includes(a)).map(([a, r, l, h, u]) => {
    const m = Number(s[a]), f = Number(o[a]), w = m !== f && m.toFixed(2) === f.toFixed(2) ? 3 : 2, y = (f - m) * (u ? -1 : 1);
    return { key: a, label: r, unit: l, old: +m.toFixed(w), value: +f.toFixed(w), rating: Math.abs(y) < 1e-6 ? "same" : y > 0 ? "better" : "worse", percent: Math.min(100, f / h * 100), origin: Math.min(100, m / h * 100) };
  });
}
function Gr(t, e, i = 0) {
  const s = t.querySelector(".statList"), o = t.querySelector(".materialTitle small"), n = t.querySelector(".previewArt b"), a = t.querySelector(".upgradeHint"), r = a.innerHTML, l = (h) => {
    const u = _r(e, h);
    o.innerHTML = Xs(Rt(u)).split(" · ").map((w, y) => '<span class="' + (Rt(u) ? y ? "loss" : "gain" : "") + '">' + w + "</span>").join(" · "), a.innerHTML = h.startsWith("mod-") ? Jn(u.mod ?? 0) : r;
    const m = Nr(e, u, i), f = m.find((w) => w.key === "mass");
    n.textContent = f.value.toFixed(2) + " kg", n.dataset.change = f.rating, s.innerHTML = m.map((w) => {
      const y = w.rating !== "same", x = y ? `<del>${w.old}</del> <b>${w.value > w.old ? "↑" : "↓"}</b> ` : "";
      return `<div class="statLine" data-change="${w.rating}"><label>${w.label}</label><span>${x}${w.value}${w.unit}</span>
     <div class="meter"><div style="width:${w.percent}%"></div>${y ? `<i style="left:${w.origin}%"></i>` : ""}</div></div>`;
    }).join("");
  };
  l("");
  for (const h of t.querySelectorAll(".preview .choice button")) {
    const u = h.dataset.action ?? h.dataset.preview ?? "", m = () => l(u), f = () => l("");
    h.addEventListener("pointerenter", m), h.addEventListener("focus", m), h.addEventListener("pointerleave", f), h.addEventListener("blur", f);
  }
}
function Jn(t) {
  return Yt[t].description.split(". ").map((e, i) => '<span class="' + (t ? i ? "loss" : "gain" : "") + '">' + e + "</span>").join(" · ");
}
const ms = K.find((t) => t.blade && t.name === "Feather"), Zn = Fe.filter((t) => !t.price && t.level > 1).map((t) => t.level).join(", "), fs = (t) => String(t).replace(/\B(?=(\d{3})+(?!\d))/g, " "), Or = [{ title: "První kroky", icon: "keys", tip: "Zkus v Practice proběhnout první žlutou bránou. Na druhé straně arény Skyline najdeš terče.", rows: [["W A S D", "Pohybuj se po aréně. Myší nebo šipkami otáčíš pohled."], ["Levý Alt", "Zamkni kurzor do hry. Klávesou Esc otevřeš pauzu."], ["Shift", "Při pohybu drž Shift pro sprint. Když ti dojde výdrž, přejdi na chvíli do chůze."], ["G", "Schovej dlouhou zbraň na záda, pistoli nebo nůž k opasku. Dalším G zbraň vytáhneš."]] }, { title: "Skok a lezení", icon: "challenge", tip: "Zkus vyskočit na střechu. Během lezení vidíš, kolik metrů ti zbývá. Lehčí výbava ti usnadní výstup.", rows: [["Mezerník", "Skoč. Ve vzduchu stiskni mezerník znovu pro dvojskok."], ["W + mezerník", "Drž obě klávesy proti zdi. Nízkou překážku přeskočíš, po vysoké začneš lézt."], ["Hrana zdi", "Drž dál. Hráč si schová zbraň a přitáhne se nahoru, pokud má nad sebou místo."], ["Odskok", "Během lezení pusť mezerník a stiskni ho znovu. Odrazíš se od stěny."]] }, { title: "Dopad a překážky", icon: "bolt", tip: "Na pruhované trampolíně tě čeká odraz do výšky. Ve vzduchu nasměruj dopad na další plošinu.", rows: [["Ctrl / C", "Drž pro přikrčení. Stiskni při sprintu pro skluz."], ["Kotoul", "Stiskni Ctrl v posledních 0,35 sekundy před dopadem. Kotoul sníží poškození."], ["E", "U vysoké hrazdy drž E pro přítah. Pusť E pro spuštění dolů nebo odskoč mezerníkem."], ["Ve vodě", "Plav pomocí WASD. Klávesou C se ponoříš a mezerníkem se vynoříš."]] }, { title: "Trénink v aréně", icon: "practice", tip: "V Practice si vyzkoušej střelbu na terč ze země a ve skoku. Číslo po zásahu soupeře ukazuje způsobené poškození.", rows: [["Start", `Začínáš s pistolí ${ae[0].name} a samopalem ${ae[1].name}. Zbraň si vyber v Loadout.`], ["Myš", "Levým tlačítkem střílíš, pravým míříš. Za letu má střelba větší rozptyl."], ["R", "Přebij. Když vystřílíš celý zásobník, hráč ho odhodí a sáhne k opasku pro nový."], ["F", "Zapni palbu botů. Vyřazení boti zůstanou mimo hru, dokud znovu nestiskneš F."]] }, { title: "Výbava na klávesách", icon: "loadout", tip: "Vyzkoušej Quick key. Přiřaď samopal na 1 a po odemčení brokovnici na 2. Přiřazení se uloží na tomto zařízení.", rows: [["B", "V sólové hře otevři Loadout a vyber odemčenou zbraň."], ["Quick key", "Klikni na číslo 1 až 9 nebo 0 u vybrané zbraně. Pokud už má číslo, vymění si místa s původní zbraní."], ["1 až 0", "Stiskni ve hře přiřazenou číslici. V multiplayeru můžeš měnit výbavu při čekání na návrat do hry."], ["KNIFES", `Na úrovni ${qe[Xe]} získáš nůž ${ae[Xe].name}. Na úrovni ${qe[je]} získáš dvojici ${ae[je].name}. Levým tlačítkem útočíš rychle, pravým silněji a pomaleji. U dýk střídáš ruce.`]] }, { title: "Úpravy zbraně", icon: "settings", tip: `Materiály podle úrovně ${[...at].sort((t, e) => t.level - e.level).map((t) => t.level + " · " + t.name).join(" / ")}. Větší optika přidá hmotnost.`, rows: [["Frame material", "Zvol materiál rámu. Zelená ukazuje výhodu, červená nevýhodu. Lehčí výbava zrychlí sprint a zvýší skok."], ["Optic", `Začínáš s 1×. Optiku 2× získáš na úrovni ${St[2]}, 5× na ${St[5]} a 8× na ${St[8]}. Pro každou nastav vlastní kříž.`], ["Attachment", "Vyber jeden doplněk pro stabilitu, rychlost přebití nebo kapacitu zásobníku."], ["Laser", `Na úrovni ${Vt} se ti v Battle Passu odemkne laser. Zapni ho v Loadout u vybrané střelné zbraně.`]] }, { title: "Parkour Challenge", icon: "challenge", tip: `Na první trati zkus čas do ${di[0]} s. Když přitom nikoho nevyřadíš, získáš ${Li(0, 0, di[0]).xp} XP včetně speciálního bonusu.`, rows: [["M / T", "M otevře mapu. Projdi brány v pořadí. T tě vrátí na poslední checkpoint s penalizací 2 sekund."], ["Po smrti", "Mezerníkem okamžitě restartuješ celý level i časomíru. Když počkáš, vrátíš se na checkpoint."], ["Rychlý čas", "Za bronz získáš navíc 25 % základní odměny, za stříbro 50 % a za zlato 100 %. Zlatý limit vidíš u každé trati."], ["Bez eliminací", "Bez eliminací máš +50 % coinů a +20 XP. Se zlatým časem získáš ještě dalších 20 XP."]] }, { title: "Úrovně a odměny", icon: "bolt", tip: "Na liště Battle Passu klikni na číslo úrovně. Uvidíš všechny její odměny i to, které už máš.", rows: [["Eliminace", `Získáš ${Vi} XP a ${Es} coinů za eliminaci. Za zásah hlavy získáš dalších ${ko} coinů i bez eliminace. XP získáš i dokončením Challenge. Za každých ${mt} XP postoupíš o úroveň a dostaneš ${ai} coinů.`], ["Battle Pass", "Odměny se připisují automaticky. Po úrovni 100 dál dostáváš coiny za každou úroveň. Na vybraných úrovních dostaneš další coiny, skin, zbraň nebo doplněk."], ["Weapons", "U zbraně v Loadout uvidíš buď úroveň odemčení, nebo cenu. Zbraně označené Shop koupíš za coiny."], ["Obleky", `Nové obleky se odemykají na úrovních ${Zn}. Vyšší úrovně ti víc odlehčí výbavu.`]] }, { title: "Skiny a bonusy", icon: "shield", tip: `Stupně vzácnosti od nejběžnějšího po nejvzácnější jsou ${Ft.join(", ")}. Vždy platí nejvyšší počet skoků z výbavy.`, rows: [["Skin library", "V Shop → Skin shop si prohlédni živé skiny Water nebo Fire přes Inspect 3D. V Loadout klikni na No skin a potvrď Equip skin."], ["Skin shop", "V kolekci si vyber konkrétní skin a zkontroluj cenu a bonusy. Některé skiny přidají v sólové hře 20 HP nebo zvýší poškození."], ["Skoky", "Vzácné skiny umožní tři nebo čtyři skoky. Pro každý další skok ve vzduchu znovu stiskni mezerník."], ["Feather", `V Shop → KNIFES najdeš péřový skin Ultra za ${fs(ms.price)} coinů. S tímto nožem můžeš skočit ${ms.jumps}×.`]] }, { title: "Postava a brnění", icon: "users", tip: "V nabídce Custom Avatar táhni myší pro otočení postavy. Tlačítkem Close-up si prohlédneš masku zblízka.", rows: [["Custom Avatar", "Klikni v lobby na postavu. Změň jméno, vyber oblek a potvrď výběr tlačítkem Save."], ["Angel", `Oblek MOST OP SKIN stojí ${fs(Fe[It].price)} coinů. Umožňuje 5 skoků a odlehčí celou zbraň o ${$n} %.`], ["Armor", `V Custom Avatar si kup brnění. V sólu a duelu pohltí až ${ds} bodů poškození střelbou na život. Pád neztlumí. Vzhled si zkus přes Preview armor.`], ["Nastavení", "V ozubeném kole upravíš zvuk, citlivost, zorné pole, rozlišení, detaily i rozmazání pohybu."]] }, { title: "Postav si mapu", icon: "map", tip: "Zkus položit checkpoint na střechu a doběhnout k němu. Mapy se ukládají jen v tomhle profilu na tomto zařízení.", rows: [["Mod IO", "Otevři Local editor. Přetahováním otočíš kameru a kolečkem přiblížíš scénu. Pohled Top usnadní stavbu shora."], ["Stavba", "Vyber díl a klikni do mřížky. Nastav výšku v Top (m), otoč díl klávesou R. Ctrl + Z vrátí poslední změnu."], ["Checkpoint", "Vyber Checkpoint a klikni přímo na horní plochu bloku. Na volné mřížce vznikne samostatná plošina."], ["Play test", "Vyzkoušej trať. Při sprintu se zbraň automaticky schová. Chceš-li mít ruce volné i po zastavení, stiskni G."]] }, { title: "Kam dál", icon: "lobby", tip: "Chceš si něco připomenout? V lobby otevři Settings → Tutorial a vyber kapitolu na horní liště.", rows: [["Parkour Maps", "Prozkoumej venkovní hřiště. Na mapě M se můžeš přesunout na vybrané místo."], ["Multiplayer", "Vytvoř místnost a sdílej kód nebo se připoj kódem kamaráda. Výbavu vyber před startem."], ["Po vyřazení", "Při sledování soupeře můžeš změnit zbraň, vrátit se do lobby nebo nahlásit problém."], ["První hra", "Začni tréninkem v Practice nebo se pusť do první časovky v Parkour Challenge."]] }], xi = [{ title: c("First steps"), icon: "keys", tip: c("Start in Practice. The yellow gates guide you through the Skyline arena. The targets are on the opposite side."), rows: [["W A S D", c("Move. Turn the view with the mouse or the arrow keys.")], [c("Left Alt"), c("Locks the cursor to the game. Esc opens the pause menu.")], ["Shift", c("Sprint while you have stamina. Walking restores it.")], ["G", c("Put a long gun on your back or a pistol on your belt. Press G again to draw it.")]] }, { title: c("Jumping and climbing"), icon: "challenge", tip: c("Run at a wall. While climbing you see how many metres you have left. Light gear makes climbing easier."), rows: [[c("Space"), c("Jump. Press it again in midair for a double jump. Some skins add a third jump.")], [c("W + Space"), c("Hold both keys against a wall. You vault a low obstacle and climb a high one.")], [c("Keep holding"), c("At the top edge you pull yourself up when there is room above you.")], [c("Let go and press"), c("While climbing, press Space again to kick away from the wall.")]] }, { title: c("Landing and obstacles"), icon: "bolt", tip: c("Striped launch pads throw you high. Steer your landing onto the next platform in midair."), rows: [["Ctrl / C", c("Hold to crouch. Press while sprinting to slide.")], [c("Before landing"), c("Press Ctrl in the last 0.35 seconds of a fall. The roll reduces damage.")], ["E", c("On an outdoor playground, hold E at a high bar. Let go to drop down or jump off with Space.")], [c("In water"), c("Swim with WASD, dive with C and swim up with Space.")]] }, { title: c("Loadout and practice"), icon: "loadout", tip: c("In the Loadout, hover over an attachment. Green shows an improvement, red a drawback. A heavier weapon slows you down and lowers the height you can safely fall."), rows: [[c("Mouse"), c("Fire with the left button, aim with the right. Spread is larger in midair. R reloads.")], [c("B / numbers"), c("In solo games, open the loadout or switch weapons with the keys 1–9 and 0.")], [c("Loadout"), c("Choose a material, attachment, optic and crosshair. More zoom adds weight. The laser unlocks at level 50.")], ["F", c("Turn on bot fire in practice. Eliminated bots stay out of the game. Press F again to restore them.")]] }, { title: c("Challenges and rewards"), icon: "shield", tip: `+${Vi} XP / +${Es} C · ${c("Headshot")} +${ko} C · ${mt} XP = +1 LV / +${ai} C · 101–∞`, rows: [[c("Challenge"), c("Land on the numbered platforms in order. Finish without eliminations for half as many coins again.")], ["M / T", c("M opens the map. T takes you back to the start or the last checkpoint. In Challenge, a retry costs 2 seconds.")], [c("Battle Pass"), c("Skins and 200-coin bonuses unlock automatically. The Shop shows the benefits of every collection.")], [c("Custom Avatar"), c("Click your runner. Change your name and suit or buy protection against gunfire. Armor does not soften falls.")]] }, { title: c("What's next"), icon: "map", tip: c("Settings") + " → " + c("Tutorial"), rows: [[c("Parkour Maps"), c("Explore real parkour spots. On the map (M) you can travel to a chosen place.")], ["Mod IO", c("Pick a piece and click the grid. Adjust the height, rotate with R and try Play test. Maps are saved in this browser only.")], [c("Multiplayer"), c("Create a room and share the code, or join with a friend's code. Choose your loadout before the start.")], [c("After elimination"), c("In a duel, while spectating your opponent you can change weapons, return to the lobby or report a problem.")]] }], Vr = [...xi.slice(0, 4), { title: "Quick keys", icon: "keys", tip: "Start with " + ae[0].name + " and " + ae[1].name + ". Your bindings are saved on this device.", rows: [["B", "Choose any unlocked weapon during solo play."], ["Quick key", "Select a weapon and click 1–9 or 0 to assign it. The two weapons swap slots."], ["R", "When empty, your character drops the magazine and reaches for a fresh one."], ["KNIFES", ae[Xe].name + " unlocks at level " + qe[Xe] + ". " + ae[je].name + " unlocks at " + qe[je] + ". Left click for a quick stab, right click for a slower heavy strike. Daggers alternate hands."]] }, { title: "Weapon tuning", icon: "loadout", tip: at.slice().sort((t, e) => t.level - e.level).map((t) => t.level + " · " + t.name).join(" / "), rows: [[c("Frame material"), "Hover to compare changes. Green shows an advantage and red a drawback."], [c("Optic"), "2× at level " + St[2] + ", 5× at " + St[5] + " and 8× at " + St[8] + ". Pick a reticle per optic."], ["Attachment", "Choose one attachment. It can affect recoil, magazine capacity or reload time."], [c("Laser"), "At level " + Vt + ", turn on the laser in Loadout."]] }, { title: "Parkour Challenge", icon: "challenge", tip: "Finish the first course in " + di[0] + " seconds without eliminations for " + Li(0, 0, di[0]).xp + " XP.", rows: [xi[4].rows[1], [c("Space"), "After death, restart immediately. Wait to respawn at the last checkpoint."], ["Time", "Bronze gives 10 XP, silver 20 and gold 40 on top of finish XP."], ["Perfect run", "Zero eliminations adds 20 XP and 50% coins. Gold with zero eliminations adds another 20 XP."]] }, xi[4], { title: "Finishes and bonuses", icon: "shield", tip: Ft.join(" · "), rows: [["Inspect 3D", "Preview the animated Water, Fire, Wind, Demon and Angel finishes in the shop."], ["Skin library", "In Loadout click No skin, choose an owned finish and press Equip skin."], ["KNIFES", "Feather costs " + fs(ms.price) + " coins and grants " + ms.jumps + " jumps. Only the highest jump bonus counts."], ["Solo", "Some finishes also grant extra health or damage in solo modes."]] }, { title: c("Custom Avatar"), icon: "users", tip: "Click the character in the lobby and drag to rotate. Preview armor before you buy.", rows: [["Suits", Zn], ["Angel", fs(Fe[It].price) + " coins · 5 jumps · " + $n + "% lighter weapons."], ["Armor", "Absorbs up to " + ds + " damage per life in solo and duels. Falls bypass armor."], [c("Settings"), "Change language, resolution, quality, field of view, audio or mouse sensitivity."]] }, { title: "Mod IO", icon: "map", tip: "Maps stay in this local profile. Play tests do not award finish XP.", rows: [xi[5].rows[1], ["R / Ctrl + Z", "Rotate the selected part or undo the last change."], [c("Checkpoint"), "Place a checkpoint on the top surface of a block or on the grid."], ["Play test", "Sprint to holster your weapon automatically. Press G to keep your hands free."]] }, xi[5]], Si = us() === "cs" ? Or : Vr;
function Hr(t, e, i = !1) {
  const s = Si[t], o = t === Si.length - 1;
  return e ? `<div class="guideAsk"><h3>${c("Do you really want to skip the tutorial?")}</h3>
 <p>${c("Settings")} → ${c("Tutorial")}</p>
 ${U("keep-guide", c("Continue the tutorial"), "solid")}${U("end-guide", c("Yes, skip it"), "row")}</div>` : `<div class="guideProgress">${Si.map((n, a) => '<button data-action="guide-' + a + '" aria-label="' + n.title + '" title="' + n.title + '" class="' + (a <= t ? "active" : "") + '" ' + (a === t ? 'aria-current="step"' : "") + ">" + String(a + 1).padStart(2, "0") + "</button>").join("")}</div>
 <div class="guideHero">${me(s.icon)}<div><small>${c("Tutorial")} &nbsp; / &nbsp; ${c("{step} of {count}", { step: String(t + 1).padStart(2, "0"), count: Si.length })} &nbsp; · &nbsp; ← →</small><h3>${s.title}</h3></div></div>
 <div class="guideKeys">${s.rows.map(([n, a]) => `<div><kbd>${n}</kbd><span>${a}</span></div>`).join("")}</div>
 <p class="guideTip">${s.tip}</p><div class="guideButtons">
 ${U("skip-guide", c("Skip tutorial"), "skipGuide")}${t ? U("guide-" + (t - 1), c("Back"), "row") : ""}${U(o ? "end-guide" : "guide-" + (t + 1), (o ? i ? c("Settings") : c("To the lobby") : c("Next")) + me("arrow"), "solid")}</div>`;
}
const it = { start: [c("Start"), 7, 7, 2, 5439423], finish: [c("Finish"), 7, 7, 3, 14942016], gate: [c("Checkpoint"), 5, 5, 3, 3794687], pad: [c("Launch pad"), 8, 8, 3, 16756040], deck: [c("Platform"), 5, 5, 2, 7837884], bridge: [c("Bridge"), 3, 10, 3, 10534363], wall: [c("Climb wall"), 7, 1, 6, 16746597], hurdle: [c("Vault rail"), 5, 1, 1, 16435026], steps: [c("Staircase"), 5, 8, 3, 9282047], tower: [c("High-rise"), 8, 8, 9, 12821499], arch: [c("Sky arch"), 8, 4, 6, 15763376], depot: [c("Hangar"), 10, 8, 6, 8837819] }, to = 96;
function Ii(t) {
  return t.replace(/[^\p{L}\p{M}\p{N} _.-]/gu, "").trim().slice(0, 32) || c("New district");
}
function pi(t) {
  const e = (l, h, u) => Math.max(h, Math.min(u, Math.round(l * 2) / 2)), i = ["start", "finish", "pad", "arch", "depot"].includes(t.kind), s = t.kind === "pad" ? 8 : i ? 4 : 1, o = e(t.w, s, 18), n = e(t.d, s, 18), a = e(t.x, -Math.floor(31 - o / 2), Math.floor(31 - o / 2)), r = e(t.z, -Math.floor(31 - n / 2), Math.floor(31 - n / 2));
  return { kind: t.kind, ...t.kind === "gate" && t.mounted === !0 ? { mounted: !0 } : {}, x: a, z: r, w: o, d: n, top: t.kind === "gate" && t.mounted ? Math.min(26, Math.max(0.01, t.top)) : e(t.top, t.kind === "arch" || t.kind === "depot" ? 4 : 0.5, 26), turn: Math.round(t.turn) & 3 };
}
function Ur(t, e, i) {
  const s = Math.min(t.w, e.w), o = Math.min(t.d, e.d), n = (a, r, l) => r + Math.max(-l / 2, Math.min(l / 2, a - r));
  return pi({ ...t, mounted: !0, w: s, d: o, top: e.top, x: n(i.x, e.x, e.w - s), z: n(i.z, e.z, e.d - o) });
}
function rt(t, e = 0, i = 0, s = it[t][3]) {
  const [, o, n] = it[t];
  return pi({ kind: t, x: e, z: i, w: o, d: n, top: s, turn: 0 });
}
function io(t = "Rooftop Relay", e = !1) {
  return { name: Ii(t), parts: e ? [rt("start", 0, 10), rt("finish", 0, -10)] : [rt("start", -6, 16), rt("deck", -6, 9, 2.5), rt("gate", -6, 2, 4), rt("pad", -6, -6, 4), rt("tower", -6, -16, 10), rt("gate", 4, -16, 10), rt("bridge", 10, -10, 10), rt("finish", 10, -1, 10)] };
}
function Wr(t) {
  return !!t && typeof t.name == "string" && Array.isArray(t.parts) && t.parts.length <= to && t.parts.every((e) => e && Object.hasOwn(it, e.kind) && [e.x, e.z, e.top, e.w, e.d, e.turn].every(Number.isFinite)) && ["start", "finish"].every((e) => t.parts.filter((i) => i.kind === e).length === 1);
}
function vs(t) {
  return [t.find((e) => e.kind === "start"), ...t.filter((e) => e.kind === "gate" || e.kind === "pad"), t.find((e) => e.kind === "finish")];
}
function so(t) {
  const { x: e, z: i, top: s, w: o, d: n, turn: a, kind: r } = t, l = a % 2 === 1, h = a >= 2 ? -1 : 1, u = l ? n : o, m = l ? o : n;
  function f(w, y, x, v, p, g = -3) {
    return { x: e + h * (l ? -y : w), z: i + h * (l ? w : y), w: l ? v : x, d: l ? x : v, top: p, bottom: g };
  }
  if (r === "gate" && t.mounted) return [{ ...f(0, 0, u, m, s + 0.045, s), stair: !0 }];
  if (r === "steps") return Array.from({ length: 6 }, (w, y) => ({ ...f(0, m * (0.5 - (y + 0.5) / 6), u, m / 6, s - (6 - y - 1) * Math.min(0.5, s / 6)), stair: !0 }));
  if (r === "arch" || r === "depot") {
    const w = [f(0, 0, u, m, s, s - 0.6)];
    for (const y of [-1, 1]) w.push(f(y * (u / 2 - 0.5), 0, 1, m, s - 0.6));
    return r === "depot" && (w.push(f(0, -m / 2 + 0.5, u - 2, 1, s - 0.6)), w.push(f(0, 0, u - 2, m - 2, s - 3.8, s - 4.3))), w;
  }
  return [f(0, 0, u, m, s, r === "bridge" || r === "deck" || r === "hurdle" ? s - (r === "hurdle" ? 1 : 0.6) : -3)];
}
function Xr(t) {
  const e = vs(t.parts), i = e.map((a) => so(a)[0]), s = [...i, ...t.parts.filter((a) => !e.includes(a)).flatMap(so)], o = e.flatMap((a, r) => a.kind === "pad" ? [r] : []), n = o.map((a) => {
    const r = e[a], l = e[a + 1], h = Math.atan2(l.x - r.x, l.z - r.z), u = Math.sin(h), m = Math.cos(h), f = 2.2 / Math.max(Math.abs(u), Math.abs(m));
    return { x: r.x + f * u, z: r.z + f * m, y: r.top };
  });
  return { name: Ii(t.name), difficulty: "Local", accent: "#55e9fa", description: "Mod IO", platforms: i, checkpoints: i.slice(1), blocks: s, launches: o, pads: n, bots: [] };
}
function Jr(t) {
  for (const [e, i] of t.platforms.entries()) if (t.blocks.some((s) => s !== i && s.bottom < i.top + 1.8 && s.top > i.top - 1e-3 && Math.abs(s.x - i.x) < s.w / 2 + 0.32 && Math.abs(s.z - i.z) < s.d / 2 + 0.32)) return c("{piece} is blocked. Move the overlapping piece.", { piece: e === 0 ? c("Start") : e === t.checkpoints.length ? c("Finish") : c("Gate {gate}", { gate: e }) });
  return "";
}
function Zr(t, e, i) {
  const s = new d.WebGLRenderer({ antialias: !0 }), o = s.domElement;
  o.setAttribute("aria-label", "3D map editor");
  const n = document.createElement("div");
  n.className = "routeLabels", t.append(o, n);
  const a = new d.PerspectiveCamera(43, 1, 0.1, 240), r = new d.Scene(), l = new d.Group(), h = new d.Group();
  r.background = new d.Color(726561);
  const u = new d.GridHelper(64, 64, 5473187, 2177099), m = new d.GridHelper(64, 16, 5867432, 3231077);
  u.position.y = -0.04;
  const f = new d.DirectionalLight(16776172, 2.1);
  f.position.set(-16, 37, 9), r.add(u, m, l, h, f, new d.HemisphereLight(13692415, 4811418, 2.1));
  const w = new or(a, o);
  w.maxPolarAngle = Math.PI * 0.482, w.minDistance = 5, w.maxDistance = 108, w.screenSpacePanning = !1;
  const y = new d.BoxGeometry(), x = new d.EdgesGeometry(y), v = /* @__PURE__ */ new Map(), p = new d.LineBasicMaterial({ color: 14810952 }), g = new d.LineBasicMaterial({ color: 12774655, transparent: !0, opacity: 0.38 }), P = new d.MeshBasicMaterial({ color: 13631266, transparent: !0, opacity: 0.42, depthWrite: !1 }), A = new d.LineDashedMaterial({ color: 9894655, dashSize: 0.66, gapSize: 0.42 });
  let S = [], E, D = [], T, $;
  function z() {
    s.render(r, a), S.forEach((X, ce) => {
      const q = new d.Vector3(X.x, X.top + 0.38, X.z).project(a), R = D[ce];
      R.hidden = q.z > 1 || q.z < -1, R.style.left = 50 + 50 * q.x + "%", R.style.top = 50 - 50 * q.y + "%";
    });
  }
  function k(X = !1) {
    a.position.set(...X ? [0, 86, 0.01] : [31, 43, 43]), w.target.set(0, 3, 0), w.update();
  }
  k(), w.addEventListener("change", z);
  const b = new ResizeObserver(() => {
    a.aspect = t.clientWidth / Math.max(1, t.clientHeight), a.updateProjectionMatrix(), s.setPixelRatio(Math.min(1.7, devicePixelRatio)), s.setSize(t.clientWidth, t.clientHeight, !1), z();
  });
  b.observe(t);
  function M(X, ce, q, R = !1) {
    const H = it[ce.kind][4];
    v.has(H) || v.set(H, new d.MeshStandardMaterial({ color: H, roughness: 0.72 }));
    for (const I of so(ce)) {
      const ee = new d.Mesh(y, q < 0 ? P : v.get(H));
      if (ee.scale.set(I.w, I.top - I.bottom, I.d), ee.position.set(I.x, (I.top + I.bottom) / 2, I.z), ee.userData.index = q, ee.userData.surface = ce.kind === "gate" ? void 0 : I, ee.add(new d.LineSegments(x, R ? p : g)), X.add(ee), R) {
        const ne = new d.Vector3(I.w + 0.08, I.top - I.bottom + 0.08, I.d + 0.08), Ee = new d.LineSegments(x, p);
        Ee.scale.copy(ne), Ee.position.copy(ee.position), X.add(Ee);
      }
    }
  }
  function C(X, ce, q) {
    T = q, o.style.cursor = T ? "crosshair" : "grab", h.clear(), l.clear(), X.forEach((R, H) => M(l, R, H, H === ce)), E?.geometry.dispose(), S = vs(X), E = new d.Line(new d.BufferGeometry().setFromPoints(S.map((R) => new d.Vector3(R.x, R.top + 0.16, R.z))), A), E.computeLineDistances(), l.add(E), D = S.map((R, H) => {
      const I = document.createElement("span");
      return I.textContent = H === 0 ? "START" : H === S.length - 1 ? "FINISH" : String(H) + (R.kind === "pad" ? " ↑" : ""), I.style.setProperty("--pin", "#" + it[R.kind][4].toString(16)), I;
    }), n.replaceChildren(...D), z();
  }
  const L = new d.Vector2(), G = new d.Raycaster(), F = new d.Plane(new d.Vector3(0, 1, 0), 0), W = new d.Vector2();
  function j(X) {
    const ce = o.getBoundingClientRect();
    L.set((X.clientX - ce.left) / ce.width * 2 - 1, 1 - (X.clientY - ce.top) / ce.height * 2), G.setFromCamera(L, a);
  }
  function ve(X) {
    if (!T) return;
    j(X);
    const ce = T.kind === "gate" ? G.intersectObjects(l.children, !1).find((R) => R.object.userData.surface && (R.face?.normal.y ?? 0) > 0.9) : void 0, q = G.ray.intersectPlane(F, new d.Vector3());
    h.clear(), $ = ce ? Ur(T, ce.object.userData.surface, ce.point) : q && Math.max(Math.abs(q.x), Math.abs(q.z)) <= 32 ? pi({ ...T, mounted: !1, x: Math.round(q.x), z: Math.round(q.z) }) : void 0, $ && M(h, $, -1, !0), z();
  }
  return o.addEventListener("pointerdown", (X) => W.set(X.clientX, X.clientY)), o.addEventListener("pointermove", (X) => {
    X.buttons || ve(X);
  }), o.addEventListener("pointerleave", () => {
    h.clear(), z();
  }), o.addEventListener("pointerup", (X) => {
    if (!(X.button !== 0 || Math.hypot(X.clientX - W.x, X.clientY - W.y) > 4)) if (T) ve(X), $ && i($);
    else {
      j(X);
      const ce = G.intersectObjects(l.children, !1).find((q) => q.object instanceof d.Mesh);
      e(ce?.object.userData.index ?? -1);
    }
  }), { update: C, reset: k, focus(X) {
    w.target.set(X.x, X.top, X.z), a.position.copy(w.target).add(new d.Vector3(10, 12, 16)), w.update();
  }, dispose() {
    b.disconnect(), w.dispose();
    for (const X of [u, m]) X.geometry.dispose(), X.material.dispose();
    for (const X of [y, x, g, p, P, A, ...v.values()]) X.dispose();
    E?.geometry.dispose(), s.dispose(), s.forceContextLoss(), t.replaceChildren();
  } };
}
function Yr() {
  const t = Ke("modIO", { active: 0, maps: [] }), e = Array.isArray(t?.maps) ? t.maps.filter(Wr).map((i) => ({ name: Ii(i.name), parts: i.parts.map(pi) })) : [];
  return { maps: e.length ? e : [io()], active: Number.isInteger(t?.active) && e[t.active] ? t.active : 0 };
}
let Kr;
function Qr(t, e) {
  const i = Kr ??= Yr();
  let s = i.maps[i.active];
  const o = document.createElement("div");
  t.append(o), o.className = "builder";
  const n = (b, M, C = "") => `<button data-edit="${b}" title="${C || M}">${M}</button>`, a = Object.keys(it).filter((b) => b !== "start" && b !== "finish");
  o.innerHTML = `
 <div class="buildBar"><select aria-label="${c("Local maps")}" id="myMaps"></select>
 ${n("new", "+ " + c("New"))}${n("copy", c("Save copy"))}${n("remove", c("Delete map"))}
 <span id="saveState" role="status"></span>${n("test", "▶ " + c("Play test"))}</div>
 <div class="parts"><small>${c("Library")}</small>
 ${n("select", "↖ " + c("Select"), c("Select an object"))}
 ${a.map((b) => `<button data-edit="part-${b}" style="--tile:#${it[b][4].toString(16)}"><i></i>${it[b][0]}</button>`).join("")}
 <small>${c("Map name")}</small><input type="text" id="mapName" aria-label="${c("Map name")}" maxlength="32"></div>
 <div class="workbench"><div class="editTools">${n("undo", "↶ " + c("Undo"), "Ctrl + Z")}${n("redo", "↷ " + c("Redo"), "Ctrl + Y")}${n("iso", "3D")}${n("top", c("Top view"))}${n("focus", c("Focus"))}</div>
 <div class="editView"></div><div class="editHint" role="status"></div></div>
 <div class="properties"></div>
 <div class="buildFoot"><b>${c("Local only")}</b> ${c("Drag to orbit · Right drag to pan · Wheel to zoom · R rotate · Del remove · Esc cancel")}</div>`;
  const r = (b) => o.querySelector(b), l = r("#myMaps"), h = r("#mapName"), u = r(".editHint"), m = [], f = [];
  let w = 0, y, x = !1;
  const v = Zr(r(".editView"), (b) => {
    w = b, A();
  }, (b) => {
    if (!x && s.parts.length >= to) {
      u.textContent = c("Map full · Remove an object first");
      return;
    }
    g(), x ? s.parts[w] = b : w = s.parts.push(b) - 1, P();
  });
  function p() {
    Ze("modIO", i);
    const b = JSON.stringify(Ke("modIO", null)) === JSON.stringify(i);
    r("#saveState").textContent = b ? "✓ " + c("Saved on this device") : c("Storage unavailable · Session only"), l.replaceChildren(...i.maps.map((M, C) => new Option(M.name, String(C), !1, C === i.active))), h.value = s.name;
  }
  function g() {
    m.push(structuredClone(s.parts)), m.length > 60 && m.shift(), f.length = 0;
  }
  function P() {
    p(), A();
  }
  function A() {
    x = !1, y = void 0, T();
  }
  function S(b) {
    i.active = b, s = i.maps[b], m.length = f.length = w = 0, v.reset(), P();
  }
  function E(b, M) {
    const C = b.pop();
    C && (M.push(s.parts), s.parts = C, w = Math.min(w, C.length - 1), P());
  }
  const D = (b) => b.kind === "start" || b.kind === "finish";
  function T() {
    const b = y ?? s.parts[w], M = vs(s.parts);
    v.update(s.parts, w, y), o.querySelectorAll(".parts button").forEach((L) => L.classList.toggle("picked", L.dataset.edit === (y ? "part-" + y.kind : "select"))), r('[data-edit="undo"]').disabled = !m.length, r('[data-edit="redo"]').disabled = !f.length, r('[data-edit="focus"]').disabled = !b || !!y, u.textContent = y ? y.kind === "gate" ? "Click a block surface to snap the checkpoint · Esc cancels" : x ? c("Click the grid to move {piece} · Esc cancels", { piece: it[y.kind][0] }) : c("Click the grid to place {piece} · Esc cancels", { piece: it[y.kind][0] }) : c("Select a piece or pick one from the library · 1 m grid");
    const C = b ? `<b>${it[b.kind][0]}</b>
  <div class="dimensions">${[["x", "X"], ["z", "Z"], ["w", c("Width")], ["d", c("Depth")], ["top", c("Top (m)")]].map(([L, G]) => y && (L === "x" || L === "z") ? "" : `<label>${G}<input type="number" step=".5" data-val="${L}" value="${b[L]}"></label>`).join("")}</div>
  ${n("rotate", c("Rotate 90°"))}${y ? n("select", c("Cancel")) : n("move", c("Move piece")) + (D(b) ? "" : n("duplicate", c("Duplicate")) + n("delete", c("Remove")))}` : "<p>" + c("Click a block to change its position, size or height.") + "</p>";
    r(".properties").innerHTML = `<small>${c("Properties")}</small>${C}<small>${c("Route")} · ${M.length}</small>
  <div class="gateList">${M.map((L, G) => `<div>${n("pick-" + s.parts.indexOf(L), (D(L) ? "" : G + " · ") + it[L.kind][0])}${G > 1 && !D(L) ? n("earlier-" + s.parts.indexOf(L), "↑", c("Move earlier in route")) : ""}</div>`).join("")}</div>
  <small>${c("{count} / {max} pieces", { count: s.parts.length, max: to })}</small>`;
  }
  function $(b) {
    const M = y ?? s.parts[w];
    if (b.startsWith("part-")) x = !1, y = rt(b.slice(5)), T();
    else if (b.startsWith("pick-")) w = +b.slice(5), A(), v.focus(s.parts[w]);
    else if (b.startsWith("earlier-")) {
      const C = s.parts, L = +b.slice(8), G = vs(C), F = C.indexOf(G[G.indexOf(C[L]) - 1]);
      g(), [C[L], C[F]] = [C[F], C[L]], w = F, P();
    } else if (b === "select") A();
    else if (b === "new" || b === "copy") {
      const C = b === "copy" ? structuredClone(s) : io(c("District {number}", { number: i.maps.length + 1 }), !0);
      b === "copy" && (C.name = Ii(c("{name} copy", { name: C.name.slice(0, 26) }))), S(i.maps.push(C) - 1), h.select();
    } else if (b === "remove") {
      if (!confirm(c("Delete “{name}” from this device?", { name: s.name }))) return;
      i.maps.splice(i.active, 1), i.maps.length || i.maps.push(io()), S(0);
    } else if (b === "undo") E(m, f);
    else if (b === "redo") E(f, m);
    else if (b === "top" || b === "iso") v.reset(b === "top");
    else if (b === "test") {
      const C = Xr(s), L = Jr(C);
      if (L) {
        u.textContent = L;
        return;
      }
      e(C);
    } else if (M) {
      if (b === "focus" && v.focus(M), b === "move" || b === "duplicate") {
        if (b === "duplicate" && D(M)) return;
        x = b === "move", y = { ...M }, T();
      }
      b === "rotate" && z({ ...M, w: M.d, d: M.w, turn: M.turn + 1 }), b === "delete" && !y && !D(M) && (g(), s.parts.splice(w, 1), w = -1, P());
    }
  }
  function z(b) {
    if (y) {
      y = pi(b), T();
      return;
    }
    g(), s.parts[w] = pi(b), P();
  }
  o.addEventListener("click", (b) => {
    const M = b.target.closest("button[data-edit]")?.dataset.edit;
    M && $(M);
  }), o.addEventListener("change", (b) => {
    const M = b.target;
    b.target === l ? S(+l.value) : M === h ? (s.name = Ii(h.value), p()) : M.dataset.val && Number.isFinite(M.valueAsNumber) && z({ ...y ?? s.parts[w], [M.dataset.val]: M.valueAsNumber });
  });
  const k = (b) => {
    if (b.target instanceof HTMLInputElement) {
      (b.key === "Enter" || b.key === "Escape") && (b.preventDefault(), b.stopPropagation(), b.target.blur());
      return;
    }
    const M = b.ctrlKey ? b.code === "KeyZ" && !b.shiftKey ? "undo" : b.code === "KeyY" || b.code === "KeyZ" ? "redo" : "" : b.key === "Escape" && y ? "select" : b.key === "Delete" ? "delete" : b.code === "KeyR" ? "rotate" : "";
    M && (b.stopPropagation(), b.preventDefault(), b.repeat || $(M));
  };
  return window.addEventListener("keydown", k, !0), p(), T(), () => {
    window.removeEventListener("keydown", k, !0), v.dispose();
  };
}
function el(t, e) {
  const i = document.createElement("dialog");
  i.className = "turntable";
  const s = K[e.skin ?? 0], o = ae[e.gun].name, n = Ge(e.gun), a = e.gun === je, r = n ? a ? "KNIFES · PAIR" : "KNIFES" : at[Rt(e)].name + " · " + e.scope + "×";
  i.setAttribute("aria-label", c("Inspect {name}", { name: o })), i.innerHTML = `<header><div><small>${s.paint ? s.name + " &nbsp; / &nbsp; " : ""}${r}</small><h2>${o}</h2></div><button class="row" aria-label="${c("Close inspection")}">${c("Close")}</button></header>
   <div class="spin"></div>
   <footer><span>${c("Drag to rotate")}</span><label>${c("Zoom")} <input type="range" min="70" max="275" value="100" step="1"></label><button class="row">${c("Reset")}</button></footer>`, t.append(i), i.showModal();
  const l = bi(), h = l.domElement, u = i.querySelector(".spin"), m = i.querySelector("input"), [f, w] = i.querySelectorAll("button"), y = new d.Scene(), x = new d.PerspectiveCamera(26, 1, 0.01, 20);
  Hi(y);
  const v = new d.DirectionalLight(16773335, 2.45);
  v.position.set(-1, 1.8, 3.9), y.add(v);
  const p = Mt(e), g = new d.Group();
  if (g.add(p), a) {
    const b = Mt(e);
    b.position.set(-0.03, 0.208, -0.045), g.add(b);
  }
  const P = new d.Box3().setFromObject(g), A = P.getCenter(new d.Vector3());
  for (const b of g.children) b.position.sub(A);
  const S = P.getSize(new d.Vector3());
  y.add(g), u.append(h);
  let E = n ? 1.42 : 1.19, D = 0.12, T = 0, $ = 0, z = 0;
  h.onpointerdown = (b) => {
    T = b.clientX, $ = b.clientY, h.setPointerCapture(b.pointerId);
  }, h.onpointermove = (b) => {
    h.hasPointerCapture(b.pointerId) && (E += (b.clientX - T) * 9e-3, D = d.MathUtils.clamp(D + (b.clientY - $) * 8e-3, -1.56, 1.56), T = b.clientX, $ = b.clientY);
  }, h.onwheel = (b) => {
    b.preventDefault(), m.value = String(Number(m.value) * Math.exp(-b.deltaY * 19e-4));
  }, w.onclick = () => {
    E = n ? 1.42 : 1.19, D = 0.12, m.value = "100";
  }, f.onclick = () => i.close(), i.onclose = () => i.remove();
  const k = (b) => {
    if (!t.isConnected || !i.open || h.parentNode !== u) {
      h.parentNode === u && (h.onpointerdown = h.onpointermove = h.onwheel = null);
      return;
    }
    if (requestAnimationFrame(k), b - z < 15) return;
    z = b;
    const M = u.clientWidth, C = u.clientHeight;
    if (!M || !C) return;
    const L = Math.min(2, 2560 / Math.max(M, C));
    (h.width !== Math.floor(M * L) || h.height !== Math.floor(C * L)) && l.setSize(M * L, C * L, !1), x.aspect = M / C, x.zoom = Number(m.value) * 0.01, x.position.z = Math.max(S.z / x.aspect, S.y + 0.045, S.z * 0.4) * 2.8, x.updateProjectionMatrix(), g.rotation.set(D, E, -0.035, "ZXY"), v.position.x = 2.2 * Math.sin(b * 83e-5), qi.value = b * 1e-3, l.render(y, x);
  };
  requestAnimationFrame(k);
}
function vt(t, e, i, s, o) {
  return Array.from({ length: 15 }, (n, a) => t(e + (s - e) * a / 14, i + (o - i) * a / 14));
}
function Ei(t, e, i, s, o) {
  const n = (a, r) => {
    const [l, h, u] = i(a, r);
    return [l + s[0], h + s[1], u + s[2]];
  };
  t.sheet(e, 18, 12, i), t.sheet(Me, 9, 6, n);
  for (const a of [0, 1]) for (const r of [!0, !1]) {
    const l = (h) => r ? i(a, h) : i(h, a);
    t.sheet(Y, 16, 2, (h, u) => {
      const m = l(h);
      return [m[0] + s[0] * u, m[1] + s[1] * u, m[2] + s[2] * u];
    }), t.piping(o, Array.from({ length: 13 }, (h, u) => l(u / 12)), 32e-4);
  }
}
const tl = () => ze("ceramic armor", (t) => {
  for (const e of [-1, 1]) {
    const i = (n, a) => {
      const r = 9e-3 + 0.211 * n * (0.88 + 0.12 * Math.sin(Math.PI * a)) - 0.018 * a * n, l = 0.15 + 0.061 * n + 0.199 * a - 0.027 * n * a + 0.016 * Math.sin(n * Math.PI) * a, h = -0.244 + 0.078 * n * n + 0.015 * a - 0.023 * Math.sin(a * Math.PI) + 6e-3 * Math.abs(2 * a - 1);
      return [e * r, l, h];
    };
    Ei(t, he, i, [0, 0, 0.048], pe), t.piping(Y, vt(i, 0.036, 0.79, 0.96, 0.46), 0.011), t.piping(J, vt(i, 0.074, 0.799, 0.91, 0.49).map(([n, a, r]) => [n, a, r - 9e-3]), 35e-4);
    for (let n = 0; n < 5; n++) {
      const a = n * 0.062;
      t.piping(Me, vt(i, 0.26 + a, 0.21, 0.33 + a, 0.37), 47e-4);
    }
    for (let n = 0; n < 3; n++) {
      const a = (r, l) => [e * (8e-3 + r * (0.154 + 9e-3 * n)), 0.013 + 0.049 * n + 0.039 * r + 0.049 * l, -0.207 - 0.01 * n + 0.057 * r * r - 6e-3 * Math.sin(l * Math.PI)];
      Ei(t, n === 2 ? he : Y, a, [0, 0, 0.04], N), t.piping(n === 1 ? J : pe, vt(a, 0.08, 0.23, 0.58, 0.23), 25e-4);
    }
    const s = (n, a) => {
      const r = Math.PI * a;
      return [e * (0.105 + 0.064 * n + 0.012 * Math.sin(r)), 0.298 + 0.164 * Math.sin(r), -0.206 * Math.cos(r) + 0.019 * n];
    };
    Ei(t, ue, s, [0, -0.02, 0], Me);
    for (const n of [0.15, 0.85]) t.stitch(pe, vt(s, n, 0, n, 1), 14e-4, 9e-3);
    const o = (n, a) => [e * (8e-3 + 0.187 * n), 0.068 + 0.291 * a - 0.04 * n, 0.192 - 0.055 * n * n + 0.016 * Math.sin(a * Math.PI)];
    Ei(t, Y, o, [0, 0, -0.031], N), t.piping(pe, vt(o, 0.19, 0.16, 0.9, 0.72), 7e-3), t.piping(J, vt(o, 0.09, 0.63, 0.54, 0.88), 4e-3);
  }
  t.patch(N, [[-0.032, 0.349], [0, 0.368], [0.032, 0.349], [0.027, 0.276], [0, 0.252], [-0.027, 0.276]], -0.266, 0.025), t.piping(J, [[-0.017, 0.328, -0.27], [0, 0.304, -0.271], [0.017, 0.328, -0.27]], 45e-4);
}), Yn = () => ze("armored cuff", (t) => {
  for (let e = 0; e < 3; e++) {
    const i = 0.088 + 5e-3 * e, s = -0.232 + 0.052 * e, o = (n, a) => {
      const r = 2 * Math.PI * n, l = i + 6e-3 * a + 5e-3 * Math.sin(Math.PI * a) + 2e-3 * Math.cos(4 * r);
      return [l * Math.cos(r), s + a * 0.051 + 0.012 * Math.sin(r + 0.6), l * Math.sin(r)];
    };
    t.sheet(e === 1 ? Y : he, 44, 9, o);
    for (const n of [0.02, 0.98]) t.piping(Me, Array.from({ length: 42 }, (a, r) => o(r / 41, n)), 35e-4);
    for (let n = 0; n < 4; n++) t.piping(e === 1 ? J : pe, vt(o, n * 0.25 + 0.018, 0.53, n * 0.25 + 0.19, 0.53), 28e-4);
  }
}), il = (t) => ze("shoulder armor " + t, (e) => {
  for (let i = 0; i < 2; i++) {
    const s = (o, n) => {
      const a = (o - 0.5) * Math.PI * 1.14, r = 0.129 + 0.012 * Math.sin(Math.PI * n) + 0.014 * i;
      return [t * r * Math.cos(a), -0.14 + 0.078 * i + 0.079 * n + 0.044 * Math.cos(a), r * Math.sin(a)];
    };
    Ei(e, i ? he : Y, s, [-t * 0.02, -0.01, 0], N), e.piping(i ? pe : J, vt(s, 0.12, 0.27, 0.87, 0.27), 4e-3);
  }
});
function Jo(t, e) {
  const i = [];
  t.traverse((s) => {
    s.userData.sleeve && i.push(s);
  });
  for (const s of i) {
    let o = s.getObjectByName("bracer");
    !o && e && (o = Yn(), o.name = "bracer", s.add(o)), o && (o.visible = e);
  }
}
const sl = new d.PlaneGeometry(2, 2);
function oo(t = !1) {
  const e = new d.ShaderMaterial({ transparent: !0, blending: d.AdditiveBlending, depthWrite: !1, uniforms: { phase: { value: 0 }, seed: { value: 0 }, impact: { value: t } }, vertexShader: `
    varying vec2 p;
    void main(){
      p=position.xy;
      vec4 mv=modelViewMatrix*vec4(0.,0.,0.,1.);
      mv.xy+=p*length(modelMatrix[0].xyz);
      gl_Position=projectionMatrix*mv;
    }`, fragmentShader: `
    varying vec2 p;
    uniform float phase,seed;
    uniform bool impact;
    void main(){
      float r=length(p);
      float a=atan(p.y,p.x+.00001)+seed;
      float power=1.-phase;
      float burst=pow(max(0.,cos(a*5.+sin(a*9.+phase))),6.);
      float spark=0.;
      {
        float index=floor(a*2.7);
        float speed=.39+.51*fract(sin(147.9*index+seed)*304.5);
        float radius=(.14+phase)*speed;
        spark=exp(-abs(fract(a*2.7)-.5)*39.-abs(r-radius)*24.)*2.;
      }
      float jet=pow(max(0.,cos(3.*a+sin(7.*r-4.*phase))),15.);
      float turbulence=sin(a*15.+r*29.-phase*4.)*.14+sin(a*7.+phase*6.)*.11;
      float tongue=(1.-smoothstep(.06,.68+turbulence,r))*jet;
      float core=exp(-r*(impact?16.:9.));
      float bloom=exp(-r*4.5)*(1.-smoothstep(.59,.99,r));
      float plume=burst*exp(-r*4.)*(impact?.32:1.75);
      vec3 c=vec3(1.,.32,.055)*(bloom*.72+plume)+vec3(1.,.75,.42)*(core*2.8+spark);
      if(!impact){
        c=vec3(.39,.61,1.)*core*.89+vec3(1.,.26,.035)*(tongue*1.9+plume*.68)+vec3(1.,.91,.73)*(spark*.76+core*3.1)+bloom*.12;
        c*=1.-smoothstep(.68,.95,r);
      }
      gl_FragColor=vec4(c,power);
      #include <colorspace_fragment>
    }` }), i = new d.Mesh(sl, e);
  if (!t) {
    const s = new d.ConeGeometry(0.27, 1.46, 9, 4, !0).translate(0, 0.73, 0).rotateX(-Math.PI / 2), o = new d.Mesh(s, new d.ShaderMaterial({ uniforms: e.uniforms, side: d.DoubleSide, depthWrite: !1, transparent: !0, blending: d.AdditiveBlending, vertexShader: "varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}", fragmentShader: `varying vec2 v;uniform float phase,seed;
      void main(){float bands=pow(max(0.,sin(v.x*31.416+seed+v.y*3.+phase*5.)),3.);
      float heat=(1.-v.y)*(1.-phase)*(.16+.84*bands);
      gl_FragColor=vec4(mix(vec3(.34,.59,1.),vec3(1.,.29,.032),smoothstep(.02,.38,v.y)),heat);}` }));
    i.add(o);
  }
  return i.visible = !1, i.scale.setScalar(t ? 0.34 : 0.24), i;
}
function Zo(t, e, i, s) {
  t.material.uniforms.phase.value = d.MathUtils.clamp((1 - e) / (1 - s), 0, 1), t.material.uniforms.seed.value = i * 2.39996;
}
const Ot = 12946242, ol = 1905963, Yo = 16711538;
function Ne(t, e, i, s, o, n = 0.021) {
  t.patch(i, s.map(([a, r]) => [e * a, r]), o, n);
}
function Dt(t, e, i, s, o, n, a) {
  const r = (l, h) => {
    const u = Math.sin(Math.PI * h), m = o * (0.63 + 0.56 * u) * (1 - h ** 2);
    return [e * (i[0] * (1 - h) + s[0] * h + a * u + l * m), i[1] * (1 - h) + s[1] * h - l * m * 0.38, i[2] * (1 - h) + s[2] * h - 0.023 * u + Math.abs(l) * m * 0.62];
  };
  for (const l of [-1, 1]) t.sheet(n, 4, 12, (h, u) => r(h * l, u));
  t.piping(n === Ot ? 16768417 : pe, Array.from({ length: 7 }, (l, h) => r(0, h / 6)), 23e-4);
}
function Kn(t) {
  return t ? ze("helmet:" + t, (e) => {
    const i = t === It || t === 11 || t === 13 || t === 15, s = t === 3 || t === 5 || t === 10, o = t === 1 || t === 4 || t === 7 || t === 9, n = t === 6 || t === 12, a = i ? Ot : pe, r = n ? ol : he;
    e.shell(Me, [[-0.16, 0.086, 0.084], [-0.11, 0.132, 0.118], [-0.014, 0.159, 0.162, 0.014], [0.086, 0.16, 0.17, 0.014], [0.15, 0.132, 0.14, 0.02], [0.2, 0.059, 0.074, 0.022]]), e.shell(r, [[0.048, 0.162, 0.181], [0.084, 0.167, 0.181], [0.132, 0.149, 0.158, 0.016], [0.179, 0.116, 0.129, 0.024], [0.204, 0.074, 0.091, 0.024], [0.219, 0.027, 0.039, 0.025]], 3e-3, 30);
    for (const l of [-1, 1]) {
      if (t === 15) {
        for (let u = 0; u < 4; u++) Dt(e, l, [0.084 + u * 0.018, 0.083, -0.132], [0.134 + u * 0.039, 0.385 - u * 0.048, 0.045], 0.026, u % 2 ? J : he, 0.03);
        e.piping(J, [[0.012 * l, 0.069, -0.213], [0.117 * l, 0.041, -0.174], [0.167 * l, 0.103, -0.063]], 5e-3);
      }
      const h = 0.04 + l * 5e-3;
      if (e.piping(a, [[l * 0.154, 0.05, -0.067], [l * 0.091, 0.071, -0.157], [0, 0.079, -0.181]], 5e-3), e.piping(ue, [[l * 0.085, 0.084, -0.16], [l * 0.088, 0.139, -0.106], [l * 0.065, 0.198, -0.029], [l * 0.072, 0.165, 0.118], [l * 0.117, 0.084, 0.144]], 9e-3), e.pad(N, [l * 0.154, 8e-3, 0], [0.039, 0.137, 0.098], [0.17, 0, 0], 0.017), e.pad(r, [l * 0.172, 0.018, -3e-3], [0.021, 0.096, 0.071], [0.17, 0, 0], 9e-3), e.pad(J, [l * 0.184, 0.021, -6e-3], [4e-3, 0.012, 0.046], [0.17, 0, 0], 1e-3), Ne(e, l, r, [[0.043, -0.119], [0.089, -0.098], [0.152, 8e-3], [0.145, -0.079], [0.074, -0.136]], -0.145, 0.073), !o) {
        Ne(e, l, N, [[0, 0.079], [0.145, 0.077], [0.136, -0.049], [0.056, -0.114], [0, -0.134]], -0.173, 0.059), Ne(e, l, r, [[2e-3, 0.08], [0.083, 0.112], [0.157, 0.081], [0.141, 0.053], [0.035, 0.018]], -0.19, 0.041), Ne(e, l, Yo, [[0.018, 6e-3], [0.129, 0.041], [0.103, 7e-3], [0.041, -0.015]], -0.194, 0.022), Ne(e, l, J, [[0.034, 3e-3], [0.122, 0.033], [0.09, 0.013], [0.048, -2e-3]], -0.197, 3e-3), Ne(e, l, r, [[0.041, -0.031], [0.139, h - 0.025], [0.123, -0.053], [0.048, -0.114], [0.012, -0.094]], -0.191, 0.03);
        for (let u = 0; u < 3; u++) e.pad(a, [l * (0.102 - u * 0.018), -0.032 - u * 0.012, -0.195], [7e-3, 0.03, 6e-3], [0, 0, -0.41 * l], 2e-3);
      }
      if (i) {
        const u = t === It ? 5 : t === 11 ? 3 : 2;
        for (let m = 0; m < u; m++) {
          const f = t === 13 ? 0.39 : 0.253;
          Dt(e, l, [0.105 + m * 6e-3, 0.017 - m * 0.019, -0.132], [0.16 + m * 0.05, f - m * 0.053, 0.058 + m * 0.015], 0.031, m % 2 || t === 13 ? Ot : he, 0.037);
        }
        Ne(e, l, Ot, [[6e-3, 0.046], [8e-3, 0.141], [0.15, 0.214], [0.077, 0.103]], -0.201);
      } else if (s) {
        for (let u = 0; u < 3; u++) Ne(e, l, u === 1 ? ue : he, [[0.111, 0.061 - u * 0.047], [0.182, 0.081 - u * 0.05], [0.239, 0.012 - u * 0.059], [0.135, -4e-3 - u * 0.054]], -0.064, 0.2);
        if (t === 3 && Dt(e, l, [0.04, 0.061, -0.202], [0.33, 0.288, -0.082], 0.034, Ot, 0.04), t === 5) for (let u = 0; u < 4; u++) Dt(e, l, [0.14, 0.068 - u * 0.016, -0.106], [0.237 + u * 0.015, 0.16 - u * 0.069, 0.134], 0.02, u === 1 ? J : he, 0.03);
        if (t === 10) for (let u = 0; u < 3; u++) Dt(e, l, [0.056 + u * 0.044, 0.069, -0.143], [0.083 + u * 0.087, 0.315 - u * 0.036, -0.018], 0.044, u === 1 ? ue : he, -0.025);
      } else if (n) {
        const u = t === 12 ? 0.278 : 0.358;
        Ne(e, l, r, [[0.048, 0.126], [0.116, u - 0.071], [0.197, u], [0.155, 0.044]], -0.103, 0.121), Ne(e, l, J, [[0.102, 0.14], [0.174, u - 0.037], [0.144, 0.122]], -0.108, 4e-3), e.piping(J, [[0.045 * l, -0.082, -0.195], [0.107 * l, -0.055, -0.191], [0.143 * l, -0.06, -0.113]], 3e-3);
      } else if (t === 2 || t === 8) {
        e.oval(N, [l * 0.103, -0.063, -0.174], [0.062, 0.062, 0.05]);
        for (let u = -3; u <= 3; u++) e.pad(u === 0 ? J : Y, [l * 0.103, -0.06 + 0.011 * u, -0.225], [0.072 - 4e-3 * u * u, 6e-3, 0.014], [0, 0, 0.32 * l]);
        e.piping(ue, [[l * 0.129, -0.069, -0.141], [l * 0.188, -0.116, -0.061], [l * 0.19, -0.067, 0.083], [l * 0.134, 0.022, 0.121]], 0.017), t === 8 && e.piping(J, [[l * 0.18, 0.024, 0], [l * 0.212, 0.155, 0.037], [l * 0.208, 0.191, 0.096]], 6e-3);
      }
    }
    if (o) {
      const l = (h, u) => {
        const m = h * 2 - 1;
        return [0.155 * m, 0.083 - u * (t === 1 ? 0.162 : 0.112) + m * m * 0.024, -0.204 + 0.106 * m * m + 0.016 * (u * 2 - 1) ** 2];
      };
      e.sheet(Yo, 32, 12, l);
      for (const h of [0, 1]) e.piping(N, Array.from({ length: 13 }, (u, m) => l(m / 12, h)), 8e-3);
      for (const h of [-1, 1]) e.pad(ue, [h * 0.046, -0.091, -0.16], [0.09, 0.068, 0.07], [0, h * 0.27, h * 0.37], 0.02);
      if (t === 4 && e.shell(ue, [[0.082, 0.23, 0.265, -0.025], [0.092, 0.232, 0.264, -0.025], [0.138, 0.158, 0.176]], 6e-3, 36), t === 1 && e.shell(he, [[0.089, 0.179, 0.209, -0.01], [0.107, 0.172, 0.205], [0.137, 0.14, 0.174]], 4e-3, 36), t === 7) for (const h of [-1, 1]) Dt(e, h, [0.153, 0.014, 0.026], [0.185, 0.307, 0.185], 0.018, he, 0.025);
      if (t === 9) for (let h = -1; h < 2; h++) e.piping(h ? he : J, [[h * 0.025, 0.083, -0.18], [h * 0.025, 0.197, -0.107], [h * 0.025, 0.234, 0.067], [h * 0.025, 0.173, 0.153]], 9e-3);
    } else {
      e.patch(i ? he : Y, [[-0.048, -0.045], [0, 0.032], [0.048, -0.045], [0.026, -0.126], [0, -0.148], [-0.026, -0.126]], -0.213, 0.048), (i || s) && e.patch(a, [[-0.025, 0.091], [0, 0.154], [0.025, 0.091], [0, 0.025]], -0.218, 0.045);
      for (const l of [-1, 0, 1]) e.pad(l === 0 ? a : N, [l * 0.012, -0.084, -0.215], [6e-3, 0.069, 5e-3], [0, 0, 0.1 * l]);
      if (t === 2) for (let l = -2; l <= 2; l++) e.pad(l ? N : J, [0, 0.228 - 0.014 * l * l, 0.025 + l * 0.053], [0.045, 0.066, 0.034], [l * 0.34, 0, 0]);
    }
  }) : Pr();
}
function nl(t) {
  return ze("mantle:" + t, (e) => {
    const i = t === It || t === 11 || t === 13 || t === 15, s = t === 3 || t === 5 || t === 10, o = t === 4 || t === 6 || t === 7 || t === 12, n = t === 1 || t === 2 || t === 8 || t === 9, a = i ? Ot : Y;
    if (o || s) {
      e.shell(ue, [[0.339, 0.143, 0.17], [0.371, 0.202, 0.192], [0.405, 0.19, 0.199], [0.437, 0.211, 0.188], [0.477, 0.178, 0.169], [0.49, 0.145, 0.153]], 0.032, 36);
      for (let r = 0; r < 3; r++) e.piping(r === 1 ? J : N, [[-0.18, 0.418 + r * 9e-3, -0.058], [-0.086, 0.352 + r * 0.021, -0.177], [0.064, 0.369 + r * 0.023, -0.187], [0.192, 0.43 + r * 8e-3, -0.072]], r === 1 ? 3e-3 : 9e-3);
    }
    for (const r of [-1, 1]) {
      if (t === 15) for (let l = 0; l < 4; l++) {
        const h = 0.33 - 0.073 * l;
        Ne(e, r, l % 2 ? Y : he, [[0.014, h - 0.05], [0.144, h], [0.19, h - 0.037], [0.09, h - 0.073], [0.013, h - 0.087]], -0.218, 0.031), e.piping(J, [[0.014 * r, h - 0.05, -0.222], [0.144 * r, h, -0.222], [0.19 * r, h - 0.037, -0.222]], 3e-3);
      }
      if (i || s) {
        const l = s ? 4 : 3;
        for (let h = 0; h < l; h++) {
          const u = 0.43 - h * 0.048, m = 0.305 + 0.018 * h;
          Ne(e, r, h % 2 ? ue : he, [[0.16, u - 0.018], [0.255, u + 0.034], [m, u], [m + 0.03, u - 0.071], [0.229, u - 0.09], [0.162, u - 0.062]], -0.132, 0.23), e.piping(a, [[r * 0.174, u - 0.058, -0.134], [r * 0.238, u - 0.088, -0.134], [r * (m + 0.025), u - 0.07, -0.134]], 5e-3);
          for (const f of [0.21, 0.27]) e.oval(h === 1 ? J : a, [r * f, u - 0.039, -0.14], [7e-3, 7e-3, 4e-3]);
        }
        if (i) for (let h = 0; h < 4; h++) Dt(e, r, [0.199, 0.379 - h * 0.021, -0.123], [0.34 + h * 0.024, 0.57 - h * 0.059, -0.014], 0.031, h === 1 ? Ot : he, 0.021);
        if (s) for (let h = 0; h < 4; h++) {
          const u = 5e-3 - h * 0.049;
          Ne(e, r, h % 2 ? N : ue, [[0.039, u], [0.19, u + 0.02], [0.224 + h * 0.011, u - 0.052], [0.066, u - 0.074]], -0.189, 0.044), e.piping(h ? a : J, [[0.069 * r, u - 0.068, -0.193], [0.17 * r, u - 0.055, -0.193], [(0.22 + h * 0.011) * r, u - 0.048, -0.193]], 4e-3);
        }
      }
      if (n) {
        for (let l = 0; l < (t === 9 ? 1 : 3); l++) e.pad(he, [r * (0.244 + 0.031 * l), 0.389 - 0.041 * l, 0], [0.142, 0.092, 0.259], [-0.14, 0, -0.28 * r], 0.024), e.pad(l === 1 ? J : Y, [r * (0.247 + 0.032 * l), 0.387 - 0.041 * l, -0.133], [0.094, 0.012, 8e-3], [0, 0, -0.28 * r]);
        for (let l = 0; l < 3; l++) {
          const h = 0.364 - l * 0.059;
          Ne(e, r, l % 2 ? Y : he, [[0.014, h - 0.02], [0.171, h + 0.014], [0.18, h - 0.038], [0.041, h - 0.079], [0.014, h - 0.068]], -0.198, 0.044), e.pad(J, [r * 0.084, h - 0.025, -0.201], [0.07, 5e-3, 6e-3], [0, 0, 0.24 * r]);
        }
      }
      if (o) {
        const l = (h, u) => {
          const m = (h - 0.5) * 2.1, f = (t === 4 ? 0.31 : t === 12 ? 0.49 : 0.38) * u;
          return [r * ((0.196 + f * 0.23) * Math.cos(m) + 8e-3 * Math.cos(m * 9 + u)), 0.102 - f * (1 - 0.18 * Math.cos(4 * h)) - 0.062 * h, 0.203 * Math.sin(m) + 0.049 * u];
        };
        e.sheet(ue, 20, 12, l);
        for (const h of [0.92, 1]) e.piping(h === 1 ? a : J, Array.from({ length: 11 }, (u, m) => l(m / 10, h)), h === 1 ? 5e-3 : 3e-3);
        if (r === -1 || t === 12) for (let h = 0; h < 3; h++) Dt(e, r, [0.179, 0.324 - h * 0.028, -0.105], [0.374, 0.456 - h * 0.052, 0.097], 0.04, h === 1 ? Y : he, 0.014);
      }
      if (i || o) {
        Ne(e, r, i ? he : Pe, [[6e-3, 0.326], [0.197, 0.374], [0.151, 0.249], [0.026, 0.218]], -0.199, 0.054);
        for (const l of [0.26, 0.285, 0.31]) e.pad(l === 0.285 ? J : a, [0.09 * r, l, -0.204], [0.09, 9e-3, 6e-3], [0, 0, 0.38 * r]);
      }
    }
    e.patch(a, [[-0.043, 0.324], [0, 0.368], [0.043, 0.324], [0, 0.25]], -0.213, 0.044), e.patch(J, [[-0.021, 0.319], [0, 0.343], [0.021, 0.319], [0, 0.277]], -0.218, 9e-3);
  });
}
function al() {
  const t = [];
  for (let e = 0; e < 3; e++) for (let i = 0; i < 10 - e; i++) {
    const s = i / (9 - e), o = 1 - 0.18 * e, n = new d.Vector3(0.05 + 0.2 * s, 0.07 + 0.21 * s, 0.15 - 0.026 * e), a = new d.Vector3((0.45 + 0.56 * s + 0.09 * Math.sin(s * Math.PI)) * o, (-0.45 + 1.23 * s) * o + 0.08 * e, 0.3 - 0.043 * e), r = new d.Vector3(0.45 + 0.25 * s, 0.33 + 0.38 * s, 0.29 - 0.057 * e), l = new d.QuadraticBezierCurve3(n, r, a), h = new d.PlaneGeometry(1, 1, 6, 16), u = h.attributes.position, m = [];
    for (let f = 0; f < u.count; f++) {
      const w = u.getX(f) * 2, y = u.getY(f) + 0.5, x = l.getPoint(y), v = l.getTangent(y), p = (0.036 + 0.059 * Math.sin(Math.PI * y)) * (1 - y ** 3) * o;
      x.x += v.y * p * w, x.y -= v.x * p * w, x.z += p * (Math.abs(w) * 0.32 - 0.12) + 3e-3 * i, u.setXYZ(f, x.x, x.y, x.z);
      const g = new d.Color(y < 0.18 || y > 0.89 || Math.abs(w) < 0.01 && e === 2 ? 16760395 : e === 1 ? 12178406 : 16775658);
      g.multiplyScalar(0.71 + y * 0.54 - 0.14 * Math.abs(w)), m.push(g.r, g.g, g.b);
    }
    h.setAttribute("color", new d.Float32BufferAttribute(m, 3)), h.computeVertexNormals(), t.push(h);
  }
  return Et(t);
}
let Ko;
const rl = new d.MeshStandardMaterial({ vertexColors: !0, side: d.DoubleSide, roughness: 0.4, metalness: 0.26, emissive: 1971984 }), ll = new d.MeshStandardMaterial({ color: 16768640, roughness: 0.22, metalness: 0.69, emissive: 16355606, emissiveIntensity: 1.55 }), cl = new d.TorusGeometry(0.181, 7e-3, 8, 64);
function hl() {
  const t = new d.Group();
  t.name = "Angel wings", Ko ??= al();
  for (const i of [-1, 1]) {
    const s = new d.Mesh(Ko, rl);
    s.position.set(0.085 * i, 0.22, 0.025), s.scale.x = i, t.add(s);
  }
  const e = new d.Mesh(cl, ll);
  return e.position.set(0, 0.852, -0.038), e.rotation.x = Math.PI * 0.46, t.add(e), t;
}
const dl = new d.Vector3(0, -1, 0), qs = new d.Vector3();
function Jt(t, e, i, s) {
  qs.subVectors(i, e), t.position.copy(e), t.scale.y = qs.length() / s, t.quaternion.setFromUnitVectors(dl, qs.normalize());
}
const Qn = () => ze("upper arm", (t) => {
  t.shell(ue, [[-0.323, 0.066, 0.069], [-0.278, 0.081, 0.073], [-0.245, 0.074, 0.071], [-0.172, 0.092, 0.087], [-0.028, 0.105, 0.102], [0.038, 0.086, 0.084], [0.074, 0.042, 0.042]], 0.052), t.shell(he, [[-0.132, 0.101, 0.102], [-0.094, 0.11, 0.113], [-0.04, 0.116, 0.111], [0.027, 0.1, 0.104], [0.052, 0.08, 0.08]], 0.022), t.shell(N, [[-0.184, 0.102, 0.101], [-0.14, 0.097, 0.097]]);
  for (const e of [-1, 1]) {
    t.pad(N, [e * 0.109, -0.067, 0], [0.012, 0.094, 0.102], [0.14, 0, 0], 5e-3), t.pad(Y, [e * 0.116, -0.067, 0], [7e-3, 0.083, 0.086], [0.14, 0, 0]);
    for (let i = 0; i < 3; i++) t.pad(i === 2 ? J : he, [e * 0.121, -0.061 + i * 9e-3, i * 0.01 - 0.01], [4e-3, 0.032, 6e-3], [0.68, 0, 0]);
    for (const i of [-0.095, -0.038]) t.oval(pe, [e * 0.121, i, -0.031], [2e-3, 35e-4, 35e-4]);
  }
  t.shell(J, [[-0.164, 0.103, 0.103], [-0.154, 0.103, 0.103]]);
}), gs = [["rib", 3, 1], ["crystal", 3, 2], ["vent", 5, 2], ["scale", 4, 3], ["rib", 5, 2], ["scale", 6, 1], ["petal", 5, 2], ["crystal", 5, 1], ["vent", 3, 3], ["wing", 3, 2], ["petal", 7, 1], ["crystal", 4, 3], ["rib", 4, 3], ["vent", 7, 1], ["wing", 6, 3], ["wing", 4, 2]];
function ea(t, e) {
  t.accents.push((i, s) => {
    const [o, n, a] = gs[s] ?? gs[0];
    for (let r = 0; r < n; r++) {
      const l = (r + 0.5) / n, h = (m, f, w) => {
        const y = Math.sin(Math.PI * f), x = o === "wing" ? 1 - 0.94 * f : o === "petal" ? 0.12 + 0.88 * y : o === "crystal" ? 1 - 0.86 * Math.abs(2 * f - 1) : 1, v = (m - 0.5) * (0.66 + 0.07 * a), p = o === "wing" ? (0.5 - l) * f * 0.37 : o === "scale" ? 0.09 * y : 0, g = o === "vent" ? 0.16 * v : o === "scale" ? -0.15 * Math.abs(v) : 0;
        return e(0.5 + (l - 0.5) * 0.84 + v * x / n + p, 0.35 + f * 0.52 + g, 8e-3 + w + 4e-3 * y * (1 - 4 * v * v));
      }, u = o === "crystal" || o === "wing";
      i.sheet(u ? he : o === "rib" ? Pe : pe, 6, 10, (m, f) => h(m, f, 0)), i.sheet(r % 2 ? pe : J, 3, 9, (m, f) => h(0.12 + m * 0.13, 0.08 + 0.83 * f, 7e-4));
    }
  });
}
const Ds = () => {
  const t = ze("sleeve", (e) => {
    e.accents.push((i, s) => {
      const [o, n, a] = gs[s] ?? gs[0];
      for (let r = 0; r < a; r++) {
        const l = -0.292 + r * 0.018, h = 0.068 + 2e-3 * r;
        i.shell(r === 0 ? J : pe, [[l, h, h], [l + 4e-3, h + 2e-3, h + 2e-3], [l + 0.011, h, h]], 0, o === "crystal" ? 8 : 24);
      }
      for (let r = 0; r < n; r++) {
        const l = r * Math.PI * 2 / n;
        i.pad(r % 2 ? pe : he, [Math.sin(l) * 0.075, -0.19, Math.cos(l) * 0.075], [0.026, o === "wing" ? 0.106 - 9e-3 * r : 0.056, 0.012], [0, l, 0], 5e-3);
      }
    }), e.shell(ue, [[-0.321, 0.052, 0.055], [-0.246, 0.061, 0.061], [-0.19, 0.071, 0.074], [-0.136, 0.069, 0.077], [-0.089, 0.08, 0.078], [-0.029, 0.073, 0.076], [0.017, 0.067, 0.067]], 0.054), e.shell(ue, [[-0.227, 0.065, 0.067], [-0.199, 0.071, 0.075], [-0.147, 0.082, 0.08], [-0.11, 0.079, 0.084], [-0.066, 0.084, 0.085], [-0.033, 0.079, 0.083]], 0.032), e.shell(N, [[-0.312, 0.058, 0.06], [-0.256, 0.065, 0.064], [-0.23, 0.069, 0.071]], 0.018), e.shell(J, [[-0.263, 0.069, 0.07], [-0.258, 0.069, 0.071]], 0.01), e.shell(Y, [[-0.292, 0.065, 0.066], [-0.282, 0.066, 0.067]]), e.shell(Pe, [[-0.333, 0.047, 0.049], [-0.317, 0.059, 0.059], [-0.307, 0.061, 0.061], [-0.303, 0.059, 0.06], [-0.298, 0.062, 0.063], [-0.285, 0.063, 0.065]], 0.01, 32);
    for (const i of [-0.311, -0.303, -0.297]) e.shell(Me, [[i - 1e-3, 0.063, 0.064], [i + 1e-3, 0.063, 0.064]], 0.01, 32);
    for (const i of [-0.273, -0.266, -0.248, -0.238]) e.shell(2962749, [[i - 1e-3, 0.069, 0.071], [i + 1e-3, 0.069, 0.071]]);
    for (const i of [-1, 1]) {
      e.piping(ue, [[i * 0.063, -0.231, 0], [i * 0.079, -0.139, 0], [i * 0.081, -0.047, 0.024]], 5e-3), e.pad(N, [i * 0.064, -0.245, 1e-3], [0.017, 0.06, 0.054], [0.1, 0, -i * 0.13], 6e-3), e.pad(pe, [i * 0.073, -0.246, 1e-3], [5e-3, 0.05, 0.047], [0.1, 0, -i * 0.13]), e.pad(N, [i * 0.077, -0.246, 1e-3], [5e-3, 0.042, 0.041], [0.1, 0, -i * 0.13]);
      for (let o = 0; o < 6; o++) e.pad(o < 4 ? J : Y, [i * 0.082, -0.259 + o * 5e-3, 1e-3], [1e-3, 2e-3, 0.024 - 3e-3 * (o % 3)], [0.1, 0, -i * 0.13]);
      const s = (o, n, a) => {
        const r = (o - 0.5) * (1.36 - 0.21 * Math.cos(n * Math.PI * 2)), l = -0.223 + 0.146 * n + 0.012 * Math.sin(o * Math.PI), h = 0.073 + 0.016 * n + 7e-3 * Math.sin(n * Math.PI) + a;
        return [Math.sin(r) * h, l, i * Math.cos(r) * h];
      };
      e.sheet(Pe, 18, 18, (o, n) => s(o, n, 1e-3)), e.sheet(Y, 18, 18, (o, n) => s(0.085 + 0.83 * o, 0.087 + 0.826 * n, 4e-3 + 3e-3 * Math.sin(o * Math.PI) * Math.sin(n * Math.PI)));
      for (const o of [0.047, 0.953]) e.stitch(ot, Array.from({ length: 15 }, (n, a) => s(o, a / 14, 2e-3)), 91e-5, 5e-3);
      for (let o = 0; o < 4; o++) {
        const n = Array.from({ length: 14 }, (a, r) => s(0.19 + r * 0.046, 0.24 + o * 0.128 + r * 7e-3, 7e-3));
        e.piping(o === 0 ? J : Me, n, 22e-4);
      }
    }
  });
  return t.userData.sleeve = !0, t;
}, ot = 10786692;
function Is(t, e, i, s) {
  const o = new d.CatmullRomCurve3(e.map(([y, x, v]) => new d.Vector3(y, x, v)), !1, "catmullrom", 0.42), n = new d.CatmullRomCurve3(e.map(([, , , y, x]) => new d.Vector3(y, x, 0)), !1, "catmullrom", 0.36), a = (y) => Math.sign(y) * Math.abs(y) ** 0.72, r = new d.Vector3(), l = new d.Vector3();
  function h(y, x, v = 0) {
    o.getPoint(x, r), n.getPoint(x, l);
    const p = a(Math.sin(y)), g = a(Math.cos(y)), P = Math.sin(Math.PI * x) * (13e-4 * Math.sin(22 * x + 4 * p) + 85e-5 * Math.sin(41 * x - 6 * p)), A = (l.x + v) * p, S = (l.y + v + P) * g;
    return [r.x + A * Math.cos(i) + S * Math.sin(i), r.y + 6e-3 * p * Math.sin(Math.PI * x), r.z + S * Math.cos(i) - A * Math.sin(i)];
  }
  t.sheet(Pe, 44, 32, (y, x) => h((y - 0.5) * Math.PI * 2, x));
  const u = s ? -1 : 1, m = (y, x, v) => h(u * (y * 1.95 - 0.98 + 0.18 * x - 0.11 * Math.sin(x * Math.PI)), 0.16 + 0.63 * x - 0.076 * y + 0.044 * Math.sin(y * Math.PI), v), f = (y, x = 14) => Array.from({ length: x + 1 }, (v, p) => y(p / x));
  ea(t, m), t.sheet(Mo, 26, 23, (y, x) => m(y, x, 19e-4));
  for (const y of [0, 1]) t.piping(Me, f((x) => m(y, x, 2e-3)), 16e-4), t.stitch(ot, f((x) => m(0.045 + 0.91 * y, x, 27e-4)), 68e-5, 4e-3), t.piping(Me, f((x) => m(x, y, 2e-3)), 17e-4), t.stitch(ot, f((x) => m(x, 0.05 + 0.9 * y, 27e-4)), 7e-4, 42e-4);
  for (let y = 0; y < 4; y++) {
    const x = 0.075 + y * 0.216, v = (p, g, P = 0) => m(x + 0.189 * p, 0.115 + 0.186 * g + Math.sin(y * 0.94) * 0.034, 3e-3 + P + Math.pow(Math.max(0, Math.sin(Math.PI * p) * Math.sin(Math.PI * g)), 0.62) * 57e-4);
    t.sheet(Me, 9, 7, (p, g) => v(p, g)), t.sheet(Y, 7, 5, (p, g) => v(0.09 + 0.82 * p, 0.12 + 0.69 * g, 7e-4)), t.piping(y === 0 ? J : pe, f((p) => v(0.12 + 0.73 * p, 0.72, 12e-4), 7), 7e-4);
  }
  const w = (y, x, v) => m(0.07 + y * 0.86, 0.34 + 0.21 * y + x * (0.52 - 0.21 * y), v);
  t.sheet(Me, 20, 10, (y, x) => w(y, x, 35e-4));
  for (let y = 0; y < 5; y++) {
    const x = 0.02 + y * 0.19;
    t.sheet(y === 0 ? Pe : ue, 5, 7, (v, p) => {
      const g = Math.sin(Math.PI * v) * Math.sin(Math.PI * p);
      return w(x + v * 0.162 + 0.04 * p, 0.08 + 0.85 * p, 4e-3 + 3e-3 * g);
    });
  }
  t.stitch(ot, f((y) => w(y, 0.02, 43e-4)), 68e-5, 42e-4);
  for (const y of [0, 1]) t.sheet(y ? Y : Me, 14, 4, (x, v) => m(0.12 + x * 0.73, 0.13 + 0.087 * y + 0.14 * x + 0.06 * v, 32e-4));
  for (const y of [0, 1, 2]) t.sheet(y === 2 ? J : pe, 3, 4, (x, v) => m(0.3 + y * 0.08 + x * 0.044 + v * 0.046, 0.16 + 0.14 * v, 45e-4));
  for (const y of [0.865, 0.898]) t.piping(Me, f((x) => h((x - 0.5) * 2.65, y - 0.08 * x, 8e-4)), 14e-4);
}
function _s(t, e = 0, i = !1) {
  return ze("grip" + (e === 1 ? 0 : t) + ":" + e + (i ? ":closed" : ""), (s) => {
    if (e !== -1) {
      Is(s, [[0.069, -0.195, 0.111, 0.018, 0.019], [0.063, -0.168, 0.109, 0.05, 0.044], [0.049, -0.143, 0.085, 0.064, 0.06], [0.039, -0.118, 0.073, 0.065, 0.067], [0.03, -0.092, 0.074, 0.068, 0.058], [0.019, -0.074, 0.074, 0.066, 0.047], [8e-3, -0.055, 0.065, 0.057, 0.039], [3e-3, -0.04, 0.056, 0.046, 0.03], [5e-3, -0.032, 0.053, 0.025, 0.014], [7e-3, -0.031, 0.05, 2e-3, 1e-3]], -0.23, !1);
      for (let o = 0; o < 4; o++) {
        const n = -0.052 - o * 0.033, a = o === 0 && !i ? -0.078 : -0.049 + o * 8e-3;
        s.digit(Pe, [[0.052, n - 0.013, 0.054], [0.063, n - 3e-3, 0.017], [0.055, n, a + 0.024], [0.03, n - 2e-3, a], [3e-3, n - 4e-3, a], [-0.037, n - 5e-3, a + 0.015]], [0.015, 0.017, 0.016, 0.014][o]), s.piping(Me, [[0.068, n - 0.015, 0.039], [0.078, n - 8e-3, 0.018], [0.071, n - 4e-3, a + 0.026], [0.058, n - 4e-3, a + 3e-3]], 15e-4);
      }
      s.digit(Pe, [[-0.021, -0.078, 0.081], [-0.04, -0.064, 0.068], [-0.05, -0.055, 0.044], [-0.051, -0.049, 0.011], [-0.046, -0.041, -0.028]], 0.019), s.stitch(ot, [[-0.033, -0.053, 0.091], [-0.052, -0.05, 0.069], [-0.066, -0.047, 0.042], [-0.065, -0.041, 9e-3], [-0.059, -0.035, -0.017]]);
    }
    if (e !== 1) if (t) {
      Is(s, [[-0.111, -0.109, t + 0.086, 0.019, 0.018], [-0.1, -0.078, t + 0.064, 0.052, 0.044], [-0.079, -0.055, t + 0.016, 0.081, 0.052], [-0.074, -0.037, t, 0.087, 0.049], [-0.071, -0.017, t - 7e-3, 0.076, 0.044], [-0.071, 3e-3, t - 0.021, 0.063, 0.034], [-0.072, 0.019, t - 0.036, 0.045, 0.028], [-0.07, 0.03, t - 0.048, 0.032, 0.02], [-0.068, 0.033, t - 0.06, 1e-3, 1e-3]], -1.27, !0), s.digit(Pe, [[-0.08, 7e-3, t], [-0.084, 0.022, t - 0.031], [-0.073, 0.034, t - 0.069], [-0.063, 0.041, t - 0.103], [-0.057, 0.04, t - 0.139]], 0.021), s.piping(Me, [[-0.105, 0.019, t - 0.026], [-0.098, 0.026, t - 0.05], [-0.089, 0.033, t - 0.078], [-0.076, 0.042, t - 0.119]], 17e-4), s.stitch(ot, [[-0.1, 0.03, t - 0.033], [-0.093, 0.037, t - 0.053], [-0.082, 0.042, t - 0.086], [-0.071, 0.049, t - 0.122]]);
      for (let o = 0; o < 4; o++) {
        const n = t - 0.05 + 0.032 * o;
        s.digit(Pe, [[-0.088, -0.049, n + 0.012], [-0.055, -0.065, n], [-0.016, -0.069, n], [0.044, -0.051, n], [0.062, -0.012, n], [0.057, 0.034 - o * 6e-3, n]], o === 3 ? 0.014 : 0.016), s.stitch(ot, [[-0.078, -0.069, n], [-0.045, -0.081, n], [-0.011, -0.085, n], [0.034, -0.074, n]]);
      }
    } else {
      Is(s, [[-0.089, -0.176, 0.059, 0.022, 0.021], [-0.089, -0.148, 0.033, 0.048, 0.045], [-0.081, -0.128, 4e-3, 0.06, 0.044], [-0.077, -0.103, -0.012, 0.059, 0.042], [-0.075, -0.081, -0.018, 0.054, 0.037], [-0.074, -0.061, -0.028, 0.042, 0.032], [-0.071, -0.048, -0.041, 0.028, 0.022], [-0.067, -0.043, -0.055, 0.013, 0.012], [-0.064, -0.042, -0.059, 1e-3, 1e-3]], -1.08, !0), s.digit(Pe, [[-0.075, -0.07, -9e-3], [-0.077, -0.052, -0.036], [-0.067, -0.042, -0.071], [-0.056, -0.037, -0.102], [-0.05, -0.039, -0.134]], 0.0188), s.piping(Me, [[-0.094, -0.057, -0.039], [-0.086, -0.043, -0.066], [-0.073, -0.038, -0.099], [-0.063, -0.039, -0.126]], 165e-5), s.stitch(ot, [[-0.092, -0.047, -0.045], [-0.083, -0.036, -0.067], [-0.071, -0.031, -0.098], [-0.062, -0.031, -0.124]]);
      for (let o = 0; o < 4; o++) {
        const n = -0.087 - o * 0.027, a = -0.08 + o * 0.011;
        s.digit(Pe, [[-0.069, n, 9e-3], [-0.081, n, a + 0.033], [-0.061, n - 3e-3, a], [-7e-3, n - 5e-3, a - 5e-3], [0.032, n - 4e-3, a + 1e-3], [0.053, n - 6e-3, a + 0.025]], o === 3 ? 0.0125 : 0.0145);
      }
    }
  });
}
function So(t, e = !1) {
  return ze((e ? "bar" : "open") + t, (i) => {
    ea(i, (s, o, n) => {
      const a = (s - 0.5) * 0.089;
      return [t * a, -0.074 + o * 0.116, 0.036 - 9e-3 * o - 5 * a * a + n];
    }), i.shell(Pe, [[-0.073, 0.04, 0.031, 0.011], [-0.045, 0.051, 0.035, 2e-3], [-0.018, 0.057, 0.032], [0.019, 0.059, 0.03], [0.045, 0.055, 0.024, -4e-3], [0.065, 0.044, 0.015, -8e-3]]), i.stitch(ot, [[-0.04, -0.012, 0.03], [-0.027, 0.023, 0.037], [0, 0.029, 0.036], [0.027, 0.023, 0.037], [0.04, -0.012, 0.03]], 85e-5);
    for (let s = 0; s < 4; s++) {
      const o = (n, a, r = 0) => {
        const l = (n - 0.5) * Math.PI;
        return [(s - 1.5) * 0.021 + 98e-4 * Math.sin(l) * (0.8 + 0.2 * Math.sin(Math.PI * a)), -4e-3 + 0.041 * a, 0.038 + 9e-3 * Math.cos(l) * Math.sin(a * Math.PI) - 4e-3 * Math.abs(s - 1.5) + r];
      };
      i.sheet(Me, 10, 9, (n, a) => o(n, a)), i.sheet(Y, 7, 6, (n, a) => o(0.12 + 0.76 * n, 0.13 + 0.66 * a, 13e-4));
      for (const n of [0.33, 0.6]) i.piping(N, Array.from({ length: 6 }, (a, r) => o(0.14 + r * 0.14, n, 2e-3)), 86e-5);
    }
    i.patch(Me, [[-0.045, 0.019], [-0.046, -0.01], [-0.03, -0.034], [0.022, -0.042], [0.045, -0.012], [0.042, 0.016], [0.012, 0.03], [-0.019, 0.028]], 0.022, 0.012);
    for (let s = 0; s < 4; s++) {
      const o = (s - 1.5) * 0.021;
      i.piping(Y, [[o, -0.032, 0.035], [o, 1e-3, 0.04], [o * 1.14, 0.038, 0.024]], 3e-3);
    }
    i.patch(Mo, [[-0.038, 1e-3], [-0.029, -0.028], [0.018, -0.033], [0.04, -0.015], [0.035, 7e-3], [0.012, 0.019], [-0.021, 0.016]], 0.033, 7e-3);
    for (let s = 0; s < 4; s++) {
      const o = t * (s - 1.5) * 0.027, n = [0.087, 0.097, 0.088, 0.07][s], a = [0.014, 0.014, 0.0135, 0.012][s];
      i.digit(Pe, e ? [[o, 0.036, -4e-3], [o, 0.059, -0.032], [o, 0.056, -0.072], [o, 0.025, -0.104], [o, -0.014, -0.106], [o, -0.033, -0.086]] : [[o, 0.036, -4e-3], [o * 1.14, 0.056 + n * 0.29, -9e-3], [o * 1.28, 0.05 + n * 0.79, -0.024], [o * 1.35, 0.043 + n, -0.049]], a), e ? (i.oval(Y, [o, 0.057, -0.018], [a * 0.8, 9e-3, 0.015], 0.54), i.piping(ot, [[o - a * 0.67, 0.049, 2e-3], [o, 0.052, 2e-3], [o + a * 0.67, 0.049, 2e-3]], 9e-4)) : (i.pad(Me, [o, 0.04, 0.019], [a * 1.76, 0.033, 0.015], [-0.14, 0, -o * 2], 6e-3), i.pad(Pe, [o * 1.14, 0.061 + n * 0.27, 2e-3], [a * 1.58, 0.021, 9e-3], [-0.23, 0, -o * 2], 4e-3), i.stitch(ot, [[o - 8e-3, 0.056, 0.011], [o * 1.14 - 8e-3, 0.076, 3e-3], [o * 1.22 - 7e-3, 0.1, -5e-3]], 65e-5, 4e-3)), i.pad(s === 0 ? J : Y, [o, 0.04, 0.03], [0.012, 4e-3, 3e-3]);
    }
    i.shell(Pe, [[-0.054, 9e-3, 0.012, -1e-3, -t * 0.035], [-0.033, 0.021, 0.03, -7e-3, -t * 0.043], [-8e-3, 0.025, 0.023, -0.01, -t * 0.05], [0.015, 9e-3, 0.013, -0.012, -t * 0.054]]), i.digit(Pe, [[-t * 0.04, -0.026, -3e-3], [-t * 0.065, -2e-3, -0.018], e ? [-t * 0.058, -0.045, -0.046] : [-t * 0.089, 0.02, -0.029], e ? [-t * 0.047, -0.022, -0.085] : [-t * 0.103, 0.046, -0.053]], 0.018);
    for (const s of [-1, 1]) i.piping(ot, [[s * 0.038, -0.039, 0.025], [s * 0.04, -0.013, 0.032], [s * 0.036, 0.013, 0.034], [s * 0.03, 0.024, 0.033]], 13e-4);
    for (const s of [0, 1]) i.pad(s ? N : J, [0, -0.015 + s * 0.01, 0.043], [0.04, 5e-3, 3e-3], [0, 0, -0.21]);
  });
}
function ul() {
  const t = new d.Group(), e = [-1, 1].map((n) => {
    const a = So(n, !0), r = Ds(), l = Qn();
    a.position.set(n * 0.245, 0, 0.055);
    const h = a.position.clone().add(new d.Vector3(0, -0.064, 8e-3));
    return t.add(a, r, l), { side: n, forearm: r, upper: l, wrist: h };
  }), i = new d.Vector3(), s = new d.Vector3();
  function o(n, a) {
    if (t.visible = !!n, !n) return;
    const { x: r, y: l, z: h, yaw: u } = n.anchor;
    t.position.set(r, l, h), t.rotation.y = u;
    for (const { side: m, forearm: f, upper: w, wrist: y } of e) s.set(m * 0.2, a + 1.398 - l, 0.46 - 0.074 * n.lift), i.lerpVectors(s, y, 0.5), i.x += m * (0.075 + 0.125 * n.lift), i.y -= 0.192 * n.lift, i.z += 0.06 * (1 - n.lift), Jt(w, s, i, 0.32), Jt(f, i, y, 0.314);
  }
  return { model: t, pose: o };
}
function Qo(t) {
  const e = new d.Group(), i = Ds();
  return Jt(i, new d.Vector3(t * 0.1, -0.356, 0.155), new d.Vector3(0, -0.057, 0.011), 0.314), e.add(i, So(t)), e;
}
function ta(t) {
  return [0, -0.29, -0.34, -0.38, -0.389, -0.435, -0.31, -0.362, -0.4, -0.347, 0, -0.377, -0.39, 0, -0.31, -0.302, -0.427, -0.439, -0.31, -0.35, 0, 0][t];
}
function bs(t) {
  const e = ta(t);
  return [e ? new d.Vector3(-0.105, -0.08, e + 0.076) : new d.Vector3(-0.087, -0.143, 0.046), new d.Vector3(0.065, -0.163, 0.109)];
}
function ys(t, e) {
  const i = new d.Group(), s = ta(t.gun);
  if (e) {
    const o = _s(s, -1);
    o.name = "support", o.visible = !Ge(t.gun), i.add(_s(s, 1, Ge(t.gun)), o);
    const n = [new d.Vector3(-0.48, -0.385, 0.267), new d.Vector3(0.364, -0.356, 0.447)];
    bs(t.gun).forEach((a, r) => {
      const l = Ds();
      l.visible = r === 1 || !Ge(t.gun), l.name = r ? "trigger sleeve" : "support sleeve", Jt(l, n[r], a, 0.314), i.add(l);
    });
  } else i.add(_s(s, Ge(t.gun) ? 1 : 0, Ge(t.gun)));
  return i;
}
const pl = new d.Vector3(-0.48, -0.385, 0.267);
function ml(t, e) {
  const i = t.getObjectByName("support"), s = t.getObjectByName("support sleeve"), o = bs(e)[0], n = new d.Vector3(), a = new d.Vector3();
  return (r) => {
    const { grasp: l, pull: h, x: u, y: m, z: f, magY: w, magZ: y, tap: x, lock: v, sidearm: p, drum: g, shell: P } = r, A = P ? 0.021 : 0;
    n.set(g ? -0.145 : p ? -0.087 : -0.109, w - (p ? 0.038 : 0.026) + A, y + (p ? 0.045 : 0.073)).lerp(o, 1 - l), n.x += u - 0.052 * Math.sin(Math.PI * l), n.y += m + x * 0.081 - 0.027 * Math.sin(Math.PI * l), n.z += f + x * (p ? -0.029 : 0.05), i.rotation.set(-l * 0.14 + 0.25 * h + 0.11 * x, 0.18 * l - 0.17 * h, 0.17 * l - 0.065 * v), i.position.copy(o).applyQuaternion(i.quaternion).negate().add(n), a.copy(pl), a.x -= l * 0.093, a.y -= h * 0.21, a.z += l * 0.062, Jt(s, a, n, 0.314);
  };
}
const fl = new d.Vector3(), en = new d.BoxGeometry(), vl = new d.MeshBasicMaterial({ color: N }), tn = new d.MeshBasicMaterial({ color: 16730663 }), gl = new d.MeshBasicMaterial({ color: 6745343 });
class Eo {
  model = new d.Group();
  webbing = new d.Group().add(Gn(), $r());
  body = new d.Group();
  face = new d.Group();
  custom = new d.Group();
  legs = new On();
  prop = new d.Group();
  leftProp = new d.Group();
  leftBelt = new d.Group();
  transition = 0;
  lastPose = 0;
  carried = new d.Group();
  bars = new d.Group();
  bar = new d.Mesh(en, tn);
  flash = oo();
  joints = [-1, 1].map((e) => ({ side: e, upper: Qn(), hand: So(e), lower: Ds(), pivot: new d.Vector3(e * 0.226, 0.312, 0), elbow: new d.Vector3(), wrist: new d.Vector3() }));
  grips = bs(0);
  tag = "";
  crouch = 0;
  hp = 100;
  shielded = !1;
  revive = 0;
  next = 0;
  targetYaw = 0;
  pitch = 0;
  lastShot = 0;
  hostile;
  distant = !1;
  changed = !1;
  detail(e, i) {
    if (!this.model.visible) return;
    const s = this.model.position.distanceTo(e.position), o = [520, 360, 240, 165, 115][ui.value], n = s * o * (this.distant ? 1.1 : 0.9) > i * e.projectionMatrix.elements[5];
    this.distant === n && !this.changed || ((this.distant || n) && Dr(this.model, n), this.distant = n, this.changed = !1);
  }
  armored = !1;
  protection = [];
  armor(e) {
    if (e !== this.armored) {
      if (this.armored = e, this.changed = !0, e && !this.protection.length) {
        const i = tl();
        i.name = "Armor", this.body.add(i), this.protection.push(i);
        for (const s of this.joints) {
          const o = Yn(), n = il(s.side);
          s.upper.add(n), s.lower.add(o), this.protection.push(n, o);
        }
        Bt(this.model, this.outfit);
      }
      for (const i of this.protection) i.visible = e;
    }
  }
  outfit = -1;
  feathers;
  wear(e) {
    e !== this.outfit && (this.outfit = e, this.changed = !0, this.face.clear().add(Kn(e)), this.custom.clear(), e && this.custom.add(nl(e)), e === It && !this.feathers && (this.feathers = hl(), this.body.add(this.feathers)), this.feathers && (this.feathers.visible = e === It), Bt(this.model, e));
  }
  constructor(e = !1) {
    this.hostile = !e, this.model.add(this.body, this.legs.model), this.body.add(Tr(), this.webbing, this.custom, this.face, this.prop, this.leftProp, this.leftBelt, this.carried), this.face.position.set(0, 0.565, -0.051), this.face.scale.set(0.79, 0.83, 0.84), this.body.scale.set(0.92, 1, 0.95);
    for (const s of this.joints) this.body.add(s.upper, s.lower, s.hand);
    const i = new d.Mesh(en, vl);
    i.scale.set(1.03, 0.061, 0.022), this.bars.add(i, this.bar), this.bars.position.y = 2.035, e || this.model.add(this.bars), this.wear(0), this.flash.scale.setScalar(0.32);
  }
  pose(e, i, s, o, n, a = !1, r = !1, l = !0, h = 0, u = 1, m) {
    if (this.webbing.visible = !this.armored && ui.value >= 2, this.model.rotation.y = s, this.legs.pose(o, l ? u : 0, r && !i ? 1 : 0, i ? 1 : 0, 0, this.crouch), this.legs.model.position.y -= this.crouch * 0.6, this.body.position.y = this.legs.model.position.y + 0.071 + 4e-3 * Math.sin(2.15 * h), this.body.rotation.z = 0.026 * Math.sin(o) * u + (l ? 0 : 9e-3), this.body.rotation.y = l ? 0.09 * Math.sin(o) * u : 0.14, this.face.rotation.y = -this.body.rotation.y + (l ? 0 : Math.sin(h * 0.93) * 0.115) + (this.hostile ? 0 : 0.19), this.feathers?.visible) {
      const [v, p, g] = this.feathers.children;
      v.rotation.y = 0.31 + Math.sin(h * 1.73) * 0.09, p.rotation.y = -v.rotation.y, g.position.y = 0.854 + 0.012 * Math.sin(h * 2.7);
    }
    this.bars.position.y = 2.035 - this.crouch * 0.6, this.body.rotation.x = this.pitch * 0.21 - this.crouch * 0.13 - (l ? 0.108 : 0.086), this.face.rotation.x = this.pitch * 0.32 - 0.075, this.bars.rotation.y = n - s, this.bar.material = this.shielded ? gl : tn, this.bar.scale.set(this.hp / 100, 0.042, 0.032), this.bar.position.x = (this.hp / 100 - 1) * 0.5;
    const f = [e.gun, Rt(e), e.scope, e.mod ?? 0, e.skin ?? 0, +!!e.laser].join(",");
    if (f !== this.tag) {
      this.prop.clear(), this.carried.clear(), this.grips = bs(e.gun);
      const v = Mt(e);
      e.gun === Xe && (v.rotation.x = 1.48, v.position.set(0, -0.091, 0.013)), this.prop.add(v, ys(e, !1), this.flash), this.leftProp.clear(), this.leftBelt.clear(), e.gun === je && (this.leftProp.add(Mt(e), ys(e, !1)), this.leftBelt.add(Mt(e)), Bt(this.leftProp, this.outfit)), this.carried.add(Mt(e)), Bt(this.prop, this.outfit), this.tag = f, this.changed = !0;
    }
    const w = kt(e.gun), y = Math.max(0, Math.min(0.1, h - this.lastPose));
    this.lastPose = h, this.transition = d.MathUtils.clamp(this.transition + (i ? 1 : -1) * y * 5.2, 0, 1), this.carried.visible = this.transition > 0, this.prop.visible = !this.carried.visible, this.carried.position.set(w ? 0.241 : -0.087, w ? -0.106 : 0.117, w ? 0.039 : 0.272), this.carried.rotation.set(w ? -1.35 : 1.04, w ? 0 : 1.35, 0.17), this.carried.scale.setScalar(0.79);
    const x = l || r ? 0 : 1;
    if (this.prop.position.set(0.097 - x * 0.055, 0.273 + Math.sin(h * 2.7) * 6e-3 - 0.076 * x, w ? -0.477 : -0.364), this.prop.rotation.set(this.pitch * 0.54 + (a ? 0.12 : 0) - 0.044 - x * 0.13, -0.035 + x * (this.hostile ? 0.51 : -0.49), -0.14 * x), this.prop.scale.setScalar(0.76), this.face.position.x = 0, this.face.rotation.z = 0, Ge(e.gun) && (this.prop.position.set(0.248, 0.22 + 0.014 * Math.sin(h * 2.7), -0.347 - (a ? 0.23 : 0)), this.prop.rotation.set(e.gun === je ? 0.41 : 0.06, 0.38, 0.42)), m && !Ge(e.gun)) {
      const { shoulder: v, survey: p, examine: g } = m;
      this.body.rotation.y += 0.11 * p - 0.12 * g, this.body.rotation.z += 0.045 * v - 0.043 * g, this.face.position.x = 0.033 * v, this.face.rotation.z = -0.1 * v, this.face.rotation.y += 0.05 * v + 0.052 * p - 0.16 * g, this.face.rotation.x += 0.028 * v - 0.273 * g;
      const P = e.scope > 1 ? 0.448 : w ? 0.482 : 0.47, A = w && e.scope === 1 ? -0.553 : e.scope === 8 ? -0.432 : -0.396, S = this.prop.position, E = this.prop.rotation;
      S.x += v * (0.018 - S.x) + 0.062 * g, S.y += v * (P - S.y) + 0.128 * g, S.z += v * (A - S.z) - 0.047 * g, E.x += v * (0.087 - E.x) + 0.013 * p + 0.265 * g, E.y += v * (0.122 - E.y) + 0.075 * p - 0.25 * g, E.z += v * (-0.03 - E.z) + 0.68 * g;
    }
    if (this.carried.visible) {
      const v = this.transition * this.transition * (3 - 2 * this.transition);
      this.carried.position.lerp(this.prop.position, 1 - v), this.carried.position.x += Math.sin(v * Math.PI) * (w ? 0.12 : 0.43), this.carried.position.y += Math.sin(v * Math.PI) * (w ? 0.025 : 0.19), this.carried.quaternion.slerp(this.prop.quaternion, 1 - v);
    }
    if (this.leftProp.visible = e.gun === je && this.prop.visible, this.leftBelt.visible = e.gun === je && this.carried.visible, e.gun === je) for (const [v, p] of [[this.leftProp, this.prop], [this.leftBelt, this.carried]]) v.position.copy(p.position), v.position.x *= -1, v.rotation.set(p.rotation.x, -p.rotation.y, -p.rotation.z), v.scale.copy(p.scale), v.scale.x *= -1, v.updateMatrix();
    this.flash.position.set(0, 0.038, (w ? 0.059 : 0.086) - ae[e.gun].length), this.flash.visible = !Ge(e.gun) && a && !i, a && (this.flash.material.uniforms.seed.value = h * 9), this.prop.updateMatrix();
    for (const [v, p] of this.joints.entries()) {
      const { side: g, pivot: P, elbow: A, wrist: S } = p, E = e.gun === Xe && v === 0;
      if (p.hand.visible = this.carried.visible || E, E && !this.carried.visible) S.set(-0.262, 0.18 + 0.02 * Math.sin(h * 2.7), -0.38), p.hand.position.copy(S), p.hand.rotation.set(-0.61, 0.3, -0.25), A.set(-0.36, 0.055, -0.095);
      else if (this.carried.visible) {
        const D = i && l && !r;
        S.set(g * 0.225, D ? 0.21 + g * 0.124 * Math.sin(o) : 0.521 + g * 0.135 * Math.sin(o), D ? -0.205 - g * 0.128 * Math.sin(o) : -0.32);
        const T = g > 0 ? Math.sin(this.transition * Math.PI) : 0;
        T > 0 && S.lerp(this.grips[v].clone().applyQuaternion(this.carried.quaternion).add(this.carried.position), T), p.hand.position.copy(S), p.hand.position.y += 0.05, p.hand.rotation.set(-0.26, -g * 0.1, g * 0.17), A.set(g * 0.368, D ? 0.105 : 0.265, D ? 0.055 : -0.164);
      } else {
        v === 0 && e.gun === je ? S.copy(this.grips[1]).applyMatrix4(this.leftProp.matrix) : S.copy(this.grips[v]).applyMatrix4(this.prop.matrix);
        const D = A.lerpVectors(P, S, 0.5), T = Math.sqrt(Math.max(4e-3, 0.307 ** 2 - 0.25 * P.distanceToSquared(S)));
        D.x += g * T * 0.45, D.y -= T * 0.92;
      }
      Jt(p.upper, P, A, 0.305), Jt(p.lower, A, S, 0.306);
    }
  }
}
let Ns = "";
function ia(t) {
  if (!Ns) {
    const e = new d.Scene();
    Hi(e);
    const i = bi(), s = new d.OrthographicCamera(-1.6, 1.6, 1.28, -1.28, 0.1, 8);
    s.position.z = 3, Fe.forEach((o, n) => {
      const a = Kn(n);
      a.rotation.set(0.06, Math.PI - 0.32, 0), a.position.set((n % 5 - 2) * 0.64, (1.5 - Math.floor(n / 5)) * 0.64 - 0.055, 0), Bt(a, n), e.add(a);
    }), i.setSize(800, 640, !1), i.render(e, s), Ns = i.domElement.toDataURL();
  }
  t.querySelectorAll(".swatches button,[data-portrait]").forEach((e) => {
    const i = Number(e.dataset.portrait ?? e.dataset.action.slice(5)), s = document.createElement("i");
    s.style.backgroundImage = 'url("' + Ns + '")', s.style.backgroundSize = "500% 400%", s.style.backgroundPosition = i % 5 * 25 + "% " + Math.floor(i / 5) * (100 / 3) + "%", e.prepend(s);
  });
}
let Gs;
function bl(t, e, i) {
  const s = bi();
  if (!Gs) {
    const w = new Eo(!0), y = new d.Scene();
    Hi(y);
    const x = new d.DirectionalLight(16770758, 1.33);
    x.position.set(-0.7, 1.24, 2.4), y.add(x);
    const v = new d.PerspectiveCamera(32, 1, 0.05, 12);
    y.add(w.model), Gs = { scene: y, actor: w, camera: v };
  }
  const { scene: o, actor: n, camera: a } = Gs, r = s.domElement;
  r.onwheel = null, t.append(r), n.wear(i);
  let l = 0, h = !1, u = 2.67, m = 0;
  r.onpointerdown = (w) => {
    m = w.clientX, r.setPointerCapture(w.pointerId);
  }, r.onpointermove = (w) => {
    r.hasPointerCapture(w.pointerId) && (u += (w.clientX - m) * 0.014, m = w.clientX);
  };
  const f = (w) => {
    if (!t.isConnected || r.parentNode !== t) return;
    const y = t.clientWidth, x = t.clientHeight;
    if (y && x) {
      const v = Math.min(2.25, Math.max(1.6, devicePixelRatio));
      (a.aspect !== y / x || r.width !== Math.floor(y * v) || r.height !== Math.floor(x * v)) && (s.setSize(y * v, x * v, !1), a.aspect = y / x, a.updateProjectionMatrix());
      const p = w * 1e-3;
      l += ((h ? 1 : 0) - l) * 0.12;
      const g = !!n.model.getObjectByName("Angel wings")?.visible;
      a.position.set(0, 1.08 + 0.43 * l, Math.max((g ? 4.65 : 3.91) * (1 - l) + 1.51 * l, ((g ? 4.34 : 1.93) * (1 - l) + 1.01 * l) / a.aspect)), a.lookAt(fl.set(0, 0.838 + 0.56 * l + (g ? 0.125 * (1 - l) : 0), 0)), n.pitch = -0.13, n.pose(e, !1, u, 0, 0, !1, !1, !1, p), s.render(o, a);
    }
    requestAnimationFrame(f);
  };
  return requestAnimationFrame(f), { armor: (w) => n.armor(w), wear: (w) => n.wear(w), focus: () => h = !h };
}
class yl {
  pointer;
  travel = 0;
  x = 0;
  y = 0;
  edge = 0;
  canvas;
  turn;
  constructor(e, i, s, o) {
    this.canvas = e, this.turn = s, e.addEventListener("pointerdown", (a) => {
      a.button !== 0 || this.pointer !== void 0 || !i() || (e.setPointerCapture(a.pointerId), this.pointer = a.pointerId, this.travel = 0, this.position(a));
    }), e.addEventListener("pointermove", (a) => {
      if (a.pointerId !== this.pointer) return;
      if (!(a.buttons & 1) || !i()) return this.reset();
      const { x: r, y: l } = this;
      this.position(a), this.travel += Math.hypot(this.x - r, this.y - l), s((this.x - r) * 2 * Math.PI / e.clientWidth, (this.y - l) * Math.PI / e.clientHeight);
    });
    const n = (a) => {
      if (a.pointerId !== this.pointer) return;
      const r = a.type === "pointerup" && this.travel < 4 && i();
      this.reset(), r && o?.();
    };
    e.addEventListener("pointerup", n), e.addEventListener("pointercancel", n), e.addEventListener("lostpointercapture", n);
  }
  position(e) {
    const i = this.canvas.clientWidth, s = Math.min(36, i * 0.06);
    this.x = Math.max(0, Math.min(i, e.clientX)), this.y = Math.max(0, Math.min(this.canvas.clientHeight, e.clientY));
    const o = Math.min(this.x, i - this.x);
    this.edge = Math.sign(this.x - i / 2) * Math.max(0, 1 - o / s);
  }
  update(e) {
    this.edge && (this.turn(this.edge * Math.PI * e, 0), this.travel += Math.abs(this.edge) * e * 70);
  }
  reset() {
    const e = this.pointer;
    this.pointer = void 0, this.edge = 0, e !== void 0 && this.canvas.hasPointerCapture(e) && this.canvas.releasePointerCapture(e);
  }
}
function sn(t, e, i) {
  const s = Math.max(0, Math.min(1, (t - e) / (i - e)));
  return s * s * (3 - 2 * s);
}
const ct = (t, e, i, s, o) => sn(t, e, i) - sn(t, s, o);
function xl(t) {
  const e = t % 23, i = ct(e, 6.6, 8.35, 10.45, 12.27), s = ct(e, 8.15, 9.23, 9.45, 10.8), o = ct(e, 16.2, 17.89, 19.5, 21.04);
  return { shoulder: i, survey: s, examine: o };
}
function wl(t, e) {
  const i = Math.max(0, Math.min(e, 1)), s = kt(t), o = pt[t] === 4, n = t === 8 || t === 18, a = ct(i, 0, 0.205, 0.78, 1), r = ct(i, 0.036, 0.2, 0.755, 0.971), l = ct(i, 0.208, 0.449, 0.46, 0.704), h = ct(i, 0.256, 0.48, 0.495, 0.634), u = ct(i, 0.624, 0.699, 0.708, 0.77), m = ct(i, 0.735, 0.824, 0.842, 0.953), f = ct(i, 0.32, 0.5, 0.518, 0.62), w = s ? -0.213 : o ? -0.166 : pt[t] === 3 ? -0.116 : pt[t] === 1 ? -0.22 : -0.181, y = s ? 0.049 : o ? -0.17 : pt[t] === 1 ? -0.174 : -0.205, x = (s ? -0.47 : o ? -0.43 : -0.61) * a + 0.058 * u + 0.075 * m, v = (s ? 0.31 : 0.28) * a + 0.073 * h - 0.048 * m, p = -0.071 * l - 0.108 * h - 0.036 * f, g = -(s ? 0.365 : 0.417) * l - 0.126 * h + 0.01 * u, P = (s ? 0.05 : 0.118) * l + 0.146 * h;
  return { lift: a, grasp: r, pull: l, sweep: h, lock: u, tap: m, magY: w, magZ: y, roll: x, yaw: v, x: p, y: g, z: P, shell: n, sidearm: s, drum: o };
}
class kl {
  root = new d.Group();
  runner = new Eo(!0);
  halo = new d.Group();
  turn = 0;
  last = 0;
  elapsed = 0;
  reduced = matchMedia("(prefers-reduced-motion: reduce)");
  constructor() {
    const e = new d.Mesh(new d.CylinderGeometry(0.76, 0.805, 0.068, 72), new d.MeshStandardMaterial({ color: 1384234, roughness: 0.48, metalness: 0.65 }));
    e.position.y = -0.037;
    const i = new d.Mesh(new d.CylinderGeometry(0.668, 0.685, 0.016, 72), new d.MeshStandardMaterial({ color: 3955041, roughness: 0.33, metalness: 0.61 }));
    i.position.y = -4e-3, this.root.add(e, i, this.runner.model, this.halo);
    const s = new d.MeshBasicMaterial({ color: new d.Color(6614527).multiplyScalar(3.1) }), o = new d.MeshBasicMaterial({ color: new d.Color(13500212).multiplyScalar(2.4) });
    for (const l of [0.44, 0.688, 0.777]) {
      const h = new d.Mesh(new d.TorusGeometry(l, l === 0.688 ? 0.012 : 3e-3, 8, 90), s);
      h.rotation.x = Math.PI / 2, h.position.y = l > 0.75 ? -0.036 : 7e-3, this.root.add(h);
    }
    for (let l = 0; l < 60; l++) {
      const h = new d.Mesh(new d.BoxGeometry(l % 5 ? 5e-3 : 0.024, 4e-3, l % 5 ? 0.014 : 0.046), l % 5 ? s : o);
      h.rotation.y = l * Math.PI / 30, h.position.set(0.726 * Math.sin(h.rotation.y), 4e-3, 0.726 * Math.cos(h.rotation.y)), this.halo.add(h);
    }
    const n = new d.PointLight(16773079, 6, 3.8, 1.6);
    n.position.set(-1.05, 2.1, 1.45);
    const a = new d.PointLight(6409983, 8, 3.2, 1.5);
    a.position.set(1, 1.78, -0.62);
    const r = new d.PointLight(6352383, 1.15, 1.55);
    r.position.set(0.1, 0.22, 0.59), this.root.add(n, a, r);
  }
  pose(e, i, s, o, n, a = !1) {
    const r = this.reduced.matches ? 0 : o, l = r - this.last;
    this.elapsed = l > 0.8 || l < 0 ? 0 : this.elapsed + l, this.last = r;
    const h = e.aspect < 0.9;
    e.fov = h ? 44 : 35, e.position.set(0, h ? 0.62 : 0.98, 23), e.rotation.set(0, 0, 0), e.updateProjectionMatrix();
    const u = 4.32, m = 2 * u * Math.tan(e.fov * Math.PI / 360);
    this.root.position.set(m * e.aspect * (h ? 0.16 : e.aspect <= 1.2 ? 0.24 : 0.192), 0.071, e.position.z - u), this.turn += ((n ? 0.21 : 0) - this.turn) * 0.12, this.runner.armor(a), this.runner.wear(s), this.runner.pitch = -0.12 + Math.sin(r * 1.6) * 0.035, this.runner.pose(i, !1, 2.74 - Math.atan(this.root.position.x / u) + Math.sin(r * 0.58) * 0.047 + this.turn, 0, 0, !1, !1, !1, r, 1, xl(this.elapsed)), this.halo.rotation.y = 0.13 * r;
  }
}
let be, Wt, xs;
function Co(t) {
  if (window.AudioContext) {
    if (!be) {
      be = new AudioContext(), Wt = be.createGain();
      const e = be.createDynamicsCompressor();
      e.threshold.value = -12, e.ratio.value = 5, e.attack.value = 3e-3, e.release.value = 0.16, Wt.connect(e).connect(be.destination), xs = be.createBuffer(1, be.sampleRate * 0.5, be.sampleRate);
      const i = xs.getChannelData(0);
      for (let s = 0; s < i.length; s++) i[s] = Math.random() * 2 - 1;
    }
    be.state === "suspended" && be.resume(), Wt.gain.value = t * 0.42;
  }
}
function _(t, e, i, s, o = 0, n = !1) {
  if (!be) return;
  const a = be.currentTime + o, r = be.createGain();
  if (r.connect(Wt), r.gain.setValueAtTime(s, a), r.gain.exponentialRampToValueAtTime(1e-4, a + i), n) {
    const l = be.createBiquadFilter();
    l.frequency.setValueAtTime(t, a), l.frequency.exponentialRampToValueAtTime(e, a + i), l.connect(r);
    const h = be.createBufferSource();
    h.buffer = xs, h.connect(l), h.start(a), h.stop(a + i);
  } else {
    const l = be.createOscillator();
    l.frequency.setValueAtTime(t, a), l.frequency.exponentialRampToValueAtTime(e, a + i), l.connect(r), l.start(a), l.stop(a + i);
  }
}
function He(t, e, i, s, o = 0, n = 0) {
  if (!be) return;
  const a = be.currentTime + o, r = be.createBufferSource(), l = be.createGain(), h = be.createBiquadFilter(), u = be.createStereoPanner();
  r.buffer = xs, h.type = "bandpass", h.Q.value = e, h.frequency.value = t * (0.96 + Math.random() * 0.08), u.pan.value = n, l.gain.setValueAtTime(1e-4, a), l.gain.exponentialRampToValueAtTime(s, a + 2e-3), l.gain.exponentialRampToValueAtTime(1e-4, a + i), r.connect(h).connect(l).connect(u).connect(Wt), r.start(a, Math.random() * 0.035), r.stop(a + i);
}
function Ae(t, e = 1) {
  if (!(!be || Wt.gain.value === 0)) {
    if (["shot", "pump", "scatter", "pulse", "rail", "silenced"].includes(t)) {
      const i = t === "silenced" ? 0.32 : 1, s = Math.max(104, 302 - e * 27);
      He(s, 0.82, 0.34, 1.52 * i), He(1460, 1.5, 0.088, 0.63 * i), He(6350, 2.4, 0.046, 0.68 * i, 5e-3, 0.14), He(2930, 4, 0.09, 0.38, 0.059, 0.37), He(789, 0.72, 0.37, 0.31 * i, 0.076, -0.67), He(543, 0.82, 0.425, 0.26 * i, 0.118, 0.63);
    }
    switch (t) {
      case "click":
        _(800, 350, 0.09, 0.16), _(1200, 900, 0.055, 0.09, 0.035);
        break;
      case "fall":
        if (be) {
          const i = be.currentTime, s = be.createOscillator();
          s.type = "sawtooth", s.frequency.setValueAtTime(148, i), s.frequency.exponentialRampToValueAtTime(67, i + 0.31);
          for (const [o, n] of [[510, 0.45], [1040, 0.19]]) {
            const a = be.createBiquadFilter(), r = be.createGain();
            a.type = "bandpass", a.Q.value = 5, a.frequency.setValueAtTime(o, i), a.frequency.linearRampToValueAtTime(o * 0.74, i + 0.28), r.gain.setValueAtTime(1e-4, i), r.gain.linearRampToValueAtTime(n, i + 0.037), r.gain.exponentialRampToValueAtTime(1e-4, i + 0.35), s.connect(a).connect(r).connect(Wt);
          }
          s.start(i), s.stop(i + 0.36);
        }
        _(155, 30, 0.32, 0.88), _(1850, 350, 0.35, 0.5, 0.025, !0);
        break;
      case "slide":
      case "roll":
        _(2900, 260, 0.48, 0.39, 0, !0), _(550, 85, 0.33, 0.41, 0.13, !0), t === "roll" && _(140, 46, 0.24, 0.63, 0.17);
        break;
      case "bull":
      case "head":
        _(2170, 1750, 0.19, 0.29), _(3120, 2660, 0.22, 0.21, 0.036), _(560, 1120, 0.14, 0.18, 0.06);
        break;
      case "distant":
        _(130, 56, 0.19, 0.25), _(2700, 340, 0.24, 0.28, 0, !0);
        break;
      case "pulse":
        _(1350, 120, 0.21, 0.37), _(450, 39, 0.32, 0.49), _(8700, 200, 0.15, 0.23, 0, !0);
        break;
      case "silenced":
        _(640, 110, 0.11, 0.29), _(2700, 380, 0.16, 0.22, 0, !0);
        break;
      case "rail":
        _(2200, 92, 0.43, 0.48), _(190, 44, 0.39, 0.66), _(9550, 46, 0.46, 0.59, 0, !0);
        break;
      case "pump":
      case "scatter":
        _(126, 31, 0.42, 0.89), _(8700, 220, 0.37, 0.93, 0, !0), _(3700, 260, 0.38, 0.55, 0.033, !0), _(1850, 90, 0.32, 0.28, 0.126, !0), t === "pump" && (_(4100, 950, 0.16, 0.36, 0.33, !0), _(2300, 500, 0.13, 0.42, 0.51, !0), _(655, 190, 0.11, 0.21, 0.53));
        break;
      case "shot":
        _(3600 + Math.random() * 800, 920, 0.055, 0.34, 0, !0), _(1800, 260, 0.25, 0.23, 0.107, !0), e > 5 && _(84, 26, 0.42, 0.71, 0.04), _(3400, 1200, 0.08, 0.17, 0.17, !0), _(160 - e * 8, 42, 0.23, 0.91), _(8400, 170, 0.17, 0.55, 0, !0), _(1500, 95, 0.29, 0.45, 0.06, !0);
        break;
      case "hit":
        _(1560, 760, 0.09, 0.28), _(3e3, 500, 0.07, 0.45, 0, !0);
        break;
      case "stow":
      case "draw": {
        const i = t === "draw";
        He(920, 0.65, 0.245, 0.47, i ? 0.051 : 0, 0.51), He(3800, 1.6, 0.083, 0.46, i ? 0 : 0.14, 0.35), _(i ? 176 : 260, i ? 335 : 103, 0.094, 0.22, i ? 0.058 : 0.133);
        break;
      }
      case "clatter":
        He(2230, 1, 0.085, 0.56, 0, -0.56), He(4230, 1.7, 0.145, 0.32, 0.052, -0.49), _(785, 692, 0.11, 0.08, 0.019);
        break;
      case "slash":
        He(1870, 0.52, 0.245, 0.52, 0.012, -0.24), _(840, 116, 0.19, 0.57, 0, !0);
        break;
      case "kill":
        He(4250, 0.92, 0.116, 0.53), _(164, 57, 0.226, 0.59);
        for (const [i, s] of [739.99, 1108.73, 1479.98].entries()) _(s * 1.013, s, 0.25, 0.19, 0.034 + i * 0.062);
        break;
      case "gate":
        _(530, 700, 0.12, 0.32), _(1070, 1410, 0.23, 0.33, 0.09);
        break;
      case "hurt":
        _(100, 33, 0.3, 0.7), _(2050, 280, 0.19, 0.56, 0, !0);
        break;
      case "reload":
        He(1110, 1, 0.18, 0.43, 0.01, -0.24), _(4700, 400, 0.14, 0.4, 0, !0);
        break;
      case "release":
        _(3650, 900, 0.067, 0.38, 0, !0), _(950, 410, 0.048, 0.22, 0.038);
        break;
      case "seat":
        _(1800, 390, 0.115, 0.45, 0, !0), _(280, Math.max(58, 160 - 16 * e), 0.104, 0.36);
        break;
      case "latch":
        _(1400, 600, 0.097, 0.34, 0, !0), _(3500, 1040, 0.068, 0.37, 0.056, !0), _(790, 370, 0.07, 0.19, 0.063);
        break;
      case "jump":
      case "climb":
        _(1300, 290, 0.21, 0.23, 0, !0);
        break;
      case "triple":
        _(410, 960, 0.25, 0.23), _(650, 1380, 0.32, 0.12, 0.064), _(3900, 230, 0.39, 0.2, 0, !0);
        break;
      case "double":
        _(260, 620, 0.19, 0.25), _(3e3, 350, 0.27, 0.25, 0, !0);
        break;
      case "land":
      case "step":
        He(1160, 0.8, 0.133, t === "step" ? 0.094 : 0.21), _(95, 40, 0.12, t === "step" ? 0.18 : 0.46), _(1600, 130, 0.13, 0.13, 0, !0);
        break;
      case "boost":
        _(85, 540, 0.43, 0.48), _(440, 4100, 0.5, 0.5, 0, !0);
        break;
    }
  }
}
class Ml {
  drops = [];
  clear() {
    for (const e of this.drops) e.mesh.removeFromParent();
    this.drops.length = 0;
  }
  release(e, i, s) {
    if (!(e instanceof d.Mesh)) return;
    e.updateWorldMatrix(!0, !1), i.updateWorldMatrix(!0, !1);
    const o = e.clone();
    o.visible = !0, e.geometry.computeBoundingBox();
    const n = e.geometry.boundingBox.getCenter(new d.Vector3()), a = new d.Group();
    a.add(o), a.position.copy(n).applyMatrix4(e.matrixWorld).applyMatrix4(i.matrixWorld), a.quaternion.copy(i.quaternion).multiply(e.getWorldQuaternion(new d.Quaternion())), o.position.copy(n).negate(), o.quaternion.identity();
    const r = new d.Vector3(-0.74, -0.4, -0.52).applyQuaternion(i.quaternion);
    r.y -= 0.6, s.add(a), this.drops.push({ mesh: a, velocity: r, age: 0, landed: !1 }), this.drops.length > 5 && this.drops.shift().mesh.removeFromParent();
  }
  update(e, i) {
    for (let s = this.drops.length - 1; s >= 0; s--) {
      const o = this.drops[s], n = o.mesh.position;
      if (o.age += e, o.age > 5 || n.y < -20) {
        o.mesh.removeFromParent(), this.drops.splice(s, 1);
        continue;
      }
      if (o.landed) continue;
      const a = n.y;
      o.velocity.y -= 9.81 * e, n.addScaledVector(o.velocity, e), o.mesh.rotateX(5.2 * e), o.mesh.rotateZ(-7.3 * e);
      let r = -1 / 0;
      for (const { min: l, max: h } of i) n.x >= l.x && n.x <= h.x && n.z >= l.z && n.z <= h.z && a >= h.y + 0.032 && n.y <= h.y + 0.032 && (r = Math.max(r, h.y + 0.032));
      Number.isFinite(r) && (n.y = r, o.velocity.y < -2.4 ? (Ae("clatter"), o.velocity.multiplyScalar(0.24), o.velocity.y *= -1) : (o.landed = !0, o.mesh.rotation.set(0, o.mesh.rotation.y, Math.PI / 2, "YXZ")));
    }
  }
}
function Sl(t, e) {
  const i = new d.Group(), s = e.platforms[0], o = e.platforms[1], n = s.x < o.x, a = e.name === "Helix Station" ? -36.5 : -33;
  i.position.set(n ? 32 : s.x * 0.38, 0, n ? s.z * 0.47 : a), i.rotation.y = n ? -Math.PI / 2 : 0, t.add(i);
  const r = 1516852, l = 6321026, h = 3425105, u = new d.Color(e.accent).getHex(), m = [], f = [], w = new d.BoxGeometry(), y = new d.CylinderGeometry(1, 1, 1, 24);
  function x(S, E, D, T, $, z = !1) {
    const k = new d.Color($).multiplyScalar(z ? 2.45 : 1), b = new d.BufferAttribute(new Float32Array(S.attributes.position.count * 3), 3);
    for (let M = 0; M < b.count; M++) b.setXYZ(M, k.r, k.g, k.b);
    S.setAttribute("color", b), (z ? f : m).push(S.translate(E, D, T));
  }
  function v(S, E, D, T, $, z, k = r, b = 0, M = !1) {
    x(w.clone().scale(T, $, z).rotateZ(b), S, E, D, k, M);
  }
  function p(S, E, D, T, $, z, k = !1) {
    x(y.clone().scale(T, $, T), S, E, D, z, k);
  }
  function g(S, E, D, T, $, z, k = !1, b = 0) {
    x(new d.TorusGeometry(T, $, 10, 72).rotateX(b), S, E, D, z, k);
  }
  function P(S, E, D, T, $) {
    for (const z of [-1, 1]) v(S, E + z * 0.88, D, T, 0.21, 0.56, $);
    for (let z = 0; z < T / 2; z++) v(S - T * 0.5 + z * 2 + 1, E, D, 0.16, 2.52, 0.23, $, z % 2 ? 0.85 : -0.85);
    v(S, E - 0.88, D + 0.303, T * 0.83, 0.067, 0.05, u, 0, !0);
  }
  function A(S, E) {
    p(S, E * 0.5 - 10, 0, 0.62, E + 20, r), p(S, E + 1.6, 0, 0.12, 3.8, l), p(S, E + 3.58, 0, 0.14, 0.31, 16729648, !0);
    for (let D = -7; D < E; D += 2.6) p(S, D, 0, 0.76, 0.39, h), p(S, D + 0.13, 0, 0.78, 0.073, u, !0);
  }
  switch (e.name) {
    case "Glass Harbor":
      for (const S of [-1, 1]) {
        const E = S * 13, D = S > 0 ? 22 : 14;
        for (const T of [-1, 1]) v(E + T * 1.35, D / 2 - 5, 0, 0.51, D + 10, 1.3, l);
        P(E, D, 0, 24, 9848355), v(E + S * 9, D - 2, 0, 4, 2.4, 2.5, h), v(E, D + 3, 0, 0.31, 6, 0.41, l), v(E, D + 6.04, 0, 0.31, 0.26, 0.45, 16727322, 0, !0);
        for (const T of [-1, 1]) v(E + T * 5, D + 3.1, 0, 0.064, 11.65, 0.064, r, T * 1.08), v(E - S * 7 + T * 1.3, D - 3.5, 0, 0.064, 6, 0.064, r);
        v(E - S * 7, D - 7, 0, 5.6, 2.2, 2.2, h);
        for (let T = -9; T <= 9; T++) v(E - S * 7 + T * 0.28, D - 7, 1.11, 0.083, 2, 0.074, l);
      }
      break;
    case "Copper Canyon":
      for (let S = 0; S < 7; S++) {
        const E = (S - 3) * 6.7, D = 12 + S * 13 % 21;
        p(E, (D - 18) / 2, 0, 2.28, D + 18, 7487018);
        for (let T = -7; T < D; T += 2.8) p(E, T, 0, 2.37, 0.19, h);
        p(E, D - 0.63, 0, 2.42, 0.34, u, !0);
        for (let T = 0; T < 3; T++) p(E, D - T * 0.16, 0, 2.48, 0.107, r);
        for (let T = 0; T < 8; T++) v(E - 1.6 + T * 0.45, D - 2.8, 2.1, 0.14, 3.27, 0.25, l);
      }
      break;
    case "Lotus Market":
      for (let S = 0; S < 4; S++) {
        const E = (S - 1.5) * 11;
        A(E, 22);
        for (let D = 0; D < 3; D++) {
          const T = 5 + 6 * D;
          v(E, T, 0, 10.7, 0.38, 4, r), v(E, T - 0.22, 2, 10.2, 0.11, 0.08, u, 0, !0);
          for (let $ = -2; $ <= 2; $++) {
            const z = E + $ * 1.96, k = T - 2.2 - 0.48 * Math.cos($);
            p(z, (k + T) / 2, 1.36, 0.032, T - k, r), x(new d.SphereGeometry(0.56, 16, 10).scale(1, 1.59, 1), z, k, 1.36, ($ + D) % 2 ? u : 16751180, !0);
            for (const b of [-1, 1]) p(z, k + b * 0.78, 1.36, 0.33, 0.2, r);
          }
        }
      }
      break;
    case "Frost Relay":
      for (let S = -1; S <= 1; S++) {
        const E = 13 * S, D = 13 + (S + 1) * 5;
        v(E, D * 0.5 - 4, -1, 12, D + 21, 2.6, h), g(E, D, 1, 5.55, 0.61, l), g(E, D, 1.53, 5.41, 0.054, u, !0), g(E, D, 1, 1.04, 0.42, r);
        for (let T = 0; T < 15; T++) {
          const $ = T * Math.PI * 2 / 15;
          v(E + Math.cos($) * 3.1, D + Math.sin($) * 3.1, 0.65, 4.35, 0.96, 0.32, l, $ + 0.29);
        }
        for (let T = 0; T < 6; T++) v(E, D - 6.7 - T * 0.59, 0.54, 11, 0.16, 0.29, r);
      }
      break;
    case "Helix Station":
      A(0, 39);
      for (let S = 0; S < 88; S++) {
        const E = S * 0.18;
        for (const D of [-1, 1]) {
          const T = D * 5 * Math.cos(E), $ = D * 2.9 * Math.sin(E);
          v(T, S * 0.43 - 4, $, 1.4, 0.37, 0.71, h), v(T, S * 0.43 - 4, $ + 0.37, 1.3, 0.09, 0.07, u, 0, !0);
        }
      }
      for (let S = 0; S < 4; S++) g(0, S * 8, 0, 5.7, 0.12, l, !1, Math.PI * 0.5);
      break;
    case "Sunrise Terminal":
      for (const S of [-1, 1]) {
        A(S * 12, 32), p(S * 12, 15, 0, 1.9, 35, h);
        for (let E = 0; E < 4; E++) p(S * 12, 30 + E * 0.62, 0, 2.5 + E * 0.42, 0.63, l), p(S * 12, 30.21 + E * 0.62, 0, 2.6 + E * 0.42, 0.11, u, !0);
      }
      for (const S of [10, 23]) P(0, S, -0.4, 24, h);
      g(0, 24, 1, 8.42, 0.56, r), g(0, 24, 1.53, 8.31, 0.13, u, !0), g(0, 24, 1.48, 7.88, 0.047, 16743751, !0);
      break;
    default:
      for (const S of [-1, 1]) A(S * 14, 22);
      P(0, 17, 0, 28, l), e.launches.length && g(0, 17, 1, 4.5, 0.15, u, !0);
  }
  i.add(new d.Mesh(Et(m), new d.MeshStandardMaterial({ vertexColors: !0, metalness: 0.39, roughness: 0.48 })), new d.Mesh(Et(f), new d.MeshBasicMaterial({ vertexColors: !0 })));
}
class El {
  direction = new d.Vector3(-0.57, 0.96, -0.79).normalize();
  view = new d.OrthographicCamera(-46, 46, 46, -46, 1, 160);
  stage = new d.Scene();
  atlas = new d.WebGLRenderTarget(1536, 1536, { format: d.RedFormat, depthTexture: new d.DepthTexture(1536, 1536, d.UnsignedIntType) });
  pending = !0;
  shapes = new d.InstancedMesh(new d.BoxGeometry(), new d.MeshBasicMaterial({ colorWrite: !1, side: d.BackSide }), 64);
  uniforms = { sunDepth: { value: this.atlas.depthTexture }, sunClip: { value: new d.Matrix4() }, sunDir: { value: this.direction }, quality: { value: 0 } };
  constructor() {
    const e = new d.Vector3(0, 10, 0);
    this.view.position.copy(this.direction).multiplyScalar(80).add(e), this.view.lookAt(e), this.view.updateMatrixWorld(), this.uniforms.sunClip.value.multiplyMatrices(this.view.projectionMatrix, this.view.matrixWorldInverse), this.shapes.frustumCulled = !1, this.stage.add(this.shapes);
  }
  layout(e) {
    const i = new d.Matrix4();
    this.shapes.count = e.length, e.forEach(({ x: s, z: o, top: n, bottom: a, w: r, d: l }, h) => {
      i.makeScale(r, n - a, l).setPosition(s, (n + a) * 0.5, o), this.shapes.setMatrixAt(h, i);
    }), this.shapes.instanceMatrix.needsUpdate = !0, this.pending = !0;
  }
  invalidate() {
    this.pending = !0;
  }
  update(e, i) {
    if (this.uniforms.quality.value = i, !this.pending || i === 0) return;
    const s = e.getRenderTarget();
    try {
      e.setRenderTarget(this.atlas), e.clear(), e.render(this.stage, this.view), this.pending = !1;
    } finally {
      e.setRenderTarget(s);
    }
  }
}
const Cl = `uniform float time;
uniform sampler2D sky;
uniform bool detail;
varying vec3 world, faceNormal;
varying vec2 tileUv;
flat varying vec4 facade;

float hash(vec2 p) {
  vec3 q=fract(vec3(p.xyx)*vec3(.1031,.103,.0973));
  q+=dot(q,q.yzx+33.33);
  return fract((q.x+q.y)*q.z);
}
float band(float x,float width,float aa){
  return 1.-smoothstep(width-aa,width+aa,abs(x));
}
vec3 neon(float id) {
  if(id<.5) return vec3(.022,1.08,1.34);
  if(id<1.5) return vec3(1.46,.13,.025);
  return vec3(.12,.48,1.39);
}

void main(){
  float kind=floor(facade.z), seed=facade.w;
  vec3 lightColor=neon(fract(facade.z)*10.);
  vec3 view=cameraPosition-world;
  float dist=length(view);
  vec3 eye=view/max(.01,dist), n=normalize(faceNormal);
  vec2 size=facade.xy;
  vec2 p=tileUv*size;
  vec3 r=reflect(-eye,n);
  vec3 reflected=texture2D(sky,vec2(.68+atan(r.x,-r.z)*.47746,clamp(.29+r.y*.76,.03,.98))).rgb;
  float fres=1.-clamp(dot(n,eye),0.,1.);
  float key=.56+.24*n.x+.39*n.y-.19*n.z;
  vec3 steel=vec3(.013,.029,.045)*key+reflected*(.047+.12*fres*fres);
  vec3 color=steel;
  if(kind<.5){
    // Dark glass, recessed rooms, illuminated suspended ceilings and drawn blinds.
    vec2 grid=tileUv*max(vec2(1.),floor(size/vec2(1.06+fract(seed)*.55,2.52)+.5));
    vec2 id=floor(grid), f=fract(grid);
    vec2 pixel=max(fwidth(grid)*.48,vec2(.0001));
    float bank=hash(vec2(floor(id.x*.25),id.y)+seed);
    float row=hash(vec2(seed,floor(id.y)));
    float room=hash(id+seed);
    float on=step(.73,bank*.58+row*.4+room*.25);
    float brightness=.17+.47*bank+.35*room;
    vec3 lamps=mix(vec3(.35,.73,1.),vec3(1.,.51,.192),smoothstep(.38,.72,hash(vec2(id.y,seed))));
    float pane=band(f.x-.5,.464,pixel.x)*band(f.y-.56,.325,pixel.y);
    float rib=band(f.y-.105,.018,pixel.y);
    vec3 glass=vec3(.006,.022,.035)+reflected*(.22+.35*fres+.12*room);
    vec2 shift=vec2(dot(eye,vec3(n.z,0.,-n.x)),eye.y)*.45;
    vec2 back=f-shift;
    float ceiling=band(back.y-.76,.031,pixel.y);
    float fill=.07+.39*smoothstep(.24,.91,back.y)+ceiling*.48;
    if(detail){
      float shutter=smoothstep(.56,.98,room)*.68;
      float blinds=1.-smoothstep(.91-shutter-pixel.y,.91-shutter+pixel.y,f.y);
      float shade=step(hash(vec2(floor((back.x+id.x)*5.),id.y+seed)),.33);
      fill*=mix(.12,1.,blinds)*mix(1.-.84*shade,1.,smoothstep(.26,.51,back.y));
      fill*=1.-.63*band(f.x-.52,.018,pixel.x);
      float ledge=band(back.y-.36,.019,pixel.y);
      float monitor=band(fract(back.x*2.+room)-.5,.18,pixel.x*2.)*band(back.y-.45,.079,pixel.y);
      fill*=1.-.84*max(ledge,monitor);
      fill+=.065*monitor;
    }
    glass+=lamps*brightness*(.011+on*fill);
    color=mix(steel*.52,glass,pane)+rib*vec3(.015,.026,.033);
    float edge=min(p.x,size.x-p.x);
    color*=.63+.37*smoothstep(.0,.8,edge);
    color+=lightColor*.06*exp(-edge*2.);
  }else if(kind==2.){
    color=lightColor*(.79+.41*fract(seed)+.44*pow(max(0.,cos(world.y*.55-time)),10.));
  }else if(kind==3.){
    // Fine animated contour lines on the vertical LED displays.
    vec2 q=tileUv-.5;
    float phase=q.y*8.+seed+time*.34;
    float track=q.x+.37*sin(phase)+.12*sin(phase*1.49);
    float thin=abs(track+.072*sin(13.*q.y-time*.43));
    float lines=.5+.5*cos(track*120.+q.y*24.);
    float wave=exp(-abs(track)*5.7);
    float trace=exp(-thin*48.);
    vec3 tint=mix(lightColor,vec3(.95,.09,.16),.32+.31*sin(phase));
    color=lightColor*(.098+.14*(.5+q.x))+tint*wave*(.31+.38*lines);
    color+=trace*mix(lightColor,vec3(1.),.38)*1.36;
    float program=mod(floor(seed),4.);
    vec2 u=q*vec2(1.,3.82);
    vec2 g=vec2(u.x,fract(u.y+.5)-.5);
    float radial=length(g);
    if(program==1.){
      // Three stacked broken rings run at different speeds.
      float angle=atan(g.y,g.x+.00001)+time*.62*(1.+floor(u.y+.5)*.24);
      float iris=band(radial-.282,.018,.009)*step(-.69,cos(angle*3.));
      iris+=band(radial-.202,.006,.003)+band(radial-.345,.018,.01)*step(.45,cos(angle*30.));
      color=lightColor*(.023+iris*1.32+exp(-abs(radial-.27)*8.)*.31);
      color+=vec3(.78,.89,1.)*band(radial,.072,.012);
    }else if(program==2.){
      // Swept direction arrows and a vertical progress strip.
      float line=fract((u.y-abs(u.x)*.83)*2.1+time*.36);
      float fill=smoothstep(.22,.25,line)*step(line,.65)*step(abs(u.x),.34);
      color=lightColor*(.081+fill*(.65+.54*cos(q.y*13.+time*2.)));
      color+=vec3(.95,.83,.4)*band(q.x-.41,.014,.006)*step(q.y,.43*sin(time*.45));
    }else if(program==3.){
      float y=fract(u.y*.55+.5)-.5;
      float sphere=length(vec2(u.x,y*1.83));
      float orbit=length(vec2(u.x,(y+u.x*.133)*7.));
      float eclipse=1.-smoothstep(.282,.304,sphere);
      color=vec3(.018,.016,.051)+lightColor*(.82*eclipse*(.5+.45*sin(u.y*69.+time))+exp(-abs(sphere-.33)*21.)*.67);
      color+=vec3(.5,.81,1.)*band(orbit-.424,.015,.013);
    }
    color*=.92+.08*cos((q.y+time*.015)*385.);
    color+=reflected*.28;
  }else if(kind==4.){
    color=vec3(4.,.093,.016)*(.38+1.6*pow(max(0.,cos(time*3.+seed)),12.));
  }else if(kind==5.){
    float slat=band(fract(p.y*5.)-.46,.18,max(.015,fwidth(p.y)*2.5));
    color=steel*(.32+.98*slat);
  }
  float layer=1.-smoothstep(-36.,29.,world.y);
  float drift=.5+.24*sin(.105*world.x+time*.079)+.23*cos(.17*world.z-time*.11+world.y*.08);
  float haze=.67*smoothstep(15.,159.,dist)+.54*(1.-smoothstep(-52.,4.,world.y));
  haze+=layer*(.27+.29*drift)*smoothstep(6.,58.,dist);
  vec3 air=mix(vec3(.025,.081,.121),vec3(.083,.16,.22),smoothstep(8.,92.,world.y));
  air+=vec3(.26,.084,.025)*pow(max(0.,dot(-eye,normalize(vec3(-.24,.27,-1.)))),14.);
  gl_FragColor=vec4(mix(color,air,min(.95,haze)),1.);
  #include <colorspace_fragment>
}\r
`, Dl = `attribute vec4 wall;
varying vec3 world, faceNormal;
varying vec2 tileUv;
flat varying vec4 facade;
void main(){
  world=position;
  faceNormal=normal;
  tileUv=uv;
  facade=wall;
  gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);
}
`, on = 0, Le = 1, wi = 2, sa = 3, no = 4, Zi = 5;
class Os {
  positions = [];
  faces = [];
  uvs = [];
  indices = [];
  center = new d.Vector3();
  rotation = 0;
  hue = 0;
  seed = 0;
  place(e, i, s, o, n) {
    this.center.set(e, 0, i), this.rotation = s, this.hue = o, this.seed = n;
  }
  volume(e, i, s, o, n, a, r, l = 0) {
    const h = o / 2, u = a / 2, m = Math.min(h * 0.84, u * 0.84, l), f = m ? [[m - h, u], [h - m, u], [h, u - m], [h, m - u], [h - m, -u], [m - h, -u], [-h, m - u], [-h, u - m]] : [[-h, u], [h, u], [h, -u], [-h, -u]], w = Math.cos(this.rotation), y = Math.sin(this.rotation), x = (p, g, P, A, S, E) => {
      const [D, T] = f[p];
      this.positions.push(this.center.x + (e + D) * w + (s + T) * y, i + g, this.center.z + (s + T) * w - (e + D) * y), this.uvs.push(P, A), this.faces.push(S, n, E + this.hue * 0.1, this.seed);
    }, v = f.length;
    for (let p = 0; p < v; p++) {
      const g = (p + 1) % v, P = this.positions.length / 3, A = Math.hypot(f[p][0] - f[g][0], f[p][1] - f[g][1]), S = r === sa && p !== 0 ? Le : r;
      x(p, -n / 2, 0, 0, A, S), x(g, -n / 2, 1, 0, A, S), x(g, n / 2, 1, 1, A, S), x(p, n / 2, 0, 1, A, S), this.indices.push(P, P + 1, P + 2, P, P + 2, P + 3);
    }
    for (const p of [-1, 1]) {
      const g = this.positions.length / 3;
      for (let P = 0; P < v; P++) x(P, p * n / 2, 0.5 + f[P][0] / o, 0.5 + f[P][1] / a, o, r === no ? no : Le);
      for (let P = 1; P < v - 1; P++) this.indices.push(g, g + P + (p < 0 ? 1 : 0), g + P + (p < 0 ? 0 : 1));
    }
  }
  build(e) {
    const i = new d.BufferGeometry();
    i.setAttribute("position", new d.Float32BufferAttribute(this.positions, 3)), i.setAttribute("uv", new d.Float32BufferAttribute(this.uvs, 2)), i.setAttribute("wall", new d.Float32BufferAttribute(this.faces, 4)), i.setIndex(this.indices), i.computeVertexNormals();
    const s = new d.Mesh(i, e);
    return s.matrixAutoUpdate = !1, s;
  }
}
const $l = [[-40, -12, 16, 12, 32, 0, 0.32], [38, -14, 14, 13, 46, 0, 0.36], [-26, -40, 12, 11, 26, 1, 0], [24, -41, 13, 10, 37, 1, 0.41], [-8, -46, 10, 9, 10, 0, 0], [43, 8, 15, 12, 19, 1, 0], [-41, 12, 12, 11, 43, 2, 0.48], [37, 30, 12, 10, 31, 2, 0], [-29, 37, 14, 12, 19, 1, 0.37], [16, 44, 16, 11, 48, 0, 0.36], [-8, 43, 11, 10, 32, 2, 0], [-45, -30, 9, 8, 49, 0, 0]];
function Pl(t, e) {
  const i = new d.ShaderMaterial({ vertexShader: Dl, fragmentShader: Cl, uniforms: { sky: { value: e }, time: { value: 0 }, detail: { value: !0 } } });
  let s = 21685;
  const o = () => (s = Math.imul(1664525, s) + 1013904223 >>> 0) / 4294967296, n = new Os(), a = new Os(), r = new Os();
  function l(m, f, w, y, x, v, p, g) {
    const P = m === n, A = -52, S = v - A, E = y * (0.045 + o() * 0.099), D = x / 2, T = y / 2 - E;
    m.place(f, w, Math.atan2(-f, -w) + (o() - 0.5) * 0.51, p, o() * 60);
    const $ = m.volume.bind(m);
    $(0, v - S / 2, 0, y, S, x, on, E);
    const z = o() < 0.5 ? 1 : -1, k = v + 1 + o() * 5;
    $(z * y * 0.39, (k + A) * 0.5, -x * 0.13, y * 0.31, k - A, x * 0.62, Le, 0.38), $(z * y * 0.547, v * 0.54, -x * 0.12, 0.16, v * 0.97, x * 0.19, Zi), $(0, v + 0.33, 0, y + 0.55, 0.7, x + 0.55, Le, E + 0.1), $(0, v + 1.6, -x * 0.09, y * 0.62, 2.1, x * 0.61, Zi, 0.32), $(0, v + 2.94, -x * 0.09, y * 0.65, 0.62, x * 0.63, Le, 0.4);
    for (const b of [-1, 1]) {
      $(b * T, v - S * 0.5, D, 0.44, S, 0.62, Le);
      const M = v * (0.43 + 0.64 * o());
      $(b * T, v - M * 0.5 - 0.5, D + 0.322, 0.105, M, 0.07, wi), P && ($(b * y * 0.5, v - S * 0.5, -x * 0.18, 0.55, S, 0.54, Le), $(b * (y * 0.5 + 0.29), v * 0.25, -x * 0.18, 0.08, v + 8, 0.15, wi));
    }
    for (let b = v - 8 - o() * 6; b > -18; b -= 11 + o() * 9) $(0, b, 0, y + 0.64, 0.55, x + 0.64, Le, E + 0.12), $(0, b - 0.79, 0, y + 0.22, 1.08, x + 0.22, Zi, E + 0.05), P && ($(0, b - 1.42, 0, y + 0.52, 0.16, x + 0.52, Le, E + 0.12), $(-z * y * 0.17, b + 0.27, D + 0.35, y * 0.32, 0.065, 0.08, wi));
    if (P) {
      for (let b = -2; b <= 2; b++) {
        const M = T * b * 0.34;
        $(M, v - S * 0.5, D, 0.115, S, 0.37, Le), $(y / 2, v - S * 0.5, b * x * 0.13, 0.33, S, 0.12, Le);
      }
      for (let b = 0; b < 5; b++) $((o() - 0.5) * y * 0.67, v + 1.24, D * 0.79, 0.94, 1.25, 1.1, Zi, 0.08);
    }
    for (let b = 0; b < (P ? 5 : 2); b++) {
      const M = (o() - 0.5) * y * 0.72, C = (o() - 0.5) * x * 0.55, L = v + 4 + o() * (b === 0 ? 10 : 4);
      $(M, (v + L) / 2, C, 0.106, L - v, 0.106, Le), $(M, v + 2.54, C, 0.34, 4.35, 0.34, Le), b < 2 && $(M, L, C, 0.19, 0.28, 0.19, no);
    }
    if (g) {
      const b = y * g, M = b * 3.82, C = -z * (T - b / 2 - 0.62), L = v - M / 2 - 3.2;
      $(C, L, D + 0.53, b + 0.52, M + 0.72, 0.72, Le, 0.14), $(C, L, D + 0.97, b, M, 0.18, sa);
      for (const G of [-1, 1]) $(C + G * (b * 0.5 + 0.12), L, D + 0.95, 0.075, M + 0.32, 0.1, wi), $(C, L + G * (M * 0.5 + 0.12), D + 0.88, b + 0.6, 0.12, 0.43, Le);
    }
  }
  for (const [m, f, w, y, x, v, p] of $l) l(n, m, f, w, y, x, v, p);
  for (let m = 0; m < 25; m++) {
    const f = (m + 0.18 * o()) * Math.PI * 2 / 25, w = 62 + o() * 2.5, y = Math.cos(f) > 0.9 ? [17, 45, 21, 30][m % 4] : 13 + o() ** 1.3 * 45;
    l(a, Math.sin(f) * w, -Math.cos(f) * w, 9 + o() * 4, 7 + o() * 3, y, m % 3, m % 4 === 1 ? 0.37 : 0);
  }
  for (let m = 0; m < 34; m++) {
    const f = (m + 0.32 * o()) * Math.PI * 2 / 34, w = 101 + o() * 30;
    if (Math.cos(f) > 0.94 && Math.sin(f) < 0.12) continue;
    const y = 14 + o() ** 1.8 * 66;
    l(r, Math.sin(f) * w, -Math.cos(f) * w, 9 + o() * 8, 9 + o() * 6, y, m % 3, m % 6 === 0 ? 0.34 : 0);
  }
  for (const [m, f, w, y, x] of [[-40, -12, -41, 12, 14], [38, -14, 43, 8, 10], [16, 44, -8, 43, 21], [-26, -40, -8, -46, 6]]) {
    const v = Math.hypot(w - m, y - f);
    n.place((m + w) / 2, (f + y) / 2, Math.atan2(f - y, w - m), 0, o() * 60), n.volume(0, x, 0, v, 2.6, 3, on);
    for (const p of [-1, 1]) n.volume(0, x + 1.4 * p, 0, v, 0.31, 3.8, Le), n.volume(0, x - 1.44, p * 1.93, v, 0.09, 0.08, wi);
    for (let p = 0; p < v; p += 2.8) n.volume(p - v / 2, x, 0, 0.21, 2.8, 3.6, Le);
  }
  const h = r.build(i), u = [n.build(i), a.build(i), h];
  return u.forEach((m, f) => m.renderOrder = 10 + f), t.add(...u), (m, f) => {
    i.uniforms.time.value = m, i.uniforms.detail.value = f >= 2, h.visible = f > 0;
  };
}
const Tl = `varying vec3 vDir;
uniform sampler2D city;
uniform float time;
uniform vec3 horizon;
float lattice(vec2 p){
  vec3 q=fract(p.xyx*vec3(.1031,.103,.0973));
  q+=dot(q,q.yzx+33.33);
  return fract((q.x+q.y)*q.z);
}
float cloud(vec2 p){
  vec2 i=floor(p),f=fract(p);
  f=f*f*f*(f*(f*6.-15.)+10.);
  vec4 h=vec4(lattice(i),lattice(i+vec2(1.,0.)),lattice(i+vec2(0.,1.)),lattice(i+1.));
  return mix(mix(h.x,h.y,f.x),mix(h.z,h.w,f.x),f.y);
}
void main(){
  vec3 d=normalize(vDir);
  float angle=atan(d.x,-d.z)/3.14159265;
  vec2 uv=vec2(0.5+angle*1.5+0.18,.21+asin(d.y)*1.08);
  float level=uv.y;
  uv.y=clamp(level,.01,.992);
  vec3 color=texture2D(city,uv).rgb;
  vec3 sky=mix(vec3(.021,.065,.114),vec3(.003,.013,.028),smoothstep(.5,1.,d.y));
  color=mix(color,sky,smoothstep(.86,1.05,level));
  color=mix(vec3(.012,.036,.064),color,smoothstep(-.16,.11,level));
  // Desaturate the distant matte below cloud level. Nearby silhouettes, windows
  // and their parallax are rendered by the three districts in world space.
  float distanceFog=.67*(1.-smoothstep(.13,.48,d.y));
  vec3 air=vec3(.043,.115,.179)+vec3(.21,.072,.022)*pow(max(0.,dot(d,normalize(vec3(-.25,.25,-1.)))),15.);
  vec3 result=mix(color*1.18,air,distanceFog);
  if(d.y>.08){
    vec2 p=d.xz/(d.y+.12)*3.+vec2(.023,.007)*time;
    float a=cloud(p)*.45+.28*cloud(p*2.2)+.15*cloud(p*5.2)+.08*cloud(p*9.1)+.04*cloud(p*16.);
    float halo=pow(max(0.,dot(normalize(vec3(-.23,.22,-1.)),d)),36.);
    result+=smoothstep(.08,.54,d.y)*(a-.36)*vec3(.082,.122,.16);
    result+=smoothstep(.08,.14,d.y)*vec3(.22,.098,.041)*halo*(1.-a*.7);
  }
  result+=horizon*(.095+.18*exp(-abs(d.y-.14)*8.));
  gl_FragColor=vec4(max(result,vec3(.001)),1.);
  #include <colorspace_fragment>
}\r
`, zl = `attribute vec3 surface;
attribute float route;
flat varying vec3 panelInfo;
varying vec3 world,normalWS;
centroid varying vec2 surfaceUv;
varying vec2 local;
flat varying float kind;
void main(){
  world=position;
  normalWS=normal;
  local=uv*surface.xy;
  surfaceUv=uv*max(vec2(1.),floor(surface.xy/3.5+.45));
  kind=surface.z;
  panelInfo=vec3(surface.xy,route);
  gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);
}
`, Al = `uniform sampler2D concrete, service, asphalt, plate, reflectionTex;
uniform vec2 dimensions;
uniform bool reflectScene,ready;
uniform samplerCube buildings;
uniform float time,quality;
uniform vec3 sunDir,guideColor;
uniform mat4 sunClip;
uniform highp sampler2D sunDepth;

// Use the actual layout as the occluder. Depth is linear in the light's
// orthographic projection and filtering is done after the comparison.
float daylight(vec3 pos,vec3 n) {
  if(quality<.5)return .86;
  vec3 q=(sunClip*vec4(pos+.035*n,1.)).xyz*.5+.5;
  vec2 sz=vec2(textureSize(sunDepth,0));
  vec2 cell=q.xy*sz-.5;
  vec2 f=fract(cell);
  vec2 uv=(floor(cell)+.5)/sz;
  vec2 d=1./sz;
  vec4 z=vec4(textureLod(sunDepth,uv,0.).x,textureLod(sunDepth,uv+vec2(d.x,0.),0.).x,
    textureLod(sunDepth,uv+vec2(0.,d.y),0.).x,textureLod(sunDepth,uv+d,0.).x);
  vec4 lit=smoothstep(vec4(q.z-.0014),vec4(q.z+.0003),z);
  return mix(mix(lit.x,lit.y,f.x),mix(lit.z,lit.w,f.x),f.y);
}
vec2 drops(vec2 uv,float seed) {
  vec2 id=floor(uv);
  vec3 h=fract(id.xyx*vec3(.1031,.11369,.13787)+seed);
  h+=dot(h,h.yzx+19.19);
  vec3 r=fract((h.xxy+h.yzz)*h.zyx);
  float t=fract(time*(.74+.63*r.z)+r.x+r.z);
  vec2 p=fract(uv)-.5-(r.xy-.5)*.24;
  float radius=length(p);
  float wave=radius-.34*t;
  return p/max(.02,radius)*sin(124.*wave)*exp(-abs(wave)*25.)*(1.-t);
}
float seam(float x,float range,float pixel){
  float d=abs(fract(x+.5)-.5);
  return (1.-smoothstep(range,range+pixel,d))*min(1.,range/max(pixel,.0001));
}
varying vec3 world, normalWS;
centroid varying vec2 surfaceUv;
varying vec2 local;
flat varying float kind;
flat varying vec3 panelInfo;
void main(){
  bool ground=kind>1.5;
  vec3 n=normalize(normalWS);
  vec2 uv=surfaceUv;
  vec2 dx=dFdx(uv),dy=dFdy(uv);
  vec3 base;
  if(kind<.5) base=textureGrad(concrete,uv,dx,dy).rgb;
  else if(kind<1.5) base=textureGrad(service,uv,dx,dy).rgb;
  else if(kind<2.5) base=textureGrad(asphalt,uv,dx,dy).rgb;
  else base=textureGrad(plate,uv,dx,dy).rgb;
  // Project onto the face plane. Using XZ on the X-facing walls collapses
  // the moisture map into a single stripe, especially visible in highlights.
  vec2 weatherUV=ground?world.xz:vec2(n.z*world.x-n.x*world.z,world.y);
  vec3 grime=texture2D(asphalt,weatherUV*vec2(.113,.094)).rgb;
  grime=grime*.72+.28*texture2D(asphalt,weatherUV.yx*.37+vec2(.5,.2)).rgb;
  float wet=smoothstep(.025,.092,grime.r);
  vec3 eye=normalize(cameraPosition-world);
  float dist=length(cameraPosition-world);
  float exposed=daylight(world,n);
  float puddle=smoothstep(.04,.112,grime.g*.74+grime.r*.26);
  vec2 aa=max(vec2(.0001),fwidth(local));
  vec3 tangent=abs(n.x)>.5?vec3(0.,0.,-n.x):vec3(1.,0.,0.);
  vec3 bitangent=cross(n,tangent);
  vec2 ripple=vec2(0.);
  if(ground&&quality>=2.&&dist<19.&&n.y>0.){
    ripple=drops(world.xz*1.72,.24);
    if(quality>2.5)ripple+=drops(world.zx*2.35+.3,11.75).yx;
    ripple*=(1.-smoothstep(8.,19.,dist))*(.15+.85*puddle);
  }
  float grain=dot(base,vec3(.3,.6,.1));
  float closeup=1.-smoothstep(3.,21.,dist);
  vec2 slope=vec2(0.);
  if(quality>1.5){
    vec2 g=vec2(dFdx(grain),dFdy(grain));
    vec3 dp1=dFdx(world),dp2=dFdy(world);
    vec3 perp1=cross(dp2,n),perp2=cross(n,dp1);
    float det=dot(dp1,perp1);
    vec3 normalDelta=(perp1*g.x+perp2*g.y)*sign(det)*.008/max(abs(det),.0000001);
    slope=clamp(vec2(dot(normalDelta,tangent),dot(normalDelta,bitangent)),vec2(-.17),vec2(.17))*closeup;
    if(ground)slope*=.31-.28*puddle;
    n=normalize(n-tangent*(slope.x+ripple.x*.016)-bitangent*(slope.y+ripple.y*.016));
  }
  vec3 R=reflect(-eye,n);
  float fres=pow(1.-clamp(dot(eye,n),0.,1.),3.);
  // Parallax-correct the skyline probe for the camera's position on the roof.
  vec3 probePos=world-vec3(0.,7.,0.);
  vec3 sideOfBox=mix(vec3(-1.),vec3(1.),step(vec3(0.),R));
  vec3 hit=(vec3(51.,76.,51.)-sideOfBox*probePos)/max(abs(R),vec3(.00001));
  vec3 probeDir=probePos+R*max(0.,min(hit.x,min(hit.y,hit.z)));
  vec3 refl=vec3(.045,.127,.164);
  if(ready) refl=textureLod(buildings,probeDir,ground ? 1.6 : mix(4.6,2.85,kind)).rgb;
  vec3 color=base*vec3(.46,.69,.97)*(.58+.35*n.y-.19*n.z+.14*n.x);
  float sun=exposed*max(0.,dot(n,sunDir));
  vec3 direct=vec3(1.,.61,.32);
  color*=mix(vec3(.54,.68,.77),vec3(1.09,1.05,1.),exposed)+direct*sun*.6;
  float mist=exp(-max(world.y+cameraPosition.y,0.)*.065);
  float haze=1.-exp(-(.009+.009*mist)*dist);
  vec3 air=vec3(.058,.148,.209)+vec3(.185,.068,.025)*pow(max(0.,dot(-eye,normalize(vec3(-.25,.25,-1.)))),12.);
  if(!ground) {
    float edge=smoothstep(0.,.26,local.y);
    color*=(.23+.77*edge)*(.7+.3*smoothstep(0.,1.42,local.y));
    // Fine relief from the luminance of the actual concrete or steel panel.
    vec2 tuv=local*1.93;
    vec3 granules=texture2D(asphalt,tuv).rgb;
    float grain=dot(granules,vec3(.28,.6,.12));
    float mask=1.-smoothstep(1.4,8.,dist);
    float rough=clamp((grain-.08)*3.2,-.37,.41);
    color*=1.+rough*mask*mix(.94,.58,kind);
    color+=refl*mix(.018,.068,kind)*(.52+wet+fres*1.3);
    vec2 spacing=panelInfo.xy/max(vec2(1.),floor(panelInfo.xy/vec2(1.7,1.4)+.48));
    vec2 panel=local/spacing;
    float seamX=seam(panel.x,.003,aa.x/spacing.x);
    float seamY=seam(panel.y,.003,aa.y/spacing.y);
    color*=1.-max(seamX,seamY)*mix(.28,.65,kind);
    float bolt=length((abs(fract(panel)-.5)-.444)*spacing);
    color*=1.-.7*(1.-smoothstep(.013,.025+aa.x,bolt))*closeup;
    color+=.053*(1.-smoothstep(.002,.008+aa.x,abs(bolt-.022)))*closeup;
    color*=1.-.09*wet*(1.-smoothstep(.03,1.28,panelInfo.y-local.y));
    float side=min(local.x,panelInfo.x-local.x);
    float top=panelInfo.y-local.y;
    // Occlusion beneath the cap and soft spill from the linear edge luminaires.
    color*=.64+.36*smoothstep(.04,.44,side);
    color*=.52+.48*smoothstep(.22,.51,top);
    vec3 lamp=mix(vec3(.32,.89,1.),guideColor,panelInfo.z);
    color+=lamp*.105*exp(-max(0.,top-.19)*4.9)*smoothstep(.0,.54,side);
    color+=vec3(.1,.022,.002)*exp(-length(local.yx-vec2(.21,.17))*4.);
  } else {
    vec2 wobble=(base.rg-.07)*vec2(.041,.15)*(1.-.94*puddle)+(grime.rg-.08)*.023;
    wobble+=ripple*.011+slope*.06;
    // Flush service hatches and expansion joints break up the roof at metre scale.
    vec2 block=local/(kind<2.5?vec2(4.5,5.):max(vec2(1.),panelInfo.xy/ceil(panelInfo.xy/2.1)));
    vec2 width=aa/(kind<2.5?vec2(4.5,5.):vec2(1.65));
    float joints=max(seam(block.x,.004,width.x),seam(block.y,.004,width.y));
    color*=1.-.59*joints;
    float fillet=max(seam(block.x+.006,.002,width.x),seam(block.y+.006,.002,width.y));
    color+=fillet*.057;
    if(reflectScene&&kind<2.5) {
      vec2 suv=gl_FragCoord.xy/dimensions;
      suv.y=1.-suv.y;
      refl=texture2D(reflectionTex,suv+wobble).rgb;
      refl=(2.*refl+texture2D(reflectionTex,suv-wobble*.51).rgb+texture2D(reflectionTex,suv+wobble*.7).rgb)*.25;
    }
    float strength=(mix(.065,.48,fres)+.27*puddle+.052*wet)*(1.-.71*joints);
    color+=.015*(1.-puddle);
    color=mix(color*vec3(.6,.9,1.2),refl,strength);
    color+=pow(max(0.,dot(R,normalize(vec3(-.25,.25,-1.)))),34.)*vec3(.21,.105,.044)*puddle*exposed;
    if(kind>2.5){
      vec2 edge=min(local,panelInfo.xy-local);
      color+=mix(vec3(.05,.48,.8),guideColor,panelInfo.z)*.074*exp(-min(edge.x,edge.y)*4.);
    }
    color+=vec3(.024,.07,.07)*exp(-abs(abs(world.x)-2.)*1.5)*smoothstep(4.,13.,world.z);
  }
  vec3 H=normalize(eye+sunDir);
  color+=direct*pow(max(0.,dot(H,n)),mix(24.,104.,wet))*sun*(.064+.23*wet);
  if(quality>2.5){
    vec3 cold=normalize(vec3(19.,9.,13.)-world);
    color+=vec3(.05,.21,.38)*pow(max(0.,dot(R,cold)),48.)*wet;
    color+=vec3(.165,.071,.024)*pow(max(0.,dot(R,normalize(vec3(-17.,11.,-12.)-world))),32.)*wet;
  }
  gl_FragColor=vec4(mix(color,air,haze*.60),1.);
  #include <colorspace_fragment>
}\r
`, Be = 1055268, _e = 4808049, ei = 13368360, ki = 11336703, oa = new d.BoxGeometry(), Bl = new d.CylinderGeometry(1, 1, 1, 10);
function Yi(t, e = !1) {
  const i = [];
  function s(r, l) {
    const h = new d.Color(l).multiplyScalar(e ? 3.7 : 1), u = new d.BufferAttribute(new Float32Array(r.attributes.position.count * 3), 3);
    for (let m = 0; m < u.count; m++) u.setXYZ(m, h.r, h.g, h.b);
    r.setAttribute("color", u), i.push(r);
  }
  function o(r, l, h, u, m, f, w, y = 0, x = 0) {
    s(oa.clone().scale(u, m, f).rotateZ(y).rotateX(x).translate(r, l, h), w);
  }
  function n(r, l, h, u, m, f, w = 0) {
    s(Bl.clone().scale(u, m, u).rotateX(w).translate(r, l, h), f);
  }
  function a() {
    const r = e ? new d.MeshBasicMaterial({ vertexColors: !0 }) : new d.MeshStandardMaterial({ vertexColors: !0, metalness: 0.6, roughness: 0.43 });
    t.add(new d.Mesh(Et(i), r));
  }
  return { box: o, cylinder: n, finish: a };
}
function Ll(t, e, i, s, o, n, a) {
  const r = document.createElement("canvas");
  r.width = 512, r.height = 192;
  const l = r.getContext("2d");
  l.fillStyle = a ? "#dbeaf3" : "#0a1a21", l.textAlign = "center", l.font = "italic 1000 155px Arial", l.fillText(e, 256, 150, 500);
  for (let m = 0; m < 3400; m++) l.clearRect(Math.random() * 512, Math.random() * 192, Math.random() * 4, Math.random() * 2);
  const h = new d.CanvasTexture(r);
  h.colorSpace = d.SRGBColorSpace;
  const u = new d.Mesh(new d.PlaneGeometry(n, n * 0.375), new d.MeshBasicMaterial({ map: h, transparent: !0, opacity: 0.67, depthWrite: !1 }));
  u.position.set(i, s, o), t.add(u);
}
function jl(t) {
  const e = [];
  for (let l = 0; l < 8e3; l++) {
    const h = Math.random() * 68 - 34, u = Math.random() * 39, m = Math.random() * 68 - 34;
    e.push(h, u, m, h + 0.018, u + 0.22, m);
  }
  const i = new d.BufferGeometry();
  i.setAttribute("position", new d.Float32BufferAttribute(e, 3));
  const s = new d.LineSegments(i, new d.ShaderMaterial({ uniforms: { time: { value: 0 } }, transparent: !0, depthWrite: !1, blending: d.AdditiveBlending, vertexShader: `uniform float time;varying float fade;
    void main(){
      vec3 p=position;
      float rate=13.+mod(floor(float(gl_VertexID)*.5),8.);
      float tip=mod(float(gl_VertexID),2.);
      p.y=mod(p.y-tip*.22-time*rate,39.)+tip*.22;
      p.x+=p.y*.08+.18*sin(time*.95+p.z*.22);
      fade=(.45+.55*tip)*smoothstep(.35,2.,p.y)*(1.-smoothstep(3.,25.,distance(cameraPosition,p)));
      if(p.y<.3||p.y>38.)fade=0.;
      gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
    }`, fragmentShader: "varying float fade; void main(){gl_FragColor=vec4(.42,.64,.85,.155*fade);}" }));
  t.add(s);
  const o = [];
  function n(l, h, u, m, f, w = 1) {
    const y = new d.Color(h).multiplyScalar(w), x = new d.BufferAttribute(new Float32Array(l.attributes.position.count * 3), 3);
    for (let v = 0; v < x.count; v++) x.setXYZ(v, y.r, y.g, y.b);
    l.setAttribute("color", x), o.push(l.translate(u, m, f));
  }
  n(new oi(1.86, 0.54, 4.52, 1, 0.235), 4613242, 0, 0, 0), n(new oi(1.58, 0.65, 2.77, 2, 0.315).rotateX(0.09), 730424, 0, 0.37, -0.14), n(new oi(1.35, 0.085, 1.56, 1, 0.041), 4086122, 0, 0.698, -0.34);
  for (const l of [-1, 1]) {
    n(new oi(0.33, 0.31, 3.8, 1, 0.14), 1188660, l * 0.91, 0.06, 0), n(new d.BoxGeometry(0.061, 0.053, 2.45).toNonIndexed(), 7728639, l * 1.08, 0.12, 0.17, 2.1), n(new d.BoxGeometry(0.67, 0.112, 0.12).toNonIndexed(), 12188159, l * 0.48, 0.055, 2.239, 5.3), n(new d.BoxGeometry(0.73, 0.135, 0.12).toNonIndexed(), 16729374, l * 0.48, 0.062, -2.238, 5), n(new d.BoxGeometry(0.12, 0.37, 0.87).rotateX(0.25).toNonIndexed(), 2309450, l * 0.83, 0.346, -1.81);
    for (const h of [-1.34, 1.28]) n(new d.CylinderGeometry(0.442, 0.35, 0.48, 10).toNonIndexed(), 1452343, l * 0.94, -0.182, h), n(new d.CylinderGeometry(0.34, 0.32, 0.115, 10).toNonIndexed(), 3788799, l * 0.94, -0.438, h, 3.8);
  }
  const a = new d.InstancedMesh(Et(o), new d.MeshBasicMaterial({ vertexColors: !0 }), 24);
  a.frustumCulled = !1, a.instanceMatrix.setUsage(d.DynamicDrawUsage);
  const r = new d.Object3D();
  return t.add(a), (l, h) => {
    if (s.material.uniforms.time.value = l, s.visible = h > 0, i.setDrawRange(0, [0, 3200, 8500, 13e3, 16e3][h]), a.visible = h > 0, !!a.visible) {
      a.count = [0, 12, 18, 22, 24][h];
      for (let u = 0; u < a.count; u++) {
        const m = u % 2 ? 1 : -1, f = u * 3.114 + l * m * (0.09 + 0.018 * (u % 4)), w = 76 + u * 0.59;
        r.position.set(w * Math.cos(f), 7 + u * 19 % 28, w * Math.sin(f)), r.rotation.set(0.012 * Math.cos(f * 5), -f + (m < 0 ? Math.PI : 0), m * 0.085, "YXZ"), r.scale.setScalar(0.9 + u % 3 * 0.125), r.updateMatrix(), a.setMatrixAt(u, r.matrix);
      }
      a.instanceMatrix.needsUpdate = !0;
    }
  };
}
function Rl(t, e, i) {
  t.fog = new d.FogExp2(5667986, 95e-4);
  const s = new d.TextureLoader().load("/skyline.webp");
  s.colorSpace = d.SRGBColorSpace, s.wrapS = d.MirroredRepeatWrapping;
  const o = new d.Scene();
  t.add(o);
  const n = Pl(o, s), a = new d.WebGLCubeRenderTarget(384, { generateMipmaps: !0, minFilter: d.LinearMipmapLinearFilter }), r = new d.CubeCamera(0.35, 380, a);
  r.position.y = 7;
  const l = new El();
  let h = !1;
  i.domElement.addEventListener("webglcontextrestored", () => {
    h = !1, l.invalidate();
  });
  const u = Array.from({ length: 4 }, () => {
    const $ = new d.Texture();
    return $.wrapS = $.wrapT = d.RepeatWrapping, $.colorSpace = d.SRGBColorSpace, $.anisotropy = 8, $;
  });
  new d.ImageLoader().load("/materials.webp", ($) => {
    const z = Math.floor($.width / 2), k = Math.floor($.height / 2);
    u.forEach((b, M) => {
      const C = document.createElement("canvas");
      C.width = z, C.height = k, C.getContext("2d").drawImage($, M % 2 * z, Math.floor(M / 2) * k, z, k, 0, 0, z, k), b.image = C, b.needsUpdate = !0;
    });
  });
  const m = new d.Mesh(new d.SphereGeometry(290, 32, 20), new d.ShaderMaterial({ uniforms: { city: { value: s }, time: { value: 0 }, horizon: { value: new d.Color(4548745) } }, vertexShader: rr, fragmentShader: Tl, side: d.BackSide, depthWrite: !1 }));
  m.renderOrder = 13, o.add(m), t.add(new d.HemisphereLight(12446207, 3298421, 1.4));
  const f = new d.DirectionalLight(16760982, 2.4);
  f.position.copy(l.direction), t.add(f);
  const w = new d.DirectionalLight(6933247, 1.15);
  w.position.set(1, 1, 1), t.add(w);
  const y = new d.ShaderMaterial({ uniforms: { ...l.uniforms, guideColor: { value: new d.Color(ei) }, buildings: { value: null }, ready: { value: !1 }, concrete: { value: u[0] }, service: { value: u[1] }, asphalt: { value: u[2] }, plate: { value: u[3] }, reflectionTex: { value: e.reflection.texture }, dimensions: { value: new d.Vector2() }, reflectScene: { value: !0 }, time: { value: 0 } }, vertexShader: zl, fragmentShader: Al }), x = new d.Group();
  t.add(x), t.onBeforeRender = ($) => {
    const z = $.getRenderTarget();
    y.uniforms.reflectionTex.value = z === e.reflection ? null : e.reflection.texture, z && y.uniforms.dimensions.value.set(z.width, z.height);
  };
  const v = new d.ShaderMaterial({ vertexShader: cr, fragmentShader: lr, uniforms: { time: { value: 0 } } }), p = new d.Group();
  t.add(p);
  let g;
  function P($, z) {
    const { blocks: k, pads: b } = z ?? Ht, M = [], { box: C, cylinder: L, finish: G } = Yi($), F = Yi($, !0), W = Yi(x), j = Yi(x, !0), ve = new d.ShaderMaterial({ transparent: !0, depthWrite: !1, uniforms: {}, vertexShader: "varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}", fragmentShader: "varying vec2 v;void main(){vec2 a=abs(v-.5)*2.;gl_FragColor=vec4(.0,.004,.01,.9*(1.-smoothstep(.65,1.,max(a.x,a.y))));}" }), X = z ? new d.Color(z.accent).getHex() : ei, ce = z?.platforms.length ?? 11;
    if (k.forEach(({ x: q, z: R, w: H, d: I, top: ee, bottom: ne }, Ee) => {
      const le = ee - ne, Bo = Ee % 3 === 2 || Ee === 11 || Ee === 1, Kt = oa.clone().scale(H, le, I).translate(q, ee - le / 2, R), Ui = new d.BufferAttribute(new Float32Array(Kt.attributes.position.count * 3), 3);
      for (let Z = 0; Z < Ui.count; Z++) {
        const se = Kt.attributes.normal, Ve = Math.abs(se.getY(Z));
        Ui.setXYZ(Z, se.getX(Z) ? I : H, Ve ? I : le, Ve ? Ee || z ? 3 : 2 : Number(Bo));
      }
      if (Kt.setAttribute("surface", Ui), Kt.setAttribute("route", new d.BufferAttribute(new Float32Array(Ui.count).fill(Ee > 0 && Ee < ce ? 1 : 0), 1)), !z && Ee === 0) {
        x.add(new d.Mesh(Kt, y));
        return;
      }
      if (M.push(Kt), !z && !ne) {
        const Z = new d.Mesh(new d.PlaneGeometry(H + 2, I + 2), ve);
        Z.position.set(q, 0.012, R), Z.rotation.x = -Math.PI / 2, x.add(Z);
      }
      C(q, ee - 0.15, R, H + 0.077, 0.218, I + 0.077, Be), C(q, ee - 0.044, R, H + 0.11, 0.056, I + 0.11, _e);
      const Ct = z ? Ee >= ce ? z.difficulty === "Local" ? 7970252 : 16726036 : Ee === ce - 1 ? ei : X : Ee <= 10 ? ei : ki;
      if (z) {
        z.difficulty !== "Local" && C(q, ne - 0.19, R, H * 0.88, 0.38, I * 0.88, Be);
        for (const Z of [-1, 1]) z.difficulty !== "Local" && C(q + Z * H * 0.33, ne - 0.48, R, 0.32, 0.32, I * 0.82, _e), z.difficulty !== "Local" && F.box(q + Z * H * 0.33, ne - 0.65, R, 0.066, 0.025, I * 0.65, Ct), F.box(q + Z * (H * 0.5 - 0.16), ee + 9e-3, R, 0.053, 0.015, I - 0.27, Ct), F.box(q, ee + 9e-3, R + Z * (I * 0.5 - 0.16), H - 0.27, 0.015, 0.053, Ct);
        if (Ee < ce - 1 && !z.launches.includes(Ee)) {
          const Z = is(z.platforms[Ee], z.platforms[Ee + 1]), se = new d.Shape();
          se.moveTo(-0.87, -0.57);
          for (const [ie, ke] of [[0, 0.22], [0.87, -0.57], [0.87, -0.14], [0, 0.65], [-0.87, -0.14]]) se.lineTo(ie, ke);
          const Ve = new d.ShapeGeometry(se), Ce = new d.MeshBasicMaterial({ color: new d.Color(Ct).multiplyScalar(1.7) });
          for (const ie of [-0.42, 0.42]) {
            const ke = new d.Mesh(Ve, Ce);
            ke.rotation.order = "YXZ", ke.rotation.set(-Math.PI / 2, Z, 0), ke.position.set(q - Math.sin(Z) * ie, ee + 0.026, R - Math.cos(Z) * ie), $.add(ke);
          }
        }
      }
      for (const Z of [-1, 1]) {
        const se = R + Z * (I / 2 + 0.047), Ve = q + Z * (H / 2 + 0.047);
        if (F.box(q, ee - 0.11, se, H * 0.88, 0.034, 0.024, Ct), F.box(Ve, ee - 0.11, R, 0.024, 0.034, I * 0.83, Ct), !(le < 1)) {
          if (C(q, ne + 0.16, se, H, 0.32, 0.11, Be), C(Ve, ne + 0.16, R, 0.11, 0.32, I, Be), C(q, ne + 0.33, se, H, 0.04, 0.12, _e), le <= 1.26) {
            C(q, ee - 0.34, se, H - 0.16, 0.095, 0.096, _e);
            const Ce = H > I ? H : I;
            for (let ie = -2; ie <= 2; ie++) H > I ? C(q + Ce * 0.13 * ie, ee - 0.35, se + Z * 0.06, 0.135, 0.17, 0.034, 14854722, -0.49) : C(Ve + Z * 0.06, ee - 0.35, R + Ce * 0.13 * ie, 0.034, 0.17, 0.135, 14854722, 0, -0.49);
            for (const ie of [-1, 1]) H > I ? C(q + H * 0.39 * ie, 0.116, se, 0.4, 0.232, 0.31, _e) : C(Ve, 0.116, R + I * 0.39 * ie, 0.31, 0.232, 0.4, _e);
          }
          for (const Ce of [-1, 1]) {
            const ie = q + (H / 2 - 0.14) * Ce;
            C(ie, ne + le / 2, se, 0.29, le - 0.15, 0.105, _e), C(ie, ne + le / 2, se, 0.21, le - 0.18, 0.13, Be), F.box(ie, ee - 0.46, se, 0.06, 0.33, 0.15, Ct), F.box(ie, ne + 0.19, se, 0.09, 0.11, 0.15, 16736305);
            for (let ke = 0.6; ke < le - 0.4; ke += 1.36) {
              C(ie, ne + ke, se, 0.27, 0.11, 0.145, _e);
              for (const yi of [-1, 1]) L(ie + 0.083 * yi, ne + ke, se + Z * 0.084, 0.024, 0.038, 9018019, Math.PI / 2);
            }
          }
          if (H > 3 && le > 2) {
            const Ce = q + H * 0.33;
            C(Ce, ee - 0.71, se, 0.74, 0.72, 0.126, _e), C(Ce, ee - 0.71, se + Z * 0.05, 0.66, 0.64, 0.059, 528150);
            for (let ie = 0; ie < 6; ie++) C(Ce, ee - 0.47 - ie * 0.094, se + Z * 0.109, 0.61, 0.027, 0.108, 5333357, 0, Z * 0.44);
            C(Ce, ee - 0.32, se + Z * 0.057, 0.82, 0.054, 0.204, Be);
            for (const ie of [-1, 1]) L(Ce + ie * 0.347, ee - 0.69, se + Z * 0.076, 0.021, 0.036, 10266278, Math.PI / 2);
            for (let ie = 0; ie < 5; ie++) C(q - H * 0.32 + ie * 0.103, ne + 0.165, se + Z * 0.06, 0.039, 0.19, 0.019, 15054135, -0.41);
          }
          if (le > 2.65 && H >= 4) {
            const Ce = q - H * 0.5 + 0.58;
            C(Ce, ne + le * 0.5, se, 0.44, le - 0.63, 0.046, 2504261);
            for (const ke of [-1, 1]) {
              const yi = Ce + ke * 0.091;
              L(yi, ne + le * 0.5, se + Z * 0.099, 0.053, le - 0.79, ke === 1 ? 6912384 : 3491925);
              for (let Wi = 0.49; Wi < le - 0.39; Wi += 1.36) L(yi, ne + Wi, se + Z * 0.099, 0.068, 0.084, Be), L(yi, ne + Wi + 0.034, se + Z * 0.099, 0.07, 0.018, 10528934);
            }
            const ie = ne + 1.23;
            C(Ce, ie, se + Z * 0.108, 0.48, 0.68, 0.189, Be), C(Ce, ie, se + Z * 0.202, 0.398, 0.58, 0.051, 4610404), C(Ce, ie + 0.07, se + Z * 0.231, 0.287, 0.28, 0.036, Be);
            for (let ke = 0; ke < 3; ke++) F.box(Ce - 0.077 + 0.077 * ke, ie + 0.083, se + Z * 0.252, 0.033, 0.098, 0.019, ke ? ki : 16741939);
            for (const ke of [-1, 1]) L(Ce + ke * 0.14, ie - 0.197, se + Z * 0.234, 0.021, 0.031, 9213851, Math.PI / 2);
          }
          if (le > 2 && I > 2.8) for (const Ce of [-1, 1]) {
            const ie = R + Ce * (I * 0.5 - 0.25);
            C(Ve, ne + le * 0.5, ie, 0.105, le - 0.36, 0.23, Be), C(Ve + Z * 0.059, ne + le * 0.5, ie, 0.064, le - 0.55, 0.094, _e);
            for (let ke = 0.55; ke < le - 0.31; ke += 1.66) C(Ve + Z * 0.063, ne + ke, ie, 0.118, 0.098, 0.28, _e);
          }
          le > 4 && (C(Ve, ne + le * 0.5, R - I * 0.29, 0.13, le - 0.25, 0.36, Be), F.box(Ve, ne + le * 0.5, R - I * 0.29, 0.15, le * 0.61, 0.046, Ee % 2 ? ki : 16738092));
        }
      }
      if (le > 1.3 && Ll($, z && Ee >= ce ? "X" : z && Ee === ce - 1 ? "END" : !z && Ee === 11 ? "PF" : String(Ee).padStart(2, "0"), q, Math.max(ne + le * 0.5, ee - 2.5), R + I * 0.5 + 0.027, Math.min(H * 0.55, 4, le * 2.15), Bo), le > 4) {
        for (let Z = 1; Z < (le - 0.38) / 3; Z++) C(q, ee - Z * 3, R, H + 0.033, 0.09, I + 0.033, Be), C(q, ee - Z * 3 + 0.039, R, H + 0.047, 0.024, I + 0.047, _e);
        for (const Z of [-1, 1]) for (let se = 0; se < 2; se++) F.box(q + 0.26 * Z, ee - 0.64 - se * 0.27, R + I / 2 + 0.045, 0.59, 0.056, 0.03, Ct, -Z * 0.48);
      }
    }), $.add(new d.Mesh(Et(M), y)), !z) for (const q of [-1, 1]) {
      j.box(26.65 * q, 0.012, 0, 0.085, 0.018, 60, 16737826), j.box(0, 0.012, 29.65 * q, 54, 0.018, 0.085, 16737826), W.box(2.03 * q, 0.014, 14, 0.118, 0.017, 16, _e);
      for (let R = 0; R < 8; R++) j.box(2.03 * q, 0.027, 9 + R * 1.68, 0.041, 0.013, 0.59, ki);
      for (const R of [-32, 33]) {
        const H = q * 24;
        C(H, -7, R, 0.6, 50, 0.6, Be), C(H, 17, R, 0.72, 1.5, 0.72, _e), C(H, 20, R, 0.085, 9, 0.085, Be), F.box(H, 24.5, R, 0.15, 0.23, 0.15, 16720906), C(H - q * 4, 15, R, 9, 0.24, 0.35, Be), F.box(H - q * 6, 14.9, R, 3.8, 0.09, 0.38, ki);
        for (let I = 0; I < 3; I++) {
          const ee = new d.CatmullRomCurve3([new d.Vector3(H, 16 + I * 0.55, R), new d.Vector3(H + q * 6, 8 + I * 1.62, 0), new d.Vector3(H, 15 + I * 0.92, -R)]);
          $.add(new d.Mesh(new d.TubeGeometry(ee, 24, 0.04, 5), new d.MeshBasicMaterial({ color: Be })));
        }
      }
    }
    for (const { x: q, y: R, z: H } of b) {
      C(q, R + 0.028, H, 3.6, 0.056, 3.6, Be);
      const I = new d.Mesh(new d.PlaneGeometry(3.35, 3.35), v);
      if (I.rotation.order = "YXZ", I.rotation.x = -Math.PI * 0.5, z) {
        const ee = z.launches[z.pads.findIndex((ne) => ne.x === q && ne.z === H)];
        I.rotation.y = is(z.platforms[ee], z.checkpoints[ee]);
      }
      I.position.set(q, R + 0.06, H), $.add(I);
      for (const ee of [-1, 1]) {
        C(q + 1.77 * ee, R + 0.08, H, 0.113, 0.11, 3.54, _e);
        for (let ne = -1; ne < 2; ne++) F.box(q + 1.77 * ee, R + 0.1, H + 1.2 * ne, 0.12, 0.1, 0.4, ei);
      }
    }
    G(), F.finish(), z || (W.finish(), j.finish());
  }
  function A($) {
    if (p.children.length && g === $) return;
    g = $, l.layout(($ ?? Ht).blocks), y.uniforms.guideColor.value.set($?.accent ?? ei);
    const z = (k) => {
      k instanceof d.Mesh && (k.geometry.dispose(), !(k.material === y || k.material === v) && (k.material.map?.dispose(), k.material.dispose()));
    };
    for (const k of [p, x]) k.traverse(z), k.clear();
    P(p, $), $ && Sl(p, $), m.material.uniforms.horizon.value.set($?.accent ?? 4548745), h = !1, f.color.set($?.accent ?? 16760982).lerp(new d.Color(16768956), $ ? 0.36 : 0), w.color.set($ ? 16770766 : 6933247);
  }
  const S = new d.Group(), E = new d.Mesh(new d.TorusGeometry(1.19, 0.031, 6, 56), new d.MeshBasicMaterial({ color: new d.Color(13893415).multiplyScalar(3) }));
  S.add(E);
  const D = new d.Mesh(new d.TorusGeometry(1.28, 0.014, 5, 45, Math.PI * 1.55), new d.MeshBasicMaterial({ color: 16449503 }));
  S.add(D), t.add(S);
  const T = jl(t);
  return { ground: x, setCourse: A, update($, z, k) {
    if (l.update(i, k), T($, k), n($, k), m.material.uniforms.time.value = $, !h && s.image) {
      const M = i.autoClear;
      i.autoClear = !0;
      try {
        r.update(i, o), t.environment = a.texture, t.environmentIntensity = 0.58, y.uniforms.buildings.value = a.texture, y.uniforms.ready.value = h = !0;
      } finally {
        i.autoClear = M;
      }
    }
    if (y.uniforms.reflectScene.value = !g && k >= 2, y.uniforms.time.value = v.uniforms.time.value = $, S.visible = z >= 0, !S.visible) return;
    const b = (g ?? Ht).checkpoints[z];
    S.position.set(b.x, b.top + 1.32, b.z), S.rotation.y = g ? is(g.platforms[z], b) : Math.sin($ * 1.6) * 0.38, D.rotation.z = $ * 2;
  } };
}
class Fl {
  model = new d.Group();
  plates = [];
  raycaster = new d.Raycaster();
  white = new d.Color(15003373);
  constructor() {
    const e = new d.MeshStandardMaterial({ color: 4739421, roughness: 0.48, metalness: 0.58 }), i = [15859505, 1383200, 16736314, 1318446];
    for (const [s, o, n] of [[-8, 1.58, 28], [-5, 2.52, 27], [-3, 3.54, 27.5], [0, 2.99, 27.5], [3, 3.54, 27.5], [5, 2.52, 27], [8, 1.58, 28]]) {
      const a = Math.abs(s) <= 3 ? 2 : 0, r = new d.Group();
      r.position.set(s, o, n), r.rotation.y = Math.atan2(-s, 21 - n);
      const l = new d.Mesh(new d.BoxGeometry(0.115, o - a, 0.16), e);
      l.position.set(0, -(o - a) * 0.5, -0.11);
      const h = new d.Mesh(new d.CylinderGeometry(0.63, 0.63, 0.123, 48), e);
      h.rotation.x = Math.PI / 2, h.position.z = -0.064;
      const u = new d.Mesh(new d.CircleGeometry(0.586, 56), new d.MeshBasicMaterial({ color: this.white }));
      r.add(l, h, u);
      for (let m = 0; m < 4; m++) {
        const f = new d.Mesh(new d.RingGeometry([0, 0.148, 0.315, 0.5][m], [0.124, 0.273, 0.454, 0.56][m], 48), new d.MeshBasicMaterial({ color: i[m] }));
        f.position.z = 6e-3, u.add(f);
      }
      this.model.add(r), this.plates.push(u);
    }
  }
  contact(e, i) {
    return this.raycaster.ray.copy(e), this.raycaster.far = i, this.raycaster.intersectObjects(this.plates, !1)[0];
  }
  shoot(e, i) {
    const s = this.contact(e, i);
    if (!s) return;
    const o = this.plates.find((a) => a === s.object), n = o.getWorldPosition(new d.Vector3()).distanceTo(s.point);
    return o.material.color.setRGB(1, 0.08, 8e-3), o.scale.setScalar(0.87), { distance: s.distance, points: n < 0.128 ? 10 : n < 0.3 ? 5 : n < 0.48 ? 3 : 1 };
  }
  update(e) {
    for (const i of this.plates) i.scale.setScalar(Math.min(1, i.scale.x + e * 0.75)), i.material.color.lerp(this.white, 1 - Math.exp(-e * 5));
  }
}
function nn(t, e) {
  if (t.grounded || t.climbing) return 0;
  const i = Math.min(1, Math.abs(t.vy) / 18), s = Math.min(1, Math.hypot(t.vx, t.vz) / 10);
  return (0.041 + i * 0.032 + s * 0.013) * (1 - 0.3 * e);
}
function ql(t, e = Math.random) {
  if (!t) return { x: 0, y: 0 };
  const i = e() * Math.PI * 2, s = Math.sqrt(e()) * t;
  return { x: s * Math.cos(i), y: s * Math.sin(i) };
}
function Il(t, e, i, s = Math.random) {
  const o = ql(t, s), n = [o];
  if (i === 1) return n;
  const a = s() * Math.PI * 2;
  for (let r = 1; r < i; r++) {
    const l = a + Math.PI * 2 * (r - 1 + 0.52 * s()) / (i - 1), h = e * Math.sqrt(0.045 + 0.955 * s());
    n.push({ x: o.x + Math.cos(l) * h, y: o.y + Math.sin(l) * h });
  }
  return n;
}
const an = `// Final scene composite. First-person geometry is drawn separately after this pass.\r
varying vec2 vUv;\r
uniform sampler2D frame, depthMap, glow;\r
uniform sampler2D visibility;\r
uniform vec2 contactPixel;\r
uniform mat4 inverseProjection;\r
uniform bool shadows,cinematic;\r
uniform mat4 cameraWorld;\r
uniform vec2 pixel;\r
uniform mat4 previousFromClip;\r
uniform bool motionBlur, bloom;\r
uniform float time;\r
float contactShadow(vec2 uv) {\r
  float z=texture2D(depthMap,uv).r*2.-1.;\r
  float depth=1./(inverseProjection[2][3]*z+inverseProjection[3][3]);\r
  if(depth>56.) return 1.;\r
  float guide=sqrt(depth/56.);\r
  float weight=.035, sum=.035;\r
  for(int i=0;i<5;i++){\r
    vec2 delta=vec2(0.);\r
    if(i>0) delta=vec2(i<3?-1.:1.,i%2==0?1.:-1.)*.76;\r
    vec2 pair=textureLod(visibility,uv+delta*contactPixel,0.).rg;\r
    float w=(i==0?1.25:1.)*exp(-abs(pair.g-guide)*118.);\r
    sum+=pair.r*w;\r
    weight+=w;\r
  }\r
  return sum/weight;\r
}\r
vec3 movingColor(vec2 uv) {\r
  vec3 center=texture2D(frame,uv).rgb;\r
  if(!motionBlur)return center;\r
  // Reproject visible positions through the previous camera to account for translation and rotation.\r
  float z=texture2D(depthMap,uv).r;\r
  vec4 old=previousFromClip*vec4(vec3(uv,z)*2.-1.,1.);\r
  vec2 offset=clamp(old.xy/max(.001,old.w)*.5+.5-uv,vec2(-.045),vec2(.045))*.53;\r
  if(dot(offset,offset)<dot(pixel,pixel)*.16)return center;\r
  vec3 color=center;\r
  for(int i=1;i<7;i++)color+=textureLod(frame,uv+float(i)/6.*offset,0.).rgb;\r
  return color/7.;\r
}\r
// Integrate coloured mist only up to the nearest opaque surface. The two\r
// banks of light stay fixed in world space when the player aims or turns.\r
vec3 mistLight(vec2 uv) {\r
  float depth=textureLod(depthMap,uv,0.).x;\r
  vec4 point=inverseProjection*vec4(uv*2.-1.,depth*2.-1.,1.);\r
  vec3 ray=mat3(cameraWorld)*(point.xyz/point.w);\r
  float limit=min(length(ray),78.);\r
  vec3 stepRay=normalize(ray)*limit/10.;\r
  float offset=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));\r
  vec3 pos=cameraWorld[3].xyz+stepRay*offset;\r
  vec3 sum=vec3(0.);\r
  for(int j=0;j<10;j++){\r
    float cloud=.61+.2*sin(pos.x*.27+time*.13+pos.y*.86)+.17*cos(pos.z*.43-pos.y*.26-time*.19);\r
    vec2 beam=pos.xz+pos.y*vec2(.41,.14);\r
    float blue=exp(-dot(beam-vec2(-18.,-3.),beam-vec2(-18.,-3.))*.027);\r
    float warm=exp(-dot(beam-vec2(16.,-11.),beam-vec2(16.,-11.))*.021);\r
    float height=1.-smoothstep(3.,28.,pos.y);\r
    sum+=cloud*height*(vec3(.001,.002,.003)+vec3(.012,.065,.096)*blue+vec3(.105,.034,.009)*warm);\r
    pos+=stepRay;\r
  }\r
  return sum*limit*.0026;\r
}\r
void main() {\r
  vec2 uv=vUv;\r
  vec3 color=movingColor(uv);\r
  if(shadows) color*=mix(contactShadow(uv),1.,smoothstep(.27,1.,max(color.r,max(color.g,color.b))));\r
  if(cinematic)color+=mistLight(uv);\r
  if(bloom) color+=texture2D(glow,uv).rgb;\r
  color*=1.08-.48*dot(uv-.5,uv-.5);\r
  color=max(vec3(0.),color-.003);\r
  float luma=dot(color,vec3(.2126,.7152,.0722));\r
  color=mix(vec3(luma),color,1.08);\r
  color=max(color,vec3(0.));\r
  color=color*(1.025+color*.19)/(1.+color*(.73+.16*color));\r
  color=pow(color,vec3(1.01,1.015,1.035));\r
  color+=.0025*(fract(sin(dot(gl_FragCoord.xy+fract(time),vec2(12.9898,78.233)))*43758.54)-.5);\r
  gl_FragColor=vec4(color,1.);\r
  #include <colorspace_fragment>\r
}\r
`, rn = `// Estimate ambient visibility around each visible surface, in view-space metres.
// The closest finite difference avoids normals spanning a silhouette.
uniform sampler2D depthMap;
uniform vec2 pixel;
uniform mat4 inverseProjection;
varying vec2 vUv;
vec3 positionAt(vec2 uv) {
  vec4 p=inverseProjection*vec4(uv*2.-1.,textureLod(depthMap,uv,0.).r*2.-1.,1.);
  return p.xyz/p.w;
}
vec3 slope(vec2 uv,vec2 offset,vec3 p) {
  vec3 a=p-positionAt(uv-offset);
  vec3 b=positionAt(uv+offset)-p;
  return abs(a.z)<abs(b.z)?a:b;
}
void main() {
  vec2 uv=(floor(vUv/pixel)+.5)*pixel;
  vec3 p=positionAt(uv);
  float depth=-p.z;
  if(depth>56.) {
    gl_FragColor=vec4(1.);
    return;
  }
  vec3 dx=slope(uv,vec2(pixel.x,0.),p);
  vec3 dy=slope(uv,vec2(0.,pixel.y),p);
  vec3 n=cross(dx,dy);
  n/=max(length(n),1.e-10);
  float phase=6.28318*fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
  vec2 dir=vec2(cos(phase),sin(phase));
  vec2 reach=.5/vec2(inverseProjection[0][0],inverseProjection[1][1])*min(.34,.84/depth);
  float obscured=0.;
  for(int i=0;i<12;i++){
    float s=(float(i)+1.)/12.;
    vec2 sampleUv=uv+dir*(2.*pixel+reach*s*s);
    vec3 delta=positionAt(sampleUv)-p;
    float d2=dot(delta,delta);
    float horizon=max(0.,(dot(n,delta)-.0035)*inversesqrt(d2+.00001)-.068);
    obscured+=horizon*max(0.,1.-d2*1.35);
    dir=mat2(-.73737,.67549,-.67549,-.73737)*dir;
  }
  // Depth guides the final blur so shadows stay on the correct side of the edge.
  float ao=min(.57,obscured*.153)*(1.-smoothstep(27.,56.,depth));
  gl_FragColor=vec4(1.-ao,sqrt(depth/56.),0.,1.);
}\r
`, na = () => typeof matchMedia == "function" && (matchMedia("(hover: none) and (pointer: coarse)").matches || new URLSearchParams(location.search).has("touch")), Zt = { quality: 2, resolution: 0, pixelScale: 100, blur: !1, fps: !1 }, _l = { ...Zt, quality: 1, resolution: 720 }, ao = () => na() ? Math.min(2, devicePixelRatio) : devicePixelRatio, Nl = [c("Low"), c("Medium"), c("High"), c("Ultra"), c("Cinematic")], Gl = [0, 540, 720, 900, 1080, 1440, 2160];
function ro(t, e, i, s) {
  const o = e / i, n = t.resolution || i * s, a = Math.round(Math.min(n * t.pixelScale / 100, 4096 / Math.max(1, o)));
  return { w: Math.round(a * o), h: a };
}
const Ki = "varying vec2 vUv; void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}";
class Ol {
  constructor(e) {
    this.renderer = e, e.debug.onShaderError = (s, o, n, a) => {
      (s.getShaderSource(a) ?? "").includes("#define SHADER_NAME PFPost") && (this.bypass = !0), console.error("Shader compilation failed", s.getProgramInfoLog(o), s.getShaderInfoLog(n), s.getShaderInfoLog(a));
    };
    const i = e.extensions.has("EXT_color_buffer_float") ? d.HalfFloatType : d.UnsignedByteType;
    this.color = new d.WebGLRenderTarget(1, 1, { type: i, depthTexture: new d.DepthTexture(1, 1) }), this.bright = new d.WebGLRenderTarget(1, 1, { type: i, depthBuffer: !1 }), this.glow = new d.WebGLRenderTarget(1, 1, { type: i, depthBuffer: !1 }), this.post = new d.ShaderMaterial({ name: "PFPostComposite", vertexShader: Ki, fragmentShader: an, depthTest: !1, depthWrite: !1, uniforms: { frame: { value: this.color.texture }, depthMap: { value: this.color.depthTexture }, visibility: { value: this.visibility.texture }, shadows: { value: !1 }, cinematic: { value: !1 }, cameraWorld: { value: new d.Matrix4() }, inverseProjection: { value: new d.Matrix4() }, contactPixel: { value: new d.Vector2() }, glow: { value: this.glow.texture }, pixel: { value: new d.Vector2() }, previousFromClip: { value: new d.Matrix4() }, time: { value: 0 }, motionBlur: { value: !1 }, bloom: { value: !0 } } }), this.contact = new d.ShaderMaterial({ name: "PFPostContact", vertexShader: Ki, fragmentShader: rn, depthTest: !1, depthWrite: !1, uniforms: { depthMap: this.post.uniforms.depthMap, pixel: this.post.uniforms.pixel, inverseProjection: this.post.uniforms.inverseProjection } }), this.extract = new d.ShaderMaterial({ name: "PFPostGlow", vertexShader: Ki, depthTest: !1, depthWrite: !1, uniforms: { frame: this.post.uniforms.frame, pixel: this.post.uniforms.pixel }, fragmentShader: `varying vec2 vUv;
        uniform sampler2D frame;
        uniform vec2 pixel;
        void main(){
          vec3 b=vec3(0.);
          for(int i=-6;i<=6;i++){
            vec2 p=vUv+vec2(float(i)*4.,0.)*pixel;
            vec3 c=textureLod(frame,p,0.).rgb;
            float m=max(c.r,max(c.b,c.g));
            b+=c*smoothstep(.52,1.1,m)*exp(-.075*float(i*i));
          }
          gl_FragColor=vec4(b*.156,1.);
        }` }), this.vertical = new d.ShaderMaterial({ name: "PFPostVertical", vertexShader: Ki, depthTest: !1, depthWrite: !1, uniforms: { bright: { value: this.bright.texture }, pixel: this.post.uniforms.pixel }, fragmentShader: `varying vec2 vUv;
        uniform sampler2D bright;
        uniform vec2 pixel;
        void main(){
          vec3 aura=vec3(0.);
          for(int i=-5;i<=5;i++)
            aura+=textureLod(bright,vUv+vec2(0.,float(i))*pixel*5.,0.).rgb*exp(-.095*float(i*i));
          gl_FragColor=vec4(aura*.087,1.);
        }` }), this.plane.frustumCulled = !1, this.screen.add(this.plane), this.mirrored.rotation.order = "YXZ";
  }
  renderer;
  screen = new d.Scene();
  plane = new d.Mesh(new d.PlaneGeometry(2, 2), new d.ShaderMaterial());
  camera = new d.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  color;
  bright;
  glow;
  vertical;
  visibility = new d.WebGLRenderTarget(1, 1, { depthBuffer: !1, format: d.RGFormat });
  contact;
  post;
  extract;
  prev = new d.Matrix4();
  current = new d.Matrix4();
  fresh = !0;
  bypass = !/\bvoid\s+main\s*\(/.test(an) || !/\bvoid\s+main\s*\(/.test(rn);
  settings = Zt;
  reflection = new d.WebGLRenderTarget(1, 1);
  get opticalFeed() {
    return this.bypass ? null : this.color.texture;
  }
  get worldHeight() {
    return this.bypass ? this.renderer.domElement.height : this.color.height;
  }
  get renderSize() {
    return this.bypass ? c("Direct") + " · " + this.renderer.domElement.width + " × " + this.renderer.domElement.height : this.color.width + " × " + this.color.height;
  }
  mirrored = new d.PerspectiveCamera();
  waterClip = [new d.Plane(new d.Vector3(0, 1, 0), 0)];
  resize(e) {
    this.settings = { ...e };
    const { w: i, h: s } = ro(e, innerWidth, innerHeight, ao()), o = ro(Zt, innerWidth, innerHeight, ao());
    this.renderer.setSize(o.w, o.h, !1);
    const n = e.quality >= 3 && i * s <= 4e6 && s <= o.h ? Math.min(4, this.renderer.capabilities.maxSamples) : 0;
    this.color.samples !== n && this.color.dispose(), this.color.samples = n, this.color.setSize(i, s);
    const a = Math.max([4, 4, 3, 2, 1.35][e.quality], Math.max(i, s) / (e.quality === 4 ? 2560 : 1440));
    this.reflection.setSize(Math.ceil(i / a), Math.ceil(s / a)), this.visibility.setSize(Math.ceil(i / a), Math.ceil(s / a)), this.post.uniforms.contactPixel.value.set(1 / this.visibility.width, 1 / this.visibility.height), this.post.uniforms.cinematic.value = e.quality === 4, this.post.uniforms.shadows.value = e.quality >= 2;
    const r = e.quality === 4 ? 2 : 4;
    this.bright.setSize(Math.ceil(i / r), Math.ceil(s / r)), this.glow.setSize(this.bright.width, this.bright.height), this.post.uniforms.pixel.value.set(1 / i, 1 / s), this.post.uniforms.bloom.value = e.quality > 0, this.fresh = !0;
  }
  render(e, i, s, o, n) {
    const a = this.renderer, r = this.settings.quality;
    if (i.updateMatrixWorld(), o.children.length && r >= 2 && i.position.y > 0.05) {
      this.mirrored.projectionMatrix.copy(i.projectionMatrix), this.mirrored.position.copy(i.position), this.mirrored.position.y = 2 * (n ?? 0) - i.position.y, this.mirrored.rotation.set(-i.rotation.x, i.rotation.y, -i.rotation.z, "YXZ"), o.visible = !1;
      const h = a.clippingPlanes;
      n !== void 0 && (this.waterClip[0].constant = -n, a.clippingPlanes = this.waterClip);
      try {
        a.setRenderTarget(this.reflection), a.clear(), a.render(e, this.mirrored);
      } finally {
        a.clippingPlanes = h, o.visible = !0;
      }
    }
    if (this.bypass) {
      a.setRenderTarget(null), a.clear(), a.render(e, i);
      return;
    }
    const l = this.post.uniforms;
    l.cameraWorld.value.copy(i.matrixWorld), l.inverseProjection.value.copy(i.projectionMatrixInverse), this.current.multiplyMatrices(i.projectionMatrix, i.matrixWorldInverse), l.previousFromClip.value.copy(this.current).invert().premultiply(this.prev), l.motionBlur.value = this.settings.blur && !this.fresh, l.time.value = s, this.prev.copy(this.current), this.fresh = !1, a.setRenderTarget(this.color), a.clear(), a.render(e, i), r >= 2 && (a.setRenderTarget(this.visibility), this.plane.material = this.contact, a.render(this.screen, this.camera), a.setRenderTarget(this.glow), this.plane.material = this.vertical, a.render(this.screen, this.camera)), r > 0 && (a.setRenderTarget(this.bright), this.plane.material = this.extract, a.render(this.screen, this.camera)), a.setRenderTarget(null), this.plane.material = this.post, a.render(this.screen, this.camera), this.bypass && (a.clear(), a.render(e, i));
  }
}
const aa = "Fall", ri = (t = 0, e = 0, i = 0) => new d.Vector3(t, e, i), ln = (t) => t.map((e) => new d.Box3(ri(e.x - e.w / 2, e.bottom, e.z - e.d / 2), ri(e.x + e.w / 2, e.top, e.z + e.d / 2))), $e = new d.Ray(), gt = ri(), ns = 380;
function cn(t) {
  let e = ns;
  for (const i of t) $e.intersectBox(i, gt) && (e = Math.min(e, gt.distanceTo($e.origin)));
  return e;
}
const Vs = new d.Box3(), hn = new d.Sphere(new d.Vector3(), 0.212), Vl = Js(1), re = (t) => document.getElementById(t), fe = (t, e) => {
  const i = re(t);
  i.textContent !== e && (i.textContent = e);
};
class ra {
  renderer = new d.WebGLRenderer({ antialias: !0 });
  scene = new d.Scene();
  view = new d.Scene();
  cam = new d.PerspectiveCamera(82, 1, 0.04, ns);
  handsCam = new d.PerspectiveCamera(58, 1, 0.015, 8);
  legs = new On(!0);
  gait = 0;
  stroke = 0;
  tuckLegs = 0;
  outfit = 0;
  hasArmor = !1;
  armor = 0;
  stage;
  menuKit = Js();
  menuSuit = 0;
  lens = qn.clone();
  inertia = new d.Vector2();
  drops = new Ml();
  ejected = !1;
  belt = Gn();
  heldModel;
  sling = new d.Group();
  tuckAmount = 0;
  wasStowed = !1;
  get blade() {
    return Ge(this.kit.gun);
  }
  get maxHealth() {
    return this.room ? 100 : this.spec.health;
  }
  rig = new d.Group();
  offHand = new d.Group();
  leftSheath = new d.Group();
  leftDagger;
  hands = [Qo(-1), Qo(1)];
  laser = new Er();
  tip = ri();
  moveHand;
  magazine;
  round = new d.Group();
  muzzle = oo();
  impact = oo(!0);
  fireLight = new d.PointLight(16751187, 0, 1.8, 1.6);
  fx = new Ol(this.renderer);
  world = Rl(this.scene, this.fx, this.renderer);
  cfg = Zt;
  lost = !1;
  frames = 0;
  fpsTime = 0;
  actors = jo.map(() => new Eo());
  walls = ln(Ht.blocks);
  patrol = [];
  runners = new d.Group();
  barArms = ul();
  handsFree = !1;
  player = new Ro();
  safeUntil = 0;
  elapsed = 0;
  sites = /* @__PURE__ */ new Map();
  outdoors;
  map;
  walk;
  drag = new yl(this.canvas, () => !!this.walk && this.active && !this.paused && !this.dead && !this.lost && !document.pointerLockElement, (e, i) => this.turn(e, i), () => {
    this.button(0, !0), this.button(0, !1);
  });
  run;
  onFinish = (e, i, s, o) => {
  };
  get mapState() {
    const { x: e, z: i, yaw: s } = this.player, o = this.room ? [] : this.actors.filter((n) => n.hp > 0 && n.model.visible).map((n) => n.model.position);
    return { x: e, z: i, yaw: s, enemies: o, site: this.walk ? this.map : void 0, duel: !!this.room, run: this.run, gate: this.run?.step ?? this.gate };
  }
  kit = Js();
  spec = Bi(this.kit);
  range = new Fl();
  points = 0;
  headshots = new Fo();
  streak = new Fo();
  damageEnd = 0;
  paidUntil = 0;
  payout = 0;
  payoutXP = 0;
  time = 0;
  previous = 0;
  af = 0;
  held = !1;
  aim = !1;
  zoom = 0;
  kick = 0;
  shots = 0;
  reload = 0;
  cooldown = 0;
  ammo = 0;
  hp = 100;
  lastHit = 0;
  lastStep = 0;
  lastAnim = "";
  pulse = 0;
  hit = 0;
  kills = 0;
  deaths = 0;
  life = 0;
  deathUntil = 0;
  killer;
  hintEnd = 0;
  gate = 0;
  lap = 0;
  onFire = !1;
  strong = !1;
  stab;
  burstLeft = 0;
  tracked = /* @__PURE__ */ new Map();
  lastBoard = "";
  lastDeaths = /* @__PURE__ */ new Map();
  feedUntil = 0;
  killerId = "";
  falling = !1;
  onMatchEnd = () => {
  };
  accumulator = 0;
  room;
  keys = /* @__PURE__ */ new Set();
  active = !1;
  paused = !1;
  botsActive = !1;
  sensitivity = 1;
  autoFire = !1;
  fov = 82;
  onDeath = (e, i) => {
  };
  onSpawn = () => {
  };
  onElim = () => {
  };
  onHeadshot = (e) => {
  };
  get dead() {
    return this.deathUntil > 0;
  }
  get canvas() {
    return this.renderer.domElement;
  }
  constructor() {
    const e = this.renderer;
    Un(e), e.autoClear = !1, this.canvas.id = "viewport", this.canvas.tabIndex = -1, this.canvas.addEventListener("webglcontextlost", (a) => {
      a.preventDefault(), this.lost = !0, this.clearInput(), re("hint").hidden = !1, fe("hint", c("Graphics interrupted · Waiting for WebGL · Esc for menu"));
    }), this.canvas.addEventListener("webglcontextrestored", () => {
      this.lost = !1, this.previous = performance.now(), this.renderer.autoClear = !1, this.resize({ ...this.cfg, quality: Math.min(2, this.cfg.quality), resolution: Math.min(1080, this.cfg.resolution || innerHeight * devicePixelRatio), pixelScale: Math.min(100, this.cfg.pixelScale) }), this.hint(c("Graphics restored · Reduced GPU load for this session"));
    }), re("game").prepend(this.canvas), this.cam.rotation.order = "YXZ", this.view.add(this.rig, this.offHand, ...this.hands, this.fireLight);
    const i = new d.Mesh(new d.CylinderGeometry(0.017, 0.017, 0.087, 20), new d.MeshStandardMaterial({ color: 13182225 })), s = new d.Mesh(new d.CylinderGeometry(0.018, 0.018, 0.021, 20), new d.MeshStandardMaterial({ color: 15577931, metalness: 0.55, roughness: 0.34 }));
    s.position.y = -0.038, this.round.add(i, s), this.round.rotation.x = -Math.PI * 0.5, this.round.visible = !1, Hi(this.view, !1), this.scene.add(this.range.model), this.belt.position.y = 0.054, this.legs.model.add(this.sling, this.leftSheath, this.belt), this.runners.add(this.legs.model, this.impact, this.barArms.model, ...this.actors.map((a) => a.model));
    const o = new d.MeshBasicMaterial({ transparent: !0, depthWrite: !1, map: za(64, (a) => {
      const r = a.createRadialGradient(32, 32, 1, 32, 32, 32);
      r.addColorStop(0, "#1b100bc0"), r.addColorStop(0.48, "#2813095c"), r.addColorStop(1, "#29170b00"), a.fillStyle = r, a.fillRect(0, 0, 64, 64);
    }) }), n = new d.PlaneGeometry(1.24, 1.56);
    for (const a of this.actors) {
      const r = new d.Mesh(n, o);
      r.rotation.x = -Math.PI / 2, r.position.y = 0.012, r.name = "contact", a.model.add(r);
    }
    this.runners.add(this.laser.model), addEventListener("resize", () => this.resize()), this.resize();
  }
  resize(e = this.cfg) {
    this.cfg = { ...e }, ui.value = e.quality, this.fx.resize(e), re("fps").hidden = !e.fps, this.handsCam.aspect = this.cam.aspect = innerWidth / innerHeight, this.handsCam.updateProjectionMatrix(), this.cam.updateProjectionMatrix();
  }
  showLobby(e, i, s = !1) {
    if (this.hasArmor = s, this.active || (this.menuKit = e, this.menuSuit = i, this.stage?.root.visible)) return;
    this.stage ??= new kl(), this.stage.root.visible = !0, this.scene.add(this.stage.root), re("art").append(this.canvas), this.world.setCourse();
    for (const a of this.actors) a.model.visible = !1;
    this.legs.model.visible = this.range.model.visible = this.laser.model.visible = this.impact.visible = !1, this.resize({ ...Zt, resolution: Math.min(1080, Math.round(innerHeight * devicePixelRatio)) });
    let o = -1 / 0;
    const n = (a) => {
      if (this.active || !this.stage?.root.visible || (this.af = requestAnimationFrame(n), document.hidden || this.lost || a - o < 1e3 / 24 || !re("overlay").hidden && o > 0)) return;
      o = a;
      const r = a * 1e-3;
      this.stage.pose(this.cam, this.menuKit, this.menuSuit, r, re("hero").matches(":hover"), this.hasArmor), this.world.update(r, -1, this.cfg.quality), qi.value = r, this.fx.render(this.scene, this.cam, r, this.world.ground);
    };
    this.af = requestAnimationFrame(n);
  }
  start(e, i, s, o) {
    this.stage && (cancelAnimationFrame(this.af), this.stage.root.visible = !1, this.stage.root.removeFromParent(), re("game").prepend(this.canvas)), this.active && this.stop(), this.run = s ? new Aa(s) : void 0, o && !this.sites.has(o.id) && this.sites.set(o.id, o.build(this.fx)), this.map = o, this.outdoors = o && this.sites.get(o.id), this.walk = o && this.outdoors && o.walker(this.outdoors.solids), o?.startSpot && this.walk?.visit(o.startSpot), re("game").classList.toggle("outdoors", !!o), o || this.world.setCourse(s), (this.outdoors?.scene ?? this.scene).add(this.runners), this.walls = ln(this.outdoors?.solids ?? (s ?? Ht).blocks), this.patrol = o && this.outdoors ? nr(o.bots, this.outdoors.solids) : [], this.impact.visible = !1, this.safeUntil = 0, this.accumulator = this.elapsed = 0, this.room = i, this.tracked.clear(), this.lastBoard = "", this.lastDeaths.clear(), this.feedUntil = 0, re("feed").hidden = !0, re("leaderboard").hidden = !i?.match, re("scoreHud").hidden = !!i?.match, this.range.model.visible = !i && !s && !o, this.points = 0, this.time = this.kills = this.deaths = this.shots = this.gate = this.life = 0, this.hintEnd = this.paidUntil = 0, this.botsActive = !!s, this.active = !0, this.paused = !1, this.equip(e), this.handsFree = !1, this.spawn(), this.resize(), this.previous = performance.now(), this.actors.forEach((n, a) => {
      const r = this.patrol[a] ?? (s ?? Ht).bots[a];
      n.model.visible = !i && !!r, n.shielded = !1, n.model.getObjectByName("contact").visible = !!o, n.hp = r || i ? 100 : 0, r && n.model.position.set(r.x, r.y, r.z), n.revive = 0, n.next = 2 + a * 0.6, n.lastShot = -1;
    }), i && !i.match && (i.onHit = (n, a, r, l, h) => {
      if (this.life !== a || this.dead || !i.snapshot || i.snapshot.stow) return;
      const u = ae[i.snapshot.kit.gun], m = qo(Io(i.snapshot.kit.gun, u.damage, h), u.pellets ?? 1, r, l);
      m && this.hurt(m, this.actors[0]);
    }, i.onKill = () => this.score()), this.frame(this.previous);
  }
  visit(e) {
    !this.walk || !this.outdoors || !this.map || (this.clearInput(), this.walk = this.map.walker(this.outdoors.solids), this.walk.visit(e), this.player = this.walk.body, this.safeUntil = this.time + 2, this.zoom = this.kick = this.lastStep = 0);
  }
  spawn() {
    if (this.walk && this.dead && this.life > 0 && this.visit(this.map?.startSpot ?? 0), this.life++, this.damageEnd = this.headshots.until = this.streak.until = 0, this.killer = void 0, this.killerId = "", this.falling = !1, this.player = this.walk?.body ?? new Ro(this.run?.course), this.player.manualStow = this.handsFree, this.handsFree && (this.player.holster = 1), this.run && (Object.assign(this.player, this.run.spawn), this.safeUntil = this.time + 2.25), this.gait = this.tuckLegs = this.lastStep = 0, this.room?.match) {
      const e = this.room.match.player(this.room.id);
      Object.assign(this.player, Ba[e.slot]);
    } else this.room && !this.room.host && (this.player.z = -25, this.player.x = 12, this.player.yaw = Math.PI - 0.17);
    this.deathUntil = this.kick = this.zoom = this.hit = this.pulse = this.reload = this.cooldown = 0, this.hp = this.maxHealth, this.tuckAmount = this.handsFree ? 1 : 0, this.wasStowed = this.handsFree, this.ejected = !1, this.armor = this.hasArmor && !this.room?.match ? ds : 0, this.lastHit = this.time, this.gate = 0, this.ammo = this.spec.ammo, this.clearInput();
  }
  stop() {
    this.drops.clear(), this.active = !1, this.room?.close(), this.room = void 0, cancelAnimationFrame(this.af), this.clearInput();
  }
  clearInput() {
    this.drag.reset(), this.burstLeft = 0, this.stab = void 0, this.strong = !1, this.held = this.aim = this.onFire = !1, this.keys.clear();
  }
  equip(e) {
    this.handsFree = !1, this.stab = void 0, this.kit = { ...e };
    const i = xo(e, Ss(e.gun));
    re("reticle").innerHTML = i ? Dn(i, e.scope === 1) : "", this.tip.copy(In(e.gun));
    const s = this.spec?.health ?? 100;
    this.spec = Bi(e, this.outfit), !this.room && this.hp > 0 && (this.hp = Math.min(this.maxHealth, this.hp + (this.hp >= s ? this.maxHealth - s : 0))), this.sling.clear(), this.sling.visible = !1, this.sling.scale.setScalar(0.79);
    const o = kt(e.gun);
    this.sling.position.set(o ? 0.235 : -0.106, o ? -0.042 : 0.23, o ? -0.17 : 0.244), this.sling.rotation.set(o ? -1.35 : 1.04, o ? 0 : 1.35, 0.17), this.ejected = !1, this.rig.clear(), this.offHand.clear(), this.leftSheath.clear(), this.leftDagger = void 0, e.gun === je && (this.leftDagger = Mt(e), this.offHand.add(this.leftDagger, ys(e, !0)), this.offHand.scale.x = -1, this.leftSheath.position.copy(this.sling.position), this.leftSheath.position.x *= -1, this.leftSheath.rotation.copy(this.sling.rotation), this.leftSheath.rotation.z *= -1, this.leftSheath.scale.set(-0.79, 0.79, 0.79));
    const n = Mt(e);
    e.gun === Xe && (n.rotation.x = 1.48), this.heldModel = n, Sr(n, this.lens);
    const a = ys(e, !0);
    this.moveHand = ml(a, e.gun), this.magazine = n.getObjectByName("magazine"), this.rig.add(n, a, this.muzzle, this.round);
    const r = this.hasArmor && !this.room?.match;
    Jo(this.view, r), Jo(this.barArms.model, r), Bt(this.view, this.outfit), Bt(this.legs.model, this.outfit), Bt(this.barArms.model, this.outfit), this.inertia.set(0, 0), this.muzzle.position.set(0, 0.034, (kt(e.gun) ? 0.065 : 0.115) - this.spec.length - 0.05), this.ammo = this.spec.ammo, this.reload = 0, this.kick = 0, this.clearInput();
  }
  look(e, i) {
    this.turn(e * 21e-4, i * 21e-4);
  }
  turn(e, i) {
    if (this.player.bar) return;
    const s = this.sensitivity * (1 - this.zoom * (1 - 1 / this.kit.scope));
    this.inertia.x = d.MathUtils.clamp(this.inertia.x + e * s, -0.23, 0.23), this.inertia.y = d.MathUtils.clamp(this.inertia.y + i * s, -0.18, 0.18), this.player.yaw -= e * s, this.player.pitch = d.MathUtils.clamp(this.player.pitch - i * s, -1.49, 1.49);
  }
  button(e, i) {
    i && (this.player.bar || this.walk?.swimming) || i && this.handsFree || (e === 2 && !this.blade && (this.aim = i), this.blade && i && (e === 0 || e === 2) && (this.strong = e === 2, this.onFire = !0), e === 0 && (this.held = i, i && (this.onFire = !0)));
  }
  key(e) {
    if (this.keys.add(e), e === "Space" && !this.walk?.swimming && this.player.jump(), (e === "KeyG" || this.walk && e === "KeyH") && !this.walk?.swimming && !this.player.bar && (this.handsFree = !this.handsFree, this.hint(this.handsFree ? (kt(this.kit.gun) ? this.blade ? "Knife on belt" : c("Pistol on belt") : c("Weapon on back")) + "  ·  " + c("G to draw") : c("Weapon drawn")), this.held = this.aim = this.onFire = !1, this.reload = this.burstLeft = 0), e === "KeyR" && !this.walk?.swimming && !this.handsFree && this.load(), !this.room && !this.run && e === "KeyF") {
      if (this.botsActive = !this.botsActive, this.botsActive) this.actors.forEach((i, s) => i.next = this.time + 0.65 + s * 0.23);
      else for (const i of this.actors) i.hp = 100, i.revive = 0, i.next = this.time + 1, i.model.visible = !0;
      this.hint(this.walk ? this.botsActive ? c("Bots return fire  ·  No respawns") : c("Bots restored  ·  Return fire off") : this.botsActive ? c("Firing drill · No respawns · F to reset") : c("Bots restored · Return fire off"));
    }
    !this.room && e === "KeyT" && (this.walk ? this.visit(0) : this.run ? this.retry() : this.spawn());
  }
  retry() {
    this.deaths++, this.elapsed += 2, this.spawn(), this.hint(c("Checkpoint {step}", { step: this.run.step }) + "   ·   +2 s");
  }
  hint(e) {
    fe("hint", e), this.hintEnd = this.time + 2.1;
  }
  load() {
    !this.blade && !this.reload && this.ammo < this.spec.ammo && !this.player.stowed && (this.burstLeft = 0, this.reload = this.spec.reload, Ae("reload", this.reload));
  }
  hurt(e, i) {
    if (this.dead) return;
    const s = La(this.hp, this.armor, e, !i);
    this.hp = s.hp, this.armor = s.armor, s.blocked && this.hint(this.armor > 0 ? c("Armor") + "  −" + s.blocked : c("Armor depleted")), this.lastHit = this.time, this.pulse = 0.55, Ae(i ? "hurt" : "fall"), !(this.hp > 0) && (this.deaths++, this.deathUntil = performance.now() + ja, this.killer = i, this.clearInput(), i && this.room && (this.killerId = this.room.match ? this.room.match.player(this.room.id).attacker : this.room.peer, this.room.match || this.room.killed(this.life)), this.onDeath(i ? this.room?.match ? Di(this.actors.indexOf(i)) : this.room ? c("Runner {id}", { id: this.room.peer.slice(0, 4) }) : c("Drone {number}", { number: "0" + (this.actors.indexOf(i) + 1) }) : aa, this.killerId));
  }
  showReward(e, i) {
    this.time >= this.paidUntil && (this.payout = this.payoutXP = 0), this.payout += e, this.payoutXP += i, this.paidUntil = this.time + 1.6;
    const s = this.payoutXP ? "+" + this.payoutXP + " XP  ·  " : "";
    fe("payout", s + "+" + c("{n} coins", { n: this.payout }));
  }
  score() {
    this.kills++, Ae("kill"), this.onElim(), this.showReward(Es, Vi), this.streak.add(this.time), !this.run && this.botsActive && !this.actors.some((e) => e.hp > 0) && this.hint(c("Drill cleared · F to restore bots"));
  }
  trace() {
    let e = cn(this.walls), i, s = !1;
    for (const o of this.actors) {
      if (!o.model.visible || !o.hp) continue;
      const { x: n, y: a, z: r } = o.model.position, l = a - 0.6 * o.crouch;
      Vs.min.set(n - 0.316, a, r - 0.254), Vs.max.set(n + 0.316, l + 1.434, r + 0.254);
      const h = $e.intersectBox(Vs, gt) ? $e.origin.distanceTo(gt) : 1 / 0;
      hn.center.set(n, l + 1.566, r);
      const u = $e.intersectSphere(hn, gt) ? $e.origin.distanceTo(gt) : 1 / 0, m = Math.min(u, h);
      m < e && (i = o, s = u < h, e = m);
    }
    return { victim: i, head: s, distance: e };
  }
  onTarget() {
    const e = this.player;
    $e.origin.set(e.x, e.y + e.viewHeight, e.z), $e.direction.set(0, 0, -1).applyEuler(new d.Euler(e.lookPitch, e.yaw, e.roll, "YXZ"));
    const { victim: i, distance: s } = this.trace();
    return !!i && (!this.blade || s <= ss(this.kit.gun));
  }
  fire() {
    if (this.cooldown > 0 || this.tuckAmount >= 0.18 || this.reload || this.player.stowed || this.handsFree || this.walk?.swimming) return;
    if (!this.ammo) {
      this.load();
      return;
    }
    const e = this.spec;
    if (this.blade || this.ammo--, this.cooldown = 60 / e.rpm * (this.blade && this.strong ? 1.7 : 1), this.blade) {
      this.stab = { duration: this.cooldown, heavy: this.strong, left: this.shots % 2 === 1, pending: !0 };
      return;
    }
    this.resolveAttack(!1);
  }
  resolveAttack(e) {
    const i = this.spec;
    this.shots++, this.kick = 1, i.burst > 1 && (this.burstLeft > 0 ? this.burstLeft-- : this.burstLeft = i.burst - 1, this.burstLeft || (this.cooldown += 0.195));
    const s = this.kit.gun;
    Ae(this.blade ? "slash" : s === 8 ? "pump" : i.pellets > 1 ? "scatter" : s === 19 ? "pulse" : s === 17 ? "rail" : s === 14 ? "silenced" : "shot", i.mass);
    const o = this.player;
    $e.origin.set(o.x, o.y + o.viewHeight, o.z);
    const n = Il(nn(o, this.zoom), i.cone * (1 - 0.23 * this.zoom), i.pellets), a = new d.Euler(o.lookPitch, o.yaw, o.roll, "YXZ"), r = /* @__PURE__ */ new Map();
    let l = 0, h = !1, u = ns;
    for (const y of n) {
      $e.direction.set(y.x, y.y, -1).normalize().applyEuler(a);
      const { victim: x, head: v, distance: p } = this.trace();
      let g = this.blade ? Math.min(ss(s), p) : p;
      const P = this.range.model.visible ? this.range.shoot($e, g) : void 0;
      if (P) g = P.distance, l += P.points, h ||= P.points === 10;
      else if (x && p <= g) {
        const A = r.get(x) ?? { count: 0, heads: 0 };
        A.count++, v && A.heads++, r.set(x, A);
      }
      g < u && (!this.blade || p <= ss(s) || P) && (u = g, $e.at(g - 0.04, this.impact.position));
    }
    this.impact.visible = u < ns, l && (this.points += l, this.hit = 0.18, re("marker").classList.toggle("head", h), this.hint((h ? c("Bullseye") : c("Target")) + "  +" + l + "  ·  " + c("Range {points}", { points: this.points })), Ae("bull"));
    let m = 0, f = !1;
    const w = [];
    for (const [y, { count: x, heads: v }] of r) {
      if (this.room?.match) {
        const P = this.tracked.get(y);
        if (!P || this.room.match.player(P.id)?.shield) {
          this.hint(c("Spawn protection"));
          continue;
        }
        w.push({ id: P.id, life: P.state.life, hits: x, heads: v });
      }
      const p = Math.min(y.hp, qo(Io(s, this.room ? ae[s].damage : i.damage, e), i.pellets, x, v));
      m += p;
      const g = Fa(v, p);
      g && (f = !0, this.onHeadshot(g), this.showReward(g, 0)), !this.room?.match && (this.room ? (this.broadcastPose(), this.room.hit(v > 0, this.room.snapshot.life, x, v, e)) : (y.hp -= p, y.hp || (y.revive = this.time + 3, y.model.visible = !1, this.score())));
    }
    w.length && this.room.strike({ shot: this.shots, targets: w, heavy: e }), m > 0 && (this.hit = 0.16, Ae(f ? "head" : "hit"), f && this.headshots.add(this.time), fe("damage", "−" + Math.ceil(m) + " HP"), this.damageEnd = this.time + 0.79, re("damage").classList.toggle("critical", f), re("marker").classList.toggle("head", f)), this.blade || (o.pitch = Math.min(1.49, o.pitch + 0.016 * i.kick * (this.zoom > 0.5 ? 0.54 : 1))), this.ammo || this.load();
  }
  simulate(e) {
    const i = this.player;
    if (!this.run?.done) {
      if (this.drops.update(e, this.walls), this.time += e, this.run && ((this.keys.has("KeyW") || this.keys.has("KeyS") || this.keys.has("KeyA") || this.keys.has("KeyD") || this.keys.has("Space") || this.onFire) && (this.run.started = !0), this.run.started && (this.elapsed += e)), this.kick = Math.max(0, this.kick - e * 7), this.pulse = Math.max(0, this.pulse - e), this.hit = Math.max(0, this.hit - e), this.cooldown = Math.max(0, this.cooldown - e), (!this.cooldown || this.dead) && (this.stab = void 0), !this.dead && !this.paused && !this.falling) {
        this.look((Number(this.keys.has("ArrowRight")) - Number(this.keys.has("ArrowLeft"))) * e * 1e3, (Number(this.keys.has("ArrowDown")) - Number(this.keys.has("ArrowUp"))) * e * 700);
        const s = !!this.stab?.pending || this.aim || this.held || this.onFire || this.burstLeft > 0, o = !this.reload && (!!this.walk || this.run?.course.difficulty === "Local") && i.running && !s;
        if (i.manualStow = this.handsFree || o || !!this.walk?.swimming, this.walk ? (this.drag.update(e), this.walk.update(e, this.keys, this.spec, s)) : i.update(e, this.keys, this.spec, s), i.sound && Ae(i.sound), i.sound === "triple" && this.hint((this.outfit === It ? "Angel" : K[this.kit.skin ?? 0].name) + "   ·   " + (1 + i.airJumps) + "× jump"), this.run && i.y < (this.run.course.difficulty === "Local" ? -4 : this.run.last.top - 5.3)) {
          this.retry();
          return;
        }
        if (i.damage && !this.walk) if (this.room?.match) {
          if (this.room.fall(i.damage), this.falling = i.y < -14, this.falling) return;
        } else this.hurt(i.damage);
        if (this.dead) return;
        i.step - this.lastStep > Math.PI && (Ae("step"), this.lastStep = i.step);
        const n = this.walk && (this.walk.swimming || i.bar || i.vaulting);
        n && (this.held = this.onFire = !1);
        const a = i.manualStow || i.tuck || !!n;
        if (a !== this.wasStowed && (Ae(a ? "stow" : "draw"), this.wasStowed = a), (i.stowed || n) && (this.burstLeft = 0, this.reload = 0, this.aim = !1), this.reload > 0) {
          const r = 1 - this.reload / this.spec.reload;
          this.reload = Math.max(0, this.reload - e);
          const l = 1 - this.reload / this.spec.reload;
          r < 0.21 && l >= 0.21 && (Ae("release"), !this.ammo && !this.ejected && this.magazine && this.kit.gun !== 8 && this.kit.gun !== 18 && (this.drops.release(this.magazine, this.cam, this.runners), this.ejected = !0)), r < 0.695 && l >= 0.695 && Ae("seat", this.spec.mass), r < 0.834 && l >= 0.834 && Ae("latch"), this.reload || (this.ammo = this.spec.ammo, this.ejected = !1);
        }
        if (this.autoFire && !n && !i.stowed && !this.handsFree && this.cooldown <= 0 && this.onTarget() && (this.onFire = !0), (a || i.stowed || this.handsFree) && (this.stab = void 0), this.stab?.pending && 1 - this.cooldown / this.stab.duration >= _o(0, this.stab.heavy).contact && (this.stab.pending = !1, this.resolveAttack(this.stab.heavy)), (!this.onFire || a) && (this.strong = !1), (this.onFire || this.burstLeft || this.held && this.spec.auto) && this.fire(), (this.handsFree || i.tuck || !i.stowed && this.tuckAmount < 0.18) && (this.onFire = !1), !this.room?.match && this.time - this.lastHit > 5 && (this.hp = Math.min(this.maxHealth, this.hp + e * 13)), this.run) {
          if (this.run.advance(i)) {
            if (Ae("gate"), this.run.done) {
              this.paused = !0, this.clearInput(), this.onFinish(this.run.course, this.elapsed, this.deaths, this.kills);
              return;
            }
            this.hint(c("Checkpoint {step}", { step: this.run.step }) + "  /  " + this.run.course.checkpoints.length + "    ·    " + this.run.cue);
          }
        } else if (!this.room && !this.walk) {
          const r = Bs[this.gate];
          Math.hypot(i.x - r.x, i.z - r.z) < 1.6 && Math.abs(i.y - r.top) < 1.38 && (this.gate || (this.lap = this.time), Ae("gate"), this.gate = (this.gate + 1) % Bs.length, this.hint(this.gate ? c("Gate {gate}", { gate: this.gate }) + " / " + Bs.length : c("Course complete") + "   " + (this.time - this.lap).toFixed(2) + " s"));
        }
      }
      this.room || this.actors.forEach((s, o) => {
        const n = this.patrol[o];
        if (!s.hp) {
          if (this.botsActive || s.revive > this.time) return;
          s.hp = 100, s.next = this.time + 1, n?.respawn(i);
        }
        const a = s.model.position;
        if (n) n.update(e, i), a.set(n.x, n.y, n.z);
        else {
          const m = (this.run?.course.bots ?? jo)[o];
          a.set(m.x + Math.sin(this.time * 0.86 + o * 2) * m.range, m.y, m.z);
        }
        const r = i.x - a.x, l = i.z - a.z, h = n && (!this.botsActive || Math.hypot(r, l) > 25 || this.walk?.swimming);
        if (s.targetYaw = h ? n.yaw : Math.atan2(-r, -l), s.pitch = h ? 0 : Math.atan2(i.y - a.y, Math.hypot(r, l)), !this.botsActive || this.dead || s.next > this.time || Math.hypot(r, l) > 25 || this.walk?.swimming || this.time < this.safeUntil || this.run && !this.run.canFire(o)) return;
        s.next = this.time + 1.3 + Math.random() * 0.9, $e.origin.copy(a), $e.origin.y += 1.46, gt.set(i.x, i.y + 1.1 - i.crouch * 0.48, i.z);
        const u = gt.distanceTo($e.origin);
        $e.direction.subVectors(gt, $e.origin).normalize(), !(cn(this.walls) < u) && (s.lastShot = this.time, Ae("distant"), this.time > 2 && Math.random() < (i.sliding || i.rolling ? 0.16 : i.running ? 0.28 : 0.78) && this.hurt(this.run ? 10 : 14, s));
      });
    }
  }
  syncMatch(e) {
    const i = e.match, s = i.player(e.id);
    for (; this.kills < s.kills; ) this.score();
    for (const o of i.players) {
      const n = this.lastDeaths.get(o.id);
      if (n !== void 0 && o.deaths > n) {
        const a = i.player(o.attacker), r = o.id === e.id ? c("You") : Di(o.slot), l = a?.id === e.id ? c("You") : a && Di(a.slot);
        fe("feed", l ? l + "   ›   " + r : c("{name} fell", { name: r })), this.feedUntil = this.time + 3;
      }
      this.lastDeaths.set(o.id, o.deaths);
    }
    if (re("feed").hidden = this.time >= this.feedUntil, i.winner) {
      this.clearInput(), this.paused = !0, cancelAnimationFrame(this.af), this.onMatchEnd();
      return;
    }
    if (this.killer && !i.player(this.killerId)?.hp && (this.killer = void 0), !(s.life !== this.life || this.dead)) if (s.hp < this.hp) {
      const o = i.player(s.attacker);
      this.hurt(this.hp - s.hp, o ? this.actors[o.slot] : void 0);
    } else this.hp = s.hp;
  }
  drawPeer(e, i, s, o, n, a) {
    let r = this.tracked.get(e);
    const l = ri(s.x, s.y, s.z);
    if (!r || r.id !== i || r.state.life !== s.life) r = { id: i, state: s, time: this.time, velocity: ri() }, this.tracked.set(e, r), e.model.position.copy(l), e.lastShot = -1;
    else if (r.state !== s) {
      s.shot > r.state.shot && (e.lastShot = this.time, Ae("distant"));
      const u = r.state, m = this.time - r.time;
      r.velocity.set(s.x - u.x, 0, s.z - u.z), m < 0.05 || m > 0.5 || r.velocity.length() > 13 * m ? r.velocity.set(0, 0, 0) : r.velocity.multiplyScalar(1 / m), r.state = s, r.time = this.time;
    }
    this.room?.match && l.addScaledVector(r.velocity, Math.min(this.time - r.time, 0.14)), e.model.visible = e !== this.killer, e.armor(!this.room?.match && (s.wearingArmor === !0 || (s.armor ?? 0) > 0)), e.wear(s.outfit ?? 0), e.hp = o + (this.room?.match ? 0 : s.armor ?? 0), e.shielded = n, e.crouch = s.crouch ?? 0, e.pitch = s.pitch, e.targetYaw = s.yaw;
    const h = e.model.position.distanceTo(l);
    e.model.position.lerp(l, h > 5 ? 1 : 1 - Math.exp(-a * 20)), e.pose(s.kit, s.stow, s.yaw, h > 0.04 ? this.time * 13 : 0, this.player.yaw, this.time - e.lastShot < 0.08, !!s.air, h > 0.04, this.time);
  }
  updateActors(e) {
    const i = this.player, s = this.room;
    if (s) {
      for (const o of this.actors) o.model.visible = !1;
      if (s.match) for (const o of s.match.players) {
        if (o.id === s.id || !o.hp) continue;
        const n = s.match.poses.get(o.id);
        n && n.life === o.life && this.drawPeer(this.actors[o.slot], o.id, n, o.hp, o.shield, e);
      }
      else s.snapshot && s.snapshot.hp > 0 && this.drawPeer(this.actors[0], s.peer, s.snapshot, s.snapshot.hp, !1, e);
      this.broadcastPose();
    } else this.actors.forEach((o, n) => {
      if (o.model.visible = o.hp > 0 && o !== this.killer, o.crouch = 0, !o.model.visible) return;
      o.armor(!1), o.wear([2, 5, 9, 4, 1, 7, 3, 11][n % 8]);
      const a = this.patrol[n], r = a ? Math.min(1, a.speed / 3) : Math.abs(Math.cos(this.time * 0.86 + n * 2)) * 0.65;
      o.pose(Vl, !1, o.targetYaw, a?.step ?? this.time * 5.16 + n * 2, i.yaw, this.time - o.lastShot < 0.12, !1, !a || a.speed > 0, this.time + n, r);
    });
  }
  broadcastPose() {
    const e = this.player;
    this.room?.publish({ x: e.x, y: e.y, z: e.z, yaw: e.yaw, pitch: e.lookPitch, hp: this.hp, armor: this.armor, wearingArmor: this.hasArmor && !this.room?.match, stow: this.handsFree || e.stowed, air: !e.grounded, crouch: e.crouch, shot: this.shots, kit: this.kit, outfit: this.outfit, life: this.life });
  }
  viewModel(e) {
    const i = this.player, s = !!this.walk?.swimming, o = this.handsFree || i.tuck || i.manualStow || s || !!i.bar || !!this.walk && !!i.vaulting;
    this.tuckAmount = d.MathUtils.clamp(this.tuckAmount + (o ? 1 : -1) * e * (i.climbing ? 5.8 : 4.7), 0, 1);
    const n = !this.blade && !o && !i.stowed && !this.reload && !this.dead, a = n && this.aim && this.tuckAmount < 0.18;
    re("game").classList.toggle("aiming", a), this.zoom += ((a ? 1 : 0) - this.zoom) * (1 - Math.exp(-e * 19));
    const r = this.zoom, l = 1 - r, h = Math.sin(i.step) * 0.012 * l;
    this.cam.fov = 2 * Math.atan(Math.tan((this.fov + (i.running ? 4 : 0)) * Math.PI / 360) / (1 + (this.kit.scope === 1 ? 0.26 : this.kit.scope - 1) * r)) * 180 / Math.PI, this.cam.updateProjectionMatrix();
    const u = nn(i, r) + this.spec.cone * (1 - 0.23 * r), m = re("cross");
    m.classList.toggle("air", u > 0), u && m.style.setProperty("--diameter", (innerHeight * this.cam.projectionMatrix.elements[5] * u).toFixed(1) + "px"), this.cam.position.set(i.x, i.y + i.viewHeight + (i.climbing ? 0.026 * Math.sin(i.climbed * 2 * Math.PI / 0.72) - 0.09 * Math.sin(i.pulling * Math.PI) : Math.cos(i.step * 2) * 9e-3 * this.gait), i.z), this.cam.rotation.set(i.lookPitch, i.yaw, i.roll, "YXZ"), this.dead && (this.killer ? (this.cam.position.copy(this.killer.model.position), this.cam.position.y += Ra - this.killer.crouch * 0.6, this.cam.rotation.set(this.killer.pitch, this.killer.targetYaw, 0, "YXZ")) : (this.cam.position.set(0, 24, 32), this.cam.lookAt(0, 4, 0)));
    const f = this.legs.model;
    f.visible = !this.dead;
    const w = 1 - Math.exp(-e * 15), y = Math.min(1, Math.hypot(i.vx, i.vz) / 8);
    this.gait += ((i.grounded ? y : 0) - this.gait) * w, this.tuckLegs += ((!i.grounded && !i.climbing ? 1 : 0) - this.tuckLegs) * w;
    const x = (i.vx * Math.cos(i.yaw) - i.vz * Math.sin(i.yaw)) / 10;
    this.legs.pose(i.climbing ? i.climbed * 3.2 : i.step, this.gait, this.tuckLegs, i.climbing ? 1 : 0, x, i.crouch), f.position.x = i.x + 0.31 * Math.sin(i.yaw), f.position.z = i.z + 0.31 * Math.cos(i.yaw), f.position.y += i.y - i.crouch * 0.6, f.rotation.y = i.yaw;
    const v = d.MathUtils.smoothstep(-i.pitch, 0.53, 1.42), p = this.tuckAmount, g = p * p * (3 - 2 * p), P = kt(this.kit.gun), A = 1 - this.reload / this.spec.reload, S = wl(this.kit.gun, A), E = S.lift;
    this.moveHand?.(S), this.magazine && (this.magazine.visible = !this.ejected || this.reload > 0 && A >= 0.46, this.magazine.position.set(S.x, S.y, S.z), this.magazine.rotation.set(0.13 * S.sweep, -0.11 * S.sweep, -0.16 * S.sweep)), this.round.visible = S.shell && A > 0.43 && A < 0.706, this.round.visible && this.round.position.set(S.x - 0.025, S.y - 0.091, S.z - 0.179);
    const D = Math.sin(i.vaulting * Math.PI), T = Math.sin(this.time * 2) * 3e-3 - D * 0.045, $ = this.blade ? 0 : this.kick * this.kick * this.spec.kick, z = 0.025 * E + ((P ? 0.182 : 0.209) + v * 0.116) * l + h, k = ((P ? -0.145 : -0.151) + T + Math.abs(h) * 0.55 - 0.063 * v) * l - (P ? 0.101 : 0.117) * r + E * 0.111 + S.lock * 0.018 - S.tap * 0.019 + $ * 0.025, b = (P ? -0.71 : -0.715) + Math.min(1.35, $) * 0.038 + r * 0.075 - E * 0.059 + S.lock * 0.018;
    if (this.rig.rotation.order = "YXZ", P ? (this.rig.position.set(z + g * 0.128, k - g * 0.39, b + g * 0.26), this.rig.rotation.set($ * 0.105 + E * 0.26 - g * 1.17, 0.14 * l + S.yaw + g * 0.2, -0.038 + S.roll - g * 0.55 - D * 0.28)) : (this.rig.position.set(z + g * 0.5, k - 0.13 * Math.sin(g * Math.PI) + g * 0.095, b + g * 0.59), this.rig.rotation.set($ * 0.066 + E * 0.11 + g * 1.08, 0.145 * l + S.yaw - g * 0.82, -0.04 + S.roll - g * 0.67 - D * 0.28)), this.blade) {
      const F = this.stab, { wind: W, drive: j, arc: ve } = _o(F ? 1 - this.cooldown / F.duration : 0, !!F?.heavy), X = j * (F?.heavy ? 1.16 : 1);
      if (this.kit.gun === je) for (const [ce, q] of [this.rig, this.offHand].entries()) {
        const R = ce ? -1 : 1, H = Number(F?.left) === ce, I = H ? X - 0.34 * W : -0.12 * j, ee = H ? ve : 0, ne = Math.sin(i.step) * this.gait * R;
        q.rotation.set(0.58 - 0.46 * I - g * 0.97, R * (0.57 - 0.4 * I), R * (0.38 - 0.6 * I - g * 0.48), "YXZ"), q.position.set(R * (0.245 - 0.17 * I + 0.055 * g) + h, k + 0.038 + 0.075 * I - 0.043 * ee - 0.41 * g + 0.014 * ne, b + 0.079 - 0.31 * I + 0.18 * g + 0.055 * ne);
      }
      else this.rig.rotation.y += -0.18 + 0.21 * X - 0.29 * W, this.rig.rotation.z += 0.34 - 0.42 * X + 0.16 * W - 0.16 * ve, this.rig.rotation.x += 0.31 - 1.25 * j + 0.23 * W, this.rig.position.x += 0.076 * W - 0.135 * X - 0.036 * ve, this.rig.position.y += 0.035 * W + 0.088 * j - 0.046 * ve, this.rig.position.z += 0.135 * W - 0.27 * X;
    }
    this.inertia.multiplyScalar(Math.exp(-e * 9));
    const M = l * (1 - g) * (1 - E);
    this.rig.rotation.z += M * (this.inertia.x * 0.28 + x * 0.052 + Math.sin(i.step) * this.gait * 0.032), this.rig.rotation.x += M * (this.inertia.y * 0.15 - 0.061 * this.gait + 7e-3 * Math.cos(this.time * 2)), this.rig.position.x += M * this.inertia.x * 0.055, this.rig.position.y += M * (this.inertia.y * 0.049 - 0.014 * this.gait), s && (this.stroke += e * (1.55 + Math.min(2.4, Math.hypot(i.vx, i.vz, i.vy) * 0.72))), this.barArms.pose(this.dead ? void 0 : i.bar, i.y), this.belt.visible = this.cfg.quality >= 2, this.sling.visible = g >= 0.96;
    const C = this.sling.visible ? this.sling : this.rig;
    this.heldModel && this.heldModel.parent !== C && C.add(this.heldModel), this.rig.visible = !this.sling.visible && !(this.kit.scope > 1 && r > 0.78), this.offHand.visible = !!this.leftDagger && this.rig.visible, this.leftSheath.visible = !!this.leftDagger && this.sling.visible;
    const L = this.sling.visible ? this.leftSheath : this.offHand;
    if (this.leftDagger && this.leftDagger.parent !== L && L.add(this.leftDagger), this.heldModel && this.kit.gun === Xe && (this.heldModel.rotation.x = 1.48 * (1 - g), this.heldModel.position.set(0, -0.091 * (1 - g), 0.013 * (1 - g))), this.laser.model.visible = !1, n && this.kit.laser && g < 0.05) {
      $e.origin.copy(this.cam.position), this.cam.getWorldDirection($e.direction);
      const { distance: F } = this.trace(), W = this.range.model.visible ? this.range.contact($e, F) : void 0;
      this.laser.aim(this.tip, this.rig, this.handsCam, this.cam, W?.distance ?? F, innerHeight);
    }
    this.hands.forEach((F, W) => {
      const j = W * 2 - 1;
      if (F.visible = !i.bar && (g > 0.46 || this.kit.gun === Xe && W === 0), s) {
        const q = this.stroke, R = (1 - Math.cos(q)) * 0.5;
        F.position.set(j * (0.105 + 0.19 * R), -0.123 - 0.084 * R + 0.043 * Math.sin(q), -0.61 + 0.21 * R), F.rotation.set(-1.22 + 0.48 * R, -j * (0.1 + 0.56 * R), j * 0.19);
        return;
      }
      if (!i.climbing && !i.bar) {
        const q = Math.sin(i.step + W * Math.PI) * this.gait, R = 0.105 * D + 0.044 * this.tuckLegs + 7e-3 * Math.sin(this.time * 2.7 + j * 0.38);
        F.position.set(j * (0.226 + 0.03 * R), -0.19 + q * 0.04 + R - (this.kit.gun === Xe && W === 0 ? 0 : (1 - g) * 0.43), -0.437 - q * 0.068), F.rotation.set(-0.74 - 0.5 * D + 0.13 * q, j * 0.35, -j * 0.24);
        return;
      }
      const ve = i.climbed * Math.PI / 0.72 + W * Math.PI, X = Math.max(0, Math.cos(ve)), ce = i.pulling ? 0.103 - 0.39 * d.MathUtils.smoothstep(i.pulling, 0.12 + W * 0.07, 0.91) : 0.108 * Math.sin(ve);
      F.position.set(j * (0.21 + ce * 0.17), -0.087 + ce - (1 - g) * 0.31, -0.45 - ce * 0.28 + (i.pulling ? 0 : X * 0.081)), F.rotation.set(-0.25 - i.pulling * 0.78 - 0.21 * X, -j * 0.16, j * 0.19);
    }), this.muzzle.visible = !this.blade && this.kick > 0.67 && !i.stowed && !o, this.impact.visible = this.impact.visible && this.kick > 0.08, Zo(this.muzzle, this.kick, this.shots, 0.67), Zo(this.impact, this.kick, this.shots, 0.08), this.fireLight.intensity = this.muzzle.visible ? Math.max(0, this.kick - 0.67) * 0.94 : 0, this.fireLight.intensity && (this.rig.updateMatrix(), this.fireLight.position.copy(this.muzzle.position).applyMatrix4(this.rig.matrix), this.fireLight.position.y += 0.13);
    const G = this.dead ? "dead" : a && this.kit.scope > 1 ? "scope" : i.stowed || o ? "stowed" : "free";
    this.lastAnim !== G && (this.lastAnim = G, re("game").dataset.state = G);
  }
  hud() {
    const e = this.player;
    re("damage").hidden = this.time >= this.damageEnd, re("damage").style.opacity = String(Math.min(1, Math.max(0, (this.damageEnd - this.time) * 4))), fe("heads", this.headshots.label(this.time, c("Headshot"))), fe("streak", this.streak.label(this.time, c("Elimination"))), re("payout").hidden = this.time >= this.paidUntil, fe("health", String(Math.ceil(this.hp))), re("armorHud").hidden = !this.hasArmor || !!this.room?.match, fe("armorCount", String(this.armor)), re("armorbar").style.transform = "scaleX(" + this.armor / ds + ")", re("healthbar").style.transform = "scaleX(" + this.hp / this.maxHealth + ")", re("stamina").style.transform = "scaleX(" + e.stamina + ")", re("stamina").classList.toggle("low", e.exhausted), fe("count", this.blade ? "MELEE" : String(this.ammo).padStart(2, "0")), fe("capacity", this.blade ? "" : "/ " + this.spec.ammo), fe("weaponName", this.spec.name + (this.kit.skin ? " · " + K[this.kit.skin].name : "") + (this.blade ? "" : "   ·   " + this.kit.scope + "×")), fe("score", this.kills + "  /  " + this.deaths), re("ammoHud").hidden = !!this.walk?.swimming || !!e.bar || this.handsFree || this.wasStowed;
    const i = this.run, s = re("routeGuide");
    if (s.hidden = !i || i.done, this.walk && this.map) {
      const o = this.map;
      fe("gamemode", Ls(o.name)), fe("task", Ls(o.status ? o.status(e.x, e.z, this.cam.position.y) : Ls(o.city) + "   /   " + c("Free training"))), fe("tutorial", (document.pointerLockElement || e.bar ? "" : c("Drag the mouse") + "     ·     ") + (this.walk.swimming ? c("WASD   Swim     ·     C   Dive     ·     Space   Swim up     ·     M   Map") : e.bar ? c("Let go of E to drop down     ·     Space   Jump off") : (this.handsFree ? c("G   Draw weapon") : c("G   Holster weapon")) + "   ·   " + c("B   Loadout") + "   ·   " + (this.botsActive ? c("F   Bot fire on") : c("F   Bot fire off")) + "   ·   " + c("M   Map")));
    } else if (i) {
      if (fe("gamemode", (i.course.difficulty === "Local" ? "Mod IO" : c("Challenge")) + "   /   " + i.course.name), fe("task", c("Gates") + "  " + i.step + "/" + i.course.checkpoints.length + "    ·    " + $i(this.elapsed)), fe("tutorial", c("Shift   Sprint") + "     ·     " + (this.spec.triple ? this.spec.jumps === 3 ? c("Space ×3   Triple jump") : "Space ×" + this.spec.jumps + "   Multi jump" : c("Space ×2   Double jump")) + "     ·     " + c("T   Retry     ·     M   Map     ·     Esc   Menu")), !i.done) {
        const o = i.target, n = Math.hypot(o.x - e.x, o.top - e.y, o.z - e.z);
        re("compass").style.transform = "rotate(" + (e.yaw - is(e, o)) + "rad)", fe("objective", i.cue + "    ·    " + Math.ceil(n) + " m");
      }
    } else if (this.room?.match) {
      const o = this.room.match, n = o.player(this.room.id), a = o.players.filter((l) => l.life > 0).length;
      fe("gamemode", c("Deathmatch") + "   /   " + this.room.code), fe("task", (a < 2 ? c("Waiting for players") : c("First to {goal}", { goal: Cs })) + "   •   " + a + " / 4"), fe("tutorial", n.shield && n.life === this.life ? c("Spawn protection   ·   Ends when you fire") : c("M   Map    ·    ESC   Menu"));
      const r = o.players.map((l) => [l.id, !!l.life, l.kills, l.deaths].join(":")).join("|");
      r !== this.lastBoard && (re("leaderboard").innerHTML = Pn(o.players, this.room.id), this.lastBoard = r);
    } else fe("gamemode", this.room ? c("Room") + "   " + this.room.code : c("Practice") + "   /   Skyline"), fe("task", this.room ? this.room.peer ? c("Duel") + "   •   2 / 2" : c("Waiting for opponent") + "   •   1 / 2" : c("Gates") + "  " + this.gate + "/10" + (this.gate ? "    " + (this.time - this.lap).toFixed(1) + " s" : "")), fe("tutorial", this.room ? c("M   Map    ·    ESC   Menu") : c("G   Holster   ·   B   Loadout") + "     ·     " + c("F   Bots") + "  " + (this.botsActive ? c("{count} left", { count: this.actors.filter((o) => o.hp > 0).length }) : c("OFF")) + "     ·     " + c("T   Reset     ·     M   Map     ·     ESC   Menu"));
    re("hit").style.opacity = String(this.pulse), re("marker").style.opacity = String(this.hit * 9), fe("move", this.walk && !this.dead && e.bar ? e.bar.lift === 1 ? c("Hold on the bar") : c("Pull-up") : this.walk && !this.dead && !this.walk.swimming && e.nearbyBar ? c("Hold E   ·   Pull up on the bar") : e.rolling ? c("Roll") : e.sliding ? c("Slide") : e.crouch > 0.55 ? c("Crouch") : e.vaulting ? c("Vault") : e.pulling ? c("Pull up") : e.climbing ? c("Climb") + "   " + (this.spec.reach - e.climbed).toFixed(1) + " m   ·   " + c("Space   Wall jump") : this.handsFree ? c("Free hands  ·  G   Draw weapon") : this.wasStowed ? kt(this.kit.gun) ? "On belt" : "On back" : e.stowed ? c("Drawing weapon") : this.reload ? c("Reloading") : e.exhausted ? c("Recovering") : ""), re("hint").hidden = this.hintEnd < this.time, this.dead && fe("timer", String(Math.max(1, Math.ceil((this.deathUntil - performance.now()) / 1e3))));
  }
  frame = (e) => {
    if (!this.active) return;
    this.af = requestAnimationFrame(this.frame);
    const i = Math.max(0, Math.min(0.1, (e - this.previous) * 1e-3));
    if (this.previous = e, !(this.room?.match && (this.syncMatch(this.room), this.room.match.winner)) && (this.dead && performance.now() >= this.deathUntil && (this.spawn(), this.onSpawn()), !(this.lost || this.renderer.getContext().isContextLost()) && !(this.paused && !this.room && !this.dead))) {
      for (this.accumulator += i; this.accumulator >= 1 / 120; ) this.simulate(1 / 120), this.accumulator -= 1 / 120;
      this.range.model.visible && this.range.update(i), this.updateActors(i), qi.value = this.time, this.outdoors || this.world.update(this.time, this.room || this.run?.done ? -1 : this.run?.step ?? this.gate, this.cfg.quality), this.view.environment = this.outdoors?.scene.environment ?? this.scene.environment, this.view.environmentIntensity = this.cfg.quality >= 2 ? 1.12 : 0.7, this.viewModel(i);
      for (const s of this.actors) s.detail(this.cam, this.fx.worldHeight);
      this.hud(), this.outdoors ? this.outdoors.render(this.renderer, this.cam, this.time, this.cfg.quality) : this.fx.render(this.scene, this.cam, this.time, this.world.ground), this.lens.uniforms.feed.value = this.fx.opticalFeed, this.lens.uniforms.live.value = !!this.fx.opticalFeed, this.renderer.clearDepth(), this.dead || Lr(this.renderer, this.view, this.handsCam, this.cam, this.fx.opticalFeed), this.cfg.fps && (this.frames++, e - this.fpsTime > 550 && (fe("fps", Math.round(this.frames * 1e3 / (e - this.fpsTime)) + " FPS  ·  " + this.fx.renderSize), this.fpsTime = e, this.frames = 0));
    }
  };
}
const lo = (t) => t.map((e) => e.x + "," + e.z).join(" ");
function la(t, e, i) {
  return `<rect x="${t.x - t.w / 2}" y="${t.z - t.d / 2}" width="${t.w}" height="${t.d}" rx=".28" fill="${e}" stroke="${i}" stroke-width=".15"/>`;
}
function Hl(t) {
  const e = t.platforms, i = e[e.length - 1];
  return `<svg class="routePreview" viewBox="-30 -29 60 58" aria-hidden="true">
    ${e.map((s) => la(s, "#263845", "#547485")).join("")}
    <polyline points="${lo(e)}" stroke="currentColor" fill="none" stroke-width=".79" stroke-linejoin="round"/>
    ${e.map((s) => `<circle cx="${s.x}" cy="${s.z}" r="1.02" fill="currentColor"/>`).join("")}
    <circle cx="${e[0].x}" cy="${e[0].z}" r="2" fill="white"/>
    <circle cx="${i.x}" cy="${i.z}" r="2.65" fill="#ceff1a" stroke="#101822" stroke-width=".55"/>
  </svg>`;
}
function Ul({ x: t, z: e, yaw: i, run: s, gate: o, enemies: n, duel: a, site: r }) {
  if (r) return r.minimap({ x: t, z: e, yaw: i, enemies: n });
  const l = s?.course ?? Ht, h = a ? [] : l.checkpoints, u = s ? s.course.platforms : h, m = h[o], f = s?.course.accent ?? "#66e1f7", w = l.blocks.map((p, g) => {
    const P = 13 + Math.min(25, p.top * 1.35), A = s && s.course.difficulty !== "Local" && g >= u.length;
    return la(p, A ? "#462d34" : "hsl(208 24% " + P + "%)", A ? "#ff8466" : p === m ? "#ceff1a" : "#7190a3");
  }).join(""), y = a ? "" : `
    <polyline points="${lo(u)}" stroke="${f}" stroke-width=".35" stroke-dasharray=".8 .65" fill="none"/>
    <polyline points="${lo(u.slice(0, o + (s ? 1 : 0)))}" stroke="${f}" stroke-width=".46" fill="none"/>
    ${h.map((p, g) => `<g transform="translate(${p.x} ${p.z})">
      <circle r="${g === o ? 1.87 : 1.45}" fill="${g === o ? "#ceff1a" : g < o ? f : "#101b25"}" stroke="${g === o ? "white" : f}" stroke-width=".14"/>
      <text y=".66" font-size="2.05" font-weight="800" text-anchor="middle" fill="${g <= o ? "#0c1116" : "white"}">${g + 1}</text>
    </g>`).join("")}`, x = l.pads.map((p) => `<g transform="translate(${p.x} ${p.z})">
    <rect x="-1.58" y="-1.58" width="3.16" height="3.16" fill="#087990" stroke="#5bf9ff" stroke-width=".16"/>
    <path d="M-1 .95 0 .1 1 .95 M-1 -.18 0 -1.05 1 -.18" fill="none" stroke="#adffff" stroke-width=".43"/>
  </g>`).join(""), v = a ? "" : n.map((p) => `<circle r=".72" cx="${p.x}" cy="${p.z}" fill="#ff5436" stroke="#34151b" stroke-width=".19"/>`).join("");
  return `<div class="mapBody">
    <svg class="radar" viewBox="-33 -33 66 66" role="img" aria-label="${c("Overhead map of {name}", { name: s?.course.name ?? "Skyline" })}">
      <defs><pattern id="grid" width="4" height="4" patternUnits="userSpaceOnUse"><path d="M0 4 V0 H4" stroke="#303e4b" fill="none" stroke-width=".1"/></pattern></defs>
      <rect x="-33" y="-33" width="66" height="66" fill="url(#grid)"/>
      ${w}${x}${y}${v}
      <g transform="translate(${t} ${e}) rotate(${-i * 180 / Math.PI})">
        <path d="M0 0 -5 -7 Q0 -10 5 -7 Z" fill="#fff" opacity=".19"/>
        <path d="M0 -2.35 1.68 1.65 0 .98 -1.68 1.65Z" fill="white" stroke="#060d12" stroke-width=".32"/>
      </g>
      <path d="M29 -28 30 -31 31 -28 30 -28.7Z" fill="white"/>
      <text x="30" y="-25.7" fill="white" text-anchor="middle" font-size="2.1">N</text>
    </svg>
    <div class="mapKey"><small>${s ? s.course.difficulty === "Local" ? "Mod IO" : c("Parkour Challenge") : a ? c("Private duel") : c("Practice")}</small>
      <h3>${s?.course.name ?? "Skyline"}</h3>
      <p>${s ? c("Gate {gate}", { gate: o + 1 }) + " / " + h.length + " · " + s.cue : a ? c("Match still live") : c("Gate {gate}", { gate: o + 1 }) + " / " + h.length}</p>
      <div><i class="you"></i>${c("You")}</div>
      ${a ? "" : '<div><i class="objective"></i>' + c("Next gate") + '</div><div><i class="bot"></i>' + c("Bots") + "</div>"}
      ${l.pads.length ? '<div><i class="pad"></i>' + c("Launch pad") + "</div>" : ""}
      <p>${c("Brighter platforms are higher.")}</p>
    </div>
  </div>`;
}
class Wl {
  constructor() {
  }
  static detectEnvironment() {
    var e;
    if (typeof WebSocket < "u") return { type: "native", wsConstructor: WebSocket };
    const i = globalThis;
    if (typeof globalThis < "u" && typeof i.WebSocket < "u") return { type: "native", wsConstructor: i.WebSocket };
    const s = typeof global < "u" ? global : void 0;
    if (s && typeof s.WebSocket < "u") return { type: "native", wsConstructor: s.WebSocket };
    if (typeof globalThis < "u" && typeof i.WebSocketPair < "u" && typeof globalThis.WebSocket > "u") return { type: "cloudflare", error: "Cloudflare Workers detected. WebSocket clients are not supported in Cloudflare Workers.", workaround: "Use Cloudflare Workers WebSocket API for server-side WebSocket handling, or deploy to a different runtime." };
    if (typeof globalThis < "u" && i.EdgeRuntime || typeof navigator < "u" && !((e = navigator.userAgent) === null || e === void 0) && e.includes("Vercel-Edge")) return { type: "unsupported", error: "Edge runtime detected (Vercel Edge/Netlify Edge). WebSockets are not supported in edge functions.", workaround: "Use serverless functions or a different deployment target for WebSocket functionality." };
    const o = globalThis.process;
    if (o) {
      const n = o.versions;
      if (n && n.node) return { type: "unsupported", error: "Node.js detected but native WebSocket not found.", workaround: "Ensure you are running Node.js 22+ or provide a WebSocket implementation via the transport option." };
    }
    return { type: "unsupported", error: "Unknown JavaScript runtime without WebSocket support.", workaround: "Ensure you're running in a supported environment (browser, Node.js, Deno) or provide a custom WebSocket implementation." };
  }
  static getWebSocketConstructor() {
    const e = this.detectEnvironment();
    if (e.wsConstructor) return e.wsConstructor;
    let i = e.error || "WebSocket not supported in this environment.";
    throw e.workaround && (i += `

Suggested solution: ${e.workaround}`), new Error(i);
  }
  static isWebSocketSupported() {
    try {
      return this.detectEnvironment().type === "native";
    } catch {
      return !1;
    }
  }
}
const Xl = "2.120.1", Jl = `realtime-js/${Xl}`, ca = "1.0.0", ha = "2.0.0", Zl = ha, Yl = 1e4, Kl = 15e3, Ql = 1e4, e0 = 100, Tt = { closed: "closed", errored: "errored", joined: "joined", joining: "joining", leaving: "leaving" }, da = { close: "phx_close", error: "phx_error", join: "phx_join", leave: "phx_leave", access_token: "access_token" }, co = { connecting: "connecting", closing: "closing", closed: "closed" };
class _i {
  constructor(e) {
    this.HEADER_LENGTH = 1, this.USER_BROADCAST_PUSH_META_LENGTH = 6, this.KINDS = { userBroadcastPush: 3, userBroadcast: 4 }, this.BINARY_ENCODING = 0, this.JSON_ENCODING = 1, this.BROADCAST_EVENT = "broadcast", this.allowedMetadataKeys = _i.DEFAULT_METADATA_KEYS, this.allowedMetadataKeys = e ?? _i.DEFAULT_METADATA_KEYS;
  }
  encode(e, i) {
    if (e.event === this.BROADCAST_EVENT && !(e.payload instanceof ArrayBuffer) && typeof e.payload.event == "string") return i(this._binaryEncodeUserBroadcastPush(e));
    let s = [e.join_ref, e.ref, e.topic, e.event, e.payload];
    return i(JSON.stringify(s));
  }
  _binaryEncodeUserBroadcastPush(e) {
    var i;
    return this._isArrayBuffer((i = e.payload) === null || i === void 0 ? void 0 : i.payload) ? this._encodeBinaryUserBroadcastPush(e) : this._encodeJsonUserBroadcastPush(e);
  }
  _encodeBinaryUserBroadcastPush(e) {
    var i, s;
    const o = (s = (i = e.payload) === null || i === void 0 ? void 0 : i.payload) !== null && s !== void 0 ? s : new ArrayBuffer(0);
    return this._encodeUserBroadcastPush(e, this.BINARY_ENCODING, o);
  }
  _encodeJsonUserBroadcastPush(e) {
    var i, s;
    const o = (s = (i = e.payload) === null || i === void 0 ? void 0 : i.payload) !== null && s !== void 0 ? s : {}, n = new TextEncoder().encode(JSON.stringify(o)).buffer;
    return this._encodeUserBroadcastPush(e, this.JSON_ENCODING, n);
  }
  _encodeUserBroadcastPush(e, i, s) {
    var o, n;
    const a = new TextEncoder(), r = a.encode(e.topic), l = a.encode((o = e.ref) !== null && o !== void 0 ? o : ""), h = a.encode((n = e.join_ref) !== null && n !== void 0 ? n : ""), u = a.encode(e.payload.event), m = this.allowedMetadataKeys ? this._pick(e.payload, this.allowedMetadataKeys) : {}, f = a.encode(Object.keys(m).length === 0 ? "" : JSON.stringify(m));
    if (h.length > 255) throw new Error(`joinRef length ${h.length} exceeds maximum of 255`);
    if (l.length > 255) throw new Error(`ref length ${l.length} exceeds maximum of 255`);
    if (r.length > 255) throw new Error(`topic length ${r.length} exceeds maximum of 255`);
    if (u.length > 255) throw new Error(`userEvent length ${u.length} exceeds maximum of 255`);
    if (f.length > 255) throw new Error(`metadata length ${f.length} exceeds maximum of 255`);
    const w = this.USER_BROADCAST_PUSH_META_LENGTH + h.length + l.length + r.length + u.length + f.length, y = new ArrayBuffer(this.HEADER_LENGTH + w), x = new DataView(y), v = new Uint8Array(y);
    let p = 0;
    x.setUint8(p++, this.KINDS.userBroadcastPush), x.setUint8(p++, h.length), x.setUint8(p++, l.length), x.setUint8(p++, r.length), x.setUint8(p++, u.length), x.setUint8(p++, f.length), x.setUint8(p++, i), v.set(h, p), p += h.length, v.set(l, p), p += l.length, v.set(r, p), p += r.length, v.set(u, p), p += u.length, v.set(f, p), p += f.length;
    var g = new Uint8Array(y.byteLength + s.byteLength);
    return g.set(new Uint8Array(y), 0), g.set(new Uint8Array(s), y.byteLength), g.buffer;
  }
  decode(e, i) {
    if (this._isArrayBuffer(e)) {
      let s = this._binaryDecode(e);
      return i(s);
    }
    if (typeof e == "string") {
      const s = JSON.parse(e), [o, n, a, r, l] = s;
      return i({ join_ref: o, ref: n, topic: a, event: r, payload: l });
    }
    return i({});
  }
  _binaryDecode(e) {
    const i = new DataView(e), s = i.getUint8(0), o = new TextDecoder();
    if (s === this.KINDS.userBroadcast) return this._decodeUserBroadcast(e, i, o);
  }
  _decodeUserBroadcast(e, i, s) {
    const o = i.getUint8(1), n = i.getUint8(2), a = i.getUint8(3), r = i.getUint8(4);
    let l = this.HEADER_LENGTH + 4;
    const h = s.decode(e.slice(l, l + o));
    l = l + o;
    const u = s.decode(e.slice(l, l + n));
    l = l + n;
    const m = s.decode(e.slice(l, l + a));
    l = l + a;
    const f = e.slice(l, e.byteLength), w = r === this.JSON_ENCODING ? JSON.parse(s.decode(f)) : f, y = { type: this.BROADCAST_EVENT, event: u, payload: w };
    return a > 0 && (y.meta = JSON.parse(m)), { join_ref: null, ref: null, topic: h, event: this.BROADCAST_EVENT, payload: y };
  }
  _isArrayBuffer(e) {
    var i;
    return e instanceof ArrayBuffer || ((i = e?.constructor) === null || i === void 0 ? void 0 : i.name) === "ArrayBuffer";
  }
  _pick(e, i) {
    return !e || typeof e != "object" ? {} : Object.fromEntries(Object.entries(e).filter(([s]) => i.includes(s)));
  }
}
_i.DEFAULT_METADATA_KEYS = ["persist"];
var we;
(function(t) {
  t.abstime = "abstime", t.bool = "bool", t.date = "date", t.daterange = "daterange", t.float4 = "float4", t.float8 = "float8", t.int2 = "int2", t.int4 = "int4", t.int4range = "int4range", t.int8 = "int8", t.int8range = "int8range", t.json = "json", t.jsonb = "jsonb", t.money = "money", t.numeric = "numeric", t.oid = "oid", t.reltime = "reltime", t.text = "text", t.time = "time", t.timestamp = "timestamp", t.timestamptz = "timestamptz", t.timetz = "timetz", t.tsrange = "tsrange", t.tstzrange = "tstzrange";
})(we || (we = {}));
const dn = (t, e, i = {}) => {
  var s;
  const o = (s = i.skipTypes) !== null && s !== void 0 ? s : [];
  return e ? Object.keys(e).reduce((n, a) => (n[a] = t0(a, t, e, o), n), {}) : {};
}, t0 = (t, e, i, s) => {
  const o = e.find((r) => r.name === t), n = o?.type, a = i[t];
  return n && !s.includes(n) ? ua(n, a) : ho(a);
}, ua = (t, e) => {
  if (t.charAt(0) === "_") {
    const i = t.slice(1, t.length);
    return n0(e, i);
  }
  switch (t) {
    case we.bool:
      return i0(e);
    case we.float4:
    case we.float8:
    case we.int2:
    case we.int4:
    case we.int8:
    case we.numeric:
    case we.oid:
      return s0(e);
    case we.json:
    case we.jsonb:
      return o0(e);
    case we.timestamp:
      return a0(e);
    case we.abstime:
    case we.date:
    case we.daterange:
    case we.int4range:
    case we.int8range:
    case we.money:
    case we.reltime:
    case we.text:
    case we.time:
    case we.timestamptz:
    case we.timetz:
    case we.tsrange:
    case we.tstzrange:
      return ho(e);
    default:
      return ho(e);
  }
}, ho = (t) => t, i0 = (t) => {
  switch (t) {
    case "t":
      return !0;
    case "f":
      return !1;
    default:
      return t;
  }
}, s0 = (t) => {
  if (typeof t == "string") {
    const e = parseFloat(t);
    if (!Number.isNaN(e)) return e;
  }
  return t;
}, o0 = (t) => {
  if (typeof t == "string") try {
    return JSON.parse(t);
  } catch {
    return t;
  }
  return t;
}, n0 = (t, e) => {
  if (typeof t != "string") return t;
  const i = t.length - 1, s = t[i];
  if (t[0] === "{" && s === "}") {
    let o;
    const n = t.slice(1, i);
    try {
      o = JSON.parse("[" + n + "]");
    } catch {
      o = n ? n.split(",") : [];
    }
    return o.map((a) => ua(e, a));
  }
  return t;
}, a0 = (t) => typeof t == "string" ? t.replace(" ", "T") : t, pa = (t) => {
  const e = new URL(t);
  return e.protocol = e.protocol.replace(/^ws/i, "http"), e.pathname = e.pathname.replace(/\/+$/, "").replace(/\/socket\/websocket$/i, "").replace(/\/socket$/i, "").replace(/\/websocket$/i, ""), e.pathname === "" || e.pathname === "/" ? e.pathname = "/api/broadcast" : e.pathname = e.pathname + "/api/broadcast", e.href;
};
var li = (t) => typeof t == "function" ? t : function() {
  return t;
}, r0 = typeof self < "u" ? self : null, ii = typeof window < "u" ? window : null, ht = r0 || ii || globalThis, l0 = "2.0.0", c0 = 1e4, h0 = 1e3, d0 = 100, dt = { connecting: 0, open: 1, closing: 2, closed: 3 }, Ue = { closed: "closed", errored: "errored", joined: "joined", joining: "joining", leaving: "leaving" }, bt = { close: "phx_close", error: "phx_error", join: "phx_join", reply: "phx_reply", leave: "phx_leave" }, uo = { longpoll: "longpoll", websocket: "websocket" }, u0 = { complete: 4 }, po = "base64url.bearer.phx.", Qi = class {
  constructor(t, e, i, s) {
    this.channel = t, this.event = e, this.payload = i || function() {
      return {};
    }, this.receivedResp = null, this.timeout = s, this.timeoutTimer = null, this.recHooks = [], this.sent = !1, this.ref = void 0;
  }
  resend(t) {
    this.timeout = t, this.reset(), this.send();
  }
  send() {
    this.hasReceived("timeout") || (this.startTimeout(), this.sent = !0, this.channel.socket.push({ topic: this.channel.topic, event: this.event, payload: this.payload(), ref: this.ref, join_ref: this.channel.joinRef() }));
  }
  receive(t, e) {
    return this.hasReceived(t) && e(this.receivedResp.response), this.recHooks.push({ status: t, callback: e }), this;
  }
  reset() {
    this.cancelRefEvent(), this.ref = null, this.refEvent = null, this.receivedResp = null, this.sent = !1;
  }
  destroy() {
    this.cancelRefEvent(), this.cancelTimeout();
  }
  matchReceive({ status: t, response: e, _ref: i }) {
    this.recHooks.filter((s) => s.status === t).forEach((s) => s.callback(e));
  }
  cancelRefEvent() {
    this.refEvent && this.channel.off(this.refEvent);
  }
  cancelTimeout() {
    clearTimeout(this.timeoutTimer), this.timeoutTimer = null;
  }
  startTimeout() {
    this.timeoutTimer && this.cancelTimeout(), this.ref = this.channel.socket.makeRef(), this.refEvent = this.channel.replyEventName(this.ref), this.channel.on(this.refEvent, (t) => {
      this.cancelRefEvent(), this.cancelTimeout(), this.receivedResp = t, this.matchReceive(t);
    }), this.timeoutTimer = setTimeout(() => {
      this.trigger("timeout", {});
    }, this.timeout);
  }
  hasReceived(t) {
    return this.receivedResp && this.receivedResp.status === t;
  }
  trigger(t, e) {
    this.channel.trigger(this.refEvent, { status: t, response: e });
  }
}, ma = class {
  constructor(t, e) {
    this.callback = t, this.timerCalc = e, this.timer = void 0, this.tries = 0;
  }
  reset() {
    this.tries = 0, clearTimeout(this.timer);
  }
  scheduleTimeout() {
    clearTimeout(this.timer), this.timer = setTimeout(() => {
      this.tries = this.tries + 1, this.callback();
    }, this.timerCalc(this.tries + 1));
  }
}, p0 = class {
  constructor(t, e, i) {
    this.state = Ue.closed, this.topic = t, this.params = li(e || {}), this.socket = i, this.bindings = [], this.bindingRef = 0, this.timeout = this.socket.timeout, this.joinedOnce = !1, this.joinPush = new Qi(this, bt.join, this.params, this.timeout), this.pushBuffer = [], this.stateChangeRefs = [], this.rejoinTimer = new ma(() => {
      this.socket.isConnected() && this.rejoin();
    }, this.socket.rejoinAfterMs), this.stateChangeRefs.push(this.socket.onError(() => this.rejoinTimer.reset())), this.stateChangeRefs.push(this.socket.onOpen(() => {
      this.rejoinTimer.reset(), this.isErrored() && this.rejoin();
    })), this.joinPush.receive("ok", () => {
      this.state = Ue.joined, this.rejoinTimer.reset(), this.pushBuffer.forEach((s) => s.send()), this.pushBuffer = [];
    }), this.joinPush.receive("error", (s) => {
      this.state = Ue.errored, this.socket.hasLogger() && this.socket.log("channel", `error ${this.topic}`, s), this.socket.isConnected() && this.rejoinTimer.scheduleTimeout();
    }), this.onClose(() => {
      this.rejoinTimer.reset(), this.socket.hasLogger() && this.socket.log("channel", `close ${this.topic}`), this.state = Ue.closed, this.socket.remove(this);
    }), this.onError((s) => {
      this.socket.hasLogger() && this.socket.log("channel", `error ${this.topic}`, s), this.isJoining() && this.joinPush.reset(), this.state = Ue.errored, this.socket.isConnected() && this.rejoinTimer.scheduleTimeout();
    }), this.joinPush.receive("timeout", () => {
      this.socket.hasLogger() && this.socket.log("channel", `timeout ${this.topic}`, this.joinPush.timeout), new Qi(this, bt.leave, li({}), this.timeout).send(), this.state = Ue.errored, this.joinPush.reset(), this.socket.isConnected() && this.rejoinTimer.scheduleTimeout();
    }), this.on(bt.reply, (s, o) => {
      this.trigger(this.replyEventName(o), s);
    });
  }
  join(t = this.timeout) {
    if (this.joinedOnce) throw new Error("tried to join multiple times. 'join' can only be called a single time per channel instance");
    return this.timeout = t, this.joinedOnce = !0, this.rejoin(), this.joinPush;
  }
  teardown() {
    this.pushBuffer.forEach((t) => t.destroy()), this.pushBuffer = [], this.rejoinTimer.reset(), this.joinPush.destroy(), this.state = Ue.closed, this.bindings = [];
  }
  onClose(t) {
    this.on(bt.close, t);
  }
  onError(t) {
    return this.on(bt.error, (e) => t(e));
  }
  on(t, e) {
    let i = this.bindingRef++;
    return this.bindings.push({ event: t, ref: i, callback: e }), i;
  }
  off(t, e) {
    this.bindings = this.bindings.filter((i) => !(i.event === t && (typeof e > "u" || e === i.ref)));
  }
  canPush() {
    return this.socket.isConnected() && this.isJoined();
  }
  push(t, e, i = this.timeout) {
    if (e = e || {}, !this.joinedOnce) throw new Error(`tried to push '${t}' to '${this.topic}' before joining. Use channel.join() before pushing events`);
    let s = new Qi(this, t, function() {
      return e;
    }, i);
    return this.canPush() ? s.send() : (s.startTimeout(), this.pushBuffer.push(s)), s;
  }
  leave(t = this.timeout) {
    this.rejoinTimer.reset(), this.joinPush.cancelTimeout(), this.state = Ue.leaving;
    let e = () => {
      this.socket.hasLogger() && this.socket.log("channel", `leave ${this.topic}`), this.trigger(bt.close, "leave");
    }, i = new Qi(this, bt.leave, li({}), t);
    return i.receive("ok", () => e()).receive("timeout", () => e()), i.send(), this.canPush() || i.trigger("ok", {}), i;
  }
  onMessage(t, e, i) {
    return e;
  }
  filterBindings(t, e, i) {
    return !0;
  }
  isMember(t, e, i, s) {
    return this.topic !== t ? !1 : s && s !== this.joinRef() ? (this.socket.hasLogger() && this.socket.log("channel", "dropping outdated message", { topic: t, event: e, payload: i, joinRef: s }), !1) : !0;
  }
  joinRef() {
    return this.joinPush.ref;
  }
  rejoin(t = this.timeout) {
    this.isLeaving() || (this.socket.leaveOpenTopic(this.topic), this.state = Ue.joining, this.joinPush.resend(t));
  }
  trigger(t, e, i, s) {
    let o = this.onMessage(t, e, i, s);
    if (e && !o) throw new Error("channel onMessage callbacks must return the payload, modified or unmodified");
    let n = this.bindings.filter((a) => a.event === t && this.filterBindings(a, e, i));
    for (let a = 0; a < n.length; a++) n[a].callback(o, i, s || this.joinRef());
  }
  replyEventName(t) {
    return `chan_reply_${t}`;
  }
  isClosed() {
    return this.state === Ue.closed;
  }
  isErrored() {
    return this.state === Ue.errored;
  }
  isJoined() {
    return this.state === Ue.joined;
  }
  isJoining() {
    return this.state === Ue.joining;
  }
  isLeaving() {
    return this.state === Ue.leaving;
  }
}, ws = class {
  static request(t, e, i, s, o, n, a) {
    if (ht.XDomainRequest) {
      let r = new ht.XDomainRequest();
      return this.xdomainRequest(r, t, e, s, o, n, a);
    } else if (ht.XMLHttpRequest) {
      let r = new ht.XMLHttpRequest();
      return this.xhrRequest(r, t, e, i, s, o, n, a);
    } else {
      if (ht.fetch && ht.AbortController) return this.fetchRequest(t, e, i, s, o, n, a);
      throw new Error("No suitable XMLHttpRequest implementation found");
    }
  }
  static fetchRequest(t, e, i, s, o, n, a) {
    let r = { method: t, headers: i, body: s }, l = null;
    return o && (l = new AbortController(), setTimeout(() => l.abort(), o), r.signal = l.signal), ht.fetch(e, r).then((h) => h.text()).then((h) => this.parseJSON(h)).then((h) => a && a(h)).catch((h) => {
      h.name === "AbortError" && n ? n() : a && a(null);
    }), l;
  }
  static xdomainRequest(t, e, i, s, o, n, a) {
    return t.timeout = o, t.open(e, i), t.onload = () => {
      let r = this.parseJSON(t.responseText);
      a && a(r);
    }, n && (t.ontimeout = n), t.onprogress = () => {
    }, t.send(s), t;
  }
  static xhrRequest(t, e, i, s, o, n, a, r) {
    t.open(e, i, !0), t.timeout = n;
    for (let [l, h] of Object.entries(s)) t.setRequestHeader(l, h);
    return t.onerror = () => r && r(null), t.onreadystatechange = () => {
      if (t.readyState === u0.complete && r) {
        let l = this.parseJSON(t.responseText);
        r(l);
      }
    }, a && (t.ontimeout = a), t.send(o), t;
  }
  static parseJSON(t) {
    if (!t || t === "") return null;
    try {
      return JSON.parse(t);
    } catch {
      return console && console.log("failed to parse JSON response", t), null;
    }
  }
  static serialize(t, e) {
    let i = [];
    for (var s in t) {
      if (!Object.prototype.hasOwnProperty.call(t, s)) continue;
      let o = e ? `${e}[${s}]` : s, n = t[s];
      typeof n == "object" ? i.push(this.serialize(n, o)) : i.push(encodeURIComponent(o) + "=" + encodeURIComponent(n));
    }
    return i.join("&");
  }
  static appendParams(t, e) {
    if (Object.keys(e).length === 0) return t;
    let i = t.match(/\?/) ? "&" : "?";
    return `${t}${i}${this.serialize(e)}`;
  }
}, m0 = (t) => {
  let e = "", i = new Uint8Array(t), s = i.byteLength;
  for (let o = 0; o < s; o++) e += String.fromCharCode(i[o]);
  return btoa(e);
}, ti = class {
  constructor(t, e) {
    e && e.length === 2 && e[1].startsWith(po) && (this.authToken = atob(e[1].slice(po.length))), this.endPoint = null, this.token = null, this.skipHeartbeat = !0, this.reqs = /* @__PURE__ */ new Set(), this.awaitingBatchAck = !1, this.currentBatch = null, this.currentBatchTimer = null, this.batchBuffer = [], this.onopen = function() {
    }, this.onerror = function() {
    }, this.onmessage = function() {
    }, this.onclose = function() {
    }, this.pollEndpoint = this.normalizeEndpoint(t), this.readyState = dt.connecting, setTimeout(() => this.poll(), 0);
  }
  normalizeEndpoint(t) {
    return t.replace("ws://", "http://").replace("wss://", "https://").replace(new RegExp("(.*)/" + uo.websocket), "$1/" + uo.longpoll);
  }
  endpointURL() {
    return ws.appendParams(this.pollEndpoint, { token: this.token });
  }
  closeAndRetry(t, e, i) {
    this.close(t, e, i), this.readyState = dt.connecting;
  }
  ontimeout() {
    this.onerror("timeout"), this.closeAndRetry(1005, "timeout", !1);
  }
  isActive() {
    return this.readyState === dt.open || this.readyState === dt.connecting;
  }
  poll() {
    const t = { Accept: "application/json" };
    this.authToken && (t["X-Phoenix-AuthToken"] = this.authToken), this.ajax("GET", t, null, () => this.ontimeout(), (e) => {
      if (e) {
        var { status: i, token: s, messages: o } = e;
        if (i === 410 && this.token !== null) {
          this.onerror(410), this.closeAndRetry(3410, "session_gone", !1);
          return;
        }
        this.token = s;
      } else i = 0;
      switch (i) {
        case 200:
          o.forEach((n) => {
            setTimeout(() => this.onmessage({ data: n }), 0);
          }), this.poll();
          break;
        case 204:
          this.poll();
          break;
        case 410:
          this.readyState = dt.open, this.onopen({}), this.poll();
          break;
        case 403:
          this.onerror(403), this.close(1008, "forbidden", !1);
          break;
        case 0:
        case 500:
          this.onerror(500), this.closeAndRetry(1011, "internal server error", 500);
          break;
        default:
          throw new Error(`unhandled poll status ${i}`);
      }
    });
  }
  send(t) {
    typeof t != "string" && (t = m0(t)), this.currentBatch ? this.currentBatch.push(t) : this.awaitingBatchAck ? this.batchBuffer.push(t) : (this.currentBatch = [t], this.currentBatchTimer = setTimeout(() => {
      this.batchSend(this.currentBatch), this.currentBatch = null;
    }, 0));
  }
  batchSend(t, e = 0) {
    this.awaitingBatchAck = !0;
    const i = e + d0, s = t.slice(e, i);
    this.ajax("POST", { "Content-Type": "application/x-ndjson" }, s.join(`
`), () => this.onerror("timeout"), (o) => {
      !o || o.status !== 200 ? (this.awaitingBatchAck = !1, this.onerror(o && o.status), this.closeAndRetry(1011, "internal server error", !1)) : i < t.length ? this.batchSend(t, i) : this.batchBuffer.length > 0 ? (this.batchSend(this.batchBuffer), this.batchBuffer = []) : this.awaitingBatchAck = !1;
    });
  }
  close(t, e, i) {
    for (let o of this.reqs) o.abort();
    this.readyState = dt.closed;
    let s = Object.assign({ code: 1e3, reason: void 0, wasClean: !0 }, { code: t, reason: e, wasClean: i });
    this.batchBuffer = [], clearTimeout(this.currentBatchTimer), this.currentBatchTimer = null, typeof CloseEvent < "u" ? this.onclose(new CloseEvent("close", s)) : this.onclose(s);
  }
  ajax(t, e, i, s, o) {
    let n, a = () => {
      this.reqs.delete(n), s();
    };
    n = ws.request(t, this.endpointURL(), e, i, this.timeout, a, (r) => {
      this.reqs.delete(n), this.isActive() && o(r);
    }), this.reqs.add(n);
  }
}, f0 = class Ci {
  constructor(e, i = {}) {
    let s = i.events || { state: "presence_state", diff: "presence_diff" };
    this.state = /* @__PURE__ */ Object.create(null), this.pendingDiffs = [], this.channel = e, this.joinRef = null, this.caller = { onJoin: function() {
    }, onLeave: function() {
    }, onSync: function() {
    } }, this.channel.on(s.state, (o) => {
      let { onJoin: n, onLeave: a, onSync: r } = this.caller;
      this.joinRef = this.channel.joinRef(), this.state = Ci.syncState(this.state, o, n, a), this.pendingDiffs.forEach((l) => {
        this.state = Ci.syncDiff(this.state, l, n, a);
      }), this.pendingDiffs = [], r();
    }), this.channel.on(s.diff, (o) => {
      let { onJoin: n, onLeave: a, onSync: r } = this.caller;
      this.inPendingSyncState() ? this.pendingDiffs.push(o) : (this.state = Ci.syncDiff(this.state, o, n, a), r());
    });
  }
  onJoin(e) {
    this.caller.onJoin = e;
  }
  onLeave(e) {
    this.caller.onLeave = e;
  }
  onSync(e) {
    this.caller.onSync = e;
  }
  list(e) {
    return Ci.list(this.state, e);
  }
  inPendingSyncState() {
    return !this.joinRef || this.joinRef !== this.channel.joinRef();
  }
  static syncState(e, i, s, o) {
    let n = this.toNullProtoObj(this.clone(e));
    i = this.toNullProtoObj(i);
    let a = /* @__PURE__ */ Object.create(null), r = /* @__PURE__ */ Object.create(null);
    return this.map(n, (l, h) => {
      i[l] || (r[l] = h);
    }), this.map(i, (l, h) => {
      let u = n[l];
      if (u) {
        let m = h.metas.map((x) => x.phx_ref), f = u.metas.map((x) => x.phx_ref), w = h.metas.filter((x) => f.indexOf(x.phx_ref) < 0), y = u.metas.filter((x) => m.indexOf(x.phx_ref) < 0);
        w.length > 0 && (a[l] = h, a[l].metas = w), y.length > 0 && (r[l] = this.clone(u), r[l].metas = y);
      } else a[l] = h;
    }), this.syncDiff(n, { joins: a, leaves: r }, s, o);
  }
  static syncDiff(e, i, s, o) {
    e = this.toNullProtoObj(e);
    let { joins: n, leaves: a } = this.clone(i);
    return s || (s = function() {
    }), o || (o = function() {
    }), this.map(n, (r, l) => {
      let h = e[r];
      if (e[r] = this.clone(l), h) {
        let u = e[r].metas.map((f) => f.phx_ref), m = h.metas.filter((f) => u.indexOf(f.phx_ref) < 0);
        e[r].metas.unshift(...m);
      }
      s(r, h, l);
    }), this.map(a, (r, l) => {
      let h = e[r];
      if (!h) return;
      let u = l.metas.map((m) => m.phx_ref);
      h.metas = h.metas.filter((m) => u.indexOf(m.phx_ref) < 0), o(r, h, l), h.metas.length === 0 && delete e[r];
    }), e;
  }
  static list(e, i) {
    return i || (i = function(s, o) {
      return o;
    }), this.map(e, (s, o) => i(s, o));
  }
  static map(e, i) {
    return Object.getOwnPropertyNames(e).map((s) => i(s, e[s]));
  }
  static toNullProtoObj(e) {
    if (Object.getPrototypeOf(e) === null) return e;
    let i = /* @__PURE__ */ Object.create(null);
    return Object.getOwnPropertyNames(e).forEach((s) => {
      i[s] = e[s];
    }), i;
  }
  static clone(e) {
    return JSON.parse(JSON.stringify(e));
  }
}, es = { HEADER_LENGTH: 1, META_LENGTH: 4, KINDS: { push: 0, reply: 1, broadcast: 2 }, encode(t, e) {
  if (t.payload.constructor === ArrayBuffer) return e(this.binaryEncode(t));
  {
    let i = [t.join_ref, t.ref, t.topic, t.event, t.payload];
    return e(JSON.stringify(i));
  }
}, decode(t, e) {
  if (t.constructor === ArrayBuffer) return e(this.binaryDecode(t));
  {
    let [i, s, o, n, a] = JSON.parse(t);
    return e({ join_ref: i, ref: s, topic: o, event: n, payload: a });
  }
}, binaryEncode(t) {
  let { join_ref: e, ref: i, event: s, topic: o, payload: n } = t, a = new TextEncoder(), r = a.encode(e), l = a.encode(i), h = a.encode(o), u = a.encode(s);
  this.assertFieldSize(r.byteLength, "join_ref"), this.assertFieldSize(l.byteLength, "ref"), this.assertFieldSize(h.byteLength, "topic"), this.assertFieldSize(u.byteLength, "event");
  let m = this.META_LENGTH + r.byteLength + l.byteLength + h.byteLength + u.byteLength, f = new ArrayBuffer(this.HEADER_LENGTH + m), w = new Uint8Array(f), y = new DataView(f), x = 0;
  y.setUint8(x++, this.KINDS.push), y.setUint8(x++, r.byteLength), y.setUint8(x++, l.byteLength), y.setUint8(x++, h.byteLength), y.setUint8(x++, u.byteLength), w.set(r, x), x += r.byteLength, w.set(l, x), x += l.byteLength, w.set(h, x), x += h.byteLength, w.set(u, x), x += u.byteLength;
  var v = new Uint8Array(f.byteLength + n.byteLength);
  return v.set(w, 0), v.set(new Uint8Array(n), f.byteLength), v.buffer;
}, assertFieldSize(t, e) {
  if (t > 255) throw new Error(`unable to convert ${e} to binary: must be less than or equal to 255 bytes, but is ${t} bytes`);
}, binaryDecode(t) {
  let e = new DataView(t), i = e.getUint8(0), s = new TextDecoder();
  switch (i) {
    case this.KINDS.push:
      return this.decodePush(t, e, s);
    case this.KINDS.reply:
      return this.decodeReply(t, e, s);
    case this.KINDS.broadcast:
      return this.decodeBroadcast(t, e, s);
  }
}, decodePush(t, e, i) {
  let s = e.getUint8(1), o = e.getUint8(2), n = e.getUint8(3), a = this.HEADER_LENGTH + this.META_LENGTH - 1, r = i.decode(t.slice(a, a + s));
  a = a + s;
  let l = i.decode(t.slice(a, a + o));
  a = a + o;
  let h = i.decode(t.slice(a, a + n));
  a = a + n;
  let u = t.slice(a, t.byteLength);
  return { join_ref: r, ref: null, topic: l, event: h, payload: u };
}, decodeReply(t, e, i) {
  let s = e.getUint8(1), o = e.getUint8(2), n = e.getUint8(3), a = e.getUint8(4), r = this.HEADER_LENGTH + this.META_LENGTH, l = i.decode(t.slice(r, r + s));
  r = r + s;
  let h = i.decode(t.slice(r, r + o));
  r = r + o;
  let u = i.decode(t.slice(r, r + n));
  r = r + n;
  let m = i.decode(t.slice(r, r + a));
  r = r + a;
  let f = t.slice(r, t.byteLength), w = { status: m, response: f };
  return { join_ref: l, ref: h, topic: u, event: bt.reply, payload: w };
}, decodeBroadcast(t, e, i) {
  let s = e.getUint8(1), o = e.getUint8(2), n = this.HEADER_LENGTH + 2, a = i.decode(t.slice(n, n + s));
  n = n + s;
  let r = i.decode(t.slice(n, n + o));
  n = n + o;
  let l = t.slice(n, t.byteLength);
  return { join_ref: null, ref: null, topic: a, event: r, payload: l };
} }, v0 = class {
  constructor(t, e = {}) {
    this.stateChangeCallbacks = { open: [], close: [], error: [], message: [] }, this.channels = [], this.sendBuffer = [], this.ref = 0, this.fallbackRef = null, this.timeout = e.timeout || c0, this.transport = e.transport || ht.WebSocket || ti, this.conn = void 0, this.primaryPassedHealthCheck = !1, this.longPollFallbackMs = e.longPollFallbackMs, this.fallbackTimer = null;
    let i = null;
    try {
      i = ht && ht.sessionStorage;
    } catch {
    }
    this.sessionStore = e.sessionStorage || i, this.establishedConnections = 0, this.defaultEncoder = es.encode.bind(es), this.defaultDecoder = es.decode.bind(es), this.closeWasClean = !0, this.disconnecting = !1, this.binaryType = e.binaryType || "arraybuffer", this.connectClock = 1, this.pageHidden = !1, this.encode = void 0, this.decode = void 0, this.transport !== ti ? (this.encode = e.encode || this.defaultEncoder, this.decode = e.decode || this.defaultDecoder) : (this.encode = this.defaultEncoder, this.decode = this.defaultDecoder);
    let s = null;
    ii && ii.addEventListener && (ii.addEventListener("pagehide", (o) => {
      this.conn && (this.disconnect(), s = this.connectClock);
    }), ii.addEventListener("pageshow", (o) => {
      s === this.connectClock && (s = null, this.connect());
    }), ii.addEventListener("visibilitychange", () => {
      document.visibilityState === "hidden" ? this.pageHidden = !0 : (this.pageHidden = !1, !this.isConnected() && !this.closeWasClean && this.teardown(() => this.connect()));
    })), this.heartbeatIntervalMs = e.heartbeatIntervalMs || 3e4, this.autoSendHeartbeat = e.autoSendHeartbeat ?? !0, this.heartbeatCallback = e.heartbeatCallback ?? (() => {
    }), this.rejoinAfterMs = (o) => e.rejoinAfterMs ? e.rejoinAfterMs(o) : [1e3, 2e3, 5e3][o - 1] || 1e4, this.reconnectAfterMs = (o) => e.reconnectAfterMs ? e.reconnectAfterMs(o) : [10, 50, 100, 150, 200, 250, 500, 1e3, 2e3][o - 1] || 5e3, this.logger = e.logger || null, !this.logger && e.debug && (this.logger = (o, n, a) => {
      console.log(`${o}: ${n}`, a);
    }), this.longpollerTimeout = e.longpollerTimeout || 2e4, this.params = li(e.params || {}), this.endPoint = `${t}/${uo.websocket}`, this.vsn = e.vsn || l0, this.heartbeatTimeoutTimer = null, this.heartbeatTimer = null, this.heartbeatSentAt = null, this.pendingHeartbeatRef = null, this.reconnectTimer = new ma(() => {
      if (this.pageHidden) {
        this.log("Not reconnecting as page is hidden!"), this.teardown();
        return;
      }
      this.teardown(async () => {
        e.beforeReconnect && await e.beforeReconnect(), this.connect();
      });
    }, this.reconnectAfterMs), this.authToken = e.authToken && li(e.authToken);
  }
  getLongPollTransport() {
    return ti;
  }
  replaceTransport(t) {
    this.connectClock++, this.closeWasClean = !0, clearTimeout(this.fallbackTimer), this.reconnectTimer.reset(), this.conn && (this.conn.close(), this.conn = null), this.transport = t;
  }
  protocol() {
    return location.protocol.match(/^https/) ? "wss" : "ws";
  }
  endPointURL() {
    let t = ws.appendParams(ws.appendParams(this.endPoint, this.params()), { vsn: this.vsn });
    return t.charAt(0) !== "/" ? t : t.charAt(1) === "/" ? `${this.protocol()}:${t}` : `${this.protocol()}://${location.host}${t}`;
  }
  disconnect(t, e, i) {
    this.connectClock++, this.disconnecting = !0, this.closeWasClean = !0, clearTimeout(this.fallbackTimer), this.reconnectTimer.reset(), this.teardown(() => {
      this.disconnecting = !1, t && t();
    }, e, i);
  }
  connect(t) {
    t && (console && console.log("passing params to connect is deprecated. Instead pass :params to the Socket constructor"), this.params = li(t)), !(this.conn && !this.disconnecting) && (this.longPollFallbackMs && this.transport !== ti ? this.connectWithFallback(ti, this.longPollFallbackMs) : this.transportConnect());
  }
  log(t, e, i) {
    this.logger && this.logger(t, e, i);
  }
  hasLogger() {
    return this.logger !== null;
  }
  onOpen(t) {
    let e = this.makeRef();
    return this.stateChangeCallbacks.open.push([e, t]), e;
  }
  onClose(t) {
    let e = this.makeRef();
    return this.stateChangeCallbacks.close.push([e, t]), e;
  }
  onError(t) {
    let e = this.makeRef();
    return this.stateChangeCallbacks.error.push([e, t]), e;
  }
  onMessage(t) {
    let e = this.makeRef();
    return this.stateChangeCallbacks.message.push([e, t]), e;
  }
  onHeartbeat(t) {
    this.heartbeatCallback = t;
  }
  ping(t) {
    if (!this.isConnected()) return !1;
    let e = this.makeRef(), i = Date.now();
    this.push({ topic: "phoenix", event: "heartbeat", payload: {}, ref: e });
    let s = this.onMessage((o) => {
      o.ref === e && (this.off([s]), t(Date.now() - i));
    });
    return !0;
  }
  transportName(t) {
    return t === ti ? "LongPoll" : t.name;
  }
  transportConnect() {
    this.connectClock++, this.closeWasClean = !1;
    let t;
    this.authToken && (t = ["phoenix", `${po}${btoa(this.authToken()).replace(/=/g, "")}`]), this.conn = new this.transport(this.endPointURL(), t), this.conn.binaryType = this.binaryType, this.conn.timeout = this.longpollerTimeout, this.conn.onopen = () => this.onConnOpen(), this.conn.onerror = (e) => this.onConnError(e), this.conn.onmessage = (e) => this.onConnMessage(e), this.conn.onclose = (e) => this.onConnClose(e);
  }
  getSession(t) {
    return this.sessionStore && this.sessionStore.getItem(t);
  }
  storeSession(t, e) {
    this.sessionStore && this.sessionStore.setItem(t, e);
  }
  connectWithFallback(t, e = 2500) {
    clearTimeout(this.fallbackTimer);
    let i = !1, s = !0, o, n, a = this.transportName(t), r = (l) => {
      this.log("transport", `falling back to ${a}...`, l), this.off([o, n]), s = !1, this.replaceTransport(t), this.transportConnect();
    };
    if (this.getSession(`phx:fallback:${a}`)) return r("memorized");
    this.fallbackTimer = setTimeout(r, e), n = this.onError((l) => {
      this.log("transport", "error", l), s && !i && (clearTimeout(this.fallbackTimer), r(l));
    }), this.fallbackRef && this.off([this.fallbackRef]), this.fallbackRef = this.onOpen(() => {
      if (i = !0, !s) {
        let l = this.transportName(t);
        return this.primaryPassedHealthCheck || this.storeSession(`phx:fallback:${l}`, "true"), this.log("transport", `established ${l} fallback`);
      }
      clearTimeout(this.fallbackTimer), this.fallbackTimer = setTimeout(r, e), this.ping((l) => {
        this.log("transport", "connected to primary after", l), this.primaryPassedHealthCheck = !0, clearTimeout(this.fallbackTimer);
      });
    }), this.transportConnect();
  }
  clearHeartbeats() {
    clearTimeout(this.heartbeatTimer), clearTimeout(this.heartbeatTimeoutTimer);
  }
  onConnOpen() {
    this.hasLogger() && this.log("transport", `connected to ${this.endPointURL()}`), this.closeWasClean = !1, this.disconnecting = !1, this.establishedConnections++, this.flushSendBuffer(), this.reconnectTimer.reset(), this.autoSendHeartbeat && this.resetHeartbeat(), this.triggerStateCallbacks("open");
  }
  heartbeatTimeout() {
    if (this.pendingHeartbeatRef) {
      this.pendingHeartbeatRef = null, this.heartbeatSentAt = null, this.hasLogger() && this.log("transport", "heartbeat timeout. Attempting to re-establish connection");
      try {
        this.heartbeatCallback("timeout");
      } catch (t) {
        this.log("error", "error in heartbeat callback", t);
      }
      this.triggerChanError(new Error("heartbeat timeout")), this.closeWasClean = !1, this.teardown(() => this.reconnectTimer.scheduleTimeout(), h0, "heartbeat timeout");
    }
  }
  resetHeartbeat() {
    this.conn && this.conn.skipHeartbeat || (this.pendingHeartbeatRef = null, this.clearHeartbeats(), this.heartbeatTimer = setTimeout(() => this.sendHeartbeat(), this.heartbeatIntervalMs));
  }
  teardown(t, e, i) {
    if (!this.conn) return t && t();
    const s = this.conn;
    this.waitForBufferDone(s, () => {
      e ? s.close(e, i || "") : s.close(), this.waitForSocketClosed(s, () => {
        this.conn === s && (this.conn.onopen = function() {
        }, this.conn.onerror = function() {
        }, this.conn.onmessage = function() {
        }, this.conn.onclose = function() {
        }, this.conn = null), t && t();
      });
    });
  }
  waitForBufferDone(t, e, i = 1) {
    if (i === 5 || !t.bufferedAmount) {
      e();
      return;
    }
    setTimeout(() => {
      this.waitForBufferDone(t, e, i + 1);
    }, 150 * i);
  }
  waitForSocketClosed(t, e, i = 1) {
    if (i === 5 || t.readyState === dt.closed) {
      e();
      return;
    }
    setTimeout(() => {
      this.waitForSocketClosed(t, e, i + 1);
    }, 150 * i);
  }
  onConnClose(t) {
    this.conn && (this.conn.onclose = () => {
    }), this.hasLogger() && this.log("transport", "close", t), this.triggerChanError(t), this.clearHeartbeats(), this.closeWasClean || this.reconnectTimer.scheduleTimeout(), this.triggerStateCallbacks("close", t);
  }
  onConnError(t) {
    this.hasLogger() && this.log("transport", "error", t);
    let e = this.transport, i = this.establishedConnections;
    this.triggerStateCallbacks("error", t, e, i), (e === this.transport || i > 0) && this.triggerChanError(t);
  }
  triggerChanError(t) {
    this.channels.forEach((e) => {
      e.isErrored() || e.isLeaving() || e.isClosed() || e.trigger(bt.error, t);
    });
  }
  connectionState() {
    switch (this.conn && this.conn.readyState) {
      case dt.connecting:
        return "connecting";
      case dt.open:
        return "open";
      case dt.closing:
        return "closing";
      default:
        return "closed";
    }
  }
  isConnected() {
    return this.connectionState() === "open";
  }
  remove(t) {
    this.off(t.stateChangeRefs), this.channels = this.channels.filter((e) => e !== t);
  }
  off(t) {
    for (let e in this.stateChangeCallbacks) this.stateChangeCallbacks[e] = this.stateChangeCallbacks[e].filter(([i]) => t.indexOf(i) === -1);
  }
  channel(t, e = {}) {
    let i = new p0(t, e, this);
    return this.channels.push(i), i;
  }
  push(t) {
    if (this.hasLogger()) {
      let { topic: e, event: i, payload: s, ref: o, join_ref: n } = t;
      this.log("push", `${e} ${i} (${n}, ${o})`, s);
    }
    this.isConnected() ? this.encode(t, (e) => this.conn.send(e)) : this.sendBuffer.push(() => this.encode(t, (e) => this.conn.send(e)));
  }
  makeRef() {
    let t = this.ref + 1;
    return t === this.ref ? this.ref = 0 : this.ref = t, this.ref.toString();
  }
  sendHeartbeat() {
    if (!this.isConnected()) {
      try {
        this.heartbeatCallback("disconnected");
      } catch (t) {
        this.log("error", "error in heartbeat callback", t);
      }
      return;
    }
    if (this.pendingHeartbeatRef) {
      this.heartbeatTimeout();
      return;
    }
    this.pendingHeartbeatRef = this.makeRef(), this.heartbeatSentAt = Date.now(), this.push({ topic: "phoenix", event: "heartbeat", payload: {}, ref: this.pendingHeartbeatRef });
    try {
      this.heartbeatCallback("sent");
    } catch (t) {
      this.log("error", "error in heartbeat callback", t);
    }
    this.heartbeatTimeoutTimer = setTimeout(() => this.heartbeatTimeout(), this.heartbeatIntervalMs);
  }
  flushSendBuffer() {
    this.isConnected() && this.sendBuffer.length > 0 && (this.sendBuffer.forEach((t) => t()), this.sendBuffer = []);
  }
  onConnMessage(t) {
    this.decode(t.data, (e) => {
      let { topic: i, event: s, payload: o, ref: n, join_ref: a } = e;
      if (n && n === this.pendingHeartbeatRef) {
        const r = this.heartbeatSentAt ? Date.now() - this.heartbeatSentAt : void 0;
        this.clearHeartbeats();
        try {
          this.heartbeatCallback(o.status === "ok" ? "ok" : "error", r);
        } catch (l) {
          this.log("error", "error in heartbeat callback", l);
        }
        this.pendingHeartbeatRef = null, this.heartbeatSentAt = null, this.autoSendHeartbeat && (this.heartbeatTimer = setTimeout(() => this.sendHeartbeat(), this.heartbeatIntervalMs));
      }
      this.hasLogger() && this.log("receive", `${o.status || ""} ${i} ${s} ${n && "(" + n + ")" || ""}`.trim(), o);
      for (let r = 0; r < this.channels.length; r++) {
        const l = this.channels[r];
        l.isMember(i, s, o, a) && l.trigger(s, o, n, a);
      }
      this.triggerStateCallbacks("message", e);
    });
  }
  triggerStateCallbacks(t, ...e) {
    try {
      this.stateChangeCallbacks[t].forEach(([i, s]) => {
        try {
          s(...e);
        } catch (o) {
          this.log("error", `error in ${t} callback`, o);
        }
      });
    } catch (i) {
      this.log("error", `error triggering ${t} callbacks`, i);
    }
  }
  leaveOpenTopic(t) {
    let e = this.channels.find((i) => i.topic === t && (i.isJoined() || i.isJoining()));
    e && (this.hasLogger() && this.log("transport", `leaving duplicate topic "${t}"`), e.leave());
  }
};
class Pi {
  constructor(e, i) {
    const s = b0(i);
    this.presence = new f0(e.getChannel(), s), this.presence.onJoin((o, n, a) => {
      const r = Pi.onJoinPayload(o, n, a);
      e.getChannel().trigger("presence", r);
    }), this.presence.onLeave((o, n, a) => {
      const r = Pi.onLeavePayload(o, n, a);
      e.getChannel().trigger("presence", r);
    }), this.presence.onSync(() => {
      e.getChannel().trigger("presence", { event: "sync" });
    });
  }
  get state() {
    return Pi.transformState(this.presence.state);
  }
  static transformState(e) {
    return e = g0(e), Object.getOwnPropertyNames(e).reduce((i, s) => {
      const o = e[s];
      return i[s] = as(o), i;
    }, {});
  }
  static onJoinPayload(e, i, s) {
    const o = un(i), n = as(s);
    return { event: "join", key: e, currentPresences: o, newPresences: n };
  }
  static onLeavePayload(e, i, s) {
    const o = un(i), n = as(s);
    return { event: "leave", key: e, currentPresences: o, leftPresences: n };
  }
}
function as(t) {
  return t.metas.map((e) => {
    const i = Object.getOwnPropertyDescriptors(e), s = Object.defineProperties({}, i);
    return s.presence_ref = s.phx_ref, delete s.phx_ref, delete s.phx_ref_prev, s;
  });
}
function g0(t) {
  return JSON.parse(JSON.stringify(t));
}
function b0(t) {
  return t?.events && { events: t.events };
}
function un(t) {
  return t?.metas ? as(t) : [];
}
var pn;
(function(t) {
  t.SYNC = "sync", t.JOIN = "join", t.LEAVE = "leave";
})(pn || (pn = {}));
class y0 {
  get state() {
    return this.presenceAdapter.state;
  }
  constructor(e, i) {
    this.channel = e, this.presenceAdapter = new Pi(this.channel.channelAdapter, i);
  }
}
function x0(t) {
  if (t instanceof Error) return t;
  if (typeof t == "string") return new Error(t);
  if (t && typeof t == "object") {
    const e = t;
    if (typeof e.code == "number") {
      const i = typeof e.reason == "string" && e.reason ? ` (${e.reason})` : "";
      return new Error(`socket closed: ${e.code}${i}`, { cause: t });
    }
    return new Error("channel error: transport failure", { cause: t });
  }
  return new Error("channel error: connection lost");
}
class w0 {
  constructor(e, i, s) {
    const o = k0(s);
    this.channel = e.getSocket().channel(i, o), this.socket = e;
  }
  get state() {
    return this.channel.state;
  }
  set state(e) {
    this.channel.state = e;
  }
  get joinedOnce() {
    return this.channel.joinedOnce;
  }
  get joinPush() {
    return this.channel.joinPush;
  }
  get rejoinTimer() {
    return this.channel.rejoinTimer;
  }
  on(e, i) {
    return this.channel.on(e, i);
  }
  off(e, i) {
    this.channel.off(e, i);
  }
  subscribe(e) {
    return this.channel.join(e);
  }
  unsubscribe(e) {
    return this.channel.leave(e);
  }
  teardown() {
    this.channel.teardown();
  }
  onClose(e) {
    this.channel.onClose(e);
  }
  onError(e) {
    return this.channel.onError(e);
  }
  push(e, i, s) {
    let o;
    try {
      o = this.channel.push(e, i, s);
    } catch {
      throw new Error(`tried to push '${e}' to '${this.channel.topic}' before joining. Use channel.subscribe() before pushing events`);
    }
    if (this.channel.pushBuffer.length > e0) {
      const n = this.channel.pushBuffer.shift();
      n.cancelTimeout(), this.socket.log("channel", `discarded push due to buffer overflow: ${n.event}`, n.payload());
    }
    return o;
  }
  updateJoinPayload(e) {
    const i = this.channel.joinPush.payload();
    this.channel.joinPush.payload = () => Object.assign(Object.assign({}, i), e);
  }
  canPush() {
    return this.socket.isConnected() && this.state === Tt.joined;
  }
  isJoined() {
    return this.state === Tt.joined;
  }
  isJoining() {
    return this.state === Tt.joining;
  }
  isClosed() {
    return this.state === Tt.closed;
  }
  isLeaving() {
    return this.state === Tt.leaving;
  }
  updateFilterBindings(e) {
    this.channel.filterBindings = e;
  }
  updatePayloadTransform(e) {
    this.channel.onMessage = e;
  }
  getChannel() {
    return this.channel;
  }
}
function k0(t) {
  return { config: Object.assign({ broadcast: { ack: !1, self: !1 }, presence: { key: "", enabled: !1 }, private: !1 }, t.config) };
}
const M0 = /[,()"\\]/, S0 = (t) => M0.test(t) || t !== t.trim(), E0 = (t) => `"${t.replace(/\\/g, "\\\\").replace(/"/g, '\\"')}"`, mn = (t) => {
  const e = t === null ? "null" : String(t);
  return S0(e) ? E0(e) : e;
}, C0 = (t) => t === null ? "null" : String(t), D0 = (t, e) => {
  if (t === "in") {
    const i = Array.isArray(e) ? e : [e];
    if (i.length === 0) throw new Error("Realtime `in` filter requires at least one value.");
    return `in.(${Array.from(new Set(i)).map((s) => mn(s)).join(",")})`;
  }
  return t === "is" ? `is.${C0(e)}` : `${t}.${mn(e)}`;
};
class $0 {
  constructor() {
    this.filters = [];
  }
  add(e, i, s, o = !1) {
    const n = o ? "not." : "";
    return this.filters.push(`${e}=${n}${D0(i, s)}`), this;
  }
  eq(e, i) {
    return this.add(e, "eq", i);
  }
  neq(e, i) {
    return this.add(e, "neq", i);
  }
  gt(e, i) {
    return this.add(e, "gt", i);
  }
  gte(e, i) {
    return this.add(e, "gte", i);
  }
  lt(e, i) {
    return this.add(e, "lt", i);
  }
  lte(e, i) {
    return this.add(e, "lte", i);
  }
  in(e, i) {
    return this.add(e, "in", i);
  }
  like(e, i) {
    return this.add(e, "like", i);
  }
  ilike(e, i) {
    return this.add(e, "ilike", i);
  }
  match(e, i) {
    return this.add(e, "match", i);
  }
  imatch(e, i) {
    return this.add(e, "imatch", i);
  }
  is(e, i) {
    return this.add(e, "is", i);
  }
  isDistinct(e, i) {
    return this.add(e, "isdistinct", i);
  }
  not(e, i, s) {
    return this.add(e, i, s, !0);
  }
  build() {
    return this.filters.join(",");
  }
  toString() {
    return this.build();
  }
}
var fn;
(function(t) {
  t.ALL = "*", t.INSERT = "INSERT", t.UPDATE = "UPDATE", t.DELETE = "DELETE";
})(fn || (fn = {}));
var Gt;
(function(t) {
  t.BROADCAST = "broadcast", t.PRESENCE = "presence", t.POSTGRES_CHANGES = "postgres_changes", t.SYSTEM = "system";
})(Gt || (Gt = {}));
var yt;
(function(t) {
  t.SUBSCRIBED = "SUBSCRIBED", t.TIMED_OUT = "TIMED_OUT", t.CLOSED = "CLOSED", t.CHANNEL_ERROR = "CHANNEL_ERROR";
})(yt || (yt = {}));
class xt {
  get state() {
    return this.channelAdapter.state;
  }
  set state(e) {
    this.channelAdapter.state = e;
  }
  get joinedOnce() {
    return this.channelAdapter.joinedOnce;
  }
  get timeout() {
    return this.socket.timeout;
  }
  get joinPush() {
    return this.channelAdapter.joinPush;
  }
  get rejoinTimer() {
    return this.channelAdapter.rejoinTimer;
  }
  constructor(e, i = { config: {} }, s) {
    var o, n;
    if (this.topic = e, this.params = i, this.socket = s, this.bindings = {}, this.subTopic = e.replace(/^realtime:/i, ""), this.params.config = Object.assign({ broadcast: { ack: !1, self: !1 }, presence: { key: "", enabled: !1 }, private: !1 }, i.config), this.channelAdapter = new w0(this.socket.socketAdapter, e, this.params), this.presence = new y0(this), this._onClose(() => {
      this.socket._remove(this);
    }), this._updateFilterTransform(), this.broadcastEndpointURL = pa(this.socket.socketAdapter.endPointURL()), this.private = this.params.config.private || !1, !this.private && !((n = (o = this.params.config) === null || o === void 0 ? void 0 : o.broadcast) === null || n === void 0) && n.replay) throw new Error(`tried to use replay on public channel '${this.topic}'. It must be a private channel.`);
  }
  subscribe(e, i = this.timeout) {
    var s, o, n, a;
    if (this.socket.isConnected() || this.socket.connect(), this.channelAdapter.isClosed()) {
      const { config: { broadcast: r, presence: l, private: h, postgres_changes_options: u } } = this.params, m = (o = (s = this.bindings.postgres_changes) === null || s === void 0 ? void 0 : s.map((v) => v.filter)) !== null && o !== void 0 ? o : [], f = !!this.bindings[Gt.PRESENCE] && this.bindings[Gt.PRESENCE].length > 0 || ((n = this.params.config.presence) === null || n === void 0 ? void 0 : n.enabled) === !0, w = {}, y = Object.assign({ broadcast: r, presence: Object.assign(Object.assign({}, l), { enabled: f }), postgres_changes: m, private: h }, u ? { postgres_changes_options: u } : {});
      this.socket.accessTokenValue && (w.access_token = this.socket.accessTokenValue), this._onError((v) => {
        e?.(yt.CHANNEL_ERROR, x0(v));
      }), this._onClose(() => e?.(yt.CLOSED)), this.updateJoinPayload(Object.assign({ config: y }, w)), this._updateFilterMessage();
      const x = u?.wait && m.length > 0 ? Math.max(i, ((a = u.timeout) !== null && a !== void 0 ? a : Kl) + Ql) : i;
      this.channelAdapter.subscribe(x).receive("ok", async ({ postgres_changes: v }) => {
        if (this.socket._isManualToken() || this.socket.setAuth(), v === void 0) {
          e?.(yt.SUBSCRIBED);
          return;
        }
        this._updatePostgresBindings(v, e);
      }).receive("error", (v) => {
        this.state = Tt.errored;
        const p = Object.values(v).join(", ") || "error";
        e?.(yt.CHANNEL_ERROR, new Error(p, { cause: v }));
      }).receive("timeout", () => {
        e?.(yt.TIMED_OUT);
      });
    }
    return this;
  }
  _updatePostgresBindings(e, i) {
    var s;
    const o = this.bindings.postgres_changes, n = (s = o?.length) !== null && s !== void 0 ? s : 0, a = [];
    for (let r = 0; r < n; r++) {
      const l = o[r], { filter: { event: h, schema: u, table: m, filter: f } } = l, w = e && e[r];
      if (w && w.event === h && xt.isFilterValueEqual(w.schema, u) && xt.isFilterValueEqual(w.table, m) && xt.isFilterValueEqual(w.filter, f)) a.push(Object.assign(Object.assign({}, l), { id: w.id }));
      else {
        this.unsubscribe(), this.state = Tt.errored, i?.(yt.CHANNEL_ERROR, new Error("mismatch between server and client bindings for postgres changes"));
        return;
      }
    }
    this.bindings.postgres_changes = a, this.state != Tt.errored && i && i(yt.SUBSCRIBED);
  }
  presenceState() {
    return this.presence.state;
  }
  async track(e, i = {}) {
    return await this.send({ type: "presence", event: "track", payload: e }, i);
  }
  async untrack(e = {}) {
    return await this.send({ type: "presence", event: "untrack" }, e);
  }
  on(e, i, s) {
    const o = this.channelAdapter.isJoined() || this.channelAdapter.isJoining(), n = e === Gt.PRESENCE || e === Gt.POSTGRES_CHANGES;
    if (o && n) throw this.socket.log("channel", `cannot add \`${e}\` callbacks for ${this.topic} after \`subscribe()\`.`), new Error(`cannot add \`${e}\` callbacks for ${this.topic} after \`subscribe()\`.`);
    return this._on(e, i, s);
  }
  async httpSend(e, i, s = {}) {
    var o;
    if (i == null) return Promise.reject(new Error("Payload is required for httpSend()"));
    const n = i instanceof ArrayBuffer || ArrayBuffer.isView(i), a = { apikey: this.socket.apiKey ? this.socket.apiKey : "", "Content-Type": n ? "application/octet-stream" : "application/json" };
    this.socket.accessTokenValue && (a.Authorization = `Bearer ${this.socket.accessTokenValue}`);
    const r = new URL(this.broadcastEndpointURL);
    if (r.pathname += `/${encodeURIComponent(this.subTopic)}/events/${encodeURIComponent(e)}`, this.private && r.searchParams.set("private", "true"), s.persist) {
      if (!this.private) return Promise.reject(new Error("Realtime httpSend() cannot store a message on a public channel."));
      const m = typeof s.persist == "object" ? s.persist.ttl : void 0;
      m === void 0 ? r.searchParams.set("persist", "true") : r.searchParams.set("persist[ttl]", String(m));
    }
    const l = { method: "POST", headers: a, body: n ? i : JSON.stringify(i) }, h = await this._fetchWithTimeout(r.toString(), l, (o = s.timeout) !== null && o !== void 0 ? o : this.timeout);
    if (h.status === 202) return { success: !0 };
    if (h.status === 404) return Promise.reject(new Error("httpSend() requires Realtime server v2.97.0 or newer; the endpoint returned 404. Update your Supabase CLI to a recent version, or upgrade the Realtime server in your self-hosted setup. See https://github.com/supabase/supabase-js/blob/master/packages/core/realtime-js/migrations/httpsend-server-version.md"));
    let u = h.statusText;
    try {
      const m = await h.json();
      u = m.error || m.message || u;
    } catch {
    }
    return Promise.reject(new Error(u));
  }
  async send(e, i = {}) {
    var s, o;
    if (e.type === "broadcast" && e.persist && (!this.private || this.socket.vsn === ca)) {
      const n = this.private ? "Realtime send() cannot store a message with protocol 1.0.0. Use httpSend() or connect with vsn 2.0.0." : "Realtime send() cannot store a message on a public channel.";
      return this.socket.hasLogger() ? this.socket.log("channel", n) : console.error(n), "error";
    }
    if (!this.channelAdapter.canPush() && e.type === "broadcast") {
      const n = "Realtime send() is automatically falling back to REST API. This behavior will be deprecated in the future. Please use httpSend() explicitly for REST delivery.";
      this.socket.hasLogger() ? this.socket.log("channel", n) : console.warn(n);
      const { event: a, payload: r } = e;
      if (e.persist) {
        const u = "Realtime send() fell back to REST and cannot store this message. The batch endpoint does not support persistence. Use httpSend() or send after the channel is connected and subscribed.";
        return this.socket.hasLogger() ? this.socket.log("channel", u) : console.error(u), "error";
      }
      const l = { apikey: this.socket.apiKey ? this.socket.apiKey : "", "Content-Type": "application/json" };
      this.socket.accessTokenValue && (l.Authorization = `Bearer ${this.socket.accessTokenValue}`);
      const h = { method: "POST", headers: l, body: JSON.stringify({ messages: [{ topic: this.subTopic, event: a, payload: r, private: this.private }] }) };
      try {
        const u = await this._fetchWithTimeout(this.broadcastEndpointURL, h, (s = i.timeout) !== null && s !== void 0 ? s : this.timeout);
        return await ((o = u.body) === null || o === void 0 ? void 0 : o.cancel()), u.ok ? "ok" : "error";
      } catch (u) {
        return u instanceof Error && u.name === "AbortError" ? "timed out" : "error";
      }
    } else return new Promise((n) => {
      var a, r, l, h;
      const u = this.channelAdapter.push(e.type, e, (a = i.timeout) !== null && a !== void 0 ? a : this.timeout);
      e.type === "broadcast" && !(!((h = (l = (r = this.params) === null || r === void 0 ? void 0 : r.config) === null || l === void 0 ? void 0 : l.broadcast) === null || h === void 0) && h.ack) && n("ok"), u.receive("ok", () => n("ok")), u.receive("error", (m) => n(e.persist && typeof m?.error == "string" ? m.error : "error")), u.receive("timeout", () => n("timed out"));
    });
  }
  updateJoinPayload(e) {
    this.channelAdapter.updateJoinPayload(e);
  }
  async unsubscribe(e = this.timeout) {
    return new Promise((i) => {
      this.channelAdapter.unsubscribe(e).receive("ok", () => i("ok")).receive("timeout", () => i("timed out")).receive("error", () => i("error"));
    });
  }
  teardown() {
    this.channelAdapter.teardown();
  }
  async _fetchWithTimeout(e, i, s) {
    const o = new AbortController(), n = setTimeout(() => o.abort(), s), a = await this.socket.fetch(e, Object.assign(Object.assign({}, i), { signal: o.signal }));
    return clearTimeout(n), a;
  }
  _on(e, i, s) {
    var o;
    const n = e.toLocaleLowerCase(), a = i?.filter;
    if ((a instanceof $0 || typeof a == "object" && a !== null && typeof a.build == "function") && (i = Object.assign(Object.assign({}, i), { filter: a.build() })), n === Gt.POSTGRES_CHANGES && ((o = this.bindings[n]) === null || o === void 0 ? void 0 : o.find((h) => xt.isSamePostgresFilter(h.filter, i)))) return this.socket.log("error", `duplicate \`postgres_changes\` binding for ${this.topic} ignored`, i), this;
    const r = this.channelAdapter.on(e, s), l = { type: n, filter: i, callback: s, ref: r };
    return this.bindings[n] ? this.bindings[n].push(l) : this.bindings[n] = [l], this._updateFilterMessage(), this;
  }
  _onClose(e) {
    this.channelAdapter.onClose(e);
  }
  _onError(e) {
    this.channelAdapter.onError(e);
  }
  _updateFilterMessage() {
    this.channelAdapter.updateFilterBindings((e, i, s) => {
      var o, n, a, r, l, h, u;
      const m = e.event.toLocaleLowerCase();
      if (this._notThisChannelEvent(m, s)) return !1;
      const f = (o = this.bindings[m]) === null || o === void 0 ? void 0 : o.find((w) => w.ref === e.ref);
      if (!f) return !0;
      if (["broadcast", "presence", "postgres_changes"].includes(m)) if ("id" in f) {
        const w = f.id, y = (n = f.filter) === null || n === void 0 ? void 0 : n.event;
        return w && ((a = i.ids) === null || a === void 0 ? void 0 : a.includes(w)) && (y === "*" || y?.toLocaleLowerCase() === ((r = i.data) === null || r === void 0 ? void 0 : r.type.toLocaleLowerCase()));
      } else {
        const w = (h = (l = f?.filter) === null || l === void 0 ? void 0 : l.event) === null || h === void 0 ? void 0 : h.toLocaleLowerCase();
        return w === "*" || w === ((u = i?.event) === null || u === void 0 ? void 0 : u.toLocaleLowerCase());
      }
      else return f.type.toLocaleLowerCase() === m;
    });
  }
  _notThisChannelEvent(e, i) {
    const { close: s, error: o, leave: n, join: a } = da;
    return i && [s, o, n, a].includes(e) && i !== this.joinPush.ref;
  }
  _updateFilterTransform() {
    this.channelAdapter.updatePayloadTransform((e, i, s) => {
      if (typeof i == "object" && "ids" in i) {
        const o = i.data, { schema: n, table: a, commit_timestamp: r, type: l, errors: h } = o;
        return Object.assign(Object.assign({}, { schema: n, table: a, commit_timestamp: r, eventType: l, new: {}, old: {}, errors: h }), this._getPayloadRecords(o));
      }
      return i;
    });
  }
  copyBindings(e) {
    if (this.joinedOnce) throw new Error("cannot copy bindings into joined channel");
    for (const i in e.bindings) for (const s of e.bindings[i]) this._on(s.type, s.filter, s.callback);
  }
  static isFilterValueEqual(e, i) {
    return (e ?? void 0) === (i ?? void 0);
  }
  static isSamePostgresFilter(e, i) {
    var s, o, n, a;
    const r = (o = (s = e?.select) === null || s === void 0 ? void 0 : s.join()) !== null && o !== void 0 ? o : void 0, l = (a = (n = i?.select) === null || n === void 0 ? void 0 : n.join()) !== null && a !== void 0 ? a : void 0;
    return e?.event === i?.event && xt.isFilterValueEqual(e?.schema, i?.schema) && xt.isFilterValueEqual(e?.table, i?.table) && xt.isFilterValueEqual(e?.filter, i?.filter) && r === l;
  }
  _getPayloadRecords(e) {
    const i = { new: {}, old: {} };
    return (e.type === "INSERT" || e.type === "UPDATE") && (i.new = dn(e.columns, e.record)), (e.type === "UPDATE" || e.type === "DELETE") && (i.old = dn(e.columns, e.old_record)), i;
  }
}
class P0 {
  constructor(e, i) {
    this.socket = new v0(e, i);
  }
  get timeout() {
    return this.socket.timeout;
  }
  get endPoint() {
    return this.socket.endPoint;
  }
  get transport() {
    return this.socket.transport;
  }
  get heartbeatIntervalMs() {
    return this.socket.heartbeatIntervalMs;
  }
  get heartbeatCallback() {
    return this.socket.heartbeatCallback;
  }
  set heartbeatCallback(e) {
    this.socket.heartbeatCallback = e;
  }
  get heartbeatTimer() {
    return this.socket.heartbeatTimer;
  }
  get pendingHeartbeatRef() {
    return this.socket.pendingHeartbeatRef;
  }
  get reconnectTimer() {
    return this.socket.reconnectTimer;
  }
  get vsn() {
    return this.socket.vsn;
  }
  get encode() {
    return this.socket.encode;
  }
  get decode() {
    return this.socket.decode;
  }
  get reconnectAfterMs() {
    return this.socket.reconnectAfterMs;
  }
  get sendBuffer() {
    return this.socket.sendBuffer;
  }
  get stateChangeCallbacks() {
    return this.socket.stateChangeCallbacks;
  }
  connect() {
    this.socket.connect();
  }
  disconnect(e, i, s, o = 1e4) {
    return new Promise((n) => {
      setTimeout(() => n("timeout"), o), this.socket.disconnect(() => {
        e(), n("ok");
      }, i, s);
    });
  }
  push(e) {
    this.socket.push(e);
  }
  log(e, i, s) {
    this.socket.log(e, i, s);
  }
  hasLogger() {
    return this.socket.hasLogger();
  }
  makeRef() {
    return this.socket.makeRef();
  }
  onOpen(e) {
    this.socket.onOpen(e);
  }
  onClose(e) {
    this.socket.onClose(e);
  }
  onError(e) {
    this.socket.onError(e);
  }
  onMessage(e) {
    this.socket.onMessage(e);
  }
  isConnected() {
    return this.socket.isConnected();
  }
  isConnecting() {
    return this.socket.connectionState() == co.connecting;
  }
  isDisconnecting() {
    return this.socket.connectionState() == co.closing;
  }
  connectionState() {
    return this.socket.connectionState();
  }
  endPointURL() {
    return this.socket.endPointURL();
  }
  sendHeartbeat() {
    this.socket.sendHeartbeat();
  }
  getSocket() {
    return this.socket;
  }
}
const vn = { HEARTBEAT_INTERVAL: 25e3 }, T0 = [1e3, 2e3, 5e3, 1e4], z0 = 1e4;
function A0() {
  const t = /* @__PURE__ */ new Map();
  return { get length() {
    return t.size;
  }, clear() {
    t.clear();
  }, getItem(e) {
    return t.has(e) ? t.get(e) : null;
  }, key(e) {
    var i;
    return (i = Array.from(t.keys())[e]) !== null && i !== void 0 ? i : null;
  }, removeItem(e) {
    t.delete(e);
  }, setItem(e, i) {
    t.set(e, String(i));
  } };
}
function B0() {
  try {
    if (typeof globalThis < "u" && globalThis.sessionStorage) return globalThis.sessionStorage;
  } catch {
  }
  return A0();
}
const L0 = `
  addEventListener("message", (e) => {
    if (e.data.event === "start") {
      setInterval(() => postMessage({ event: "keepAlive" }), e.data.interval);
    }
  });`;
class j0 {
  get endPoint() {
    return this.socketAdapter.endPoint;
  }
  get timeout() {
    return this.socketAdapter.timeout;
  }
  get transport() {
    return this.socketAdapter.transport;
  }
  get heartbeatCallback() {
    return this.socketAdapter.heartbeatCallback;
  }
  get heartbeatIntervalMs() {
    return this.socketAdapter.heartbeatIntervalMs;
  }
  get heartbeatTimer() {
    return this.worker ? this._workerHeartbeatTimer : this.socketAdapter.heartbeatTimer;
  }
  get pendingHeartbeatRef() {
    return this.worker ? this._pendingWorkerHeartbeatRef : this.socketAdapter.pendingHeartbeatRef;
  }
  get reconnectTimer() {
    return this.socketAdapter.reconnectTimer;
  }
  get vsn() {
    return this.socketAdapter.vsn;
  }
  get encode() {
    return this.socketAdapter.encode;
  }
  get decode() {
    return this.socketAdapter.decode;
  }
  get reconnectAfterMs() {
    return this.socketAdapter.reconnectAfterMs;
  }
  get sendBuffer() {
    return this.socketAdapter.sendBuffer;
  }
  get stateChangeCallbacks() {
    return this.socketAdapter.stateChangeCallbacks;
  }
  constructor(e, i) {
    var s;
    if (this.channels = new Array(), this.accessTokenValue = null, this.accessToken = null, this.apiKey = null, this.httpEndpoint = "", this.headers = {}, this.params = {}, this.ref = 0, this.serializer = new _i(), this._manuallySetToken = !1, this._authPromise = null, this._authGeneration = 0, this._workerHeartbeatTimer = void 0, this._pendingWorkerHeartbeatRef = null, this._pendingDisconnectTimer = null, this._disconnectOnEmptyChannelsAfterMs = 0, this._resolveFetch = (n) => n ? (...a) => n(...a) : (...a) => fetch(...a), !(!((s = i?.params) === null || s === void 0) && s.apikey)) throw new Error("API key is required to connect to Realtime");
    this.apiKey = i.params.apikey;
    const o = this._initializeOptions(i);
    this.socketAdapter = new P0(e, o), this.httpEndpoint = pa(e), this.fetch = this._resolveFetch(i?.fetch);
  }
  connect() {
    if (!(this.isConnecting() || this.isDisconnecting() || this.isConnected())) {
      this.accessToken && !this._authPromise && this._setAuthSafely("connect"), this._setupConnectionHandlers();
      try {
        this.socketAdapter.connect();
      } catch (e) {
        const i = e.message;
        throw new Error(`WebSocket not available: ${i}`);
      }
      this._handleNodeJsRaceCondition();
    }
  }
  endpointURL() {
    return this.socketAdapter.endPointURL();
  }
  async disconnect(e, i) {
    return this._cancelPendingDisconnect(), this.isDisconnecting() ? "ok" : await this.socketAdapter.disconnect(() => {
      clearInterval(this._workerHeartbeatTimer), this._terminateWorker();
    }, e, i);
  }
  getChannels() {
    return this.channels;
  }
  async removeChannel(e) {
    const i = await e.unsubscribe();
    return i === "ok" && e.teardown(), i;
  }
  async removeAllChannels() {
    const e = this.channels.map(async (s) => {
      const o = await s.unsubscribe();
      return s.teardown(), o;
    }), i = await Promise.all(e);
    return await this.disconnect(), i;
  }
  log(e, i, s) {
    this.socketAdapter.log(e, i, s);
  }
  hasLogger() {
    return this.socketAdapter.hasLogger();
  }
  connectionState() {
    return this.socketAdapter.connectionState() || co.closed;
  }
  isConnected() {
    return this.socketAdapter.isConnected();
  }
  isConnecting() {
    return this.socketAdapter.isConnecting();
  }
  isDisconnecting() {
    return this.socketAdapter.isDisconnecting();
  }
  channel(e, i = { config: {} }) {
    const s = `realtime:${e}`, o = this.getChannels().find((n) => n.topic === s);
    if (o) return o;
    {
      const n = new xt(`realtime:${e}`, i, this);
      return this._cancelPendingDisconnect(), this.channels.push(n), n;
    }
  }
  push(e) {
    this.socketAdapter.push(e);
  }
  async setAuth(e = null) {
    const i = ++this._authGeneration, s = this._performAuth(e, i);
    i === this._authGeneration && (this._authPromise = s);
    try {
      await s;
    } finally {
      this._authPromise === s && (this._authPromise = null);
    }
  }
  _isManualToken() {
    return this._manuallySetToken;
  }
  async sendHeartbeat() {
    this.socketAdapter.sendHeartbeat();
  }
  onHeartbeat(e) {
    this.socketAdapter.heartbeatCallback = this._wrapHeartbeatCallback(e);
  }
  _makeRef() {
    return this.socketAdapter.makeRef();
  }
  _remove(e) {
    this.channels = this.channels.filter((i) => i.topic !== e.topic), this.channels.length === 0 && (this.log("transport", "no channels remaining, scheduling disconnect"), this._schedulePendingDisconnect());
  }
  _schedulePendingDisconnect() {
    if (this._cancelPendingDisconnect(), this._disconnectOnEmptyChannelsAfterMs === 0) {
      this.log("transport", "disconnecting immediately - no channels"), this.disconnect();
      return;
    }
    this._pendingDisconnectTimer = setTimeout(() => {
      this._pendingDisconnectTimer = null, this.channels.length === 0 && (this.log("transport", "deferred disconnect fired - no channels, disconnecting"), this.disconnect());
    }, this._disconnectOnEmptyChannelsAfterMs), this.log("transport", `deferred disconnect scheduled in ${this._disconnectOnEmptyChannelsAfterMs}ms`);
  }
  _cancelPendingDisconnect() {
    this._pendingDisconnectTimer !== null && (this.log("transport", "pending disconnect cancelled - channel activity detected"), clearTimeout(this._pendingDisconnectTimer), this._pendingDisconnectTimer = null);
  }
  async _performAuth(e, i) {
    let s, o = !1;
    if (e) s = e, o = !0;
    else if (this.accessToken) try {
      s = await this.accessToken();
    } catch (n) {
      this.log("error", "Error fetching access token from callback", n), s = this.accessTokenValue;
    }
    else s = this.accessTokenValue;
    i === this._authGeneration && (this.accessToken ? this._manuallySetToken = !1 : o && (this._manuallySetToken = !0), this.accessTokenValue != s && (this.accessTokenValue = s, this.channels.forEach((n) => {
      const a = { access_token: s, version: Jl };
      n.updateJoinPayload(a), n.joinedOnce && n.channelAdapter.isJoined() && n.channelAdapter.push(da.access_token, { access_token: s });
    })));
  }
  async _waitForAuthIfNeeded() {
    this._authPromise && await this._authPromise;
  }
  _setAuthSafely(e = "general") {
    this._isManualToken() || this.setAuth().catch((i) => {
      this.log("error", `Error setting auth in ${e}`, i);
    });
  }
  _setupConnectionHandlers() {
    this.socketAdapter.onOpen(() => {
      (this._authPromise || (this.accessToken && !this.accessTokenValue ? this.setAuth() : Promise.resolve())).catch((e) => {
        this.log("error", "error waiting for auth on connect", e);
      }), this.worker && !this.workerRef && this._startWorkerHeartbeat();
    }), this.socketAdapter.onClose(() => {
      this.worker && this.workerRef && this._terminateWorker();
    }), this.socketAdapter.onMessage((e) => {
      e.ref && e.ref === this._pendingWorkerHeartbeatRef && (this._pendingWorkerHeartbeatRef = null);
    });
  }
  _handleNodeJsRaceCondition() {
    this.socketAdapter.isConnected() && this.socketAdapter.getSocket().onConnOpen();
  }
  _wrapHeartbeatCallback(e) {
    return (i, s) => {
      i !== "disconnected" && (i == "sent" && this._setAuthSafely(), e && e(i, s));
    };
  }
  _startWorkerHeartbeat() {
    this.workerUrl ? this.log("worker", `starting worker for from ${this.workerUrl}`) : this.log("worker", "starting default worker");
    const e = this._workerObjectUrl(this.workerUrl);
    this.workerRef = new Worker(e), this.workerRef.onerror = (i) => {
      this.log("worker", "worker error", i.message), this._terminateWorker(), this.disconnect();
    }, this.workerRef.onmessage = (i) => {
      i.data.event === "keepAlive" && this.sendHeartbeat();
    }, this.workerRef.postMessage({ event: "start", interval: this.heartbeatIntervalMs });
  }
  _terminateWorker() {
    this.workerRef && (this.log("worker", "terminating worker"), this.workerRef.terminate(), this.workerRef = void 0);
  }
  _workerObjectUrl(e) {
    let i;
    if (e) i = e;
    else {
      const s = new Blob([L0], { type: "application/javascript" });
      i = URL.createObjectURL(s);
    }
    return i;
  }
  _initializeOptions(e) {
    var i, s, o, n, a, r, l, h, u, m, f, w;
    this.worker = (i = e?.worker) !== null && i !== void 0 ? i : !1, this.accessToken = (s = e?.accessToken) !== null && s !== void 0 ? s : null;
    const y = {};
    y.timeout = (o = e?.timeout) !== null && o !== void 0 ? o : Yl, y.heartbeatIntervalMs = (n = e?.heartbeatIntervalMs) !== null && n !== void 0 ? n : vn.HEARTBEAT_INTERVAL, this._disconnectOnEmptyChannelsAfterMs = (a = e?.disconnectOnEmptyChannelsAfterMs) !== null && a !== void 0 ? a : 2 * ((r = e?.heartbeatIntervalMs) !== null && r !== void 0 ? r : vn.HEARTBEAT_INTERVAL), y.transport = (l = e?.transport) !== null && l !== void 0 ? l : Wl.getWebSocketConstructor(), y.params = e?.params, y.logger = e?.logger, y.heartbeatCallback = this._wrapHeartbeatCallback(e?.heartbeatCallback), y.sessionStorage = (h = e?.sessionStorage) !== null && h !== void 0 ? h : B0(), y.reconnectAfterMs = (u = e?.reconnectAfterMs) !== null && u !== void 0 ? u : ((g) => T0[g - 1] || z0);
    let x, v;
    const p = (m = e?.vsn) !== null && m !== void 0 ? m : Zl;
    switch (p) {
      case ca:
        x = (g, P) => P(JSON.stringify(g)), v = (g, P) => P(JSON.parse(g));
        break;
      case ha:
        x = this.serializer.encode.bind(this.serializer), v = this.serializer.decode.bind(this.serializer);
        break;
      default:
        throw new Error(`Unsupported serializer version: ${p}`);
    }
    if (y.vsn = p, y.encode = (f = e?.encode) !== null && f !== void 0 ? f : x, y.decode = (w = e?.decode) !== null && w !== void 0 ? w : v, y.beforeReconnect = this._reconnectAuth.bind(this), (e?.logLevel || e?.log_level) && (this.logLevel = e.logLevel || e.log_level, y.params = Object.assign(Object.assign({}, y.params), { log_level: this.logLevel })), this.worker) {
      if (typeof window < "u" && !window.Worker) throw new Error("Web Worker is not supported");
      this.workerUrl = e?.workerUrl, y.autoSendHeartbeat = !this.worker;
    }
    return y;
  }
  async _reconnectAuth() {
    await this._waitForAuthIfNeeded(), this.isConnected() || this.connect();
  }
}
const fa = "https://tbykywgiestcqluotoes.supabase.co", va = "sb_publishable_ODGRUABSXt3ICc5Jmp4AyA_u_s2sp7v", R0 = ["Aimbot", "Wallhack", "Fly", "Speed hack", "Other"], F0 = () => [c("Aimbot"), c("Wallhack"), c("Fly"), c("Speed hack"), c("Other")];
async function q0(t, e, i) {
  try {
    const s = await fetch(fa + "/rest/v1/player_reports", { method: "POST", headers: { apikey: va, "content-type": "application/json" }, body: JSON.stringify({ reporter: t, reported: e, reason: i }) });
    return s.ok ? c("Report sent") : s.status === 409 ? c("Already reported") : c("Report failed");
  } catch {
    return c("Unable to send report");
  }
}
function gn(t) {
  return t && [t.x, t.y, t.z, t.yaw, t.pitch, t.shot, t.hp, t.life].every((e) => Number.isFinite(e) && Math.abs(e) < 1e5) && t.kit && (t.wearingArmor === void 0 || typeof t.wearingArmor == "boolean") && (t.armor === void 0 || Number.isFinite(t.armor) && t.armor >= 0 && t.armor <= 50) && (t.outfit === void 0 || Tn(t.outfit)) && Number.isInteger(t.kit.gun) && !!ae[t.kit.gun] && (t.kit.skin === void 0 || Number.isInteger(t.kit.skin) && !!K[t.kit.skin]) && (t.kit.mod === void 0 || Number.isInteger(t.kit.mod) && !!Yt[t.kit.mod]) && (t.crouch === void 0 || Number.isFinite(t.crouch) && t.crouch >= 0 && t.crouch <= 1) && [1, 2, 5, 8].includes(t.kit.scope) && (t.kit.material === void 0 || Number.isInteger(t.kit.material) && !!at[t.kit.material]) && typeof t.kit.carbon == "boolean" && (t.kit.laser === void 0 || typeof t.kit.laser == "boolean") && typeof t.stow == "boolean" && (t.air === void 0 || typeof t.air == "boolean");
}
const I0 = () => Array.from(crypto.getRandomValues(new Uint8Array(8)), (t) => "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"[t % 32]).join("");
function _0(t) {
  return /^(DM-)?[A-HJ-NP-Z2-9]{8}$/.test(t);
}
class N0 {
  id = crypto.randomUUID();
  code;
  host;
  client = new j0(fa.replace("https", "wss") + "/realtime/v1", { params: { apikey: va } });
  channel;
  peer = "";
  snapshot;
  clock = 0;
  lastKill = -1;
  hitLife = -1;
  last = 0;
  lastSent = 0;
  lastStowed = !1;
  connected = !1;
  opened = 0;
  closed = !1;
  onHit = (e, i, s, o, n) => {
  };
  onKill = () => {
  };
  onError = (e) => {
  };
  onReady = () => {
  };
  onPeerChange = (e) => {
  };
  match;
  seen = /* @__PURE__ */ new Map();
  seq = 0;
  pending = [];
  fallDamage = 0;
  lastLife = 0;
  nextPose = 0;
  constructor(e, i = "duel") {
    this.host = !e, this.code = e || (i === "deathmatch" ? "DM-" : "") + I0(), this.code.startsWith("DM-") && (this.match = new qa(), this.host && this.match.join(this.id)), this.channel = this.client.channel((this.match ? "ffa-v1-" : "duel-") + this.code);
  }
  connect() {
    this.clock = window.setInterval(() => this.tick(), 700), this.opened = Date.now(), this.channel.on("broadcast", { event: "game" }, ({ payload: e }) => {
      if (!(!e || typeof e.from != "string" || !Ia.test(e.from) || e.from === this.id || this.closed) && !(e.to && e.to !== this.id)) {
        if (this.match) return this.receiveGroup(this.match, e);
        if (e.type === "hello" && this.host) {
          if (this.peer && this.peer !== e.from) {
            this.send("full", {}, e.from);
            return;
          }
          const i = !this.peer;
          this.peer = e.from, this.last = Date.now(), this.send("welcome"), i && this.onPeerChange(!0);
        }
        if (!this.host && !this.peer) {
          if (e.type === "full") return this.fail(c("Room is full"));
          e.type === "welcome" && (this.peer = e.from, this.last = Date.now(), this.onReady());
        }
        e.from === this.peer && (this.last = Date.now(), e.type === "leave" && this.dropped(), e.type === "state" && gn(e.state) && (this.snapshot = e.state), e.type === "hit" && this.snapshot && this.onHit(e.head === !0, e.life, e.hits ?? 1, e.heads ?? +(e.head === !0), e.heavy === !0), e.type === "kill" && e.life === this.hitLife && e.life > this.lastKill && (this.lastKill = e.life, this.onKill()));
      }
    }).subscribe((e) => {
      this.closed || (e === "SUBSCRIBED" && !this.connected ? (this.connected = !0, this.opened = Date.now(), this.host ? this.onReady() : this.send("hello")) : ["CHANNEL_ERROR", "TIMED_OUT", "CLOSED"].includes(e) && this.fail(c("Connection lost. Try again.")));
    });
  }
  receiveGroup(e, i) {
    const s = Date.now();
    if (this.host && i.type === "hello") {
      if (!e.join(i.from)) return this.send("full", {}, i.from);
      this.seen.set(i.from, s), this.send("board", { board: e.board() }), this.onPeerChange(!0);
      return;
    }
    if (!this.host && !this.peer && i.type === "full") return this.fail(c("Room is full"));
    if (!this.host && i.board && (!this.peer || i.from === this.peer)) {
      const o = e.players.length;
      if (e.accept(i.board, i.from, this.id)) {
        const n = !this.peer;
        this.last = s, this.peer = i.from, n ? this.onReady() : o !== e.players.length && this.onPeerChange(!0);
      }
    }
    e.player(i.from) && (this.host && this.seen.set(i.from, s), i.type === "leave" ? this.host ? this.removePlayer(i.from) : i.from === this.peer && this.fail(c("Room closed by host")) : i.type === "state" && gn(i.state) && e.update(i.from, i, s) && this.send("board", { board: e.board() }));
  }
  removePlayer(e) {
    const i = this.match;
    this.seen.delete(e), !i.winner && (i.drop(e), this.send("board", { board: i.board() }), this.onPeerChange(this.seen.size > 0));
  }
  tick() {
    if (!this.connected) Date.now() - this.opened > 12e3 && this.fail(c("No connection to the game server"));
    else if (!this.host && !this.peer) Date.now() - this.opened > 4800 ? this.fail(c("Room not found. Check the code.")) : this.send("hello");
    else if (this.host && this.match) {
      const e = Date.now();
      for (const [i, s] of this.seen) e - s > 9500 && this.removePlayer(i);
      this.seen.size && e - this.lastSent > 500 && (this.match.advance(e), this.send("board", { board: this.match.board() }));
    } else this.peer && (Date.now() - this.last > 9500 ? this.dropped() : Date.now() - this.lastSent > 500 && this.send("ping"));
  }
  dropped() {
    this.lastKill = this.hitLife = -1, this.peer = "", this.snapshot = void 0, this.host ? this.onPeerChange(!1) : this.fail(c("Room closed by host"));
  }
  fail(e) {
    this.close(), this.onError(e);
  }
  send(e, i = {}, s = this.match ? "" : this.peer) {
    !this.connected || this.closed || this.channel.send({ type: "broadcast", event: "game", payload: { type: e, from: this.id, to: s, ...i } });
  }
  strike(e) {
    this.match && this.pending.length < 16 && this.pending.push(e);
  }
  fall(e) {
    this.fallDamage += e;
  }
  publishGroup(e, i) {
    if (e.winner) return;
    const s = Date.now(), o = [0, 250, 83, 135, 240][e.players.length], n = this.pending.length ? o * 0.6 : 0;
    if (this.lastLife === i.life && s + n < this.nextPose && !this.fallDamage) return;
    this.nextPose = Math.max(s, this.nextPose) + o, this.lastLife = i.life, this.lastSent = s;
    const a = { seq: ++this.seq, state: i, strikes: this.pending, fall: this.fallDamage };
    this.pending = [], this.fallDamage = 0, this.host && (e.update(this.id, a, s), e.advance(s)), e.players.length > 1 && this.send("state", { ...a, board: this.host ? e.board() : void 0 });
  }
  publish(e) {
    if (this.match) return this.publishGroup(this.match, e);
    !this.peer || Date.now() - this.lastSent < 83 && e.stow === this.lastStowed || (this.lastStowed = e.stow, this.lastSent = Date.now(), this.send("state", { state: { ...e, kit: { ...e.kit, sights: void 0 } } }));
  }
  hit(e, i, s = 1, o = Number(e), n = !1) {
    this.hitLife = i, this.send("hit", { head: e, life: i, hits: s, heads: o, heavy: n });
  }
  killed(e) {
    this.send("kill", { life: e });
  }
  close() {
    this.closed || ((this.peer || this.seen.size) && this.send("leave"), this.closed = !0, clearInterval(this.clock), this.client.removeChannel(this.channel).finally(() => this.client.disconnect()));
  }
}
const Hs = [{ id: "fire", label: c("Fire"), title: c("Fire"), mouse: 0, look: !0 }, { id: "jump", label: c("Jump"), title: c("Jump, climb and swim up"), code: "Space" }, { id: "aim", label: c("Aim"), title: c("Aim"), mouse: 2, latch: !0, look: !0 }, { id: "fire2", label: c("Fire"), title: c("Fire"), mouse: 0, look: !0 }, { id: "crouch", label: c("Duck"), title: c("Crouch, slide and dive"), code: "KeyC" }, { id: "grab", label: "E", title: c("Pull up on a high bar"), code: "KeyE" }, { id: "reload", label: "R", title: c("Reload"), code: "KeyR" }, { id: "sprint", label: c("Sprint"), title: c("Sprint"), code: "ShiftLeft", toggle: !0 }, { id: "checkpoint", label: "T", title: c("Back to checkpoint"), code: "KeyT" }, { id: "map", label: c("Map"), title: c("Map"), code: "KeyM" }, { id: "menu", label: "☰", title: c("Menu"), code: "Escape" }], G0 = [[c("Move"), c("Left thumb stick")], [c("Look"), c("Drag on the right half")], [c("Fire"), c("Hold Fire and drag it to turn while shooting. The left Fire button frees your right thumb.")], [c("Aim"), c("Hold Aim and drag it to turn, or tap it to keep aiming") + " · KNIFES: heavy attack"], [c("Jump, climb, swim up"), c("Jump · hold at a wall")], [c("Crouch, slide, dive"), c("Duck")], [c("Sprint"), c("Sprint · tap to toggle")], [c("Pull up on a high bar"), c("Hold E")], [c("Reload"), "R"], [c("Checkpoint"), "T"], [c("Map"), c("Map")], [c("Menu"), "☰"]], O0 = () => na(), V0 = 0.3, ts = 0.383;
function H0(t, e) {
  const i = Math.hypot(t, e);
  if (i < V0) return [];
  const s = t / i, o = e / i, n = [];
  return o < -ts && n.push("KeyW"), o > ts && n.push("KeyS"), s < -ts && n.push("KeyA"), s > ts && n.push("KeyD"), n;
}
const bn = 1.9, Mi = 56, U0 = 250, W0 = 12;
function X0(t, e) {
  const i = document.createElement("div");
  i.id = "touch", i.innerHTML = '<div class="stick"><i></i></div>' + Hs.map((p) => `<div class="touchKey ${p.id}" data-touch="${p.id}" role="button" aria-label="${p.title}">${p.label}</div>`).join(""), t.append(i), document.documentElement.classList.add("touch");
  const s = i.querySelector(".stick"), o = s.firstElementChild, n = /* @__PURE__ */ new Map(), a = /* @__PURE__ */ new Set();
  let r = [];
  const l = /* @__PURE__ */ new Map(), h = (p, g) => {
    p.code && e.key(p.code, g), p.mouse !== void 0 && e.button(p.mouse, g);
  }, u = (p, g) => {
    const P = p.code ?? "mouse" + p.mouse, A = l.get(P) ?? { control: p, count: 0 }, S = A.count;
    A.count = Math.max(0, S + (g ? 1 : -1)), l.set(P, A), !S && A.count && h(p, !0), S && !A.count && h(p, !1);
  }, m = (p, g) => {
    g ? a.add(p.id) : a.delete(p.id), i.querySelector(`[data-touch="${p.id}"]`)?.classList.toggle("on", g);
  }, f = (p) => {
    for (const g of r) p.includes(g) || e.key(g, !1);
    for (const g of p) r.includes(g) || e.key(g, !0);
    r = p;
  }, w = (p, g, P = 0, A = 0) => {
    s.classList.add("live"), s.style.left = p + "px", s.style.top = g + "px", o.style.transform = `translate(${P}px, ${A}px)`;
  }, y = () => {
    s.classList.remove("live"), s.style.left = s.style.top = o.style.transform = "";
  }, x = () => {
    for (const [p, g] of n) g.kind === "control" && g.element.classList.remove("down"), i.hasPointerCapture(p) && i.releasePointerCapture(p);
    n.clear(), f([]);
    for (const p of l.values()) p.count && h(p.control, !1);
    l.clear();
    for (const p of [...a]) m(Hs.find((g) => g.id === p), !1);
    y();
  };
  i.addEventListener("pointerdown", (p) => {
    if (e.gesture(), p.preventDefault(), !e.enabled()) return x();
    try {
      i.setPointerCapture(p.pointerId);
    } catch {
    }
    const g = p.target.closest("[data-touch]"), P = g && Hs.find((A) => A.id === g.dataset.touch);
    if (g && P) {
      if (n.set(p.pointerId, { kind: "control", control: P, element: g, x: p.clientX, y: p.clientY, start: performance.now(), travel: 0, latched: a.has(P.id) }), g.classList.add("down"), !P.toggle) return u(P, !0);
      const A = !a.has(P.id);
      return m(P, A), u(P, A);
    }
    p.clientX < innerWidth * 0.45 && ![...n.values()].some((A) => A.kind === "stick") ? (n.set(p.pointerId, { kind: "stick", x: p.clientX, y: p.clientY }), w(p.clientX, p.clientY)) : n.set(p.pointerId, { kind: "look", x: p.clientX, y: p.clientY });
  }), i.addEventListener("pointermove", (p) => {
    const g = n.get(p.pointerId);
    if (g) {
      if (p.preventDefault(), !e.enabled()) return x();
      if (g.kind === "stick") {
        let P = p.clientX - g.x, A = p.clientY - g.y;
        const S = Math.hypot(P, A);
        S > Mi && (P *= Mi / S, A *= Mi / S), w(g.x, g.y, P, A), f(H0(P / Mi, A / Mi));
        return;
      }
      if (g.kind === "control") {
        if (!g.control.look) return;
        g.travel += Math.hypot(p.clientX - g.x, p.clientY - g.y);
      }
      e.look((p.clientX - g.x) * bn, (p.clientY - g.y) * bn), g.x = p.clientX, g.y = p.clientY;
    }
  });
  const v = (p) => {
    const g = n.get(p.pointerId);
    if (!g || (n.delete(p.pointerId), g.kind === "stick" && (f([]), y()), g.kind !== "control")) return;
    const P = g.control;
    if (g.element.classList.remove("down"), P.toggle) return;
    const A = p.type === "pointerup" && performance.now() - g.start < U0 && g.travel < W0;
    if (P.latch && A && !e.blade?.()) if (g.latched) m(P, !1), u(P, !1);
    else return m(P, !0);
    u(P, !1);
  };
  return i.addEventListener("pointerup", v), i.addEventListener("pointercancel", v), i.addEventListener("lostpointercapture", v), i.addEventListener("contextmenu", (p) => p.preventDefault()), { reset: x };
}
const V = (t) => document.getElementById(t);
V("app").innerHTML = _a;
const Do = V("overlay"), de = V("panel");
let B, $o, We, te = "", qt = "";
const Te = { autoFire: !1, ...Ke("options", { volume: 55, mute: !1, fov: 82, sensitivity: 1, name: "Runner_01" }) }, _t = O0(), Oe = { ...Zt, ...Ke("graphics", _t ? _l : Zt) };
let oe = Ke("selected", 0), ks = Ke("elims", 0), Se = ur(Ke("xp", null), ks);
Ze("xp", Se);
const ga = () => mt - Fi(Se);
function ba(t, e = !1) {
  const i = Ie(Se);
  Se += t, Ze("xp", Se);
  const s = Ie(Se), o = e ? tr(Q, s) : ir(Q, s);
  if (mi(), Ps(), s > i + 1) st("Level " + s + " · +" + o + " coins · Battle Pass updated");
  else if (o) {
    const n = [...K.filter((a) => a.level > 1 && a.level + Q.start - 1 === s), ...Fe.filter((a) => a.level === s), ...ae.filter((a, r) => !zi.has(r) && qe[r] === s), ...Yt.filter((a) => a.level === s)].map((a) => a.name);
    for (const a of Rn) St[a] === s && n.push(a === 8 ? c("8× optic") : a + "× optic");
    for (const a of at) a.level === s && n.push(a.name);
    s === Vt && n.push(c("Laser · Loadout")), st("Level " + s + " · +" + o + " coins" + (n.length ? " · " + c("Unlocked {items}", { items: n.join(" / ") }) : ""));
  }
  return o;
}
let Ye = Ke("outfit", 0), Ni;
const tt = (t) => "#" + t.toString(16).padStart(6, "0"), Us = Ke("challengeTimes", []), zt = Ut.map((t, e) => Number.isFinite(Us[e]) && Us[e] > 0 ? Us[e] : 0), Q = Na(Ke("inventory", {}), Ie(Se)), $s = (t) => Tn(t, Ie(Se), Q.suits);
$s(Ye) || (Ye = 0);
let si = Ye;
function mi() {
  Ze("inventory", Q), V("coins").textContent = String(Q.coins);
}
mi();
const nt = (t) => Ua(Q, t, qe), fi = Ga(Ke("slots", [])), ya = (t) => fi.includes(t) ? "<kbd>" + (fi.indexOf(t) + 1) % 10 + "</kbd>" : "", J0 = Ke("kits", []), xe = ae.map((t, e) => Oa(e, J0[e], Ie(Se)));
for (const t of xe) ji(Q, t.skin ?? 0) || (t.skin = 0);
nt(oe) || (oe = 0);
const yn = "/runner.png";
V("poster").src = yn, document.querySelector(".avatar").style.backgroundImage = 'url("' + yn + '")';
let xn = 0, rs = "";
function st(t) {
  V("toast").textContent = t, V("toast").hidden = !1, clearTimeout(xn), xn = window.setTimeout(() => V("toast").hidden = !0, 2600);
}
function Ps() {
  V("avatarName").textContent = Te.name + "  ·  LV " + Ie(Se), V("name").textContent = Te.name, V("level").textContent = "LVL " + String(Ie(Se)).padStart(2, "0"), document.querySelector('[data-action="audio"]').innerHTML = me(Te.mute ? "mute" : "audio");
}
function Po() {
  return Te.mute ? 0 : Te.volume / 100;
}
function Gi() {
  B && (B.fov = Te.fov, B.sensitivity = Te.sensitivity, B.autoFire = _t && Te.autoFire), Ze("options", Te), Ps(), Co(Po());
}
let Re = !0;
function Ts() {
  V("equipped").textContent = ae[oe].name, V("kitType").textContent = ae[oe].type;
  try {
    V("gun").src = Lt(xe[oe]);
  } catch {
    Re = !1, V("gun").hidden = !0;
  }
  if (Re && !B?.active) try {
    B ??= new ra(), B.showLobby(xe[oe], Ye, Q.armor);
  } catch (t) {
    console.error(t), V("poster").hidden = !1;
  }
}
function Qe(t) {
  if (!nt(t)) {
    st(jn(Q, t, qe));
    return;
  }
  oe = t, Ze("kits", xe), Ze("selected", oe), B?.active && (!B.room || B.dead) && B.equip(xe[oe]), Ts();
}
let Ti = !1;
function ls() {
  _t || document.pointerLockElement || !B?.active || B.dead || te || (Ti = !0, V("focus").hidden = !0, B.hint(B.walk ? c("Drag with the left mouse button   ·   Hold it at the edge to keep turning") : c("Mouse unlocked   ·   Arrow keys to turn   ·   Left Alt to retry")));
}
function vi() {
  if (!(!B?.active || B.dead || B.paused || document.pointerLockElement) && !_t) {
    V("focus").hidden = !!B.walk, Ti = !1;
    try {
      if (B.canvas.focus({ preventScroll: !0 }), !B.canvas.requestPointerLock) return ls();
      B.canvas.requestPointerLock()?.catch(ls);
    } catch {
      ls();
    }
  }
}
function De(t, e, i) {
  te !== t && (qt = te === "pause" || te === "room" ? te : ""), te = t, de.className = t, B?.active && !B.dead && (B.paused = !0, B.clearInput()), $o?.reset(), document.pointerLockElement && document.exitPointerLock(), Do.hidden = !1, de.innerHTML = `<div class="panelHead"><h2 id="modalName">${e}</h2>${U("close", me("close"), "tool", c("Close"))}</div>` + i, de.scrollTop = 0, de.querySelector("button")?.focus({ preventScroll: !0 });
}
function To() {
  We?.close(), We = void 0;
}
let mo;
function Z0() {
  if (!Re) return Ms();
  B?.active && As(), De("editor", "Mod IO  /  " + c("Map editor"), ""), mo = Qr(de, (t) => Pt(void 0, t));
}
function gi() {
  mo?.(), mo = void 0, To(), te = qt = "", Do.hidden = !0, de.replaceChildren();
}
let fo = !1, xa = "", zs = 0, zo = !1;
function ci(t = 0, e = !1) {
  Si[t] && (te !== "guide" && (fo = te === "options", xa = qt), zs = t, zo = e, De("guide", "Parkour & Fight", Hr(t, e, fo)), de.querySelector(".solid")?.focus({ preventScroll: !0 }));
}
function jt() {
  if (te === "guide") return ci(zs, !zo);
  if (te === "finished") {
    As();
    return;
  }
  te === "options" && B?.resize(Oe), te === "pause" || !qt ? (gi(), B?.active && !B.dead && (B.paused = !1, vi())) : qt === "pause" ? cs() : qt === "room" && Ao();
}
let wa = !1;
function As() {
  if (wa) return location.reload();
  B?.active && (B.stop(), V("game").hidden = !0, V("home").hidden = !1, V("dead").hidden = !0, document.pointerLockElement && document.exitPointerLock(), Ps(), Ts()), gi();
}
function Y0() {
  if (_t) return De("controls", c("Controls"), `<div class="bindings">${G0.map(([t, e]) => `<div>${t}<kbd>${e}</kbd></div>`).join("")}</div>
      <p>${c("Hold Jump against a wall to climb, tap it again to kick away. Turn on Sprint to run. Settings has graphics quality and look sensitivity.")}</p>`);
  if (B?.active && B.walk) {
    const t = !!B.map?.water, e = [[c("Move"), "W A S D"], [c("Look"), c("Mouse or arrow keys")], [c("Lock cursor"), c("Left Alt")], [c("Sprint"), "Shift"], [c("Jump"), c("Space")], [c("Vault and climb"), c("W + Space")], [c("Pull up on a high bar"), c("Hold E")], [c("Jump off the bar"), c("Space")], [c("Fire and aim"), c("Left / right click")], [c("Holster or draw weapon"), "G / H"], [c("Reload"), "R"], [c("Loadout"), c("B or 1–9, 0")], [c("Bots return fire"), "F"], [c("Crouch and slide"), c("C or Ctrl")], ...t ? [[c("Dive"), "C"], [c("Swim up"), c("Space")]] : [], [t ? c("Lookout at the Hučák bridge") : c("Back to start"), "T"], [c("Map and travel"), "M"], [c("Pause and choose a playground"), "Esc"]];
    return De("controls", c("Controls"), `<div class="bindings">${e.map(([i, s]) => `<div>${i}<kbd>${s}</kbd></div>`).join("")}</div>
      <p>${c("At a high bar, hold E to pull up and let go to drop down. When the cursor is visible, click to fire and drag to look around. At the edge of the screen the view keeps turning.")}</p>`);
  }
  De("controls", c("Controls"), `<div class="bindings">${Ya.map(([t, e]) => `<div>${t}<kbd>${e}</kbd></div>`).join("")}</div>
    <p>${c("Hold W + Space against a wall to climb. Stay close to pull over the edge or tap Space again to kick away. Use the striped pads to launch.")}</p>
    <p>${c("You can fire in midair. The circle shows shot spread. Aim to tighten it or land for full accuracy.")}</p>
    <p>${c("Use C if Ctrl conflicts with a browser shortcut. Tap Ctrl while sprinting to slide. Tap it in the last 0.35 seconds of a fall to roll. Hold Ctrl to crouch. Turn around at spawn for the shooting range.")}</p>
    <p>${c("Practice rings start a timed lap. In Parkour Challenge, land on each numbered platform in order. Press M for your map and T to return to the last checkpoint.")}</p>`);
}
function ka() {
  const { w: t, h: e } = ro(Oe, innerWidth, innerHeight, ao());
  V("pixels").textContent = t + " × " + e + " px", V("scale-out").textContent = Oe.pixelScale + "%", Ze("graphics", Oe);
}
function wn() {
  De("options", c("Settings"), `
    <div class="settingGrid"><div>
    <label>${c("Language")}${us() === "en" ? "" : " / Language"}<select id="language">${Ka.map((t) => `<option value="${t.code}" ${t.code === us() ? "selected" : ""}>${t.name}</option>`).join("")}</select></label>
    ${[["volume", c("Volume"), 0, 100, 1], ["sensitivity", _t ? c("Look sensitivity") : c("Mouse sensitivity"), 0.2, 3, 0.1], ["fov", c("Field of view"), 65, 105, 1]].map(([t, e, i, s, o]) => `<label class="slider">${e}<output id="${t}-out">${Te[t]}</output>
      <input type="range" min="${i}" max="${s}" step="${o}" data-slider="${t}" value="${Te[t]}"></label>`).join("")}
    <label class="toggle">${c("Motion blur")} <input type="checkbox" id="blur" ${Oe.blur ? "checked" : ""}></label>
    <label class="toggle">${c("Show FPS")} <input type="checkbox" id="showFps" ${Oe.fps ? "checked" : ""}></label>
    ${_t ? `<label class="toggle" title="${c("Shoots by itself while the crosshair is on a bot or an opponent")}">${c("Auto fire")} <input type="checkbox" id="autoFire" ${Te.autoFire ? "checked" : ""}></label>` : ""}
    ${U("tutorial", me("keys") + c("Tutorial") + me("arrow"), "row guideLink")}
    </div><div>
    <label>${c("Graphics quality")}<select id="quality">${Nl.map((t, e) => `<option value="${e}" ${Oe.quality === e ? "selected" : ""}>${t}</option>`).join("")}</select></label>
    <label>${c("Resolution")}<select id="resolution">${Gl.map((t) => `<option value="${t}" ${Oe.resolution === t ? "selected" : ""}>${t ? Math.round(t * innerWidth / innerHeight) + " × " + t : c("Native")}</option>`).join("")}</select></label>
    <label class="slider">${c("Pixel scale")}<output id="scale-out"></output><input type="range" min="50" max="150" step="5" id="scale" value="${Oe.pixelScale}"></label>
    <label>${c("Render size")}<output id="pixels"></output></label>
    <p>${c("Cinematic adds high-resolution reflections, shadows and extra lighting. Lower pixel scale for more FPS.")}</p>
    </div></div>
    ${U("close", c("Done"), "solid")}`), ka();
}
function vo(t) {
  si = t, Ni?.wear(t);
  const e = Fe[t];
  V("suit-name").textContent = e.name;
  const i = $s(t);
  V("suit-info").textContent = t === Ye ? c("Equipped") : i ? c("Owned") : e.price ? c("{n} coins", { n: e.price }) : c("Level {level}", { level: e.level }), V("suitPerk").textContent = Ln(t);
  const s = V("saveSuit");
  s.textContent = i ? t === Ye ? c("Save") : c("Equip & save") : e.price ? c("Buy & equip · {n} coins", { n: e.price }) : c("Unlocks at level {level}", { level: e.level }), s.disabled = !i && !e.price, V("gearNotice").textContent = "", de.querySelectorAll(".swatches button").forEach((o) => o.setAttribute("aria-pressed", String(o.getAttribute("data-action") === "wear-" + t)));
}
function Ma() {
  Ni?.armor(Q.armor), B && (B.hasArmor = Q.armor), V("armorDemo").hidden = Q.armor, V("armorPurchase").innerHTML = me("shield") + "<span>" + c("Armor") + " <em>" + c("+50 protection each spawn") + "</em></span><b>" + (Q.armor ? c("Equipped") : c("Buy · {price} C", { price: Bn })) + "</b>", V("armorPurchase").classList.toggle("owned", Q.armor), V("gearCoins").textContent = c("{n} coins", { n: Q.coins });
}
function kn() {
  const t = (e) => {
    const i = Fe[e];
    return `<button data-action="wear-${e}" title="${i.name} · ${i.price ? c("{n} coins", { n: i.price }) : c("Level {level}", { level: i.level })}" aria-label="${i.name}" style="--cloth:${tt(i.cloth)};--plate:${tt(i.plate)};--trim:${tt(i.tape)}">${i.price ? "<span>" + i.name + "</span>" : ""}${$s(e) ? "" : me("lock")}</button>`;
  };
  De("profileBox", c("Custom Avatar"), `
    <div class="profileBody"><div class="inspection"><div id="previewBody"></div>
      <button id="armorDemo" data-action="preview-armor" aria-pressed="false">${me("shield")} ${c("Preview armor")}</button>
      ${U("focus-suit", c("Close-up"), "detailBtn")}<small>${c("Drag to rotate")}</small>
    </div><div class="locker"><div class="accountRow"><label>${c("Callsign")}<input type="text" maxlength="16" id="callsign" autocomplete="off"></label><span id="gearCoins" class="balance"></span></div>
    <p>${c("Level {level}", { level: Ie(Se) })} &nbsp; / &nbsp; ${c("{n} eliminations", { n: ks })} &nbsp; / &nbsp; ${c("{n} XP until next level", { n: ga() })}</p>
    <button class="row" id="armorPurchase" data-action="buy-armor"></button>
    <div class="suit-head"><strong id="suit-name"></strong><small id="suit-info"></small></div>
    <p id="suitPerk"></p>
    <div class="swatches">${Fe.map((e, i) => e.price ? "" : t(i)).join("")}</div>
    <label>${c("Avatar shop")}</label><div class="swatches specials">${Fe.map((e, i) => e.price ? t(i) : "").join("")}</div>
    <p id="gearNotice" role="status"></p><button class="solid" data-action="save-name" id="saveSuit"></button>
    </div></div>`), Re && ia(de), Ni = Re ? bl(V("previewBody"), xe[oe], Ye) : void 0, Ma(), vo(Ye), V("callsign").value = Te.name;
}
function go(t) {
  if (!Re) return;
  const e = de.querySelector(".previewArt"), i = document.createElement("button");
  i.className = "detailBtn", Fr(e, t), i.textContent = c("Inspect 3D"), i.onclick = () => el(de, t), e.append(i);
}
const Oi = (t) => jn(Q, t, qe);
function K0(t) {
  const e = ae[t], i = nt(t), s = ya(t), o = "<small>" + e.type + "</small><b>" + e.name + "</b>", n = "<em>" + Oi(t) + "</em>";
  return i ? U("gun-" + t, s + o + n, oe === t ? "chosen" : "") : U("inspect-locked-" + t, me("lock") + o + n, "locked" + (Xt === t ? " chosen" : ""));
}
let Xt = -1, ut = -1;
function Je() {
  te !== "loadout" && (ut = -1, Xt = -1);
  const t = de.querySelector(".weapons")?.scrollTop ?? 0;
  if (B?.active && B.room && !B.dead) return;
  const e = Xt >= 0 ? Xt : oe, i = xe[e], s = i.skin ?? 0, o = !nt(e), n = Ge(e), a = Bi(i, Ye), r = Ie(Se);
  De("loadout", c("Loadout"), `
    <div class="choice groups">${[c("All"), ...Ja].map((u, m) => U("family-" + m, u, ut === m - 1 ? "chosen" : "")).join("")}</div>
    <div class="armory">
      <div class="weapons">${Ri.filter((u) => ut === -1 || pt[u] === ut).map(K0).join("")}</div>
      <div class="preview">
        <div class="previewArt"><small>${a.name} · ${a.burst > 1 ? c("{n} round burst", { n: a.burst }) : a.type}</small><img src="${Re ? Lt(i) : ""}" alt="${a.name}"><b>${a.mass.toFixed(2)} kg</b></div>
        ${o ? `<p class="lockedHint">${Oi(e)}</p>` : `<button class="finishTrigger" data-action="finishes" aria-label="Select skin">${Xn(s)}<em>${s ? Ai(s) : "Select skin"}</em>${me("arrow")}</button>
        <div class="binding"><label>Quick key</label>${Ir(fi, e)}</div>`}
        <fieldset class="tuning" ${n ? "hidden" : ""} ${o ? "disabled" : ""}>
        <div class="materialTitle"><label>${c("Frame material")}</label><small>${Xs(Rt(i))}</small></div>
        <div class="choice frames">${at.map((u, m) => `<button ${r < u.level ? "disabled data-preview" : "data-action"}="frame-${m}" aria-pressed="${Rt(i) === m}" class="${Rt(i) === m ? "chosen" : ""}" style="--metal:${tt(u.tint)}" title="${Xs(m)}"><i></i><span>${u.name}${r < u.level ? " · LV " + u.level : ""}</span></button>`).join("")}</div>
        <div class="opticRow"><label>${c("Optic")}</label><div class="choice">${Rn.map((u) => An(u, r) ? U("zoom-" + u, u + "×", i.scope === u ? "chosen" : "") : '<button data-preview="zoom-' + u + '" disabled>' + u + "× · LV " + St[u] + "</button>").join("")}</div>
        </div>${gr(i, Se)}
        <label>${c("Attachment · Level {level}", { level: r })}</label>
        <div class="choice upgrades">${Yt.map((u, m) => u.level > r ? `<button disabled data-preview="mod-${m}">${u.name} · LV ${u.level}</button>` : U("mod-" + m, u.name, (i.mod ?? 0) === m ? "chosen" : "")).join("")}</div>
        <p class="upgradeHint">${Jn(i.mod ?? 0)} ${c("{n} XP until level {level}.", { n: ga(), level: r + 1 })}</p></fieldset>
        ${n ? `<p class="bladeHint">Melee · ${ss(e)} m range · ${e === je ? "Pair · Alternate strikes" : "Left click to slash"}</p>` : ""}
      </div>
      <div class="stats"><div class="statList" aria-live="polite"></div>
      ${o ? U(zi.has(e) ? "shop-gun-" + e : "show-level-" + qe[e], zi.has(e) ? "View in shop" : c("Level rewards") + " · " + qe[e], "solid") : U("close", c("Equipped") + " " + me("arrow"), "solid")}</div>
    </div>`), go(i), Gr(de, i, Ye);
  const l = de.querySelector(".weapons");
  l.scrollTop = t;
  const h = l.querySelector(".chosen");
  h && ut === -1 && h.scrollIntoView({ block: "nearest" });
}
function Ao() {
  To(), De("room", c("Multiplayer"), `
    <small class="roomLabel">Skyline &nbsp; / &nbsp; ${c("Create room")}</small>
    ${U("loadout", me("tune") + c("Loadout") + " &nbsp; / &nbsp; " + ae[oe].name + me("arrow"), "row")}
    <div class="hostGames">
      ${U("create-dm", "<span>" + c("Deathmatch") + "<small>" + c("2–4 · First to {goal}", { goal: Cs }) + "</small></span>" + me("arrow"), "solid")}
      ${U("create", "<span>" + c("Duel") + "<small>" + c("1v1 · Unlimited") + "</small></span>" + me("arrow"), "row")}
    </div>
    <label>${c("Join with code")}<input id="code" placeholder="${c("Room code")}" maxlength="11" spellcheck="false" autocomplete="off"></label>
    <div class="choice">${U("join", c("Join room"))}</div>
    <p id="response" role="status">${c("Only share your room code with friends.")}</p>`);
}
function Mn(t) {
  if (t.match) {
    const e = t.match.player(t.id);
    return Di(e.slot) + " · " + c("{count}/4 connected", { count: t.match.players.length });
  }
  return t.peer ? c("Opponent connected · 2/2") : c("Waiting for opponent · 1/2");
}
function Q0(t, e = !1) {
  if (We) return;
  const i = V("code").value.trim().toUpperCase();
  if (!t && !_0(i)) {
    V("response").textContent = c("Use the full room code, including DM- for Deathmatch.");
    return;
  }
  if (!Re) return Ms();
  let s;
  try {
    s = new N0(t ? void 0 : i, e ? "deathmatch" : "duel");
  } catch {
    st(c("Online rooms need a secure browser context."));
    return;
  }
  We = s, V("response").textContent = c("Connecting…"), V("code").disabled = !0, de.querySelectorAll("button:not(.tool)").forEach((o) => o.disabled = !0), s.onPeerChange = () => {
    te === "ready" && We === s && (V("peerStatus").textContent = Mn(s));
  }, s.onError = (o) => {
    if (B?.active && B.room === s) {
      if (s.match?.winner) return;
      As();
    }
    We === s && (We = void 0, Ao()), st(o);
  }, s.onReady = () => {
    We === s && (We = void 0, De("ready", t ? c("Room created") : c("Room joined"), `<small class="roomLabel">${s.match ? c("Deathmatch") : c("Duel")} &nbsp; / &nbsp; ${c("Room code")}</small><div class="bigCode">${s.code}</div>
    ${s.match ? "<p>" + c("Everyone fights everyone. First to {goal} eliminations wins. Friends can join mid-match.", { goal: Cs }) + "</p>" : ""}
    <p id="peerStatus" role="status">${Mn(s)}</p>
    <div class="choice">${t ? U("copy-code", c("Copy code")) : ""}${U("enter", c("Enter arena"), "solid")}</div>`), We = s);
  }, s.connect();
}
let lt = "levels", hi = 1, Sa = 2, wt = Xe;
const et = () => lt === "blades" ? wt : Ge(oe) ? 0 : oe;
let $t = 0;
function Sn() {
  return Re ? '<div class="finishThumb" aria-hidden="true"></div>' : "";
}
function ft(t, e) {
  (te !== "pass" || lt !== t) && ($t = -1), t === "blades" && (te !== "pass" || lt !== t) && (wt = Ge(oe) ? oe : Xe), lt = t;
  const i = t === "weapons", s = `<div class="passBar"><small>${c("Free")} &nbsp; / &nbsp; ${c("Level {level}", { level: Ie(Se) })}</small><div class="meter"><div style="width:${Fi(Se) * 100 / mt}%"></div></div><small>${Fi(Se) + " / " + mt + " XP"}</small><span class="balance">${c("{n} coins", { n: Q.coins })}</span></div>
    <div class="choice groups">${["levels", "skins", "weapons", "blades"].map((g, P) => U("tab-" + g, [c("Battle Pass"), c("Skin shop"), c("Weapon shop"), "KNIFES"][P], g === t ? "chosen" : "")).join("")}</div>`;
  if (t === "skins" && $t < 0) {
    De("pass", c("Shop"), s + fr((g) => ji(Q, g)));
    return;
  }
  if (t === "levels") {
    const g = de.querySelector(".tierRail")?.scrollLeft ?? 0, P = de.querySelector(".jumpsBar")?.scrollLeft ?? 0, { track: A, jumps: S } = yr(Q.start, Q.rewarded, e), E = A.find((j) => j.level === e) ?? A.find((j) => j.level > Q.rewarded) ?? A[A.length - 1];
    Sa = E.level;
    const { skin: D, level: T, gun: $, avatar: z, laser: k } = E;
    hi = D;
    const b = T <= Q.rewarded, M = '<div class="passCoin"><strong>PF</strong></div>', C = $ >= 0 ? xe[$] : { ...xe[et()], skin: D, laser: k || xe[et()].laser }, L = k || z < 0 && (!!D || $ >= 0), G = A.map((j) => {
      const ve = j.laser ? "#ff526c" : j.avatar >= 0 ? tt(Fe[j.avatar].tape) : j.skin ? wo[At(j.skin)] : j.gun >= 0 ? "#64e7ff" : "#ffc449", X = j.laser ? '<div class="beam"></div>' : j.avatar >= 0 ? '<div data-portrait="' + j.avatar + '" class="avatarBadge"></div>' : j.gun >= 0 && Re ? '<img alt="" src="' + Lt(xe[j.gun]) + '">' : j.skin || j.gun >= 0 ? Sn() : M;
      return `<button data-action="reward-${j.level}" class="${j === E ? "chosen" : ""}" aria-pressed="${j === E}" style="--finish:${j.skin ? tt(K[j.skin].paint) : ve};--trim:${ve}">
        <span>LV ${j.level} <small>${j.level <= Q.rewarded ? "✓" : j.laser ? "Laser" : j.avatar >= 0 ? "Avatar" : j.gun >= 0 ? "Weapon" : j.skin ? c("Skin") : c("Coins")}</small></span>${X}<b>${j.title}</b><em>${j.rewards.length > 1 ? "+" + j.coins + " C" : c("Wallet bonus")}</em></button>`;
    }).join(""), F = k ? "Laser attachment · Activate in Loadout" : z >= 0 ? Ln(z) : D ? Go(D) : $ >= 0 ? ae[$].type : "Automatic reward";
    De("pass", c("Battle Pass"), s + `
     <div class="jumpsBar${S.length > 11 ? " extended" : ""}">${S.map((j) => U("reward-" + j, j === 50 ? "50 · Laser" : String(j), j === T ? "chosen" : "")).join("")}</div>
     <div class="catalog levelTrack"><div class="rewards tierRail">${G}</div>
     <div class="showcase" style="--halo:${k ? "#ff424944" : D ? tt(K[D].trim) + "52" : "#dc922b55"}">
      <div class="previewArt">${L && Re ? '<img alt="" src="' + Lt(C) + '">' : z >= 0 ? '<div data-portrait="' + z + '" class="avatarBadge"></div>' : M}</div>
      <small>${c("Level {level}", { level: T })} · ${b ? "Unlocked" : "Upcoming"}</small><h3>${E.title}</h3>
      <p>${F}<br>${E.rewards.filter((j) => j !== E.title).join(" · ")}</p>
      ${b && D ? U("claim", xe[et()].skin === D ? "Equipped" : "Equip " + K[D].name, "solid") : b && z >= 0 ? U("view-avatar-" + z, "View avatar", "solid") : b && ($ >= 0 || k) ? U("open-kit-" + C.gun, "Loadout", "solid") : '<button class="solid" disabled>' + (b ? c("Credited") : c("Unlocks at level {level}", { level: T })) + "</button>"}
     </div></div><p>Free Battle Pass · +${ai} coins / level · Laser at level 50 · Valkyrie at level 100${Q.rewarded >= 100 ? " · 101–∞ +" + ai + " C / LV" : ""}</p>`), Re && ia(de), L && go(C);
    const W = de.querySelector(".jumpsBar");
    W.scrollLeft = P, Ea(W), W.querySelector(".chosen")?.scrollIntoView({ block: "nearest", inline: "nearest" }), En(g, !0);
    return;
  }
  const o = i ? Ri.filter((g) => zi.has(g)) : K.map((g, P) => P).filter((g) => g > 0 && !!K[g].price && (t === "blades" ? !!K[g].blade : !K[g].blade && (!$t || K[g].series === $t)));
  hi = e !== void 0 && o.includes(e) ? e : o[0];
  const n = hi, a = (g) => i ? er(qe[g]) : K[g].price, r = (g) => i ? nt(g) : ji(Q, g), l = (g) => i ? ae[g].name : K[g].name, h = i ? oe === n : xe[et()].skin === n && oe === et(), u = i ? xe[n] : { ...xe[et()], skin: n }, m = i ? qe[n] : ((g) => Q.start + K[g].level - 1)(n), f = a(n), w = t === "blades" && !nt(wt) ? ae[wt].name + " unlocks at level " + qe[wt] : r(n) ? h ? c("Equipped") : i ? c("Equip weapon") : c("Equip skin") : f ? c("Unlock for {n} coins", { n: f }) : c("Unlocks at level {level}", { level: m }), y = de.querySelector(".rewards")?.scrollTop ?? 0, x = t === "blades" || t === "skins" && $t > 0, v = de.querySelector(".tierRail")?.scrollLeft ?? 0, p = (g) => {
    const P = r(g) ? c("Owned") : a(g) + " C", A = g === n ? "chosen" : "";
    if (x) {
      const E = tt(K[g].paint), D = tt(K[g].trim), T = Re ? '<img loading="lazy" alt="" src="' + Lt({ ...xe[et()], skin: g }) + '">' : Sn();
      return `<button data-action="reward-${g}" class="${A}" aria-pressed="${g === n}" style="--finish:${E};--trim:${D}">
        <span>${Ft[At(g)]} <small>${P}</small></span>${T}<b>${l(g)}</b><em>${Ai(g)}</em></button>`;
    }
    const S = i ? "SHOP" : '<i style="background:linear-gradient(120deg,' + tt(K[g].paint) + " 55%," + tt(K[g].trim) + ' 56%)"></i>';
    return U("reward-" + g, `<span>${S}</span><div class="perk">${l(g)}<em>${i ? Oi(g) : Ft[At(g)] + " · " + Ai(g)}</em></div><small>${P}</small>`, A);
  };
  De("pass", c("Shop"), `
    ${s}
    ${t === "blades" ? '<div class="choice knifePicker">' + [Xe, je].map((g) => U("knifeview-" + g, ae[g].name + " · " + (nt(g) ? "Unlocked" : "LV " + qe[g]), wt === g ? "chosen" : "")).join("") + "</div>" : ""}
    ${t === "skins" ? vr($t, r) : ""}
    <div class="catalog ${x ? "levelTrack" : ""}">
      <div  ${t === "skins" ? "data-shop" : ""} class="rewards ${x ? "tierRail" : ""}">${o.map(p).join("")}</div>
      <div class="showcase" style="--halo:${i ? "#67caff44" : tt(K[n].trim) + "52"}" data-series="${i ? 0 : K[n].series ?? 0}">
        <div class="previewArt"><img src="${Re ? Lt(u) : ""}" alt="${i ? l(n) : l(n) + " · " + ae[et()].name}"></div>
        <small>${i ? ae[n].type + " · Shop" : ae[et()].name + (K[n].series ? " · " + hs[K[n].series] : "") + " · " + Ft[At(n)]}</small>
        <h3>${l(n)}</h3>
        <p>${i ? Oi(n) : Go(n) + (t === "blades" ? " · Knife only" : " · " + c("All weapons"))}</p>
        <button data-action="claim" class="solid" ${h || t === "blades" && !nt(wt) || !r(n) && (!f || Q.coins < f) ? "disabled" : ""}>${w}</button>
      </div>
    </div>
    <p>${c("Earn {kill} coins per elimination and {level} more per level. Battle Pass rewards unlock automatically. Course rewards range from {min} to {max} coins.", { kill: Es, level: ai, min: Math.min(...Zs), max: Math.max(...Zs) })} ${c("Headshot")} +${c("{n} coins", { n: ko })}</p>`), go(u), x ? En(e === void 0 ? 0 : v, e !== void 0) : e !== void 0 && (de.querySelector(".rewards").scrollTop = y);
}
function En(t, e) {
  const i = de.querySelector(".rewards");
  if (Re && i.style.setProperty("--gun-art", 'url("' + Lt(xe[et()]) + '")'), i.scrollLeft = t, Ea(i), e) {
    const s = i.querySelector(".chosen");
    s.focus({ preventScroll: !0 }), s.scrollIntoView({ block: "nearest", inline: "nearest" });
  }
}
function Ea(t) {
  t.addEventListener("wheel", (e) => {
    if (Math.abs(e.deltaY) <= Math.abs(e.deltaX) || e.ctrlKey) return;
    const i = t.scrollLeft;
    t.scrollLeft += e.deltaY * (e.deltaMode === 1 ? 22 : 1), i !== t.scrollLeft && e.preventDefault();
  }, { passive: !1 });
}
function ec() {
  if (lt === "levels" && !hi || lt === "blades" && !nt(wt)) return;
  const t = lt === "weapons", e = hi;
  if (t ? !nt(e) : !ji(Q, e)) {
    if (!Za(Q, t ? "gun" : "skin", e, qe)) return;
    mi();
  }
  t || (xe[et()].skin = e), Qe(t ? e : et()), ft(lt, lt === "levels" ? Sa : e), st("Equipped · " + (t ? ae[e].name : K[e].name));
}
function tc() {
  De("courses", c("Parkour Challenge"), `
    <p>${c("Land on every marked rooftop in order. Time starts when you move or fire.")} <strong class="cleanBonus">${c("Zero eliminations · +50% coins")} + 20 XP · Gold + 40 XP · Perfect + 20 XP</strong></p>
    <div class="tracks">${Ut.map((t, e) => {
    const i = zn(zt, e), s = zt[e];
    return `<button class="course" style="--course:${t.accent}" data-action="run-${e}" ${i ? "" : "disabled"}>
        ${Hl(t)}
        <span class="trackInfo">
          <small>0${e + 1} &nbsp; / &nbsp; ${Qa(t.difficulty)}</small>
          <b>${t.name}</b>
          <span>${c("{gates} gates · {bots} bots", { gates: t.checkpoints.length, bots: t.bots.length })} · Gold ≤ ${di[e]}s · +${Li(e, 1).xp} XP · +${Zs[e]} C <strong class="cleanBonus">+ ${Li(e, 0).bonus} C</strong></span>
        </span>
        <span class="brief">${t.description}</span>
        <span class="go">${i ? (s ? c("Best {time}", { time: $i(s) }) : c("Start")) + me("arrow") : me("lock") + c("Clear {course}", { course: "0" + e })}</span>
      </button>`;
  }).join("")}</div>
    <p>M &nbsp; ${c("Map")} &nbsp; · &nbsp; T &nbsp; ${c("Retry from checkpoint")} &nbsp; · &nbsp; ${c("Falls and retries add 2 seconds. Best times are saved on this device.")}</p>`);
}
function ic(t, e, i, s) {
  const o = Ut.indexOf(t);
  if (o < 0) {
    De("finished", c("Route complete"), `<small>Mod IO · ${t.name}</small>
    <div class="resultTime">${$i(e)}</div><p>${c("{gates} gates · {retries} retries", { gates: t.checkpoints.length, retries: i })}</p>
    ${U("editor", c("Back to editor"), "solid")}${U("retest", c("Run again"), "row")}${U("lobby", c("Return to lobby"), "row")}`);
    return;
  }
  const n = Li(o, s, e);
  Q.coins += n.total;
  const a = ba(n.xp), r = !zt[o] || e < zt[o];
  r && (zt[o] = e, Ze("challengeTimes", zt));
  const l = Ut[o + 1];
  De("finished", l ? c("Level cleared") : c("Challenge complete"), `
    <small>${t.name} &nbsp; / &nbsp; ${r ? c("New personal best") : c("Best {time}", { time: $i(zt[o]) })}</small>
    <div class="resultTime">${$i(e)}</div>
    <div class="xpCard"><div class="xpHeadline"><b>+${n.xp} XP</b><span>LV ${Ie(Se)} · ${Fi(Se)} / ${mt} XP</span></div>
    <div class="meter"><i style="width:${100 * Fi(Se) / mt}%"></i></div>
    <small>Finish +${n.xpBase}${n.xpTime ? " · " + n.medal + " +" + n.xpTime : ""}${n.xpClean ? " · No eliminations +" + n.xpClean : ""}${n.xpPerfect ? " · " + c("Perfect run") + " +" + n.xpPerfect : ""}</small>
    ${a ? "<small>Level rewards · +" + a + " coins</small>" : ""}</div>
    <span class="balance">+${c("{n} coins", { n: n.total })} &nbsp; / &nbsp; ${c("{n} total", { n: Q.coins })}</span>
    <p class="speedReward">${n.medal ? n.medal + " · +" + n.speed + " C" : "Gold target · " + di[o] + " s"} · Gold +100% / Silver +50% / Bronze +25%</p>
    ${n.bonus ? `<p class="cleanBonus">${c("{base} C finish + {bonus} C zero-elimination bonus", { base: n.base, bonus: n.bonus })}</p>` : ""}
    <p>${c("{gates} gates", { gates: t.checkpoints.length })} &nbsp; · &nbsp; ${c("{n} eliminations", { n: s })} &nbsp; · &nbsp; ${c("{retries} retries", { retries: i })}</p>
    ${l ? U("run-" + (o + 1), c("Next") + " &nbsp; / &nbsp; " + l.name + me("arrow"), "solid") : `<p>${c("All {count} courses cleared.", { count: Ut.length })}</p>`}
    ${U("run-" + o, c("Run again"), l ? "row" : "solid")}
    ${U("lobby", c("Return to lobby"), "row")}`);
}
function Ca() {
  !B?.active || B.dead || B.run?.done || De("mapPanel", c("Map"), Ul(B.mapState) + U("close", "M &nbsp; / &nbsp; " + c("Close map"), "solid"));
}
function cs() {
  !B?.active || B.dead || De("pause", B.room?.match ? c("Deathmatch") : B.room ? c("Duel menu") : c("Paused"), `
    ${B.room ? "<p>" + c("Room {code}", { code: B.room.code }) + " &nbsp; / &nbsp; " + c("Match still live") + "</p>" : ""}
    ${U("close", c("Resume"), "solid")}
    ${U("map", me("map") + "<span>" + c("Map") + "</span><kbd>M</kbd>", "row mapButton")}
    ${B.walk ? U("grounds", c("Parkour Maps") + me("arrow"), "row") : ""}
    ${B.run?.course.difficulty === "Local" ? U("editor", c("Back to editor"), "row") + U("retest", c("Restart test"), "row") : B.run ? U("run-" + Ut.indexOf(B.run.course), c("Restart course"), "row") : ""}
    ${B.room ? "" : U("loadout", c("Loadout"), "row")}
    ${U("controls", c("Controls"), "row")}${U("settings", c("Settings"), "row")}${U("lobby", c("Return to lobby"), "row")}`);
}
function sc(t, e) {
  gi(), $o?.reset(), document.pointerLockElement && document.exitPointerLock(), V("focus").hidden = !0, rs = e, V("dead").hidden = !1, V("dead").innerHTML = `<section class="death">
    <small>${t === aa ? c("Out of bounds / Fall") : c("Spectating") + " &nbsp; / &nbsp; " + t}</small>
    <h2>${c("Respawn in {seconds}", { seconds: '<span id="timer">5</span>' })}</h2>
    <div class="respawnTime"></div>
    ${B?.run ? U("retry-now", c("Space · Restart level"), "solid") : ""}
    <div class="choice">${U("switch", me("loadout") + c("Change weapon"), "chosen")}${U("lobby", c("Return to lobby"))}${e ? U("report", c("Report player")) : ""}</div>
    <div class="choice" id="quick"></div></section>`;
}
function Ms() {
  De("error", c("WebGL 2 required"), "<p>" + c("Open the game in Chrome or Edge with hardware acceleration enabled, then reload.") + "</p>");
}
function Pt(t, e, i) {
  if (!Re) {
    t?.close(), Ms();
    return;
  }
  try {
    B ??= new ra();
  } catch (s) {
    console.error(s), t?.close(), Ms();
    return;
  }
  gi(), Gi(), B.resize(Oe), V("home").hidden = !0, V("game").hidden = !1, _t && ($o ??= X0(V("game"), { enabled: () => !!B?.active && !B.paused && !B.dead && !te, key: (s, o) => document.dispatchEvent(new KeyboardEvent(o ? "keydown" : "keyup", { code: s })), look: (s, o) => B?.look(s, o), blade: () => !!B?.blade, button: (s, o) => B?.button(s, o), gesture: () => Co(Po()) })), B.onDeath = sc, B.onHeadshot = (s) => {
    Q.coins += s, mi();
  }, B.onElim = () => {
    ks++, Ze("elims", ks), ba(Vi, !0);
  }, B.onSpawn = () => {
    V("dead").hidden = !0, gi(), B.paused = !1, vi();
  }, B.onMatchEnd = () => {
    const s = B.room, o = s.match, n = o.winner;
    V("dead").hidden = !0, De("finished", n.id === s.id ? c("Victory") : c("{name} wins", { name: Di(n.slot) }), `<small class="roomLabel">${c("Deathmatch")} &nbsp; / &nbsp; ${c("First to {goal}", { goal: Cs })}</small>
       ${Pn(o.players, s.id)}${U("lobby", c("Return to lobby"), "solid")}`);
  }, B.onFinish = ic, B.hasArmor = Q.armor, B.outfit = Ye, V("dead").hidden = !0, B.start(xe[oe], t, e, i), vi();
}
function bo() {
  const t = V("quick");
  t.classList.add("quickGear");
  const e = t.scrollTop;
  t.innerHTML = Ri.filter(nt).map((i) => {
    const s = ae[i];
    return `<button data-action="pick-${i}" aria-pressed="${oe === i}" class="${oe === i ? "chosen" : ""}">
      <small>${s.type} ${ya(i)}</small>
      <b>${s.name}</b><em>${oe === i ? c("Equipped") : Oi(i)}</em>
    </button>`;
  }).join(""), t.scrollTop = e;
}
function yo(t) {
  if (Co(Po()), Ae("click"), t === "tutorial") return ci();
  if (t.startsWith("guide-")) return ci(Number(t.slice(6)));
  if (t === "skip-guide" || t === "keep-guide") return ci(zs, t === "skip-guide");
  if (t === "end-guide") {
    if (fo) {
      wn(), qt = xa, de.querySelector(".guideLink")?.focus({ preventScroll: !0 });
      return;
    }
    gi();
    return;
  }
  if (t === "retry-now" && B?.dead && B.run) return Pt(void 0, B.run.course);
  if (t.startsWith("show-level-")) return ft("levels", Number(t.slice(11)));
  if (t.startsWith("shop-gun-")) return ft("weapons", Number(t.slice(9)));
  if (t.startsWith("view-avatar-")) {
    kn(), vo(Number(t.slice(12)));
    return;
  }
  if (t.startsWith("open-kit-")) {
    Qe(Number(t.slice(9))), Je();
    return;
  }
  if (t.startsWith("inspect-locked-")) {
    Xt = Number(t.slice(15)), Je();
    return;
  }
  if (te === "loadout" && t === "finishes") return qr(de, xe[oe], Re, (e) => ji(Q, e), (e) => {
    xe[oe].skin = e, Qe(oe), Je();
  });
  if (te === "loadout" && t.startsWith("bind-")) {
    Wa(fi, Number(t.slice(5)), oe), Ze("slots", fi), Je();
    return;
  }
  if (t === "editor") return Z0();
  if (t === "retest" && B?.run?.course.difficulty === "Local") return Pt(void 0, B.run.course);
  if (t.startsWith("wear-")) return vo(Number(t.slice(5)));
  if (t === "preview-armor" && !Q.armor) {
    const e = V("armorDemo"), i = e.getAttribute("aria-pressed") !== "true";
    e.setAttribute("aria-pressed", String(i)), e.innerHTML = me("shield") + (i ? c("Hide armor") : c("Preview armor")), Ni?.armor(i);
    return;
  }
  if (t === "focus-suit") {
    de.querySelector(".detailBtn").textContent = Ni?.focus() ? c("Full body") : c("Close-up");
    return;
  }
  if (t === "collections" || t === "tab-skins" || t.startsWith("collection-")) return $t = t.startsWith("collection-") ? Number(t.slice(11)) : -1, ft("skins");
  if (t === "knifeview-" + Xe || t === "knifeview-" + je) return wt = Number(t.split("-")[1]), ft("blades", hi);
  if (t.startsWith("tab-")) return ft(t.slice(4));
  if (t.startsWith("reward-")) return ft(lt, +t.slice(7));
  if (t === "claim") return ec();
  if (t === "shop") return ft("skins");
  if (t === "pass") return ft("levels");
  if (t.startsWith("ground-")) {
    const e = hr(t.slice(7));
    e && Pt(void 0, void 0, e);
    return;
  }
  if (t.startsWith("visit-") && B?.walk) {
    B.visit(Number(t.slice(6))), qt = "", jt();
    return;
  }
  if (t.startsWith("run-")) {
    const e = Number(t.slice(4));
    zn(zt, e) && Pt(void 0, Ut[e]);
    return;
  }
  if (t.startsWith("family-")) {
    const e = Number(t.slice(7)) - 1;
    if (ut === e) return;
    ut = e;
    const i = Ri.find((s) => (ut === -1 || pt[s] === ut) && nt(s));
    Xt = i === void 0 ? Ri.find((s) => pt[s] === ut) ?? -1 : -1, i !== void 0 && Qe(i), de.querySelector(".weapons").scrollTop = 0, Je();
    return;
  }
  if (t.startsWith("gun-")) {
    Xt = -1, Qe(+t.slice(4)), Je();
    return;
  }
  if (t.startsWith("pick-")) {
    Qe(+t.slice(5)), bo();
    return;
  }
  if (te === "loadout" && t === "reticle") {
    br(de, xe[oe], () => {
      Qe(oe), Je(), de.querySelector('[data-action="reticle"]')?.focus({ preventScroll: !0 });
    });
    return;
  }
  if (te === "loadout" && t === "laser") {
    Xa(xe[oe], Ie(Se)), Qe(oe), Je();
    return;
  }
  if (t.startsWith("mod-")) {
    const e = +t.slice(4);
    Yt[e]?.level <= Ie(Se) && (xe[oe].mod = e, Qe(oe), Je());
    return;
  }
  if (t.startsWith("zoom-")) {
    if (!An(+t.slice(5), Ie(Se))) return;
    xe[oe].scope = +t.slice(5), Qe(oe), Je();
    return;
  }
  if (t.startsWith("frame-")) {
    const e = Number(t.slice(6));
    if (!Number.isInteger(e) || !at[e] || at[e].level > Ie(Se)) return;
    xe[oe].material = e, xe[oe].carbon = e === 1, Qe(oe), Je();
    return;
  }
  if (t.startsWith("reason-") && rs && B?.room) {
    q0(B.room.id, rs, R0[+t.slice(7)]).then(st), V("quick").textContent = "", rs = "", document.querySelector('[data-action="report"]').disabled = !0;
    return;
  }
  switch (t) {
    case "challenge":
      tc();
      break;
    case "map":
      Ca();
      break;
    case "grounds":
      De("grounds", c("Real parkour spots"), ar(dr));
      break;
    case "practice":
      Pt();
      break;
    case "room":
      Ao();
      break;
    case "join":
    case "create":
    case "create-dm":
      Q0(t !== "join", t === "create-dm");
      break;
    case "copy-code":
      if (te === "ready" && We?.host) {
        const e = We.code;
        navigator.clipboard?.writeText ? navigator.clipboard.writeText(e).then(() => st(c("Room code copied")), () => st(c("Select the room code and copy it manually"))) : st(c("Select the room code and copy it manually"));
      }
      break;
    case "enter": {
      const e = We;
      We = void 0, e && Pt(e);
      break;
    }
    case "loadout":
      Je();
      break;
    case "profile":
      kn();
      break;
    case "buy-armor":
      Q.armor ? V("gearNotice").textContent = c("Armor equipped · Blocks gunfire. Falls bypass armor.") : No(Q, "armor") ? (mi(), Ma(), V("gearNotice").textContent = c("Armor equipped · Restores 50 armor on every spawn.")) : V("gearNotice").textContent = c("Earn {n} more coins to buy Armor.", { n: Bn - Q.coins });
      break;
    case "save-name":
      if (!$s(si)) {
        if (!No(Q, si)) {
          V("gearNotice").textContent = c("Earn {n} more coins to unlock {name}.", { n: Fe[si].price - Q.coins, name: Fe[si].name });
          break;
        }
        mi();
      }
      Ye = si, Ze("outfit", Ye), Ts(), Te.name = V("callsign").value.trim() || "Runner_01", Gi(), jt();
      break;
    case "settings":
      wn();
      break;
    case "audio":
      Te.mute = !Te.mute, Gi();
      break;
    case "full":
      (document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen()).catch(() => st(c("Fullscreen unavailable")));
      break;
    case "controls":
      Y0();
      break;
    case "close":
      jt();
      break;
    case "lobby":
      As();
      break;
    case "switch":
      bo();
      break;
    case "report":
      V("quick").classList.remove("quickGear"), V("quick").innerHTML = F0().map((e, i) => U("reason-" + i, e)).join("");
      break;
    case "focus":
      vi();
      break;
  }
}
document.addEventListener("click", (t) => {
  const e = t.target, i = e.closest("button[data-action]");
  i && !i.disabled ? yo(i.dataset.action) : e === Do && jt();
});
const oc = matchMedia("(prefers-reduced-motion: reduce)");
document.addEventListener("pointermove", (t) => {
  if (oc.matches || t.pointerType === "touch" || !(t.target instanceof Element)) return;
  const e = t.target.closest(".mode:not(:disabled),.kitCard,.solid:not(:disabled),.course:not(:disabled),.swatches button,.rewards button,.weapons button");
  if (!e) return;
  const i = e.getBoundingClientRect(), s = (t.clientX - i.left) / i.width, o = (t.clientY - i.top) / i.height;
  e.style.setProperty("--px", s * 100 + "%"), e.style.setProperty("--py", o * 100 + "%"), e.style.setProperty("--tilt", (s - 0.5) * -3 + "deg"), e.style.setProperty("--pitch", (o - 0.5) * 5 + "deg");
}), document.addEventListener("input", (t) => {
  const e = t.target;
  if (te === "options") {
    if (e.id === "language" && Va(e.value) && e.value !== us()) {
      Ha(e.value), B?.active ? (wa = !0, st(c("The new language applies when you return to the lobby."))) : location.reload();
      return;
    }
    e.id === "quality" && (Oe.quality = +e.value), e.id === "resolution" && (Oe.resolution = +e.value), e.id === "scale" && (Oe.pixelScale = +e.value), e.id === "blur" && (Oe.blur = e.checked), e.id === "showFps" && (Oe.fps = e.checked), e.id === "autoFire" && (Te.autoFire = e.checked, Gi()), ka();
  }
  const i = e.dataset.slider;
  i && (Te[i] = +e.value, i === "volume" && (Te.mute = !1), V(i + "-out").textContent = e.value, Gi());
}), document.addEventListener("pointerlockchange", () => {
  const t = !!document.pointerLockElement;
  B?.drag.reset(), Ti = !1, V("focus").hidden = t || !!B?.dead || !!B?.walk, !t && !te && cs();
}), document.addEventListener("pointerlockerror", ls), document.addEventListener("contextmenu", (t) => {
  B?.active && t.preventDefault();
}), document.addEventListener("mousemove", (t) => {
  B?.active && !B.paused && !B.dead && (document.pointerLockElement || Ti && !B.walk) && B.look(t.movementX, t.movementY);
}), document.addEventListener("mousedown", (t) => {
  !B?.active || B.dead || te || B.walk && !document.pointerLockElement && t.button === 0 || (document.pointerLockElement || Ti ? B.button(t.button, !0) : t.target === B.canvas && vi());
}), document.addEventListener("mouseup", (t) => B?.button(t.button, !1)), document.addEventListener("keyup", (t) => {
  B?.active && t.code === "AltLeft" && t.preventDefault(), B?.keys.delete(t.code);
}), document.addEventListener("keydown", (t) => {
  if (!de.querySelector("dialog[open]")) {
    if (B?.active && !B.dead && t.code === "AltLeft" && (!te || te === "pause")) {
      t.preventDefault(), t.repeat || (te === "pause" ? jt() : vi());
      return;
    }
    if (B?.active && !te && (t.code.startsWith("Control") || t.ctrlKey && /^(Key[WASDRFBTMG]|Digit[0-9]|Space)$/.test(t.code)) && t.preventDefault(), !t.repeat) {
      if (te === "guide" && !zo && ["ArrowLeft", "ArrowRight"].includes(t.code)) return t.preventDefault(), ci(zs + (t.code === "ArrowRight" ? 1 : -1));
      if (t.code === "KeyM" && B?.active && !B.dead && (!te || te === "mapPanel" || te === "pause")) {
        t.preventDefault(), te === "mapPanel" ? jt() : Ca();
        return;
      }
      if (t.code === "Escape") {
        if (te === "pass" && lt === "skins" && $t >= 0) return yo("collections");
        te ? jt() : document.pointerLockElement || cs();
        return;
      }
      if (te) {
        if (t.code === "Tab") {
          const e = [...de.querySelectorAll("button:not(:disabled),input,select")], i = e.indexOf(document.activeElement);
          !t.shiftKey && i === e.length - 1 && (t.preventDefault(), e[0]?.focus()), t.shiftKey && i === 0 && (t.preventDefault(), e.at(-1)?.focus());
        }
        t.code === "Enter" && t.target.id === "code" && yo("join"), t.code === "KeyB" && te === "loadout" && jt();
        return;
      }
      if (B?.active) {
        if (t.code === "Space" && t.preventDefault(), /^Digit[0-9]$/.test(t.code) && (!B.room || B.dead)) {
          Qe(fi[(+t.code.slice(-1) + 9) % 10]), B.dead && bo();
          return;
        }
        if (B.dead && B.run && t.code === "Space") return V("dead").hidden = !0, Pt(void 0, B.run.course);
        B.dead || (t.code === "KeyB" && !B.room ? Je() : B.key(t.code));
      }
    }
  }
}), window.addEventListener("blur", () => {
  B?.clearInput(), !te && !B?.room && cs();
}), window.addEventListener("pagehide", () => {
  To(), B?.room?.close();
}), Ps(), Ts(), Ke("tutorial-v1", !1) || (ci(), Ze("tutorial-v1", !0));
