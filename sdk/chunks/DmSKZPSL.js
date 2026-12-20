import { i as Ai, j as ot, u as lt, k as ht, s as _t, l as oe, m as me, o as ci, q as ii, w as Rs, x as nt, y as si, h as es, M as ts, n as Ls, z as is, t as uo, R as fo, A as ss, D as mo, E as vo, F as jt, G as js, H as bi, f as go, I as hi, J as Ds, K as fi, L as bo, N as yo, O as wo, P as tt, Q as rt, S as xo, T as ko, U as Vt, V as Qe, W as Le, X as Mo, Y as Bs, b as V, Z as qe, _ as os, $ as So, a0 as Co, a1 as Eo, a2 as zs, a3 as Ft, a4 as To, a5 as Pe, a6 as Ao, a7 as Po, a8 as Ro, a9 as Lo } from "./ChiGfqMa.js";
import * as l from "three";
import { RoundedBoxGeometry as wt } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { mergeGeometries as ct } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { p as jo, g as Do } from "./Cr4yuXAM.js";
import { s as Bo, p as zo, a as $o, f as _o, m as Fo } from "./B-7Ja6-u.js";
function qo(i, e) {
  const [t, s] = e.split("-"), o = Number(s);
  return Number.isInteger(o) ? t === "frame" && ht[o] ? { ...i, material: o, carbon: o === 1 } : t === "zoom" && [1, 2, 5, 8].includes(o) ? { ...i, scope: o } : t === "mod" && lt[o] ? { ...i, mod: o } : i : i;
}
function Uo(i, e) {
  const t = _t(i), s = _t(e);
  return [t.pellets > 1 ? ["pellets", "Pellets × damage", " × " + t.damage, 12] : ["damage", "Damage", "", 100], ["rpm", "Rate of fire", " rpm", 1200], ["sprint", "Sprint", " m/s", 11.2], ["height", "Jump height", " m", 2.75], ["endurance", "Sprint time", " s", 10.4], ["climb", "Climb", " m/s", 7], ["reach", "Climb limit", " m", 5], ["safe", "Safe drop", " m", 11.5], ["kick", "Recoil", "", 3.3, !0], ["ammo", "Magazine", "", 112], ["reload", "Reload", " s", 4.2, !0], ["mass", "Weight", " kg", 8.5, !0]].map(([o, n, r, a, c]) => {
    const d = Number(t[o]), m = Number(s[o]), p = d !== m && d.toFixed(2) === m.toFixed(2) ? 3 : 2, h = (m - d) * (c ? -1 : 1);
    return { key: o, label: n, unit: r, old: +d.toFixed(p), value: +m.toFixed(p), rating: Math.abs(h) < 1e-6 ? "same" : h > 0 ? "better" : "worse", percent: Math.min(100, m / a * 100), origin: Math.min(100, d / a * 100) };
  });
}
function Io(i, e) {
  const t = i.querySelector(".statList"), s = i.querySelector(".materialTitle small"), o = i.querySelector(".previewArt b"), n = i.querySelector(".upgradeHint"), r = n.textContent, a = (c) => {
    const d = qo(e, c);
    s.textContent = Ai(ot(d)), n.textContent = c.startsWith("mod-") ? lt[d.mod ?? 0].description : r;
    const m = Uo(e, d), p = m.find((h) => h.key === "mass");
    o.textContent = p.value.toFixed(2) + " kg", o.dataset.change = p.rating, t.innerHTML = m.map((h) => {
      const g = h.rating !== "same", y = g ? `<del>${h.old}</del> <b>${h.value > h.old ? "↑" : "↓"}</b> ` : "";
      return `<div class="statLine" data-change="${h.rating}"><label>${h.label}</label><span>${y}${h.value}${h.unit}</span>
     <div class="meter"><div style="width:${h.percent}%"></div>${g ? `<i style="left:${h.origin}%"></i>` : ""}</div></div>`;
    }).join("");
  };
  a("");
  for (const c of i.querySelectorAll(".preview .choice button")) {
    const d = c.dataset.action ?? c.dataset.preview ?? "", m = () => a(d), p = () => a("");
    c.addEventListener("pointerenter", m), c.addEventListener("focus", m), c.addEventListener("pointerleave", p), c.addEventListener("blur", p);
  }
}
function Go(i, e, t) {
  const s = Math.min((e - i) * 0.32, t * 0.22, 24e-4), o = t * 0.5, n = [[i, -o + s], [i + s, -o], [e - s, -o], [e, -o + s], [e, o - s], [e - s, o], [i + s, o], [i, o - s], [i, -o + s]];
  return new l.LatheGeometry(n.map(([r, a]) => new l.Vector2(r, a)), 56).rotateX(Math.PI / 2);
}
const $s = new l.ShaderMaterial({ transparent: !0, depthWrite: !1, side: l.DoubleSide, uniforms: { feed: { value: null }, live: { value: !1 } }, vertexShader: `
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
    }` }), Oo = new l.CircleGeometry(0.0406, 64);
function Ho(i) {
  const e = new l.Mesh(Oo, $s);
  return e.position.set(0, 0.145, i), e.name = "Coated glass", e.renderOrder = 2, e;
}
function No(i, e) {
  const t = i.getObjectByName("Coated glass");
  t instanceof l.Mesh && (t.material = e);
}
const ns = `// Object-space paint stays attached to the gun as it turns, recoils and is holstered.
uniform vec3 paintColor, detailColor;
uniform float patternId,seriesId,variant,coatTime;
float coatGlow=0.;
float star(vec2 cell){
  return fract(sin(dot(cell,vec2(34.56,187.47)))*39261.74);
}
vec3 finishCoat(vec3 color,vec3 p){
  if(patternId<.5 || distance(color,paintColor)>.002)return color;
  vec2 q=vec2(p.z+p.x*.47,p.y-p.x*.63)*14.;
  float mask;
  if(seriesId>.5){
    float phase=coatTime*.54+variant*1.77;
    q*=.94+variant*.08;
    if(seriesId<1.5){
      vec2 f=q*3.1;
      f.y+=.39*sin(f.x*1.4+phase);
      float vein=abs(sin(f.x+sin(2.17*f.y+phase)+.47*sin(f.x*3.37+f.y)));
      coatGlow=1.-smoothstep(.015,.16,vein);
      mask=1.-smoothstep(.04,.65,vein);
    }else if(seriesId<2.5){
      float ripple=sin(q.x*4.+sin(q.y*7.+phase))+sin(q.y*12.+cos(q.x*3.-phase));
      mask=smoothstep(-1.4,1.3,ripple);
      coatGlow=1.-smoothstep(0.,.26,abs(ripple-.69));
    }else if(seriesId<3.5){
      vec2 cell=q*4.;
      float t=star(floor(cell));
      vec2 a=fract(cell)-.5;
      float stars=(1.-smoothstep(.01,.165,length(a)))*step(.72,t);
      float cloud=.5+.4*cos(q.x*2.+3.*q.y+sin(q.x*3.-phase));
      mask=cloud*.69+stars;
      coatGlow=stars*(1.5+sin(phase*4.+t*12.));
    }else{
      // Collection artwork is applied in the receiver's local coordinates.
      float angle=(variant-2.)*.13;
      q=mat2(cos(angle),sin(angle),-sin(angle),cos(angle))*q;
      q+=vec2(variant*.38,.34);
      vec2 tile=fract(q*1.35)-.5;
      float radius=length(tile);
      float polar=atan(tile.y,tile.x+.00001);
      if(seriesId<4.5){
        float lane=fract((q.x+.52*q.y)*.87);
        mask=1.-smoothstep(.2,.22,lane)+.93*step(.28,lane)*step(lane,.336);
        coatGlow=step(.51,lane)*step(lane,.566)*smoothstep(.15,.83,cos(q.x*2.7-phase*3.));
      }else if(seriesId<5.5){
        float petal=cos(5.*polar+star(floor(q*1.35))*6.)*.11;
        mask=1.-smoothstep(.235,.254,radius-petal);
        mask*=.61+.39*cos(radius*27.);
        coatGlow=1.-smoothstep(.035,.076,radius);
      }else if(seriesId<6.5){
        vec2 shard=q*vec2(2.5,1.35);
        shard.y+=sin(shard.x)*.5;
        float id=star(floor(shard));
        mask=id*.57+.4*step(fract(shard.x),fract(shard.y));
        coatGlow=pow(abs(cos(q.x+q.y*2.+phase)),12.)*mask*.38;
      }else if(seriesId<7.5){
        vec2 block=q*vec2(4.,8.);
        float row=star(vec2(floor(block.y),.1));
        block.x+=floor(row*8.)*.24;
        mask=step(.57,star(floor(block)))*(.33+.67*row);
        coatGlow=step(.8,row)*step(.71,cos(phase*4.+q.x*4.));
      }else if(seriesId<8.5){
        vec2 flow=vec2(q.x*8.+q.y*4.,q.y*3.);
        float fur=cos(flow.x+1.24*sin(flow.y+q.x*4.)+.4*sin(q.x*12.));
        mask=smoothstep(.15,.31,fur-.64*cos(q.y*13.+q.x));
      }else if(seriesId<9.5){
        float h=sin(q.x*2.+cos(q.y*3.))+sin(3.*q.y+q.x)+.31*cos(6.*q.x-4.*q.y);
        float contour=abs(fract(h*2.6)-.5);
        mask=1.-smoothstep(.04,.115,contour);
        coatGlow=mask*smoothstep(.5,.91,sin(phase+h*2.));
      }else if(seriesId<10.5){
        vec2 cell=q*1.52;
        float first=4.,second=4.;
        for(int i=-1;i<=1;i++)for(int j=-1;j<=1;j++){
          vec2 offset=vec2(float(i),float(j));
          vec2 base=floor(cell)+offset;
          float d=distance(fract(cell),offset+.1+.8*vec2(star(base),star(base+13.8)));
          second=min(second,max(first,d));
          first=min(first,d);
        }
        mask=1.-smoothstep(.016,.052,second-first);
        coatGlow=.53*mask;
      }else if(seriesId<11.5){
        float line=abs(fract(q.y*5.+sin(q.x*3.+phase)*.72)-.5);
        mask=1.-smoothstep(.08,.15,line);
        coatGlow=mask*(.46+.47*sin(q.x*2.+phase));
      }else if(seriesId<12.5){
        vec2 a=fract(q*.83)-.5;
        float moon=length(a);
        float orbit=abs(length(a*vec2(.88,2.4))-.39);
        mask=(1.-smoothstep(.21,.23,moon))*(.5+.5*sin(a.y*26.+a.x*9.));
        coatGlow=1.-smoothstep(.008,.04,orbit);
      }else if(seriesId<13.5){
        float hazard=fract((q.x+q.y*.77)*2.1);
        mask=smoothstep(.49,.54,hazard);
        mask*=1.-smoothstep(.28,.29,abs(fract(q.y)-.5));
        coatGlow=1.-smoothstep(.016,.04,abs(abs(fract(q.y)-.5)-.36));
      }else if(seriesId<14.5){
        float current=q.y+.18*sin(q.x*7.+phase)+.087*sin(q.x*19.)+.025*sin(q.x*71.);
        mask=exp(-abs(current)*6.);
        coatGlow=exp(-abs(current)*42.)+exp(-abs(current-.17*sin(q.x*10.))*88.)*.61;
      }else if(seriesId<15.5){
        vec2 uv=q*vec2(1.7,2.8);
        uv.x+=.5*mod(floor(uv.y),2.);
        float wave=length((fract(uv)-vec2(.5,.9))*vec2(1.,.51));
        mask=.5+.5*sin(wave*41.);
        coatGlow=smoothstep(.42,.51,wave)*.36;
      }else{
        float facets=floor((polar+3.142)*1.59155);
        mask=.5+.5*cos(facets*2.3+phase);
        mask*=.4+.6*smoothstep(.18,.22,radius);
        coatGlow=(1.-smoothstep(0.,.05,abs(radius-.31)))*.5;
      }
    }
    return mix(color,detailColor,clamp(mask*.78+coatGlow*.32,0.,1.));
  }
  if(patternId<1.5){
    float t=q.y*3.+1.2*sin(2.7*q.x)+.62*cos(7.*q.x+q.y);
    mask=.5+.5*sin(t+sin(2.3*t));
  } else if(patternId<2.5){
    vec2 cell=floor(q*vec2(4.,8.));
    mask=fract(sin(dot(cell,vec2(17.2,81.1)))*3497.9);
  } else if(patternId<3.5){
    mask=1.-abs(fract(q.x+.52*q.y)*2.-1.);
  } else if(patternId<4.5){
    float wave=q.x+sin(2.3*q.y+q.x*.9)*.35;
    mask=sin(21.*wave)*.36+.5+.17*cos(8.*q.y);
  } else if(patternId<5.5){
    vec2 a=fract(q*1.6)-.5;
    mask=smoothstep(.03,.16,abs(length(a)-.29));
  } else if(patternId<6.5){
    mask=.5+.5*sin(q.y*13.+sin(q.x*4.)+.7*cos(q.y*5.+q.x*3.));
  } else if(patternId<7.5){
    vec2 tile=vec2(1.732,1.);
    vec2 a=mod(q*2.,tile)-tile*.5;
    vec2 b=mod(q*2.+tile*.5,tile)-tile*.5;
    vec2 c=abs(dot(a,a)<dot(b,b)?a:b);
    mask=smoothstep(.38,.47,max(dot(c,vec2(.866,.5)),c.y));
  } else {
    mask=.5+.5*cos(q.x*3.6+q.y*2.+2.7*sin(q.y*4.-q.x));
  }
  return mix(color,detailColor,smoothstep(.38,.82,mask)*.89);
}
`, D = 1053723, ie = 2501940, re = 5397344, yi = 14483348, oi = new l.TextureLoader().load("/materials.webp");
oi.wrapS = oi.wrapT = l.RepeatWrapping, oi.anisotropy = 8;
const Oi = { value: 0 }, _s = oe.map((i, e) => {
  const t = new l.MeshStandardMaterial({ roughness: 0.43, metalness: 0.48, vertexColors: !0 });
  return t.name = "PFWeapon", ns.includes("vec3 finishCoat") && (t.onBeforeCompile = (s) => {
    s.uniforms.paintColor = { value: new l.Color(i.paint) }, s.uniforms.detailColor = { value: new l.Color(i.trim) }, s.uniforms.patternId = { value: e === 0 ? 0 : 1 + (e - 1) % 8 }, s.uniforms.seriesId = { value: i.series ?? 0 }, s.uniforms.variant = { value: i.variant ?? 0 }, s.uniforms.coatTime = Oi, s.uniforms.grain = { value: oi }, s.vertexShader = `attribute float substrate; varying float frameFinish; varying vec3 vMetal;
` + s.vertexShader.replace("#include <begin_vertex>", `#include <begin_vertex>
 vMetal=position; frameFinish=substrate;`), s.fragmentShader = `uniform sampler2D grain; varying float frameFinish; varying vec3 vMetal;
` + ns + `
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
        finishMetal=.23;finishRough=.29;
      }else if(frameFinish<2.5){
        diffuseColor.rgb*=1.+.14*grooves;
        finishMetal=.81;finishRough=.26;
      }else if(frameFinish<3.5){
        diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.45),.048);
        finishMetal=.035;finishRough=.31;
      }else if(frameFinish<4.5){
        diffuseColor.rgb*=1.+grainFade*(.16*cos(metalUv.y*420.)+.24*scuff);
        finishMetal=.71;finishRough=.37;
      }else{
        diffuseColor.rgb*=.72+.35*brushed;
        finishMetal=.018;finishRough=.79;
      }
    }
    `).replace("#include <roughnessmap_fragment>", `#include <roughnessmap_fragment>
    roughnessFactor=finishMetal<0.?clamp(.19+scratch*.68,.2,.62):finishRough+.07*grooves;
    `).replace("#include <metalnessmap_fragment>", `#include <metalnessmap_fragment>
    metalnessFactor=finishMetal<0.?.48+.2*smoothstep(.03,.25,length(diffuseColor.rgb)):finishMetal;
    `).replace("#include <normal_fragment_maps>", `#include <normal_fragment_maps>
    vec3 gx=dFdx(vViewPosition),gy=dFdy(vViewPosition);
    normal=normalize(normal+grainFade*.21*(normalize(gx+vec3(.000001))*dFdx(microSheen)+normalize(gy+vec3(.000001))*dFdy(microSheen)));
    `).replace("#include <emissivemap_fragment>", `#include <emissivemap_fragment>
    if(seriesId>.5){
      float glow=.46+.23*sin(4.*coatTime+vMetal.z*21.+variant);
      if(distance(vColor.rgb,detailColor)<.002)totalEmissiveRadiance+=detailColor*glow;
      if(distance(vColor.rgb,paintColor)<.002)totalEmissiveRadiance+=detailColor*.51*coatGlow;
    }
    else if(vColor.g>.91&&vColor.b<.45)totalEmissiveRadiance+=vec3(.69,1.,.05);
    vec3 reflected=reflect(-normalize(vViewPosition),normal);
    float edgeLight=pow(max(0.,1.-abs(dot(normal,normalize(vViewPosition)))),3.);
    vec3 reflection=vec3(.36,.65,.93)*smoothstep(.19,.78,reflected.y);
    reflection+=vec3(.19,.78,.99)*exp(-abs(reflected.x+.58)*18.);
    reflection+=vec3(.88,.31,.09)*exp(-abs(reflected.x-.73)*23.);
    totalEmissiveRadiance+=reflection*(.042+.24*edgeLight)*(.92-scratch*.42)+vec3(.027,.043,.071)*edgeLight;
    `);
  }), t;
});
function Fs(i) {
  const e = i.debug.onShaderError;
  i.debug.onShaderError = (t, s, o, n) => {
    const r = t.getShaderSource(n) ?? "";
    if (r.includes("PFWeapon") || r.includes("vec3 finishCoat")) for (const a of _s) a.onBeforeCompile = l.MeshStandardMaterial.prototype.onBeforeCompile, a.needsUpdate = !0;
    e?.(t, s, o, n);
  };
}
const Vo = new l.BoxGeometry();
function mi(i) {
  i.add(new l.HemisphereLight(15069951, 5863320, 1.65));
  const e = new l.DirectionalLight(11001855, 3.8);
  e.position.set(3, 5, 3), i.add(e);
  const t = new l.DirectionalLight(9296639, 5.1), s = new l.DirectionalLight(16750156, 1.9);
  s.position.set(-5, 0.9, 1.2), i.add(s), t.position.set(-5, 3, -4), i.add(t);
}
function Wo(i, e, t) {
  const s = [];
  function o(m, p, h, g, y, f = 0, b = 0, x = 0) {
    const S = m.index ? m.toNonIndexed() : m;
    S.rotateX(f), S.rotateY(b), S.rotateZ(x), S.translate(h, g, y);
    const E = new l.Color(p);
    i.paint && (p === re || p === 8743242 ? E.set(i.trim) : p === ie && E.lerp(new l.Color(i.paint), i.triple ? 0.34 : 0.13));
    const j = p === t || p === ie || p === 3292486 || p === 3422782;
    j && e && p !== t && E.lerp(new l.Color(ht[e].tint), 0.48), S.setAttribute("substrate", new l.BufferAttribute(new Float32Array(S.attributes.position.count).fill(j ? e : 0), 1));
    const k = new l.BufferAttribute(new Float32Array(S.attributes.position.count * 3), 3);
    for (let A = 0; A < k.count; A++) k.setXYZ(A, E.r, E.g, E.b);
    S.setAttribute("color", k), s.push(S);
  }
  function n(m, p, h, g, y, f, b, x = 0, S = 4e-3, E = 0) {
    const j = S ? new wt(y, f, b, 1, S) : Vo.clone().scale(y, f, b);
    o(j, m, p, h, g, x, 0, E);
  }
  function r(m, p, h, g, y) {
    o(new l.CylinderGeometry(g, g, y, 32), m, 0, p, h, Math.PI / 2);
  }
  function a() {
    return new l.Mesh(ct(s), _s[oe.indexOf(i)]);
  }
  function c(m, p, h, g = 4e-3) {
    const y = new l.Shape(h.map(([b, x]) => new l.Vector2(-b, x)));
    y.closePath();
    const f = new l.ExtrudeGeometry(y, { depth: p - g * 2, bevelEnabled: !0, bevelSegments: 3, bevelSize: g, bevelThickness: g });
    o(f, m, -p * 0.5 + g, 0, 0, 0, Math.PI / 2);
  }
  function d(m, p, h, g, y, f, b = 16) {
    o(new l.CylinderGeometry(y, y, f, b), m, p, h, g, 0, 0, Math.PI / 2);
  }
  return { box: n, barrel: r, mesh: a, profile: c, stud: d, part: o };
}
const ft = /* @__PURE__ */ new Map();
function qt(i) {
  const e = ot(i), t = [i.gun, e, i.scope, i.mod ?? 0, i.skin ?? 0].join(":"), s = ft.get(t);
  if (s) return s.clone();
  const o = oe[i.skin ?? 0] ?? oe[0], n = i.gun, r = ci(n), a = ii[n] === 1, c = Rs(n), d = ii[n] === 4, m = ii[n] === 5, p = o.paint || (e ? ht[e].tint : [6515052, 4409935, 7761499, 5529690, 6906701, 9149342, 4810864, 7685691, 7754042, 4346469, 7826265, 7640195, 5728084, 9602933, 3622990, 5854064, 5986130, 13752285, 8209968, 3172727][i.gun]), { box: h, barrel: g, mesh: y, profile: f, stud: b, part: x } = Wo(o, e, p), S = r ? 0.069 : d ? 0.098 : 0.085, E = r ? 0.068 : 0.089, j = E - me[i.gun].length, k = r ? j + 0.022 : [0, -0.346, -0.515, -0.545, -0.58, -0.776, -0.419, -0.59, -0.583, -0.49, 0, -0.566, -0.594, 0, -0.369, -0.399, -0.62, -0.803, -0.414, -0.515][n], A = (k + E) / 2;
  f(ie, 0.069, [[0.064, 8e-3], [0.079, -0.027], [0.05, -0.045], [0.066, -0.108], [0.095, -0.205], [0.09, -0.218], [-1e-3, -0.203], [-0.021, -0.085], [-0.035, -0.068], [-0.05, -0.068], [-0.064, -0.025]], 9e-3), f(D, 0.078, [[0.098, -0.203], [0.102, -0.223], [-4e-3, -0.211], [-9e-3, -0.192]]);
  for (let u = 0; u < 15; u++) h(3751490, 0, -0.091 - u * 68e-4, 0.017 + u * 18e-4, 0.072, 2e-3, 0.078, -0.14, 1e-3);
  if (f(ie, 0.031, [[-0.127, 0.01], [-0.118, -0.069], [-0.107, -0.085], [-0.016, -0.083], [-0.022, -0.075], [-0.098, -0.072], [-0.109, -0.065], [-0.107, 0]], 2e-3), f(D, 0.016, [[-0.063, -0.012], [-0.068, -0.046], [-0.081, -0.067], [-0.061, -0.057], [-0.05, -0.03], [-0.051, -0.01]], 2e-3), r) {
    f(3422782, 0.073, [[0.052, 8e-3], [0.056, -0.024], [-0.115, -0.026], [-0.132, -0.013], [-0.245, -9e-3], [-0.257, 3e-3], [-0.253, 0.013]], 4e-3), h(D, 0, 0.014, A, S - 2e-3, 0.014, E - k, 0, 5e-3), h(p, 0, 0.047, A, S, 0.057, E - k, 0, 0.011), h(ie, 0, 0.073, A, 0.044, 8e-3, E - k - 8e-3, 0, 3e-3), h(D, 0, 0.048, E + 1e-3, 0.05, 0.05, 9e-3, 0, 7e-3), h(4475212, 0, 0.045, E + 6e-3, 0.037, 0.038, 4e-3, 0, 4e-3), g(D, 0.049, E + 9e-3, 0.01, 4e-3), g(re, 0.049, E + 0.012, 7e-3, 2e-3), g(10113340, 0.049, E + 0.013, 35e-4, 3e-3);
    for (const u of [-1, 1]) {
      const v = u * 0.014;
      x(new l.CylinderGeometry(25e-4, 25e-4, 2e-3, 8), re, v, 0.032, E + 9e-3, Math.PI * 0.5), x(new l.CylinderGeometry(15e-4, 15e-4, 2e-3, 6), D, v, 0.032, E + 0.01, Math.PI * 0.5), h(ie, u * 0.024, 0.047, E + 3e-3, 3e-3, 0.041, 4e-3, 0, 1e-3), h(D, 0.018 * u, 0.079, 0.049, 0.015, 9e-3, 0.021, 0, 1e-3), h(14994569, 0.018 * u, 0.079, 0.06, 8e-3, 3e-3, 1e-3, 0, 0);
    }
    for (let u = 0; u < 5; u++) h(1383201, 0, 0.03 + u * 18e-4, E + 85e-4, 0.017, 7e-4, 1e-3, 0, 0);
    h(1383201, 0, 0.071, -0.069, 0.058, 0.017, 0.089, 0, 4e-3), h(7831169, 0, 0.074, -0.068, 0.053, 0.015, 0.077, 0, 5e-3), h(re, 0, 0.079, -0.033, 0.056, 5e-3, 0.014, 0, 2e-3);
    for (let u = 0; u < 6; u++) h(re, 0, 0.077, -0.143 - u * 0.016, 0.028, 25e-4, 0.01, 0, 1e-3);
    for (const u of [-1, 1]) {
      const v = S * 0.5 * u;
      for (const [w, M] of [[0.055, 10], [-0.182, 7]]) for (let L = 0; L < M; L++) h(1383201, v, 0.046, w - L * 8e-3, 3e-3, 0.042, 4e-3, -0.24, 1e-3), h(9145737, v, 0.046, w - L * 8e-3 + 24e-4, 32e-4, 0.042, 1e-3, -0.24, 0);
      for (let w = 0; w < 6; w++) h(D, v, -4e-3, -0.155 - w * 0.015, 5e-3, 0.017, 6e-3, 0, 1e-3);
      h(ie, v, 0.021, -0.048, 8e-3, 0.012, 0.09, 0, 3e-3), h(D, v, 2e-3, 7e-3, 0.014, 0.017, 0.033, -0.12, 4e-3);
      for (let w = 0; w < 5; w++) h(re, v + u * 7e-3, 3e-3, 0.019 - w * 5e-3, 3e-3, 0.013, 2e-3, -0.12, 1e-3);
      for (const w of [-0.099, -0.036, 0.037]) b(D, v, -5e-3, w, 6e-3, 7e-3), b(re, v + u * 4e-3, -5e-3, w, 37e-4, 2e-3, 6);
      for (let w = 0; w < 2; w++) h(ie, v, 0.048, -0.124 - w * 9e-3, 3e-3, 0.025, 4e-3, -0.45, 1e-3);
    }
    g(D, 0.05, j + 0.013, 0.023, 0.034), g(re, 0.05, j, 0.018, 9e-3), g(D, 0.05, j - 6e-3, 0.015, 4e-3), g(D, 0.012, k, 0.015, 0.019);
  } else {
    const u = d ? -0.17 : -0.157;
    if (d) {
      b(4409410, 0, -0.132, u, 0.105, 0.173, 26);
      for (const v of [-1, 1]) for (let w = 0; w < 4; w++) b(w % 2 ? ie : re, (0.087 + w * 2e-3) * v, -0.132, u, 0.1 - w * 0.023, 6e-3, 28);
    } else if (n !== 8 && n !== 18) {
      const v = a ? 0.057 : 0.094, w = c ? 0.137 : a ? 0.275 : 0.218, M = c ? 8e-3 : a ? -0.023 : 0.039;
      f(2238768, 0.057, [[u, -0.02], [u - 5e-3, -w * 0.6], [u - M, -w], [u - v - M, -w + 0.01], [u - v - 6e-3, -w * 0.6], [u - v, -0.012]], 6e-3);
      for (let L = 0; L < 4; L++) h(4409163, 0, -w * 0.54, u - v * 0.13 - L * v * 0.235 - M * 0.38, 0.063, w * 0.66, 6e-3, M / w, 2e-3);
      h(D, 0, -w, u - M - v / 2, 0.067, 0.017, v + 0.012, -0.08, 3e-3);
    }
    f(3292486, S, [[-0.27, 0.018], [-0.254, -0.044], [-0.138, -0.062], [-0.121, -0.028], [0.049, -0.031], [0.082, -6e-3], [0.085, 0.024]], 6e-3), g(ie, 0.04, -0.093, S * 0.52, 0.351), h(p, 0, 0.036, -0.089, S + 3e-3, 0.075, 0.347, 0, 0.014), g(D, 0.039, E + 0.079, 0.034, 0.198), f(ie, 0.073, [[0.113, 0.062], [0.24, 0.062], [0.336, 0.031], [0.336, -0.106], [0.292, -0.107], [0.159, -8e-3], [0.121, -5e-3]], 9e-3), h(D, 0, -0.036, 0.34, 0.084, 0.173, 0.025, 0.046, 6e-3);
    for (let v = 0; v < 10; v++) {
      const w = 0.302 + v * 4e-3;
      h(1514788, 0, 0.038 - v * 2e-3, w, 0.074, 6e-3, 2e-3, 0, 1e-3), h(ie, 0, -0.086 + v * 0.014, 0.352, 0.081, 6e-3, 4e-3, 0, 1e-3);
    }
    for (const v of [-1, 1]) {
      const w = 0.037 * v;
      b(re, w, 0.014, 0.214, 0.011, 8e-3, 12), b(D, w + v * 4e-3, 0.014, 0.214, 6e-3, 2e-3, 6), h(D, w, 6e-3, 0.282, 5e-3, 0.021, 0.064, 0.16, 2e-3);
      for (let M = 0; M < 7; M++) h(7503227, w + v * 3e-3, 0.011 - M * 14e-4, 0.258 + M * 8e-3, 2e-3, 0.013, 2e-3, 0.18, 0);
      h(2435632, v * 0.039, 0.049, 0.202, 5e-3, 0.022, 0.101, 0, 2e-3);
      for (let M = 0; M < 3; M++) h(M === 0 ? 13011526 : 5003100, v * 0.042, 0.049, 0.23 - M * 0.014, 2e-3, 0.016, 6e-3, 0.44, 6e-4);
    }
    h(p, 0, 0.055, 0.207, 0.079, 0.04, 0.176, 0, 0.015), g(4080972, 0.032, (k - 0.233) / 2, S * 0.56, -k - 0.227), g(ie, 0.032, (j + k) / 2, 0.022, k - j + 0.04), g(D, 0.032, j + 0.043, c ? 0.039 : 0.03, c ? 0.18 : 0.091), g(re, 0.032, j + 0.016, 0.032, 0.014), g(D, 0.032, j - 5e-3, 0.018, 9e-3);
    for (const v of [-1, 1]) {
      const w = (S * 0.5 + 2e-3) * v;
      for (let M = 0; M < Math.floor((-k - 0.246) / 0.031); M++) {
        const L = k + 0.014 + M * 0.031;
        h(ie, 0, 0.029, L, S + 5e-3, 0.095, 0.03, 0, 0.011), h(D, w, 0.039, L, 0.011, 0.022, 0.023, 0, 4e-3), h(re, w, 7e-3, L, 0.012, 0.024, 0.016, 0, 3e-3);
      }
      h(D, w, 0.046, -0.091, 0.011, 0.033, 0.145, 0, 7e-3), h(6976375, w + v * 6e-3, 0.046, -0.104, 4e-3, 0.024, 0.094, 0, 4e-3);
      for (const M of [-0.22, -0.167, -0.037, 0.044]) b(D, w, 0.016, M, 9e-3, 0.012), b(re, w + v * 6e-3, 0.016, M, 6e-3, 4e-3, 8), b(D, w + v * 9e-3, 0.016, M, 3e-3, 2e-3, 6);
      b(D, w, 0.045, 9e-3, 0.018, 0.019), h(ie, w + v * 0.013, 0.039, -5e-3, 0.014, 0.016, 0.044, 0.4, 3e-3), h(16738601, w + v * 0.016, 0.065, 0.016, 5e-3, 4e-3, 8e-3);
    }
    h(D, 0, 0.078, A, 0.053, 0.018, E - k);
    for (let v = E - 0.012; v > k + 0.01; v -= 0.016) h(4343882, 0, 0.089, v, 0.064, 0.012, 0.011, 0, 2e-3);
    h(ie, 0, 0.066, 0.088, 0.119, 0.018, 0.033, 0, 4e-3);
    for (let v = 0; v < 7; v++) h(D, 0, 0.064, 0.077 + v * 4e-3, 0.123, 0.016, 2e-3, 0, 1e-3);
  }
  if (i.gun === 5) {
    g(re, 0.032, j + 0.206, 0.042, 0.32), g(D, 0.032, j + 0.074, 0.063, 0.149);
    for (let u = 0; u < 5; u++) g(6124157, 0.032, j + 0.02 + u * 0.026, 0.066, 9e-3);
    for (const u of [-1, 1]) h(D, 0.063 * u, -0.021, -0.602, 0.034, 0.045, 0.36, 0.04, 0.01), h(p, 0.064 * u, -0.053, -0.735, 0.044, 0.084, 0.093, 0.12, 0.012), h(14987588, 0.047 * u, 0.054, -0.51, 0.012, 0.026, 0.148);
    h(p, 0, 0.082, 0.208, 0.081, 0.047, 0.155, 0, 0.014), b(re, 0.082, 0.027, -0.036, 0.025, 0.134), b(D, 0.16, 0.027, -0.036, 0.033, 0.047);
  }
  if (i.gun === 6 || i.gun === 7) {
    const u = i.gun === 6;
    g(D, 0.032, j + 0.054, u ? 0.034 : 0.044, 0.12);
    for (const v of [-1, 1]) {
      h(p, v * 0.046, 0.011, -0.14, 0.017, 0.089, 0.2, 0, 5e-3);
      for (let w = 0; w < 4; w++) h(u ? 8646382 : 16758373, v * 0.056, 0.015, -0.09 - w * 0.028, 5e-3, 0.051, 9e-3, -0.31);
    }
    u || h(D, 0, -0.116, -0.206, 0.087, 0.134, 0.112, 0.12, 0.012);
  }
  if (m) {
    const u = n === 8, v = n === 18, w = j + 0.037, M = -w - 0.24;
    g(re, 0.032, w + M * 0.5, 0.037, M), g(D, -0.048, w + M * 0.5 + 0.047, 0.032, M - 0.035);
    for (const L of [-1, 1]) if (v && (x(new l.CylinderGeometry(0.036, 0.036, M, 24), re, L * 0.037, 0.035, w + M * 0.5, Math.PI * 0.5), x(new l.CylinderGeometry(0.03, 0.03, 0.044, 24), D, L * 0.037, 0.035, w, Math.PI * 0.5), h(p, L * 0.056, -0.015, -0.293, 0.026, 0.057, 0.243, 0.07)), u || v) {
      h(D, 0.052 * L, 0.027, -0.139, 0.034, 0.104, 0.219, 0, 0.012);
      for (let P = 0; P < 4; P++) {
        const _ = -0.063 - 0.047 * P;
        x(new l.CylinderGeometry(0.018, 0.018, 0.104, 10), 9973283, 0.073 * L, 0.024, _), x(new l.CylinderGeometry(0.019, 0.019, 0.021, 10), 11635267, 0.073 * L, 0.079, _);
      }
    } else {
      h(5332587, 0.05 * L, -0.104, -0.209, 0.027, 0.175, 0.1, -0.06, 8e-3);
      for (let P = 0; P < 3; P++) h(15109170, 0.065 * L, -0.072 - P * 0.029, -0.204, 7e-3, 0.012, 0.084);
    }
    if (!v) {
      const L = u ? -0.449 : -0.376;
      h(u ? p : ie, 0, -0.016, L, 0.127, 0.123, 0.251, 0, 0.029);
      for (let P = 0; P < 10; P++) h(D, 0, -0.018, L + 0.098 - P * 0.022, 0.132, 0.124, 8e-3, 0, 4e-3);
      g(D, 0.033, j + 0.025, 0.046, 0.062), g(725525, 0.033, j - 0.01, 0.033, 0.013);
    }
  }
  if (n === 10) {
    h(D, 0, -0.224, 0.043, 0.081, 0.099, 0.085, -0.13, 9e-3), h(p, 0, -0.273, 0.048, 0.095, 0.026, 0.107);
    for (let u = 0; u < 4; u++) h(14526791, 0, 0.08, -0.212 - u * 0.022, 0.065, 0.01, 9e-3);
  }
  if (n === 13) {
    g(p, 0.018, -0.073, 0.081, 0.145);
    for (let u = 0; u < 6; u++) {
      const v = u * Math.PI / 3;
      x(new l.CylinderGeometry(0.015, 0.015, 0.129, 12), ie, 0.07 * Math.cos(v), 0.018 + 0.07 * Math.sin(v), -0.068, Math.PI * 0.5);
    }
    h(re, 0, 0.087, -0.257, 0.047, 0.015, 0.307), h(p, 0, -0.015, -0.293, 0.071, 0.047, 0.253, 0, 0.012), h(D, 0, 0.086, 0.049, 0.026, 0.05, 0.037, -0.47);
  }
  if (n === 11 || n === 12) {
    const u = n === 12;
    h(p, 0, 0.092, 0.218, 0.088, 0.05, 0.159, 0.05, 0.015);
    for (const v of [-1, 1]) {
      h(p, v * 0.046, 0.016, -0.398, 0.029, 0.092, 0.259, 0, 0.016);
      for (let w = 0; w < 6; w++) h(D, v * 0.062, 0.033, -0.31 - w * 0.032, 9e-3, 0.025, 0.02, 0.4);
      u && h(D, v * 0.049, -0.051, -0.62, 0.022, 0.035, 0.272, 0.058);
    }
    u ? g(D, 0.032, j + 0.101, 0.031, 0.18) : h(ie, 0, 0.109, -0.124, 0.043, 0.056, 0.218, 0, 0.012);
  }
  if (n === 14) {
    g(1777700, 0.032, j + 0.116, 0.046, 0.239);
    for (let u = 0; u < 4; u++) g(re, 0.032, j + 0.025 + u * 0.01, 0.047, 4e-3);
  }
  if (n === 15) {
    h(2696761, 0, 0.066, -0.237, 0.103, 0.08, 0.28, 0, 0.022), h(D, 0, 0.108, -0.229, 0.063, 0.024, 0.299);
    for (const u of [-1, 1]) {
      for (let v = 0; v < 6; v++) h(11175420, u * 0.054, 0.073, -0.121 - v * 0.037, 9e-3, 0.029, 0.013, 0.21);
      h(p, u * 0.048, -0.037, -0.326, 0.023, 0.163, 0.072, -0.29, 0.018);
    }
  }
  if (n === 16) {
    for (let u = 0; u < 6; u++) {
      const v = Math.PI * u / 3;
      x(new l.CylinderGeometry(0.021, 0.021, 0.41, 14), re, 0.061 * Math.cos(v), 0.031 + 0.061 * Math.sin(v), j + 0.205, Math.PI * 0.5);
    }
    for (const u of [0.059, 0.158, 0.33]) g(D, 0.032, j + u, 0.091, 0.042);
    h(p, 0, 0.096, -0.338, 0.137, 0.071, 0.312, 0, 0.016);
  }
  if (n === 17 || n === 19) {
    const u = n === 17;
    for (const v of [-1, 1]) {
      h(p, v * 0.052, 0.05, u ? -0.637 : -0.397, 0.041, 0.107, u ? 0.81 : 0.39, 0, 0.019), h(D, v * 0.073, 0.061, -0.398, 0.012, 0.056, 0.284, 0, 8e-3);
      for (let w = 0; w < 7; w++) h(u ? 13958983 : 6416127, v * 0.081, 0.066, -0.303 - w * 0.031, 7e-3, 0.029, 0.013, 0.27);
      h(D, v * 0.051, 0.022, j + 0.069, 0.063, 0.153, 0.156, 0, 0.014), h(u ? yi : 8388607, v * 0.051, 0.022, j + 0.015, 0.067, 0.145, 0.015);
    }
  }
  if (i.mod === 1) {
    const u = r ? 0.016 : -0.314;
    h(2964285, 0, r ? -0.13 : -0.079, u, 0.082, 0.14, 0.076, 0.12, 0.014);
    for (let v = 0; v < 5; v++) h(re, 0, (r ? -0.1 : -0.058) - 0.016 * v, u, 0.085, 6e-3, 0.079, 0.12);
  }
  if ((n === 8 || n === 18) && i.mod && i.mod >= 2) g(i.mod === 2 ? 11830343 : ie, -0.048, j + 0.071, 0.036, 0.16);
  else if (i.mod === 2 || i.mod === 3) {
    const u = r ? -0.222 : d ? -0.22 : c ? -0.137 : a ? -0.265 : -0.216, v = r ? 0.046 : d ? -0.17 : a ? -0.168 : -0.226, w = i.mod === 3 ? 0.091 : 0.028;
    h(D, 0, u - w * 0.35, v, 0.084, w, 0.091, 0, 9e-3), h(i.mod === 2 ? 14195256 : 7374221, 0, u - w * 0.83, v, 0.091, 0.012, 0.1);
  }
  let R = 0;
  if (i.scope === 1) {
    const u = r ? 0.081 : 0.097;
    h(D, 0, u, k + 0.023, 0.028, 0.012, 0.025, 0, 2e-3), h(ie, 0, u + 0.013, k + 0.023, 0.012, 0.026, 0.015, 0, 3e-3), g(yi, u + 0.02, k + 0.032, 33e-4, 4e-3), h(ie, 0, u, E - 0.032, 0.065, 0.012, 0.034, 0, 3e-3);
    for (const v of [-1, 1]) {
      h(D, 0.0215 * v, u + 9e-3, E - 0.029, 0.022, 0.025, 0.025, 0, 3e-3);
      for (let w = 0; w < 4; w++) h(ie, 0.0215 * v, u + 2e-3 + w * 5e-3, E - 0.015, 0.02, 15e-4, 2e-3, 0, 0);
      x(new l.CylinderGeometry(31e-4, 31e-4, 3e-3, 16), yi, 0.018 * v, u + 0.015, E - 0.013, Math.PI / 2);
    }
  } else {
    const u = i.scope === 8 ? 0.35 : i.scope === 5 ? 0.26 : 0.129;
    h(D, 0, 0.097, -0.038, 0.052, 0.04, 0.102);
    const v = (w, M, L, P, _) => x(Go(L, P, _), w, 0, 0.145, M);
    v(D, -0.046, 0.031, 0.038, u * 0.78), R = -0.046 + u * 0.43 + 0.038;
    for (const w of [-1, 1]) {
      const M = -0.046 + w * u * 0.43;
      v(ie, M, 0.039, 0.055, 0.064);
      for (let L = 0; L < 7; L++) v(L === 1 ? 11235653 : L === 5 ? re : D, M + 0.014 - L * 6e-3, 0.053, 0.056, 24e-4);
      v(1514273, M + w * 0.033, 0.04, 0.054, 9e-3), v(re, M + w * 0.038, 0.0405, 0.0425, 2e-3);
      for (let L = 0; L < 32; L++) {
        const P = L * Math.PI / 16;
        h(L % 4 === 0 ? 12762289 : 5594470, Math.sin(P) * 0.047, 0.145 + Math.cos(P) * 0.047, M + w * 0.038, 16e-4, L % 4 === 0 ? 6e-3 : 32e-4, 9e-4, 0, 0, -P), L % 4 === 0 && h(D, Math.sin(P) * 0.055, 0.145 + Math.cos(P) * 0.055, M + 0.02, 9e-3, 2e-3, 0.013, 0, 7e-4, -P);
      }
    }
    for (const w of [-1, 1]) {
      b(ie, w * 0.048, 0.145, -0.035, 0.022, 0.028, 28), b(re, w * 0.064, 0.145, -0.035, 0.019, 5e-3, 28), b(D, w * 0.067, 0.145, -0.035, 0.012, 3e-3, 8);
      for (let M = 0; M < 5; M++) h(M === 2 ? 16625458 : 9213851, w * 0.039, 0.139 + M * 4e-3, -0.012, 3e-3, 15e-4, M === 2 ? 0.012 : 6e-3, 0, 0);
    }
    x(new l.CylinderGeometry(0.024, 0.024, 0.035, 32), ie, 0, 0.195, -0.04);
    for (let w = 0; w < 4; w++) x(new l.CylinderGeometry(0.025, 0.025, 2e-3, 32), re, 0, 0.21 - w * 6e-3, -0.04);
  }
  if (o.paint) for (const u of [-1, 1]) {
    for (let w = 0; w < 3; w++) h(o.trim, (S / 2 + 3e-3) * u, 0.041, -0.06 - 0.025 * w, 7e-3, 0.048, 9e-3, -0.44, 1e-3);
    if (o.series) {
      const w = S * 0.5 + 0.013, M = o.variant ?? 0, L = r ? 0.8 : 1, P = u * w;
      if (b(D, P, 0.036, -0.018, 0.036, 0.032), b(o.trim, u * (w + 0.017), 0.036, -0.018, 0.029, 8e-3), b(o.paint, u * (w + 0.022), 0.036, -0.018, 0.022, 6e-3), o.series === 1) for (let _ = 0; _ < 3 + M; _++) {
        const Z = (0.07 + 0.036 * Math.sin(Math.PI * (_ + 1) / (4 + M)) + 7e-3 * M) * L, N = new l.OctahedronGeometry(1).scale(0.015, Z * 0.59, 0.026);
        x(N, _ % 2 ? o.paint : o.trim, P + u * 8e-3, 0.055 + Z * 0.22, -0.119 + _ * 0.031, 0.45, 0, -u * 0.19);
      }
      else if (o.series === 2) {
        for (let _ = 0; _ < 4 + M; _++) {
          const Z = new l.Shape(), N = L * (0.088 + _ * 8e-3);
          Z.moveTo(0, 0), Z.bezierCurveTo(0.014, 0.028, 0.043, N * 0.7, 0.024, N), Z.quadraticCurveTo(-0.022, N * 0.43, 0, 0);
          const ze = new l.ExtrudeGeometry(Z, { depth: 6e-3, bevelEnabled: !1, curveSegments: 7 });
          x(ze.rotateY(-Math.PI / 2), _ % 2 ? o.paint : o.trim, P + u * 6e-3, 0.04, 0.031 - 0.027 * _, 0.84, 0, -u * 0.3);
        }
        x(new l.IcosahedronGeometry(0.019, 0), o.trim, u * (w + 0.029), 0.036, -0.018);
      } else if (o.series === 3) {
        const _ = u * (w + 0.023);
        for (let Z = 0; Z < 2 + Math.floor(M / 2); Z++) {
          const N = L * (0.046 + Z * 0.018), ze = new l.TorusGeometry(N, 39e-4, 6, 40, Math.PI * (1.34 + 0.1 * Z));
          x(ze.rotateZ(0.44 + Z * 2.7), o.trim, _, 0.049, -0.018, 0, Math.PI / 2);
          const it = 0.44 + Z * 2.7;
          x(new l.OctahedronGeometry(0.011), o.trim, _, 0.049 + Math.sin(it) * N, -0.018 - Math.cos(it) * N);
        }
        x(new l.IcosahedronGeometry(0.021, 1), o.trim, _, 0.036, -0.018);
      } else {
        const _ = 3 + (o.series - 4) % 6, Z = u * (w + 0.026);
        b(D, Z, 0.036, -0.018, 0.021, 4e-3, _);
        for (let N = 0; N < _; N++) {
          const ze = 2 * Math.PI * N / _ + o.series * 0.71;
          h(o.trim, Z + u * 25e-4, 0.036 + 0.013 * Math.cos(ze), -0.018 + 0.013 * Math.sin(ze), 2e-3, 0.01, 4e-3, ze + 0.27, 7e-4);
        }
        b(o.trim, Z + u * 3e-3, 0.036, -0.018, 5e-3 + 1e-3 * M, 5e-3, _);
      }
      continue;
    }
    if (!o.triple) continue;
    const v = S / 2 + 0.012;
    b(o.trim, u * v, 0.036, -0.036, 0.029, 0.03), b(1526915, u * (v + 0.016), 0.036, -0.036, 0.016, 5e-3);
    for (let w = 0; w < 7; w++) {
      const M = new l.Shape(), L = (0.216 - 0.013 * w) * (r ? 0.82 : 1);
      M.moveTo(0, 0), M.bezierCurveTo(0.039, 0.032, 0.029, L * 0.68, -9e-3, L), M.bezierCurveTo(-0.01, L * 0.63, -0.045, 0.045, 0, 0);
      const P = new l.ExtrudeGeometry(M, { depth: 4e-3, curveSegments: 9, bevelSegments: 2, bevelThickness: 1e-3, bevelSize: 1e-3 });
      x(P.rotateY(Math.PI * 0.5), w === 0 ? o.trim : w % 2 ? 16383487 : 11919615, u * (v + 3e-3 * w), 0.045, -0.042 + 6e-3 * w, 0.59 + w * 0.142, u * 0.29, -u * 0.148);
    }
  }
  const T = y();
  if (R && T.add(Ho(R)), ft.size >= 20) {
    const u = ft.keys().next().value;
    ft.get(u).geometry.dispose(), ft.delete(u);
  }
  return ft.set(t, T), T.clone();
}
let Yt;
const mt = /* @__PURE__ */ new Map();
function Hi() {
  return Yt || (Yt = new l.WebGLRenderer({ antialias: !0, alpha: !0 }), Fs(Yt)), Yt;
}
function Ni(i) {
  const e = JSON.stringify(i);
  if (mt.has(e)) return mt.get(e);
  const t = Hi();
  t.setSize(840, 360, !1);
  const s = new l.Scene();
  mi(s);
  const o = qt(i);
  o.rotation.set(0.04, 1.28, -0.05);
  const n = new l.Box3().setFromObject(o);
  o.position.sub(n.getCenter(new l.Vector3()));
  const r = n.getSize(new l.Vector3()), a = Math.max(r.x * 1.08, r.y * 2.45), c = new l.OrthographicCamera(-a / 2, a / 2, a * 3 / 14, -a * 3 / 14, 0.01, 10);
  c.position.z = 3, s.add(o), t.render(s, c);
  const d = t.domElement.toDataURL();
  return mt.size >= 60 && mt.delete(mt.keys().next().value), mt.set(e, d), d;
}
function Jo(i, e) {
  const t = document.createElement("dialog");
  t.className = "turntable";
  const s = oe[e.skin ?? 0], o = me[e.gun].name;
  t.setAttribute("aria-label", "Inspect " + o), t.innerHTML = `<header><div><small>${s.paint ? s.name + " &nbsp; / &nbsp; " : ""}${ht[ot(e)].name} &nbsp; / &nbsp; ${e.scope}×</small><h2>${o}</h2></div><button class="row" aria-label="Close inspection">Close</button></header>
   <div class="spin"></div>
   <footer><span>Drag to rotate</span><label>Zoom <input type="range" min="70" max="275" value="100" step="1"></label><button class="row">Reset</button></footer>`, i.append(t), t.showModal();
  const n = Hi(), r = n.domElement, a = t.querySelector(".spin"), c = t.querySelector("input"), [d, m] = t.querySelectorAll("button"), p = new l.Scene(), h = new l.PerspectiveCamera(26, 1, 0.01, 20);
  mi(p);
  const g = new l.DirectionalLight(16773335, 2.45);
  g.position.set(-1, 1.8, 3.9), p.add(g);
  const y = qt(e), f = new l.Group(), b = new l.Box3().setFromObject(y);
  y.position.sub(b.getCenter(new l.Vector3()));
  const x = b.getSize(new l.Vector3());
  f.add(y), p.add(f), a.append(r);
  let S = 1.19, E = 0.12, j = 0, k = 0, A = 0;
  r.onpointerdown = (T) => {
    j = T.clientX, k = T.clientY, r.setPointerCapture(T.pointerId);
  }, r.onpointermove = (T) => {
    r.hasPointerCapture(T.pointerId) && (S += (T.clientX - j) * 9e-3, E = l.MathUtils.clamp(E + (T.clientY - k) * 8e-3, -1.56, 1.56), j = T.clientX, k = T.clientY);
  }, r.onwheel = (T) => {
    T.preventDefault(), c.value = String(Number(c.value) * Math.exp(-T.deltaY * 19e-4));
  }, m.onclick = () => {
    S = 1.19, E = 0.12, c.value = "100";
  }, d.onclick = () => t.close(), t.onclose = () => t.remove();
  const R = (T) => {
    if (!i.isConnected || !t.open || r.parentNode !== a) {
      r.parentNode === a && (r.onpointerdown = r.onpointermove = r.onwheel = null);
      return;
    }
    if (requestAnimationFrame(R), T - A < 15) return;
    A = T;
    const u = a.clientWidth, v = a.clientHeight;
    if (!u || !v) return;
    const w = Math.min(2, 2560 / Math.max(u, v));
    (r.width !== Math.floor(u * w) || r.height !== Math.floor(v * w)) && n.setSize(u * w, v * w, !1), h.aspect = u / v, h.zoom = Number(c.value) * 0.01, h.position.z = Math.max(x.z / h.aspect, x.y + 0.08, x.z * 0.43) * 2.65, h.updateProjectionMatrix(), f.rotation.set(E, S, -0.035, "ZXY"), g.position.x = 2.2 * Math.sin(T * 83e-5), Oi.value = T * 1e-3, n.render(p, h);
  };
  requestAnimationFrame(R);
}
function je(i, e, t, s, o, n) {
  return { name: i, level: e, cloth: t, plate: s, tape: o, visor: n };
}
const et = [je("Rooftop", 1, 2238770, 12371141, 13106706, 16766260), je("Icebreaker", 2, 1916240, 14742527, 5172735, 5619711), je("Furnace", 3, 3415588, 9517101, 16737827, 16751399), je("Ronin", 4, 2301736, 3946813, 16724827, 16718149), je("Outrider", 5, 4801079, 11770999, 16628850, 16757827), je("Koi", 6, 1518389, 15855066, 16733218, 5373907), je("Orchid", 7, 3679819, 7492220, 16749805, 13600767), je("Vesper", 8, 2106417, 3487820, 10267391, 7047167), je("Biosphere", 9, 1653555, 5803891, 8519578, 2752485), je("Quicksilver", 10, 4344147, 13687014, 16121855, 13236735), je("Black Lotus", 12, 2366766, 1447203, 15421676, 16733324), je("Gold Rush", 15, 1645341, 11896648, 16764266, 16756009)];
function Wt(i, e = 1 / 0) {
  return Number.isInteger(i) && !!et[i] && et[i].level <= e;
}
const Ko = new l.PlaneGeometry(2, 2);
function Pi(i = !1) {
  const e = new l.ShaderMaterial({ transparent: !0, blending: l.AdditiveBlending, depthWrite: !1, uniforms: { phase: { value: 0 }, seed: { value: 0 }, impact: { value: i } }, vertexShader: `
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
      if(impact){
        float index=floor(a*2.7);
        float speed=.39+.51*fract(sin(147.9*index+seed)*304.5);
        float radius=(.11+phase)*speed;
        spark=exp(-abs(fract(a*2.7)-.5)*39.-abs(r-radius)*24.)*2.;
      }
      float core=exp(-r*(impact?16.:9.));
      float bloom=exp(-r*4.5)*(1.-smoothstep(.59,.99,r));
      float plume=burst*exp(-r*4.)*(impact?.32:1.75);
      vec3 c=vec3(1.,.32,.055)*(bloom*.72+plume)+vec3(1.,.75,.42)*(core*2.8+spark);
      gl_FragColor=vec4(c,power);
      #include <colorspace_fragment>
    }` }), t = new l.Mesh(Ko, e);
  return t.visible = !1, t.scale.setScalar(i ? 0.34 : 0.24), t;
}
function rs(i, e, t, s) {
  i.material.uniforms.phase.value = l.MathUtils.clamp((1 - e) / (1 - s), 0, 1), i.material.uniforms.seed.value = t * 2.39996;
}
const z = 1053723, ge = 2172722, J = 3686220, Re = 7568775, Xe = 14738915, ae = 12974860, pe = 2105638, Ut = 4736580, $e = 987928, as = /* @__PURE__ */ new Map();
function qs(i, e = !1) {
  const t = e ? -i - 1 : i, s = as.get(t);
  if (s) return s;
  const o = et[i] ?? et[0], n = new l.MeshStandardMaterial({ vertexColors: !0, roughness: 0.74, metalness: 0.06, side: l.DoubleSide });
  return n.userData.textile = !0, n.onBeforeCompile = (r) => {
    r.uniforms.clothTint = { value: new l.Color(o.cloth) }, r.uniforms.plateTint = { value: new l.Color(o.plate) }, r.uniforms.safetyTint = { value: new l.Color(e ? 16732970 : o.tape) }, r.uniforms.lensTint = { value: new l.Color(e ? 16749100 : o.visor) }, r.uniforms.suitStyle = { value: i % 4 }, r.uniforms.hostile = { value: e ? 1 : 0 }, r.vertexShader = `attribute float panelType; varying float zone; varying vec3 vFabric;
` + r.vertexShader.replace("#include <begin_vertex>", `#include <begin_vertex>
 vFabric=position; zone=panelType;`), r.fragmentShader = `varying float zone; varying vec3 vFabric; uniform vec3 clothTint,plateTint,safetyTint,lensTint; uniform float suitStyle,hostile;
` + r.fragmentShader.replace("#include <color_fragment>", `#include <color_fragment>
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
      if(shell)diffuseColor.rgb=plateTint;
      if(tape)diffuseColor.rgb=safetyTint;
      if(shield)diffuseColor.rgb=lensTint*.12;
      float abrasion=visibleThread*(.39*grain+.31*knit+.15*ripstop);
      // Tumbled hide, suede piping and moulded rubber take light differently.
      vec2 pores=uv*712.;
      float visibleGrain=1.-smoothstep(.85,3.8,length(fwidth(pores)));
      float dotGrid=1.-smoothstep(.16,.33,length(fract(uv*338.)-.5));
      float skinGrain=fract(89.391*fract(dot(floor(pores+sin(pores.yx*.93)*.61),vec2(.07877,.85319))))-.5;
      if(glove){
        abrasion=visibleGrain*(rubberGrip?dotGrid*.35:skinGrain*.38+grain*.14);
        diffuseColor.rgb=mix(diffuseColor.rgb,clothTint,rubberGrip?.035:.14);
        diffuseColor.rgb*=.87+abrasion;
      }else diffuseColor.rgb*=1.+abrasion*(shell||steel?.38:shield?0.:1.);
    `).replace("#include <roughnessmap_fragment>", `#include <roughnessmap_fragment>
      roughnessFactor=shield?.088:steel?.245:shell?.48+.15*abrasion:.71-.2*abrasion;
      if(glove)roughnessFactor=(rubberGrip?.49:napa?.42:.82)-abrasion*.36;
    `).replace("#include <metalnessmap_fragment>", `#include <metalnessmap_fragment>
      metalnessFactor=shield?.91:steel?.82:shell?.44:.04;
    `).replace("#include <normal_fragment_maps>", `#include <normal_fragment_maps>
      vec3 fibre=dFdx(vViewPosition)+dFdy(vViewPosition);
      if(!shield)normal=normalize(normal+fibre/max(length(fibre),.00001)*abrasion*(shell?.06:.17));
    `).replace("#include <emissivemap_fragment>", `#include <emissivemap_fragment>
      vec3 eyeDir=normalize(vViewPosition);
      float edge=pow(max(0.,1.-abs(dot(normal,eyeDir))),3.);
      if(tape)totalEmissiveRadiance+=safetyTint*(.57+hostile*1.6);
      if(shield){
        vec3 ray=reflect(-eyeDir,normal);
        float sky=smoothstep(-.04,.36,ray.y);
        float tower=fract(sin(floor(ray.x*35.)*17.27)*378.27);
        float facade=step(ray.y,tower*.38-.03);
        float led=step(.76,fract(ray.x*87.))*step(.57,fract(ray.y*53.))*facade;
        float strip=exp(-abs(ray.y-.36+ray.x*.14)*51.);
        totalEmissiveRadiance+=lensTint*(.18+sky*.96+led*.57+strip*1.28+hostile*.7)*(1.-.7*facade)+vec3(.44,.67,.91)*(strip+edge);
      }
      totalEmissiveRadiance+=vec3(.028,.046,.069)*edge+hostile*vec3(.025,.027,.039);
    `);
  }, as.set(t, n), n;
}
function Dt(i, e, t = !1) {
  const s = qs(e, t);
  i.traverse((o) => {
    o instanceof l.Mesh && o.material?.userData?.textile && (o.material = s);
  });
}
class Yo {
  parts = [];
  add(e, t) {
    const s = e.index ? e.toNonIndexed() : e;
    s.deleteAttribute("uv");
    const o = new l.Color(t), n = new l.BufferAttribute(new Float32Array(s.attributes.position.count * 3), 3);
    for (let a = 0; a < n.count; a++) n.setXYZ(a, o.r, o.g, o.b);
    s.setAttribute("color", n);
    const r = t === ge ? 1 : t === Xe ? 2 : t === ae ? 3 : t === Re ? 4 : t === 16711538 ? 5 : t === pe ? 6 : t === Ut ? 7 : t === $e ? 8 : 0;
    s.setAttribute("panelType", new l.BufferAttribute(new Float32Array(n.count).fill(r), 1)), this.parts.push(s);
  }
  shell(e, t, s = 0, o = 20) {
    const n = [], r = [];
    for (let d = 0; d < t.length; d++) {
      const [m, p, h, g = 0, y = 0] = t[d];
      for (let f = 0; f < o; f++) {
        const b = f / o * Math.PI * 2, x = s * (Math.sin(b * 5 + d * 0.8) + 0.6 * Math.cos(b * 8 - d * 1.14));
        if (n.push(y + Math.sin(b) * p * (1 + x), m + x * 0.068, g - Math.cos(b) * h * (1 + x)), d === 0) continue;
        const S = (d - 1) * o + f, E = (d - 1) * o + (f + 1) % o;
        r.push(S, S + o, E, E, S + o, E + o);
      }
    }
    const a = (t.length - 1) * o;
    for (let d = 1; d < o - 1; d++) r.push(0, d, d + 1, a, a + d + 1, a + d);
    const c = new l.BufferGeometry();
    c.setAttribute("position", new l.Float32BufferAttribute(n, 3)), c.setIndex(r), c.computeVertexNormals(), this.add(c, e);
  }
  pad(e, t, s, o = [0, 0, 0], n = 6e-3) {
    const r = new wt(...s, 1, n);
    r.rotateX(o[0]), r.rotateY(o[1]), r.rotateZ(o[2]), this.add(r.translate(...t), e);
  }
  patch(e, t, s, o = 9e-3) {
    const n = new l.Shape(t.map(([a, c]) => new l.Vector2(a, c)));
    n.closePath();
    const r = new l.ExtrudeGeometry(n, { depth: o, bevelSegments: 1, bevelSize: 15e-4, bevelThickness: 15e-4 });
    this.add(r.translate(0, 0, s), e);
  }
  visor() {
    const e = (o, n) => {
      const r = Math.abs(o), a = -0.048 + 0.036 * r + 0.021 * Math.exp(-o * o * 54);
      return [0.116 * o, a + (0.032 + 0.013 * r - a) * n, -0.204 + 0.051 * o * o + 8e-3 * (2 * n - 1) ** 2];
    }, t = new l.PlaneGeometry(1, 1, 44, 10), s = t.attributes.position;
    for (let o = 0; o < s.count; o++) s.setXYZ(o, ...e(-2 * s.getX(o), s.getY(o) + 0.5));
    t.computeVertexNormals(), this.add(t, 16711538);
    for (const o of [0, 1]) {
      const n = Array.from({ length: 25 }, (r, a) => e(a / 12 - 1, o));
      this.piping(z, n, 6e-3), this.piping(J, n.map(([r, a, c]) => [r, a - 2e-3, c - 5e-3]), 15e-4);
    }
  }
  oval(e, t, s, o = 0) {
    this.add(new l.SphereGeometry(1, 14, 10).scale(...s).rotateX(o).translate(...t), e);
  }
  piping(e, t, s = 3e-3) {
    const o = new l.CatmullRomCurve3(t.map((n) => new l.Vector3(...n)));
    this.add(new l.TubeGeometry(o, t.length * 3, s, 7, !1), e), this.oval(e, t.at(-1), [s, s, s]);
  }
  stitch(e, t, s = 72e-5, o = 58e-4) {
    const n = new l.CatmullRomCurve3(t.map((a) => new l.Vector3(...a))), r = Math.max(1, Math.floor(n.getLength() / o));
    for (let a = 0; a < r; a++) {
      const c = n.getPointAt(a / r), d = n.getPointAt((a + 0.61) / r), m = new l.CylinderGeometry(s, s, c.distanceTo(d), 5, 1, !0), p = new l.Quaternion().setFromUnitVectors(new l.Vector3(0, 1, 0), d.clone().sub(c).normalize()), h = c.lerp(d, 0.5);
      this.add(m.applyQuaternion(p).translate(h.x, h.y, h.z), e);
    }
  }
  digit(e, t, s) {
    const o = new l.CatmullRomCurve3(t.map((y) => new l.Vector3(...y))), n = [[0, 0.94], [0.13, 1.08], [0.217, 1.025], [0.25, 1.04], [0.283, 0.99], [0.32, 0.93], [0.36, 1.01], [0.43, 1.04], [0.56, 0.915], [0.58, 0.86], [0.601, 0.82], [0.627, 0.86], [0.64, 0.91], [0.71, 0.92], [0.775, 0.88], [0.802, 0.78], [0.83, 0.79], [0.88, 0.8], [0.93, 0.755], [0.972, 0.59], [0.992, 0.35], [1, 0.035]], r = 18, a = [], c = [], d = new l.Vector3(), m = new l.Vector3(), p = new l.Vector3(), h = new l.Vector3();
    for (const [y, [f, b]] of n.entries()) {
      const x = o.getPointAt(f);
      o.getTangentAt(f, m), y || d.set(0, 0, 1), Math.abs(d.dot(m)) > 0.97 && d.set(1, 0, 0), p.crossVectors(m, d).normalize(), d.crossVectors(p, m).normalize();
      for (let S = 0; S < r; S++) {
        const E = S * 2 * Math.PI / r, j = (T) => Math.sign(T) * Math.pow(Math.abs(T), 0.83 + f * 0.16), k = 1 - 0.18 * Math.max(0, Math.sin(E)) * (1 - f);
        if (h.copy(x).addScaledVector(d, j(Math.cos(E)) * s * b).addScaledVector(p, j(Math.sin(E)) * s * b * k), a.push(h.x, h.y, h.z), !y) continue;
        const A = (y - 1) * r + S, R = (y - 1) * r + (S + 1) % r;
        c.push(A, R, A + r, R, R + r, A + r);
      }
    }
    const g = new l.BufferGeometry();
    g.setAttribute("position", new l.Float32BufferAttribute(a, 3)), g.setIndex(c), g.computeVertexNormals(), this.add(g, e);
  }
  mesh() {
    return new l.Mesh(ct(this.parts), qs(0));
  }
}
const ls = /* @__PURE__ */ new Map();
function Be(i, e) {
  let t = ls.get(i);
  if (!t) {
    const s = new Yo();
    e(s), t = s.mesh(), ls.set(i, t);
  }
  return t.clone();
}
const Zo = () => Be("hood", (i) => {
  i.shell(z, [[-0.128, 0.134, 0.123, 0.032], [-0.07, 0.154, 0.147, 0.037], [0.012, 0.15, 0.164, 0.024], [0.09, 0.143, 0.163, 0.012], [0.153, 0.11, 0.128, 0.03], [0.197, 0.052, 0.085, 0.044], [0.21, 0.012, 0.02, 0.055]], 0.036, 28), i.shell(ge, [[0.04, 0.148, 0.176, 9e-3], [0.092, 0.147, 0.17, 0.011], [0.165, 0.096, 0.141, 0.04], [0.202, 0.045, 0.089, 0.059], [0.211, 8e-3, 0.023, 0.064]], 0.018, 26), i.piping(J, [[0, 0.047, -0.169], [0, 0.154, -0.109], [0, 0.207, 0.04], [0, 0.16, 0.164], [0, 0.016, 0.195]], 25e-4), i.patch(J, [[-0.099, 0.02], [0.099, 0.02], [0.079, -0.077], [0.034, -0.123], [-0.031, -0.123], [-0.082, -0.081]], -0.15, 0.098), i.patch(z, [[-0.124, 0.05], [0, 0.09], [0.124, 0.05], [0.092, -0.041], [0.03, -0.076], [-0.03, -0.076], [-0.092, -0.041]], -0.164, 0.07), i.patch(1384230, [[-0.091, -0.031], [0, -0.061], [0.091, -0.031], [0.044, -0.111], [0, -0.135], [-0.044, -0.111]], -0.168, 0.044), i.visor(), i.shell(z, [[0.048, 0.144, 0.186, 1e-3], [0.062, 0.148, 0.194, 3e-3], [0.094, 0.139, 0.174, 8e-3], [0.139, 0.116, 0.14, 0.012]], 0.019, 36), i.patch(z, [[-0.038, -0.049], [0, -0.021], [0.038, -0.049], [0.04, -0.083], [0.023, -0.122], [-0.023, -0.122], [-0.04, -0.083]], -0.192, 0.051), i.patch(J, [[-0.031, -0.052], [0, -0.03], [0.031, -0.052], [0.023, -0.076], [-0.023, -0.076]], -0.197, 0.01);
  for (let e = 0; e < 5; e++) i.pad(e === 4 ? Re : J, [0, -0.079 - e * 8e-3, -0.194], [0.051 - e * 4e-3, 35e-4, 4e-3]);
  for (const e of [-1, 1]) {
    i.piping(J, [[0, 0.054, -0.193], [0.076 * e, 0.058, -0.162], [0.128 * e, 0.05, -0.101], [0.143 * e, 0.014, -0.055]], 3e-3), i.piping(ge, [[0.093 * e, 0.14, -0.066], [0.136 * e, 0.101, -0.071], [0.159 * e, 0.026, -0.058], [0.164 * e, -0.086, -0.072]], 0.012), i.pad(z, [e * 0.071, -0.077, -0.161], [0.066, 0.072, 0.052], [0.14, -e * 0.38, -e * 0.32], 0.016), i.oval(J, [e * 0.075, -0.077, -0.182], [0.036, 0.035, 0.015]), i.oval(z, [e * 0.075, -0.077, -0.187], [0.03, 0.03, 0.014]);
    for (let t = -3; t <= 3; t++) i.pad(t === 0 ? Re : ge, [e * 0.075, -0.077 + t * 6e-3, -0.201 + 8e-4 * t * t], [0.048 - t * t * 2e-3, 28e-4, 3e-3], [0, 0, 0.24 * e]);
    i.pad(ae, [e * 0.105, -0.039, -0.159], [5e-3, 0.014, 6e-3]), i.patch(ge, [[e * 0.15, 0.039], [e * 0.1, 0.024], [e * 0.095, -0.047], [e * 0.055, -0.121], [e * 0.162, -0.123]], -0.141, 0.105), i.piping(ae, [[e * 0.118, 0.028, -0.153], [e * 0.104, -0.041, -0.152], [e * 0.068, -0.114, -0.142]], 6e-3), i.piping(J, [[e * 0.08, -0.041, -0.171], [e * 0.044, -0.064, -0.174], [0, -0.126, -0.174]], 4e-3);
    for (let t = 0; t < 3; t++) i.pad(z, [e * (0.046 - t * 5e-3), -0.079 - t * 9e-3, -0.172], [0.021, 4e-3, 4e-3], [0, 0, e * 0.55]);
    i.pad(J, [0.146 * e, 2e-3, -0.018], [0.027, 0.1, 0.079], [0.26, 0, 0], 0.01);
    for (let t = 0; t < 4; t++) i.pad(Re, [0.161 * e, 0.024 - t * 0.013, -0.012], [4e-3, 3e-3, 0.041], [0.26, 0, 0]);
    i.oval(z, [e * 0.139, -6e-3, 0], [0.021, 0.058, 0.043]);
  }
}), Xo = () => Be("jacket", (i) => {
  i.shell(ge, [[-0.09, 0.194, 0.145], [0.01, 0.169, 0.13], [0.052, 0.179, 0.147], [0.091, 0.161, 0.132], [0.19, 0.197, 0.133], [0.27, 0.23, 0.155], [0.33, 0.242, 0.145], [0.377, 0.204, 0.123], [0.42, 0.104, 0.108]], 0.045), i.shell(z, [[0.18, 0.199, 0.151], [0.283, 0.242, 0.169], [0.31, 0.237, 0.17], [0.36, 0.196, 0.137]], 0.02), i.shell(ae, [[0.36, 0.118, 0.128], [0.423, 0.159, 0.154], [0.471, 0.164, 0.169]], 0.058), i.shell(z, [[0.337, 0.157, 0.15], [0.385, 0.185, 0.164], [0.415, 0.178, 0.182], [0.443, 0.188, 0.181]], 0.047), i.shell(ge, [[0.425, 0.149, 0.153], [0.454, 0.176, 0.162], [0.478, 0.161, 0.148], [0.49, 0.129, 0.124]], 0.047, 34);
  for (const e of [-1, 1]) {
    i.pad(z, [e * 0.065, 0.158, -0.16], [0.114, 0.119, 0.052], [0.05, 0, e * 0.08], 0.012);
    for (let t = 0; t < 4; t++) i.pad(ge, [e * 0.065, 0.124 + t * 0.023, -0.189], [0.106, 0.015, 8e-3], [0, 0, e * 0.08]), i.pad(J, [e * 0.062, 0.124 + t * 0.023, -0.194], [3e-3, 0.014, 3e-3]);
    i.pad(Re, [e * 0.137, 0.195, -0.187], [0.037, 0.033, 0.01], [0, 0, -e * 0.19]), i.pad(z, [e * 0.137, 0.195, -0.193], [0.026, 0.018, 6e-3], [0, 0, -e * 0.19]);
    for (let t = 0; t < 7; t++) i.pad(J, [e * (0.155 + 3e-3 * t), 0.304 + 0.012 * t, -0.167], [0.027, 2e-3, 3e-3], [0, 0, -e * 0.19]);
    for (let t = 0; t < 3; t++) i.pad(z, [e * 0.072, 0.165 + 0.031 * t, 0.224], [0.118, 0.022, 0.015]);
  }
  i.pad(J, [0, 0.21, 0.157], [0.264, 0.34, 0.094], [0, 0, 0.04], 0.033), i.pad(z, [0, 0.22, 0.209], [0.22, 0.216, 0.024]), i.pad(ae, [0, 0.278, 0.222], [0.127, 0.011, 3e-3]), i.shell(z, [[-0.04, 0.206, 0.153], [0.017, 0.205, 0.157]]), i.pad(Re, [0, -0.011, -0.157], [0.083, 0.049, 0.015]), i.pad(z, [0, -0.011, -0.166], [0.065, 0.033, 0.011]), i.pad(ae, [0, -0.011, -0.173], [0.038, 6e-3, 3e-3]), i.pad(J, [0, 0.212, -0.159], [9e-3, 0.357, 0.01]);
  for (const e of [-1, 1]) {
    i.patch(Xe, [[e * 0.061, 0.349], [e * 0.132, 0.392], [e * 0.244, 0.35], [e * 0.194, 0.276], [e * 0.137, 0.266]], -0.152, 0.064), i.pad(z, [e * 0.147, 0.226, -0.151], [0.049, 0.366, 0.022], [0, 0, -e * 0.19]), i.pad(Re, [e * 0.153, 0.261, -0.166], [0.054, 0.064, 0.014], [0, 0, -e * 0.19]), i.pad(z, [e * 0.153, 0.261, -0.176], [0.037, 0.044, 9e-3], [0, 0, -e * 0.19]), i.pad(ae, [e * 0.146, 0.19, -0.17], [0.029, 0.056, 0.012], [0, 0, -e * 0.19]), i.piping(z, [[e * 0.124, 0.382, -0.127], [e * 0.179, 0.411, -0.03], [e * 0.169, 0.328, 0.13], [e * 0.115, 0.117, 0.194]], 0.024), i.piping(z, [[e * 0.072, 0.398, -0.164], [e * 0.061, 0.315, -0.195], [e * 0.079, 0.217, -0.182]], 5e-3), i.pad(Re, [e * 0.079, 0.215, -0.183], [8e-3, 0.037, 8e-3]);
    for (let t = 0; t < 2; t++) i.pad(z, [e * (0.082 + t * 0.072), 0.031, -0.146 + t * 0.033], [0.066, 0.118, 0.062], [0, -e * 0.25, 0], 0.014), i.pad(J, [e * (0.082 + t * 0.072), 0.071, -0.175 + t * 0.033], [0.06, 0.044, 0.024], [0, -e * 0.25, 0]);
    i.pad(Xe, [e * 0.049, 0.28, -0.176], [0.016, 0.057, 6e-3], [0, 0, -0.55]);
  }
});
function Qo(i) {
  return Be("thigh" + i, (e) => {
    e.shell(ge, [[-0.44, 0.079, 0.084], [-0.373, 0.088, 0.09], [-0.347, 0.102, 0.107], [-0.31, 0.091, 0.106], [-0.205, 0.108, 0.122], [-0.115, 0.115, 0.126], [-0.065, 0.106, 0.114], [2e-3, 0.097, 0.096], [0.068, 0.068, 0.068]], 0.043), e.shell(z, [[-0.19, 0.115, 0.129], [-0.155, 0.117, 0.132]]), e.pad(J, [i * 0.096, -0.219, 0], [0.056, 0.184, 0.16], [0.09, 0, i * 0.042], 0.019), e.pad(z, [i * 0.126, -0.169, -5e-3], [0.016, 0.061, 0.159], [0.09, 0, 0]), e.pad(ae, [i * 0.137, -0.15, -0.025], [4e-3, 0.012, 0.077], [0.09, 0, 0]), e.pad(z, [i * 0.065, -0.25, -0.094], [0.04, 0.188, 0.029], [0.03, 0, i * -0.093]), e.pad(Re, [i * 0.063, -0.264, -0.111], [0.039, 0.044, 8e-3]), e.pad(z, [i * 0.063, -0.264, -0.118], [0.023, 0.024, 4e-3]), e.piping(J, [[i * 0.044, -0.06, -0.095], [i * 0.012, -0.208, -0.124], [-i * 0.046, -0.359, -0.087]], 3e-3), e.shell(z, [[-0.381, 0.095, 0.105], [-0.354, 0.106, 0.113]]);
  });
}
function en(i) {
  return Be("shin" + i, (e) => {
    e.shell(ge, [[-0.39, 0.06, 0.073], [-0.32, 0.074, 0.073], [-0.296, 0.07, 0.07], [-0.234, 0.079, 0.084, 0.013], [-0.146, 0.089, 0.092, 0.013], [-0.066, 0.078, 0.079], [0, 0.081, 0.083], [0.047, 0.07, 0.078]], 0.05), e.oval(z, [0, 0, -0.052], [0.092, 0.108, 0.064]), e.patch(J, [[-0.079, 0.054], [-0.052, 0.093], [0.054, 0.093], [0.079, 0.054], [0.068, -0.053], [0.035, -0.086], [-0.035, -0.086], [-0.068, -0.053]], -0.116, 0.044), e.patch(1382688, [[-0.058, 0.048], [0, 0.068], [0.059, 0.048], [0.047, -0.043], [0, -0.066], [-0.047, -0.043]], -0.12), e.pad(ae, [0, 0.029, -0.124], [0.062, 9e-3, 5e-3]), e.shell(z, [[-0.174, 0.09, 0.097, 0.014], [-0.14, 0.093, 0.099, 0.013]]), e.shell(ae, [[-0.263, 0.08, 0.087, 9e-3], [-0.219, 0.085, 0.091, 0.01]], 0.018), e.pad(z, [i * 0.055, -0.246, -0.059], [0.039, 0.108, 0.018], [0, -i * 0.5, 0]), e.shell(z, [[-0.381, 0.075, 0.078], [-0.316, 0.079, 0.083]]);
  });
}
function tn(i) {
  return Be("shoe" + i, (e) => {
    e.shell(z, [[-0.083, 0.074, 0.153, -0.069], [-0.055, 0.081, 0.164, -0.065], [-0.04, 0.08, 0.16, -0.065]]), e.shell(Xe, [[-0.069, 0.082, 0.162, -0.065], [-0.039, 0.084, 0.166, -0.065], [-0.018, 0.079, 0.154, -0.061]]), e.shell(ge, [[-0.022, 0.08, 0.16, -0.061], [6e-3, 0.077, 0.155, -0.061], [0.036, 0.075, 0.128, -0.046], [0.059, 0.071, 0.089, -7e-3], [0.095, 0.075, 0.074, 3e-3]], 0.025), e.pad(z, [0, 9e-3, -0.178], [0.127, 0.05, 0.083], [0.28, 0, 0], 0.023);
    for (let t = 0; t < 5; t++) {
      const s = -0.139 + t * 0.022, o = 0.041 + t * 8e-3;
      e.piping(t === 4 ? ae : Xe, [[-0.045, o - 0.012, s], [0, o, s + 4e-3], [0.045, o - 0.012, s + 0.013]], 4e-3);
    }
    for (const t of [-1, 1]) e.pad(Xe, [t * 0.066, 0.017, -0.057], [0.02, 0.051, 0.098], [-0.49, 0, 0]), e.pad(ae, [t * 0.079, 0.016, -0.05], [9e-3, 0.019, 0.084], [-0.49, 0, 0]);
    e.pad(ae, [0, 0.071, 0.069], [0.04, 0.068, 0.012]);
  });
}
class Us {
  model = new l.Group();
  joints = [-1, 1].map((e) => {
    const t = new l.Group(), s = new l.Group(), o = new l.Group();
    return t.add(Qo(e), s), s.position.y = -0.428, s.add(en(e), o), o.position.y = -0.397, o.add(tn(e)), { hip: t, knee: s, ankle: o, side: e };
  });
  firstPerson;
  constructor(e = !1) {
    this.firstPerson = e, e ? this.model.add(Be("waist", (t) => {
      t.shell(z, [[-0.128, 0.175, 0.094], [-0.029, 0.222, 0.153], [0.09, 0.205, 0.148], [0.227, 0.202, 0.152], [0.379, 0.19, 0.156]], 0.036), t.shell(J, [[0.049, 0.221, 0.16], [0.098, 0.213, 0.163]]), t.pad(z, [0, 0.07, -0.16], [0.133, 0.075, 0.037]), t.pad(Re, [0, 0.074, -0.183], [0.081, 0.036, 0.014]);
    })) : this.model.add(Be("hips", (t) => {
      t.shell(z, [[-0.139, 0.12, 0.099], [-0.094, 0.193, 0.139], [0.011, 0.199, 0.143], [0.083, 0.167, 0.128]], 0.025), t.shell(J, [[0.019, 0.201, 0.154], [0.051, 0.201, 0.156]]);
    }));
    for (const { hip: t } of this.joints) this.model.add(t);
  }
  pose(e, t, s, o = 0, n = 0, r = 0) {
    const a = this.firstPerson ? 0 : Math.max(0, 1 - t - s - o - r);
    this.model.position.y = 0.902 - 0.031 * a - 0.019 * t * Math.abs(Math.cos(e));
    for (const { hip: c, knee: d, ankle: m, side: p } of this.joints) {
      const h = p * Math.sin(e), g = Math.max(0, p * Math.cos(e)), y = 0.14 + a * (0.31 - p * 0.08) + g * 0.99 * t + s * (p < 0 ? 1.12 : 0.59) + o * 0.77 + r * 2.15, f = (this.firstPerson ? 0.37 : 0.07) + p * 0.095 + a * (0.16 - p * 0.32) + t * (h * 0.61 + g * 0.31) + s * (p < 0 ? 1.03 : 0.31) + o * (0.72 + h * 0.42) + r * 1.14;
      c.position.set(p * (this.firstPerson ? 0.135 : 0.106), 0, 0), c.rotation.set(f, p * -0.09, p * (0.063 + 0.054 * a) + n * h * 0.31), d.rotation.x = -y, m.rotation.x = y - f - s * 0.24 - g * t * 0.41, m.rotation.y = -p * 0.055;
    }
  }
}
const sn = new l.Vector3(0, -1, 0), wi = new l.Vector3();
function St(i, e, t, s) {
  wi.subVectors(t, e), i.position.copy(e), i.scale.y = wi.length() / s, i.quaternion.setFromUnitVectors(sn, wi.normalize());
}
const Is = () => Be("upper arm", (i) => {
  i.shell(ge, [[-0.323, 0.066, 0.069], [-0.278, 0.081, 0.073], [-0.245, 0.074, 0.071], [-0.172, 0.092, 0.087], [-0.028, 0.105, 0.102], [0.038, 0.086, 0.084], [0.074, 0.042, 0.042]], 0.052), i.shell(Xe, [[-0.132, 0.101, 0.102], [-0.094, 0.11, 0.113], [-0.04, 0.116, 0.111], [0.027, 0.1, 0.104], [0.052, 0.08, 0.08]], 0.022), i.shell(z, [[-0.184, 0.102, 0.101], [-0.14, 0.097, 0.097]]);
  for (const e of [-1, 1]) {
    i.pad(z, [e * 0.109, -0.067, 0], [0.012, 0.094, 0.102], [0.14, 0, 0], 5e-3), i.pad(J, [e * 0.116, -0.067, 0], [7e-3, 0.083, 0.086], [0.14, 0, 0]);
    for (let t = 0; t < 3; t++) i.pad(t === 2 ? ae : Xe, [e * 0.121, -0.061 + t * 9e-3, t * 0.01 - 0.01], [4e-3, 0.032, 6e-3], [0.68, 0, 0]);
    for (const t of [-0.095, -0.038]) i.oval(Re, [e * 0.121, t, -0.031], [2e-3, 35e-4, 35e-4]);
  }
  i.shell(ae, [[-0.164, 0.103, 0.103], [-0.154, 0.103, 0.103]]);
}), vi = () => Be("sleeve", (i) => {
  i.shell(ge, [[-0.321, 0.052, 0.055], [-0.246, 0.061, 0.061], [-0.19, 0.071, 0.074], [-0.136, 0.069, 0.077], [-0.089, 0.08, 0.078], [-0.029, 0.073, 0.076], [0.017, 0.067, 0.067]], 0.054), i.shell(ge, [[-0.227, 0.065, 0.067], [-0.199, 0.071, 0.075], [-0.147, 0.082, 0.08], [-0.11, 0.079, 0.084], [-0.066, 0.084, 0.085], [-0.033, 0.079, 0.083]], 0.032), i.shell(z, [[-0.312, 0.058, 0.06], [-0.256, 0.065, 0.064], [-0.23, 0.069, 0.071]], 0.018), i.shell(ae, [[-0.263, 0.069, 0.07], [-0.258, 0.069, 0.071]], 0.01), i.shell(J, [[-0.292, 0.065, 0.066], [-0.282, 0.066, 0.067]]), i.shell(pe, [[-0.333, 0.047, 0.049], [-0.317, 0.059, 0.059], [-0.307, 0.061, 0.061], [-0.303, 0.059, 0.06], [-0.298, 0.062, 0.063], [-0.285, 0.063, 0.065]], 0.01, 32);
  for (const e of [-0.311, -0.303, -0.297]) i.shell($e, [[e - 1e-3, 0.063, 0.064], [e + 1e-3, 0.063, 0.064]], 0.01, 32);
  for (const e of [-0.273, -0.266, -0.248, -0.238]) i.shell(2962749, [[e - 1e-3, 0.069, 0.071], [e + 1e-3, 0.069, 0.071]]);
  for (const e of [-1, 1]) {
    i.piping(ge, [[e * 0.063, -0.231, 0], [e * 0.079, -0.139, 0], [e * 0.081, -0.047, 0.024]], 5e-3), i.pad(z, [e * 0.064, -0.245, 1e-3], [0.017, 0.06, 0.054], [0.1, 0, -e * 0.13], 6e-3), i.pad(Re, [e * 0.073, -0.246, 1e-3], [5e-3, 0.05, 0.047], [0.1, 0, -e * 0.13]), i.pad(z, [e * 0.077, -0.246, 1e-3], [5e-3, 0.042, 0.041], [0.1, 0, -e * 0.13]);
    for (let t = 0; t < 6; t++) i.pad(t < 4 ? ae : J, [e * 0.082, -0.259 + t * 5e-3, 1e-3], [1e-3, 2e-3, 0.024 - 3e-3 * (t % 3)], [0.1, 0, -e * 0.13]);
    i.pad(z, [0, -0.153, e * 0.078], [0.084, 0.117, 0.014], [-e * 0.075, 0, 0], 6e-3), i.pad(J, [0, -0.157, e * 0.087], [0.071, 0.085, 0.011], [-e * 0.075, 0, 0], 4e-3);
    for (let t = 0; t < 3; t++) i.pad(z, [0, -0.134 - t * 0.013, e * 0.094], [0.044, 6e-3, 3e-3]);
    i.pad(ae, [0.019, -0.178, e * 0.095], [0.024, 7e-3, 3e-3]);
  }
}), Ne = 8750980;
function cs(i, e, t, s) {
  i.shell(z, [[t - 0.075, 0.026, 0.037, s + 0.022, e * 0.048], [t - 0.054, 0.041, 0.067, s + 0.014, e * 0.054], [t - 0.021, 0.042, 0.083, s + 8e-3, e * 0.058], [t + 0.017, 0.04, 0.078, s + 4e-3, e * 0.055], [t + 0.047, 0.037, 0.07, s - 8e-3, e * 0.054], [t + 0.066, 0.018, 0.052, s - 9e-3, e * 0.051]]), i.oval(pe, [e * 0.061, t - 0.013, s + 0.039], [0.038, 0.055, 0.052], -0.45), i.oval(Ut, [e * 0.09, t, s], [0.019, 0.05, 0.058], -0.31), i.oval(z, [e * 0.099, t, s], [0.012, 0.035, 0.041], -0.31);
  for (let o = 0; o < 3; o++) i.pad(o === 2 ? ae : J, [e * 0.111, t + 0.015 - o * 0.013, s], [4e-3, 5e-3, 0.033], [0.18, 0, 0]);
  for (const o of [-1, 1]) {
    const n = t + o * 0.029;
    i.piping(Ne, [[e * 0.089, n, s + 0.063], [e * 0.103, n, s + 0.04], [e * 0.105, n, s + 0.015], [e * 0.103, n, s - 0.018]], 145e-5);
  }
}
function on(i) {
  return Be("grip" + i, (e) => {
    cs(e, 1, -0.114, 0.024);
    for (let t = 0; t < 4; t++) {
      const s = -0.052 - t * 0.036, o = t === 0 ? -0.078 : -0.047 + t * 8e-3;
      e.digit(pe, [[0.064, s, 0.028], [0.055, s, o + 0.024], [0.032, s, o], [1e-3, s - 3e-3, o], [-0.034, s - 4e-3, o + 0.013]], t === 3 ? 0.015 : 0.0174), e.oval(J, [0.071, s, o + 0.035], [0.015, 0.016, 0.024]), e.oval(ge, [0.054, s, o + 2e-3], [0.017, 0.014, 0.014]);
    }
    e.shell(pe, [[-0.193, 0.031, 0.024, 0.104, 0.06], [-0.168, 0.052, 0.04, 0.109, 0.056], [-0.146, 0.057, 0.044, 0.107, 0.049], [-0.119, 0.061, 0.042, 0.104, 0.032], [-0.096, 0.065, 0.037, 0.098, 0.021], [-0.077, 0.063, 0.031, 0.089, 9e-3], [-0.058, 0.056, 0.025, 0.085, 8e-3], [-0.041, 0.039, 0.017, 0.077, 6e-3], [-0.032, 0.023, 0.011, 0.068, 9e-3]], 9e-3, 36), e.digit(pe, [[0.036, -0.104, 0.112], [-0.013, -0.078, 0.102], [-0.046, -0.057, 0.069], [-0.051, -0.047, 0.031], [-0.048, -0.041, -0.021]], 0.021), e.piping($e, [[0.079, -0.083, 0.095], [0.044, -0.066, 0.115], [8e-3, -0.064, 0.115], [-0.031, -0.066, 0.102], [-0.059, -0.06, 0.069], [-0.065, -0.047, 0.019]], 25e-4), e.stitch(Ne, [[0.082, -0.091, 0.108], [0.047, -0.075, 0.122], [4e-3, -0.074, 0.12], [-0.04, -0.073, 0.099], [-0.065, -0.058, 0.056]]), e.patch($e, [[-0.011, -0.11], [0.013, -0.092], [0.047, -0.095], [0.081, -0.114], [0.088, -0.146], [0.068, -0.165], [0.029, -0.158], [3e-3, -0.139]], 0.125, 0.017);
    for (let t = 0; t < 4; t++) {
      const s = 9e-3 + t * 0.0185, o = Math.sin(t * 0.92) * 0.011;
      e.pad(pe, [s, -0.128 + o, 0.144], [0.016, 0.031 + o, 0.011], [0.045, 0.04, 0.4], 5e-3), e.pad(t === 1 ? J : $e, [s + 1e-3, -0.127 + o, 0.15], [0.011, 0.023 + o, 4e-3], [0.045, 0.04, 0.4], 18e-4);
    }
    e.stitch(Ne, [[0.014, -0.141, 0.144], [0.037, -0.151, 0.153], [0.067, -0.157, 0.151], [0.089, -0.148, 0.136]], 8e-4);
    for (let t = 0; t < 3; t++) e.pad(t === 0 ? ae : Re, [0.067 - t * 7e-3, -0.145, 0.154], [3e-3, 9e-3, 15e-4], [0, 0, -0.43], 6e-4);
    if (i) {
      e.oval(z, [-0.036, -0.054, i], [0.085, 0.045, 0.081], 0.1), e.oval(pe, [-0.078, -0.029, i + 0.019], [0.039, 0.061, 0.077], -0.44), e.digit(pe, [[-0.094, -0.046, i + 0.065], [-0.09, 7e-3, i + 9e-3], [-0.075, 0.032, i - 0.043], [-0.061, 0.042, i - 0.111]], 0.024), e.oval(Ut, [-0.091, 0.02, i - 0.033], [0.018, 0.021, 0.036], 0.36), e.oval(Ut, [-0.102, -0.012, i + 0.031], [0.022, 0.03, 0.047], 0.49), e.piping(z, [[-0.111, -0.037, i + 0.082], [-0.119, -7e-3, i + 0.05], [-0.114, 0.011, i + 9e-3], [-0.107, 0.023, i - 0.034], [-0.085, 0.031, i - 0.085]], 3e-3), e.piping(Ne, [[-0.109, -0.041, i + 0.087], [-0.124, -0.012, i + 0.046], [-0.119, 5e-3, i + 0.01], [-0.11, 0.017, i - 0.033], [-0.089, 0.027, i - 0.077]], 16e-4), e.stitch(Ne, [[-0.107, -0.048, i + 0.093], [-0.123, -0.026, i + 0.058], [-0.121, -5e-3, i + 0.019], [-0.112, 0.014, i - 0.027]]);
      for (let t = 0; t < 3; t++) e.pad($e, [-0.105 + t * 3e-3, 0.012 + t * 5e-3, i - 0.026 - t * 9e-3], [0.011, 0.028, 6e-3], [0.47, 0.15, 0.2], 2e-3);
      for (let t = 0; t < 4; t++) {
        const s = i - 0.05 + 0.032 * t;
        e.digit(pe, [[-0.077, -0.047, s], [-0.015, -0.069, s], [0.047, -0.053, s], [0.066, -0.011, s], [0.056, 0.036 - t * 6e-3, s]], t === 3 ? 0.014 : 0.0165), e.oval(J, [-0.041, -0.076, s], [0.026, 0.018, 0.014]), e.pad(t === 1 ? ae : z, [-0.115, -0.024 + t * 9e-3, i + 0.058 - t * 5e-3], [9e-3, 4e-3, 0.021], [0.43, 0.2, 0], 2e-3);
      }
    } else {
      cs(e, -1, -0.12, -0.015), e.shell(pe, [[-0.158, 0.032, 0.046, 1e-3, -0.07], [-0.126, 0.04, 0.064, -2e-3, -0.067], [-0.09, 0.042, 0.064, -8e-3, -0.068], [-0.061, 0.034, 0.057, -0.029, -0.069], [-0.039, 0.021, 0.036, -0.052, -0.066]], 0.012, 30), e.digit(pe, [[-0.085, -0.106, 0.037], [-0.088, -0.073, 3e-3], [-0.075, -0.047, -0.035], [-0.064, -0.039, -0.073], [-0.056, -0.035, -0.106], [-0.05, -0.036, -0.133]], 0.0198), e.oval($e, [-0.096, -0.068, -8e-3], [0.011, 0.021, 0.031], 0.64);
      for (let t = 0; t < 4; t++) e.pad(t === 0 ? J : pe, [-0.106 + t * 17e-4, -0.078 + t * 5e-3, -1e-3 - t * 7e-3], [4e-3, 0.022, 5e-3], [0.66, 0.08, 0.28], 15e-4);
      e.piping($e, [[-0.107, -0.091, 0.027], [-0.102, -0.062, -0.014], [-0.089, -0.044, -0.045], [-0.078, -0.038, -0.079], [-0.067, -0.034, -0.112]], 22e-4), e.stitch(Ne, [[-0.11, -0.098, 0.023], [-0.108, -0.07, -0.012], [-0.093, -0.049, -0.045], [-0.081, -0.043, -0.078], [-0.07, -0.039, -0.111]]);
      for (let t = 0; t < 3; t++) e.oval($e, [-0.093, -0.093 - t * 0.028, -0.04 + t * 7e-3], [0.017, 0.014, 0.025], 0.42), e.oval(pe, [-0.103, -0.093 - t * 0.028, -0.04 + t * 7e-3], [9e-3, 0.01, 0.02], 0.42);
      for (let t = 0; t < 4; t++) {
        const s = -0.09 - t * 0.028, o = -0.072 + t * 0.011;
        e.digit(pe, [[-0.065, s, 4e-3], [-0.074, s, o + 0.023], [-0.05, s, o], [0.013, s, o], [0.056, s, o + 0.022]], t === 3 ? 0.013 : 0.015), e.oval(J, [-0.077, s, o + 0.019], [0.017, 0.013, 0.018]);
      }
    }
  });
}
function Vi(i, e = !1) {
  return Be((e ? "bar" : "open") + i, (t) => {
    t.shell(pe, [[-0.073, 0.04, 0.031, 0.011], [-0.045, 0.051, 0.035, 2e-3], [-0.018, 0.057, 0.032], [0.019, 0.059, 0.03], [0.045, 0.055, 0.024, -4e-3], [0.065, 0.044, 0.015, -8e-3]]), t.stitch(Ne, [[-0.04, -0.012, 0.03], [-0.027, 0.023, 0.037], [0, 0.029, 0.036], [0.027, 0.023, 0.037], [0.04, -0.012, 0.03]], 85e-5);
    for (let s = 0; s < 4; s++) t.pad($e, [(s - 1.5) * 0.021, 0.014, 0.039], [0.015, 0.035, 0.01], [0.21, 0, (1.5 - s) * 0.063], 5e-3);
    t.oval(z, [0, 5e-3, 0.024], [0.05, 0.048, 0.015]);
    for (let s = 0; s < 4; s++) {
      const o = (s - 1.5) * 0.021;
      t.piping(J, [[o, -0.032, 0.035], [o, 1e-3, 0.04], [o * 1.14, 0.038, 0.024]], 3e-3);
    }
    t.oval(Ut, [0, -6e-3, 0.032], [0.04, 0.032, 0.011]);
    for (let s = 0; s < 4; s++) {
      const o = i * (s - 1.5) * 0.027, n = [0.087, 0.097, 0.088, 0.07][s], r = [0.014, 0.014, 0.0135, 0.012][s];
      t.digit(pe, e ? [[o, 0.036, -4e-3], [o, 0.059, -0.032], [o, 0.056, -0.072], [o, 0.025, -0.104], [o, -0.014, -0.106], [o, -0.033, -0.086]] : [[o, 0.036, -4e-3], [o * 1.14, 0.056 + n * 0.29, -9e-3], [o * 1.28, 0.05 + n * 0.79, -0.024], [o * 1.35, 0.043 + n, -0.049]], r), t.oval(z, [o, 0.04, 0.017], [r, 0.019, 0.013], -0.14), e ? (t.oval(J, [o, 0.057, -0.018], [r * 0.8, 9e-3, 0.015], 0.54), t.piping(Ne, [[o - r * 0.67, 0.049, 2e-3], [o, 0.052, 2e-3], [o + r * 0.67, 0.049, 2e-3]], 9e-4)) : t.oval(J, [o * 1.14, 0.061 + n * 0.27, 2e-3], [r * 0.83, 0.015, 7e-3], -0.23), t.pad(s === 0 ? ae : J, [o, 0.04, 0.03], [0.012, 4e-3, 3e-3]);
    }
    t.oval(pe, [-i * 0.044, -0.019, -8e-3], [0.025, 0.035, 0.029]), t.digit(pe, [[-i * 0.04, -0.026, -3e-3], [-i * 0.065, -2e-3, -0.018], e ? [-i * 0.058, -0.045, -0.046] : [-i * 0.089, 0.02, -0.029], e ? [-i * 0.047, -0.022, -0.085] : [-i * 0.103, 0.046, -0.053]], 0.018);
    for (const s of [-1, 1]) t.piping(Ne, [[s * 0.038, -0.039, 0.025], [s * 0.04, -0.013, 0.032], [s * 0.036, 0.013, 0.034], [s * 0.03, 0.024, 0.033]], 13e-4);
    for (const s of [0, 1]) t.pad(s ? z : ae, [0, -0.015 + s * 0.01, 0.043], [0.04, 5e-3, 3e-3], [0, 0, -0.21]);
  });
}
function nn() {
  const i = new l.Group(), e = [-1, 1].map((n) => {
    const r = Vi(n, !0), a = vi(), c = Is();
    r.position.set(n * 0.245, 0, 0.055);
    const d = r.position.clone().add(new l.Vector3(0, -0.064, 8e-3));
    return i.add(r, a, c), { side: n, forearm: a, upper: c, wrist: d };
  }), t = new l.Vector3(), s = new l.Vector3();
  function o(n, r) {
    if (i.visible = !!n, !n) return;
    const { x: a, y: c, z: d, yaw: m } = n.anchor;
    i.position.set(a, c, d), i.rotation.y = m;
    for (const { side: p, forearm: h, upper: g, wrist: y } of e) s.set(p * 0.2, r + 1.398 - c, 0.46 - 0.074 * n.lift), t.lerpVectors(s, y, 0.5), t.x += p * (0.075 + 0.125 * n.lift), t.y -= 0.192 * n.lift, t.z += 0.06 * (1 - n.lift), St(g, s, t, 0.32), St(h, t, y, 0.314);
  }
  return { model: i, pose: o };
}
function hs(i) {
  const e = new l.Group(), t = vi();
  return St(t, new l.Vector3(i * 0.1, -0.356, 0.155), new l.Vector3(0, -0.057, 0.011), 0.314), e.add(t, Vi(i)), e;
}
function Gs(i) {
  return [0, -0.29, -0.34, -0.38, -0.389, -0.435, -0.31, -0.362, -0.4, -0.347, 0, -0.377, -0.39, 0, -0.31, -0.302, -0.427, -0.439, -0.31, -0.35][i];
}
function Ri(i) {
  const e = Gs(i);
  return [e ? new l.Vector3(-0.105, -0.08, e + 0.076) : new l.Vector3(-0.087, -0.143, 0.046), new l.Vector3(0.065, -0.163, 0.109)];
}
function Os(i, e) {
  const t = new l.Group();
  if (t.add(on(Gs(i.gun))), e) {
    const s = [new l.Vector3(-0.48, -0.385, 0.267), new l.Vector3(0.364, -0.356, 0.447)];
    Ri(i.gun).forEach((o, n) => {
      const r = vi();
      St(r, s[n], o, 0.314), t.add(r);
    });
  }
  return t;
}
const rn = new l.Vector3(), xi = new l.BoxGeometry(), an = new l.MeshBasicMaterial({ color: z }), ds = new l.MeshBasicMaterial({ color: 16730663 }), ln = new l.MeshBasicMaterial({ color: 6745343 }), ki = new l.MeshStandardMaterial({ color: ae, side: l.DoubleSide, emissive: 3490816 }), It = new l.PlaneGeometry(0.032, 0.5, 1, 14);
for (let i = 0; i < It.attributes.position.count; i++) {
  const e = It.attributes.position, t = 0.5 - e.getY(i);
  e.setXYZ(i, e.getX(i) - t * 0.21, -0.21 * t + 0.024 * Math.sin(10 * t), t * 0.46);
}
It.computeVertexNormals();
class Hs {
  model = new l.Group();
  body = new l.Group();
  face = Zo();
  legs = new Us();
  prop = new l.Group();
  carried = new l.Group();
  bars = new l.Group();
  bar = new l.Mesh(xi, ds);
  flash = Pi();
  ties = [new l.Mesh(It, ki), new l.Mesh(It, ki)];
  joints = [-1, 1].map((e) => ({ side: e, upper: Is(), hand: Vi(e), lower: vi(), pivot: new l.Vector3(e * 0.226, 0.312, 0), elbow: new l.Vector3(), wrist: new l.Vector3() }));
  grips = Ri(0);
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
  outfit = -1;
  wear(e) {
    if (e !== this.outfit) {
      this.outfit = e, Dt(this.model, e, this.hostile);
      for (const t of this.ties) t.material.color.setHex(this.hostile ? 16274215 : et[e].tape), t.material.emissive.copy(t.material.color).multiplyScalar(0.22);
    }
  }
  constructor(e = !1) {
    this.hostile = !e;
    for (const s of this.ties) s.material = ki.clone();
    this.model.add(this.body, this.legs.model), this.body.add(Xo(), this.face, this.prop, this.carried, ...this.ties), this.face.position.set(0, 0.565, -0.051), this.face.scale.set(0.79, 0.83, 0.84), this.body.scale.set(0.92, 1, 0.95), this.ties.forEach((s, o) => {
      s.position.set(-0.101, 0.401, 0.117), o && s.scale.set(0.65, 0.62, 0.75);
    });
    for (const s of this.joints) this.body.add(s.upper, s.lower, s.hand);
    const t = new l.Mesh(xi, an);
    if (t.scale.set(1.03, 0.061, 0.022), this.bars.add(t, this.bar), this.bars.position.y = 2.035, !e) {
      this.model.add(this.bars);
      const s = new l.MeshBasicMaterial({ color: new l.Color(16738092).multiplyScalar(2.4) });
      for (const n of [-1, 1]) {
        const r = new l.Mesh(xi, s);
        r.position.set(n * 0.167, 0.335, -0.143), r.rotation.z = -n * 0.47, r.scale.set(0.16, 0.039, 0.042), this.body.add(r);
      }
      const o = new l.Mesh(new l.TorusGeometry(0.164, 0.012, 6, 24), s);
      o.rotation.x = Math.PI / 2, o.position.y = 0.445, this.body.add(o);
    }
    this.wear(0), this.flash.scale.setScalar(0.32);
  }
  pose(e, t, s, o, n, r = !1, a = !1, c = !0, d = 0, m = 1) {
    this.model.rotation.y = s, this.legs.pose(o, c ? m : 0, a && !t ? 1 : 0, t ? 1 : 0, 0, this.crouch), this.legs.model.position.y -= this.crouch * 0.6, this.body.position.y = this.legs.model.position.y + 0.071 + 4e-3 * Math.sin(2.15 * d), this.body.rotation.z = 0.026 * Math.sin(o) * m + (c ? 0 : 9e-3), this.body.rotation.y = c ? 0.09 * Math.sin(o) * m : 0.14, this.face.rotation.y = -this.body.rotation.y + (c ? 0 : Math.sin(d * 0.93) * 0.115), this.bars.position.y = 2.035 - this.crouch * 0.6, this.body.rotation.x = this.pitch * 0.21 - this.crouch * 0.13 - (c ? 0.108 : 0.086), this.face.rotation.x = this.pitch * 0.32 - 0.075, this.ties.forEach((y, f) => {
      y.rotation.set(0.16 + 0.27 * f + Math.sin(d * 5 + f) * 0.15 - (c ? 0.46 : 0), -0.35 + f * 0.19 + Math.cos(d * 3 + f) * 0.14, 0.3);
    }), this.bars.rotation.y = n - s, this.bar.material = this.shielded ? ln : ds, this.bar.scale.set(this.hp / 100, 0.042, 0.032), this.bar.position.x = (this.hp / 100 - 1) * 0.5;
    const p = [e.gun, ot(e), e.scope, e.mod ?? 0, e.skin ?? 0].join(",");
    p !== this.tag && (this.prop.clear(), this.carried.clear(), this.grips = Ri(e.gun), this.prop.add(qt(e), Os(e, !1), this.flash), this.carried.add(qt(e)), Dt(this.prop, this.outfit, this.hostile), this.tag = p);
    const h = ci(e.gun);
    this.carried.visible = t, this.prop.visible = !t, this.carried.position.set(h ? 0.241 : -0.087, h ? -0.106 : 0.117, h ? 0.039 : 0.272), this.carried.rotation.set(h ? -1.35 : 1.04, h ? 0 : 1.35, 0.17), this.carried.scale.setScalar(0.79);
    const g = c || a ? 0 : 1;
    this.prop.position.set(0.097 - g * 0.055, 0.273 + Math.sin(d * 2.7) * 6e-3 - 0.076 * g, h ? -0.477 : -0.364), this.prop.rotation.set(this.pitch * 0.54 + (r ? 0.12 : 0) - 0.044 - g * 0.13, -0.035 + g * 0.51, -0.14 * g), this.prop.scale.setScalar(0.76), this.flash.position.set(0, 0.038, (h ? 0.059 : 0.086) - me[e.gun].length), this.flash.visible = r && !t, r && (this.flash.material.uniforms.seed.value = d * 9), this.prop.updateMatrix();
    for (const [y, f] of this.joints.entries()) {
      const { side: b, pivot: x, elbow: S, wrist: E } = f;
      if (f.hand.visible = t, t) E.set(b * 0.225, 0.521 + b * 0.135 * Math.sin(o), -0.32), f.hand.position.copy(E), f.hand.position.y += 0.05, f.hand.rotation.set(-0.26, -b * 0.1, b * 0.17), S.set(b * 0.368, 0.265, -0.164);
      else {
        E.copy(this.grips[y]).applyMatrix4(this.prop.matrix);
        const j = S.lerpVectors(x, E, 0.5), k = Math.sqrt(Math.max(4e-3, 0.307 ** 2 - 0.25 * x.distanceToSquared(E)));
        j.x += b * k * 0.45, j.y -= k * 0.92;
      }
      St(f.upper, x, S, 0.305), St(f.lower, S, E, 0.306);
    }
  }
}
let Mi;
function cn(i, e, t) {
  const s = Hi();
  if (!Mi) {
    const g = new Hs(!0), y = new l.Scene();
    mi(y);
    const f = new l.DirectionalLight(16770758, 1.33);
    f.position.set(-0.7, 1.24, 2.4), y.add(f);
    const b = new l.PerspectiveCamera(32, 1, 0.05, 12);
    y.add(g.model), Mi = { scene: y, actor: g, camera: b };
  }
  const { scene: o, actor: n, camera: r } = Mi, a = s.domElement;
  a.onwheel = null, i.append(a), n.wear(t);
  let c = 0, d = !1, m = 3.46, p = 0;
  a.onpointerdown = (g) => {
    p = g.clientX, a.setPointerCapture(g.pointerId);
  }, a.onpointermove = (g) => {
    a.hasPointerCapture(g.pointerId) && (m += (g.clientX - p) * 0.014, p = g.clientX);
  };
  const h = (g) => {
    if (!i.isConnected || a.parentNode !== i) return;
    const y = i.clientWidth, f = i.clientHeight;
    if (y && f) {
      const b = Math.min(2.25, Math.max(1.6, devicePixelRatio));
      (r.aspect !== y / f || a.width !== Math.floor(y * b) || a.height !== Math.floor(f * b)) && (s.setSize(y * b, f * b, !1), r.aspect = y / f, r.updateProjectionMatrix());
      const x = g * 1e-3;
      c += ((d ? 1 : 0) - c) * 0.12, r.position.set(0, 1.08 + 0.43 * c, Math.max(3.91 - 2.4 * c, (1.93 - 0.92 * c) / r.aspect)), r.lookAt(rn.set(0, 0.838 + 0.56 * c, 0)), n.pitch = -0.13, n.pose(e, !1, m, 0, 0, !1, !1, !1, x), s.render(o, r);
    }
    requestAnimationFrame(h);
  };
  return requestAnimationFrame(h), { wear: (g) => n.wear(g), focus: () => d = !d };
}
class hn {
  pointer;
  travel = 0;
  x = 0;
  y = 0;
  edge = 0;
  canvas;
  turn;
  constructor(e, t, s, o) {
    this.canvas = e, this.turn = s, e.addEventListener("pointerdown", (r) => {
      r.button !== 0 || this.pointer !== void 0 || !t() || (e.setPointerCapture(r.pointerId), this.pointer = r.pointerId, this.travel = 0, this.position(r));
    }), e.addEventListener("pointermove", (r) => {
      if (r.pointerId !== this.pointer) return;
      if (!(r.buttons & 1) || !t()) return this.reset();
      const { x: a, y: c } = this;
      this.position(r), this.travel += Math.hypot(this.x - a, this.y - c), s((this.x - a) * 2 * Math.PI / e.clientWidth, (this.y - c) * Math.PI / e.clientHeight);
    });
    const n = (r) => {
      if (r.pointerId !== this.pointer) return;
      const a = r.type === "pointerup" && this.travel < 4 && t();
      this.reset(), a && o?.();
    };
    e.addEventListener("pointerup", n), e.addEventListener("pointercancel", n), e.addEventListener("lostpointercapture", n);
  }
  position(e) {
    const t = this.canvas.clientWidth, s = Math.min(36, t * 0.06);
    this.x = Math.max(0, Math.min(t, e.clientX)), this.y = Math.max(0, Math.min(this.canvas.clientHeight, e.clientY));
    const o = Math.min(this.x, t - this.x);
    this.edge = Math.sign(this.x - t / 2) * Math.max(0, 1 - o / s);
  }
  update(e) {
    this.edge && (this.turn(this.edge * Math.PI * e, 0), this.travel += Math.abs(this.edge) * e * 70);
  }
  reset() {
    const e = this.pointer;
    this.pointer = void 0, this.edge = 0, e !== void 0 && this.canvas.hasPointerCapture(e) && this.canvas.releasePointerCapture(e);
  }
}
function dn(i, e) {
  const t = new l.Group(), s = e.platforms[0], o = e.platforms[1], n = s.x < o.x, r = e.name === "Helix Station" ? -36.5 : -33;
  t.position.set(n ? 32 : s.x * 0.38, 0, n ? s.z * 0.47 : r), t.rotation.y = n ? -Math.PI / 2 : 0, i.add(t);
  const a = 1516852, c = 6321026, d = 3425105, m = new l.Color(e.accent).getHex(), p = [], h = [], g = new l.BoxGeometry(), y = new l.CylinderGeometry(1, 1, 1, 24);
  function f(k, A, R, T, u, v = !1) {
    const w = new l.Color(u).multiplyScalar(v ? 2.45 : 1), M = new l.BufferAttribute(new Float32Array(k.attributes.position.count * 3), 3);
    for (let L = 0; L < M.count; L++) M.setXYZ(L, w.r, w.g, w.b);
    k.setAttribute("color", M), (v ? h : p).push(k.translate(A, R, T));
  }
  function b(k, A, R, T, u, v, w = a, M = 0, L = !1) {
    f(g.clone().scale(T, u, v).rotateZ(M), k, A, R, w, L);
  }
  function x(k, A, R, T, u, v, w = !1) {
    f(y.clone().scale(T, u, T), k, A, R, v, w);
  }
  function S(k, A, R, T, u, v, w = !1, M = 0) {
    f(new l.TorusGeometry(T, u, 10, 72).rotateX(M), k, A, R, v, w);
  }
  function E(k, A, R, T, u) {
    for (const v of [-1, 1]) b(k, A + v * 0.88, R, T, 0.21, 0.56, u);
    for (let v = 0; v < T / 2; v++) b(k - T * 0.5 + v * 2 + 1, A, R, 0.16, 2.52, 0.23, u, v % 2 ? 0.85 : -0.85);
    b(k, A - 0.88, R + 0.303, T * 0.83, 0.067, 0.05, m, 0, !0);
  }
  function j(k, A) {
    x(k, A * 0.5 - 10, 0, 0.62, A + 20, a), x(k, A + 1.6, 0, 0.12, 3.8, c), x(k, A + 3.58, 0, 0.14, 0.31, 16729648, !0);
    for (let R = -7; R < A; R += 2.6) x(k, R, 0, 0.76, 0.39, d), x(k, R + 0.13, 0, 0.78, 0.073, m, !0);
  }
  switch (e.name) {
    case "Glass Harbor":
      for (const k of [-1, 1]) {
        const A = k * 13, R = k > 0 ? 22 : 14;
        for (const T of [-1, 1]) b(A + T * 1.35, R / 2 - 5, 0, 0.51, R + 10, 1.3, c);
        E(A, R, 0, 24, 9848355), b(A + k * 9, R - 2, 0, 4, 2.4, 2.5, d), b(A, R + 3, 0, 0.31, 6, 0.41, c), b(A, R + 6.04, 0, 0.31, 0.26, 0.45, 16727322, 0, !0);
        for (const T of [-1, 1]) b(A + T * 5, R + 3.1, 0, 0.064, 11.65, 0.064, a, T * 1.08), b(A - k * 7 + T * 1.3, R - 3.5, 0, 0.064, 6, 0.064, a);
        b(A - k * 7, R - 7, 0, 5.6, 2.2, 2.2, d);
        for (let T = -9; T <= 9; T++) b(A - k * 7 + T * 0.28, R - 7, 1.11, 0.083, 2, 0.074, c);
      }
      break;
    case "Copper Canyon":
      for (let k = 0; k < 7; k++) {
        const A = (k - 3) * 6.7, R = 12 + k * 13 % 21;
        x(A, (R - 18) / 2, 0, 2.28, R + 18, 7487018);
        for (let T = -7; T < R; T += 2.8) x(A, T, 0, 2.37, 0.19, d);
        x(A, R - 0.63, 0, 2.42, 0.34, m, !0);
        for (let T = 0; T < 3; T++) x(A, R - T * 0.16, 0, 2.48, 0.107, a);
        for (let T = 0; T < 8; T++) b(A - 1.6 + T * 0.45, R - 2.8, 2.1, 0.14, 3.27, 0.25, c);
      }
      break;
    case "Lotus Market":
      for (let k = 0; k < 4; k++) {
        const A = (k - 1.5) * 11;
        j(A, 22);
        for (let R = 0; R < 3; R++) {
          const T = 5 + 6 * R;
          b(A, T, 0, 10.7, 0.38, 4, a), b(A, T - 0.22, 2, 10.2, 0.11, 0.08, m, 0, !0);
          for (let u = -2; u <= 2; u++) {
            const v = A + u * 1.96, w = T - 2.2 - 0.48 * Math.cos(u);
            x(v, (w + T) / 2, 1.36, 0.032, T - w, a), f(new l.SphereGeometry(0.56, 16, 10).scale(1, 1.59, 1), v, w, 1.36, (u + R) % 2 ? m : 16751180, !0);
            for (const M of [-1, 1]) x(v, w + M * 0.78, 1.36, 0.33, 0.2, a);
          }
        }
      }
      break;
    case "Frost Relay":
      for (let k = -1; k <= 1; k++) {
        const A = 13 * k, R = 13 + (k + 1) * 5;
        b(A, R * 0.5 - 4, -1, 12, R + 21, 2.6, d), S(A, R, 1, 5.55, 0.61, c), S(A, R, 1.53, 5.41, 0.054, m, !0), S(A, R, 1, 1.04, 0.42, a);
        for (let T = 0; T < 15; T++) {
          const u = T * Math.PI * 2 / 15;
          b(A + Math.cos(u) * 3.1, R + Math.sin(u) * 3.1, 0.65, 4.35, 0.96, 0.32, c, u + 0.29);
        }
        for (let T = 0; T < 6; T++) b(A, R - 6.7 - T * 0.59, 0.54, 11, 0.16, 0.29, a);
      }
      break;
    case "Helix Station":
      j(0, 39);
      for (let k = 0; k < 88; k++) {
        const A = k * 0.18;
        for (const R of [-1, 1]) {
          const T = R * 5 * Math.cos(A), u = R * 2.9 * Math.sin(A);
          b(T, k * 0.43 - 4, u, 1.4, 0.37, 0.71, d), b(T, k * 0.43 - 4, u + 0.37, 1.3, 0.09, 0.07, m, 0, !0);
        }
      }
      for (let k = 0; k < 4; k++) S(0, k * 8, 0, 5.7, 0.12, c, !1, Math.PI * 0.5);
      break;
    case "Sunrise Terminal":
      for (const k of [-1, 1]) {
        j(k * 12, 32), x(k * 12, 15, 0, 1.9, 35, d);
        for (let A = 0; A < 4; A++) x(k * 12, 30 + A * 0.62, 0, 2.5 + A * 0.42, 0.63, c), x(k * 12, 30.21 + A * 0.62, 0, 2.6 + A * 0.42, 0.11, m, !0);
      }
      for (const k of [10, 23]) E(0, k, -0.4, 24, d);
      S(0, 24, 1, 8.42, 0.56, a), S(0, 24, 1.53, 8.31, 0.13, m, !0), S(0, 24, 1.48, 7.88, 0.047, 16743751, !0);
      break;
    default:
      for (const k of [-1, 1]) j(k * 14, 22);
      E(0, 17, 0, 28, c), e.launches.length && S(0, 17, 1, 4.5, 0.15, m, !0);
  }
  t.add(new l.Mesh(ct(p), new l.MeshStandardMaterial({ vertexColors: !0, metalness: 0.39, roughness: 0.48 })), new l.Mesh(ct(h), new l.MeshBasicMaterial({ vertexColors: !0 })));
}
class pn {
  direction = new l.Vector3(-0.57, 0.96, -0.79).normalize();
  view = new l.OrthographicCamera(-46, 46, 46, -46, 1, 160);
  stage = new l.Scene();
  atlas = new l.WebGLRenderTarget(1536, 1536, { format: l.RedFormat, depthTexture: new l.DepthTexture(1536, 1536, l.UnsignedIntType) });
  pending = !0;
  shapes = new l.InstancedMesh(new l.BoxGeometry(), new l.MeshBasicMaterial({ colorWrite: !1, side: l.BackSide }), 64);
  uniforms = { sunDepth: { value: this.atlas.depthTexture }, sunClip: { value: new l.Matrix4() }, sunDir: { value: this.direction }, quality: { value: 0 } };
  constructor() {
    const e = new l.Vector3(0, 10, 0);
    this.view.position.copy(this.direction).multiplyScalar(80).add(e), this.view.lookAt(e), this.view.updateMatrixWorld(), this.uniforms.sunClip.value.multiplyMatrices(this.view.projectionMatrix, this.view.matrixWorldInverse), this.shapes.frustumCulled = !1, this.stage.add(this.shapes);
  }
  layout(e) {
    const t = new l.Matrix4();
    this.shapes.count = e.length, e.forEach(({ x: s, z: o, top: n, bottom: r, w: a, d: c }, d) => {
      t.makeScale(a, n - r, c).setPosition(s, (n + r) * 0.5, o), this.shapes.setMatrixAt(d, t);
    }), this.shapes.instanceMatrix.needsUpdate = !0, this.pending = !0;
  }
  invalidate() {
    this.pending = !0;
  }
  update(e, t) {
    if (this.uniforms.quality.value = t, !this.pending || t === 0) return;
    const s = e.getRenderTarget();
    try {
      e.setRenderTarget(this.atlas), e.clear(), e.render(this.stage, this.view), this.pending = !1;
    } finally {
      e.setRenderTarget(s);
    }
  }
}
const un = `uniform float time;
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
}
`, fn = `attribute vec4 wall;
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
`, ps = 0, fe = 1, At = 2, Ns = 3, Li = 4, Zt = 5;
class Si {
  positions = [];
  faces = [];
  uvs = [];
  indices = [];
  center = new l.Vector3();
  rotation = 0;
  hue = 0;
  seed = 0;
  place(e, t, s, o, n) {
    this.center.set(e, 0, t), this.rotation = s, this.hue = o, this.seed = n;
  }
  volume(e, t, s, o, n, r, a, c = 0) {
    const d = o / 2, m = r / 2, p = Math.min(d * 0.84, m * 0.84, c), h = p ? [[p - d, m], [d - p, m], [d, m - p], [d, p - m], [d - p, -m], [p - d, -m], [-d, p - m], [-d, m - p]] : [[-d, m], [d, m], [d, -m], [-d, -m]], g = Math.cos(this.rotation), y = Math.sin(this.rotation), f = (x, S, E, j, k, A) => {
      const [R, T] = h[x];
      this.positions.push(this.center.x + (e + R) * g + (s + T) * y, t + S, this.center.z + (s + T) * g - (e + R) * y), this.uvs.push(E, j), this.faces.push(k, n, A + this.hue * 0.1, this.seed);
    }, b = h.length;
    for (let x = 0; x < b; x++) {
      const S = (x + 1) % b, E = this.positions.length / 3, j = Math.hypot(h[x][0] - h[S][0], h[x][1] - h[S][1]), k = a === Ns && x !== 0 ? fe : a;
      f(x, -n / 2, 0, 0, j, k), f(S, -n / 2, 1, 0, j, k), f(S, n / 2, 1, 1, j, k), f(x, n / 2, 0, 1, j, k), this.indices.push(E, E + 1, E + 2, E, E + 2, E + 3);
    }
    for (const x of [-1, 1]) {
      const S = this.positions.length / 3;
      for (let E = 0; E < b; E++) f(E, x * n / 2, 0.5 + h[E][0] / o, 0.5 + h[E][1] / r, o, a === Li ? Li : fe);
      for (let E = 1; E < b - 1; E++) this.indices.push(S, S + E + (x < 0 ? 1 : 0), S + E + (x < 0 ? 0 : 1));
    }
  }
  build(e) {
    const t = new l.BufferGeometry();
    t.setAttribute("position", new l.Float32BufferAttribute(this.positions, 3)), t.setAttribute("uv", new l.Float32BufferAttribute(this.uvs, 2)), t.setAttribute("wall", new l.Float32BufferAttribute(this.faces, 4)), t.setIndex(this.indices), t.computeVertexNormals();
    const s = new l.Mesh(t, e);
    return s.matrixAutoUpdate = !1, s;
  }
}
const mn = [[-40, -12, 16, 12, 32, 0, 0.32], [38, -14, 14, 13, 46, 0, 0.36], [-26, -40, 12, 11, 26, 1, 0], [24, -41, 13, 10, 37, 1, 0.41], [-8, -46, 10, 9, 10, 0, 0], [43, 8, 15, 12, 19, 1, 0], [-41, 12, 12, 11, 43, 2, 0.48], [37, 30, 12, 10, 31, 2, 0], [-29, 37, 14, 12, 19, 1, 0.37], [16, 44, 16, 11, 48, 0, 0.36], [-8, 43, 11, 10, 32, 2, 0], [-45, -30, 9, 8, 49, 0, 0]];
function vn(i, e) {
  const t = new l.ShaderMaterial({ vertexShader: fn, fragmentShader: un, uniforms: { sky: { value: e }, time: { value: 0 }, detail: { value: !0 } } });
  let s = 21685;
  const o = () => (s = Math.imul(1664525, s) + 1013904223 >>> 0) / 4294967296, n = new Si(), r = new Si(), a = new Si();
  function c(p, h, g, y, f, b, x, S) {
    const E = p === n, j = -52, k = b - j, A = y * (0.045 + o() * 0.099), R = f / 2, T = y / 2 - A;
    p.place(h, g, Math.atan2(-h, -g) + (o() - 0.5) * 0.51, x, o() * 60);
    const u = p.volume.bind(p);
    u(0, b - k / 2, 0, y, k, f, ps, A);
    const v = o() < 0.5 ? 1 : -1, w = b + 1 + o() * 5;
    u(v * y * 0.39, (w + j) * 0.5, -f * 0.13, y * 0.31, w - j, f * 0.62, fe, 0.38), u(v * y * 0.547, b * 0.54, -f * 0.12, 0.16, b * 0.97, f * 0.19, Zt), u(0, b + 0.33, 0, y + 0.55, 0.7, f + 0.55, fe, A + 0.1), u(0, b + 1.6, -f * 0.09, y * 0.62, 2.1, f * 0.61, Zt, 0.32), u(0, b + 2.94, -f * 0.09, y * 0.65, 0.62, f * 0.63, fe, 0.4);
    for (const M of [-1, 1]) {
      u(M * T, b - k * 0.5, R, 0.44, k, 0.62, fe);
      const L = b * (0.43 + 0.64 * o());
      u(M * T, b - L * 0.5 - 0.5, R + 0.322, 0.105, L, 0.07, At), E && (u(M * y * 0.5, b - k * 0.5, -f * 0.18, 0.55, k, 0.54, fe), u(M * (y * 0.5 + 0.29), b * 0.25, -f * 0.18, 0.08, b + 8, 0.15, At));
    }
    for (let M = b - 8 - o() * 6; M > -18; M -= 11 + o() * 9) u(0, M, 0, y + 0.64, 0.55, f + 0.64, fe, A + 0.12), u(0, M - 0.79, 0, y + 0.22, 1.08, f + 0.22, Zt, A + 0.05), E && (u(0, M - 1.42, 0, y + 0.52, 0.16, f + 0.52, fe, A + 0.12), u(-v * y * 0.17, M + 0.27, R + 0.35, y * 0.32, 0.065, 0.08, At));
    if (E) {
      for (let M = -2; M <= 2; M++) {
        const L = T * M * 0.34;
        u(L, b - k * 0.5, R, 0.115, k, 0.37, fe), u(y / 2, b - k * 0.5, M * f * 0.13, 0.33, k, 0.12, fe);
      }
      for (let M = 0; M < 5; M++) u((o() - 0.5) * y * 0.67, b + 1.24, R * 0.79, 0.94, 1.25, 1.1, Zt, 0.08);
    }
    for (let M = 0; M < (E ? 5 : 2); M++) {
      const L = (o() - 0.5) * y * 0.72, P = (o() - 0.5) * f * 0.55, _ = b + 4 + o() * (M === 0 ? 10 : 4);
      u(L, (b + _) / 2, P, 0.106, _ - b, 0.106, fe), u(L, b + 2.54, P, 0.34, 4.35, 0.34, fe), M < 2 && u(L, _, P, 0.19, 0.28, 0.19, Li);
    }
    if (S) {
      const M = y * S, L = M * 3.82, P = -v * (T - M / 2 - 0.62), _ = b - L / 2 - 3.2;
      u(P, _, R + 0.53, M + 0.52, L + 0.72, 0.72, fe, 0.14), u(P, _, R + 0.97, M, L, 0.18, Ns);
      for (const Z of [-1, 1]) u(P + Z * (M * 0.5 + 0.12), _, R + 0.95, 0.075, L + 0.32, 0.1, At), u(P, _ + Z * (L * 0.5 + 0.12), R + 0.88, M + 0.6, 0.12, 0.43, fe);
    }
  }
  for (const [p, h, g, y, f, b, x] of mn) c(n, p, h, g, y, f, b, x);
  for (let p = 0; p < 25; p++) {
    const h = (p + 0.18 * o()) * Math.PI * 2 / 25, g = 62 + o() * 2.5, y = Math.cos(h) > 0.9 ? [17, 45, 21, 30][p % 4] : 13 + o() ** 1.3 * 45;
    c(r, Math.sin(h) * g, -Math.cos(h) * g, 9 + o() * 4, 7 + o() * 3, y, p % 3, p % 4 === 1 ? 0.37 : 0);
  }
  for (let p = 0; p < 34; p++) {
    const h = (p + 0.32 * o()) * Math.PI * 2 / 34, g = 101 + o() * 30;
    if (Math.cos(h) > 0.94 && Math.sin(h) < 0.12) continue;
    const y = 14 + o() ** 1.8 * 66;
    c(a, Math.sin(h) * g, -Math.cos(h) * g, 9 + o() * 8, 9 + o() * 6, y, p % 3, p % 6 === 0 ? 0.34 : 0);
  }
  for (const [p, h, g, y, f] of [[-40, -12, -41, 12, 14], [38, -14, 43, 8, 10], [16, 44, -8, 43, 21], [-26, -40, -8, -46, 6]]) {
    const b = Math.hypot(g - p, y - h);
    n.place((p + g) / 2, (h + y) / 2, Math.atan2(h - y, g - p), 0, o() * 60), n.volume(0, f, 0, b, 2.6, 3, ps);
    for (const x of [-1, 1]) n.volume(0, f + 1.4 * x, 0, b, 0.31, 3.8, fe), n.volume(0, f - 1.44, x * 1.93, b, 0.09, 0.08, At);
    for (let x = 0; x < b; x += 2.8) n.volume(x - b / 2, f, 0, 0.21, 2.8, 3.6, fe);
  }
  const d = a.build(t), m = [n.build(t), r.build(t), d];
  return m.forEach((p, h) => p.renderOrder = 10 + h), i.add(...m), (p, h) => {
    t.uniforms.time.value = p, t.uniforms.detail.value = h >= 2, d.visible = h > 0;
  };
}
const gn = `varying vec3 vDir;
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
}
`, bn = `attribute vec3 surface;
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
`, yn = `uniform sampler2D concrete, service, asphalt, plate, reflectionTex;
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
}
`, ue = 1055268, we = 4808049, vt = 13368360, Pt = 11336703, Vs = new l.BoxGeometry(), wn = new l.CylinderGeometry(1, 1, 1, 10);
function Xt(i, e = !1) {
  const t = [];
  function s(a, c) {
    const d = new l.Color(c).multiplyScalar(e ? 3.7 : 1), m = new l.BufferAttribute(new Float32Array(a.attributes.position.count * 3), 3);
    for (let p = 0; p < m.count; p++) m.setXYZ(p, d.r, d.g, d.b);
    a.setAttribute("color", m), t.push(a);
  }
  function o(a, c, d, m, p, h, g, y = 0, f = 0) {
    s(Vs.clone().scale(m, p, h).rotateZ(y).rotateX(f).translate(a, c, d), g);
  }
  function n(a, c, d, m, p, h, g = 0) {
    s(wn.clone().scale(m, p, m).rotateX(g).translate(a, c, d), h);
  }
  function r() {
    const a = e ? new l.MeshBasicMaterial({ vertexColors: !0 }) : new l.MeshStandardMaterial({ vertexColors: !0, metalness: 0.6, roughness: 0.43 });
    i.add(new l.Mesh(ct(t), a));
  }
  return { box: o, cylinder: n, finish: r };
}
function xn(i, e, t, s, o, n, r) {
  const a = document.createElement("canvas");
  a.width = 512, a.height = 192;
  const c = a.getContext("2d");
  c.fillStyle = r ? "#dbeaf3" : "#0a1a21", c.textAlign = "center", c.font = "italic 1000 155px Arial", c.fillText(e, 256, 150, 500);
  for (let p = 0; p < 3400; p++) c.clearRect(Math.random() * 512, Math.random() * 192, Math.random() * 4, Math.random() * 2);
  const d = new l.CanvasTexture(a);
  d.colorSpace = l.SRGBColorSpace;
  const m = new l.Mesh(new l.PlaneGeometry(n, n * 0.375), new l.MeshBasicMaterial({ map: d, transparent: !0, opacity: 0.67, depthWrite: !1 }));
  m.position.set(t, s, o), i.add(m);
}
function kn(i) {
  const e = [];
  for (let c = 0; c < 8e3; c++) {
    const d = Math.random() * 68 - 34, m = Math.random() * 39, p = Math.random() * 68 - 34;
    e.push(d, m, p, d + 0.018, m + 0.22, p);
  }
  const t = new l.BufferGeometry();
  t.setAttribute("position", new l.Float32BufferAttribute(e, 3));
  const s = new l.LineSegments(t, new l.ShaderMaterial({ uniforms: { time: { value: 0 } }, transparent: !0, depthWrite: !1, blending: l.AdditiveBlending, vertexShader: `uniform float time;varying float fade;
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
  i.add(s);
  const o = [];
  function n(c, d, m, p, h, g = 1) {
    const y = new l.Color(d).multiplyScalar(g), f = new l.BufferAttribute(new Float32Array(c.attributes.position.count * 3), 3);
    for (let b = 0; b < f.count; b++) f.setXYZ(b, y.r, y.g, y.b);
    c.setAttribute("color", f), o.push(c.translate(m, p, h));
  }
  n(new wt(1.86, 0.54, 4.52, 1, 0.235), 4613242, 0, 0, 0), n(new wt(1.58, 0.65, 2.77, 2, 0.315).rotateX(0.09), 730424, 0, 0.37, -0.14), n(new wt(1.35, 0.085, 1.56, 1, 0.041), 4086122, 0, 0.698, -0.34);
  for (const c of [-1, 1]) {
    n(new wt(0.33, 0.31, 3.8, 1, 0.14), 1188660, c * 0.91, 0.06, 0), n(new l.BoxGeometry(0.061, 0.053, 2.45).toNonIndexed(), 7728639, c * 1.08, 0.12, 0.17, 2.1), n(new l.BoxGeometry(0.67, 0.112, 0.12).toNonIndexed(), 12188159, c * 0.48, 0.055, 2.239, 5.3), n(new l.BoxGeometry(0.73, 0.135, 0.12).toNonIndexed(), 16729374, c * 0.48, 0.062, -2.238, 5), n(new l.BoxGeometry(0.12, 0.37, 0.87).rotateX(0.25).toNonIndexed(), 2309450, c * 0.83, 0.346, -1.81);
    for (const d of [-1.34, 1.28]) n(new l.CylinderGeometry(0.442, 0.35, 0.48, 10).toNonIndexed(), 1452343, c * 0.94, -0.182, d), n(new l.CylinderGeometry(0.34, 0.32, 0.115, 10).toNonIndexed(), 3788799, c * 0.94, -0.438, d, 3.8);
  }
  const r = new l.InstancedMesh(ct(o), new l.MeshBasicMaterial({ vertexColors: !0 }), 24);
  r.frustumCulled = !1, r.instanceMatrix.setUsage(l.DynamicDrawUsage);
  const a = new l.Object3D();
  return i.add(r), (c, d) => {
    if (s.material.uniforms.time.value = c, s.visible = d > 0, t.setDrawRange(0, [0, 3200, 8500, 13e3, 16e3][d]), r.visible = d > 0, !!r.visible) {
      r.count = [0, 12, 18, 22, 24][d];
      for (let m = 0; m < r.count; m++) {
        const p = m % 2 ? 1 : -1, h = m * 3.114 + c * p * (0.09 + 0.018 * (m % 4)), g = 76 + m * 0.59;
        a.position.set(g * Math.cos(h), 7 + m * 19 % 28, g * Math.sin(h)), a.rotation.set(0.012 * Math.cos(h * 5), -h + (p < 0 ? Math.PI : 0), p * 0.085, "YXZ"), a.scale.setScalar(0.9 + m % 3 * 0.125), a.updateMatrix(), r.setMatrixAt(m, a.matrix);
      }
      r.instanceMatrix.needsUpdate = !0;
    }
  };
}
function Mn(i, e, t) {
  i.fog = new l.FogExp2(5667986, 95e-4);
  const s = new l.TextureLoader().load("/skyline.webp");
  s.colorSpace = l.SRGBColorSpace, s.wrapS = l.MirroredRepeatWrapping;
  const o = new l.Scene();
  i.add(o);
  const n = vn(o, s), r = new l.WebGLCubeRenderTarget(384, { generateMipmaps: !0, minFilter: l.LinearMipmapLinearFilter }), a = new l.CubeCamera(0.35, 380, r);
  a.position.y = 7;
  const c = new pn();
  let d = !1;
  t.domElement.addEventListener("webglcontextrestored", () => {
    d = !1, c.invalidate();
  });
  const m = Array.from({ length: 4 }, () => {
    const u = new l.Texture();
    return u.wrapS = u.wrapT = l.RepeatWrapping, u.colorSpace = l.SRGBColorSpace, u.anisotropy = 8, u;
  });
  new l.ImageLoader().load("/materials.webp", (u) => {
    const v = Math.floor(u.width / 2), w = Math.floor(u.height / 2);
    m.forEach((M, L) => {
      const P = document.createElement("canvas");
      P.width = v, P.height = w, P.getContext("2d").drawImage(u, L % 2 * v, Math.floor(L / 2) * w, v, w, 0, 0, v, w), M.image = P, M.needsUpdate = !0;
    });
  });
  const p = new l.Mesh(new l.SphereGeometry(290, 32, 20), new l.ShaderMaterial({ uniforms: { city: { value: s }, time: { value: 0 }, horizon: { value: new l.Color(4548745) } }, vertexShader: Bo, fragmentShader: gn, side: l.BackSide, depthWrite: !1 }));
  p.renderOrder = 13, o.add(p), i.add(new l.HemisphereLight(12446207, 3298421, 1.4));
  const h = new l.DirectionalLight(16760982, 2.4);
  h.position.copy(c.direction), i.add(h);
  const g = new l.DirectionalLight(6933247, 1.15);
  g.position.set(1, 1, 1), i.add(g);
  const y = new l.ShaderMaterial({ uniforms: { ...c.uniforms, guideColor: { value: new l.Color(vt) }, buildings: { value: null }, ready: { value: !1 }, concrete: { value: m[0] }, service: { value: m[1] }, asphalt: { value: m[2] }, plate: { value: m[3] }, reflectionTex: { value: e.reflection.texture }, dimensions: { value: new l.Vector2() }, reflectScene: { value: !0 }, time: { value: 0 } }, vertexShader: bn, fragmentShader: yn }), f = new l.Group();
  i.add(f), i.onBeforeRender = (u) => {
    const v = u.getRenderTarget();
    y.uniforms.reflectionTex.value = v === e.reflection ? null : e.reflection.texture, v && y.uniforms.dimensions.value.set(v.width, v.height);
  };
  const b = new l.ShaderMaterial({ vertexShader: $o, fragmentShader: zo, uniforms: { time: { value: 0 } } }), x = new l.Group();
  i.add(x);
  let S;
  function E(u, v) {
    const { blocks: w, pads: M } = v ?? nt, L = [], { box: P, cylinder: _, finish: Z } = Xt(u), N = Xt(u, !0), ze = Xt(f), it = Xt(f, !0), ho = new l.ShaderMaterial({ transparent: !0, depthWrite: !1, uniforms: {}, vertexShader: "varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}", fragmentShader: "varying vec2 v;void main(){vec2 a=abs(v-.5)*2.;gl_FragColor=vec4(.0,.004,.01,.9*(1.-smoothstep(.65,1.,max(a.x,a.y))));}" }), po = v ? new l.Color(v.accent).getHex() : vt, pt = v?.platforms.length ?? 11;
    if (w.forEach(({ x: U, z: I, w: F, d: G, top: X, bottom: K }, de) => {
      const W = X - K, Qi = de % 3 === 2 || de === 11 || de === 1, ut = Vs.clone().scale(F, W, G).translate(U, X - W / 2, I), Jt = new l.BufferAttribute(new Float32Array(ut.attributes.position.count * 3), 3);
      for (let $ = 0; $ < Jt.count; $++) {
        const H = ut.attributes.normal, Ce = Math.abs(H.getY($));
        Jt.setXYZ($, H.getX($) ? G : F, Ce ? G : W, Ce ? de || v ? 3 : 2 : Number(Qi));
      }
      if (ut.setAttribute("surface", Jt), ut.setAttribute("route", new l.BufferAttribute(new Float32Array(Jt.count).fill(de > 0 && de < pt ? 1 : 0), 1)), !v && de === 0) {
        f.add(new l.Mesh(ut, y));
        return;
      }
      if (L.push(ut), !v && !K) {
        const $ = new l.Mesh(new l.PlaneGeometry(F + 2, G + 2), ho);
        $.position.set(U, 0.012, I), $.rotation.x = -Math.PI / 2, f.add($);
      }
      P(U, X - 0.15, I, F + 0.077, 0.218, G + 0.077, ue), P(U, X - 0.044, I, F + 0.11, 0.056, G + 0.11, we);
      const Ve = v ? de >= pt ? 16726036 : de === pt - 1 ? vt : po : de <= 10 ? vt : Pt;
      if (v) {
        P(U, K - 0.19, I, F * 0.88, 0.38, G * 0.88, ue);
        for (const $ of [-1, 1]) P(U + $ * F * 0.33, K - 0.48, I, 0.32, 0.32, G * 0.82, we), N.box(U + $ * F * 0.33, K - 0.65, I, 0.066, 0.025, G * 0.65, Ve), N.box(U + $ * (F * 0.5 - 0.16), X + 9e-3, I, 0.053, 0.015, G - 0.27, Ve), N.box(U, X + 9e-3, I + $ * (G * 0.5 - 0.16), F - 0.27, 0.015, 0.053, Ve);
        if (de < pt - 1 && !v.launches.includes(de)) {
          const $ = si(v.platforms[de], v.platforms[de + 1]), H = new l.Shape();
          H.moveTo(-0.87, -0.57);
          for (const [O, ne] of [[0, 0.22], [0.87, -0.57], [0.87, -0.14], [0, 0.65], [-0.87, -0.14]]) H.lineTo(O, ne);
          const Ce = new l.ShapeGeometry(H), le = new l.MeshBasicMaterial({ color: new l.Color(Ve).multiplyScalar(1.7) });
          for (const O of [-0.42, 0.42]) {
            const ne = new l.Mesh(Ce, le);
            ne.rotation.order = "YXZ", ne.rotation.set(-Math.PI / 2, $, 0), ne.position.set(U - Math.sin($) * O, X + 0.026, I - Math.cos($) * O), u.add(ne);
          }
        }
      }
      for (const $ of [-1, 1]) {
        const H = I + $ * (G / 2 + 0.047), Ce = U + $ * (F / 2 + 0.047);
        if (N.box(U, X - 0.11, H, F * 0.88, 0.034, 0.024, Ve), N.box(Ce, X - 0.11, I, 0.024, 0.034, G * 0.83, Ve), !(W < 1)) {
          if (P(U, K + 0.16, H, F, 0.32, 0.11, ue), P(Ce, K + 0.16, I, 0.11, 0.32, G, ue), P(U, K + 0.33, H, F, 0.04, 0.12, we), W <= 1.26) {
            P(U, X - 0.34, H, F - 0.16, 0.095, 0.096, we);
            const le = F > G ? F : G;
            for (let O = -2; O <= 2; O++) F > G ? P(U + le * 0.13 * O, X - 0.35, H + $ * 0.06, 0.135, 0.17, 0.034, 14854722, -0.49) : P(Ce + $ * 0.06, X - 0.35, I + le * 0.13 * O, 0.034, 0.17, 0.135, 14854722, 0, -0.49);
            for (const O of [-1, 1]) F > G ? P(U + F * 0.39 * O, 0.116, H, 0.4, 0.232, 0.31, we) : P(Ce, 0.116, I + G * 0.39 * O, 0.31, 0.232, 0.4, we);
          }
          for (const le of [-1, 1]) {
            const O = U + (F / 2 - 0.14) * le;
            P(O, K + W / 2, H, 0.29, W - 0.15, 0.105, we), P(O, K + W / 2, H, 0.21, W - 0.18, 0.13, ue), N.box(O, X - 0.46, H, 0.06, 0.33, 0.15, Ve), N.box(O, K + 0.19, H, 0.09, 0.11, 0.15, 16736305);
            for (let ne = 0.6; ne < W - 0.4; ne += 1.36) {
              P(O, K + ne, H, 0.27, 0.11, 0.145, we);
              for (const Tt of [-1, 1]) _(O + 0.083 * Tt, K + ne, H + $ * 0.084, 0.024, 0.038, 9018019, Math.PI / 2);
            }
          }
          if (F > 3 && W > 2) {
            const le = U + F * 0.33;
            P(le, X - 0.71, H, 0.74, 0.72, 0.126, we), P(le, X - 0.71, H + $ * 0.05, 0.66, 0.64, 0.059, 528150);
            for (let O = 0; O < 6; O++) P(le, X - 0.47 - O * 0.094, H + $ * 0.109, 0.61, 0.027, 0.108, 5333357, 0, $ * 0.44);
            P(le, X - 0.32, H + $ * 0.057, 0.82, 0.054, 0.204, ue);
            for (const O of [-1, 1]) _(le + O * 0.347, X - 0.69, H + $ * 0.076, 0.021, 0.036, 10266278, Math.PI / 2);
            for (let O = 0; O < 5; O++) P(U - F * 0.32 + O * 0.103, K + 0.165, H + $ * 0.06, 0.039, 0.19, 0.019, 15054135, -0.41);
          }
          if (W > 2.65 && F >= 4) {
            const le = U - F * 0.5 + 0.58;
            P(le, K + W * 0.5, H, 0.44, W - 0.63, 0.046, 2504261);
            for (const ne of [-1, 1]) {
              const Tt = le + ne * 0.091;
              _(Tt, K + W * 0.5, H + $ * 0.099, 0.053, W - 0.79, ne === 1 ? 6912384 : 3491925);
              for (let Kt = 0.49; Kt < W - 0.39; Kt += 1.36) _(Tt, K + Kt, H + $ * 0.099, 0.068, 0.084, ue), _(Tt, K + Kt + 0.034, H + $ * 0.099, 0.07, 0.018, 10528934);
            }
            const O = K + 1.23;
            P(le, O, H + $ * 0.108, 0.48, 0.68, 0.189, ue), P(le, O, H + $ * 0.202, 0.398, 0.58, 0.051, 4610404), P(le, O + 0.07, H + $ * 0.231, 0.287, 0.28, 0.036, ue);
            for (let ne = 0; ne < 3; ne++) N.box(le - 0.077 + 0.077 * ne, O + 0.083, H + $ * 0.252, 0.033, 0.098, 0.019, ne ? Pt : 16741939);
            for (const ne of [-1, 1]) _(le + ne * 0.14, O - 0.197, H + $ * 0.234, 0.021, 0.031, 9213851, Math.PI / 2);
          }
          if (W > 2 && G > 2.8) for (const le of [-1, 1]) {
            const O = I + le * (G * 0.5 - 0.25);
            P(Ce, K + W * 0.5, O, 0.105, W - 0.36, 0.23, ue), P(Ce + $ * 0.059, K + W * 0.5, O, 0.064, W - 0.55, 0.094, we);
            for (let ne = 0.55; ne < W - 0.31; ne += 1.66) P(Ce + $ * 0.063, K + ne, O, 0.118, 0.098, 0.28, we);
          }
          W > 4 && (P(Ce, K + W * 0.5, I - G * 0.29, 0.13, W - 0.25, 0.36, ue), N.box(Ce, K + W * 0.5, I - G * 0.29, 0.15, W * 0.61, 0.046, de % 2 ? Pt : 16738092));
        }
      }
      if (W > 1.3 && xn(u, v && de >= pt ? "X" : v && de === pt - 1 ? "END" : !v && de === 11 ? "PF" : String(de).padStart(2, "0"), U, Math.max(K + W * 0.5, X - 2.5), I + G * 0.5 + 0.027, Math.min(F * 0.55, 4, W * 2.15), Qi), W > 4) {
        for (let $ = 1; $ < (W - 0.38) / 3; $++) P(U, X - $ * 3, I, F + 0.033, 0.09, G + 0.033, ue), P(U, X - $ * 3 + 0.039, I, F + 0.047, 0.024, G + 0.047, we);
        for (const $ of [-1, 1]) for (let H = 0; H < 2; H++) N.box(U + 0.26 * $, X - 0.64 - H * 0.27, I + G / 2 + 0.045, 0.59, 0.056, 0.03, Ve, -$ * 0.48);
      }
    }), u.add(new l.Mesh(ct(L), y)), !v) for (const U of [-1, 1]) {
      it.box(26.65 * U, 0.012, 0, 0.085, 0.018, 60, 16737826), it.box(0, 0.012, 29.65 * U, 54, 0.018, 0.085, 16737826), ze.box(2.03 * U, 0.014, 14, 0.118, 0.017, 16, we);
      for (let I = 0; I < 8; I++) it.box(2.03 * U, 0.027, 9 + I * 1.68, 0.041, 0.013, 0.59, Pt);
      for (const I of [-32, 33]) {
        const F = U * 24;
        P(F, -7, I, 0.6, 50, 0.6, ue), P(F, 17, I, 0.72, 1.5, 0.72, we), P(F, 20, I, 0.085, 9, 0.085, ue), N.box(F, 24.5, I, 0.15, 0.23, 0.15, 16720906), P(F - U * 4, 15, I, 9, 0.24, 0.35, ue), N.box(F - U * 6, 14.9, I, 3.8, 0.09, 0.38, Pt);
        for (let G = 0; G < 3; G++) {
          const X = new l.CatmullRomCurve3([new l.Vector3(F, 16 + G * 0.55, I), new l.Vector3(F + U * 6, 8 + G * 1.62, 0), new l.Vector3(F, 15 + G * 0.92, -I)]);
          u.add(new l.Mesh(new l.TubeGeometry(X, 24, 0.04, 5), new l.MeshBasicMaterial({ color: ue })));
        }
      }
    }
    for (const { x: U, y: I, z: F } of M) {
      P(U, I + 0.028, F, 3.6, 0.056, 3.6, ue);
      const G = new l.Mesh(new l.PlaneGeometry(3.35, 3.35), b);
      if (G.rotation.order = "YXZ", G.rotation.x = -Math.PI * 0.5, v) {
        const X = v.launches[v.pads.findIndex((K) => K.x === U && K.z === F)];
        G.rotation.y = si(v.platforms[X], v.checkpoints[X]);
      }
      G.position.set(U, I + 0.06, F), u.add(G);
      for (const X of [-1, 1]) {
        P(U + 1.77 * X, I + 0.08, F, 0.113, 0.11, 3.54, we);
        for (let K = -1; K < 2; K++) N.box(U + 1.77 * X, I + 0.1, F + 1.2 * K, 0.12, 0.1, 0.4, vt);
      }
    }
    Z(), N.finish(), v || (ze.finish(), it.finish());
  }
  function j(u) {
    if (x.children.length && S === u) return;
    S = u, c.layout((u ?? nt).blocks), y.uniforms.guideColor.value.set(u?.accent ?? vt);
    const v = (w) => {
      w instanceof l.Mesh && (w.geometry.dispose(), !(w.material === y || w.material === b) && (w.material.map?.dispose(), w.material.dispose()));
    };
    for (const w of [x, f]) w.traverse(v), w.clear();
    E(x, u), u && dn(x, u), p.material.uniforms.horizon.value.set(u?.accent ?? 4548745), d = !1, h.color.set(u?.accent ?? 16760982).lerp(new l.Color(16768956), u ? 0.36 : 0), g.color.set(u ? 16770766 : 6933247);
  }
  const k = new l.Group(), A = new l.Mesh(new l.TorusGeometry(1.19, 0.031, 6, 56), new l.MeshBasicMaterial({ color: new l.Color(13893415).multiplyScalar(3) }));
  k.add(A);
  const R = new l.Mesh(new l.TorusGeometry(1.28, 0.014, 5, 45, Math.PI * 1.55), new l.MeshBasicMaterial({ color: 16449503 }));
  k.add(R), i.add(k);
  const T = kn(i);
  return { ground: f, setCourse: j, update(u, v, w) {
    if (c.update(t, w), T(u, w), n(u, w), p.material.uniforms.time.value = u, !d && s.image) {
      const L = t.autoClear;
      t.autoClear = !0;
      try {
        a.update(t, o), i.environment = r.texture, i.environmentIntensity = 0.58, y.uniforms.buildings.value = r.texture, y.uniforms.ready.value = d = !0;
      } finally {
        t.autoClear = L;
      }
    }
    if (y.uniforms.reflectScene.value = !S && w >= 2, y.uniforms.time.value = b.uniforms.time.value = u, k.visible = v >= 0, !k.visible) return;
    const M = (S ?? nt).checkpoints[v];
    k.position.set(M.x, M.top + 1.32, M.z), k.rotation.y = S ? si(S.platforms[v], M) : Math.sin(u * 1.6) * 0.38, R.rotation.z = u * 2;
  } };
}
class Sn {
  model = new l.Group();
  plates = [];
  raycaster = new l.Raycaster();
  white = new l.Color(15003373);
  constructor() {
    const e = new l.MeshStandardMaterial({ color: 4739421, roughness: 0.48, metalness: 0.58 }), t = [15859505, 1383200, 16736314, 1318446];
    for (const [s, o, n] of [[-8, 1.58, 28], [-5, 2.52, 27], [-3, 3.54, 27.5], [0, 2.99, 27.5], [3, 3.54, 27.5], [5, 2.52, 27], [8, 1.58, 28]]) {
      const r = Math.abs(s) <= 3 ? 2 : 0, a = new l.Group();
      a.position.set(s, o, n), a.rotation.y = Math.atan2(-s, 21 - n);
      const c = new l.Mesh(new l.BoxGeometry(0.115, o - r, 0.16), e);
      c.position.set(0, -(o - r) * 0.5, -0.11);
      const d = new l.Mesh(new l.CylinderGeometry(0.63, 0.63, 0.123, 48), e);
      d.rotation.x = Math.PI / 2, d.position.z = -0.064;
      const m = new l.Mesh(new l.CircleGeometry(0.586, 56), new l.MeshBasicMaterial({ color: this.white }));
      a.add(c, d, m);
      for (let p = 0; p < 4; p++) {
        const h = new l.Mesh(new l.RingGeometry([0, 0.148, 0.315, 0.5][p], [0.124, 0.273, 0.454, 0.56][p], 48), new l.MeshBasicMaterial({ color: t[p] }));
        h.position.z = 6e-3, m.add(h);
      }
      this.model.add(a), this.plates.push(m);
    }
  }
  shoot(e, t) {
    this.raycaster.ray.copy(e), this.raycaster.far = t;
    const s = this.raycaster.intersectObjects(this.plates, !1)[0];
    if (!s) return;
    const o = this.plates.find((r) => r === s.object), n = o.getWorldPosition(new l.Vector3()).distanceTo(s.point);
    return o.material.color.setRGB(1, 0.08, 8e-3), o.scale.setScalar(0.87), { distance: s.distance, points: n < 0.128 ? 10 : n < 0.3 ? 5 : n < 0.48 ? 3 : 1 };
  }
  update(e) {
    for (const t of this.plates) t.scale.setScalar(Math.min(1, t.scale.x + e * 0.75)), t.material.color.lerp(this.white, 1 - Math.exp(-e * 5));
  }
}
function us(i, e) {
  if (i.grounded || i.climbing) return 0;
  const t = Math.min(1, Math.abs(i.vy) / 18), s = Math.min(1, Math.hypot(i.vx, i.vz) / 10);
  return (0.041 + t * 0.032 + s * 0.013) * (1 - 0.3 * e);
}
function Cn(i, e = Math.random) {
  if (!i) return { x: 0, y: 0 };
  const t = e() * Math.PI * 2, s = Math.sqrt(e()) * i;
  return { x: s * Math.cos(t), y: s * Math.sin(t) };
}
function En(i, e, t, s = Math.random) {
  const o = Cn(i, s), n = [o];
  if (t === 1) return n;
  const r = s() * Math.PI * 2;
  for (let a = 1; a < t; a++) {
    const c = r + Math.PI * 2 * (a - 1 + 0.52 * s()) / (t - 1), d = e * Math.sqrt(0.045 + 0.955 * s());
    n.push({ x: o.x + Math.cos(c) * d, y: o.y + Math.sin(c) * d });
  }
  return n;
}
const fs = `// Final scene composite. First-person geometry is drawn separately after this pass.
varying vec2 vUv;
uniform sampler2D frame, depthMap, glow;
uniform sampler2D visibility;
uniform vec2 contactPixel;
uniform mat4 inverseProjection;
uniform bool shadows,cinematic;
uniform mat4 cameraWorld;
uniform vec2 pixel;
uniform mat4 previousFromClip;
uniform bool motionBlur, bloom;
uniform float time;
float contactShadow(vec2 uv) {
  float z=texture2D(depthMap,uv).r*2.-1.;
  float depth=1./(inverseProjection[2][3]*z+inverseProjection[3][3]);
  if(depth>56.) return 1.;
  float guide=sqrt(depth/56.);
  float weight=.035, sum=.035;
  for(int i=0;i<5;i++){
    vec2 delta=vec2(0.);
    if(i>0) delta=vec2(i<3?-1.:1.,i%2==0?1.:-1.)*.76;
    vec2 pair=textureLod(visibility,uv+delta*contactPixel,0.).rg;
    float w=(i==0?1.25:1.)*exp(-abs(pair.g-guide)*118.);
    sum+=pair.r*w;
    weight+=w;
  }
  return sum/weight;
}
vec3 movingColor(vec2 uv) {
  vec3 center=texture2D(frame,uv).rgb;
  if(!motionBlur)return center;
  // Reproject visible positions through the previous camera to account for translation and rotation.
  float z=texture2D(depthMap,uv).r;
  vec4 old=previousFromClip*vec4(vec3(uv,z)*2.-1.,1.);
  vec2 offset=clamp(old.xy/max(.001,old.w)*.5+.5-uv,vec2(-.045),vec2(.045))*.53;
  if(dot(offset,offset)<dot(pixel,pixel)*.16)return center;
  vec3 color=center;
  for(int i=1;i<7;i++)color+=textureLod(frame,uv+float(i)/6.*offset,0.).rgb;
  return color/7.;
}
// Integrate coloured mist only up to the nearest opaque surface. The two
// banks of light stay fixed in world space when the player aims or turns.
vec3 mistLight(vec2 uv) {
  float depth=textureLod(depthMap,uv,0.).x;
  vec4 point=inverseProjection*vec4(uv*2.-1.,depth*2.-1.,1.);
  vec3 ray=mat3(cameraWorld)*(point.xyz/point.w);
  float limit=min(length(ray),78.);
  vec3 stepRay=normalize(ray)*limit/10.;
  float offset=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
  vec3 pos=cameraWorld[3].xyz+stepRay*offset;
  vec3 sum=vec3(0.);
  for(int j=0;j<10;j++){
    float cloud=.61+.2*sin(pos.x*.27+time*.13+pos.y*.86)+.17*cos(pos.z*.43-pos.y*.26-time*.19);
    vec2 beam=pos.xz+pos.y*vec2(.41,.14);
    float blue=exp(-dot(beam-vec2(-18.,-3.),beam-vec2(-18.,-3.))*.027);
    float warm=exp(-dot(beam-vec2(16.,-11.),beam-vec2(16.,-11.))*.021);
    float height=1.-smoothstep(3.,28.,pos.y);
    sum+=cloud*height*(vec3(.001,.002,.003)+vec3(.012,.065,.096)*blue+vec3(.105,.034,.009)*warm);
    pos+=stepRay;
  }
  return sum*limit*.0026;
}
void main() {
  vec2 uv=vUv;
  vec3 color=movingColor(uv);
  if(shadows) color*=mix(contactShadow(uv),1.,smoothstep(.27,1.,max(color.r,max(color.g,color.b))));
  if(cinematic)color+=mistLight(uv);
  if(bloom){
    vec3 aura=vec3(0.);
    for(int i=-5;i<=5;i++)aura+=textureLod(glow,uv+vec2(0.,float(i))*pixel*5.,0.).rgb*exp(-.095*float(i*i));
    color+=aura*.087;
  }
  color*=1.08-.48*dot(uv-.5,uv-.5);
  color=max(vec3(0.),color-.003);
  float luma=dot(color,vec3(.2126,.7152,.0722));
  color=mix(vec3(luma),color,1.08);
  color=max(color,vec3(0.));
  color=color*(1.025+color*.19)/(1.+color*(.73+.16*color));
  color=pow(color,vec3(1.01,1.015,1.035));
  color+=.0025*(fract(sin(dot(gl_FragCoord.xy+fract(time),vec2(12.9898,78.233)))*43758.54)-.5);
  gl_FragColor=vec4(color,1.);
  #include <colorspace_fragment>
}
`, ms = `// Estimate ambient visibility around each visible surface, in view-space metres.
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
}
`, Gt = { quality: 2, resolution: 0, pixelScale: 100, blur: !1, fps: !1 }, Tn = ["Low", "Medium", "High", "Ultra", "Cinematic"], An = [0, 540, 720, 900, 1080, 1440, 2160];
function ji(i, e, t, s) {
  const o = e / t, n = i.resolution || t * s, r = Math.round(Math.min(n * i.pixelScale / 100, 4096 / Math.max(1, o)));
  return { w: Math.round(r * o), h: r };
}
const Ci = "varying vec2 vUv; void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}";
class Pn {
  constructor(e) {
    this.renderer = e, e.debug.onShaderError = (s, o, n, r) => {
      (s.getShaderSource(r) ?? "").includes("#define SHADER_NAME PFPost") && (this.bypass = !0), console.error("Shader compilation failed", s.getProgramInfoLog(o), s.getShaderInfoLog(n), s.getShaderInfoLog(r));
    };
    const t = e.extensions.has("EXT_color_buffer_float") ? l.HalfFloatType : l.UnsignedByteType;
    this.color = new l.WebGLRenderTarget(1, 1, { type: t, depthTexture: new l.DepthTexture(1, 1) }), this.bright = new l.WebGLRenderTarget(1, 1, { type: t, depthBuffer: !1 }), this.post = new l.ShaderMaterial({ name: "PFPostComposite", vertexShader: Ci, fragmentShader: fs, depthTest: !1, depthWrite: !1, uniforms: { frame: { value: this.color.texture }, depthMap: { value: this.color.depthTexture }, visibility: { value: this.visibility.texture }, shadows: { value: !1 }, cinematic: { value: !1 }, cameraWorld: { value: new l.Matrix4() }, inverseProjection: { value: new l.Matrix4() }, contactPixel: { value: new l.Vector2() }, glow: { value: this.bright.texture }, pixel: { value: new l.Vector2() }, previousFromClip: { value: new l.Matrix4() }, time: { value: 0 }, motionBlur: { value: !1 }, bloom: { value: !0 } } }), this.contact = new l.ShaderMaterial({ name: "PFPostContact", vertexShader: Ci, fragmentShader: ms, depthTest: !1, depthWrite: !1, uniforms: { depthMap: this.post.uniforms.depthMap, pixel: this.post.uniforms.pixel, inverseProjection: this.post.uniforms.inverseProjection } }), this.extract = new l.ShaderMaterial({ name: "PFPostGlow", vertexShader: Ci, depthTest: !1, depthWrite: !1, uniforms: { frame: this.post.uniforms.frame, pixel: this.post.uniforms.pixel }, fragmentShader: `varying vec2 vUv;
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
        }` }), this.plane.frustumCulled = !1, this.screen.add(this.plane), this.mirrored.rotation.order = "YXZ";
  }
  renderer;
  screen = new l.Scene();
  plane = new l.Mesh(new l.PlaneGeometry(2, 2), new l.ShaderMaterial());
  camera = new l.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  color;
  bright;
  visibility = new l.WebGLRenderTarget(1, 1, { depthBuffer: !1, format: l.RGFormat });
  contact;
  post;
  extract;
  prev = new l.Matrix4();
  current = new l.Matrix4();
  fresh = !0;
  bypass = !/\bvoid\s+main\s*\(/.test(fs) || !/\bvoid\s+main\s*\(/.test(ms);
  settings = Gt;
  reflection = new l.WebGLRenderTarget(1, 1);
  get opticalFeed() {
    return this.bypass ? null : this.color.texture;
  }
  get renderSize() {
    return this.bypass ? "Direct · " + this.renderer.domElement.width + " × " + this.renderer.domElement.height : this.color.width + " × " + this.color.height;
  }
  mirrored = new l.PerspectiveCamera();
  waterClip = [new l.Plane(new l.Vector3(0, 1, 0), 0)];
  resize(e) {
    this.settings = { ...e };
    const { w: t, h: s } = ji(e, innerWidth, innerHeight, devicePixelRatio), o = ji(Gt, innerWidth, innerHeight, devicePixelRatio);
    this.renderer.setSize(o.w, o.h, !1);
    const n = e.quality >= 3 && t * s <= 4e6 && s <= o.h ? Math.min(4, this.renderer.capabilities.maxSamples) : 0;
    this.color.samples !== n && this.color.dispose(), this.color.samples = n, this.color.setSize(t, s);
    const r = Math.max([4, 4, 3, 2, 1.35][e.quality], Math.max(t, s) / (e.quality === 4 ? 2560 : 1440));
    this.reflection.setSize(Math.ceil(t / r), Math.ceil(s / r)), this.visibility.setSize(Math.ceil(t / r), Math.ceil(s / r)), this.post.uniforms.contactPixel.value.set(1 / this.visibility.width, 1 / this.visibility.height), this.post.uniforms.cinematic.value = e.quality === 4, this.post.uniforms.shadows.value = e.quality >= 2;
    const a = e.quality === 4 ? 2 : 4;
    this.bright.setSize(Math.ceil(t / a), Math.ceil(s / a)), this.post.uniforms.pixel.value.set(1 / t, 1 / s), this.post.uniforms.bloom.value = e.quality > 0, this.fresh = !0;
  }
  render(e, t, s, o, n) {
    const r = this.renderer, a = this.settings.quality;
    if (t.updateMatrixWorld(), o.children.length && a >= 2 && t.position.y > 0.05) {
      this.mirrored.projectionMatrix.copy(t.projectionMatrix), this.mirrored.position.copy(t.position), this.mirrored.position.y = 2 * (n ?? 0) - t.position.y, this.mirrored.rotation.set(-t.rotation.x, t.rotation.y, -t.rotation.z, "YXZ"), o.visible = !1;
      const d = r.clippingPlanes;
      n !== void 0 && (this.waterClip[0].constant = -n, r.clippingPlanes = this.waterClip);
      try {
        r.setRenderTarget(this.reflection), r.clear(), r.render(e, this.mirrored);
      } finally {
        r.clippingPlanes = d, o.visible = !0;
      }
    }
    if (this.bypass) {
      r.setRenderTarget(null), r.clear(), r.render(e, t);
      return;
    }
    const c = this.post.uniforms;
    c.cameraWorld.value.copy(t.matrixWorld), c.inverseProjection.value.copy(t.projectionMatrixInverse), this.current.multiplyMatrices(t.projectionMatrix, t.matrixWorldInverse), c.previousFromClip.value.copy(this.current).invert().premultiply(this.prev), c.motionBlur.value = this.settings.blur && !this.fresh, c.time.value = s, this.prev.copy(this.current), this.fresh = !1, r.setRenderTarget(this.color), r.clear(), r.render(e, t), a >= 2 && (r.setRenderTarget(this.visibility), this.plane.material = this.contact, r.render(this.screen, this.camera)), a > 0 && (r.setRenderTarget(this.bright), this.plane.material = this.extract, r.render(this.screen, this.camera)), r.setRenderTarget(null), this.plane.material = this.post, r.render(this.screen, this.camera), this.bypass && (r.clear(), r.render(e, t));
  }
}
let ce, Bt, Di;
function Ws(i) {
  if (window.AudioContext) {
    if (!ce) {
      ce = new AudioContext(), Bt = ce.createGain(), Bt.connect(ce.destination), Di = ce.createBuffer(1, ce.sampleRate * 0.5, ce.sampleRate);
      const e = Di.getChannelData(0);
      for (let t = 0; t < e.length; t++) e[t] = Math.random() * 2 - 1;
    }
    ce.state === "suspended" && ce.resume(), Bt.gain.value = i * 0.42;
  }
}
function B(i, e, t, s, o = 0, n = !1) {
  if (!ce) return;
  const r = ce.currentTime + o, a = ce.createGain();
  if (a.connect(Bt), a.gain.setValueAtTime(s, r), a.gain.exponentialRampToValueAtTime(1e-4, r + t), n) {
    const c = ce.createBiquadFilter();
    c.frequency.setValueAtTime(i, r), c.frequency.exponentialRampToValueAtTime(e, r + t), c.connect(a);
    const d = ce.createBufferSource();
    d.buffer = Di, d.connect(c), d.start(r), d.stop(r + t);
  } else {
    const c = ce.createOscillator();
    c.frequency.setValueAtTime(i, r), c.frequency.exponentialRampToValueAtTime(e, r + t), c.connect(a), c.start(r), c.stop(r + t);
  }
}
function Ae(i, e = 1) {
  switch (i) {
    case "click":
      B(800, 350, 0.09, 0.16), B(1200, 900, 0.055, 0.09, 0.035);
      break;
    case "fall":
      if (ce) {
        const t = ce.currentTime, s = ce.createOscillator();
        s.type = "sawtooth", s.frequency.setValueAtTime(148, t), s.frequency.exponentialRampToValueAtTime(67, t + 0.31);
        for (const [o, n] of [[510, 0.45], [1040, 0.19]]) {
          const r = ce.createBiquadFilter(), a = ce.createGain();
          r.type = "bandpass", r.Q.value = 5, r.frequency.setValueAtTime(o, t), r.frequency.linearRampToValueAtTime(o * 0.74, t + 0.28), a.gain.setValueAtTime(1e-4, t), a.gain.linearRampToValueAtTime(n, t + 0.037), a.gain.exponentialRampToValueAtTime(1e-4, t + 0.35), s.connect(r).connect(a).connect(Bt);
        }
        s.start(t), s.stop(t + 0.36);
      }
      B(155, 30, 0.32, 0.88), B(1850, 350, 0.35, 0.5, 0.025, !0);
      break;
    case "slide":
    case "roll":
      B(2900, 260, 0.48, 0.39, 0, !0), B(550, 85, 0.33, 0.41, 0.13, !0), i === "roll" && B(140, 46, 0.24, 0.63, 0.17);
      break;
    case "bull":
    case "head":
      B(2170, 1750, 0.19, 0.29), B(3120, 2660, 0.22, 0.21, 0.036), B(560, 1120, 0.14, 0.18, 0.06);
      break;
    case "distant":
      B(130, 56, 0.19, 0.25), B(2700, 340, 0.24, 0.28, 0, !0);
      break;
    case "pulse":
      B(1350, 120, 0.21, 0.37), B(450, 39, 0.32, 0.49), B(8700, 200, 0.15, 0.23, 0, !0);
      break;
    case "silenced":
      B(640, 110, 0.11, 0.29), B(2700, 380, 0.16, 0.22, 0, !0);
      break;
    case "rail":
      B(2200, 92, 0.43, 0.48), B(190, 44, 0.39, 0.66), B(9550, 46, 0.46, 0.59, 0, !0);
      break;
    case "pump":
    case "scatter":
      B(126, 31, 0.42, 0.89), B(8700, 220, 0.37, 0.93, 0, !0), B(3700, 260, 0.38, 0.55, 0.033, !0), B(1850, 90, 0.32, 0.28, 0.126, !0), i === "pump" && (B(4100, 950, 0.16, 0.36, 0.33, !0), B(2300, 500, 0.13, 0.42, 0.51, !0), B(655, 190, 0.11, 0.21, 0.53));
      break;
    case "shot":
      B(3600 + Math.random() * 800, 920, 0.055, 0.34, 0, !0), B(1800, 260, 0.25, 0.23, 0.107, !0), e > 5 && B(84, 26, 0.42, 0.71, 0.04), B(3400, 1200, 0.08, 0.17, 0.17, !0), B(160 - e * 8, 42, 0.23, 0.91), B(12e3, 170, 0.27, 0.87, 0, !0), B(1500, 95, 0.29, 0.45, 0.06, !0);
      break;
    case "hit":
      B(1560, 760, 0.09, 0.28), B(3e3, 500, 0.07, 0.45, 0, !0);
      break;
    case "kill":
    case "gate":
      B(530, 700, 0.12, 0.32), B(1070, 1410, 0.23, 0.33, 0.09);
      break;
    case "hurt":
      B(100, 33, 0.3, 0.7), B(2050, 280, 0.19, 0.56, 0, !0);
      break;
    case "reload":
      B(4700, 400, 0.14, 0.4, 0, !0), B(3700, 1800, 0.13, 0.36, e * 0.48, !0), B(1400, 600, 0.18, 0.31, e * 0.84, !0), B(790, 370, 0.12, 0.19, e * 0.865);
      break;
    case "jump":
    case "climb":
      B(1300, 290, 0.21, 0.23, 0, !0);
      break;
    case "triple":
      B(410, 960, 0.25, 0.23), B(650, 1380, 0.32, 0.12, 0.064), B(3900, 230, 0.39, 0.2, 0, !0);
      break;
    case "double":
      B(260, 620, 0.19, 0.25), B(3e3, 350, 0.27, 0.25, 0, !0);
      break;
    case "land":
    case "step":
      B(95, 40, 0.12, i === "step" ? 0.18 : 0.46), B(1600, 130, 0.13, 0.13, 0, !0);
      break;
    case "boost":
      B(85, 540, 0.43, 0.48), B(440, 4100, 0.5, 0.5, 0, !0);
      break;
  }
}
const Ot = (i = 0, e = 0, t = 0) => new l.Vector3(i, e, t), vs = (i) => i.map((e) => new l.Box3(Ot(e.x - e.w / 2, e.bottom, e.z - e.d / 2), Ot(e.x + e.w / 2, e.top, e.z + e.d / 2))), xe = new l.Ray(), Ie = Ot();
function gs(i) {
  let e = 120;
  for (const t of i) xe.intersectBox(t, Ie) && (e = Math.min(e, Ie.distanceTo(xe.origin)));
  return e;
}
const Ei = new l.Box3(), bs = new l.Sphere(new l.Vector3(), 0.212), Rn = Ls(1), ee = (i) => document.getElementById(i), te = (i, e) => {
  const t = ee(i);
  t.textContent !== e && (t.textContent = e);
};
class Ln {
  renderer = new l.WebGLRenderer({ antialias: !0 });
  scene = new l.Scene();
  view = new l.Scene();
  cam = new l.PerspectiveCamera(82, 1, 0.04, 380);
  handsCam = new l.PerspectiveCamera(58, 1, 0.015, 8);
  legs = new Us(!0);
  gait = 0;
  stroke = 0;
  tuckLegs = 0;
  outfit = 0;
  lens = $s.clone();
  inertia = new l.Vector2();
  rig = new l.Group();
  hands = [hs(-1), hs(1)];
  muzzle = Pi();
  impact = Pi(!0);
  fireLight = new l.PointLight(16751187, 0, 1.8, 1.6);
  fx = new Pn(this.renderer);
  world = Mn(this.scene, this.fx, this.renderer);
  cfg = Gt;
  lost = !1;
  frames = 0;
  fpsTime = 0;
  actors = es.map(() => new Hs());
  walls = vs(nt.blocks);
  patrol = [];
  runners = new l.Group();
  barArms = nn();
  handsFree = !1;
  player = new ts();
  safeUntil = 0;
  elapsed = 0;
  sites = /* @__PURE__ */ new Map();
  outdoors;
  map;
  walk;
  drag = new hn(this.canvas, () => !!this.walk && this.active && !this.paused && !this.dead && !this.lost && !document.pointerLockElement, (e, t) => this.turn(e, t), () => {
    this.button(0, !0), this.button(0, !1);
  });
  run;
  onFinish = (e, t, s, o) => {
  };
  get mapState() {
    const { x: e, z: t, yaw: s } = this.player, o = this.room ? [] : this.actors.filter((n) => n.hp > 0 && n.model.visible).map((n) => n.model.position);
    return { x: e, z: t, yaw: s, enemies: o, site: this.walk ? this.map : void 0, duel: !!this.room, run: this.run, gate: this.run?.step ?? this.gate };
  }
  kit = Ls();
  spec = _t(this.kit);
  range = new Sn();
  points = 0;
  headshots = new is();
  streak = new is();
  damageEnd = 0;
  paidUntil = 0;
  payout = 0;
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
  fov = 82;
  onDeath = (e, t) => {
  };
  onSpawn = () => {
  };
  onElim = () => {
  };
  get dead() {
    return this.deathUntil > 0;
  }
  get canvas() {
    return this.renderer.domElement;
  }
  constructor() {
    const e = this.renderer;
    Fs(e), e.autoClear = !1, this.canvas.id = "viewport", this.canvas.tabIndex = -1, this.canvas.addEventListener("webglcontextlost", (o) => {
      o.preventDefault(), this.lost = !0, this.clearInput(), ee("hint").hidden = !1, te("hint", "Graphics interrupted · Waiting for WebGL · Esc for menu");
    }), this.canvas.addEventListener("webglcontextrestored", () => {
      this.lost = !1, this.previous = performance.now(), this.renderer.autoClear = !1, this.resize({ ...this.cfg, quality: Math.min(2, this.cfg.quality), resolution: Math.min(1080, this.cfg.resolution || innerHeight * devicePixelRatio), pixelScale: Math.min(100, this.cfg.pixelScale) }), this.hint("Graphics restored · Reduced GPU load for this session");
    }), ee("game").prepend(this.canvas), this.cam.rotation.order = "YXZ", this.view.add(this.rig, ...this.hands, this.fireLight), mi(this.view), this.scene.add(this.range.model), this.runners.add(this.legs.model, this.impact, this.barArms.model, ...this.actors.map((o) => o.model));
    const t = new l.MeshBasicMaterial({ transparent: !0, depthWrite: !1, map: uo(64, (o) => {
      const n = o.createRadialGradient(32, 32, 1, 32, 32, 32);
      n.addColorStop(0, "#1b100bc0"), n.addColorStop(0.48, "#2813095c"), n.addColorStop(1, "#29170b00"), o.fillStyle = n, o.fillRect(0, 0, 64, 64);
    }) }), s = new l.PlaneGeometry(1.24, 1.56);
    for (const o of this.actors) {
      const n = new l.Mesh(s, t);
      n.rotation.x = -Math.PI / 2, n.position.y = 0.012, n.name = "contact", o.model.add(n);
    }
    addEventListener("resize", () => this.resize()), this.resize();
  }
  resize(e = this.cfg) {
    this.cfg = { ...e }, this.fx.resize(e), ee("fps").hidden = !e.fps, this.handsCam.aspect = this.cam.aspect = innerWidth / innerHeight, this.handsCam.updateProjectionMatrix(), this.cam.updateProjectionMatrix();
  }
  start(e, t, s, o) {
    this.active && this.stop(), this.run = s ? new fo(s) : void 0, o && !this.sites.has(o.id) && this.sites.set(o.id, o.build(this.fx)), this.map = o, this.outdoors = o && this.sites.get(o.id), this.walk = o && this.outdoors && o.walker(this.outdoors.solids), o?.startSpot && this.walk?.visit(o.startSpot), ee("game").classList.toggle("outdoors", !!o), o || this.world.setCourse(s), (this.outdoors?.scene ?? this.scene).add(this.runners), this.walls = vs(this.outdoors?.solids ?? (s ?? nt).blocks), this.patrol = o && this.outdoors ? jo(o.bots, this.outdoors.solids) : [], this.impact.visible = !1, this.safeUntil = 0, this.accumulator = this.elapsed = 0, this.room = t, this.tracked.clear(), this.lastBoard = "", this.lastDeaths.clear(), this.feedUntil = 0, ee("feed").hidden = !0, ee("leaderboard").hidden = !t?.match, ee("scoreHud").hidden = !!t?.match, this.range.model.visible = !t && !s && !o, this.points = 0, this.time = this.kills = this.deaths = this.shots = this.gate = this.life = 0, this.hintEnd = this.paidUntil = 0, this.botsActive = !!s, this.active = !0, this.paused = !1, this.equip(e), this.spawn(), this.resize(), this.previous = performance.now(), this.actors.forEach((n, r) => {
      const a = this.patrol[r] ?? (s ?? nt).bots[r];
      n.model.visible = !t && !!a, n.shielded = !1, n.model.getObjectByName("contact").visible = !!o, n.hp = a || t ? 100 : 0, a && n.model.position.set(a.x, a.y, a.z), n.revive = 0, n.next = 2 + r * 0.6, n.lastShot = -1;
    }), t && !t.match && (t.onHit = (n, r, a, c) => {
      if (this.life !== r || this.dead || !t.snapshot || t.snapshot.stow) return;
      const d = me[t.snapshot.kit.gun], m = ss(d.damage, d.pellets ?? 1, a, c);
      m && this.hurt(m, this.actors[0]);
    }, t.onKill = () => this.score()), this.frame(this.previous);
  }
  visit(e) {
    !this.walk || !this.outdoors || !this.map || (this.clearInput(), this.walk = this.map.walker(this.outdoors.solids), this.walk.visit(e), this.player = this.walk.body, this.safeUntil = this.time + 2, this.zoom = this.kick = this.lastStep = 0);
  }
  spawn() {
    if (this.walk && this.dead && this.life > 0 && this.visit(this.map?.startSpot ?? 0), this.life++, this.damageEnd = this.headshots.until = this.streak.until = 0, this.killer = void 0, this.killerId = "", this.falling = !1, this.player = this.walk?.body ?? new ts(this.run?.course), this.run && (Object.assign(this.player, this.run.spawn), this.safeUntil = this.time + 2.25), this.gait = this.tuckLegs = this.lastStep = 0, this.room?.match) {
      const e = this.room.match.player(this.room.id);
      Object.assign(this.player, mo[e.slot]);
    } else this.room && !this.room.host && (this.player.z = -25, this.player.x = 12, this.player.yaw = Math.PI - 0.17);
    this.deathUntil = this.kick = this.zoom = this.hit = this.pulse = this.reload = this.cooldown = 0, this.hp = 100, this.lastHit = this.time, this.gate = 0, this.ammo = this.spec.ammo, this.clearInput();
  }
  stop() {
    this.active = !1, this.room?.close(), this.room = void 0, cancelAnimationFrame(this.af), this.clearInput();
  }
  clearInput() {
    this.drag.reset(), this.burstLeft = 0, this.held = this.aim = this.onFire = !1, this.keys.clear();
  }
  equip(e) {
    this.handsFree = !1, this.kit = { ...e }, ee("game").classList.toggle("sniper", Rs(e.gun)), this.spec = _t(e), this.rig.clear();
    const t = qt(e);
    No(t, this.lens), this.rig.add(t, Os(e, !0), this.muzzle), Dt(this.view, this.outfit), Dt(this.legs.model, this.outfit), Dt(this.barArms.model, this.outfit), this.inertia.set(0, 0), this.muzzle.position.set(0, 0.034, (ci(e.gun) ? 0.065 : 0.115) - this.spec.length - 0.05), this.ammo = this.spec.ammo, this.reload = 0, this.kick = 0, this.clearInput();
  }
  look(e, t) {
    this.turn(e * 21e-4, t * 21e-4);
  }
  turn(e, t) {
    if (this.player.bar) return;
    const s = this.sensitivity * (1 - this.zoom * (1 - 1 / this.kit.scope));
    this.inertia.x = l.MathUtils.clamp(this.inertia.x + e * s, -0.23, 0.23), this.inertia.y = l.MathUtils.clamp(this.inertia.y + t * s, -0.18, 0.18), this.player.yaw -= e * s, this.player.pitch = l.MathUtils.clamp(this.player.pitch - t * s, -1.49, 1.49);
  }
  button(e, t) {
    t && (this.player.bar || this.walk?.swimming) || (t && (e === 0 || e === 2) && (this.handsFree = !1), e === 2 && (this.aim = t), e === 0 && (this.held = t, t && (this.onFire = !0)));
  }
  key(e) {
    if (this.keys.add(e), e === "Space" && !this.walk?.swimming && this.player.jump(), this.walk && e === "KeyH" && !this.walk.swimming && !this.player.bar && (this.handsFree = !this.handsFree, this.held = this.aim = this.onFire = !1, this.reload = this.burstLeft = 0), e === "KeyR" && !this.walk?.swimming && !this.handsFree && this.load(), !this.room && !this.run && e === "KeyF") {
      if (this.botsActive = !this.botsActive, this.botsActive) this.actors.forEach((t, s) => t.next = this.time + 0.65 + s * 0.23);
      else for (const t of this.actors) t.hp = 100, t.revive = 0, t.next = this.time + 1, t.model.visible = !0;
      this.hint(this.walk ? this.botsActive ? "Boti střílejí  ·  Bez oživování" : "Boti obnoveni  ·  Palba vypnutá" : this.botsActive ? "Firing drill · No respawns · F to reset" : "Bots restored · Return fire off");
    }
    !this.room && e === "KeyT" && (this.walk ? this.visit(0) : this.run ? this.retry() : this.spawn());
  }
  retry() {
    this.deaths++, this.elapsed += 2, this.spawn(), this.hint("Checkpoint " + this.run.step + "   ·   +2 s");
  }
  hint(e) {
    te("hint", e), this.hintEnd = this.time + 2.1;
  }
  load() {
    !this.reload && this.ammo < this.spec.ammo && !this.player.stowed && (this.burstLeft = 0, this.reload = this.spec.reload, Ae("reload", this.reload));
  }
  hurt(e, t) {
    this.dead || (this.hp = Math.max(0, this.hp - e), this.lastHit = this.time, this.pulse = 0.55, Ae(t ? "hurt" : "fall"), !(this.hp > 0) && (this.deaths++, this.deathUntil = performance.now() + vo, this.killer = t, this.clearInput(), t && this.room && (this.killerId = this.room.match ? this.room.match.player(this.room.id).attacker : this.room.peer, this.room.match || this.room.killed(this.life)), this.onDeath(t ? this.room?.match ? jt(this.actors.indexOf(t)) : this.room ? "Runner " + this.room.peer.slice(0, 4) : "Drone 0" + (this.actors.indexOf(t) + 1) : "Fall", this.killerId)));
  }
  score() {
    this.kills++, Ae("kill"), this.onElim(), this.payout = (this.time < this.paidUntil ? this.payout : 0) + js, this.paidUntil = this.time + 1.6, te("payout", "+" + this.payout + " coins"), this.streak.add(this.time), !this.run && this.botsActive && !this.actors.some((e) => e.hp > 0) && this.hint(this.walk ? "Všichni boti vyřazeni  ·  F pro obnovení" : "Drill cleared · F to restore bots");
  }
  fire() {
    if (this.cooldown > 0 || this.reload || this.player.stowed || this.handsFree || this.walk?.swimming) return;
    if (!this.ammo) {
      this.load();
      return;
    }
    const e = this.spec;
    this.ammo--, this.cooldown = 60 / e.rpm, this.shots++, this.kick = 1, e.burst > 1 && (this.burstLeft > 0 ? this.burstLeft-- : this.burstLeft = e.burst - 1, this.burstLeft || (this.cooldown += 0.195));
    const t = this.kit.gun;
    Ae(t === 8 ? "pump" : e.pellets > 1 ? "scatter" : t === 19 ? "pulse" : t === 17 ? "rail" : t === 14 ? "silenced" : "shot", e.mass);
    const s = this.player;
    xe.origin.set(s.x, s.y + s.viewHeight, s.z);
    const o = En(us(s, this.zoom), e.cone * (1 - 0.23 * this.zoom), e.pellets), n = new l.Euler(s.lookPitch, s.yaw, s.roll, "YXZ"), r = /* @__PURE__ */ new Map();
    let a = 0, c = !1, d = 118;
    for (const g of o) {
      xe.direction.set(g.x, g.y, -1).normalize().applyEuler(n);
      let y = gs(this.walls), f, b = !1;
      for (const S of this.actors) {
        if (!S.model.visible || !S.hp) continue;
        const { x: E, y: j, z: k } = S.model.position, A = j - 0.6 * S.crouch;
        Ei.min.set(E - 0.316, j, k - 0.254), Ei.max.set(E + 0.316, A + 1.434, k + 0.254);
        const R = xe.intersectBox(Ei, Ie) ? xe.origin.distanceTo(Ie) : 1 / 0;
        bs.center.set(E, A + 1.566, k);
        const T = xe.intersectSphere(bs, Ie) ? xe.origin.distanceTo(Ie) : 1 / 0, u = Math.min(T, R);
        u < y && (f = S, b = T < R, y = u);
      }
      const x = this.range.model.visible ? this.range.shoot(xe, y) : void 0;
      if (x) y = x.distance, a += x.points, c ||= x.points === 10;
      else if (f) {
        const S = r.get(f) ?? { count: 0, heads: 0 };
        S.count++, b && S.heads++, r.set(f, S);
      }
      y < d && (d = y, xe.at(y - 0.04, this.impact.position));
    }
    this.impact.visible = d < 118, a && (this.points += a, this.hit = 0.18, ee("marker").classList.toggle("head", c), this.hint((c ? "Bullseye" : "Target") + "  +" + a + "  ·  Range " + this.points), Ae("bull"));
    let m = 0, p = !1;
    const h = [];
    for (const [g, { count: y, heads: f }] of r) {
      if (this.room?.match) {
        const x = this.tracked.get(g);
        if (!x || this.room.match.player(x.id)?.shield) {
          this.hint("Spawn protection");
          continue;
        }
        h.push({ id: x.id, life: x.state.life, hits: y, heads: f });
      }
      const b = Math.min(g.hp, ss(e.damage, e.pellets, y, f));
      m += b, p ||= f > 0, !this.room?.match && (this.room ? (this.broadcastPose(), this.room.hit(f > 0, this.room.snapshot.life, y, f)) : (g.hp -= b, g.hp || (g.revive = this.time + 3, g.model.visible = !1, this.score())));
    }
    h.length && this.room.strike({ shot: this.shots, targets: h }), m > 0 && (this.hit = 0.16, Ae(p ? "head" : "hit"), p && this.headshots.add(this.time), te("damage", "−" + Math.ceil(m) + " HP"), this.damageEnd = this.time + 0.79, ee("damage").classList.toggle("critical", p), ee("marker").classList.toggle("head", p)), s.pitch = Math.min(1.49, s.pitch + 0.016 * e.kick * (this.zoom > 0.5 ? 0.54 : 1)), this.ammo || this.load();
  }
  simulate(e) {
    const t = this.player;
    if (!this.run?.done) {
      if (this.time += e, this.run && ((this.keys.has("KeyW") || this.keys.has("KeyS") || this.keys.has("KeyA") || this.keys.has("KeyD") || this.keys.has("Space") || this.onFire) && (this.run.started = !0), this.run.started && (this.elapsed += e)), this.kick = Math.max(0, this.kick - e * 7), this.pulse = Math.max(0, this.pulse - e), this.hit = Math.max(0, this.hit - e), this.cooldown = Math.max(0, this.cooldown - e), !this.dead && !this.paused && !this.falling) {
        this.look((Number(this.keys.has("ArrowRight")) - Number(this.keys.has("ArrowLeft"))) * e * 1e3, (Number(this.keys.has("ArrowDown")) - Number(this.keys.has("ArrowUp"))) * e * 700);
        const s = this.aim || this.held || this.onFire || this.burstLeft > 0;
        if (this.walk ? (this.drag.update(e), this.walk.update(e, this.keys, this.spec, s)) : t.update(e, this.keys, this.spec, s), t.sound && Ae(t.sound), t.sound === "triple" && this.hint(oe[this.kit.skin ?? 0].name + "   ·   Triple jump"), this.run && t.y < this.run.last.top - 5.3) {
          this.retry();
          return;
        }
        if (t.damage && !this.walk) if (this.room?.match) {
          if (this.room.fall(t.damage), this.falling = t.y < -14, this.falling) return;
        } else this.hurt(t.damage);
        if (this.dead) return;
        t.step - this.lastStep > Math.PI && (Ae("step"), this.lastStep = t.step);
        const o = this.walk && (this.walk.swimming || t.bar || t.vaulting);
        if (o && (this.held = this.onFire = !1), (t.stowed || o) && (this.burstLeft = 0, this.reload = 0, this.aim = !1), this.reload > 0 && (this.reload = Math.max(0, this.reload - e), this.reload || (this.ammo = this.spec.ammo)), (this.onFire || this.burstLeft || this.held && this.spec.auto) && this.fire(), this.onFire = !1, !this.room?.match && this.time - this.lastHit > 5 && (this.hp = Math.min(100, this.hp + e * 13)), this.run) {
          if (this.run.advance(t)) {
            if (Ae("gate"), this.run.done) {
              this.paused = !0, this.clearInput(), this.onFinish(this.run.course, this.elapsed, this.deaths, this.kills);
              return;
            }
            this.hint("Checkpoint " + this.run.step + "  /  " + this.run.course.checkpoints.length + "    ·    " + this.run.cue);
          }
        } else if (!this.room && !this.walk) {
          const n = bi[this.gate];
          Math.hypot(t.x - n.x, t.z - n.z) < 1.6 && Math.abs(t.y - n.top) < 1.38 && (this.gate || (this.lap = this.time), Ae("gate"), this.gate = (this.gate + 1) % bi.length, this.hint(this.gate ? "Gate " + this.gate + " / " + bi.length : "Course complete   " + (this.time - this.lap).toFixed(2) + " s"));
        }
      }
      this.room || this.actors.forEach((s, o) => {
        const n = this.patrol[o];
        if (!s.hp) {
          if (this.botsActive || s.revive > this.time) return;
          s.hp = 100, s.next = this.time + 1, n?.respawn(t);
        }
        const r = s.model.position;
        if (n) n.update(e, t), r.set(n.x, n.y, n.z);
        else {
          const p = (this.run?.course.bots ?? es)[o];
          r.set(p.x + Math.sin(this.time * 0.86 + o * 2) * p.range, p.y, p.z);
        }
        const a = t.x - r.x, c = t.z - r.z, d = n && (!this.botsActive || Math.hypot(a, c) > 25 || this.walk?.swimming);
        if (s.targetYaw = d ? n.yaw : Math.atan2(-a, -c), s.pitch = d ? 0 : Math.atan2(t.y - r.y, Math.hypot(a, c)), !this.botsActive || this.dead || s.next > this.time || Math.hypot(a, c) > 25 || this.walk?.swimming || this.time < this.safeUntil || this.run && !this.run.canFire(o)) return;
        s.next = this.time + 1.3 + Math.random() * 0.9, xe.origin.copy(r), xe.origin.y += 1.46, Ie.set(t.x, t.y + 1.1 - t.crouch * 0.48, t.z);
        const m = Ie.distanceTo(xe.origin);
        xe.direction.subVectors(Ie, xe.origin).normalize(), !(gs(this.walls) < m) && (s.lastShot = this.time, Ae("distant"), this.time > 2 && Math.random() < (t.sliding || t.rolling ? 0.16 : t.running ? 0.28 : 0.78) && this.hurt(this.run ? 10 : 14, s));
      });
    }
  }
  syncMatch(e) {
    const t = e.match, s = t.player(e.id);
    for (; this.kills < s.kills; ) this.score();
    for (const o of t.players) {
      const n = this.lastDeaths.get(o.id);
      if (n !== void 0 && o.deaths > n) {
        const r = t.player(o.attacker), a = o.id === e.id ? "You" : jt(o.slot), c = r?.id === e.id ? "You" : r && jt(r.slot);
        te("feed", c ? c + "   ›   " + a : a + " fell"), this.feedUntil = this.time + 3;
      }
      this.lastDeaths.set(o.id, o.deaths);
    }
    if (ee("feed").hidden = this.time >= this.feedUntil, t.winner) {
      this.clearInput(), this.paused = !0, cancelAnimationFrame(this.af), this.onMatchEnd();
      return;
    }
    if (this.killer && !t.player(this.killerId)?.hp && (this.killer = void 0), !(s.life !== this.life || this.dead)) if (s.hp < this.hp) {
      const o = t.player(s.attacker);
      this.hurt(this.hp - s.hp, o ? this.actors[o.slot] : void 0);
    } else this.hp = s.hp;
  }
  drawPeer(e, t, s, o, n, r) {
    let a = this.tracked.get(e);
    const c = Ot(s.x, s.y, s.z);
    if (!a || a.id !== t || a.state.life !== s.life) a = { id: t, state: s, time: this.time, velocity: Ot() }, this.tracked.set(e, a), e.model.position.copy(c), e.lastShot = -1;
    else if (a.state !== s) {
      s.shot > a.state.shot && (e.lastShot = this.time, Ae("distant"));
      const m = a.state, p = this.time - a.time;
      a.velocity.set(s.x - m.x, 0, s.z - m.z), p < 0.05 || p > 0.5 || a.velocity.length() > 13 * p ? a.velocity.set(0, 0, 0) : a.velocity.multiplyScalar(1 / p), a.state = s, a.time = this.time;
    }
    this.room?.match && c.addScaledVector(a.velocity, Math.min(this.time - a.time, 0.14)), e.model.visible = e !== this.killer, e.wear(s.outfit ?? 0), e.hp = o, e.shielded = n, e.crouch = s.crouch ?? 0, e.pitch = s.pitch, e.targetYaw = s.yaw;
    const d = e.model.position.distanceTo(c);
    e.model.position.lerp(c, d > 5 ? 1 : 1 - Math.exp(-r * 20)), e.pose(s.kit, s.stow, s.yaw, d > 0.04 ? this.time * 13 : 0, this.player.yaw, this.time - e.lastShot < 0.08, !!s.air, d > 0.04, this.time);
  }
  updateActors(e) {
    const t = this.player, s = this.room;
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
      o.wear([2, 5, 9, 4, 1, 7, 3, 11][n % 8]);
      const r = this.patrol[n], a = r ? Math.min(1, r.speed / 3) : Math.abs(Math.cos(this.time * 0.86 + n * 2)) * 0.65;
      o.pose(Rn, !1, o.targetYaw, r?.step ?? this.time * 5.16 + n * 2, t.yaw, this.time - o.lastShot < 0.12, !1, !r || r.speed > 0, this.time + n, a);
    });
  }
  broadcastPose() {
    const e = this.player;
    this.room?.publish({ x: e.x, y: e.y, z: e.z, yaw: e.yaw, pitch: e.lookPitch, hp: this.hp, stow: e.stowed, air: !e.grounded, crouch: e.crouch, shot: this.shots, kit: this.kit, outfit: this.outfit, life: this.life });
  }
  viewModel(e) {
    const t = this.player, s = !!this.walk?.swimming, o = !!this.walk && (s || this.handsFree || t.running || !!t.vaulting || !!t.bar), n = !o && this.aim && !t.stowed && !this.reload && !this.dead;
    ee("game").classList.toggle("aiming", n), this.zoom += ((n ? 1 : 0) - this.zoom) * (1 - Math.exp(-e * 19));
    const r = this.zoom, a = 1 - r, c = Math.sin(t.step) * 0.012 * a;
    this.cam.fov = 2 * Math.atan(Math.tan((this.fov + (t.running ? 4 : 0)) * Math.PI / 360) / (1 + (this.kit.scope === 1 ? 0.26 : this.kit.scope - 1) * r)) * 180 / Math.PI, this.cam.updateProjectionMatrix();
    const d = us(t, r) + this.spec.cone * (1 - 0.23 * r), m = ee("cross");
    m.classList.toggle("air", d > 0), d && m.style.setProperty("--diameter", (innerHeight * this.cam.projectionMatrix.elements[5] * d).toFixed(1) + "px"), this.cam.position.set(t.x, t.y + t.viewHeight + Math.cos(t.step * 2) * 9e-3, t.z), this.cam.rotation.set(t.lookPitch, t.yaw, t.roll, "YXZ"), this.dead && (this.killer ? (this.cam.position.copy(this.killer.model.position), this.cam.position.y += go - this.killer.crouch * 0.6, this.cam.rotation.set(this.killer.pitch, this.killer.targetYaw, 0, "YXZ")) : (this.cam.position.set(0, 24, 32), this.cam.lookAt(0, 4, 0)));
    const p = this.legs.model;
    p.visible = !this.dead;
    const h = 1 - Math.exp(-e * 15), g = Math.min(1, Math.hypot(t.vx, t.vz) / 8);
    this.gait += ((t.grounded ? g : 0) - this.gait) * h, this.tuckLegs += ((!t.grounded && !t.climbing ? 1 : 0) - this.tuckLegs) * h;
    const y = (t.vx * Math.cos(t.yaw) - t.vz * Math.sin(t.yaw)) / 10;
    this.legs.pose(t.climbing ? t.climbed * 3.2 : t.step, this.gait, this.tuckLegs, t.climbing ? 1 : 0, y, t.crouch), p.position.x = t.x + 0.31 * Math.sin(t.yaw), p.position.z = t.z + 0.31 * Math.cos(t.yaw), p.position.y += t.y - t.crouch * 0.6, p.rotation.y = t.yaw;
    const f = l.MathUtils.smoothstep(-t.pitch, 0.53, 1.42), b = t.holster, x = b * b * (3 - 2 * b), S = ci(this.kit.gun), E = Math.sin(this.reload / this.spec.reload * Math.PI), j = Math.sin(t.vaulting * Math.PI), k = Math.sin(this.time * 2) * 3e-3 - j * 0.045, A = this.kick * this.kick * this.spec.kick, R = 0.025 * E + ((S ? 0.182 : 0.209) + f * 0.116) * a + c, T = ((S ? -0.145 : -0.151) + k + Math.abs(c) * 0.55 - 0.063 * f) * a - (S ? 0.101 : 0.117) * r - E * 0.087 + A * 0.025, u = (S ? -0.71 : -0.715) + Math.min(1.35, A) * 0.038 + r * 0.075 - E * 0.042;
    this.rig.rotation.order = "YXZ", S ? (this.rig.position.set(R + x * 0.128, T - x * 0.39, u + x * 0.26), this.rig.rotation.set(A * 0.105 + E * 0.12 - x * 1.17, 0.14 * a + x * 0.2, -0.038 - E * 0.15 - x * 0.55 - j * 0.28)) : (this.rig.position.set(R + x * 0.39, T + x * 0.63, u + x * 0.42), this.rig.rotation.set(A * 0.066 + E * 0.11 + x * 1.69, 0.145 * a - x * 0.82, -0.04 - E * 0.18 - x * 0.67 - j * 0.28)), this.inertia.multiplyScalar(Math.exp(-e * 9));
    const v = a * (1 - x) * (1 - E);
    this.rig.rotation.z += v * (this.inertia.x * 0.28 + y * 0.052 + Math.sin(t.step) * this.gait * 0.032), this.rig.rotation.x += v * (this.inertia.y * 0.15 - 0.061 * this.gait + 7e-3 * Math.cos(this.time * 2)), this.rig.position.x += v * this.inertia.x * 0.055, this.rig.position.y += v * (this.inertia.y * 0.049 - 0.014 * this.gait), s && (this.stroke += e * (1.55 + Math.min(2.4, Math.hypot(t.vx, t.vz, t.vy) * 0.72))), this.barArms.pose(this.dead ? void 0 : t.bar, t.y), this.rig.visible = !o && x < 0.99 && !(this.kit.scope > 1 && r > 0.78), this.hands.forEach((M, L) => {
      const P = L * 2 - 1;
      if (M.visible = !t.bar && (o || t.climbing && x > 0.25), s) {
        const Z = this.stroke, N = (1 - Math.cos(Z)) * 0.5;
        M.position.set(P * (0.105 + 0.19 * N), -0.123 - 0.084 * N + 0.043 * Math.sin(Z), -0.61 + 0.21 * N), M.rotation.set(-1.22 + 0.48 * N, -P * (0.1 + 0.56 * N), P * 0.19);
        return;
      }
      if (o && !t.climbing && !t.bar) {
        const Z = Math.sin(t.step + L * Math.PI) * this.gait, N = 0.105 * j + 0.044 * this.tuckLegs + 7e-3 * Math.sin(this.time * 2.7 + P * 0.38);
        M.position.set(P * (0.226 + 0.03 * N), -0.19 + Z * 0.04 + N, -0.437 - Z * 0.068), M.rotation.set(-0.74 - 0.5 * j + 0.13 * Z, P * 0.35, -P * 0.24);
        return;
      }
      const _ = t.pulling ? 0.105 - 0.43 * t.pulling : 0.08 * Math.sin(t.climbed * 3.2 + L * Math.PI);
      M.position.set(P * (0.21 + _ * 0.17), -0.087 + _ - (1 - x) * 0.31, -0.42 - _ * 0.32), M.rotation.set(-0.35 - t.pulling * 0.75, -P * 0.16, P * 0.19);
    }), this.muzzle.visible = this.kick > 0.67 && !t.stowed && !o, this.impact.visible = this.impact.visible && this.kick > 0.08, rs(this.muzzle, this.kick, this.shots, 0.67), rs(this.impact, this.kick, this.shots, 0.08), this.fireLight.intensity = this.muzzle.visible ? Math.max(0, this.kick - 0.67) * 0.94 : 0, this.fireLight.intensity && (this.rig.updateMatrix(), this.fireLight.position.copy(this.muzzle.position).applyMatrix4(this.rig.matrix), this.fireLight.position.y += 0.13);
    const w = this.dead ? "dead" : n && this.kit.scope > 1 ? "scope" : t.stowed || o ? "stowed" : "free";
    this.lastAnim !== w && (this.lastAnim = w, ee("game").dataset.state = w);
  }
  hud() {
    const e = this.player;
    ee("damage").hidden = this.time >= this.damageEnd, ee("damage").style.opacity = String(Math.min(1, Math.max(0, (this.damageEnd - this.time) * 4))), te("heads", this.headshots.label(this.time, "Headshot")), te("streak", this.streak.label(this.time, "Elimination")), ee("payout").hidden = this.time >= this.paidUntil, te("health", String(Math.ceil(this.hp))), ee("healthbar").style.transform = "scaleX(" + this.hp / 100 + ")", ee("stamina").style.transform = "scaleX(" + e.stamina + ")", ee("stamina").classList.toggle("low", e.exhausted), te("count", String(this.ammo).padStart(2, "0")), te("capacity", "/ " + this.spec.ammo), te("weaponName", this.spec.name + (this.kit.skin ? " · " + oe[this.kit.skin].name : "") + "   ·   " + this.kit.scope + "×"), te("score", this.kills + "  /  " + this.deaths), ee("ammoHud").hidden = !!this.walk?.swimming || !!e.bar || this.handsFree;
    const t = this.run, s = ee("routeGuide");
    if (s.hidden = !t || t.done, this.walk && this.map) {
      const o = this.map;
      te("gamemode", o.name), te("task", o.status ? o.status(e.x, e.z, this.cam.position.y) : o.city + "   /   Volný trénink"), te("tutorial", (document.pointerLockElement || e.bar ? "" : "Táhni myší     ·     ") + (this.walk.swimming ? "WASD   Plavat     ·     C   Ponořit     ·     Mezerník   Vynořit     ·     M   Mapa" : e.bar ? "Pusť E pro návrat dolů     ·     Mezerník   Odskok" : (this.handsFree ? "H   Vytáhnout zbraň" : "H   Schovat zbraň") + "   ·   B   Výbava   ·   F   Palba botů " + (this.botsActive ? "zap." : "vyp.") + "   ·   M   Mapa"));
    } else if (t) {
      if (te("gamemode", "Challenge   /   " + t.course.name), te("task", "Gates  " + t.step + "/" + t.course.checkpoints.length + "    ·    " + hi(this.elapsed)), te("tutorial", "Shift   Sprint     ·     " + (this.spec.triple ? "Space ×3   Triple jump" : "Space ×2   Double jump") + "     ·     T   Retry     ·     M   Map     ·     Esc   Menu"), !t.done) {
        const o = t.target, n = Math.hypot(o.x - e.x, o.top - e.y, o.z - e.z);
        ee("compass").style.transform = "rotate(" + (e.yaw - si(e, o)) + "rad)", te("objective", t.cue + "    ·    " + Math.ceil(n) + " m");
      }
    } else if (this.room?.match) {
      const o = this.room.match, n = o.player(this.room.id), r = o.players.filter((c) => c.life > 0).length;
      te("gamemode", "Deathmatch   /   " + this.room.code), te("task", (r < 2 ? "Waiting for players" : "First to " + fi) + "   •   " + r + " / 4"), te("tutorial", n.shield && n.life === this.life ? "Spawn protection   ·   Ends when you fire" : "M   Map    ·    ESC   Menu");
      const a = o.players.map((c) => [c.id, !!c.life, c.kills, c.deaths].join(":")).join("|");
      a !== this.lastBoard && (ee("leaderboard").innerHTML = Ds(o.players, this.room.id), this.lastBoard = a);
    } else te("gamemode", this.room ? "Room   " + this.room.code : "Practice   /   Skyline"), te("task", this.room ? this.room.peer ? "Duel   •   2 / 2" : "Waiting for opponent   •   1 / 2" : "Gates  " + this.gate + "/10" + (this.gate ? "    " + (this.time - this.lap).toFixed(1) + " s" : "")), te("tutorial", this.room ? "M   Map    ·    ESC   Menu" : "B   Loadout     ·     F   Bots  " + (this.botsActive ? this.actors.filter((o) => o.hp > 0).length + " left" : "OFF") + "     ·     T   Reset     ·     M   Map     ·     ESC   Menu");
    ee("hit").style.opacity = String(this.pulse), ee("marker").style.opacity = String(this.hit * 9), te("move", this.walk && !this.dead && e.bar ? e.bar.lift === 1 ? "Výdrž na hrazdě" : "Přítah" : this.walk && !this.dead && !this.walk.swimming && e.nearbyBar ? "Drž E   ·   Přítah na hrazdě" : e.rolling ? "Roll" : e.sliding ? "Slide" : e.crouch > 0.55 ? "Crouch" : e.vaulting ? "Vault" : e.pulling ? "Pull up" : e.climbing ? "Climb   " + (this.spec.reach - e.climbed).toFixed(1) + " m   ·   Space   Wall jump" : e.stowed ? "Drawing weapon" : this.reload ? "Reloading" : e.exhausted ? "Recovering" : ""), ee("hint").hidden = this.hintEnd < this.time, this.dead && te("timer", String(Math.max(1, Math.ceil((this.deathUntil - performance.now()) / 1e3))));
  }
  frame = (e) => {
    if (!this.active) return;
    this.af = requestAnimationFrame(this.frame);
    const t = Math.max(0, Math.min(0.1, (e - this.previous) * 1e-3));
    if (this.previous = e, !(this.room?.match && (this.syncMatch(this.room), this.room.match.winner)) && (this.dead && performance.now() >= this.deathUntil && (this.spawn(), this.onSpawn()), !(this.lost || this.renderer.getContext().isContextLost()) && !(this.paused && !this.room && !this.dead))) {
      for (this.accumulator += t; this.accumulator >= 1 / 120; ) this.simulate(1 / 120), this.accumulator -= 1 / 120;
      this.range.model.visible && this.range.update(t), this.updateActors(t), Oi.value = this.time, this.outdoors || this.world.update(this.time, this.room || this.run?.done ? -1 : this.run?.step ?? this.gate, this.cfg.quality), this.view.environment = this.scene.environment, this.view.environmentIntensity = 0.78, this.viewModel(t), this.hud(), this.outdoors ? this.outdoors.render(this.renderer, this.cam, this.time, this.cfg.quality) : this.fx.render(this.scene, this.cam, this.time, this.world.ground), this.lens.uniforms.feed.value = this.fx.opticalFeed, this.lens.uniforms.live.value = !!this.fx.opticalFeed, this.renderer.clearDepth(), this.dead || this.renderer.render(this.view, this.handsCam), this.cfg.fps && (this.frames++, e - this.fpsTime > 550 && (te("fps", Math.round(this.frames * 1e3 / (e - this.fpsTime)) + " FPS  ·  " + this.fx.renderSize), this.fpsTime = e, this.frames = 0));
    }
  };
}
const Bi = (i) => i.map((e) => e.x + "," + e.z).join(" ");
function Js(i, e, t) {
  return `<rect x="${i.x - i.w / 2}" y="${i.z - i.d / 2}" width="${i.w}" height="${i.d}" rx=".28" fill="${e}" stroke="${t}" stroke-width=".15"/>`;
}
function jn(i) {
  const e = i.platforms, t = e[e.length - 1];
  return `<svg class="routePreview" viewBox="-30 -29 60 58" aria-hidden="true">
    ${e.map((s) => Js(s, "#263845", "#547485")).join("")}
    <polyline points="${Bi(e)}" stroke="currentColor" fill="none" stroke-width=".79" stroke-linejoin="round"/>
    ${e.map((s) => `<circle cx="${s.x}" cy="${s.z}" r="1.02" fill="currentColor"/>`).join("")}
    <circle cx="${e[0].x}" cy="${e[0].z}" r="2" fill="white"/>
    <circle cx="${t.x}" cy="${t.z}" r="2.65" fill="#ceff1a" stroke="#101822" stroke-width=".55"/>
  </svg>`;
}
function Dn({ x: i, z: e, yaw: t, run: s, gate: o, enemies: n, duel: r, site: a }) {
  if (a) return a.minimap({ x: i, z: e, yaw: t, enemies: n });
  const c = s?.course ?? nt, d = r ? [] : c.checkpoints, m = s ? s.course.platforms : d, p = d[o], h = s?.course.accent ?? "#66e1f7", g = c.blocks.map((x, S) => {
    const E = 13 + Math.min(25, x.top * 1.35), j = s && S >= m.length;
    return Js(x, j ? "#462d34" : "hsl(208 24% " + E + "%)", j ? "#ff8466" : x === p ? "#ceff1a" : "#7190a3");
  }).join(""), y = r ? "" : `
    <polyline points="${Bi(m)}" stroke="${h}" stroke-width=".35" stroke-dasharray=".8 .65" fill="none"/>
    <polyline points="${Bi(m.slice(0, o + (s ? 1 : 0)))}" stroke="${h}" stroke-width=".46" fill="none"/>
    ${d.map((x, S) => `<g transform="translate(${x.x} ${x.z})">
      <circle r="${S === o ? 1.87 : 1.45}" fill="${S === o ? "#ceff1a" : S < o ? h : "#101b25"}" stroke="${S === o ? "white" : h}" stroke-width=".14"/>
      <text y=".66" font-size="2.05" font-weight="800" text-anchor="middle" fill="${S <= o ? "#0c1116" : "white"}">${S + 1}</text>
    </g>`).join("")}`, f = c.pads.map((x) => `<g transform="translate(${x.x} ${x.z})">
    <rect x="-1.58" y="-1.58" width="3.16" height="3.16" fill="#087990" stroke="#5bf9ff" stroke-width=".16"/>
    <path d="M-1 .95 0 .1 1 .95 M-1 -.18 0 -1.05 1 -.18" fill="none" stroke="#adffff" stroke-width=".43"/>
  </g>`).join(""), b = r ? "" : n.map((x) => `<circle r=".72" cx="${x.x}" cy="${x.z}" fill="#ff5436" stroke="#34151b" stroke-width=".19"/>`).join("");
  return `<div class="mapBody">
    <svg class="radar" viewBox="-33 -33 66 66" role="img" aria-label="Overhead map of ${s?.course.name ?? "Skyline"}">
      <defs><pattern id="grid" width="4" height="4" patternUnits="userSpaceOnUse"><path d="M0 4 V0 H4" stroke="#303e4b" fill="none" stroke-width=".1"/></pattern></defs>
      <rect x="-33" y="-33" width="66" height="66" fill="url(#grid)"/>
      ${g}${f}${y}${b}
      <g transform="translate(${i} ${e}) rotate(${-t * 180 / Math.PI})">
        <path d="M0 0 -5 -7 Q0 -10 5 -7 Z" fill="#fff" opacity=".19"/>
        <path d="M0 -2.35 1.68 1.65 0 .98 -1.68 1.65Z" fill="white" stroke="#060d12" stroke-width=".32"/>
      </g>
      <path d="M29 -28 30 -31 31 -28 30 -28.7Z" fill="white"/>
      <text x="30" y="-25.7" fill="white" text-anchor="middle" font-size="2.1">N</text>
    </svg>
    <div class="mapKey"><small>${s ? "Parkour Challenge" : r ? "Private duel" : "Practice"}</small>
      <h3>${s?.course.name ?? "Skyline"}</h3>
      <p>${s ? "Gate " + (o + 1) + " / " + d.length + " · " + s.cue : r ? "Match still live" : "Gate " + (o + 1) + " / " + d.length}</p>
      <div><i class="you"></i>You</div>
      ${r ? "" : '<div><i class="objective"></i>Next gate</div><div><i class="bot"></i>Bots</div>'}
      ${c.pads.length ? '<div><i class="pad"></i>Launch pad</div>' : ""}
      <p>Brighter platforms are higher.</p>
    </div>
  </div>`;
}
class Bn {
  constructor() {
  }
  static detectEnvironment() {
    var e;
    if (typeof WebSocket < "u") return { type: "native", wsConstructor: WebSocket };
    const t = globalThis;
    if (typeof globalThis < "u" && typeof t.WebSocket < "u") return { type: "native", wsConstructor: t.WebSocket };
    const s = typeof global < "u" ? global : void 0;
    if (s && typeof s.WebSocket < "u") return { type: "native", wsConstructor: s.WebSocket };
    if (typeof globalThis < "u" && typeof t.WebSocketPair < "u" && typeof globalThis.WebSocket > "u") return { type: "cloudflare", error: "Cloudflare Workers detected. WebSocket clients are not supported in Cloudflare Workers.", workaround: "Use Cloudflare Workers WebSocket API for server-side WebSocket handling, or deploy to a different runtime." };
    if (typeof globalThis < "u" && t.EdgeRuntime || typeof navigator < "u" && !((e = navigator.userAgent) === null || e === void 0) && e.includes("Vercel-Edge")) return { type: "unsupported", error: "Edge runtime detected (Vercel Edge/Netlify Edge). WebSockets are not supported in edge functions.", workaround: "Use serverless functions or a different deployment target for WebSocket functionality." };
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
    let t = e.error || "WebSocket not supported in this environment.";
    throw e.workaround && (t += `

Suggested solution: ${e.workaround}`), new Error(t);
  }
  static isWebSocketSupported() {
    try {
      return this.detectEnvironment().type === "native";
    } catch {
      return !1;
    }
  }
}
const zn = "2.120.1", $n = `realtime-js/${zn}`, Ks = "1.0.0", Ys = "2.0.0", _n = Ys, Fn = 1e4, qn = 15e3, Un = 1e4, In = 100, Je = { closed: "closed", errored: "errored", joined: "joined", joining: "joining", leaving: "leaving" }, Zs = { close: "phx_close", error: "phx_error", join: "phx_join", leave: "phx_leave", access_token: "access_token" }, zi = { connecting: "connecting", closing: "closing", closed: "closed" };
class Ht {
  constructor(e) {
    this.HEADER_LENGTH = 1, this.USER_BROADCAST_PUSH_META_LENGTH = 6, this.KINDS = { userBroadcastPush: 3, userBroadcast: 4 }, this.BINARY_ENCODING = 0, this.JSON_ENCODING = 1, this.BROADCAST_EVENT = "broadcast", this.allowedMetadataKeys = Ht.DEFAULT_METADATA_KEYS, this.allowedMetadataKeys = e ?? Ht.DEFAULT_METADATA_KEYS;
  }
  encode(e, t) {
    if (e.event === this.BROADCAST_EVENT && !(e.payload instanceof ArrayBuffer) && typeof e.payload.event == "string") return t(this._binaryEncodeUserBroadcastPush(e));
    let s = [e.join_ref, e.ref, e.topic, e.event, e.payload];
    return t(JSON.stringify(s));
  }
  _binaryEncodeUserBroadcastPush(e) {
    var t;
    return this._isArrayBuffer((t = e.payload) === null || t === void 0 ? void 0 : t.payload) ? this._encodeBinaryUserBroadcastPush(e) : this._encodeJsonUserBroadcastPush(e);
  }
  _encodeBinaryUserBroadcastPush(e) {
    var t, s;
    const o = (s = (t = e.payload) === null || t === void 0 ? void 0 : t.payload) !== null && s !== void 0 ? s : new ArrayBuffer(0);
    return this._encodeUserBroadcastPush(e, this.BINARY_ENCODING, o);
  }
  _encodeJsonUserBroadcastPush(e) {
    var t, s;
    const o = (s = (t = e.payload) === null || t === void 0 ? void 0 : t.payload) !== null && s !== void 0 ? s : {}, n = new TextEncoder().encode(JSON.stringify(o)).buffer;
    return this._encodeUserBroadcastPush(e, this.JSON_ENCODING, n);
  }
  _encodeUserBroadcastPush(e, t, s) {
    var o, n;
    const r = new TextEncoder(), a = r.encode(e.topic), c = r.encode((o = e.ref) !== null && o !== void 0 ? o : ""), d = r.encode((n = e.join_ref) !== null && n !== void 0 ? n : ""), m = r.encode(e.payload.event), p = this.allowedMetadataKeys ? this._pick(e.payload, this.allowedMetadataKeys) : {}, h = r.encode(Object.keys(p).length === 0 ? "" : JSON.stringify(p));
    if (d.length > 255) throw new Error(`joinRef length ${d.length} exceeds maximum of 255`);
    if (c.length > 255) throw new Error(`ref length ${c.length} exceeds maximum of 255`);
    if (a.length > 255) throw new Error(`topic length ${a.length} exceeds maximum of 255`);
    if (m.length > 255) throw new Error(`userEvent length ${m.length} exceeds maximum of 255`);
    if (h.length > 255) throw new Error(`metadata length ${h.length} exceeds maximum of 255`);
    const g = this.USER_BROADCAST_PUSH_META_LENGTH + d.length + c.length + a.length + m.length + h.length, y = new ArrayBuffer(this.HEADER_LENGTH + g), f = new DataView(y), b = new Uint8Array(y);
    let x = 0;
    f.setUint8(x++, this.KINDS.userBroadcastPush), f.setUint8(x++, d.length), f.setUint8(x++, c.length), f.setUint8(x++, a.length), f.setUint8(x++, m.length), f.setUint8(x++, h.length), f.setUint8(x++, t), b.set(d, x), x += d.length, b.set(c, x), x += c.length, b.set(a, x), x += a.length, b.set(m, x), x += m.length, b.set(h, x), x += h.length;
    var S = new Uint8Array(y.byteLength + s.byteLength);
    return S.set(new Uint8Array(y), 0), S.set(new Uint8Array(s), y.byteLength), S.buffer;
  }
  decode(e, t) {
    if (this._isArrayBuffer(e)) {
      let s = this._binaryDecode(e);
      return t(s);
    }
    if (typeof e == "string") {
      const s = JSON.parse(e), [o, n, r, a, c] = s;
      return t({ join_ref: o, ref: n, topic: r, event: a, payload: c });
    }
    return t({});
  }
  _binaryDecode(e) {
    const t = new DataView(e), s = t.getUint8(0), o = new TextDecoder();
    if (s === this.KINDS.userBroadcast) return this._decodeUserBroadcast(e, t, o);
  }
  _decodeUserBroadcast(e, t, s) {
    const o = t.getUint8(1), n = t.getUint8(2), r = t.getUint8(3), a = t.getUint8(4);
    let c = this.HEADER_LENGTH + 4;
    const d = s.decode(e.slice(c, c + o));
    c = c + o;
    const m = s.decode(e.slice(c, c + n));
    c = c + n;
    const p = s.decode(e.slice(c, c + r));
    c = c + r;
    const h = e.slice(c, e.byteLength), g = a === this.JSON_ENCODING ? JSON.parse(s.decode(h)) : h, y = { type: this.BROADCAST_EVENT, event: m, payload: g };
    return r > 0 && (y.meta = JSON.parse(p)), { join_ref: null, ref: null, topic: d, event: this.BROADCAST_EVENT, payload: y };
  }
  _isArrayBuffer(e) {
    var t;
    return e instanceof ArrayBuffer || ((t = e?.constructor) === null || t === void 0 ? void 0 : t.name) === "ArrayBuffer";
  }
  _pick(e, t) {
    return !e || typeof e != "object" ? {} : Object.fromEntries(Object.entries(e).filter(([s]) => t.includes(s)));
  }
}
Ht.DEFAULT_METADATA_KEYS = ["persist"];
var se;
(function(i) {
  i.abstime = "abstime", i.bool = "bool", i.date = "date", i.daterange = "daterange", i.float4 = "float4", i.float8 = "float8", i.int2 = "int2", i.int4 = "int4", i.int4range = "int4range", i.int8 = "int8", i.int8range = "int8range", i.json = "json", i.jsonb = "jsonb", i.money = "money", i.numeric = "numeric", i.oid = "oid", i.reltime = "reltime", i.text = "text", i.time = "time", i.timestamp = "timestamp", i.timestamptz = "timestamptz", i.timetz = "timetz", i.tsrange = "tsrange", i.tstzrange = "tstzrange";
})(se || (se = {}));
const ys = (i, e, t = {}) => {
  var s;
  const o = (s = t.skipTypes) !== null && s !== void 0 ? s : [];
  return e ? Object.keys(e).reduce((n, r) => (n[r] = Gn(r, i, e, o), n), {}) : {};
}, Gn = (i, e, t, s) => {
  const o = e.find((a) => a.name === i), n = o?.type, r = t[i];
  return n && !s.includes(n) ? Xs(n, r) : $i(r);
}, Xs = (i, e) => {
  if (i.charAt(0) === "_") {
    const t = i.slice(1, i.length);
    return Vn(e, t);
  }
  switch (i) {
    case se.bool:
      return On(e);
    case se.float4:
    case se.float8:
    case se.int2:
    case se.int4:
    case se.int8:
    case se.numeric:
    case se.oid:
      return Hn(e);
    case se.json:
    case se.jsonb:
      return Nn(e);
    case se.timestamp:
      return Wn(e);
    case se.abstime:
    case se.date:
    case se.daterange:
    case se.int4range:
    case se.int8range:
    case se.money:
    case se.reltime:
    case se.text:
    case se.time:
    case se.timestamptz:
    case se.timetz:
    case se.tsrange:
    case se.tstzrange:
      return $i(e);
    default:
      return $i(e);
  }
}, $i = (i) => i, On = (i) => {
  switch (i) {
    case "t":
      return !0;
    case "f":
      return !1;
    default:
      return i;
  }
}, Hn = (i) => {
  if (typeof i == "string") {
    const e = parseFloat(i);
    if (!Number.isNaN(e)) return e;
  }
  return i;
}, Nn = (i) => {
  if (typeof i == "string") try {
    return JSON.parse(i);
  } catch {
    return i;
  }
  return i;
}, Vn = (i, e) => {
  if (typeof i != "string") return i;
  const t = i.length - 1, s = i[t];
  if (i[0] === "{" && s === "}") {
    let o;
    const n = i.slice(1, t);
    try {
      o = JSON.parse("[" + n + "]");
    } catch {
      o = n ? n.split(",") : [];
    }
    return o.map((r) => Xs(e, r));
  }
  return i;
}, Wn = (i) => typeof i == "string" ? i.replace(" ", "T") : i, Qs = (i) => {
  const e = new URL(i);
  return e.protocol = e.protocol.replace(/^ws/i, "http"), e.pathname = e.pathname.replace(/\/+$/, "").replace(/\/socket\/websocket$/i, "").replace(/\/socket$/i, "").replace(/\/websocket$/i, ""), e.pathname === "" || e.pathname === "/" ? e.pathname = "/api/broadcast" : e.pathname = e.pathname + "/api/broadcast", e.href;
};
var kt = (i) => typeof i == "function" ? i : function() {
  return i;
}, Jn = typeof self < "u" ? self : null, bt = typeof window < "u" ? window : null, _e = Jn || bt || globalThis, Kn = "2.0.0", Yn = 1e4, Zn = 1e3, Xn = 100, Fe = { connecting: 0, open: 1, closing: 2, closed: 3 }, Ee = { closed: "closed", errored: "errored", joined: "joined", joining: "joining", leaving: "leaving" }, Ge = { close: "phx_close", error: "phx_error", join: "phx_join", reply: "phx_reply", leave: "phx_leave" }, _i = { longpoll: "longpoll", websocket: "websocket" }, Qn = { complete: 4 }, Fi = "base64url.bearer.phx.", Qt = class {
  constructor(i, e, t, s) {
    this.channel = i, this.event = e, this.payload = t || function() {
      return {};
    }, this.receivedResp = null, this.timeout = s, this.timeoutTimer = null, this.recHooks = [], this.sent = !1, this.ref = void 0;
  }
  resend(i) {
    this.timeout = i, this.reset(), this.send();
  }
  send() {
    this.hasReceived("timeout") || (this.startTimeout(), this.sent = !0, this.channel.socket.push({ topic: this.channel.topic, event: this.event, payload: this.payload(), ref: this.ref, join_ref: this.channel.joinRef() }));
  }
  receive(i, e) {
    return this.hasReceived(i) && e(this.receivedResp.response), this.recHooks.push({ status: i, callback: e }), this;
  }
  reset() {
    this.cancelRefEvent(), this.ref = null, this.refEvent = null, this.receivedResp = null, this.sent = !1;
  }
  destroy() {
    this.cancelRefEvent(), this.cancelTimeout();
  }
  matchReceive({ status: i, response: e, _ref: t }) {
    this.recHooks.filter((s) => s.status === i).forEach((s) => s.callback(e));
  }
  cancelRefEvent() {
    this.refEvent && this.channel.off(this.refEvent);
  }
  cancelTimeout() {
    clearTimeout(this.timeoutTimer), this.timeoutTimer = null;
  }
  startTimeout() {
    this.timeoutTimer && this.cancelTimeout(), this.ref = this.channel.socket.makeRef(), this.refEvent = this.channel.replyEventName(this.ref), this.channel.on(this.refEvent, (i) => {
      this.cancelRefEvent(), this.cancelTimeout(), this.receivedResp = i, this.matchReceive(i);
    }), this.timeoutTimer = setTimeout(() => {
      this.trigger("timeout", {});
    }, this.timeout);
  }
  hasReceived(i) {
    return this.receivedResp && this.receivedResp.status === i;
  }
  trigger(i, e) {
    this.channel.trigger(this.refEvent, { status: i, response: e });
  }
}, eo = class {
  constructor(i, e) {
    this.callback = i, this.timerCalc = e, this.timer = void 0, this.tries = 0;
  }
  reset() {
    this.tries = 0, clearTimeout(this.timer);
  }
  scheduleTimeout() {
    clearTimeout(this.timer), this.timer = setTimeout(() => {
      this.tries = this.tries + 1, this.callback();
    }, this.timerCalc(this.tries + 1));
  }
}, er = class {
  constructor(i, e, t) {
    this.state = Ee.closed, this.topic = i, this.params = kt(e || {}), this.socket = t, this.bindings = [], this.bindingRef = 0, this.timeout = this.socket.timeout, this.joinedOnce = !1, this.joinPush = new Qt(this, Ge.join, this.params, this.timeout), this.pushBuffer = [], this.stateChangeRefs = [], this.rejoinTimer = new eo(() => {
      this.socket.isConnected() && this.rejoin();
    }, this.socket.rejoinAfterMs), this.stateChangeRefs.push(this.socket.onError(() => this.rejoinTimer.reset())), this.stateChangeRefs.push(this.socket.onOpen(() => {
      this.rejoinTimer.reset(), this.isErrored() && this.rejoin();
    })), this.joinPush.receive("ok", () => {
      this.state = Ee.joined, this.rejoinTimer.reset(), this.pushBuffer.forEach((s) => s.send()), this.pushBuffer = [];
    }), this.joinPush.receive("error", (s) => {
      this.state = Ee.errored, this.socket.hasLogger() && this.socket.log("channel", `error ${this.topic}`, s), this.socket.isConnected() && this.rejoinTimer.scheduleTimeout();
    }), this.onClose(() => {
      this.rejoinTimer.reset(), this.socket.hasLogger() && this.socket.log("channel", `close ${this.topic}`), this.state = Ee.closed, this.socket.remove(this);
    }), this.onError((s) => {
      this.socket.hasLogger() && this.socket.log("channel", `error ${this.topic}`, s), this.isJoining() && this.joinPush.reset(), this.state = Ee.errored, this.socket.isConnected() && this.rejoinTimer.scheduleTimeout();
    }), this.joinPush.receive("timeout", () => {
      this.socket.hasLogger() && this.socket.log("channel", `timeout ${this.topic}`, this.joinPush.timeout), new Qt(this, Ge.leave, kt({}), this.timeout).send(), this.state = Ee.errored, this.joinPush.reset(), this.socket.isConnected() && this.rejoinTimer.scheduleTimeout();
    }), this.on(Ge.reply, (s, o) => {
      this.trigger(this.replyEventName(o), s);
    });
  }
  join(i = this.timeout) {
    if (this.joinedOnce) throw new Error("tried to join multiple times. 'join' can only be called a single time per channel instance");
    return this.timeout = i, this.joinedOnce = !0, this.rejoin(), this.joinPush;
  }
  teardown() {
    this.pushBuffer.forEach((i) => i.destroy()), this.pushBuffer = [], this.rejoinTimer.reset(), this.joinPush.destroy(), this.state = Ee.closed, this.bindings = [];
  }
  onClose(i) {
    this.on(Ge.close, i);
  }
  onError(i) {
    return this.on(Ge.error, (e) => i(e));
  }
  on(i, e) {
    let t = this.bindingRef++;
    return this.bindings.push({ event: i, ref: t, callback: e }), t;
  }
  off(i, e) {
    this.bindings = this.bindings.filter((t) => !(t.event === i && (typeof e > "u" || e === t.ref)));
  }
  canPush() {
    return this.socket.isConnected() && this.isJoined();
  }
  push(i, e, t = this.timeout) {
    if (e = e || {}, !this.joinedOnce) throw new Error(`tried to push '${i}' to '${this.topic}' before joining. Use channel.join() before pushing events`);
    let s = new Qt(this, i, function() {
      return e;
    }, t);
    return this.canPush() ? s.send() : (s.startTimeout(), this.pushBuffer.push(s)), s;
  }
  leave(i = this.timeout) {
    this.rejoinTimer.reset(), this.joinPush.cancelTimeout(), this.state = Ee.leaving;
    let e = () => {
      this.socket.hasLogger() && this.socket.log("channel", `leave ${this.topic}`), this.trigger(Ge.close, "leave");
    }, t = new Qt(this, Ge.leave, kt({}), i);
    return t.receive("ok", () => e()).receive("timeout", () => e()), t.send(), this.canPush() || t.trigger("ok", {}), t;
  }
  onMessage(i, e, t) {
    return e;
  }
  filterBindings(i, e, t) {
    return !0;
  }
  isMember(i, e, t, s) {
    return this.topic !== i ? !1 : s && s !== this.joinRef() ? (this.socket.hasLogger() && this.socket.log("channel", "dropping outdated message", { topic: i, event: e, payload: t, joinRef: s }), !1) : !0;
  }
  joinRef() {
    return this.joinPush.ref;
  }
  rejoin(i = this.timeout) {
    this.isLeaving() || (this.socket.leaveOpenTopic(this.topic), this.state = Ee.joining, this.joinPush.resend(i));
  }
  trigger(i, e, t, s) {
    let o = this.onMessage(i, e, t, s);
    if (e && !o) throw new Error("channel onMessage callbacks must return the payload, modified or unmodified");
    let n = this.bindings.filter((r) => r.event === i && this.filterBindings(r, e, t));
    for (let r = 0; r < n.length; r++) n[r].callback(o, t, s || this.joinRef());
  }
  replyEventName(i) {
    return `chan_reply_${i}`;
  }
  isClosed() {
    return this.state === Ee.closed;
  }
  isErrored() {
    return this.state === Ee.errored;
  }
  isJoined() {
    return this.state === Ee.joined;
  }
  isJoining() {
    return this.state === Ee.joining;
  }
  isLeaving() {
    return this.state === Ee.leaving;
  }
}, di = class {
  static request(i, e, t, s, o, n, r) {
    if (_e.XDomainRequest) {
      let a = new _e.XDomainRequest();
      return this.xdomainRequest(a, i, e, s, o, n, r);
    } else if (_e.XMLHttpRequest) {
      let a = new _e.XMLHttpRequest();
      return this.xhrRequest(a, i, e, t, s, o, n, r);
    } else {
      if (_e.fetch && _e.AbortController) return this.fetchRequest(i, e, t, s, o, n, r);
      throw new Error("No suitable XMLHttpRequest implementation found");
    }
  }
  static fetchRequest(i, e, t, s, o, n, r) {
    let a = { method: i, headers: t, body: s }, c = null;
    return o && (c = new AbortController(), setTimeout(() => c.abort(), o), a.signal = c.signal), _e.fetch(e, a).then((d) => d.text()).then((d) => this.parseJSON(d)).then((d) => r && r(d)).catch((d) => {
      d.name === "AbortError" && n ? n() : r && r(null);
    }), c;
  }
  static xdomainRequest(i, e, t, s, o, n, r) {
    return i.timeout = o, i.open(e, t), i.onload = () => {
      let a = this.parseJSON(i.responseText);
      r && r(a);
    }, n && (i.ontimeout = n), i.onprogress = () => {
    }, i.send(s), i;
  }
  static xhrRequest(i, e, t, s, o, n, r, a) {
    i.open(e, t, !0), i.timeout = n;
    for (let [c, d] of Object.entries(s)) i.setRequestHeader(c, d);
    return i.onerror = () => a && a(null), i.onreadystatechange = () => {
      if (i.readyState === Qn.complete && a) {
        let c = this.parseJSON(i.responseText);
        a(c);
      }
    }, r && (i.ontimeout = r), i.send(o), i;
  }
  static parseJSON(i) {
    if (!i || i === "") return null;
    try {
      return JSON.parse(i);
    } catch {
      return console && console.log("failed to parse JSON response", i), null;
    }
  }
  static serialize(i, e) {
    let t = [];
    for (var s in i) {
      if (!Object.prototype.hasOwnProperty.call(i, s)) continue;
      let o = e ? `${e}[${s}]` : s, n = i[s];
      typeof n == "object" ? t.push(this.serialize(n, o)) : t.push(encodeURIComponent(o) + "=" + encodeURIComponent(n));
    }
    return t.join("&");
  }
  static appendParams(i, e) {
    if (Object.keys(e).length === 0) return i;
    let t = i.match(/\?/) ? "&" : "?";
    return `${i}${t}${this.serialize(e)}`;
  }
}, tr = (i) => {
  let e = "", t = new Uint8Array(i), s = t.byteLength;
  for (let o = 0; o < s; o++) e += String.fromCharCode(t[o]);
  return btoa(e);
}, gt = class {
  constructor(i, e) {
    e && e.length === 2 && e[1].startsWith(Fi) && (this.authToken = atob(e[1].slice(Fi.length))), this.endPoint = null, this.token = null, this.skipHeartbeat = !0, this.reqs = /* @__PURE__ */ new Set(), this.awaitingBatchAck = !1, this.currentBatch = null, this.currentBatchTimer = null, this.batchBuffer = [], this.onopen = function() {
    }, this.onerror = function() {
    }, this.onmessage = function() {
    }, this.onclose = function() {
    }, this.pollEndpoint = this.normalizeEndpoint(i), this.readyState = Fe.connecting, setTimeout(() => this.poll(), 0);
  }
  normalizeEndpoint(i) {
    return i.replace("ws://", "http://").replace("wss://", "https://").replace(new RegExp("(.*)/" + _i.websocket), "$1/" + _i.longpoll);
  }
  endpointURL() {
    return di.appendParams(this.pollEndpoint, { token: this.token });
  }
  closeAndRetry(i, e, t) {
    this.close(i, e, t), this.readyState = Fe.connecting;
  }
  ontimeout() {
    this.onerror("timeout"), this.closeAndRetry(1005, "timeout", !1);
  }
  isActive() {
    return this.readyState === Fe.open || this.readyState === Fe.connecting;
  }
  poll() {
    const i = { Accept: "application/json" };
    this.authToken && (i["X-Phoenix-AuthToken"] = this.authToken), this.ajax("GET", i, null, () => this.ontimeout(), (e) => {
      if (e) {
        var { status: t, token: s, messages: o } = e;
        if (t === 410 && this.token !== null) {
          this.onerror(410), this.closeAndRetry(3410, "session_gone", !1);
          return;
        }
        this.token = s;
      } else t = 0;
      switch (t) {
        case 200:
          o.forEach((n) => {
            setTimeout(() => this.onmessage({ data: n }), 0);
          }), this.poll();
          break;
        case 204:
          this.poll();
          break;
        case 410:
          this.readyState = Fe.open, this.onopen({}), this.poll();
          break;
        case 403:
          this.onerror(403), this.close(1008, "forbidden", !1);
          break;
        case 0:
        case 500:
          this.onerror(500), this.closeAndRetry(1011, "internal server error", 500);
          break;
        default:
          throw new Error(`unhandled poll status ${t}`);
      }
    });
  }
  send(i) {
    typeof i != "string" && (i = tr(i)), this.currentBatch ? this.currentBatch.push(i) : this.awaitingBatchAck ? this.batchBuffer.push(i) : (this.currentBatch = [i], this.currentBatchTimer = setTimeout(() => {
      this.batchSend(this.currentBatch), this.currentBatch = null;
    }, 0));
  }
  batchSend(i, e = 0) {
    this.awaitingBatchAck = !0;
    const t = e + Xn, s = i.slice(e, t);
    this.ajax("POST", { "Content-Type": "application/x-ndjson" }, s.join(`
`), () => this.onerror("timeout"), (o) => {
      !o || o.status !== 200 ? (this.awaitingBatchAck = !1, this.onerror(o && o.status), this.closeAndRetry(1011, "internal server error", !1)) : t < i.length ? this.batchSend(i, t) : this.batchBuffer.length > 0 ? (this.batchSend(this.batchBuffer), this.batchBuffer = []) : this.awaitingBatchAck = !1;
    });
  }
  close(i, e, t) {
    for (let o of this.reqs) o.abort();
    this.readyState = Fe.closed;
    let s = Object.assign({ code: 1e3, reason: void 0, wasClean: !0 }, { code: i, reason: e, wasClean: t });
    this.batchBuffer = [], clearTimeout(this.currentBatchTimer), this.currentBatchTimer = null, typeof CloseEvent < "u" ? this.onclose(new CloseEvent("close", s)) : this.onclose(s);
  }
  ajax(i, e, t, s, o) {
    let n, r = () => {
      this.reqs.delete(n), s();
    };
    n = di.request(i, this.endpointURL(), e, t, this.timeout, r, (a) => {
      this.reqs.delete(n), this.isActive() && o(a);
    }), this.reqs.add(n);
  }
}, ir = class Rt {
  constructor(e, t = {}) {
    let s = t.events || { state: "presence_state", diff: "presence_diff" };
    this.state = /* @__PURE__ */ Object.create(null), this.pendingDiffs = [], this.channel = e, this.joinRef = null, this.caller = { onJoin: function() {
    }, onLeave: function() {
    }, onSync: function() {
    } }, this.channel.on(s.state, (o) => {
      let { onJoin: n, onLeave: r, onSync: a } = this.caller;
      this.joinRef = this.channel.joinRef(), this.state = Rt.syncState(this.state, o, n, r), this.pendingDiffs.forEach((c) => {
        this.state = Rt.syncDiff(this.state, c, n, r);
      }), this.pendingDiffs = [], a();
    }), this.channel.on(s.diff, (o) => {
      let { onJoin: n, onLeave: r, onSync: a } = this.caller;
      this.inPendingSyncState() ? this.pendingDiffs.push(o) : (this.state = Rt.syncDiff(this.state, o, n, r), a());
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
    return Rt.list(this.state, e);
  }
  inPendingSyncState() {
    return !this.joinRef || this.joinRef !== this.channel.joinRef();
  }
  static syncState(e, t, s, o) {
    let n = this.toNullProtoObj(this.clone(e));
    t = this.toNullProtoObj(t);
    let r = /* @__PURE__ */ Object.create(null), a = /* @__PURE__ */ Object.create(null);
    return this.map(n, (c, d) => {
      t[c] || (a[c] = d);
    }), this.map(t, (c, d) => {
      let m = n[c];
      if (m) {
        let p = d.metas.map((f) => f.phx_ref), h = m.metas.map((f) => f.phx_ref), g = d.metas.filter((f) => h.indexOf(f.phx_ref) < 0), y = m.metas.filter((f) => p.indexOf(f.phx_ref) < 0);
        g.length > 0 && (r[c] = d, r[c].metas = g), y.length > 0 && (a[c] = this.clone(m), a[c].metas = y);
      } else r[c] = d;
    }), this.syncDiff(n, { joins: r, leaves: a }, s, o);
  }
  static syncDiff(e, t, s, o) {
    e = this.toNullProtoObj(e);
    let { joins: n, leaves: r } = this.clone(t);
    return s || (s = function() {
    }), o || (o = function() {
    }), this.map(n, (a, c) => {
      let d = e[a];
      if (e[a] = this.clone(c), d) {
        let m = e[a].metas.map((h) => h.phx_ref), p = d.metas.filter((h) => m.indexOf(h.phx_ref) < 0);
        e[a].metas.unshift(...p);
      }
      s(a, d, c);
    }), this.map(r, (a, c) => {
      let d = e[a];
      if (!d) return;
      let m = c.metas.map((p) => p.phx_ref);
      d.metas = d.metas.filter((p) => m.indexOf(p.phx_ref) < 0), o(a, d, c), d.metas.length === 0 && delete e[a];
    }), e;
  }
  static list(e, t) {
    return t || (t = function(s, o) {
      return o;
    }), this.map(e, (s, o) => t(s, o));
  }
  static map(e, t) {
    return Object.getOwnPropertyNames(e).map((s) => t(s, e[s]));
  }
  static toNullProtoObj(e) {
    if (Object.getPrototypeOf(e) === null) return e;
    let t = /* @__PURE__ */ Object.create(null);
    return Object.getOwnPropertyNames(e).forEach((s) => {
      t[s] = e[s];
    }), t;
  }
  static clone(e) {
    return JSON.parse(JSON.stringify(e));
  }
}, ei = { HEADER_LENGTH: 1, META_LENGTH: 4, KINDS: { push: 0, reply: 1, broadcast: 2 }, encode(i, e) {
  if (i.payload.constructor === ArrayBuffer) return e(this.binaryEncode(i));
  {
    let t = [i.join_ref, i.ref, i.topic, i.event, i.payload];
    return e(JSON.stringify(t));
  }
}, decode(i, e) {
  if (i.constructor === ArrayBuffer) return e(this.binaryDecode(i));
  {
    let [t, s, o, n, r] = JSON.parse(i);
    return e({ join_ref: t, ref: s, topic: o, event: n, payload: r });
  }
}, binaryEncode(i) {
  let { join_ref: e, ref: t, event: s, topic: o, payload: n } = i, r = new TextEncoder(), a = r.encode(e), c = r.encode(t), d = r.encode(o), m = r.encode(s);
  this.assertFieldSize(a.byteLength, "join_ref"), this.assertFieldSize(c.byteLength, "ref"), this.assertFieldSize(d.byteLength, "topic"), this.assertFieldSize(m.byteLength, "event");
  let p = this.META_LENGTH + a.byteLength + c.byteLength + d.byteLength + m.byteLength, h = new ArrayBuffer(this.HEADER_LENGTH + p), g = new Uint8Array(h), y = new DataView(h), f = 0;
  y.setUint8(f++, this.KINDS.push), y.setUint8(f++, a.byteLength), y.setUint8(f++, c.byteLength), y.setUint8(f++, d.byteLength), y.setUint8(f++, m.byteLength), g.set(a, f), f += a.byteLength, g.set(c, f), f += c.byteLength, g.set(d, f), f += d.byteLength, g.set(m, f), f += m.byteLength;
  var b = new Uint8Array(h.byteLength + n.byteLength);
  return b.set(g, 0), b.set(new Uint8Array(n), h.byteLength), b.buffer;
}, assertFieldSize(i, e) {
  if (i > 255) throw new Error(`unable to convert ${e} to binary: must be less than or equal to 255 bytes, but is ${i} bytes`);
}, binaryDecode(i) {
  let e = new DataView(i), t = e.getUint8(0), s = new TextDecoder();
  switch (t) {
    case this.KINDS.push:
      return this.decodePush(i, e, s);
    case this.KINDS.reply:
      return this.decodeReply(i, e, s);
    case this.KINDS.broadcast:
      return this.decodeBroadcast(i, e, s);
  }
}, decodePush(i, e, t) {
  let s = e.getUint8(1), o = e.getUint8(2), n = e.getUint8(3), r = this.HEADER_LENGTH + this.META_LENGTH - 1, a = t.decode(i.slice(r, r + s));
  r = r + s;
  let c = t.decode(i.slice(r, r + o));
  r = r + o;
  let d = t.decode(i.slice(r, r + n));
  r = r + n;
  let m = i.slice(r, i.byteLength);
  return { join_ref: a, ref: null, topic: c, event: d, payload: m };
}, decodeReply(i, e, t) {
  let s = e.getUint8(1), o = e.getUint8(2), n = e.getUint8(3), r = e.getUint8(4), a = this.HEADER_LENGTH + this.META_LENGTH, c = t.decode(i.slice(a, a + s));
  a = a + s;
  let d = t.decode(i.slice(a, a + o));
  a = a + o;
  let m = t.decode(i.slice(a, a + n));
  a = a + n;
  let p = t.decode(i.slice(a, a + r));
  a = a + r;
  let h = i.slice(a, i.byteLength), g = { status: p, response: h };
  return { join_ref: c, ref: d, topic: m, event: Ge.reply, payload: g };
}, decodeBroadcast(i, e, t) {
  let s = e.getUint8(1), o = e.getUint8(2), n = this.HEADER_LENGTH + 2, r = t.decode(i.slice(n, n + s));
  n = n + s;
  let a = t.decode(i.slice(n, n + o));
  n = n + o;
  let c = i.slice(n, i.byteLength);
  return { join_ref: null, ref: null, topic: r, event: a, payload: c };
} }, sr = class {
  constructor(i, e = {}) {
    this.stateChangeCallbacks = { open: [], close: [], error: [], message: [] }, this.channels = [], this.sendBuffer = [], this.ref = 0, this.fallbackRef = null, this.timeout = e.timeout || Yn, this.transport = e.transport || _e.WebSocket || gt, this.conn = void 0, this.primaryPassedHealthCheck = !1, this.longPollFallbackMs = e.longPollFallbackMs, this.fallbackTimer = null;
    let t = null;
    try {
      t = _e && _e.sessionStorage;
    } catch {
    }
    this.sessionStore = e.sessionStorage || t, this.establishedConnections = 0, this.defaultEncoder = ei.encode.bind(ei), this.defaultDecoder = ei.decode.bind(ei), this.closeWasClean = !0, this.disconnecting = !1, this.binaryType = e.binaryType || "arraybuffer", this.connectClock = 1, this.pageHidden = !1, this.encode = void 0, this.decode = void 0, this.transport !== gt ? (this.encode = e.encode || this.defaultEncoder, this.decode = e.decode || this.defaultDecoder) : (this.encode = this.defaultEncoder, this.decode = this.defaultDecoder);
    let s = null;
    bt && bt.addEventListener && (bt.addEventListener("pagehide", (o) => {
      this.conn && (this.disconnect(), s = this.connectClock);
    }), bt.addEventListener("pageshow", (o) => {
      s === this.connectClock && (s = null, this.connect());
    }), bt.addEventListener("visibilitychange", () => {
      document.visibilityState === "hidden" ? this.pageHidden = !0 : (this.pageHidden = !1, !this.isConnected() && !this.closeWasClean && this.teardown(() => this.connect()));
    })), this.heartbeatIntervalMs = e.heartbeatIntervalMs || 3e4, this.autoSendHeartbeat = e.autoSendHeartbeat ?? !0, this.heartbeatCallback = e.heartbeatCallback ?? (() => {
    }), this.rejoinAfterMs = (o) => e.rejoinAfterMs ? e.rejoinAfterMs(o) : [1e3, 2e3, 5e3][o - 1] || 1e4, this.reconnectAfterMs = (o) => e.reconnectAfterMs ? e.reconnectAfterMs(o) : [10, 50, 100, 150, 200, 250, 500, 1e3, 2e3][o - 1] || 5e3, this.logger = e.logger || null, !this.logger && e.debug && (this.logger = (o, n, r) => {
      console.log(`${o}: ${n}`, r);
    }), this.longpollerTimeout = e.longpollerTimeout || 2e4, this.params = kt(e.params || {}), this.endPoint = `${i}/${_i.websocket}`, this.vsn = e.vsn || Kn, this.heartbeatTimeoutTimer = null, this.heartbeatTimer = null, this.heartbeatSentAt = null, this.pendingHeartbeatRef = null, this.reconnectTimer = new eo(() => {
      if (this.pageHidden) {
        this.log("Not reconnecting as page is hidden!"), this.teardown();
        return;
      }
      this.teardown(async () => {
        e.beforeReconnect && await e.beforeReconnect(), this.connect();
      });
    }, this.reconnectAfterMs), this.authToken = e.authToken && kt(e.authToken);
  }
  getLongPollTransport() {
    return gt;
  }
  replaceTransport(i) {
    this.connectClock++, this.closeWasClean = !0, clearTimeout(this.fallbackTimer), this.reconnectTimer.reset(), this.conn && (this.conn.close(), this.conn = null), this.transport = i;
  }
  protocol() {
    return location.protocol.match(/^https/) ? "wss" : "ws";
  }
  endPointURL() {
    let i = di.appendParams(di.appendParams(this.endPoint, this.params()), { vsn: this.vsn });
    return i.charAt(0) !== "/" ? i : i.charAt(1) === "/" ? `${this.protocol()}:${i}` : `${this.protocol()}://${location.host}${i}`;
  }
  disconnect(i, e, t) {
    this.connectClock++, this.disconnecting = !0, this.closeWasClean = !0, clearTimeout(this.fallbackTimer), this.reconnectTimer.reset(), this.teardown(() => {
      this.disconnecting = !1, i && i();
    }, e, t);
  }
  connect(i) {
    i && (console && console.log("passing params to connect is deprecated. Instead pass :params to the Socket constructor"), this.params = kt(i)), !(this.conn && !this.disconnecting) && (this.longPollFallbackMs && this.transport !== gt ? this.connectWithFallback(gt, this.longPollFallbackMs) : this.transportConnect());
  }
  log(i, e, t) {
    this.logger && this.logger(i, e, t);
  }
  hasLogger() {
    return this.logger !== null;
  }
  onOpen(i) {
    let e = this.makeRef();
    return this.stateChangeCallbacks.open.push([e, i]), e;
  }
  onClose(i) {
    let e = this.makeRef();
    return this.stateChangeCallbacks.close.push([e, i]), e;
  }
  onError(i) {
    let e = this.makeRef();
    return this.stateChangeCallbacks.error.push([e, i]), e;
  }
  onMessage(i) {
    let e = this.makeRef();
    return this.stateChangeCallbacks.message.push([e, i]), e;
  }
  onHeartbeat(i) {
    this.heartbeatCallback = i;
  }
  ping(i) {
    if (!this.isConnected()) return !1;
    let e = this.makeRef(), t = Date.now();
    this.push({ topic: "phoenix", event: "heartbeat", payload: {}, ref: e });
    let s = this.onMessage((o) => {
      o.ref === e && (this.off([s]), i(Date.now() - t));
    });
    return !0;
  }
  transportName(i) {
    return i === gt ? "LongPoll" : i.name;
  }
  transportConnect() {
    this.connectClock++, this.closeWasClean = !1;
    let i;
    this.authToken && (i = ["phoenix", `${Fi}${btoa(this.authToken()).replace(/=/g, "")}`]), this.conn = new this.transport(this.endPointURL(), i), this.conn.binaryType = this.binaryType, this.conn.timeout = this.longpollerTimeout, this.conn.onopen = () => this.onConnOpen(), this.conn.onerror = (e) => this.onConnError(e), this.conn.onmessage = (e) => this.onConnMessage(e), this.conn.onclose = (e) => this.onConnClose(e);
  }
  getSession(i) {
    return this.sessionStore && this.sessionStore.getItem(i);
  }
  storeSession(i, e) {
    this.sessionStore && this.sessionStore.setItem(i, e);
  }
  connectWithFallback(i, e = 2500) {
    clearTimeout(this.fallbackTimer);
    let t = !1, s = !0, o, n, r = this.transportName(i), a = (c) => {
      this.log("transport", `falling back to ${r}...`, c), this.off([o, n]), s = !1, this.replaceTransport(i), this.transportConnect();
    };
    if (this.getSession(`phx:fallback:${r}`)) return a("memorized");
    this.fallbackTimer = setTimeout(a, e), n = this.onError((c) => {
      this.log("transport", "error", c), s && !t && (clearTimeout(this.fallbackTimer), a(c));
    }), this.fallbackRef && this.off([this.fallbackRef]), this.fallbackRef = this.onOpen(() => {
      if (t = !0, !s) {
        let c = this.transportName(i);
        return this.primaryPassedHealthCheck || this.storeSession(`phx:fallback:${c}`, "true"), this.log("transport", `established ${c} fallback`);
      }
      clearTimeout(this.fallbackTimer), this.fallbackTimer = setTimeout(a, e), this.ping((c) => {
        this.log("transport", "connected to primary after", c), this.primaryPassedHealthCheck = !0, clearTimeout(this.fallbackTimer);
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
      } catch (i) {
        this.log("error", "error in heartbeat callback", i);
      }
      this.triggerChanError(new Error("heartbeat timeout")), this.closeWasClean = !1, this.teardown(() => this.reconnectTimer.scheduleTimeout(), Zn, "heartbeat timeout");
    }
  }
  resetHeartbeat() {
    this.conn && this.conn.skipHeartbeat || (this.pendingHeartbeatRef = null, this.clearHeartbeats(), this.heartbeatTimer = setTimeout(() => this.sendHeartbeat(), this.heartbeatIntervalMs));
  }
  teardown(i, e, t) {
    if (!this.conn) return i && i();
    const s = this.conn;
    this.waitForBufferDone(s, () => {
      e ? s.close(e, t || "") : s.close(), this.waitForSocketClosed(s, () => {
        this.conn === s && (this.conn.onopen = function() {
        }, this.conn.onerror = function() {
        }, this.conn.onmessage = function() {
        }, this.conn.onclose = function() {
        }, this.conn = null), i && i();
      });
    });
  }
  waitForBufferDone(i, e, t = 1) {
    if (t === 5 || !i.bufferedAmount) {
      e();
      return;
    }
    setTimeout(() => {
      this.waitForBufferDone(i, e, t + 1);
    }, 150 * t);
  }
  waitForSocketClosed(i, e, t = 1) {
    if (t === 5 || i.readyState === Fe.closed) {
      e();
      return;
    }
    setTimeout(() => {
      this.waitForSocketClosed(i, e, t + 1);
    }, 150 * t);
  }
  onConnClose(i) {
    this.conn && (this.conn.onclose = () => {
    }), this.hasLogger() && this.log("transport", "close", i), this.triggerChanError(i), this.clearHeartbeats(), this.closeWasClean || this.reconnectTimer.scheduleTimeout(), this.triggerStateCallbacks("close", i);
  }
  onConnError(i) {
    this.hasLogger() && this.log("transport", "error", i);
    let e = this.transport, t = this.establishedConnections;
    this.triggerStateCallbacks("error", i, e, t), (e === this.transport || t > 0) && this.triggerChanError(i);
  }
  triggerChanError(i) {
    this.channels.forEach((e) => {
      e.isErrored() || e.isLeaving() || e.isClosed() || e.trigger(Ge.error, i);
    });
  }
  connectionState() {
    switch (this.conn && this.conn.readyState) {
      case Fe.connecting:
        return "connecting";
      case Fe.open:
        return "open";
      case Fe.closing:
        return "closing";
      default:
        return "closed";
    }
  }
  isConnected() {
    return this.connectionState() === "open";
  }
  remove(i) {
    this.off(i.stateChangeRefs), this.channels = this.channels.filter((e) => e !== i);
  }
  off(i) {
    for (let e in this.stateChangeCallbacks) this.stateChangeCallbacks[e] = this.stateChangeCallbacks[e].filter(([t]) => i.indexOf(t) === -1);
  }
  channel(i, e = {}) {
    let t = new er(i, e, this);
    return this.channels.push(t), t;
  }
  push(i) {
    if (this.hasLogger()) {
      let { topic: e, event: t, payload: s, ref: o, join_ref: n } = i;
      this.log("push", `${e} ${t} (${n}, ${o})`, s);
    }
    this.isConnected() ? this.encode(i, (e) => this.conn.send(e)) : this.sendBuffer.push(() => this.encode(i, (e) => this.conn.send(e)));
  }
  makeRef() {
    let i = this.ref + 1;
    return i === this.ref ? this.ref = 0 : this.ref = i, this.ref.toString();
  }
  sendHeartbeat() {
    if (!this.isConnected()) {
      try {
        this.heartbeatCallback("disconnected");
      } catch (i) {
        this.log("error", "error in heartbeat callback", i);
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
    } catch (i) {
      this.log("error", "error in heartbeat callback", i);
    }
    this.heartbeatTimeoutTimer = setTimeout(() => this.heartbeatTimeout(), this.heartbeatIntervalMs);
  }
  flushSendBuffer() {
    this.isConnected() && this.sendBuffer.length > 0 && (this.sendBuffer.forEach((i) => i()), this.sendBuffer = []);
  }
  onConnMessage(i) {
    this.decode(i.data, (e) => {
      let { topic: t, event: s, payload: o, ref: n, join_ref: r } = e;
      if (n && n === this.pendingHeartbeatRef) {
        const a = this.heartbeatSentAt ? Date.now() - this.heartbeatSentAt : void 0;
        this.clearHeartbeats();
        try {
          this.heartbeatCallback(o.status === "ok" ? "ok" : "error", a);
        } catch (c) {
          this.log("error", "error in heartbeat callback", c);
        }
        this.pendingHeartbeatRef = null, this.heartbeatSentAt = null, this.autoSendHeartbeat && (this.heartbeatTimer = setTimeout(() => this.sendHeartbeat(), this.heartbeatIntervalMs));
      }
      this.hasLogger() && this.log("receive", `${o.status || ""} ${t} ${s} ${n && "(" + n + ")" || ""}`.trim(), o);
      for (let a = 0; a < this.channels.length; a++) {
        const c = this.channels[a];
        c.isMember(t, s, o, r) && c.trigger(s, o, n, r);
      }
      this.triggerStateCallbacks("message", e);
    });
  }
  triggerStateCallbacks(i, ...e) {
    try {
      this.stateChangeCallbacks[i].forEach(([t, s]) => {
        try {
          s(...e);
        } catch (o) {
          this.log("error", `error in ${i} callback`, o);
        }
      });
    } catch (t) {
      this.log("error", `error triggering ${i} callbacks`, t);
    }
  }
  leaveOpenTopic(i) {
    let e = this.channels.find((t) => t.topic === i && (t.isJoined() || t.isJoining()));
    e && (this.hasLogger() && this.log("transport", `leaving duplicate topic "${i}"`), e.leave());
  }
};
class zt {
  constructor(e, t) {
    const s = nr(t);
    this.presence = new ir(e.getChannel(), s), this.presence.onJoin((o, n, r) => {
      const a = zt.onJoinPayload(o, n, r);
      e.getChannel().trigger("presence", a);
    }), this.presence.onLeave((o, n, r) => {
      const a = zt.onLeavePayload(o, n, r);
      e.getChannel().trigger("presence", a);
    }), this.presence.onSync(() => {
      e.getChannel().trigger("presence", { event: "sync" });
    });
  }
  get state() {
    return zt.transformState(this.presence.state);
  }
  static transformState(e) {
    return e = or(e), Object.getOwnPropertyNames(e).reduce((t, s) => {
      const o = e[s];
      return t[s] = ni(o), t;
    }, {});
  }
  static onJoinPayload(e, t, s) {
    const o = ws(t), n = ni(s);
    return { event: "join", key: e, currentPresences: o, newPresences: n };
  }
  static onLeavePayload(e, t, s) {
    const o = ws(t), n = ni(s);
    return { event: "leave", key: e, currentPresences: o, leftPresences: n };
  }
}
function ni(i) {
  return i.metas.map((e) => {
    const t = Object.getOwnPropertyDescriptors(e), s = Object.defineProperties({}, t);
    return s.presence_ref = s.phx_ref, delete s.phx_ref, delete s.phx_ref_prev, s;
  });
}
function or(i) {
  return JSON.parse(JSON.stringify(i));
}
function nr(i) {
  return i?.events && { events: i.events };
}
function ws(i) {
  return i?.metas ? ni(i) : [];
}
var xs;
(function(i) {
  i.SYNC = "sync", i.JOIN = "join", i.LEAVE = "leave";
})(xs || (xs = {}));
class rr {
  get state() {
    return this.presenceAdapter.state;
  }
  constructor(e, t) {
    this.channel = e, this.presenceAdapter = new zt(this.channel.channelAdapter, t);
  }
}
function ar(i) {
  if (i instanceof Error) return i;
  if (typeof i == "string") return new Error(i);
  if (i && typeof i == "object") {
    const e = i;
    if (typeof e.code == "number") {
      const t = typeof e.reason == "string" && e.reason ? ` (${e.reason})` : "";
      return new Error(`socket closed: ${e.code}${t}`, { cause: i });
    }
    return new Error("channel error: transport failure", { cause: i });
  }
  return new Error("channel error: connection lost");
}
class lr {
  constructor(e, t, s) {
    const o = cr(s);
    this.channel = e.getSocket().channel(t, o), this.socket = e;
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
  on(e, t) {
    return this.channel.on(e, t);
  }
  off(e, t) {
    this.channel.off(e, t);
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
  push(e, t, s) {
    let o;
    try {
      o = this.channel.push(e, t, s);
    } catch {
      throw new Error(`tried to push '${e}' to '${this.channel.topic}' before joining. Use channel.subscribe() before pushing events`);
    }
    if (this.channel.pushBuffer.length > In) {
      const n = this.channel.pushBuffer.shift();
      n.cancelTimeout(), this.socket.log("channel", `discarded push due to buffer overflow: ${n.event}`, n.payload());
    }
    return o;
  }
  updateJoinPayload(e) {
    const t = this.channel.joinPush.payload();
    this.channel.joinPush.payload = () => Object.assign(Object.assign({}, t), e);
  }
  canPush() {
    return this.socket.isConnected() && this.state === Je.joined;
  }
  isJoined() {
    return this.state === Je.joined;
  }
  isJoining() {
    return this.state === Je.joining;
  }
  isClosed() {
    return this.state === Je.closed;
  }
  isLeaving() {
    return this.state === Je.leaving;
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
function cr(i) {
  return { config: Object.assign({ broadcast: { ack: !1, self: !1 }, presence: { key: "", enabled: !1 }, private: !1 }, i.config) };
}
const hr = /[,()"\\]/, dr = (i) => hr.test(i) || i !== i.trim(), pr = (i) => `"${i.replace(/\\/g, "\\\\").replace(/"/g, '\\"')}"`, ks = (i) => {
  const e = i === null ? "null" : String(i);
  return dr(e) ? pr(e) : e;
}, ur = (i) => i === null ? "null" : String(i), fr = (i, e) => {
  if (i === "in") {
    const t = Array.isArray(e) ? e : [e];
    if (t.length === 0) throw new Error("Realtime `in` filter requires at least one value.");
    return `in.(${Array.from(new Set(t)).map((s) => ks(s)).join(",")})`;
  }
  return i === "is" ? `is.${ur(e)}` : `${i}.${ks(e)}`;
};
class mr {
  constructor() {
    this.filters = [];
  }
  add(e, t, s, o = !1) {
    const n = o ? "not." : "";
    return this.filters.push(`${e}=${n}${fr(t, s)}`), this;
  }
  eq(e, t) {
    return this.add(e, "eq", t);
  }
  neq(e, t) {
    return this.add(e, "neq", t);
  }
  gt(e, t) {
    return this.add(e, "gt", t);
  }
  gte(e, t) {
    return this.add(e, "gte", t);
  }
  lt(e, t) {
    return this.add(e, "lt", t);
  }
  lte(e, t) {
    return this.add(e, "lte", t);
  }
  in(e, t) {
    return this.add(e, "in", t);
  }
  like(e, t) {
    return this.add(e, "like", t);
  }
  ilike(e, t) {
    return this.add(e, "ilike", t);
  }
  match(e, t) {
    return this.add(e, "match", t);
  }
  imatch(e, t) {
    return this.add(e, "imatch", t);
  }
  is(e, t) {
    return this.add(e, "is", t);
  }
  isDistinct(e, t) {
    return this.add(e, "isdistinct", t);
  }
  not(e, t, s) {
    return this.add(e, t, s, !0);
  }
  build() {
    return this.filters.join(",");
  }
  toString() {
    return this.build();
  }
}
var Ms;
(function(i) {
  i.ALL = "*", i.INSERT = "INSERT", i.UPDATE = "UPDATE", i.DELETE = "DELETE";
})(Ms || (Ms = {}));
var st;
(function(i) {
  i.BROADCAST = "broadcast", i.PRESENCE = "presence", i.POSTGRES_CHANGES = "postgres_changes", i.SYSTEM = "system";
})(st || (st = {}));
var Oe;
(function(i) {
  i.SUBSCRIBED = "SUBSCRIBED", i.TIMED_OUT = "TIMED_OUT", i.CLOSED = "CLOSED", i.CHANNEL_ERROR = "CHANNEL_ERROR";
})(Oe || (Oe = {}));
class He {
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
  constructor(e, t = { config: {} }, s) {
    var o, n;
    if (this.topic = e, this.params = t, this.socket = s, this.bindings = {}, this.subTopic = e.replace(/^realtime:/i, ""), this.params.config = Object.assign({ broadcast: { ack: !1, self: !1 }, presence: { key: "", enabled: !1 }, private: !1 }, t.config), this.channelAdapter = new lr(this.socket.socketAdapter, e, this.params), this.presence = new rr(this), this._onClose(() => {
      this.socket._remove(this);
    }), this._updateFilterTransform(), this.broadcastEndpointURL = Qs(this.socket.socketAdapter.endPointURL()), this.private = this.params.config.private || !1, !this.private && !((n = (o = this.params.config) === null || o === void 0 ? void 0 : o.broadcast) === null || n === void 0) && n.replay) throw new Error(`tried to use replay on public channel '${this.topic}'. It must be a private channel.`);
  }
  subscribe(e, t = this.timeout) {
    var s, o, n, r;
    if (this.socket.isConnected() || this.socket.connect(), this.channelAdapter.isClosed()) {
      const { config: { broadcast: a, presence: c, private: d, postgres_changes_options: m } } = this.params, p = (o = (s = this.bindings.postgres_changes) === null || s === void 0 ? void 0 : s.map((b) => b.filter)) !== null && o !== void 0 ? o : [], h = !!this.bindings[st.PRESENCE] && this.bindings[st.PRESENCE].length > 0 || ((n = this.params.config.presence) === null || n === void 0 ? void 0 : n.enabled) === !0, g = {}, y = Object.assign({ broadcast: a, presence: Object.assign(Object.assign({}, c), { enabled: h }), postgres_changes: p, private: d }, m ? { postgres_changes_options: m } : {});
      this.socket.accessTokenValue && (g.access_token = this.socket.accessTokenValue), this._onError((b) => {
        e?.(Oe.CHANNEL_ERROR, ar(b));
      }), this._onClose(() => e?.(Oe.CLOSED)), this.updateJoinPayload(Object.assign({ config: y }, g)), this._updateFilterMessage();
      const f = m?.wait && p.length > 0 ? Math.max(t, ((r = m.timeout) !== null && r !== void 0 ? r : qn) + Un) : t;
      this.channelAdapter.subscribe(f).receive("ok", async ({ postgres_changes: b }) => {
        if (this.socket._isManualToken() || this.socket.setAuth(), b === void 0) {
          e?.(Oe.SUBSCRIBED);
          return;
        }
        this._updatePostgresBindings(b, e);
      }).receive("error", (b) => {
        this.state = Je.errored;
        const x = Object.values(b).join(", ") || "error";
        e?.(Oe.CHANNEL_ERROR, new Error(x, { cause: b }));
      }).receive("timeout", () => {
        e?.(Oe.TIMED_OUT);
      });
    }
    return this;
  }
  _updatePostgresBindings(e, t) {
    var s;
    const o = this.bindings.postgres_changes, n = (s = o?.length) !== null && s !== void 0 ? s : 0, r = [];
    for (let a = 0; a < n; a++) {
      const c = o[a], { filter: { event: d, schema: m, table: p, filter: h } } = c, g = e && e[a];
      if (g && g.event === d && He.isFilterValueEqual(g.schema, m) && He.isFilterValueEqual(g.table, p) && He.isFilterValueEqual(g.filter, h)) r.push(Object.assign(Object.assign({}, c), { id: g.id }));
      else {
        this.unsubscribe(), this.state = Je.errored, t?.(Oe.CHANNEL_ERROR, new Error("mismatch between server and client bindings for postgres changes"));
        return;
      }
    }
    this.bindings.postgres_changes = r, this.state != Je.errored && t && t(Oe.SUBSCRIBED);
  }
  presenceState() {
    return this.presence.state;
  }
  async track(e, t = {}) {
    return await this.send({ type: "presence", event: "track", payload: e }, t);
  }
  async untrack(e = {}) {
    return await this.send({ type: "presence", event: "untrack" }, e);
  }
  on(e, t, s) {
    const o = this.channelAdapter.isJoined() || this.channelAdapter.isJoining(), n = e === st.PRESENCE || e === st.POSTGRES_CHANGES;
    if (o && n) throw this.socket.log("channel", `cannot add \`${e}\` callbacks for ${this.topic} after \`subscribe()\`.`), new Error(`cannot add \`${e}\` callbacks for ${this.topic} after \`subscribe()\`.`);
    return this._on(e, t, s);
  }
  async httpSend(e, t, s = {}) {
    var o;
    if (t == null) return Promise.reject(new Error("Payload is required for httpSend()"));
    const n = t instanceof ArrayBuffer || ArrayBuffer.isView(t), r = { apikey: this.socket.apiKey ? this.socket.apiKey : "", "Content-Type": n ? "application/octet-stream" : "application/json" };
    this.socket.accessTokenValue && (r.Authorization = `Bearer ${this.socket.accessTokenValue}`);
    const a = new URL(this.broadcastEndpointURL);
    if (a.pathname += `/${encodeURIComponent(this.subTopic)}/events/${encodeURIComponent(e)}`, this.private && a.searchParams.set("private", "true"), s.persist) {
      if (!this.private) return Promise.reject(new Error("Realtime httpSend() cannot store a message on a public channel."));
      const p = typeof s.persist == "object" ? s.persist.ttl : void 0;
      p === void 0 ? a.searchParams.set("persist", "true") : a.searchParams.set("persist[ttl]", String(p));
    }
    const c = { method: "POST", headers: r, body: n ? t : JSON.stringify(t) }, d = await this._fetchWithTimeout(a.toString(), c, (o = s.timeout) !== null && o !== void 0 ? o : this.timeout);
    if (d.status === 202) return { success: !0 };
    if (d.status === 404) return Promise.reject(new Error("httpSend() requires Realtime server v2.97.0 or newer; the endpoint returned 404. Update your Supabase CLI to a recent version, or upgrade the Realtime server in your self-hosted setup. See https://github.com/supabase/supabase-js/blob/master/packages/core/realtime-js/migrations/httpsend-server-version.md"));
    let m = d.statusText;
    try {
      const p = await d.json();
      m = p.error || p.message || m;
    } catch {
    }
    return Promise.reject(new Error(m));
  }
  async send(e, t = {}) {
    var s, o;
    if (e.type === "broadcast" && e.persist && (!this.private || this.socket.vsn === Ks)) {
      const n = this.private ? "Realtime send() cannot store a message with protocol 1.0.0. Use httpSend() or connect with vsn 2.0.0." : "Realtime send() cannot store a message on a public channel.";
      return this.socket.hasLogger() ? this.socket.log("channel", n) : console.error(n), "error";
    }
    if (!this.channelAdapter.canPush() && e.type === "broadcast") {
      const n = "Realtime send() is automatically falling back to REST API. This behavior will be deprecated in the future. Please use httpSend() explicitly for REST delivery.";
      this.socket.hasLogger() ? this.socket.log("channel", n) : console.warn(n);
      const { event: r, payload: a } = e;
      if (e.persist) {
        const m = "Realtime send() fell back to REST and cannot store this message. The batch endpoint does not support persistence. Use httpSend() or send after the channel is connected and subscribed.";
        return this.socket.hasLogger() ? this.socket.log("channel", m) : console.error(m), "error";
      }
      const c = { apikey: this.socket.apiKey ? this.socket.apiKey : "", "Content-Type": "application/json" };
      this.socket.accessTokenValue && (c.Authorization = `Bearer ${this.socket.accessTokenValue}`);
      const d = { method: "POST", headers: c, body: JSON.stringify({ messages: [{ topic: this.subTopic, event: r, payload: a, private: this.private }] }) };
      try {
        const m = await this._fetchWithTimeout(this.broadcastEndpointURL, d, (s = t.timeout) !== null && s !== void 0 ? s : this.timeout);
        return await ((o = m.body) === null || o === void 0 ? void 0 : o.cancel()), m.ok ? "ok" : "error";
      } catch (m) {
        return m instanceof Error && m.name === "AbortError" ? "timed out" : "error";
      }
    } else return new Promise((n) => {
      var r, a, c, d;
      const m = this.channelAdapter.push(e.type, e, (r = t.timeout) !== null && r !== void 0 ? r : this.timeout);
      e.type === "broadcast" && !(!((d = (c = (a = this.params) === null || a === void 0 ? void 0 : a.config) === null || c === void 0 ? void 0 : c.broadcast) === null || d === void 0) && d.ack) && n("ok"), m.receive("ok", () => n("ok")), m.receive("error", (p) => n(e.persist && typeof p?.error == "string" ? p.error : "error")), m.receive("timeout", () => n("timed out"));
    });
  }
  updateJoinPayload(e) {
    this.channelAdapter.updateJoinPayload(e);
  }
  async unsubscribe(e = this.timeout) {
    return new Promise((t) => {
      this.channelAdapter.unsubscribe(e).receive("ok", () => t("ok")).receive("timeout", () => t("timed out")).receive("error", () => t("error"));
    });
  }
  teardown() {
    this.channelAdapter.teardown();
  }
  async _fetchWithTimeout(e, t, s) {
    const o = new AbortController(), n = setTimeout(() => o.abort(), s), r = await this.socket.fetch(e, Object.assign(Object.assign({}, t), { signal: o.signal }));
    return clearTimeout(n), r;
  }
  _on(e, t, s) {
    var o;
    const n = e.toLocaleLowerCase(), r = t?.filter;
    if ((r instanceof mr || typeof r == "object" && r !== null && typeof r.build == "function") && (t = Object.assign(Object.assign({}, t), { filter: r.build() })), n === st.POSTGRES_CHANGES && ((o = this.bindings[n]) === null || o === void 0 ? void 0 : o.find((d) => He.isSamePostgresFilter(d.filter, t)))) return this.socket.log("error", `duplicate \`postgres_changes\` binding for ${this.topic} ignored`, t), this;
    const a = this.channelAdapter.on(e, s), c = { type: n, filter: t, callback: s, ref: a };
    return this.bindings[n] ? this.bindings[n].push(c) : this.bindings[n] = [c], this._updateFilterMessage(), this;
  }
  _onClose(e) {
    this.channelAdapter.onClose(e);
  }
  _onError(e) {
    this.channelAdapter.onError(e);
  }
  _updateFilterMessage() {
    this.channelAdapter.updateFilterBindings((e, t, s) => {
      var o, n, r, a, c, d, m;
      const p = e.event.toLocaleLowerCase();
      if (this._notThisChannelEvent(p, s)) return !1;
      const h = (o = this.bindings[p]) === null || o === void 0 ? void 0 : o.find((g) => g.ref === e.ref);
      if (!h) return !0;
      if (["broadcast", "presence", "postgres_changes"].includes(p)) if ("id" in h) {
        const g = h.id, y = (n = h.filter) === null || n === void 0 ? void 0 : n.event;
        return g && ((r = t.ids) === null || r === void 0 ? void 0 : r.includes(g)) && (y === "*" || y?.toLocaleLowerCase() === ((a = t.data) === null || a === void 0 ? void 0 : a.type.toLocaleLowerCase()));
      } else {
        const g = (d = (c = h?.filter) === null || c === void 0 ? void 0 : c.event) === null || d === void 0 ? void 0 : d.toLocaleLowerCase();
        return g === "*" || g === ((m = t?.event) === null || m === void 0 ? void 0 : m.toLocaleLowerCase());
      }
      else return h.type.toLocaleLowerCase() === p;
    });
  }
  _notThisChannelEvent(e, t) {
    const { close: s, error: o, leave: n, join: r } = Zs;
    return t && [s, o, n, r].includes(e) && t !== this.joinPush.ref;
  }
  _updateFilterTransform() {
    this.channelAdapter.updatePayloadTransform((e, t, s) => {
      if (typeof t == "object" && "ids" in t) {
        const o = t.data, { schema: n, table: r, commit_timestamp: a, type: c, errors: d } = o;
        return Object.assign(Object.assign({}, { schema: n, table: r, commit_timestamp: a, eventType: c, new: {}, old: {}, errors: d }), this._getPayloadRecords(o));
      }
      return t;
    });
  }
  copyBindings(e) {
    if (this.joinedOnce) throw new Error("cannot copy bindings into joined channel");
    for (const t in e.bindings) for (const s of e.bindings[t]) this._on(s.type, s.filter, s.callback);
  }
  static isFilterValueEqual(e, t) {
    return (e ?? void 0) === (t ?? void 0);
  }
  static isSamePostgresFilter(e, t) {
    var s, o, n, r;
    const a = (o = (s = e?.select) === null || s === void 0 ? void 0 : s.join()) !== null && o !== void 0 ? o : void 0, c = (r = (n = t?.select) === null || n === void 0 ? void 0 : n.join()) !== null && r !== void 0 ? r : void 0;
    return e?.event === t?.event && He.isFilterValueEqual(e?.schema, t?.schema) && He.isFilterValueEqual(e?.table, t?.table) && He.isFilterValueEqual(e?.filter, t?.filter) && a === c;
  }
  _getPayloadRecords(e) {
    const t = { new: {}, old: {} };
    return (e.type === "INSERT" || e.type === "UPDATE") && (t.new = ys(e.columns, e.record)), (e.type === "UPDATE" || e.type === "DELETE") && (t.old = ys(e.columns, e.old_record)), t;
  }
}
class vr {
  constructor(e, t) {
    this.socket = new sr(e, t);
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
  disconnect(e, t, s, o = 1e4) {
    return new Promise((n) => {
      setTimeout(() => n("timeout"), o), this.socket.disconnect(() => {
        e(), n("ok");
      }, t, s);
    });
  }
  push(e) {
    this.socket.push(e);
  }
  log(e, t, s) {
    this.socket.log(e, t, s);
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
    return this.socket.connectionState() == zi.connecting;
  }
  isDisconnecting() {
    return this.socket.connectionState() == zi.closing;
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
const Ss = { HEARTBEAT_INTERVAL: 25e3 }, gr = [1e3, 2e3, 5e3, 1e4], br = 1e4;
function yr() {
  const i = /* @__PURE__ */ new Map();
  return { get length() {
    return i.size;
  }, clear() {
    i.clear();
  }, getItem(e) {
    return i.has(e) ? i.get(e) : null;
  }, key(e) {
    var t;
    return (t = Array.from(i.keys())[e]) !== null && t !== void 0 ? t : null;
  }, removeItem(e) {
    i.delete(e);
  }, setItem(e, t) {
    i.set(e, String(t));
  } };
}
function wr() {
  try {
    if (typeof globalThis < "u" && globalThis.sessionStorage) return globalThis.sessionStorage;
  } catch {
  }
  return yr();
}
const xr = `
  addEventListener("message", (e) => {
    if (e.data.event === "start") {
      setInterval(() => postMessage({ event: "keepAlive" }), e.data.interval);
    }
  });`;
class kr {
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
  constructor(e, t) {
    var s;
    if (this.channels = new Array(), this.accessTokenValue = null, this.accessToken = null, this.apiKey = null, this.httpEndpoint = "", this.headers = {}, this.params = {}, this.ref = 0, this.serializer = new Ht(), this._manuallySetToken = !1, this._authPromise = null, this._authGeneration = 0, this._workerHeartbeatTimer = void 0, this._pendingWorkerHeartbeatRef = null, this._pendingDisconnectTimer = null, this._disconnectOnEmptyChannelsAfterMs = 0, this._resolveFetch = (n) => n ? (...r) => n(...r) : (...r) => fetch(...r), !(!((s = t?.params) === null || s === void 0) && s.apikey)) throw new Error("API key is required to connect to Realtime");
    this.apiKey = t.params.apikey;
    const o = this._initializeOptions(t);
    this.socketAdapter = new vr(e, o), this.httpEndpoint = Qs(e), this.fetch = this._resolveFetch(t?.fetch);
  }
  connect() {
    if (!(this.isConnecting() || this.isDisconnecting() || this.isConnected())) {
      this.accessToken && !this._authPromise && this._setAuthSafely("connect"), this._setupConnectionHandlers();
      try {
        this.socketAdapter.connect();
      } catch (e) {
        const t = e.message;
        throw new Error(`WebSocket not available: ${t}`);
      }
      this._handleNodeJsRaceCondition();
    }
  }
  endpointURL() {
    return this.socketAdapter.endPointURL();
  }
  async disconnect(e, t) {
    return this._cancelPendingDisconnect(), this.isDisconnecting() ? "ok" : await this.socketAdapter.disconnect(() => {
      clearInterval(this._workerHeartbeatTimer), this._terminateWorker();
    }, e, t);
  }
  getChannels() {
    return this.channels;
  }
  async removeChannel(e) {
    const t = await e.unsubscribe();
    return t === "ok" && e.teardown(), t;
  }
  async removeAllChannels() {
    const e = this.channels.map(async (s) => {
      const o = await s.unsubscribe();
      return s.teardown(), o;
    }), t = await Promise.all(e);
    return await this.disconnect(), t;
  }
  log(e, t, s) {
    this.socketAdapter.log(e, t, s);
  }
  hasLogger() {
    return this.socketAdapter.hasLogger();
  }
  connectionState() {
    return this.socketAdapter.connectionState() || zi.closed;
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
  channel(e, t = { config: {} }) {
    const s = `realtime:${e}`, o = this.getChannels().find((n) => n.topic === s);
    if (o) return o;
    {
      const n = new He(`realtime:${e}`, t, this);
      return this._cancelPendingDisconnect(), this.channels.push(n), n;
    }
  }
  push(e) {
    this.socketAdapter.push(e);
  }
  async setAuth(e = null) {
    const t = ++this._authGeneration, s = this._performAuth(e, t);
    t === this._authGeneration && (this._authPromise = s);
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
    this.channels = this.channels.filter((t) => t.topic !== e.topic), this.channels.length === 0 && (this.log("transport", "no channels remaining, scheduling disconnect"), this._schedulePendingDisconnect());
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
  async _performAuth(e, t) {
    let s, o = !1;
    if (e) s = e, o = !0;
    else if (this.accessToken) try {
      s = await this.accessToken();
    } catch (n) {
      this.log("error", "Error fetching access token from callback", n), s = this.accessTokenValue;
    }
    else s = this.accessTokenValue;
    t === this._authGeneration && (this.accessToken ? this._manuallySetToken = !1 : o && (this._manuallySetToken = !0), this.accessTokenValue != s && (this.accessTokenValue = s, this.channels.forEach((n) => {
      const r = { access_token: s, version: $n };
      n.updateJoinPayload(r), n.joinedOnce && n.channelAdapter.isJoined() && n.channelAdapter.push(Zs.access_token, { access_token: s });
    })));
  }
  async _waitForAuthIfNeeded() {
    this._authPromise && await this._authPromise;
  }
  _setAuthSafely(e = "general") {
    this._isManualToken() || this.setAuth().catch((t) => {
      this.log("error", `Error setting auth in ${e}`, t);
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
    return (t, s) => {
      t !== "disconnected" && (t == "sent" && this._setAuthSafely(), e && e(t, s));
    };
  }
  _startWorkerHeartbeat() {
    this.workerUrl ? this.log("worker", `starting worker for from ${this.workerUrl}`) : this.log("worker", "starting default worker");
    const e = this._workerObjectUrl(this.workerUrl);
    this.workerRef = new Worker(e), this.workerRef.onerror = (t) => {
      this.log("worker", "worker error", t.message), this._terminateWorker(), this.disconnect();
    }, this.workerRef.onmessage = (t) => {
      t.data.event === "keepAlive" && this.sendHeartbeat();
    }, this.workerRef.postMessage({ event: "start", interval: this.heartbeatIntervalMs });
  }
  _terminateWorker() {
    this.workerRef && (this.log("worker", "terminating worker"), this.workerRef.terminate(), this.workerRef = void 0);
  }
  _workerObjectUrl(e) {
    let t;
    if (e) t = e;
    else {
      const s = new Blob([xr], { type: "application/javascript" });
      t = URL.createObjectURL(s);
    }
    return t;
  }
  _initializeOptions(e) {
    var t, s, o, n, r, a, c, d, m, p, h, g;
    this.worker = (t = e?.worker) !== null && t !== void 0 ? t : !1, this.accessToken = (s = e?.accessToken) !== null && s !== void 0 ? s : null;
    const y = {};
    y.timeout = (o = e?.timeout) !== null && o !== void 0 ? o : Fn, y.heartbeatIntervalMs = (n = e?.heartbeatIntervalMs) !== null && n !== void 0 ? n : Ss.HEARTBEAT_INTERVAL, this._disconnectOnEmptyChannelsAfterMs = (r = e?.disconnectOnEmptyChannelsAfterMs) !== null && r !== void 0 ? r : 2 * ((a = e?.heartbeatIntervalMs) !== null && a !== void 0 ? a : Ss.HEARTBEAT_INTERVAL), y.transport = (c = e?.transport) !== null && c !== void 0 ? c : Bn.getWebSocketConstructor(), y.params = e?.params, y.logger = e?.logger, y.heartbeatCallback = this._wrapHeartbeatCallback(e?.heartbeatCallback), y.sessionStorage = (d = e?.sessionStorage) !== null && d !== void 0 ? d : wr(), y.reconnectAfterMs = (m = e?.reconnectAfterMs) !== null && m !== void 0 ? m : ((S) => gr[S - 1] || br);
    let f, b;
    const x = (p = e?.vsn) !== null && p !== void 0 ? p : _n;
    switch (x) {
      case Ks:
        f = (S, E) => E(JSON.stringify(S)), b = (S, E) => E(JSON.parse(S));
        break;
      case Ys:
        f = this.serializer.encode.bind(this.serializer), b = this.serializer.decode.bind(this.serializer);
        break;
      default:
        throw new Error(`Unsupported serializer version: ${x}`);
    }
    if (y.vsn = x, y.encode = (h = e?.encode) !== null && h !== void 0 ? h : f, y.decode = (g = e?.decode) !== null && g !== void 0 ? g : b, y.beforeReconnect = this._reconnectAuth.bind(this), (e?.logLevel || e?.log_level) && (this.logLevel = e.logLevel || e.log_level, y.params = Object.assign(Object.assign({}, y.params), { log_level: this.logLevel })), this.worker) {
      if (typeof window < "u" && !window.Worker) throw new Error("Web Worker is not supported");
      this.workerUrl = e?.workerUrl, y.autoSendHeartbeat = !this.worker;
    }
    return y;
  }
  async _reconnectAuth() {
    await this._waitForAuthIfNeeded(), this.isConnected() || this.connect();
  }
}
const to = "https://tbykywgiestcqluotoes.supabase.co", io = "sb_publishable_ODGRUABSXt3ICc5Jmp4AyA_u_s2sp7v", Cs = ["Aimbot", "Wallhack", "Fly", "Speed hack", "Other"];
async function Mr(i, e, t) {
  try {
    const s = await fetch(to + "/rest/v1/player_reports", { method: "POST", headers: { apikey: io, "content-type": "application/json" }, body: JSON.stringify({ reporter: i, reported: e, reason: t }) });
    return s.ok ? "Report sent" : s.status === 409 ? "Already reported" : "Report failed";
  } catch {
    return "Unable to send report";
  }
}
function Es(i) {
  return i && [i.x, i.y, i.z, i.yaw, i.pitch, i.shot, i.hp, i.life].every((e) => Number.isFinite(e) && Math.abs(e) < 1e5) && i.kit && (i.outfit === void 0 || Wt(i.outfit)) && Number.isInteger(i.kit.gun) && !!me[i.kit.gun] && (i.kit.skin === void 0 || Number.isInteger(i.kit.skin) && !!oe[i.kit.skin]) && (i.kit.mod === void 0 || Number.isInteger(i.kit.mod) && !!lt[i.kit.mod]) && (i.crouch === void 0 || Number.isFinite(i.crouch) && i.crouch >= 0 && i.crouch <= 1) && [1, 2, 5, 8].includes(i.kit.scope) && (i.kit.material === void 0 || Number.isInteger(i.kit.material) && !!ht[i.kit.material]) && typeof i.kit.carbon == "boolean" && typeof i.stow == "boolean" && (i.air === void 0 || typeof i.air == "boolean");
}
const Sr = () => Array.from(crypto.getRandomValues(new Uint8Array(8)), (i) => "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"[i % 32]).join("");
function Cr(i) {
  return /^(DM-)?[A-HJ-NP-Z2-9]{8}$/.test(i);
}
class Er {
  id = crypto.randomUUID();
  code;
  host;
  client = new kr(to.replace("https", "wss") + "/realtime/v1", { params: { apikey: io } });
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
  onHit = (e, t, s, o) => {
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
  constructor(e, t = "duel") {
    this.host = !e, this.code = e || (t === "deathmatch" ? "DM-" : "") + Sr(), this.code.startsWith("DM-") && (this.match = new bo(), this.host && this.match.join(this.id)), this.channel = this.client.channel((this.match ? "ffa-v1-" : "duel-") + this.code);
  }
  connect() {
    this.clock = window.setInterval(() => this.tick(), 700), this.opened = Date.now(), this.channel.on("broadcast", { event: "game" }, ({ payload: e }) => {
      if (!(!e || typeof e.from != "string" || !yo.test(e.from) || e.from === this.id || this.closed) && !(e.to && e.to !== this.id)) {
        if (this.match) return this.receiveGroup(this.match, e);
        if (e.type === "hello" && this.host) {
          if (this.peer && this.peer !== e.from) {
            this.send("full", {}, e.from);
            return;
          }
          const t = !this.peer;
          this.peer = e.from, this.last = Date.now(), this.send("welcome"), t && this.onPeerChange(!0);
        }
        if (!this.host && !this.peer) {
          if (e.type === "full") return this.fail("Room is full");
          e.type === "welcome" && (this.peer = e.from, this.last = Date.now(), this.onReady());
        }
        e.from === this.peer && (this.last = Date.now(), e.type === "leave" && this.dropped(), e.type === "state" && Es(e.state) && (this.snapshot = e.state), e.type === "hit" && this.snapshot && this.onHit(e.head === !0, e.life, e.hits ?? 1, e.heads ?? +(e.head === !0)), e.type === "kill" && e.life === this.hitLife && e.life > this.lastKill && (this.lastKill = e.life, this.onKill()));
      }
    }).subscribe((e) => {
      this.closed || (e === "SUBSCRIBED" && !this.connected ? (this.connected = !0, this.opened = Date.now(), this.host ? this.onReady() : this.send("hello")) : ["CHANNEL_ERROR", "TIMED_OUT", "CLOSED"].includes(e) && this.fail("Connection lost. Try again."));
    });
  }
  receiveGroup(e, t) {
    const s = Date.now();
    if (this.host && t.type === "hello") {
      if (!e.join(t.from)) return this.send("full", {}, t.from);
      this.seen.set(t.from, s), this.send("board", { board: e.board() }), this.onPeerChange(!0);
      return;
    }
    if (!this.host && !this.peer && t.type === "full") return this.fail("Room is full");
    if (!this.host && t.board && (!this.peer || t.from === this.peer)) {
      const o = e.players.length;
      if (e.accept(t.board, t.from, this.id)) {
        const n = !this.peer;
        this.last = s, this.peer = t.from, n ? this.onReady() : o !== e.players.length && this.onPeerChange(!0);
      }
    }
    e.player(t.from) && (this.host && this.seen.set(t.from, s), t.type === "leave" ? this.host ? this.removePlayer(t.from) : t.from === this.peer && this.fail("Room closed by host") : t.type === "state" && Es(t.state) && e.update(t.from, t, s) && this.send("board", { board: e.board() }));
  }
  removePlayer(e) {
    const t = this.match;
    this.seen.delete(e), !t.winner && (t.drop(e), this.send("board", { board: t.board() }), this.onPeerChange(this.seen.size > 0));
  }
  tick() {
    if (!this.connected) Date.now() - this.opened > 12e3 && this.fail("No connection to Supabase");
    else if (!this.host && !this.peer) Date.now() - this.opened > 4800 ? this.fail("Room not found. Check the code.") : this.send("hello");
    else if (this.host && this.match) {
      const e = Date.now();
      for (const [t, s] of this.seen) e - s > 9500 && this.removePlayer(t);
      this.seen.size && e - this.lastSent > 500 && (this.match.advance(e), this.send("board", { board: this.match.board() }));
    } else this.peer && (Date.now() - this.last > 9500 ? this.dropped() : Date.now() - this.lastSent > 500 && this.send("ping"));
  }
  dropped() {
    this.lastKill = this.hitLife = -1, this.peer = "", this.snapshot = void 0, this.host ? this.onPeerChange(!1) : this.fail("Room closed by host");
  }
  fail(e) {
    this.close(), this.onError(e);
  }
  send(e, t = {}, s = this.match ? "" : this.peer) {
    !this.connected || this.closed || this.channel.send({ type: "broadcast", event: "game", payload: { type: e, from: this.id, to: s, ...t } });
  }
  strike(e) {
    this.match && this.pending.length < 16 && this.pending.push(e);
  }
  fall(e) {
    this.fallDamage += e;
  }
  publishGroup(e, t) {
    if (e.winner) return;
    const s = Date.now(), o = [0, 250, 83, 135, 240][e.players.length], n = this.pending.length ? o * 0.6 : 0;
    if (this.lastLife === t.life && s + n < this.nextPose && !this.fallDamage) return;
    this.nextPose = Math.max(s, this.nextPose) + o, this.lastLife = t.life, this.lastSent = s;
    const r = { seq: ++this.seq, state: t, strikes: this.pending, fall: this.fallDamage };
    this.pending = [], this.fallDamage = 0, this.host && (e.update(this.id, r, s), e.advance(s)), e.players.length > 1 && this.send("state", { ...r, board: this.host ? e.board() : void 0 });
  }
  publish(e) {
    if (this.match) return this.publishGroup(this.match, e);
    !this.peer || Date.now() - this.lastSent < 83 && e.stow === this.lastStowed || (this.lastStowed = e.stow, this.lastSent = Date.now(), this.send("state", { state: e }));
  }
  hit(e, t, s = 1, o = Number(e)) {
    this.hitLife = t, this.send("hit", { head: e, life: t, hits: s, heads: o });
  }
  killed(e) {
    this.send("kill", { life: e });
  }
  close() {
    this.closed || ((this.peer || this.seen.size) && this.send("leave"), this.closed = !0, clearInterval(this.clock), this.client.removeChannel(this.channel).finally(() => this.client.disconnect()));
  }
}
const q = (i) => document.getElementById(i);
q("app").innerHTML = wo;
const Wi = q("overlay"), ve = q("panel");
let C, Te, Y = "", Mt = "";
const Me = tt("options", { volume: 55, mute: !1, fov: 82, sensitivity: 1, name: "Runner_01" }), ke = { ...Gt, ...tt("graphics", Gt) };
let Q = tt("selected", 0), he = tt("elims", 0), Ue = tt("outfit", 0);
Wt(Ue, Le(he)) || (Ue = 0);
let qi = Ue, Ji;
const at = (i) => "#" + i.toString(16).padStart(6, "0"), Ti = tt("challengeTimes", []), Ke = rt.map((i, e) => Number.isFinite(Ti[e]) && Ti[e] > 0 ? Ti[e] : 0), be = xo(tt("inventory", {}), Le(he));
function gi() {
  Qe("inventory", be), q("coins").textContent = String(be.coins);
}
gi();
const Et = (i) => Mo(be, i, qe), Tr = tt("kits", []), ye = me.map((i, e) => ko(e, Tr[e], Le(he)));
for (const i of ye) Vt(be, i.skin ?? 0) || (i.skin = 0);
Et(Q) || (Q = 0);
const Ts = "/runner.png";
q("poster").src = Ts, document.querySelector(".avatar").style.backgroundImage = 'url("' + Ts + '")';
let As = 0, ri = "";
function De(i) {
  q("toast").textContent = i, q("toast").hidden = !1, clearTimeout(As), As = window.setTimeout(() => q("toast").hidden = !0, 2600);
}
function Ki() {
  q("name").textContent = Me.name, q("level").textContent = "LVL " + String(Le(he)).padStart(2, "0"), document.querySelector('[data-action="audio"]').innerHTML = Pe(Me.mute ? "mute" : "audio");
}
function so() {
  return Me.mute ? 0 : Me.volume / 100;
}
function pi() {
  C && (C.fov = Me.fov, C.sensitivity = Me.sensitivity), Qe("options", Me), Ki(), Ws(so());
}
let dt = !0;
function oo() {
  q("equipped").textContent = me[Q].name, q("kitType").textContent = me[Q].type;
  try {
    q("gun").src = Ni(ye[Q]);
  } catch {
    dt = !1, q("gun").hidden = !0;
  }
}
function Ye(i) {
  if (!Et(i)) {
    De("Unlocks at level " + qe[i]);
    return;
  }
  Q = i, Qe("kits", ye), Qe("selected", Q), C?.active && (!C.room || C.dead) && C.equip(ye[Q]), oo();
}
let $t = !1;
function ai() {
  document.pointerLockElement || !C?.active || C.dead || Y || ($t = !0, q("focus").hidden = !0, C.hint(C.walk ? "Táhni levým tlačítkem myši   ·   U kraje ho drž pro další otáčení" : "Mouse unlocked   ·   Arrow keys to turn   ·   Left Alt to retry"));
}
function Ct() {
  if (!(!C?.active || C.dead || C.paused || document.pointerLockElement)) {
    q("focus").hidden = !!C.walk, $t = !1;
    try {
      if (C.canvas.focus({ preventScroll: !0 }), !C.canvas.requestPointerLock) return ai();
      C.canvas.requestPointerLock()?.catch(ai);
    } catch {
      ai();
    }
  }
}
function Se(i, e, t) {
  Y !== i && (Mt = Y === "pause" || Y === "room" ? Y : ""), Y = i, ve.className = i, C?.active && !C.dead && (C.paused = !0, C.clearInput()), document.pointerLockElement && document.exitPointerLock(), Wi.hidden = !1, ve.innerHTML = `<div class="panelHead"><h2 id="modalName">${e}</h2>${V("close", Pe("close"), "tool", "Close")}</div>` + t, ve.scrollTop = 0, ve.querySelector("button")?.focus({ preventScroll: !0 });
}
function Yi() {
  Te?.close(), Te = void 0;
}
function Nt() {
  Yi(), Y = Mt = "", Wi.hidden = !0, ve.replaceChildren();
}
function Ze() {
  if (Y === "finished") {
    Zi();
    return;
  }
  Y === "options" && C?.resize(ke), Y === "pause" || !Mt ? (Nt(), C?.active && !C.dead && (C.paused = !1, Ct())) : Mt === "pause" ? li() : Mt === "room" && Xi();
}
function Zi() {
  C?.active && (C.stop(), q("game").hidden = !0, q("home").hidden = !1, q("dead").hidden = !0, document.pointerLockElement && document.exitPointerLock(), Ki()), Nt();
}
function Ar() {
  if (C?.active && C.walk) {
    const i = !!C.map?.water, e = [["Pohyb", "W A S D"], ["Rozhlížení", "Myš nebo šipky"], ["Zachytit kurzor", "Levý Alt"], ["Sprint", "Shift"], ["Skok", "Mezerník"], ["Přeskok a lezení", "W + mezerník"], ["Přítah na vysoké hrazdě", "Drž E"], ["Odskok z hrazdy", "Mezerník"], ["Střelba a míření", "Levé / pravé tlačítko"], ["Schovat nebo vytáhnout zbraň", "H"], ["Přebít", "R"], ["Výbava", "B nebo 1–9, 0"], ["Opětování palby botů", "F"], ["Přikrčení a skluz", "C nebo Ctrl"], ...i ? [["Potopit se", "C"], ["Vynořit se", "Mezerník"]] : [], [i ? "Vyhlídka u Hučáku" : "Zpět na start", "T"], ["Mapa a přesun", "M"], ["Pauza a výběr hřiště", "Esc"]];
    return Se("controls", "Ovládání", `<div class="bindings">${e.map(([t, s]) => `<div>${t}<kbd>${s}</kbd></div>`).join("")}</div>
      <p>U vysoké hrazdy drž E pro přítah a pusť pro návrat dolů. Když je kurzor vidět, kliknutím vystřelíš a tažením se rozhlížíš. U okraje se pohled otáčí dál.</p>`);
  }
  Se("controls", "Controls", `<div class="bindings">${Ro.map(([i, e]) => `<div>${i}<kbd>${e}</kbd></div>`).join("")}</div>
    <p>Hold W + Space against a wall to climb. Stay close to pull over the edge or tap Space again to kick away. Use the striped pads to launch.</p>
    <p>You can fire in midair. The circle shows shot spread. Aim to tighten it or land for full accuracy.</p>
    <p>Use C if Ctrl conflicts with a browser shortcut. Tap Ctrl while sprinting to slide. Tap it in the last 0.35 seconds of a fall to roll. Hold Ctrl to crouch. Turn around at spawn for the shooting range.</p>
    <p>Practice rings start a timed lap. In Parkour Challenge, land on each numbered platform in order. Press M for your map and T to return to the last checkpoint.</p>`);
}
function no() {
  const { w: i, h: e } = ji(ke, innerWidth, innerHeight, devicePixelRatio);
  q("pixels").textContent = i + " × " + e + " px", q("scale-out").textContent = ke.pixelScale + "%", Qe("graphics", ke);
}
function Pr() {
  Se("options", "Settings", `
    <div class="settingGrid"><div>
    ${[["volume", "Volume", 0, 100, 1], ["sensitivity", "Mouse sensitivity", 0.2, 3, 0.1], ["fov", "Field of view", 65, 105, 1]].map(([i, e, t, s, o]) => `<label class="slider">${e}<output id="${i}-out">${Me[i]}</output>
      <input type="range" min="${t}" max="${s}" step="${o}" data-slider="${i}" value="${Me[i]}"></label>`).join("")}
    <label class="toggle">Motion blur <input type="checkbox" id="blur" ${ke.blur ? "checked" : ""}></label>
    <label class="toggle">Show FPS <input type="checkbox" id="showFps" ${ke.fps ? "checked" : ""}></label>
    </div><div>
    <label>Graphics quality<select id="quality">${Tn.map((i, e) => `<option value="${e}" ${ke.quality === e ? "selected" : ""}>${i}</option>`).join("")}</select></label>
    <label>Resolution<select id="resolution">${An.map((i) => `<option value="${i}" ${ke.resolution === i ? "selected" : ""}>${i ? Math.round(i * innerWidth / innerHeight) + " × " + i : "Native"}</option>`).join("")}</select></label>
    <label class="slider">Pixel scale<output id="scale-out"></output><input type="range" min="50" max="150" step="5" id="scale" value="${ke.pixelScale}"></label>
    <label>Render size<output id="pixels"></output></label>
    <p>Cinematic adds high-resolution reflections, shadows and extra lighting. Lower pixel scale for more FPS.</p>
    </div></div>
    ${V("close", "Done", "solid")}`), no();
}
function ro(i) {
  qi = i, Ji?.wear(i);
  const e = et[i];
  q("suit-name").textContent = e.name, q("suit-info").textContent = i === Ue ? "Equipped" : Wt(i, Le(he)) ? "Save to equip" : "Unlock at level " + e.level, ve.querySelectorAll(".swatches button").forEach((t, s) => t.setAttribute("aria-pressed", String(s === i)));
}
function Rr() {
  Se("profileBox", "Runner profile", `
    <div class="profileBody"><div class="inspection"><div id="previewBody"></div>
      ${V("focus-suit", "Close-up", "detailBtn")}<small>Drag to rotate</small>
    </div><div><label>Local callsign<input type="text" maxlength="16" id="callsign" autocomplete="off"></label>
    <p>Level ${Le(he)} &nbsp; / &nbsp; ${he} eliminations &nbsp; / &nbsp; ${10 - he % 10} until next level</p>
    <div class="suit-head"><strong id="suit-name"></strong><small id="suit-info"></small></div>
    <div class="swatches">${et.map((i, e) => `<button data-action="wear-${e}" title="${i.name} · Level ${i.level}" aria-label="${i.name}" style="--cloth:${at(i.cloth)};--plate:${at(i.plate)};--trim:${at(i.tape)}">${Wt(e, Le(he)) ? "" : Pe("lock")}</button>`).join("")}</div>
    <p>Preview any suit. Save to wear an unlocked one. Callsign and gear are stored on this device.</p>
    ${V("save-name", "Save", "solid")}</div></div>`), Ji = dt ? cn(q("previewBody"), ye[Q], Ue) : void 0, ro(Ue), q("callsign").value = Me.name;
}
function ao(i) {
  if (!dt) return;
  const e = ve.querySelector(".previewArt"), t = document.createElement("button");
  t.className = "detailBtn", t.textContent = "Inspect 3D", t.onclick = () => Jo(ve, i), e.append(t);
}
let yt = -1;
function We() {
  Y !== "loadout" && (yt = -1);
  const i = ve.querySelector(".weapons")?.scrollTop ?? 0;
  if (C?.active && C.room && !C.dead) return;
  const e = ye[Q], t = _t(e), s = Le(he);
  Se("loadout", "Loadout", `
    <div class="choice groups">${["All", ...To].map((r, a) => V("family-" + a, r, yt === a - 1 ? "chosen" : "")).join("")}</div>
    <div class="armory">
      <div class="weapons">${me.map((r, a) => yt !== -1 && ii[a] !== yt ? "" : Et(a) ? V("gun-" + a, `<small>${String(a + 1).padStart(2, "0")} &nbsp; / &nbsp; ${r.type}</small><b>${r.name}</b>`, Q === a ? "chosen" : "") : `<button disabled><small>${r.type}</small><b>${r.name} · LV ${qe[a]}</b></button>`).join("")}</div>
      <div class="preview">
        <div class="previewArt"><small>${t.name} · ${t.burst > 1 ? t.burst + " round burst" : t.type}</small><img src="${dt ? Ni(e) : ""}" alt="${t.name}"><b>${t.mass.toFixed(2)} kg</b></div>
        <label class="skinRow">Skin<select id="finish">${oe.map((r, a) => Vt(be, a) ? `<option value="${a}" ${(e.skin ?? 0) === a ? "selected" : ""}>${r.name}${a ? " · " + zs(a) : ""}</option>` : "").join("")}</select></label>
        <div class="materialTitle"><label>Frame material</label><small>${Ai(ot(e))}</small></div>
        <div class="choice frames">${ht.map((r, a) => `<button data-action="frame-${a}" aria-pressed="${ot(e) === a}" class="${ot(e) === a ? "chosen" : ""}" style="--metal:${at(r.tint)}" title="${Ai(a)}"><i></i><span>${r.name}</span></button>`).join("")}</div>
        <label>Optic</label><div class="choice">${[1, 2, 5, 8].map((r) => r === 8 && s < 3 ? '<button data-preview="zoom-8" disabled>8× · LV 3</button>' : V("zoom-" + r, r + "×", e.scope === r ? "chosen" : "")).join("")}</div>
        <label>Attachment · Level ${s}</label>
        <div class="choice upgrades">${lt.map((r, a) => r.level > s ? `<button disabled data-preview="mod-${a}">${r.name} · LV ${r.level}</button>` : V("mod-" + a, r.name, (e.mod ?? 0) === a ? "chosen" : "")).join("")}</div>
        <p class="upgradeHint">${lt[e.mod ?? 0].description} ${10 - he % 10} eliminations until level ${s + 1}.</p>
      </div>
      <div class="stats"><div class="statList" aria-live="polite"></div>
      ${V("close", "Equipped " + Pe("arrow"), "solid")}</div>
    </div>`), ao(e), Io(ve, e);
  const o = ve.querySelector(".weapons");
  o.scrollTop = i;
  const n = o.querySelector(".chosen");
  n && yt === -1 && n.scrollIntoView({ block: "nearest" });
}
function Xi() {
  Yi(), Se("room", "Multiplayer", `
    <small class="roomLabel">Skyline &nbsp; / &nbsp; Create room</small>
    ${V("loadout", Pe("tune") + "Loadout &nbsp; / &nbsp; " + me[Q].name + Pe("arrow"), "row")}
    <div class="hostGames">
      ${V("create-dm", "<span>Deathmatch<small>2–4 · First to " + fi + "</small></span>" + Pe("arrow"), "solid")}
      ${V("create", "<span>Duel<small>1v1 · Unlimited</small></span>" + Pe("arrow"), "row")}
    </div>
    <label>Join with code<input id="code" placeholder="Room code" maxlength="11" spellcheck="false" autocomplete="off"></label>
    <div class="choice">${V("join", "Join room")}</div>
    <p id="response" role="status">Only share your room code with friends.</p>`);
}
function Ps(i) {
  if (i.match) {
    const e = i.match.player(i.id);
    return jt(e.slot) + " · " + i.match.players.length + "/4 connected";
  }
  return i.peer ? "Opponent connected · 2/2" : "Waiting for opponent · 1/2";
}
function Lr(i, e = !1) {
  if (Te) return;
  const t = q("code").value.trim().toUpperCase();
  if (!i && !Cr(t)) {
    q("response").textContent = "Use the full room code, including DM- for Deathmatch.";
    return;
  }
  if (!dt) return Ii();
  let s;
  try {
    s = new Er(i ? void 0 : t, e ? "deathmatch" : "duel");
  } catch {
    De("Online rooms need a secure browser context.");
    return;
  }
  Te = s, q("response").textContent = "Connecting…", q("code").disabled = !0, ve.querySelectorAll("button:not(.tool)").forEach((o) => o.disabled = !0), s.onPeerChange = () => {
    Y === "ready" && Te === s && (q("peerStatus").textContent = Ps(s));
  }, s.onError = (o) => {
    if (C?.active && C.room === s) {
      if (s.match?.winner) return;
      Zi();
    }
    Te === s && (Te = void 0, Xi()), De(o);
  }, s.onReady = () => {
    Te === s && (Te = void 0, Se("ready", i ? "Room created" : "Room joined", `<small class="roomLabel">${s.match ? "Deathmatch" : "Duel"} &nbsp; / &nbsp; Room code</small><div class="bigCode">${s.code}</div>
    ${s.match ? "<p>Everyone fights everyone. First to " + fi + " eliminations wins. Friends can join mid-match.</p>" : ""}
    <p id="peerStatus" role="status">${Ps(s)}</p>
    <div class="choice">${i ? V("copy-code", "Copy code") : ""}${V("enter", "Enter arena", "solid")}</div>`), Te = s);
  }, s.connect();
}
let ui = "levels", Ui = 1, Lt = 0;
function xt(i, e) {
  (Y !== "pass" || i !== "skins") && (Lt = 0), ui = i;
  const t = i === "weapons", s = t ? qe.map((f, b) => b).filter((f) => qe[f] > 1) : oe.map((f, b) => b).filter((f) => f > 0 && (i === "levels" ? !!oe[f].level : !!oe[f].price && (!Lt || oe[f].series === Lt)));
  Ui = e !== void 0 && s.includes(e) ? e : s[0];
  const o = Ui, n = (f) => t ? Lo(qe[f]) : oe[f].price, r = (f) => t ? Et(f) : Vt(be, f), a = (f) => t ? me[f].name : oe[f].name, c = t ? Q === o : ye[Q].skin === o, d = t ? ye[o] : { ...ye[Q], skin: o }, m = (f) => be.start + oe[f].level - 1, p = t ? qe[o] : m(o), h = n(o), g = r(o) ? c ? "Equipped" : "Equip " + (t ? "weapon" : "skin") : h ? "Unlock for " + h + " coins" : "Unlocks at level " + p, y = ve.querySelector(".rewards")?.scrollTop ?? 0;
  Se("pass", i === "levels" ? "Battle Pass" : "Shop", `
    <div class="passBar"><small>Free &nbsp; / &nbsp; Level ${Le(he)}</small><div class="meter"><div style="width:${he % 10 * 10}%"></div></div><small>${he % 10} / 10 elims</small><span class="balance">${be.coins} coins</span></div>
    <div class="choice groups">${["levels", "skins", "weapons"].map((f, b) => V("tab-" + f, ["Level rewards", "Skin shop", "Weapon shop"][b], f === i ? "chosen" : "")).join("")}</div>
    ${i === "skins" ? `<label class="series">Collection<select id="series">${So.map((f, b) => `<option value="${b}" ${b === Lt ? "selected" : ""}>${f}</option>`).join("")}</select><span>${s.filter(r).length} / ${s.length} owned</span></label>` : ""}
    <div class="catalog">
      <div class="rewards">${s.map((f) => V("reward-" + f, `<span>${t ? "LV " + qe[f] : oe[f].level ? "LV " + m(f) : '<i style="background:linear-gradient(120deg,' + at(oe[f].paint) + " 55%," + at(oe[f].trim) + ' 56%)"></i>'}</span>${t ? a(f) : `<div class="perk">${a(f)}<em>${Co(f)}</em></div>`}<small>${r(f) ? "Owned" : n(f) ? n(f) + " C" : "+" + os + " C"}</small>`, f === o ? "chosen" : "")).join("")}</div>
      <div class="showcase" style="--halo:${t ? "#67caff44" : at(oe[o].trim) + "52"}" data-series="${t ? 0 : oe[o].series ?? 0}">
        <div class="previewArt"><img src="${dt ? Ni(d) : ""}" alt="${t ? a(o) : a(o) + " · " + me[Q].name}"></div>
        <small>${t ? me[o].type + " · Level " + p : me[Q].name + (oe[o].series ? " · " + Eo[oe[o].series] : "") + (oe[o].triple ? " · Legendary" : "")}</small>
        <h3>${a(o)}</h3>
        <p>${t ? "Unlock at level " + p + " or spend coins for early access." : zs(o) + " · Available on all weapons."}</p>
        <button data-action="claim" class="solid" ${c || !r(o) && (!h || be.coins < h) ? "disabled" : ""}>${g}</button>
      </div>
    </div>
    <p>Earn ${js} coins per elimination and ${os} more per level. Five skins unlock at levels ${m(1)}–${m(5)}. Course rewards range from ${Math.min(...Ft)} to ${Math.max(...Ft)} coins.</p>`), ao(d), e !== void 0 && (ve.querySelector(".rewards").scrollTop = y);
}
function jr() {
  const i = ui === "weapons", e = Ui;
  if (i ? !Et(e) : !Vt(be, e)) {
    if (!Ao(be, i ? "gun" : "skin", e, qe)) return;
    gi();
  }
  i || (ye[Q].skin = e), Ye(i ? e : Q), xt(ui, e), De("Equipped · " + (i ? me[e].name : oe[e].name));
}
function Dr() {
  Se("courses", "Parkour Challenge", `
    <p>Land on every marked rooftop in order. Dodge bot fire or take the bots out. Your time starts when you move or fire.</p>
    <div class="tracks">${rt.map((i, e) => {
    const t = Bs(Ke, e), s = Ke[e];
    return `<button class="course" style="--course:${i.accent}" data-action="run-${e}" ${t ? "" : "disabled"}>
        ${jn(i)}
        <span class="trackInfo">
          <small>0${e + 1} &nbsp; / &nbsp; ${i.difficulty}</small>
          <b>${i.name}</b>
          <span>${i.checkpoints.length} gates &nbsp; · &nbsp; ${i.bots.length} bots &nbsp; · &nbsp; +${Ft[e]} C</span>
        </span>
        <span class="brief">${i.description}</span>
        <span class="go">${t ? (s ? "Best " + hi(s) : "Start") + Pe("arrow") : Pe("lock") + "Clear 0" + e}</span>
      </button>`;
  }).join("")}</div>
    <p>M &nbsp; Map &nbsp; · &nbsp; T &nbsp; Retry from checkpoint &nbsp; · &nbsp; Falls and retries add 2 seconds. Best times are saved on this device.</p>`);
}
function Br(i, e, t, s) {
  const o = rt.indexOf(i);
  be.coins += Ft[o], gi();
  const n = !Ke[o] || e < Ke[o];
  n && (Ke[o] = e, Qe("challengeTimes", Ke));
  const r = rt[o + 1];
  Se("finished", r ? "Level cleared" : "Challenge complete", `
    <small>${i.name} &nbsp; / &nbsp; ${n ? "New personal best" : "Best " + hi(Ke[o])}</small>
    <div class="resultTime">${hi(e)}</div>
    <span class="balance">+${Ft[o]} coins &nbsp; / &nbsp; ${be.coins} total</span>
    <p>${i.checkpoints.length} gates &nbsp; · &nbsp; ${s} eliminations &nbsp; · &nbsp; ${t} retries</p>
    ${r ? V("run-" + (o + 1), "Next &nbsp; / &nbsp; " + r.name + Pe("arrow"), "solid") : `<p>All ${rt.length} courses cleared.</p>`}
    ${V("run-" + o, "Run again", r ? "row" : "solid")}
    ${V("lobby", "Return to lobby", "row")}`);
}
function lo() {
  !C?.active || C.dead || C.run?.done || Se("mapPanel", C.walk ? "Mapa" : "Map", Dn(C.mapState) + V("close", C.walk ? "M &nbsp; / &nbsp; Zavřít mapu" : "M &nbsp; / &nbsp; Close map", "solid"));
}
function li() {
  !C?.active || C.dead || Se("pause", C.room?.match ? "Deathmatch" : C.room ? "Duel menu" : C.walk ? "Pauza" : "Paused", `
    ${C.room ? "<p>Room " + C.room.code + " &nbsp; / &nbsp; Match still live</p>" : ""}
    ${V("close", C.walk ? "Pokračovat" : "Resume", "solid")}
    ${V("map", Pe("map") + "<span>" + (C.walk ? "Mapa" : "Map") + "</span><kbd>M</kbd>", "row mapButton")}
    ${C.walk ? V("grounds", "Mapy hřišť" + Pe("arrow"), "row") : ""}
    ${C.run ? V("run-" + rt.indexOf(C.run.course), "Restart course", "row") : ""}
    ${C.room ? "" : V("loadout", C.walk ? "Výbava" : "Loadout", "row")}
    ${V("controls", C.walk ? "Ovládání" : "Controls", "row")}${V("settings", C.walk ? "Nastavení" : "Settings", "row")}${V("lobby", C.walk ? "Hlavní menu" : "Return to lobby", "row")}`);
}
function zr(i, e) {
  Nt(), document.pointerLockElement && document.exitPointerLock(), q("focus").hidden = !0, ri = e, q("dead").hidden = !1, q("dead").innerHTML = `<section class="death">
    <small>${i === "Fall" ? "Out of bounds / Fall" : "Spectating &nbsp; / &nbsp; " + i}</small>
    <h2>Respawn in <span id="timer">5</span></h2>
    <div class="choice">${V("switch", "Change weapon")}${V("lobby", "Return to lobby")}${e ? V("report", "Report player") : ""}</div>
    <div class="choice" id="quick"></div></section>`;
}
function Ii() {
  Se("error", "WebGL 2 required", "<p>Open the game in Chrome or Edge with hardware acceleration enabled, then reload.</p>");
}
function ti(i, e, t) {
  if (!dt) {
    i?.close(), Ii();
    return;
  }
  try {
    C ??= new Ln();
  } catch (s) {
    console.error(s), i?.close(), Ii();
    return;
  }
  Nt(), pi(), C.resize(ke), q("home").hidden = !0, q("game").hidden = !1, C.onDeath = zr, C.onElim = () => {
    he++, Qe("elims", he);
    const s = Le(he), o = Po(be, s);
    if (gi(), o) {
      const n = [...oe.filter((r) => r.level > 1 && r.level + be.start - 1 === s), ...me.filter((r, a) => qe[a] === s), ...lt.filter((r) => r.level === s)].map((r) => r.name);
      s === 3 && n.push("8× optic"), De("Level " + s + " · +" + o + " coins" + (n.length ? " · Unlocked " + n.join(" / ") : ""));
    }
  }, C.onSpawn = () => {
    q("dead").hidden = !0, Nt(), C.paused = !1, Ct();
  }, C.onMatchEnd = () => {
    const s = C.room, o = s.match, n = o.winner;
    q("dead").hidden = !0, Se("finished", n.id === s.id ? "Victory" : jt(n.slot) + " wins", `<small class="roomLabel">Deathmatch &nbsp; / &nbsp; First to ${fi}</small>
       ${Ds(o.players, s.id)}${V("lobby", "Return to lobby", "solid")}`);
  }, C.onFinish = Br, C.outfit = Ue, C.start(ye[Q], i, e, t), Ct();
}
function Gi() {
  q("quick").innerHTML = me.map((i, e) => Et(e) ? V("pick-" + e, i.name, Q === e ? "chosen" : "") : "").join("");
}
function co(i) {
  if (Ws(so()), Ae("click"), i.startsWith("wear-")) return ro(Number(i.slice(5)));
  if (i === "focus-suit") {
    ve.querySelector(".detailBtn").textContent = Ji?.focus() ? "Full body" : "Close-up";
    return;
  }
  if (i.startsWith("tab-")) return xt(i.slice(4));
  if (i.startsWith("reward-")) return xt(ui, +i.slice(7));
  if (i === "claim") return jr();
  if (i === "shop") return xt("skins");
  if (i === "pass") return xt("levels");
  if (i.startsWith("ground-")) {
    const e = _o(i.slice(7));
    e && ti(void 0, void 0, e);
    return;
  }
  if (i.startsWith("visit-") && C?.walk) {
    C.visit(Number(i.slice(6))), Mt = "", Ze();
    return;
  }
  if (i.startsWith("run-")) {
    const e = Number(i.slice(4));
    Bs(Ke, e) && ti(void 0, rt[e]);
    return;
  }
  if (i.startsWith("family-")) {
    yt = Number(i.slice(7)) - 1, We();
    return;
  }
  if (i.startsWith("gun-")) {
    Ye(+i.slice(4)), We();
    return;
  }
  if (i.startsWith("pick-")) {
    Ye(+i.slice(5)), Gi();
    return;
  }
  if (i.startsWith("mod-")) {
    const e = +i.slice(4);
    lt[e]?.level <= Le(he) && (ye[Q].mod = e, Ye(Q), We());
    return;
  }
  if (i.startsWith("zoom-")) {
    if (+i.slice(5) == 8 && Le(he) < 3) return;
    ye[Q].scope = +i.slice(5), Ye(Q), We();
    return;
  }
  if (i.startsWith("frame-")) {
    const e = Number(i.slice(6));
    if (!Number.isInteger(e) || !ht[e]) return;
    ye[Q].material = e, ye[Q].carbon = e === 1, Ye(Q), We();
    return;
  }
  if (i.startsWith("reason-") && ri && C?.room) {
    Mr(C.room.id, ri, Cs[+i.slice(7)]).then(De), q("quick").textContent = "", ri = "", document.querySelector('[data-action="report"]').disabled = !0;
    return;
  }
  switch (i) {
    case "challenge":
      Dr();
      break;
    case "map":
      lo();
      break;
    case "grounds":
      Se("grounds", "Skutečná parkourová hřiště", Do(Fo));
      break;
    case "practice":
      ti();
      break;
    case "room":
      Xi();
      break;
    case "join":
    case "create":
    case "create-dm":
      Lr(i !== "join", i === "create-dm");
      break;
    case "copy-code":
      if (Y === "ready" && Te?.host) {
        const e = Te.code;
        navigator.clipboard?.writeText ? navigator.clipboard.writeText(e).then(() => De("Room code copied"), () => De("Select the room code and copy it manually")) : De("Select the room code and copy it manually");
      }
      break;
    case "enter": {
      const e = Te;
      Te = void 0, e && ti(e);
      break;
    }
    case "loadout":
      We();
      break;
    case "profile":
      Rr();
      break;
    case "save-name":
      Wt(qi, Le(he)) ? (Ue = qi, Qe("outfit", Ue)) : De("Suit locked · Keeping " + et[Ue].name), Me.name = q("callsign").value.trim() || "Runner_01", pi(), Ze();
      break;
    case "settings":
      Pr();
      break;
    case "audio":
      Me.mute = !Me.mute, pi();
      break;
    case "full":
      (document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen()).catch(() => De("Fullscreen unavailable"));
      break;
    case "controls":
      Ar();
      break;
    case "close":
      Ze();
      break;
    case "lobby":
      Zi();
      break;
    case "switch":
      Gi();
      break;
    case "report":
      q("quick").innerHTML = Cs.map((e, t) => V("reason-" + t, e)).join("");
      break;
    case "focus":
      Ct();
      break;
  }
}
document.addEventListener("click", (i) => {
  const e = i.target, t = e.closest("button[data-action]");
  t && !t.disabled ? co(t.dataset.action) : e === Wi && Ze();
});
const $r = matchMedia("(prefers-reduced-motion: reduce)");
document.addEventListener("pointermove", (i) => {
  if ($r.matches || i.pointerType === "touch" || !(i.target instanceof Element)) return;
  const e = i.target.closest(".mode:not(:disabled),.kitCard,.solid:not(:disabled),.course:not(:disabled),.swatches button,.rewards button,.weapons button");
  if (!e) return;
  const t = e.getBoundingClientRect(), s = (i.clientX - t.left) / t.width, o = (i.clientY - t.top) / t.height;
  e.style.setProperty("--px", s * 100 + "%"), e.style.setProperty("--py", o * 100 + "%"), e.style.setProperty("--tilt", (s - 0.5) * -3 + "deg"), e.style.setProperty("--pitch", (o - 0.5) * 5 + "deg");
}), document.addEventListener("input", (i) => {
  const e = i.target;
  if (e.id === "series" && Y === "pass") return Lt = Number(e.value), xt("skins");
  if (e.id === "finish" && Y === "loadout" && Vt(be, +e.value)) {
    ye[Q].skin = +e.value, Ye(Q), We();
    return;
  }
  Y === "options" && (e.id === "quality" && (ke.quality = +e.value), e.id === "resolution" && (ke.resolution = +e.value), e.id === "scale" && (ke.pixelScale = +e.value), e.id === "blur" && (ke.blur = e.checked), e.id === "showFps" && (ke.fps = e.checked), no());
  const t = e.dataset.slider;
  t && (Me[t] = +e.value, t === "volume" && (Me.mute = !1), q(t + "-out").textContent = e.value, pi());
}), document.addEventListener("pointerlockchange", () => {
  const i = !!document.pointerLockElement;
  C?.drag.reset(), $t = !1, q("focus").hidden = i || !!C?.dead || !!C?.walk, !i && !Y && li();
}), document.addEventListener("pointerlockerror", ai), document.addEventListener("contextmenu", (i) => {
  C?.active && i.preventDefault();
}), document.addEventListener("mousemove", (i) => {
  C?.active && !C.paused && !C.dead && (document.pointerLockElement || $t && !C.walk) && C.look(i.movementX, i.movementY);
}), document.addEventListener("mousedown", (i) => {
  !C?.active || C.dead || Y || C.walk && !document.pointerLockElement && i.button === 0 || (document.pointerLockElement || $t ? C.button(i.button, !0) : i.target === C.canvas && Ct());
}), document.addEventListener("mouseup", (i) => C?.button(i.button, !1)), document.addEventListener("keyup", (i) => {
  C?.active && i.code === "AltLeft" && i.preventDefault(), C?.keys.delete(i.code);
}), document.addEventListener("keydown", (i) => {
  if (!ve.querySelector("dialog[open]")) {
    if (C?.active && !C.dead && i.code === "AltLeft" && (!Y || Y === "pause")) {
      i.preventDefault(), i.repeat || (Y === "pause" ? Ze() : Ct());
      return;
    }
    if (C?.active && !Y && (i.code.startsWith("Control") || i.ctrlKey && /^(Key[WASDRFBTM]|Digit[0-9]|Space)$/.test(i.code)) && i.preventDefault(), !i.repeat) {
      if (i.code === "KeyM" && C?.active && !C.dead && (!Y || Y === "mapPanel" || Y === "pause")) {
        i.preventDefault(), Y === "mapPanel" ? Ze() : lo();
        return;
      }
      if (i.code === "Escape") {
        Y ? Ze() : document.pointerLockElement || li();
        return;
      }
      if (Y) {
        if (i.code === "Tab") {
          const e = [...ve.querySelectorAll("button:not(:disabled),input,select")], t = e.indexOf(document.activeElement);
          !i.shiftKey && t === e.length - 1 && (i.preventDefault(), e[0]?.focus()), i.shiftKey && t === 0 && (i.preventDefault(), e.at(-1)?.focus());
        }
        i.code === "Enter" && i.target.id === "code" && co("join"), i.code === "KeyB" && Y === "loadout" && Ze();
        return;
      }
      if (C?.active) {
        if (i.code === "Space" && i.preventDefault(), /^Digit[0-9]$/.test(i.code) && (!C.room || C.dead)) {
          Ye((+i.code.slice(-1) + 9) % 10), C.dead && Gi();
          return;
        }
        C.dead || (i.code === "KeyB" && !C.room ? We() : C.key(i.code));
      }
    }
  }
}), window.addEventListener("blur", () => {
  C?.clearInput(), !Y && !C?.room && li();
}), window.addEventListener("pagehide", () => {
  Yi(), C?.room?.close();
}), Ki(), oo();
