import { i as ks, j as Q, k as nr, b as N, l as fe, m as Co, o as Ri, q as ar, u as we, w as fi, x as Ms, y as oo, z as ki, A as Es, D as Fo, E as _e, F as so, G as yt, H as Et, I as Ct, s as ni, J as Xe, K as tt, L as wt, N as at, O as et, P as Ut, Q as xt, R as Mi, n as ro, h as qo, M as _o, S as Io, t as lr, T as cr, U as Go, V as hr, W as Oo, X as dr, Y as ur, Z as Qt, _ as Ss, $ as Vi, f as pr, a0 as ei, a1 as Cs, a2 as Fi, a3 as mr, a4 as fr, a5 as Ts, a6 as vr, a7 as kt, a8 as gr, a9 as br, aa as Vt, ab as yr, ac as Ds, ad as qi, ae as wr, af as Uo, ag as Ps, ah as xr, ai as no, aj as kr, ak as Mr, al as Pt, am as Ni, an as Vo, ao as lt, ap as ao, aq as Er, ar as Sr, as as Cr, at as $s, au as Tr, av as Dr } from "./-aZH3Qiq.js";
import * as c from "three";
import { OrbitControls as Pr } from "three/addons/controls/OrbitControls.js";
import { RoundedBoxGeometry as Ft } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { mergeGeometries as ct } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { p as $r, g as zr } from "./C_LD2Gx8.js";
import { s as Ar, p as Lr, a as Br, f as jr, m as Rr } from "./Cdrrp1Dh.js";
const Fr = ['<path d="M4 4h16v16H4zm24 0h16v16H28zM4 28h16v16H4zm24 0h16v16H28z"/>', '<circle cx="24" cy="24" r="10"/><path d="M24 2v8m0 28v8M2 24h8m28 0h8M8 8l6 6m20 20 6 6M8 40l6-6m20-20 6-6"/>', '<path d="M6 9v9q0 12 18 12t18-12V9M24 4v40M3 14l3-6 4 6m10-4 4-7 4 7m10 4 4-6 3 6M17 37l7 6 7-6"/>', '<path d="m24 3 4 16 15 5-15 4-4 17-4-17-15-4 15-5z"/><circle cx="24" cy="24" r="15"/>', '<path stroke-width="5" d="m5 10 13 14L5 38m12-28 13 14-13 14m12-28 13 14-13 14"/>', '<path d="M24 41Q5 26 24 4q19 22 0 37Zm0 0Q5 42 3 15q12 4 12 10m9 16q19 1 21-26-12 4-12 10"/>', '<path d="M24 2v44M5 13l38 22M5 35l38-22M17 6l7 7 7-7M17 42l7-7 7 7M7 21l8-2-2-8m28 16-8 2 2 8M7 27l8 2-2 8m28-16-8-2 2-8"/>', '<path d="M3 24h8l5-16 7 32 7-28 6 24 4-12h5"/>', '<path d="m3 38 14-25 5 10L32 6l14 32zM12 23l7-2 3 4m3-7 5 2 5-5"/>', '<path d="m8 14 17-9 13 6 6 15-9 13-21 4L4 29Zm7 4 9-6 10 5 3 11-9 8-11-3-7-8zm4 5 6-4 5 5-4 6-6-2z"/>', '<circle cx="24" cy="24" r="20"/><path d="m16 6 4 14 10 6-5 5 5 11M20 20l-7 8-9 1m26-3 5-11h7"/>', '<path d="M4 27a20 20 0 0 1 40 0ZM6 32h36M11 37h26M16 42h16M8 16h32M6 22h36"/>', '<circle cx="24" cy="24" r="14"/><ellipse cx="24" cy="24" rx="24" ry="6" transform="rotate(-32 24 24)"/><path d="M7 4v8M3 8h8"/>', '<path d="m24 3 18 10v22L24 45 6 35V13Zm0 42V24L6 13m18 11 18-11m-26 5 17-10"/>', '<path stroke-width="3" d="m27 3-18 25h13l-3 17 20-26H26z"/>', '<path d="M2 29Q22 25 25 5q12 16-5 25 15 4 21-9M4 37q6 5 13 0t14 0 13 0"/>', '<path d="M24 3 2 42h44ZM24 3v26m-22 13 22-13 22 13M12 24h24"/>'], Hi = (i) => "#" + i.toString(16).padStart(6, "0");
function lo(i) {
  return `<svg viewBox="0 0 48 48" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round">${Fr[i]}</svg>`;
}
const qt = ks.map((i, e) => {
  const t = Q.map((n, a) => a).filter((n) => Q[n].price && (!e || Q[n].series === e)), o = Q[t[t.length - 1]], s = e ? t.map((n) => `<i style="--swatch:${Hi(Q[n].trim)}"></i>`).join("") : "", r = "--glow:" + Hi(e ? o.trim : 12582708) + ";--base:" + Hi(e ? o.paint : 596003);
  return { name: i, items: t, swatches: s, style: r, legend: o.name, summary: nr[e].split(" — ")[1] ?? "" };
});
function qr(i) {
  return `<div class="galleryHeader"><div><h3>Collections</h3><span>5 skins per set · Pick a skin to see its exact bonus</span></div>${N("collection-0", "All skins · " + qt[0].items.length + fe("arrow"), "row")}</div>
    <div class="collectionGrid">${qt.map(({ name: e, items: t, style: o, swatches: s, legend: r, summary: n }, a) => a ? `<button style="${o}" data-action="collection-${a}" title="${e} · ${n}" aria-label="${e} · ${n}">
        <div class="seal">${lo(a)}</div><div class="identity"><small>${String(a).padStart(2, "0")} &nbsp; / &nbsp; ${t.filter(i).length} of ${t.length}</small><b>${e}</b>
        <span>${n.split(" · ")[0]}</span><em>${n.split(" · ")[1]}</em><em>${r} + Triple jump</em></div><div class="chips">${s}</div>
      </button>` : "").join("")}</div>`;
}
function _r(i, e) {
  const t = qt[i];
  return `<div class="setHeader" style="${t.style}">
    ${N("collections", lo(0) + "Collections", "row")}
    <div class="setTitle">${i ? lo(i) : ""}<div><b>${t.name} <small>${t.items.filter(e).length} / ${t.items.length} owned</small></b><span>${t.summary}</span></div></div>
    <div class="changeSet">${N("collection-" + (i - 1 + qt.length) % qt.length, fe("arrow"), "row", "Previous collection")}${N("collection-" + (i + 1) % qt.length, fe("arrow"), "row", "Next collection")}</div>
  </div>`;
}
function Ir(i, e) {
  const t = Co(i, Ri(i.gun)), o = _e(e) < ki;
  return `<div class="opticTools">
    ${N("reticle", (t ? Ms(t) : fe("practice")) + "Crosshair <em>" + (t ? oo[t.shape] : "Iron") + "</em>" + fe("edit"), "row")}
    <button class="row${i.laser ? " lit" : ""}" data-action="laser" ${o ? 'disabled title="' + ((ki - 1) * 10 - e) + ' eliminations to unlock"' : 'aria-pressed="' + !!i.laser + '"'}>${o ? fe("lock") : "<i></i>"}Laser <em>${o ? "LV " + ki : i.laser ? "ON" : "OFF"}</em></button>
  </div>`;
}
function Gr(i, e, t) {
  const o = document.createElement("dialog"), s = { ...Co(e, Ri(e.gun)) ?? { ...ar, shape: 1 } }, r = ["shape", "ink", "size"], n = (h, d) => `<div class="choice ${h}Keys">${d.map((p, u) => `<button data-key="${h}" data-index="${u}" aria-label="${p}" title="${p}">${h === "ink" ? '<i style="background:' + fi[u][1] + '"></i>' : (h === "shape" ? Ms({ ...s, shape: u }) : "") + p}</button>`).join("")}</div>`;
  o.className = "sightLab", o.setAttribute("aria-label", "Crosshair"), o.innerHTML = `<div class="panelHead"><div><small>${we[e.gun].name} &nbsp; / &nbsp; ${e.scope}× optic</small><h2>Crosshair</h2></div>
    <button class="tool" aria-label="Cancel">${fe("close")}</button></div>
    <div class="sightWorkspace">
      <div class="scopeTest"><div class="sightWindow"><svg viewBox="-200 -200 400 400" aria-hidden="true"></svg></div>
        <small aria-live="polite"></small></div>
      <div class="sightSetup"><label>Shape</label>${n("shape", oo)}
        <label>Color</label>${n("ink", fi.map((h) => h[0]))}
        <label>Size</label>${n("size", Fo)}
        <div class="sightActions"><button class="row">Reset</button><button class="solid">Apply · ${e.scope}×</button></div>
      </div>
    </div>`;
  const a = () => {
    o.querySelector(".sightWindow svg").innerHTML = Es(s, e.scope === 1), o.querySelector(".scopeTest small").textContent = oo[s.shape] + "  /  " + fi[s.ink][0] + "  /  " + Fo[s.size];
    for (const h of r) o.querySelectorAll('[data-key="' + h + '"]').forEach((d, p) => {
      const u = s[h] === p;
      d.classList.toggle("chosen", u), d.setAttribute("aria-pressed", String(u)), h === "shape" && d.querySelector("g").setAttribute("color", fi[s.ink][1]);
    });
  };
  o.querySelectorAll("[data-key]").forEach((h) => {
    h.onclick = () => {
      s[h.dataset.key] = Number(h.dataset.index), a();
    };
  });
  const l = (h) => {
    const d = { ...e.sights };
    h ? delete d[e.scope] : d[e.scope] = s, e.sights = d, o.close(), t();
  };
  o.querySelector(".tool").onclick = () => o.close(), o.querySelector(".row").onclick = () => l(!0), o.querySelector(".solid").onclick = () => l(!1), o.onclose = () => o.remove(), i.append(o), a(), o.showModal();
}
function Or(i, e) {
  const [t, o] = e.split("-"), s = Number(o);
  return Number.isInteger(s) ? t === "frame" && Ct[s] ? { ...i, material: s, carbon: s === 1 } : t === "zoom" && [1, 2, 5, 8].includes(s) ? { ...i, scope: s } : t === "mod" && Et[s] ? { ...i, mod: s } : i : i;
}
function Ur(i, e, t = 0) {
  const o = ni(i, t), s = ni(e, t);
  return [o.pellets > 1 ? ["pellets", "Pellets × damage", " × " + o.damage, 12] : ["damage", "Damage", "", 100], ["rpm", "Rate of fire", " rpm", 1200], ["sprint", "Sprint", " m/s", 11.2], ["height", "Jump height", " m", 3.5], ["endurance", "Sprint time", " s", 10.4], ["climb", "Climb", " m/s", 7], ["reach", "Climb limit", " m", 9], ["safe", "Safe drop", " m", 11.5], ["kick", "Recoil", "", 3.3, !0], ["ammo", "Magazine", "", 112], ["reload", "Reload", " s", 4.2, !0], ["mass", "Weight", " kg", 8.5, !0]].map(([r, n, a, l, h]) => {
    const d = Number(o[r]), p = Number(s[r]), u = d !== p && d.toFixed(2) === p.toFixed(2) ? 3 : 2, g = (p - d) * (h ? -1 : 1);
    return { key: r, label: n, unit: a, old: +d.toFixed(u), value: +p.toFixed(u), rating: Math.abs(g) < 1e-6 ? "same" : g > 0 ? "better" : "worse", percent: Math.min(100, p / l * 100), origin: Math.min(100, d / l * 100) };
  });
}
function Vr(i, e, t = 0) {
  const o = i.querySelector(".statList"), s = i.querySelector(".materialTitle small"), r = i.querySelector(".previewArt b"), n = i.querySelector(".upgradeHint"), a = n.textContent, l = (h) => {
    const d = Or(e, h);
    s.textContent = so(yt(d)), n.textContent = h.startsWith("mod-") ? Et[d.mod ?? 0].description : a;
    const p = Ur(e, d, t), u = p.find((g) => g.key === "mass");
    r.textContent = u.value.toFixed(2) + " kg", r.dataset.change = u.rating, o.innerHTML = p.map((g) => {
      const f = g.rating !== "same", v = f ? `<del>${g.old}</del> <b>${g.value > g.old ? "↑" : "↓"}</b> ` : "";
      return `<div class="statLine" data-change="${g.rating}"><label>${g.label}</label><span>${v}${g.value}${g.unit}</span>
     <div class="meter"><div style="width:${g.percent}%"></div>${f ? `<i style="left:${g.origin}%"></i>` : ""}</div></div>`;
    }).join("");
  };
  l("");
  for (const h of i.querySelectorAll(".preview .choice button")) {
    const d = h.dataset.action ?? h.dataset.preview ?? "", p = () => l(d), u = () => l("");
    h.addEventListener("pointerenter", p), h.addEventListener("focus", p), h.addEventListener("pointerleave", u), h.addEventListener("blur", u);
  }
}
const vi = [{ title: "První kroky", icon: "keys", tip: "Začni v Practice. Žluté brány tě provedou arénou Skyline. Na opačné straně najdeš terče.", rows: [["W A S D", "Pohyb. Myší nebo šipkami otáčíš pohled."], ["Levý Alt", "Zamkne kurzor do hry. Esc otevře pauzu."], ["Shift", "Sprintuj, dokud máš výdrž. Chůzí ji obnovíš."], ["G", "Schovej dlouhou zbraň na záda nebo pistoli k opasku. Dalším G ji vytáhneš."]] }, { title: "Skok a lezení", icon: "challenge", tip: "Zkus se rozběhnout proti zdi. Při lezení uvidíš, kolik metrů ti zbývá. Lehká výbava ti usnadní výstup.", rows: [["Mezerník", "Skoč. Ve vzduchu stiskni znovu pro dvojskok. Některé skiny přidají třetí skok."], ["W + mezerník", "Drž obě klávesy proti zdi. Nízkou překážku přeskočíš, po vysoké vylezeš."], ["Drž dál", "U horní hrany se automaticky přitáhneš, pokud máš nad sebou místo."], ["Pusť a stiskni", "Během lezení znovu stiskni mezerník pro odskok od stěny."]] }, { title: "Dopad a překážky", icon: "bolt", tip: "Pruhované trampolíny tě vystřelí vysoko. Ve vzduchu si nasměruj dopad na další plošinu.", rows: [["Ctrl / C", "Drž pro přikrčení. Stiskni při sprintu pro skluz."], ["Před dopadem", "Stiskni Ctrl v posledních 0,35 sekundy pádu. Kotoul sníží poškození."], ["E", "Na venkovním hřišti podrž E u vysoké hrazdy. Pusť pro spuštění dolů nebo odskoč mezerníkem."], ["Ve vodě", "Plav pomocí WASD, ponoř se klávesou C a vynoř se mezerníkem."]] }, { title: "Výbava a trénink", icon: "loadout", tip: "V Loadoutu najeď na úpravu. Zelená ukazuje zlepšení, červená zhoršení. Těžší zbraň tě zpomalí a sníží bezpečnou výšku pádu.", rows: [["Myš", "Levým tlačítkem střílíš, pravým míříš. Ve vzduchu je rozptyl větší. R přebíjí."], ["B / čísla", "V sólové hře otevři výbavu nebo přepínej zbraně klávesami 1–9 a 0."], ["Loadout", "Vyber materiál, úpravu, optiku a kříž. Větší přiblížení přidá hmotnost. Laser se odemkne na úrovni 50."], ["F", "Zapni palbu botů v tréninku. Po vyřazení zůstanou mimo hru. Dalším F je obnovíš."]] }, { title: "Výzvy a odměny", icon: "shield", tip: "Za každou eliminaci dostaneš 5 coinů. Deset eliminací znamená další úroveň a 50 coinů navíc.", rows: [["Challenge", "Přistávej na očíslovaných plošinách v pořadí. Za dokončení bez eliminace získáš o polovinu víc coinů."], ["M / T", "M otevře mapu. T tě vrátí na start nebo poslední checkpoint. V Challenge stojí opakování 2 sekundy."], ["Battle Pass", "Skiny a bonusy 200 coinů se odemykají automaticky. V Shopu u každé kolekce uvidíš její výhody."], ["Custom Avatar", "Klikni na postavu. Změníš jméno a oblek nebo koupíš ochranu proti střelbě. Pád brnění neztlumí."]] }, { title: "Kam dál", icon: "map", tip: "Tutoriál najdeš znovu v Controls. V nastavení můžeš upravit zvuk, citlivost, zorné pole, rozlišení i detaily obrazu.", rows: [["Parkour Maps", "Prozkoumej venkovní hřiště. Na mapě M se můžeš přesunout na vybrané místo."], ["Mod IO", "Vyber díl a klikni do mřížky. Uprav výšku, otáčej klávesou R a vyzkoušej Play test. Mapy se ukládají jen v tomto prohlížeči."], ["Multiplayer", "Vytvoř místnost a sdílej kód nebo se připoj kódem kamaráda. Výbavu vyber před startem."], ["Po vyřazení", "V souboji můžeš při sledování soupeře změnit zbraň, vrátit se do lobby nebo nahlásit problém."]] }];
function Nr(i, e) {
  const t = vi[i], o = i === vi.length - 1;
  return e ? `<div class="guideAsk"><h3>Opravdu chceš přeskočit tutoriál?</h3>
 <p>Můžeš si ho kdykoliv znovu pustit přes Controls v hlavní nabídce.</p>
 ${N("keep-guide", "Pokračovat v tutoriálu", "solid")}${N("end-guide", "Ano, přeskočit", "row")}</div>` : `<div class="guideProgress">${vi.map((s, r) => N("guide-" + r, "", r <= i ? "active" : "", s.title)).join("")}</div>
 <div class="guideHero">${fe(t.icon)}<div><small>Tutoriál &nbsp; / &nbsp; 0${i + 1} z 0${vi.length}</small><h3>${t.title}</h3></div></div>
 <div class="guideKeys">${t.rows.map(([s, r]) => `<div><kbd>${s}</kbd><span>${r}</span></div>`).join("")}</div>
 <p>${t.tip}</p><div class="guideButtons">
 ${N("skip-guide", "Skip tutorial", "skipGuide")}${i ? N("guide-" + (i - 1), "Zpět", "row") : ""}${N(o ? "end-guide" : "guide-" + (i + 1), (o ? "Do lobby" : "Další") + fe("arrow"), "solid")}</div>`;
}
const He = { start: ["Start", 7, 7, 2, 5439423], finish: ["Finish", 7, 7, 3, 14942016], gate: ["Checkpoint", 5, 5, 3, 3794687], pad: ["Launch pad", 8, 8, 3, 16756040], deck: ["Platform", 5, 5, 2, 7837884], bridge: ["Bridge", 3, 10, 3, 10534363], wall: ["Climb wall", 7, 1, 6, 16746597], hurdle: ["Vault rail", 5, 1, 1, 16435026], steps: ["Staircase", 5, 8, 3, 9282047], tower: ["High-rise", 8, 8, 9, 12821499], arch: ["Sky arch", 8, 4, 6, 15763376], depot: ["Hangar", 10, 8, 6, 8837819] }, co = 96;
function ai(i) {
  return i.replace(/[^\p{L}\p{M}\p{N} _.-]/gu, "").trim().slice(0, 32) || "New district";
}
function li(i) {
  const e = (l, h, d) => Math.max(h, Math.min(d, Math.round(l * 2) / 2)), t = ["start", "finish", "gate", "pad", "arch", "depot"].includes(i.kind), o = i.kind === "pad" ? 8 : t ? 4 : 1, s = e(i.w, o, 18), r = e(i.d, o, 18), n = e(i.x, -Math.floor(31 - s / 2), Math.floor(31 - s / 2)), a = e(i.z, -Math.floor(31 - r / 2), Math.floor(31 - r / 2));
  return { kind: i.kind, x: n, z: a, w: s, d: r, top: e(i.top, i.kind === "arch" || i.kind === "depot" ? 4 : 0.5, 26), turn: Math.round(i.turn) & 3 };
}
function Ve(i, e = 0, t = 0, o = He[i][3]) {
  const [, s, r] = He[i];
  return li({ kind: i, x: e, z: t, w: s, d: r, top: o, turn: 0 });
}
function ho(i = "Rooftop Relay", e = !1) {
  return { name: ai(i), parts: e ? [Ve("start", 0, 10), Ve("finish", 0, -10)] : [Ve("start", -6, 16), Ve("deck", -6, 9, 2.5), Ve("gate", -6, 2, 4), Ve("pad", -6, -6, 4), Ve("tower", -6, -16, 10), Ve("gate", 4, -16, 10), Ve("bridge", 10, -10, 10), Ve("finish", 10, -1, 10)] };
}
function Hr(i) {
  return !!i && typeof i.name == "string" && Array.isArray(i.parts) && i.parts.length <= co && i.parts.every((e) => e && Object.hasOwn(He, e.kind) && [e.x, e.z, e.top, e.w, e.d, e.turn].every(Number.isFinite)) && ["start", "finish"].every((e) => i.parts.filter((t) => t.kind === e).length === 1);
}
function Pi(i) {
  return [i.find((e) => e.kind === "start"), ...i.filter((e) => e.kind === "gate" || e.kind === "pad"), i.find((e) => e.kind === "finish")];
}
function uo(i) {
  const { x: e, z: t, top: o, w: s, d: r, turn: n, kind: a } = i, l = n % 2 === 1, h = n >= 2 ? -1 : 1, d = l ? r : s, p = l ? s : r;
  function u(g, f, v, y, b, k = -3) {
    return { x: e + h * (l ? -f : g), z: t + h * (l ? g : f), w: l ? y : v, d: l ? v : y, top: b, bottom: k };
  }
  if (a === "steps") return Array.from({ length: 6 }, (g, f) => ({ ...u(0, p * (0.5 - (f + 0.5) / 6), d, p / 6, o - (6 - f - 1) * Math.min(0.5, o / 6)), stair: !0 }));
  if (a === "arch" || a === "depot") {
    const g = [u(0, 0, d, p, o, o - 0.6)];
    for (const f of [-1, 1]) g.push(u(f * (d / 2 - 0.5), 0, 1, p, o - 0.6));
    return a === "depot" && (g.push(u(0, -p / 2 + 0.5, d - 2, 1, o - 0.6)), g.push(u(0, 0, d - 2, p - 2, o - 3.8, o - 4.3))), g;
  }
  return [u(0, 0, d, p, o, a === "bridge" || a === "deck" || a === "hurdle" ? o - (a === "hurdle" ? 1 : 0.6) : -3)];
}
function Wr(i) {
  const e = Pi(i.parts), t = e.map((n) => uo(n)[0]), o = [...t, ...i.parts.filter((n) => !e.includes(n)).flatMap(uo)], s = e.flatMap((n, a) => n.kind === "pad" ? [a] : []), r = s.map((n) => {
    const a = e[n], l = e[n + 1], h = Math.atan2(l.x - a.x, l.z - a.z), d = Math.sin(h), p = Math.cos(h), u = 2.2 / Math.max(Math.abs(d), Math.abs(p));
    return { x: a.x + u * d, z: a.z + u * p, y: a.top };
  });
  return { name: ai(i.name), difficulty: "Local", accent: "#55e9fa", description: "Mod IO", platforms: t, checkpoints: t.slice(1), blocks: o, launches: s, pads: r, bots: [] };
}
function Xr(i) {
  for (const [e, t] of i.platforms.entries()) if (i.blocks.some((o) => o !== t && o.bottom < t.top + 1.8 && o.top > t.top - 1e-3 && Math.abs(o.x - t.x) < o.w / 2 + 0.32 && Math.abs(o.z - t.z) < o.d / 2 + 0.32)) return (e === 0 ? "Start" : e === i.checkpoints.length ? "Finish" : "Gate " + e) + " is blocked. Move the overlapping piece.";
  return "";
}
function Kr(i, e, t) {
  const o = new c.WebGLRenderer({ antialias: !0 }), s = o.domElement;
  s.setAttribute("aria-label", "3D map editor");
  const r = document.createElement("div");
  r.className = "routeLabels", i.append(s, r);
  const n = new c.PerspectiveCamera(43, 1, 0.1, 240), a = new c.Scene(), l = new c.Group(), h = new c.Group();
  a.background = new c.Color(726561);
  const d = new c.GridHelper(64, 64, 5473187, 2177099), p = new c.GridHelper(64, 16, 5867432, 3231077);
  d.position.y = -0.04;
  const u = new c.DirectionalLight(16776172, 2.1);
  u.position.set(-16, 37, 9), a.add(d, p, l, h, u, new c.HemisphereLight(13692415, 4811418, 2.1));
  const g = new Pr(n, s);
  g.maxPolarAngle = Math.PI * 0.482, g.minDistance = 5, g.maxDistance = 108, g.screenSpacePanning = !1;
  const f = new c.BoxGeometry(), v = new c.EdgesGeometry(f), y = /* @__PURE__ */ new Map(), b = new c.LineBasicMaterial({ color: 14810952 }), k = new c.LineBasicMaterial({ color: 12774655, transparent: !0, opacity: 0.38 }), $ = new c.MeshBasicMaterial({ color: 13631266, transparent: !0, opacity: 0.42, depthWrite: !1 }), z = new c.LineDashedMaterial({ color: 9894655, dashSize: 0.66, gapSize: 0.42 });
  let M = [], S, C = [], D, T;
  function L() {
    o.render(a, n), M.forEach((U, ce) => {
      const G = new c.Vector3(U.x, U.top + 0.38, U.z).project(n), q = C[ce];
      q.hidden = G.z > 1 || G.z < -1, q.style.left = 50 + 50 * G.x + "%", q.style.top = 50 - 50 * G.y + "%";
    });
  }
  function x(U = !1) {
    n.position.set(...U ? [0, 86, 0.01] : [31, 43, 43]), g.target.set(0, 3, 0), g.update();
  }
  x(), g.addEventListener("change", L);
  const m = new ResizeObserver(() => {
    n.aspect = i.clientWidth / Math.max(1, i.clientHeight), n.updateProjectionMatrix(), o.setPixelRatio(Math.min(1.7, devicePixelRatio)), o.setSize(i.clientWidth, i.clientHeight, !1), L();
  });
  m.observe(i);
  function w(U, ce, G, q = !1) {
    const R = He[ce.kind][4];
    y.has(R) || y.set(R, new c.MeshStandardMaterial({ color: R, roughness: 0.72 }));
    for (const _ of uo(ce)) {
      const J = new c.Mesh(f, G < 0 ? $ : y.get(R));
      if (J.scale.set(_.w, _.top - _.bottom, _.d), J.position.set(_.x, (_.top + _.bottom) / 2, _.z), J.userData.index = G, J.add(new c.LineSegments(v, q ? b : k)), U.add(J), q) {
        const ee = new c.Vector3(_.w + 0.08, _.top - _.bottom + 0.08, _.d + 0.08), ve = new c.LineSegments(v, b);
        ve.scale.copy(ee), ve.position.copy(J.position), U.add(ve);
      }
    }
  }
  function E(U, ce, G) {
    D = G, s.style.cursor = D ? "crosshair" : "grab", h.clear(), l.clear(), U.forEach((q, R) => w(l, q, R, R === ce)), S?.geometry.dispose(), M = Pi(U), S = new c.Line(new c.BufferGeometry().setFromPoints(M.map((q) => new c.Vector3(q.x, q.top + 0.16, q.z))), z), S.computeLineDistances(), l.add(S), C = M.map((q, R) => {
      const _ = document.createElement("span");
      return _.textContent = R === 0 ? "START" : R === M.length - 1 ? "FINISH" : String(R) + (q.kind === "pad" ? " ↑" : ""), _.style.setProperty("--pin", "#" + He[q.kind][4].toString(16)), _;
    }), r.replaceChildren(...C), L();
  }
  const A = new c.Vector2(), F = new c.Raycaster(), O = new c.Plane(new c.Vector3(0, 1, 0), 0), ne = new c.Vector2();
  function pe(U) {
    const ce = s.getBoundingClientRect();
    A.set((U.clientX - ce.left) / ce.width * 2 - 1, 1 - (U.clientY - ce.top) / ce.height * 2), F.setFromCamera(A, n);
  }
  function Ee(U) {
    if (!D) return;
    pe(U);
    const ce = F.ray.intersectPlane(O, new c.Vector3());
    h.clear(), T = ce && Math.max(Math.abs(ce.x), Math.abs(ce.z)) <= 32 ? li({ ...D, x: Math.round(ce.x), z: Math.round(ce.z) }) : void 0, T && w(h, T, -1, !0), L();
  }
  return s.addEventListener("pointerdown", (U) => ne.set(U.clientX, U.clientY)), s.addEventListener("pointermove", (U) => {
    U.buttons || Ee(U);
  }), s.addEventListener("pointerleave", () => {
    h.clear(), L();
  }), s.addEventListener("pointerup", (U) => {
    if (!(U.button !== 0 || Math.hypot(U.clientX - ne.x, U.clientY - ne.y) > 4)) if (D) Ee(U), T && t(T);
    else {
      pe(U);
      const ce = F.intersectObjects(l.children, !1).find((G) => G.object instanceof c.Mesh);
      e(ce?.object.userData.index ?? -1);
    }
  }), { update: E, reset: x, focus(U) {
    g.target.set(U.x, U.top, U.z), n.position.copy(g.target).add(new c.Vector3(10, 12, 16)), g.update();
  }, dispose() {
    m.disconnect(), g.dispose();
    for (const U of [d, p]) U.geometry.dispose(), U.material.dispose();
    for (const U of [f, v, k, b, $, z, ...y.values()]) U.dispose();
    S?.geometry.dispose(), o.dispose(), o.forceContextLoss(), i.replaceChildren();
  } };
}
function Jr() {
  const i = Xe("modIO", { active: 0, maps: [] }), e = Array.isArray(i?.maps) ? i.maps.filter(Hr).map((t) => ({ name: ai(t.name), parts: t.parts.map(li) })) : [];
  return { maps: e.length ? e : [ho()], active: Number.isInteger(i?.active) && e[i.active] ? i.active : 0 };
}
let Zr;
function Yr(i, e) {
  const t = Zr ??= Jr();
  let o = t.maps[t.active];
  const s = document.createElement("div");
  i.append(s), s.className = "builder";
  const r = (m, w, E = "") => `<button data-edit="${m}" title="${E || w}">${w}</button>`, n = Object.keys(He).filter((m) => m !== "start" && m !== "finish");
  s.innerHTML = `
 <div class="buildBar"><select aria-label="Local maps" id="myMaps"></select>
 ${r("new", "+ New")}${r("copy", "Save copy")}${r("remove", "Delete map")}
 <span id="saveState" role="status"></span>${r("test", "▶ Play test")}</div>
 <div class="parts"><small>Library</small>
 ${r("select", "↖ Select", "Select an object")}
 ${n.map((m) => `<button data-edit="part-${m}" style="--tile:#${He[m][4].toString(16)}"><i></i>${He[m][0]}</button>`).join("")}
 <small>Map name</small><input type="text" id="mapName" aria-label="Map name" maxlength="32"></div>
 <div class="workbench"><div class="editTools">${r("undo", "↶ Undo", "Ctrl + Z")}${r("redo", "↷ Redo", "Ctrl + Y")}${r("iso", "3D")}${r("top", "Top")}${r("focus", "Focus")}</div>
 <div class="editView"></div><div class="editHint" role="status"></div></div>
 <div class="properties"></div>
 <div class="buildFoot"><b>Local only</b> Drag to orbit · Right drag to pan · Wheel to zoom · R rotate · Del remove · Esc cancel</div>`;
  const a = (m) => s.querySelector(m), l = a("#myMaps"), h = a("#mapName"), d = a(".editHint"), p = [], u = [];
  let g = 0, f, v = !1;
  const y = Kr(a(".editView"), (m) => {
    g = m, z();
  }, (m) => {
    if (!v && o.parts.length >= co) {
      d.textContent = "Map full · Remove an object first";
      return;
    }
    k(), v ? o.parts[g] = m : g = o.parts.push(m) - 1, $();
  });
  function b() {
    tt("modIO", t);
    const m = JSON.stringify(Xe("modIO", null)) === JSON.stringify(t);
    a("#saveState").textContent = m ? "✓ Saved on this device" : "Storage unavailable · Session only", l.replaceChildren(...t.maps.map((w, E) => new Option(w.name, String(E), !1, E === t.active))), h.value = o.name;
  }
  function k() {
    p.push(structuredClone(o.parts)), p.length > 60 && p.shift(), u.length = 0;
  }
  function $() {
    b(), z();
  }
  function z() {
    v = !1, f = void 0, D();
  }
  function M(m) {
    t.active = m, o = t.maps[m], p.length = u.length = g = 0, y.reset(), $();
  }
  function S(m, w) {
    const E = m.pop();
    E && (w.push(o.parts), o.parts = E, g = Math.min(g, E.length - 1), $());
  }
  const C = (m) => m.kind === "start" || m.kind === "finish";
  function D() {
    const m = f ?? o.parts[g], w = Pi(o.parts);
    y.update(o.parts, g, f), s.querySelectorAll(".parts button").forEach((A) => A.classList.toggle("picked", A.dataset.edit === (f ? "part-" + f.kind : "select"))), a('[data-edit="undo"]').disabled = !p.length, a('[data-edit="redo"]').disabled = !u.length, a('[data-edit="focus"]').disabled = !m || !!f, d.textContent = f ? "Click the grid to " + (v ? "move " : "place ") + He[f.kind][0] + " · Esc cancels" : "Select a piece or pick one from the library · 1 m grid";
    const E = m ? `<b>${He[m.kind][0]}</b>
  <div class="dimensions">${[["x", "X"], ["z", "Z"], ["w", "Width"], ["d", "Depth"], ["top", "Top (m)"]].map(([A, F]) => f && (A === "x" || A === "z") ? "" : `<label>${F}<input type="number" step=".5" data-val="${A}" value="${m[A]}"></label>`).join("")}</div>
  ${r("rotate", "Rotate 90°")}${f ? r("select", "Cancel") : r("move", "Move") + (C(m) ? "" : r("duplicate", "Duplicate") + r("delete", "Remove"))}` : "<p>Click a block to change its position, size or height.</p>";
    a(".properties").innerHTML = `<small>Properties</small>${E}<small>Route · ${w.length}</small>
  <div class="gateList">${w.map((A, F) => `<div>${r("pick-" + o.parts.indexOf(A), (C(A) ? "" : F + " · ") + He[A.kind][0])}${F > 1 && !C(A) ? r("earlier-" + o.parts.indexOf(A), "↑", "Move earlier in route") : ""}</div>`).join("")}</div>
  <small>${o.parts.length} / ${co} pieces</small>`;
  }
  function T(m) {
    const w = f ?? o.parts[g];
    if (m.startsWith("part-")) v = !1, f = Ve(m.slice(5)), D();
    else if (m.startsWith("pick-")) g = +m.slice(5), z(), y.focus(o.parts[g]);
    else if (m.startsWith("earlier-")) {
      const E = o.parts, A = +m.slice(8), F = Pi(E), O = E.indexOf(F[F.indexOf(E[A]) - 1]);
      k(), [E[A], E[O]] = [E[O], E[A]], g = O, $();
    } else if (m === "select") z();
    else if (m === "new" || m === "copy") {
      const E = m === "copy" ? structuredClone(o) : ho("District " + (t.maps.length + 1), !0);
      m === "copy" && (E.name = ai(E.name.slice(0, 26) + " copy")), M(t.maps.push(E) - 1), h.select();
    } else if (m === "remove") {
      if (!confirm("Delete “" + o.name + "” from this device?")) return;
      t.maps.splice(t.active, 1), t.maps.length || t.maps.push(ho()), M(0);
    } else if (m === "undo") S(p, u);
    else if (m === "redo") S(u, p);
    else if (m === "top" || m === "iso") y.reset(m === "top");
    else if (m === "test") {
      const E = Wr(o), A = Xr(E);
      if (A) {
        d.textContent = A;
        return;
      }
      e(E);
    } else if (w) {
      if (m === "focus" && y.focus(w), m === "move" || m === "duplicate") {
        if (m === "duplicate" && C(w)) return;
        v = m === "move", f = { ...w }, D();
      }
      m === "rotate" && L({ ...w, w: w.d, d: w.w, turn: w.turn + 1 }), m === "delete" && !f && !C(w) && (k(), o.parts.splice(g, 1), g = -1, $());
    }
  }
  function L(m) {
    if (f) {
      f = li(m), D();
      return;
    }
    k(), o.parts[g] = li(m), $();
  }
  s.addEventListener("click", (m) => {
    const w = m.target.closest("button[data-edit]")?.dataset.edit;
    w && T(w);
  }), s.addEventListener("change", (m) => {
    const w = m.target;
    m.target === l ? M(+l.value) : w === h ? (o.name = ai(h.value), b()) : w.dataset.val && Number.isFinite(w.valueAsNumber) && L({ ...f ?? o.parts[g], [w.dataset.val]: w.valueAsNumber });
  });
  const x = (m) => {
    if (m.target instanceof HTMLInputElement) {
      (m.key === "Enter" || m.key === "Escape") && (m.preventDefault(), m.stopPropagation(), m.target.blur());
      return;
    }
    const w = m.ctrlKey ? m.code === "KeyZ" && !m.shiftKey ? "undo" : m.code === "KeyY" || m.code === "KeyZ" ? "redo" : "" : m.key === "Escape" && f ? "select" : m.key === "Delete" ? "delete" : m.code === "KeyR" ? "rotate" : "";
    w && (m.stopPropagation(), m.preventDefault(), m.repeat || T(w));
  };
  return window.addEventListener("keydown", x, !0), b(), D(), () => {
    window.removeEventListener("keydown", x, !0), y.dispose();
  };
}
function Qr(i, e, t) {
  const o = Math.min((e - i) * 0.32, t * 0.22, 24e-4), s = t * 0.5, r = [[i, -s + o], [i + o, -s], [e - o, -s], [e, -s + o], [e, s - o], [e - o, s], [i + o, s], [i, s - o], [i, -s + o]];
  return new c.LatheGeometry(r.map(([n, a]) => new c.Vector2(n, a)), 56).rotateX(Math.PI / 2);
}
const zs = new c.ShaderMaterial({ transparent: !0, depthWrite: !1, side: c.DoubleSide, uniforms: { feed: { value: null }, live: { value: !1 } }, vertexShader: `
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
    }` }), en = new c.CircleGeometry(0.0406, 64);
function tn(i) {
  const e = new c.Mesh(en, zs);
  return e.position.set(0, 0.145, i), e.name = "Coated glass", e.renderOrder = 2, e;
}
function on(i, e) {
  const t = i.getObjectByName("Coated glass");
  t instanceof c.Mesh && (t.material = e);
}
function As(i) {
  const e = wt(i);
  return new c.Vector3(e ? -0.055 : i === 16 ? -0.114 : i === 17 || i === 19 ? -0.101 : -0.08, e ? 0.022 : 0.046, e ? 0.068 - we[i].length + 0.018 : -Math.min(0.48, we[i].length - 0.135));
}
function No(i) {
  const e = new c.ShaderMaterial({ transparent: !0, blending: c.AdditiveBlending, depthWrite: !1, depthTest: !0, side: c.DoubleSide, forceSinglePass: !0, uniforms: { start: { value: new c.Vector3() }, end: { value: new c.Vector3() }, screenSize: { value: new c.Vector2() } }, vertexShader: `
    uniform vec3 start,end;
    uniform vec2 screenSize;
    varying vec2 st;
    void main(){
      vec4 a=projectionMatrix*viewMatrix*vec4(start,1.);
      vec4 b=projectionMatrix*viewMatrix*vec4(end,1.);
      vec2 delta=(b.xy/b.w-a.xy/a.w)*screenSize;
      vec2 axis=delta/max(length(delta),.001);
      st=uv*2.-1.;
      vec4 p=${i ? "b" : "mix(a,b,uv.x)"};
      vec2 offset=${i ? "st*12." : "vec2(-axis.y,axis.x)*st.y*4.5"};
      p.xy+=offset*2./screenSize*p.w;
      gl_Position=p;
    }`, fragmentShader: `
    varying vec2 st;
    void main(){
      float r=${i ? "length(st)" : "abs(st.y)"};
      float hot=exp(-r*r*85.);
      float halo=exp(-r*r*5.);
      vec3 color=vec3(2.6,.018,.009)*halo+vec3(6.,.46,.26)*hot;
      gl_FragColor=vec4(color,${i ? "1." : "(.21-.1*st.x)"});
      #include <colorspace_fragment>
    }` }), t = new c.Mesh(new c.PlaneGeometry(1, 1), e);
  return t.frustumCulled = !1, t;
}
class sn {
  model = new c.Group();
  beam = No(!1);
  dot = No(!0);
  start = new c.Vector3();
  end = new c.Vector3();
  constructor() {
    this.model.add(this.beam, this.dot), this.model.visible = !1;
  }
  aim(e, t, o, s, r, n) {
    this.model.visible = !0, t.updateMatrix(), this.start.copy(e).applyMatrix4(t.matrix);
    const a = o.projectionMatrix.elements[5] / s.projectionMatrix.elements[5];
    this.start.x *= a, this.start.y *= a, this.start.multiplyScalar(0.26 / Math.max(0.05, -this.start.z)).applyQuaternion(s.quaternion).add(s.position), this.end.set(0, 0, -Math.max(0.05, r - 0.045)).applyQuaternion(s.quaternion).add(s.position), this.dot.visible = r < 120;
    for (const l of [this.beam, this.dot]) {
      const h = l.material.uniforms;
      h.start.value.copy(this.start), h.end.value.copy(this.end), h.screenSize.value.set(s.aspect * n, n);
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
vec3 finishCoat(vec3 color,vec3 p){\r
  if(patternId<.5 || distance(color,paintColor)>.002)return color;\r
  vec2 q=vec2(p.z+p.x*.47,p.y-p.x*.63)*14.;\r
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
`, B = 1053723, le = 2501940, ae = 5397344, Wi = 14483348, Ei = new c.TextureLoader().load("/materials.webp");
Ei.wrapS = Ei.wrapT = c.RepeatWrapping, Ei.anisotropy = 8;
const $i = { value: 0 }, Ls = Q.map((i, e) => {
  const t = new c.MeshStandardMaterial({ roughness: 0.43, metalness: 0.48, vertexColors: !0 });
  return t.name = "PFWeapon", Ho.includes("vec3 finishCoat") && (t.onBeforeCompile = (o) => {
    o.uniforms.paintColor = { value: new c.Color(i.paint) }, o.uniforms.detailColor = { value: new c.Color(i.trim) }, o.uniforms.patternId = { value: e === 0 ? 0 : 1 + (e - 1) % 8 }, o.uniforms.seriesId = { value: i.series ?? 0 }, o.uniforms.variant = { value: i.variant ?? 0 }, o.uniforms.coatTime = $i, o.uniforms.grain = { value: Ei }, o.vertexShader = `attribute float substrate; varying float frameFinish; varying vec3 vMetal;
` + o.vertexShader.replace("#include <begin_vertex>", `#include <begin_vertex>
 vMetal=position; frameFinish=substrate;`), o.fragmentShader = `uniform sampler2D grain; varying float frameFinish; varying vec3 vMetal;
` + Ho + `
` + o.fragmentShader.replace("#include <color_fragment>", `#include <color_fragment>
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
function Bs(i) {
  const e = i.debug.onShaderError;
  i.debug.onShaderError = (t, o, s, r) => {
    const n = t.getShaderSource(r) ?? "";
    if (n.includes("PFWeapon") || n.includes("vec3 finishCoat")) for (const a of Ls) a.onBeforeCompile = c.MeshStandardMaterial.prototype.onBeforeCompile, a.needsUpdate = !0;
    e?.(t, o, s, r);
  };
}
const rn = new c.BoxGeometry();
function ui(i) {
  i.add(new c.HemisphereLight(15069951, 5863320, 1.65));
  const e = new c.DirectionalLight(11001855, 3.8);
  e.position.set(3, 5, 3), i.add(e);
  const t = new c.DirectionalLight(9296639, 5.1), o = new c.DirectionalLight(16750156, 1.9);
  o.position.set(-5, 0.9, 1.2), i.add(o), t.position.set(-5, 3, -4), i.add(t);
}
function nn(i, e, t) {
  const o = [], s = [];
  let r = 0;
  const n = () => {
    r = o.length;
  }, a = () => {
    s.push(...o.splice(r));
  };
  function l(f, v, y, b, k, $ = 0, z = 0, M = 0) {
    const S = f.index ? f.toNonIndexed() : f;
    S.rotateX($), S.rotateY(z), S.rotateZ(M), S.translate(y, b, k);
    const C = new c.Color(v);
    i.paint && (v === ae || v === 8743242 ? C.set(i.trim) : v === le && C.lerp(new c.Color(i.paint), i.triple ? 0.34 : 0.13));
    const D = v === t || v === le || v === 3292486 || v === 3422782;
    D && e && v !== t && C.lerp(new c.Color(Ct[e].tint), 0.48), S.setAttribute("substrate", new c.BufferAttribute(new Float32Array(S.attributes.position.count).fill(D ? e : 0), 1));
    const T = new c.BufferAttribute(new Float32Array(S.attributes.position.count * 3), 3);
    for (let L = 0; L < T.count; L++) T.setXYZ(L, C.r, C.g, C.b);
    S.setAttribute("color", T), o.push(S);
  }
  function h(f, v, y, b, k, $, z, M = 0, S = 4e-3, C = 0) {
    const D = S ? new Ft(k, $, z, 1, S) : rn.clone().scale(k, $, z);
    l(D, f, v, y, b, M, 0, C);
  }
  function d(f, v, y, b, k) {
    l(new c.CylinderGeometry(b, b, k, 32), f, 0, v, y, Math.PI / 2);
  }
  function p() {
    const f = new c.Mesh(ct(o), Ls[Q.indexOf(i)]);
    if (s.length) {
      const v = new c.Mesh(ct(s), f.material);
      v.name = "magazine", f.add(v);
    }
    return f;
  }
  function u(f, v, y, b = 4e-3) {
    const k = new c.Shape(y.map(([z, M]) => new c.Vector2(-z, M)));
    k.closePath();
    const $ = new c.ExtrudeGeometry(k, { depth: v - b * 2, bevelEnabled: !0, bevelSegments: 3, bevelSize: b, bevelThickness: b });
    l($, f, -v * 0.5 + b, 0, 0, 0, Math.PI / 2);
  }
  function g(f, v, y, b, k, $, z = 16) {
    l(new c.CylinderGeometry(k, k, $, z), f, v, y, b, 0, 0, Math.PI / 2);
  }
  return { box: h, barrel: d, mesh: p, profile: u, stud: g, part: l, begin: n, detach: a };
}
const ft = /* @__PURE__ */ new Map();
function ci(i) {
  const e = yt(i), t = [i.gun, e, i.scope, i.mod ?? 0, i.skin ?? 0, +!!i.laser].join(":"), o = ft.get(t);
  if (o) return o.clone();
  const s = Q[i.skin ?? 0] ?? Q[0], r = i.gun, n = wt(r), a = at[r] === 1, l = Ri(r), h = at[r] === 4, d = at[r] === 5, p = s.paint || (e ? Ct[e].tint : [6515052, 4409935, 7761499, 5529690, 6906701, 9149342, 4810864, 7685691, 7754042, 4346469, 7826265, 7640195, 5728084, 9602933, 3622990, 5854064, 5986130, 13752285, 8209968, 3172727][i.gun]), { box: u, barrel: g, mesh: f, profile: v, stud: y, part: b, begin: k, detach: $ } = nn(s, e, p), z = n ? 0.069 : h ? 0.098 : 0.085, M = n ? 0.068 : 0.089, S = M - we[i.gun].length, C = n ? S + 0.022 : [0, -0.346, -0.515, -0.545, -0.58, -0.776, -0.419, -0.59, -0.583, -0.49, 0, -0.566, -0.594, 0, -0.369, -0.399, -0.62, -0.803, -0.414, -0.515][r], D = (C + M) / 2;
  v(le, 0.069, [[0.064, 8e-3], [0.079, -0.027], [0.05, -0.045], [0.066, -0.108], [0.095, -0.205], [0.09, -0.218], [-1e-3, -0.203], [-0.021, -0.085], [-0.035, -0.068], [-0.05, -0.068], [-0.064, -0.025]], 9e-3), v(B, 0.078, [[0.098, -0.203], [0.102, -0.223], [-4e-3, -0.211], [-9e-3, -0.192]]);
  for (let x = 0; x < 15; x++) u(3751490, 0, -0.091 - x * 68e-4, 0.017 + x * 18e-4, 0.072, 2e-3, 0.078, -0.14, 1e-3);
  if (v(le, 0.031, [[-0.127, 0.01], [-0.118, -0.069], [-0.107, -0.085], [-0.016, -0.083], [-0.022, -0.075], [-0.098, -0.072], [-0.109, -0.065], [-0.107, 0]], 2e-3), v(B, 0.016, [[-0.063, -0.012], [-0.068, -0.046], [-0.081, -0.067], [-0.061, -0.057], [-0.05, -0.03], [-0.051, -0.01]], 2e-3), n) {
    k(), u(2501684, 0, -0.153, 0.033, 0.052, 0.14, 0.068, -0.14, 5e-3), u(B, 0, -0.224, 0.044, 0.074, 0.016, 0.093, -0.1, 3e-3);
    for (let x = 0; x < 5; x++) u(ae, -0.026, -0.112 - x * 0.019, 0.017 + x * 26e-4, 3e-3, 6e-3, 0.02, -0.14, 1e-3);
    u(12817750, 0, -0.084, 0.025, 0.023, 0.014, 0.049, 0, 5e-3), $(), v(3422782, 0.073, [[0.052, 8e-3], [0.056, -0.024], [-0.115, -0.026], [-0.132, -0.013], [-0.245, -9e-3], [-0.257, 3e-3], [-0.253, 0.013]], 4e-3), u(B, 0, 0.014, D, z - 2e-3, 0.014, M - C, 0, 5e-3), u(p, 0, 0.047, D, z, 0.057, M - C, 0, 0.011), u(le, 0, 0.073, D, 0.044, 8e-3, M - C - 8e-3, 0, 3e-3), u(B, 0, 0.048, M + 1e-3, 0.05, 0.05, 9e-3, 0, 7e-3), u(4475212, 0, 0.045, M + 6e-3, 0.037, 0.038, 4e-3, 0, 4e-3), g(B, 0.049, M + 9e-3, 0.01, 4e-3), g(ae, 0.049, M + 0.012, 7e-3, 2e-3), g(10113340, 0.049, M + 0.013, 35e-4, 3e-3);
    for (const x of [-1, 1]) {
      const m = x * 0.014;
      b(new c.CylinderGeometry(25e-4, 25e-4, 2e-3, 8), ae, m, 0.032, M + 9e-3, Math.PI * 0.5), b(new c.CylinderGeometry(15e-4, 15e-4, 2e-3, 6), B, m, 0.032, M + 0.01, Math.PI * 0.5), u(le, x * 0.024, 0.047, M + 3e-3, 3e-3, 0.041, 4e-3, 0, 1e-3), u(B, 0.018 * x, 0.079, 0.049, 0.015, 9e-3, 0.021, 0, 1e-3), u(14994569, 0.018 * x, 0.079, 0.06, 8e-3, 3e-3, 1e-3, 0, 0);
    }
    for (let x = 0; x < 5; x++) u(1383201, 0, 0.03 + x * 18e-4, M + 85e-4, 0.017, 7e-4, 1e-3, 0, 0);
    u(1383201, 0, 0.071, -0.069, 0.058, 0.017, 0.089, 0, 4e-3), u(7831169, 0, 0.074, -0.068, 0.053, 0.015, 0.077, 0, 5e-3), u(ae, 0, 0.079, -0.033, 0.056, 5e-3, 0.014, 0, 2e-3);
    for (let x = 0; x < 6; x++) u(ae, 0, 0.077, -0.143 - x * 0.016, 0.028, 25e-4, 0.01, 0, 1e-3);
    for (const x of [-1, 1]) {
      const m = z * 0.5 * x;
      for (const [w, E] of [[0.055, 10], [-0.182, 7]]) for (let A = 0; A < E; A++) u(1383201, m, 0.046, w - A * 8e-3, 3e-3, 0.042, 4e-3, -0.24, 1e-3), u(9145737, m, 0.046, w - A * 8e-3 + 24e-4, 32e-4, 0.042, 1e-3, -0.24, 0);
      for (let w = 0; w < 6; w++) u(B, m, -4e-3, -0.155 - w * 0.015, 5e-3, 0.017, 6e-3, 0, 1e-3);
      u(le, m, 0.021, -0.048, 8e-3, 0.012, 0.09, 0, 3e-3), u(B, m, 2e-3, 7e-3, 0.014, 0.017, 0.033, -0.12, 4e-3);
      for (let w = 0; w < 5; w++) u(ae, m + x * 7e-3, 3e-3, 0.019 - w * 5e-3, 3e-3, 0.013, 2e-3, -0.12, 1e-3);
      for (const w of [-0.099, -0.036, 0.037]) y(B, m, -5e-3, w, 6e-3, 7e-3), y(ae, m + x * 4e-3, -5e-3, w, 37e-4, 2e-3, 6);
      for (let w = 0; w < 2; w++) u(le, m, 0.048, -0.124 - w * 9e-3, 3e-3, 0.025, 4e-3, -0.45, 1e-3);
    }
    g(B, 0.05, S + 0.013, 0.023, 0.034), g(ae, 0.05, S, 0.018, 9e-3), g(B, 0.05, S - 6e-3, 0.015, 4e-3), g(B, 0.012, C, 0.015, 0.019);
  } else {
    const x = h ? -0.17 : -0.157;
    if (k(), h) {
      y(4409410, 0, -0.132, x, 0.105, 0.173, 26);
      for (const m of [-1, 1]) for (let w = 0; w < 4; w++) y(w % 2 ? le : ae, (0.087 + w * 2e-3) * m, -0.132, x, 0.1 - w * 0.023, 6e-3, 28);
    } else if (r !== 8 && r !== 18) {
      const m = a ? 0.057 : 0.094, w = l ? 0.137 : a ? 0.275 : 0.218, E = l ? 8e-3 : a ? -0.023 : 0.039;
      v(2238768, 0.057, [[x, -0.02], [x - 5e-3, -w * 0.6], [x - E, -w], [x - m - E, -w + 0.01], [x - m - 6e-3, -w * 0.6], [x - m, -0.012]], 6e-3);
      for (let A = 0; A < 4; A++) u(4409163, 0, -w * 0.54, x - m * 0.13 - A * m * 0.235 - E * 0.38, 0.063, w * 0.66, 6e-3, E / w, 2e-3);
      u(B, 0, -w, x - E - m / 2, 0.067, 0.017, m + 0.012, -0.08, 3e-3);
    }
    $(), v(3292486, z, [[-0.27, 0.018], [-0.254, -0.044], [-0.138, -0.062], [-0.121, -0.028], [0.049, -0.031], [0.082, -6e-3], [0.085, 0.024]], 6e-3), g(le, 0.04, -0.093, z * 0.52, 0.351), u(p, 0, 0.036, -0.089, z + 3e-3, 0.075, 0.347, 0, 0.014), g(B, 0.039, M + 0.079, 0.034, 0.198), v(le, 0.073, [[0.113, 0.062], [0.24, 0.062], [0.336, 0.031], [0.336, -0.106], [0.292, -0.107], [0.159, -8e-3], [0.121, -5e-3]], 9e-3), u(B, 0, -0.036, 0.34, 0.084, 0.173, 0.025, 0.046, 6e-3);
    for (let m = 0; m < 10; m++) {
      const w = 0.302 + m * 4e-3;
      u(1514788, 0, 0.038 - m * 2e-3, w, 0.074, 6e-3, 2e-3, 0, 1e-3), u(le, 0, -0.086 + m * 0.014, 0.352, 0.081, 6e-3, 4e-3, 0, 1e-3);
    }
    for (const m of [-1, 1]) {
      const w = 0.037 * m;
      y(ae, w, 0.014, 0.214, 0.011, 8e-3, 12), y(B, w + m * 4e-3, 0.014, 0.214, 6e-3, 2e-3, 6), u(B, w, 6e-3, 0.282, 5e-3, 0.021, 0.064, 0.16, 2e-3);
      for (let E = 0; E < 7; E++) u(7503227, w + m * 3e-3, 0.011 - E * 14e-4, 0.258 + E * 8e-3, 2e-3, 0.013, 2e-3, 0.18, 0);
      u(2435632, m * 0.039, 0.049, 0.202, 5e-3, 0.022, 0.101, 0, 2e-3);
      for (let E = 0; E < 3; E++) u(E === 0 ? 13011526 : 5003100, m * 0.042, 0.049, 0.23 - E * 0.014, 2e-3, 0.016, 6e-3, 0.44, 6e-4);
    }
    u(p, 0, 0.055, 0.207, 0.079, 0.04, 0.176, 0, 0.015), g(4080972, 0.032, (C - 0.233) / 2, z * 0.56, -C - 0.227), g(le, 0.032, (S + C) / 2, 0.022, C - S + 0.04), g(B, 0.032, S + 0.043, l ? 0.039 : 0.03, l ? 0.18 : 0.091), g(ae, 0.032, S + 0.016, 0.032, 0.014), g(B, 0.032, S - 5e-3, 0.018, 9e-3);
    for (const m of [-1, 1]) {
      const w = (z * 0.5 + 2e-3) * m;
      for (let E = 0; E < Math.floor((-C - 0.246) / 0.031); E++) {
        const A = C + 0.014 + E * 0.031;
        u(le, 0, 0.029, A, z + 5e-3, 0.095, 0.03, 0, 0.011), u(B, w, 0.039, A, 0.011, 0.022, 0.023, 0, 4e-3), u(ae, w, 7e-3, A, 0.012, 0.024, 0.016, 0, 3e-3);
      }
      u(B, w, 0.046, -0.091, 0.011, 0.033, 0.145, 0, 7e-3), u(6976375, w + m * 6e-3, 0.046, -0.104, 4e-3, 0.024, 0.094, 0, 4e-3);
      for (const E of [-0.22, -0.167, -0.037, 0.044]) y(B, w, 0.016, E, 9e-3, 0.012), y(ae, w + m * 6e-3, 0.016, E, 6e-3, 4e-3, 8), y(B, w + m * 9e-3, 0.016, E, 3e-3, 2e-3, 6);
      y(B, w, 0.045, 9e-3, 0.018, 0.019), u(le, w + m * 0.013, 0.039, -5e-3, 0.014, 0.016, 0.044, 0.4, 3e-3), u(16738601, w + m * 0.016, 0.065, 0.016, 5e-3, 4e-3, 8e-3);
    }
    u(B, 0, 0.078, D, 0.053, 0.018, M - C);
    for (let m = M - 0.012; m > C + 0.01; m -= 0.016) u(4343882, 0, 0.089, m, 0.064, 0.012, 0.011, 0, 2e-3);
    u(le, 0, 0.066, 0.088, 0.119, 0.018, 0.033, 0, 4e-3);
    for (let m = 0; m < 7; m++) u(B, 0, 0.064, 0.077 + m * 4e-3, 0.123, 0.016, 2e-3, 0, 1e-3);
  }
  if (i.gun === 5) {
    g(ae, 0.032, S + 0.206, 0.042, 0.32), g(B, 0.032, S + 0.074, 0.063, 0.149);
    for (let x = 0; x < 5; x++) g(6124157, 0.032, S + 0.02 + x * 0.026, 0.066, 9e-3);
    for (const x of [-1, 1]) u(B, 0.063 * x, -0.021, -0.602, 0.034, 0.045, 0.36, 0.04, 0.01), u(p, 0.064 * x, -0.053, -0.735, 0.044, 0.084, 0.093, 0.12, 0.012), u(14987588, 0.047 * x, 0.054, -0.51, 0.012, 0.026, 0.148);
    u(p, 0, 0.082, 0.208, 0.081, 0.047, 0.155, 0, 0.014), y(ae, 0.082, 0.027, -0.036, 0.025, 0.134), y(B, 0.16, 0.027, -0.036, 0.033, 0.047);
  }
  if (i.gun === 6 || i.gun === 7) {
    const x = i.gun === 6;
    g(B, 0.032, S + 0.054, x ? 0.034 : 0.044, 0.12);
    for (const m of [-1, 1]) {
      u(p, m * 0.046, 0.011, -0.14, 0.017, 0.089, 0.2, 0, 5e-3);
      for (let w = 0; w < 4; w++) u(x ? 8646382 : 16758373, m * 0.056, 0.015, -0.09 - w * 0.028, 5e-3, 0.051, 9e-3, -0.31);
    }
    x || u(B, 0, -0.116, -0.206, 0.087, 0.134, 0.112, 0.12, 0.012);
  }
  if (d) {
    const x = r === 8, m = r === 18, w = S + 0.037, E = -w - 0.24;
    g(ae, 0.032, w + E * 0.5, 0.037, E), g(B, -0.048, w + E * 0.5 + 0.047, 0.032, E - 0.035);
    for (const A of [-1, 1]) if (m && (b(new c.CylinderGeometry(0.036, 0.036, E, 24), ae, A * 0.037, 0.035, w + E * 0.5, Math.PI * 0.5), b(new c.CylinderGeometry(0.03, 0.03, 0.044, 24), B, A * 0.037, 0.035, w, Math.PI * 0.5), u(p, A * 0.056, -0.015, -0.293, 0.026, 0.057, 0.243, 0.07)), x || m) {
      u(B, 0.052 * A, 0.027, -0.139, 0.034, 0.104, 0.219, 0, 0.012);
      for (let F = 0; F < 4; F++) {
        const O = -0.063 - 0.047 * F;
        b(new c.CylinderGeometry(0.018, 0.018, 0.104, 10), 9973283, 0.073 * A, 0.024, O), b(new c.CylinderGeometry(0.019, 0.019, 0.021, 10), 11635267, 0.073 * A, 0.079, O);
      }
    } else {
      k(), u(5332587, 0.05 * A, -0.104, -0.209, 0.027, 0.175, 0.1, -0.06, 8e-3);
      for (let F = 0; F < 3; F++) u(15109170, 0.065 * A, -0.072 - F * 0.029, -0.204, 7e-3, 0.012, 0.084);
      $();
    }
    if (!m) {
      const A = x ? -0.449 : -0.376;
      u(x ? p : le, 0, -0.016, A, 0.127, 0.123, 0.251, 0, 0.029);
      for (let F = 0; F < 10; F++) u(B, 0, -0.018, A + 0.098 - F * 0.022, 0.132, 0.124, 8e-3, 0, 4e-3);
      g(B, 0.033, S + 0.025, 0.046, 0.062), g(725525, 0.033, S - 0.01, 0.033, 0.013);
    }
  }
  if (r === 10) {
    u(B, 0, -0.224, 0.043, 0.081, 0.099, 0.085, -0.13, 9e-3), u(p, 0, -0.273, 0.048, 0.095, 0.026, 0.107);
    for (let x = 0; x < 4; x++) u(14526791, 0, 0.08, -0.212 - x * 0.022, 0.065, 0.01, 9e-3);
  }
  if (r === 13) {
    g(p, 0.018, -0.073, 0.081, 0.145);
    for (let x = 0; x < 6; x++) {
      const m = x * Math.PI / 3;
      b(new c.CylinderGeometry(0.015, 0.015, 0.129, 12), le, 0.07 * Math.cos(m), 0.018 + 0.07 * Math.sin(m), -0.068, Math.PI * 0.5);
    }
    u(ae, 0, 0.087, -0.257, 0.047, 0.015, 0.307), u(p, 0, -0.015, -0.293, 0.071, 0.047, 0.253, 0, 0.012), u(B, 0, 0.086, 0.049, 0.026, 0.05, 0.037, -0.47);
  }
  if (r === 11 || r === 12) {
    const x = r === 12;
    u(p, 0, 0.092, 0.218, 0.088, 0.05, 0.159, 0.05, 0.015);
    for (const m of [-1, 1]) {
      u(p, m * 0.046, 0.016, -0.398, 0.029, 0.092, 0.259, 0, 0.016);
      for (let w = 0; w < 6; w++) u(B, m * 0.062, 0.033, -0.31 - w * 0.032, 9e-3, 0.025, 0.02, 0.4);
      x && u(B, m * 0.049, -0.051, -0.62, 0.022, 0.035, 0.272, 0.058);
    }
    x ? g(B, 0.032, S + 0.101, 0.031, 0.18) : u(le, 0, 0.109, -0.124, 0.043, 0.056, 0.218, 0, 0.012);
  }
  if (r === 14) {
    g(1777700, 0.032, S + 0.116, 0.046, 0.239);
    for (let x = 0; x < 4; x++) g(ae, 0.032, S + 0.025 + x * 0.01, 0.047, 4e-3);
  }
  if (r === 15) {
    u(2696761, 0, 0.066, -0.237, 0.103, 0.08, 0.28, 0, 0.022), u(B, 0, 0.108, -0.229, 0.063, 0.024, 0.299);
    for (const x of [-1, 1]) {
      for (let m = 0; m < 6; m++) u(11175420, x * 0.054, 0.073, -0.121 - m * 0.037, 9e-3, 0.029, 0.013, 0.21);
      u(p, x * 0.048, -0.037, -0.326, 0.023, 0.163, 0.072, -0.29, 0.018);
    }
  }
  if (r === 16) {
    for (let x = 0; x < 6; x++) {
      const m = Math.PI * x / 3;
      b(new c.CylinderGeometry(0.021, 0.021, 0.41, 14), ae, 0.061 * Math.cos(m), 0.031 + 0.061 * Math.sin(m), S + 0.205, Math.PI * 0.5);
    }
    for (const x of [0.059, 0.158, 0.33]) g(B, 0.032, S + x, 0.091, 0.042);
    u(p, 0, 0.096, -0.338, 0.137, 0.071, 0.312, 0, 0.016);
  }
  if (r === 17 || r === 19) {
    const x = r === 17;
    for (const m of [-1, 1]) {
      u(p, m * 0.052, 0.05, x ? -0.637 : -0.397, 0.041, 0.107, x ? 0.81 : 0.39, 0, 0.019), u(B, m * 0.073, 0.061, -0.398, 0.012, 0.056, 0.284, 0, 8e-3);
      for (let w = 0; w < 7; w++) u(x ? 13958983 : 6416127, m * 0.081, 0.066, -0.303 - w * 0.031, 7e-3, 0.029, 0.013, 0.27);
      u(B, m * 0.051, 0.022, S + 0.069, 0.063, 0.153, 0.156, 0, 0.014), u(x ? Wi : 8388607, m * 0.051, 0.022, S + 0.015, 0.067, 0.145, 0.015);
    }
  }
  if (i.mod === 1) {
    const x = n ? 0.016 : -0.314;
    u(2964285, 0, n ? -0.13 : -0.079, x, 0.082, 0.14, 0.076, 0.12, 0.014);
    for (let m = 0; m < 5; m++) u(ae, 0, (n ? -0.1 : -0.058) - 0.016 * m, x, 0.085, 6e-3, 0.079, 0.12);
  }
  if ((r === 8 || r === 18) && i.mod && i.mod >= 2) g(i.mod === 2 ? 11830343 : le, -0.048, S + 0.071, 0.036, 0.16);
  else if (i.mod === 2 || i.mod === 3) {
    k();
    const x = n ? -0.222 : h ? -0.22 : l ? -0.137 : a ? -0.265 : -0.216, m = n ? 0.046 : h ? -0.17 : a ? -0.168 : -0.226, w = i.mod === 3 ? 0.091 : 0.028;
    u(B, 0, x - w * 0.35, m, 0.084, w, 0.091, 0, 9e-3), u(i.mod === 2 ? 14195256 : 7374221, 0, x - w * 0.83, m, 0.091, 0.012, 0.1), $();
  }
  if (i.laser) {
    const { x, y: m, z: w } = As(r);
    u(B, x * 0.5, m, w + 0.064, -x, 0.029, 0.073), u(le, x, m, w + 0.067, 0.04, 0.039, 0.096, 0, 8e-3);
    for (const [E, A, F, O] of [[0.023, 0.018, 0.032, B], [0.012, 0.019, 6e-3, ae], [5e-3, 0.016, 9e-3, B], [0, 0.01, 4e-3, 16722196]]) b(new c.CylinderGeometry(A, A, F, 24), O, x, m, w + E, Math.PI / 2);
    for (const E of [0.041, 0.092]) y(B, x - 0.02, m, w + E, 6e-3, 3e-3, 8);
    u(16722196, x, m + 0.02, w + 0.067, 0.01, 2e-3, 0.025), u(16724770, x, m, w + 0.116, 0.017, 7e-3, 3e-3);
  }
  let T = 0;
  if (i.scope === 1) {
    const x = n ? 0.081 : 0.097;
    u(B, 0, x, C + 0.023, 0.028, 0.012, 0.025, 0, 2e-3), u(le, 0, x + 0.013, C + 0.023, 0.012, 0.026, 0.015, 0, 3e-3), g(Wi, x + 0.02, C + 0.032, 33e-4, 4e-3), u(le, 0, x, M - 0.032, 0.065, 0.012, 0.034, 0, 3e-3);
    for (const m of [-1, 1]) {
      u(B, 0.0215 * m, x + 9e-3, M - 0.029, 0.022, 0.025, 0.025, 0, 3e-3);
      for (let w = 0; w < 4; w++) u(le, 0.0215 * m, x + 2e-3 + w * 5e-3, M - 0.015, 0.02, 15e-4, 2e-3, 0, 0);
      b(new c.CylinderGeometry(31e-4, 31e-4, 3e-3, 16), Wi, 0.018 * m, x + 0.015, M - 0.013, Math.PI / 2);
    }
  } else {
    const x = i.scope === 8 ? 0.35 : i.scope === 5 ? 0.26 : 0.129;
    u(B, 0, 0.097, -0.038, 0.052, 0.04, 0.102);
    const m = (w, E, A, F, O) => b(Qr(A, F, O), w, 0, 0.145, E);
    m(B, -0.046, 0.031, 0.038, x * 0.78), T = -0.046 + x * 0.43 + 0.038;
    for (const w of [-1, 1]) {
      const E = -0.046 + w * x * 0.43;
      m(le, E, 0.039, 0.055, 0.064);
      for (let A = 0; A < 7; A++) m(A === 1 ? 11235653 : A === 5 ? ae : B, E + 0.014 - A * 6e-3, 0.053, 0.056, 24e-4);
      m(1514273, E + w * 0.033, 0.04, 0.054, 9e-3), m(ae, E + w * 0.038, 0.0405, 0.0425, 2e-3);
      for (let A = 0; A < 32; A++) {
        const F = A * Math.PI / 16;
        u(A % 4 === 0 ? 12762289 : 5594470, Math.sin(F) * 0.047, 0.145 + Math.cos(F) * 0.047, E + w * 0.038, 16e-4, A % 4 === 0 ? 6e-3 : 32e-4, 9e-4, 0, 0, -F), A % 4 === 0 && u(B, Math.sin(F) * 0.055, 0.145 + Math.cos(F) * 0.055, E + 0.02, 9e-3, 2e-3, 0.013, 0, 7e-4, -F);
      }
    }
    for (const w of [-1, 1]) {
      y(le, w * 0.048, 0.145, -0.035, 0.022, 0.028, 28), y(ae, w * 0.064, 0.145, -0.035, 0.019, 5e-3, 28), y(B, w * 0.067, 0.145, -0.035, 0.012, 3e-3, 8);
      for (let E = 0; E < 5; E++) u(E === 2 ? 16625458 : 9213851, w * 0.039, 0.139 + E * 4e-3, -0.012, 3e-3, 15e-4, E === 2 ? 0.012 : 6e-3, 0, 0);
    }
    b(new c.CylinderGeometry(0.024, 0.024, 0.035, 32), le, 0, 0.195, -0.04);
    for (let w = 0; w < 4; w++) b(new c.CylinderGeometry(0.025, 0.025, 2e-3, 32), ae, 0, 0.21 - w * 6e-3, -0.04);
  }
  if (s.paint) for (const x of [-1, 1]) {
    for (let w = 0; w < 3; w++) u(s.trim, (z / 2 + 3e-3) * x, 0.041, -0.06 - 0.025 * w, 7e-3, 0.048, 9e-3, -0.44, 1e-3);
    if (s.series) {
      const w = z * 0.5 + 0.013, E = s.variant ?? 0, A = n ? 0.8 : 1, F = x * w;
      if (y(B, F, 0.036, -0.018, 0.036, 0.032), y(s.trim, x * (w + 0.017), 0.036, -0.018, 0.029, 8e-3), y(s.paint, x * (w + 0.022), 0.036, -0.018, 0.022, 6e-3), s.series === 1) for (let O = 0; O < 3 + E; O++) {
        const ne = (0.07 + 0.036 * Math.sin(Math.PI * (O + 1) / (4 + E)) + 7e-3 * E) * A, pe = new c.OctahedronGeometry(1).scale(0.015, ne * 0.59, 0.026);
        b(pe, O % 2 ? s.paint : s.trim, F + x * 8e-3, 0.055 + ne * 0.22, -0.119 + O * 0.031, 0.45, 0, -x * 0.19);
      }
      else if (s.series === 2) {
        for (let O = 0; O < 4 + E; O++) {
          const ne = new c.Shape(), pe = A * (0.088 + O * 8e-3);
          ne.moveTo(0, 0), ne.bezierCurveTo(0.014, 0.028, 0.043, pe * 0.7, 0.024, pe), ne.quadraticCurveTo(-0.022, pe * 0.43, 0, 0);
          const Ee = new c.ExtrudeGeometry(ne, { depth: 6e-3, bevelEnabled: !1, curveSegments: 7 });
          b(Ee.rotateY(-Math.PI / 2), O % 2 ? s.paint : s.trim, F + x * 6e-3, 0.04, 0.031 - 0.027 * O, 0.84, 0, -x * 0.3);
        }
        b(new c.IcosahedronGeometry(0.019, 0), s.trim, x * (w + 0.029), 0.036, -0.018);
      } else if (s.series === 3) {
        const O = x * (w + 0.023);
        for (let ne = 0; ne < 2 + Math.floor(E / 2); ne++) {
          const pe = A * (0.046 + ne * 0.018), Ee = new c.TorusGeometry(pe, 39e-4, 6, 40, Math.PI * (1.34 + 0.1 * ne));
          b(Ee.rotateZ(0.44 + ne * 2.7), s.trim, O, 0.049, -0.018, 0, Math.PI / 2);
          const U = 0.44 + ne * 2.7;
          b(new c.OctahedronGeometry(0.011), s.trim, O, 0.049 + Math.sin(U) * pe, -0.018 - Math.cos(U) * pe);
        }
        b(new c.IcosahedronGeometry(0.021, 1), s.trim, O, 0.036, -0.018);
      } else {
        const O = 3 + (s.series - 4) % 6, ne = x * (w + 0.026);
        y(B, ne, 0.036, -0.018, 0.021, 4e-3, O);
        for (let pe = 0; pe < O; pe++) {
          const Ee = 2 * Math.PI * pe / O + s.series * 0.71;
          u(s.trim, ne + x * 25e-4, 0.036 + 0.013 * Math.cos(Ee), -0.018 + 0.013 * Math.sin(Ee), 2e-3, 0.01, 4e-3, Ee + 0.27, 7e-4);
        }
        y(s.trim, ne + x * 3e-3, 0.036, -0.018, 5e-3 + 1e-3 * E, 5e-3, O);
      }
      continue;
    }
    if (!s.triple) continue;
    const m = z / 2 + 0.012;
    y(s.trim, x * m, 0.036, -0.036, 0.029, 0.03), y(1526915, x * (m + 0.016), 0.036, -0.036, 0.016, 5e-3);
    for (let w = 0; w < 7; w++) {
      const E = new c.Shape(), A = (0.216 - 0.013 * w) * (n ? 0.82 : 1);
      E.moveTo(0, 0), E.bezierCurveTo(0.039, 0.032, 0.029, A * 0.68, -9e-3, A), E.bezierCurveTo(-0.01, A * 0.63, -0.045, 0.045, 0, 0);
      const F = new c.ExtrudeGeometry(E, { depth: 4e-3, curveSegments: 9, bevelSegments: 2, bevelThickness: 1e-3, bevelSize: 1e-3 });
      b(F.rotateY(Math.PI * 0.5), w === 0 ? s.trim : w % 2 ? 16383487 : 11919615, x * (m + 3e-3 * w), 0.045, -0.042 + 6e-3 * w, 0.59 + w * 0.142, x * 0.29, -x * 0.148);
    }
  }
  const L = f();
  if (T && L.add(tn(T)), ft.size >= 20) {
    const x = ft.keys().next().value;
    ft.get(x).geometry.dispose();
    const m = ft.get(x).getObjectByName("magazine");
    m instanceof c.Mesh && m.geometry.dispose(), ft.delete(x);
  }
  return ft.set(t, L), L.clone();
}
let gi;
const $t = /* @__PURE__ */ new Map();
function _i() {
  return gi || (gi = new c.WebGLRenderer({ antialias: !0, alpha: !0 }), Bs(gi)), gi;
}
function hi(i) {
  const e = JSON.stringify({ ...i, sights: void 0 });
  if ($t.has(e)) return $t.get(e);
  const t = _i();
  t.setSize(840, 360, !1);
  const o = new c.Scene();
  ui(o);
  const s = ci(i);
  s.rotation.set(0.04, 1.28, -0.05);
  const r = new c.Box3().setFromObject(s);
  s.position.sub(r.getCenter(new c.Vector3()));
  const n = r.getSize(new c.Vector3()), a = Math.max(n.x * 1.08, n.y * 2.45), l = new c.OrthographicCamera(-a / 2, a / 2, a * 3 / 14, -a * 3 / 14, 0.01, 10);
  l.position.z = 3, o.add(s), t.render(o, l);
  const h = t.domElement.toDataURL();
  return $t.size >= 60 && $t.delete($t.keys().next().value), $t.set(e, h), h;
}
function an(i, e) {
  const t = document.createElement("dialog");
  t.className = "turntable";
  const o = Q[e.skin ?? 0], s = we[e.gun].name;
  t.setAttribute("aria-label", "Inspect " + s), t.innerHTML = `<header><div><small>${o.paint ? o.name + " &nbsp; / &nbsp; " : ""}${Ct[yt(e)].name} &nbsp; / &nbsp; ${e.scope}×</small><h2>${s}</h2></div><button class="row" aria-label="Close inspection">Close</button></header>
   <div class="spin"></div>
   <footer><span>Drag to rotate</span><label>Zoom <input type="range" min="70" max="275" value="100" step="1"></label><button class="row">Reset</button></footer>`, i.append(t), t.showModal();
  const r = _i(), n = r.domElement, a = t.querySelector(".spin"), l = t.querySelector("input"), [h, d] = t.querySelectorAll("button"), p = new c.Scene(), u = new c.PerspectiveCamera(26, 1, 0.01, 20);
  ui(p);
  const g = new c.DirectionalLight(16773335, 2.45);
  g.position.set(-1, 1.8, 3.9), p.add(g);
  const f = ci(e), v = new c.Group(), y = new c.Box3().setFromObject(f);
  f.position.sub(y.getCenter(new c.Vector3()));
  const b = y.getSize(new c.Vector3());
  v.add(f), p.add(v), a.append(n);
  let k = 1.19, $ = 0.12, z = 0, M = 0, S = 0;
  n.onpointerdown = (D) => {
    z = D.clientX, M = D.clientY, n.setPointerCapture(D.pointerId);
  }, n.onpointermove = (D) => {
    n.hasPointerCapture(D.pointerId) && (k += (D.clientX - z) * 9e-3, $ = c.MathUtils.clamp($ + (D.clientY - M) * 8e-3, -1.56, 1.56), z = D.clientX, M = D.clientY);
  }, n.onwheel = (D) => {
    D.preventDefault(), l.value = String(Number(l.value) * Math.exp(-D.deltaY * 19e-4));
  }, d.onclick = () => {
    k = 1.19, $ = 0.12, l.value = "100";
  }, h.onclick = () => t.close(), t.onclose = () => t.remove();
  const C = (D) => {
    if (!i.isConnected || !t.open || n.parentNode !== a) {
      n.parentNode === a && (n.onpointerdown = n.onpointermove = n.onwheel = null);
      return;
    }
    if (requestAnimationFrame(C), D - S < 15) return;
    S = D;
    const T = a.clientWidth, L = a.clientHeight;
    if (!T || !L) return;
    const x = Math.min(2, 2560 / Math.max(T, L));
    (n.width !== Math.floor(T * x) || n.height !== Math.floor(L * x)) && r.setSize(T * x, L * x, !1), u.aspect = T / L, u.zoom = Number(l.value) * 0.01, u.position.z = Math.max(b.z / u.aspect, b.y + 0.08, b.z * 0.43) * 2.65, u.updateProjectionMatrix(), v.rotation.set($, k, -0.035, "ZXY"), g.position.x = 2.2 * Math.sin(D * 83e-5), $i.value = D * 1e-3, r.render(p, u);
  };
  requestAnimationFrame(C);
}
const ln = new c.PlaneGeometry(2, 2);
function po(i = !1) {
  const e = new c.ShaderMaterial({ transparent: !0, blending: c.AdditiveBlending, depthWrite: !1, uniforms: { phase: { value: 0 }, seed: { value: 0 }, impact: { value: i } }, vertexShader: `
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
    }` }), t = new c.Mesh(ln, e);
  return t.visible = !1, t.scale.setScalar(i ? 0.34 : 0.24), t;
}
function Wo(i, e, t, o) {
  i.material.uniforms.phase.value = c.MathUtils.clamp((1 - e) / (1 - o), 0, 1), i.material.uniforms.seed.value = t * 2.39996;
}
const V = 1053723, de = 2172722, se = 3686220, Le = 7568775, ge = 14738915, Z = 12974860, Pe = 2697771, To = 7430998, qe = 987928, Xo = /* @__PURE__ */ new Map();
function js(i) {
  const e = Xo.get(i);
  if (e) return e;
  const t = et[i] ?? et[0], o = new c.MeshStandardMaterial({ vertexColors: !0, roughness: 0.74, metalness: 0.06, side: c.DoubleSide });
  return o.userData.textile = !0, o.onBeforeCompile = (s) => {
    s.uniforms.clothTint = { value: new c.Color(t.cloth) }, s.uniforms.plateTint = { value: new c.Color(t.plate) }, s.uniforms.safetyTint = { value: new c.Color(t.tape) }, s.uniforms.lensTint = { value: new c.Color(t.visor) }, s.uniforms.suitStyle = { value: i % 4 }, s.vertexShader = `attribute float panelType; varying float zone; varying vec3 vFabric;
` + s.vertexShader.replace("#include <begin_vertex>", `#include <begin_vertex>
 vFabric=position; zone=panelType;`), s.fragmentShader = `varying float zone; varying vec3 vFabric; uniform vec3 clothTint,plateTint,safetyTint,lensTint; uniform float suitStyle;
` + s.fragmentShader.replace("#include <color_fragment>", `#include <color_fragment>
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
        float twill=sin((uv.x+uv.y)*1060.)*sin((uv.x-uv.y)*607.);
        abrasion=visibleGrain*(rubberGrip?dotGrid*.29:skinGrain*.42+grain*.19)+visibleThread*twill*(napa?.09:.21);
        diffuseColor.rgb=mix(diffuseColor.rgb,clothTint,rubberGrip?.02:.06);
        diffuseColor.rgb*=.87+abrasion;
      }else diffuseColor.rgb*=1.+abrasion*(shell||steel?.38:shield?0.:1.);
    `).replace("#include <roughnessmap_fragment>", `#include <roughnessmap_fragment>
      roughnessFactor=shield?.088:steel?.245:shell?.48+.15*abrasion:.71-.2*abrasion;
      if(glove)roughnessFactor=(rubberGrip?.64:napa?.77:.89)-abrasion*.24;
    `).replace("#include <metalnessmap_fragment>", `#include <metalnessmap_fragment>
      metalnessFactor=shield?.91:steel?.82:shell?.44:.04;
    `).replace("#include <normal_fragment_maps>", `#include <normal_fragment_maps>
      vec3 fibre=dFdx(vViewPosition)+dFdy(vViewPosition);
      if(!shield)normal=normalize(normal+fibre/max(length(fibre),.00001)*abrasion*(shell?.06:.17));
    `).replace("#include <emissivemap_fragment>", `#include <emissivemap_fragment>
      vec3 eyeDir=normalize(vViewPosition);
      float edge=pow(max(0.,1.-abs(dot(normal,eyeDir))),3.);
      if(tape)totalEmissiveRadiance+=safetyTint*.57;
      if(shield){
        vec3 ray=reflect(-eyeDir,normal);
        float sky=smoothstep(-.04,.36,ray.y);
        float tower=fract(sin(floor(ray.x*35.)*17.27)*378.27);
        float facade=step(ray.y,tower*.38-.03);
        float led=step(.76,fract(ray.x*87.))*step(.57,fract(ray.y*53.))*facade;
        float strip=exp(-abs(ray.y-.36+ray.x*.14)*51.);
        totalEmissiveRadiance+=lensTint*(.18+sky*.96+led*.57+strip*1.28)*(1.-.7*facade)+vec3(.44,.67,.91)*(strip+edge);
      }
      totalEmissiveRadiance+=vec3(.028,.046,.069)*edge*(glove?.15:1.);
    `);
  }, Xo.set(i, o), o;
}
function _t(i, e) {
  const t = js(e);
  i.traverse((o) => {
    o instanceof c.Mesh && o.material?.userData?.textile && (o.material = t);
  });
}
class cn {
  parts = [];
  add(e, t) {
    const o = e.index ? e.toNonIndexed() : e;
    o.deleteAttribute("uv");
    const s = new c.Color(t), r = new c.BufferAttribute(new Float32Array(o.attributes.position.count * 3), 3);
    for (let a = 0; a < r.count; a++) r.setXYZ(a, s.r, s.g, s.b);
    o.setAttribute("color", r);
    const n = t === de ? 1 : t === ge ? 2 : t === Z ? 3 : t === Le ? 4 : t === 16711538 ? 5 : t === Pe ? 6 : t === To ? 7 : t === qe ? 8 : 0;
    o.setAttribute("panelType", new c.BufferAttribute(new Float32Array(r.count).fill(n), 1)), this.parts.push(o);
  }
  shell(e, t, o = 0, s = 20) {
    const r = [], n = [];
    for (let h = 0; h < t.length; h++) {
      const [d, p, u, g = 0, f = 0] = t[h];
      for (let v = 0; v < s; v++) {
        const y = v / s * Math.PI * 2, b = o * (Math.sin(y * 5 + h * 0.8) + 0.6 * Math.cos(y * 8 - h * 1.14));
        if (r.push(f + Math.sin(y) * p * (1 + b), d + b * 0.068, g - Math.cos(y) * u * (1 + b)), h === 0) continue;
        const k = (h - 1) * s + v, $ = (h - 1) * s + (v + 1) % s;
        n.push(k, k + s, $, $, k + s, $ + s);
      }
    }
    const a = (t.length - 1) * s;
    for (let h = 1; h < s - 1; h++) n.push(0, h, h + 1, a, a + h + 1, a + h);
    const l = new c.BufferGeometry();
    l.setAttribute("position", new c.Float32BufferAttribute(r, 3)), l.setIndex(n), l.computeVertexNormals(), this.add(l, e);
  }
  pad(e, t, o, s = [0, 0, 0], r = 6e-3) {
    const n = new Ft(...o, 1, r);
    n.rotateX(s[0]), n.rotateY(s[1]), n.rotateZ(s[2]), this.add(n.translate(...t), e);
  }
  patch(e, t, o, s = 9e-3) {
    const r = new c.Shape(t.map(([a, l]) => new c.Vector2(a, l)));
    r.closePath();
    const n = new c.ExtrudeGeometry(r, { depth: s, bevelSegments: 1, bevelSize: 15e-4, bevelThickness: 15e-4 });
    this.add(n.translate(0, 0, o), e);
  }
  visor() {
    const e = (s, r) => {
      const n = Math.abs(s), a = -0.048 + 0.036 * n + 0.021 * Math.exp(-s * s * 54);
      return [0.116 * s, a + (0.032 + 0.013 * n - a) * r, -0.204 + 0.051 * s * s + 8e-3 * (2 * r - 1) ** 2];
    }, t = new c.PlaneGeometry(1, 1, 44, 10), o = t.attributes.position;
    for (let s = 0; s < o.count; s++) o.setXYZ(s, ...e(-2 * o.getX(s), o.getY(s) + 0.5));
    t.computeVertexNormals(), this.add(t, 16711538);
    for (const s of [0, 1]) {
      const r = Array.from({ length: 25 }, (n, a) => e(a / 12 - 1, s));
      this.piping(V, r, 6e-3), this.piping(se, r.map(([n, a, l]) => [n, a - 2e-3, l - 5e-3]), 15e-4);
    }
  }
  oval(e, t, o, s = 0) {
    this.add(new c.SphereGeometry(1, 14, 10).scale(...o).rotateX(s).translate(...t), e);
  }
  piping(e, t, o = 3e-3) {
    const s = new c.CatmullRomCurve3(t.map((r) => new c.Vector3(...r)));
    this.add(new c.TubeGeometry(s, t.length * 3, o, 7, !1), e), this.oval(e, t.at(-1), [o, o, o]);
  }
  stitch(e, t, o = 72e-5, s = 58e-4) {
    const r = new c.CatmullRomCurve3(t.map((a) => new c.Vector3(...a))), n = Math.max(1, Math.floor(r.getLength() / s));
    for (let a = 0; a < n; a++) {
      const l = r.getPointAt(a / n), h = r.getPointAt((a + 0.61) / n), d = new c.CylinderGeometry(o, o, l.distanceTo(h), 5, 1, !0), p = new c.Quaternion().setFromUnitVectors(new c.Vector3(0, 1, 0), h.clone().sub(l).normalize()), u = l.lerp(h, 0.5);
      this.add(d.applyQuaternion(p).translate(u.x, u.y, u.z), e);
    }
  }
  sheet(e, t, o, s) {
    const r = new c.PlaneGeometry(1, 1, t, o), n = r.attributes.position;
    for (let a = 0; a < n.count; a++) n.setXYZ(a, ...s(n.getX(a) + 0.5, n.getY(a) + 0.5));
    r.computeVertexNormals(), this.add(r, e);
  }
  digit(e, t, o) {
    const s = new c.CatmullRomCurve3(t.map((f) => new c.Vector3(...f))), r = [[0, 0.94], [0.13, 1.08], [0.217, 1.025], [0.25, 1.04], [0.283, 0.99], [0.32, 0.93], [0.36, 1.01], [0.43, 1.04], [0.56, 0.915], [0.58, 0.86], [0.601, 0.82], [0.627, 0.86], [0.64, 0.91], [0.71, 0.92], [0.775, 0.88], [0.802, 0.78], [0.83, 0.79], [0.88, 0.8], [0.93, 0.755], [0.972, 0.59], [0.992, 0.35], [1, 0.035]], n = 18, a = [], l = [], h = new c.Vector3(), d = new c.Vector3(), p = new c.Vector3(), u = new c.Vector3();
    for (const [f, [v, y]] of r.entries()) {
      const b = s.getPointAt(v);
      s.getTangentAt(v, d), f || h.set(0, 0, 1), Math.abs(h.dot(d)) > 0.97 && h.set(1, 0, 0), p.crossVectors(d, h).normalize(), h.crossVectors(p, d).normalize();
      for (let k = 0; k < n; k++) {
        const $ = k * 2 * Math.PI / n, z = (D) => Math.sign(D) * Math.pow(Math.abs(D), 0.64 + v * 0.14), M = 1 - 0.18 * Math.max(0, Math.sin($)) * (1 - v);
        if (u.copy(b).addScaledVector(h, z(Math.cos($)) * o * y).addScaledVector(p, z(Math.sin($)) * o * y * M), a.push(u.x, u.y, u.z), !f) continue;
        const S = (f - 1) * n + k, C = (f - 1) * n + (k + 1) % n;
        l.push(S, C, S + n, C, C + n, S + n);
      }
    }
    const g = new c.BufferGeometry();
    g.setAttribute("position", new c.Float32BufferAttribute(a, 3)), g.setIndex(l), g.computeVertexNormals(), this.add(g, e);
  }
  mesh() {
    return new c.Mesh(ct(this.parts), js(0));
  }
}
const Ko = /* @__PURE__ */ new Map();
function Ie(i, e) {
  let t = Ko.get(i);
  if (!t) {
    const o = new cn();
    e(o), t = o.mesh(), Ko.set(i, t);
  }
  return t.clone();
}
const hn = () => Ie("hood", (i) => {
  i.shell(V, [[-0.128, 0.134, 0.123, 0.032], [-0.07, 0.154, 0.147, 0.037], [0.012, 0.15, 0.164, 0.024], [0.09, 0.143, 0.163, 0.012], [0.153, 0.11, 0.128, 0.03], [0.197, 0.052, 0.085, 0.044], [0.21, 0.012, 0.02, 0.055]], 0.036, 28), i.shell(de, [[0.04, 0.148, 0.176, 9e-3], [0.092, 0.147, 0.17, 0.011], [0.165, 0.096, 0.141, 0.04], [0.202, 0.045, 0.089, 0.059], [0.211, 8e-3, 0.023, 0.064]], 0.018, 26), i.piping(se, [[0, 0.047, -0.169], [0, 0.154, -0.109], [0, 0.207, 0.04], [0, 0.16, 0.164], [0, 0.016, 0.195]], 25e-4), i.patch(se, [[-0.099, 0.02], [0.099, 0.02], [0.079, -0.077], [0.034, -0.123], [-0.031, -0.123], [-0.082, -0.081]], -0.15, 0.098), i.patch(V, [[-0.124, 0.05], [0, 0.09], [0.124, 0.05], [0.092, -0.041], [0.03, -0.076], [-0.03, -0.076], [-0.092, -0.041]], -0.164, 0.07), i.patch(1384230, [[-0.091, -0.031], [0, -0.061], [0.091, -0.031], [0.044, -0.111], [0, -0.135], [-0.044, -0.111]], -0.168, 0.044), i.visor(), i.shell(V, [[0.048, 0.144, 0.186, 1e-3], [0.062, 0.148, 0.194, 3e-3], [0.094, 0.139, 0.174, 8e-3], [0.139, 0.116, 0.14, 0.012]], 0.019, 36), i.patch(V, [[-0.038, -0.049], [0, -0.021], [0.038, -0.049], [0.04, -0.083], [0.023, -0.122], [-0.023, -0.122], [-0.04, -0.083]], -0.192, 0.051), i.patch(se, [[-0.031, -0.052], [0, -0.03], [0.031, -0.052], [0.023, -0.076], [-0.023, -0.076]], -0.197, 0.01);
  for (let e = 0; e < 5; e++) i.pad(e === 4 ? Le : se, [0, -0.079 - e * 8e-3, -0.194], [0.051 - e * 4e-3, 35e-4, 4e-3]);
  for (const e of [-1, 1]) {
    i.piping(se, [[0, 0.054, -0.193], [0.076 * e, 0.058, -0.162], [0.128 * e, 0.05, -0.101], [0.143 * e, 0.014, -0.055]], 3e-3), i.piping(de, [[0.093 * e, 0.14, -0.066], [0.136 * e, 0.101, -0.071], [0.159 * e, 0.026, -0.058], [0.164 * e, -0.086, -0.072]], 0.012), i.pad(V, [e * 0.071, -0.077, -0.161], [0.066, 0.072, 0.052], [0.14, -e * 0.38, -e * 0.32], 0.016), i.oval(se, [e * 0.075, -0.077, -0.182], [0.036, 0.035, 0.015]), i.oval(V, [e * 0.075, -0.077, -0.187], [0.03, 0.03, 0.014]);
    for (let t = -3; t <= 3; t++) i.pad(t === 0 ? Le : de, [e * 0.075, -0.077 + t * 6e-3, -0.201 + 8e-4 * t * t], [0.048 - t * t * 2e-3, 28e-4, 3e-3], [0, 0, 0.24 * e]);
    i.pad(Z, [e * 0.105, -0.039, -0.159], [5e-3, 0.014, 6e-3]), i.patch(de, [[e * 0.15, 0.039], [e * 0.1, 0.024], [e * 0.095, -0.047], [e * 0.055, -0.121], [e * 0.162, -0.123]], -0.141, 0.105), i.piping(Z, [[e * 0.118, 0.028, -0.153], [e * 0.104, -0.041, -0.152], [e * 0.068, -0.114, -0.142]], 6e-3), i.piping(se, [[e * 0.08, -0.041, -0.171], [e * 0.044, -0.064, -0.174], [0, -0.126, -0.174]], 4e-3);
    for (let t = 0; t < 3; t++) i.pad(V, [e * (0.046 - t * 5e-3), -0.079 - t * 9e-3, -0.172], [0.021, 4e-3, 4e-3], [0, 0, e * 0.55]);
    i.pad(se, [0.146 * e, 2e-3, -0.018], [0.027, 0.1, 0.079], [0.26, 0, 0], 0.01);
    for (let t = 0; t < 4; t++) i.pad(Le, [0.161 * e, 0.024 - t * 0.013, -0.012], [4e-3, 3e-3, 0.041], [0.26, 0, 0]);
    i.oval(V, [e * 0.139, -6e-3, 0], [0.021, 0.058, 0.043]);
  }
}), dn = () => Ie("jacket", (i) => {
  i.shell(de, [[-0.09, 0.194, 0.145], [0.01, 0.169, 0.13], [0.052, 0.179, 0.147], [0.091, 0.161, 0.132], [0.19, 0.197, 0.133], [0.27, 0.23, 0.155], [0.33, 0.242, 0.145], [0.377, 0.204, 0.123], [0.42, 0.104, 0.108]], 0.045), i.shell(V, [[0.18, 0.199, 0.151], [0.283, 0.242, 0.169], [0.31, 0.237, 0.17], [0.36, 0.196, 0.137]], 0.02), i.shell(Z, [[0.36, 0.118, 0.128], [0.423, 0.159, 0.154], [0.471, 0.164, 0.169]], 0.058), i.shell(V, [[0.337, 0.157, 0.15], [0.385, 0.185, 0.164], [0.415, 0.178, 0.182], [0.443, 0.188, 0.181]], 0.047), i.shell(de, [[0.425, 0.149, 0.153], [0.454, 0.176, 0.162], [0.478, 0.161, 0.148], [0.49, 0.129, 0.124]], 0.047, 34);
  for (const e of [-1, 1]) {
    i.pad(V, [e * 0.065, 0.158, -0.16], [0.114, 0.119, 0.052], [0.05, 0, e * 0.08], 0.012);
    for (let t = 0; t < 4; t++) i.pad(de, [e * 0.065, 0.124 + t * 0.023, -0.189], [0.106, 0.015, 8e-3], [0, 0, e * 0.08]), i.pad(se, [e * 0.062, 0.124 + t * 0.023, -0.194], [3e-3, 0.014, 3e-3]);
    i.pad(Le, [e * 0.137, 0.195, -0.187], [0.037, 0.033, 0.01], [0, 0, -e * 0.19]), i.pad(V, [e * 0.137, 0.195, -0.193], [0.026, 0.018, 6e-3], [0, 0, -e * 0.19]);
    for (let t = 0; t < 7; t++) i.pad(se, [e * (0.155 + 3e-3 * t), 0.304 + 0.012 * t, -0.167], [0.027, 2e-3, 3e-3], [0, 0, -e * 0.19]);
  }
  i.shell(V, [[-0.04, 0.206, 0.153], [0.017, 0.205, 0.157]]), i.pad(Le, [0, -0.011, -0.157], [0.083, 0.049, 0.015]), i.pad(V, [0, -0.011, -0.166], [0.065, 0.033, 0.011]), i.pad(Z, [0, -0.011, -0.173], [0.038, 6e-3, 3e-3]), i.pad(se, [0, 0.212, -0.159], [9e-3, 0.357, 0.01]);
  for (const e of [-1, 1]) {
    i.patch(ge, [[e * 0.061, 0.349], [e * 0.132, 0.392], [e * 0.244, 0.35], [e * 0.194, 0.276], [e * 0.137, 0.266]], -0.152, 0.064), i.pad(V, [e * 0.147, 0.226, -0.151], [0.049, 0.366, 0.022], [0, 0, -e * 0.19]), i.pad(Le, [e * 0.153, 0.261, -0.166], [0.054, 0.064, 0.014], [0, 0, -e * 0.19]), i.pad(V, [e * 0.153, 0.261, -0.176], [0.037, 0.044, 9e-3], [0, 0, -e * 0.19]), i.pad(Z, [e * 0.146, 0.19, -0.17], [0.029, 0.056, 0.012], [0, 0, -e * 0.19]), i.piping(V, [[e * 0.124, 0.382, -0.127], [e * 0.179, 0.411, -0.03], [e * 0.169, 0.328, 0.13], [e * 0.115, 0.117, 0.105]], 0.024), i.piping(V, [[e * 0.072, 0.398, -0.164], [e * 0.061, 0.315, -0.195], [e * 0.079, 0.217, -0.182]], 5e-3), i.pad(Le, [e * 0.079, 0.215, -0.183], [8e-3, 0.037, 8e-3]);
    for (let t = 0; t < 2; t++) i.pad(V, [e * (0.082 + t * 0.072), 0.031, -0.146 + t * 0.033], [0.066, 0.118, 0.062], [0, -e * 0.25, 0], 0.014), i.pad(se, [e * (0.082 + t * 0.072), 0.071, -0.175 + t * 0.033], [0.06, 0.044, 0.024], [0, -e * 0.25, 0]);
    i.pad(ge, [e * 0.049, 0.28, -0.176], [0.016, 0.057, 6e-3], [0, 0, -0.55]);
  }
});
function un(i) {
  return Ie("thigh" + i, (e) => {
    e.shell(de, [[-0.44, 0.079, 0.084], [-0.373, 0.088, 0.09], [-0.347, 0.102, 0.107], [-0.31, 0.091, 0.106], [-0.205, 0.108, 0.122], [-0.115, 0.115, 0.126], [-0.065, 0.106, 0.114], [2e-3, 0.097, 0.096], [0.068, 0.068, 0.068]], 0.043), e.shell(V, [[-0.19, 0.115, 0.129], [-0.155, 0.117, 0.132]]), e.pad(se, [i * 0.096, -0.219, 0], [0.056, 0.184, 0.16], [0.09, 0, i * 0.042], 0.019), e.pad(V, [i * 0.126, -0.169, -5e-3], [0.016, 0.061, 0.159], [0.09, 0, 0]), e.pad(Z, [i * 0.137, -0.15, -0.025], [4e-3, 0.012, 0.077], [0.09, 0, 0]), e.pad(V, [i * 0.065, -0.25, -0.094], [0.04, 0.188, 0.029], [0.03, 0, i * -0.093]), e.pad(Le, [i * 0.063, -0.264, -0.111], [0.039, 0.044, 8e-3]), e.pad(V, [i * 0.063, -0.264, -0.118], [0.023, 0.024, 4e-3]), e.piping(se, [[i * 0.044, -0.06, -0.095], [i * 0.012, -0.208, -0.124], [-i * 0.046, -0.359, -0.087]], 3e-3), e.shell(V, [[-0.381, 0.095, 0.105], [-0.354, 0.106, 0.113]]);
  });
}
function pn(i) {
  return Ie("shin" + i, (e) => {
    e.shell(de, [[-0.39, 0.06, 0.073], [-0.32, 0.074, 0.073], [-0.296, 0.07, 0.07], [-0.234, 0.079, 0.084, 0.013], [-0.146, 0.089, 0.092, 0.013], [-0.066, 0.078, 0.079], [0, 0.081, 0.083], [0.047, 0.07, 0.078]], 0.05), e.oval(V, [0, 0, -0.052], [0.092, 0.108, 0.064]), e.patch(se, [[-0.079, 0.054], [-0.052, 0.093], [0.054, 0.093], [0.079, 0.054], [0.068, -0.053], [0.035, -0.086], [-0.035, -0.086], [-0.068, -0.053]], -0.116, 0.044), e.patch(1382688, [[-0.058, 0.048], [0, 0.068], [0.059, 0.048], [0.047, -0.043], [0, -0.066], [-0.047, -0.043]], -0.12), e.pad(Z, [0, 0.029, -0.124], [0.062, 9e-3, 5e-3]), e.shell(V, [[-0.174, 0.09, 0.097, 0.014], [-0.14, 0.093, 0.099, 0.013]]), e.shell(Z, [[-0.263, 0.08, 0.087, 9e-3], [-0.219, 0.085, 0.091, 0.01]], 0.018), e.pad(V, [i * 0.055, -0.246, -0.059], [0.039, 0.108, 0.018], [0, -i * 0.5, 0]), e.shell(V, [[-0.381, 0.075, 0.078], [-0.316, 0.079, 0.083]]);
  });
}
function mn(i) {
  return Ie("shoe" + i, (e) => {
    e.shell(V, [[-0.083, 0.074, 0.153, -0.069], [-0.055, 0.081, 0.164, -0.065], [-0.04, 0.08, 0.16, -0.065]]), e.shell(ge, [[-0.069, 0.082, 0.162, -0.065], [-0.039, 0.084, 0.166, -0.065], [-0.018, 0.079, 0.154, -0.061]]), e.shell(de, [[-0.022, 0.08, 0.16, -0.061], [6e-3, 0.077, 0.155, -0.061], [0.036, 0.075, 0.128, -0.046], [0.059, 0.071, 0.089, -7e-3], [0.095, 0.075, 0.074, 3e-3]], 0.025), e.pad(V, [0, 9e-3, -0.178], [0.127, 0.05, 0.083], [0.28, 0, 0], 0.023);
    for (let t = 0; t < 5; t++) {
      const o = -0.139 + t * 0.022, s = 0.041 + t * 8e-3;
      e.piping(t === 4 ? Z : ge, [[-0.045, s - 0.012, o], [0, s, o + 4e-3], [0.045, s - 0.012, o + 0.013]], 4e-3);
    }
    for (const t of [-1, 1]) e.pad(ge, [t * 0.066, 0.017, -0.057], [0.02, 0.051, 0.098], [-0.49, 0, 0]), e.pad(Z, [t * 0.079, 0.016, -0.05], [9e-3, 0.019, 0.084], [-0.49, 0, 0]);
    e.pad(Z, [0, 0.071, 0.069], [0.04, 0.068, 0.012]);
  });
}
class Rs {
  model = new c.Group();
  joints = [-1, 1].map((e) => {
    const t = new c.Group(), o = new c.Group(), s = new c.Group();
    return t.add(un(e), o), o.position.y = -0.428, o.add(pn(e), s), s.position.y = -0.397, s.add(mn(e)), { hip: t, knee: o, ankle: s, side: e };
  });
  firstPerson;
  constructor(e = !1) {
    this.firstPerson = e, e ? this.model.add(Ie("waist", (t) => {
      t.shell(V, [[-0.128, 0.175, 0.094], [-0.029, 0.222, 0.153], [0.09, 0.205, 0.148], [0.227, 0.202, 0.152], [0.379, 0.19, 0.156]], 0.036), t.shell(se, [[0.049, 0.221, 0.16], [0.098, 0.213, 0.163]]), t.pad(V, [0, 0.07, -0.16], [0.133, 0.075, 0.037]), t.pad(Le, [0, 0.074, -0.183], [0.081, 0.036, 0.014]);
    })) : this.model.add(Ie("hips", (t) => {
      t.shell(V, [[-0.139, 0.12, 0.099], [-0.094, 0.193, 0.139], [0.011, 0.199, 0.143], [0.083, 0.167, 0.128]], 0.025), t.shell(se, [[0.019, 0.201, 0.154], [0.051, 0.201, 0.156]]);
    }));
    for (const { hip: t } of this.joints) this.model.add(t);
  }
  pose(e, t, o, s = 0, r = 0, n = 0) {
    const a = this.firstPerson ? 0 : Math.max(0, 1 - t - o - s - n);
    this.model.position.y = 0.902 - 0.031 * a - 0.019 * t * Math.abs(Math.cos(e));
    for (const { hip: l, knee: h, ankle: d, side: p } of this.joints) {
      const u = p * Math.sin(e), g = Math.max(0, p * Math.cos(e)), f = 0.14 + a * (0.31 - p * 0.08) + g * 0.99 * t + o * (p < 0 ? 1.12 : 0.59) + s * 0.77 + n * 2.15, v = (this.firstPerson ? 0.37 : 0.07) + p * 0.095 + a * (0.16 - p * 0.32) + t * (u * 0.61 + g * 0.31) + o * (p < 0 ? 1.03 : 0.31) + s * (0.72 + u * 0.42) + n * 1.14;
      l.position.set(p * (this.firstPerson ? 0.135 : 0.106), 0, 0), l.rotation.set(v, p * -0.09, p * (0.063 + 0.054 * a) + r * u * 0.31), h.rotation.x = -f, d.rotation.x = f - v - o * 0.24 - g * t * 0.41, d.rotation.y = -p * 0.055;
    }
  }
}
const bt = 12946242, fn = 1905963, Jo = 16711538;
function Re(i, e, t, o, s, r = 0.021) {
  i.patch(t, o.map(([n, a]) => [e * n, a]), s, r);
}
function vt(i, e, t, o, s, r, n) {
  const a = (l, h) => {
    const d = Math.sin(Math.PI * h), p = s * (0.63 + 0.56 * d) * (1 - h ** 2);
    return [e * (t[0] * (1 - h) + o[0] * h + n * d + l * p), t[1] * (1 - h) + o[1] * h - l * p * 0.38, t[2] * (1 - h) + o[2] * h - 0.023 * d + Math.abs(l) * p * 0.62];
  };
  for (const l of [-1, 1]) i.sheet(r, 4, 12, (h, d) => a(h * l, d));
  i.piping(r === bt ? 16768417 : Le, Array.from({ length: 7 }, (l, h) => a(0, h / 6)), 23e-4);
}
function Fs(i) {
  return i ? Ie("helmet:" + i, (e) => {
    const t = i === Ut || i === 11 || i === 13, o = i === 3 || i === 5 || i === 10, s = i === 1 || i === 4 || i === 7 || i === 9, r = i === 6 || i === 12, n = t ? bt : Le, a = r ? fn : ge;
    e.shell(qe, [[-0.16, 0.086, 0.084], [-0.11, 0.132, 0.118], [-0.014, 0.159, 0.162, 0.014], [0.086, 0.16, 0.17, 0.014], [0.15, 0.132, 0.14, 0.02], [0.2, 0.059, 0.074, 0.022]]), e.shell(a, [[0.048, 0.162, 0.181], [0.084, 0.167, 0.181], [0.132, 0.149, 0.158, 0.016], [0.179, 0.116, 0.129, 0.024], [0.204, 0.074, 0.091, 0.024], [0.219, 0.027, 0.039, 0.025]], 3e-3, 30);
    for (const l of [-1, 1]) {
      const h = 0.04 + l * 5e-3;
      if (e.piping(n, [[l * 0.154, 0.05, -0.067], [l * 0.091, 0.071, -0.157], [0, 0.079, -0.181]], 5e-3), e.piping(de, [[l * 0.085, 0.084, -0.16], [l * 0.088, 0.139, -0.106], [l * 0.065, 0.198, -0.029], [l * 0.072, 0.165, 0.118], [l * 0.117, 0.084, 0.144]], 9e-3), e.pad(V, [l * 0.154, 8e-3, 0], [0.039, 0.137, 0.098], [0.17, 0, 0], 0.017), e.pad(a, [l * 0.172, 0.018, -3e-3], [0.021, 0.096, 0.071], [0.17, 0, 0], 9e-3), e.pad(Z, [l * 0.184, 0.021, -6e-3], [4e-3, 0.012, 0.046], [0.17, 0, 0], 1e-3), Re(e, l, a, [[0.043, -0.119], [0.089, -0.098], [0.152, 8e-3], [0.145, -0.079], [0.074, -0.136]], -0.145, 0.073), !s) {
        Re(e, l, V, [[0, 0.079], [0.145, 0.077], [0.136, -0.049], [0.056, -0.114], [0, -0.134]], -0.173, 0.059), Re(e, l, a, [[2e-3, 0.08], [0.083, 0.112], [0.157, 0.081], [0.141, 0.053], [0.035, 0.018]], -0.19, 0.041), Re(e, l, Jo, [[0.018, 6e-3], [0.129, 0.041], [0.103, 7e-3], [0.041, -0.015]], -0.194, 0.022), Re(e, l, Z, [[0.034, 3e-3], [0.122, 0.033], [0.09, 0.013], [0.048, -2e-3]], -0.197, 3e-3), Re(e, l, a, [[0.041, -0.031], [0.139, h - 0.025], [0.123, -0.053], [0.048, -0.114], [0.012, -0.094]], -0.191, 0.03);
        for (let d = 0; d < 3; d++) e.pad(n, [l * (0.102 - d * 0.018), -0.032 - d * 0.012, -0.195], [7e-3, 0.03, 6e-3], [0, 0, -0.41 * l], 2e-3);
      }
      if (t) {
        const d = i === Ut ? 5 : i === 11 ? 3 : 2;
        for (let p = 0; p < d; p++) {
          const u = i === 13 ? 0.39 : 0.253;
          vt(e, l, [0.105 + p * 6e-3, 0.017 - p * 0.019, -0.132], [0.16 + p * 0.05, u - p * 0.053, 0.058 + p * 0.015], 0.031, p % 2 || i === 13 ? bt : ge, 0.037);
        }
        Re(e, l, bt, [[6e-3, 0.046], [8e-3, 0.141], [0.15, 0.214], [0.077, 0.103]], -0.201);
      } else if (o) {
        for (let d = 0; d < 3; d++) Re(e, l, d === 1 ? de : ge, [[0.111, 0.061 - d * 0.047], [0.182, 0.081 - d * 0.05], [0.239, 0.012 - d * 0.059], [0.135, -4e-3 - d * 0.054]], -0.064, 0.2);
        if (i === 3 && vt(e, l, [0.04, 0.061, -0.202], [0.33, 0.288, -0.082], 0.034, bt, 0.04), i === 5) for (let d = 0; d < 4; d++) vt(e, l, [0.14, 0.068 - d * 0.016, -0.106], [0.237 + d * 0.015, 0.16 - d * 0.069, 0.134], 0.02, d === 1 ? Z : ge, 0.03);
        if (i === 10) for (let d = 0; d < 3; d++) vt(e, l, [0.056 + d * 0.044, 0.069, -0.143], [0.083 + d * 0.087, 0.315 - d * 0.036, -0.018], 0.044, d === 1 ? de : ge, -0.025);
      } else if (r) {
        const d = i === 12 ? 0.278 : 0.358;
        Re(e, l, a, [[0.048, 0.126], [0.116, d - 0.071], [0.197, d], [0.155, 0.044]], -0.103, 0.121), Re(e, l, Z, [[0.102, 0.14], [0.174, d - 0.037], [0.144, 0.122]], -0.108, 4e-3), e.piping(Z, [[0.045 * l, -0.082, -0.195], [0.107 * l, -0.055, -0.191], [0.143 * l, -0.06, -0.113]], 3e-3);
      } else if (i === 2 || i === 8) {
        e.oval(V, [l * 0.103, -0.063, -0.174], [0.062, 0.062, 0.05]);
        for (let d = -3; d <= 3; d++) e.pad(d === 0 ? Z : se, [l * 0.103, -0.06 + 0.011 * d, -0.225], [0.072 - 4e-3 * d * d, 6e-3, 0.014], [0, 0, 0.32 * l]);
        e.piping(de, [[l * 0.129, -0.069, -0.141], [l * 0.188, -0.116, -0.061], [l * 0.19, -0.067, 0.083], [l * 0.134, 0.022, 0.121]], 0.017), i === 8 && e.piping(Z, [[l * 0.18, 0.024, 0], [l * 0.212, 0.155, 0.037], [l * 0.208, 0.191, 0.096]], 6e-3);
      }
    }
    if (s) {
      const l = (h, d) => {
        const p = h * 2 - 1;
        return [0.155 * p, 0.083 - d * (i === 1 ? 0.162 : 0.112) + p * p * 0.024, -0.204 + 0.106 * p * p + 0.016 * (d * 2 - 1) ** 2];
      };
      e.sheet(Jo, 32, 12, l);
      for (const h of [0, 1]) e.piping(V, Array.from({ length: 13 }, (d, p) => l(p / 12, h)), 8e-3);
      for (const h of [-1, 1]) e.pad(de, [h * 0.046, -0.091, -0.16], [0.09, 0.068, 0.07], [0, h * 0.27, h * 0.37], 0.02);
      if (i === 4 && e.shell(de, [[0.082, 0.23, 0.265, -0.025], [0.092, 0.232, 0.264, -0.025], [0.138, 0.158, 0.176]], 6e-3, 36), i === 1 && e.shell(ge, [[0.089, 0.179, 0.209, -0.01], [0.107, 0.172, 0.205], [0.137, 0.14, 0.174]], 4e-3, 36), i === 7) for (const h of [-1, 1]) vt(e, h, [0.153, 0.014, 0.026], [0.185, 0.307, 0.185], 0.018, ge, 0.025);
      if (i === 9) for (let h = -1; h < 2; h++) e.piping(h ? ge : Z, [[h * 0.025, 0.083, -0.18], [h * 0.025, 0.197, -0.107], [h * 0.025, 0.234, 0.067], [h * 0.025, 0.173, 0.153]], 9e-3);
    } else {
      e.patch(t ? ge : se, [[-0.048, -0.045], [0, 0.032], [0.048, -0.045], [0.026, -0.126], [0, -0.148], [-0.026, -0.126]], -0.213, 0.048), (t || o) && e.patch(n, [[-0.025, 0.091], [0, 0.154], [0.025, 0.091], [0, 0.025]], -0.218, 0.045);
      for (const l of [-1, 0, 1]) e.pad(l === 0 ? n : V, [l * 0.012, -0.084, -0.215], [6e-3, 0.069, 5e-3], [0, 0, 0.1 * l]);
      if (i === 2) for (let l = -2; l <= 2; l++) e.pad(l ? V : Z, [0, 0.228 - 0.014 * l * l, 0.025 + l * 0.053], [0.045, 0.066, 0.034], [l * 0.34, 0, 0]);
    }
  }) : hn();
}
function vn(i) {
  return Ie("mantle:" + i, (e) => {
    const t = i === Ut || i === 11 || i === 13, o = i === 3 || i === 5 || i === 10, s = i === 4 || i === 6 || i === 7 || i === 12, r = i === 1 || i === 2 || i === 8 || i === 9, n = t ? bt : se;
    if (s || o) {
      e.shell(de, [[0.339, 0.143, 0.17], [0.371, 0.202, 0.192], [0.405, 0.19, 0.199], [0.437, 0.211, 0.188], [0.477, 0.178, 0.169], [0.49, 0.145, 0.153]], 0.032, 36);
      for (let a = 0; a < 3; a++) e.piping(a === 1 ? Z : V, [[-0.18, 0.418 + a * 9e-3, -0.058], [-0.086, 0.352 + a * 0.021, -0.177], [0.064, 0.369 + a * 0.023, -0.187], [0.192, 0.43 + a * 8e-3, -0.072]], a === 1 ? 3e-3 : 9e-3);
    }
    for (const a of [-1, 1]) {
      if (t || o) {
        const l = o ? 4 : 3;
        for (let h = 0; h < l; h++) {
          const d = 0.43 - h * 0.048, p = 0.305 + 0.018 * h;
          Re(e, a, h % 2 ? de : ge, [[0.16, d - 0.018], [0.255, d + 0.034], [p, d], [p + 0.03, d - 0.071], [0.229, d - 0.09], [0.162, d - 0.062]], -0.132, 0.23), e.piping(n, [[a * 0.174, d - 0.058, -0.134], [a * 0.238, d - 0.088, -0.134], [a * (p + 0.025), d - 0.07, -0.134]], 5e-3);
          for (const u of [0.21, 0.27]) e.oval(h === 1 ? Z : n, [a * u, d - 0.039, -0.14], [7e-3, 7e-3, 4e-3]);
        }
        if (t) for (let h = 0; h < 4; h++) vt(e, a, [0.199, 0.379 - h * 0.021, -0.123], [0.34 + h * 0.024, 0.57 - h * 0.059, -0.014], 0.031, h === 1 ? bt : ge, 0.021);
        if (o) for (let h = 0; h < 4; h++) {
          const d = 5e-3 - h * 0.049;
          Re(e, a, h % 2 ? V : de, [[0.039, d], [0.19, d + 0.02], [0.224 + h * 0.011, d - 0.052], [0.066, d - 0.074]], -0.189, 0.044), e.piping(h ? n : Z, [[0.069 * a, d - 0.068, -0.193], [0.17 * a, d - 0.055, -0.193], [(0.22 + h * 0.011) * a, d - 0.048, -0.193]], 4e-3);
        }
      }
      if (r) {
        for (let l = 0; l < (i === 9 ? 1 : 3); l++) e.pad(ge, [a * (0.244 + 0.031 * l), 0.389 - 0.041 * l, 0], [0.142, 0.092, 0.259], [-0.14, 0, -0.28 * a], 0.024), e.pad(l === 1 ? Z : se, [a * (0.247 + 0.032 * l), 0.387 - 0.041 * l, -0.133], [0.094, 0.012, 8e-3], [0, 0, -0.28 * a]);
        for (let l = 0; l < 3; l++) {
          const h = 0.364 - l * 0.059;
          Re(e, a, l % 2 ? se : ge, [[0.014, h - 0.02], [0.171, h + 0.014], [0.18, h - 0.038], [0.041, h - 0.079], [0.014, h - 0.068]], -0.198, 0.044), e.pad(Z, [a * 0.084, h - 0.025, -0.201], [0.07, 5e-3, 6e-3], [0, 0, 0.24 * a]);
        }
      }
      if (s) {
        const l = (h, d) => {
          const p = (h - 0.5) * 2.1, u = (i === 4 ? 0.31 : i === 12 ? 0.49 : 0.38) * d;
          return [a * ((0.196 + u * 0.23) * Math.cos(p) + 8e-3 * Math.cos(p * 9 + d)), 0.102 - u * (1 - 0.18 * Math.cos(4 * h)) - 0.062 * h, 0.203 * Math.sin(p) + 0.049 * d];
        };
        e.sheet(de, 20, 12, l);
        for (const h of [0.92, 1]) e.piping(h === 1 ? n : Z, Array.from({ length: 11 }, (d, p) => l(p / 10, h)), h === 1 ? 5e-3 : 3e-3);
        if (a === -1 || i === 12) for (let h = 0; h < 3; h++) vt(e, a, [0.179, 0.324 - h * 0.028, -0.105], [0.374, 0.456 - h * 0.052, 0.097], 0.04, h === 1 ? se : ge, 0.014);
      }
      if (t || s) {
        Re(e, a, t ? ge : Pe, [[6e-3, 0.326], [0.197, 0.374], [0.151, 0.249], [0.026, 0.218]], -0.199, 0.054);
        for (const l of [0.26, 0.285, 0.31]) e.pad(l === 0.285 ? Z : n, [0.09 * a, l, -0.204], [0.09, 9e-3, 6e-3], [0, 0, 0.38 * a]);
      }
    }
    e.patch(n, [[-0.043, 0.324], [0, 0.368], [0.043, 0.324], [0, 0.25]], -0.213, 0.044), e.patch(Z, [[-0.021, 0.319], [0, 0.343], [0.021, 0.319], [0, 0.277]], -0.218, 9e-3);
  });
}
function gn() {
  const i = [];
  for (let e = 0; e < 3; e++) for (let t = 0; t < 10 - e; t++) {
    const o = t / (9 - e), s = 1 - 0.18 * e, r = new c.Vector3(0.05 + 0.2 * o, 0.07 + 0.21 * o, 0.15 - 0.026 * e), n = new c.Vector3((0.45 + 0.56 * o + 0.09 * Math.sin(o * Math.PI)) * s, (-0.45 + 1.23 * o) * s + 0.08 * e, 0.3 - 0.043 * e), a = new c.Vector3(0.45 + 0.25 * o, 0.33 + 0.38 * o, 0.29 - 0.057 * e), l = new c.QuadraticBezierCurve3(r, a, n), h = new c.PlaneGeometry(1, 1, 6, 16), d = h.attributes.position, p = [];
    for (let u = 0; u < d.count; u++) {
      const g = d.getX(u) * 2, f = d.getY(u) + 0.5, v = l.getPoint(f), y = l.getTangent(f), b = (0.036 + 0.059 * Math.sin(Math.PI * f)) * (1 - f ** 3) * s;
      v.x += y.y * b * g, v.y -= y.x * b * g, v.z += b * (Math.abs(g) * 0.32 - 0.12) + 3e-3 * t, d.setXYZ(u, v.x, v.y, v.z);
      const k = new c.Color(f < 0.18 || f > 0.89 || Math.abs(g) < 0.01 && e === 2 ? 16760395 : e === 1 ? 12178406 : 16775658);
      k.multiplyScalar(0.71 + f * 0.54 - 0.14 * Math.abs(g)), p.push(k.r, k.g, k.b);
    }
    h.setAttribute("color", new c.Float32BufferAttribute(p, 3)), h.computeVertexNormals(), i.push(h);
  }
  return ct(i);
}
let Zo;
const bn = new c.MeshStandardMaterial({ vertexColors: !0, side: c.DoubleSide, roughness: 0.4, metalness: 0.26, emissive: 1971984 }), yn = new c.MeshStandardMaterial({ color: 16768640, roughness: 0.22, metalness: 0.69, emissive: 16355606, emissiveIntensity: 1.55 }), wn = new c.TorusGeometry(0.181, 7e-3, 8, 64);
function xn() {
  const i = new c.Group();
  i.name = "Angel wings", Zo ??= gn();
  for (const t of [-1, 1]) {
    const o = new c.Mesh(Zo, bn);
    o.position.set(0.085 * t, 0.22, 0.025), o.scale.x = t, i.add(o);
  }
  const e = new c.Mesh(wn, yn);
  return e.position.set(0, 0.852, -0.038), e.rotation.x = Math.PI * 0.46, i.add(e), i;
}
const kn = new c.Vector3(0, -1, 0), Xi = new c.Vector3();
function St(i, e, t, o) {
  Xi.subVectors(t, e), i.position.copy(e), i.scale.y = Xi.length() / o, i.quaternion.setFromUnitVectors(kn, Xi.normalize());
}
const qs = () => Ie("upper arm", (i) => {
  i.shell(de, [[-0.323, 0.066, 0.069], [-0.278, 0.081, 0.073], [-0.245, 0.074, 0.071], [-0.172, 0.092, 0.087], [-0.028, 0.105, 0.102], [0.038, 0.086, 0.084], [0.074, 0.042, 0.042]], 0.052), i.shell(ge, [[-0.132, 0.101, 0.102], [-0.094, 0.11, 0.113], [-0.04, 0.116, 0.111], [0.027, 0.1, 0.104], [0.052, 0.08, 0.08]], 0.022), i.shell(V, [[-0.184, 0.102, 0.101], [-0.14, 0.097, 0.097]]);
  for (const e of [-1, 1]) {
    i.pad(V, [e * 0.109, -0.067, 0], [0.012, 0.094, 0.102], [0.14, 0, 0], 5e-3), i.pad(se, [e * 0.116, -0.067, 0], [7e-3, 0.083, 0.086], [0.14, 0, 0]);
    for (let t = 0; t < 3; t++) i.pad(t === 2 ? Z : ge, [e * 0.121, -0.061 + t * 9e-3, t * 0.01 - 0.01], [4e-3, 0.032, 6e-3], [0.68, 0, 0]);
    for (const t of [-0.095, -0.038]) i.oval(Le, [e * 0.121, t, -0.031], [2e-3, 35e-4, 35e-4]);
  }
  i.shell(Z, [[-0.164, 0.103, 0.103], [-0.154, 0.103, 0.103]]);
}), Ii = () => Ie("sleeve", (i) => {
  i.shell(de, [[-0.321, 0.052, 0.055], [-0.246, 0.061, 0.061], [-0.19, 0.071, 0.074], [-0.136, 0.069, 0.077], [-0.089, 0.08, 0.078], [-0.029, 0.073, 0.076], [0.017, 0.067, 0.067]], 0.054), i.shell(de, [[-0.227, 0.065, 0.067], [-0.199, 0.071, 0.075], [-0.147, 0.082, 0.08], [-0.11, 0.079, 0.084], [-0.066, 0.084, 0.085], [-0.033, 0.079, 0.083]], 0.032), i.shell(V, [[-0.312, 0.058, 0.06], [-0.256, 0.065, 0.064], [-0.23, 0.069, 0.071]], 0.018), i.shell(Z, [[-0.263, 0.069, 0.07], [-0.258, 0.069, 0.071]], 0.01), i.shell(se, [[-0.292, 0.065, 0.066], [-0.282, 0.066, 0.067]]), i.shell(Pe, [[-0.333, 0.047, 0.049], [-0.317, 0.059, 0.059], [-0.307, 0.061, 0.061], [-0.303, 0.059, 0.06], [-0.298, 0.062, 0.063], [-0.285, 0.063, 0.065]], 0.01, 32);
  for (const e of [-0.311, -0.303, -0.297]) i.shell(qe, [[e - 1e-3, 0.063, 0.064], [e + 1e-3, 0.063, 0.064]], 0.01, 32);
  for (const e of [-0.273, -0.266, -0.248, -0.238]) i.shell(2962749, [[e - 1e-3, 0.069, 0.071], [e + 1e-3, 0.069, 0.071]]);
  for (const e of [-1, 1]) {
    i.piping(de, [[e * 0.063, -0.231, 0], [e * 0.079, -0.139, 0], [e * 0.081, -0.047, 0.024]], 5e-3), i.pad(V, [e * 0.064, -0.245, 1e-3], [0.017, 0.06, 0.054], [0.1, 0, -e * 0.13], 6e-3), i.pad(Le, [e * 0.073, -0.246, 1e-3], [5e-3, 0.05, 0.047], [0.1, 0, -e * 0.13]), i.pad(V, [e * 0.077, -0.246, 1e-3], [5e-3, 0.042, 0.041], [0.1, 0, -e * 0.13]);
    for (let t = 0; t < 6; t++) i.pad(t < 4 ? Z : se, [e * 0.082, -0.259 + t * 5e-3, 1e-3], [1e-3, 2e-3, 0.024 - 3e-3 * (t % 3)], [0.1, 0, -e * 0.13]);
    i.pad(V, [0, -0.153, e * 0.078], [0.084, 0.117, 0.014], [-e * 0.075, 0, 0], 6e-3), i.pad(se, [0, -0.157, e * 0.087], [0.071, 0.085, 0.011], [-e * 0.075, 0, 0], 4e-3);
    for (let t = 0; t < 3; t++) i.pad(V, [0, -0.134 - t * 0.013, e * 0.094], [0.044, 6e-3, 3e-3]);
    i.pad(Z, [0.019, -0.178, e * 0.095], [0.024, 7e-3, 3e-3]);
  }
}), We = 10786692;
function Ki(i, e, t, o) {
  const s = new c.CatmullRomCurve3(e.map(([f, v, y]) => new c.Vector3(f, v, y)), !1, "catmullrom", 0.42), r = new c.CatmullRomCurve3(e.map(([, , , f, v]) => new c.Vector3(f, v, 0)), !1, "catmullrom", 0.36), n = (f) => Math.sign(f) * Math.abs(f) ** 0.72, a = new c.Vector3(), l = new c.Vector3();
  function h(f, v, y = 0) {
    s.getPoint(v, a), r.getPoint(v, l);
    const b = n(Math.sin(f)), k = n(Math.cos(f)), $ = Math.sin(Math.PI * v) * (13e-4 * Math.sin(22 * v + 4 * b) + 85e-5 * Math.sin(41 * v - 6 * b)), z = (l.x + y) * b, M = (l.y + y + $) * k;
    return [a.x + z * Math.cos(t) + M * Math.sin(t), a.y + 6e-3 * b * Math.sin(Math.PI * v), a.z + M * Math.cos(t) - z * Math.sin(t)];
  }
  i.sheet(Pe, 44, 32, (f, v) => h((f - 0.5) * Math.PI * 2, v));
  const d = o ? -1 : 1, p = (f, v, y) => h(d * (f * 1.95 - 0.98 + 0.18 * v - 0.11 * Math.sin(v * Math.PI)), 0.16 + 0.63 * v - 0.076 * f + 0.044 * Math.sin(f * Math.PI), y), u = (f, v = 14) => Array.from({ length: v + 1 }, (y, b) => f(b / v));
  i.sheet(To, 26, 23, (f, v) => p(f, v, 19e-4));
  for (const f of [0, 1]) i.piping(qe, u((v) => p(f, v, 2e-3)), 16e-4), i.stitch(We, u((v) => p(0.045 + 0.91 * f, v, 27e-4)), 68e-5, 4e-3), i.piping(qe, u((v) => p(v, f, 2e-3)), 17e-4), i.stitch(We, u((v) => p(v, 0.05 + 0.9 * f, 27e-4)), 7e-4, 42e-4);
  const g = (f, v, y) => p(0.07 + f * 0.86, 0.34 + 0.21 * f + v * (0.52 - 0.21 * f), y);
  i.sheet(qe, 20, 10, (f, v) => g(f, v, 35e-4));
  for (let f = 0; f < 5; f++) {
    const v = 0.02 + f * 0.19;
    i.sheet(f === 0 ? Pe : de, 5, 7, (y, b) => {
      const k = Math.sin(Math.PI * y) * Math.sin(Math.PI * b);
      return g(v + y * 0.162 + 0.04 * b, 0.08 + 0.85 * b, 4e-3 + 3e-3 * k);
    });
  }
  i.stitch(We, u((f) => g(f, 0.02, 43e-4)), 68e-5, 42e-4);
  for (const f of [0, 1]) i.sheet(f ? se : qe, 14, 4, (v, y) => p(0.12 + v * 0.73, 0.13 + 0.087 * f + 0.14 * v + 0.06 * y, 32e-4));
  for (const f of [0, 1, 2]) i.sheet(f === 2 ? Z : Le, 3, 4, (v, y) => p(0.3 + f * 0.08 + v * 0.044 + y * 0.046, 0.16 + 0.14 * y, 45e-4));
  for (const f of [0.865, 0.898]) i.piping(qe, u((v) => h((v - 0.5) * 2.65, f - 0.08 * v, 8e-4)), 14e-4);
}
function Ji(i, e = 0) {
  return Ie("grip" + (e === 1 ? 0 : i) + ":" + e, (t) => {
    if (e !== -1) {
      Ki(t, [[0.069, -0.195, 0.111, 0.018, 0.019], [0.063, -0.168, 0.109, 0.05, 0.044], [0.049, -0.143, 0.085, 0.064, 0.06], [0.039, -0.118, 0.073, 0.065, 0.067], [0.03, -0.092, 0.074, 0.068, 0.058], [0.019, -0.074, 0.074, 0.066, 0.047], [8e-3, -0.055, 0.065, 0.057, 0.039], [3e-3, -0.04, 0.056, 0.046, 0.03], [5e-3, -0.032, 0.053, 0.025, 0.014], [7e-3, -0.031, 0.05, 2e-3, 1e-3]], -0.23, !1);
      for (let o = 0; o < 4; o++) {
        const s = -0.052 - o * 0.033, r = o === 0 ? -0.078 : -0.049 + o * 8e-3;
        t.digit(Pe, [[0.052, s - 0.013, 0.054], [0.063, s - 3e-3, 0.017], [0.055, s, r + 0.024], [0.03, s - 2e-3, r], [3e-3, s - 4e-3, r], [-0.037, s - 5e-3, r + 0.015]], [0.015, 0.017, 0.016, 0.014][o]), t.piping(qe, [[0.068, s - 0.015, 0.039], [0.078, s - 8e-3, 0.018], [0.071, s - 4e-3, r + 0.026], [0.058, s - 4e-3, r + 3e-3]], 15e-4);
      }
      t.digit(Pe, [[-0.021, -0.078, 0.081], [-0.04, -0.064, 0.068], [-0.05, -0.055, 0.044], [-0.051, -0.049, 0.011], [-0.046, -0.041, -0.028]], 0.019), t.stitch(We, [[-0.033, -0.053, 0.091], [-0.052, -0.05, 0.069], [-0.066, -0.047, 0.042], [-0.065, -0.041, 9e-3], [-0.059, -0.035, -0.017]]);
    }
    if (e !== 1) if (i) {
      Ki(t, [[-0.111, -0.109, i + 0.086, 0.019, 0.018], [-0.1, -0.078, i + 0.064, 0.052, 0.044], [-0.079, -0.055, i + 0.016, 0.081, 0.052], [-0.074, -0.037, i, 0.087, 0.049], [-0.071, -0.017, i - 7e-3, 0.076, 0.044], [-0.071, 3e-3, i - 0.021, 0.063, 0.034], [-0.072, 0.019, i - 0.036, 0.045, 0.028], [-0.07, 0.03, i - 0.048, 0.032, 0.02], [-0.068, 0.033, i - 0.06, 1e-3, 1e-3]], -1.27, !0), t.digit(Pe, [[-0.08, 7e-3, i], [-0.084, 0.022, i - 0.031], [-0.073, 0.034, i - 0.069], [-0.063, 0.041, i - 0.103], [-0.057, 0.04, i - 0.139]], 0.021), t.piping(qe, [[-0.105, 0.019, i - 0.026], [-0.098, 0.026, i - 0.05], [-0.089, 0.033, i - 0.078], [-0.076, 0.042, i - 0.119]], 17e-4), t.stitch(We, [[-0.1, 0.03, i - 0.033], [-0.093, 0.037, i - 0.053], [-0.082, 0.042, i - 0.086], [-0.071, 0.049, i - 0.122]]);
      for (let o = 0; o < 4; o++) {
        const s = i - 0.05 + 0.032 * o;
        t.digit(Pe, [[-0.088, -0.049, s + 0.012], [-0.055, -0.065, s], [-0.016, -0.069, s], [0.044, -0.051, s], [0.062, -0.012, s], [0.057, 0.034 - o * 6e-3, s]], o === 3 ? 0.014 : 0.016), t.stitch(We, [[-0.078, -0.069, s], [-0.045, -0.081, s], [-0.011, -0.085, s], [0.034, -0.074, s]]);
      }
    } else {
      Ki(t, [[-0.089, -0.176, 0.059, 0.022, 0.021], [-0.089, -0.148, 0.033, 0.048, 0.045], [-0.081, -0.128, 4e-3, 0.06, 0.044], [-0.077, -0.103, -0.012, 0.059, 0.042], [-0.075, -0.081, -0.018, 0.054, 0.037], [-0.074, -0.061, -0.028, 0.042, 0.032], [-0.071, -0.048, -0.041, 0.028, 0.022], [-0.067, -0.043, -0.055, 0.013, 0.012], [-0.064, -0.042, -0.059, 1e-3, 1e-3]], -1.08, !0), t.digit(Pe, [[-0.075, -0.07, -9e-3], [-0.077, -0.052, -0.036], [-0.067, -0.042, -0.071], [-0.056, -0.037, -0.102], [-0.05, -0.039, -0.134]], 0.0188), t.piping(qe, [[-0.094, -0.057, -0.039], [-0.086, -0.043, -0.066], [-0.073, -0.038, -0.099], [-0.063, -0.039, -0.126]], 165e-5), t.stitch(We, [[-0.092, -0.047, -0.045], [-0.083, -0.036, -0.067], [-0.071, -0.031, -0.098], [-0.062, -0.031, -0.124]]);
      for (let o = 0; o < 4; o++) {
        const s = -0.087 - o * 0.027, r = -0.08 + o * 0.011;
        t.digit(Pe, [[-0.069, s, 9e-3], [-0.081, s, r + 0.033], [-0.061, s - 3e-3, r], [-7e-3, s - 5e-3, r - 5e-3], [0.032, s - 4e-3, r + 1e-3], [0.053, s - 6e-3, r + 0.025]], o === 3 ? 0.0125 : 0.0145);
      }
    }
  });
}
function Do(i, e = !1) {
  return Ie((e ? "bar" : "open") + i, (t) => {
    t.shell(Pe, [[-0.073, 0.04, 0.031, 0.011], [-0.045, 0.051, 0.035, 2e-3], [-0.018, 0.057, 0.032], [0.019, 0.059, 0.03], [0.045, 0.055, 0.024, -4e-3], [0.065, 0.044, 0.015, -8e-3]]), t.stitch(We, [[-0.04, -0.012, 0.03], [-0.027, 0.023, 0.037], [0, 0.029, 0.036], [0.027, 0.023, 0.037], [0.04, -0.012, 0.03]], 85e-5);
    for (let o = 0; o < 4; o++) t.pad(qe, [(o - 1.5) * 0.021, 0.014, 0.039], [0.015, 0.035, 0.01], [0.21, 0, (1.5 - o) * 0.063], 5e-3);
    t.patch(qe, [[-0.045, 0.019], [-0.046, -0.01], [-0.03, -0.034], [0.022, -0.042], [0.045, -0.012], [0.042, 0.016], [0.012, 0.03], [-0.019, 0.028]], 0.022, 0.012);
    for (let o = 0; o < 4; o++) {
      const s = (o - 1.5) * 0.021;
      t.piping(se, [[s, -0.032, 0.035], [s, 1e-3, 0.04], [s * 1.14, 0.038, 0.024]], 3e-3);
    }
    t.patch(To, [[-0.038, 1e-3], [-0.029, -0.028], [0.018, -0.033], [0.04, -0.015], [0.035, 7e-3], [0.012, 0.019], [-0.021, 0.016]], 0.033, 7e-3);
    for (let o = 0; o < 4; o++) {
      const s = i * (o - 1.5) * 0.027, r = [0.087, 0.097, 0.088, 0.07][o], n = [0.014, 0.014, 0.0135, 0.012][o];
      t.digit(Pe, e ? [[s, 0.036, -4e-3], [s, 0.059, -0.032], [s, 0.056, -0.072], [s, 0.025, -0.104], [s, -0.014, -0.106], [s, -0.033, -0.086]] : [[s, 0.036, -4e-3], [s * 1.14, 0.056 + r * 0.29, -9e-3], [s * 1.28, 0.05 + r * 0.79, -0.024], [s * 1.35, 0.043 + r, -0.049]], n), e ? (t.oval(se, [s, 0.057, -0.018], [n * 0.8, 9e-3, 0.015], 0.54), t.piping(We, [[s - n * 0.67, 0.049, 2e-3], [s, 0.052, 2e-3], [s + n * 0.67, 0.049, 2e-3]], 9e-4)) : (t.pad(qe, [s, 0.04, 0.019], [n * 1.76, 0.033, 0.015], [-0.14, 0, -s * 2], 6e-3), t.pad(Pe, [s * 1.14, 0.061 + r * 0.27, 2e-3], [n * 1.58, 0.021, 9e-3], [-0.23, 0, -s * 2], 4e-3), t.stitch(We, [[s - 8e-3, 0.056, 0.011], [s * 1.14 - 8e-3, 0.076, 3e-3], [s * 1.22 - 7e-3, 0.1, -5e-3]], 65e-5, 4e-3)), t.pad(o === 0 ? Z : se, [s, 0.04, 0.03], [0.012, 4e-3, 3e-3]);
    }
    t.shell(Pe, [[-0.054, 9e-3, 0.012, -1e-3, -i * 0.035], [-0.033, 0.021, 0.03, -7e-3, -i * 0.043], [-8e-3, 0.025, 0.023, -0.01, -i * 0.05], [0.015, 9e-3, 0.013, -0.012, -i * 0.054]]), t.digit(Pe, [[-i * 0.04, -0.026, -3e-3], [-i * 0.065, -2e-3, -0.018], e ? [-i * 0.058, -0.045, -0.046] : [-i * 0.089, 0.02, -0.029], e ? [-i * 0.047, -0.022, -0.085] : [-i * 0.103, 0.046, -0.053]], 0.018);
    for (const o of [-1, 1]) t.piping(We, [[o * 0.038, -0.039, 0.025], [o * 0.04, -0.013, 0.032], [o * 0.036, 0.013, 0.034], [o * 0.03, 0.024, 0.033]], 13e-4);
    for (const o of [0, 1]) t.pad(o ? V : Z, [0, -0.015 + o * 0.01, 0.043], [0.04, 5e-3, 3e-3], [0, 0, -0.21]);
  });
}
function Mn() {
  const i = new c.Group(), e = [-1, 1].map((r) => {
    const n = Do(r, !0), a = Ii(), l = qs();
    n.position.set(r * 0.245, 0, 0.055);
    const h = n.position.clone().add(new c.Vector3(0, -0.064, 8e-3));
    return i.add(n, a, l), { side: r, forearm: a, upper: l, wrist: h };
  }), t = new c.Vector3(), o = new c.Vector3();
  function s(r, n) {
    if (i.visible = !!r, !r) return;
    const { x: a, y: l, z: h, yaw: d } = r.anchor;
    i.position.set(a, l, h), i.rotation.y = d;
    for (const { side: p, forearm: u, upper: g, wrist: f } of e) o.set(p * 0.2, n + 1.398 - l, 0.46 - 0.074 * r.lift), t.lerpVectors(o, f, 0.5), t.x += p * (0.075 + 0.125 * r.lift), t.y -= 0.192 * r.lift, t.z += 0.06 * (1 - r.lift), St(g, o, t, 0.32), St(u, t, f, 0.314);
  }
  return { model: i, pose: s };
}
function Yo(i) {
  const e = new c.Group(), t = Ii();
  return St(t, new c.Vector3(i * 0.1, -0.356, 0.155), new c.Vector3(0, -0.057, 0.011), 0.314), e.add(t, Do(i)), e;
}
function _s(i) {
  return [0, -0.29, -0.34, -0.38, -0.389, -0.435, -0.31, -0.362, -0.4, -0.347, 0, -0.377, -0.39, 0, -0.31, -0.302, -0.427, -0.439, -0.31, -0.35][i];
}
function zi(i) {
  const e = _s(i);
  return [e ? new c.Vector3(-0.105, -0.08, e + 0.076) : new c.Vector3(-0.087, -0.143, 0.046), new c.Vector3(0.065, -0.163, 0.109)];
}
function Is(i, e) {
  const t = new c.Group(), o = _s(i.gun);
  if (e) {
    const s = Ji(o, -1);
    s.name = "support", t.add(Ji(o, 1), s);
    const r = [new c.Vector3(-0.48, -0.385, 0.267), new c.Vector3(0.364, -0.356, 0.447)];
    zi(i.gun).forEach((n, a) => {
      const l = Ii();
      l.name = a ? "trigger sleeve" : "support sleeve", St(l, r[a], n, 0.314), t.add(l);
    });
  } else t.add(Ji(o));
  return t;
}
const En = new c.Vector3(-0.48, -0.385, 0.267);
function Sn(i, e) {
  const t = i.getObjectByName("support"), o = i.getObjectByName("support sleeve"), s = zi(e)[0], r = new c.Vector3(), n = new c.Vector3();
  return (a) => {
    const { grasp: l, pull: h, x: d, y: p, z: u, magY: g, magZ: f, tap: v, lock: y, sidearm: b, drum: k, shell: $ } = a, z = $ ? 0.021 : 0;
    r.set(k ? -0.145 : b ? -0.087 : -0.109, g - (b ? 0.038 : 0.026) + z, f + (b ? 0.045 : 0.073)).lerp(s, 1 - l), r.x += d - 0.052 * Math.sin(Math.PI * l), r.y += p + v * 0.081 - 0.027 * Math.sin(Math.PI * l), r.z += u + v * (b ? -0.029 : 0.05), t.rotation.set(-l * 0.14 + 0.25 * h + 0.11 * v, 0.18 * l - 0.17 * h, 0.17 * l - 0.065 * y), t.position.copy(s).applyQuaternion(t.quaternion).negate().add(r), n.copy(En), n.x -= l * 0.093, n.y -= h * 0.21, n.z += l * 0.062, St(o, n, r, 0.314);
  };
}
const Cn = new c.Vector3(), Qo = new c.BoxGeometry(), Tn = new c.MeshBasicMaterial({ color: V }), es = new c.MeshBasicMaterial({ color: 16730663 }), Dn = new c.MeshBasicMaterial({ color: 6745343 });
class Po {
  model = new c.Group();
  body = new c.Group();
  face = new c.Group();
  custom = new c.Group();
  legs = new Rs();
  prop = new c.Group();
  carried = new c.Group();
  bars = new c.Group();
  bar = new c.Mesh(Qo, es);
  flash = po();
  joints = [-1, 1].map((e) => ({ side: e, upper: qs(), hand: Do(e), lower: Ii(), pivot: new c.Vector3(e * 0.226, 0.312, 0), elbow: new c.Vector3(), wrist: new c.Vector3() }));
  grips = zi(0);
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
  feathers;
  wear(e) {
    e !== this.outfit && (this.outfit = e, this.face.clear().add(Fs(e)), this.custom.clear(), e && this.custom.add(vn(e)), e === Ut && !this.feathers && (this.feathers = xn(), this.body.add(this.feathers)), this.feathers && (this.feathers.visible = e === Ut), _t(this.model, e));
  }
  constructor(e = !1) {
    this.hostile = !e, this.model.add(this.body, this.legs.model), this.body.add(dn(), this.custom, this.face, this.prop, this.carried), this.face.position.set(0, 0.565, -0.051), this.face.scale.set(0.79, 0.83, 0.84), this.body.scale.set(0.92, 1, 0.95);
    for (const o of this.joints) this.body.add(o.upper, o.lower, o.hand);
    const t = new c.Mesh(Qo, Tn);
    t.scale.set(1.03, 0.061, 0.022), this.bars.add(t, this.bar), this.bars.position.y = 2.035, e || this.model.add(this.bars), this.wear(0), this.flash.scale.setScalar(0.32);
  }
  pose(e, t, o, s, r, n = !1, a = !1, l = !0, h = 0, d = 1, p) {
    if (this.model.rotation.y = o, this.legs.pose(s, l ? d : 0, a && !t ? 1 : 0, t ? 1 : 0, 0, this.crouch), this.legs.model.position.y -= this.crouch * 0.6, this.body.position.y = this.legs.model.position.y + 0.071 + 4e-3 * Math.sin(2.15 * h), this.body.rotation.z = 0.026 * Math.sin(s) * d + (l ? 0 : 9e-3), this.body.rotation.y = l ? 0.09 * Math.sin(s) * d : 0.14, this.face.rotation.y = -this.body.rotation.y + (l ? 0 : Math.sin(h * 0.93) * 0.115) + (this.hostile ? 0 : 0.19), this.feathers?.visible) {
      const [v, y, b] = this.feathers.children;
      v.rotation.y = 0.31 + Math.sin(h * 1.73) * 0.09, y.rotation.y = -v.rotation.y, b.position.y = 0.854 + 0.012 * Math.sin(h * 2.7);
    }
    this.bars.position.y = 2.035 - this.crouch * 0.6, this.body.rotation.x = this.pitch * 0.21 - this.crouch * 0.13 - (l ? 0.108 : 0.086), this.face.rotation.x = this.pitch * 0.32 - 0.075, this.bars.rotation.y = r - o, this.bar.material = this.shielded ? Dn : es, this.bar.scale.set(this.hp / 100, 0.042, 0.032), this.bar.position.x = (this.hp / 100 - 1) * 0.5;
    const u = [e.gun, yt(e), e.scope, e.mod ?? 0, e.skin ?? 0, +!!e.laser].join(",");
    u !== this.tag && (this.prop.clear(), this.carried.clear(), this.grips = zi(e.gun), this.prop.add(ci(e), Is(e, !1), this.flash), this.carried.add(ci(e)), _t(this.prop, this.outfit), this.tag = u);
    const g = wt(e.gun);
    this.carried.visible = t, this.prop.visible = !t, this.carried.position.set(g ? 0.241 : -0.087, g ? -0.106 : 0.117, g ? 0.039 : 0.272), this.carried.rotation.set(g ? -1.35 : 1.04, g ? 0 : 1.35, 0.17), this.carried.scale.setScalar(0.79);
    const f = l || a ? 0 : 1;
    if (this.prop.position.set(0.097 - f * 0.055, 0.273 + Math.sin(h * 2.7) * 6e-3 - 0.076 * f, g ? -0.477 : -0.364), this.prop.rotation.set(this.pitch * 0.54 + (n ? 0.12 : 0) - 0.044 - f * 0.13, -0.035 + f * (this.hostile ? 0.51 : -0.49), -0.14 * f), this.prop.scale.setScalar(0.76), this.face.position.x = 0, this.face.rotation.z = 0, p) {
      const { shoulder: v, survey: y, examine: b } = p;
      this.body.rotation.y += 0.11 * y - 0.12 * b, this.body.rotation.z += 0.045 * v - 0.043 * b, this.face.position.x = 0.033 * v, this.face.rotation.z = -0.1 * v, this.face.rotation.y += 0.05 * v + 0.052 * y - 0.16 * b, this.face.rotation.x += 0.028 * v - 0.273 * b;
      const k = e.scope > 1 ? 0.448 : g ? 0.482 : 0.47, $ = g && e.scope === 1 ? -0.553 : e.scope === 8 ? -0.432 : -0.396, z = this.prop.position, M = this.prop.rotation;
      z.x += v * (0.018 - z.x) + 0.062 * b, z.y += v * (k - z.y) + 0.128 * b, z.z += v * ($ - z.z) - 0.047 * b, M.x += v * (0.087 - M.x) + 0.013 * y + 0.265 * b, M.y += v * (0.122 - M.y) + 0.075 * y - 0.25 * b, M.z += v * (-0.03 - M.z) + 0.68 * b;
    }
    this.flash.position.set(0, 0.038, (g ? 0.059 : 0.086) - we[e.gun].length), this.flash.visible = n && !t, n && (this.flash.material.uniforms.seed.value = h * 9), this.prop.updateMatrix();
    for (const [v, y] of this.joints.entries()) {
      const { side: b, pivot: k, elbow: $, wrist: z } = y;
      if (y.hand.visible = t, t) z.set(b * 0.225, 0.521 + b * 0.135 * Math.sin(s), -0.32), y.hand.position.copy(z), y.hand.position.y += 0.05, y.hand.rotation.set(-0.26, -b * 0.1, b * 0.17), $.set(b * 0.368, 0.265, -0.164);
      else {
        z.copy(this.grips[v]).applyMatrix4(this.prop.matrix);
        const M = $.lerpVectors(k, z, 0.5), S = Math.sqrt(Math.max(4e-3, 0.307 ** 2 - 0.25 * k.distanceToSquared(z)));
        M.x += b * S * 0.45, M.y -= S * 0.92;
      }
      St(y.upper, k, $, 0.305), St(y.lower, $, z, 0.306);
    }
  }
}
let Zi = "";
function Pn(i) {
  if (!Zi) {
    const e = new c.Scene();
    ui(e);
    const t = _i(), o = new c.OrthographicCamera(-1.6, 1.6, 0.96, -0.96, 0.1, 8);
    o.position.z = 3, et.forEach((s, r) => {
      const n = Fs(r);
      n.rotation.set(0.06, Math.PI - 0.32, 0), n.position.set((r % 5 - 2) * 0.64, (1 - Math.floor(r / 5)) * 0.64 - 0.055, 0), _t(n, r), e.add(n);
    }), t.setSize(800, 480, !1), t.render(e, o), Zi = t.domElement.toDataURL();
  }
  i.querySelectorAll(".swatches button").forEach((e, t) => {
    const o = document.createElement("i");
    o.style.backgroundImage = 'url("' + Zi + '")', o.style.backgroundPosition = t % 5 * 25 + "% " + Math.floor(t / 5) * 50 + "%", e.prepend(o);
  });
}
let Yi;
function $n(i, e, t) {
  const o = _i();
  if (!Yi) {
    const g = new Po(!0), f = new c.Scene();
    ui(f);
    const v = new c.DirectionalLight(16770758, 1.33);
    v.position.set(-0.7, 1.24, 2.4), f.add(v);
    const y = new c.PerspectiveCamera(32, 1, 0.05, 12);
    f.add(g.model), Yi = { scene: f, actor: g, camera: y };
  }
  const { scene: s, actor: r, camera: n } = Yi, a = o.domElement;
  a.onwheel = null, i.append(a), r.wear(t);
  let l = 0, h = !1, d = 2.67, p = 0;
  a.onpointerdown = (g) => {
    p = g.clientX, a.setPointerCapture(g.pointerId);
  }, a.onpointermove = (g) => {
    a.hasPointerCapture(g.pointerId) && (d += (g.clientX - p) * 0.014, p = g.clientX);
  };
  const u = (g) => {
    if (!i.isConnected || a.parentNode !== i) return;
    const f = i.clientWidth, v = i.clientHeight;
    if (f && v) {
      const y = Math.min(2.25, Math.max(1.6, devicePixelRatio));
      (n.aspect !== f / v || a.width !== Math.floor(f * y) || a.height !== Math.floor(v * y)) && (o.setSize(f * y, v * y, !1), n.aspect = f / v, n.updateProjectionMatrix());
      const b = g * 1e-3;
      l += ((h ? 1 : 0) - l) * 0.12;
      const k = !!r.model.getObjectByName("Angel wings")?.visible;
      n.position.set(0, 1.08 + 0.43 * l, Math.max((k ? 4.65 : 3.91) * (1 - l) + 1.51 * l, ((k ? 4.34 : 1.93) * (1 - l) + 1.01 * l) / n.aspect)), n.lookAt(Cn.set(0, 0.838 + 0.56 * l + (k ? 0.125 * (1 - l) : 0), 0)), r.pitch = -0.13, r.pose(e, !1, d, 0, 0, !1, !1, !1, b), o.render(s, n);
    }
    requestAnimationFrame(u);
  };
  return requestAnimationFrame(u), { wear: (g) => r.wear(g), focus: () => h = !h };
}
class zn {
  pointer;
  travel = 0;
  x = 0;
  y = 0;
  edge = 0;
  canvas;
  turn;
  constructor(e, t, o, s) {
    this.canvas = e, this.turn = o, e.addEventListener("pointerdown", (n) => {
      n.button !== 0 || this.pointer !== void 0 || !t() || (e.setPointerCapture(n.pointerId), this.pointer = n.pointerId, this.travel = 0, this.position(n));
    }), e.addEventListener("pointermove", (n) => {
      if (n.pointerId !== this.pointer) return;
      if (!(n.buttons & 1) || !t()) return this.reset();
      const { x: a, y: l } = this;
      this.position(n), this.travel += Math.hypot(this.x - a, this.y - l), o((this.x - a) * 2 * Math.PI / e.clientWidth, (this.y - l) * Math.PI / e.clientHeight);
    });
    const r = (n) => {
      if (n.pointerId !== this.pointer) return;
      const a = n.type === "pointerup" && this.travel < 4 && t();
      this.reset(), a && s?.();
    };
    e.addEventListener("pointerup", r), e.addEventListener("pointercancel", r), e.addEventListener("lostpointercapture", r);
  }
  position(e) {
    const t = this.canvas.clientWidth, o = Math.min(36, t * 0.06);
    this.x = Math.max(0, Math.min(t, e.clientX)), this.y = Math.max(0, Math.min(this.canvas.clientHeight, e.clientY));
    const s = Math.min(this.x, t - this.x);
    this.edge = Math.sign(this.x - t / 2) * Math.max(0, 1 - s / o);
  }
  update(e) {
    this.edge && (this.turn(this.edge * Math.PI * e, 0), this.travel += Math.abs(this.edge) * e * 70);
  }
  reset() {
    const e = this.pointer;
    this.pointer = void 0, this.edge = 0, e !== void 0 && this.canvas.hasPointerCapture(e) && this.canvas.releasePointerCapture(e);
  }
}
function ts(i, e, t) {
  const o = Math.max(0, Math.min(1, (i - e) / (t - e)));
  return o * o * (3 - 2 * o);
}
const Je = (i, e, t, o, s) => ts(i, e, t) - ts(i, o, s);
function An(i) {
  const e = i % 23, t = Je(e, 6.6, 8.35, 10.45, 12.27), o = Je(e, 8.15, 9.23, 9.45, 10.8), s = Je(e, 16.2, 17.89, 19.5, 21.04);
  return { shoulder: t, survey: o, examine: s };
}
function Ln(i, e) {
  const t = Math.max(0, Math.min(e, 1)), o = wt(i), s = at[i] === 4, r = i === 8 || i === 18, n = Je(t, 0, 0.205, 0.78, 1), a = Je(t, 0.036, 0.2, 0.755, 0.971), l = Je(t, 0.208, 0.449, 0.46, 0.704), h = Je(t, 0.256, 0.48, 0.495, 0.634), d = Je(t, 0.624, 0.699, 0.708, 0.77), p = Je(t, 0.735, 0.824, 0.842, 0.953), u = Je(t, 0.32, 0.5, 0.518, 0.62), g = o ? -0.213 : s ? -0.166 : at[i] === 3 ? -0.116 : at[i] === 1 ? -0.22 : -0.181, f = o ? 0.049 : s ? -0.17 : at[i] === 1 ? -0.174 : -0.205, v = (o ? -0.47 : s ? -0.43 : -0.61) * n + 0.058 * d + 0.075 * p, y = (o ? 0.31 : 0.28) * n + 0.073 * h - 0.048 * p, b = -0.071 * l - 0.108 * h - 0.036 * u, k = -(o ? 0.365 : 0.417) * l + 0.01 * d, $ = (o ? 0.05 : 0.118) * l + 0.059 * h;
  return { lift: n, grasp: a, pull: l, sweep: h, lock: d, tap: p, magY: g, magZ: f, roll: v, yaw: y, x: b, y: k, z: $, shell: r, sidearm: o, drum: s };
}
class Bn {
  root = new c.Group();
  runner = new Po(!0);
  halo = new c.Group();
  turn = 0;
  last = 0;
  elapsed = 0;
  reduced = matchMedia("(prefers-reduced-motion: reduce)");
  constructor() {
    const e = new c.Mesh(new c.CylinderGeometry(0.76, 0.805, 0.068, 72), new c.MeshStandardMaterial({ color: 1384234, roughness: 0.48, metalness: 0.65 }));
    e.position.y = -0.037;
    const t = new c.Mesh(new c.CylinderGeometry(0.668, 0.685, 0.016, 72), new c.MeshStandardMaterial({ color: 3955041, roughness: 0.33, metalness: 0.61 }));
    t.position.y = -4e-3, this.root.add(e, t, this.runner.model, this.halo);
    const o = new c.MeshBasicMaterial({ color: new c.Color(6614527).multiplyScalar(3.1) }), s = new c.MeshBasicMaterial({ color: new c.Color(13500212).multiplyScalar(2.4) });
    for (const l of [0.44, 0.688, 0.777]) {
      const h = new c.Mesh(new c.TorusGeometry(l, l === 0.688 ? 0.012 : 3e-3, 8, 90), o);
      h.rotation.x = Math.PI / 2, h.position.y = l > 0.75 ? -0.036 : 7e-3, this.root.add(h);
    }
    for (let l = 0; l < 60; l++) {
      const h = new c.Mesh(new c.BoxGeometry(l % 5 ? 5e-3 : 0.024, 4e-3, l % 5 ? 0.014 : 0.046), l % 5 ? o : s);
      h.rotation.y = l * Math.PI / 30, h.position.set(0.726 * Math.sin(h.rotation.y), 4e-3, 0.726 * Math.cos(h.rotation.y)), this.halo.add(h);
    }
    const r = new c.PointLight(16773079, 6, 3.8, 1.6);
    r.position.set(-1.05, 2.1, 1.45);
    const n = new c.PointLight(6409983, 8, 3.2, 1.5);
    n.position.set(1, 1.78, -0.62);
    const a = new c.PointLight(6352383, 1.15, 1.55);
    a.position.set(0.1, 0.22, 0.59), this.root.add(r, n, a);
  }
  pose(e, t, o, s, r) {
    const n = this.reduced.matches ? 0 : s, a = n - this.last;
    this.elapsed = a > 0.8 || a < 0 ? 0 : this.elapsed + a, this.last = n;
    const l = e.aspect < 0.9;
    e.fov = l ? 44 : 35, e.position.set(0, l ? 0.62 : 0.98, 23), e.rotation.set(0, 0, 0), e.updateProjectionMatrix();
    const h = 4.32, d = 2 * h * Math.tan(e.fov * Math.PI / 360);
    this.root.position.set(d * e.aspect * (l ? 0.16 : e.aspect <= 1.2 ? 0.24 : 0.192), 0.071, e.position.z - h), this.turn += ((r ? 0.21 : 0) - this.turn) * 0.12, this.runner.wear(o), this.runner.pitch = -0.12 + Math.sin(n * 1.6) * 0.035, this.runner.pose(t, !1, 2.74 - Math.atan(this.root.position.x / h) + Math.sin(n * 0.58) * 0.047 + this.turn, 0, 0, !1, !1, !1, n, 1, An(this.elapsed)), this.halo.rotation.y = 0.13 * n;
  }
}
function jn(i, e) {
  const t = new c.Group(), o = e.platforms[0], s = e.platforms[1], r = o.x < s.x, n = e.name === "Helix Station" ? -36.5 : -33;
  t.position.set(r ? 32 : o.x * 0.38, 0, r ? o.z * 0.47 : n), t.rotation.y = r ? -Math.PI / 2 : 0, i.add(t);
  const a = 1516852, l = 6321026, h = 3425105, d = new c.Color(e.accent).getHex(), p = [], u = [], g = new c.BoxGeometry(), f = new c.CylinderGeometry(1, 1, 1, 24);
  function v(M, S, C, D, T, L = !1) {
    const x = new c.Color(T).multiplyScalar(L ? 2.45 : 1), m = new c.BufferAttribute(new Float32Array(M.attributes.position.count * 3), 3);
    for (let w = 0; w < m.count; w++) m.setXYZ(w, x.r, x.g, x.b);
    M.setAttribute("color", m), (L ? u : p).push(M.translate(S, C, D));
  }
  function y(M, S, C, D, T, L, x = a, m = 0, w = !1) {
    v(g.clone().scale(D, T, L).rotateZ(m), M, S, C, x, w);
  }
  function b(M, S, C, D, T, L, x = !1) {
    v(f.clone().scale(D, T, D), M, S, C, L, x);
  }
  function k(M, S, C, D, T, L, x = !1, m = 0) {
    v(new c.TorusGeometry(D, T, 10, 72).rotateX(m), M, S, C, L, x);
  }
  function $(M, S, C, D, T) {
    for (const L of [-1, 1]) y(M, S + L * 0.88, C, D, 0.21, 0.56, T);
    for (let L = 0; L < D / 2; L++) y(M - D * 0.5 + L * 2 + 1, S, C, 0.16, 2.52, 0.23, T, L % 2 ? 0.85 : -0.85);
    y(M, S - 0.88, C + 0.303, D * 0.83, 0.067, 0.05, d, 0, !0);
  }
  function z(M, S) {
    b(M, S * 0.5 - 10, 0, 0.62, S + 20, a), b(M, S + 1.6, 0, 0.12, 3.8, l), b(M, S + 3.58, 0, 0.14, 0.31, 16729648, !0);
    for (let C = -7; C < S; C += 2.6) b(M, C, 0, 0.76, 0.39, h), b(M, C + 0.13, 0, 0.78, 0.073, d, !0);
  }
  switch (e.name) {
    case "Glass Harbor":
      for (const M of [-1, 1]) {
        const S = M * 13, C = M > 0 ? 22 : 14;
        for (const D of [-1, 1]) y(S + D * 1.35, C / 2 - 5, 0, 0.51, C + 10, 1.3, l);
        $(S, C, 0, 24, 9848355), y(S + M * 9, C - 2, 0, 4, 2.4, 2.5, h), y(S, C + 3, 0, 0.31, 6, 0.41, l), y(S, C + 6.04, 0, 0.31, 0.26, 0.45, 16727322, 0, !0);
        for (const D of [-1, 1]) y(S + D * 5, C + 3.1, 0, 0.064, 11.65, 0.064, a, D * 1.08), y(S - M * 7 + D * 1.3, C - 3.5, 0, 0.064, 6, 0.064, a);
        y(S - M * 7, C - 7, 0, 5.6, 2.2, 2.2, h);
        for (let D = -9; D <= 9; D++) y(S - M * 7 + D * 0.28, C - 7, 1.11, 0.083, 2, 0.074, l);
      }
      break;
    case "Copper Canyon":
      for (let M = 0; M < 7; M++) {
        const S = (M - 3) * 6.7, C = 12 + M * 13 % 21;
        b(S, (C - 18) / 2, 0, 2.28, C + 18, 7487018);
        for (let D = -7; D < C; D += 2.8) b(S, D, 0, 2.37, 0.19, h);
        b(S, C - 0.63, 0, 2.42, 0.34, d, !0);
        for (let D = 0; D < 3; D++) b(S, C - D * 0.16, 0, 2.48, 0.107, a);
        for (let D = 0; D < 8; D++) y(S - 1.6 + D * 0.45, C - 2.8, 2.1, 0.14, 3.27, 0.25, l);
      }
      break;
    case "Lotus Market":
      for (let M = 0; M < 4; M++) {
        const S = (M - 1.5) * 11;
        z(S, 22);
        for (let C = 0; C < 3; C++) {
          const D = 5 + 6 * C;
          y(S, D, 0, 10.7, 0.38, 4, a), y(S, D - 0.22, 2, 10.2, 0.11, 0.08, d, 0, !0);
          for (let T = -2; T <= 2; T++) {
            const L = S + T * 1.96, x = D - 2.2 - 0.48 * Math.cos(T);
            b(L, (x + D) / 2, 1.36, 0.032, D - x, a), v(new c.SphereGeometry(0.56, 16, 10).scale(1, 1.59, 1), L, x, 1.36, (T + C) % 2 ? d : 16751180, !0);
            for (const m of [-1, 1]) b(L, x + m * 0.78, 1.36, 0.33, 0.2, a);
          }
        }
      }
      break;
    case "Frost Relay":
      for (let M = -1; M <= 1; M++) {
        const S = 13 * M, C = 13 + (M + 1) * 5;
        y(S, C * 0.5 - 4, -1, 12, C + 21, 2.6, h), k(S, C, 1, 5.55, 0.61, l), k(S, C, 1.53, 5.41, 0.054, d, !0), k(S, C, 1, 1.04, 0.42, a);
        for (let D = 0; D < 15; D++) {
          const T = D * Math.PI * 2 / 15;
          y(S + Math.cos(T) * 3.1, C + Math.sin(T) * 3.1, 0.65, 4.35, 0.96, 0.32, l, T + 0.29);
        }
        for (let D = 0; D < 6; D++) y(S, C - 6.7 - D * 0.59, 0.54, 11, 0.16, 0.29, a);
      }
      break;
    case "Helix Station":
      z(0, 39);
      for (let M = 0; M < 88; M++) {
        const S = M * 0.18;
        for (const C of [-1, 1]) {
          const D = C * 5 * Math.cos(S), T = C * 2.9 * Math.sin(S);
          y(D, M * 0.43 - 4, T, 1.4, 0.37, 0.71, h), y(D, M * 0.43 - 4, T + 0.37, 1.3, 0.09, 0.07, d, 0, !0);
        }
      }
      for (let M = 0; M < 4; M++) k(0, M * 8, 0, 5.7, 0.12, l, !1, Math.PI * 0.5);
      break;
    case "Sunrise Terminal":
      for (const M of [-1, 1]) {
        z(M * 12, 32), b(M * 12, 15, 0, 1.9, 35, h);
        for (let S = 0; S < 4; S++) b(M * 12, 30 + S * 0.62, 0, 2.5 + S * 0.42, 0.63, l), b(M * 12, 30.21 + S * 0.62, 0, 2.6 + S * 0.42, 0.11, d, !0);
      }
      for (const M of [10, 23]) $(0, M, -0.4, 24, h);
      k(0, 24, 1, 8.42, 0.56, a), k(0, 24, 1.53, 8.31, 0.13, d, !0), k(0, 24, 1.48, 7.88, 0.047, 16743751, !0);
      break;
    default:
      for (const M of [-1, 1]) z(M * 14, 22);
      $(0, 17, 0, 28, l), e.launches.length && k(0, 17, 1, 4.5, 0.15, d, !0);
  }
  t.add(new c.Mesh(ct(p), new c.MeshStandardMaterial({ vertexColors: !0, metalness: 0.39, roughness: 0.48 })), new c.Mesh(ct(u), new c.MeshBasicMaterial({ vertexColors: !0 })));
}
class Rn {
  direction = new c.Vector3(-0.57, 0.96, -0.79).normalize();
  view = new c.OrthographicCamera(-46, 46, 46, -46, 1, 160);
  stage = new c.Scene();
  atlas = new c.WebGLRenderTarget(1536, 1536, { format: c.RedFormat, depthTexture: new c.DepthTexture(1536, 1536, c.UnsignedIntType) });
  pending = !0;
  shapes = new c.InstancedMesh(new c.BoxGeometry(), new c.MeshBasicMaterial({ colorWrite: !1, side: c.BackSide }), 64);
  uniforms = { sunDepth: { value: this.atlas.depthTexture }, sunClip: { value: new c.Matrix4() }, sunDir: { value: this.direction }, quality: { value: 0 } };
  constructor() {
    const e = new c.Vector3(0, 10, 0);
    this.view.position.copy(this.direction).multiplyScalar(80).add(e), this.view.lookAt(e), this.view.updateMatrixWorld(), this.uniforms.sunClip.value.multiplyMatrices(this.view.projectionMatrix, this.view.matrixWorldInverse), this.shapes.frustumCulled = !1, this.stage.add(this.shapes);
  }
  layout(e) {
    const t = new c.Matrix4();
    this.shapes.count = e.length, e.forEach(({ x: o, z: s, top: r, bottom: n, w: a, d: l }, h) => {
      t.makeScale(a, r - n, l).setPosition(o, (r + n) * 0.5, s), this.shapes.setMatrixAt(h, t);
    }), this.shapes.instanceMatrix.needsUpdate = !0, this.pending = !0;
  }
  invalidate() {
    this.pending = !0;
  }
  update(e, t) {
    if (this.uniforms.quality.value = t, !this.pending || t === 0) return;
    const o = e.getRenderTarget();
    try {
      e.setRenderTarget(this.atlas), e.clear(), e.render(this.stage, this.view), this.pending = !1;
    } finally {
      e.setRenderTarget(o);
    }
  }
}
const Fn = `uniform float time;\r
uniform sampler2D sky;\r
uniform bool detail;\r
varying vec3 world, faceNormal;\r
varying vec2 tileUv;\r
flat varying vec4 facade;\r
\r
float hash(vec2 p) {\r
  vec3 q=fract(vec3(p.xyx)*vec3(.1031,.103,.0973));\r
  q+=dot(q,q.yzx+33.33);\r
  return fract((q.x+q.y)*q.z);\r
}\r
float band(float x,float width,float aa){\r
  return 1.-smoothstep(width-aa,width+aa,abs(x));\r
}\r
vec3 neon(float id) {\r
  if(id<.5) return vec3(.022,1.08,1.34);\r
  if(id<1.5) return vec3(1.46,.13,.025);\r
  return vec3(.12,.48,1.39);\r
}\r
\r
void main(){\r
  float kind=floor(facade.z), seed=facade.w;\r
  vec3 lightColor=neon(fract(facade.z)*10.);\r
  vec3 view=cameraPosition-world;\r
  float dist=length(view);\r
  vec3 eye=view/max(.01,dist), n=normalize(faceNormal);\r
  vec2 size=facade.xy;\r
  vec2 p=tileUv*size;\r
  vec3 r=reflect(-eye,n);\r
  vec3 reflected=texture2D(sky,vec2(.68+atan(r.x,-r.z)*.47746,clamp(.29+r.y*.76,.03,.98))).rgb;\r
  float fres=1.-clamp(dot(n,eye),0.,1.);\r
  float key=.56+.24*n.x+.39*n.y-.19*n.z;\r
  vec3 steel=vec3(.013,.029,.045)*key+reflected*(.047+.12*fres*fres);\r
  vec3 color=steel;\r
  if(kind<.5){\r
    // Dark glass, recessed rooms, illuminated suspended ceilings and drawn blinds.\r
    vec2 grid=tileUv*max(vec2(1.),floor(size/vec2(1.06+fract(seed)*.55,2.52)+.5));\r
    vec2 id=floor(grid), f=fract(grid);\r
    vec2 pixel=max(fwidth(grid)*.48,vec2(.0001));\r
    float bank=hash(vec2(floor(id.x*.25),id.y)+seed);\r
    float row=hash(vec2(seed,floor(id.y)));\r
    float room=hash(id+seed);\r
    float on=step(.73,bank*.58+row*.4+room*.25);\r
    float brightness=.17+.47*bank+.35*room;\r
    vec3 lamps=mix(vec3(.35,.73,1.),vec3(1.,.51,.192),smoothstep(.38,.72,hash(vec2(id.y,seed))));\r
    float pane=band(f.x-.5,.464,pixel.x)*band(f.y-.56,.325,pixel.y);\r
    float rib=band(f.y-.105,.018,pixel.y);\r
    vec3 glass=vec3(.006,.022,.035)+reflected*(.22+.35*fres+.12*room);\r
    vec2 shift=vec2(dot(eye,vec3(n.z,0.,-n.x)),eye.y)*.45;\r
    vec2 back=f-shift;\r
    float ceiling=band(back.y-.76,.031,pixel.y);\r
    float fill=.07+.39*smoothstep(.24,.91,back.y)+ceiling*.48;\r
    if(detail){\r
      float shutter=smoothstep(.56,.98,room)*.68;\r
      float blinds=1.-smoothstep(.91-shutter-pixel.y,.91-shutter+pixel.y,f.y);\r
      float shade=step(hash(vec2(floor((back.x+id.x)*5.),id.y+seed)),.33);\r
      fill*=mix(.12,1.,blinds)*mix(1.-.84*shade,1.,smoothstep(.26,.51,back.y));\r
      fill*=1.-.63*band(f.x-.52,.018,pixel.x);\r
      float ledge=band(back.y-.36,.019,pixel.y);\r
      float monitor=band(fract(back.x*2.+room)-.5,.18,pixel.x*2.)*band(back.y-.45,.079,pixel.y);\r
      fill*=1.-.84*max(ledge,monitor);\r
      fill+=.065*monitor;\r
    }\r
    glass+=lamps*brightness*(.011+on*fill);\r
    color=mix(steel*.52,glass,pane)+rib*vec3(.015,.026,.033);\r
    float edge=min(p.x,size.x-p.x);\r
    color*=.63+.37*smoothstep(.0,.8,edge);\r
    color+=lightColor*.06*exp(-edge*2.);\r
  }else if(kind==2.){\r
    color=lightColor*(.79+.41*fract(seed)+.44*pow(max(0.,cos(world.y*.55-time)),10.));\r
  }else if(kind==3.){\r
    // Fine animated contour lines on the vertical LED displays.\r
    vec2 q=tileUv-.5;\r
    float phase=q.y*8.+seed+time*.34;\r
    float track=q.x+.37*sin(phase)+.12*sin(phase*1.49);\r
    float thin=abs(track+.072*sin(13.*q.y-time*.43));\r
    float lines=.5+.5*cos(track*120.+q.y*24.);\r
    float wave=exp(-abs(track)*5.7);\r
    float trace=exp(-thin*48.);\r
    vec3 tint=mix(lightColor,vec3(.95,.09,.16),.32+.31*sin(phase));\r
    color=lightColor*(.098+.14*(.5+q.x))+tint*wave*(.31+.38*lines);\r
    color+=trace*mix(lightColor,vec3(1.),.38)*1.36;\r
    float program=mod(floor(seed),4.);\r
    vec2 u=q*vec2(1.,3.82);\r
    vec2 g=vec2(u.x,fract(u.y+.5)-.5);\r
    float radial=length(g);\r
    if(program==1.){\r
      // Three stacked broken rings run at different speeds.\r
      float angle=atan(g.y,g.x+.00001)+time*.62*(1.+floor(u.y+.5)*.24);\r
      float iris=band(radial-.282,.018,.009)*step(-.69,cos(angle*3.));\r
      iris+=band(radial-.202,.006,.003)+band(radial-.345,.018,.01)*step(.45,cos(angle*30.));\r
      color=lightColor*(.023+iris*1.32+exp(-abs(radial-.27)*8.)*.31);\r
      color+=vec3(.78,.89,1.)*band(radial,.072,.012);\r
    }else if(program==2.){\r
      // Swept direction arrows and a vertical progress strip.\r
      float line=fract((u.y-abs(u.x)*.83)*2.1+time*.36);\r
      float fill=smoothstep(.22,.25,line)*step(line,.65)*step(abs(u.x),.34);\r
      color=lightColor*(.081+fill*(.65+.54*cos(q.y*13.+time*2.)));\r
      color+=vec3(.95,.83,.4)*band(q.x-.41,.014,.006)*step(q.y,.43*sin(time*.45));\r
    }else if(program==3.){\r
      float y=fract(u.y*.55+.5)-.5;\r
      float sphere=length(vec2(u.x,y*1.83));\r
      float orbit=length(vec2(u.x,(y+u.x*.133)*7.));\r
      float eclipse=1.-smoothstep(.282,.304,sphere);\r
      color=vec3(.018,.016,.051)+lightColor*(.82*eclipse*(.5+.45*sin(u.y*69.+time))+exp(-abs(sphere-.33)*21.)*.67);\r
      color+=vec3(.5,.81,1.)*band(orbit-.424,.015,.013);\r
    }\r
    color*=.92+.08*cos((q.y+time*.015)*385.);\r
    color+=reflected*.28;\r
  }else if(kind==4.){\r
    color=vec3(4.,.093,.016)*(.38+1.6*pow(max(0.,cos(time*3.+seed)),12.));\r
  }else if(kind==5.){\r
    float slat=band(fract(p.y*5.)-.46,.18,max(.015,fwidth(p.y)*2.5));\r
    color=steel*(.32+.98*slat);\r
  }\r
  float layer=1.-smoothstep(-36.,29.,world.y);\r
  float drift=.5+.24*sin(.105*world.x+time*.079)+.23*cos(.17*world.z-time*.11+world.y*.08);\r
  float haze=.67*smoothstep(15.,159.,dist)+.54*(1.-smoothstep(-52.,4.,world.y));\r
  haze+=layer*(.27+.29*drift)*smoothstep(6.,58.,dist);\r
  vec3 air=mix(vec3(.025,.081,.121),vec3(.083,.16,.22),smoothstep(8.,92.,world.y));\r
  air+=vec3(.26,.084,.025)*pow(max(0.,dot(-eye,normalize(vec3(-.24,.27,-1.)))),14.);\r
  gl_FragColor=vec4(mix(color,air,min(.95,haze)),1.);\r
  #include <colorspace_fragment>\r
}\r
`, qn = `attribute vec4 wall;\r
varying vec3 world, faceNormal;\r
varying vec2 tileUv;\r
flat varying vec4 facade;\r
void main(){\r
  world=position;\r
  faceNormal=normal;\r
  tileUv=uv;\r
  facade=wall;\r
  gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);\r
}\r
`, is = 0, De = 1, Jt = 2, Gs = 3, mo = 4, bi = 5;
class Qi {
  positions = [];
  faces = [];
  uvs = [];
  indices = [];
  center = new c.Vector3();
  rotation = 0;
  hue = 0;
  seed = 0;
  place(e, t, o, s, r) {
    this.center.set(e, 0, t), this.rotation = o, this.hue = s, this.seed = r;
  }
  volume(e, t, o, s, r, n, a, l = 0) {
    const h = s / 2, d = n / 2, p = Math.min(h * 0.84, d * 0.84, l), u = p ? [[p - h, d], [h - p, d], [h, d - p], [h, p - d], [h - p, -d], [p - h, -d], [-h, p - d], [-h, d - p]] : [[-h, d], [h, d], [h, -d], [-h, -d]], g = Math.cos(this.rotation), f = Math.sin(this.rotation), v = (b, k, $, z, M, S) => {
      const [C, D] = u[b];
      this.positions.push(this.center.x + (e + C) * g + (o + D) * f, t + k, this.center.z + (o + D) * g - (e + C) * f), this.uvs.push($, z), this.faces.push(M, r, S + this.hue * 0.1, this.seed);
    }, y = u.length;
    for (let b = 0; b < y; b++) {
      const k = (b + 1) % y, $ = this.positions.length / 3, z = Math.hypot(u[b][0] - u[k][0], u[b][1] - u[k][1]), M = a === Gs && b !== 0 ? De : a;
      v(b, -r / 2, 0, 0, z, M), v(k, -r / 2, 1, 0, z, M), v(k, r / 2, 1, 1, z, M), v(b, r / 2, 0, 1, z, M), this.indices.push($, $ + 1, $ + 2, $, $ + 2, $ + 3);
    }
    for (const b of [-1, 1]) {
      const k = this.positions.length / 3;
      for (let $ = 0; $ < y; $++) v($, b * r / 2, 0.5 + u[$][0] / s, 0.5 + u[$][1] / n, s, a === mo ? mo : De);
      for (let $ = 1; $ < y - 1; $++) this.indices.push(k, k + $ + (b < 0 ? 1 : 0), k + $ + (b < 0 ? 0 : 1));
    }
  }
  build(e) {
    const t = new c.BufferGeometry();
    t.setAttribute("position", new c.Float32BufferAttribute(this.positions, 3)), t.setAttribute("uv", new c.Float32BufferAttribute(this.uvs, 2)), t.setAttribute("wall", new c.Float32BufferAttribute(this.faces, 4)), t.setIndex(this.indices), t.computeVertexNormals();
    const o = new c.Mesh(t, e);
    return o.matrixAutoUpdate = !1, o;
  }
}
const _n = [[-40, -12, 16, 12, 32, 0, 0.32], [38, -14, 14, 13, 46, 0, 0.36], [-26, -40, 12, 11, 26, 1, 0], [24, -41, 13, 10, 37, 1, 0.41], [-8, -46, 10, 9, 10, 0, 0], [43, 8, 15, 12, 19, 1, 0], [-41, 12, 12, 11, 43, 2, 0.48], [37, 30, 12, 10, 31, 2, 0], [-29, 37, 14, 12, 19, 1, 0.37], [16, 44, 16, 11, 48, 0, 0.36], [-8, 43, 11, 10, 32, 2, 0], [-45, -30, 9, 8, 49, 0, 0]];
function In(i, e) {
  const t = new c.ShaderMaterial({ vertexShader: qn, fragmentShader: Fn, uniforms: { sky: { value: e }, time: { value: 0 }, detail: { value: !0 } } });
  let o = 21685;
  const s = () => (o = Math.imul(1664525, o) + 1013904223 >>> 0) / 4294967296, r = new Qi(), n = new Qi(), a = new Qi();
  function l(p, u, g, f, v, y, b, k) {
    const $ = p === r, z = -52, M = y - z, S = f * (0.045 + s() * 0.099), C = v / 2, D = f / 2 - S;
    p.place(u, g, Math.atan2(-u, -g) + (s() - 0.5) * 0.51, b, s() * 60);
    const T = p.volume.bind(p);
    T(0, y - M / 2, 0, f, M, v, is, S);
    const L = s() < 0.5 ? 1 : -1, x = y + 1 + s() * 5;
    T(L * f * 0.39, (x + z) * 0.5, -v * 0.13, f * 0.31, x - z, v * 0.62, De, 0.38), T(L * f * 0.547, y * 0.54, -v * 0.12, 0.16, y * 0.97, v * 0.19, bi), T(0, y + 0.33, 0, f + 0.55, 0.7, v + 0.55, De, S + 0.1), T(0, y + 1.6, -v * 0.09, f * 0.62, 2.1, v * 0.61, bi, 0.32), T(0, y + 2.94, -v * 0.09, f * 0.65, 0.62, v * 0.63, De, 0.4);
    for (const m of [-1, 1]) {
      T(m * D, y - M * 0.5, C, 0.44, M, 0.62, De);
      const w = y * (0.43 + 0.64 * s());
      T(m * D, y - w * 0.5 - 0.5, C + 0.322, 0.105, w, 0.07, Jt), $ && (T(m * f * 0.5, y - M * 0.5, -v * 0.18, 0.55, M, 0.54, De), T(m * (f * 0.5 + 0.29), y * 0.25, -v * 0.18, 0.08, y + 8, 0.15, Jt));
    }
    for (let m = y - 8 - s() * 6; m > -18; m -= 11 + s() * 9) T(0, m, 0, f + 0.64, 0.55, v + 0.64, De, S + 0.12), T(0, m - 0.79, 0, f + 0.22, 1.08, v + 0.22, bi, S + 0.05), $ && (T(0, m - 1.42, 0, f + 0.52, 0.16, v + 0.52, De, S + 0.12), T(-L * f * 0.17, m + 0.27, C + 0.35, f * 0.32, 0.065, 0.08, Jt));
    if ($) {
      for (let m = -2; m <= 2; m++) {
        const w = D * m * 0.34;
        T(w, y - M * 0.5, C, 0.115, M, 0.37, De), T(f / 2, y - M * 0.5, m * v * 0.13, 0.33, M, 0.12, De);
      }
      for (let m = 0; m < 5; m++) T((s() - 0.5) * f * 0.67, y + 1.24, C * 0.79, 0.94, 1.25, 1.1, bi, 0.08);
    }
    for (let m = 0; m < ($ ? 5 : 2); m++) {
      const w = (s() - 0.5) * f * 0.72, E = (s() - 0.5) * v * 0.55, A = y + 4 + s() * (m === 0 ? 10 : 4);
      T(w, (y + A) / 2, E, 0.106, A - y, 0.106, De), T(w, y + 2.54, E, 0.34, 4.35, 0.34, De), m < 2 && T(w, A, E, 0.19, 0.28, 0.19, mo);
    }
    if (k) {
      const m = f * k, w = m * 3.82, E = -L * (D - m / 2 - 0.62), A = y - w / 2 - 3.2;
      T(E, A, C + 0.53, m + 0.52, w + 0.72, 0.72, De, 0.14), T(E, A, C + 0.97, m, w, 0.18, Gs);
      for (const F of [-1, 1]) T(E + F * (m * 0.5 + 0.12), A, C + 0.95, 0.075, w + 0.32, 0.1, Jt), T(E, A + F * (w * 0.5 + 0.12), C + 0.88, m + 0.6, 0.12, 0.43, De);
    }
  }
  for (const [p, u, g, f, v, y, b] of _n) l(r, p, u, g, f, v, y, b);
  for (let p = 0; p < 25; p++) {
    const u = (p + 0.18 * s()) * Math.PI * 2 / 25, g = 62 + s() * 2.5, f = Math.cos(u) > 0.9 ? [17, 45, 21, 30][p % 4] : 13 + s() ** 1.3 * 45;
    l(n, Math.sin(u) * g, -Math.cos(u) * g, 9 + s() * 4, 7 + s() * 3, f, p % 3, p % 4 === 1 ? 0.37 : 0);
  }
  for (let p = 0; p < 34; p++) {
    const u = (p + 0.32 * s()) * Math.PI * 2 / 34, g = 101 + s() * 30;
    if (Math.cos(u) > 0.94 && Math.sin(u) < 0.12) continue;
    const f = 14 + s() ** 1.8 * 66;
    l(a, Math.sin(u) * g, -Math.cos(u) * g, 9 + s() * 8, 9 + s() * 6, f, p % 3, p % 6 === 0 ? 0.34 : 0);
  }
  for (const [p, u, g, f, v] of [[-40, -12, -41, 12, 14], [38, -14, 43, 8, 10], [16, 44, -8, 43, 21], [-26, -40, -8, -46, 6]]) {
    const y = Math.hypot(g - p, f - u);
    r.place((p + g) / 2, (u + f) / 2, Math.atan2(u - f, g - p), 0, s() * 60), r.volume(0, v, 0, y, 2.6, 3, is);
    for (const b of [-1, 1]) r.volume(0, v + 1.4 * b, 0, y, 0.31, 3.8, De), r.volume(0, v - 1.44, b * 1.93, y, 0.09, 0.08, Jt);
    for (let b = 0; b < y; b += 2.8) r.volume(b - y / 2, v, 0, 0.21, 2.8, 3.6, De);
  }
  const h = a.build(t), d = [r.build(t), n.build(t), h];
  return d.forEach((p, u) => p.renderOrder = 10 + u), i.add(...d), (p, u) => {
    t.uniforms.time.value = p, t.uniforms.detail.value = u >= 2, h.visible = u > 0;
  };
}
const Gn = `varying vec3 vDir;\r
uniform sampler2D city;\r
uniform float time;\r
uniform vec3 horizon;\r
float lattice(vec2 p){\r
  vec3 q=fract(p.xyx*vec3(.1031,.103,.0973));\r
  q+=dot(q,q.yzx+33.33);\r
  return fract((q.x+q.y)*q.z);\r
}\r
float cloud(vec2 p){\r
  vec2 i=floor(p),f=fract(p);\r
  f=f*f*f*(f*(f*6.-15.)+10.);\r
  vec4 h=vec4(lattice(i),lattice(i+vec2(1.,0.)),lattice(i+vec2(0.,1.)),lattice(i+1.));\r
  return mix(mix(h.x,h.y,f.x),mix(h.z,h.w,f.x),f.y);\r
}\r
void main(){\r
  vec3 d=normalize(vDir);\r
  float angle=atan(d.x,-d.z)/3.14159265;\r
  vec2 uv=vec2(0.5+angle*1.5+0.18,.21+asin(d.y)*1.08);\r
  float level=uv.y;\r
  uv.y=clamp(level,.01,.992);\r
  vec3 color=texture2D(city,uv).rgb;\r
  vec3 sky=mix(vec3(.021,.065,.114),vec3(.003,.013,.028),smoothstep(.5,1.,d.y));\r
  color=mix(color,sky,smoothstep(.86,1.05,level));\r
  color=mix(vec3(.012,.036,.064),color,smoothstep(-.16,.11,level));\r
  // Desaturate the distant matte below cloud level. Nearby silhouettes, windows\r
  // and their parallax are rendered by the three districts in world space.\r
  float distanceFog=.67*(1.-smoothstep(.13,.48,d.y));\r
  vec3 air=vec3(.043,.115,.179)+vec3(.21,.072,.022)*pow(max(0.,dot(d,normalize(vec3(-.25,.25,-1.)))),15.);\r
  vec3 result=mix(color*1.18,air,distanceFog);\r
  if(d.y>.08){\r
    vec2 p=d.xz/(d.y+.12)*3.+vec2(.023,.007)*time;\r
    float a=cloud(p)*.45+.28*cloud(p*2.2)+.15*cloud(p*5.2)+.08*cloud(p*9.1)+.04*cloud(p*16.);\r
    float halo=pow(max(0.,dot(normalize(vec3(-.23,.22,-1.)),d)),36.);\r
    result+=smoothstep(.08,.54,d.y)*(a-.36)*vec3(.082,.122,.16);\r
    result+=smoothstep(.08,.14,d.y)*vec3(.22,.098,.041)*halo*(1.-a*.7);\r
  }\r
  result+=horizon*(.095+.18*exp(-abs(d.y-.14)*8.));\r
  gl_FragColor=vec4(max(result,vec3(.001)),1.);\r
  #include <colorspace_fragment>\r
}\r
`, On = `attribute vec3 surface;\r
attribute float route;\r
flat varying vec3 panelInfo;\r
varying vec3 world,normalWS;\r
centroid varying vec2 surfaceUv;\r
varying vec2 local;\r
flat varying float kind;\r
void main(){\r
  world=position;\r
  normalWS=normal;\r
  local=uv*surface.xy;\r
  surfaceUv=uv*max(vec2(1.),floor(surface.xy/3.5+.45));\r
  kind=surface.z;\r
  panelInfo=vec3(surface.xy,route);\r
  gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);\r
}\r
`, Un = `uniform sampler2D concrete, service, asphalt, plate, reflectionTex;\r
uniform vec2 dimensions;\r
uniform bool reflectScene,ready;\r
uniform samplerCube buildings;\r
uniform float time,quality;\r
uniform vec3 sunDir,guideColor;\r
uniform mat4 sunClip;\r
uniform highp sampler2D sunDepth;\r
\r
// Use the actual layout as the occluder. Depth is linear in the light's\r
// orthographic projection and filtering is done after the comparison.\r
float daylight(vec3 pos,vec3 n) {\r
  if(quality<.5)return .86;\r
  vec3 q=(sunClip*vec4(pos+.035*n,1.)).xyz*.5+.5;\r
  vec2 sz=vec2(textureSize(sunDepth,0));\r
  vec2 cell=q.xy*sz-.5;\r
  vec2 f=fract(cell);\r
  vec2 uv=(floor(cell)+.5)/sz;\r
  vec2 d=1./sz;\r
  vec4 z=vec4(textureLod(sunDepth,uv,0.).x,textureLod(sunDepth,uv+vec2(d.x,0.),0.).x,\r
    textureLod(sunDepth,uv+vec2(0.,d.y),0.).x,textureLod(sunDepth,uv+d,0.).x);\r
  vec4 lit=smoothstep(vec4(q.z-.0014),vec4(q.z+.0003),z);\r
  return mix(mix(lit.x,lit.y,f.x),mix(lit.z,lit.w,f.x),f.y);\r
}\r
vec2 drops(vec2 uv,float seed) {\r
  vec2 id=floor(uv);\r
  vec3 h=fract(id.xyx*vec3(.1031,.11369,.13787)+seed);\r
  h+=dot(h,h.yzx+19.19);\r
  vec3 r=fract((h.xxy+h.yzz)*h.zyx);\r
  float t=fract(time*(.74+.63*r.z)+r.x+r.z);\r
  vec2 p=fract(uv)-.5-(r.xy-.5)*.24;\r
  float radius=length(p);\r
  float wave=radius-.34*t;\r
  return p/max(.02,radius)*sin(124.*wave)*exp(-abs(wave)*25.)*(1.-t);\r
}\r
float seam(float x,float range,float pixel){\r
  float d=abs(fract(x+.5)-.5);\r
  return (1.-smoothstep(range,range+pixel,d))*min(1.,range/max(pixel,.0001));\r
}\r
varying vec3 world, normalWS;\r
centroid varying vec2 surfaceUv;\r
varying vec2 local;\r
flat varying float kind;\r
flat varying vec3 panelInfo;\r
void main(){\r
  bool ground=kind>1.5;\r
  vec3 n=normalize(normalWS);\r
  vec2 uv=surfaceUv;\r
  vec2 dx=dFdx(uv),dy=dFdy(uv);\r
  vec3 base;\r
  if(kind<.5) base=textureGrad(concrete,uv,dx,dy).rgb;\r
  else if(kind<1.5) base=textureGrad(service,uv,dx,dy).rgb;\r
  else if(kind<2.5) base=textureGrad(asphalt,uv,dx,dy).rgb;\r
  else base=textureGrad(plate,uv,dx,dy).rgb;\r
  // Project onto the face plane. Using XZ on the X-facing walls collapses\r
  // the moisture map into a single stripe, especially visible in highlights.\r
  vec2 weatherUV=ground?world.xz:vec2(n.z*world.x-n.x*world.z,world.y);\r
  vec3 grime=texture2D(asphalt,weatherUV*vec2(.113,.094)).rgb;\r
  grime=grime*.72+.28*texture2D(asphalt,weatherUV.yx*.37+vec2(.5,.2)).rgb;\r
  float wet=smoothstep(.025,.092,grime.r);\r
  vec3 eye=normalize(cameraPosition-world);\r
  float dist=length(cameraPosition-world);\r
  float exposed=daylight(world,n);\r
  float puddle=smoothstep(.04,.112,grime.g*.74+grime.r*.26);\r
  vec2 aa=max(vec2(.0001),fwidth(local));\r
  vec3 tangent=abs(n.x)>.5?vec3(0.,0.,-n.x):vec3(1.,0.,0.);\r
  vec3 bitangent=cross(n,tangent);\r
  vec2 ripple=vec2(0.);\r
  if(ground&&quality>=2.&&dist<19.&&n.y>0.){\r
    ripple=drops(world.xz*1.72,.24);\r
    if(quality>2.5)ripple+=drops(world.zx*2.35+.3,11.75).yx;\r
    ripple*=(1.-smoothstep(8.,19.,dist))*(.15+.85*puddle);\r
  }\r
  float grain=dot(base,vec3(.3,.6,.1));\r
  float closeup=1.-smoothstep(3.,21.,dist);\r
  vec2 slope=vec2(0.);\r
  if(quality>1.5){\r
    vec2 g=vec2(dFdx(grain),dFdy(grain));\r
    vec3 dp1=dFdx(world),dp2=dFdy(world);\r
    vec3 perp1=cross(dp2,n),perp2=cross(n,dp1);\r
    float det=dot(dp1,perp1);\r
    vec3 normalDelta=(perp1*g.x+perp2*g.y)*sign(det)*.008/max(abs(det),.0000001);\r
    slope=clamp(vec2(dot(normalDelta,tangent),dot(normalDelta,bitangent)),vec2(-.17),vec2(.17))*closeup;\r
    if(ground)slope*=.31-.28*puddle;\r
    n=normalize(n-tangent*(slope.x+ripple.x*.016)-bitangent*(slope.y+ripple.y*.016));\r
  }\r
  vec3 R=reflect(-eye,n);\r
  float fres=pow(1.-clamp(dot(eye,n),0.,1.),3.);\r
  // Parallax-correct the skyline probe for the camera's position on the roof.\r
  vec3 probePos=world-vec3(0.,7.,0.);\r
  vec3 sideOfBox=mix(vec3(-1.),vec3(1.),step(vec3(0.),R));\r
  vec3 hit=(vec3(51.,76.,51.)-sideOfBox*probePos)/max(abs(R),vec3(.00001));\r
  vec3 probeDir=probePos+R*max(0.,min(hit.x,min(hit.y,hit.z)));\r
  vec3 refl=vec3(.045,.127,.164);\r
  if(ready) refl=textureLod(buildings,probeDir,ground ? 1.6 : mix(4.6,2.85,kind)).rgb;\r
  vec3 color=base*vec3(.46,.69,.97)*(.58+.35*n.y-.19*n.z+.14*n.x);\r
  float sun=exposed*max(0.,dot(n,sunDir));\r
  vec3 direct=vec3(1.,.61,.32);\r
  color*=mix(vec3(.54,.68,.77),vec3(1.09,1.05,1.),exposed)+direct*sun*.6;\r
  float mist=exp(-max(world.y+cameraPosition.y,0.)*.065);\r
  float haze=1.-exp(-(.009+.009*mist)*dist);\r
  vec3 air=vec3(.058,.148,.209)+vec3(.185,.068,.025)*pow(max(0.,dot(-eye,normalize(vec3(-.25,.25,-1.)))),12.);\r
  if(!ground) {\r
    float edge=smoothstep(0.,.26,local.y);\r
    color*=(.23+.77*edge)*(.7+.3*smoothstep(0.,1.42,local.y));\r
    // Fine relief from the luminance of the actual concrete or steel panel.\r
    vec2 tuv=local*1.93;\r
    vec3 granules=texture2D(asphalt,tuv).rgb;\r
    float grain=dot(granules,vec3(.28,.6,.12));\r
    float mask=1.-smoothstep(1.4,8.,dist);\r
    float rough=clamp((grain-.08)*3.2,-.37,.41);\r
    color*=1.+rough*mask*mix(.94,.58,kind);\r
    color+=refl*mix(.018,.068,kind)*(.52+wet+fres*1.3);\r
    vec2 spacing=panelInfo.xy/max(vec2(1.),floor(panelInfo.xy/vec2(1.7,1.4)+.48));\r
    vec2 panel=local/spacing;\r
    float seamX=seam(panel.x,.003,aa.x/spacing.x);\r
    float seamY=seam(panel.y,.003,aa.y/spacing.y);\r
    color*=1.-max(seamX,seamY)*mix(.28,.65,kind);\r
    float bolt=length((abs(fract(panel)-.5)-.444)*spacing);\r
    color*=1.-.7*(1.-smoothstep(.013,.025+aa.x,bolt))*closeup;\r
    color+=.053*(1.-smoothstep(.002,.008+aa.x,abs(bolt-.022)))*closeup;\r
    color*=1.-.09*wet*(1.-smoothstep(.03,1.28,panelInfo.y-local.y));\r
    float side=min(local.x,panelInfo.x-local.x);\r
    float top=panelInfo.y-local.y;\r
    // Occlusion beneath the cap and soft spill from the linear edge luminaires.\r
    color*=.64+.36*smoothstep(.04,.44,side);\r
    color*=.52+.48*smoothstep(.22,.51,top);\r
    vec3 lamp=mix(vec3(.32,.89,1.),guideColor,panelInfo.z);\r
    color+=lamp*.105*exp(-max(0.,top-.19)*4.9)*smoothstep(.0,.54,side);\r
    color+=vec3(.1,.022,.002)*exp(-length(local.yx-vec2(.21,.17))*4.);\r
  } else {\r
    vec2 wobble=(base.rg-.07)*vec2(.041,.15)*(1.-.94*puddle)+(grime.rg-.08)*.023;\r
    wobble+=ripple*.011+slope*.06;\r
    // Flush service hatches and expansion joints break up the roof at metre scale.\r
    vec2 block=local/(kind<2.5?vec2(4.5,5.):max(vec2(1.),panelInfo.xy/ceil(panelInfo.xy/2.1)));\r
    vec2 width=aa/(kind<2.5?vec2(4.5,5.):vec2(1.65));\r
    float joints=max(seam(block.x,.004,width.x),seam(block.y,.004,width.y));\r
    color*=1.-.59*joints;\r
    float fillet=max(seam(block.x+.006,.002,width.x),seam(block.y+.006,.002,width.y));\r
    color+=fillet*.057;\r
    if(reflectScene&&kind<2.5) {\r
      vec2 suv=gl_FragCoord.xy/dimensions;\r
      suv.y=1.-suv.y;\r
      refl=texture2D(reflectionTex,suv+wobble).rgb;\r
      refl=(2.*refl+texture2D(reflectionTex,suv-wobble*.51).rgb+texture2D(reflectionTex,suv+wobble*.7).rgb)*.25;\r
    }\r
    float strength=(mix(.065,.48,fres)+.27*puddle+.052*wet)*(1.-.71*joints);\r
    color+=.015*(1.-puddle);\r
    color=mix(color*vec3(.6,.9,1.2),refl,strength);\r
    color+=pow(max(0.,dot(R,normalize(vec3(-.25,.25,-1.)))),34.)*vec3(.21,.105,.044)*puddle*exposed;\r
    if(kind>2.5){\r
      vec2 edge=min(local,panelInfo.xy-local);\r
      color+=mix(vec3(.05,.48,.8),guideColor,panelInfo.z)*.074*exp(-min(edge.x,edge.y)*4.);\r
    }\r
    color+=vec3(.024,.07,.07)*exp(-abs(abs(world.x)-2.)*1.5)*smoothstep(4.,13.,world.z);\r
  }\r
  vec3 H=normalize(eye+sunDir);\r
  color+=direct*pow(max(0.,dot(H,n)),mix(24.,104.,wet))*sun*(.064+.23*wet);\r
  if(quality>2.5){\r
    vec3 cold=normalize(vec3(19.,9.,13.)-world);\r
    color+=vec3(.05,.21,.38)*pow(max(0.,dot(R,cold)),48.)*wet;\r
    color+=vec3(.165,.071,.024)*pow(max(0.,dot(R,normalize(vec3(-17.,11.,-12.)-world))),32.)*wet;\r
  }\r
  gl_FragColor=vec4(mix(color,air,haze*.60),1.);\r
  #include <colorspace_fragment>\r
}\r
`, Ce = 1055268, ze = 4808049, zt = 13368360, Zt = 11336703, Os = new c.BoxGeometry(), Vn = new c.CylinderGeometry(1, 1, 1, 10);
function yi(i, e = !1) {
  const t = [];
  function o(a, l) {
    const h = new c.Color(l).multiplyScalar(e ? 3.7 : 1), d = new c.BufferAttribute(new Float32Array(a.attributes.position.count * 3), 3);
    for (let p = 0; p < d.count; p++) d.setXYZ(p, h.r, h.g, h.b);
    a.setAttribute("color", d), t.push(a);
  }
  function s(a, l, h, d, p, u, g, f = 0, v = 0) {
    o(Os.clone().scale(d, p, u).rotateZ(f).rotateX(v).translate(a, l, h), g);
  }
  function r(a, l, h, d, p, u, g = 0) {
    o(Vn.clone().scale(d, p, d).rotateX(g).translate(a, l, h), u);
  }
  function n() {
    const a = e ? new c.MeshBasicMaterial({ vertexColors: !0 }) : new c.MeshStandardMaterial({ vertexColors: !0, metalness: 0.6, roughness: 0.43 });
    i.add(new c.Mesh(ct(t), a));
  }
  return { box: s, cylinder: r, finish: n };
}
function Nn(i, e, t, o, s, r, n) {
  const a = document.createElement("canvas");
  a.width = 512, a.height = 192;
  const l = a.getContext("2d");
  l.fillStyle = n ? "#dbeaf3" : "#0a1a21", l.textAlign = "center", l.font = "italic 1000 155px Arial", l.fillText(e, 256, 150, 500);
  for (let p = 0; p < 3400; p++) l.clearRect(Math.random() * 512, Math.random() * 192, Math.random() * 4, Math.random() * 2);
  const h = new c.CanvasTexture(a);
  h.colorSpace = c.SRGBColorSpace;
  const d = new c.Mesh(new c.PlaneGeometry(r, r * 0.375), new c.MeshBasicMaterial({ map: h, transparent: !0, opacity: 0.67, depthWrite: !1 }));
  d.position.set(t, o, s), i.add(d);
}
function Hn(i) {
  const e = [];
  for (let l = 0; l < 8e3; l++) {
    const h = Math.random() * 68 - 34, d = Math.random() * 39, p = Math.random() * 68 - 34;
    e.push(h, d, p, h + 0.018, d + 0.22, p);
  }
  const t = new c.BufferGeometry();
  t.setAttribute("position", new c.Float32BufferAttribute(e, 3));
  const o = new c.LineSegments(t, new c.ShaderMaterial({ uniforms: { time: { value: 0 } }, transparent: !0, depthWrite: !1, blending: c.AdditiveBlending, vertexShader: `uniform float time;varying float fade;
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
  i.add(o);
  const s = [];
  function r(l, h, d, p, u, g = 1) {
    const f = new c.Color(h).multiplyScalar(g), v = new c.BufferAttribute(new Float32Array(l.attributes.position.count * 3), 3);
    for (let y = 0; y < v.count; y++) v.setXYZ(y, f.r, f.g, f.b);
    l.setAttribute("color", v), s.push(l.translate(d, p, u));
  }
  r(new Ft(1.86, 0.54, 4.52, 1, 0.235), 4613242, 0, 0, 0), r(new Ft(1.58, 0.65, 2.77, 2, 0.315).rotateX(0.09), 730424, 0, 0.37, -0.14), r(new Ft(1.35, 0.085, 1.56, 1, 0.041), 4086122, 0, 0.698, -0.34);
  for (const l of [-1, 1]) {
    r(new Ft(0.33, 0.31, 3.8, 1, 0.14), 1188660, l * 0.91, 0.06, 0), r(new c.BoxGeometry(0.061, 0.053, 2.45).toNonIndexed(), 7728639, l * 1.08, 0.12, 0.17, 2.1), r(new c.BoxGeometry(0.67, 0.112, 0.12).toNonIndexed(), 12188159, l * 0.48, 0.055, 2.239, 5.3), r(new c.BoxGeometry(0.73, 0.135, 0.12).toNonIndexed(), 16729374, l * 0.48, 0.062, -2.238, 5), r(new c.BoxGeometry(0.12, 0.37, 0.87).rotateX(0.25).toNonIndexed(), 2309450, l * 0.83, 0.346, -1.81);
    for (const h of [-1.34, 1.28]) r(new c.CylinderGeometry(0.442, 0.35, 0.48, 10).toNonIndexed(), 1452343, l * 0.94, -0.182, h), r(new c.CylinderGeometry(0.34, 0.32, 0.115, 10).toNonIndexed(), 3788799, l * 0.94, -0.438, h, 3.8);
  }
  const n = new c.InstancedMesh(ct(s), new c.MeshBasicMaterial({ vertexColors: !0 }), 24);
  n.frustumCulled = !1, n.instanceMatrix.setUsage(c.DynamicDrawUsage);
  const a = new c.Object3D();
  return i.add(n), (l, h) => {
    if (o.material.uniforms.time.value = l, o.visible = h > 0, t.setDrawRange(0, [0, 3200, 8500, 13e3, 16e3][h]), n.visible = h > 0, !!n.visible) {
      n.count = [0, 12, 18, 22, 24][h];
      for (let d = 0; d < n.count; d++) {
        const p = d % 2 ? 1 : -1, u = d * 3.114 + l * p * (0.09 + 0.018 * (d % 4)), g = 76 + d * 0.59;
        a.position.set(g * Math.cos(u), 7 + d * 19 % 28, g * Math.sin(u)), a.rotation.set(0.012 * Math.cos(u * 5), -u + (p < 0 ? Math.PI : 0), p * 0.085, "YXZ"), a.scale.setScalar(0.9 + d % 3 * 0.125), a.updateMatrix(), n.setMatrixAt(d, a.matrix);
      }
      n.instanceMatrix.needsUpdate = !0;
    }
  };
}
function Wn(i, e, t) {
  i.fog = new c.FogExp2(5667986, 95e-4);
  const o = new c.TextureLoader().load("/skyline.webp");
  o.colorSpace = c.SRGBColorSpace, o.wrapS = c.MirroredRepeatWrapping;
  const s = new c.Scene();
  i.add(s);
  const r = In(s, o), n = new c.WebGLCubeRenderTarget(384, { generateMipmaps: !0, minFilter: c.LinearMipmapLinearFilter }), a = new c.CubeCamera(0.35, 380, n);
  a.position.y = 7;
  const l = new Rn();
  let h = !1;
  t.domElement.addEventListener("webglcontextrestored", () => {
    h = !1, l.invalidate();
  });
  const d = Array.from({ length: 4 }, () => {
    const T = new c.Texture();
    return T.wrapS = T.wrapT = c.RepeatWrapping, T.colorSpace = c.SRGBColorSpace, T.anisotropy = 8, T;
  });
  new c.ImageLoader().load("/materials.webp", (T) => {
    const L = Math.floor(T.width / 2), x = Math.floor(T.height / 2);
    d.forEach((m, w) => {
      const E = document.createElement("canvas");
      E.width = L, E.height = x, E.getContext("2d").drawImage(T, w % 2 * L, Math.floor(w / 2) * x, L, x, 0, 0, L, x), m.image = E, m.needsUpdate = !0;
    });
  });
  const p = new c.Mesh(new c.SphereGeometry(290, 32, 20), new c.ShaderMaterial({ uniforms: { city: { value: o }, time: { value: 0 }, horizon: { value: new c.Color(4548745) } }, vertexShader: Ar, fragmentShader: Gn, side: c.BackSide, depthWrite: !1 }));
  p.renderOrder = 13, s.add(p), i.add(new c.HemisphereLight(12446207, 3298421, 1.4));
  const u = new c.DirectionalLight(16760982, 2.4);
  u.position.copy(l.direction), i.add(u);
  const g = new c.DirectionalLight(6933247, 1.15);
  g.position.set(1, 1, 1), i.add(g);
  const f = new c.ShaderMaterial({ uniforms: { ...l.uniforms, guideColor: { value: new c.Color(zt) }, buildings: { value: null }, ready: { value: !1 }, concrete: { value: d[0] }, service: { value: d[1] }, asphalt: { value: d[2] }, plate: { value: d[3] }, reflectionTex: { value: e.reflection.texture }, dimensions: { value: new c.Vector2() }, reflectScene: { value: !0 }, time: { value: 0 } }, vertexShader: On, fragmentShader: Un }), v = new c.Group();
  i.add(v), i.onBeforeRender = (T) => {
    const L = T.getRenderTarget();
    f.uniforms.reflectionTex.value = L === e.reflection ? null : e.reflection.texture, L && f.uniforms.dimensions.value.set(L.width, L.height);
  };
  const y = new c.ShaderMaterial({ vertexShader: Br, fragmentShader: Lr, uniforms: { time: { value: 0 } } }), b = new c.Group();
  i.add(b);
  let k;
  function $(T, L) {
    const { blocks: x, pads: m } = L ?? xt, w = [], { box: E, cylinder: A, finish: F } = yi(T), O = yi(T, !0), ne = yi(v), pe = yi(v, !0), Ee = new c.ShaderMaterial({ transparent: !0, depthWrite: !1, uniforms: {}, vertexShader: "varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}", fragmentShader: "varying vec2 v;void main(){vec2 a=abs(v-.5)*2.;gl_FragColor=vec4(.0,.004,.01,.9*(1.-smoothstep(.65,1.,max(a.x,a.y))));}" }), U = L ? new c.Color(L.accent).getHex() : zt, ce = L?.platforms.length ?? 11;
    if (x.forEach(({ x: G, z: q, w: R, d: _, top: J, bottom: ee }, ve) => {
      const oe = J - ee, Ro = ve % 3 === 2 || ve === 11 || ve === 1, Dt = Os.clone().scale(R, oe, _).translate(G, J - oe / 2, q), pi = new c.BufferAttribute(new Float32Array(Dt.attributes.position.count * 3), 3);
      for (let H = 0; H < pi.count; H++) {
        const K = Dt.attributes.normal, Be = Math.abs(K.getY(H));
        pi.setXYZ(H, K.getX(H) ? _ : R, Be ? _ : oe, Be ? ve || L ? 3 : 2 : Number(Ro));
      }
      if (Dt.setAttribute("surface", pi), Dt.setAttribute("route", new c.BufferAttribute(new Float32Array(pi.count).fill(ve > 0 && ve < ce ? 1 : 0), 1)), !L && ve === 0) {
        v.add(new c.Mesh(Dt, f));
        return;
      }
      if (w.push(Dt), !L && !ee) {
        const H = new c.Mesh(new c.PlaneGeometry(R + 2, _ + 2), Ee);
        H.position.set(G, 0.012, q), H.rotation.x = -Math.PI / 2, v.add(H);
      }
      E(G, J - 0.15, q, R + 0.077, 0.218, _ + 0.077, Ce), E(G, J - 0.044, q, R + 0.11, 0.056, _ + 0.11, ze);
      const ht = L ? ve >= ce ? L.difficulty === "Local" ? 7970252 : 16726036 : ve === ce - 1 ? zt : U : ve <= 10 ? zt : Zt;
      if (L) {
        L.difficulty !== "Local" && E(G, ee - 0.19, q, R * 0.88, 0.38, _ * 0.88, Ce);
        for (const H of [-1, 1]) L.difficulty !== "Local" && E(G + H * R * 0.33, ee - 0.48, q, 0.32, 0.32, _ * 0.82, ze), L.difficulty !== "Local" && O.box(G + H * R * 0.33, ee - 0.65, q, 0.066, 0.025, _ * 0.65, ht), O.box(G + H * (R * 0.5 - 0.16), J + 9e-3, q, 0.053, 0.015, _ - 0.27, ht), O.box(G, J + 9e-3, q + H * (_ * 0.5 - 0.16), R - 0.27, 0.015, 0.053, ht);
        if (ve < ce - 1 && !L.launches.includes(ve)) {
          const H = Mi(L.platforms[ve], L.platforms[ve + 1]), K = new c.Shape();
          K.moveTo(-0.87, -0.57);
          for (const [X, me] of [[0, 0.22], [0.87, -0.57], [0.87, -0.14], [0, 0.65], [-0.87, -0.14]]) K.lineTo(X, me);
          const Be = new c.ShapeGeometry(K), be = new c.MeshBasicMaterial({ color: new c.Color(ht).multiplyScalar(1.7) });
          for (const X of [-0.42, 0.42]) {
            const me = new c.Mesh(Be, be);
            me.rotation.order = "YXZ", me.rotation.set(-Math.PI / 2, H, 0), me.position.set(G - Math.sin(H) * X, J + 0.026, q - Math.cos(H) * X), T.add(me);
          }
        }
      }
      for (const H of [-1, 1]) {
        const K = q + H * (_ / 2 + 0.047), Be = G + H * (R / 2 + 0.047);
        if (O.box(G, J - 0.11, K, R * 0.88, 0.034, 0.024, ht), O.box(Be, J - 0.11, q, 0.024, 0.034, _ * 0.83, ht), !(oe < 1)) {
          if (E(G, ee + 0.16, K, R, 0.32, 0.11, Ce), E(Be, ee + 0.16, q, 0.11, 0.32, _, Ce), E(G, ee + 0.33, K, R, 0.04, 0.12, ze), oe <= 1.26) {
            E(G, J - 0.34, K, R - 0.16, 0.095, 0.096, ze);
            const be = R > _ ? R : _;
            for (let X = -2; X <= 2; X++) R > _ ? E(G + be * 0.13 * X, J - 0.35, K + H * 0.06, 0.135, 0.17, 0.034, 14854722, -0.49) : E(Be + H * 0.06, J - 0.35, q + be * 0.13 * X, 0.034, 0.17, 0.135, 14854722, 0, -0.49);
            for (const X of [-1, 1]) R > _ ? E(G + R * 0.39 * X, 0.116, K, 0.4, 0.232, 0.31, ze) : E(Be, 0.116, q + _ * 0.39 * X, 0.31, 0.232, 0.4, ze);
          }
          for (const be of [-1, 1]) {
            const X = G + (R / 2 - 0.14) * be;
            E(X, ee + oe / 2, K, 0.29, oe - 0.15, 0.105, ze), E(X, ee + oe / 2, K, 0.21, oe - 0.18, 0.13, Ce), O.box(X, J - 0.46, K, 0.06, 0.33, 0.15, ht), O.box(X, ee + 0.19, K, 0.09, 0.11, 0.15, 16736305);
            for (let me = 0.6; me < oe - 0.4; me += 1.36) {
              E(X, ee + me, K, 0.27, 0.11, 0.145, ze);
              for (const Kt of [-1, 1]) A(X + 0.083 * Kt, ee + me, K + H * 0.084, 0.024, 0.038, 9018019, Math.PI / 2);
            }
          }
          if (R > 3 && oe > 2) {
            const be = G + R * 0.33;
            E(be, J - 0.71, K, 0.74, 0.72, 0.126, ze), E(be, J - 0.71, K + H * 0.05, 0.66, 0.64, 0.059, 528150);
            for (let X = 0; X < 6; X++) E(be, J - 0.47 - X * 0.094, K + H * 0.109, 0.61, 0.027, 0.108, 5333357, 0, H * 0.44);
            E(be, J - 0.32, K + H * 0.057, 0.82, 0.054, 0.204, Ce);
            for (const X of [-1, 1]) A(be + X * 0.347, J - 0.69, K + H * 0.076, 0.021, 0.036, 10266278, Math.PI / 2);
            for (let X = 0; X < 5; X++) E(G - R * 0.32 + X * 0.103, ee + 0.165, K + H * 0.06, 0.039, 0.19, 0.019, 15054135, -0.41);
          }
          if (oe > 2.65 && R >= 4) {
            const be = G - R * 0.5 + 0.58;
            E(be, ee + oe * 0.5, K, 0.44, oe - 0.63, 0.046, 2504261);
            for (const me of [-1, 1]) {
              const Kt = be + me * 0.091;
              A(Kt, ee + oe * 0.5, K + H * 0.099, 0.053, oe - 0.79, me === 1 ? 6912384 : 3491925);
              for (let mi = 0.49; mi < oe - 0.39; mi += 1.36) A(Kt, ee + mi, K + H * 0.099, 0.068, 0.084, Ce), A(Kt, ee + mi + 0.034, K + H * 0.099, 0.07, 0.018, 10528934);
            }
            const X = ee + 1.23;
            E(be, X, K + H * 0.108, 0.48, 0.68, 0.189, Ce), E(be, X, K + H * 0.202, 0.398, 0.58, 0.051, 4610404), E(be, X + 0.07, K + H * 0.231, 0.287, 0.28, 0.036, Ce);
            for (let me = 0; me < 3; me++) O.box(be - 0.077 + 0.077 * me, X + 0.083, K + H * 0.252, 0.033, 0.098, 0.019, me ? Zt : 16741939);
            for (const me of [-1, 1]) A(be + me * 0.14, X - 0.197, K + H * 0.234, 0.021, 0.031, 9213851, Math.PI / 2);
          }
          if (oe > 2 && _ > 2.8) for (const be of [-1, 1]) {
            const X = q + be * (_ * 0.5 - 0.25);
            E(Be, ee + oe * 0.5, X, 0.105, oe - 0.36, 0.23, Ce), E(Be + H * 0.059, ee + oe * 0.5, X, 0.064, oe - 0.55, 0.094, ze);
            for (let me = 0.55; me < oe - 0.31; me += 1.66) E(Be + H * 0.063, ee + me, X, 0.118, 0.098, 0.28, ze);
          }
          oe > 4 && (E(Be, ee + oe * 0.5, q - _ * 0.29, 0.13, oe - 0.25, 0.36, Ce), O.box(Be, ee + oe * 0.5, q - _ * 0.29, 0.15, oe * 0.61, 0.046, ve % 2 ? Zt : 16738092));
        }
      }
      if (oe > 1.3 && Nn(T, L && ve >= ce ? "X" : L && ve === ce - 1 ? "END" : !L && ve === 11 ? "PF" : String(ve).padStart(2, "0"), G, Math.max(ee + oe * 0.5, J - 2.5), q + _ * 0.5 + 0.027, Math.min(R * 0.55, 4, oe * 2.15), Ro), oe > 4) {
        for (let H = 1; H < (oe - 0.38) / 3; H++) E(G, J - H * 3, q, R + 0.033, 0.09, _ + 0.033, Ce), E(G, J - H * 3 + 0.039, q, R + 0.047, 0.024, _ + 0.047, ze);
        for (const H of [-1, 1]) for (let K = 0; K < 2; K++) O.box(G + 0.26 * H, J - 0.64 - K * 0.27, q + _ / 2 + 0.045, 0.59, 0.056, 0.03, ht, -H * 0.48);
      }
    }), T.add(new c.Mesh(ct(w), f)), !L) for (const G of [-1, 1]) {
      pe.box(26.65 * G, 0.012, 0, 0.085, 0.018, 60, 16737826), pe.box(0, 0.012, 29.65 * G, 54, 0.018, 0.085, 16737826), ne.box(2.03 * G, 0.014, 14, 0.118, 0.017, 16, ze);
      for (let q = 0; q < 8; q++) pe.box(2.03 * G, 0.027, 9 + q * 1.68, 0.041, 0.013, 0.59, Zt);
      for (const q of [-32, 33]) {
        const R = G * 24;
        E(R, -7, q, 0.6, 50, 0.6, Ce), E(R, 17, q, 0.72, 1.5, 0.72, ze), E(R, 20, q, 0.085, 9, 0.085, Ce), O.box(R, 24.5, q, 0.15, 0.23, 0.15, 16720906), E(R - G * 4, 15, q, 9, 0.24, 0.35, Ce), O.box(R - G * 6, 14.9, q, 3.8, 0.09, 0.38, Zt);
        for (let _ = 0; _ < 3; _++) {
          const J = new c.CatmullRomCurve3([new c.Vector3(R, 16 + _ * 0.55, q), new c.Vector3(R + G * 6, 8 + _ * 1.62, 0), new c.Vector3(R, 15 + _ * 0.92, -q)]);
          T.add(new c.Mesh(new c.TubeGeometry(J, 24, 0.04, 5), new c.MeshBasicMaterial({ color: Ce })));
        }
      }
    }
    for (const { x: G, y: q, z: R } of m) {
      E(G, q + 0.028, R, 3.6, 0.056, 3.6, Ce);
      const _ = new c.Mesh(new c.PlaneGeometry(3.35, 3.35), y);
      if (_.rotation.order = "YXZ", _.rotation.x = -Math.PI * 0.5, L) {
        const J = L.launches[L.pads.findIndex((ee) => ee.x === G && ee.z === R)];
        _.rotation.y = Mi(L.platforms[J], L.checkpoints[J]);
      }
      _.position.set(G, q + 0.06, R), T.add(_);
      for (const J of [-1, 1]) {
        E(G + 1.77 * J, q + 0.08, R, 0.113, 0.11, 3.54, ze);
        for (let ee = -1; ee < 2; ee++) O.box(G + 1.77 * J, q + 0.1, R + 1.2 * ee, 0.12, 0.1, 0.4, zt);
      }
    }
    F(), O.finish(), L || (ne.finish(), pe.finish());
  }
  function z(T) {
    if (b.children.length && k === T) return;
    k = T, l.layout((T ?? xt).blocks), f.uniforms.guideColor.value.set(T?.accent ?? zt);
    const L = (x) => {
      x instanceof c.Mesh && (x.geometry.dispose(), !(x.material === f || x.material === y) && (x.material.map?.dispose(), x.material.dispose()));
    };
    for (const x of [b, v]) x.traverse(L), x.clear();
    $(b, T), T && jn(b, T), p.material.uniforms.horizon.value.set(T?.accent ?? 4548745), h = !1, u.color.set(T?.accent ?? 16760982).lerp(new c.Color(16768956), T ? 0.36 : 0), g.color.set(T ? 16770766 : 6933247);
  }
  const M = new c.Group(), S = new c.Mesh(new c.TorusGeometry(1.19, 0.031, 6, 56), new c.MeshBasicMaterial({ color: new c.Color(13893415).multiplyScalar(3) }));
  M.add(S);
  const C = new c.Mesh(new c.TorusGeometry(1.28, 0.014, 5, 45, Math.PI * 1.55), new c.MeshBasicMaterial({ color: 16449503 }));
  M.add(C), i.add(M);
  const D = Hn(i);
  return { ground: v, setCourse: z, update(T, L, x) {
    if (l.update(t, x), D(T, x), r(T, x), p.material.uniforms.time.value = T, !h && o.image) {
      const w = t.autoClear;
      t.autoClear = !0;
      try {
        a.update(t, s), i.environment = n.texture, i.environmentIntensity = 0.58, f.uniforms.buildings.value = n.texture, f.uniforms.ready.value = h = !0;
      } finally {
        t.autoClear = w;
      }
    }
    if (f.uniforms.reflectScene.value = !k && x >= 2, f.uniforms.time.value = y.uniforms.time.value = T, M.visible = L >= 0, !M.visible) return;
    const m = (k ?? xt).checkpoints[L];
    M.position.set(m.x, m.top + 1.32, m.z), M.rotation.y = k ? Mi(k.platforms[L], m) : Math.sin(T * 1.6) * 0.38, C.rotation.z = T * 2;
  } };
}
class Xn {
  model = new c.Group();
  plates = [];
  raycaster = new c.Raycaster();
  white = new c.Color(15003373);
  constructor() {
    const e = new c.MeshStandardMaterial({ color: 4739421, roughness: 0.48, metalness: 0.58 }), t = [15859505, 1383200, 16736314, 1318446];
    for (const [o, s, r] of [[-8, 1.58, 28], [-5, 2.52, 27], [-3, 3.54, 27.5], [0, 2.99, 27.5], [3, 3.54, 27.5], [5, 2.52, 27], [8, 1.58, 28]]) {
      const n = Math.abs(o) <= 3 ? 2 : 0, a = new c.Group();
      a.position.set(o, s, r), a.rotation.y = Math.atan2(-o, 21 - r);
      const l = new c.Mesh(new c.BoxGeometry(0.115, s - n, 0.16), e);
      l.position.set(0, -(s - n) * 0.5, -0.11);
      const h = new c.Mesh(new c.CylinderGeometry(0.63, 0.63, 0.123, 48), e);
      h.rotation.x = Math.PI / 2, h.position.z = -0.064;
      const d = new c.Mesh(new c.CircleGeometry(0.586, 56), new c.MeshBasicMaterial({ color: this.white }));
      a.add(l, h, d);
      for (let p = 0; p < 4; p++) {
        const u = new c.Mesh(new c.RingGeometry([0, 0.148, 0.315, 0.5][p], [0.124, 0.273, 0.454, 0.56][p], 48), new c.MeshBasicMaterial({ color: t[p] }));
        u.position.z = 6e-3, d.add(u);
      }
      this.model.add(a), this.plates.push(d);
    }
  }
  contact(e, t) {
    return this.raycaster.ray.copy(e), this.raycaster.far = t, this.raycaster.intersectObjects(this.plates, !1)[0];
  }
  shoot(e, t) {
    const o = this.contact(e, t);
    if (!o) return;
    const s = this.plates.find((n) => n === o.object), r = s.getWorldPosition(new c.Vector3()).distanceTo(o.point);
    return s.material.color.setRGB(1, 0.08, 8e-3), s.scale.setScalar(0.87), { distance: o.distance, points: r < 0.128 ? 10 : r < 0.3 ? 5 : r < 0.48 ? 3 : 1 };
  }
  update(e) {
    for (const t of this.plates) t.scale.setScalar(Math.min(1, t.scale.x + e * 0.75)), t.material.color.lerp(this.white, 1 - Math.exp(-e * 5));
  }
}
function os(i, e) {
  if (i.grounded || i.climbing) return 0;
  const t = Math.min(1, Math.abs(i.vy) / 18), o = Math.min(1, Math.hypot(i.vx, i.vz) / 10);
  return (0.041 + t * 0.032 + o * 0.013) * (1 - 0.3 * e);
}
function Kn(i, e = Math.random) {
  if (!i) return { x: 0, y: 0 };
  const t = e() * Math.PI * 2, o = Math.sqrt(e()) * i;
  return { x: o * Math.cos(t), y: o * Math.sin(t) };
}
function Jn(i, e, t, o = Math.random) {
  const s = Kn(i, o), r = [s];
  if (t === 1) return r;
  const n = o() * Math.PI * 2;
  for (let a = 1; a < t; a++) {
    const l = n + Math.PI * 2 * (a - 1 + 0.52 * o()) / (t - 1), h = e * Math.sqrt(0.045 + 0.955 * o());
    r.push({ x: s.x + Math.cos(l) * h, y: s.y + Math.sin(l) * h });
  }
  return r;
}
const ss = `// Final scene composite. First-person geometry is drawn separately after this pass.\r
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
  if(bloom){\r
    vec3 aura=vec3(0.);\r
    for(int i=-5;i<=5;i++)aura+=textureLod(glow,uv+vec2(0.,float(i))*pixel*5.,0.).rgb*exp(-.095*float(i*i));\r
    color+=aura*.087;\r
  }\r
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
`, rs = `// Estimate ambient visibility around each visible surface, in view-space metres.\r
// The closest finite difference avoids normals spanning a silhouette.\r
uniform sampler2D depthMap;\r
uniform vec2 pixel;\r
uniform mat4 inverseProjection;\r
varying vec2 vUv;\r
vec3 positionAt(vec2 uv) {\r
  vec4 p=inverseProjection*vec4(uv*2.-1.,textureLod(depthMap,uv,0.).r*2.-1.,1.);\r
  return p.xyz/p.w;\r
}\r
vec3 slope(vec2 uv,vec2 offset,vec3 p) {\r
  vec3 a=p-positionAt(uv-offset);\r
  vec3 b=positionAt(uv+offset)-p;\r
  return abs(a.z)<abs(b.z)?a:b;\r
}\r
void main() {\r
  vec2 uv=(floor(vUv/pixel)+.5)*pixel;\r
  vec3 p=positionAt(uv);\r
  float depth=-p.z;\r
  if(depth>56.) {\r
    gl_FragColor=vec4(1.);\r
    return;\r
  }\r
  vec3 dx=slope(uv,vec2(pixel.x,0.),p);\r
  vec3 dy=slope(uv,vec2(0.,pixel.y),p);\r
  vec3 n=cross(dx,dy);\r
  n/=max(length(n),1.e-10);\r
  float phase=6.28318*fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));\r
  vec2 dir=vec2(cos(phase),sin(phase));\r
  vec2 reach=.5/vec2(inverseProjection[0][0],inverseProjection[1][1])*min(.34,.84/depth);\r
  float obscured=0.;\r
  for(int i=0;i<12;i++){\r
    float s=(float(i)+1.)/12.;\r
    vec2 sampleUv=uv+dir*(2.*pixel+reach*s*s);\r
    vec3 delta=positionAt(sampleUv)-p;\r
    float d2=dot(delta,delta);\r
    float horizon=max(0.,(dot(n,delta)-.0035)*inversesqrt(d2+.00001)-.068);\r
    obscured+=horizon*max(0.,1.-d2*1.35);\r
    dir=mat2(-.73737,.67549,-.67549,-.73737)*dir;\r
  }\r
  // Depth guides the final blur so shadows stay on the correct side of the edge.\r
  float ao=min(.57,obscured*.153)*(1.-smoothstep(27.,56.,depth));\r
  gl_FragColor=vec4(1.-ao,sqrt(depth/56.),0.,1.);\r
}\r
`, Nt = { quality: 2, resolution: 0, pixelScale: 100, blur: !1, fps: !1 }, Zn = ["Low", "Medium", "High", "Ultra", "Cinematic"], Yn = [0, 540, 720, 900, 1080, 1440, 2160];
function fo(i, e, t, o) {
  const s = e / t, r = i.resolution || t * o, n = Math.round(Math.min(r * i.pixelScale / 100, 4096 / Math.max(1, s)));
  return { w: Math.round(n * s), h: n };
}
const eo = "varying vec2 vUv; void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}";
class Qn {
  constructor(e) {
    this.renderer = e, e.debug.onShaderError = (o, s, r, n) => {
      (o.getShaderSource(n) ?? "").includes("#define SHADER_NAME PFPost") && (this.bypass = !0), console.error("Shader compilation failed", o.getProgramInfoLog(s), o.getShaderInfoLog(r), o.getShaderInfoLog(n));
    };
    const t = e.extensions.has("EXT_color_buffer_float") ? c.HalfFloatType : c.UnsignedByteType;
    this.color = new c.WebGLRenderTarget(1, 1, { type: t, depthTexture: new c.DepthTexture(1, 1) }), this.bright = new c.WebGLRenderTarget(1, 1, { type: t, depthBuffer: !1 }), this.post = new c.ShaderMaterial({ name: "PFPostComposite", vertexShader: eo, fragmentShader: ss, depthTest: !1, depthWrite: !1, uniforms: { frame: { value: this.color.texture }, depthMap: { value: this.color.depthTexture }, visibility: { value: this.visibility.texture }, shadows: { value: !1 }, cinematic: { value: !1 }, cameraWorld: { value: new c.Matrix4() }, inverseProjection: { value: new c.Matrix4() }, contactPixel: { value: new c.Vector2() }, glow: { value: this.bright.texture }, pixel: { value: new c.Vector2() }, previousFromClip: { value: new c.Matrix4() }, time: { value: 0 }, motionBlur: { value: !1 }, bloom: { value: !0 } } }), this.contact = new c.ShaderMaterial({ name: "PFPostContact", vertexShader: eo, fragmentShader: rs, depthTest: !1, depthWrite: !1, uniforms: { depthMap: this.post.uniforms.depthMap, pixel: this.post.uniforms.pixel, inverseProjection: this.post.uniforms.inverseProjection } }), this.extract = new c.ShaderMaterial({ name: "PFPostGlow", vertexShader: eo, depthTest: !1, depthWrite: !1, uniforms: { frame: this.post.uniforms.frame, pixel: this.post.uniforms.pixel }, fragmentShader: `varying vec2 vUv;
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
  screen = new c.Scene();
  plane = new c.Mesh(new c.PlaneGeometry(2, 2), new c.ShaderMaterial());
  camera = new c.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  color;
  bright;
  visibility = new c.WebGLRenderTarget(1, 1, { depthBuffer: !1, format: c.RGFormat });
  contact;
  post;
  extract;
  prev = new c.Matrix4();
  current = new c.Matrix4();
  fresh = !0;
  bypass = !/\bvoid\s+main\s*\(/.test(ss) || !/\bvoid\s+main\s*\(/.test(rs);
  settings = Nt;
  reflection = new c.WebGLRenderTarget(1, 1);
  get opticalFeed() {
    return this.bypass ? null : this.color.texture;
  }
  get renderSize() {
    return this.bypass ? "Direct · " + this.renderer.domElement.width + " × " + this.renderer.domElement.height : this.color.width + " × " + this.color.height;
  }
  mirrored = new c.PerspectiveCamera();
  waterClip = [new c.Plane(new c.Vector3(0, 1, 0), 0)];
  resize(e) {
    this.settings = { ...e };
    const { w: t, h: o } = fo(e, innerWidth, innerHeight, devicePixelRatio), s = fo(Nt, innerWidth, innerHeight, devicePixelRatio);
    this.renderer.setSize(s.w, s.h, !1);
    const r = e.quality >= 3 && t * o <= 4e6 && o <= s.h ? Math.min(4, this.renderer.capabilities.maxSamples) : 0;
    this.color.samples !== r && this.color.dispose(), this.color.samples = r, this.color.setSize(t, o);
    const n = Math.max([4, 4, 3, 2, 1.35][e.quality], Math.max(t, o) / (e.quality === 4 ? 2560 : 1440));
    this.reflection.setSize(Math.ceil(t / n), Math.ceil(o / n)), this.visibility.setSize(Math.ceil(t / n), Math.ceil(o / n)), this.post.uniforms.contactPixel.value.set(1 / this.visibility.width, 1 / this.visibility.height), this.post.uniforms.cinematic.value = e.quality === 4, this.post.uniforms.shadows.value = e.quality >= 2;
    const a = e.quality === 4 ? 2 : 4;
    this.bright.setSize(Math.ceil(t / a), Math.ceil(o / a)), this.post.uniforms.pixel.value.set(1 / t, 1 / o), this.post.uniforms.bloom.value = e.quality > 0, this.fresh = !0;
  }
  render(e, t, o, s, r) {
    const n = this.renderer, a = this.settings.quality;
    if (t.updateMatrixWorld(), s.children.length && a >= 2 && t.position.y > 0.05) {
      this.mirrored.projectionMatrix.copy(t.projectionMatrix), this.mirrored.position.copy(t.position), this.mirrored.position.y = 2 * (r ?? 0) - t.position.y, this.mirrored.rotation.set(-t.rotation.x, t.rotation.y, -t.rotation.z, "YXZ"), s.visible = !1;
      const h = n.clippingPlanes;
      r !== void 0 && (this.waterClip[0].constant = -r, n.clippingPlanes = this.waterClip);
      try {
        n.setRenderTarget(this.reflection), n.clear(), n.render(e, this.mirrored);
      } finally {
        n.clippingPlanes = h, s.visible = !0;
      }
    }
    if (this.bypass) {
      n.setRenderTarget(null), n.clear(), n.render(e, t);
      return;
    }
    const l = this.post.uniforms;
    l.cameraWorld.value.copy(t.matrixWorld), l.inverseProjection.value.copy(t.projectionMatrixInverse), this.current.multiplyMatrices(t.projectionMatrix, t.matrixWorldInverse), l.previousFromClip.value.copy(this.current).invert().premultiply(this.prev), l.motionBlur.value = this.settings.blur && !this.fresh, l.time.value = o, this.prev.copy(this.current), this.fresh = !1, n.setRenderTarget(this.color), n.clear(), n.render(e, t), a >= 2 && (n.setRenderTarget(this.visibility), this.plane.material = this.contact, n.render(this.screen, this.camera)), a > 0 && (n.setRenderTarget(this.bright), this.plane.material = this.extract, n.render(this.screen, this.camera)), n.setRenderTarget(null), this.plane.material = this.post, n.render(this.screen, this.camera), this.bypass && (n.clear(), n.render(e, t));
  }
}
let xe, ti, vo;
function Us(i) {
  if (window.AudioContext) {
    if (!xe) {
      xe = new AudioContext(), ti = xe.createGain(), ti.connect(xe.destination), vo = xe.createBuffer(1, xe.sampleRate * 0.5, xe.sampleRate);
      const e = vo.getChannelData(0);
      for (let t = 0; t < e.length; t++) e[t] = Math.random() * 2 - 1;
    }
    xe.state === "suspended" && xe.resume(), ti.gain.value = i * 0.42;
  }
}
function j(i, e, t, o, s = 0, r = !1) {
  if (!xe) return;
  const n = xe.currentTime + s, a = xe.createGain();
  if (a.connect(ti), a.gain.setValueAtTime(o, n), a.gain.exponentialRampToValueAtTime(1e-4, n + t), r) {
    const l = xe.createBiquadFilter();
    l.frequency.setValueAtTime(i, n), l.frequency.exponentialRampToValueAtTime(e, n + t), l.connect(a);
    const h = xe.createBufferSource();
    h.buffer = vo, h.connect(l), h.start(n), h.stop(n + t);
  } else {
    const l = xe.createOscillator();
    l.frequency.setValueAtTime(i, n), l.frequency.exponentialRampToValueAtTime(e, n + t), l.connect(a), l.start(n), l.stop(n + t);
  }
}
function Te(i, e = 1) {
  switch (i) {
    case "click":
      j(800, 350, 0.09, 0.16), j(1200, 900, 0.055, 0.09, 0.035);
      break;
    case "fall":
      if (xe) {
        const t = xe.currentTime, o = xe.createOscillator();
        o.type = "sawtooth", o.frequency.setValueAtTime(148, t), o.frequency.exponentialRampToValueAtTime(67, t + 0.31);
        for (const [s, r] of [[510, 0.45], [1040, 0.19]]) {
          const n = xe.createBiquadFilter(), a = xe.createGain();
          n.type = "bandpass", n.Q.value = 5, n.frequency.setValueAtTime(s, t), n.frequency.linearRampToValueAtTime(s * 0.74, t + 0.28), a.gain.setValueAtTime(1e-4, t), a.gain.linearRampToValueAtTime(r, t + 0.037), a.gain.exponentialRampToValueAtTime(1e-4, t + 0.35), o.connect(n).connect(a).connect(ti);
        }
        o.start(t), o.stop(t + 0.36);
      }
      j(155, 30, 0.32, 0.88), j(1850, 350, 0.35, 0.5, 0.025, !0);
      break;
    case "slide":
    case "roll":
      j(2900, 260, 0.48, 0.39, 0, !0), j(550, 85, 0.33, 0.41, 0.13, !0), i === "roll" && j(140, 46, 0.24, 0.63, 0.17);
      break;
    case "bull":
    case "head":
      j(2170, 1750, 0.19, 0.29), j(3120, 2660, 0.22, 0.21, 0.036), j(560, 1120, 0.14, 0.18, 0.06);
      break;
    case "distant":
      j(130, 56, 0.19, 0.25), j(2700, 340, 0.24, 0.28, 0, !0);
      break;
    case "pulse":
      j(1350, 120, 0.21, 0.37), j(450, 39, 0.32, 0.49), j(8700, 200, 0.15, 0.23, 0, !0);
      break;
    case "silenced":
      j(640, 110, 0.11, 0.29), j(2700, 380, 0.16, 0.22, 0, !0);
      break;
    case "rail":
      j(2200, 92, 0.43, 0.48), j(190, 44, 0.39, 0.66), j(9550, 46, 0.46, 0.59, 0, !0);
      break;
    case "pump":
    case "scatter":
      j(126, 31, 0.42, 0.89), j(8700, 220, 0.37, 0.93, 0, !0), j(3700, 260, 0.38, 0.55, 0.033, !0), j(1850, 90, 0.32, 0.28, 0.126, !0), i === "pump" && (j(4100, 950, 0.16, 0.36, 0.33, !0), j(2300, 500, 0.13, 0.42, 0.51, !0), j(655, 190, 0.11, 0.21, 0.53));
      break;
    case "shot":
      j(3600 + Math.random() * 800, 920, 0.055, 0.34, 0, !0), j(1800, 260, 0.25, 0.23, 0.107, !0), e > 5 && j(84, 26, 0.42, 0.71, 0.04), j(3400, 1200, 0.08, 0.17, 0.17, !0), j(160 - e * 8, 42, 0.23, 0.91), j(12e3, 170, 0.27, 0.87, 0, !0), j(1500, 95, 0.29, 0.45, 0.06, !0);
      break;
    case "hit":
      j(1560, 760, 0.09, 0.28), j(3e3, 500, 0.07, 0.45, 0, !0);
      break;
    case "kill":
    case "gate":
      j(530, 700, 0.12, 0.32), j(1070, 1410, 0.23, 0.33, 0.09);
      break;
    case "hurt":
      j(100, 33, 0.3, 0.7), j(2050, 280, 0.19, 0.56, 0, !0);
      break;
    case "reload":
      j(4700, 400, 0.14, 0.4, 0, !0);
      break;
    case "release":
      j(3650, 900, 0.067, 0.38, 0, !0), j(950, 410, 0.048, 0.22, 0.038);
      break;
    case "seat":
      j(1800, 390, 0.115, 0.45, 0, !0), j(280, Math.max(58, 160 - 16 * e), 0.104, 0.36);
      break;
    case "latch":
      j(1400, 600, 0.097, 0.34, 0, !0), j(3500, 1040, 0.068, 0.37, 0.056, !0), j(790, 370, 0.07, 0.19, 0.063);
      break;
    case "jump":
    case "climb":
      j(1300, 290, 0.21, 0.23, 0, !0);
      break;
    case "triple":
      j(410, 960, 0.25, 0.23), j(650, 1380, 0.32, 0.12, 0.064), j(3900, 230, 0.39, 0.2, 0, !0);
      break;
    case "double":
      j(260, 620, 0.19, 0.25), j(3e3, 350, 0.27, 0.25, 0, !0);
      break;
    case "land":
    case "step":
      j(95, 40, 0.12, i === "step" ? 0.18 : 0.46), j(1600, 130, 0.13, 0.13, 0, !0);
      break;
    case "boost":
      j(85, 540, 0.43, 0.48), j(440, 4100, 0.5, 0.5, 0, !0);
      break;
  }
}
const It = (i = 0, e = 0, t = 0) => new c.Vector3(i, e, t), ns = (i) => i.map((e) => new c.Box3(It(e.x - e.w / 2, e.bottom, e.z - e.d / 2), It(e.x + e.w / 2, e.top, e.z + e.d / 2))), Se = new c.Ray(), it = It();
function as(i) {
  let e = 120;
  for (const t of i) Se.intersectBox(t, it) && (e = Math.min(e, it.distanceTo(Se.origin)));
  return e;
}
const to = new c.Box3(), ls = new c.Sphere(new c.Vector3(), 0.212), ea = ro(1), Y = (i) => document.getElementById(i), re = (i, e) => {
  const t = Y(i);
  t.textContent !== e && (t.textContent = e);
};
class Vs {
  renderer = new c.WebGLRenderer({ antialias: !0 });
  scene = new c.Scene();
  view = new c.Scene();
  cam = new c.PerspectiveCamera(82, 1, 0.04, 380);
  handsCam = new c.PerspectiveCamera(58, 1, 0.015, 8);
  legs = new Rs(!0);
  gait = 0;
  stroke = 0;
  tuckLegs = 0;
  outfit = 0;
  hasArmor = !1;
  armor = 0;
  stage;
  menuKit = ro();
  menuSuit = 0;
  lens = zs.clone();
  inertia = new c.Vector2();
  rig = new c.Group();
  hands = [Yo(-1), Yo(1)];
  laser = new sn();
  tip = It();
  moveHand;
  magazine;
  round = new c.Group();
  muzzle = po();
  impact = po(!0);
  fireLight = new c.PointLight(16751187, 0, 1.8, 1.6);
  fx = new Qn(this.renderer);
  world = Wn(this.scene, this.fx, this.renderer);
  cfg = Nt;
  lost = !1;
  frames = 0;
  fpsTime = 0;
  actors = qo.map(() => new Po());
  walls = ns(xt.blocks);
  patrol = [];
  runners = new c.Group();
  barArms = Mn();
  handsFree = !1;
  player = new _o();
  safeUntil = 0;
  elapsed = 0;
  sites = /* @__PURE__ */ new Map();
  outdoors;
  map;
  walk;
  drag = new zn(this.canvas, () => !!this.walk && this.active && !this.paused && !this.dead && !this.lost && !document.pointerLockElement, (e, t) => this.turn(e, t), () => {
    this.button(0, !0), this.button(0, !1);
  });
  run;
  onFinish = (e, t, o, s) => {
  };
  get mapState() {
    const { x: e, z: t, yaw: o } = this.player, s = this.room ? [] : this.actors.filter((r) => r.hp > 0 && r.model.visible).map((r) => r.model.position);
    return { x: e, z: t, yaw: o, enemies: s, site: this.walk ? this.map : void 0, duel: !!this.room, run: this.run, gate: this.run?.step ?? this.gate };
  }
  kit = ro();
  spec = ni(this.kit);
  range = new Xn();
  points = 0;
  headshots = new Io();
  streak = new Io();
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
    Bs(e), e.autoClear = !1, this.canvas.id = "viewport", this.canvas.tabIndex = -1, this.canvas.addEventListener("webglcontextlost", (n) => {
      n.preventDefault(), this.lost = !0, this.clearInput(), Y("hint").hidden = !1, re("hint", "Graphics interrupted · Waiting for WebGL · Esc for menu");
    }), this.canvas.addEventListener("webglcontextrestored", () => {
      this.lost = !1, this.previous = performance.now(), this.renderer.autoClear = !1, this.resize({ ...this.cfg, quality: Math.min(2, this.cfg.quality), resolution: Math.min(1080, this.cfg.resolution || innerHeight * devicePixelRatio), pixelScale: Math.min(100, this.cfg.pixelScale) }), this.hint("Graphics restored · Reduced GPU load for this session");
    }), Y("game").prepend(this.canvas), this.cam.rotation.order = "YXZ", this.view.add(this.rig, ...this.hands, this.fireLight);
    const t = new c.Mesh(new c.CylinderGeometry(0.017, 0.017, 0.087, 20), new c.MeshStandardMaterial({ color: 13182225 })), o = new c.Mesh(new c.CylinderGeometry(0.018, 0.018, 0.021, 20), new c.MeshStandardMaterial({ color: 15577931, metalness: 0.55, roughness: 0.34 }));
    o.position.y = -0.038, this.round.add(t, o), this.round.rotation.x = -Math.PI * 0.5, this.round.visible = !1, ui(this.view), this.scene.add(this.range.model), this.runners.add(this.legs.model, this.impact, this.barArms.model, ...this.actors.map((n) => n.model));
    const s = new c.MeshBasicMaterial({ transparent: !0, depthWrite: !1, map: lr(64, (n) => {
      const a = n.createRadialGradient(32, 32, 1, 32, 32, 32);
      a.addColorStop(0, "#1b100bc0"), a.addColorStop(0.48, "#2813095c"), a.addColorStop(1, "#29170b00"), n.fillStyle = a, n.fillRect(0, 0, 64, 64);
    }) }), r = new c.PlaneGeometry(1.24, 1.56);
    for (const n of this.actors) {
      const a = new c.Mesh(r, s);
      a.rotation.x = -Math.PI / 2, a.position.y = 0.012, a.name = "contact", n.model.add(a);
    }
    this.runners.add(this.laser.model), addEventListener("resize", () => this.resize()), this.resize();
  }
  resize(e = this.cfg) {
    this.cfg = { ...e }, this.fx.resize(e), Y("fps").hidden = !e.fps, this.handsCam.aspect = this.cam.aspect = innerWidth / innerHeight, this.handsCam.updateProjectionMatrix(), this.cam.updateProjectionMatrix();
  }
  showLobby(e, t) {
    if (this.active || (this.menuKit = e, this.menuSuit = t, this.stage?.root.visible)) return;
    this.stage ??= new Bn(), this.stage.root.visible = !0, this.scene.add(this.stage.root), Y("art").append(this.canvas), this.world.setCourse();
    for (const r of this.actors) r.model.visible = !1;
    this.legs.model.visible = this.range.model.visible = this.laser.model.visible = this.impact.visible = !1, this.resize({ ...Nt, resolution: Math.min(1080, Math.round(innerHeight * devicePixelRatio)) });
    let o = -1 / 0;
    const s = (r) => {
      if (this.active || !this.stage?.root.visible || (this.af = requestAnimationFrame(s), document.hidden || this.lost || r - o < 1e3 / 24 || !Y("overlay").hidden && o > 0)) return;
      o = r;
      const n = r * 1e-3;
      this.stage.pose(this.cam, this.menuKit, this.menuSuit, n, Y("hero").matches(":hover")), this.world.update(n, -1, this.cfg.quality), $i.value = n, this.fx.render(this.scene, this.cam, n, this.world.ground);
    };
    this.af = requestAnimationFrame(s);
  }
  start(e, t, o, s) {
    this.stage && (cancelAnimationFrame(this.af), this.stage.root.visible = !1, this.stage.root.removeFromParent(), Y("game").prepend(this.canvas)), this.active && this.stop(), this.run = o ? new cr(o) : void 0, s && !this.sites.has(s.id) && this.sites.set(s.id, s.build(this.fx)), this.map = s, this.outdoors = s && this.sites.get(s.id), this.walk = s && this.outdoors && s.walker(this.outdoors.solids), s?.startSpot && this.walk?.visit(s.startSpot), Y("game").classList.toggle("outdoors", !!s), s || this.world.setCourse(o), (this.outdoors?.scene ?? this.scene).add(this.runners), this.walls = ns(this.outdoors?.solids ?? (o ?? xt).blocks), this.patrol = s && this.outdoors ? $r(s.bots, this.outdoors.solids) : [], this.impact.visible = !1, this.safeUntil = 0, this.accumulator = this.elapsed = 0, this.room = t, this.tracked.clear(), this.lastBoard = "", this.lastDeaths.clear(), this.feedUntil = 0, Y("feed").hidden = !0, Y("leaderboard").hidden = !t?.match, Y("scoreHud").hidden = !!t?.match, this.range.model.visible = !t && !o && !s, this.points = 0, this.time = this.kills = this.deaths = this.shots = this.gate = this.life = 0, this.hintEnd = this.paidUntil = 0, this.botsActive = !!o, this.active = !0, this.paused = !1, this.equip(e), this.handsFree = o?.difficulty === "Local", this.spawn(), this.resize(), this.previous = performance.now(), this.actors.forEach((r, n) => {
      const a = this.patrol[n] ?? (o ?? xt).bots[n];
      r.model.visible = !t && !!a, r.shielded = !1, r.model.getObjectByName("contact").visible = !!s, r.hp = a || t ? 100 : 0, a && r.model.position.set(a.x, a.y, a.z), r.revive = 0, r.next = 2 + n * 0.6, r.lastShot = -1;
    }), t && !t.match && (t.onHit = (r, n, a, l) => {
      if (this.life !== n || this.dead || !t.snapshot || t.snapshot.stow) return;
      const h = we[t.snapshot.kit.gun], d = Go(h.damage, h.pellets ?? 1, a, l);
      d && this.hurt(d, this.actors[0]);
    }, t.onKill = () => this.score()), this.frame(this.previous);
  }
  visit(e) {
    !this.walk || !this.outdoors || !this.map || (this.clearInput(), this.walk = this.map.walker(this.outdoors.solids), this.walk.visit(e), this.player = this.walk.body, this.safeUntil = this.time + 2, this.zoom = this.kick = this.lastStep = 0);
  }
  spawn() {
    if (this.walk && this.dead && this.life > 0 && this.visit(this.map?.startSpot ?? 0), this.life++, this.damageEnd = this.headshots.until = this.streak.until = 0, this.killer = void 0, this.killerId = "", this.falling = !1, this.player = this.walk?.body ?? new _o(this.run?.course), this.player.manualStow = this.handsFree, this.handsFree && (this.player.holster = 1), this.run && (Object.assign(this.player, this.run.spawn), this.safeUntil = this.time + 2.25), this.gait = this.tuckLegs = this.lastStep = 0, this.room?.match) {
      const e = this.room.match.player(this.room.id);
      Object.assign(this.player, hr[e.slot]);
    } else this.room && !this.room.host && (this.player.z = -25, this.player.x = 12, this.player.yaw = Math.PI - 0.17);
    this.deathUntil = this.kick = this.zoom = this.hit = this.pulse = this.reload = this.cooldown = 0, this.hp = 100, this.armor = this.hasArmor && !this.room?.match ? Oo : 0, this.lastHit = this.time, this.gate = 0, this.ammo = this.spec.ammo, this.clearInput();
  }
  stop() {
    this.active = !1, this.room?.close(), this.room = void 0, cancelAnimationFrame(this.af), this.clearInput();
  }
  clearInput() {
    this.drag.reset(), this.burstLeft = 0, this.held = this.aim = this.onFire = !1, this.keys.clear();
  }
  equip(e) {
    this.handsFree = !1, this.kit = { ...e };
    const t = Co(e, Ri(e.gun));
    Y("reticle").innerHTML = t ? Es(t, e.scope === 1) : "", this.tip.copy(As(e.gun)), this.spec = ni(e, this.outfit), this.rig.clear();
    const o = ci(e);
    on(o, this.lens);
    const s = Is(e, !0);
    this.moveHand = Sn(s, e.gun), this.magazine = o.getObjectByName("magazine"), this.rig.add(o, s, this.muzzle, this.round), _t(this.view, this.outfit), _t(this.legs.model, this.outfit), _t(this.barArms.model, this.outfit), this.inertia.set(0, 0), this.muzzle.position.set(0, 0.034, (wt(e.gun) ? 0.065 : 0.115) - this.spec.length - 0.05), this.ammo = this.spec.ammo, this.reload = 0, this.kick = 0, this.clearInput();
  }
  look(e, t) {
    this.turn(e * 21e-4, t * 21e-4);
  }
  turn(e, t) {
    if (this.player.bar) return;
    const o = this.sensitivity * (1 - this.zoom * (1 - 1 / this.kit.scope));
    this.inertia.x = c.MathUtils.clamp(this.inertia.x + e * o, -0.23, 0.23), this.inertia.y = c.MathUtils.clamp(this.inertia.y + t * o, -0.18, 0.18), this.player.yaw -= e * o, this.player.pitch = c.MathUtils.clamp(this.player.pitch - t * o, -1.49, 1.49);
  }
  button(e, t) {
    t && (this.player.bar || this.walk?.swimming) || t && this.handsFree || (e === 2 && (this.aim = t), e === 0 && (this.held = t, t && (this.onFire = !0)));
  }
  key(e) {
    if (this.keys.add(e), e === "Space" && !this.walk?.swimming && this.player.jump(), (e === "KeyG" || this.walk && e === "KeyH") && !this.walk?.swimming && !this.player.bar && (this.handsFree = !this.handsFree, this.hint(this.handsFree ? (wt(this.kit.gun) ? "Pistol on belt" : "Weapon on back") + "  ·  G to draw" : "Weapon drawn"), Te("release"), this.held = this.aim = this.onFire = !1, this.reload = this.burstLeft = 0), e === "KeyR" && !this.walk?.swimming && !this.handsFree && this.load(), !this.room && !this.run && e === "KeyF") {
      if (this.botsActive = !this.botsActive, this.botsActive) this.actors.forEach((t, o) => t.next = this.time + 0.65 + o * 0.23);
      else for (const t of this.actors) t.hp = 100, t.revive = 0, t.next = this.time + 1, t.model.visible = !0;
      this.hint(this.walk ? this.botsActive ? "Boti střílejí  ·  Bez oživování" : "Boti obnoveni  ·  Palba vypnutá" : this.botsActive ? "Firing drill · No respawns · F to reset" : "Bots restored · Return fire off");
    }
    !this.room && e === "KeyT" && (this.walk ? this.visit(0) : this.run ? this.retry() : this.spawn());
  }
  retry() {
    this.deaths++, this.elapsed += 2, this.spawn(), this.hint("Checkpoint " + this.run.step + "   ·   +2 s");
  }
  hint(e) {
    re("hint", e), this.hintEnd = this.time + 2.1;
  }
  load() {
    !this.reload && this.ammo < this.spec.ammo && !this.player.stowed && (this.burstLeft = 0, this.reload = this.spec.reload, Te("reload", this.reload));
  }
  hurt(e, t) {
    if (this.dead) return;
    const o = dr(this.hp, this.armor, e, !t);
    this.hp = o.hp, this.armor = o.armor, o.blocked && this.hint(this.armor > 0 ? "Armor  −" + o.blocked : "Armor depleted"), this.lastHit = this.time, this.pulse = 0.55, Te(t ? "hurt" : "fall"), !(this.hp > 0) && (this.deaths++, this.deathUntil = performance.now() + ur, this.killer = t, this.clearInput(), t && this.room && (this.killerId = this.room.match ? this.room.match.player(this.room.id).attacker : this.room.peer, this.room.match || this.room.killed(this.life)), this.onDeath(t ? this.room?.match ? Qt(this.actors.indexOf(t)) : this.room ? "Runner " + this.room.peer.slice(0, 4) : "Drone 0" + (this.actors.indexOf(t) + 1) : "Fall", this.killerId));
  }
  score() {
    this.kills++, Te("kill"), this.onElim(), this.payout = (this.time < this.paidUntil ? this.payout : 0) + Ss, this.paidUntil = this.time + 1.6, re("payout", "+" + this.payout + " coins"), this.streak.add(this.time), !this.run && this.botsActive && !this.actors.some((e) => e.hp > 0) && this.hint(this.walk ? "Všichni boti vyřazeni  ·  F pro obnovení" : "Drill cleared · F to restore bots");
  }
  trace() {
    let e = as(this.walls), t, o = !1;
    for (const s of this.actors) {
      if (!s.model.visible || !s.hp) continue;
      const { x: r, y: n, z: a } = s.model.position, l = n - 0.6 * s.crouch;
      to.min.set(r - 0.316, n, a - 0.254), to.max.set(r + 0.316, l + 1.434, a + 0.254);
      const h = Se.intersectBox(to, it) ? Se.origin.distanceTo(it) : 1 / 0;
      ls.center.set(r, l + 1.566, a);
      const d = Se.intersectSphere(ls, it) ? Se.origin.distanceTo(it) : 1 / 0, p = Math.min(d, h);
      p < e && (t = s, o = d < h, e = p);
    }
    return { victim: t, head: o, distance: e };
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
    Te(t === 8 ? "pump" : e.pellets > 1 ? "scatter" : t === 19 ? "pulse" : t === 17 ? "rail" : t === 14 ? "silenced" : "shot", e.mass);
    const o = this.player;
    Se.origin.set(o.x, o.y + o.viewHeight, o.z);
    const s = Jn(os(o, this.zoom), e.cone * (1 - 0.23 * this.zoom), e.pellets), r = new c.Euler(o.lookPitch, o.yaw, o.roll, "YXZ"), n = /* @__PURE__ */ new Map();
    let a = 0, l = !1, h = 118;
    for (const g of s) {
      Se.direction.set(g.x, g.y, -1).normalize().applyEuler(r);
      const { victim: f, head: v, distance: y } = this.trace();
      let b = y;
      const k = this.range.model.visible ? this.range.shoot(Se, b) : void 0;
      if (k) b = k.distance, a += k.points, l ||= k.points === 10;
      else if (f) {
        const $ = n.get(f) ?? { count: 0, heads: 0 };
        $.count++, v && $.heads++, n.set(f, $);
      }
      b < h && (h = b, Se.at(b - 0.04, this.impact.position));
    }
    this.impact.visible = h < 118, a && (this.points += a, this.hit = 0.18, Y("marker").classList.toggle("head", l), this.hint((l ? "Bullseye" : "Target") + "  +" + a + "  ·  Range " + this.points), Te("bull"));
    let d = 0, p = !1;
    const u = [];
    for (const [g, { count: f, heads: v }] of n) {
      if (this.room?.match) {
        const b = this.tracked.get(g);
        if (!b || this.room.match.player(b.id)?.shield) {
          this.hint("Spawn protection");
          continue;
        }
        u.push({ id: b.id, life: b.state.life, hits: f, heads: v });
      }
      const y = Math.min(g.hp, Go(e.damage, e.pellets, f, v));
      d += y, p ||= v > 0, !this.room?.match && (this.room ? (this.broadcastPose(), this.room.hit(v > 0, this.room.snapshot.life, f, v)) : (g.hp -= y, g.hp || (g.revive = this.time + 3, g.model.visible = !1, this.score())));
    }
    u.length && this.room.strike({ shot: this.shots, targets: u }), d > 0 && (this.hit = 0.16, Te(p ? "head" : "hit"), p && this.headshots.add(this.time), re("damage", "−" + Math.ceil(d) + " HP"), this.damageEnd = this.time + 0.79, Y("damage").classList.toggle("critical", p), Y("marker").classList.toggle("head", p)), o.pitch = Math.min(1.49, o.pitch + 0.016 * e.kick * (this.zoom > 0.5 ? 0.54 : 1)), this.ammo || this.load();
  }
  simulate(e) {
    const t = this.player;
    if (!this.run?.done) {
      if (this.time += e, this.run && ((this.keys.has("KeyW") || this.keys.has("KeyS") || this.keys.has("KeyA") || this.keys.has("KeyD") || this.keys.has("Space") || this.onFire) && (this.run.started = !0), this.run.started && (this.elapsed += e)), this.kick = Math.max(0, this.kick - e * 7), this.pulse = Math.max(0, this.pulse - e), this.hit = Math.max(0, this.hit - e), this.cooldown = Math.max(0, this.cooldown - e), !this.dead && !this.paused && !this.falling) {
        this.look((Number(this.keys.has("ArrowRight")) - Number(this.keys.has("ArrowLeft"))) * e * 1e3, (Number(this.keys.has("ArrowDown")) - Number(this.keys.has("ArrowUp"))) * e * 700), t.manualStow = this.handsFree;
        const o = this.aim || this.held || this.onFire || this.burstLeft > 0;
        if (this.walk ? (this.drag.update(e), this.walk.update(e, this.keys, this.spec, o)) : t.update(e, this.keys, this.spec, o), t.sound && Te(t.sound), t.sound === "triple" && this.hint((this.outfit === Ut ? "Angel" : Q[this.kit.skin ?? 0].name) + "   ·   Triple jump"), this.run && t.y < (this.run.course.difficulty === "Local" ? -4 : this.run.last.top - 5.3)) {
          this.retry();
          return;
        }
        if (t.damage && !this.walk) if (this.room?.match) {
          if (this.room.fall(t.damage), this.falling = t.y < -14, this.falling) return;
        } else this.hurt(t.damage);
        if (this.dead) return;
        t.step - this.lastStep > Math.PI && (Te("step"), this.lastStep = t.step);
        const s = this.walk && (this.walk.swimming || t.bar || t.vaulting);
        if (s && (this.held = this.onFire = !1), (t.stowed || s) && (this.burstLeft = 0, this.reload = 0, this.aim = !1), this.reload > 0) {
          const r = 1 - this.reload / this.spec.reload;
          this.reload = Math.max(0, this.reload - e);
          const n = 1 - this.reload / this.spec.reload;
          r < 0.21 && n >= 0.21 && Te("release"), r < 0.695 && n >= 0.695 && Te("seat", this.spec.mass), r < 0.834 && n >= 0.834 && Te("latch"), this.reload || (this.ammo = this.spec.ammo);
        }
        if ((this.onFire || this.burstLeft || this.held && this.spec.auto) && this.fire(), this.onFire = !1, !this.room?.match && this.time - this.lastHit > 5 && (this.hp = Math.min(100, this.hp + e * 13)), this.run) {
          if (this.run.advance(t)) {
            if (Te("gate"), this.run.done) {
              this.paused = !0, this.clearInput(), this.onFinish(this.run.course, this.elapsed, this.deaths, this.kills);
              return;
            }
            this.hint("Checkpoint " + this.run.step + "  /  " + this.run.course.checkpoints.length + "    ·    " + this.run.cue);
          }
        } else if (!this.room && !this.walk) {
          const r = Vi[this.gate];
          Math.hypot(t.x - r.x, t.z - r.z) < 1.6 && Math.abs(t.y - r.top) < 1.38 && (this.gate || (this.lap = this.time), Te("gate"), this.gate = (this.gate + 1) % Vi.length, this.hint(this.gate ? "Gate " + this.gate + " / " + Vi.length : "Course complete   " + (this.time - this.lap).toFixed(2) + " s"));
        }
      }
      this.room || this.actors.forEach((o, s) => {
        const r = this.patrol[s];
        if (!o.hp) {
          if (this.botsActive || o.revive > this.time) return;
          o.hp = 100, o.next = this.time + 1, r?.respawn(t);
        }
        const n = o.model.position;
        if (r) r.update(e, t), n.set(r.x, r.y, r.z);
        else {
          const p = (this.run?.course.bots ?? qo)[s];
          n.set(p.x + Math.sin(this.time * 0.86 + s * 2) * p.range, p.y, p.z);
        }
        const a = t.x - n.x, l = t.z - n.z, h = r && (!this.botsActive || Math.hypot(a, l) > 25 || this.walk?.swimming);
        if (o.targetYaw = h ? r.yaw : Math.atan2(-a, -l), o.pitch = h ? 0 : Math.atan2(t.y - n.y, Math.hypot(a, l)), !this.botsActive || this.dead || o.next > this.time || Math.hypot(a, l) > 25 || this.walk?.swimming || this.time < this.safeUntil || this.run && !this.run.canFire(s)) return;
        o.next = this.time + 1.3 + Math.random() * 0.9, Se.origin.copy(n), Se.origin.y += 1.46, it.set(t.x, t.y + 1.1 - t.crouch * 0.48, t.z);
        const d = it.distanceTo(Se.origin);
        Se.direction.subVectors(it, Se.origin).normalize(), !(as(this.walls) < d) && (o.lastShot = this.time, Te("distant"), this.time > 2 && Math.random() < (t.sliding || t.rolling ? 0.16 : t.running ? 0.28 : 0.78) && this.hurt(this.run ? 10 : 14, o));
      });
    }
  }
  syncMatch(e) {
    const t = e.match, o = t.player(e.id);
    for (; this.kills < o.kills; ) this.score();
    for (const s of t.players) {
      const r = this.lastDeaths.get(s.id);
      if (r !== void 0 && s.deaths > r) {
        const n = t.player(s.attacker), a = s.id === e.id ? "You" : Qt(s.slot), l = n?.id === e.id ? "You" : n && Qt(n.slot);
        re("feed", l ? l + "   ›   " + a : a + " fell"), this.feedUntil = this.time + 3;
      }
      this.lastDeaths.set(s.id, s.deaths);
    }
    if (Y("feed").hidden = this.time >= this.feedUntil, t.winner) {
      this.clearInput(), this.paused = !0, cancelAnimationFrame(this.af), this.onMatchEnd();
      return;
    }
    if (this.killer && !t.player(this.killerId)?.hp && (this.killer = void 0), !(o.life !== this.life || this.dead)) if (o.hp < this.hp) {
      const s = t.player(o.attacker);
      this.hurt(this.hp - o.hp, s ? this.actors[s.slot] : void 0);
    } else this.hp = o.hp;
  }
  drawPeer(e, t, o, s, r, n) {
    let a = this.tracked.get(e);
    const l = It(o.x, o.y, o.z);
    if (!a || a.id !== t || a.state.life !== o.life) a = { id: t, state: o, time: this.time, velocity: It() }, this.tracked.set(e, a), e.model.position.copy(l), e.lastShot = -1;
    else if (a.state !== o) {
      o.shot > a.state.shot && (e.lastShot = this.time, Te("distant"));
      const d = a.state, p = this.time - a.time;
      a.velocity.set(o.x - d.x, 0, o.z - d.z), p < 0.05 || p > 0.5 || a.velocity.length() > 13 * p ? a.velocity.set(0, 0, 0) : a.velocity.multiplyScalar(1 / p), a.state = o, a.time = this.time;
    }
    this.room?.match && l.addScaledVector(a.velocity, Math.min(this.time - a.time, 0.14)), e.model.visible = e !== this.killer, e.wear(o.outfit ?? 0), e.hp = s + (this.room?.match ? 0 : o.armor ?? 0), e.shielded = r, e.crouch = o.crouch ?? 0, e.pitch = o.pitch, e.targetYaw = o.yaw;
    const h = e.model.position.distanceTo(l);
    e.model.position.lerp(l, h > 5 ? 1 : 1 - Math.exp(-n * 20)), e.pose(o.kit, o.stow, o.yaw, h > 0.04 ? this.time * 13 : 0, this.player.yaw, this.time - e.lastShot < 0.08, !!o.air, h > 0.04, this.time);
  }
  updateActors(e) {
    const t = this.player, o = this.room;
    if (o) {
      for (const s of this.actors) s.model.visible = !1;
      if (o.match) for (const s of o.match.players) {
        if (s.id === o.id || !s.hp) continue;
        const r = o.match.poses.get(s.id);
        r && r.life === s.life && this.drawPeer(this.actors[s.slot], s.id, r, s.hp, s.shield, e);
      }
      else o.snapshot && o.snapshot.hp > 0 && this.drawPeer(this.actors[0], o.peer, o.snapshot, o.snapshot.hp, !1, e);
      this.broadcastPose();
    } else this.actors.forEach((s, r) => {
      if (s.model.visible = s.hp > 0 && s !== this.killer, s.crouch = 0, !s.model.visible) return;
      s.wear([2, 5, 9, 4, 1, 7, 3, 11][r % 8]);
      const n = this.patrol[r], a = n ? Math.min(1, n.speed / 3) : Math.abs(Math.cos(this.time * 0.86 + r * 2)) * 0.65;
      s.pose(ea, !1, s.targetYaw, n?.step ?? this.time * 5.16 + r * 2, t.yaw, this.time - s.lastShot < 0.12, !1, !n || n.speed > 0, this.time + r, a);
    });
  }
  broadcastPose() {
    const e = this.player;
    this.room?.publish({ x: e.x, y: e.y, z: e.z, yaw: e.yaw, pitch: e.lookPitch, hp: this.hp, armor: this.armor, stow: this.handsFree || e.stowed, air: !e.grounded, crouch: e.crouch, shot: this.shots, kit: this.kit, outfit: this.outfit, life: this.life });
  }
  viewModel(e) {
    const t = this.player, o = !!this.walk?.swimming, s = this.handsFree && !!t.vaulting || !!this.walk && (o || t.running || !!t.vaulting || !!t.bar), r = !s && this.aim && !t.stowed && !this.reload && !this.dead;
    Y("game").classList.toggle("aiming", r), this.zoom += ((r ? 1 : 0) - this.zoom) * (1 - Math.exp(-e * 19));
    const n = this.zoom, a = 1 - n, l = Math.sin(t.step) * 0.012 * a;
    this.cam.fov = 2 * Math.atan(Math.tan((this.fov + (t.running ? 4 : 0)) * Math.PI / 360) / (1 + (this.kit.scope === 1 ? 0.26 : this.kit.scope - 1) * n)) * 180 / Math.PI, this.cam.updateProjectionMatrix();
    const h = os(t, n) + this.spec.cone * (1 - 0.23 * n), d = Y("cross");
    d.classList.toggle("air", h > 0), h && d.style.setProperty("--diameter", (innerHeight * this.cam.projectionMatrix.elements[5] * h).toFixed(1) + "px"), this.cam.position.set(t.x, t.y + t.viewHeight + (t.climbing ? 0.026 * Math.sin(t.climbed * 2 * Math.PI / 0.72) - 0.09 * Math.sin(t.pulling * Math.PI) : Math.cos(t.step * 2) * 9e-3 * this.gait), t.z), this.cam.rotation.set(t.lookPitch, t.yaw, t.roll, "YXZ"), this.dead && (this.killer ? (this.cam.position.copy(this.killer.model.position), this.cam.position.y += pr - this.killer.crouch * 0.6, this.cam.rotation.set(this.killer.pitch, this.killer.targetYaw, 0, "YXZ")) : (this.cam.position.set(0, 24, 32), this.cam.lookAt(0, 4, 0)));
    const p = this.legs.model;
    p.visible = !this.dead;
    const u = 1 - Math.exp(-e * 15), g = Math.min(1, Math.hypot(t.vx, t.vz) / 8);
    this.gait += ((t.grounded ? g : 0) - this.gait) * u, this.tuckLegs += ((!t.grounded && !t.climbing ? 1 : 0) - this.tuckLegs) * u;
    const f = (t.vx * Math.cos(t.yaw) - t.vz * Math.sin(t.yaw)) / 10;
    this.legs.pose(t.climbing ? t.climbed * 3.2 : t.step, this.gait, this.tuckLegs, t.climbing ? 1 : 0, f, t.crouch), p.position.x = t.x + 0.31 * Math.sin(t.yaw), p.position.z = t.z + 0.31 * Math.cos(t.yaw), p.position.y += t.y - t.crouch * 0.6, p.rotation.y = t.yaw;
    const v = c.MathUtils.smoothstep(-t.pitch, 0.53, 1.42), y = t.holster, b = y * y * (3 - 2 * y), k = wt(this.kit.gun), $ = 1 - this.reload / this.spec.reload, z = Ln(this.kit.gun, $), M = z.lift;
    this.moveHand?.(z), this.magazine && (this.magazine.position.set(z.x, z.y, z.z), this.magazine.rotation.set(0.13 * z.sweep, -0.11 * z.sweep, -0.16 * z.sweep)), this.round.visible = z.shell && $ > 0.43 && $ < 0.706, this.round.visible && this.round.position.set(z.x - 0.025, z.y - 0.091, z.z - 0.179);
    const S = Math.sin(t.vaulting * Math.PI), C = Math.sin(this.time * 2) * 3e-3 - S * 0.045, D = this.kick * this.kick * this.spec.kick, T = 0.025 * M + ((k ? 0.182 : 0.209) + v * 0.116) * a + l, L = ((k ? -0.145 : -0.151) + C + Math.abs(l) * 0.55 - 0.063 * v) * a - (k ? 0.101 : 0.117) * n + M * 0.111 + z.lock * 0.018 - z.tap * 0.019 + D * 0.025, x = (k ? -0.71 : -0.715) + Math.min(1.35, D) * 0.038 + n * 0.075 - M * 0.059 + z.lock * 0.018;
    this.rig.rotation.order = "YXZ", k ? (this.rig.position.set(T + b * 0.128, L - b * 0.39, x + b * 0.26), this.rig.rotation.set(D * 0.105 + M * 0.26 - b * 1.17, 0.14 * a + z.yaw + b * 0.2, -0.038 + z.roll - b * 0.55 - S * 0.28)) : (this.rig.position.set(T + b * 0.39, L + b * 0.63, x + b * 0.42), this.rig.rotation.set(D * 0.066 + M * 0.11 + b * 1.69, 0.145 * a + z.yaw - b * 0.82, -0.04 + z.roll - b * 0.67 - S * 0.28)), this.inertia.multiplyScalar(Math.exp(-e * 9));
    const m = a * (1 - b) * (1 - M);
    if (this.rig.rotation.z += m * (this.inertia.x * 0.28 + f * 0.052 + Math.sin(t.step) * this.gait * 0.032), this.rig.rotation.x += m * (this.inertia.y * 0.15 - 0.061 * this.gait + 7e-3 * Math.cos(this.time * 2)), this.rig.position.x += m * this.inertia.x * 0.055, this.rig.position.y += m * (this.inertia.y * 0.049 - 0.014 * this.gait), o && (this.stroke += e * (1.55 + Math.min(2.4, Math.hypot(t.vx, t.vz, t.vy) * 0.72))), this.barArms.pose(this.dead ? void 0 : t.bar, t.y), this.rig.visible = !s && b < 0.99 && !(this.kit.scope > 1 && n > 0.78), this.laser.model.visible = !1, !s && !this.handsFree && this.kit.laser && !this.dead && !t.stowed && !this.reload && !r && b < 0.05 && n < 0.1) {
      Se.origin.copy(this.cam.position), this.cam.getWorldDirection(Se.direction);
      const { distance: E } = this.trace(), A = this.range.model.visible ? this.range.contact(Se, E) : void 0;
      this.laser.aim(this.tip, this.rig, this.handsCam, this.cam, A?.distance ?? E, innerHeight);
    }
    this.hands.forEach((E, A) => {
      const F = A * 2 - 1;
      if (E.visible = !t.bar && (s || b > 0.25), o) {
        const Ee = this.stroke, U = (1 - Math.cos(Ee)) * 0.5;
        E.position.set(F * (0.105 + 0.19 * U), -0.123 - 0.084 * U + 0.043 * Math.sin(Ee), -0.61 + 0.21 * U), E.rotation.set(-1.22 + 0.48 * U, -F * (0.1 + 0.56 * U), F * 0.19);
        return;
      }
      if (!t.climbing && !t.bar) {
        const Ee = Math.sin(t.step + A * Math.PI) * this.gait, U = 0.105 * S + 0.044 * this.tuckLegs + 7e-3 * Math.sin(this.time * 2.7 + F * 0.38);
        E.position.set(F * (0.226 + 0.03 * U), -0.19 + Ee * 0.04 + U - (s ? 0 : (1 - b) * 0.24), -0.437 - Ee * 0.068), E.rotation.set(-0.74 - 0.5 * S + 0.13 * Ee, F * 0.35, -F * 0.24);
        return;
      }
      const O = t.climbed * Math.PI / 0.72 + A * Math.PI, ne = Math.max(0, Math.cos(O)), pe = t.pulling ? 0.103 - 0.39 * c.MathUtils.smoothstep(t.pulling, 0.12 + A * 0.07, 0.91) : 0.108 * Math.sin(O);
      E.position.set(F * (0.21 + pe * 0.17), -0.087 + pe - (1 - b) * 0.31, -0.45 - pe * 0.28 + (t.pulling ? 0 : ne * 0.081)), E.rotation.set(-0.25 - t.pulling * 0.78 - 0.21 * ne, -F * 0.16, F * 0.19);
    }), this.muzzle.visible = this.kick > 0.67 && !t.stowed && !s, this.impact.visible = this.impact.visible && this.kick > 0.08, Wo(this.muzzle, this.kick, this.shots, 0.67), Wo(this.impact, this.kick, this.shots, 0.08), this.fireLight.intensity = this.muzzle.visible ? Math.max(0, this.kick - 0.67) * 0.94 : 0, this.fireLight.intensity && (this.rig.updateMatrix(), this.fireLight.position.copy(this.muzzle.position).applyMatrix4(this.rig.matrix), this.fireLight.position.y += 0.13);
    const w = this.dead ? "dead" : r && this.kit.scope > 1 ? "scope" : t.stowed || s ? "stowed" : "free";
    this.lastAnim !== w && (this.lastAnim = w, Y("game").dataset.state = w);
  }
  hud() {
    const e = this.player;
    Y("damage").hidden = this.time >= this.damageEnd, Y("damage").style.opacity = String(Math.min(1, Math.max(0, (this.damageEnd - this.time) * 4))), re("heads", this.headshots.label(this.time, "Headshot")), re("streak", this.streak.label(this.time, "Elimination")), Y("payout").hidden = this.time >= this.paidUntil, re("health", String(Math.ceil(this.hp))), Y("armorHud").hidden = !this.hasArmor || !!this.room?.match, re("armorCount", String(this.armor)), Y("armorbar").style.transform = "scaleX(" + this.armor / Oo + ")", Y("healthbar").style.transform = "scaleX(" + this.hp / 100 + ")", Y("stamina").style.transform = "scaleX(" + e.stamina + ")", Y("stamina").classList.toggle("low", e.exhausted), re("count", String(this.ammo).padStart(2, "0")), re("capacity", "/ " + this.spec.ammo), re("weaponName", this.spec.name + (this.kit.skin ? " · " + Q[this.kit.skin].name : "") + "   ·   " + this.kit.scope + "×"), re("score", this.kills + "  /  " + this.deaths), Y("ammoHud").hidden = !!this.walk?.swimming || !!e.bar || this.handsFree;
    const t = this.run, o = Y("routeGuide");
    if (o.hidden = !t || t.done, this.walk && this.map) {
      const s = this.map;
      re("gamemode", s.name), re("task", s.status ? s.status(e.x, e.z, this.cam.position.y) : s.city + "   /   Volný trénink"), re("tutorial", (document.pointerLockElement || e.bar ? "" : "Táhni myší     ·     ") + (this.walk.swimming ? "WASD   Plavat     ·     C   Ponořit     ·     Mezerník   Vynořit     ·     M   Mapa" : e.bar ? "Pusť E pro návrat dolů     ·     Mezerník   Odskok" : (this.handsFree ? "G   Vytáhnout zbraň" : "G   Schovat zbraň") + "   ·   B   Výbava   ·   F   Palba botů " + (this.botsActive ? "zap." : "vyp.") + "   ·   M   Mapa"));
    } else if (t) {
      if (re("gamemode", (t.course.difficulty === "Local" ? "Mod IO" : "Challenge") + "   /   " + t.course.name), re("task", "Gates  " + t.step + "/" + t.course.checkpoints.length + "    ·    " + ei(this.elapsed)), re("tutorial", "Shift   Sprint     ·     " + (this.spec.triple ? "Space ×3   Triple jump" : "Space ×2   Double jump") + "     ·     T   Retry     ·     M   Map     ·     Esc   Menu"), !t.done) {
        const s = t.target, r = Math.hypot(s.x - e.x, s.top - e.y, s.z - e.z);
        Y("compass").style.transform = "rotate(" + (e.yaw - Mi(e, s)) + "rad)", re("objective", t.cue + "    ·    " + Math.ceil(r) + " m");
      }
    } else if (this.room?.match) {
      const s = this.room.match, r = s.player(this.room.id), n = s.players.filter((l) => l.life > 0).length;
      re("gamemode", "Deathmatch   /   " + this.room.code), re("task", (n < 2 ? "Waiting for players" : "First to " + Fi) + "   •   " + n + " / 4"), re("tutorial", r.shield && r.life === this.life ? "Spawn protection   ·   Ends when you fire" : "M   Map    ·    ESC   Menu");
      const a = s.players.map((l) => [l.id, !!l.life, l.kills, l.deaths].join(":")).join("|");
      a !== this.lastBoard && (Y("leaderboard").innerHTML = Cs(s.players, this.room.id), this.lastBoard = a);
    } else re("gamemode", this.room ? "Room   " + this.room.code : "Practice   /   Skyline"), re("task", this.room ? this.room.peer ? "Duel   •   2 / 2" : "Waiting for opponent   •   1 / 2" : "Gates  " + this.gate + "/10" + (this.gate ? "    " + (this.time - this.lap).toFixed(1) + " s" : "")), re("tutorial", this.room ? "M   Map    ·    ESC   Menu" : "G   Holster   ·   B   Loadout     ·     F   Bots  " + (this.botsActive ? this.actors.filter((s) => s.hp > 0).length + " left" : "OFF") + "     ·     T   Reset     ·     M   Map     ·     ESC   Menu");
    Y("hit").style.opacity = String(this.pulse), Y("marker").style.opacity = String(this.hit * 9), re("move", this.walk && !this.dead && e.bar ? e.bar.lift === 1 ? "Výdrž na hrazdě" : "Přítah" : this.walk && !this.dead && !this.walk.swimming && e.nearbyBar ? "Drž E   ·   Přítah na hrazdě" : e.rolling ? "Roll" : e.sliding ? "Slide" : e.crouch > 0.55 ? "Crouch" : e.vaulting ? "Vault" : e.pulling ? "Pull up" : e.climbing ? "Climb   " + (this.spec.reach - e.climbed).toFixed(1) + " m   ·   Space   Wall jump" : this.handsFree ? "Free hands  ·  G   Draw weapon" : e.stowed ? "Drawing weapon" : this.reload ? "Reloading" : e.exhausted ? "Recovering" : ""), Y("hint").hidden = this.hintEnd < this.time, this.dead && re("timer", String(Math.max(1, Math.ceil((this.deathUntil - performance.now()) / 1e3))));
  }
  frame = (e) => {
    if (!this.active) return;
    this.af = requestAnimationFrame(this.frame);
    const t = Math.max(0, Math.min(0.1, (e - this.previous) * 1e-3));
    if (this.previous = e, !(this.room?.match && (this.syncMatch(this.room), this.room.match.winner)) && (this.dead && performance.now() >= this.deathUntil && (this.spawn(), this.onSpawn()), !(this.lost || this.renderer.getContext().isContextLost()) && !(this.paused && !this.room && !this.dead))) {
      for (this.accumulator += t; this.accumulator >= 1 / 120; ) this.simulate(1 / 120), this.accumulator -= 1 / 120;
      this.range.model.visible && this.range.update(t), this.updateActors(t), $i.value = this.time, this.outdoors || this.world.update(this.time, this.room || this.run?.done ? -1 : this.run?.step ?? this.gate, this.cfg.quality), this.view.environment = this.scene.environment, this.view.environmentIntensity = 0.78, this.viewModel(t), this.hud(), this.outdoors ? this.outdoors.render(this.renderer, this.cam, this.time, this.cfg.quality) : this.fx.render(this.scene, this.cam, this.time, this.world.ground), this.lens.uniforms.feed.value = this.fx.opticalFeed, this.lens.uniforms.live.value = !!this.fx.opticalFeed, this.renderer.clearDepth(), this.dead || this.renderer.render(this.view, this.handsCam), this.cfg.fps && (this.frames++, e - this.fpsTime > 550 && (re("fps", Math.round(this.frames * 1e3 / (e - this.fpsTime)) + " FPS  ·  " + this.fx.renderSize), this.fpsTime = e, this.frames = 0));
    }
  };
}
const go = (i) => i.map((e) => e.x + "," + e.z).join(" ");
function Ns(i, e, t) {
  return `<rect x="${i.x - i.w / 2}" y="${i.z - i.d / 2}" width="${i.w}" height="${i.d}" rx=".28" fill="${e}" stroke="${t}" stroke-width=".15"/>`;
}
function ta(i) {
  const e = i.platforms, t = e[e.length - 1];
  return `<svg class="routePreview" viewBox="-30 -29 60 58" aria-hidden="true">
    ${e.map((o) => Ns(o, "#263845", "#547485")).join("")}
    <polyline points="${go(e)}" stroke="currentColor" fill="none" stroke-width=".79" stroke-linejoin="round"/>
    ${e.map((o) => `<circle cx="${o.x}" cy="${o.z}" r="1.02" fill="currentColor"/>`).join("")}
    <circle cx="${e[0].x}" cy="${e[0].z}" r="2" fill="white"/>
    <circle cx="${t.x}" cy="${t.z}" r="2.65" fill="#ceff1a" stroke="#101822" stroke-width=".55"/>
  </svg>`;
}
function ia({ x: i, z: e, yaw: t, run: o, gate: s, enemies: r, duel: n, site: a }) {
  if (a) return a.minimap({ x: i, z: e, yaw: t, enemies: r });
  const l = o?.course ?? xt, h = n ? [] : l.checkpoints, d = o ? o.course.platforms : h, p = h[s], u = o?.course.accent ?? "#66e1f7", g = l.blocks.map((b, k) => {
    const $ = 13 + Math.min(25, b.top * 1.35), z = o && o.course.difficulty !== "Local" && k >= d.length;
    return Ns(b, z ? "#462d34" : "hsl(208 24% " + $ + "%)", z ? "#ff8466" : b === p ? "#ceff1a" : "#7190a3");
  }).join(""), f = n ? "" : `
    <polyline points="${go(d)}" stroke="${u}" stroke-width=".35" stroke-dasharray=".8 .65" fill="none"/>
    <polyline points="${go(d.slice(0, s + (o ? 1 : 0)))}" stroke="${u}" stroke-width=".46" fill="none"/>
    ${h.map((b, k) => `<g transform="translate(${b.x} ${b.z})">
      <circle r="${k === s ? 1.87 : 1.45}" fill="${k === s ? "#ceff1a" : k < s ? u : "#101b25"}" stroke="${k === s ? "white" : u}" stroke-width=".14"/>
      <text y=".66" font-size="2.05" font-weight="800" text-anchor="middle" fill="${k <= s ? "#0c1116" : "white"}">${k + 1}</text>
    </g>`).join("")}`, v = l.pads.map((b) => `<g transform="translate(${b.x} ${b.z})">
    <rect x="-1.58" y="-1.58" width="3.16" height="3.16" fill="#087990" stroke="#5bf9ff" stroke-width=".16"/>
    <path d="M-1 .95 0 .1 1 .95 M-1 -.18 0 -1.05 1 -.18" fill="none" stroke="#adffff" stroke-width=".43"/>
  </g>`).join(""), y = n ? "" : r.map((b) => `<circle r=".72" cx="${b.x}" cy="${b.z}" fill="#ff5436" stroke="#34151b" stroke-width=".19"/>`).join("");
  return `<div class="mapBody">
    <svg class="radar" viewBox="-33 -33 66 66" role="img" aria-label="Overhead map of ${o?.course.name ?? "Skyline"}">
      <defs><pattern id="grid" width="4" height="4" patternUnits="userSpaceOnUse"><path d="M0 4 V0 H4" stroke="#303e4b" fill="none" stroke-width=".1"/></pattern></defs>
      <rect x="-33" y="-33" width="66" height="66" fill="url(#grid)"/>
      ${g}${v}${f}${y}
      <g transform="translate(${i} ${e}) rotate(${-t * 180 / Math.PI})">
        <path d="M0 0 -5 -7 Q0 -10 5 -7 Z" fill="#fff" opacity=".19"/>
        <path d="M0 -2.35 1.68 1.65 0 .98 -1.68 1.65Z" fill="white" stroke="#060d12" stroke-width=".32"/>
      </g>
      <path d="M29 -28 30 -31 31 -28 30 -28.7Z" fill="white"/>
      <text x="30" y="-25.7" fill="white" text-anchor="middle" font-size="2.1">N</text>
    </svg>
    <div class="mapKey"><small>${o ? o.course.difficulty === "Local" ? "Mod IO" : "Parkour Challenge" : n ? "Private duel" : "Practice"}</small>
      <h3>${o?.course.name ?? "Skyline"}</h3>
      <p>${o ? "Gate " + (s + 1) + " / " + h.length + " · " + o.cue : n ? "Match still live" : "Gate " + (s + 1) + " / " + h.length}</p>
      <div><i class="you"></i>You</div>
      ${n ? "" : '<div><i class="objective"></i>Next gate</div><div><i class="bot"></i>Bots</div>'}
      ${l.pads.length ? '<div><i class="pad"></i>Launch pad</div>' : ""}
      <p>Brighter platforms are higher.</p>
    </div>
  </div>`;
}
class oa {
  constructor() {
  }
  static detectEnvironment() {
    var e;
    if (typeof WebSocket < "u") return { type: "native", wsConstructor: WebSocket };
    const t = globalThis;
    if (typeof globalThis < "u" && typeof t.WebSocket < "u") return { type: "native", wsConstructor: t.WebSocket };
    const o = typeof global < "u" ? global : void 0;
    if (o && typeof o.WebSocket < "u") return { type: "native", wsConstructor: o.WebSocket };
    if (typeof globalThis < "u" && typeof t.WebSocketPair < "u" && typeof globalThis.WebSocket > "u") return { type: "cloudflare", error: "Cloudflare Workers detected. WebSocket clients are not supported in Cloudflare Workers.", workaround: "Use Cloudflare Workers WebSocket API for server-side WebSocket handling, or deploy to a different runtime." };
    if (typeof globalThis < "u" && t.EdgeRuntime || typeof navigator < "u" && !((e = navigator.userAgent) === null || e === void 0) && e.includes("Vercel-Edge")) return { type: "unsupported", error: "Edge runtime detected (Vercel Edge/Netlify Edge). WebSockets are not supported in edge functions.", workaround: "Use serverless functions or a different deployment target for WebSocket functionality." };
    const s = globalThis.process;
    if (s) {
      const r = s.versions;
      if (r && r.node) return { type: "unsupported", error: "Node.js detected but native WebSocket not found.", workaround: "Ensure you are running Node.js 22+ or provide a WebSocket implementation via the transport option." };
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
const sa = "2.120.1", ra = `realtime-js/${sa}`, Hs = "1.0.0", Ws = "2.0.0", na = Ws, aa = 1e4, la = 15e3, ca = 1e4, ha = 100, ut = { closed: "closed", errored: "errored", joined: "joined", joining: "joining", leaving: "leaving" }, Xs = { close: "phx_close", error: "phx_error", join: "phx_join", leave: "phx_leave", access_token: "access_token" }, bo = { connecting: "connecting", closing: "closing", closed: "closed" };
class di {
  constructor(e) {
    this.HEADER_LENGTH = 1, this.USER_BROADCAST_PUSH_META_LENGTH = 6, this.KINDS = { userBroadcastPush: 3, userBroadcast: 4 }, this.BINARY_ENCODING = 0, this.JSON_ENCODING = 1, this.BROADCAST_EVENT = "broadcast", this.allowedMetadataKeys = di.DEFAULT_METADATA_KEYS, this.allowedMetadataKeys = e ?? di.DEFAULT_METADATA_KEYS;
  }
  encode(e, t) {
    if (e.event === this.BROADCAST_EVENT && !(e.payload instanceof ArrayBuffer) && typeof e.payload.event == "string") return t(this._binaryEncodeUserBroadcastPush(e));
    let o = [e.join_ref, e.ref, e.topic, e.event, e.payload];
    return t(JSON.stringify(o));
  }
  _binaryEncodeUserBroadcastPush(e) {
    var t;
    return this._isArrayBuffer((t = e.payload) === null || t === void 0 ? void 0 : t.payload) ? this._encodeBinaryUserBroadcastPush(e) : this._encodeJsonUserBroadcastPush(e);
  }
  _encodeBinaryUserBroadcastPush(e) {
    var t, o;
    const s = (o = (t = e.payload) === null || t === void 0 ? void 0 : t.payload) !== null && o !== void 0 ? o : new ArrayBuffer(0);
    return this._encodeUserBroadcastPush(e, this.BINARY_ENCODING, s);
  }
  _encodeJsonUserBroadcastPush(e) {
    var t, o;
    const s = (o = (t = e.payload) === null || t === void 0 ? void 0 : t.payload) !== null && o !== void 0 ? o : {}, r = new TextEncoder().encode(JSON.stringify(s)).buffer;
    return this._encodeUserBroadcastPush(e, this.JSON_ENCODING, r);
  }
  _encodeUserBroadcastPush(e, t, o) {
    var s, r;
    const n = new TextEncoder(), a = n.encode(e.topic), l = n.encode((s = e.ref) !== null && s !== void 0 ? s : ""), h = n.encode((r = e.join_ref) !== null && r !== void 0 ? r : ""), d = n.encode(e.payload.event), p = this.allowedMetadataKeys ? this._pick(e.payload, this.allowedMetadataKeys) : {}, u = n.encode(Object.keys(p).length === 0 ? "" : JSON.stringify(p));
    if (h.length > 255) throw new Error(`joinRef length ${h.length} exceeds maximum of 255`);
    if (l.length > 255) throw new Error(`ref length ${l.length} exceeds maximum of 255`);
    if (a.length > 255) throw new Error(`topic length ${a.length} exceeds maximum of 255`);
    if (d.length > 255) throw new Error(`userEvent length ${d.length} exceeds maximum of 255`);
    if (u.length > 255) throw new Error(`metadata length ${u.length} exceeds maximum of 255`);
    const g = this.USER_BROADCAST_PUSH_META_LENGTH + h.length + l.length + a.length + d.length + u.length, f = new ArrayBuffer(this.HEADER_LENGTH + g), v = new DataView(f), y = new Uint8Array(f);
    let b = 0;
    v.setUint8(b++, this.KINDS.userBroadcastPush), v.setUint8(b++, h.length), v.setUint8(b++, l.length), v.setUint8(b++, a.length), v.setUint8(b++, d.length), v.setUint8(b++, u.length), v.setUint8(b++, t), y.set(h, b), b += h.length, y.set(l, b), b += l.length, y.set(a, b), b += a.length, y.set(d, b), b += d.length, y.set(u, b), b += u.length;
    var k = new Uint8Array(f.byteLength + o.byteLength);
    return k.set(new Uint8Array(f), 0), k.set(new Uint8Array(o), f.byteLength), k.buffer;
  }
  decode(e, t) {
    if (this._isArrayBuffer(e)) {
      let o = this._binaryDecode(e);
      return t(o);
    }
    if (typeof e == "string") {
      const o = JSON.parse(e), [s, r, n, a, l] = o;
      return t({ join_ref: s, ref: r, topic: n, event: a, payload: l });
    }
    return t({});
  }
  _binaryDecode(e) {
    const t = new DataView(e), o = t.getUint8(0), s = new TextDecoder();
    if (o === this.KINDS.userBroadcast) return this._decodeUserBroadcast(e, t, s);
  }
  _decodeUserBroadcast(e, t, o) {
    const s = t.getUint8(1), r = t.getUint8(2), n = t.getUint8(3), a = t.getUint8(4);
    let l = this.HEADER_LENGTH + 4;
    const h = o.decode(e.slice(l, l + s));
    l = l + s;
    const d = o.decode(e.slice(l, l + r));
    l = l + r;
    const p = o.decode(e.slice(l, l + n));
    l = l + n;
    const u = e.slice(l, e.byteLength), g = a === this.JSON_ENCODING ? JSON.parse(o.decode(u)) : u, f = { type: this.BROADCAST_EVENT, event: d, payload: g };
    return n > 0 && (f.meta = JSON.parse(p)), { join_ref: null, ref: null, topic: h, event: this.BROADCAST_EVENT, payload: f };
  }
  _isArrayBuffer(e) {
    var t;
    return e instanceof ArrayBuffer || ((t = e?.constructor) === null || t === void 0 ? void 0 : t.name) === "ArrayBuffer";
  }
  _pick(e, t) {
    return !e || typeof e != "object" ? {} : Object.fromEntries(Object.entries(e).filter(([o]) => t.includes(o)));
  }
}
di.DEFAULT_METADATA_KEYS = ["persist"];
var he;
(function(i) {
  i.abstime = "abstime", i.bool = "bool", i.date = "date", i.daterange = "daterange", i.float4 = "float4", i.float8 = "float8", i.int2 = "int2", i.int4 = "int4", i.int4range = "int4range", i.int8 = "int8", i.int8range = "int8range", i.json = "json", i.jsonb = "jsonb", i.money = "money", i.numeric = "numeric", i.oid = "oid", i.reltime = "reltime", i.text = "text", i.time = "time", i.timestamp = "timestamp", i.timestamptz = "timestamptz", i.timetz = "timetz", i.tsrange = "tsrange", i.tstzrange = "tstzrange";
})(he || (he = {}));
const cs = (i, e, t = {}) => {
  var o;
  const s = (o = t.skipTypes) !== null && o !== void 0 ? o : [];
  return e ? Object.keys(e).reduce((r, n) => (r[n] = da(n, i, e, s), r), {}) : {};
}, da = (i, e, t, o) => {
  const s = e.find((a) => a.name === i), r = s?.type, n = t[i];
  return r && !o.includes(r) ? Ks(r, n) : yo(n);
}, Ks = (i, e) => {
  if (i.charAt(0) === "_") {
    const t = i.slice(1, i.length);
    return fa(e, t);
  }
  switch (i) {
    case he.bool:
      return ua(e);
    case he.float4:
    case he.float8:
    case he.int2:
    case he.int4:
    case he.int8:
    case he.numeric:
    case he.oid:
      return pa(e);
    case he.json:
    case he.jsonb:
      return ma(e);
    case he.timestamp:
      return va(e);
    case he.abstime:
    case he.date:
    case he.daterange:
    case he.int4range:
    case he.int8range:
    case he.money:
    case he.reltime:
    case he.text:
    case he.time:
    case he.timestamptz:
    case he.timetz:
    case he.tsrange:
    case he.tstzrange:
      return yo(e);
    default:
      return yo(e);
  }
}, yo = (i) => i, ua = (i) => {
  switch (i) {
    case "t":
      return !0;
    case "f":
      return !1;
    default:
      return i;
  }
}, pa = (i) => {
  if (typeof i == "string") {
    const e = parseFloat(i);
    if (!Number.isNaN(e)) return e;
  }
  return i;
}, ma = (i) => {
  if (typeof i == "string") try {
    return JSON.parse(i);
  } catch {
    return i;
  }
  return i;
}, fa = (i, e) => {
  if (typeof i != "string") return i;
  const t = i.length - 1, o = i[t];
  if (i[0] === "{" && o === "}") {
    let s;
    const r = i.slice(1, t);
    try {
      s = JSON.parse("[" + r + "]");
    } catch {
      s = r ? r.split(",") : [];
    }
    return s.map((n) => Ks(e, n));
  }
  return i;
}, va = (i) => typeof i == "string" ? i.replace(" ", "T") : i, Js = (i) => {
  const e = new URL(i);
  return e.protocol = e.protocol.replace(/^ws/i, "http"), e.pathname = e.pathname.replace(/\/+$/, "").replace(/\/socket\/websocket$/i, "").replace(/\/socket$/i, "").replace(/\/websocket$/i, ""), e.pathname === "" || e.pathname === "/" ? e.pathname = "/api/broadcast" : e.pathname = e.pathname + "/api/broadcast", e.href;
};
var Gt = (i) => typeof i == "function" ? i : function() {
  return i;
}, ga = typeof self < "u" ? self : null, Lt = typeof window < "u" ? window : null, Ze = ga || Lt || globalThis, ba = "2.0.0", ya = 1e4, wa = 1e3, xa = 100, Ye = { connecting: 0, open: 1, closing: 2, closed: 3 }, je = { closed: "closed", errored: "errored", joined: "joined", joining: "joining", leaving: "leaving" }, ot = { close: "phx_close", error: "phx_error", join: "phx_join", reply: "phx_reply", leave: "phx_leave" }, wo = { longpoll: "longpoll", websocket: "websocket" }, ka = { complete: 4 }, xo = "base64url.bearer.phx.", wi = class {
  constructor(i, e, t, o) {
    this.channel = i, this.event = e, this.payload = t || function() {
      return {};
    }, this.receivedResp = null, this.timeout = o, this.timeoutTimer = null, this.recHooks = [], this.sent = !1, this.ref = void 0;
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
    this.recHooks.filter((o) => o.status === i).forEach((o) => o.callback(e));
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
}, Zs = class {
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
}, Ma = class {
  constructor(i, e, t) {
    this.state = je.closed, this.topic = i, this.params = Gt(e || {}), this.socket = t, this.bindings = [], this.bindingRef = 0, this.timeout = this.socket.timeout, this.joinedOnce = !1, this.joinPush = new wi(this, ot.join, this.params, this.timeout), this.pushBuffer = [], this.stateChangeRefs = [], this.rejoinTimer = new Zs(() => {
      this.socket.isConnected() && this.rejoin();
    }, this.socket.rejoinAfterMs), this.stateChangeRefs.push(this.socket.onError(() => this.rejoinTimer.reset())), this.stateChangeRefs.push(this.socket.onOpen(() => {
      this.rejoinTimer.reset(), this.isErrored() && this.rejoin();
    })), this.joinPush.receive("ok", () => {
      this.state = je.joined, this.rejoinTimer.reset(), this.pushBuffer.forEach((o) => o.send()), this.pushBuffer = [];
    }), this.joinPush.receive("error", (o) => {
      this.state = je.errored, this.socket.hasLogger() && this.socket.log("channel", `error ${this.topic}`, o), this.socket.isConnected() && this.rejoinTimer.scheduleTimeout();
    }), this.onClose(() => {
      this.rejoinTimer.reset(), this.socket.hasLogger() && this.socket.log("channel", `close ${this.topic}`), this.state = je.closed, this.socket.remove(this);
    }), this.onError((o) => {
      this.socket.hasLogger() && this.socket.log("channel", `error ${this.topic}`, o), this.isJoining() && this.joinPush.reset(), this.state = je.errored, this.socket.isConnected() && this.rejoinTimer.scheduleTimeout();
    }), this.joinPush.receive("timeout", () => {
      this.socket.hasLogger() && this.socket.log("channel", `timeout ${this.topic}`, this.joinPush.timeout), new wi(this, ot.leave, Gt({}), this.timeout).send(), this.state = je.errored, this.joinPush.reset(), this.socket.isConnected() && this.rejoinTimer.scheduleTimeout();
    }), this.on(ot.reply, (o, s) => {
      this.trigger(this.replyEventName(s), o);
    });
  }
  join(i = this.timeout) {
    if (this.joinedOnce) throw new Error("tried to join multiple times. 'join' can only be called a single time per channel instance");
    return this.timeout = i, this.joinedOnce = !0, this.rejoin(), this.joinPush;
  }
  teardown() {
    this.pushBuffer.forEach((i) => i.destroy()), this.pushBuffer = [], this.rejoinTimer.reset(), this.joinPush.destroy(), this.state = je.closed, this.bindings = [];
  }
  onClose(i) {
    this.on(ot.close, i);
  }
  onError(i) {
    return this.on(ot.error, (e) => i(e));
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
    let o = new wi(this, i, function() {
      return e;
    }, t);
    return this.canPush() ? o.send() : (o.startTimeout(), this.pushBuffer.push(o)), o;
  }
  leave(i = this.timeout) {
    this.rejoinTimer.reset(), this.joinPush.cancelTimeout(), this.state = je.leaving;
    let e = () => {
      this.socket.hasLogger() && this.socket.log("channel", `leave ${this.topic}`), this.trigger(ot.close, "leave");
    }, t = new wi(this, ot.leave, Gt({}), i);
    return t.receive("ok", () => e()).receive("timeout", () => e()), t.send(), this.canPush() || t.trigger("ok", {}), t;
  }
  onMessage(i, e, t) {
    return e;
  }
  filterBindings(i, e, t) {
    return !0;
  }
  isMember(i, e, t, o) {
    return this.topic !== i ? !1 : o && o !== this.joinRef() ? (this.socket.hasLogger() && this.socket.log("channel", "dropping outdated message", { topic: i, event: e, payload: t, joinRef: o }), !1) : !0;
  }
  joinRef() {
    return this.joinPush.ref;
  }
  rejoin(i = this.timeout) {
    this.isLeaving() || (this.socket.leaveOpenTopic(this.topic), this.state = je.joining, this.joinPush.resend(i));
  }
  trigger(i, e, t, o) {
    let s = this.onMessage(i, e, t, o);
    if (e && !s) throw new Error("channel onMessage callbacks must return the payload, modified or unmodified");
    let r = this.bindings.filter((n) => n.event === i && this.filterBindings(n, e, t));
    for (let n = 0; n < r.length; n++) r[n].callback(s, t, o || this.joinRef());
  }
  replyEventName(i) {
    return `chan_reply_${i}`;
  }
  isClosed() {
    return this.state === je.closed;
  }
  isErrored() {
    return this.state === je.errored;
  }
  isJoined() {
    return this.state === je.joined;
  }
  isJoining() {
    return this.state === je.joining;
  }
  isLeaving() {
    return this.state === je.leaving;
  }
}, Ai = class {
  static request(i, e, t, o, s, r, n) {
    if (Ze.XDomainRequest) {
      let a = new Ze.XDomainRequest();
      return this.xdomainRequest(a, i, e, o, s, r, n);
    } else if (Ze.XMLHttpRequest) {
      let a = new Ze.XMLHttpRequest();
      return this.xhrRequest(a, i, e, t, o, s, r, n);
    } else {
      if (Ze.fetch && Ze.AbortController) return this.fetchRequest(i, e, t, o, s, r, n);
      throw new Error("No suitable XMLHttpRequest implementation found");
    }
  }
  static fetchRequest(i, e, t, o, s, r, n) {
    let a = { method: i, headers: t, body: o }, l = null;
    return s && (l = new AbortController(), setTimeout(() => l.abort(), s), a.signal = l.signal), Ze.fetch(e, a).then((h) => h.text()).then((h) => this.parseJSON(h)).then((h) => n && n(h)).catch((h) => {
      h.name === "AbortError" && r ? r() : n && n(null);
    }), l;
  }
  static xdomainRequest(i, e, t, o, s, r, n) {
    return i.timeout = s, i.open(e, t), i.onload = () => {
      let a = this.parseJSON(i.responseText);
      n && n(a);
    }, r && (i.ontimeout = r), i.onprogress = () => {
    }, i.send(o), i;
  }
  static xhrRequest(i, e, t, o, s, r, n, a) {
    i.open(e, t, !0), i.timeout = r;
    for (let [l, h] of Object.entries(o)) i.setRequestHeader(l, h);
    return i.onerror = () => a && a(null), i.onreadystatechange = () => {
      if (i.readyState === ka.complete && a) {
        let l = this.parseJSON(i.responseText);
        a(l);
      }
    }, n && (i.ontimeout = n), i.send(s), i;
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
    for (var o in i) {
      if (!Object.prototype.hasOwnProperty.call(i, o)) continue;
      let s = e ? `${e}[${o}]` : o, r = i[o];
      typeof r == "object" ? t.push(this.serialize(r, s)) : t.push(encodeURIComponent(s) + "=" + encodeURIComponent(r));
    }
    return t.join("&");
  }
  static appendParams(i, e) {
    if (Object.keys(e).length === 0) return i;
    let t = i.match(/\?/) ? "&" : "?";
    return `${i}${t}${this.serialize(e)}`;
  }
}, Ea = (i) => {
  let e = "", t = new Uint8Array(i), o = t.byteLength;
  for (let s = 0; s < o; s++) e += String.fromCharCode(t[s]);
  return btoa(e);
}, At = class {
  constructor(i, e) {
    e && e.length === 2 && e[1].startsWith(xo) && (this.authToken = atob(e[1].slice(xo.length))), this.endPoint = null, this.token = null, this.skipHeartbeat = !0, this.reqs = /* @__PURE__ */ new Set(), this.awaitingBatchAck = !1, this.currentBatch = null, this.currentBatchTimer = null, this.batchBuffer = [], this.onopen = function() {
    }, this.onerror = function() {
    }, this.onmessage = function() {
    }, this.onclose = function() {
    }, this.pollEndpoint = this.normalizeEndpoint(i), this.readyState = Ye.connecting, setTimeout(() => this.poll(), 0);
  }
  normalizeEndpoint(i) {
    return i.replace("ws://", "http://").replace("wss://", "https://").replace(new RegExp("(.*)/" + wo.websocket), "$1/" + wo.longpoll);
  }
  endpointURL() {
    return Ai.appendParams(this.pollEndpoint, { token: this.token });
  }
  closeAndRetry(i, e, t) {
    this.close(i, e, t), this.readyState = Ye.connecting;
  }
  ontimeout() {
    this.onerror("timeout"), this.closeAndRetry(1005, "timeout", !1);
  }
  isActive() {
    return this.readyState === Ye.open || this.readyState === Ye.connecting;
  }
  poll() {
    const i = { Accept: "application/json" };
    this.authToken && (i["X-Phoenix-AuthToken"] = this.authToken), this.ajax("GET", i, null, () => this.ontimeout(), (e) => {
      if (e) {
        var { status: t, token: o, messages: s } = e;
        if (t === 410 && this.token !== null) {
          this.onerror(410), this.closeAndRetry(3410, "session_gone", !1);
          return;
        }
        this.token = o;
      } else t = 0;
      switch (t) {
        case 200:
          s.forEach((r) => {
            setTimeout(() => this.onmessage({ data: r }), 0);
          }), this.poll();
          break;
        case 204:
          this.poll();
          break;
        case 410:
          this.readyState = Ye.open, this.onopen({}), this.poll();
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
    typeof i != "string" && (i = Ea(i)), this.currentBatch ? this.currentBatch.push(i) : this.awaitingBatchAck ? this.batchBuffer.push(i) : (this.currentBatch = [i], this.currentBatchTimer = setTimeout(() => {
      this.batchSend(this.currentBatch), this.currentBatch = null;
    }, 0));
  }
  batchSend(i, e = 0) {
    this.awaitingBatchAck = !0;
    const t = e + xa, o = i.slice(e, t);
    this.ajax("POST", { "Content-Type": "application/x-ndjson" }, o.join(`
`), () => this.onerror("timeout"), (s) => {
      !s || s.status !== 200 ? (this.awaitingBatchAck = !1, this.onerror(s && s.status), this.closeAndRetry(1011, "internal server error", !1)) : t < i.length ? this.batchSend(i, t) : this.batchBuffer.length > 0 ? (this.batchSend(this.batchBuffer), this.batchBuffer = []) : this.awaitingBatchAck = !1;
    });
  }
  close(i, e, t) {
    for (let s of this.reqs) s.abort();
    this.readyState = Ye.closed;
    let o = Object.assign({ code: 1e3, reason: void 0, wasClean: !0 }, { code: i, reason: e, wasClean: t });
    this.batchBuffer = [], clearTimeout(this.currentBatchTimer), this.currentBatchTimer = null, typeof CloseEvent < "u" ? this.onclose(new CloseEvent("close", o)) : this.onclose(o);
  }
  ajax(i, e, t, o, s) {
    let r, n = () => {
      this.reqs.delete(r), o();
    };
    r = Ai.request(i, this.endpointURL(), e, t, this.timeout, n, (a) => {
      this.reqs.delete(r), this.isActive() && s(a);
    }), this.reqs.add(r);
  }
}, Sa = class Yt {
  constructor(e, t = {}) {
    let o = t.events || { state: "presence_state", diff: "presence_diff" };
    this.state = /* @__PURE__ */ Object.create(null), this.pendingDiffs = [], this.channel = e, this.joinRef = null, this.caller = { onJoin: function() {
    }, onLeave: function() {
    }, onSync: function() {
    } }, this.channel.on(o.state, (s) => {
      let { onJoin: r, onLeave: n, onSync: a } = this.caller;
      this.joinRef = this.channel.joinRef(), this.state = Yt.syncState(this.state, s, r, n), this.pendingDiffs.forEach((l) => {
        this.state = Yt.syncDiff(this.state, l, r, n);
      }), this.pendingDiffs = [], a();
    }), this.channel.on(o.diff, (s) => {
      let { onJoin: r, onLeave: n, onSync: a } = this.caller;
      this.inPendingSyncState() ? this.pendingDiffs.push(s) : (this.state = Yt.syncDiff(this.state, s, r, n), a());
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
    return Yt.list(this.state, e);
  }
  inPendingSyncState() {
    return !this.joinRef || this.joinRef !== this.channel.joinRef();
  }
  static syncState(e, t, o, s) {
    let r = this.toNullProtoObj(this.clone(e));
    t = this.toNullProtoObj(t);
    let n = /* @__PURE__ */ Object.create(null), a = /* @__PURE__ */ Object.create(null);
    return this.map(r, (l, h) => {
      t[l] || (a[l] = h);
    }), this.map(t, (l, h) => {
      let d = r[l];
      if (d) {
        let p = h.metas.map((v) => v.phx_ref), u = d.metas.map((v) => v.phx_ref), g = h.metas.filter((v) => u.indexOf(v.phx_ref) < 0), f = d.metas.filter((v) => p.indexOf(v.phx_ref) < 0);
        g.length > 0 && (n[l] = h, n[l].metas = g), f.length > 0 && (a[l] = this.clone(d), a[l].metas = f);
      } else n[l] = h;
    }), this.syncDiff(r, { joins: n, leaves: a }, o, s);
  }
  static syncDiff(e, t, o, s) {
    e = this.toNullProtoObj(e);
    let { joins: r, leaves: n } = this.clone(t);
    return o || (o = function() {
    }), s || (s = function() {
    }), this.map(r, (a, l) => {
      let h = e[a];
      if (e[a] = this.clone(l), h) {
        let d = e[a].metas.map((u) => u.phx_ref), p = h.metas.filter((u) => d.indexOf(u.phx_ref) < 0);
        e[a].metas.unshift(...p);
      }
      o(a, h, l);
    }), this.map(n, (a, l) => {
      let h = e[a];
      if (!h) return;
      let d = l.metas.map((p) => p.phx_ref);
      h.metas = h.metas.filter((p) => d.indexOf(p.phx_ref) < 0), s(a, h, l), h.metas.length === 0 && delete e[a];
    }), e;
  }
  static list(e, t) {
    return t || (t = function(o, s) {
      return s;
    }), this.map(e, (o, s) => t(o, s));
  }
  static map(e, t) {
    return Object.getOwnPropertyNames(e).map((o) => t(o, e[o]));
  }
  static toNullProtoObj(e) {
    if (Object.getPrototypeOf(e) === null) return e;
    let t = /* @__PURE__ */ Object.create(null);
    return Object.getOwnPropertyNames(e).forEach((o) => {
      t[o] = e[o];
    }), t;
  }
  static clone(e) {
    return JSON.parse(JSON.stringify(e));
  }
}, xi = { HEADER_LENGTH: 1, META_LENGTH: 4, KINDS: { push: 0, reply: 1, broadcast: 2 }, encode(i, e) {
  if (i.payload.constructor === ArrayBuffer) return e(this.binaryEncode(i));
  {
    let t = [i.join_ref, i.ref, i.topic, i.event, i.payload];
    return e(JSON.stringify(t));
  }
}, decode(i, e) {
  if (i.constructor === ArrayBuffer) return e(this.binaryDecode(i));
  {
    let [t, o, s, r, n] = JSON.parse(i);
    return e({ join_ref: t, ref: o, topic: s, event: r, payload: n });
  }
}, binaryEncode(i) {
  let { join_ref: e, ref: t, event: o, topic: s, payload: r } = i, n = new TextEncoder(), a = n.encode(e), l = n.encode(t), h = n.encode(s), d = n.encode(o);
  this.assertFieldSize(a.byteLength, "join_ref"), this.assertFieldSize(l.byteLength, "ref"), this.assertFieldSize(h.byteLength, "topic"), this.assertFieldSize(d.byteLength, "event");
  let p = this.META_LENGTH + a.byteLength + l.byteLength + h.byteLength + d.byteLength, u = new ArrayBuffer(this.HEADER_LENGTH + p), g = new Uint8Array(u), f = new DataView(u), v = 0;
  f.setUint8(v++, this.KINDS.push), f.setUint8(v++, a.byteLength), f.setUint8(v++, l.byteLength), f.setUint8(v++, h.byteLength), f.setUint8(v++, d.byteLength), g.set(a, v), v += a.byteLength, g.set(l, v), v += l.byteLength, g.set(h, v), v += h.byteLength, g.set(d, v), v += d.byteLength;
  var y = new Uint8Array(u.byteLength + r.byteLength);
  return y.set(g, 0), y.set(new Uint8Array(r), u.byteLength), y.buffer;
}, assertFieldSize(i, e) {
  if (i > 255) throw new Error(`unable to convert ${e} to binary: must be less than or equal to 255 bytes, but is ${i} bytes`);
}, binaryDecode(i) {
  let e = new DataView(i), t = e.getUint8(0), o = new TextDecoder();
  switch (t) {
    case this.KINDS.push:
      return this.decodePush(i, e, o);
    case this.KINDS.reply:
      return this.decodeReply(i, e, o);
    case this.KINDS.broadcast:
      return this.decodeBroadcast(i, e, o);
  }
}, decodePush(i, e, t) {
  let o = e.getUint8(1), s = e.getUint8(2), r = e.getUint8(3), n = this.HEADER_LENGTH + this.META_LENGTH - 1, a = t.decode(i.slice(n, n + o));
  n = n + o;
  let l = t.decode(i.slice(n, n + s));
  n = n + s;
  let h = t.decode(i.slice(n, n + r));
  n = n + r;
  let d = i.slice(n, i.byteLength);
  return { join_ref: a, ref: null, topic: l, event: h, payload: d };
}, decodeReply(i, e, t) {
  let o = e.getUint8(1), s = e.getUint8(2), r = e.getUint8(3), n = e.getUint8(4), a = this.HEADER_LENGTH + this.META_LENGTH, l = t.decode(i.slice(a, a + o));
  a = a + o;
  let h = t.decode(i.slice(a, a + s));
  a = a + s;
  let d = t.decode(i.slice(a, a + r));
  a = a + r;
  let p = t.decode(i.slice(a, a + n));
  a = a + n;
  let u = i.slice(a, i.byteLength), g = { status: p, response: u };
  return { join_ref: l, ref: h, topic: d, event: ot.reply, payload: g };
}, decodeBroadcast(i, e, t) {
  let o = e.getUint8(1), s = e.getUint8(2), r = this.HEADER_LENGTH + 2, n = t.decode(i.slice(r, r + o));
  r = r + o;
  let a = t.decode(i.slice(r, r + s));
  r = r + s;
  let l = i.slice(r, i.byteLength);
  return { join_ref: null, ref: null, topic: n, event: a, payload: l };
} }, Ca = class {
  constructor(i, e = {}) {
    this.stateChangeCallbacks = { open: [], close: [], error: [], message: [] }, this.channels = [], this.sendBuffer = [], this.ref = 0, this.fallbackRef = null, this.timeout = e.timeout || ya, this.transport = e.transport || Ze.WebSocket || At, this.conn = void 0, this.primaryPassedHealthCheck = !1, this.longPollFallbackMs = e.longPollFallbackMs, this.fallbackTimer = null;
    let t = null;
    try {
      t = Ze && Ze.sessionStorage;
    } catch {
    }
    this.sessionStore = e.sessionStorage || t, this.establishedConnections = 0, this.defaultEncoder = xi.encode.bind(xi), this.defaultDecoder = xi.decode.bind(xi), this.closeWasClean = !0, this.disconnecting = !1, this.binaryType = e.binaryType || "arraybuffer", this.connectClock = 1, this.pageHidden = !1, this.encode = void 0, this.decode = void 0, this.transport !== At ? (this.encode = e.encode || this.defaultEncoder, this.decode = e.decode || this.defaultDecoder) : (this.encode = this.defaultEncoder, this.decode = this.defaultDecoder);
    let o = null;
    Lt && Lt.addEventListener && (Lt.addEventListener("pagehide", (s) => {
      this.conn && (this.disconnect(), o = this.connectClock);
    }), Lt.addEventListener("pageshow", (s) => {
      o === this.connectClock && (o = null, this.connect());
    }), Lt.addEventListener("visibilitychange", () => {
      document.visibilityState === "hidden" ? this.pageHidden = !0 : (this.pageHidden = !1, !this.isConnected() && !this.closeWasClean && this.teardown(() => this.connect()));
    })), this.heartbeatIntervalMs = e.heartbeatIntervalMs || 3e4, this.autoSendHeartbeat = e.autoSendHeartbeat ?? !0, this.heartbeatCallback = e.heartbeatCallback ?? (() => {
    }), this.rejoinAfterMs = (s) => e.rejoinAfterMs ? e.rejoinAfterMs(s) : [1e3, 2e3, 5e3][s - 1] || 1e4, this.reconnectAfterMs = (s) => e.reconnectAfterMs ? e.reconnectAfterMs(s) : [10, 50, 100, 150, 200, 250, 500, 1e3, 2e3][s - 1] || 5e3, this.logger = e.logger || null, !this.logger && e.debug && (this.logger = (s, r, n) => {
      console.log(`${s}: ${r}`, n);
    }), this.longpollerTimeout = e.longpollerTimeout || 2e4, this.params = Gt(e.params || {}), this.endPoint = `${i}/${wo.websocket}`, this.vsn = e.vsn || ba, this.heartbeatTimeoutTimer = null, this.heartbeatTimer = null, this.heartbeatSentAt = null, this.pendingHeartbeatRef = null, this.reconnectTimer = new Zs(() => {
      if (this.pageHidden) {
        this.log("Not reconnecting as page is hidden!"), this.teardown();
        return;
      }
      this.teardown(async () => {
        e.beforeReconnect && await e.beforeReconnect(), this.connect();
      });
    }, this.reconnectAfterMs), this.authToken = e.authToken && Gt(e.authToken);
  }
  getLongPollTransport() {
    return At;
  }
  replaceTransport(i) {
    this.connectClock++, this.closeWasClean = !0, clearTimeout(this.fallbackTimer), this.reconnectTimer.reset(), this.conn && (this.conn.close(), this.conn = null), this.transport = i;
  }
  protocol() {
    return location.protocol.match(/^https/) ? "wss" : "ws";
  }
  endPointURL() {
    let i = Ai.appendParams(Ai.appendParams(this.endPoint, this.params()), { vsn: this.vsn });
    return i.charAt(0) !== "/" ? i : i.charAt(1) === "/" ? `${this.protocol()}:${i}` : `${this.protocol()}://${location.host}${i}`;
  }
  disconnect(i, e, t) {
    this.connectClock++, this.disconnecting = !0, this.closeWasClean = !0, clearTimeout(this.fallbackTimer), this.reconnectTimer.reset(), this.teardown(() => {
      this.disconnecting = !1, i && i();
    }, e, t);
  }
  connect(i) {
    i && (console && console.log("passing params to connect is deprecated. Instead pass :params to the Socket constructor"), this.params = Gt(i)), !(this.conn && !this.disconnecting) && (this.longPollFallbackMs && this.transport !== At ? this.connectWithFallback(At, this.longPollFallbackMs) : this.transportConnect());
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
    let o = this.onMessage((s) => {
      s.ref === e && (this.off([o]), i(Date.now() - t));
    });
    return !0;
  }
  transportName(i) {
    return i === At ? "LongPoll" : i.name;
  }
  transportConnect() {
    this.connectClock++, this.closeWasClean = !1;
    let i;
    this.authToken && (i = ["phoenix", `${xo}${btoa(this.authToken()).replace(/=/g, "")}`]), this.conn = new this.transport(this.endPointURL(), i), this.conn.binaryType = this.binaryType, this.conn.timeout = this.longpollerTimeout, this.conn.onopen = () => this.onConnOpen(), this.conn.onerror = (e) => this.onConnError(e), this.conn.onmessage = (e) => this.onConnMessage(e), this.conn.onclose = (e) => this.onConnClose(e);
  }
  getSession(i) {
    return this.sessionStore && this.sessionStore.getItem(i);
  }
  storeSession(i, e) {
    this.sessionStore && this.sessionStore.setItem(i, e);
  }
  connectWithFallback(i, e = 2500) {
    clearTimeout(this.fallbackTimer);
    let t = !1, o = !0, s, r, n = this.transportName(i), a = (l) => {
      this.log("transport", `falling back to ${n}...`, l), this.off([s, r]), o = !1, this.replaceTransport(i), this.transportConnect();
    };
    if (this.getSession(`phx:fallback:${n}`)) return a("memorized");
    this.fallbackTimer = setTimeout(a, e), r = this.onError((l) => {
      this.log("transport", "error", l), o && !t && (clearTimeout(this.fallbackTimer), a(l));
    }), this.fallbackRef && this.off([this.fallbackRef]), this.fallbackRef = this.onOpen(() => {
      if (t = !0, !o) {
        let l = this.transportName(i);
        return this.primaryPassedHealthCheck || this.storeSession(`phx:fallback:${l}`, "true"), this.log("transport", `established ${l} fallback`);
      }
      clearTimeout(this.fallbackTimer), this.fallbackTimer = setTimeout(a, e), this.ping((l) => {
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
      } catch (i) {
        this.log("error", "error in heartbeat callback", i);
      }
      this.triggerChanError(new Error("heartbeat timeout")), this.closeWasClean = !1, this.teardown(() => this.reconnectTimer.scheduleTimeout(), wa, "heartbeat timeout");
    }
  }
  resetHeartbeat() {
    this.conn && this.conn.skipHeartbeat || (this.pendingHeartbeatRef = null, this.clearHeartbeats(), this.heartbeatTimer = setTimeout(() => this.sendHeartbeat(), this.heartbeatIntervalMs));
  }
  teardown(i, e, t) {
    if (!this.conn) return i && i();
    const o = this.conn;
    this.waitForBufferDone(o, () => {
      e ? o.close(e, t || "") : o.close(), this.waitForSocketClosed(o, () => {
        this.conn === o && (this.conn.onopen = function() {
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
    if (t === 5 || i.readyState === Ye.closed) {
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
      e.isErrored() || e.isLeaving() || e.isClosed() || e.trigger(ot.error, i);
    });
  }
  connectionState() {
    switch (this.conn && this.conn.readyState) {
      case Ye.connecting:
        return "connecting";
      case Ye.open:
        return "open";
      case Ye.closing:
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
    let t = new Ma(i, e, this);
    return this.channels.push(t), t;
  }
  push(i) {
    if (this.hasLogger()) {
      let { topic: e, event: t, payload: o, ref: s, join_ref: r } = i;
      this.log("push", `${e} ${t} (${r}, ${s})`, o);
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
      let { topic: t, event: o, payload: s, ref: r, join_ref: n } = e;
      if (r && r === this.pendingHeartbeatRef) {
        const a = this.heartbeatSentAt ? Date.now() - this.heartbeatSentAt : void 0;
        this.clearHeartbeats();
        try {
          this.heartbeatCallback(s.status === "ok" ? "ok" : "error", a);
        } catch (l) {
          this.log("error", "error in heartbeat callback", l);
        }
        this.pendingHeartbeatRef = null, this.heartbeatSentAt = null, this.autoSendHeartbeat && (this.heartbeatTimer = setTimeout(() => this.sendHeartbeat(), this.heartbeatIntervalMs));
      }
      this.hasLogger() && this.log("receive", `${s.status || ""} ${t} ${o} ${r && "(" + r + ")" || ""}`.trim(), s);
      for (let a = 0; a < this.channels.length; a++) {
        const l = this.channels[a];
        l.isMember(t, o, s, n) && l.trigger(o, s, r, n);
      }
      this.triggerStateCallbacks("message", e);
    });
  }
  triggerStateCallbacks(i, ...e) {
    try {
      this.stateChangeCallbacks[i].forEach(([t, o]) => {
        try {
          o(...e);
        } catch (s) {
          this.log("error", `error in ${i} callback`, s);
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
class ii {
  constructor(e, t) {
    const o = Da(t);
    this.presence = new Sa(e.getChannel(), o), this.presence.onJoin((s, r, n) => {
      const a = ii.onJoinPayload(s, r, n);
      e.getChannel().trigger("presence", a);
    }), this.presence.onLeave((s, r, n) => {
      const a = ii.onLeavePayload(s, r, n);
      e.getChannel().trigger("presence", a);
    }), this.presence.onSync(() => {
      e.getChannel().trigger("presence", { event: "sync" });
    });
  }
  get state() {
    return ii.transformState(this.presence.state);
  }
  static transformState(e) {
    return e = Ta(e), Object.getOwnPropertyNames(e).reduce((t, o) => {
      const s = e[o];
      return t[o] = Si(s), t;
    }, {});
  }
  static onJoinPayload(e, t, o) {
    const s = hs(t), r = Si(o);
    return { event: "join", key: e, currentPresences: s, newPresences: r };
  }
  static onLeavePayload(e, t, o) {
    const s = hs(t), r = Si(o);
    return { event: "leave", key: e, currentPresences: s, leftPresences: r };
  }
}
function Si(i) {
  return i.metas.map((e) => {
    const t = Object.getOwnPropertyDescriptors(e), o = Object.defineProperties({}, t);
    return o.presence_ref = o.phx_ref, delete o.phx_ref, delete o.phx_ref_prev, o;
  });
}
function Ta(i) {
  return JSON.parse(JSON.stringify(i));
}
function Da(i) {
  return i?.events && { events: i.events };
}
function hs(i) {
  return i?.metas ? Si(i) : [];
}
var ds;
(function(i) {
  i.SYNC = "sync", i.JOIN = "join", i.LEAVE = "leave";
})(ds || (ds = {}));
class Pa {
  get state() {
    return this.presenceAdapter.state;
  }
  constructor(e, t) {
    this.channel = e, this.presenceAdapter = new ii(this.channel.channelAdapter, t);
  }
}
function $a(i) {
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
class za {
  constructor(e, t, o) {
    const s = Aa(o);
    this.channel = e.getSocket().channel(t, s), this.socket = e;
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
  push(e, t, o) {
    let s;
    try {
      s = this.channel.push(e, t, o);
    } catch {
      throw new Error(`tried to push '${e}' to '${this.channel.topic}' before joining. Use channel.subscribe() before pushing events`);
    }
    if (this.channel.pushBuffer.length > ha) {
      const r = this.channel.pushBuffer.shift();
      r.cancelTimeout(), this.socket.log("channel", `discarded push due to buffer overflow: ${r.event}`, r.payload());
    }
    return s;
  }
  updateJoinPayload(e) {
    const t = this.channel.joinPush.payload();
    this.channel.joinPush.payload = () => Object.assign(Object.assign({}, t), e);
  }
  canPush() {
    return this.socket.isConnected() && this.state === ut.joined;
  }
  isJoined() {
    return this.state === ut.joined;
  }
  isJoining() {
    return this.state === ut.joining;
  }
  isClosed() {
    return this.state === ut.closed;
  }
  isLeaving() {
    return this.state === ut.leaving;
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
function Aa(i) {
  return { config: Object.assign({ broadcast: { ack: !1, self: !1 }, presence: { key: "", enabled: !1 }, private: !1 }, i.config) };
}
const La = /[,()"\\]/, Ba = (i) => La.test(i) || i !== i.trim(), ja = (i) => `"${i.replace(/\\/g, "\\\\").replace(/"/g, '\\"')}"`, us = (i) => {
  const e = i === null ? "null" : String(i);
  return Ba(e) ? ja(e) : e;
}, Ra = (i) => i === null ? "null" : String(i), Fa = (i, e) => {
  if (i === "in") {
    const t = Array.isArray(e) ? e : [e];
    if (t.length === 0) throw new Error("Realtime `in` filter requires at least one value.");
    return `in.(${Array.from(new Set(t)).map((o) => us(o)).join(",")})`;
  }
  return i === "is" ? `is.${Ra(e)}` : `${i}.${us(e)}`;
};
class qa {
  constructor() {
    this.filters = [];
  }
  add(e, t, o, s = !1) {
    const r = s ? "not." : "";
    return this.filters.push(`${e}=${r}${Fa(t, o)}`), this;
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
  not(e, t, o) {
    return this.add(e, t, o, !0);
  }
  build() {
    return this.filters.join(",");
  }
  toString() {
    return this.build();
  }
}
var ps;
(function(i) {
  i.ALL = "*", i.INSERT = "INSERT", i.UPDATE = "UPDATE", i.DELETE = "DELETE";
})(ps || (ps = {}));
var gt;
(function(i) {
  i.BROADCAST = "broadcast", i.PRESENCE = "presence", i.POSTGRES_CHANGES = "postgres_changes", i.SYSTEM = "system";
})(gt || (gt = {}));
var st;
(function(i) {
  i.SUBSCRIBED = "SUBSCRIBED", i.TIMED_OUT = "TIMED_OUT", i.CLOSED = "CLOSED", i.CHANNEL_ERROR = "CHANNEL_ERROR";
})(st || (st = {}));
class rt {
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
  constructor(e, t = { config: {} }, o) {
    var s, r;
    if (this.topic = e, this.params = t, this.socket = o, this.bindings = {}, this.subTopic = e.replace(/^realtime:/i, ""), this.params.config = Object.assign({ broadcast: { ack: !1, self: !1 }, presence: { key: "", enabled: !1 }, private: !1 }, t.config), this.channelAdapter = new za(this.socket.socketAdapter, e, this.params), this.presence = new Pa(this), this._onClose(() => {
      this.socket._remove(this);
    }), this._updateFilterTransform(), this.broadcastEndpointURL = Js(this.socket.socketAdapter.endPointURL()), this.private = this.params.config.private || !1, !this.private && !((r = (s = this.params.config) === null || s === void 0 ? void 0 : s.broadcast) === null || r === void 0) && r.replay) throw new Error(`tried to use replay on public channel '${this.topic}'. It must be a private channel.`);
  }
  subscribe(e, t = this.timeout) {
    var o, s, r, n;
    if (this.socket.isConnected() || this.socket.connect(), this.channelAdapter.isClosed()) {
      const { config: { broadcast: a, presence: l, private: h, postgres_changes_options: d } } = this.params, p = (s = (o = this.bindings.postgres_changes) === null || o === void 0 ? void 0 : o.map((y) => y.filter)) !== null && s !== void 0 ? s : [], u = !!this.bindings[gt.PRESENCE] && this.bindings[gt.PRESENCE].length > 0 || ((r = this.params.config.presence) === null || r === void 0 ? void 0 : r.enabled) === !0, g = {}, f = Object.assign({ broadcast: a, presence: Object.assign(Object.assign({}, l), { enabled: u }), postgres_changes: p, private: h }, d ? { postgres_changes_options: d } : {});
      this.socket.accessTokenValue && (g.access_token = this.socket.accessTokenValue), this._onError((y) => {
        e?.(st.CHANNEL_ERROR, $a(y));
      }), this._onClose(() => e?.(st.CLOSED)), this.updateJoinPayload(Object.assign({ config: f }, g)), this._updateFilterMessage();
      const v = d?.wait && p.length > 0 ? Math.max(t, ((n = d.timeout) !== null && n !== void 0 ? n : la) + ca) : t;
      this.channelAdapter.subscribe(v).receive("ok", async ({ postgres_changes: y }) => {
        if (this.socket._isManualToken() || this.socket.setAuth(), y === void 0) {
          e?.(st.SUBSCRIBED);
          return;
        }
        this._updatePostgresBindings(y, e);
      }).receive("error", (y) => {
        this.state = ut.errored;
        const b = Object.values(y).join(", ") || "error";
        e?.(st.CHANNEL_ERROR, new Error(b, { cause: y }));
      }).receive("timeout", () => {
        e?.(st.TIMED_OUT);
      });
    }
    return this;
  }
  _updatePostgresBindings(e, t) {
    var o;
    const s = this.bindings.postgres_changes, r = (o = s?.length) !== null && o !== void 0 ? o : 0, n = [];
    for (let a = 0; a < r; a++) {
      const l = s[a], { filter: { event: h, schema: d, table: p, filter: u } } = l, g = e && e[a];
      if (g && g.event === h && rt.isFilterValueEqual(g.schema, d) && rt.isFilterValueEqual(g.table, p) && rt.isFilterValueEqual(g.filter, u)) n.push(Object.assign(Object.assign({}, l), { id: g.id }));
      else {
        this.unsubscribe(), this.state = ut.errored, t?.(st.CHANNEL_ERROR, new Error("mismatch between server and client bindings for postgres changes"));
        return;
      }
    }
    this.bindings.postgres_changes = n, this.state != ut.errored && t && t(st.SUBSCRIBED);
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
  on(e, t, o) {
    const s = this.channelAdapter.isJoined() || this.channelAdapter.isJoining(), r = e === gt.PRESENCE || e === gt.POSTGRES_CHANGES;
    if (s && r) throw this.socket.log("channel", `cannot add \`${e}\` callbacks for ${this.topic} after \`subscribe()\`.`), new Error(`cannot add \`${e}\` callbacks for ${this.topic} after \`subscribe()\`.`);
    return this._on(e, t, o);
  }
  async httpSend(e, t, o = {}) {
    var s;
    if (t == null) return Promise.reject(new Error("Payload is required for httpSend()"));
    const r = t instanceof ArrayBuffer || ArrayBuffer.isView(t), n = { apikey: this.socket.apiKey ? this.socket.apiKey : "", "Content-Type": r ? "application/octet-stream" : "application/json" };
    this.socket.accessTokenValue && (n.Authorization = `Bearer ${this.socket.accessTokenValue}`);
    const a = new URL(this.broadcastEndpointURL);
    if (a.pathname += `/${encodeURIComponent(this.subTopic)}/events/${encodeURIComponent(e)}`, this.private && a.searchParams.set("private", "true"), o.persist) {
      if (!this.private) return Promise.reject(new Error("Realtime httpSend() cannot store a message on a public channel."));
      const p = typeof o.persist == "object" ? o.persist.ttl : void 0;
      p === void 0 ? a.searchParams.set("persist", "true") : a.searchParams.set("persist[ttl]", String(p));
    }
    const l = { method: "POST", headers: n, body: r ? t : JSON.stringify(t) }, h = await this._fetchWithTimeout(a.toString(), l, (s = o.timeout) !== null && s !== void 0 ? s : this.timeout);
    if (h.status === 202) return { success: !0 };
    if (h.status === 404) return Promise.reject(new Error("httpSend() requires Realtime server v2.97.0 or newer; the endpoint returned 404. Update your Supabase CLI to a recent version, or upgrade the Realtime server in your self-hosted setup. See https://github.com/supabase/supabase-js/blob/master/packages/core/realtime-js/migrations/httpsend-server-version.md"));
    let d = h.statusText;
    try {
      const p = await h.json();
      d = p.error || p.message || d;
    } catch {
    }
    return Promise.reject(new Error(d));
  }
  async send(e, t = {}) {
    var o, s;
    if (e.type === "broadcast" && e.persist && (!this.private || this.socket.vsn === Hs)) {
      const r = this.private ? "Realtime send() cannot store a message with protocol 1.0.0. Use httpSend() or connect with vsn 2.0.0." : "Realtime send() cannot store a message on a public channel.";
      return this.socket.hasLogger() ? this.socket.log("channel", r) : console.error(r), "error";
    }
    if (!this.channelAdapter.canPush() && e.type === "broadcast") {
      const r = "Realtime send() is automatically falling back to REST API. This behavior will be deprecated in the future. Please use httpSend() explicitly for REST delivery.";
      this.socket.hasLogger() ? this.socket.log("channel", r) : console.warn(r);
      const { event: n, payload: a } = e;
      if (e.persist) {
        const d = "Realtime send() fell back to REST and cannot store this message. The batch endpoint does not support persistence. Use httpSend() or send after the channel is connected and subscribed.";
        return this.socket.hasLogger() ? this.socket.log("channel", d) : console.error(d), "error";
      }
      const l = { apikey: this.socket.apiKey ? this.socket.apiKey : "", "Content-Type": "application/json" };
      this.socket.accessTokenValue && (l.Authorization = `Bearer ${this.socket.accessTokenValue}`);
      const h = { method: "POST", headers: l, body: JSON.stringify({ messages: [{ topic: this.subTopic, event: n, payload: a, private: this.private }] }) };
      try {
        const d = await this._fetchWithTimeout(this.broadcastEndpointURL, h, (o = t.timeout) !== null && o !== void 0 ? o : this.timeout);
        return await ((s = d.body) === null || s === void 0 ? void 0 : s.cancel()), d.ok ? "ok" : "error";
      } catch (d) {
        return d instanceof Error && d.name === "AbortError" ? "timed out" : "error";
      }
    } else return new Promise((r) => {
      var n, a, l, h;
      const d = this.channelAdapter.push(e.type, e, (n = t.timeout) !== null && n !== void 0 ? n : this.timeout);
      e.type === "broadcast" && !(!((h = (l = (a = this.params) === null || a === void 0 ? void 0 : a.config) === null || l === void 0 ? void 0 : l.broadcast) === null || h === void 0) && h.ack) && r("ok"), d.receive("ok", () => r("ok")), d.receive("error", (p) => r(e.persist && typeof p?.error == "string" ? p.error : "error")), d.receive("timeout", () => r("timed out"));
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
  async _fetchWithTimeout(e, t, o) {
    const s = new AbortController(), r = setTimeout(() => s.abort(), o), n = await this.socket.fetch(e, Object.assign(Object.assign({}, t), { signal: s.signal }));
    return clearTimeout(r), n;
  }
  _on(e, t, o) {
    var s;
    const r = e.toLocaleLowerCase(), n = t?.filter;
    if ((n instanceof qa || typeof n == "object" && n !== null && typeof n.build == "function") && (t = Object.assign(Object.assign({}, t), { filter: n.build() })), r === gt.POSTGRES_CHANGES && ((s = this.bindings[r]) === null || s === void 0 ? void 0 : s.find((h) => rt.isSamePostgresFilter(h.filter, t)))) return this.socket.log("error", `duplicate \`postgres_changes\` binding for ${this.topic} ignored`, t), this;
    const a = this.channelAdapter.on(e, o), l = { type: r, filter: t, callback: o, ref: a };
    return this.bindings[r] ? this.bindings[r].push(l) : this.bindings[r] = [l], this._updateFilterMessage(), this;
  }
  _onClose(e) {
    this.channelAdapter.onClose(e);
  }
  _onError(e) {
    this.channelAdapter.onError(e);
  }
  _updateFilterMessage() {
    this.channelAdapter.updateFilterBindings((e, t, o) => {
      var s, r, n, a, l, h, d;
      const p = e.event.toLocaleLowerCase();
      if (this._notThisChannelEvent(p, o)) return !1;
      const u = (s = this.bindings[p]) === null || s === void 0 ? void 0 : s.find((g) => g.ref === e.ref);
      if (!u) return !0;
      if (["broadcast", "presence", "postgres_changes"].includes(p)) if ("id" in u) {
        const g = u.id, f = (r = u.filter) === null || r === void 0 ? void 0 : r.event;
        return g && ((n = t.ids) === null || n === void 0 ? void 0 : n.includes(g)) && (f === "*" || f?.toLocaleLowerCase() === ((a = t.data) === null || a === void 0 ? void 0 : a.type.toLocaleLowerCase()));
      } else {
        const g = (h = (l = u?.filter) === null || l === void 0 ? void 0 : l.event) === null || h === void 0 ? void 0 : h.toLocaleLowerCase();
        return g === "*" || g === ((d = t?.event) === null || d === void 0 ? void 0 : d.toLocaleLowerCase());
      }
      else return u.type.toLocaleLowerCase() === p;
    });
  }
  _notThisChannelEvent(e, t) {
    const { close: o, error: s, leave: r, join: n } = Xs;
    return t && [o, s, r, n].includes(e) && t !== this.joinPush.ref;
  }
  _updateFilterTransform() {
    this.channelAdapter.updatePayloadTransform((e, t, o) => {
      if (typeof t == "object" && "ids" in t) {
        const s = t.data, { schema: r, table: n, commit_timestamp: a, type: l, errors: h } = s;
        return Object.assign(Object.assign({}, { schema: r, table: n, commit_timestamp: a, eventType: l, new: {}, old: {}, errors: h }), this._getPayloadRecords(s));
      }
      return t;
    });
  }
  copyBindings(e) {
    if (this.joinedOnce) throw new Error("cannot copy bindings into joined channel");
    for (const t in e.bindings) for (const o of e.bindings[t]) this._on(o.type, o.filter, o.callback);
  }
  static isFilterValueEqual(e, t) {
    return (e ?? void 0) === (t ?? void 0);
  }
  static isSamePostgresFilter(e, t) {
    var o, s, r, n;
    const a = (s = (o = e?.select) === null || o === void 0 ? void 0 : o.join()) !== null && s !== void 0 ? s : void 0, l = (n = (r = t?.select) === null || r === void 0 ? void 0 : r.join()) !== null && n !== void 0 ? n : void 0;
    return e?.event === t?.event && rt.isFilterValueEqual(e?.schema, t?.schema) && rt.isFilterValueEqual(e?.table, t?.table) && rt.isFilterValueEqual(e?.filter, t?.filter) && a === l;
  }
  _getPayloadRecords(e) {
    const t = { new: {}, old: {} };
    return (e.type === "INSERT" || e.type === "UPDATE") && (t.new = cs(e.columns, e.record)), (e.type === "UPDATE" || e.type === "DELETE") && (t.old = cs(e.columns, e.old_record)), t;
  }
}
class _a {
  constructor(e, t) {
    this.socket = new Ca(e, t);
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
  disconnect(e, t, o, s = 1e4) {
    return new Promise((r) => {
      setTimeout(() => r("timeout"), s), this.socket.disconnect(() => {
        e(), r("ok");
      }, t, o);
    });
  }
  push(e) {
    this.socket.push(e);
  }
  log(e, t, o) {
    this.socket.log(e, t, o);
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
    return this.socket.connectionState() == bo.connecting;
  }
  isDisconnecting() {
    return this.socket.connectionState() == bo.closing;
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
const ms = { HEARTBEAT_INTERVAL: 25e3 }, Ia = [1e3, 2e3, 5e3, 1e4], Ga = 1e4;
function Oa() {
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
function Ua() {
  try {
    if (typeof globalThis < "u" && globalThis.sessionStorage) return globalThis.sessionStorage;
  } catch {
  }
  return Oa();
}
const Va = `
  addEventListener("message", (e) => {
    if (e.data.event === "start") {
      setInterval(() => postMessage({ event: "keepAlive" }), e.data.interval);
    }
  });`;
class Na {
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
    var o;
    if (this.channels = new Array(), this.accessTokenValue = null, this.accessToken = null, this.apiKey = null, this.httpEndpoint = "", this.headers = {}, this.params = {}, this.ref = 0, this.serializer = new di(), this._manuallySetToken = !1, this._authPromise = null, this._authGeneration = 0, this._workerHeartbeatTimer = void 0, this._pendingWorkerHeartbeatRef = null, this._pendingDisconnectTimer = null, this._disconnectOnEmptyChannelsAfterMs = 0, this._resolveFetch = (r) => r ? (...n) => r(...n) : (...n) => fetch(...n), !(!((o = t?.params) === null || o === void 0) && o.apikey)) throw new Error("API key is required to connect to Realtime");
    this.apiKey = t.params.apikey;
    const s = this._initializeOptions(t);
    this.socketAdapter = new _a(e, s), this.httpEndpoint = Js(e), this.fetch = this._resolveFetch(t?.fetch);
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
    const e = this.channels.map(async (o) => {
      const s = await o.unsubscribe();
      return o.teardown(), s;
    }), t = await Promise.all(e);
    return await this.disconnect(), t;
  }
  log(e, t, o) {
    this.socketAdapter.log(e, t, o);
  }
  hasLogger() {
    return this.socketAdapter.hasLogger();
  }
  connectionState() {
    return this.socketAdapter.connectionState() || bo.closed;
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
    const o = `realtime:${e}`, s = this.getChannels().find((r) => r.topic === o);
    if (s) return s;
    {
      const r = new rt(`realtime:${e}`, t, this);
      return this._cancelPendingDisconnect(), this.channels.push(r), r;
    }
  }
  push(e) {
    this.socketAdapter.push(e);
  }
  async setAuth(e = null) {
    const t = ++this._authGeneration, o = this._performAuth(e, t);
    t === this._authGeneration && (this._authPromise = o);
    try {
      await o;
    } finally {
      this._authPromise === o && (this._authPromise = null);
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
    let o, s = !1;
    if (e) o = e, s = !0;
    else if (this.accessToken) try {
      o = await this.accessToken();
    } catch (r) {
      this.log("error", "Error fetching access token from callback", r), o = this.accessTokenValue;
    }
    else o = this.accessTokenValue;
    t === this._authGeneration && (this.accessToken ? this._manuallySetToken = !1 : s && (this._manuallySetToken = !0), this.accessTokenValue != o && (this.accessTokenValue = o, this.channels.forEach((r) => {
      const n = { access_token: o, version: ra };
      r.updateJoinPayload(n), r.joinedOnce && r.channelAdapter.isJoined() && r.channelAdapter.push(Xs.access_token, { access_token: o });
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
    return (t, o) => {
      t !== "disconnected" && (t == "sent" && this._setAuthSafely(), e && e(t, o));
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
      const o = new Blob([Va], { type: "application/javascript" });
      t = URL.createObjectURL(o);
    }
    return t;
  }
  _initializeOptions(e) {
    var t, o, s, r, n, a, l, h, d, p, u, g;
    this.worker = (t = e?.worker) !== null && t !== void 0 ? t : !1, this.accessToken = (o = e?.accessToken) !== null && o !== void 0 ? o : null;
    const f = {};
    f.timeout = (s = e?.timeout) !== null && s !== void 0 ? s : aa, f.heartbeatIntervalMs = (r = e?.heartbeatIntervalMs) !== null && r !== void 0 ? r : ms.HEARTBEAT_INTERVAL, this._disconnectOnEmptyChannelsAfterMs = (n = e?.disconnectOnEmptyChannelsAfterMs) !== null && n !== void 0 ? n : 2 * ((a = e?.heartbeatIntervalMs) !== null && a !== void 0 ? a : ms.HEARTBEAT_INTERVAL), f.transport = (l = e?.transport) !== null && l !== void 0 ? l : oa.getWebSocketConstructor(), f.params = e?.params, f.logger = e?.logger, f.heartbeatCallback = this._wrapHeartbeatCallback(e?.heartbeatCallback), f.sessionStorage = (h = e?.sessionStorage) !== null && h !== void 0 ? h : Ua(), f.reconnectAfterMs = (d = e?.reconnectAfterMs) !== null && d !== void 0 ? d : ((k) => Ia[k - 1] || Ga);
    let v, y;
    const b = (p = e?.vsn) !== null && p !== void 0 ? p : na;
    switch (b) {
      case Hs:
        v = (k, $) => $(JSON.stringify(k)), y = (k, $) => $(JSON.parse(k));
        break;
      case Ws:
        v = this.serializer.encode.bind(this.serializer), y = this.serializer.decode.bind(this.serializer);
        break;
      default:
        throw new Error(`Unsupported serializer version: ${b}`);
    }
    if (f.vsn = b, f.encode = (u = e?.encode) !== null && u !== void 0 ? u : v, f.decode = (g = e?.decode) !== null && g !== void 0 ? g : y, f.beforeReconnect = this._reconnectAuth.bind(this), (e?.logLevel || e?.log_level) && (this.logLevel = e.logLevel || e.log_level, f.params = Object.assign(Object.assign({}, f.params), { log_level: this.logLevel })), this.worker) {
      if (typeof window < "u" && !window.Worker) throw new Error("Web Worker is not supported");
      this.workerUrl = e?.workerUrl, f.autoSendHeartbeat = !this.worker;
    }
    return f;
  }
  async _reconnectAuth() {
    await this._waitForAuthIfNeeded(), this.isConnected() || this.connect();
  }
}
const Ys = "https://tbykywgiestcqluotoes.supabase.co", Qs = "sb_publishable_ODGRUABSXt3ICc5Jmp4AyA_u_s2sp7v", fs = ["Aimbot", "Wallhack", "Fly", "Speed hack", "Other"];
async function Ha(i, e, t) {
  try {
    const o = await fetch(Ys + "/rest/v1/player_reports", { method: "POST", headers: { apikey: Qs, "content-type": "application/json" }, body: JSON.stringify({ reporter: i, reported: e, reason: t }) });
    return o.ok ? "Report sent" : o.status === 409 ? "Already reported" : "Report failed";
  } catch {
    return "Unable to send report";
  }
}
function vs(i) {
  return i && [i.x, i.y, i.z, i.yaw, i.pitch, i.shot, i.hp, i.life].every((e) => Number.isFinite(e) && Math.abs(e) < 1e5) && i.kit && (i.armor === void 0 || Number.isFinite(i.armor) && i.armor >= 0 && i.armor <= 50) && (i.outfit === void 0 || Ts(i.outfit)) && Number.isInteger(i.kit.gun) && !!we[i.kit.gun] && (i.kit.skin === void 0 || Number.isInteger(i.kit.skin) && !!Q[i.kit.skin]) && (i.kit.mod === void 0 || Number.isInteger(i.kit.mod) && !!Et[i.kit.mod]) && (i.crouch === void 0 || Number.isFinite(i.crouch) && i.crouch >= 0 && i.crouch <= 1) && [1, 2, 5, 8].includes(i.kit.scope) && (i.kit.material === void 0 || Number.isInteger(i.kit.material) && !!Ct[i.kit.material]) && typeof i.kit.carbon == "boolean" && (i.kit.laser === void 0 || typeof i.kit.laser == "boolean") && typeof i.stow == "boolean" && (i.air === void 0 || typeof i.air == "boolean");
}
const Wa = () => Array.from(crypto.getRandomValues(new Uint8Array(8)), (i) => "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"[i % 32]).join("");
function Xa(i) {
  return /^(DM-)?[A-HJ-NP-Z2-9]{8}$/.test(i);
}
class Ka {
  id = crypto.randomUUID();
  code;
  host;
  client = new Na(Ys.replace("https", "wss") + "/realtime/v1", { params: { apikey: Qs } });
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
  onHit = (e, t, o, s) => {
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
    this.host = !e, this.code = e || (t === "deathmatch" ? "DM-" : "") + Wa(), this.code.startsWith("DM-") && (this.match = new mr(), this.host && this.match.join(this.id)), this.channel = this.client.channel((this.match ? "ffa-v1-" : "duel-") + this.code);
  }
  connect() {
    this.clock = window.setInterval(() => this.tick(), 700), this.opened = Date.now(), this.channel.on("broadcast", { event: "game" }, ({ payload: e }) => {
      if (!(!e || typeof e.from != "string" || !fr.test(e.from) || e.from === this.id || this.closed) && !(e.to && e.to !== this.id)) {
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
        e.from === this.peer && (this.last = Date.now(), e.type === "leave" && this.dropped(), e.type === "state" && vs(e.state) && (this.snapshot = e.state), e.type === "hit" && this.snapshot && this.onHit(e.head === !0, e.life, e.hits ?? 1, e.heads ?? +(e.head === !0)), e.type === "kill" && e.life === this.hitLife && e.life > this.lastKill && (this.lastKill = e.life, this.onKill()));
      }
    }).subscribe((e) => {
      this.closed || (e === "SUBSCRIBED" && !this.connected ? (this.connected = !0, this.opened = Date.now(), this.host ? this.onReady() : this.send("hello")) : ["CHANNEL_ERROR", "TIMED_OUT", "CLOSED"].includes(e) && this.fail("Connection lost. Try again."));
    });
  }
  receiveGroup(e, t) {
    const o = Date.now();
    if (this.host && t.type === "hello") {
      if (!e.join(t.from)) return this.send("full", {}, t.from);
      this.seen.set(t.from, o), this.send("board", { board: e.board() }), this.onPeerChange(!0);
      return;
    }
    if (!this.host && !this.peer && t.type === "full") return this.fail("Room is full");
    if (!this.host && t.board && (!this.peer || t.from === this.peer)) {
      const s = e.players.length;
      if (e.accept(t.board, t.from, this.id)) {
        const r = !this.peer;
        this.last = o, this.peer = t.from, r ? this.onReady() : s !== e.players.length && this.onPeerChange(!0);
      }
    }
    e.player(t.from) && (this.host && this.seen.set(t.from, o), t.type === "leave" ? this.host ? this.removePlayer(t.from) : t.from === this.peer && this.fail("Room closed by host") : t.type === "state" && vs(t.state) && e.update(t.from, t, o) && this.send("board", { board: e.board() }));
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
      for (const [t, o] of this.seen) e - o > 9500 && this.removePlayer(t);
      this.seen.size && e - this.lastSent > 500 && (this.match.advance(e), this.send("board", { board: this.match.board() }));
    } else this.peer && (Date.now() - this.last > 9500 ? this.dropped() : Date.now() - this.lastSent > 500 && this.send("ping"));
  }
  dropped() {
    this.lastKill = this.hitLife = -1, this.peer = "", this.snapshot = void 0, this.host ? this.onPeerChange(!1) : this.fail("Room closed by host");
  }
  fail(e) {
    this.close(), this.onError(e);
  }
  send(e, t = {}, o = this.match ? "" : this.peer) {
    !this.connected || this.closed || this.channel.send({ type: "broadcast", event: "game", payload: { type: e, from: this.id, to: o, ...t } });
  }
  strike(e) {
    this.match && this.pending.length < 16 && this.pending.push(e);
  }
  fall(e) {
    this.fallDamage += e;
  }
  publishGroup(e, t) {
    if (e.winner) return;
    const o = Date.now(), s = [0, 250, 83, 135, 240][e.players.length], r = this.pending.length ? s * 0.6 : 0;
    if (this.lastLife === t.life && o + r < this.nextPose && !this.fallDamage) return;
    this.nextPose = Math.max(o, this.nextPose) + s, this.lastLife = t.life, this.lastSent = o;
    const n = { seq: ++this.seq, state: t, strikes: this.pending, fall: this.fallDamage };
    this.pending = [], this.fallDamage = 0, this.host && (e.update(this.id, n, o), e.advance(o)), e.players.length > 1 && this.send("state", { ...n, board: this.host ? e.board() : void 0 });
  }
  publish(e) {
    if (this.match) return this.publishGroup(this.match, e);
    !this.peer || Date.now() - this.lastSent < 83 && e.stow === this.lastStowed || (this.lastStowed = e.stow, this.lastSent = Date.now(), this.send("state", { state: { ...e, kit: { ...e.kit, sights: void 0 } } }));
  }
  hit(e, t, o = 1, s = Number(e)) {
    this.hitLife = t, this.send("hit", { head: e, life: t, hits: o, heads: s });
  }
  killed(e) {
    this.send("kill", { life: e });
  }
  close() {
    this.closed || ((this.peer || this.seen.size) && this.send("leave"), this.closed = !0, clearInterval(this.clock), this.client.removeChannel(this.channel).finally(() => this.client.disconnect()));
  }
}
const I = (i) => document.getElementById(i);
I("app").innerHTML = vr;
const $o = I("overlay"), ue = I("panel");
let P, Fe, te = "", Ot = "";
const $e = Xe("options", { volume: 55, mute: !1, fov: 82, sensitivity: 1, name: "Runner_01" }), Ae = { ...Nt, ...Xe("graphics", Nt) };
let W = Xe("selected", 0), ke = Xe("elims", 0), Ge = Xe("outfit", 0), zo;
const Ue = (i) => "#" + i.toString(16).padStart(6, "0"), io = Xe("challengeTimes", []), pt = kt.map((i, e) => Number.isFinite(io[e]) && io[e] > 0 ? io[e] : 0), ie = gr(Xe("inventory", {}), _e(ke)), Gi = (i) => Ts(i, _e(ke), ie.suits);
Gi(Ge) || (Ge = 0);
let Bt = Ge;
function Ht() {
  tt("inventory", ie), I("coins").textContent = String(ie.coins);
}
Ht();
const Tt = (i) => yr(ie, i, lt), Ja = Xe("kits", []), ye = we.map((i, e) => br(e, Ja[e], _e(ke)));
for (const i of ye) Vt(ie, i.skin ?? 0) || (i.skin = 0);
Tt(W) || (W = 0);
const gs = "/runner.png";
I("poster").src = gs, document.querySelector(".avatar").style.backgroundImage = 'url("' + gs + '")';
let bs = 0, Ci = "";
function Qe(i) {
  I("toast").textContent = i, I("toast").hidden = !1, clearTimeout(bs), bs = window.setTimeout(() => I("toast").hidden = !0, 2600);
}
function Ao() {
  I("avatarName").textContent = $e.name + "  ·  LV " + _e(ke), I("name").textContent = $e.name, I("level").textContent = "LVL " + String(_e(ke)).padStart(2, "0"), document.querySelector('[data-action="audio"]').innerHTML = fe($e.mute ? "mute" : "audio");
}
function er() {
  return $e.mute ? 0 : $e.volume / 100;
}
function Li() {
  P && (P.fov = $e.fov, P.sensitivity = $e.sensitivity), tt("options", $e), Ao(), Us(er());
}
let Oe = !0;
function Oi() {
  I("equipped").textContent = we[W].name, I("kitType").textContent = we[W].type;
  try {
    I("gun").src = hi(ye[W]);
  } catch {
    Oe = !1, I("gun").hidden = !0;
  }
  if (Oe && !P?.active) try {
    P ??= new Vs(), P.showLobby(ye[W], Ge);
  } catch (i) {
    console.error(i), I("poster").hidden = !1;
  }
}
function Ne(i) {
  if (!Tt(i)) {
    Qe("Unlocks at level " + lt[i]);
    return;
  }
  W = i, tt("kits", ye), tt("selected", W), P?.active && (!P.room || P.dead) && P.equip(ye[W]), Oi();
}
let oi = !1;
function Ti() {
  document.pointerLockElement || !P?.active || P.dead || te || (oi = !0, I("focus").hidden = !0, P.hint(P.walk ? "Táhni levým tlačítkem myši   ·   U kraje ho drž pro další otáčení" : "Mouse unlocked   ·   Arrow keys to turn   ·   Left Alt to retry"));
}
function Wt() {
  if (!(!P?.active || P.dead || P.paused || document.pointerLockElement)) {
    I("focus").hidden = !!P.walk, oi = !1;
    try {
      if (P.canvas.focus({ preventScroll: !0 }), !P.canvas.requestPointerLock) return Ti();
      P.canvas.requestPointerLock()?.catch(Ti);
    } catch {
      Ti();
    }
  }
}
function Me(i, e, t) {
  te !== i && (Ot = te === "pause" || te === "room" ? te : ""), te = i, ue.className = i, P?.active && !P.dead && (P.paused = !0, P.clearInput()), document.pointerLockElement && document.exitPointerLock(), $o.hidden = !1, ue.innerHTML = `<div class="panelHead"><h2 id="modalName">${e}</h2>${N("close", fe("close"), "tool", "Close")}</div>` + t, ue.scrollTop = 0, ue.querySelector("button")?.focus({ preventScroll: !0 });
}
function Lo() {
  Fe?.close(), Fe = void 0;
}
let ko;
function Za() {
  if (!Oe) return ji();
  P?.active && Ui(), Me("editor", "Mod IO  /  Map editor", ""), ko = Yr(ue, (i) => Rt(void 0, i));
}
function Xt() {
  ko?.(), ko = void 0, Lo(), te = Ot = "", $o.hidden = !0, ue.replaceChildren();
}
let Bo = 0, tr = !1;
function si(i = 0, e = !1) {
  Bo = i, tr = e, Me("guide", "Parkour & Fight", Nr(i, e)), ue.querySelector(".solid")?.focus({ preventScroll: !0 });
}
function mt() {
  if (te === "guide") return si(Bo, !tr);
  if (te === "finished") {
    Ui();
    return;
  }
  te === "options" && P?.resize(Ae), te === "pause" || !Ot ? (Xt(), P?.active && !P.dead && (P.paused = !1, Wt())) : Ot === "pause" ? Di() : Ot === "room" && jo();
}
function Ui() {
  P?.active && (P.stop(), I("game").hidden = !0, I("home").hidden = !1, I("dead").hidden = !0, document.pointerLockElement && document.exitPointerLock(), Ao(), Oi()), Xt();
}
function Ya() {
  if (P?.active && P.walk) {
    const i = !!P.map?.water, e = [["Pohyb", "W A S D"], ["Rozhlížení", "Myš nebo šipky"], ["Zachytit kurzor", "Levý Alt"], ["Sprint", "Shift"], ["Skok", "Mezerník"], ["Přeskok a lezení", "W + mezerník"], ["Přítah na vysoké hrazdě", "Drž E"], ["Odskok z hrazdy", "Mezerník"], ["Střelba a míření", "Levé / pravé tlačítko"], ["Schovat nebo vytáhnout zbraň", "G / H"], ["Přebít", "R"], ["Výbava", "B nebo 1–9, 0"], ["Opětování palby botů", "F"], ["Přikrčení a skluz", "C nebo Ctrl"], ...i ? [["Potopit se", "C"], ["Vynořit se", "Mezerník"]] : [], [i ? "Vyhlídka u Hučáku" : "Zpět na start", "T"], ["Mapa a přesun", "M"], ["Pauza a výběr hřiště", "Esc"]];
    return Me("controls", "Ovládání", `<div class="bindings">${e.map(([t, o]) => `<div>${t}<kbd>${o}</kbd></div>`).join("")}</div>
      <p>U vysoké hrazdy drž E pro přítah a pusť pro návrat dolů. Když je kurzor vidět, kliknutím vystřelíš a tažením se rozhlížíš. U okraje se pohled otáčí dál.</p>`);
  }
  Me("controls", "Controls", `<div class="bindings">${Cr.map(([i, e]) => `<div>${i}<kbd>${e}</kbd></div>`).join("")}</div>
    <p>Hold W + Space against a wall to climb. Stay close to pull over the edge or tap Space again to kick away. Use the striped pads to launch.</p>
    <p>You can fire in midair. The circle shows shot spread. Aim to tighten it or land for full accuracy.</p>
    <p>Use C if Ctrl conflicts with a browser shortcut. Tap Ctrl while sprinting to slide. Tap it in the last 0.35 seconds of a fall to roll. Hold Ctrl to crouch. Turn around at spawn for the shooting range.</p>
    ${P?.active ? "" : N("tutorial", "Tutorial", "row")}
    <p>Practice rings start a timed lap. In Parkour Challenge, land on each numbered platform in order. Press M for your map and T to return to the last checkpoint.</p>`);
}
function ir() {
  const { w: i, h: e } = fo(Ae, innerWidth, innerHeight, devicePixelRatio);
  I("pixels").textContent = i + " × " + e + " px", I("scale-out").textContent = Ae.pixelScale + "%", tt("graphics", Ae);
}
function Qa() {
  Me("options", "Settings", `
    <div class="settingGrid"><div>
    ${[["volume", "Volume", 0, 100, 1], ["sensitivity", "Mouse sensitivity", 0.2, 3, 0.1], ["fov", "Field of view", 65, 105, 1]].map(([i, e, t, o, s]) => `<label class="slider">${e}<output id="${i}-out">${$e[i]}</output>
      <input type="range" min="${t}" max="${o}" step="${s}" data-slider="${i}" value="${$e[i]}"></label>`).join("")}
    <label class="toggle">Motion blur <input type="checkbox" id="blur" ${Ae.blur ? "checked" : ""}></label>
    <label class="toggle">Show FPS <input type="checkbox" id="showFps" ${Ae.fps ? "checked" : ""}></label>
    </div><div>
    <label>Graphics quality<select id="quality">${Zn.map((i, e) => `<option value="${e}" ${Ae.quality === e ? "selected" : ""}>${i}</option>`).join("")}</select></label>
    <label>Resolution<select id="resolution">${Yn.map((i) => `<option value="${i}" ${Ae.resolution === i ? "selected" : ""}>${i ? Math.round(i * innerWidth / innerHeight) + " × " + i : "Native"}</option>`).join("")}</select></label>
    <label class="slider">Pixel scale<output id="scale-out"></output><input type="range" min="50" max="150" step="5" id="scale" value="${Ae.pixelScale}"></label>
    <label>Render size<output id="pixels"></output></label>
    <p>Cinematic adds high-resolution reflections, shadows and extra lighting. Lower pixel scale for more FPS.</p>
    </div></div>
    ${N("close", "Done", "solid")}`), ir();
}
function or(i) {
  Bt = i, zo?.wear(i);
  const e = et[i];
  I("suit-name").textContent = e.name;
  const t = Gi(i);
  I("suit-info").textContent = i === Ge ? "Equipped" : t ? "Owned" : e.price ? e.price + " coins" : "Level " + e.level, I("suitPerk").textContent = Mr(i);
  const o = I("saveSuit");
  o.textContent = t ? i === Ge ? "Save" : "Equip & save" : e.price ? "Buy & equip · " + e.price + " coins" : "Unlocks at level " + e.level, o.disabled = !t && !e.price, I("gearNotice").textContent = "", ue.querySelectorAll(".swatches button").forEach((s, r) => s.setAttribute("aria-pressed", String(r === i)));
}
function sr() {
  I("armorPurchase").innerHTML = fe("shield") + "<span>Armor <em>+50 protection each spawn</em></span><b>" + (ie.armor ? "Equipped" : "Buy · " + Ps + " C") + "</b>", I("armorPurchase").classList.toggle("owned", ie.armor), I("gearCoins").textContent = ie.coins + " coins";
}
function el() {
  const i = (e) => {
    const t = et[e];
    return `<button data-action="wear-${e}" title="${t.name} · ${t.price ? t.price + " coins" : "Level " + t.level}" aria-label="${t.name}" style="--cloth:${Ue(t.cloth)};--plate:${Ue(t.plate)};--trim:${Ue(t.tape)}">${t.price ? "<span>" + t.name + "</span>" : ""}${Gi(e) ? "" : fe("lock")}</button>`;
  };
  Me("profileBox", "Custom Avatar", `
    <div class="profileBody"><div class="inspection"><div id="previewBody"></div>
      ${N("focus-suit", "Close-up", "detailBtn")}<small>Drag to rotate</small>
    </div><div class="locker"><div class="accountRow"><label>Callsign<input type="text" maxlength="16" id="callsign" autocomplete="off"></label><span id="gearCoins" class="balance"></span></div>
    <p>Level ${_e(ke)} &nbsp; / &nbsp; ${ke} eliminations &nbsp; / &nbsp; ${10 - ke % 10} until next level</p>
    <button class="row" id="armorPurchase" data-action="buy-armor"></button>
    <div class="suit-head"><strong id="suit-name"></strong><small id="suit-info"></small></div>
    <p id="suitPerk"></p>
    <div class="swatches">${et.map((e, t) => e.price ? "" : i(t)).join("")}</div>
    <label>Avatar shop</label><div class="swatches specials">${et.map((e, t) => e.price ? i(t) : "").join("")}</div>
    <p id="gearNotice" role="status"></p><button class="solid" data-action="save-name" id="saveSuit"></button>
    </div></div>`), Oe && Pn(ue), zo = Oe ? $n(I("previewBody"), ye[W], Ge) : void 0, sr(), or(Ge), I("callsign").value = $e.name;
}
function Mo(i) {
  if (!Oe) return;
  const e = ue.querySelector(".previewArt"), t = document.createElement("button");
  t.className = "detailBtn", t.textContent = "Inspect 3D", t.onclick = () => an(ue, i), e.append(t);
}
const Bi = (i) => Dr(ie, i, lt);
function tl(i) {
  const e = we[i], t = Tt(i), o = i < 10 ? "<kbd>" + (i + 1) % 10 + "</kbd>" : "", s = "<small>" + e.type + "</small><b>" + e.name + "</b>", r = "<em>" + Bi(i) + "</em>";
  return t ? N("gun-" + i, o + s + r, W === i ? "chosen" : "") : "<button disabled>" + fe("lock") + s + r + "</button>";
}
let nt = -1;
function Ke() {
  te !== "loadout" && (nt = -1);
  const i = ue.querySelector(".weapons")?.scrollTop ?? 0;
  if (P?.active && P.room && !P.dead) return;
  const e = ye[W], t = ni(e, Ge), o = _e(ke);
  Me("loadout", "Loadout", `
    <div class="choice groups">${["All", ...xr].map((n, a) => N("family-" + a, n, nt === a - 1 ? "chosen" : "")).join("")}</div>
    <div class="armory">
      <div class="weapons">${qi.filter((n) => nt === -1 || at[n] === nt).map(tl).join("")}</div>
      <div class="preview">
        <div class="previewArt"><small>${t.name} · ${t.burst > 1 ? t.burst + " round burst" : t.type}</small><img src="${Oe ? hi(e) : ""}" alt="${t.name}"><b>${t.mass.toFixed(2)} kg</b></div>
        <label class="skinRow">Skin<select id="finish">${Q.map((n, a) => Vt(ie, a) ? `<option value="${a}" ${(e.skin ?? 0) === a ? "selected" : ""}>${n.name}${a ? " · " + no(a) : ""}</option>` : "").join("")}</select></label>
        <div class="materialTitle"><label>Frame material</label><small>${so(yt(e))}</small></div>
        <div class="choice frames">${Ct.map((n, a) => `<button data-action="frame-${a}" aria-pressed="${yt(e) === a}" class="${yt(e) === a ? "chosen" : ""}" style="--metal:${Ue(n.tint)}" title="${so(a)}"><i></i><span>${n.name}</span></button>`).join("")}</div>
        <div class="opticRow"><label>Optic</label><div class="choice">${kr.map((n) => n === 8 && o < 3 ? '<button data-preview="zoom-8" disabled>8× · LV 3</button>' : N("zoom-" + n, n + "×", e.scope === n ? "chosen" : "")).join("")}</div>
        </div>${Ir(e, ke)}
        <label>Attachment · Level ${o}</label>
        <div class="choice upgrades">${Et.map((n, a) => n.level > o ? `<button disabled data-preview="mod-${a}">${n.name} · LV ${n.level}</button>` : N("mod-" + a, n.name, (e.mod ?? 0) === a ? "chosen" : "")).join("")}</div>
        <p class="upgradeHint">${Et[e.mod ?? 0].description} ${10 - ke % 10} eliminations until level ${o + 1}.</p>
      </div>
      <div class="stats"><div class="statList" aria-live="polite"></div>
      ${N("close", "Equipped " + fe("arrow"), "solid")}</div>
    </div>`), Mo(e), Vr(ue, e, Ge);
  const s = ue.querySelector(".weapons");
  s.scrollTop = i;
  const r = s.querySelector(".chosen");
  r && nt === -1 && r.scrollIntoView({ block: "nearest" });
}
function jo() {
  Lo(), Me("room", "Multiplayer", `
    <small class="roomLabel">Skyline &nbsp; / &nbsp; Create room</small>
    ${N("loadout", fe("tune") + "Loadout &nbsp; / &nbsp; " + we[W].name + fe("arrow"), "row")}
    <div class="hostGames">
      ${N("create-dm", "<span>Deathmatch<small>2–4 · First to " + Fi + "</small></span>" + fe("arrow"), "solid")}
      ${N("create", "<span>Duel<small>1v1 · Unlimited</small></span>" + fe("arrow"), "row")}
    </div>
    <label>Join with code<input id="code" placeholder="Room code" maxlength="11" spellcheck="false" autocomplete="off"></label>
    <div class="choice">${N("join", "Join room")}</div>
    <p id="response" role="status">Only share your room code with friends.</p>`);
}
function ys(i) {
  if (i.match) {
    const e = i.match.player(i.id);
    return Qt(e.slot) + " · " + i.match.players.length + "/4 connected";
  }
  return i.peer ? "Opponent connected · 2/2" : "Waiting for opponent · 1/2";
}
function il(i, e = !1) {
  if (Fe) return;
  const t = I("code").value.trim().toUpperCase();
  if (!i && !Xa(t)) {
    I("response").textContent = "Use the full room code, including DM- for Deathmatch.";
    return;
  }
  if (!Oe) return ji();
  let o;
  try {
    o = new Ka(i ? void 0 : t, e ? "deathmatch" : "duel");
  } catch {
    Qe("Online rooms need a secure browser context.");
    return;
  }
  Fe = o, I("response").textContent = "Connecting…", I("code").disabled = !0, ue.querySelectorAll("button:not(.tool)").forEach((s) => s.disabled = !0), o.onPeerChange = () => {
    te === "ready" && Fe === o && (I("peerStatus").textContent = ys(o));
  }, o.onError = (s) => {
    if (P?.active && P.room === o) {
      if (o.match?.winner) return;
      Ui();
    }
    Fe === o && (Fe = void 0, jo()), Qe(s);
  }, o.onReady = () => {
    Fe === o && (Fe = void 0, Me("ready", i ? "Room created" : "Room joined", `<small class="roomLabel">${o.match ? "Deathmatch" : "Duel"} &nbsp; / &nbsp; Room code</small><div class="bigCode">${o.code}</div>
    ${o.match ? "<p>Everyone fights everyone. First to " + Fi + " eliminations wins. Friends can join mid-match.</p>" : ""}
    <p id="peerStatus" role="status">${ys(o)}</p>
    <div class="choice">${i ? N("copy-code", "Copy code") : ""}${N("enter", "Enter arena", "solid")}</div>`), Fe = o);
  }, o.connect();
}
let Mt = "levels", ri = 1, dt = 0;
function ws() {
  return Oe ? '<div class="finishThumb" aria-hidden="true"></div>' : "";
}
function jt(i, e) {
  (te !== "pass" || Mt !== i) && (dt = -1), Mt = i;
  const t = i === "weapons", o = `<div class="passBar"><small>Free &nbsp; / &nbsp; Level ${_e(ke)}</small><div class="meter"><div style="width:${ke % 10 * 10}%"></div></div><small>${ke % 10} / 10 elims</small><span class="balance">${ie.coins} coins</span></div>
    <div class="choice groups">${["levels", "skins", "weapons"].map((k, $) => N("tab-" + k, ["Level rewards", "Skin shop", "Weapon shop"][$], k === i ? "chosen" : "")).join("")}</div>`;
  if (i === "skins" && dt < 0) {
    Me("pass", "Shop", o + qr((k) => Vt(ie, k)));
    return;
  }
  if (i === "levels") {
    const k = ue.querySelector(".tierRail")?.scrollLeft ?? 0, $ = Pt.find((m) => (m.skin || -m.level) === e) ?? Pt.find((m) => m.level + ie.start - 1 > ie.rewarded) ?? Pt.at(-1), { skin: z, coins: M } = $;
    ri = z;
    const S = $.level + ie.start - 1, C = S <= ie.rewarded, D = ye[W].skin === z, T = '<div class="passCoin"><strong>PF</strong></div>', L = { ...ye[W], skin: z }, x = Pt.map((m) => {
      const w = m.level + ie.start - 1, E = Q[m.skin], A = m.coins ? T : ws();
      return `<button data-action="reward-${m.skin || -m.level}" class="${m === $ ? "chosen" : ""}" aria-pressed="${m === $}" style="--finish:${m.coins ? "#b67618" : Ue(E.paint)};--trim:${m.coins ? "#ffc449" : Ue(E.trim)}">
        <span>LV ${w} <small>${w <= ie.rewarded ? m.coins ? "Credited" : "Owned" : m.coins ? "Coins" : "Skin"}</small></span>${A}<b>${m.coins ? m.coins + " coins" : E.name}</b><em>${m.coins ? "Wallet bonus" : Ni(m.skin)}</em></button>`;
    }).join("");
    Me("pass", "Battle Pass", o + `<div class="catalog levelTrack"><div class="rewards tierRail">${x}</div>
    <div class="showcase" style="--halo:${M ? "#dc922b55" : Ue(Q[z].trim) + "52"}">
    <div class="previewArt">${M ? T : Oe ? '<img alt="" src="' + hi(L) + '">' : ""}</div>
    <small>Level ${S} · ${M ? "Coin reward" : we[W].name}</small>
    <h3>${M ? "+" + M + " coins" : Q[z].name}</h3>
    <p>${M ? "Added automatically on top of the regular level bonus." : no(z) + " · All weapons"}</p>
    <button class="solid" ${C && !M && !D ? 'data-action="claim"' : "disabled"}>${C ? M ? "Credited" : D ? "Equipped" : "Equip skin" : "Unlocks at level " + S}</button>
    </div></div><p>Free track · ${Pt.filter((m) => m.skin).length} skins · ${Pt.reduce((m, w) => m + w.coins, 0)} bonus coins · ${Vo} coins per level</p>`), M || Mo(L), xs(k, !0);
    return;
  }
  const s = t ? qi.filter((k) => lt[k] > 1) : Q.map((k, $) => $).filter((k) => k > 0 && !!Q[k].price && (!dt || Q[k].series === dt));
  ri = e !== void 0 && s.includes(e) ? e : s[0];
  const r = ri, n = (k) => t ? Tr(lt[k]) : Q[k].price, a = (k) => t ? Tt(k) : Vt(ie, k), l = (k) => t ? we[k].name : Q[k].name, h = t ? W === r : ye[W].skin === r, d = t ? ye[r] : { ...ye[W], skin: r }, p = t ? lt[r] : ((k) => ie.start + Q[k].level - 1)(r), u = n(r), g = a(r) ? h ? "Equipped" : "Equip " + (t ? "weapon" : "skin") : u ? "Unlock for " + u + " coins" : "Unlocks at level " + p, f = ue.querySelector(".rewards")?.scrollTop ?? 0, v = i === "skins" && dt > 0, y = ue.querySelector(".tierRail")?.scrollLeft ?? 0, b = (k) => {
    const $ = a(k) ? "Owned" : n(k) + " C", z = k === r ? "chosen" : "";
    if (v) {
      const S = Ue(Q[k].paint), C = Ue(Q[k].trim), D = ws();
      return `<button data-action="reward-${k}" class="${z}" aria-pressed="${k === r}" style="--finish:${S};--trim:${C}">
        <span>${Q[k].triple ? "Legendary" : "No. 0" + (s.indexOf(k) + 1)} <small>${$}</small></span>${D}<b>${l(k)}</b><em>${Ni(k)}</em></button>`;
    }
    const M = t ? "LV " + lt[k] : '<i style="background:linear-gradient(120deg,' + Ue(Q[k].paint) + " 55%," + Ue(Q[k].trim) + ' 56%)"></i>';
    return N("reward-" + k, `<span>${M}</span><div class="perk">${l(k)}<em>${t ? Bi(k) : Ni(k)}</em></div><small>${$}</small>`, z);
  };
  Me("pass", "Shop", `
    ${o}
    ${i === "skins" ? _r(dt, a) : ""}
    <div class="catalog ${v ? "levelTrack" : ""}">
      <div  ${i === "skins" ? "data-shop" : ""} class="rewards ${v ? "tierRail" : ""}">${s.map(b).join("")}</div>
      <div class="showcase" style="--halo:${t ? "#67caff44" : Ue(Q[r].trim) + "52"}" data-series="${t ? 0 : Q[r].series ?? 0}">
        <div class="previewArt"><img src="${Oe ? hi(d) : ""}" alt="${t ? l(r) : l(r) + " · " + we[W].name}"></div>
        <small>${t ? we[r].type + " · Level " + p : we[W].name + (Q[r].series ? " · " + ks[Q[r].series] : "") + (Q[r].triple ? " · Legendary" : "")}</small>
        <h3>${l(r)}</h3>
        <p>${t ? Bi(r) + (a(r) ? "." : " or spend coins for early access.") : no(r) + " · Available on all weapons."}</p>
        <button data-action="claim" class="solid" ${h || !a(r) && (!u || ie.coins < u) ? "disabled" : ""}>${g}</button>
      </div>
    </div>
    <p>Earn ${Ss} coins per elimination and ${Vo} more per level. Battle Pass rewards unlock automatically. Course rewards range from ${Math.min(...ao)} to ${Math.max(...ao)} coins.</p>`), Mo(d), v ? xs(e === void 0 ? 0 : y, e !== void 0) : e !== void 0 && (ue.querySelector(".rewards").scrollTop = f);
}
function xs(i, e) {
  const t = ue.querySelector(".rewards");
  if (Oe && t.style.setProperty("--gun-art", 'url("' + hi(ye[W]) + '")'), t.scrollLeft = i, t.addEventListener("wheel", (o) => {
    if (Math.abs(o.deltaY) <= Math.abs(o.deltaX) || o.ctrlKey) return;
    const s = t.scrollLeft;
    t.scrollLeft += o.deltaY * (o.deltaMode === 1 ? 22 : 1), s !== t.scrollLeft && o.preventDefault();
  }, { passive: !1 }), e) {
    const o = t.querySelector(".chosen");
    o.focus({ preventScroll: !0 }), o.scrollIntoView({ block: "nearest", inline: "nearest" });
  }
}
function ol() {
  if (Mt === "levels" && !ri) return;
  const i = Mt === "weapons", e = ri;
  if (i ? !Tt(e) : !Vt(ie, e)) {
    if (!Er(ie, i ? "gun" : "skin", e, lt)) return;
    Ht();
  }
  i || (ye[W].skin = e), Ne(i ? e : W), jt(Mt, e), Qe("Equipped · " + (i ? we[e].name : Q[e].name));
}
function sl() {
  Me("courses", "Parkour Challenge", `
    <p>Land on every marked rooftop in order. Time starts when you move or fire. <strong class="cleanBonus">Zero eliminations · +50% coins</strong></p>
    <div class="tracks">${kt.map((i, e) => {
    const t = Ds(pt, e), o = pt[e];
    return `<button class="course" style="--course:${i.accent}" data-action="run-${e}" ${t ? "" : "disabled"}>
        ${ta(i)}
        <span class="trackInfo">
          <small>0${e + 1} &nbsp; / &nbsp; ${i.difficulty}</small>
          <b>${i.name}</b>
          <span>${i.checkpoints.length} gates · ${i.bots.length} bots · +${ao[e]} C <strong class="cleanBonus">+ ${$s(e, 0).bonus} C</strong></span>
        </span>
        <span class="brief">${i.description}</span>
        <span class="go">${t ? (o ? "Best " + ei(o) : "Start") + fe("arrow") : fe("lock") + "Clear 0" + e}</span>
      </button>`;
  }).join("")}</div>
    <p>M &nbsp; Map &nbsp; · &nbsp; T &nbsp; Retry from checkpoint &nbsp; · &nbsp; Falls and retries add 2 seconds. Best times are saved on this device.</p>`);
}
function rl(i, e, t, o) {
  const s = kt.indexOf(i);
  if (s < 0) {
    Me("finished", "Route complete", `<small>Mod IO · ${i.name}</small>
    <div class="resultTime">${ei(e)}</div><p>${i.checkpoints.length} gates · ${t} retries</p>
    ${N("editor", "Back to editor", "solid")}${N("retest", "Run again", "row")}${N("lobby", "Return to lobby", "row")}`);
    return;
  }
  const r = $s(s, o);
  ie.coins += r.total, Ht();
  const n = !pt[s] || e < pt[s];
  n && (pt[s] = e, tt("challengeTimes", pt));
  const a = kt[s + 1];
  Me("finished", a ? "Level cleared" : "Challenge complete", `
    <small>${i.name} &nbsp; / &nbsp; ${n ? "New personal best" : "Best " + ei(pt[s])}</small>
    <div class="resultTime">${ei(e)}</div>
    <span class="balance">+${r.total} coins &nbsp; / &nbsp; ${ie.coins} total</span>
    ${r.bonus ? `<p class="cleanBonus">${r.base} C finish + ${r.bonus} C zero-elimination bonus</p>` : ""}
    <p>${i.checkpoints.length} gates &nbsp; · &nbsp; ${o} eliminations &nbsp; · &nbsp; ${t} retries</p>
    ${a ? N("run-" + (s + 1), "Next &nbsp; / &nbsp; " + a.name + fe("arrow"), "solid") : `<p>All ${kt.length} courses cleared.</p>`}
    ${N("run-" + s, "Run again", a ? "row" : "solid")}
    ${N("lobby", "Return to lobby", "row")}`);
}
function rr() {
  !P?.active || P.dead || P.run?.done || Me("mapPanel", P.walk ? "Mapa" : "Map", ia(P.mapState) + N("close", P.walk ? "M &nbsp; / &nbsp; Zavřít mapu" : "M &nbsp; / &nbsp; Close map", "solid"));
}
function Di() {
  !P?.active || P.dead || Me("pause", P.room?.match ? "Deathmatch" : P.room ? "Duel menu" : P.walk ? "Pauza" : "Paused", `
    ${P.room ? "<p>Room " + P.room.code + " &nbsp; / &nbsp; Match still live</p>" : ""}
    ${N("close", P.walk ? "Pokračovat" : "Resume", "solid")}
    ${N("map", fe("map") + "<span>" + (P.walk ? "Mapa" : "Map") + "</span><kbd>M</kbd>", "row mapButton")}
    ${P.walk ? N("grounds", "Mapy hřišť" + fe("arrow"), "row") : ""}
    ${P.run?.course.difficulty === "Local" ? N("editor", "Back to editor", "row") + N("retest", "Restart test", "row") : P.run ? N("run-" + kt.indexOf(P.run.course), "Restart course", "row") : ""}
    ${P.room ? "" : N("loadout", P.walk ? "Výbava" : "Loadout", "row")}
    ${N("controls", P.walk ? "Ovládání" : "Controls", "row")}${N("settings", P.walk ? "Nastavení" : "Settings", "row")}${N("lobby", P.walk ? "Hlavní menu" : "Return to lobby", "row")}`);
}
function nl(i, e) {
  Xt(), document.pointerLockElement && document.exitPointerLock(), I("focus").hidden = !0, Ci = e, I("dead").hidden = !1, I("dead").innerHTML = `<section class="death">
    <small>${i === "Fall" ? "Out of bounds / Fall" : "Spectating &nbsp; / &nbsp; " + i}</small>
    <h2>Respawn in <span id="timer">5</span></h2>
    <div class="respawnTime"></div>
    <div class="choice">${N("switch", fe("loadout") + "Change weapon", "chosen")}${N("lobby", "Return to lobby")}${e ? N("report", "Report player") : ""}</div>
    <div class="choice" id="quick"></div></section>`;
}
function ji() {
  Me("error", "WebGL 2 required", "<p>Open the game in Chrome or Edge with hardware acceleration enabled, then reload.</p>");
}
function Rt(i, e, t) {
  if (!Oe) {
    i?.close(), ji();
    return;
  }
  try {
    P ??= new Vs();
  } catch (o) {
    console.error(o), i?.close(), ji();
    return;
  }
  Xt(), Li(), P.resize(Ae), I("home").hidden = !0, I("game").hidden = !1, P.onDeath = nl, P.onElim = () => {
    ke++, tt("elims", ke);
    const o = _e(ke), s = Sr(ie, o);
    if (Ht(), s) {
      const r = [...Q.filter((n) => n.level > 1 && n.level + ie.start - 1 === o), ...et.filter((n) => n.level === o), ...we.filter((n, a) => lt[a] === o), ...Et.filter((n) => n.level === o)].map((n) => n.name);
      o === 3 && r.push("8× optic"), o === ki && r.push("Laser · Loadout"), Qe("Level " + o + " · +" + s + " coins" + (r.length ? " · Unlocked " + r.join(" / ") : ""));
    }
  }, P.onSpawn = () => {
    I("dead").hidden = !0, Xt(), P.paused = !1, Wt();
  }, P.onMatchEnd = () => {
    const o = P.room, s = o.match, r = s.winner;
    I("dead").hidden = !0, Me("finished", r.id === o.id ? "Victory" : Qt(r.slot) + " wins", `<small class="roomLabel">Deathmatch &nbsp; / &nbsp; First to ${Fi}</small>
       ${Cs(s.players, o.id)}${N("lobby", "Return to lobby", "solid")}`);
  }, P.onFinish = rl, P.hasArmor = ie.armor, P.outfit = Ge, P.start(ye[W], i, e, t), Wt();
}
function Eo() {
  const i = I("quick");
  i.classList.add("quickGear");
  const e = i.scrollTop;
  i.innerHTML = qi.filter(Tt).map((t) => {
    const o = we[t];
    return `<button data-action="pick-${t}" aria-pressed="${W === t}" class="${W === t ? "chosen" : ""}">
      <small>${o.type} ${t < 10 ? "<kbd>" + (t + 1) % 10 + "</kbd>" : ""}</small>
      <b>${o.name}</b><em>${W === t ? "Equipped" : Bi(t)}</em>
    </button>`;
  }).join(""), i.scrollTop = e;
}
function So(i) {
  if (Us(er()), Te("click"), i === "tutorial") return si();
  if (i.startsWith("guide-")) return si(Number(i.slice(6)));
  if (i === "skip-guide" || i === "keep-guide") return si(Bo, i === "skip-guide");
  if (i === "end-guide") {
    tt("tutorial-v1", !0), Xt();
    return;
  }
  if (i === "editor") return Za();
  if (i === "retest" && P?.run?.course.difficulty === "Local") return Rt(void 0, P.run.course);
  if (i.startsWith("wear-")) return or(Number(i.slice(5)));
  if (i === "focus-suit") {
    ue.querySelector(".detailBtn").textContent = zo?.focus() ? "Full body" : "Close-up";
    return;
  }
  if (i === "collections" || i === "tab-skins" || i.startsWith("collection-")) return dt = i.startsWith("collection-") ? Number(i.slice(11)) : -1, jt("skins");
  if (i.startsWith("tab-")) return jt(i.slice(4));
  if (i.startsWith("reward-")) return jt(Mt, +i.slice(7));
  if (i === "claim") return ol();
  if (i === "shop") return jt("skins");
  if (i === "pass") return jt("levels");
  if (i.startsWith("ground-")) {
    const e = jr(i.slice(7));
    e && Rt(void 0, void 0, e);
    return;
  }
  if (i.startsWith("visit-") && P?.walk) {
    P.visit(Number(i.slice(6))), Ot = "", mt();
    return;
  }
  if (i.startsWith("run-")) {
    const e = Number(i.slice(4));
    Ds(pt, e) && Rt(void 0, kt[e]);
    return;
  }
  if (i.startsWith("family-")) {
    const e = Number(i.slice(7)) - 1;
    if (nt === e) return;
    nt = e;
    const t = qi.find((o) => (nt === -1 || at[o] === nt) && Tt(o));
    t !== void 0 && Ne(t), ue.querySelector(".weapons").scrollTop = 0, Ke();
    return;
  }
  if (i.startsWith("gun-")) {
    Ne(+i.slice(4)), Ke();
    return;
  }
  if (i.startsWith("pick-")) {
    Ne(+i.slice(5)), Eo();
    return;
  }
  if (te === "loadout" && i === "reticle") {
    Gr(ue, ye[W], () => {
      Ne(W), Ke(), ue.querySelector('[data-action="reticle"]')?.focus({ preventScroll: !0 });
    });
    return;
  }
  if (te === "loadout" && i === "laser") {
    wr(ye[W], _e(ke)), Ne(W), Ke();
    return;
  }
  if (i.startsWith("mod-")) {
    const e = +i.slice(4);
    Et[e]?.level <= _e(ke) && (ye[W].mod = e, Ne(W), Ke());
    return;
  }
  if (i.startsWith("zoom-")) {
    if (+i.slice(5) == 8 && _e(ke) < 3) return;
    ye[W].scope = +i.slice(5), Ne(W), Ke();
    return;
  }
  if (i.startsWith("frame-")) {
    const e = Number(i.slice(6));
    if (!Number.isInteger(e) || !Ct[e]) return;
    ye[W].material = e, ye[W].carbon = e === 1, Ne(W), Ke();
    return;
  }
  if (i.startsWith("reason-") && Ci && P?.room) {
    Ha(P.room.id, Ci, fs[+i.slice(7)]).then(Qe), I("quick").textContent = "", Ci = "", document.querySelector('[data-action="report"]').disabled = !0;
    return;
  }
  switch (i) {
    case "challenge":
      sl();
      break;
    case "map":
      rr();
      break;
    case "grounds":
      Me("grounds", "Skutečná parkourová hřiště", zr(Rr));
      break;
    case "practice":
      Rt();
      break;
    case "room":
      jo();
      break;
    case "join":
    case "create":
    case "create-dm":
      il(i !== "join", i === "create-dm");
      break;
    case "copy-code":
      if (te === "ready" && Fe?.host) {
        const e = Fe.code;
        navigator.clipboard?.writeText ? navigator.clipboard.writeText(e).then(() => Qe("Room code copied"), () => Qe("Select the room code and copy it manually")) : Qe("Select the room code and copy it manually");
      }
      break;
    case "enter": {
      const e = Fe;
      Fe = void 0, e && Rt(e);
      break;
    }
    case "loadout":
      Ke();
      break;
    case "profile":
      el();
      break;
    case "buy-armor":
      ie.armor ? I("gearNotice").textContent = "Armor equipped · Blocks gunfire. Falls bypass armor." : Uo(ie, "armor") ? (Ht(), sr(), I("gearNotice").textContent = "Armor equipped · Restores 50 armor on every spawn.") : I("gearNotice").textContent = "Earn " + (Ps - ie.coins) + " more coins to buy Armor.";
      break;
    case "save-name":
      if (!Gi(Bt)) {
        if (!Uo(ie, Bt)) {
          I("gearNotice").textContent = "Earn " + (et[Bt].price - ie.coins) + " more coins to unlock " + et[Bt].name + ".";
          break;
        }
        Ht();
      }
      Ge = Bt, tt("outfit", Ge), Oi(), $e.name = I("callsign").value.trim() || "Runner_01", Li(), mt();
      break;
    case "settings":
      Qa();
      break;
    case "audio":
      $e.mute = !$e.mute, Li();
      break;
    case "full":
      (document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen()).catch(() => Qe("Fullscreen unavailable"));
      break;
    case "controls":
      Ya();
      break;
    case "close":
      mt();
      break;
    case "lobby":
      Ui();
      break;
    case "switch":
      Eo();
      break;
    case "report":
      I("quick").classList.remove("quickGear"), I("quick").innerHTML = fs.map((e, t) => N("reason-" + t, e)).join("");
      break;
    case "focus":
      Wt();
      break;
  }
}
document.addEventListener("click", (i) => {
  const e = i.target, t = e.closest("button[data-action]");
  t && !t.disabled ? So(t.dataset.action) : e === $o && mt();
});
const al = matchMedia("(prefers-reduced-motion: reduce)");
document.addEventListener("pointermove", (i) => {
  if (al.matches || i.pointerType === "touch" || !(i.target instanceof Element)) return;
  const e = i.target.closest(".mode:not(:disabled),.kitCard,.solid:not(:disabled),.course:not(:disabled),.swatches button,.rewards button,.weapons button");
  if (!e) return;
  const t = e.getBoundingClientRect(), o = (i.clientX - t.left) / t.width, s = (i.clientY - t.top) / t.height;
  e.style.setProperty("--px", o * 100 + "%"), e.style.setProperty("--py", s * 100 + "%"), e.style.setProperty("--tilt", (o - 0.5) * -3 + "deg"), e.style.setProperty("--pitch", (s - 0.5) * 5 + "deg");
}), document.addEventListener("input", (i) => {
  const e = i.target;
  if (e.id === "finish" && te === "loadout" && Vt(ie, +e.value)) {
    ye[W].skin = +e.value, Ne(W), Ke();
    return;
  }
  te === "options" && (e.id === "quality" && (Ae.quality = +e.value), e.id === "resolution" && (Ae.resolution = +e.value), e.id === "scale" && (Ae.pixelScale = +e.value), e.id === "blur" && (Ae.blur = e.checked), e.id === "showFps" && (Ae.fps = e.checked), ir());
  const t = e.dataset.slider;
  t && ($e[t] = +e.value, t === "volume" && ($e.mute = !1), I(t + "-out").textContent = e.value, Li());
}), document.addEventListener("pointerlockchange", () => {
  const i = !!document.pointerLockElement;
  P?.drag.reset(), oi = !1, I("focus").hidden = i || !!P?.dead || !!P?.walk, !i && !te && Di();
}), document.addEventListener("pointerlockerror", Ti), document.addEventListener("contextmenu", (i) => {
  P?.active && i.preventDefault();
}), document.addEventListener("mousemove", (i) => {
  P?.active && !P.paused && !P.dead && (document.pointerLockElement || oi && !P.walk) && P.look(i.movementX, i.movementY);
}), document.addEventListener("mousedown", (i) => {
  !P?.active || P.dead || te || P.walk && !document.pointerLockElement && i.button === 0 || (document.pointerLockElement || oi ? P.button(i.button, !0) : i.target === P.canvas && Wt());
}), document.addEventListener("mouseup", (i) => P?.button(i.button, !1)), document.addEventListener("keyup", (i) => {
  P?.active && i.code === "AltLeft" && i.preventDefault(), P?.keys.delete(i.code);
}), document.addEventListener("keydown", (i) => {
  if (!ue.querySelector("dialog[open]")) {
    if (P?.active && !P.dead && i.code === "AltLeft" && (!te || te === "pause")) {
      i.preventDefault(), i.repeat || (te === "pause" ? mt() : Wt());
      return;
    }
    if (P?.active && !te && (i.code.startsWith("Control") || i.ctrlKey && /^(Key[WASDRFBTMG]|Digit[0-9]|Space)$/.test(i.code)) && i.preventDefault(), !i.repeat) {
      if (i.code === "KeyM" && P?.active && !P.dead && (!te || te === "mapPanel" || te === "pause")) {
        i.preventDefault(), te === "mapPanel" ? mt() : rr();
        return;
      }
      if (i.code === "Escape") {
        if (te === "pass" && Mt === "skins" && dt >= 0) return So("collections");
        te ? mt() : document.pointerLockElement || Di();
        return;
      }
      if (te) {
        if (i.code === "Tab") {
          const e = [...ue.querySelectorAll("button:not(:disabled),input,select")], t = e.indexOf(document.activeElement);
          !i.shiftKey && t === e.length - 1 && (i.preventDefault(), e[0]?.focus()), i.shiftKey && t === 0 && (i.preventDefault(), e.at(-1)?.focus());
        }
        i.code === "Enter" && i.target.id === "code" && So("join"), i.code === "KeyB" && te === "loadout" && mt();
        return;
      }
      if (P?.active) {
        if (i.code === "Space" && i.preventDefault(), /^Digit[0-9]$/.test(i.code) && (!P.room || P.dead)) {
          Ne((+i.code.slice(-1) + 9) % 10), P.dead && Eo();
          return;
        }
        P.dead || (i.code === "KeyB" && !P.room ? Ke() : P.key(i.code));
      }
    }
  }
}), window.addEventListener("blur", () => {
  P?.clearInput(), !te && !P?.room && Di();
}), window.addEventListener("pagehide", () => {
  Lo(), P?.room?.close();
}), Ao(), Oi(), Xe("tutorial-v1", !1) || si();
