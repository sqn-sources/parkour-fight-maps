import { o as Bs, q as ee, u as yn, b as r, d as V, w as ve, x as zo, y as Fi, z as wn, A as ke, D as yi, E as zs, F as co, G as Ti, H as js, I as Xo, J as Fe, K as ho, L as wt, N as Ct, O as Et, s as hi, P as Je, Q as it, R as kt, S as lt, T as tt, U as Nt, V as xt, W as Ei, n as po, k as Ko, M as Jo, X as Yo, t as kn, Y as xn, Z as Zo, _ as Mn, $ as Qo, a0 as Sn, a1 as Cn, a2 as ii, a3 as Ds, a4 as Xi, g as $n, l as Ki, a5 as oi, a6 as Gi, a7 as Is, a8 as Tn, a9 as En, aa as qs, ab as Pn, ac as Mt, ad as Ln, ae as An, af as Vt, m as Rn, h as uo, ag as Bn, ah as zn, ai as _s, aj as Hi, ak as jn, al as es, am as Fs, an as ct, ao as Dn, ap as mo, aq as In, ar as qn, as as At, at as Ji, au as ts, av as fo, aw as _n, ax as Fn, ay as Gn, i as Hn, az as Un, aA as Gs, aB as On, aC as Nn } from "./BCfGehog.js";
import * as h from "three";
import { OrbitControls as Vn } from "three/addons/controls/OrbitControls.js";
import { RoundedBoxGeometry as _t } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { mergeGeometries as ht } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { p as Wn, g as Xn } from "./BlTAIxbw.js";
import { s as Kn, p as Jn, a as Yn, f as Zn, m as Qn } from "./ByamqgzM.js";
const ea = ['<path d="M4 4h16v16H4zm24 0h16v16H28zM4 28h16v16H4zm24 0h16v16H28z"/>', '<circle cx="24" cy="24" r="10"/><path d="M24 2v8m0 28v8M2 24h8m28 0h8M8 8l6 6m20 20 6 6M8 40l6-6m20-20 6-6"/>', '<path d="M6 9v9q0 12 18 12t18-12V9M24 4v40M3 14l3-6 4 6m10-4 4-7 4 7m10 4 4-6 3 6M17 37l7 6 7-6"/>', '<path d="m24 3 4 16 15 5-15 4-4 17-4-17-15-4 15-5z"/><circle cx="24" cy="24" r="15"/>', '<path stroke-width="5" d="m5 10 13 14L5 38m12-28 13 14-13 14m12-28 13 14-13 14"/>', '<path d="M24 41Q5 26 24 4q19 22 0 37Zm0 0Q5 42 3 15q12 4 12 10m9 16q19 1 21-26-12 4-12 10"/>', '<path d="M24 2v44M5 13l38 22M5 35l38-22M17 6l7 7 7-7M17 42l7-7 7 7M7 21l8-2-2-8m28 16-8 2 2 8M7 27l8 2-2 8m28-16-8-2 2-8"/>', '<path d="M3 24h8l5-16 7 32 7-28 6 24 4-12h5"/>', '<path d="m3 38 14-25 5 10L32 6l14 32zM12 23l7-2 3 4m3-7 5 2 5-5"/>', '<path d="m8 14 17-9 13 6 6 15-9 13-21 4L4 29Zm7 4 9-6 10 5 3 11-9 8-11-3-7-8zm4 5 6-4 5 5-4 6-6-2z"/>', '<circle cx="24" cy="24" r="20"/><path d="m16 6 4 14 10 6-5 5 5 11M20 20l-7 8-9 1m26-3 5-11h7"/>', '<path d="M4 27a20 20 0 0 1 40 0ZM6 32h36M11 37h26M16 42h16M8 16h32M6 22h36"/>', '<circle cx="24" cy="24" r="14"/><ellipse cx="24" cy="24" rx="24" ry="6" transform="rotate(-32 24 24)"/><path d="M7 4v8M3 8h8"/>', '<path d="m24 3 18 10v22L24 45 6 35V13Zm0 42V24L6 13m18 11 18-11m-26 5 17-10"/>', '<path stroke-width="3" d="m27 3-18 25h13l-3 17 20-26H26z"/>', '<path d="M2 29Q22 25 25 5q12 16-5 25 15 4 21-9M4 37q6 5 13 0t14 0 13 0"/>', '<path d="M24 3 2 42h44ZM24 3v26m-22 13 22-13 22 13M12 24h24"/>'], Yi = (i) => "#" + i.toString(16).padStart(6, "0");
function vo(i) {
  return `<svg viewBox="0 0 48 48" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round">${ea[i]}</svg>`;
}
const Ft = Bs.map((i, e) => {
  const t = ee.map((a, l) => l).filter((a) => ee[a].price && (!e || ee[a].series === e)), o = ee[t[t.length - 1]], s = e ? t.map((a) => `<i style="--swatch:${Yi(ee[a].trim)}"></i>`).join("") : "", n = "--glow:" + Yi(e ? o.trim : 12582708) + ";--base:" + Yi(e ? o.paint : 596003);
  return { name: i, items: t, swatches: s, style: n, legend: o.name, summary: yn[e].split(" — ")[1] ?? "" };
});
function ta(i) {
  return `<div class="galleryHeader"><div><h3>${r("Collections")}</h3><span>${r("5 skins per set · Pick a skin to see its exact bonus")}</span></div>${V("collection-0", r("All skins") + " · " + Ft[0].items.length + ve("arrow"), "row")}</div>
    <div class="collectionGrid">${Ft.map(({ name: e, items: t, style: o, swatches: s, legend: n, summary: a }, l) => l ? `<button style="${o}" data-action="collection-${l}" title="${e} · ${a}" aria-label="${e} · ${a}">
        <div class="seal">${vo(l)}</div><div class="identity"><small>${String(l).padStart(2, "0")} &nbsp; / &nbsp; ${r("{owned} of {count}", { owned: t.filter(i).length, count: t.length })}</small><b>${e}</b>
        <span>${a.split(" · ")[0]}</span><em>${a.split(" · ")[1]}</em><em>${n} + ${r("Triple jump")}</em></div><div class="chips">${s}</div>
      </button>` : "").join("")}</div>`;
}
function ia(i, e) {
  const t = Ft[i];
  return `<div class="setHeader" style="${t.style}">
    ${V("collections", vo(0) + r("Collections"), "row")}
    <div class="setTitle">${i ? vo(i) : ""}<div><b>${t.name} <small>${r("{owned} / {count} owned", { owned: t.items.filter(e).length, count: t.items.length })}</small></b><span>${t.summary}</span></div></div>
    <div class="changeSet">${V("collection-" + (i - 1 + Ft.length) % Ft.length, ve("arrow"), "row", r("Previous collection"))}${V("collection-" + (i + 1) % Ft.length, ve("arrow"), "row", r("Next collection"))}</div>
  </div>`;
}
function oa(i, e) {
  const t = zo(i, Fi(i.gun)), o = Fe(e) < Ti;
  return `<div class="opticTools">
    ${V("reticle", (t ? zs(t) : ve("practice")) + r("Crosshair") + " <em>" + (t ? co[t.shape] : r("Iron sights")) + "</em>" + ve("edit"), "row")}
    <button class="row${i.laser ? " lit" : ""}" data-action="laser" ${o ? 'disabled title="' + r("{n} eliminations to unlock", { n: (Ti - 1) * 10 - e }) + '"' : 'aria-pressed="' + !!i.laser + '"'}>${o ? ve("lock") : "<i></i>"}${r("Laser")} <em>${o ? "LV " + Ti : i.laser ? r("ON") : r("OFF")}</em></button>
  </div>`;
}
function sa(i, e, t) {
  const o = document.createElement("dialog"), s = { ...zo(e, Fi(e.gun)) ?? { ...wn, shape: 1 } }, n = ["shape", "ink", "size"], a = (d, p) => `<div class="choice ${d}Keys">${p.map((v, m) => `<button data-key="${d}" data-index="${m}" aria-label="${v}" title="${v}">${d === "ink" ? '<i style="background:' + yi[m][1] + '"></i>' : (d === "shape" ? zs({ ...s, shape: m }) : "") + v}</button>`).join("")}</div>`;
  o.className = "sightLab", o.setAttribute("aria-label", r("Crosshair")), o.innerHTML = `<div class="panelHead"><div><small>${ke[e.gun].name} &nbsp; / &nbsp; ${r("{zoom}× optic", { zoom: e.scope })}</small><h2>${r("Crosshair")}</h2></div>
    <button class="tool" aria-label="${r("Cancel")}">${ve("close")}</button></div>
    <div class="sightWorkspace">
      <div class="scopeTest"><div class="sightWindow"><svg viewBox="-200 -200 400 400" aria-hidden="true"></svg></div>
        <small aria-live="polite"></small></div>
      <div class="sightSetup"><label>${r("Shape")}</label>${a("shape", co)}
        <label>${r("Color")}</label>${a("ink", yi.map((d) => d[0]))}
        <label>${r("Size")}</label>${a("size", Xo)}
        <div class="sightActions"><button class="row">${r("Reset")}</button><button class="solid">${r("Apply")} · ${e.scope}×</button></div>
      </div>
    </div>`;
  const l = () => {
    o.querySelector(".sightWindow svg").innerHTML = js(s, e.scope === 1), o.querySelector(".scopeTest small").textContent = co[s.shape] + "  /  " + yi[s.ink][0] + "  /  " + Xo[s.size];
    for (const d of n) o.querySelectorAll('[data-key="' + d + '"]').forEach((p, v) => {
      const m = s[d] === v;
      p.classList.toggle("chosen", m), p.setAttribute("aria-pressed", String(m)), d === "shape" && p.querySelector("g").setAttribute("color", yi[s.ink][1]);
    });
  };
  o.querySelectorAll("[data-key]").forEach((d) => {
    d.onclick = () => {
      s[d.dataset.key] = Number(d.dataset.index), l();
    };
  });
  const c = (d) => {
    const p = { ...e.sights };
    d ? delete p[e.scope] : p[e.scope] = s, e.sights = p, o.close(), t();
  };
  o.querySelector(".tool").onclick = () => o.close(), o.querySelector(".row").onclick = () => c(!0), o.querySelector(".solid").onclick = () => c(!1), o.onclose = () => o.remove(), i.append(o), l(), o.showModal();
}
function na(i, e) {
  const [t, o] = e.split("-"), s = Number(o);
  return Number.isInteger(s) ? t === "frame" && Et[s] ? { ...i, material: s, carbon: s === 1 } : t === "zoom" && [1, 2, 5, 8].includes(s) ? { ...i, scope: s } : t === "mod" && Ct[s] ? { ...i, mod: s } : i : i;
}
function aa(i, e, t = 0) {
  const o = hi(i, t), s = hi(e, t);
  return [o.pellets > 1 ? ["pellets", r("Pellets × damage"), " × " + o.damage, 12] : ["damage", r("Damage"), "", 100], ["rpm", r("Rate of fire"), " rpm", 1200], ["sprint", r("Sprint"), " m/s", 11.2], ["height", r("Jump height"), " m", 3.5], ["endurance", r("Sprint time"), " s", 10.4], ["climb", r("Climb"), " m/s", 7], ["reach", r("Climb limit"), " m", 9], ["safe", r("Safe drop"), " m", 11.5], ["kick", r("Recoil"), "", 3.3, !0], ["ammo", r("Magazine"), "", 112], ["reload", r("Reload"), " s", 4.2, !0], ["mass", r("Weight"), " kg", 8.5, !0]].map(([n, a, l, c, d]) => {
    const p = Number(o[n]), v = Number(s[n]), m = p !== v && p.toFixed(2) === v.toFixed(2) ? 3 : 2, b = (v - p) * (d ? -1 : 1);
    return { key: n, label: a, unit: l, old: +p.toFixed(m), value: +v.toFixed(m), rating: Math.abs(b) < 1e-6 ? "same" : b > 0 ? "better" : "worse", percent: Math.min(100, v / c * 100), origin: Math.min(100, p / c * 100) };
  });
}
function ra(i, e, t = 0) {
  const o = i.querySelector(".statList"), s = i.querySelector(".materialTitle small"), n = i.querySelector(".previewArt b"), a = i.querySelector(".upgradeHint"), l = a.textContent, c = (d) => {
    const p = na(e, d);
    s.textContent = ho(wt(p)), a.textContent = d.startsWith("mod-") ? Ct[p.mod ?? 0].description : l;
    const v = aa(e, p, t), m = v.find((b) => b.key === "mass");
    n.textContent = m.value.toFixed(2) + " kg", n.dataset.change = m.rating, o.innerHTML = v.map((b) => {
      const u = b.rating !== "same", f = u ? `<del>${b.old}</del> <b>${b.value > b.old ? "↑" : "↓"}</b> ` : "";
      return `<div class="statLine" data-change="${b.rating}"><label>${b.label}</label><span>${f}${b.value}${b.unit}</span>
     <div class="meter"><div style="width:${b.percent}%"></div>${u ? `<i style="left:${b.origin}%"></i>` : ""}</div></div>`;
    }).join("");
  };
  c("");
  for (const d of i.querySelectorAll(".preview .choice button")) {
    const p = d.dataset.action ?? d.dataset.preview ?? "", v = () => c(p), m = () => c("");
    d.addEventListener("pointerenter", v), d.addEventListener("focus", v), d.addEventListener("pointerleave", m), d.addEventListener("blur", m);
  }
}
const wi = [{ title: r("First steps"), icon: "keys", tip: r("Start in Practice. The yellow gates guide you through the Skyline arena. The targets are on the opposite side."), rows: [["W A S D", r("Move. Turn the view with the mouse or the arrow keys.")], [r("Left Alt"), r("Locks the cursor to the game. Esc opens the pause menu.")], ["Shift", r("Sprint while you have stamina. Walking restores it.")], ["G", r("Put a long gun on your back or a pistol on your belt. Press G again to draw it.")]] }, { title: r("Jumping and climbing"), icon: "challenge", tip: r("Run at a wall. While climbing you see how many metres you have left. Light gear makes climbing easier."), rows: [[r("Space"), r("Jump. Press it again in midair for a double jump. Some skins add a third jump.")], [r("W + Space"), r("Hold both keys against a wall. You vault a low obstacle and climb a high one.")], [r("Keep holding"), r("At the top edge you pull yourself up when there is room above you.")], [r("Let go and press"), r("While climbing, press Space again to kick away from the wall.")]] }, { title: r("Landing and obstacles"), icon: "bolt", tip: r("Striped launch pads throw you high. Steer your landing onto the next platform in midair."), rows: [["Ctrl / C", r("Hold to crouch. Press while sprinting to slide.")], [r("Before landing"), r("Press Ctrl in the last 0.35 seconds of a fall. The roll reduces damage.")], ["E", r("On an outdoor playground, hold E at a high bar. Let go to drop down or jump off with Space.")], [r("In water"), r("Swim with WASD, dive with C and swim up with Space.")]] }, { title: r("Loadout and practice"), icon: "loadout", tip: r("In the Loadout, hover over an attachment. Green shows an improvement, red a drawback. A heavier weapon slows you down and lowers the height you can safely fall."), rows: [[r("Mouse"), r("Fire with the left button, aim with the right. Spread is larger in midair. R reloads.")], [r("B / numbers"), r("In solo games, open the loadout or switch weapons with the keys 1–9 and 0.")], [r("Loadout"), r("Choose a material, attachment, optic and crosshair. More zoom adds weight. The laser unlocks at level 50.")], ["F", r("Turn on bot fire in practice. Eliminated bots stay out of the game. Press F again to restore them.")]] }, { title: r("Challenges and rewards"), icon: "shield", tip: r("Every elimination earns 5 coins. Ten eliminations bring the next level and 50 extra coins."), rows: [[r("Challenge"), r("Land on the numbered platforms in order. Finish without eliminations for half as many coins again.")], ["M / T", r("M opens the map. T takes you back to the start or the last checkpoint. In Challenge, a retry costs 2 seconds.")], [r("Battle Pass"), r("Skins and 200-coin bonuses unlock automatically. The Shop shows the benefits of every collection.")], [r("Custom Avatar"), r("Click your runner. Change your name and suit or buy protection against gunfire. Armor does not soften falls.")]] }, { title: r("What's next"), icon: "map", tip: r("You can find the tutorial again in Controls. Settings has the language, sound, sensitivity, field of view, resolution and graphics details."), rows: [[r("Parkour Maps"), r("Explore real parkour spots. On the map (M) you can travel to a chosen place.")], ["Mod IO", r("Pick a piece and click the grid. Adjust the height, rotate with R and try Play test. Maps are saved in this browser only.")], [r("Multiplayer"), r("Create a room and share the code, or join with a friend's code. Choose your loadout before the start.")], [r("After elimination"), r("In a duel, while spectating your opponent you can change weapons, return to the lobby or report a problem.")]] }];
function la(i, e) {
  const t = wi[i], o = i === wi.length - 1;
  return e ? `<div class="guideAsk"><h3>${r("Do you really want to skip the tutorial?")}</h3>
 <p>${r("You can play it again at any time from Controls in the main menu.")}</p>
 ${V("keep-guide", r("Continue the tutorial"), "solid")}${V("end-guide", r("Yes, skip it"), "row")}</div>` : `<div class="guideProgress">${wi.map((s, n) => V("guide-" + n, "", n <= i ? "active" : "", s.title)).join("")}</div>
 <div class="guideHero">${ve(t.icon)}<div><small>${r("Tutorial")} &nbsp; / &nbsp; ${r("{step} of {count}", { step: "0" + (i + 1), count: "0" + wi.length })}</small><h3>${t.title}</h3></div></div>
 <div class="guideKeys">${t.rows.map(([s, n]) => `<div><kbd>${s}</kbd><span>${n}</span></div>`).join("")}</div>
 <p>${t.tip}</p><div class="guideButtons">
 ${V("skip-guide", r("Skip tutorial"), "skipGuide")}${i ? V("guide-" + (i - 1), r("Back"), "row") : ""}${V(o ? "end-guide" : "guide-" + (i + 1), (o ? r("To the lobby") : r("Next")) + ve("arrow"), "solid")}</div>`;
}
const Ne = { start: [r("Start"), 7, 7, 2, 5439423], finish: [r("Finish"), 7, 7, 3, 14942016], gate: [r("Checkpoint"), 5, 5, 3, 3794687], pad: [r("Launch pad"), 8, 8, 3, 16756040], deck: [r("Platform"), 5, 5, 2, 7837884], bridge: [r("Bridge"), 3, 10, 3, 10534363], wall: [r("Climb wall"), 7, 1, 6, 16746597], hurdle: [r("Vault rail"), 5, 1, 1, 16435026], steps: [r("Staircase"), 5, 8, 3, 9282047], tower: [r("High-rise"), 8, 8, 9, 12821499], arch: [r("Sky arch"), 8, 4, 6, 15763376], depot: [r("Hangar"), 10, 8, 6, 8837819] }, go = 96;
function di(i) {
  return i.replace(/[^\p{L}\p{M}\p{N} _.-]/gu, "").trim().slice(0, 32) || r("New district");
}
function pi(i) {
  const e = (c, d, p) => Math.max(d, Math.min(p, Math.round(c * 2) / 2)), t = ["start", "finish", "gate", "pad", "arch", "depot"].includes(i.kind), o = i.kind === "pad" ? 8 : t ? 4 : 1, s = e(i.w, o, 18), n = e(i.d, o, 18), a = e(i.x, -Math.floor(31 - s / 2), Math.floor(31 - s / 2)), l = e(i.z, -Math.floor(31 - n / 2), Math.floor(31 - n / 2));
  return { kind: i.kind, x: a, z: l, w: s, d: n, top: e(i.top, i.kind === "arch" || i.kind === "depot" ? 4 : 0.5, 26), turn: Math.round(i.turn) & 3 };
}
function Ve(i, e = 0, t = 0, o = Ne[i][3]) {
  const [, s, n] = Ne[i];
  return pi({ kind: i, x: e, z: t, w: s, d: n, top: o, turn: 0 });
}
function bo(i = "Rooftop Relay", e = !1) {
  return { name: di(i), parts: e ? [Ve("start", 0, 10), Ve("finish", 0, -10)] : [Ve("start", -6, 16), Ve("deck", -6, 9, 2.5), Ve("gate", -6, 2, 4), Ve("pad", -6, -6, 4), Ve("tower", -6, -16, 10), Ve("gate", 4, -16, 10), Ve("bridge", 10, -10, 10), Ve("finish", 10, -1, 10)] };
}
function ca(i) {
  return !!i && typeof i.name == "string" && Array.isArray(i.parts) && i.parts.length <= go && i.parts.every((e) => e && Object.hasOwn(Ne, e.kind) && [e.x, e.z, e.top, e.w, e.d, e.turn].every(Number.isFinite)) && ["start", "finish"].every((e) => i.parts.filter((t) => t.kind === e).length === 1);
}
function zi(i) {
  return [i.find((e) => e.kind === "start"), ...i.filter((e) => e.kind === "gate" || e.kind === "pad"), i.find((e) => e.kind === "finish")];
}
function yo(i) {
  const { x: e, z: t, top: o, w: s, d: n, turn: a, kind: l } = i, c = a % 2 === 1, d = a >= 2 ? -1 : 1, p = c ? n : s, v = c ? s : n;
  function m(b, u, f, w, y, M = -3) {
    return { x: e + d * (c ? -u : b), z: t + d * (c ? b : u), w: c ? w : f, d: c ? f : w, top: y, bottom: M };
  }
  if (l === "steps") return Array.from({ length: 6 }, (b, u) => ({ ...m(0, v * (0.5 - (u + 0.5) / 6), p, v / 6, o - (6 - u - 1) * Math.min(0.5, o / 6)), stair: !0 }));
  if (l === "arch" || l === "depot") {
    const b = [m(0, 0, p, v, o, o - 0.6)];
    for (const u of [-1, 1]) b.push(m(u * (p / 2 - 0.5), 0, 1, v, o - 0.6));
    return l === "depot" && (b.push(m(0, -v / 2 + 0.5, p - 2, 1, o - 0.6)), b.push(m(0, 0, p - 2, v - 2, o - 3.8, o - 4.3))), b;
  }
  return [m(0, 0, p, v, o, l === "bridge" || l === "deck" || l === "hurdle" ? o - (l === "hurdle" ? 1 : 0.6) : -3)];
}
function ha(i) {
  const e = zi(i.parts), t = e.map((a) => yo(a)[0]), o = [...t, ...i.parts.filter((a) => !e.includes(a)).flatMap(yo)], s = e.flatMap((a, l) => a.kind === "pad" ? [l] : []), n = s.map((a) => {
    const l = e[a], c = e[a + 1], d = Math.atan2(c.x - l.x, c.z - l.z), p = Math.sin(d), v = Math.cos(d), m = 2.2 / Math.max(Math.abs(p), Math.abs(v));
    return { x: l.x + m * p, z: l.z + m * v, y: l.top };
  });
  return { name: di(i.name), difficulty: "Local", accent: "#55e9fa", description: "Mod IO", platforms: t, checkpoints: t.slice(1), blocks: o, launches: s, pads: n, bots: [] };
}
function da(i) {
  for (const [e, t] of i.platforms.entries()) if (i.blocks.some((o) => o !== t && o.bottom < t.top + 1.8 && o.top > t.top - 1e-3 && Math.abs(o.x - t.x) < o.w / 2 + 0.32 && Math.abs(o.z - t.z) < o.d / 2 + 0.32)) return r("{piece} is blocked. Move the overlapping piece.", { piece: e === 0 ? r("Start") : e === i.checkpoints.length ? r("Finish") : r("Gate {gate}", { gate: e }) });
  return "";
}
function pa(i, e, t) {
  const o = new h.WebGLRenderer({ antialias: !0 }), s = o.domElement;
  s.setAttribute("aria-label", "3D map editor");
  const n = document.createElement("div");
  n.className = "routeLabels", i.append(s, n);
  const a = new h.PerspectiveCamera(43, 1, 0.1, 240), l = new h.Scene(), c = new h.Group(), d = new h.Group();
  l.background = new h.Color(726561);
  const p = new h.GridHelper(64, 64, 5473187, 2177099), v = new h.GridHelper(64, 16, 5867432, 3231077);
  p.position.y = -0.04;
  const m = new h.DirectionalLight(16776172, 2.1);
  m.position.set(-16, 37, 9), l.add(p, v, c, d, m, new h.HemisphereLight(13692415, 4811418, 2.1));
  const b = new Vn(a, s);
  b.maxPolarAngle = Math.PI * 0.482, b.minDistance = 5, b.maxDistance = 108, b.screenSpacePanning = !1;
  const u = new h.BoxGeometry(), f = new h.EdgesGeometry(u), w = /* @__PURE__ */ new Map(), y = new h.LineBasicMaterial({ color: 14810952 }), M = new h.LineBasicMaterial({ color: 12774655, transparent: !0, opacity: 0.38 }), A = new h.MeshBasicMaterial({ color: 13631266, transparent: !0, opacity: 0.42, depthWrite: !1 }), R = new h.LineDashedMaterial({ color: 9894655, dashSize: 0.66, gapSize: 0.42 });
  let S = [], $, T = [], P, E;
  function z() {
    o.render(l, a), S.forEach((O, he) => {
      const H = new h.Vector3(O.x, O.top + 0.38, O.z).project(a), F = T[he];
      F.hidden = H.z > 1 || H.z < -1, F.style.left = 50 + 50 * H.x + "%", F.style.top = 50 - 50 * H.y + "%";
    });
  }
  function x(O = !1) {
    a.position.set(...O ? [0, 86, 0.01] : [31, 43, 43]), b.target.set(0, 3, 0), b.update();
  }
  x(), b.addEventListener("change", z);
  const g = new ResizeObserver(() => {
    a.aspect = i.clientWidth / Math.max(1, i.clientHeight), a.updateProjectionMatrix(), o.setPixelRatio(Math.min(1.7, devicePixelRatio)), o.setSize(i.clientWidth, i.clientHeight, !1), z();
  });
  g.observe(i);
  function k(O, he, H, F = !1) {
    const I = Ne[he.kind][4];
    w.has(I) || w.set(I, new h.MeshStandardMaterial({ color: I, roughness: 0.72 }));
    for (const G of yo(he)) {
      const Y = new h.Mesh(u, H < 0 ? A : w.get(I));
      if (Y.scale.set(G.w, G.top - G.bottom, G.d), Y.position.set(G.x, (G.top + G.bottom) / 2, G.z), Y.userData.index = H, Y.add(new h.LineSegments(f, F ? y : M)), O.add(Y), F) {
        const ie = new h.Vector3(G.w + 0.08, G.top - G.bottom + 0.08, G.d + 0.08), ge = new h.LineSegments(f, y);
        ge.scale.copy(ie), ge.position.copy(Y.position), O.add(ge);
      }
    }
  }
  function C(O, he, H) {
    P = H, s.style.cursor = P ? "crosshair" : "grab", d.clear(), c.clear(), O.forEach((F, I) => k(c, F, I, I === he)), $?.geometry.dispose(), S = zi(O), $ = new h.Line(new h.BufferGeometry().setFromPoints(S.map((F) => new h.Vector3(F.x, F.top + 0.16, F.z))), R), $.computeLineDistances(), c.add($), T = S.map((F, I) => {
      const G = document.createElement("span");
      return G.textContent = I === 0 ? "START" : I === S.length - 1 ? "FINISH" : String(I) + (F.kind === "pad" ? " ↑" : ""), G.style.setProperty("--pin", "#" + Ne[F.kind][4].toString(16)), G;
    }), n.replaceChildren(...T), z();
  }
  const B = new h.Vector2(), _ = new h.Raycaster(), U = new h.Plane(new h.Vector3(0, 1, 0), 0), re = new h.Vector2();
  function me(O) {
    const he = s.getBoundingClientRect();
    B.set((O.clientX - he.left) / he.width * 2 - 1, 1 - (O.clientY - he.top) / he.height * 2), _.setFromCamera(B, a);
  }
  function Ce(O) {
    if (!P) return;
    me(O);
    const he = _.ray.intersectPlane(U, new h.Vector3());
    d.clear(), E = he && Math.max(Math.abs(he.x), Math.abs(he.z)) <= 32 ? pi({ ...P, x: Math.round(he.x), z: Math.round(he.z) }) : void 0, E && k(d, E, -1, !0), z();
  }
  return s.addEventListener("pointerdown", (O) => re.set(O.clientX, O.clientY)), s.addEventListener("pointermove", (O) => {
    O.buttons || Ce(O);
  }), s.addEventListener("pointerleave", () => {
    d.clear(), z();
  }), s.addEventListener("pointerup", (O) => {
    if (!(O.button !== 0 || Math.hypot(O.clientX - re.x, O.clientY - re.y) > 4)) if (P) Ce(O), E && t(E);
    else {
      me(O);
      const he = _.intersectObjects(c.children, !1).find((H) => H.object instanceof h.Mesh);
      e(he?.object.userData.index ?? -1);
    }
  }), { update: C, reset: x, focus(O) {
    b.target.set(O.x, O.top, O.z), a.position.copy(b.target).add(new h.Vector3(10, 12, 16)), b.update();
  }, dispose() {
    g.disconnect(), b.dispose();
    for (const O of [p, v]) O.geometry.dispose(), O.material.dispose();
    for (const O of [u, f, M, y, A, R, ...w.values()]) O.dispose();
    $?.geometry.dispose(), o.dispose(), o.forceContextLoss(), i.replaceChildren();
  } };
}
function ua() {
  const i = Je("modIO", { active: 0, maps: [] }), e = Array.isArray(i?.maps) ? i.maps.filter(ca).map((t) => ({ name: di(t.name), parts: t.parts.map(pi) })) : [];
  return { maps: e.length ? e : [bo()], active: Number.isInteger(i?.active) && e[i.active] ? i.active : 0 };
}
let ma;
function fa(i, e) {
  const t = ma ??= ua();
  let o = t.maps[t.active];
  const s = document.createElement("div");
  i.append(s), s.className = "builder";
  const n = (g, k, C = "") => `<button data-edit="${g}" title="${C || k}">${k}</button>`, a = Object.keys(Ne).filter((g) => g !== "start" && g !== "finish");
  s.innerHTML = `
 <div class="buildBar"><select aria-label="${r("Local maps")}" id="myMaps"></select>
 ${n("new", "+ " + r("New"))}${n("copy", r("Save copy"))}${n("remove", r("Delete map"))}
 <span id="saveState" role="status"></span>${n("test", "▶ " + r("Play test"))}</div>
 <div class="parts"><small>${r("Library")}</small>
 ${n("select", "↖ " + r("Select"), r("Select an object"))}
 ${a.map((g) => `<button data-edit="part-${g}" style="--tile:#${Ne[g][4].toString(16)}"><i></i>${Ne[g][0]}</button>`).join("")}
 <small>${r("Map name")}</small><input type="text" id="mapName" aria-label="${r("Map name")}" maxlength="32"></div>
 <div class="workbench"><div class="editTools">${n("undo", "↶ " + r("Undo"), "Ctrl + Z")}${n("redo", "↷ " + r("Redo"), "Ctrl + Y")}${n("iso", "3D")}${n("top", r("Top view"))}${n("focus", r("Focus"))}</div>
 <div class="editView"></div><div class="editHint" role="status"></div></div>
 <div class="properties"></div>
 <div class="buildFoot"><b>${r("Local only")}</b> ${r("Drag to orbit · Right drag to pan · Wheel to zoom · R rotate · Del remove · Esc cancel")}</div>`;
  const l = (g) => s.querySelector(g), c = l("#myMaps"), d = l("#mapName"), p = l(".editHint"), v = [], m = [];
  let b = 0, u, f = !1;
  const w = pa(l(".editView"), (g) => {
    b = g, R();
  }, (g) => {
    if (!f && o.parts.length >= go) {
      p.textContent = r("Map full · Remove an object first");
      return;
    }
    M(), f ? o.parts[b] = g : b = o.parts.push(g) - 1, A();
  });
  function y() {
    it("modIO", t);
    const g = JSON.stringify(Je("modIO", null)) === JSON.stringify(t);
    l("#saveState").textContent = g ? "✓ " + r("Saved on this device") : r("Storage unavailable · Session only"), c.replaceChildren(...t.maps.map((k, C) => new Option(k.name, String(C), !1, C === t.active))), d.value = o.name;
  }
  function M() {
    v.push(structuredClone(o.parts)), v.length > 60 && v.shift(), m.length = 0;
  }
  function A() {
    y(), R();
  }
  function R() {
    f = !1, u = void 0, P();
  }
  function S(g) {
    t.active = g, o = t.maps[g], v.length = m.length = b = 0, w.reset(), A();
  }
  function $(g, k) {
    const C = g.pop();
    C && (k.push(o.parts), o.parts = C, b = Math.min(b, C.length - 1), A());
  }
  const T = (g) => g.kind === "start" || g.kind === "finish";
  function P() {
    const g = u ?? o.parts[b], k = zi(o.parts);
    w.update(o.parts, b, u), s.querySelectorAll(".parts button").forEach((B) => B.classList.toggle("picked", B.dataset.edit === (u ? "part-" + u.kind : "select"))), l('[data-edit="undo"]').disabled = !v.length, l('[data-edit="redo"]').disabled = !m.length, l('[data-edit="focus"]').disabled = !g || !!u, p.textContent = u ? f ? r("Click the grid to move {piece} · Esc cancels", { piece: Ne[u.kind][0] }) : r("Click the grid to place {piece} · Esc cancels", { piece: Ne[u.kind][0] }) : r("Select a piece or pick one from the library · 1 m grid");
    const C = g ? `<b>${Ne[g.kind][0]}</b>
  <div class="dimensions">${[["x", "X"], ["z", "Z"], ["w", r("Width")], ["d", r("Depth")], ["top", r("Top (m)")]].map(([B, _]) => u && (B === "x" || B === "z") ? "" : `<label>${_}<input type="number" step=".5" data-val="${B}" value="${g[B]}"></label>`).join("")}</div>
  ${n("rotate", r("Rotate 90°"))}${u ? n("select", r("Cancel")) : n("move", r("Move piece")) + (T(g) ? "" : n("duplicate", r("Duplicate")) + n("delete", r("Remove")))}` : "<p>" + r("Click a block to change its position, size or height.") + "</p>";
    l(".properties").innerHTML = `<small>${r("Properties")}</small>${C}<small>${r("Route")} · ${k.length}</small>
  <div class="gateList">${k.map((B, _) => `<div>${n("pick-" + o.parts.indexOf(B), (T(B) ? "" : _ + " · ") + Ne[B.kind][0])}${_ > 1 && !T(B) ? n("earlier-" + o.parts.indexOf(B), "↑", r("Move earlier in route")) : ""}</div>`).join("")}</div>
  <small>${r("{count} / {max} pieces", { count: o.parts.length, max: go })}</small>`;
  }
  function E(g) {
    const k = u ?? o.parts[b];
    if (g.startsWith("part-")) f = !1, u = Ve(g.slice(5)), P();
    else if (g.startsWith("pick-")) b = +g.slice(5), R(), w.focus(o.parts[b]);
    else if (g.startsWith("earlier-")) {
      const C = o.parts, B = +g.slice(8), _ = zi(C), U = C.indexOf(_[_.indexOf(C[B]) - 1]);
      M(), [C[B], C[U]] = [C[U], C[B]], b = U, A();
    } else if (g === "select") R();
    else if (g === "new" || g === "copy") {
      const C = g === "copy" ? structuredClone(o) : bo(r("District {number}", { number: t.maps.length + 1 }), !0);
      g === "copy" && (C.name = di(r("{name} copy", { name: C.name.slice(0, 26) }))), S(t.maps.push(C) - 1), d.select();
    } else if (g === "remove") {
      if (!confirm(r("Delete “{name}” from this device?", { name: o.name }))) return;
      t.maps.splice(t.active, 1), t.maps.length || t.maps.push(bo()), S(0);
    } else if (g === "undo") $(v, m);
    else if (g === "redo") $(m, v);
    else if (g === "top" || g === "iso") w.reset(g === "top");
    else if (g === "test") {
      const C = ha(o), B = da(C);
      if (B) {
        p.textContent = B;
        return;
      }
      e(C);
    } else if (k) {
      if (g === "focus" && w.focus(k), g === "move" || g === "duplicate") {
        if (g === "duplicate" && T(k)) return;
        f = g === "move", u = { ...k }, P();
      }
      g === "rotate" && z({ ...k, w: k.d, d: k.w, turn: k.turn + 1 }), g === "delete" && !u && !T(k) && (M(), o.parts.splice(b, 1), b = -1, A());
    }
  }
  function z(g) {
    if (u) {
      u = pi(g), P();
      return;
    }
    M(), o.parts[b] = pi(g), A();
  }
  s.addEventListener("click", (g) => {
    const k = g.target.closest("button[data-edit]")?.dataset.edit;
    k && E(k);
  }), s.addEventListener("change", (g) => {
    const k = g.target;
    g.target === c ? S(+c.value) : k === d ? (o.name = di(d.value), y()) : k.dataset.val && Number.isFinite(k.valueAsNumber) && z({ ...u ?? o.parts[b], [k.dataset.val]: k.valueAsNumber });
  });
  const x = (g) => {
    if (g.target instanceof HTMLInputElement) {
      (g.key === "Enter" || g.key === "Escape") && (g.preventDefault(), g.stopPropagation(), g.target.blur());
      return;
    }
    const k = g.ctrlKey ? g.code === "KeyZ" && !g.shiftKey ? "undo" : g.code === "KeyY" || g.code === "KeyZ" ? "redo" : "" : g.key === "Escape" && u ? "select" : g.key === "Delete" ? "delete" : g.code === "KeyR" ? "rotate" : "";
    k && (g.stopPropagation(), g.preventDefault(), g.repeat || E(k));
  };
  return window.addEventListener("keydown", x, !0), y(), P(), () => {
    window.removeEventListener("keydown", x, !0), w.dispose();
  };
}
function va(i, e, t) {
  const o = Math.min((e - i) * 0.32, t * 0.22, 24e-4), s = t * 0.5, n = [[i, -s + o], [i + o, -s], [e - o, -s], [e, -s + o], [e, s - o], [e - o, s], [i + o, s], [i, s - o], [i, -s + o]];
  return new h.LatheGeometry(n.map(([a, l]) => new h.Vector2(a, l)), 56).rotateX(Math.PI / 2);
}
const Hs = new h.ShaderMaterial({ transparent: !0, depthWrite: !1, side: h.DoubleSide, uniforms: { feed: { value: null }, live: { value: !1 } }, vertexShader: `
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
    }` }), ga = new h.CircleGeometry(0.0406, 64);
function ba(i) {
  const e = new h.Mesh(ga, Hs);
  return e.position.set(0, 0.145, i), e.name = "Coated glass", e.renderOrder = 2, e;
}
function ya(i, e) {
  const t = i.getObjectByName("Coated glass");
  t instanceof h.Mesh && (t.material = e);
}
function Us(i) {
  const e = kt(i);
  return new h.Vector3(e ? -0.055 : i === 16 ? -0.114 : i === 17 || i === 19 ? -0.101 : -0.08, e ? 0.022 : 0.046, e ? 0.068 - ke[i].length + 0.018 : -Math.min(0.48, ke[i].length - 0.135));
}
function is(i) {
  const e = new h.ShaderMaterial({ transparent: !0, blending: h.AdditiveBlending, depthWrite: !1, depthTest: !0, side: h.DoubleSide, forceSinglePass: !0, uniforms: { start: { value: new h.Vector3() }, end: { value: new h.Vector3() }, screenSize: { value: new h.Vector2() } }, vertexShader: `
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
    }` }), t = new h.Mesh(new h.PlaneGeometry(1, 1), e);
  return t.frustumCulled = !1, t;
}
class wa {
  model = new h.Group();
  beam = is(!1);
  dot = is(!0);
  start = new h.Vector3();
  end = new h.Vector3();
  constructor() {
    this.model.add(this.beam, this.dot), this.model.visible = !1;
  }
  aim(e, t, o, s, n, a) {
    this.model.visible = !0, t.updateMatrix(), this.start.copy(e).applyMatrix4(t.matrix);
    const l = o.projectionMatrix.elements[5] / s.projectionMatrix.elements[5];
    this.start.x *= l, this.start.y *= l, this.start.multiplyScalar(0.26 / Math.max(0.05, -this.start.z)).applyQuaternion(s.quaternion).add(s.position), this.end.set(0, 0, -Math.max(0.05, n - 0.045)).applyQuaternion(s.quaternion).add(s.position), this.dot.visible = n < 120;
    for (const c of [this.beam, this.dot]) {
      const d = c.material.uniforms;
      d.start.value.copy(this.start), d.end.value.copy(this.end), d.screenSize.value.set(s.aspect * a, a);
    }
  }
}
const os = `// Object-space paint stays attached to the gun as it turns, recoils and is holstered.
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
`, j = 1053723, ce = 2501940, le = 5397344, Zi = 14483348, Pi = new h.TextureLoader().load("/materials.webp");
Pi.wrapS = Pi.wrapT = h.RepeatWrapping, Pi.anisotropy = 8;
const ji = { value: 0 }, Os = ee.map((i, e) => {
  const t = new h.MeshStandardMaterial({ roughness: 0.43, metalness: 0.48, vertexColors: !0 });
  return t.name = "PFWeapon", os.includes("vec3 finishCoat") && (t.onBeforeCompile = (o) => {
    o.uniforms.paintColor = { value: new h.Color(i.paint) }, o.uniforms.detailColor = { value: new h.Color(i.trim) }, o.uniforms.patternId = { value: e === 0 ? 0 : 1 + (e - 1) % 8 }, o.uniforms.seriesId = { value: i.series ?? 0 }, o.uniforms.variant = { value: i.variant ?? 0 }, o.uniforms.coatTime = ji, o.uniforms.grain = { value: Pi }, o.vertexShader = `attribute float substrate; varying float frameFinish; varying vec3 vMetal;
` + o.vertexShader.replace("#include <begin_vertex>", `#include <begin_vertex>
 vMetal=position; frameFinish=substrate;`), o.fragmentShader = `uniform sampler2D grain; varying float frameFinish; varying vec3 vMetal;
` + os + `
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
function Ns(i) {
  const e = i.debug.onShaderError;
  i.debug.onShaderError = (t, o, s, n) => {
    const a = t.getShaderSource(n) ?? "";
    if (a.includes("PFWeapon") || a.includes("vec3 finishCoat")) for (const l of Os) l.onBeforeCompile = h.MeshStandardMaterial.prototype.onBeforeCompile, l.needsUpdate = !0;
    e?.(t, o, s, n);
  };
}
const ka = new h.BoxGeometry();
function vi(i) {
  i.add(new h.HemisphereLight(15069951, 5863320, 1.65));
  const e = new h.DirectionalLight(11001855, 3.8);
  e.position.set(3, 5, 3), i.add(e);
  const t = new h.DirectionalLight(9296639, 5.1), o = new h.DirectionalLight(16750156, 1.9);
  o.position.set(-5, 0.9, 1.2), i.add(o), t.position.set(-5, 3, -4), i.add(t);
}
function xa(i, e, t) {
  const o = [], s = [];
  let n = 0;
  const a = () => {
    n = o.length;
  }, l = () => {
    s.push(...o.splice(n));
  };
  function c(u, f, w, y, M, A = 0, R = 0, S = 0) {
    const $ = u.index ? u.toNonIndexed() : u;
    $.rotateX(A), $.rotateY(R), $.rotateZ(S), $.translate(w, y, M);
    const T = new h.Color(f);
    i.paint && (f === le || f === 8743242 ? T.set(i.trim) : f === ce && T.lerp(new h.Color(i.paint), i.triple ? 0.34 : 0.13));
    const P = f === t || f === ce || f === 3292486 || f === 3422782;
    P && e && f !== t && T.lerp(new h.Color(Et[e].tint), 0.48), $.setAttribute("substrate", new h.BufferAttribute(new Float32Array($.attributes.position.count).fill(P ? e : 0), 1));
    const E = new h.BufferAttribute(new Float32Array($.attributes.position.count * 3), 3);
    for (let z = 0; z < E.count; z++) E.setXYZ(z, T.r, T.g, T.b);
    $.setAttribute("color", E), o.push($);
  }
  function d(u, f, w, y, M, A, R, S = 0, $ = 4e-3, T = 0) {
    const P = $ ? new _t(M, A, R, 1, $) : ka.clone().scale(M, A, R);
    c(P, u, f, w, y, S, 0, T);
  }
  function p(u, f, w, y, M) {
    c(new h.CylinderGeometry(y, y, M, 32), u, 0, f, w, Math.PI / 2);
  }
  function v() {
    const u = new h.Mesh(ht(o), Os[ee.indexOf(i)]);
    if (s.length) {
      const f = new h.Mesh(ht(s), u.material);
      f.name = "magazine", u.add(f);
    }
    return u;
  }
  function m(u, f, w, y = 4e-3) {
    const M = new h.Shape(w.map(([R, S]) => new h.Vector2(-R, S)));
    M.closePath();
    const A = new h.ExtrudeGeometry(M, { depth: f - y * 2, bevelEnabled: !0, bevelSegments: 3, bevelSize: y, bevelThickness: y });
    c(A, u, -f * 0.5 + y, 0, 0, 0, Math.PI / 2);
  }
  function b(u, f, w, y, M, A, R = 16) {
    c(new h.CylinderGeometry(M, M, A, R), u, f, w, y, 0, 0, Math.PI / 2);
  }
  return { box: d, barrel: p, mesh: v, profile: m, stud: b, part: c, begin: a, detach: l };
}
const vt = /* @__PURE__ */ new Map();
function ui(i) {
  const e = wt(i), t = [i.gun, e, i.scope, i.mod ?? 0, i.skin ?? 0, +!!i.laser].join(":"), o = vt.get(t);
  if (o) return o.clone();
  const s = ee[i.skin ?? 0] ?? ee[0], n = i.gun, a = kt(n), l = lt[n] === 1, c = Fi(n), d = lt[n] === 4, p = lt[n] === 5, v = s.paint || (e ? Et[e].tint : [6515052, 4409935, 7761499, 5529690, 6906701, 9149342, 4810864, 7685691, 7754042, 4346469, 7826265, 7640195, 5728084, 9602933, 3622990, 5854064, 5986130, 13752285, 8209968, 3172727][i.gun]), { box: m, barrel: b, mesh: u, profile: f, stud: w, part: y, begin: M, detach: A } = xa(s, e, v), R = a ? 0.069 : d ? 0.098 : 0.085, S = a ? 0.068 : 0.089, $ = S - ke[i.gun].length, T = a ? $ + 0.022 : [0, -0.346, -0.515, -0.545, -0.58, -0.776, -0.419, -0.59, -0.583, -0.49, 0, -0.566, -0.594, 0, -0.369, -0.399, -0.62, -0.803, -0.414, -0.515][n], P = (T + S) / 2;
  f(ce, 0.069, [[0.064, 8e-3], [0.079, -0.027], [0.05, -0.045], [0.066, -0.108], [0.095, -0.205], [0.09, -0.218], [-1e-3, -0.203], [-0.021, -0.085], [-0.035, -0.068], [-0.05, -0.068], [-0.064, -0.025]], 9e-3), f(j, 0.078, [[0.098, -0.203], [0.102, -0.223], [-4e-3, -0.211], [-9e-3, -0.192]]);
  for (let x = 0; x < 15; x++) m(3751490, 0, -0.091 - x * 68e-4, 0.017 + x * 18e-4, 0.072, 2e-3, 0.078, -0.14, 1e-3);
  if (f(ce, 0.031, [[-0.127, 0.01], [-0.118, -0.069], [-0.107, -0.085], [-0.016, -0.083], [-0.022, -0.075], [-0.098, -0.072], [-0.109, -0.065], [-0.107, 0]], 2e-3), f(j, 0.016, [[-0.063, -0.012], [-0.068, -0.046], [-0.081, -0.067], [-0.061, -0.057], [-0.05, -0.03], [-0.051, -0.01]], 2e-3), a) {
    M(), m(2501684, 0, -0.153, 0.033, 0.052, 0.14, 0.068, -0.14, 5e-3), m(j, 0, -0.224, 0.044, 0.074, 0.016, 0.093, -0.1, 3e-3);
    for (let x = 0; x < 5; x++) m(le, -0.026, -0.112 - x * 0.019, 0.017 + x * 26e-4, 3e-3, 6e-3, 0.02, -0.14, 1e-3);
    m(12817750, 0, -0.084, 0.025, 0.023, 0.014, 0.049, 0, 5e-3), A(), f(3422782, 0.073, [[0.052, 8e-3], [0.056, -0.024], [-0.115, -0.026], [-0.132, -0.013], [-0.245, -9e-3], [-0.257, 3e-3], [-0.253, 0.013]], 4e-3), m(j, 0, 0.014, P, R - 2e-3, 0.014, S - T, 0, 5e-3), m(v, 0, 0.047, P, R, 0.057, S - T, 0, 0.011), m(ce, 0, 0.073, P, 0.044, 8e-3, S - T - 8e-3, 0, 3e-3), m(j, 0, 0.048, S + 1e-3, 0.05, 0.05, 9e-3, 0, 7e-3), m(4475212, 0, 0.045, S + 6e-3, 0.037, 0.038, 4e-3, 0, 4e-3), b(j, 0.049, S + 9e-3, 0.01, 4e-3), b(le, 0.049, S + 0.012, 7e-3, 2e-3), b(10113340, 0.049, S + 0.013, 35e-4, 3e-3);
    for (const x of [-1, 1]) {
      const g = x * 0.014;
      y(new h.CylinderGeometry(25e-4, 25e-4, 2e-3, 8), le, g, 0.032, S + 9e-3, Math.PI * 0.5), y(new h.CylinderGeometry(15e-4, 15e-4, 2e-3, 6), j, g, 0.032, S + 0.01, Math.PI * 0.5), m(ce, x * 0.024, 0.047, S + 3e-3, 3e-3, 0.041, 4e-3, 0, 1e-3), m(j, 0.018 * x, 0.079, 0.049, 0.015, 9e-3, 0.021, 0, 1e-3), m(14994569, 0.018 * x, 0.079, 0.06, 8e-3, 3e-3, 1e-3, 0, 0);
    }
    for (let x = 0; x < 5; x++) m(1383201, 0, 0.03 + x * 18e-4, S + 85e-4, 0.017, 7e-4, 1e-3, 0, 0);
    m(1383201, 0, 0.071, -0.069, 0.058, 0.017, 0.089, 0, 4e-3), m(7831169, 0, 0.074, -0.068, 0.053, 0.015, 0.077, 0, 5e-3), m(le, 0, 0.079, -0.033, 0.056, 5e-3, 0.014, 0, 2e-3);
    for (let x = 0; x < 6; x++) m(le, 0, 0.077, -0.143 - x * 0.016, 0.028, 25e-4, 0.01, 0, 1e-3);
    for (const x of [-1, 1]) {
      const g = R * 0.5 * x;
      for (const [k, C] of [[0.055, 10], [-0.182, 7]]) for (let B = 0; B < C; B++) m(1383201, g, 0.046, k - B * 8e-3, 3e-3, 0.042, 4e-3, -0.24, 1e-3), m(9145737, g, 0.046, k - B * 8e-3 + 24e-4, 32e-4, 0.042, 1e-3, -0.24, 0);
      for (let k = 0; k < 6; k++) m(j, g, -4e-3, -0.155 - k * 0.015, 5e-3, 0.017, 6e-3, 0, 1e-3);
      m(ce, g, 0.021, -0.048, 8e-3, 0.012, 0.09, 0, 3e-3), m(j, g, 2e-3, 7e-3, 0.014, 0.017, 0.033, -0.12, 4e-3);
      for (let k = 0; k < 5; k++) m(le, g + x * 7e-3, 3e-3, 0.019 - k * 5e-3, 3e-3, 0.013, 2e-3, -0.12, 1e-3);
      for (const k of [-0.099, -0.036, 0.037]) w(j, g, -5e-3, k, 6e-3, 7e-3), w(le, g + x * 4e-3, -5e-3, k, 37e-4, 2e-3, 6);
      for (let k = 0; k < 2; k++) m(ce, g, 0.048, -0.124 - k * 9e-3, 3e-3, 0.025, 4e-3, -0.45, 1e-3);
    }
    b(j, 0.05, $ + 0.013, 0.023, 0.034), b(le, 0.05, $, 0.018, 9e-3), b(j, 0.05, $ - 6e-3, 0.015, 4e-3), b(j, 0.012, T, 0.015, 0.019);
  } else {
    const x = d ? -0.17 : -0.157;
    if (M(), d) {
      w(4409410, 0, -0.132, x, 0.105, 0.173, 26);
      for (const g of [-1, 1]) for (let k = 0; k < 4; k++) w(k % 2 ? ce : le, (0.087 + k * 2e-3) * g, -0.132, x, 0.1 - k * 0.023, 6e-3, 28);
    } else if (n !== 8 && n !== 18) {
      const g = l ? 0.057 : 0.094, k = c ? 0.137 : l ? 0.275 : 0.218, C = c ? 8e-3 : l ? -0.023 : 0.039;
      f(2238768, 0.057, [[x, -0.02], [x - 5e-3, -k * 0.6], [x - C, -k], [x - g - C, -k + 0.01], [x - g - 6e-3, -k * 0.6], [x - g, -0.012]], 6e-3);
      for (let B = 0; B < 4; B++) m(4409163, 0, -k * 0.54, x - g * 0.13 - B * g * 0.235 - C * 0.38, 0.063, k * 0.66, 6e-3, C / k, 2e-3);
      m(j, 0, -k, x - C - g / 2, 0.067, 0.017, g + 0.012, -0.08, 3e-3);
    }
    A(), f(3292486, R, [[-0.27, 0.018], [-0.254, -0.044], [-0.138, -0.062], [-0.121, -0.028], [0.049, -0.031], [0.082, -6e-3], [0.085, 0.024]], 6e-3), b(ce, 0.04, -0.093, R * 0.52, 0.351), m(v, 0, 0.036, -0.089, R + 3e-3, 0.075, 0.347, 0, 0.014), b(j, 0.039, S + 0.079, 0.034, 0.198), f(ce, 0.073, [[0.113, 0.062], [0.24, 0.062], [0.336, 0.031], [0.336, -0.106], [0.292, -0.107], [0.159, -8e-3], [0.121, -5e-3]], 9e-3), m(j, 0, -0.036, 0.34, 0.084, 0.173, 0.025, 0.046, 6e-3);
    for (let g = 0; g < 10; g++) {
      const k = 0.302 + g * 4e-3;
      m(1514788, 0, 0.038 - g * 2e-3, k, 0.074, 6e-3, 2e-3, 0, 1e-3), m(ce, 0, -0.086 + g * 0.014, 0.352, 0.081, 6e-3, 4e-3, 0, 1e-3);
    }
    for (const g of [-1, 1]) {
      const k = 0.037 * g;
      w(le, k, 0.014, 0.214, 0.011, 8e-3, 12), w(j, k + g * 4e-3, 0.014, 0.214, 6e-3, 2e-3, 6), m(j, k, 6e-3, 0.282, 5e-3, 0.021, 0.064, 0.16, 2e-3);
      for (let C = 0; C < 7; C++) m(7503227, k + g * 3e-3, 0.011 - C * 14e-4, 0.258 + C * 8e-3, 2e-3, 0.013, 2e-3, 0.18, 0);
      m(2435632, g * 0.039, 0.049, 0.202, 5e-3, 0.022, 0.101, 0, 2e-3);
      for (let C = 0; C < 3; C++) m(C === 0 ? 13011526 : 5003100, g * 0.042, 0.049, 0.23 - C * 0.014, 2e-3, 0.016, 6e-3, 0.44, 6e-4);
    }
    m(v, 0, 0.055, 0.207, 0.079, 0.04, 0.176, 0, 0.015), b(4080972, 0.032, (T - 0.233) / 2, R * 0.56, -T - 0.227), b(ce, 0.032, ($ + T) / 2, 0.022, T - $ + 0.04), b(j, 0.032, $ + 0.043, c ? 0.039 : 0.03, c ? 0.18 : 0.091), b(le, 0.032, $ + 0.016, 0.032, 0.014), b(j, 0.032, $ - 5e-3, 0.018, 9e-3);
    for (const g of [-1, 1]) {
      const k = (R * 0.5 + 2e-3) * g;
      for (let C = 0; C < Math.floor((-T - 0.246) / 0.031); C++) {
        const B = T + 0.014 + C * 0.031;
        m(ce, 0, 0.029, B, R + 5e-3, 0.095, 0.03, 0, 0.011), m(j, k, 0.039, B, 0.011, 0.022, 0.023, 0, 4e-3), m(le, k, 7e-3, B, 0.012, 0.024, 0.016, 0, 3e-3);
      }
      m(j, k, 0.046, -0.091, 0.011, 0.033, 0.145, 0, 7e-3), m(6976375, k + g * 6e-3, 0.046, -0.104, 4e-3, 0.024, 0.094, 0, 4e-3);
      for (const C of [-0.22, -0.167, -0.037, 0.044]) w(j, k, 0.016, C, 9e-3, 0.012), w(le, k + g * 6e-3, 0.016, C, 6e-3, 4e-3, 8), w(j, k + g * 9e-3, 0.016, C, 3e-3, 2e-3, 6);
      w(j, k, 0.045, 9e-3, 0.018, 0.019), m(ce, k + g * 0.013, 0.039, -5e-3, 0.014, 0.016, 0.044, 0.4, 3e-3), m(16738601, k + g * 0.016, 0.065, 0.016, 5e-3, 4e-3, 8e-3);
    }
    m(j, 0, 0.078, P, 0.053, 0.018, S - T);
    for (let g = S - 0.012; g > T + 0.01; g -= 0.016) m(4343882, 0, 0.089, g, 0.064, 0.012, 0.011, 0, 2e-3);
    m(ce, 0, 0.066, 0.088, 0.119, 0.018, 0.033, 0, 4e-3);
    for (let g = 0; g < 7; g++) m(j, 0, 0.064, 0.077 + g * 4e-3, 0.123, 0.016, 2e-3, 0, 1e-3);
  }
  if (i.gun === 5) {
    b(le, 0.032, $ + 0.206, 0.042, 0.32), b(j, 0.032, $ + 0.074, 0.063, 0.149);
    for (let x = 0; x < 5; x++) b(6124157, 0.032, $ + 0.02 + x * 0.026, 0.066, 9e-3);
    for (const x of [-1, 1]) m(j, 0.063 * x, -0.021, -0.602, 0.034, 0.045, 0.36, 0.04, 0.01), m(v, 0.064 * x, -0.053, -0.735, 0.044, 0.084, 0.093, 0.12, 0.012), m(14987588, 0.047 * x, 0.054, -0.51, 0.012, 0.026, 0.148);
    m(v, 0, 0.082, 0.208, 0.081, 0.047, 0.155, 0, 0.014), w(le, 0.082, 0.027, -0.036, 0.025, 0.134), w(j, 0.16, 0.027, -0.036, 0.033, 0.047);
  }
  if (i.gun === 6 || i.gun === 7) {
    const x = i.gun === 6;
    b(j, 0.032, $ + 0.054, x ? 0.034 : 0.044, 0.12);
    for (const g of [-1, 1]) {
      m(v, g * 0.046, 0.011, -0.14, 0.017, 0.089, 0.2, 0, 5e-3);
      for (let k = 0; k < 4; k++) m(x ? 8646382 : 16758373, g * 0.056, 0.015, -0.09 - k * 0.028, 5e-3, 0.051, 9e-3, -0.31);
    }
    x || m(j, 0, -0.116, -0.206, 0.087, 0.134, 0.112, 0.12, 0.012);
  }
  if (p) {
    const x = n === 8, g = n === 18, k = $ + 0.037, C = -k - 0.24;
    b(le, 0.032, k + C * 0.5, 0.037, C), b(j, -0.048, k + C * 0.5 + 0.047, 0.032, C - 0.035);
    for (const B of [-1, 1]) if (g && (y(new h.CylinderGeometry(0.036, 0.036, C, 24), le, B * 0.037, 0.035, k + C * 0.5, Math.PI * 0.5), y(new h.CylinderGeometry(0.03, 0.03, 0.044, 24), j, B * 0.037, 0.035, k, Math.PI * 0.5), m(v, B * 0.056, -0.015, -0.293, 0.026, 0.057, 0.243, 0.07)), x || g) {
      m(j, 0.052 * B, 0.027, -0.139, 0.034, 0.104, 0.219, 0, 0.012);
      for (let _ = 0; _ < 4; _++) {
        const U = -0.063 - 0.047 * _;
        y(new h.CylinderGeometry(0.018, 0.018, 0.104, 10), 9973283, 0.073 * B, 0.024, U), y(new h.CylinderGeometry(0.019, 0.019, 0.021, 10), 11635267, 0.073 * B, 0.079, U);
      }
    } else {
      M(), m(5332587, 0.05 * B, -0.104, -0.209, 0.027, 0.175, 0.1, -0.06, 8e-3);
      for (let _ = 0; _ < 3; _++) m(15109170, 0.065 * B, -0.072 - _ * 0.029, -0.204, 7e-3, 0.012, 0.084);
      A();
    }
    if (!g) {
      const B = x ? -0.449 : -0.376;
      m(x ? v : ce, 0, -0.016, B, 0.127, 0.123, 0.251, 0, 0.029);
      for (let _ = 0; _ < 10; _++) m(j, 0, -0.018, B + 0.098 - _ * 0.022, 0.132, 0.124, 8e-3, 0, 4e-3);
      b(j, 0.033, $ + 0.025, 0.046, 0.062), b(725525, 0.033, $ - 0.01, 0.033, 0.013);
    }
  }
  if (n === 10) {
    m(j, 0, -0.224, 0.043, 0.081, 0.099, 0.085, -0.13, 9e-3), m(v, 0, -0.273, 0.048, 0.095, 0.026, 0.107);
    for (let x = 0; x < 4; x++) m(14526791, 0, 0.08, -0.212 - x * 0.022, 0.065, 0.01, 9e-3);
  }
  if (n === 13) {
    b(v, 0.018, -0.073, 0.081, 0.145);
    for (let x = 0; x < 6; x++) {
      const g = x * Math.PI / 3;
      y(new h.CylinderGeometry(0.015, 0.015, 0.129, 12), ce, 0.07 * Math.cos(g), 0.018 + 0.07 * Math.sin(g), -0.068, Math.PI * 0.5);
    }
    m(le, 0, 0.087, -0.257, 0.047, 0.015, 0.307), m(v, 0, -0.015, -0.293, 0.071, 0.047, 0.253, 0, 0.012), m(j, 0, 0.086, 0.049, 0.026, 0.05, 0.037, -0.47);
  }
  if (n === 11 || n === 12) {
    const x = n === 12;
    m(v, 0, 0.092, 0.218, 0.088, 0.05, 0.159, 0.05, 0.015);
    for (const g of [-1, 1]) {
      m(v, g * 0.046, 0.016, -0.398, 0.029, 0.092, 0.259, 0, 0.016);
      for (let k = 0; k < 6; k++) m(j, g * 0.062, 0.033, -0.31 - k * 0.032, 9e-3, 0.025, 0.02, 0.4);
      x && m(j, g * 0.049, -0.051, -0.62, 0.022, 0.035, 0.272, 0.058);
    }
    x ? b(j, 0.032, $ + 0.101, 0.031, 0.18) : m(ce, 0, 0.109, -0.124, 0.043, 0.056, 0.218, 0, 0.012);
  }
  if (n === 14) {
    b(1777700, 0.032, $ + 0.116, 0.046, 0.239);
    for (let x = 0; x < 4; x++) b(le, 0.032, $ + 0.025 + x * 0.01, 0.047, 4e-3);
  }
  if (n === 15) {
    m(2696761, 0, 0.066, -0.237, 0.103, 0.08, 0.28, 0, 0.022), m(j, 0, 0.108, -0.229, 0.063, 0.024, 0.299);
    for (const x of [-1, 1]) {
      for (let g = 0; g < 6; g++) m(11175420, x * 0.054, 0.073, -0.121 - g * 0.037, 9e-3, 0.029, 0.013, 0.21);
      m(v, x * 0.048, -0.037, -0.326, 0.023, 0.163, 0.072, -0.29, 0.018);
    }
  }
  if (n === 16) {
    for (let x = 0; x < 6; x++) {
      const g = Math.PI * x / 3;
      y(new h.CylinderGeometry(0.021, 0.021, 0.41, 14), le, 0.061 * Math.cos(g), 0.031 + 0.061 * Math.sin(g), $ + 0.205, Math.PI * 0.5);
    }
    for (const x of [0.059, 0.158, 0.33]) b(j, 0.032, $ + x, 0.091, 0.042);
    m(v, 0, 0.096, -0.338, 0.137, 0.071, 0.312, 0, 0.016);
  }
  if (n === 17 || n === 19) {
    const x = n === 17;
    for (const g of [-1, 1]) {
      m(v, g * 0.052, 0.05, x ? -0.637 : -0.397, 0.041, 0.107, x ? 0.81 : 0.39, 0, 0.019), m(j, g * 0.073, 0.061, -0.398, 0.012, 0.056, 0.284, 0, 8e-3);
      for (let k = 0; k < 7; k++) m(x ? 13958983 : 6416127, g * 0.081, 0.066, -0.303 - k * 0.031, 7e-3, 0.029, 0.013, 0.27);
      m(j, g * 0.051, 0.022, $ + 0.069, 0.063, 0.153, 0.156, 0, 0.014), m(x ? Zi : 8388607, g * 0.051, 0.022, $ + 0.015, 0.067, 0.145, 0.015);
    }
  }
  if (i.mod === 1) {
    const x = a ? 0.016 : -0.314;
    m(2964285, 0, a ? -0.13 : -0.079, x, 0.082, 0.14, 0.076, 0.12, 0.014);
    for (let g = 0; g < 5; g++) m(le, 0, (a ? -0.1 : -0.058) - 0.016 * g, x, 0.085, 6e-3, 0.079, 0.12);
  }
  if ((n === 8 || n === 18) && i.mod && i.mod >= 2) b(i.mod === 2 ? 11830343 : ce, -0.048, $ + 0.071, 0.036, 0.16);
  else if (i.mod === 2 || i.mod === 3) {
    M();
    const x = a ? -0.222 : d ? -0.22 : c ? -0.137 : l ? -0.265 : -0.216, g = a ? 0.046 : d ? -0.17 : l ? -0.168 : -0.226, k = i.mod === 3 ? 0.091 : 0.028;
    m(j, 0, x - k * 0.35, g, 0.084, k, 0.091, 0, 9e-3), m(i.mod === 2 ? 14195256 : 7374221, 0, x - k * 0.83, g, 0.091, 0.012, 0.1), A();
  }
  if (i.laser) {
    const { x, y: g, z: k } = Us(n);
    m(j, x * 0.5, g, k + 0.064, -x, 0.029, 0.073), m(ce, x, g, k + 0.067, 0.04, 0.039, 0.096, 0, 8e-3);
    for (const [C, B, _, U] of [[0.023, 0.018, 0.032, j], [0.012, 0.019, 6e-3, le], [5e-3, 0.016, 9e-3, j], [0, 0.01, 4e-3, 16722196]]) y(new h.CylinderGeometry(B, B, _, 24), U, x, g, k + C, Math.PI / 2);
    for (const C of [0.041, 0.092]) w(j, x - 0.02, g, k + C, 6e-3, 3e-3, 8);
    m(16722196, x, g + 0.02, k + 0.067, 0.01, 2e-3, 0.025), m(16724770, x, g, k + 0.116, 0.017, 7e-3, 3e-3);
  }
  let E = 0;
  if (i.scope === 1) {
    const x = a ? 0.081 : 0.097;
    m(j, 0, x, T + 0.023, 0.028, 0.012, 0.025, 0, 2e-3), m(ce, 0, x + 0.013, T + 0.023, 0.012, 0.026, 0.015, 0, 3e-3), b(Zi, x + 0.02, T + 0.032, 33e-4, 4e-3), m(ce, 0, x, S - 0.032, 0.065, 0.012, 0.034, 0, 3e-3);
    for (const g of [-1, 1]) {
      m(j, 0.0215 * g, x + 9e-3, S - 0.029, 0.022, 0.025, 0.025, 0, 3e-3);
      for (let k = 0; k < 4; k++) m(ce, 0.0215 * g, x + 2e-3 + k * 5e-3, S - 0.015, 0.02, 15e-4, 2e-3, 0, 0);
      y(new h.CylinderGeometry(31e-4, 31e-4, 3e-3, 16), Zi, 0.018 * g, x + 0.015, S - 0.013, Math.PI / 2);
    }
  } else {
    const x = i.scope === 8 ? 0.35 : i.scope === 5 ? 0.26 : 0.129;
    m(j, 0, 0.097, -0.038, 0.052, 0.04, 0.102);
    const g = (k, C, B, _, U) => y(va(B, _, U), k, 0, 0.145, C);
    g(j, -0.046, 0.031, 0.038, x * 0.78), E = -0.046 + x * 0.43 + 0.038;
    for (const k of [-1, 1]) {
      const C = -0.046 + k * x * 0.43;
      g(ce, C, 0.039, 0.055, 0.064);
      for (let B = 0; B < 7; B++) g(B === 1 ? 11235653 : B === 5 ? le : j, C + 0.014 - B * 6e-3, 0.053, 0.056, 24e-4);
      g(1514273, C + k * 0.033, 0.04, 0.054, 9e-3), g(le, C + k * 0.038, 0.0405, 0.0425, 2e-3);
      for (let B = 0; B < 32; B++) {
        const _ = B * Math.PI / 16;
        m(B % 4 === 0 ? 12762289 : 5594470, Math.sin(_) * 0.047, 0.145 + Math.cos(_) * 0.047, C + k * 0.038, 16e-4, B % 4 === 0 ? 6e-3 : 32e-4, 9e-4, 0, 0, -_), B % 4 === 0 && m(j, Math.sin(_) * 0.055, 0.145 + Math.cos(_) * 0.055, C + 0.02, 9e-3, 2e-3, 0.013, 0, 7e-4, -_);
      }
    }
    for (const k of [-1, 1]) {
      w(ce, k * 0.048, 0.145, -0.035, 0.022, 0.028, 28), w(le, k * 0.064, 0.145, -0.035, 0.019, 5e-3, 28), w(j, k * 0.067, 0.145, -0.035, 0.012, 3e-3, 8);
      for (let C = 0; C < 5; C++) m(C === 2 ? 16625458 : 9213851, k * 0.039, 0.139 + C * 4e-3, -0.012, 3e-3, 15e-4, C === 2 ? 0.012 : 6e-3, 0, 0);
    }
    y(new h.CylinderGeometry(0.024, 0.024, 0.035, 32), ce, 0, 0.195, -0.04);
    for (let k = 0; k < 4; k++) y(new h.CylinderGeometry(0.025, 0.025, 2e-3, 32), le, 0, 0.21 - k * 6e-3, -0.04);
  }
  if (s.paint) for (const x of [-1, 1]) {
    for (let k = 0; k < 3; k++) m(s.trim, (R / 2 + 3e-3) * x, 0.041, -0.06 - 0.025 * k, 7e-3, 0.048, 9e-3, -0.44, 1e-3);
    if (s.series) {
      const k = R * 0.5 + 0.013, C = s.variant ?? 0, B = a ? 0.8 : 1, _ = x * k;
      if (w(j, _, 0.036, -0.018, 0.036, 0.032), w(s.trim, x * (k + 0.017), 0.036, -0.018, 0.029, 8e-3), w(s.paint, x * (k + 0.022), 0.036, -0.018, 0.022, 6e-3), s.series === 1) for (let U = 0; U < 3 + C; U++) {
        const re = (0.07 + 0.036 * Math.sin(Math.PI * (U + 1) / (4 + C)) + 7e-3 * C) * B, me = new h.OctahedronGeometry(1).scale(0.015, re * 0.59, 0.026);
        y(me, U % 2 ? s.paint : s.trim, _ + x * 8e-3, 0.055 + re * 0.22, -0.119 + U * 0.031, 0.45, 0, -x * 0.19);
      }
      else if (s.series === 2) {
        for (let U = 0; U < 4 + C; U++) {
          const re = new h.Shape(), me = B * (0.088 + U * 8e-3);
          re.moveTo(0, 0), re.bezierCurveTo(0.014, 0.028, 0.043, me * 0.7, 0.024, me), re.quadraticCurveTo(-0.022, me * 0.43, 0, 0);
          const Ce = new h.ExtrudeGeometry(re, { depth: 6e-3, bevelEnabled: !1, curveSegments: 7 });
          y(Ce.rotateY(-Math.PI / 2), U % 2 ? s.paint : s.trim, _ + x * 6e-3, 0.04, 0.031 - 0.027 * U, 0.84, 0, -x * 0.3);
        }
        y(new h.IcosahedronGeometry(0.019, 0), s.trim, x * (k + 0.029), 0.036, -0.018);
      } else if (s.series === 3) {
        const U = x * (k + 0.023);
        for (let re = 0; re < 2 + Math.floor(C / 2); re++) {
          const me = B * (0.046 + re * 0.018), Ce = new h.TorusGeometry(me, 39e-4, 6, 40, Math.PI * (1.34 + 0.1 * re));
          y(Ce.rotateZ(0.44 + re * 2.7), s.trim, U, 0.049, -0.018, 0, Math.PI / 2);
          const O = 0.44 + re * 2.7;
          y(new h.OctahedronGeometry(0.011), s.trim, U, 0.049 + Math.sin(O) * me, -0.018 - Math.cos(O) * me);
        }
        y(new h.IcosahedronGeometry(0.021, 1), s.trim, U, 0.036, -0.018);
      } else {
        const U = 3 + (s.series - 4) % 6, re = x * (k + 0.026);
        w(j, re, 0.036, -0.018, 0.021, 4e-3, U);
        for (let me = 0; me < U; me++) {
          const Ce = 2 * Math.PI * me / U + s.series * 0.71;
          m(s.trim, re + x * 25e-4, 0.036 + 0.013 * Math.cos(Ce), -0.018 + 0.013 * Math.sin(Ce), 2e-3, 0.01, 4e-3, Ce + 0.27, 7e-4);
        }
        w(s.trim, re + x * 3e-3, 0.036, -0.018, 5e-3 + 1e-3 * C, 5e-3, U);
      }
      continue;
    }
    if (!s.triple) continue;
    const g = R / 2 + 0.012;
    w(s.trim, x * g, 0.036, -0.036, 0.029, 0.03), w(1526915, x * (g + 0.016), 0.036, -0.036, 0.016, 5e-3);
    for (let k = 0; k < 7; k++) {
      const C = new h.Shape(), B = (0.216 - 0.013 * k) * (a ? 0.82 : 1);
      C.moveTo(0, 0), C.bezierCurveTo(0.039, 0.032, 0.029, B * 0.68, -9e-3, B), C.bezierCurveTo(-0.01, B * 0.63, -0.045, 0.045, 0, 0);
      const _ = new h.ExtrudeGeometry(C, { depth: 4e-3, curveSegments: 9, bevelSegments: 2, bevelThickness: 1e-3, bevelSize: 1e-3 });
      y(_.rotateY(Math.PI * 0.5), k === 0 ? s.trim : k % 2 ? 16383487 : 11919615, x * (g + 3e-3 * k), 0.045, -0.042 + 6e-3 * k, 0.59 + k * 0.142, x * 0.29, -x * 0.148);
    }
  }
  const z = u();
  if (E && z.add(ba(E)), vt.size >= 20) {
    const x = vt.keys().next().value;
    vt.get(x).geometry.dispose();
    const g = vt.get(x).getObjectByName("magazine");
    g instanceof h.Mesh && g.geometry.dispose(), vt.delete(x);
  }
  return vt.set(t, z), z.clone();
}
let ki;
const Rt = /* @__PURE__ */ new Map();
function Ui() {
  return ki || (ki = new h.WebGLRenderer({ antialias: !0, alpha: !0 }), Ns(ki)), ki;
}
function mi(i) {
  const e = JSON.stringify({ ...i, sights: void 0 });
  if (Rt.has(e)) return Rt.get(e);
  const t = Ui();
  t.setSize(840, 360, !1);
  const o = new h.Scene();
  vi(o);
  const s = ui(i);
  s.rotation.set(0.04, 1.28, -0.05);
  const n = new h.Box3().setFromObject(s);
  s.position.sub(n.getCenter(new h.Vector3()));
  const a = n.getSize(new h.Vector3()), l = Math.max(a.x * 1.08, a.y * 2.45), c = new h.OrthographicCamera(-l / 2, l / 2, l * 3 / 14, -l * 3 / 14, 0.01, 10);
  c.position.z = 3, o.add(s), t.render(o, c);
  const d = t.domElement.toDataURL();
  return Rt.size >= 60 && Rt.delete(Rt.keys().next().value), Rt.set(e, d), d;
}
function Ma(i, e) {
  const t = document.createElement("dialog");
  t.className = "turntable";
  const o = ee[e.skin ?? 0], s = ke[e.gun].name;
  t.setAttribute("aria-label", r("Inspect {name}", { name: s })), t.innerHTML = `<header><div><small>${o.paint ? o.name + " &nbsp; / &nbsp; " : ""}${Et[wt(e)].name} &nbsp; / &nbsp; ${e.scope}×</small><h2>${s}</h2></div><button class="row" aria-label="${r("Close inspection")}">${r("Close")}</button></header>
   <div class="spin"></div>
   <footer><span>${r("Drag to rotate")}</span><label>${r("Zoom")} <input type="range" min="70" max="275" value="100" step="1"></label><button class="row">${r("Reset")}</button></footer>`, i.append(t), t.showModal();
  const n = Ui(), a = n.domElement, l = t.querySelector(".spin"), c = t.querySelector("input"), [d, p] = t.querySelectorAll("button"), v = new h.Scene(), m = new h.PerspectiveCamera(26, 1, 0.01, 20);
  vi(v);
  const b = new h.DirectionalLight(16773335, 2.45);
  b.position.set(-1, 1.8, 3.9), v.add(b);
  const u = ui(e), f = new h.Group(), w = new h.Box3().setFromObject(u);
  u.position.sub(w.getCenter(new h.Vector3()));
  const y = w.getSize(new h.Vector3());
  f.add(u), v.add(f), l.append(a);
  let M = 1.19, A = 0.12, R = 0, S = 0, $ = 0;
  a.onpointerdown = (P) => {
    R = P.clientX, S = P.clientY, a.setPointerCapture(P.pointerId);
  }, a.onpointermove = (P) => {
    a.hasPointerCapture(P.pointerId) && (M += (P.clientX - R) * 9e-3, A = h.MathUtils.clamp(A + (P.clientY - S) * 8e-3, -1.56, 1.56), R = P.clientX, S = P.clientY);
  }, a.onwheel = (P) => {
    P.preventDefault(), c.value = String(Number(c.value) * Math.exp(-P.deltaY * 19e-4));
  }, p.onclick = () => {
    M = 1.19, A = 0.12, c.value = "100";
  }, d.onclick = () => t.close(), t.onclose = () => t.remove();
  const T = (P) => {
    if (!i.isConnected || !t.open || a.parentNode !== l) {
      a.parentNode === l && (a.onpointerdown = a.onpointermove = a.onwheel = null);
      return;
    }
    if (requestAnimationFrame(T), P - $ < 15) return;
    $ = P;
    const E = l.clientWidth, z = l.clientHeight;
    if (!E || !z) return;
    const x = Math.min(2, 2560 / Math.max(E, z));
    (a.width !== Math.floor(E * x) || a.height !== Math.floor(z * x)) && n.setSize(E * x, z * x, !1), m.aspect = E / z, m.zoom = Number(c.value) * 0.01, m.position.z = Math.max(y.z / m.aspect, y.y + 0.08, y.z * 0.43) * 2.65, m.updateProjectionMatrix(), f.rotation.set(A, M, -0.035, "ZXY"), b.position.x = 2.2 * Math.sin(P * 83e-5), ji.value = P * 1e-3, n.render(v, m);
  };
  requestAnimationFrame(T);
}
const Sa = new h.PlaneGeometry(2, 2);
function wo(i = !1) {
  const e = new h.ShaderMaterial({ transparent: !0, blending: h.AdditiveBlending, depthWrite: !1, uniforms: { phase: { value: 0 }, seed: { value: 0 }, impact: { value: i } }, vertexShader: `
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
    }` }), t = new h.Mesh(Sa, e);
  return t.visible = !1, t.scale.setScalar(i ? 0.34 : 0.24), t;
}
function ss(i, e, t, o) {
  i.material.uniforms.phase.value = h.MathUtils.clamp((1 - e) / (1 - o), 0, 1), i.material.uniforms.seed.value = t * 2.39996;
}
const N = 1053723, pe = 2172722, ne = 3686220, ze = 7568775, be = 14738915, Z = 12974860, Le = 2697771, jo = 7430998, _e = 987928, ns = /* @__PURE__ */ new Map();
function Vs(i) {
  const e = ns.get(i);
  if (e) return e;
  const t = tt[i] ?? tt[0], o = new h.MeshStandardMaterial({ vertexColors: !0, roughness: 0.74, metalness: 0.06, side: h.DoubleSide });
  return o.userData.textile = !0, o.onBeforeCompile = (s) => {
    s.uniforms.clothTint = { value: new h.Color(t.cloth) }, s.uniforms.plateTint = { value: new h.Color(t.plate) }, s.uniforms.safetyTint = { value: new h.Color(t.tape) }, s.uniforms.lensTint = { value: new h.Color(t.visor) }, s.uniforms.suitStyle = { value: i % 4 }, s.vertexShader = `attribute float panelType; varying float zone; varying vec3 vFabric;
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
  }, ns.set(i, o), o;
}
function Gt(i, e) {
  const t = Vs(e);
  i.traverse((o) => {
    o instanceof h.Mesh && o.material?.userData?.textile && (o.material = t);
  });
}
class Ca {
  parts = [];
  add(e, t) {
    const o = e.index ? e.toNonIndexed() : e;
    o.deleteAttribute("uv");
    const s = new h.Color(t), n = new h.BufferAttribute(new Float32Array(o.attributes.position.count * 3), 3);
    for (let l = 0; l < n.count; l++) n.setXYZ(l, s.r, s.g, s.b);
    o.setAttribute("color", n);
    const a = t === pe ? 1 : t === be ? 2 : t === Z ? 3 : t === ze ? 4 : t === 16711538 ? 5 : t === Le ? 6 : t === jo ? 7 : t === _e ? 8 : 0;
    o.setAttribute("panelType", new h.BufferAttribute(new Float32Array(n.count).fill(a), 1)), this.parts.push(o);
  }
  shell(e, t, o = 0, s = 20) {
    const n = [], a = [];
    for (let d = 0; d < t.length; d++) {
      const [p, v, m, b = 0, u = 0] = t[d];
      for (let f = 0; f < s; f++) {
        const w = f / s * Math.PI * 2, y = o * (Math.sin(w * 5 + d * 0.8) + 0.6 * Math.cos(w * 8 - d * 1.14));
        if (n.push(u + Math.sin(w) * v * (1 + y), p + y * 0.068, b - Math.cos(w) * m * (1 + y)), d === 0) continue;
        const M = (d - 1) * s + f, A = (d - 1) * s + (f + 1) % s;
        a.push(M, M + s, A, A, M + s, A + s);
      }
    }
    const l = (t.length - 1) * s;
    for (let d = 1; d < s - 1; d++) a.push(0, d, d + 1, l, l + d + 1, l + d);
    const c = new h.BufferGeometry();
    c.setAttribute("position", new h.Float32BufferAttribute(n, 3)), c.setIndex(a), c.computeVertexNormals(), this.add(c, e);
  }
  pad(e, t, o, s = [0, 0, 0], n = 6e-3) {
    const a = new _t(...o, 1, n);
    a.rotateX(s[0]), a.rotateY(s[1]), a.rotateZ(s[2]), this.add(a.translate(...t), e);
  }
  patch(e, t, o, s = 9e-3) {
    const n = new h.Shape(t.map(([l, c]) => new h.Vector2(l, c)));
    n.closePath();
    const a = new h.ExtrudeGeometry(n, { depth: s, bevelSegments: 1, bevelSize: 15e-4, bevelThickness: 15e-4 });
    this.add(a.translate(0, 0, o), e);
  }
  visor() {
    const e = (s, n) => {
      const a = Math.abs(s), l = -0.048 + 0.036 * a + 0.021 * Math.exp(-s * s * 54);
      return [0.116 * s, l + (0.032 + 0.013 * a - l) * n, -0.204 + 0.051 * s * s + 8e-3 * (2 * n - 1) ** 2];
    }, t = new h.PlaneGeometry(1, 1, 44, 10), o = t.attributes.position;
    for (let s = 0; s < o.count; s++) o.setXYZ(s, ...e(-2 * o.getX(s), o.getY(s) + 0.5));
    t.computeVertexNormals(), this.add(t, 16711538);
    for (const s of [0, 1]) {
      const n = Array.from({ length: 25 }, (a, l) => e(l / 12 - 1, s));
      this.piping(N, n, 6e-3), this.piping(ne, n.map(([a, l, c]) => [a, l - 2e-3, c - 5e-3]), 15e-4);
    }
  }
  oval(e, t, o, s = 0) {
    this.add(new h.SphereGeometry(1, 14, 10).scale(...o).rotateX(s).translate(...t), e);
  }
  piping(e, t, o = 3e-3) {
    const s = new h.CatmullRomCurve3(t.map((n) => new h.Vector3(...n)));
    this.add(new h.TubeGeometry(s, t.length * 3, o, 7, !1), e), this.oval(e, t.at(-1), [o, o, o]);
  }
  stitch(e, t, o = 72e-5, s = 58e-4) {
    const n = new h.CatmullRomCurve3(t.map((l) => new h.Vector3(...l))), a = Math.max(1, Math.floor(n.getLength() / s));
    for (let l = 0; l < a; l++) {
      const c = n.getPointAt(l / a), d = n.getPointAt((l + 0.61) / a), p = new h.CylinderGeometry(o, o, c.distanceTo(d), 5, 1, !0), v = new h.Quaternion().setFromUnitVectors(new h.Vector3(0, 1, 0), d.clone().sub(c).normalize()), m = c.lerp(d, 0.5);
      this.add(p.applyQuaternion(v).translate(m.x, m.y, m.z), e);
    }
  }
  sheet(e, t, o, s) {
    const n = new h.PlaneGeometry(1, 1, t, o), a = n.attributes.position;
    for (let l = 0; l < a.count; l++) a.setXYZ(l, ...s(a.getX(l) + 0.5, a.getY(l) + 0.5));
    n.computeVertexNormals(), this.add(n, e);
  }
  digit(e, t, o) {
    const s = new h.CatmullRomCurve3(t.map((u) => new h.Vector3(...u))), n = [[0, 0.94], [0.13, 1.08], [0.217, 1.025], [0.25, 1.04], [0.283, 0.99], [0.32, 0.93], [0.36, 1.01], [0.43, 1.04], [0.56, 0.915], [0.58, 0.86], [0.601, 0.82], [0.627, 0.86], [0.64, 0.91], [0.71, 0.92], [0.775, 0.88], [0.802, 0.78], [0.83, 0.79], [0.88, 0.8], [0.93, 0.755], [0.972, 0.59], [0.992, 0.35], [1, 0.035]], a = 18, l = [], c = [], d = new h.Vector3(), p = new h.Vector3(), v = new h.Vector3(), m = new h.Vector3();
    for (const [u, [f, w]] of n.entries()) {
      const y = s.getPointAt(f);
      s.getTangentAt(f, p), u || d.set(0, 0, 1), Math.abs(d.dot(p)) > 0.97 && d.set(1, 0, 0), v.crossVectors(p, d).normalize(), d.crossVectors(v, p).normalize();
      for (let M = 0; M < a; M++) {
        const A = M * 2 * Math.PI / a, R = (P) => Math.sign(P) * Math.pow(Math.abs(P), 0.64 + f * 0.14), S = 1 - 0.18 * Math.max(0, Math.sin(A)) * (1 - f);
        if (m.copy(y).addScaledVector(d, R(Math.cos(A)) * o * w).addScaledVector(v, R(Math.sin(A)) * o * w * S), l.push(m.x, m.y, m.z), !u) continue;
        const $ = (u - 1) * a + M, T = (u - 1) * a + (M + 1) % a;
        c.push($, T, $ + a, T, T + a, $ + a);
      }
    }
    const b = new h.BufferGeometry();
    b.setAttribute("position", new h.Float32BufferAttribute(l, 3)), b.setIndex(c), b.computeVertexNormals(), this.add(b, e);
  }
  mesh() {
    return new h.Mesh(ht(this.parts), Vs(0));
  }
}
const as = /* @__PURE__ */ new Map();
function Ge(i, e) {
  let t = as.get(i);
  if (!t) {
    const o = new Ca();
    e(o), t = o.mesh(), as.set(i, t);
  }
  return t.clone();
}
const $a = () => Ge("hood", (i) => {
  i.shell(N, [[-0.128, 0.134, 0.123, 0.032], [-0.07, 0.154, 0.147, 0.037], [0.012, 0.15, 0.164, 0.024], [0.09, 0.143, 0.163, 0.012], [0.153, 0.11, 0.128, 0.03], [0.197, 0.052, 0.085, 0.044], [0.21, 0.012, 0.02, 0.055]], 0.036, 28), i.shell(pe, [[0.04, 0.148, 0.176, 9e-3], [0.092, 0.147, 0.17, 0.011], [0.165, 0.096, 0.141, 0.04], [0.202, 0.045, 0.089, 0.059], [0.211, 8e-3, 0.023, 0.064]], 0.018, 26), i.piping(ne, [[0, 0.047, -0.169], [0, 0.154, -0.109], [0, 0.207, 0.04], [0, 0.16, 0.164], [0, 0.016, 0.195]], 25e-4), i.patch(ne, [[-0.099, 0.02], [0.099, 0.02], [0.079, -0.077], [0.034, -0.123], [-0.031, -0.123], [-0.082, -0.081]], -0.15, 0.098), i.patch(N, [[-0.124, 0.05], [0, 0.09], [0.124, 0.05], [0.092, -0.041], [0.03, -0.076], [-0.03, -0.076], [-0.092, -0.041]], -0.164, 0.07), i.patch(1384230, [[-0.091, -0.031], [0, -0.061], [0.091, -0.031], [0.044, -0.111], [0, -0.135], [-0.044, -0.111]], -0.168, 0.044), i.visor(), i.shell(N, [[0.048, 0.144, 0.186, 1e-3], [0.062, 0.148, 0.194, 3e-3], [0.094, 0.139, 0.174, 8e-3], [0.139, 0.116, 0.14, 0.012]], 0.019, 36), i.patch(N, [[-0.038, -0.049], [0, -0.021], [0.038, -0.049], [0.04, -0.083], [0.023, -0.122], [-0.023, -0.122], [-0.04, -0.083]], -0.192, 0.051), i.patch(ne, [[-0.031, -0.052], [0, -0.03], [0.031, -0.052], [0.023, -0.076], [-0.023, -0.076]], -0.197, 0.01);
  for (let e = 0; e < 5; e++) i.pad(e === 4 ? ze : ne, [0, -0.079 - e * 8e-3, -0.194], [0.051 - e * 4e-3, 35e-4, 4e-3]);
  for (const e of [-1, 1]) {
    i.piping(ne, [[0, 0.054, -0.193], [0.076 * e, 0.058, -0.162], [0.128 * e, 0.05, -0.101], [0.143 * e, 0.014, -0.055]], 3e-3), i.piping(pe, [[0.093 * e, 0.14, -0.066], [0.136 * e, 0.101, -0.071], [0.159 * e, 0.026, -0.058], [0.164 * e, -0.086, -0.072]], 0.012), i.pad(N, [e * 0.071, -0.077, -0.161], [0.066, 0.072, 0.052], [0.14, -e * 0.38, -e * 0.32], 0.016), i.oval(ne, [e * 0.075, -0.077, -0.182], [0.036, 0.035, 0.015]), i.oval(N, [e * 0.075, -0.077, -0.187], [0.03, 0.03, 0.014]);
    for (let t = -3; t <= 3; t++) i.pad(t === 0 ? ze : pe, [e * 0.075, -0.077 + t * 6e-3, -0.201 + 8e-4 * t * t], [0.048 - t * t * 2e-3, 28e-4, 3e-3], [0, 0, 0.24 * e]);
    i.pad(Z, [e * 0.105, -0.039, -0.159], [5e-3, 0.014, 6e-3]), i.patch(pe, [[e * 0.15, 0.039], [e * 0.1, 0.024], [e * 0.095, -0.047], [e * 0.055, -0.121], [e * 0.162, -0.123]], -0.141, 0.105), i.piping(Z, [[e * 0.118, 0.028, -0.153], [e * 0.104, -0.041, -0.152], [e * 0.068, -0.114, -0.142]], 6e-3), i.piping(ne, [[e * 0.08, -0.041, -0.171], [e * 0.044, -0.064, -0.174], [0, -0.126, -0.174]], 4e-3);
    for (let t = 0; t < 3; t++) i.pad(N, [e * (0.046 - t * 5e-3), -0.079 - t * 9e-3, -0.172], [0.021, 4e-3, 4e-3], [0, 0, e * 0.55]);
    i.pad(ne, [0.146 * e, 2e-3, -0.018], [0.027, 0.1, 0.079], [0.26, 0, 0], 0.01);
    for (let t = 0; t < 4; t++) i.pad(ze, [0.161 * e, 0.024 - t * 0.013, -0.012], [4e-3, 3e-3, 0.041], [0.26, 0, 0]);
    i.oval(N, [e * 0.139, -6e-3, 0], [0.021, 0.058, 0.043]);
  }
}), Ta = () => Ge("jacket", (i) => {
  i.shell(pe, [[-0.09, 0.194, 0.145], [0.01, 0.169, 0.13], [0.052, 0.179, 0.147], [0.091, 0.161, 0.132], [0.19, 0.197, 0.133], [0.27, 0.23, 0.155], [0.33, 0.242, 0.145], [0.377, 0.204, 0.123], [0.42, 0.104, 0.108]], 0.045), i.shell(N, [[0.18, 0.199, 0.151], [0.283, 0.242, 0.169], [0.31, 0.237, 0.17], [0.36, 0.196, 0.137]], 0.02), i.shell(Z, [[0.36, 0.118, 0.128], [0.423, 0.159, 0.154], [0.471, 0.164, 0.169]], 0.058), i.shell(N, [[0.337, 0.157, 0.15], [0.385, 0.185, 0.164], [0.415, 0.178, 0.182], [0.443, 0.188, 0.181]], 0.047), i.shell(pe, [[0.425, 0.149, 0.153], [0.454, 0.176, 0.162], [0.478, 0.161, 0.148], [0.49, 0.129, 0.124]], 0.047, 34);
  for (const e of [-1, 1]) {
    i.pad(N, [e * 0.065, 0.158, -0.16], [0.114, 0.119, 0.052], [0.05, 0, e * 0.08], 0.012);
    for (let t = 0; t < 4; t++) i.pad(pe, [e * 0.065, 0.124 + t * 0.023, -0.189], [0.106, 0.015, 8e-3], [0, 0, e * 0.08]), i.pad(ne, [e * 0.062, 0.124 + t * 0.023, -0.194], [3e-3, 0.014, 3e-3]);
    i.pad(ze, [e * 0.137, 0.195, -0.187], [0.037, 0.033, 0.01], [0, 0, -e * 0.19]), i.pad(N, [e * 0.137, 0.195, -0.193], [0.026, 0.018, 6e-3], [0, 0, -e * 0.19]);
    for (let t = 0; t < 7; t++) i.pad(ne, [e * (0.155 + 3e-3 * t), 0.304 + 0.012 * t, -0.167], [0.027, 2e-3, 3e-3], [0, 0, -e * 0.19]);
  }
  i.shell(N, [[-0.04, 0.206, 0.153], [0.017, 0.205, 0.157]]), i.pad(ze, [0, -0.011, -0.157], [0.083, 0.049, 0.015]), i.pad(N, [0, -0.011, -0.166], [0.065, 0.033, 0.011]), i.pad(Z, [0, -0.011, -0.173], [0.038, 6e-3, 3e-3]), i.pad(ne, [0, 0.212, -0.159], [9e-3, 0.357, 0.01]);
  for (const e of [-1, 1]) {
    i.patch(be, [[e * 0.061, 0.349], [e * 0.132, 0.392], [e * 0.244, 0.35], [e * 0.194, 0.276], [e * 0.137, 0.266]], -0.152, 0.064), i.pad(N, [e * 0.147, 0.226, -0.151], [0.049, 0.366, 0.022], [0, 0, -e * 0.19]), i.pad(ze, [e * 0.153, 0.261, -0.166], [0.054, 0.064, 0.014], [0, 0, -e * 0.19]), i.pad(N, [e * 0.153, 0.261, -0.176], [0.037, 0.044, 9e-3], [0, 0, -e * 0.19]), i.pad(Z, [e * 0.146, 0.19, -0.17], [0.029, 0.056, 0.012], [0, 0, -e * 0.19]), i.piping(N, [[e * 0.124, 0.382, -0.127], [e * 0.179, 0.411, -0.03], [e * 0.169, 0.328, 0.13], [e * 0.115, 0.117, 0.105]], 0.024), i.piping(N, [[e * 0.072, 0.398, -0.164], [e * 0.061, 0.315, -0.195], [e * 0.079, 0.217, -0.182]], 5e-3), i.pad(ze, [e * 0.079, 0.215, -0.183], [8e-3, 0.037, 8e-3]);
    for (let t = 0; t < 2; t++) i.pad(N, [e * (0.082 + t * 0.072), 0.031, -0.146 + t * 0.033], [0.066, 0.118, 0.062], [0, -e * 0.25, 0], 0.014), i.pad(ne, [e * (0.082 + t * 0.072), 0.071, -0.175 + t * 0.033], [0.06, 0.044, 0.024], [0, -e * 0.25, 0]);
    i.pad(be, [e * 0.049, 0.28, -0.176], [0.016, 0.057, 6e-3], [0, 0, -0.55]);
  }
});
function Ea(i) {
  return Ge("thigh" + i, (e) => {
    e.shell(pe, [[-0.44, 0.079, 0.084], [-0.373, 0.088, 0.09], [-0.347, 0.102, 0.107], [-0.31, 0.091, 0.106], [-0.205, 0.108, 0.122], [-0.115, 0.115, 0.126], [-0.065, 0.106, 0.114], [2e-3, 0.097, 0.096], [0.068, 0.068, 0.068]], 0.043), e.shell(N, [[-0.19, 0.115, 0.129], [-0.155, 0.117, 0.132]]), e.pad(ne, [i * 0.096, -0.219, 0], [0.056, 0.184, 0.16], [0.09, 0, i * 0.042], 0.019), e.pad(N, [i * 0.126, -0.169, -5e-3], [0.016, 0.061, 0.159], [0.09, 0, 0]), e.pad(Z, [i * 0.137, -0.15, -0.025], [4e-3, 0.012, 0.077], [0.09, 0, 0]), e.pad(N, [i * 0.065, -0.25, -0.094], [0.04, 0.188, 0.029], [0.03, 0, i * -0.093]), e.pad(ze, [i * 0.063, -0.264, -0.111], [0.039, 0.044, 8e-3]), e.pad(N, [i * 0.063, -0.264, -0.118], [0.023, 0.024, 4e-3]), e.piping(ne, [[i * 0.044, -0.06, -0.095], [i * 0.012, -0.208, -0.124], [-i * 0.046, -0.359, -0.087]], 3e-3), e.shell(N, [[-0.381, 0.095, 0.105], [-0.354, 0.106, 0.113]]);
  });
}
function Pa(i) {
  return Ge("shin" + i, (e) => {
    e.shell(pe, [[-0.39, 0.06, 0.073], [-0.32, 0.074, 0.073], [-0.296, 0.07, 0.07], [-0.234, 0.079, 0.084, 0.013], [-0.146, 0.089, 0.092, 0.013], [-0.066, 0.078, 0.079], [0, 0.081, 0.083], [0.047, 0.07, 0.078]], 0.05), e.oval(N, [0, 0, -0.052], [0.092, 0.108, 0.064]), e.patch(ne, [[-0.079, 0.054], [-0.052, 0.093], [0.054, 0.093], [0.079, 0.054], [0.068, -0.053], [0.035, -0.086], [-0.035, -0.086], [-0.068, -0.053]], -0.116, 0.044), e.patch(1382688, [[-0.058, 0.048], [0, 0.068], [0.059, 0.048], [0.047, -0.043], [0, -0.066], [-0.047, -0.043]], -0.12), e.pad(Z, [0, 0.029, -0.124], [0.062, 9e-3, 5e-3]), e.shell(N, [[-0.174, 0.09, 0.097, 0.014], [-0.14, 0.093, 0.099, 0.013]]), e.shell(Z, [[-0.263, 0.08, 0.087, 9e-3], [-0.219, 0.085, 0.091, 0.01]], 0.018), e.pad(N, [i * 0.055, -0.246, -0.059], [0.039, 0.108, 0.018], [0, -i * 0.5, 0]), e.shell(N, [[-0.381, 0.075, 0.078], [-0.316, 0.079, 0.083]]);
  });
}
function La(i) {
  return Ge("shoe" + i, (e) => {
    e.shell(N, [[-0.083, 0.074, 0.153, -0.069], [-0.055, 0.081, 0.164, -0.065], [-0.04, 0.08, 0.16, -0.065]]), e.shell(be, [[-0.069, 0.082, 0.162, -0.065], [-0.039, 0.084, 0.166, -0.065], [-0.018, 0.079, 0.154, -0.061]]), e.shell(pe, [[-0.022, 0.08, 0.16, -0.061], [6e-3, 0.077, 0.155, -0.061], [0.036, 0.075, 0.128, -0.046], [0.059, 0.071, 0.089, -7e-3], [0.095, 0.075, 0.074, 3e-3]], 0.025), e.pad(N, [0, 9e-3, -0.178], [0.127, 0.05, 0.083], [0.28, 0, 0], 0.023);
    for (let t = 0; t < 5; t++) {
      const o = -0.139 + t * 0.022, s = 0.041 + t * 8e-3;
      e.piping(t === 4 ? Z : be, [[-0.045, s - 0.012, o], [0, s, o + 4e-3], [0.045, s - 0.012, o + 0.013]], 4e-3);
    }
    for (const t of [-1, 1]) e.pad(be, [t * 0.066, 0.017, -0.057], [0.02, 0.051, 0.098], [-0.49, 0, 0]), e.pad(Z, [t * 0.079, 0.016, -0.05], [9e-3, 0.019, 0.084], [-0.49, 0, 0]);
    e.pad(Z, [0, 0.071, 0.069], [0.04, 0.068, 0.012]);
  });
}
class Ws {
  model = new h.Group();
  joints = [-1, 1].map((e) => {
    const t = new h.Group(), o = new h.Group(), s = new h.Group();
    return t.add(Ea(e), o), o.position.y = -0.428, o.add(Pa(e), s), s.position.y = -0.397, s.add(La(e)), { hip: t, knee: o, ankle: s, side: e };
  });
  firstPerson;
  constructor(e = !1) {
    this.firstPerson = e, e ? this.model.add(Ge("waist", (t) => {
      t.shell(N, [[-0.128, 0.175, 0.094], [-0.029, 0.222, 0.153], [0.09, 0.205, 0.148], [0.227, 0.202, 0.152], [0.379, 0.19, 0.156]], 0.036), t.shell(ne, [[0.049, 0.221, 0.16], [0.098, 0.213, 0.163]]), t.pad(N, [0, 0.07, -0.16], [0.133, 0.075, 0.037]), t.pad(ze, [0, 0.074, -0.183], [0.081, 0.036, 0.014]);
    })) : this.model.add(Ge("hips", (t) => {
      t.shell(N, [[-0.139, 0.12, 0.099], [-0.094, 0.193, 0.139], [0.011, 0.199, 0.143], [0.083, 0.167, 0.128]], 0.025), t.shell(ne, [[0.019, 0.201, 0.154], [0.051, 0.201, 0.156]]);
    }));
    for (const { hip: t } of this.joints) this.model.add(t);
  }
  pose(e, t, o, s = 0, n = 0, a = 0) {
    const l = this.firstPerson ? 0 : Math.max(0, 1 - t - o - s - a);
    this.model.position.y = 0.902 - 0.031 * l - 0.019 * t * Math.abs(Math.cos(e));
    for (const { hip: c, knee: d, ankle: p, side: v } of this.joints) {
      const m = v * Math.sin(e), b = Math.max(0, v * Math.cos(e)), u = 0.14 + l * (0.31 - v * 0.08) + b * 0.99 * t + o * (v < 0 ? 1.12 : 0.59) + s * 0.77 + a * 2.15, f = (this.firstPerson ? 0.37 : 0.07) + v * 0.095 + l * (0.16 - v * 0.32) + t * (m * 0.61 + b * 0.31) + o * (v < 0 ? 1.03 : 0.31) + s * (0.72 + m * 0.42) + a * 1.14;
      c.position.set(v * (this.firstPerson ? 0.135 : 0.106), 0, 0), c.rotation.set(f, v * -0.09, v * (0.063 + 0.054 * l) + n * m * 0.31), d.rotation.x = -u, p.rotation.x = u - f - o * 0.24 - b * t * 0.41, p.rotation.y = -v * 0.055;
    }
  }
}
const yt = 12946242, Aa = 1905963, rs = 16711538;
function Ie(i, e, t, o, s, n = 0.021) {
  i.patch(t, o.map(([a, l]) => [e * a, l]), s, n);
}
function gt(i, e, t, o, s, n, a) {
  const l = (c, d) => {
    const p = Math.sin(Math.PI * d), v = s * (0.63 + 0.56 * p) * (1 - d ** 2);
    return [e * (t[0] * (1 - d) + o[0] * d + a * p + c * v), t[1] * (1 - d) + o[1] * d - c * v * 0.38, t[2] * (1 - d) + o[2] * d - 0.023 * p + Math.abs(c) * v * 0.62];
  };
  for (const c of [-1, 1]) i.sheet(n, 4, 12, (d, p) => l(d * c, p));
  i.piping(n === yt ? 16768417 : ze, Array.from({ length: 7 }, (c, d) => l(0, d / 6)), 23e-4);
}
function Xs(i) {
  return i ? Ge("helmet:" + i, (e) => {
    const t = i === Nt || i === 11 || i === 13, o = i === 3 || i === 5 || i === 10, s = i === 1 || i === 4 || i === 7 || i === 9, n = i === 6 || i === 12, a = t ? yt : ze, l = n ? Aa : be;
    e.shell(_e, [[-0.16, 0.086, 0.084], [-0.11, 0.132, 0.118], [-0.014, 0.159, 0.162, 0.014], [0.086, 0.16, 0.17, 0.014], [0.15, 0.132, 0.14, 0.02], [0.2, 0.059, 0.074, 0.022]]), e.shell(l, [[0.048, 0.162, 0.181], [0.084, 0.167, 0.181], [0.132, 0.149, 0.158, 0.016], [0.179, 0.116, 0.129, 0.024], [0.204, 0.074, 0.091, 0.024], [0.219, 0.027, 0.039, 0.025]], 3e-3, 30);
    for (const c of [-1, 1]) {
      const d = 0.04 + c * 5e-3;
      if (e.piping(a, [[c * 0.154, 0.05, -0.067], [c * 0.091, 0.071, -0.157], [0, 0.079, -0.181]], 5e-3), e.piping(pe, [[c * 0.085, 0.084, -0.16], [c * 0.088, 0.139, -0.106], [c * 0.065, 0.198, -0.029], [c * 0.072, 0.165, 0.118], [c * 0.117, 0.084, 0.144]], 9e-3), e.pad(N, [c * 0.154, 8e-3, 0], [0.039, 0.137, 0.098], [0.17, 0, 0], 0.017), e.pad(l, [c * 0.172, 0.018, -3e-3], [0.021, 0.096, 0.071], [0.17, 0, 0], 9e-3), e.pad(Z, [c * 0.184, 0.021, -6e-3], [4e-3, 0.012, 0.046], [0.17, 0, 0], 1e-3), Ie(e, c, l, [[0.043, -0.119], [0.089, -0.098], [0.152, 8e-3], [0.145, -0.079], [0.074, -0.136]], -0.145, 0.073), !s) {
        Ie(e, c, N, [[0, 0.079], [0.145, 0.077], [0.136, -0.049], [0.056, -0.114], [0, -0.134]], -0.173, 0.059), Ie(e, c, l, [[2e-3, 0.08], [0.083, 0.112], [0.157, 0.081], [0.141, 0.053], [0.035, 0.018]], -0.19, 0.041), Ie(e, c, rs, [[0.018, 6e-3], [0.129, 0.041], [0.103, 7e-3], [0.041, -0.015]], -0.194, 0.022), Ie(e, c, Z, [[0.034, 3e-3], [0.122, 0.033], [0.09, 0.013], [0.048, -2e-3]], -0.197, 3e-3), Ie(e, c, l, [[0.041, -0.031], [0.139, d - 0.025], [0.123, -0.053], [0.048, -0.114], [0.012, -0.094]], -0.191, 0.03);
        for (let p = 0; p < 3; p++) e.pad(a, [c * (0.102 - p * 0.018), -0.032 - p * 0.012, -0.195], [7e-3, 0.03, 6e-3], [0, 0, -0.41 * c], 2e-3);
      }
      if (t) {
        const p = i === Nt ? 5 : i === 11 ? 3 : 2;
        for (let v = 0; v < p; v++) {
          const m = i === 13 ? 0.39 : 0.253;
          gt(e, c, [0.105 + v * 6e-3, 0.017 - v * 0.019, -0.132], [0.16 + v * 0.05, m - v * 0.053, 0.058 + v * 0.015], 0.031, v % 2 || i === 13 ? yt : be, 0.037);
        }
        Ie(e, c, yt, [[6e-3, 0.046], [8e-3, 0.141], [0.15, 0.214], [0.077, 0.103]], -0.201);
      } else if (o) {
        for (let p = 0; p < 3; p++) Ie(e, c, p === 1 ? pe : be, [[0.111, 0.061 - p * 0.047], [0.182, 0.081 - p * 0.05], [0.239, 0.012 - p * 0.059], [0.135, -4e-3 - p * 0.054]], -0.064, 0.2);
        if (i === 3 && gt(e, c, [0.04, 0.061, -0.202], [0.33, 0.288, -0.082], 0.034, yt, 0.04), i === 5) for (let p = 0; p < 4; p++) gt(e, c, [0.14, 0.068 - p * 0.016, -0.106], [0.237 + p * 0.015, 0.16 - p * 0.069, 0.134], 0.02, p === 1 ? Z : be, 0.03);
        if (i === 10) for (let p = 0; p < 3; p++) gt(e, c, [0.056 + p * 0.044, 0.069, -0.143], [0.083 + p * 0.087, 0.315 - p * 0.036, -0.018], 0.044, p === 1 ? pe : be, -0.025);
      } else if (n) {
        const p = i === 12 ? 0.278 : 0.358;
        Ie(e, c, l, [[0.048, 0.126], [0.116, p - 0.071], [0.197, p], [0.155, 0.044]], -0.103, 0.121), Ie(e, c, Z, [[0.102, 0.14], [0.174, p - 0.037], [0.144, 0.122]], -0.108, 4e-3), e.piping(Z, [[0.045 * c, -0.082, -0.195], [0.107 * c, -0.055, -0.191], [0.143 * c, -0.06, -0.113]], 3e-3);
      } else if (i === 2 || i === 8) {
        e.oval(N, [c * 0.103, -0.063, -0.174], [0.062, 0.062, 0.05]);
        for (let p = -3; p <= 3; p++) e.pad(p === 0 ? Z : ne, [c * 0.103, -0.06 + 0.011 * p, -0.225], [0.072 - 4e-3 * p * p, 6e-3, 0.014], [0, 0, 0.32 * c]);
        e.piping(pe, [[c * 0.129, -0.069, -0.141], [c * 0.188, -0.116, -0.061], [c * 0.19, -0.067, 0.083], [c * 0.134, 0.022, 0.121]], 0.017), i === 8 && e.piping(Z, [[c * 0.18, 0.024, 0], [c * 0.212, 0.155, 0.037], [c * 0.208, 0.191, 0.096]], 6e-3);
      }
    }
    if (s) {
      const c = (d, p) => {
        const v = d * 2 - 1;
        return [0.155 * v, 0.083 - p * (i === 1 ? 0.162 : 0.112) + v * v * 0.024, -0.204 + 0.106 * v * v + 0.016 * (p * 2 - 1) ** 2];
      };
      e.sheet(rs, 32, 12, c);
      for (const d of [0, 1]) e.piping(N, Array.from({ length: 13 }, (p, v) => c(v / 12, d)), 8e-3);
      for (const d of [-1, 1]) e.pad(pe, [d * 0.046, -0.091, -0.16], [0.09, 0.068, 0.07], [0, d * 0.27, d * 0.37], 0.02);
      if (i === 4 && e.shell(pe, [[0.082, 0.23, 0.265, -0.025], [0.092, 0.232, 0.264, -0.025], [0.138, 0.158, 0.176]], 6e-3, 36), i === 1 && e.shell(be, [[0.089, 0.179, 0.209, -0.01], [0.107, 0.172, 0.205], [0.137, 0.14, 0.174]], 4e-3, 36), i === 7) for (const d of [-1, 1]) gt(e, d, [0.153, 0.014, 0.026], [0.185, 0.307, 0.185], 0.018, be, 0.025);
      if (i === 9) for (let d = -1; d < 2; d++) e.piping(d ? be : Z, [[d * 0.025, 0.083, -0.18], [d * 0.025, 0.197, -0.107], [d * 0.025, 0.234, 0.067], [d * 0.025, 0.173, 0.153]], 9e-3);
    } else {
      e.patch(t ? be : ne, [[-0.048, -0.045], [0, 0.032], [0.048, -0.045], [0.026, -0.126], [0, -0.148], [-0.026, -0.126]], -0.213, 0.048), (t || o) && e.patch(a, [[-0.025, 0.091], [0, 0.154], [0.025, 0.091], [0, 0.025]], -0.218, 0.045);
      for (const c of [-1, 0, 1]) e.pad(c === 0 ? a : N, [c * 0.012, -0.084, -0.215], [6e-3, 0.069, 5e-3], [0, 0, 0.1 * c]);
      if (i === 2) for (let c = -2; c <= 2; c++) e.pad(c ? N : Z, [0, 0.228 - 0.014 * c * c, 0.025 + c * 0.053], [0.045, 0.066, 0.034], [c * 0.34, 0, 0]);
    }
  }) : $a();
}
function Ra(i) {
  return Ge("mantle:" + i, (e) => {
    const t = i === Nt || i === 11 || i === 13, o = i === 3 || i === 5 || i === 10, s = i === 4 || i === 6 || i === 7 || i === 12, n = i === 1 || i === 2 || i === 8 || i === 9, a = t ? yt : ne;
    if (s || o) {
      e.shell(pe, [[0.339, 0.143, 0.17], [0.371, 0.202, 0.192], [0.405, 0.19, 0.199], [0.437, 0.211, 0.188], [0.477, 0.178, 0.169], [0.49, 0.145, 0.153]], 0.032, 36);
      for (let l = 0; l < 3; l++) e.piping(l === 1 ? Z : N, [[-0.18, 0.418 + l * 9e-3, -0.058], [-0.086, 0.352 + l * 0.021, -0.177], [0.064, 0.369 + l * 0.023, -0.187], [0.192, 0.43 + l * 8e-3, -0.072]], l === 1 ? 3e-3 : 9e-3);
    }
    for (const l of [-1, 1]) {
      if (t || o) {
        const c = o ? 4 : 3;
        for (let d = 0; d < c; d++) {
          const p = 0.43 - d * 0.048, v = 0.305 + 0.018 * d;
          Ie(e, l, d % 2 ? pe : be, [[0.16, p - 0.018], [0.255, p + 0.034], [v, p], [v + 0.03, p - 0.071], [0.229, p - 0.09], [0.162, p - 0.062]], -0.132, 0.23), e.piping(a, [[l * 0.174, p - 0.058, -0.134], [l * 0.238, p - 0.088, -0.134], [l * (v + 0.025), p - 0.07, -0.134]], 5e-3);
          for (const m of [0.21, 0.27]) e.oval(d === 1 ? Z : a, [l * m, p - 0.039, -0.14], [7e-3, 7e-3, 4e-3]);
        }
        if (t) for (let d = 0; d < 4; d++) gt(e, l, [0.199, 0.379 - d * 0.021, -0.123], [0.34 + d * 0.024, 0.57 - d * 0.059, -0.014], 0.031, d === 1 ? yt : be, 0.021);
        if (o) for (let d = 0; d < 4; d++) {
          const p = 5e-3 - d * 0.049;
          Ie(e, l, d % 2 ? N : pe, [[0.039, p], [0.19, p + 0.02], [0.224 + d * 0.011, p - 0.052], [0.066, p - 0.074]], -0.189, 0.044), e.piping(d ? a : Z, [[0.069 * l, p - 0.068, -0.193], [0.17 * l, p - 0.055, -0.193], [(0.22 + d * 0.011) * l, p - 0.048, -0.193]], 4e-3);
        }
      }
      if (n) {
        for (let c = 0; c < (i === 9 ? 1 : 3); c++) e.pad(be, [l * (0.244 + 0.031 * c), 0.389 - 0.041 * c, 0], [0.142, 0.092, 0.259], [-0.14, 0, -0.28 * l], 0.024), e.pad(c === 1 ? Z : ne, [l * (0.247 + 0.032 * c), 0.387 - 0.041 * c, -0.133], [0.094, 0.012, 8e-3], [0, 0, -0.28 * l]);
        for (let c = 0; c < 3; c++) {
          const d = 0.364 - c * 0.059;
          Ie(e, l, c % 2 ? ne : be, [[0.014, d - 0.02], [0.171, d + 0.014], [0.18, d - 0.038], [0.041, d - 0.079], [0.014, d - 0.068]], -0.198, 0.044), e.pad(Z, [l * 0.084, d - 0.025, -0.201], [0.07, 5e-3, 6e-3], [0, 0, 0.24 * l]);
        }
      }
      if (s) {
        const c = (d, p) => {
          const v = (d - 0.5) * 2.1, m = (i === 4 ? 0.31 : i === 12 ? 0.49 : 0.38) * p;
          return [l * ((0.196 + m * 0.23) * Math.cos(v) + 8e-3 * Math.cos(v * 9 + p)), 0.102 - m * (1 - 0.18 * Math.cos(4 * d)) - 0.062 * d, 0.203 * Math.sin(v) + 0.049 * p];
        };
        e.sheet(pe, 20, 12, c);
        for (const d of [0.92, 1]) e.piping(d === 1 ? a : Z, Array.from({ length: 11 }, (p, v) => c(v / 10, d)), d === 1 ? 5e-3 : 3e-3);
        if (l === -1 || i === 12) for (let d = 0; d < 3; d++) gt(e, l, [0.179, 0.324 - d * 0.028, -0.105], [0.374, 0.456 - d * 0.052, 0.097], 0.04, d === 1 ? ne : be, 0.014);
      }
      if (t || s) {
        Ie(e, l, t ? be : Le, [[6e-3, 0.326], [0.197, 0.374], [0.151, 0.249], [0.026, 0.218]], -0.199, 0.054);
        for (const c of [0.26, 0.285, 0.31]) e.pad(c === 0.285 ? Z : a, [0.09 * l, c, -0.204], [0.09, 9e-3, 6e-3], [0, 0, 0.38 * l]);
      }
    }
    e.patch(a, [[-0.043, 0.324], [0, 0.368], [0.043, 0.324], [0, 0.25]], -0.213, 0.044), e.patch(Z, [[-0.021, 0.319], [0, 0.343], [0.021, 0.319], [0, 0.277]], -0.218, 9e-3);
  });
}
function Ba() {
  const i = [];
  for (let e = 0; e < 3; e++) for (let t = 0; t < 10 - e; t++) {
    const o = t / (9 - e), s = 1 - 0.18 * e, n = new h.Vector3(0.05 + 0.2 * o, 0.07 + 0.21 * o, 0.15 - 0.026 * e), a = new h.Vector3((0.45 + 0.56 * o + 0.09 * Math.sin(o * Math.PI)) * s, (-0.45 + 1.23 * o) * s + 0.08 * e, 0.3 - 0.043 * e), l = new h.Vector3(0.45 + 0.25 * o, 0.33 + 0.38 * o, 0.29 - 0.057 * e), c = new h.QuadraticBezierCurve3(n, l, a), d = new h.PlaneGeometry(1, 1, 6, 16), p = d.attributes.position, v = [];
    for (let m = 0; m < p.count; m++) {
      const b = p.getX(m) * 2, u = p.getY(m) + 0.5, f = c.getPoint(u), w = c.getTangent(u), y = (0.036 + 0.059 * Math.sin(Math.PI * u)) * (1 - u ** 3) * s;
      f.x += w.y * y * b, f.y -= w.x * y * b, f.z += y * (Math.abs(b) * 0.32 - 0.12) + 3e-3 * t, p.setXYZ(m, f.x, f.y, f.z);
      const M = new h.Color(u < 0.18 || u > 0.89 || Math.abs(b) < 0.01 && e === 2 ? 16760395 : e === 1 ? 12178406 : 16775658);
      M.multiplyScalar(0.71 + u * 0.54 - 0.14 * Math.abs(b)), v.push(M.r, M.g, M.b);
    }
    d.setAttribute("color", new h.Float32BufferAttribute(v, 3)), d.computeVertexNormals(), i.push(d);
  }
  return ht(i);
}
let ls;
const za = new h.MeshStandardMaterial({ vertexColors: !0, side: h.DoubleSide, roughness: 0.4, metalness: 0.26, emissive: 1971984 }), ja = new h.MeshStandardMaterial({ color: 16768640, roughness: 0.22, metalness: 0.69, emissive: 16355606, emissiveIntensity: 1.55 }), Da = new h.TorusGeometry(0.181, 7e-3, 8, 64);
function Ia() {
  const i = new h.Group();
  i.name = "Angel wings", ls ??= Ba();
  for (const t of [-1, 1]) {
    const o = new h.Mesh(ls, za);
    o.position.set(0.085 * t, 0.22, 0.025), o.scale.x = t, i.add(o);
  }
  const e = new h.Mesh(Da, ja);
  return e.position.set(0, 0.852, -0.038), e.rotation.x = Math.PI * 0.46, i.add(e), i;
}
const qa = new h.Vector3(0, -1, 0), Qi = new h.Vector3();
function $t(i, e, t, o) {
  Qi.subVectors(t, e), i.position.copy(e), i.scale.y = Qi.length() / o, i.quaternion.setFromUnitVectors(qa, Qi.normalize());
}
const Ks = () => Ge("upper arm", (i) => {
  i.shell(pe, [[-0.323, 0.066, 0.069], [-0.278, 0.081, 0.073], [-0.245, 0.074, 0.071], [-0.172, 0.092, 0.087], [-0.028, 0.105, 0.102], [0.038, 0.086, 0.084], [0.074, 0.042, 0.042]], 0.052), i.shell(be, [[-0.132, 0.101, 0.102], [-0.094, 0.11, 0.113], [-0.04, 0.116, 0.111], [0.027, 0.1, 0.104], [0.052, 0.08, 0.08]], 0.022), i.shell(N, [[-0.184, 0.102, 0.101], [-0.14, 0.097, 0.097]]);
  for (const e of [-1, 1]) {
    i.pad(N, [e * 0.109, -0.067, 0], [0.012, 0.094, 0.102], [0.14, 0, 0], 5e-3), i.pad(ne, [e * 0.116, -0.067, 0], [7e-3, 0.083, 0.086], [0.14, 0, 0]);
    for (let t = 0; t < 3; t++) i.pad(t === 2 ? Z : be, [e * 0.121, -0.061 + t * 9e-3, t * 0.01 - 0.01], [4e-3, 0.032, 6e-3], [0.68, 0, 0]);
    for (const t of [-0.095, -0.038]) i.oval(ze, [e * 0.121, t, -0.031], [2e-3, 35e-4, 35e-4]);
  }
  i.shell(Z, [[-0.164, 0.103, 0.103], [-0.154, 0.103, 0.103]]);
}), Oi = () => Ge("sleeve", (i) => {
  i.shell(pe, [[-0.321, 0.052, 0.055], [-0.246, 0.061, 0.061], [-0.19, 0.071, 0.074], [-0.136, 0.069, 0.077], [-0.089, 0.08, 0.078], [-0.029, 0.073, 0.076], [0.017, 0.067, 0.067]], 0.054), i.shell(pe, [[-0.227, 0.065, 0.067], [-0.199, 0.071, 0.075], [-0.147, 0.082, 0.08], [-0.11, 0.079, 0.084], [-0.066, 0.084, 0.085], [-0.033, 0.079, 0.083]], 0.032), i.shell(N, [[-0.312, 0.058, 0.06], [-0.256, 0.065, 0.064], [-0.23, 0.069, 0.071]], 0.018), i.shell(Z, [[-0.263, 0.069, 0.07], [-0.258, 0.069, 0.071]], 0.01), i.shell(ne, [[-0.292, 0.065, 0.066], [-0.282, 0.066, 0.067]]), i.shell(Le, [[-0.333, 0.047, 0.049], [-0.317, 0.059, 0.059], [-0.307, 0.061, 0.061], [-0.303, 0.059, 0.06], [-0.298, 0.062, 0.063], [-0.285, 0.063, 0.065]], 0.01, 32);
  for (const e of [-0.311, -0.303, -0.297]) i.shell(_e, [[e - 1e-3, 0.063, 0.064], [e + 1e-3, 0.063, 0.064]], 0.01, 32);
  for (const e of [-0.273, -0.266, -0.248, -0.238]) i.shell(2962749, [[e - 1e-3, 0.069, 0.071], [e + 1e-3, 0.069, 0.071]]);
  for (const e of [-1, 1]) {
    i.piping(pe, [[e * 0.063, -0.231, 0], [e * 0.079, -0.139, 0], [e * 0.081, -0.047, 0.024]], 5e-3), i.pad(N, [e * 0.064, -0.245, 1e-3], [0.017, 0.06, 0.054], [0.1, 0, -e * 0.13], 6e-3), i.pad(ze, [e * 0.073, -0.246, 1e-3], [5e-3, 0.05, 0.047], [0.1, 0, -e * 0.13]), i.pad(N, [e * 0.077, -0.246, 1e-3], [5e-3, 0.042, 0.041], [0.1, 0, -e * 0.13]);
    for (let t = 0; t < 6; t++) i.pad(t < 4 ? Z : ne, [e * 0.082, -0.259 + t * 5e-3, 1e-3], [1e-3, 2e-3, 0.024 - 3e-3 * (t % 3)], [0.1, 0, -e * 0.13]);
    i.pad(N, [0, -0.153, e * 0.078], [0.084, 0.117, 0.014], [-e * 0.075, 0, 0], 6e-3), i.pad(ne, [0, -0.157, e * 0.087], [0.071, 0.085, 0.011], [-e * 0.075, 0, 0], 4e-3);
    for (let t = 0; t < 3; t++) i.pad(N, [0, -0.134 - t * 0.013, e * 0.094], [0.044, 6e-3, 3e-3]);
    i.pad(Z, [0.019, -0.178, e * 0.095], [0.024, 7e-3, 3e-3]);
  }
}), Ke = 10786692;
function eo(i, e, t, o) {
  const s = new h.CatmullRomCurve3(e.map(([u, f, w]) => new h.Vector3(u, f, w)), !1, "catmullrom", 0.42), n = new h.CatmullRomCurve3(e.map(([, , , u, f]) => new h.Vector3(u, f, 0)), !1, "catmullrom", 0.36), a = (u) => Math.sign(u) * Math.abs(u) ** 0.72, l = new h.Vector3(), c = new h.Vector3();
  function d(u, f, w = 0) {
    s.getPoint(f, l), n.getPoint(f, c);
    const y = a(Math.sin(u)), M = a(Math.cos(u)), A = Math.sin(Math.PI * f) * (13e-4 * Math.sin(22 * f + 4 * y) + 85e-5 * Math.sin(41 * f - 6 * y)), R = (c.x + w) * y, S = (c.y + w + A) * M;
    return [l.x + R * Math.cos(t) + S * Math.sin(t), l.y + 6e-3 * y * Math.sin(Math.PI * f), l.z + S * Math.cos(t) - R * Math.sin(t)];
  }
  i.sheet(Le, 44, 32, (u, f) => d((u - 0.5) * Math.PI * 2, f));
  const p = o ? -1 : 1, v = (u, f, w) => d(p * (u * 1.95 - 0.98 + 0.18 * f - 0.11 * Math.sin(f * Math.PI)), 0.16 + 0.63 * f - 0.076 * u + 0.044 * Math.sin(u * Math.PI), w), m = (u, f = 14) => Array.from({ length: f + 1 }, (w, y) => u(y / f));
  i.sheet(jo, 26, 23, (u, f) => v(u, f, 19e-4));
  for (const u of [0, 1]) i.piping(_e, m((f) => v(u, f, 2e-3)), 16e-4), i.stitch(Ke, m((f) => v(0.045 + 0.91 * u, f, 27e-4)), 68e-5, 4e-3), i.piping(_e, m((f) => v(f, u, 2e-3)), 17e-4), i.stitch(Ke, m((f) => v(f, 0.05 + 0.9 * u, 27e-4)), 7e-4, 42e-4);
  const b = (u, f, w) => v(0.07 + u * 0.86, 0.34 + 0.21 * u + f * (0.52 - 0.21 * u), w);
  i.sheet(_e, 20, 10, (u, f) => b(u, f, 35e-4));
  for (let u = 0; u < 5; u++) {
    const f = 0.02 + u * 0.19;
    i.sheet(u === 0 ? Le : pe, 5, 7, (w, y) => {
      const M = Math.sin(Math.PI * w) * Math.sin(Math.PI * y);
      return b(f + w * 0.162 + 0.04 * y, 0.08 + 0.85 * y, 4e-3 + 3e-3 * M);
    });
  }
  i.stitch(Ke, m((u) => b(u, 0.02, 43e-4)), 68e-5, 42e-4);
  for (const u of [0, 1]) i.sheet(u ? ne : _e, 14, 4, (f, w) => v(0.12 + f * 0.73, 0.13 + 0.087 * u + 0.14 * f + 0.06 * w, 32e-4));
  for (const u of [0, 1, 2]) i.sheet(u === 2 ? Z : ze, 3, 4, (f, w) => v(0.3 + u * 0.08 + f * 0.044 + w * 0.046, 0.16 + 0.14 * w, 45e-4));
  for (const u of [0.865, 0.898]) i.piping(_e, m((f) => d((f - 0.5) * 2.65, u - 0.08 * f, 8e-4)), 14e-4);
}
function to(i, e = 0) {
  return Ge("grip" + (e === 1 ? 0 : i) + ":" + e, (t) => {
    if (e !== -1) {
      eo(t, [[0.069, -0.195, 0.111, 0.018, 0.019], [0.063, -0.168, 0.109, 0.05, 0.044], [0.049, -0.143, 0.085, 0.064, 0.06], [0.039, -0.118, 0.073, 0.065, 0.067], [0.03, -0.092, 0.074, 0.068, 0.058], [0.019, -0.074, 0.074, 0.066, 0.047], [8e-3, -0.055, 0.065, 0.057, 0.039], [3e-3, -0.04, 0.056, 0.046, 0.03], [5e-3, -0.032, 0.053, 0.025, 0.014], [7e-3, -0.031, 0.05, 2e-3, 1e-3]], -0.23, !1);
      for (let o = 0; o < 4; o++) {
        const s = -0.052 - o * 0.033, n = o === 0 ? -0.078 : -0.049 + o * 8e-3;
        t.digit(Le, [[0.052, s - 0.013, 0.054], [0.063, s - 3e-3, 0.017], [0.055, s, n + 0.024], [0.03, s - 2e-3, n], [3e-3, s - 4e-3, n], [-0.037, s - 5e-3, n + 0.015]], [0.015, 0.017, 0.016, 0.014][o]), t.piping(_e, [[0.068, s - 0.015, 0.039], [0.078, s - 8e-3, 0.018], [0.071, s - 4e-3, n + 0.026], [0.058, s - 4e-3, n + 3e-3]], 15e-4);
      }
      t.digit(Le, [[-0.021, -0.078, 0.081], [-0.04, -0.064, 0.068], [-0.05, -0.055, 0.044], [-0.051, -0.049, 0.011], [-0.046, -0.041, -0.028]], 0.019), t.stitch(Ke, [[-0.033, -0.053, 0.091], [-0.052, -0.05, 0.069], [-0.066, -0.047, 0.042], [-0.065, -0.041, 9e-3], [-0.059, -0.035, -0.017]]);
    }
    if (e !== 1) if (i) {
      eo(t, [[-0.111, -0.109, i + 0.086, 0.019, 0.018], [-0.1, -0.078, i + 0.064, 0.052, 0.044], [-0.079, -0.055, i + 0.016, 0.081, 0.052], [-0.074, -0.037, i, 0.087, 0.049], [-0.071, -0.017, i - 7e-3, 0.076, 0.044], [-0.071, 3e-3, i - 0.021, 0.063, 0.034], [-0.072, 0.019, i - 0.036, 0.045, 0.028], [-0.07, 0.03, i - 0.048, 0.032, 0.02], [-0.068, 0.033, i - 0.06, 1e-3, 1e-3]], -1.27, !0), t.digit(Le, [[-0.08, 7e-3, i], [-0.084, 0.022, i - 0.031], [-0.073, 0.034, i - 0.069], [-0.063, 0.041, i - 0.103], [-0.057, 0.04, i - 0.139]], 0.021), t.piping(_e, [[-0.105, 0.019, i - 0.026], [-0.098, 0.026, i - 0.05], [-0.089, 0.033, i - 0.078], [-0.076, 0.042, i - 0.119]], 17e-4), t.stitch(Ke, [[-0.1, 0.03, i - 0.033], [-0.093, 0.037, i - 0.053], [-0.082, 0.042, i - 0.086], [-0.071, 0.049, i - 0.122]]);
      for (let o = 0; o < 4; o++) {
        const s = i - 0.05 + 0.032 * o;
        t.digit(Le, [[-0.088, -0.049, s + 0.012], [-0.055, -0.065, s], [-0.016, -0.069, s], [0.044, -0.051, s], [0.062, -0.012, s], [0.057, 0.034 - o * 6e-3, s]], o === 3 ? 0.014 : 0.016), t.stitch(Ke, [[-0.078, -0.069, s], [-0.045, -0.081, s], [-0.011, -0.085, s], [0.034, -0.074, s]]);
      }
    } else {
      eo(t, [[-0.089, -0.176, 0.059, 0.022, 0.021], [-0.089, -0.148, 0.033, 0.048, 0.045], [-0.081, -0.128, 4e-3, 0.06, 0.044], [-0.077, -0.103, -0.012, 0.059, 0.042], [-0.075, -0.081, -0.018, 0.054, 0.037], [-0.074, -0.061, -0.028, 0.042, 0.032], [-0.071, -0.048, -0.041, 0.028, 0.022], [-0.067, -0.043, -0.055, 0.013, 0.012], [-0.064, -0.042, -0.059, 1e-3, 1e-3]], -1.08, !0), t.digit(Le, [[-0.075, -0.07, -9e-3], [-0.077, -0.052, -0.036], [-0.067, -0.042, -0.071], [-0.056, -0.037, -0.102], [-0.05, -0.039, -0.134]], 0.0188), t.piping(_e, [[-0.094, -0.057, -0.039], [-0.086, -0.043, -0.066], [-0.073, -0.038, -0.099], [-0.063, -0.039, -0.126]], 165e-5), t.stitch(Ke, [[-0.092, -0.047, -0.045], [-0.083, -0.036, -0.067], [-0.071, -0.031, -0.098], [-0.062, -0.031, -0.124]]);
      for (let o = 0; o < 4; o++) {
        const s = -0.087 - o * 0.027, n = -0.08 + o * 0.011;
        t.digit(Le, [[-0.069, s, 9e-3], [-0.081, s, n + 0.033], [-0.061, s - 3e-3, n], [-7e-3, s - 5e-3, n - 5e-3], [0.032, s - 4e-3, n + 1e-3], [0.053, s - 6e-3, n + 0.025]], o === 3 ? 0.0125 : 0.0145);
      }
    }
  });
}
function Do(i, e = !1) {
  return Ge((e ? "bar" : "open") + i, (t) => {
    t.shell(Le, [[-0.073, 0.04, 0.031, 0.011], [-0.045, 0.051, 0.035, 2e-3], [-0.018, 0.057, 0.032], [0.019, 0.059, 0.03], [0.045, 0.055, 0.024, -4e-3], [0.065, 0.044, 0.015, -8e-3]]), t.stitch(Ke, [[-0.04, -0.012, 0.03], [-0.027, 0.023, 0.037], [0, 0.029, 0.036], [0.027, 0.023, 0.037], [0.04, -0.012, 0.03]], 85e-5);
    for (let o = 0; o < 4; o++) t.pad(_e, [(o - 1.5) * 0.021, 0.014, 0.039], [0.015, 0.035, 0.01], [0.21, 0, (1.5 - o) * 0.063], 5e-3);
    t.patch(_e, [[-0.045, 0.019], [-0.046, -0.01], [-0.03, -0.034], [0.022, -0.042], [0.045, -0.012], [0.042, 0.016], [0.012, 0.03], [-0.019, 0.028]], 0.022, 0.012);
    for (let o = 0; o < 4; o++) {
      const s = (o - 1.5) * 0.021;
      t.piping(ne, [[s, -0.032, 0.035], [s, 1e-3, 0.04], [s * 1.14, 0.038, 0.024]], 3e-3);
    }
    t.patch(jo, [[-0.038, 1e-3], [-0.029, -0.028], [0.018, -0.033], [0.04, -0.015], [0.035, 7e-3], [0.012, 0.019], [-0.021, 0.016]], 0.033, 7e-3);
    for (let o = 0; o < 4; o++) {
      const s = i * (o - 1.5) * 0.027, n = [0.087, 0.097, 0.088, 0.07][o], a = [0.014, 0.014, 0.0135, 0.012][o];
      t.digit(Le, e ? [[s, 0.036, -4e-3], [s, 0.059, -0.032], [s, 0.056, -0.072], [s, 0.025, -0.104], [s, -0.014, -0.106], [s, -0.033, -0.086]] : [[s, 0.036, -4e-3], [s * 1.14, 0.056 + n * 0.29, -9e-3], [s * 1.28, 0.05 + n * 0.79, -0.024], [s * 1.35, 0.043 + n, -0.049]], a), e ? (t.oval(ne, [s, 0.057, -0.018], [a * 0.8, 9e-3, 0.015], 0.54), t.piping(Ke, [[s - a * 0.67, 0.049, 2e-3], [s, 0.052, 2e-3], [s + a * 0.67, 0.049, 2e-3]], 9e-4)) : (t.pad(_e, [s, 0.04, 0.019], [a * 1.76, 0.033, 0.015], [-0.14, 0, -s * 2], 6e-3), t.pad(Le, [s * 1.14, 0.061 + n * 0.27, 2e-3], [a * 1.58, 0.021, 9e-3], [-0.23, 0, -s * 2], 4e-3), t.stitch(Ke, [[s - 8e-3, 0.056, 0.011], [s * 1.14 - 8e-3, 0.076, 3e-3], [s * 1.22 - 7e-3, 0.1, -5e-3]], 65e-5, 4e-3)), t.pad(o === 0 ? Z : ne, [s, 0.04, 0.03], [0.012, 4e-3, 3e-3]);
    }
    t.shell(Le, [[-0.054, 9e-3, 0.012, -1e-3, -i * 0.035], [-0.033, 0.021, 0.03, -7e-3, -i * 0.043], [-8e-3, 0.025, 0.023, -0.01, -i * 0.05], [0.015, 9e-3, 0.013, -0.012, -i * 0.054]]), t.digit(Le, [[-i * 0.04, -0.026, -3e-3], [-i * 0.065, -2e-3, -0.018], e ? [-i * 0.058, -0.045, -0.046] : [-i * 0.089, 0.02, -0.029], e ? [-i * 0.047, -0.022, -0.085] : [-i * 0.103, 0.046, -0.053]], 0.018);
    for (const o of [-1, 1]) t.piping(Ke, [[o * 0.038, -0.039, 0.025], [o * 0.04, -0.013, 0.032], [o * 0.036, 0.013, 0.034], [o * 0.03, 0.024, 0.033]], 13e-4);
    for (const o of [0, 1]) t.pad(o ? N : Z, [0, -0.015 + o * 0.01, 0.043], [0.04, 5e-3, 3e-3], [0, 0, -0.21]);
  });
}
function _a() {
  const i = new h.Group(), e = [-1, 1].map((n) => {
    const a = Do(n, !0), l = Oi(), c = Ks();
    a.position.set(n * 0.245, 0, 0.055);
    const d = a.position.clone().add(new h.Vector3(0, -0.064, 8e-3));
    return i.add(a, l, c), { side: n, forearm: l, upper: c, wrist: d };
  }), t = new h.Vector3(), o = new h.Vector3();
  function s(n, a) {
    if (i.visible = !!n, !n) return;
    const { x: l, y: c, z: d, yaw: p } = n.anchor;
    i.position.set(l, c, d), i.rotation.y = p;
    for (const { side: v, forearm: m, upper: b, wrist: u } of e) o.set(v * 0.2, a + 1.398 - c, 0.46 - 0.074 * n.lift), t.lerpVectors(o, u, 0.5), t.x += v * (0.075 + 0.125 * n.lift), t.y -= 0.192 * n.lift, t.z += 0.06 * (1 - n.lift), $t(b, o, t, 0.32), $t(m, t, u, 0.314);
  }
  return { model: i, pose: s };
}
function cs(i) {
  const e = new h.Group(), t = Oi();
  return $t(t, new h.Vector3(i * 0.1, -0.356, 0.155), new h.Vector3(0, -0.057, 0.011), 0.314), e.add(t, Do(i)), e;
}
function Js(i) {
  return [0, -0.29, -0.34, -0.38, -0.389, -0.435, -0.31, -0.362, -0.4, -0.347, 0, -0.377, -0.39, 0, -0.31, -0.302, -0.427, -0.439, -0.31, -0.35][i];
}
function Di(i) {
  const e = Js(i);
  return [e ? new h.Vector3(-0.105, -0.08, e + 0.076) : new h.Vector3(-0.087, -0.143, 0.046), new h.Vector3(0.065, -0.163, 0.109)];
}
function Ys(i, e) {
  const t = new h.Group(), o = Js(i.gun);
  if (e) {
    const s = to(o, -1);
    s.name = "support", t.add(to(o, 1), s);
    const n = [new h.Vector3(-0.48, -0.385, 0.267), new h.Vector3(0.364, -0.356, 0.447)];
    Di(i.gun).forEach((a, l) => {
      const c = Oi();
      c.name = l ? "trigger sleeve" : "support sleeve", $t(c, n[l], a, 0.314), t.add(c);
    });
  } else t.add(to(o));
  return t;
}
const Fa = new h.Vector3(-0.48, -0.385, 0.267);
function Ga(i, e) {
  const t = i.getObjectByName("support"), o = i.getObjectByName("support sleeve"), s = Di(e)[0], n = new h.Vector3(), a = new h.Vector3();
  return (l) => {
    const { grasp: c, pull: d, x: p, y: v, z: m, magY: b, magZ: u, tap: f, lock: w, sidearm: y, drum: M, shell: A } = l, R = A ? 0.021 : 0;
    n.set(M ? -0.145 : y ? -0.087 : -0.109, b - (y ? 0.038 : 0.026) + R, u + (y ? 0.045 : 0.073)).lerp(s, 1 - c), n.x += p - 0.052 * Math.sin(Math.PI * c), n.y += v + f * 0.081 - 0.027 * Math.sin(Math.PI * c), n.z += m + f * (y ? -0.029 : 0.05), t.rotation.set(-c * 0.14 + 0.25 * d + 0.11 * f, 0.18 * c - 0.17 * d, 0.17 * c - 0.065 * w), t.position.copy(s).applyQuaternion(t.quaternion).negate().add(n), a.copy(Fa), a.x -= c * 0.093, a.y -= d * 0.21, a.z += c * 0.062, $t(o, a, n, 0.314);
  };
}
const Ha = new h.Vector3(), hs = new h.BoxGeometry(), Ua = new h.MeshBasicMaterial({ color: N }), ds = new h.MeshBasicMaterial({ color: 16730663 }), Oa = new h.MeshBasicMaterial({ color: 6745343 });
class Io {
  model = new h.Group();
  body = new h.Group();
  face = new h.Group();
  custom = new h.Group();
  legs = new Ws();
  prop = new h.Group();
  carried = new h.Group();
  bars = new h.Group();
  bar = new h.Mesh(hs, ds);
  flash = wo();
  joints = [-1, 1].map((e) => ({ side: e, upper: Ks(), hand: Do(e), lower: Oi(), pivot: new h.Vector3(e * 0.226, 0.312, 0), elbow: new h.Vector3(), wrist: new h.Vector3() }));
  grips = Di(0);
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
    e !== this.outfit && (this.outfit = e, this.face.clear().add(Xs(e)), this.custom.clear(), e && this.custom.add(Ra(e)), e === Nt && !this.feathers && (this.feathers = Ia(), this.body.add(this.feathers)), this.feathers && (this.feathers.visible = e === Nt), Gt(this.model, e));
  }
  constructor(e = !1) {
    this.hostile = !e, this.model.add(this.body, this.legs.model), this.body.add(Ta(), this.custom, this.face, this.prop, this.carried), this.face.position.set(0, 0.565, -0.051), this.face.scale.set(0.79, 0.83, 0.84), this.body.scale.set(0.92, 1, 0.95);
    for (const o of this.joints) this.body.add(o.upper, o.lower, o.hand);
    const t = new h.Mesh(hs, Ua);
    t.scale.set(1.03, 0.061, 0.022), this.bars.add(t, this.bar), this.bars.position.y = 2.035, e || this.model.add(this.bars), this.wear(0), this.flash.scale.setScalar(0.32);
  }
  pose(e, t, o, s, n, a = !1, l = !1, c = !0, d = 0, p = 1, v) {
    if (this.model.rotation.y = o, this.legs.pose(s, c ? p : 0, l && !t ? 1 : 0, t ? 1 : 0, 0, this.crouch), this.legs.model.position.y -= this.crouch * 0.6, this.body.position.y = this.legs.model.position.y + 0.071 + 4e-3 * Math.sin(2.15 * d), this.body.rotation.z = 0.026 * Math.sin(s) * p + (c ? 0 : 9e-3), this.body.rotation.y = c ? 0.09 * Math.sin(s) * p : 0.14, this.face.rotation.y = -this.body.rotation.y + (c ? 0 : Math.sin(d * 0.93) * 0.115) + (this.hostile ? 0 : 0.19), this.feathers?.visible) {
      const [f, w, y] = this.feathers.children;
      f.rotation.y = 0.31 + Math.sin(d * 1.73) * 0.09, w.rotation.y = -f.rotation.y, y.position.y = 0.854 + 0.012 * Math.sin(d * 2.7);
    }
    this.bars.position.y = 2.035 - this.crouch * 0.6, this.body.rotation.x = this.pitch * 0.21 - this.crouch * 0.13 - (c ? 0.108 : 0.086), this.face.rotation.x = this.pitch * 0.32 - 0.075, this.bars.rotation.y = n - o, this.bar.material = this.shielded ? Oa : ds, this.bar.scale.set(this.hp / 100, 0.042, 0.032), this.bar.position.x = (this.hp / 100 - 1) * 0.5;
    const m = [e.gun, wt(e), e.scope, e.mod ?? 0, e.skin ?? 0, +!!e.laser].join(",");
    m !== this.tag && (this.prop.clear(), this.carried.clear(), this.grips = Di(e.gun), this.prop.add(ui(e), Ys(e, !1), this.flash), this.carried.add(ui(e)), Gt(this.prop, this.outfit), this.tag = m);
    const b = kt(e.gun);
    this.carried.visible = t, this.prop.visible = !t, this.carried.position.set(b ? 0.241 : -0.087, b ? -0.106 : 0.117, b ? 0.039 : 0.272), this.carried.rotation.set(b ? -1.35 : 1.04, b ? 0 : 1.35, 0.17), this.carried.scale.setScalar(0.79);
    const u = c || l ? 0 : 1;
    if (this.prop.position.set(0.097 - u * 0.055, 0.273 + Math.sin(d * 2.7) * 6e-3 - 0.076 * u, b ? -0.477 : -0.364), this.prop.rotation.set(this.pitch * 0.54 + (a ? 0.12 : 0) - 0.044 - u * 0.13, -0.035 + u * (this.hostile ? 0.51 : -0.49), -0.14 * u), this.prop.scale.setScalar(0.76), this.face.position.x = 0, this.face.rotation.z = 0, v) {
      const { shoulder: f, survey: w, examine: y } = v;
      this.body.rotation.y += 0.11 * w - 0.12 * y, this.body.rotation.z += 0.045 * f - 0.043 * y, this.face.position.x = 0.033 * f, this.face.rotation.z = -0.1 * f, this.face.rotation.y += 0.05 * f + 0.052 * w - 0.16 * y, this.face.rotation.x += 0.028 * f - 0.273 * y;
      const M = e.scope > 1 ? 0.448 : b ? 0.482 : 0.47, A = b && e.scope === 1 ? -0.553 : e.scope === 8 ? -0.432 : -0.396, R = this.prop.position, S = this.prop.rotation;
      R.x += f * (0.018 - R.x) + 0.062 * y, R.y += f * (M - R.y) + 0.128 * y, R.z += f * (A - R.z) - 0.047 * y, S.x += f * (0.087 - S.x) + 0.013 * w + 0.265 * y, S.y += f * (0.122 - S.y) + 0.075 * w - 0.25 * y, S.z += f * (-0.03 - S.z) + 0.68 * y;
    }
    this.flash.position.set(0, 0.038, (b ? 0.059 : 0.086) - ke[e.gun].length), this.flash.visible = a && !t, a && (this.flash.material.uniforms.seed.value = d * 9), this.prop.updateMatrix();
    for (const [f, w] of this.joints.entries()) {
      const { side: y, pivot: M, elbow: A, wrist: R } = w;
      if (w.hand.visible = t, t) R.set(y * 0.225, 0.521 + y * 0.135 * Math.sin(s), -0.32), w.hand.position.copy(R), w.hand.position.y += 0.05, w.hand.rotation.set(-0.26, -y * 0.1, y * 0.17), A.set(y * 0.368, 0.265, -0.164);
      else {
        R.copy(this.grips[f]).applyMatrix4(this.prop.matrix);
        const S = A.lerpVectors(M, R, 0.5), $ = Math.sqrt(Math.max(4e-3, 0.307 ** 2 - 0.25 * M.distanceToSquared(R)));
        S.x += y * $ * 0.45, S.y -= $ * 0.92;
      }
      $t(w.upper, M, A, 0.305), $t(w.lower, A, R, 0.306);
    }
  }
}
let io = "";
function Na(i) {
  if (!io) {
    const e = new h.Scene();
    vi(e);
    const t = Ui(), o = new h.OrthographicCamera(-1.6, 1.6, 0.96, -0.96, 0.1, 8);
    o.position.z = 3, tt.forEach((s, n) => {
      const a = Xs(n);
      a.rotation.set(0.06, Math.PI - 0.32, 0), a.position.set((n % 5 - 2) * 0.64, (1 - Math.floor(n / 5)) * 0.64 - 0.055, 0), Gt(a, n), e.add(a);
    }), t.setSize(800, 480, !1), t.render(e, o), io = t.domElement.toDataURL();
  }
  i.querySelectorAll(".swatches button").forEach((e, t) => {
    const o = document.createElement("i");
    o.style.backgroundImage = 'url("' + io + '")', o.style.backgroundPosition = t % 5 * 25 + "% " + Math.floor(t / 5) * 50 + "%", e.prepend(o);
  });
}
let oo;
function Va(i, e, t) {
  const o = Ui();
  if (!oo) {
    const b = new Io(!0), u = new h.Scene();
    vi(u);
    const f = new h.DirectionalLight(16770758, 1.33);
    f.position.set(-0.7, 1.24, 2.4), u.add(f);
    const w = new h.PerspectiveCamera(32, 1, 0.05, 12);
    u.add(b.model), oo = { scene: u, actor: b, camera: w };
  }
  const { scene: s, actor: n, camera: a } = oo, l = o.domElement;
  l.onwheel = null, i.append(l), n.wear(t);
  let c = 0, d = !1, p = 2.67, v = 0;
  l.onpointerdown = (b) => {
    v = b.clientX, l.setPointerCapture(b.pointerId);
  }, l.onpointermove = (b) => {
    l.hasPointerCapture(b.pointerId) && (p += (b.clientX - v) * 0.014, v = b.clientX);
  };
  const m = (b) => {
    if (!i.isConnected || l.parentNode !== i) return;
    const u = i.clientWidth, f = i.clientHeight;
    if (u && f) {
      const w = Math.min(2.25, Math.max(1.6, devicePixelRatio));
      (a.aspect !== u / f || l.width !== Math.floor(u * w) || l.height !== Math.floor(f * w)) && (o.setSize(u * w, f * w, !1), a.aspect = u / f, a.updateProjectionMatrix());
      const y = b * 1e-3;
      c += ((d ? 1 : 0) - c) * 0.12;
      const M = !!n.model.getObjectByName("Angel wings")?.visible;
      a.position.set(0, 1.08 + 0.43 * c, Math.max((M ? 4.65 : 3.91) * (1 - c) + 1.51 * c, ((M ? 4.34 : 1.93) * (1 - c) + 1.01 * c) / a.aspect)), a.lookAt(Ha.set(0, 0.838 + 0.56 * c + (M ? 0.125 * (1 - c) : 0), 0)), n.pitch = -0.13, n.pose(e, !1, p, 0, 0, !1, !1, !1, y), o.render(s, a);
    }
    requestAnimationFrame(m);
  };
  return requestAnimationFrame(m), { wear: (b) => n.wear(b), focus: () => d = !d };
}
class Wa {
  pointer;
  travel = 0;
  x = 0;
  y = 0;
  edge = 0;
  canvas;
  turn;
  constructor(e, t, o, s) {
    this.canvas = e, this.turn = o, e.addEventListener("pointerdown", (a) => {
      a.button !== 0 || this.pointer !== void 0 || !t() || (e.setPointerCapture(a.pointerId), this.pointer = a.pointerId, this.travel = 0, this.position(a));
    }), e.addEventListener("pointermove", (a) => {
      if (a.pointerId !== this.pointer) return;
      if (!(a.buttons & 1) || !t()) return this.reset();
      const { x: l, y: c } = this;
      this.position(a), this.travel += Math.hypot(this.x - l, this.y - c), o((this.x - l) * 2 * Math.PI / e.clientWidth, (this.y - c) * Math.PI / e.clientHeight);
    });
    const n = (a) => {
      if (a.pointerId !== this.pointer) return;
      const l = a.type === "pointerup" && this.travel < 4 && t();
      this.reset(), l && s?.();
    };
    e.addEventListener("pointerup", n), e.addEventListener("pointercancel", n), e.addEventListener("lostpointercapture", n);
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
function ps(i, e, t) {
  const o = Math.max(0, Math.min(1, (i - e) / (t - e)));
  return o * o * (3 - 2 * o);
}
const Ze = (i, e, t, o, s) => ps(i, e, t) - ps(i, o, s);
function Xa(i) {
  const e = i % 23, t = Ze(e, 6.6, 8.35, 10.45, 12.27), o = Ze(e, 8.15, 9.23, 9.45, 10.8), s = Ze(e, 16.2, 17.89, 19.5, 21.04);
  return { shoulder: t, survey: o, examine: s };
}
function Ka(i, e) {
  const t = Math.max(0, Math.min(e, 1)), o = kt(i), s = lt[i] === 4, n = i === 8 || i === 18, a = Ze(t, 0, 0.205, 0.78, 1), l = Ze(t, 0.036, 0.2, 0.755, 0.971), c = Ze(t, 0.208, 0.449, 0.46, 0.704), d = Ze(t, 0.256, 0.48, 0.495, 0.634), p = Ze(t, 0.624, 0.699, 0.708, 0.77), v = Ze(t, 0.735, 0.824, 0.842, 0.953), m = Ze(t, 0.32, 0.5, 0.518, 0.62), b = o ? -0.213 : s ? -0.166 : lt[i] === 3 ? -0.116 : lt[i] === 1 ? -0.22 : -0.181, u = o ? 0.049 : s ? -0.17 : lt[i] === 1 ? -0.174 : -0.205, f = (o ? -0.47 : s ? -0.43 : -0.61) * a + 0.058 * p + 0.075 * v, w = (o ? 0.31 : 0.28) * a + 0.073 * d - 0.048 * v, y = -0.071 * c - 0.108 * d - 0.036 * m, M = -(o ? 0.365 : 0.417) * c + 0.01 * p, A = (o ? 0.05 : 0.118) * c + 0.059 * d;
  return { lift: a, grasp: l, pull: c, sweep: d, lock: p, tap: v, magY: b, magZ: u, roll: f, yaw: w, x: y, y: M, z: A, shell: n, sidearm: o, drum: s };
}
class Ja {
  root = new h.Group();
  runner = new Io(!0);
  halo = new h.Group();
  turn = 0;
  last = 0;
  elapsed = 0;
  reduced = matchMedia("(prefers-reduced-motion: reduce)");
  constructor() {
    const e = new h.Mesh(new h.CylinderGeometry(0.76, 0.805, 0.068, 72), new h.MeshStandardMaterial({ color: 1384234, roughness: 0.48, metalness: 0.65 }));
    e.position.y = -0.037;
    const t = new h.Mesh(new h.CylinderGeometry(0.668, 0.685, 0.016, 72), new h.MeshStandardMaterial({ color: 3955041, roughness: 0.33, metalness: 0.61 }));
    t.position.y = -4e-3, this.root.add(e, t, this.runner.model, this.halo);
    const o = new h.MeshBasicMaterial({ color: new h.Color(6614527).multiplyScalar(3.1) }), s = new h.MeshBasicMaterial({ color: new h.Color(13500212).multiplyScalar(2.4) });
    for (const c of [0.44, 0.688, 0.777]) {
      const d = new h.Mesh(new h.TorusGeometry(c, c === 0.688 ? 0.012 : 3e-3, 8, 90), o);
      d.rotation.x = Math.PI / 2, d.position.y = c > 0.75 ? -0.036 : 7e-3, this.root.add(d);
    }
    for (let c = 0; c < 60; c++) {
      const d = new h.Mesh(new h.BoxGeometry(c % 5 ? 5e-3 : 0.024, 4e-3, c % 5 ? 0.014 : 0.046), c % 5 ? o : s);
      d.rotation.y = c * Math.PI / 30, d.position.set(0.726 * Math.sin(d.rotation.y), 4e-3, 0.726 * Math.cos(d.rotation.y)), this.halo.add(d);
    }
    const n = new h.PointLight(16773079, 6, 3.8, 1.6);
    n.position.set(-1.05, 2.1, 1.45);
    const a = new h.PointLight(6409983, 8, 3.2, 1.5);
    a.position.set(1, 1.78, -0.62);
    const l = new h.PointLight(6352383, 1.15, 1.55);
    l.position.set(0.1, 0.22, 0.59), this.root.add(n, a, l);
  }
  pose(e, t, o, s, n) {
    const a = this.reduced.matches ? 0 : s, l = a - this.last;
    this.elapsed = l > 0.8 || l < 0 ? 0 : this.elapsed + l, this.last = a;
    const c = e.aspect < 0.9;
    e.fov = c ? 44 : 35, e.position.set(0, c ? 0.62 : 0.98, 23), e.rotation.set(0, 0, 0), e.updateProjectionMatrix();
    const d = 4.32, p = 2 * d * Math.tan(e.fov * Math.PI / 360);
    this.root.position.set(p * e.aspect * (c ? 0.16 : e.aspect <= 1.2 ? 0.24 : 0.192), 0.071, e.position.z - d), this.turn += ((n ? 0.21 : 0) - this.turn) * 0.12, this.runner.wear(o), this.runner.pitch = -0.12 + Math.sin(a * 1.6) * 0.035, this.runner.pose(t, !1, 2.74 - Math.atan(this.root.position.x / d) + Math.sin(a * 0.58) * 0.047 + this.turn, 0, 0, !1, !1, !1, a, 1, Xa(this.elapsed)), this.halo.rotation.y = 0.13 * a;
  }
}
function Ya(i, e) {
  const t = new h.Group(), o = e.platforms[0], s = e.platforms[1], n = o.x < s.x, a = e.name === "Helix Station" ? -36.5 : -33;
  t.position.set(n ? 32 : o.x * 0.38, 0, n ? o.z * 0.47 : a), t.rotation.y = n ? -Math.PI / 2 : 0, i.add(t);
  const l = 1516852, c = 6321026, d = 3425105, p = new h.Color(e.accent).getHex(), v = [], m = [], b = new h.BoxGeometry(), u = new h.CylinderGeometry(1, 1, 1, 24);
  function f(S, $, T, P, E, z = !1) {
    const x = new h.Color(E).multiplyScalar(z ? 2.45 : 1), g = new h.BufferAttribute(new Float32Array(S.attributes.position.count * 3), 3);
    for (let k = 0; k < g.count; k++) g.setXYZ(k, x.r, x.g, x.b);
    S.setAttribute("color", g), (z ? m : v).push(S.translate($, T, P));
  }
  function w(S, $, T, P, E, z, x = l, g = 0, k = !1) {
    f(b.clone().scale(P, E, z).rotateZ(g), S, $, T, x, k);
  }
  function y(S, $, T, P, E, z, x = !1) {
    f(u.clone().scale(P, E, P), S, $, T, z, x);
  }
  function M(S, $, T, P, E, z, x = !1, g = 0) {
    f(new h.TorusGeometry(P, E, 10, 72).rotateX(g), S, $, T, z, x);
  }
  function A(S, $, T, P, E) {
    for (const z of [-1, 1]) w(S, $ + z * 0.88, T, P, 0.21, 0.56, E);
    for (let z = 0; z < P / 2; z++) w(S - P * 0.5 + z * 2 + 1, $, T, 0.16, 2.52, 0.23, E, z % 2 ? 0.85 : -0.85);
    w(S, $ - 0.88, T + 0.303, P * 0.83, 0.067, 0.05, p, 0, !0);
  }
  function R(S, $) {
    y(S, $ * 0.5 - 10, 0, 0.62, $ + 20, l), y(S, $ + 1.6, 0, 0.12, 3.8, c), y(S, $ + 3.58, 0, 0.14, 0.31, 16729648, !0);
    for (let T = -7; T < $; T += 2.6) y(S, T, 0, 0.76, 0.39, d), y(S, T + 0.13, 0, 0.78, 0.073, p, !0);
  }
  switch (e.name) {
    case "Glass Harbor":
      for (const S of [-1, 1]) {
        const $ = S * 13, T = S > 0 ? 22 : 14;
        for (const P of [-1, 1]) w($ + P * 1.35, T / 2 - 5, 0, 0.51, T + 10, 1.3, c);
        A($, T, 0, 24, 9848355), w($ + S * 9, T - 2, 0, 4, 2.4, 2.5, d), w($, T + 3, 0, 0.31, 6, 0.41, c), w($, T + 6.04, 0, 0.31, 0.26, 0.45, 16727322, 0, !0);
        for (const P of [-1, 1]) w($ + P * 5, T + 3.1, 0, 0.064, 11.65, 0.064, l, P * 1.08), w($ - S * 7 + P * 1.3, T - 3.5, 0, 0.064, 6, 0.064, l);
        w($ - S * 7, T - 7, 0, 5.6, 2.2, 2.2, d);
        for (let P = -9; P <= 9; P++) w($ - S * 7 + P * 0.28, T - 7, 1.11, 0.083, 2, 0.074, c);
      }
      break;
    case "Copper Canyon":
      for (let S = 0; S < 7; S++) {
        const $ = (S - 3) * 6.7, T = 12 + S * 13 % 21;
        y($, (T - 18) / 2, 0, 2.28, T + 18, 7487018);
        for (let P = -7; P < T; P += 2.8) y($, P, 0, 2.37, 0.19, d);
        y($, T - 0.63, 0, 2.42, 0.34, p, !0);
        for (let P = 0; P < 3; P++) y($, T - P * 0.16, 0, 2.48, 0.107, l);
        for (let P = 0; P < 8; P++) w($ - 1.6 + P * 0.45, T - 2.8, 2.1, 0.14, 3.27, 0.25, c);
      }
      break;
    case "Lotus Market":
      for (let S = 0; S < 4; S++) {
        const $ = (S - 1.5) * 11;
        R($, 22);
        for (let T = 0; T < 3; T++) {
          const P = 5 + 6 * T;
          w($, P, 0, 10.7, 0.38, 4, l), w($, P - 0.22, 2, 10.2, 0.11, 0.08, p, 0, !0);
          for (let E = -2; E <= 2; E++) {
            const z = $ + E * 1.96, x = P - 2.2 - 0.48 * Math.cos(E);
            y(z, (x + P) / 2, 1.36, 0.032, P - x, l), f(new h.SphereGeometry(0.56, 16, 10).scale(1, 1.59, 1), z, x, 1.36, (E + T) % 2 ? p : 16751180, !0);
            for (const g of [-1, 1]) y(z, x + g * 0.78, 1.36, 0.33, 0.2, l);
          }
        }
      }
      break;
    case "Frost Relay":
      for (let S = -1; S <= 1; S++) {
        const $ = 13 * S, T = 13 + (S + 1) * 5;
        w($, T * 0.5 - 4, -1, 12, T + 21, 2.6, d), M($, T, 1, 5.55, 0.61, c), M($, T, 1.53, 5.41, 0.054, p, !0), M($, T, 1, 1.04, 0.42, l);
        for (let P = 0; P < 15; P++) {
          const E = P * Math.PI * 2 / 15;
          w($ + Math.cos(E) * 3.1, T + Math.sin(E) * 3.1, 0.65, 4.35, 0.96, 0.32, c, E + 0.29);
        }
        for (let P = 0; P < 6; P++) w($, T - 6.7 - P * 0.59, 0.54, 11, 0.16, 0.29, l);
      }
      break;
    case "Helix Station":
      R(0, 39);
      for (let S = 0; S < 88; S++) {
        const $ = S * 0.18;
        for (const T of [-1, 1]) {
          const P = T * 5 * Math.cos($), E = T * 2.9 * Math.sin($);
          w(P, S * 0.43 - 4, E, 1.4, 0.37, 0.71, d), w(P, S * 0.43 - 4, E + 0.37, 1.3, 0.09, 0.07, p, 0, !0);
        }
      }
      for (let S = 0; S < 4; S++) M(0, S * 8, 0, 5.7, 0.12, c, !1, Math.PI * 0.5);
      break;
    case "Sunrise Terminal":
      for (const S of [-1, 1]) {
        R(S * 12, 32), y(S * 12, 15, 0, 1.9, 35, d);
        for (let $ = 0; $ < 4; $++) y(S * 12, 30 + $ * 0.62, 0, 2.5 + $ * 0.42, 0.63, c), y(S * 12, 30.21 + $ * 0.62, 0, 2.6 + $ * 0.42, 0.11, p, !0);
      }
      for (const S of [10, 23]) A(0, S, -0.4, 24, d);
      M(0, 24, 1, 8.42, 0.56, l), M(0, 24, 1.53, 8.31, 0.13, p, !0), M(0, 24, 1.48, 7.88, 0.047, 16743751, !0);
      break;
    default:
      for (const S of [-1, 1]) R(S * 14, 22);
      A(0, 17, 0, 28, c), e.launches.length && M(0, 17, 1, 4.5, 0.15, p, !0);
  }
  t.add(new h.Mesh(ht(v), new h.MeshStandardMaterial({ vertexColors: !0, metalness: 0.39, roughness: 0.48 })), new h.Mesh(ht(m), new h.MeshBasicMaterial({ vertexColors: !0 })));
}
class Za {
  direction = new h.Vector3(-0.57, 0.96, -0.79).normalize();
  view = new h.OrthographicCamera(-46, 46, 46, -46, 1, 160);
  stage = new h.Scene();
  atlas = new h.WebGLRenderTarget(1536, 1536, { format: h.RedFormat, depthTexture: new h.DepthTexture(1536, 1536, h.UnsignedIntType) });
  pending = !0;
  shapes = new h.InstancedMesh(new h.BoxGeometry(), new h.MeshBasicMaterial({ colorWrite: !1, side: h.BackSide }), 64);
  uniforms = { sunDepth: { value: this.atlas.depthTexture }, sunClip: { value: new h.Matrix4() }, sunDir: { value: this.direction }, quality: { value: 0 } };
  constructor() {
    const e = new h.Vector3(0, 10, 0);
    this.view.position.copy(this.direction).multiplyScalar(80).add(e), this.view.lookAt(e), this.view.updateMatrixWorld(), this.uniforms.sunClip.value.multiplyMatrices(this.view.projectionMatrix, this.view.matrixWorldInverse), this.shapes.frustumCulled = !1, this.stage.add(this.shapes);
  }
  layout(e) {
    const t = new h.Matrix4();
    this.shapes.count = e.length, e.forEach(({ x: o, z: s, top: n, bottom: a, w: l, d: c }, d) => {
      t.makeScale(l, n - a, c).setPosition(o, (n + a) * 0.5, s), this.shapes.setMatrixAt(d, t);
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
const Qa = `uniform float time;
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
`, er = `attribute vec4 wall;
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
`, us = 0, Pe = 1, Zt = 2, Zs = 3, ko = 4, xi = 5;
class so {
  positions = [];
  faces = [];
  uvs = [];
  indices = [];
  center = new h.Vector3();
  rotation = 0;
  hue = 0;
  seed = 0;
  place(e, t, o, s, n) {
    this.center.set(e, 0, t), this.rotation = o, this.hue = s, this.seed = n;
  }
  volume(e, t, o, s, n, a, l, c = 0) {
    const d = s / 2, p = a / 2, v = Math.min(d * 0.84, p * 0.84, c), m = v ? [[v - d, p], [d - v, p], [d, p - v], [d, v - p], [d - v, -p], [v - d, -p], [-d, v - p], [-d, p - v]] : [[-d, p], [d, p], [d, -p], [-d, -p]], b = Math.cos(this.rotation), u = Math.sin(this.rotation), f = (y, M, A, R, S, $) => {
      const [T, P] = m[y];
      this.positions.push(this.center.x + (e + T) * b + (o + P) * u, t + M, this.center.z + (o + P) * b - (e + T) * u), this.uvs.push(A, R), this.faces.push(S, n, $ + this.hue * 0.1, this.seed);
    }, w = m.length;
    for (let y = 0; y < w; y++) {
      const M = (y + 1) % w, A = this.positions.length / 3, R = Math.hypot(m[y][0] - m[M][0], m[y][1] - m[M][1]), S = l === Zs && y !== 0 ? Pe : l;
      f(y, -n / 2, 0, 0, R, S), f(M, -n / 2, 1, 0, R, S), f(M, n / 2, 1, 1, R, S), f(y, n / 2, 0, 1, R, S), this.indices.push(A, A + 1, A + 2, A, A + 2, A + 3);
    }
    for (const y of [-1, 1]) {
      const M = this.positions.length / 3;
      for (let A = 0; A < w; A++) f(A, y * n / 2, 0.5 + m[A][0] / s, 0.5 + m[A][1] / a, s, l === ko ? ko : Pe);
      for (let A = 1; A < w - 1; A++) this.indices.push(M, M + A + (y < 0 ? 1 : 0), M + A + (y < 0 ? 0 : 1));
    }
  }
  build(e) {
    const t = new h.BufferGeometry();
    t.setAttribute("position", new h.Float32BufferAttribute(this.positions, 3)), t.setAttribute("uv", new h.Float32BufferAttribute(this.uvs, 2)), t.setAttribute("wall", new h.Float32BufferAttribute(this.faces, 4)), t.setIndex(this.indices), t.computeVertexNormals();
    const o = new h.Mesh(t, e);
    return o.matrixAutoUpdate = !1, o;
  }
}
const tr = [[-40, -12, 16, 12, 32, 0, 0.32], [38, -14, 14, 13, 46, 0, 0.36], [-26, -40, 12, 11, 26, 1, 0], [24, -41, 13, 10, 37, 1, 0.41], [-8, -46, 10, 9, 10, 0, 0], [43, 8, 15, 12, 19, 1, 0], [-41, 12, 12, 11, 43, 2, 0.48], [37, 30, 12, 10, 31, 2, 0], [-29, 37, 14, 12, 19, 1, 0.37], [16, 44, 16, 11, 48, 0, 0.36], [-8, 43, 11, 10, 32, 2, 0], [-45, -30, 9, 8, 49, 0, 0]];
function ir(i, e) {
  const t = new h.ShaderMaterial({ vertexShader: er, fragmentShader: Qa, uniforms: { sky: { value: e }, time: { value: 0 }, detail: { value: !0 } } });
  let o = 21685;
  const s = () => (o = Math.imul(1664525, o) + 1013904223 >>> 0) / 4294967296, n = new so(), a = new so(), l = new so();
  function c(v, m, b, u, f, w, y, M) {
    const A = v === n, R = -52, S = w - R, $ = u * (0.045 + s() * 0.099), T = f / 2, P = u / 2 - $;
    v.place(m, b, Math.atan2(-m, -b) + (s() - 0.5) * 0.51, y, s() * 60);
    const E = v.volume.bind(v);
    E(0, w - S / 2, 0, u, S, f, us, $);
    const z = s() < 0.5 ? 1 : -1, x = w + 1 + s() * 5;
    E(z * u * 0.39, (x + R) * 0.5, -f * 0.13, u * 0.31, x - R, f * 0.62, Pe, 0.38), E(z * u * 0.547, w * 0.54, -f * 0.12, 0.16, w * 0.97, f * 0.19, xi), E(0, w + 0.33, 0, u + 0.55, 0.7, f + 0.55, Pe, $ + 0.1), E(0, w + 1.6, -f * 0.09, u * 0.62, 2.1, f * 0.61, xi, 0.32), E(0, w + 2.94, -f * 0.09, u * 0.65, 0.62, f * 0.63, Pe, 0.4);
    for (const g of [-1, 1]) {
      E(g * P, w - S * 0.5, T, 0.44, S, 0.62, Pe);
      const k = w * (0.43 + 0.64 * s());
      E(g * P, w - k * 0.5 - 0.5, T + 0.322, 0.105, k, 0.07, Zt), A && (E(g * u * 0.5, w - S * 0.5, -f * 0.18, 0.55, S, 0.54, Pe), E(g * (u * 0.5 + 0.29), w * 0.25, -f * 0.18, 0.08, w + 8, 0.15, Zt));
    }
    for (let g = w - 8 - s() * 6; g > -18; g -= 11 + s() * 9) E(0, g, 0, u + 0.64, 0.55, f + 0.64, Pe, $ + 0.12), E(0, g - 0.79, 0, u + 0.22, 1.08, f + 0.22, xi, $ + 0.05), A && (E(0, g - 1.42, 0, u + 0.52, 0.16, f + 0.52, Pe, $ + 0.12), E(-z * u * 0.17, g + 0.27, T + 0.35, u * 0.32, 0.065, 0.08, Zt));
    if (A) {
      for (let g = -2; g <= 2; g++) {
        const k = P * g * 0.34;
        E(k, w - S * 0.5, T, 0.115, S, 0.37, Pe), E(u / 2, w - S * 0.5, g * f * 0.13, 0.33, S, 0.12, Pe);
      }
      for (let g = 0; g < 5; g++) E((s() - 0.5) * u * 0.67, w + 1.24, T * 0.79, 0.94, 1.25, 1.1, xi, 0.08);
    }
    for (let g = 0; g < (A ? 5 : 2); g++) {
      const k = (s() - 0.5) * u * 0.72, C = (s() - 0.5) * f * 0.55, B = w + 4 + s() * (g === 0 ? 10 : 4);
      E(k, (w + B) / 2, C, 0.106, B - w, 0.106, Pe), E(k, w + 2.54, C, 0.34, 4.35, 0.34, Pe), g < 2 && E(k, B, C, 0.19, 0.28, 0.19, ko);
    }
    if (M) {
      const g = u * M, k = g * 3.82, C = -z * (P - g / 2 - 0.62), B = w - k / 2 - 3.2;
      E(C, B, T + 0.53, g + 0.52, k + 0.72, 0.72, Pe, 0.14), E(C, B, T + 0.97, g, k, 0.18, Zs);
      for (const _ of [-1, 1]) E(C + _ * (g * 0.5 + 0.12), B, T + 0.95, 0.075, k + 0.32, 0.1, Zt), E(C, B + _ * (k * 0.5 + 0.12), T + 0.88, g + 0.6, 0.12, 0.43, Pe);
    }
  }
  for (const [v, m, b, u, f, w, y] of tr) c(n, v, m, b, u, f, w, y);
  for (let v = 0; v < 25; v++) {
    const m = (v + 0.18 * s()) * Math.PI * 2 / 25, b = 62 + s() * 2.5, u = Math.cos(m) > 0.9 ? [17, 45, 21, 30][v % 4] : 13 + s() ** 1.3 * 45;
    c(a, Math.sin(m) * b, -Math.cos(m) * b, 9 + s() * 4, 7 + s() * 3, u, v % 3, v % 4 === 1 ? 0.37 : 0);
  }
  for (let v = 0; v < 34; v++) {
    const m = (v + 0.32 * s()) * Math.PI * 2 / 34, b = 101 + s() * 30;
    if (Math.cos(m) > 0.94 && Math.sin(m) < 0.12) continue;
    const u = 14 + s() ** 1.8 * 66;
    c(l, Math.sin(m) * b, -Math.cos(m) * b, 9 + s() * 8, 9 + s() * 6, u, v % 3, v % 6 === 0 ? 0.34 : 0);
  }
  for (const [v, m, b, u, f] of [[-40, -12, -41, 12, 14], [38, -14, 43, 8, 10], [16, 44, -8, 43, 21], [-26, -40, -8, -46, 6]]) {
    const w = Math.hypot(b - v, u - m);
    n.place((v + b) / 2, (m + u) / 2, Math.atan2(m - u, b - v), 0, s() * 60), n.volume(0, f, 0, w, 2.6, 3, us);
    for (const y of [-1, 1]) n.volume(0, f + 1.4 * y, 0, w, 0.31, 3.8, Pe), n.volume(0, f - 1.44, y * 1.93, w, 0.09, 0.08, Zt);
    for (let y = 0; y < w; y += 2.8) n.volume(y - w / 2, f, 0, 0.21, 2.8, 3.6, Pe);
  }
  const d = l.build(t), p = [n.build(t), a.build(t), d];
  return p.forEach((v, m) => v.renderOrder = 10 + m), i.add(...p), (v, m) => {
    t.uniforms.time.value = v, t.uniforms.detail.value = m >= 2, d.visible = m > 0;
  };
}
const or = `varying vec3 vDir;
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
`, sr = `attribute vec3 surface;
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
`, nr = `uniform sampler2D concrete, service, asphalt, plate, reflectionTex;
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
`, Te = 1055268, Re = 4808049, Bt = 13368360, Qt = 11336703, Qs = new h.BoxGeometry(), ar = new h.CylinderGeometry(1, 1, 1, 10);
function Mi(i, e = !1) {
  const t = [];
  function o(l, c) {
    const d = new h.Color(c).multiplyScalar(e ? 3.7 : 1), p = new h.BufferAttribute(new Float32Array(l.attributes.position.count * 3), 3);
    for (let v = 0; v < p.count; v++) p.setXYZ(v, d.r, d.g, d.b);
    l.setAttribute("color", p), t.push(l);
  }
  function s(l, c, d, p, v, m, b, u = 0, f = 0) {
    o(Qs.clone().scale(p, v, m).rotateZ(u).rotateX(f).translate(l, c, d), b);
  }
  function n(l, c, d, p, v, m, b = 0) {
    o(ar.clone().scale(p, v, p).rotateX(b).translate(l, c, d), m);
  }
  function a() {
    const l = e ? new h.MeshBasicMaterial({ vertexColors: !0 }) : new h.MeshStandardMaterial({ vertexColors: !0, metalness: 0.6, roughness: 0.43 });
    i.add(new h.Mesh(ht(t), l));
  }
  return { box: s, cylinder: n, finish: a };
}
function rr(i, e, t, o, s, n, a) {
  const l = document.createElement("canvas");
  l.width = 512, l.height = 192;
  const c = l.getContext("2d");
  c.fillStyle = a ? "#dbeaf3" : "#0a1a21", c.textAlign = "center", c.font = "italic 1000 155px Arial", c.fillText(e, 256, 150, 500);
  for (let v = 0; v < 3400; v++) c.clearRect(Math.random() * 512, Math.random() * 192, Math.random() * 4, Math.random() * 2);
  const d = new h.CanvasTexture(l);
  d.colorSpace = h.SRGBColorSpace;
  const p = new h.Mesh(new h.PlaneGeometry(n, n * 0.375), new h.MeshBasicMaterial({ map: d, transparent: !0, opacity: 0.67, depthWrite: !1 }));
  p.position.set(t, o, s), i.add(p);
}
function lr(i) {
  const e = [];
  for (let c = 0; c < 8e3; c++) {
    const d = Math.random() * 68 - 34, p = Math.random() * 39, v = Math.random() * 68 - 34;
    e.push(d, p, v, d + 0.018, p + 0.22, v);
  }
  const t = new h.BufferGeometry();
  t.setAttribute("position", new h.Float32BufferAttribute(e, 3));
  const o = new h.LineSegments(t, new h.ShaderMaterial({ uniforms: { time: { value: 0 } }, transparent: !0, depthWrite: !1, blending: h.AdditiveBlending, vertexShader: `uniform float time;varying float fade;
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
  function n(c, d, p, v, m, b = 1) {
    const u = new h.Color(d).multiplyScalar(b), f = new h.BufferAttribute(new Float32Array(c.attributes.position.count * 3), 3);
    for (let w = 0; w < f.count; w++) f.setXYZ(w, u.r, u.g, u.b);
    c.setAttribute("color", f), s.push(c.translate(p, v, m));
  }
  n(new _t(1.86, 0.54, 4.52, 1, 0.235), 4613242, 0, 0, 0), n(new _t(1.58, 0.65, 2.77, 2, 0.315).rotateX(0.09), 730424, 0, 0.37, -0.14), n(new _t(1.35, 0.085, 1.56, 1, 0.041), 4086122, 0, 0.698, -0.34);
  for (const c of [-1, 1]) {
    n(new _t(0.33, 0.31, 3.8, 1, 0.14), 1188660, c * 0.91, 0.06, 0), n(new h.BoxGeometry(0.061, 0.053, 2.45).toNonIndexed(), 7728639, c * 1.08, 0.12, 0.17, 2.1), n(new h.BoxGeometry(0.67, 0.112, 0.12).toNonIndexed(), 12188159, c * 0.48, 0.055, 2.239, 5.3), n(new h.BoxGeometry(0.73, 0.135, 0.12).toNonIndexed(), 16729374, c * 0.48, 0.062, -2.238, 5), n(new h.BoxGeometry(0.12, 0.37, 0.87).rotateX(0.25).toNonIndexed(), 2309450, c * 0.83, 0.346, -1.81);
    for (const d of [-1.34, 1.28]) n(new h.CylinderGeometry(0.442, 0.35, 0.48, 10).toNonIndexed(), 1452343, c * 0.94, -0.182, d), n(new h.CylinderGeometry(0.34, 0.32, 0.115, 10).toNonIndexed(), 3788799, c * 0.94, -0.438, d, 3.8);
  }
  const a = new h.InstancedMesh(ht(s), new h.MeshBasicMaterial({ vertexColors: !0 }), 24);
  a.frustumCulled = !1, a.instanceMatrix.setUsage(h.DynamicDrawUsage);
  const l = new h.Object3D();
  return i.add(a), (c, d) => {
    if (o.material.uniforms.time.value = c, o.visible = d > 0, t.setDrawRange(0, [0, 3200, 8500, 13e3, 16e3][d]), a.visible = d > 0, !!a.visible) {
      a.count = [0, 12, 18, 22, 24][d];
      for (let p = 0; p < a.count; p++) {
        const v = p % 2 ? 1 : -1, m = p * 3.114 + c * v * (0.09 + 0.018 * (p % 4)), b = 76 + p * 0.59;
        l.position.set(b * Math.cos(m), 7 + p * 19 % 28, b * Math.sin(m)), l.rotation.set(0.012 * Math.cos(m * 5), -m + (v < 0 ? Math.PI : 0), v * 0.085, "YXZ"), l.scale.setScalar(0.9 + p % 3 * 0.125), l.updateMatrix(), a.setMatrixAt(p, l.matrix);
      }
      a.instanceMatrix.needsUpdate = !0;
    }
  };
}
function cr(i, e, t) {
  i.fog = new h.FogExp2(5667986, 95e-4);
  const o = new h.TextureLoader().load("/skyline.webp");
  o.colorSpace = h.SRGBColorSpace, o.wrapS = h.MirroredRepeatWrapping;
  const s = new h.Scene();
  i.add(s);
  const n = ir(s, o), a = new h.WebGLCubeRenderTarget(384, { generateMipmaps: !0, minFilter: h.LinearMipmapLinearFilter }), l = new h.CubeCamera(0.35, 380, a);
  l.position.y = 7;
  const c = new Za();
  let d = !1;
  t.domElement.addEventListener("webglcontextrestored", () => {
    d = !1, c.invalidate();
  });
  const p = Array.from({ length: 4 }, () => {
    const E = new h.Texture();
    return E.wrapS = E.wrapT = h.RepeatWrapping, E.colorSpace = h.SRGBColorSpace, E.anisotropy = 8, E;
  });
  new h.ImageLoader().load("/materials.webp", (E) => {
    const z = Math.floor(E.width / 2), x = Math.floor(E.height / 2);
    p.forEach((g, k) => {
      const C = document.createElement("canvas");
      C.width = z, C.height = x, C.getContext("2d").drawImage(E, k % 2 * z, Math.floor(k / 2) * x, z, x, 0, 0, z, x), g.image = C, g.needsUpdate = !0;
    });
  });
  const v = new h.Mesh(new h.SphereGeometry(290, 32, 20), new h.ShaderMaterial({ uniforms: { city: { value: o }, time: { value: 0 }, horizon: { value: new h.Color(4548745) } }, vertexShader: Kn, fragmentShader: or, side: h.BackSide, depthWrite: !1 }));
  v.renderOrder = 13, s.add(v), i.add(new h.HemisphereLight(12446207, 3298421, 1.4));
  const m = new h.DirectionalLight(16760982, 2.4);
  m.position.copy(c.direction), i.add(m);
  const b = new h.DirectionalLight(6933247, 1.15);
  b.position.set(1, 1, 1), i.add(b);
  const u = new h.ShaderMaterial({ uniforms: { ...c.uniforms, guideColor: { value: new h.Color(Bt) }, buildings: { value: null }, ready: { value: !1 }, concrete: { value: p[0] }, service: { value: p[1] }, asphalt: { value: p[2] }, plate: { value: p[3] }, reflectionTex: { value: e.reflection.texture }, dimensions: { value: new h.Vector2() }, reflectScene: { value: !0 }, time: { value: 0 } }, vertexShader: sr, fragmentShader: nr }), f = new h.Group();
  i.add(f), i.onBeforeRender = (E) => {
    const z = E.getRenderTarget();
    u.uniforms.reflectionTex.value = z === e.reflection ? null : e.reflection.texture, z && u.uniforms.dimensions.value.set(z.width, z.height);
  };
  const w = new h.ShaderMaterial({ vertexShader: Yn, fragmentShader: Jn, uniforms: { time: { value: 0 } } }), y = new h.Group();
  i.add(y);
  let M;
  function A(E, z) {
    const { blocks: x, pads: g } = z ?? xt, k = [], { box: C, cylinder: B, finish: _ } = Mi(E), U = Mi(E, !0), re = Mi(f), me = Mi(f, !0), Ce = new h.ShaderMaterial({ transparent: !0, depthWrite: !1, uniforms: {}, vertexShader: "varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}", fragmentShader: "varying vec2 v;void main(){vec2 a=abs(v-.5)*2.;gl_FragColor=vec4(.0,.004,.01,.9*(1.-smoothstep(.65,1.,max(a.x,a.y))));}" }), O = z ? new h.Color(z.accent).getHex() : Bt, he = z?.platforms.length ?? 11;
    if (x.forEach(({ x: H, z: F, w: I, d: G, top: Y, bottom: ie }, ge) => {
      const se = Y - ie, Wo = ge % 3 === 2 || ge === 11 || ge === 1, Lt = Qs.clone().scale(I, se, G).translate(H, Y - se / 2, F), gi = new h.BufferAttribute(new Float32Array(Lt.attributes.position.count * 3), 3);
      for (let W = 0; W < gi.count; W++) {
        const J = Lt.attributes.normal, je = Math.abs(J.getY(W));
        gi.setXYZ(W, J.getX(W) ? G : I, je ? G : se, je ? ge || z ? 3 : 2 : Number(Wo));
      }
      if (Lt.setAttribute("surface", gi), Lt.setAttribute("route", new h.BufferAttribute(new Float32Array(gi.count).fill(ge > 0 && ge < he ? 1 : 0), 1)), !z && ge === 0) {
        f.add(new h.Mesh(Lt, u));
        return;
      }
      if (k.push(Lt), !z && !ie) {
        const W = new h.Mesh(new h.PlaneGeometry(I + 2, G + 2), Ce);
        W.position.set(H, 0.012, F), W.rotation.x = -Math.PI / 2, f.add(W);
      }
      C(H, Y - 0.15, F, I + 0.077, 0.218, G + 0.077, Te), C(H, Y - 0.044, F, I + 0.11, 0.056, G + 0.11, Re);
      const dt = z ? ge >= he ? z.difficulty === "Local" ? 7970252 : 16726036 : ge === he - 1 ? Bt : O : ge <= 10 ? Bt : Qt;
      if (z) {
        z.difficulty !== "Local" && C(H, ie - 0.19, F, I * 0.88, 0.38, G * 0.88, Te);
        for (const W of [-1, 1]) z.difficulty !== "Local" && C(H + W * I * 0.33, ie - 0.48, F, 0.32, 0.32, G * 0.82, Re), z.difficulty !== "Local" && U.box(H + W * I * 0.33, ie - 0.65, F, 0.066, 0.025, G * 0.65, dt), U.box(H + W * (I * 0.5 - 0.16), Y + 9e-3, F, 0.053, 0.015, G - 0.27, dt), U.box(H, Y + 9e-3, F + W * (G * 0.5 - 0.16), I - 0.27, 0.015, 0.053, dt);
        if (ge < he - 1 && !z.launches.includes(ge)) {
          const W = Ei(z.platforms[ge], z.platforms[ge + 1]), J = new h.Shape();
          J.moveTo(-0.87, -0.57);
          for (const [K, fe] of [[0, 0.22], [0.87, -0.57], [0.87, -0.14], [0, 0.65], [-0.87, -0.14]]) J.lineTo(K, fe);
          const je = new h.ShapeGeometry(J), ye = new h.MeshBasicMaterial({ color: new h.Color(dt).multiplyScalar(1.7) });
          for (const K of [-0.42, 0.42]) {
            const fe = new h.Mesh(je, ye);
            fe.rotation.order = "YXZ", fe.rotation.set(-Math.PI / 2, W, 0), fe.position.set(H - Math.sin(W) * K, Y + 0.026, F - Math.cos(W) * K), E.add(fe);
          }
        }
      }
      for (const W of [-1, 1]) {
        const J = F + W * (G / 2 + 0.047), je = H + W * (I / 2 + 0.047);
        if (U.box(H, Y - 0.11, J, I * 0.88, 0.034, 0.024, dt), U.box(je, Y - 0.11, F, 0.024, 0.034, G * 0.83, dt), !(se < 1)) {
          if (C(H, ie + 0.16, J, I, 0.32, 0.11, Te), C(je, ie + 0.16, F, 0.11, 0.32, G, Te), C(H, ie + 0.33, J, I, 0.04, 0.12, Re), se <= 1.26) {
            C(H, Y - 0.34, J, I - 0.16, 0.095, 0.096, Re);
            const ye = I > G ? I : G;
            for (let K = -2; K <= 2; K++) I > G ? C(H + ye * 0.13 * K, Y - 0.35, J + W * 0.06, 0.135, 0.17, 0.034, 14854722, -0.49) : C(je + W * 0.06, Y - 0.35, F + ye * 0.13 * K, 0.034, 0.17, 0.135, 14854722, 0, -0.49);
            for (const K of [-1, 1]) I > G ? C(H + I * 0.39 * K, 0.116, J, 0.4, 0.232, 0.31, Re) : C(je, 0.116, F + G * 0.39 * K, 0.31, 0.232, 0.4, Re);
          }
          for (const ye of [-1, 1]) {
            const K = H + (I / 2 - 0.14) * ye;
            C(K, ie + se / 2, J, 0.29, se - 0.15, 0.105, Re), C(K, ie + se / 2, J, 0.21, se - 0.18, 0.13, Te), U.box(K, Y - 0.46, J, 0.06, 0.33, 0.15, dt), U.box(K, ie + 0.19, J, 0.09, 0.11, 0.15, 16736305);
            for (let fe = 0.6; fe < se - 0.4; fe += 1.36) {
              C(K, ie + fe, J, 0.27, 0.11, 0.145, Re);
              for (const Yt of [-1, 1]) B(K + 0.083 * Yt, ie + fe, J + W * 0.084, 0.024, 0.038, 9018019, Math.PI / 2);
            }
          }
          if (I > 3 && se > 2) {
            const ye = H + I * 0.33;
            C(ye, Y - 0.71, J, 0.74, 0.72, 0.126, Re), C(ye, Y - 0.71, J + W * 0.05, 0.66, 0.64, 0.059, 528150);
            for (let K = 0; K < 6; K++) C(ye, Y - 0.47 - K * 0.094, J + W * 0.109, 0.61, 0.027, 0.108, 5333357, 0, W * 0.44);
            C(ye, Y - 0.32, J + W * 0.057, 0.82, 0.054, 0.204, Te);
            for (const K of [-1, 1]) B(ye + K * 0.347, Y - 0.69, J + W * 0.076, 0.021, 0.036, 10266278, Math.PI / 2);
            for (let K = 0; K < 5; K++) C(H - I * 0.32 + K * 0.103, ie + 0.165, J + W * 0.06, 0.039, 0.19, 0.019, 15054135, -0.41);
          }
          if (se > 2.65 && I >= 4) {
            const ye = H - I * 0.5 + 0.58;
            C(ye, ie + se * 0.5, J, 0.44, se - 0.63, 0.046, 2504261);
            for (const fe of [-1, 1]) {
              const Yt = ye + fe * 0.091;
              B(Yt, ie + se * 0.5, J + W * 0.099, 0.053, se - 0.79, fe === 1 ? 6912384 : 3491925);
              for (let bi = 0.49; bi < se - 0.39; bi += 1.36) B(Yt, ie + bi, J + W * 0.099, 0.068, 0.084, Te), B(Yt, ie + bi + 0.034, J + W * 0.099, 0.07, 0.018, 10528934);
            }
            const K = ie + 1.23;
            C(ye, K, J + W * 0.108, 0.48, 0.68, 0.189, Te), C(ye, K, J + W * 0.202, 0.398, 0.58, 0.051, 4610404), C(ye, K + 0.07, J + W * 0.231, 0.287, 0.28, 0.036, Te);
            for (let fe = 0; fe < 3; fe++) U.box(ye - 0.077 + 0.077 * fe, K + 0.083, J + W * 0.252, 0.033, 0.098, 0.019, fe ? Qt : 16741939);
            for (const fe of [-1, 1]) B(ye + fe * 0.14, K - 0.197, J + W * 0.234, 0.021, 0.031, 9213851, Math.PI / 2);
          }
          if (se > 2 && G > 2.8) for (const ye of [-1, 1]) {
            const K = F + ye * (G * 0.5 - 0.25);
            C(je, ie + se * 0.5, K, 0.105, se - 0.36, 0.23, Te), C(je + W * 0.059, ie + se * 0.5, K, 0.064, se - 0.55, 0.094, Re);
            for (let fe = 0.55; fe < se - 0.31; fe += 1.66) C(je + W * 0.063, ie + fe, K, 0.118, 0.098, 0.28, Re);
          }
          se > 4 && (C(je, ie + se * 0.5, F - G * 0.29, 0.13, se - 0.25, 0.36, Te), U.box(je, ie + se * 0.5, F - G * 0.29, 0.15, se * 0.61, 0.046, ge % 2 ? Qt : 16738092));
        }
      }
      if (se > 1.3 && rr(E, z && ge >= he ? "X" : z && ge === he - 1 ? "END" : !z && ge === 11 ? "PF" : String(ge).padStart(2, "0"), H, Math.max(ie + se * 0.5, Y - 2.5), F + G * 0.5 + 0.027, Math.min(I * 0.55, 4, se * 2.15), Wo), se > 4) {
        for (let W = 1; W < (se - 0.38) / 3; W++) C(H, Y - W * 3, F, I + 0.033, 0.09, G + 0.033, Te), C(H, Y - W * 3 + 0.039, F, I + 0.047, 0.024, G + 0.047, Re);
        for (const W of [-1, 1]) for (let J = 0; J < 2; J++) U.box(H + 0.26 * W, Y - 0.64 - J * 0.27, F + G / 2 + 0.045, 0.59, 0.056, 0.03, dt, -W * 0.48);
      }
    }), E.add(new h.Mesh(ht(k), u)), !z) for (const H of [-1, 1]) {
      me.box(26.65 * H, 0.012, 0, 0.085, 0.018, 60, 16737826), me.box(0, 0.012, 29.65 * H, 54, 0.018, 0.085, 16737826), re.box(2.03 * H, 0.014, 14, 0.118, 0.017, 16, Re);
      for (let F = 0; F < 8; F++) me.box(2.03 * H, 0.027, 9 + F * 1.68, 0.041, 0.013, 0.59, Qt);
      for (const F of [-32, 33]) {
        const I = H * 24;
        C(I, -7, F, 0.6, 50, 0.6, Te), C(I, 17, F, 0.72, 1.5, 0.72, Re), C(I, 20, F, 0.085, 9, 0.085, Te), U.box(I, 24.5, F, 0.15, 0.23, 0.15, 16720906), C(I - H * 4, 15, F, 9, 0.24, 0.35, Te), U.box(I - H * 6, 14.9, F, 3.8, 0.09, 0.38, Qt);
        for (let G = 0; G < 3; G++) {
          const Y = new h.CatmullRomCurve3([new h.Vector3(I, 16 + G * 0.55, F), new h.Vector3(I + H * 6, 8 + G * 1.62, 0), new h.Vector3(I, 15 + G * 0.92, -F)]);
          E.add(new h.Mesh(new h.TubeGeometry(Y, 24, 0.04, 5), new h.MeshBasicMaterial({ color: Te })));
        }
      }
    }
    for (const { x: H, y: F, z: I } of g) {
      C(H, F + 0.028, I, 3.6, 0.056, 3.6, Te);
      const G = new h.Mesh(new h.PlaneGeometry(3.35, 3.35), w);
      if (G.rotation.order = "YXZ", G.rotation.x = -Math.PI * 0.5, z) {
        const Y = z.launches[z.pads.findIndex((ie) => ie.x === H && ie.z === I)];
        G.rotation.y = Ei(z.platforms[Y], z.checkpoints[Y]);
      }
      G.position.set(H, F + 0.06, I), E.add(G);
      for (const Y of [-1, 1]) {
        C(H + 1.77 * Y, F + 0.08, I, 0.113, 0.11, 3.54, Re);
        for (let ie = -1; ie < 2; ie++) U.box(H + 1.77 * Y, F + 0.1, I + 1.2 * ie, 0.12, 0.1, 0.4, Bt);
      }
    }
    _(), U.finish(), z || (re.finish(), me.finish());
  }
  function R(E) {
    if (y.children.length && M === E) return;
    M = E, c.layout((E ?? xt).blocks), u.uniforms.guideColor.value.set(E?.accent ?? Bt);
    const z = (x) => {
      x instanceof h.Mesh && (x.geometry.dispose(), !(x.material === u || x.material === w) && (x.material.map?.dispose(), x.material.dispose()));
    };
    for (const x of [y, f]) x.traverse(z), x.clear();
    A(y, E), E && Ya(y, E), v.material.uniforms.horizon.value.set(E?.accent ?? 4548745), d = !1, m.color.set(E?.accent ?? 16760982).lerp(new h.Color(16768956), E ? 0.36 : 0), b.color.set(E ? 16770766 : 6933247);
  }
  const S = new h.Group(), $ = new h.Mesh(new h.TorusGeometry(1.19, 0.031, 6, 56), new h.MeshBasicMaterial({ color: new h.Color(13893415).multiplyScalar(3) }));
  S.add($);
  const T = new h.Mesh(new h.TorusGeometry(1.28, 0.014, 5, 45, Math.PI * 1.55), new h.MeshBasicMaterial({ color: 16449503 }));
  S.add(T), i.add(S);
  const P = lr(i);
  return { ground: f, setCourse: R, update(E, z, x) {
    if (c.update(t, x), P(E, x), n(E, x), v.material.uniforms.time.value = E, !d && o.image) {
      const k = t.autoClear;
      t.autoClear = !0;
      try {
        l.update(t, s), i.environment = a.texture, i.environmentIntensity = 0.58, u.uniforms.buildings.value = a.texture, u.uniforms.ready.value = d = !0;
      } finally {
        t.autoClear = k;
      }
    }
    if (u.uniforms.reflectScene.value = !M && x >= 2, u.uniforms.time.value = w.uniforms.time.value = E, S.visible = z >= 0, !S.visible) return;
    const g = (M ?? xt).checkpoints[z];
    S.position.set(g.x, g.top + 1.32, g.z), S.rotation.y = M ? Ei(M.platforms[z], g) : Math.sin(E * 1.6) * 0.38, T.rotation.z = E * 2;
  } };
}
class hr {
  model = new h.Group();
  plates = [];
  raycaster = new h.Raycaster();
  white = new h.Color(15003373);
  constructor() {
    const e = new h.MeshStandardMaterial({ color: 4739421, roughness: 0.48, metalness: 0.58 }), t = [15859505, 1383200, 16736314, 1318446];
    for (const [o, s, n] of [[-8, 1.58, 28], [-5, 2.52, 27], [-3, 3.54, 27.5], [0, 2.99, 27.5], [3, 3.54, 27.5], [5, 2.52, 27], [8, 1.58, 28]]) {
      const a = Math.abs(o) <= 3 ? 2 : 0, l = new h.Group();
      l.position.set(o, s, n), l.rotation.y = Math.atan2(-o, 21 - n);
      const c = new h.Mesh(new h.BoxGeometry(0.115, s - a, 0.16), e);
      c.position.set(0, -(s - a) * 0.5, -0.11);
      const d = new h.Mesh(new h.CylinderGeometry(0.63, 0.63, 0.123, 48), e);
      d.rotation.x = Math.PI / 2, d.position.z = -0.064;
      const p = new h.Mesh(new h.CircleGeometry(0.586, 56), new h.MeshBasicMaterial({ color: this.white }));
      l.add(c, d, p);
      for (let v = 0; v < 4; v++) {
        const m = new h.Mesh(new h.RingGeometry([0, 0.148, 0.315, 0.5][v], [0.124, 0.273, 0.454, 0.56][v], 48), new h.MeshBasicMaterial({ color: t[v] }));
        m.position.z = 6e-3, p.add(m);
      }
      this.model.add(l), this.plates.push(p);
    }
  }
  contact(e, t) {
    return this.raycaster.ray.copy(e), this.raycaster.far = t, this.raycaster.intersectObjects(this.plates, !1)[0];
  }
  shoot(e, t) {
    const o = this.contact(e, t);
    if (!o) return;
    const s = this.plates.find((a) => a === o.object), n = s.getWorldPosition(new h.Vector3()).distanceTo(o.point);
    return s.material.color.setRGB(1, 0.08, 8e-3), s.scale.setScalar(0.87), { distance: o.distance, points: n < 0.128 ? 10 : n < 0.3 ? 5 : n < 0.48 ? 3 : 1 };
  }
  update(e) {
    for (const t of this.plates) t.scale.setScalar(Math.min(1, t.scale.x + e * 0.75)), t.material.color.lerp(this.white, 1 - Math.exp(-e * 5));
  }
}
function ms(i, e) {
  if (i.grounded || i.climbing) return 0;
  const t = Math.min(1, Math.abs(i.vy) / 18), o = Math.min(1, Math.hypot(i.vx, i.vz) / 10);
  return (0.041 + t * 0.032 + o * 0.013) * (1 - 0.3 * e);
}
function dr(i, e = Math.random) {
  if (!i) return { x: 0, y: 0 };
  const t = e() * Math.PI * 2, o = Math.sqrt(e()) * i;
  return { x: o * Math.cos(t), y: o * Math.sin(t) };
}
function pr(i, e, t, o = Math.random) {
  const s = dr(i, o), n = [s];
  if (t === 1) return n;
  const a = o() * Math.PI * 2;
  for (let l = 1; l < t; l++) {
    const c = a + Math.PI * 2 * (l - 1 + 0.52 * o()) / (t - 1), d = e * Math.sqrt(0.045 + 0.955 * o());
    n.push({ x: s.x + Math.cos(c) * d, y: s.y + Math.sin(c) * d });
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
`, vs = `// Estimate ambient visibility around each visible surface, in view-space metres.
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
`, en = () => typeof matchMedia == "function" && (matchMedia("(hover: none) and (pointer: coarse)").matches || new URLSearchParams(location.search).has("touch")), Tt = { quality: 2, resolution: 0, pixelScale: 100, blur: !1, fps: !1 }, ur = { ...Tt, quality: 1, resolution: 720 }, xo = () => en() ? Math.min(2, devicePixelRatio) : devicePixelRatio, mr = [r("Low"), r("Medium"), r("High"), r("Ultra"), r("Cinematic")], fr = [0, 540, 720, 900, 1080, 1440, 2160];
function Mo(i, e, t, o) {
  const s = e / t, n = i.resolution || t * o, a = Math.round(Math.min(n * i.pixelScale / 100, 4096 / Math.max(1, s)));
  return { w: Math.round(a * s), h: a };
}
const no = "varying vec2 vUv; void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}";
class vr {
  constructor(e) {
    this.renderer = e, e.debug.onShaderError = (o, s, n, a) => {
      (o.getShaderSource(a) ?? "").includes("#define SHADER_NAME PFPost") && (this.bypass = !0), console.error("Shader compilation failed", o.getProgramInfoLog(s), o.getShaderInfoLog(n), o.getShaderInfoLog(a));
    };
    const t = e.extensions.has("EXT_color_buffer_float") ? h.HalfFloatType : h.UnsignedByteType;
    this.color = new h.WebGLRenderTarget(1, 1, { type: t, depthTexture: new h.DepthTexture(1, 1) }), this.bright = new h.WebGLRenderTarget(1, 1, { type: t, depthBuffer: !1 }), this.post = new h.ShaderMaterial({ name: "PFPostComposite", vertexShader: no, fragmentShader: fs, depthTest: !1, depthWrite: !1, uniforms: { frame: { value: this.color.texture }, depthMap: { value: this.color.depthTexture }, visibility: { value: this.visibility.texture }, shadows: { value: !1 }, cinematic: { value: !1 }, cameraWorld: { value: new h.Matrix4() }, inverseProjection: { value: new h.Matrix4() }, contactPixel: { value: new h.Vector2() }, glow: { value: this.bright.texture }, pixel: { value: new h.Vector2() }, previousFromClip: { value: new h.Matrix4() }, time: { value: 0 }, motionBlur: { value: !1 }, bloom: { value: !0 } } }), this.contact = new h.ShaderMaterial({ name: "PFPostContact", vertexShader: no, fragmentShader: vs, depthTest: !1, depthWrite: !1, uniforms: { depthMap: this.post.uniforms.depthMap, pixel: this.post.uniforms.pixel, inverseProjection: this.post.uniforms.inverseProjection } }), this.extract = new h.ShaderMaterial({ name: "PFPostGlow", vertexShader: no, depthTest: !1, depthWrite: !1, uniforms: { frame: this.post.uniforms.frame, pixel: this.post.uniforms.pixel }, fragmentShader: `varying vec2 vUv;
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
  screen = new h.Scene();
  plane = new h.Mesh(new h.PlaneGeometry(2, 2), new h.ShaderMaterial());
  camera = new h.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  color;
  bright;
  visibility = new h.WebGLRenderTarget(1, 1, { depthBuffer: !1, format: h.RGFormat });
  contact;
  post;
  extract;
  prev = new h.Matrix4();
  current = new h.Matrix4();
  fresh = !0;
  bypass = !/\bvoid\s+main\s*\(/.test(fs) || !/\bvoid\s+main\s*\(/.test(vs);
  settings = Tt;
  reflection = new h.WebGLRenderTarget(1, 1);
  get opticalFeed() {
    return this.bypass ? null : this.color.texture;
  }
  get renderSize() {
    return this.bypass ? r("Direct") + " · " + this.renderer.domElement.width + " × " + this.renderer.domElement.height : this.color.width + " × " + this.color.height;
  }
  mirrored = new h.PerspectiveCamera();
  waterClip = [new h.Plane(new h.Vector3(0, 1, 0), 0)];
  resize(e) {
    this.settings = { ...e };
    const { w: t, h: o } = Mo(e, innerWidth, innerHeight, xo()), s = Mo(Tt, innerWidth, innerHeight, xo());
    this.renderer.setSize(s.w, s.h, !1);
    const n = e.quality >= 3 && t * o <= 4e6 && o <= s.h ? Math.min(4, this.renderer.capabilities.maxSamples) : 0;
    this.color.samples !== n && this.color.dispose(), this.color.samples = n, this.color.setSize(t, o);
    const a = Math.max([4, 4, 3, 2, 1.35][e.quality], Math.max(t, o) / (e.quality === 4 ? 2560 : 1440));
    this.reflection.setSize(Math.ceil(t / a), Math.ceil(o / a)), this.visibility.setSize(Math.ceil(t / a), Math.ceil(o / a)), this.post.uniforms.contactPixel.value.set(1 / this.visibility.width, 1 / this.visibility.height), this.post.uniforms.cinematic.value = e.quality === 4, this.post.uniforms.shadows.value = e.quality >= 2;
    const l = e.quality === 4 ? 2 : 4;
    this.bright.setSize(Math.ceil(t / l), Math.ceil(o / l)), this.post.uniforms.pixel.value.set(1 / t, 1 / o), this.post.uniforms.bloom.value = e.quality > 0, this.fresh = !0;
  }
  render(e, t, o, s, n) {
    const a = this.renderer, l = this.settings.quality;
    if (t.updateMatrixWorld(), s.children.length && l >= 2 && t.position.y > 0.05) {
      this.mirrored.projectionMatrix.copy(t.projectionMatrix), this.mirrored.position.copy(t.position), this.mirrored.position.y = 2 * (n ?? 0) - t.position.y, this.mirrored.rotation.set(-t.rotation.x, t.rotation.y, -t.rotation.z, "YXZ"), s.visible = !1;
      const d = a.clippingPlanes;
      n !== void 0 && (this.waterClip[0].constant = -n, a.clippingPlanes = this.waterClip);
      try {
        a.setRenderTarget(this.reflection), a.clear(), a.render(e, this.mirrored);
      } finally {
        a.clippingPlanes = d, s.visible = !0;
      }
    }
    if (this.bypass) {
      a.setRenderTarget(null), a.clear(), a.render(e, t);
      return;
    }
    const c = this.post.uniforms;
    c.cameraWorld.value.copy(t.matrixWorld), c.inverseProjection.value.copy(t.projectionMatrixInverse), this.current.multiplyMatrices(t.projectionMatrix, t.matrixWorldInverse), c.previousFromClip.value.copy(this.current).invert().premultiply(this.prev), c.motionBlur.value = this.settings.blur && !this.fresh, c.time.value = o, this.prev.copy(this.current), this.fresh = !1, a.setRenderTarget(this.color), a.clear(), a.render(e, t), l >= 2 && (a.setRenderTarget(this.visibility), this.plane.material = this.contact, a.render(this.screen, this.camera)), l > 0 && (a.setRenderTarget(this.bright), this.plane.material = this.extract, a.render(this.screen, this.camera)), a.setRenderTarget(null), this.plane.material = this.post, a.render(this.screen, this.camera), this.bypass && (a.clear(), a.render(e, t));
  }
}
let Me, si, So;
function qo(i) {
  if (window.AudioContext) {
    if (!Me) {
      Me = new AudioContext(), si = Me.createGain(), si.connect(Me.destination), So = Me.createBuffer(1, Me.sampleRate * 0.5, Me.sampleRate);
      const e = So.getChannelData(0);
      for (let t = 0; t < e.length; t++) e[t] = Math.random() * 2 - 1;
    }
    Me.state === "suspended" && Me.resume(), si.gain.value = i * 0.42;
  }
}
function D(i, e, t, o, s = 0, n = !1) {
  if (!Me) return;
  const a = Me.currentTime + s, l = Me.createGain();
  if (l.connect(si), l.gain.setValueAtTime(o, a), l.gain.exponentialRampToValueAtTime(1e-4, a + t), n) {
    const c = Me.createBiquadFilter();
    c.frequency.setValueAtTime(i, a), c.frequency.exponentialRampToValueAtTime(e, a + t), c.connect(l);
    const d = Me.createBufferSource();
    d.buffer = So, d.connect(c), d.start(a), d.stop(a + t);
  } else {
    const c = Me.createOscillator();
    c.frequency.setValueAtTime(i, a), c.frequency.exponentialRampToValueAtTime(e, a + t), c.connect(l), c.start(a), c.stop(a + t);
  }
}
function Ee(i, e = 1) {
  switch (i) {
    case "click":
      D(800, 350, 0.09, 0.16), D(1200, 900, 0.055, 0.09, 0.035);
      break;
    case "fall":
      if (Me) {
        const t = Me.currentTime, o = Me.createOscillator();
        o.type = "sawtooth", o.frequency.setValueAtTime(148, t), o.frequency.exponentialRampToValueAtTime(67, t + 0.31);
        for (const [s, n] of [[510, 0.45], [1040, 0.19]]) {
          const a = Me.createBiquadFilter(), l = Me.createGain();
          a.type = "bandpass", a.Q.value = 5, a.frequency.setValueAtTime(s, t), a.frequency.linearRampToValueAtTime(s * 0.74, t + 0.28), l.gain.setValueAtTime(1e-4, t), l.gain.linearRampToValueAtTime(n, t + 0.037), l.gain.exponentialRampToValueAtTime(1e-4, t + 0.35), o.connect(a).connect(l).connect(si);
        }
        o.start(t), o.stop(t + 0.36);
      }
      D(155, 30, 0.32, 0.88), D(1850, 350, 0.35, 0.5, 0.025, !0);
      break;
    case "slide":
    case "roll":
      D(2900, 260, 0.48, 0.39, 0, !0), D(550, 85, 0.33, 0.41, 0.13, !0), i === "roll" && D(140, 46, 0.24, 0.63, 0.17);
      break;
    case "bull":
    case "head":
      D(2170, 1750, 0.19, 0.29), D(3120, 2660, 0.22, 0.21, 0.036), D(560, 1120, 0.14, 0.18, 0.06);
      break;
    case "distant":
      D(130, 56, 0.19, 0.25), D(2700, 340, 0.24, 0.28, 0, !0);
      break;
    case "pulse":
      D(1350, 120, 0.21, 0.37), D(450, 39, 0.32, 0.49), D(8700, 200, 0.15, 0.23, 0, !0);
      break;
    case "silenced":
      D(640, 110, 0.11, 0.29), D(2700, 380, 0.16, 0.22, 0, !0);
      break;
    case "rail":
      D(2200, 92, 0.43, 0.48), D(190, 44, 0.39, 0.66), D(9550, 46, 0.46, 0.59, 0, !0);
      break;
    case "pump":
    case "scatter":
      D(126, 31, 0.42, 0.89), D(8700, 220, 0.37, 0.93, 0, !0), D(3700, 260, 0.38, 0.55, 0.033, !0), D(1850, 90, 0.32, 0.28, 0.126, !0), i === "pump" && (D(4100, 950, 0.16, 0.36, 0.33, !0), D(2300, 500, 0.13, 0.42, 0.51, !0), D(655, 190, 0.11, 0.21, 0.53));
      break;
    case "shot":
      D(3600 + Math.random() * 800, 920, 0.055, 0.34, 0, !0), D(1800, 260, 0.25, 0.23, 0.107, !0), e > 5 && D(84, 26, 0.42, 0.71, 0.04), D(3400, 1200, 0.08, 0.17, 0.17, !0), D(160 - e * 8, 42, 0.23, 0.91), D(12e3, 170, 0.27, 0.87, 0, !0), D(1500, 95, 0.29, 0.45, 0.06, !0);
      break;
    case "hit":
      D(1560, 760, 0.09, 0.28), D(3e3, 500, 0.07, 0.45, 0, !0);
      break;
    case "kill":
    case "gate":
      D(530, 700, 0.12, 0.32), D(1070, 1410, 0.23, 0.33, 0.09);
      break;
    case "hurt":
      D(100, 33, 0.3, 0.7), D(2050, 280, 0.19, 0.56, 0, !0);
      break;
    case "reload":
      D(4700, 400, 0.14, 0.4, 0, !0);
      break;
    case "release":
      D(3650, 900, 0.067, 0.38, 0, !0), D(950, 410, 0.048, 0.22, 0.038);
      break;
    case "seat":
      D(1800, 390, 0.115, 0.45, 0, !0), D(280, Math.max(58, 160 - 16 * e), 0.104, 0.36);
      break;
    case "latch":
      D(1400, 600, 0.097, 0.34, 0, !0), D(3500, 1040, 0.068, 0.37, 0.056, !0), D(790, 370, 0.07, 0.19, 0.063);
      break;
    case "jump":
    case "climb":
      D(1300, 290, 0.21, 0.23, 0, !0);
      break;
    case "triple":
      D(410, 960, 0.25, 0.23), D(650, 1380, 0.32, 0.12, 0.064), D(3900, 230, 0.39, 0.2, 0, !0);
      break;
    case "double":
      D(260, 620, 0.19, 0.25), D(3e3, 350, 0.27, 0.25, 0, !0);
      break;
    case "land":
    case "step":
      D(95, 40, 0.12, i === "step" ? 0.18 : 0.46), D(1600, 130, 0.13, 0.13, 0, !0);
      break;
    case "boost":
      D(85, 540, 0.43, 0.48), D(440, 4100, 0.5, 0.5, 0, !0);
      break;
  }
}
const tn = "Fall", Ht = (i = 0, e = 0, t = 0) => new h.Vector3(i, e, t), gs = (i) => i.map((e) => new h.Box3(Ht(e.x - e.w / 2, e.bottom, e.z - e.d / 2), Ht(e.x + e.w / 2, e.top, e.z + e.d / 2))), $e = new h.Ray(), ot = Ht();
function bs(i) {
  let e = 120;
  for (const t of i) $e.intersectBox(t, ot) && (e = Math.min(e, ot.distanceTo($e.origin)));
  return e;
}
const ao = new h.Box3(), ys = new h.Sphere(new h.Vector3(), 0.212), gr = po(1), Q = (i) => document.getElementById(i), ae = (i, e) => {
  const t = Q(i);
  t.textContent !== e && (t.textContent = e);
};
class on {
  renderer = new h.WebGLRenderer({ antialias: !0 });
  scene = new h.Scene();
  view = new h.Scene();
  cam = new h.PerspectiveCamera(82, 1, 0.04, 380);
  handsCam = new h.PerspectiveCamera(58, 1, 0.015, 8);
  legs = new Ws(!0);
  gait = 0;
  stroke = 0;
  tuckLegs = 0;
  outfit = 0;
  hasArmor = !1;
  armor = 0;
  stage;
  menuKit = po();
  menuSuit = 0;
  lens = Hs.clone();
  inertia = new h.Vector2();
  rig = new h.Group();
  hands = [cs(-1), cs(1)];
  laser = new wa();
  tip = Ht();
  moveHand;
  magazine;
  round = new h.Group();
  muzzle = wo();
  impact = wo(!0);
  fireLight = new h.PointLight(16751187, 0, 1.8, 1.6);
  fx = new vr(this.renderer);
  world = cr(this.scene, this.fx, this.renderer);
  cfg = Tt;
  lost = !1;
  frames = 0;
  fpsTime = 0;
  actors = Ko.map(() => new Io());
  walls = gs(xt.blocks);
  patrol = [];
  runners = new h.Group();
  barArms = _a();
  handsFree = !1;
  player = new Jo();
  safeUntil = 0;
  elapsed = 0;
  sites = /* @__PURE__ */ new Map();
  outdoors;
  map;
  walk;
  drag = new Wa(this.canvas, () => !!this.walk && this.active && !this.paused && !this.dead && !this.lost && !document.pointerLockElement, (e, t) => this.turn(e, t), () => {
    this.button(0, !0), this.button(0, !1);
  });
  run;
  onFinish = (e, t, o, s) => {
  };
  get mapState() {
    const { x: e, z: t, yaw: o } = this.player, s = this.room ? [] : this.actors.filter((n) => n.hp > 0 && n.model.visible).map((n) => n.model.position);
    return { x: e, z: t, yaw: o, enemies: s, site: this.walk ? this.map : void 0, duel: !!this.room, run: this.run, gate: this.run?.step ?? this.gate };
  }
  kit = po();
  spec = hi(this.kit);
  range = new hr();
  points = 0;
  headshots = new Yo();
  streak = new Yo();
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
    Ns(e), e.autoClear = !1, this.canvas.id = "viewport", this.canvas.tabIndex = -1, this.canvas.addEventListener("webglcontextlost", (a) => {
      a.preventDefault(), this.lost = !0, this.clearInput(), Q("hint").hidden = !1, ae("hint", r("Graphics interrupted · Waiting for WebGL · Esc for menu"));
    }), this.canvas.addEventListener("webglcontextrestored", () => {
      this.lost = !1, this.previous = performance.now(), this.renderer.autoClear = !1, this.resize({ ...this.cfg, quality: Math.min(2, this.cfg.quality), resolution: Math.min(1080, this.cfg.resolution || innerHeight * devicePixelRatio), pixelScale: Math.min(100, this.cfg.pixelScale) }), this.hint(r("Graphics restored · Reduced GPU load for this session"));
    }), Q("game").prepend(this.canvas), this.cam.rotation.order = "YXZ", this.view.add(this.rig, ...this.hands, this.fireLight);
    const t = new h.Mesh(new h.CylinderGeometry(0.017, 0.017, 0.087, 20), new h.MeshStandardMaterial({ color: 13182225 })), o = new h.Mesh(new h.CylinderGeometry(0.018, 0.018, 0.021, 20), new h.MeshStandardMaterial({ color: 15577931, metalness: 0.55, roughness: 0.34 }));
    o.position.y = -0.038, this.round.add(t, o), this.round.rotation.x = -Math.PI * 0.5, this.round.visible = !1, vi(this.view), this.scene.add(this.range.model), this.runners.add(this.legs.model, this.impact, this.barArms.model, ...this.actors.map((a) => a.model));
    const s = new h.MeshBasicMaterial({ transparent: !0, depthWrite: !1, map: kn(64, (a) => {
      const l = a.createRadialGradient(32, 32, 1, 32, 32, 32);
      l.addColorStop(0, "#1b100bc0"), l.addColorStop(0.48, "#2813095c"), l.addColorStop(1, "#29170b00"), a.fillStyle = l, a.fillRect(0, 0, 64, 64);
    }) }), n = new h.PlaneGeometry(1.24, 1.56);
    for (const a of this.actors) {
      const l = new h.Mesh(n, s);
      l.rotation.x = -Math.PI / 2, l.position.y = 0.012, l.name = "contact", a.model.add(l);
    }
    this.runners.add(this.laser.model), addEventListener("resize", () => this.resize()), this.resize();
  }
  resize(e = this.cfg) {
    this.cfg = { ...e }, this.fx.resize(e), Q("fps").hidden = !e.fps, this.handsCam.aspect = this.cam.aspect = innerWidth / innerHeight, this.handsCam.updateProjectionMatrix(), this.cam.updateProjectionMatrix();
  }
  showLobby(e, t) {
    if (this.active || (this.menuKit = e, this.menuSuit = t, this.stage?.root.visible)) return;
    this.stage ??= new Ja(), this.stage.root.visible = !0, this.scene.add(this.stage.root), Q("art").append(this.canvas), this.world.setCourse();
    for (const n of this.actors) n.model.visible = !1;
    this.legs.model.visible = this.range.model.visible = this.laser.model.visible = this.impact.visible = !1, this.resize({ ...Tt, resolution: Math.min(1080, Math.round(innerHeight * devicePixelRatio)) });
    let o = -1 / 0;
    const s = (n) => {
      if (this.active || !this.stage?.root.visible || (this.af = requestAnimationFrame(s), document.hidden || this.lost || n - o < 1e3 / 24 || !Q("overlay").hidden && o > 0)) return;
      o = n;
      const a = n * 1e-3;
      this.stage.pose(this.cam, this.menuKit, this.menuSuit, a, Q("hero").matches(":hover")), this.world.update(a, -1, this.cfg.quality), ji.value = a, this.fx.render(this.scene, this.cam, a, this.world.ground);
    };
    this.af = requestAnimationFrame(s);
  }
  start(e, t, o, s) {
    this.stage && (cancelAnimationFrame(this.af), this.stage.root.visible = !1, this.stage.root.removeFromParent(), Q("game").prepend(this.canvas)), this.active && this.stop(), this.run = o ? new xn(o) : void 0, s && !this.sites.has(s.id) && this.sites.set(s.id, s.build(this.fx)), this.map = s, this.outdoors = s && this.sites.get(s.id), this.walk = s && this.outdoors && s.walker(this.outdoors.solids), s?.startSpot && this.walk?.visit(s.startSpot), Q("game").classList.toggle("outdoors", !!s), s || this.world.setCourse(o), (this.outdoors?.scene ?? this.scene).add(this.runners), this.walls = gs(this.outdoors?.solids ?? (o ?? xt).blocks), this.patrol = s && this.outdoors ? Wn(s.bots, this.outdoors.solids) : [], this.impact.visible = !1, this.safeUntil = 0, this.accumulator = this.elapsed = 0, this.room = t, this.tracked.clear(), this.lastBoard = "", this.lastDeaths.clear(), this.feedUntil = 0, Q("feed").hidden = !0, Q("leaderboard").hidden = !t?.match, Q("scoreHud").hidden = !!t?.match, this.range.model.visible = !t && !o && !s, this.points = 0, this.time = this.kills = this.deaths = this.shots = this.gate = this.life = 0, this.hintEnd = this.paidUntil = 0, this.botsActive = !!o, this.active = !0, this.paused = !1, this.equip(e), this.handsFree = o?.difficulty === "Local", this.spawn(), this.resize(), this.previous = performance.now(), this.actors.forEach((n, a) => {
      const l = this.patrol[a] ?? (o ?? xt).bots[a];
      n.model.visible = !t && !!l, n.shielded = !1, n.model.getObjectByName("contact").visible = !!s, n.hp = l || t ? 100 : 0, l && n.model.position.set(l.x, l.y, l.z), n.revive = 0, n.next = 2 + a * 0.6, n.lastShot = -1;
    }), t && !t.match && (t.onHit = (n, a, l, c) => {
      if (this.life !== a || this.dead || !t.snapshot || t.snapshot.stow) return;
      const d = ke[t.snapshot.kit.gun], p = Zo(d.damage, d.pellets ?? 1, l, c);
      p && this.hurt(p, this.actors[0]);
    }, t.onKill = () => this.score()), this.frame(this.previous);
  }
  visit(e) {
    !this.walk || !this.outdoors || !this.map || (this.clearInput(), this.walk = this.map.walker(this.outdoors.solids), this.walk.visit(e), this.player = this.walk.body, this.safeUntil = this.time + 2, this.zoom = this.kick = this.lastStep = 0);
  }
  spawn() {
    if (this.walk && this.dead && this.life > 0 && this.visit(this.map?.startSpot ?? 0), this.life++, this.damageEnd = this.headshots.until = this.streak.until = 0, this.killer = void 0, this.killerId = "", this.falling = !1, this.player = this.walk?.body ?? new Jo(this.run?.course), this.player.manualStow = this.handsFree, this.handsFree && (this.player.holster = 1), this.run && (Object.assign(this.player, this.run.spawn), this.safeUntil = this.time + 2.25), this.gait = this.tuckLegs = this.lastStep = 0, this.room?.match) {
      const e = this.room.match.player(this.room.id);
      Object.assign(this.player, Mn[e.slot]);
    } else this.room && !this.room.host && (this.player.z = -25, this.player.x = 12, this.player.yaw = Math.PI - 0.17);
    this.deathUntil = this.kick = this.zoom = this.hit = this.pulse = this.reload = this.cooldown = 0, this.hp = 100, this.armor = this.hasArmor && !this.room?.match ? Qo : 0, this.lastHit = this.time, this.gate = 0, this.ammo = this.spec.ammo, this.clearInput();
  }
  stop() {
    this.active = !1, this.room?.close(), this.room = void 0, cancelAnimationFrame(this.af), this.clearInput();
  }
  clearInput() {
    this.drag.reset(), this.burstLeft = 0, this.held = this.aim = this.onFire = !1, this.keys.clear();
  }
  equip(e) {
    this.handsFree = !1, this.kit = { ...e };
    const t = zo(e, Fi(e.gun));
    Q("reticle").innerHTML = t ? js(t, e.scope === 1) : "", this.tip.copy(Us(e.gun)), this.spec = hi(e, this.outfit), this.rig.clear();
    const o = ui(e);
    ya(o, this.lens);
    const s = Ys(e, !0);
    this.moveHand = Ga(s, e.gun), this.magazine = o.getObjectByName("magazine"), this.rig.add(o, s, this.muzzle, this.round), Gt(this.view, this.outfit), Gt(this.legs.model, this.outfit), Gt(this.barArms.model, this.outfit), this.inertia.set(0, 0), this.muzzle.position.set(0, 0.034, (kt(e.gun) ? 0.065 : 0.115) - this.spec.length - 0.05), this.ammo = this.spec.ammo, this.reload = 0, this.kick = 0, this.clearInput();
  }
  look(e, t) {
    this.turn(e * 21e-4, t * 21e-4);
  }
  turn(e, t) {
    if (this.player.bar) return;
    const o = this.sensitivity * (1 - this.zoom * (1 - 1 / this.kit.scope));
    this.inertia.x = h.MathUtils.clamp(this.inertia.x + e * o, -0.23, 0.23), this.inertia.y = h.MathUtils.clamp(this.inertia.y + t * o, -0.18, 0.18), this.player.yaw -= e * o, this.player.pitch = h.MathUtils.clamp(this.player.pitch - t * o, -1.49, 1.49);
  }
  button(e, t) {
    t && (this.player.bar || this.walk?.swimming) || t && this.handsFree || (e === 2 && (this.aim = t), e === 0 && (this.held = t, t && (this.onFire = !0)));
  }
  key(e) {
    if (this.keys.add(e), e === "Space" && !this.walk?.swimming && this.player.jump(), (e === "KeyG" || this.walk && e === "KeyH") && !this.walk?.swimming && !this.player.bar && (this.handsFree = !this.handsFree, this.hint(this.handsFree ? (kt(this.kit.gun) ? r("Pistol on belt") : r("Weapon on back")) + "  ·  " + r("G to draw") : r("Weapon drawn")), Ee("release"), this.held = this.aim = this.onFire = !1, this.reload = this.burstLeft = 0), e === "KeyR" && !this.walk?.swimming && !this.handsFree && this.load(), !this.room && !this.run && e === "KeyF") {
      if (this.botsActive = !this.botsActive, this.botsActive) this.actors.forEach((t, o) => t.next = this.time + 0.65 + o * 0.23);
      else for (const t of this.actors) t.hp = 100, t.revive = 0, t.next = this.time + 1, t.model.visible = !0;
      this.hint(this.walk ? this.botsActive ? r("Bots return fire  ·  No respawns") : r("Bots restored  ·  Return fire off") : this.botsActive ? r("Firing drill · No respawns · F to reset") : r("Bots restored · Return fire off"));
    }
    !this.room && e === "KeyT" && (this.walk ? this.visit(0) : this.run ? this.retry() : this.spawn());
  }
  retry() {
    this.deaths++, this.elapsed += 2, this.spawn(), this.hint(r("Checkpoint {step}", { step: this.run.step }) + "   ·   +2 s");
  }
  hint(e) {
    ae("hint", e), this.hintEnd = this.time + 2.1;
  }
  load() {
    !this.reload && this.ammo < this.spec.ammo && !this.player.stowed && (this.burstLeft = 0, this.reload = this.spec.reload, Ee("reload", this.reload));
  }
  hurt(e, t) {
    if (this.dead) return;
    const o = Sn(this.hp, this.armor, e, !t);
    this.hp = o.hp, this.armor = o.armor, o.blocked && this.hint(this.armor > 0 ? r("Armor") + "  −" + o.blocked : r("Armor depleted")), this.lastHit = this.time, this.pulse = 0.55, Ee(t ? "hurt" : "fall"), !(this.hp > 0) && (this.deaths++, this.deathUntil = performance.now() + Cn, this.killer = t, this.clearInput(), t && this.room && (this.killerId = this.room.match ? this.room.match.player(this.room.id).attacker : this.room.peer, this.room.match || this.room.killed(this.life)), this.onDeath(t ? this.room?.match ? ii(this.actors.indexOf(t)) : this.room ? r("Runner {id}", { id: this.room.peer.slice(0, 4) }) : r("Drone {number}", { number: "0" + (this.actors.indexOf(t) + 1) }) : tn, this.killerId));
  }
  score() {
    this.kills++, Ee("kill"), this.onElim(), this.payout = (this.time < this.paidUntil ? this.payout : 0) + Ds, this.paidUntil = this.time + 1.6, ae("payout", "+" + r("{n} coins", { n: this.payout })), this.streak.add(this.time), !this.run && this.botsActive && !this.actors.some((e) => e.hp > 0) && this.hint(r("Drill cleared · F to restore bots"));
  }
  trace() {
    let e = bs(this.walls), t, o = !1;
    for (const s of this.actors) {
      if (!s.model.visible || !s.hp) continue;
      const { x: n, y: a, z: l } = s.model.position, c = a - 0.6 * s.crouch;
      ao.min.set(n - 0.316, a, l - 0.254), ao.max.set(n + 0.316, c + 1.434, l + 0.254);
      const d = $e.intersectBox(ao, ot) ? $e.origin.distanceTo(ot) : 1 / 0;
      ys.center.set(n, c + 1.566, l);
      const p = $e.intersectSphere(ys, ot) ? $e.origin.distanceTo(ot) : 1 / 0, v = Math.min(p, d);
      v < e && (t = s, o = p < d, e = v);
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
    Ee(t === 8 ? "pump" : e.pellets > 1 ? "scatter" : t === 19 ? "pulse" : t === 17 ? "rail" : t === 14 ? "silenced" : "shot", e.mass);
    const o = this.player;
    $e.origin.set(o.x, o.y + o.viewHeight, o.z);
    const s = pr(ms(o, this.zoom), e.cone * (1 - 0.23 * this.zoom), e.pellets), n = new h.Euler(o.lookPitch, o.yaw, o.roll, "YXZ"), a = /* @__PURE__ */ new Map();
    let l = 0, c = !1, d = 118;
    for (const b of s) {
      $e.direction.set(b.x, b.y, -1).normalize().applyEuler(n);
      const { victim: u, head: f, distance: w } = this.trace();
      let y = w;
      const M = this.range.model.visible ? this.range.shoot($e, y) : void 0;
      if (M) y = M.distance, l += M.points, c ||= M.points === 10;
      else if (u) {
        const A = a.get(u) ?? { count: 0, heads: 0 };
        A.count++, f && A.heads++, a.set(u, A);
      }
      y < d && (d = y, $e.at(y - 0.04, this.impact.position));
    }
    this.impact.visible = d < 118, l && (this.points += l, this.hit = 0.18, Q("marker").classList.toggle("head", c), this.hint((c ? r("Bullseye") : r("Target")) + "  +" + l + "  ·  " + r("Range {points}", { points: this.points })), Ee("bull"));
    let p = 0, v = !1;
    const m = [];
    for (const [b, { count: u, heads: f }] of a) {
      if (this.room?.match) {
        const y = this.tracked.get(b);
        if (!y || this.room.match.player(y.id)?.shield) {
          this.hint(r("Spawn protection"));
          continue;
        }
        m.push({ id: y.id, life: y.state.life, hits: u, heads: f });
      }
      const w = Math.min(b.hp, Zo(e.damage, e.pellets, u, f));
      p += w, v ||= f > 0, !this.room?.match && (this.room ? (this.broadcastPose(), this.room.hit(f > 0, this.room.snapshot.life, u, f)) : (b.hp -= w, b.hp || (b.revive = this.time + 3, b.model.visible = !1, this.score())));
    }
    m.length && this.room.strike({ shot: this.shots, targets: m }), p > 0 && (this.hit = 0.16, Ee(v ? "head" : "hit"), v && this.headshots.add(this.time), ae("damage", "−" + Math.ceil(p) + " HP"), this.damageEnd = this.time + 0.79, Q("damage").classList.toggle("critical", v), Q("marker").classList.toggle("head", v)), o.pitch = Math.min(1.49, o.pitch + 0.016 * e.kick * (this.zoom > 0.5 ? 0.54 : 1)), this.ammo || this.load();
  }
  simulate(e) {
    const t = this.player;
    if (!this.run?.done) {
      if (this.time += e, this.run && ((this.keys.has("KeyW") || this.keys.has("KeyS") || this.keys.has("KeyA") || this.keys.has("KeyD") || this.keys.has("Space") || this.onFire) && (this.run.started = !0), this.run.started && (this.elapsed += e)), this.kick = Math.max(0, this.kick - e * 7), this.pulse = Math.max(0, this.pulse - e), this.hit = Math.max(0, this.hit - e), this.cooldown = Math.max(0, this.cooldown - e), !this.dead && !this.paused && !this.falling) {
        this.look((Number(this.keys.has("ArrowRight")) - Number(this.keys.has("ArrowLeft"))) * e * 1e3, (Number(this.keys.has("ArrowDown")) - Number(this.keys.has("ArrowUp"))) * e * 700), t.manualStow = this.handsFree;
        const o = this.aim || this.held || this.onFire || this.burstLeft > 0;
        if (this.walk ? (this.drag.update(e), this.walk.update(e, this.keys, this.spec, o)) : t.update(e, this.keys, this.spec, o), t.sound && Ee(t.sound), t.sound === "triple" && this.hint((this.outfit === Nt ? "Angel" : ee[this.kit.skin ?? 0].name) + "   ·   " + r("Triple jump")), this.run && t.y < (this.run.course.difficulty === "Local" ? -4 : this.run.last.top - 5.3)) {
          this.retry();
          return;
        }
        if (t.damage && !this.walk) if (this.room?.match) {
          if (this.room.fall(t.damage), this.falling = t.y < -14, this.falling) return;
        } else this.hurt(t.damage);
        if (this.dead) return;
        t.step - this.lastStep > Math.PI && (Ee("step"), this.lastStep = t.step);
        const s = this.walk && (this.walk.swimming || t.bar || t.vaulting);
        if (s && (this.held = this.onFire = !1), (t.stowed || s) && (this.burstLeft = 0, this.reload = 0, this.aim = !1), this.reload > 0) {
          const n = 1 - this.reload / this.spec.reload;
          this.reload = Math.max(0, this.reload - e);
          const a = 1 - this.reload / this.spec.reload;
          n < 0.21 && a >= 0.21 && Ee("release"), n < 0.695 && a >= 0.695 && Ee("seat", this.spec.mass), n < 0.834 && a >= 0.834 && Ee("latch"), this.reload || (this.ammo = this.spec.ammo);
        }
        if ((this.onFire || this.burstLeft || this.held && this.spec.auto) && this.fire(), this.onFire = !1, !this.room?.match && this.time - this.lastHit > 5 && (this.hp = Math.min(100, this.hp + e * 13)), this.run) {
          if (this.run.advance(t)) {
            if (Ee("gate"), this.run.done) {
              this.paused = !0, this.clearInput(), this.onFinish(this.run.course, this.elapsed, this.deaths, this.kills);
              return;
            }
            this.hint(r("Checkpoint {step}", { step: this.run.step }) + "  /  " + this.run.course.checkpoints.length + "    ·    " + this.run.cue);
          }
        } else if (!this.room && !this.walk) {
          const n = Xi[this.gate];
          Math.hypot(t.x - n.x, t.z - n.z) < 1.6 && Math.abs(t.y - n.top) < 1.38 && (this.gate || (this.lap = this.time), Ee("gate"), this.gate = (this.gate + 1) % Xi.length, this.hint(this.gate ? r("Gate {gate}", { gate: this.gate }) + " / " + Xi.length : r("Course complete") + "   " + (this.time - this.lap).toFixed(2) + " s"));
        }
      }
      this.room || this.actors.forEach((o, s) => {
        const n = this.patrol[s];
        if (!o.hp) {
          if (this.botsActive || o.revive > this.time) return;
          o.hp = 100, o.next = this.time + 1, n?.respawn(t);
        }
        const a = o.model.position;
        if (n) n.update(e, t), a.set(n.x, n.y, n.z);
        else {
          const v = (this.run?.course.bots ?? Ko)[s];
          a.set(v.x + Math.sin(this.time * 0.86 + s * 2) * v.range, v.y, v.z);
        }
        const l = t.x - a.x, c = t.z - a.z, d = n && (!this.botsActive || Math.hypot(l, c) > 25 || this.walk?.swimming);
        if (o.targetYaw = d ? n.yaw : Math.atan2(-l, -c), o.pitch = d ? 0 : Math.atan2(t.y - a.y, Math.hypot(l, c)), !this.botsActive || this.dead || o.next > this.time || Math.hypot(l, c) > 25 || this.walk?.swimming || this.time < this.safeUntil || this.run && !this.run.canFire(s)) return;
        o.next = this.time + 1.3 + Math.random() * 0.9, $e.origin.copy(a), $e.origin.y += 1.46, ot.set(t.x, t.y + 1.1 - t.crouch * 0.48, t.z);
        const p = ot.distanceTo($e.origin);
        $e.direction.subVectors(ot, $e.origin).normalize(), !(bs(this.walls) < p) && (o.lastShot = this.time, Ee("distant"), this.time > 2 && Math.random() < (t.sliding || t.rolling ? 0.16 : t.running ? 0.28 : 0.78) && this.hurt(this.run ? 10 : 14, o));
      });
    }
  }
  syncMatch(e) {
    const t = e.match, o = t.player(e.id);
    for (; this.kills < o.kills; ) this.score();
    for (const s of t.players) {
      const n = this.lastDeaths.get(s.id);
      if (n !== void 0 && s.deaths > n) {
        const a = t.player(s.attacker), l = s.id === e.id ? r("You") : ii(s.slot), c = a?.id === e.id ? r("You") : a && ii(a.slot);
        ae("feed", c ? c + "   ›   " + l : r("{name} fell", { name: l })), this.feedUntil = this.time + 3;
      }
      this.lastDeaths.set(s.id, s.deaths);
    }
    if (Q("feed").hidden = this.time >= this.feedUntil, t.winner) {
      this.clearInput(), this.paused = !0, cancelAnimationFrame(this.af), this.onMatchEnd();
      return;
    }
    if (this.killer && !t.player(this.killerId)?.hp && (this.killer = void 0), !(o.life !== this.life || this.dead)) if (o.hp < this.hp) {
      const s = t.player(o.attacker);
      this.hurt(this.hp - o.hp, s ? this.actors[s.slot] : void 0);
    } else this.hp = o.hp;
  }
  drawPeer(e, t, o, s, n, a) {
    let l = this.tracked.get(e);
    const c = Ht(o.x, o.y, o.z);
    if (!l || l.id !== t || l.state.life !== o.life) l = { id: t, state: o, time: this.time, velocity: Ht() }, this.tracked.set(e, l), e.model.position.copy(c), e.lastShot = -1;
    else if (l.state !== o) {
      o.shot > l.state.shot && (e.lastShot = this.time, Ee("distant"));
      const p = l.state, v = this.time - l.time;
      l.velocity.set(o.x - p.x, 0, o.z - p.z), v < 0.05 || v > 0.5 || l.velocity.length() > 13 * v ? l.velocity.set(0, 0, 0) : l.velocity.multiplyScalar(1 / v), l.state = o, l.time = this.time;
    }
    this.room?.match && c.addScaledVector(l.velocity, Math.min(this.time - l.time, 0.14)), e.model.visible = e !== this.killer, e.wear(o.outfit ?? 0), e.hp = s + (this.room?.match ? 0 : o.armor ?? 0), e.shielded = n, e.crouch = o.crouch ?? 0, e.pitch = o.pitch, e.targetYaw = o.yaw;
    const d = e.model.position.distanceTo(c);
    e.model.position.lerp(c, d > 5 ? 1 : 1 - Math.exp(-a * 20)), e.pose(o.kit, o.stow, o.yaw, d > 0.04 ? this.time * 13 : 0, this.player.yaw, this.time - e.lastShot < 0.08, !!o.air, d > 0.04, this.time);
  }
  updateActors(e) {
    const t = this.player, o = this.room;
    if (o) {
      for (const s of this.actors) s.model.visible = !1;
      if (o.match) for (const s of o.match.players) {
        if (s.id === o.id || !s.hp) continue;
        const n = o.match.poses.get(s.id);
        n && n.life === s.life && this.drawPeer(this.actors[s.slot], s.id, n, s.hp, s.shield, e);
      }
      else o.snapshot && o.snapshot.hp > 0 && this.drawPeer(this.actors[0], o.peer, o.snapshot, o.snapshot.hp, !1, e);
      this.broadcastPose();
    } else this.actors.forEach((s, n) => {
      if (s.model.visible = s.hp > 0 && s !== this.killer, s.crouch = 0, !s.model.visible) return;
      s.wear([2, 5, 9, 4, 1, 7, 3, 11][n % 8]);
      const a = this.patrol[n], l = a ? Math.min(1, a.speed / 3) : Math.abs(Math.cos(this.time * 0.86 + n * 2)) * 0.65;
      s.pose(gr, !1, s.targetYaw, a?.step ?? this.time * 5.16 + n * 2, t.yaw, this.time - s.lastShot < 0.12, !1, !a || a.speed > 0, this.time + n, l);
    });
  }
  broadcastPose() {
    const e = this.player;
    this.room?.publish({ x: e.x, y: e.y, z: e.z, yaw: e.yaw, pitch: e.lookPitch, hp: this.hp, armor: this.armor, stow: this.handsFree || e.stowed, air: !e.grounded, crouch: e.crouch, shot: this.shots, kit: this.kit, outfit: this.outfit, life: this.life });
  }
  viewModel(e) {
    const t = this.player, o = !!this.walk?.swimming, s = this.handsFree && !!t.vaulting || !!this.walk && (o || t.running || !!t.vaulting || !!t.bar), n = !s && this.aim && !t.stowed && !this.reload && !this.dead;
    Q("game").classList.toggle("aiming", n), this.zoom += ((n ? 1 : 0) - this.zoom) * (1 - Math.exp(-e * 19));
    const a = this.zoom, l = 1 - a, c = Math.sin(t.step) * 0.012 * l;
    this.cam.fov = 2 * Math.atan(Math.tan((this.fov + (t.running ? 4 : 0)) * Math.PI / 360) / (1 + (this.kit.scope === 1 ? 0.26 : this.kit.scope - 1) * a)) * 180 / Math.PI, this.cam.updateProjectionMatrix();
    const d = ms(t, a) + this.spec.cone * (1 - 0.23 * a), p = Q("cross");
    p.classList.toggle("air", d > 0), d && p.style.setProperty("--diameter", (innerHeight * this.cam.projectionMatrix.elements[5] * d).toFixed(1) + "px"), this.cam.position.set(t.x, t.y + t.viewHeight + (t.climbing ? 0.026 * Math.sin(t.climbed * 2 * Math.PI / 0.72) - 0.09 * Math.sin(t.pulling * Math.PI) : Math.cos(t.step * 2) * 9e-3 * this.gait), t.z), this.cam.rotation.set(t.lookPitch, t.yaw, t.roll, "YXZ"), this.dead && (this.killer ? (this.cam.position.copy(this.killer.model.position), this.cam.position.y += $n - this.killer.crouch * 0.6, this.cam.rotation.set(this.killer.pitch, this.killer.targetYaw, 0, "YXZ")) : (this.cam.position.set(0, 24, 32), this.cam.lookAt(0, 4, 0)));
    const v = this.legs.model;
    v.visible = !this.dead;
    const m = 1 - Math.exp(-e * 15), b = Math.min(1, Math.hypot(t.vx, t.vz) / 8);
    this.gait += ((t.grounded ? b : 0) - this.gait) * m, this.tuckLegs += ((!t.grounded && !t.climbing ? 1 : 0) - this.tuckLegs) * m;
    const u = (t.vx * Math.cos(t.yaw) - t.vz * Math.sin(t.yaw)) / 10;
    this.legs.pose(t.climbing ? t.climbed * 3.2 : t.step, this.gait, this.tuckLegs, t.climbing ? 1 : 0, u, t.crouch), v.position.x = t.x + 0.31 * Math.sin(t.yaw), v.position.z = t.z + 0.31 * Math.cos(t.yaw), v.position.y += t.y - t.crouch * 0.6, v.rotation.y = t.yaw;
    const f = h.MathUtils.smoothstep(-t.pitch, 0.53, 1.42), w = t.holster, y = w * w * (3 - 2 * w), M = kt(this.kit.gun), A = 1 - this.reload / this.spec.reload, R = Ka(this.kit.gun, A), S = R.lift;
    this.moveHand?.(R), this.magazine && (this.magazine.position.set(R.x, R.y, R.z), this.magazine.rotation.set(0.13 * R.sweep, -0.11 * R.sweep, -0.16 * R.sweep)), this.round.visible = R.shell && A > 0.43 && A < 0.706, this.round.visible && this.round.position.set(R.x - 0.025, R.y - 0.091, R.z - 0.179);
    const $ = Math.sin(t.vaulting * Math.PI), T = Math.sin(this.time * 2) * 3e-3 - $ * 0.045, P = this.kick * this.kick * this.spec.kick, E = 0.025 * S + ((M ? 0.182 : 0.209) + f * 0.116) * l + c, z = ((M ? -0.145 : -0.151) + T + Math.abs(c) * 0.55 - 0.063 * f) * l - (M ? 0.101 : 0.117) * a + S * 0.111 + R.lock * 0.018 - R.tap * 0.019 + P * 0.025, x = (M ? -0.71 : -0.715) + Math.min(1.35, P) * 0.038 + a * 0.075 - S * 0.059 + R.lock * 0.018;
    this.rig.rotation.order = "YXZ", M ? (this.rig.position.set(E + y * 0.128, z - y * 0.39, x + y * 0.26), this.rig.rotation.set(P * 0.105 + S * 0.26 - y * 1.17, 0.14 * l + R.yaw + y * 0.2, -0.038 + R.roll - y * 0.55 - $ * 0.28)) : (this.rig.position.set(E + y * 0.39, z + y * 0.63, x + y * 0.42), this.rig.rotation.set(P * 0.066 + S * 0.11 + y * 1.69, 0.145 * l + R.yaw - y * 0.82, -0.04 + R.roll - y * 0.67 - $ * 0.28)), this.inertia.multiplyScalar(Math.exp(-e * 9));
    const g = l * (1 - y) * (1 - S);
    if (this.rig.rotation.z += g * (this.inertia.x * 0.28 + u * 0.052 + Math.sin(t.step) * this.gait * 0.032), this.rig.rotation.x += g * (this.inertia.y * 0.15 - 0.061 * this.gait + 7e-3 * Math.cos(this.time * 2)), this.rig.position.x += g * this.inertia.x * 0.055, this.rig.position.y += g * (this.inertia.y * 0.049 - 0.014 * this.gait), o && (this.stroke += e * (1.55 + Math.min(2.4, Math.hypot(t.vx, t.vz, t.vy) * 0.72))), this.barArms.pose(this.dead ? void 0 : t.bar, t.y), this.rig.visible = !s && y < 0.99 && !(this.kit.scope > 1 && a > 0.78), this.laser.model.visible = !1, !s && !this.handsFree && this.kit.laser && !this.dead && !t.stowed && !this.reload && !n && y < 0.05 && a < 0.1) {
      $e.origin.copy(this.cam.position), this.cam.getWorldDirection($e.direction);
      const { distance: C } = this.trace(), B = this.range.model.visible ? this.range.contact($e, C) : void 0;
      this.laser.aim(this.tip, this.rig, this.handsCam, this.cam, B?.distance ?? C, innerHeight);
    }
    this.hands.forEach((C, B) => {
      const _ = B * 2 - 1;
      if (C.visible = !t.bar && (s || y > 0.25), o) {
        const Ce = this.stroke, O = (1 - Math.cos(Ce)) * 0.5;
        C.position.set(_ * (0.105 + 0.19 * O), -0.123 - 0.084 * O + 0.043 * Math.sin(Ce), -0.61 + 0.21 * O), C.rotation.set(-1.22 + 0.48 * O, -_ * (0.1 + 0.56 * O), _ * 0.19);
        return;
      }
      if (!t.climbing && !t.bar) {
        const Ce = Math.sin(t.step + B * Math.PI) * this.gait, O = 0.105 * $ + 0.044 * this.tuckLegs + 7e-3 * Math.sin(this.time * 2.7 + _ * 0.38);
        C.position.set(_ * (0.226 + 0.03 * O), -0.19 + Ce * 0.04 + O - (s ? 0 : (1 - y) * 0.24), -0.437 - Ce * 0.068), C.rotation.set(-0.74 - 0.5 * $ + 0.13 * Ce, _ * 0.35, -_ * 0.24);
        return;
      }
      const U = t.climbed * Math.PI / 0.72 + B * Math.PI, re = Math.max(0, Math.cos(U)), me = t.pulling ? 0.103 - 0.39 * h.MathUtils.smoothstep(t.pulling, 0.12 + B * 0.07, 0.91) : 0.108 * Math.sin(U);
      C.position.set(_ * (0.21 + me * 0.17), -0.087 + me - (1 - y) * 0.31, -0.45 - me * 0.28 + (t.pulling ? 0 : re * 0.081)), C.rotation.set(-0.25 - t.pulling * 0.78 - 0.21 * re, -_ * 0.16, _ * 0.19);
    }), this.muzzle.visible = this.kick > 0.67 && !t.stowed && !s, this.impact.visible = this.impact.visible && this.kick > 0.08, ss(this.muzzle, this.kick, this.shots, 0.67), ss(this.impact, this.kick, this.shots, 0.08), this.fireLight.intensity = this.muzzle.visible ? Math.max(0, this.kick - 0.67) * 0.94 : 0, this.fireLight.intensity && (this.rig.updateMatrix(), this.fireLight.position.copy(this.muzzle.position).applyMatrix4(this.rig.matrix), this.fireLight.position.y += 0.13);
    const k = this.dead ? "dead" : n && this.kit.scope > 1 ? "scope" : t.stowed || s ? "stowed" : "free";
    this.lastAnim !== k && (this.lastAnim = k, Q("game").dataset.state = k);
  }
  hud() {
    const e = this.player;
    Q("damage").hidden = this.time >= this.damageEnd, Q("damage").style.opacity = String(Math.min(1, Math.max(0, (this.damageEnd - this.time) * 4))), ae("heads", this.headshots.label(this.time, r("Headshot"))), ae("streak", this.streak.label(this.time, r("Elimination"))), Q("payout").hidden = this.time >= this.paidUntil, ae("health", String(Math.ceil(this.hp))), Q("armorHud").hidden = !this.hasArmor || !!this.room?.match, ae("armorCount", String(this.armor)), Q("armorbar").style.transform = "scaleX(" + this.armor / Qo + ")", Q("healthbar").style.transform = "scaleX(" + this.hp / 100 + ")", Q("stamina").style.transform = "scaleX(" + e.stamina + ")", Q("stamina").classList.toggle("low", e.exhausted), ae("count", String(this.ammo).padStart(2, "0")), ae("capacity", "/ " + this.spec.ammo), ae("weaponName", this.spec.name + (this.kit.skin ? " · " + ee[this.kit.skin].name : "") + "   ·   " + this.kit.scope + "×"), ae("score", this.kills + "  /  " + this.deaths), Q("ammoHud").hidden = !!this.walk?.swimming || !!e.bar || this.handsFree;
    const t = this.run, o = Q("routeGuide");
    if (o.hidden = !t || t.done, this.walk && this.map) {
      const s = this.map;
      ae("gamemode", Ki(s.name)), ae("task", Ki(s.status ? s.status(e.x, e.z, this.cam.position.y) : Ki(s.city) + "   /   " + r("Free training"))), ae("tutorial", (document.pointerLockElement || e.bar ? "" : r("Drag the mouse") + "     ·     ") + (this.walk.swimming ? r("WASD   Swim     ·     C   Dive     ·     Space   Swim up     ·     M   Map") : e.bar ? r("Let go of E to drop down     ·     Space   Jump off") : (this.handsFree ? r("G   Draw weapon") : r("G   Holster weapon")) + "   ·   " + r("B   Loadout") + "   ·   " + (this.botsActive ? r("F   Bot fire on") : r("F   Bot fire off")) + "   ·   " + r("M   Map")));
    } else if (t) {
      if (ae("gamemode", (t.course.difficulty === "Local" ? "Mod IO" : r("Challenge")) + "   /   " + t.course.name), ae("task", r("Gates") + "  " + t.step + "/" + t.course.checkpoints.length + "    ·    " + oi(this.elapsed)), ae("tutorial", r("Shift   Sprint") + "     ·     " + (this.spec.triple ? r("Space ×3   Triple jump") : r("Space ×2   Double jump")) + "     ·     " + r("T   Retry     ·     M   Map     ·     Esc   Menu")), !t.done) {
        const s = t.target, n = Math.hypot(s.x - e.x, s.top - e.y, s.z - e.z);
        Q("compass").style.transform = "rotate(" + (e.yaw - Ei(e, s)) + "rad)", ae("objective", t.cue + "    ·    " + Math.ceil(n) + " m");
      }
    } else if (this.room?.match) {
      const s = this.room.match, n = s.player(this.room.id), a = s.players.filter((c) => c.life > 0).length;
      ae("gamemode", r("Deathmatch") + "   /   " + this.room.code), ae("task", (a < 2 ? r("Waiting for players") : r("First to {goal}", { goal: Gi })) + "   •   " + a + " / 4"), ae("tutorial", n.shield && n.life === this.life ? r("Spawn protection   ·   Ends when you fire") : r("M   Map    ·    ESC   Menu"));
      const l = s.players.map((c) => [c.id, !!c.life, c.kills, c.deaths].join(":")).join("|");
      l !== this.lastBoard && (Q("leaderboard").innerHTML = Is(s.players, this.room.id), this.lastBoard = l);
    } else ae("gamemode", this.room ? r("Room") + "   " + this.room.code : r("Practice") + "   /   Skyline"), ae("task", this.room ? this.room.peer ? r("Duel") + "   •   2 / 2" : r("Waiting for opponent") + "   •   1 / 2" : r("Gates") + "  " + this.gate + "/10" + (this.gate ? "    " + (this.time - this.lap).toFixed(1) + " s" : "")), ae("tutorial", this.room ? r("M   Map    ·    ESC   Menu") : r("G   Holster   ·   B   Loadout") + "     ·     " + r("F   Bots") + "  " + (this.botsActive ? r("{count} left", { count: this.actors.filter((s) => s.hp > 0).length }) : r("OFF")) + "     ·     " + r("T   Reset     ·     M   Map     ·     ESC   Menu"));
    Q("hit").style.opacity = String(this.pulse), Q("marker").style.opacity = String(this.hit * 9), ae("move", this.walk && !this.dead && e.bar ? e.bar.lift === 1 ? r("Hold on the bar") : r("Pull-up") : this.walk && !this.dead && !this.walk.swimming && e.nearbyBar ? r("Hold E   ·   Pull up on the bar") : e.rolling ? r("Roll") : e.sliding ? r("Slide") : e.crouch > 0.55 ? r("Crouch") : e.vaulting ? r("Vault") : e.pulling ? r("Pull up") : e.climbing ? r("Climb") + "   " + (this.spec.reach - e.climbed).toFixed(1) + " m   ·   " + r("Space   Wall jump") : this.handsFree ? r("Free hands  ·  G   Draw weapon") : e.stowed ? r("Drawing weapon") : this.reload ? r("Reloading") : e.exhausted ? r("Recovering") : ""), Q("hint").hidden = this.hintEnd < this.time, this.dead && ae("timer", String(Math.max(1, Math.ceil((this.deathUntil - performance.now()) / 1e3))));
  }
  frame = (e) => {
    if (!this.active) return;
    this.af = requestAnimationFrame(this.frame);
    const t = Math.max(0, Math.min(0.1, (e - this.previous) * 1e-3));
    if (this.previous = e, !(this.room?.match && (this.syncMatch(this.room), this.room.match.winner)) && (this.dead && performance.now() >= this.deathUntil && (this.spawn(), this.onSpawn()), !(this.lost || this.renderer.getContext().isContextLost()) && !(this.paused && !this.room && !this.dead))) {
      for (this.accumulator += t; this.accumulator >= 1 / 120; ) this.simulate(1 / 120), this.accumulator -= 1 / 120;
      this.range.model.visible && this.range.update(t), this.updateActors(t), ji.value = this.time, this.outdoors || this.world.update(this.time, this.room || this.run?.done ? -1 : this.run?.step ?? this.gate, this.cfg.quality), this.view.environment = this.scene.environment, this.view.environmentIntensity = 0.78, this.viewModel(t), this.hud(), this.outdoors ? this.outdoors.render(this.renderer, this.cam, this.time, this.cfg.quality) : this.fx.render(this.scene, this.cam, this.time, this.world.ground), this.lens.uniforms.feed.value = this.fx.opticalFeed, this.lens.uniforms.live.value = !!this.fx.opticalFeed, this.renderer.clearDepth(), this.dead || this.renderer.render(this.view, this.handsCam), this.cfg.fps && (this.frames++, e - this.fpsTime > 550 && (ae("fps", Math.round(this.frames * 1e3 / (e - this.fpsTime)) + " FPS  ·  " + this.fx.renderSize), this.fpsTime = e, this.frames = 0));
    }
  };
}
const Co = (i) => i.map((e) => e.x + "," + e.z).join(" ");
function sn(i, e, t) {
  return `<rect x="${i.x - i.w / 2}" y="${i.z - i.d / 2}" width="${i.w}" height="${i.d}" rx=".28" fill="${e}" stroke="${t}" stroke-width=".15"/>`;
}
function br(i) {
  const e = i.platforms, t = e[e.length - 1];
  return `<svg class="routePreview" viewBox="-30 -29 60 58" aria-hidden="true">
    ${e.map((o) => sn(o, "#263845", "#547485")).join("")}
    <polyline points="${Co(e)}" stroke="currentColor" fill="none" stroke-width=".79" stroke-linejoin="round"/>
    ${e.map((o) => `<circle cx="${o.x}" cy="${o.z}" r="1.02" fill="currentColor"/>`).join("")}
    <circle cx="${e[0].x}" cy="${e[0].z}" r="2" fill="white"/>
    <circle cx="${t.x}" cy="${t.z}" r="2.65" fill="#ceff1a" stroke="#101822" stroke-width=".55"/>
  </svg>`;
}
function yr({ x: i, z: e, yaw: t, run: o, gate: s, enemies: n, duel: a, site: l }) {
  if (l) return l.minimap({ x: i, z: e, yaw: t, enemies: n });
  const c = o?.course ?? xt, d = a ? [] : c.checkpoints, p = o ? o.course.platforms : d, v = d[s], m = o?.course.accent ?? "#66e1f7", b = c.blocks.map((y, M) => {
    const A = 13 + Math.min(25, y.top * 1.35), R = o && o.course.difficulty !== "Local" && M >= p.length;
    return sn(y, R ? "#462d34" : "hsl(208 24% " + A + "%)", R ? "#ff8466" : y === v ? "#ceff1a" : "#7190a3");
  }).join(""), u = a ? "" : `
    <polyline points="${Co(p)}" stroke="${m}" stroke-width=".35" stroke-dasharray=".8 .65" fill="none"/>
    <polyline points="${Co(p.slice(0, s + (o ? 1 : 0)))}" stroke="${m}" stroke-width=".46" fill="none"/>
    ${d.map((y, M) => `<g transform="translate(${y.x} ${y.z})">
      <circle r="${M === s ? 1.87 : 1.45}" fill="${M === s ? "#ceff1a" : M < s ? m : "#101b25"}" stroke="${M === s ? "white" : m}" stroke-width=".14"/>
      <text y=".66" font-size="2.05" font-weight="800" text-anchor="middle" fill="${M <= s ? "#0c1116" : "white"}">${M + 1}</text>
    </g>`).join("")}`, f = c.pads.map((y) => `<g transform="translate(${y.x} ${y.z})">
    <rect x="-1.58" y="-1.58" width="3.16" height="3.16" fill="#087990" stroke="#5bf9ff" stroke-width=".16"/>
    <path d="M-1 .95 0 .1 1 .95 M-1 -.18 0 -1.05 1 -.18" fill="none" stroke="#adffff" stroke-width=".43"/>
  </g>`).join(""), w = a ? "" : n.map((y) => `<circle r=".72" cx="${y.x}" cy="${y.z}" fill="#ff5436" stroke="#34151b" stroke-width=".19"/>`).join("");
  return `<div class="mapBody">
    <svg class="radar" viewBox="-33 -33 66 66" role="img" aria-label="${r("Overhead map of {name}", { name: o?.course.name ?? "Skyline" })}">
      <defs><pattern id="grid" width="4" height="4" patternUnits="userSpaceOnUse"><path d="M0 4 V0 H4" stroke="#303e4b" fill="none" stroke-width=".1"/></pattern></defs>
      <rect x="-33" y="-33" width="66" height="66" fill="url(#grid)"/>
      ${b}${f}${u}${w}
      <g transform="translate(${i} ${e}) rotate(${-t * 180 / Math.PI})">
        <path d="M0 0 -5 -7 Q0 -10 5 -7 Z" fill="#fff" opacity=".19"/>
        <path d="M0 -2.35 1.68 1.65 0 .98 -1.68 1.65Z" fill="white" stroke="#060d12" stroke-width=".32"/>
      </g>
      <path d="M29 -28 30 -31 31 -28 30 -28.7Z" fill="white"/>
      <text x="30" y="-25.7" fill="white" text-anchor="middle" font-size="2.1">N</text>
    </svg>
    <div class="mapKey"><small>${o ? o.course.difficulty === "Local" ? "Mod IO" : r("Parkour Challenge") : a ? r("Private duel") : r("Practice")}</small>
      <h3>${o?.course.name ?? "Skyline"}</h3>
      <p>${o ? r("Gate {gate}", { gate: s + 1 }) + " / " + d.length + " · " + o.cue : a ? r("Match still live") : r("Gate {gate}", { gate: s + 1 }) + " / " + d.length}</p>
      <div><i class="you"></i>${r("You")}</div>
      ${a ? "" : '<div><i class="objective"></i>' + r("Next gate") + '</div><div><i class="bot"></i>' + r("Bots") + "</div>"}
      ${c.pads.length ? '<div><i class="pad"></i>' + r("Launch pad") + "</div>" : ""}
      <p>${r("Brighter platforms are higher.")}</p>
    </div>
  </div>`;
}
class wr {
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
      const n = s.versions;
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
const kr = "2.120.1", xr = `realtime-js/${kr}`, nn = "1.0.0", an = "2.0.0", Mr = an, Sr = 1e4, Cr = 15e3, $r = 1e4, Tr = 100, ut = { closed: "closed", errored: "errored", joined: "joined", joining: "joining", leaving: "leaving" }, rn = { close: "phx_close", error: "phx_error", join: "phx_join", leave: "phx_leave", access_token: "access_token" }, $o = { connecting: "connecting", closing: "closing", closed: "closed" };
class fi {
  constructor(e) {
    this.HEADER_LENGTH = 1, this.USER_BROADCAST_PUSH_META_LENGTH = 6, this.KINDS = { userBroadcastPush: 3, userBroadcast: 4 }, this.BINARY_ENCODING = 0, this.JSON_ENCODING = 1, this.BROADCAST_EVENT = "broadcast", this.allowedMetadataKeys = fi.DEFAULT_METADATA_KEYS, this.allowedMetadataKeys = e ?? fi.DEFAULT_METADATA_KEYS;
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
    const s = (o = (t = e.payload) === null || t === void 0 ? void 0 : t.payload) !== null && o !== void 0 ? o : {}, n = new TextEncoder().encode(JSON.stringify(s)).buffer;
    return this._encodeUserBroadcastPush(e, this.JSON_ENCODING, n);
  }
  _encodeUserBroadcastPush(e, t, o) {
    var s, n;
    const a = new TextEncoder(), l = a.encode(e.topic), c = a.encode((s = e.ref) !== null && s !== void 0 ? s : ""), d = a.encode((n = e.join_ref) !== null && n !== void 0 ? n : ""), p = a.encode(e.payload.event), v = this.allowedMetadataKeys ? this._pick(e.payload, this.allowedMetadataKeys) : {}, m = a.encode(Object.keys(v).length === 0 ? "" : JSON.stringify(v));
    if (d.length > 255) throw new Error(`joinRef length ${d.length} exceeds maximum of 255`);
    if (c.length > 255) throw new Error(`ref length ${c.length} exceeds maximum of 255`);
    if (l.length > 255) throw new Error(`topic length ${l.length} exceeds maximum of 255`);
    if (p.length > 255) throw new Error(`userEvent length ${p.length} exceeds maximum of 255`);
    if (m.length > 255) throw new Error(`metadata length ${m.length} exceeds maximum of 255`);
    const b = this.USER_BROADCAST_PUSH_META_LENGTH + d.length + c.length + l.length + p.length + m.length, u = new ArrayBuffer(this.HEADER_LENGTH + b), f = new DataView(u), w = new Uint8Array(u);
    let y = 0;
    f.setUint8(y++, this.KINDS.userBroadcastPush), f.setUint8(y++, d.length), f.setUint8(y++, c.length), f.setUint8(y++, l.length), f.setUint8(y++, p.length), f.setUint8(y++, m.length), f.setUint8(y++, t), w.set(d, y), y += d.length, w.set(c, y), y += c.length, w.set(l, y), y += l.length, w.set(p, y), y += p.length, w.set(m, y), y += m.length;
    var M = new Uint8Array(u.byteLength + o.byteLength);
    return M.set(new Uint8Array(u), 0), M.set(new Uint8Array(o), u.byteLength), M.buffer;
  }
  decode(e, t) {
    if (this._isArrayBuffer(e)) {
      let o = this._binaryDecode(e);
      return t(o);
    }
    if (typeof e == "string") {
      const o = JSON.parse(e), [s, n, a, l, c] = o;
      return t({ join_ref: s, ref: n, topic: a, event: l, payload: c });
    }
    return t({});
  }
  _binaryDecode(e) {
    const t = new DataView(e), o = t.getUint8(0), s = new TextDecoder();
    if (o === this.KINDS.userBroadcast) return this._decodeUserBroadcast(e, t, s);
  }
  _decodeUserBroadcast(e, t, o) {
    const s = t.getUint8(1), n = t.getUint8(2), a = t.getUint8(3), l = t.getUint8(4);
    let c = this.HEADER_LENGTH + 4;
    const d = o.decode(e.slice(c, c + s));
    c = c + s;
    const p = o.decode(e.slice(c, c + n));
    c = c + n;
    const v = o.decode(e.slice(c, c + a));
    c = c + a;
    const m = e.slice(c, e.byteLength), b = l === this.JSON_ENCODING ? JSON.parse(o.decode(m)) : m, u = { type: this.BROADCAST_EVENT, event: p, payload: b };
    return a > 0 && (u.meta = JSON.parse(v)), { join_ref: null, ref: null, topic: d, event: this.BROADCAST_EVENT, payload: u };
  }
  _isArrayBuffer(e) {
    var t;
    return e instanceof ArrayBuffer || ((t = e?.constructor) === null || t === void 0 ? void 0 : t.name) === "ArrayBuffer";
  }
  _pick(e, t) {
    return !e || typeof e != "object" ? {} : Object.fromEntries(Object.entries(e).filter(([o]) => t.includes(o)));
  }
}
fi.DEFAULT_METADATA_KEYS = ["persist"];
var de;
(function(i) {
  i.abstime = "abstime", i.bool = "bool", i.date = "date", i.daterange = "daterange", i.float4 = "float4", i.float8 = "float8", i.int2 = "int2", i.int4 = "int4", i.int4range = "int4range", i.int8 = "int8", i.int8range = "int8range", i.json = "json", i.jsonb = "jsonb", i.money = "money", i.numeric = "numeric", i.oid = "oid", i.reltime = "reltime", i.text = "text", i.time = "time", i.timestamp = "timestamp", i.timestamptz = "timestamptz", i.timetz = "timetz", i.tsrange = "tsrange", i.tstzrange = "tstzrange";
})(de || (de = {}));
const ws = (i, e, t = {}) => {
  var o;
  const s = (o = t.skipTypes) !== null && o !== void 0 ? o : [];
  return e ? Object.keys(e).reduce((n, a) => (n[a] = Er(a, i, e, s), n), {}) : {};
}, Er = (i, e, t, o) => {
  const s = e.find((l) => l.name === i), n = s?.type, a = t[i];
  return n && !o.includes(n) ? ln(n, a) : To(a);
}, ln = (i, e) => {
  if (i.charAt(0) === "_") {
    const t = i.slice(1, i.length);
    return Rr(e, t);
  }
  switch (i) {
    case de.bool:
      return Pr(e);
    case de.float4:
    case de.float8:
    case de.int2:
    case de.int4:
    case de.int8:
    case de.numeric:
    case de.oid:
      return Lr(e);
    case de.json:
    case de.jsonb:
      return Ar(e);
    case de.timestamp:
      return Br(e);
    case de.abstime:
    case de.date:
    case de.daterange:
    case de.int4range:
    case de.int8range:
    case de.money:
    case de.reltime:
    case de.text:
    case de.time:
    case de.timestamptz:
    case de.timetz:
    case de.tsrange:
    case de.tstzrange:
      return To(e);
    default:
      return To(e);
  }
}, To = (i) => i, Pr = (i) => {
  switch (i) {
    case "t":
      return !0;
    case "f":
      return !1;
    default:
      return i;
  }
}, Lr = (i) => {
  if (typeof i == "string") {
    const e = parseFloat(i);
    if (!Number.isNaN(e)) return e;
  }
  return i;
}, Ar = (i) => {
  if (typeof i == "string") try {
    return JSON.parse(i);
  } catch {
    return i;
  }
  return i;
}, Rr = (i, e) => {
  if (typeof i != "string") return i;
  const t = i.length - 1, o = i[t];
  if (i[0] === "{" && o === "}") {
    let s;
    const n = i.slice(1, t);
    try {
      s = JSON.parse("[" + n + "]");
    } catch {
      s = n ? n.split(",") : [];
    }
    return s.map((a) => ln(e, a));
  }
  return i;
}, Br = (i) => typeof i == "string" ? i.replace(" ", "T") : i, cn = (i) => {
  const e = new URL(i);
  return e.protocol = e.protocol.replace(/^ws/i, "http"), e.pathname = e.pathname.replace(/\/+$/, "").replace(/\/socket\/websocket$/i, "").replace(/\/socket$/i, "").replace(/\/websocket$/i, ""), e.pathname === "" || e.pathname === "/" ? e.pathname = "/api/broadcast" : e.pathname = e.pathname + "/api/broadcast", e.href;
};
var Ut = (i) => typeof i == "function" ? i : function() {
  return i;
}, zr = typeof self < "u" ? self : null, jt = typeof window < "u" ? window : null, Qe = zr || jt || globalThis, jr = "2.0.0", Dr = 1e4, Ir = 1e3, qr = 100, et = { connecting: 0, open: 1, closing: 2, closed: 3 }, De = { closed: "closed", errored: "errored", joined: "joined", joining: "joining", leaving: "leaving" }, st = { close: "phx_close", error: "phx_error", join: "phx_join", reply: "phx_reply", leave: "phx_leave" }, Eo = { longpoll: "longpoll", websocket: "websocket" }, _r = { complete: 4 }, Po = "base64url.bearer.phx.", Si = class {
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
}, hn = class {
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
}, Fr = class {
  constructor(i, e, t) {
    this.state = De.closed, this.topic = i, this.params = Ut(e || {}), this.socket = t, this.bindings = [], this.bindingRef = 0, this.timeout = this.socket.timeout, this.joinedOnce = !1, this.joinPush = new Si(this, st.join, this.params, this.timeout), this.pushBuffer = [], this.stateChangeRefs = [], this.rejoinTimer = new hn(() => {
      this.socket.isConnected() && this.rejoin();
    }, this.socket.rejoinAfterMs), this.stateChangeRefs.push(this.socket.onError(() => this.rejoinTimer.reset())), this.stateChangeRefs.push(this.socket.onOpen(() => {
      this.rejoinTimer.reset(), this.isErrored() && this.rejoin();
    })), this.joinPush.receive("ok", () => {
      this.state = De.joined, this.rejoinTimer.reset(), this.pushBuffer.forEach((o) => o.send()), this.pushBuffer = [];
    }), this.joinPush.receive("error", (o) => {
      this.state = De.errored, this.socket.hasLogger() && this.socket.log("channel", `error ${this.topic}`, o), this.socket.isConnected() && this.rejoinTimer.scheduleTimeout();
    }), this.onClose(() => {
      this.rejoinTimer.reset(), this.socket.hasLogger() && this.socket.log("channel", `close ${this.topic}`), this.state = De.closed, this.socket.remove(this);
    }), this.onError((o) => {
      this.socket.hasLogger() && this.socket.log("channel", `error ${this.topic}`, o), this.isJoining() && this.joinPush.reset(), this.state = De.errored, this.socket.isConnected() && this.rejoinTimer.scheduleTimeout();
    }), this.joinPush.receive("timeout", () => {
      this.socket.hasLogger() && this.socket.log("channel", `timeout ${this.topic}`, this.joinPush.timeout), new Si(this, st.leave, Ut({}), this.timeout).send(), this.state = De.errored, this.joinPush.reset(), this.socket.isConnected() && this.rejoinTimer.scheduleTimeout();
    }), this.on(st.reply, (o, s) => {
      this.trigger(this.replyEventName(s), o);
    });
  }
  join(i = this.timeout) {
    if (this.joinedOnce) throw new Error("tried to join multiple times. 'join' can only be called a single time per channel instance");
    return this.timeout = i, this.joinedOnce = !0, this.rejoin(), this.joinPush;
  }
  teardown() {
    this.pushBuffer.forEach((i) => i.destroy()), this.pushBuffer = [], this.rejoinTimer.reset(), this.joinPush.destroy(), this.state = De.closed, this.bindings = [];
  }
  onClose(i) {
    this.on(st.close, i);
  }
  onError(i) {
    return this.on(st.error, (e) => i(e));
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
    let o = new Si(this, i, function() {
      return e;
    }, t);
    return this.canPush() ? o.send() : (o.startTimeout(), this.pushBuffer.push(o)), o;
  }
  leave(i = this.timeout) {
    this.rejoinTimer.reset(), this.joinPush.cancelTimeout(), this.state = De.leaving;
    let e = () => {
      this.socket.hasLogger() && this.socket.log("channel", `leave ${this.topic}`), this.trigger(st.close, "leave");
    }, t = new Si(this, st.leave, Ut({}), i);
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
    this.isLeaving() || (this.socket.leaveOpenTopic(this.topic), this.state = De.joining, this.joinPush.resend(i));
  }
  trigger(i, e, t, o) {
    let s = this.onMessage(i, e, t, o);
    if (e && !s) throw new Error("channel onMessage callbacks must return the payload, modified or unmodified");
    let n = this.bindings.filter((a) => a.event === i && this.filterBindings(a, e, t));
    for (let a = 0; a < n.length; a++) n[a].callback(s, t, o || this.joinRef());
  }
  replyEventName(i) {
    return `chan_reply_${i}`;
  }
  isClosed() {
    return this.state === De.closed;
  }
  isErrored() {
    return this.state === De.errored;
  }
  isJoined() {
    return this.state === De.joined;
  }
  isJoining() {
    return this.state === De.joining;
  }
  isLeaving() {
    return this.state === De.leaving;
  }
}, Ii = class {
  static request(i, e, t, o, s, n, a) {
    if (Qe.XDomainRequest) {
      let l = new Qe.XDomainRequest();
      return this.xdomainRequest(l, i, e, o, s, n, a);
    } else if (Qe.XMLHttpRequest) {
      let l = new Qe.XMLHttpRequest();
      return this.xhrRequest(l, i, e, t, o, s, n, a);
    } else {
      if (Qe.fetch && Qe.AbortController) return this.fetchRequest(i, e, t, o, s, n, a);
      throw new Error("No suitable XMLHttpRequest implementation found");
    }
  }
  static fetchRequest(i, e, t, o, s, n, a) {
    let l = { method: i, headers: t, body: o }, c = null;
    return s && (c = new AbortController(), setTimeout(() => c.abort(), s), l.signal = c.signal), Qe.fetch(e, l).then((d) => d.text()).then((d) => this.parseJSON(d)).then((d) => a && a(d)).catch((d) => {
      d.name === "AbortError" && n ? n() : a && a(null);
    }), c;
  }
  static xdomainRequest(i, e, t, o, s, n, a) {
    return i.timeout = s, i.open(e, t), i.onload = () => {
      let l = this.parseJSON(i.responseText);
      a && a(l);
    }, n && (i.ontimeout = n), i.onprogress = () => {
    }, i.send(o), i;
  }
  static xhrRequest(i, e, t, o, s, n, a, l) {
    i.open(e, t, !0), i.timeout = n;
    for (let [c, d] of Object.entries(o)) i.setRequestHeader(c, d);
    return i.onerror = () => l && l(null), i.onreadystatechange = () => {
      if (i.readyState === _r.complete && l) {
        let c = this.parseJSON(i.responseText);
        l(c);
      }
    }, a && (i.ontimeout = a), i.send(s), i;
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
      let s = e ? `${e}[${o}]` : o, n = i[o];
      typeof n == "object" ? t.push(this.serialize(n, s)) : t.push(encodeURIComponent(s) + "=" + encodeURIComponent(n));
    }
    return t.join("&");
  }
  static appendParams(i, e) {
    if (Object.keys(e).length === 0) return i;
    let t = i.match(/\?/) ? "&" : "?";
    return `${i}${t}${this.serialize(e)}`;
  }
}, Gr = (i) => {
  let e = "", t = new Uint8Array(i), o = t.byteLength;
  for (let s = 0; s < o; s++) e += String.fromCharCode(t[s]);
  return btoa(e);
}, zt = class {
  constructor(i, e) {
    e && e.length === 2 && e[1].startsWith(Po) && (this.authToken = atob(e[1].slice(Po.length))), this.endPoint = null, this.token = null, this.skipHeartbeat = !0, this.reqs = /* @__PURE__ */ new Set(), this.awaitingBatchAck = !1, this.currentBatch = null, this.currentBatchTimer = null, this.batchBuffer = [], this.onopen = function() {
    }, this.onerror = function() {
    }, this.onmessage = function() {
    }, this.onclose = function() {
    }, this.pollEndpoint = this.normalizeEndpoint(i), this.readyState = et.connecting, setTimeout(() => this.poll(), 0);
  }
  normalizeEndpoint(i) {
    return i.replace("ws://", "http://").replace("wss://", "https://").replace(new RegExp("(.*)/" + Eo.websocket), "$1/" + Eo.longpoll);
  }
  endpointURL() {
    return Ii.appendParams(this.pollEndpoint, { token: this.token });
  }
  closeAndRetry(i, e, t) {
    this.close(i, e, t), this.readyState = et.connecting;
  }
  ontimeout() {
    this.onerror("timeout"), this.closeAndRetry(1005, "timeout", !1);
  }
  isActive() {
    return this.readyState === et.open || this.readyState === et.connecting;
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
          s.forEach((n) => {
            setTimeout(() => this.onmessage({ data: n }), 0);
          }), this.poll();
          break;
        case 204:
          this.poll();
          break;
        case 410:
          this.readyState = et.open, this.onopen({}), this.poll();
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
    typeof i != "string" && (i = Gr(i)), this.currentBatch ? this.currentBatch.push(i) : this.awaitingBatchAck ? this.batchBuffer.push(i) : (this.currentBatch = [i], this.currentBatchTimer = setTimeout(() => {
      this.batchSend(this.currentBatch), this.currentBatch = null;
    }, 0));
  }
  batchSend(i, e = 0) {
    this.awaitingBatchAck = !0;
    const t = e + qr, o = i.slice(e, t);
    this.ajax("POST", { "Content-Type": "application/x-ndjson" }, o.join(`
`), () => this.onerror("timeout"), (s) => {
      !s || s.status !== 200 ? (this.awaitingBatchAck = !1, this.onerror(s && s.status), this.closeAndRetry(1011, "internal server error", !1)) : t < i.length ? this.batchSend(i, t) : this.batchBuffer.length > 0 ? (this.batchSend(this.batchBuffer), this.batchBuffer = []) : this.awaitingBatchAck = !1;
    });
  }
  close(i, e, t) {
    for (let s of this.reqs) s.abort();
    this.readyState = et.closed;
    let o = Object.assign({ code: 1e3, reason: void 0, wasClean: !0 }, { code: i, reason: e, wasClean: t });
    this.batchBuffer = [], clearTimeout(this.currentBatchTimer), this.currentBatchTimer = null, typeof CloseEvent < "u" ? this.onclose(new CloseEvent("close", o)) : this.onclose(o);
  }
  ajax(i, e, t, o, s) {
    let n, a = () => {
      this.reqs.delete(n), o();
    };
    n = Ii.request(i, this.endpointURL(), e, t, this.timeout, a, (l) => {
      this.reqs.delete(n), this.isActive() && s(l);
    }), this.reqs.add(n);
  }
}, Hr = class ti {
  constructor(e, t = {}) {
    let o = t.events || { state: "presence_state", diff: "presence_diff" };
    this.state = /* @__PURE__ */ Object.create(null), this.pendingDiffs = [], this.channel = e, this.joinRef = null, this.caller = { onJoin: function() {
    }, onLeave: function() {
    }, onSync: function() {
    } }, this.channel.on(o.state, (s) => {
      let { onJoin: n, onLeave: a, onSync: l } = this.caller;
      this.joinRef = this.channel.joinRef(), this.state = ti.syncState(this.state, s, n, a), this.pendingDiffs.forEach((c) => {
        this.state = ti.syncDiff(this.state, c, n, a);
      }), this.pendingDiffs = [], l();
    }), this.channel.on(o.diff, (s) => {
      let { onJoin: n, onLeave: a, onSync: l } = this.caller;
      this.inPendingSyncState() ? this.pendingDiffs.push(s) : (this.state = ti.syncDiff(this.state, s, n, a), l());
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
    return ti.list(this.state, e);
  }
  inPendingSyncState() {
    return !this.joinRef || this.joinRef !== this.channel.joinRef();
  }
  static syncState(e, t, o, s) {
    let n = this.toNullProtoObj(this.clone(e));
    t = this.toNullProtoObj(t);
    let a = /* @__PURE__ */ Object.create(null), l = /* @__PURE__ */ Object.create(null);
    return this.map(n, (c, d) => {
      t[c] || (l[c] = d);
    }), this.map(t, (c, d) => {
      let p = n[c];
      if (p) {
        let v = d.metas.map((f) => f.phx_ref), m = p.metas.map((f) => f.phx_ref), b = d.metas.filter((f) => m.indexOf(f.phx_ref) < 0), u = p.metas.filter((f) => v.indexOf(f.phx_ref) < 0);
        b.length > 0 && (a[c] = d, a[c].metas = b), u.length > 0 && (l[c] = this.clone(p), l[c].metas = u);
      } else a[c] = d;
    }), this.syncDiff(n, { joins: a, leaves: l }, o, s);
  }
  static syncDiff(e, t, o, s) {
    e = this.toNullProtoObj(e);
    let { joins: n, leaves: a } = this.clone(t);
    return o || (o = function() {
    }), s || (s = function() {
    }), this.map(n, (l, c) => {
      let d = e[l];
      if (e[l] = this.clone(c), d) {
        let p = e[l].metas.map((m) => m.phx_ref), v = d.metas.filter((m) => p.indexOf(m.phx_ref) < 0);
        e[l].metas.unshift(...v);
      }
      o(l, d, c);
    }), this.map(a, (l, c) => {
      let d = e[l];
      if (!d) return;
      let p = c.metas.map((v) => v.phx_ref);
      d.metas = d.metas.filter((v) => p.indexOf(v.phx_ref) < 0), s(l, d, c), d.metas.length === 0 && delete e[l];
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
}, Ci = { HEADER_LENGTH: 1, META_LENGTH: 4, KINDS: { push: 0, reply: 1, broadcast: 2 }, encode(i, e) {
  if (i.payload.constructor === ArrayBuffer) return e(this.binaryEncode(i));
  {
    let t = [i.join_ref, i.ref, i.topic, i.event, i.payload];
    return e(JSON.stringify(t));
  }
}, decode(i, e) {
  if (i.constructor === ArrayBuffer) return e(this.binaryDecode(i));
  {
    let [t, o, s, n, a] = JSON.parse(i);
    return e({ join_ref: t, ref: o, topic: s, event: n, payload: a });
  }
}, binaryEncode(i) {
  let { join_ref: e, ref: t, event: o, topic: s, payload: n } = i, a = new TextEncoder(), l = a.encode(e), c = a.encode(t), d = a.encode(s), p = a.encode(o);
  this.assertFieldSize(l.byteLength, "join_ref"), this.assertFieldSize(c.byteLength, "ref"), this.assertFieldSize(d.byteLength, "topic"), this.assertFieldSize(p.byteLength, "event");
  let v = this.META_LENGTH + l.byteLength + c.byteLength + d.byteLength + p.byteLength, m = new ArrayBuffer(this.HEADER_LENGTH + v), b = new Uint8Array(m), u = new DataView(m), f = 0;
  u.setUint8(f++, this.KINDS.push), u.setUint8(f++, l.byteLength), u.setUint8(f++, c.byteLength), u.setUint8(f++, d.byteLength), u.setUint8(f++, p.byteLength), b.set(l, f), f += l.byteLength, b.set(c, f), f += c.byteLength, b.set(d, f), f += d.byteLength, b.set(p, f), f += p.byteLength;
  var w = new Uint8Array(m.byteLength + n.byteLength);
  return w.set(b, 0), w.set(new Uint8Array(n), m.byteLength), w.buffer;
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
  let o = e.getUint8(1), s = e.getUint8(2), n = e.getUint8(3), a = this.HEADER_LENGTH + this.META_LENGTH - 1, l = t.decode(i.slice(a, a + o));
  a = a + o;
  let c = t.decode(i.slice(a, a + s));
  a = a + s;
  let d = t.decode(i.slice(a, a + n));
  a = a + n;
  let p = i.slice(a, i.byteLength);
  return { join_ref: l, ref: null, topic: c, event: d, payload: p };
}, decodeReply(i, e, t) {
  let o = e.getUint8(1), s = e.getUint8(2), n = e.getUint8(3), a = e.getUint8(4), l = this.HEADER_LENGTH + this.META_LENGTH, c = t.decode(i.slice(l, l + o));
  l = l + o;
  let d = t.decode(i.slice(l, l + s));
  l = l + s;
  let p = t.decode(i.slice(l, l + n));
  l = l + n;
  let v = t.decode(i.slice(l, l + a));
  l = l + a;
  let m = i.slice(l, i.byteLength), b = { status: v, response: m };
  return { join_ref: c, ref: d, topic: p, event: st.reply, payload: b };
}, decodeBroadcast(i, e, t) {
  let o = e.getUint8(1), s = e.getUint8(2), n = this.HEADER_LENGTH + 2, a = t.decode(i.slice(n, n + o));
  n = n + o;
  let l = t.decode(i.slice(n, n + s));
  n = n + s;
  let c = i.slice(n, i.byteLength);
  return { join_ref: null, ref: null, topic: a, event: l, payload: c };
} }, Ur = class {
  constructor(i, e = {}) {
    this.stateChangeCallbacks = { open: [], close: [], error: [], message: [] }, this.channels = [], this.sendBuffer = [], this.ref = 0, this.fallbackRef = null, this.timeout = e.timeout || Dr, this.transport = e.transport || Qe.WebSocket || zt, this.conn = void 0, this.primaryPassedHealthCheck = !1, this.longPollFallbackMs = e.longPollFallbackMs, this.fallbackTimer = null;
    let t = null;
    try {
      t = Qe && Qe.sessionStorage;
    } catch {
    }
    this.sessionStore = e.sessionStorage || t, this.establishedConnections = 0, this.defaultEncoder = Ci.encode.bind(Ci), this.defaultDecoder = Ci.decode.bind(Ci), this.closeWasClean = !0, this.disconnecting = !1, this.binaryType = e.binaryType || "arraybuffer", this.connectClock = 1, this.pageHidden = !1, this.encode = void 0, this.decode = void 0, this.transport !== zt ? (this.encode = e.encode || this.defaultEncoder, this.decode = e.decode || this.defaultDecoder) : (this.encode = this.defaultEncoder, this.decode = this.defaultDecoder);
    let o = null;
    jt && jt.addEventListener && (jt.addEventListener("pagehide", (s) => {
      this.conn && (this.disconnect(), o = this.connectClock);
    }), jt.addEventListener("pageshow", (s) => {
      o === this.connectClock && (o = null, this.connect());
    }), jt.addEventListener("visibilitychange", () => {
      document.visibilityState === "hidden" ? this.pageHidden = !0 : (this.pageHidden = !1, !this.isConnected() && !this.closeWasClean && this.teardown(() => this.connect()));
    })), this.heartbeatIntervalMs = e.heartbeatIntervalMs || 3e4, this.autoSendHeartbeat = e.autoSendHeartbeat ?? !0, this.heartbeatCallback = e.heartbeatCallback ?? (() => {
    }), this.rejoinAfterMs = (s) => e.rejoinAfterMs ? e.rejoinAfterMs(s) : [1e3, 2e3, 5e3][s - 1] || 1e4, this.reconnectAfterMs = (s) => e.reconnectAfterMs ? e.reconnectAfterMs(s) : [10, 50, 100, 150, 200, 250, 500, 1e3, 2e3][s - 1] || 5e3, this.logger = e.logger || null, !this.logger && e.debug && (this.logger = (s, n, a) => {
      console.log(`${s}: ${n}`, a);
    }), this.longpollerTimeout = e.longpollerTimeout || 2e4, this.params = Ut(e.params || {}), this.endPoint = `${i}/${Eo.websocket}`, this.vsn = e.vsn || jr, this.heartbeatTimeoutTimer = null, this.heartbeatTimer = null, this.heartbeatSentAt = null, this.pendingHeartbeatRef = null, this.reconnectTimer = new hn(() => {
      if (this.pageHidden) {
        this.log("Not reconnecting as page is hidden!"), this.teardown();
        return;
      }
      this.teardown(async () => {
        e.beforeReconnect && await e.beforeReconnect(), this.connect();
      });
    }, this.reconnectAfterMs), this.authToken = e.authToken && Ut(e.authToken);
  }
  getLongPollTransport() {
    return zt;
  }
  replaceTransport(i) {
    this.connectClock++, this.closeWasClean = !0, clearTimeout(this.fallbackTimer), this.reconnectTimer.reset(), this.conn && (this.conn.close(), this.conn = null), this.transport = i;
  }
  protocol() {
    return location.protocol.match(/^https/) ? "wss" : "ws";
  }
  endPointURL() {
    let i = Ii.appendParams(Ii.appendParams(this.endPoint, this.params()), { vsn: this.vsn });
    return i.charAt(0) !== "/" ? i : i.charAt(1) === "/" ? `${this.protocol()}:${i}` : `${this.protocol()}://${location.host}${i}`;
  }
  disconnect(i, e, t) {
    this.connectClock++, this.disconnecting = !0, this.closeWasClean = !0, clearTimeout(this.fallbackTimer), this.reconnectTimer.reset(), this.teardown(() => {
      this.disconnecting = !1, i && i();
    }, e, t);
  }
  connect(i) {
    i && (console && console.log("passing params to connect is deprecated. Instead pass :params to the Socket constructor"), this.params = Ut(i)), !(this.conn && !this.disconnecting) && (this.longPollFallbackMs && this.transport !== zt ? this.connectWithFallback(zt, this.longPollFallbackMs) : this.transportConnect());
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
    return i === zt ? "LongPoll" : i.name;
  }
  transportConnect() {
    this.connectClock++, this.closeWasClean = !1;
    let i;
    this.authToken && (i = ["phoenix", `${Po}${btoa(this.authToken()).replace(/=/g, "")}`]), this.conn = new this.transport(this.endPointURL(), i), this.conn.binaryType = this.binaryType, this.conn.timeout = this.longpollerTimeout, this.conn.onopen = () => this.onConnOpen(), this.conn.onerror = (e) => this.onConnError(e), this.conn.onmessage = (e) => this.onConnMessage(e), this.conn.onclose = (e) => this.onConnClose(e);
  }
  getSession(i) {
    return this.sessionStore && this.sessionStore.getItem(i);
  }
  storeSession(i, e) {
    this.sessionStore && this.sessionStore.setItem(i, e);
  }
  connectWithFallback(i, e = 2500) {
    clearTimeout(this.fallbackTimer);
    let t = !1, o = !0, s, n, a = this.transportName(i), l = (c) => {
      this.log("transport", `falling back to ${a}...`, c), this.off([s, n]), o = !1, this.replaceTransport(i), this.transportConnect();
    };
    if (this.getSession(`phx:fallback:${a}`)) return l("memorized");
    this.fallbackTimer = setTimeout(l, e), n = this.onError((c) => {
      this.log("transport", "error", c), o && !t && (clearTimeout(this.fallbackTimer), l(c));
    }), this.fallbackRef && this.off([this.fallbackRef]), this.fallbackRef = this.onOpen(() => {
      if (t = !0, !o) {
        let c = this.transportName(i);
        return this.primaryPassedHealthCheck || this.storeSession(`phx:fallback:${c}`, "true"), this.log("transport", `established ${c} fallback`);
      }
      clearTimeout(this.fallbackTimer), this.fallbackTimer = setTimeout(l, e), this.ping((c) => {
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
      this.triggerChanError(new Error("heartbeat timeout")), this.closeWasClean = !1, this.teardown(() => this.reconnectTimer.scheduleTimeout(), Ir, "heartbeat timeout");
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
    if (t === 5 || i.readyState === et.closed) {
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
      e.isErrored() || e.isLeaving() || e.isClosed() || e.trigger(st.error, i);
    });
  }
  connectionState() {
    switch (this.conn && this.conn.readyState) {
      case et.connecting:
        return "connecting";
      case et.open:
        return "open";
      case et.closing:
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
    let t = new Fr(i, e, this);
    return this.channels.push(t), t;
  }
  push(i) {
    if (this.hasLogger()) {
      let { topic: e, event: t, payload: o, ref: s, join_ref: n } = i;
      this.log("push", `${e} ${t} (${n}, ${s})`, o);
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
      let { topic: t, event: o, payload: s, ref: n, join_ref: a } = e;
      if (n && n === this.pendingHeartbeatRef) {
        const l = this.heartbeatSentAt ? Date.now() - this.heartbeatSentAt : void 0;
        this.clearHeartbeats();
        try {
          this.heartbeatCallback(s.status === "ok" ? "ok" : "error", l);
        } catch (c) {
          this.log("error", "error in heartbeat callback", c);
        }
        this.pendingHeartbeatRef = null, this.heartbeatSentAt = null, this.autoSendHeartbeat && (this.heartbeatTimer = setTimeout(() => this.sendHeartbeat(), this.heartbeatIntervalMs));
      }
      this.hasLogger() && this.log("receive", `${s.status || ""} ${t} ${o} ${n && "(" + n + ")" || ""}`.trim(), s);
      for (let l = 0; l < this.channels.length; l++) {
        const c = this.channels[l];
        c.isMember(t, o, s, a) && c.trigger(o, s, n, a);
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
class ni {
  constructor(e, t) {
    const o = Nr(t);
    this.presence = new Hr(e.getChannel(), o), this.presence.onJoin((s, n, a) => {
      const l = ni.onJoinPayload(s, n, a);
      e.getChannel().trigger("presence", l);
    }), this.presence.onLeave((s, n, a) => {
      const l = ni.onLeavePayload(s, n, a);
      e.getChannel().trigger("presence", l);
    }), this.presence.onSync(() => {
      e.getChannel().trigger("presence", { event: "sync" });
    });
  }
  get state() {
    return ni.transformState(this.presence.state);
  }
  static transformState(e) {
    return e = Or(e), Object.getOwnPropertyNames(e).reduce((t, o) => {
      const s = e[o];
      return t[o] = Li(s), t;
    }, {});
  }
  static onJoinPayload(e, t, o) {
    const s = ks(t), n = Li(o);
    return { event: "join", key: e, currentPresences: s, newPresences: n };
  }
  static onLeavePayload(e, t, o) {
    const s = ks(t), n = Li(o);
    return { event: "leave", key: e, currentPresences: s, leftPresences: n };
  }
}
function Li(i) {
  return i.metas.map((e) => {
    const t = Object.getOwnPropertyDescriptors(e), o = Object.defineProperties({}, t);
    return o.presence_ref = o.phx_ref, delete o.phx_ref, delete o.phx_ref_prev, o;
  });
}
function Or(i) {
  return JSON.parse(JSON.stringify(i));
}
function Nr(i) {
  return i?.events && { events: i.events };
}
function ks(i) {
  return i?.metas ? Li(i) : [];
}
var xs;
(function(i) {
  i.SYNC = "sync", i.JOIN = "join", i.LEAVE = "leave";
})(xs || (xs = {}));
class Vr {
  get state() {
    return this.presenceAdapter.state;
  }
  constructor(e, t) {
    this.channel = e, this.presenceAdapter = new ni(this.channel.channelAdapter, t);
  }
}
function Wr(i) {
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
class Xr {
  constructor(e, t, o) {
    const s = Kr(o);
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
    if (this.channel.pushBuffer.length > Tr) {
      const n = this.channel.pushBuffer.shift();
      n.cancelTimeout(), this.socket.log("channel", `discarded push due to buffer overflow: ${n.event}`, n.payload());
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
function Kr(i) {
  return { config: Object.assign({ broadcast: { ack: !1, self: !1 }, presence: { key: "", enabled: !1 }, private: !1 }, i.config) };
}
const Jr = /[,()"\\]/, Yr = (i) => Jr.test(i) || i !== i.trim(), Zr = (i) => `"${i.replace(/\\/g, "\\\\").replace(/"/g, '\\"')}"`, Ms = (i) => {
  const e = i === null ? "null" : String(i);
  return Yr(e) ? Zr(e) : e;
}, Qr = (i) => i === null ? "null" : String(i), el = (i, e) => {
  if (i === "in") {
    const t = Array.isArray(e) ? e : [e];
    if (t.length === 0) throw new Error("Realtime `in` filter requires at least one value.");
    return `in.(${Array.from(new Set(t)).map((o) => Ms(o)).join(",")})`;
  }
  return i === "is" ? `is.${Qr(e)}` : `${i}.${Ms(e)}`;
};
class tl {
  constructor() {
    this.filters = [];
  }
  add(e, t, o, s = !1) {
    const n = s ? "not." : "";
    return this.filters.push(`${e}=${n}${el(t, o)}`), this;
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
var Ss;
(function(i) {
  i.ALL = "*", i.INSERT = "INSERT", i.UPDATE = "UPDATE", i.DELETE = "DELETE";
})(Ss || (Ss = {}));
var bt;
(function(i) {
  i.BROADCAST = "broadcast", i.PRESENCE = "presence", i.POSTGRES_CHANGES = "postgres_changes", i.SYSTEM = "system";
})(bt || (bt = {}));
var nt;
(function(i) {
  i.SUBSCRIBED = "SUBSCRIBED", i.TIMED_OUT = "TIMED_OUT", i.CLOSED = "CLOSED", i.CHANNEL_ERROR = "CHANNEL_ERROR";
})(nt || (nt = {}));
class at {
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
    var s, n;
    if (this.topic = e, this.params = t, this.socket = o, this.bindings = {}, this.subTopic = e.replace(/^realtime:/i, ""), this.params.config = Object.assign({ broadcast: { ack: !1, self: !1 }, presence: { key: "", enabled: !1 }, private: !1 }, t.config), this.channelAdapter = new Xr(this.socket.socketAdapter, e, this.params), this.presence = new Vr(this), this._onClose(() => {
      this.socket._remove(this);
    }), this._updateFilterTransform(), this.broadcastEndpointURL = cn(this.socket.socketAdapter.endPointURL()), this.private = this.params.config.private || !1, !this.private && !((n = (s = this.params.config) === null || s === void 0 ? void 0 : s.broadcast) === null || n === void 0) && n.replay) throw new Error(`tried to use replay on public channel '${this.topic}'. It must be a private channel.`);
  }
  subscribe(e, t = this.timeout) {
    var o, s, n, a;
    if (this.socket.isConnected() || this.socket.connect(), this.channelAdapter.isClosed()) {
      const { config: { broadcast: l, presence: c, private: d, postgres_changes_options: p } } = this.params, v = (s = (o = this.bindings.postgres_changes) === null || o === void 0 ? void 0 : o.map((w) => w.filter)) !== null && s !== void 0 ? s : [], m = !!this.bindings[bt.PRESENCE] && this.bindings[bt.PRESENCE].length > 0 || ((n = this.params.config.presence) === null || n === void 0 ? void 0 : n.enabled) === !0, b = {}, u = Object.assign({ broadcast: l, presence: Object.assign(Object.assign({}, c), { enabled: m }), postgres_changes: v, private: d }, p ? { postgres_changes_options: p } : {});
      this.socket.accessTokenValue && (b.access_token = this.socket.accessTokenValue), this._onError((w) => {
        e?.(nt.CHANNEL_ERROR, Wr(w));
      }), this._onClose(() => e?.(nt.CLOSED)), this.updateJoinPayload(Object.assign({ config: u }, b)), this._updateFilterMessage();
      const f = p?.wait && v.length > 0 ? Math.max(t, ((a = p.timeout) !== null && a !== void 0 ? a : Cr) + $r) : t;
      this.channelAdapter.subscribe(f).receive("ok", async ({ postgres_changes: w }) => {
        if (this.socket._isManualToken() || this.socket.setAuth(), w === void 0) {
          e?.(nt.SUBSCRIBED);
          return;
        }
        this._updatePostgresBindings(w, e);
      }).receive("error", (w) => {
        this.state = ut.errored;
        const y = Object.values(w).join(", ") || "error";
        e?.(nt.CHANNEL_ERROR, new Error(y, { cause: w }));
      }).receive("timeout", () => {
        e?.(nt.TIMED_OUT);
      });
    }
    return this;
  }
  _updatePostgresBindings(e, t) {
    var o;
    const s = this.bindings.postgres_changes, n = (o = s?.length) !== null && o !== void 0 ? o : 0, a = [];
    for (let l = 0; l < n; l++) {
      const c = s[l], { filter: { event: d, schema: p, table: v, filter: m } } = c, b = e && e[l];
      if (b && b.event === d && at.isFilterValueEqual(b.schema, p) && at.isFilterValueEqual(b.table, v) && at.isFilterValueEqual(b.filter, m)) a.push(Object.assign(Object.assign({}, c), { id: b.id }));
      else {
        this.unsubscribe(), this.state = ut.errored, t?.(nt.CHANNEL_ERROR, new Error("mismatch between server and client bindings for postgres changes"));
        return;
      }
    }
    this.bindings.postgres_changes = a, this.state != ut.errored && t && t(nt.SUBSCRIBED);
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
    const s = this.channelAdapter.isJoined() || this.channelAdapter.isJoining(), n = e === bt.PRESENCE || e === bt.POSTGRES_CHANGES;
    if (s && n) throw this.socket.log("channel", `cannot add \`${e}\` callbacks for ${this.topic} after \`subscribe()\`.`), new Error(`cannot add \`${e}\` callbacks for ${this.topic} after \`subscribe()\`.`);
    return this._on(e, t, o);
  }
  async httpSend(e, t, o = {}) {
    var s;
    if (t == null) return Promise.reject(new Error("Payload is required for httpSend()"));
    const n = t instanceof ArrayBuffer || ArrayBuffer.isView(t), a = { apikey: this.socket.apiKey ? this.socket.apiKey : "", "Content-Type": n ? "application/octet-stream" : "application/json" };
    this.socket.accessTokenValue && (a.Authorization = `Bearer ${this.socket.accessTokenValue}`);
    const l = new URL(this.broadcastEndpointURL);
    if (l.pathname += `/${encodeURIComponent(this.subTopic)}/events/${encodeURIComponent(e)}`, this.private && l.searchParams.set("private", "true"), o.persist) {
      if (!this.private) return Promise.reject(new Error("Realtime httpSend() cannot store a message on a public channel."));
      const v = typeof o.persist == "object" ? o.persist.ttl : void 0;
      v === void 0 ? l.searchParams.set("persist", "true") : l.searchParams.set("persist[ttl]", String(v));
    }
    const c = { method: "POST", headers: a, body: n ? t : JSON.stringify(t) }, d = await this._fetchWithTimeout(l.toString(), c, (s = o.timeout) !== null && s !== void 0 ? s : this.timeout);
    if (d.status === 202) return { success: !0 };
    if (d.status === 404) return Promise.reject(new Error("httpSend() requires Realtime server v2.97.0 or newer; the endpoint returned 404. Update your Supabase CLI to a recent version, or upgrade the Realtime server in your self-hosted setup. See https://github.com/supabase/supabase-js/blob/master/packages/core/realtime-js/migrations/httpsend-server-version.md"));
    let p = d.statusText;
    try {
      const v = await d.json();
      p = v.error || v.message || p;
    } catch {
    }
    return Promise.reject(new Error(p));
  }
  async send(e, t = {}) {
    var o, s;
    if (e.type === "broadcast" && e.persist && (!this.private || this.socket.vsn === nn)) {
      const n = this.private ? "Realtime send() cannot store a message with protocol 1.0.0. Use httpSend() or connect with vsn 2.0.0." : "Realtime send() cannot store a message on a public channel.";
      return this.socket.hasLogger() ? this.socket.log("channel", n) : console.error(n), "error";
    }
    if (!this.channelAdapter.canPush() && e.type === "broadcast") {
      const n = "Realtime send() is automatically falling back to REST API. This behavior will be deprecated in the future. Please use httpSend() explicitly for REST delivery.";
      this.socket.hasLogger() ? this.socket.log("channel", n) : console.warn(n);
      const { event: a, payload: l } = e;
      if (e.persist) {
        const p = "Realtime send() fell back to REST and cannot store this message. The batch endpoint does not support persistence. Use httpSend() or send after the channel is connected and subscribed.";
        return this.socket.hasLogger() ? this.socket.log("channel", p) : console.error(p), "error";
      }
      const c = { apikey: this.socket.apiKey ? this.socket.apiKey : "", "Content-Type": "application/json" };
      this.socket.accessTokenValue && (c.Authorization = `Bearer ${this.socket.accessTokenValue}`);
      const d = { method: "POST", headers: c, body: JSON.stringify({ messages: [{ topic: this.subTopic, event: a, payload: l, private: this.private }] }) };
      try {
        const p = await this._fetchWithTimeout(this.broadcastEndpointURL, d, (o = t.timeout) !== null && o !== void 0 ? o : this.timeout);
        return await ((s = p.body) === null || s === void 0 ? void 0 : s.cancel()), p.ok ? "ok" : "error";
      } catch (p) {
        return p instanceof Error && p.name === "AbortError" ? "timed out" : "error";
      }
    } else return new Promise((n) => {
      var a, l, c, d;
      const p = this.channelAdapter.push(e.type, e, (a = t.timeout) !== null && a !== void 0 ? a : this.timeout);
      e.type === "broadcast" && !(!((d = (c = (l = this.params) === null || l === void 0 ? void 0 : l.config) === null || c === void 0 ? void 0 : c.broadcast) === null || d === void 0) && d.ack) && n("ok"), p.receive("ok", () => n("ok")), p.receive("error", (v) => n(e.persist && typeof v?.error == "string" ? v.error : "error")), p.receive("timeout", () => n("timed out"));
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
    const s = new AbortController(), n = setTimeout(() => s.abort(), o), a = await this.socket.fetch(e, Object.assign(Object.assign({}, t), { signal: s.signal }));
    return clearTimeout(n), a;
  }
  _on(e, t, o) {
    var s;
    const n = e.toLocaleLowerCase(), a = t?.filter;
    if ((a instanceof tl || typeof a == "object" && a !== null && typeof a.build == "function") && (t = Object.assign(Object.assign({}, t), { filter: a.build() })), n === bt.POSTGRES_CHANGES && ((s = this.bindings[n]) === null || s === void 0 ? void 0 : s.find((d) => at.isSamePostgresFilter(d.filter, t)))) return this.socket.log("error", `duplicate \`postgres_changes\` binding for ${this.topic} ignored`, t), this;
    const l = this.channelAdapter.on(e, o), c = { type: n, filter: t, callback: o, ref: l };
    return this.bindings[n] ? this.bindings[n].push(c) : this.bindings[n] = [c], this._updateFilterMessage(), this;
  }
  _onClose(e) {
    this.channelAdapter.onClose(e);
  }
  _onError(e) {
    this.channelAdapter.onError(e);
  }
  _updateFilterMessage() {
    this.channelAdapter.updateFilterBindings((e, t, o) => {
      var s, n, a, l, c, d, p;
      const v = e.event.toLocaleLowerCase();
      if (this._notThisChannelEvent(v, o)) return !1;
      const m = (s = this.bindings[v]) === null || s === void 0 ? void 0 : s.find((b) => b.ref === e.ref);
      if (!m) return !0;
      if (["broadcast", "presence", "postgres_changes"].includes(v)) if ("id" in m) {
        const b = m.id, u = (n = m.filter) === null || n === void 0 ? void 0 : n.event;
        return b && ((a = t.ids) === null || a === void 0 ? void 0 : a.includes(b)) && (u === "*" || u?.toLocaleLowerCase() === ((l = t.data) === null || l === void 0 ? void 0 : l.type.toLocaleLowerCase()));
      } else {
        const b = (d = (c = m?.filter) === null || c === void 0 ? void 0 : c.event) === null || d === void 0 ? void 0 : d.toLocaleLowerCase();
        return b === "*" || b === ((p = t?.event) === null || p === void 0 ? void 0 : p.toLocaleLowerCase());
      }
      else return m.type.toLocaleLowerCase() === v;
    });
  }
  _notThisChannelEvent(e, t) {
    const { close: o, error: s, leave: n, join: a } = rn;
    return t && [o, s, n, a].includes(e) && t !== this.joinPush.ref;
  }
  _updateFilterTransform() {
    this.channelAdapter.updatePayloadTransform((e, t, o) => {
      if (typeof t == "object" && "ids" in t) {
        const s = t.data, { schema: n, table: a, commit_timestamp: l, type: c, errors: d } = s;
        return Object.assign(Object.assign({}, { schema: n, table: a, commit_timestamp: l, eventType: c, new: {}, old: {}, errors: d }), this._getPayloadRecords(s));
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
    var o, s, n, a;
    const l = (s = (o = e?.select) === null || o === void 0 ? void 0 : o.join()) !== null && s !== void 0 ? s : void 0, c = (a = (n = t?.select) === null || n === void 0 ? void 0 : n.join()) !== null && a !== void 0 ? a : void 0;
    return e?.event === t?.event && at.isFilterValueEqual(e?.schema, t?.schema) && at.isFilterValueEqual(e?.table, t?.table) && at.isFilterValueEqual(e?.filter, t?.filter) && l === c;
  }
  _getPayloadRecords(e) {
    const t = { new: {}, old: {} };
    return (e.type === "INSERT" || e.type === "UPDATE") && (t.new = ws(e.columns, e.record)), (e.type === "UPDATE" || e.type === "DELETE") && (t.old = ws(e.columns, e.old_record)), t;
  }
}
class il {
  constructor(e, t) {
    this.socket = new Ur(e, t);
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
    return new Promise((n) => {
      setTimeout(() => n("timeout"), s), this.socket.disconnect(() => {
        e(), n("ok");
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
    return this.socket.connectionState() == $o.connecting;
  }
  isDisconnecting() {
    return this.socket.connectionState() == $o.closing;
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
const Cs = { HEARTBEAT_INTERVAL: 25e3 }, ol = [1e3, 2e3, 5e3, 1e4], sl = 1e4;
function nl() {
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
function al() {
  try {
    if (typeof globalThis < "u" && globalThis.sessionStorage) return globalThis.sessionStorage;
  } catch {
  }
  return nl();
}
const rl = `
  addEventListener("message", (e) => {
    if (e.data.event === "start") {
      setInterval(() => postMessage({ event: "keepAlive" }), e.data.interval);
    }
  });`;
class ll {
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
    if (this.channels = new Array(), this.accessTokenValue = null, this.accessToken = null, this.apiKey = null, this.httpEndpoint = "", this.headers = {}, this.params = {}, this.ref = 0, this.serializer = new fi(), this._manuallySetToken = !1, this._authPromise = null, this._authGeneration = 0, this._workerHeartbeatTimer = void 0, this._pendingWorkerHeartbeatRef = null, this._pendingDisconnectTimer = null, this._disconnectOnEmptyChannelsAfterMs = 0, this._resolveFetch = (n) => n ? (...a) => n(...a) : (...a) => fetch(...a), !(!((o = t?.params) === null || o === void 0) && o.apikey)) throw new Error("API key is required to connect to Realtime");
    this.apiKey = t.params.apikey;
    const s = this._initializeOptions(t);
    this.socketAdapter = new il(e, s), this.httpEndpoint = cn(e), this.fetch = this._resolveFetch(t?.fetch);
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
    return this.socketAdapter.connectionState() || $o.closed;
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
    const o = `realtime:${e}`, s = this.getChannels().find((n) => n.topic === o);
    if (s) return s;
    {
      const n = new at(`realtime:${e}`, t, this);
      return this._cancelPendingDisconnect(), this.channels.push(n), n;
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
    } catch (n) {
      this.log("error", "Error fetching access token from callback", n), o = this.accessTokenValue;
    }
    else o = this.accessTokenValue;
    t === this._authGeneration && (this.accessToken ? this._manuallySetToken = !1 : s && (this._manuallySetToken = !0), this.accessTokenValue != o && (this.accessTokenValue = o, this.channels.forEach((n) => {
      const a = { access_token: o, version: xr };
      n.updateJoinPayload(a), n.joinedOnce && n.channelAdapter.isJoined() && n.channelAdapter.push(rn.access_token, { access_token: o });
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
      const o = new Blob([rl], { type: "application/javascript" });
      t = URL.createObjectURL(o);
    }
    return t;
  }
  _initializeOptions(e) {
    var t, o, s, n, a, l, c, d, p, v, m, b;
    this.worker = (t = e?.worker) !== null && t !== void 0 ? t : !1, this.accessToken = (o = e?.accessToken) !== null && o !== void 0 ? o : null;
    const u = {};
    u.timeout = (s = e?.timeout) !== null && s !== void 0 ? s : Sr, u.heartbeatIntervalMs = (n = e?.heartbeatIntervalMs) !== null && n !== void 0 ? n : Cs.HEARTBEAT_INTERVAL, this._disconnectOnEmptyChannelsAfterMs = (a = e?.disconnectOnEmptyChannelsAfterMs) !== null && a !== void 0 ? a : 2 * ((l = e?.heartbeatIntervalMs) !== null && l !== void 0 ? l : Cs.HEARTBEAT_INTERVAL), u.transport = (c = e?.transport) !== null && c !== void 0 ? c : wr.getWebSocketConstructor(), u.params = e?.params, u.logger = e?.logger, u.heartbeatCallback = this._wrapHeartbeatCallback(e?.heartbeatCallback), u.sessionStorage = (d = e?.sessionStorage) !== null && d !== void 0 ? d : al(), u.reconnectAfterMs = (p = e?.reconnectAfterMs) !== null && p !== void 0 ? p : ((M) => ol[M - 1] || sl);
    let f, w;
    const y = (v = e?.vsn) !== null && v !== void 0 ? v : Mr;
    switch (y) {
      case nn:
        f = (M, A) => A(JSON.stringify(M)), w = (M, A) => A(JSON.parse(M));
        break;
      case an:
        f = this.serializer.encode.bind(this.serializer), w = this.serializer.decode.bind(this.serializer);
        break;
      default:
        throw new Error(`Unsupported serializer version: ${y}`);
    }
    if (u.vsn = y, u.encode = (m = e?.encode) !== null && m !== void 0 ? m : f, u.decode = (b = e?.decode) !== null && b !== void 0 ? b : w, u.beforeReconnect = this._reconnectAuth.bind(this), (e?.logLevel || e?.log_level) && (this.logLevel = e.logLevel || e.log_level, u.params = Object.assign(Object.assign({}, u.params), { log_level: this.logLevel })), this.worker) {
      if (typeof window < "u" && !window.Worker) throw new Error("Web Worker is not supported");
      this.workerUrl = e?.workerUrl, u.autoSendHeartbeat = !this.worker;
    }
    return u;
  }
  async _reconnectAuth() {
    await this._waitForAuthIfNeeded(), this.isConnected() || this.connect();
  }
}
const dn = "https://tbykywgiestcqluotoes.supabase.co", pn = "sb_publishable_ODGRUABSXt3ICc5Jmp4AyA_u_s2sp7v", cl = ["Aimbot", "Wallhack", "Fly", "Speed hack", "Other"], hl = () => [r("Aimbot"), r("Wallhack"), r("Fly"), r("Speed hack"), r("Other")];
async function dl(i, e, t) {
  try {
    const o = await fetch(dn + "/rest/v1/player_reports", { method: "POST", headers: { apikey: pn, "content-type": "application/json" }, body: JSON.stringify({ reporter: i, reported: e, reason: t }) });
    return o.ok ? r("Report sent") : o.status === 409 ? r("Already reported") : r("Report failed");
  } catch {
    return r("Unable to send report");
  }
}
function $s(i) {
  return i && [i.x, i.y, i.z, i.yaw, i.pitch, i.shot, i.hp, i.life].every((e) => Number.isFinite(e) && Math.abs(e) < 1e5) && i.kit && (i.armor === void 0 || Number.isFinite(i.armor) && i.armor >= 0 && i.armor <= 50) && (i.outfit === void 0 || qs(i.outfit)) && Number.isInteger(i.kit.gun) && !!ke[i.kit.gun] && (i.kit.skin === void 0 || Number.isInteger(i.kit.skin) && !!ee[i.kit.skin]) && (i.kit.mod === void 0 || Number.isInteger(i.kit.mod) && !!Ct[i.kit.mod]) && (i.crouch === void 0 || Number.isFinite(i.crouch) && i.crouch >= 0 && i.crouch <= 1) && [1, 2, 5, 8].includes(i.kit.scope) && (i.kit.material === void 0 || Number.isInteger(i.kit.material) && !!Et[i.kit.material]) && typeof i.kit.carbon == "boolean" && (i.kit.laser === void 0 || typeof i.kit.laser == "boolean") && typeof i.stow == "boolean" && (i.air === void 0 || typeof i.air == "boolean");
}
const pl = () => Array.from(crypto.getRandomValues(new Uint8Array(8)), (i) => "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"[i % 32]).join("");
function ul(i) {
  return /^(DM-)?[A-HJ-NP-Z2-9]{8}$/.test(i);
}
class ml {
  id = crypto.randomUUID();
  code;
  host;
  client = new ll(dn.replace("https", "wss") + "/realtime/v1", { params: { apikey: pn } });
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
    this.host = !e, this.code = e || (t === "deathmatch" ? "DM-" : "") + pl(), this.code.startsWith("DM-") && (this.match = new Tn(), this.host && this.match.join(this.id)), this.channel = this.client.channel((this.match ? "ffa-v1-" : "duel-") + this.code);
  }
  connect() {
    this.clock = window.setInterval(() => this.tick(), 700), this.opened = Date.now(), this.channel.on("broadcast", { event: "game" }, ({ payload: e }) => {
      if (!(!e || typeof e.from != "string" || !En.test(e.from) || e.from === this.id || this.closed) && !(e.to && e.to !== this.id)) {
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
          if (e.type === "full") return this.fail(r("Room is full"));
          e.type === "welcome" && (this.peer = e.from, this.last = Date.now(), this.onReady());
        }
        e.from === this.peer && (this.last = Date.now(), e.type === "leave" && this.dropped(), e.type === "state" && $s(e.state) && (this.snapshot = e.state), e.type === "hit" && this.snapshot && this.onHit(e.head === !0, e.life, e.hits ?? 1, e.heads ?? +(e.head === !0)), e.type === "kill" && e.life === this.hitLife && e.life > this.lastKill && (this.lastKill = e.life, this.onKill()));
      }
    }).subscribe((e) => {
      this.closed || (e === "SUBSCRIBED" && !this.connected ? (this.connected = !0, this.opened = Date.now(), this.host ? this.onReady() : this.send("hello")) : ["CHANNEL_ERROR", "TIMED_OUT", "CLOSED"].includes(e) && this.fail(r("Connection lost. Try again.")));
    });
  }
  receiveGroup(e, t) {
    const o = Date.now();
    if (this.host && t.type === "hello") {
      if (!e.join(t.from)) return this.send("full", {}, t.from);
      this.seen.set(t.from, o), this.send("board", { board: e.board() }), this.onPeerChange(!0);
      return;
    }
    if (!this.host && !this.peer && t.type === "full") return this.fail(r("Room is full"));
    if (!this.host && t.board && (!this.peer || t.from === this.peer)) {
      const s = e.players.length;
      if (e.accept(t.board, t.from, this.id)) {
        const n = !this.peer;
        this.last = o, this.peer = t.from, n ? this.onReady() : s !== e.players.length && this.onPeerChange(!0);
      }
    }
    e.player(t.from) && (this.host && this.seen.set(t.from, o), t.type === "leave" ? this.host ? this.removePlayer(t.from) : t.from === this.peer && this.fail(r("Room closed by host")) : t.type === "state" && $s(t.state) && e.update(t.from, t, o) && this.send("board", { board: e.board() }));
  }
  removePlayer(e) {
    const t = this.match;
    this.seen.delete(e), !t.winner && (t.drop(e), this.send("board", { board: t.board() }), this.onPeerChange(this.seen.size > 0));
  }
  tick() {
    if (!this.connected) Date.now() - this.opened > 12e3 && this.fail(r("No connection to the game server"));
    else if (!this.host && !this.peer) Date.now() - this.opened > 4800 ? this.fail(r("Room not found. Check the code.")) : this.send("hello");
    else if (this.host && this.match) {
      const e = Date.now();
      for (const [t, o] of this.seen) e - o > 9500 && this.removePlayer(t);
      this.seen.size && e - this.lastSent > 500 && (this.match.advance(e), this.send("board", { board: this.match.board() }));
    } else this.peer && (Date.now() - this.last > 9500 ? this.dropped() : Date.now() - this.lastSent > 500 && this.send("ping"));
  }
  dropped() {
    this.lastKill = this.hitLife = -1, this.peer = "", this.snapshot = void 0, this.host ? this.onPeerChange(!1) : this.fail(r("Room closed by host"));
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
    const o = Date.now(), s = [0, 250, 83, 135, 240][e.players.length], n = this.pending.length ? s * 0.6 : 0;
    if (this.lastLife === t.life && o + n < this.nextPose && !this.fallDamage) return;
    this.nextPose = Math.max(o, this.nextPose) + s, this.lastLife = t.life, this.lastSent = o;
    const a = { seq: ++this.seq, state: t, strikes: this.pending, fall: this.fallDamage };
    this.pending = [], this.fallDamage = 0, this.host && (e.update(this.id, a, o), e.advance(o)), e.players.length > 1 && this.send("state", { ...a, board: this.host ? e.board() : void 0 });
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
const ro = [{ id: "fire", label: r("Fire"), title: r("Fire"), mouse: 0, look: !0 }, { id: "jump", label: r("Jump"), title: r("Jump, climb and swim up"), code: "Space" }, { id: "aim", label: r("Aim"), title: r("Aim"), mouse: 2, toggle: !0 }, { id: "crouch", label: r("Duck"), title: r("Crouch, slide and dive"), code: "KeyC" }, { id: "grab", label: "E", title: r("Pull up on a high bar"), code: "KeyE" }, { id: "reload", label: "R", title: r("Reload"), code: "KeyR" }, { id: "sprint", label: r("Sprint"), title: r("Sprint"), code: "ShiftLeft", toggle: !0 }, { id: "checkpoint", label: "T", title: r("Back to checkpoint"), code: "KeyT" }, { id: "map", label: r("Map"), title: r("Map"), code: "KeyM" }, { id: "menu", label: "☰", title: r("Menu"), code: "Escape" }], fl = [[r("Move"), r("Left thumb stick")], [r("Look"), r("Drag on the right half")], [r("Fire"), r("Fire · drag it to aim while shooting")], [r("Aim"), r("Aim · tap again to stop")], [r("Jump, climb, swim up"), r("Jump · hold at a wall")], [r("Crouch, slide, dive"), r("Duck")], [r("Sprint"), r("Sprint · tap to toggle")], [r("Pull up on a high bar"), r("Hold E")], [r("Reload"), "R"], [r("Checkpoint"), "T"], [r("Map"), r("Map")], [r("Menu"), "☰"]], vl = () => en(), gl = 0.3, $i = 0.383;
function bl(i, e) {
  const t = Math.hypot(i, e);
  if (t < gl) return [];
  const o = i / t, s = e / t, n = [];
  return s < -$i && n.push("KeyW"), s > $i && n.push("KeyS"), o < -$i && n.push("KeyA"), o > $i && n.push("KeyD"), n;
}
const Ts = 1.9, ei = 56;
function yl(i, e) {
  const t = document.createElement("div");
  t.id = "touch", t.innerHTML = '<div class="stick"><i></i></div>' + ro.map((u) => `<div class="touchKey ${u.id}" data-touch="${u.id}" role="button" aria-label="${u.title}">${u.label}</div>`).join(""), i.append(t), document.documentElement.classList.add("touch");
  const o = t.querySelector(".stick"), s = o.firstElementChild, n = /* @__PURE__ */ new Map(), a = /* @__PURE__ */ new Set();
  let l = [];
  const c = (u, f) => {
    u.code && e.key(u.code, f), u.mouse !== void 0 && e.button(u.mouse, f);
  }, d = (u) => {
    for (const f of l) u.includes(f) || e.key(f, !1);
    for (const f of u) l.includes(f) || e.key(f, !0);
    l = u;
  }, p = (u, f, w = 0, y = 0) => {
    o.classList.add("live"), o.style.left = u + "px", o.style.top = f + "px", s.style.transform = `translate(${w}px, ${y}px)`;
  }, v = () => {
    o.classList.remove("live"), o.style.left = o.style.top = s.style.transform = "";
  }, m = () => {
    for (const [u, f] of n) f.kind === "control" && (f.element.classList.remove("down"), f.control.toggle || c(f.control, !1)), t.hasPointerCapture(u) && t.releasePointerCapture(u);
    n.clear(), d([]);
    for (const u of a) {
      const f = ro.find((w) => w.id === u);
      c(f, !1), t.querySelector(`[data-touch="${u}"]`)?.classList.remove("on");
    }
    a.clear(), v();
  };
  t.addEventListener("pointerdown", (u) => {
    if (e.gesture(), u.preventDefault(), !e.enabled()) return m();
    try {
      t.setPointerCapture(u.pointerId);
    } catch {
    }
    const f = u.target.closest("[data-touch]"), w = f && ro.find((y) => y.id === f.dataset.touch);
    if (f && w) {
      if (n.set(u.pointerId, { kind: "control", control: w, element: f, x: u.clientX, y: u.clientY }), f.classList.add("down"), !w.toggle) return c(w, !0);
      const y = !a.has(w.id);
      return y ? a.add(w.id) : a.delete(w.id), f.classList.toggle("on", y), c(w, y);
    }
    u.clientX < innerWidth * 0.45 && ![...n.values()].some((y) => y.kind === "stick") ? (n.set(u.pointerId, { kind: "stick", x: u.clientX, y: u.clientY }), p(u.clientX, u.clientY)) : n.set(u.pointerId, { kind: "look", x: u.clientX, y: u.clientY });
  }), t.addEventListener("pointermove", (u) => {
    const f = n.get(u.pointerId);
    if (f) {
      if (u.preventDefault(), !e.enabled()) return m();
      if (f.kind === "stick") {
        let w = u.clientX - f.x, y = u.clientY - f.y;
        const M = Math.hypot(w, y);
        M > ei && (w *= ei / M, y *= ei / M), p(f.x, f.y, w, y), d(bl(w / ei, y / ei));
        return;
      }
      f.kind === "control" && !f.control.look || (e.look((u.clientX - f.x) * Ts, (u.clientY - f.y) * Ts), f.x = u.clientX, f.y = u.clientY);
    }
  });
  const b = (u) => {
    const f = n.get(u.pointerId);
    f && (n.delete(u.pointerId), f.kind === "stick" && (d([]), v()), f.kind === "control" && (f.element.classList.remove("down"), f.control.toggle || c(f.control, !1)));
  };
  return t.addEventListener("pointerup", b), t.addEventListener("pointercancel", b), t.addEventListener("lostpointercapture", b), t.addEventListener("contextmenu", (u) => u.preventDefault()), { reset: m };
}
const q = (i) => document.getElementById(i);
q("app").innerHTML = Pn;
const _o = q("overlay"), ue = q("panel");
let L, Fo, qe, te = "", Ot = "";
const Ae = Je("options", { volume: 55, mute: !1, fov: 82, sensitivity: 1, name: "Runner_01" }), Jt = vl(), Be = { ...Tt, ...Je("graphics", Jt ? ur : Tt) };
let X = Je("selected", 0), Se = Je("elims", 0), He = Je("outfit", 0), Go;
const Oe = (i) => "#" + i.toString(16).padStart(6, "0"), lo = Je("challengeTimes", []), mt = Mt.map((i, e) => Number.isFinite(lo[e]) && lo[e] > 0 ? lo[e] : 0), oe = Ln(Je("inventory", {}), Fe(Se)), Ni = (i) => qs(i, Fe(Se), oe.suits);
Ni(He) || (He = 0);
let Dt = He;
function Wt() {
  it("inventory", oe), q("coins").textContent = String(oe.coins);
}
Wt();
const Pt = (i) => zn(oe, i, ct), wl = Je("kits", []), we = ke.map((i, e) => An(e, wl[e], Fe(Se)));
for (const i of we) Vt(oe, i.skin ?? 0) || (i.skin = 0);
Pt(X) || (X = 0);
const Es = "/runner.png";
q("poster").src = Es, document.querySelector(".avatar").style.backgroundImage = 'url("' + Es + '")';
let Ps = 0, Ai = "";
function Xe(i) {
  q("toast").textContent = i, q("toast").hidden = !1, clearTimeout(Ps), Ps = window.setTimeout(() => q("toast").hidden = !0, 2600);
}
function Ho() {
  q("avatarName").textContent = Ae.name + "  ·  LV " + Fe(Se), q("name").textContent = Ae.name, q("level").textContent = "LVL " + String(Fe(Se)).padStart(2, "0"), document.querySelector('[data-action="audio"]').innerHTML = ve(Ae.mute ? "mute" : "audio");
}
function Uo() {
  return Ae.mute ? 0 : Ae.volume / 100;
}
function qi() {
  L && (L.fov = Ae.fov, L.sensitivity = Ae.sensitivity), it("options", Ae), Ho(), qo(Uo());
}
let Ue = !0;
function Vi() {
  q("equipped").textContent = ke[X].name, q("kitType").textContent = ke[X].type;
  try {
    q("gun").src = mi(we[X]);
  } catch {
    Ue = !1, q("gun").hidden = !0;
  }
  if (Ue && !L?.active) try {
    L ??= new on(), L.showLobby(we[X], He);
  } catch (i) {
    console.error(i), q("poster").hidden = !1;
  }
}
function We(i) {
  if (!Pt(i)) {
    Xe(r("Unlocks at level {level}", { level: ct[i] }));
    return;
  }
  X = i, it("kits", we), it("selected", X), L?.active && (!L.room || L.dead) && L.equip(we[X]), Vi();
}
let ai = !1;
function Ri() {
  Jt || document.pointerLockElement || !L?.active || L.dead || te || (ai = !0, q("focus").hidden = !0, L.hint(L.walk ? r("Drag with the left mouse button   ·   Hold it at the edge to keep turning") : r("Mouse unlocked   ·   Arrow keys to turn   ·   Left Alt to retry")));
}
function Xt() {
  if (!(!L?.active || L.dead || L.paused || document.pointerLockElement) && !Jt) {
    q("focus").hidden = !!L.walk, ai = !1;
    try {
      if (L.canvas.focus({ preventScroll: !0 }), !L.canvas.requestPointerLock) return Ri();
      L.canvas.requestPointerLock()?.catch(Ri);
    } catch {
      Ri();
    }
  }
}
function xe(i, e, t) {
  te !== i && (Ot = te === "pause" || te === "room" ? te : ""), te = i, ue.className = i, L?.active && !L.dead && (L.paused = !0, L.clearInput()), Fo?.reset(), document.pointerLockElement && document.exitPointerLock(), _o.hidden = !1, ue.innerHTML = `<div class="panelHead"><h2 id="modalName">${e}</h2>${V("close", ve("close"), "tool", r("Close"))}</div>` + t, ue.scrollTop = 0, ue.querySelector("button")?.focus({ preventScroll: !0 });
}
function Oo() {
  qe?.close(), qe = void 0;
}
let Lo;
function kl() {
  if (!Ue) return _i();
  L?.active && Wi(), xe("editor", "Mod IO  /  " + r("Map editor"), ""), Lo = fa(ue, (i) => qt(void 0, i));
}
function Kt() {
  Lo?.(), Lo = void 0, Oo(), te = Ot = "", _o.hidden = !0, ue.replaceChildren();
}
let No = 0, un = !1;
function ri(i = 0, e = !1) {
  No = i, un = e, xe("guide", "Parkour & Fight", la(i, e)), ue.querySelector(".solid")?.focus({ preventScroll: !0 });
}
function ft() {
  if (te === "guide") return ri(No, !un);
  if (te === "finished") {
    Wi();
    return;
  }
  te === "options" && L?.resize(Be), te === "pause" || !Ot ? (Kt(), L?.active && !L.dead && (L.paused = !1, Xt())) : Ot === "pause" ? Bi() : Ot === "room" && Vo();
}
let mn = !1;
function Wi() {
  if (mn) return location.reload();
  L?.active && (L.stop(), q("game").hidden = !0, q("home").hidden = !1, q("dead").hidden = !0, document.pointerLockElement && document.exitPointerLock(), Ho(), Vi()), Kt();
}
function xl() {
  if (Jt) return xe("controls", r("Controls"), `<div class="bindings">${fl.map(([i, e]) => `<div>${i}<kbd>${e}</kbd></div>`).join("")}</div>
      <p>${r("Hold Jump against a wall to climb, tap it again to kick away. Turn on Sprint to run. Settings has graphics quality and look sensitivity.")}</p>`);
  if (L?.active && L.walk) {
    const i = !!L.map?.water, e = [[r("Move"), "W A S D"], [r("Look"), r("Mouse or arrow keys")], [r("Lock cursor"), r("Left Alt")], [r("Sprint"), "Shift"], [r("Jump"), r("Space")], [r("Vault and climb"), r("W + Space")], [r("Pull up on a high bar"), r("Hold E")], [r("Jump off the bar"), r("Space")], [r("Fire and aim"), r("Left / right click")], [r("Holster or draw weapon"), "G / H"], [r("Reload"), "R"], [r("Loadout"), r("B or 1–9, 0")], [r("Bots return fire"), "F"], [r("Crouch and slide"), r("C or Ctrl")], ...i ? [[r("Dive"), "C"], [r("Swim up"), r("Space")]] : [], [i ? r("Lookout at the Hučák bridge") : r("Back to start"), "T"], [r("Map and travel"), "M"], [r("Pause and choose a playground"), "Esc"]];
    return xe("controls", r("Controls"), `<div class="bindings">${e.map(([t, o]) => `<div>${t}<kbd>${o}</kbd></div>`).join("")}</div>
      <p>${r("At a high bar, hold E to pull up and let go to drop down. When the cursor is visible, click to fire and drag to look around. At the edge of the screen the view keeps turning.")}</p>`);
  }
  xe("controls", r("Controls"), `<div class="bindings">${Gn.map(([i, e]) => `<div>${i}<kbd>${e}</kbd></div>`).join("")}</div>
    <p>${r("Hold W + Space against a wall to climb. Stay close to pull over the edge or tap Space again to kick away. Use the striped pads to launch.")}</p>
    <p>${r("You can fire in midair. The circle shows shot spread. Aim to tighten it or land for full accuracy.")}</p>
    <p>${r("Use C if Ctrl conflicts with a browser shortcut. Tap Ctrl while sprinting to slide. Tap it in the last 0.35 seconds of a fall to roll. Hold Ctrl to crouch. Turn around at spawn for the shooting range.")}</p>
    ${L?.active ? "" : V("tutorial", r("Tutorial"), "row")}
    <p>${r("Practice rings start a timed lap. In Parkour Challenge, land on each numbered platform in order. Press M for your map and T to return to the last checkpoint.")}</p>`);
}
function fn() {
  const { w: i, h: e } = Mo(Be, innerWidth, innerHeight, xo());
  q("pixels").textContent = i + " × " + e + " px", q("scale-out").textContent = Be.pixelScale + "%", it("graphics", Be);
}
function Ml() {
  xe("options", r("Settings"), `
    <div class="settingGrid"><div>
    <label>${r("Language")}${uo() === "en" ? "" : " / Language"}<select id="language">${Hn.map((i) => `<option value="${i.code}" ${i.code === uo() ? "selected" : ""}>${i.name}</option>`).join("")}</select></label>
    ${[["volume", r("Volume"), 0, 100, 1], ["sensitivity", Jt ? r("Look sensitivity") : r("Mouse sensitivity"), 0.2, 3, 0.1], ["fov", r("Field of view"), 65, 105, 1]].map(([i, e, t, o, s]) => `<label class="slider">${e}<output id="${i}-out">${Ae[i]}</output>
      <input type="range" min="${t}" max="${o}" step="${s}" data-slider="${i}" value="${Ae[i]}"></label>`).join("")}
    <label class="toggle">${r("Motion blur")} <input type="checkbox" id="blur" ${Be.blur ? "checked" : ""}></label>
    <label class="toggle">${r("Show FPS")} <input type="checkbox" id="showFps" ${Be.fps ? "checked" : ""}></label>
    </div><div>
    <label>${r("Graphics quality")}<select id="quality">${mr.map((i, e) => `<option value="${e}" ${Be.quality === e ? "selected" : ""}>${i}</option>`).join("")}</select></label>
    <label>${r("Resolution")}<select id="resolution">${fr.map((i) => `<option value="${i}" ${Be.resolution === i ? "selected" : ""}>${i ? Math.round(i * innerWidth / innerHeight) + " × " + i : r("Native")}</option>`).join("")}</select></label>
    <label class="slider">${r("Pixel scale")}<output id="scale-out"></output><input type="range" min="50" max="150" step="5" id="scale" value="${Be.pixelScale}"></label>
    <label>${r("Render size")}<output id="pixels"></output></label>
    <p>${r("Cinematic adds high-resolution reflections, shadows and extra lighting. Lower pixel scale for more FPS.")}</p>
    </div></div>
    ${V("close", r("Done"), "solid")}`), fn();
}
function vn(i) {
  Dt = i, Go?.wear(i);
  const e = tt[i];
  q("suit-name").textContent = e.name;
  const t = Ni(i);
  q("suit-info").textContent = i === He ? r("Equipped") : t ? r("Owned") : e.price ? r("{n} coins", { n: e.price }) : r("Level {level}", { level: e.level }), q("suitPerk").textContent = qn(i);
  const o = q("saveSuit");
  o.textContent = t ? i === He ? r("Save") : r("Equip & save") : e.price ? r("Buy & equip · {n} coins", { n: e.price }) : r("Unlocks at level {level}", { level: e.level }), o.disabled = !t && !e.price, q("gearNotice").textContent = "", ue.querySelectorAll(".swatches button").forEach((s, n) => s.setAttribute("aria-pressed", String(n === i)));
}
function gn() {
  q("armorPurchase").innerHTML = ve("shield") + "<span>" + r("Armor") + " <em>" + r("+50 protection each spawn") + "</em></span><b>" + (oe.armor ? r("Equipped") : r("Buy · {price} C", { price: Fs })) + "</b>", q("armorPurchase").classList.toggle("owned", oe.armor), q("gearCoins").textContent = r("{n} coins", { n: oe.coins });
}
function Sl() {
  const i = (e) => {
    const t = tt[e];
    return `<button data-action="wear-${e}" title="${t.name} · ${t.price ? r("{n} coins", { n: t.price }) : r("Level {level}", { level: t.level })}" aria-label="${t.name}" style="--cloth:${Oe(t.cloth)};--plate:${Oe(t.plate)};--trim:${Oe(t.tape)}">${t.price ? "<span>" + t.name + "</span>" : ""}${Ni(e) ? "" : ve("lock")}</button>`;
  };
  xe("profileBox", r("Custom Avatar"), `
    <div class="profileBody"><div class="inspection"><div id="previewBody"></div>
      ${V("focus-suit", r("Close-up"), "detailBtn")}<small>${r("Drag to rotate")}</small>
    </div><div class="locker"><div class="accountRow"><label>${r("Callsign")}<input type="text" maxlength="16" id="callsign" autocomplete="off"></label><span id="gearCoins" class="balance"></span></div>
    <p>${r("Level {level}", { level: Fe(Se) })} &nbsp; / &nbsp; ${r("{n} eliminations", { n: Se })} &nbsp; / &nbsp; ${r("{n} until next level", { n: 10 - Se % 10 })}</p>
    <button class="row" id="armorPurchase" data-action="buy-armor"></button>
    <div class="suit-head"><strong id="suit-name"></strong><small id="suit-info"></small></div>
    <p id="suitPerk"></p>
    <div class="swatches">${tt.map((e, t) => e.price ? "" : i(t)).join("")}</div>
    <label>${r("Avatar shop")}</label><div class="swatches specials">${tt.map((e, t) => e.price ? i(t) : "").join("")}</div>
    <p id="gearNotice" role="status"></p><button class="solid" data-action="save-name" id="saveSuit"></button>
    </div></div>`), Ue && Na(ue), Go = Ue ? Va(q("previewBody"), we[X], He) : void 0, gn(), vn(He), q("callsign").value = Ae.name;
}
function Ao(i) {
  if (!Ue) return;
  const e = ue.querySelector(".previewArt"), t = document.createElement("button");
  t.className = "detailBtn", t.textContent = r("Inspect 3D"), t.onclick = () => Ma(ue, i), e.append(t);
}
const li = (i) => Nn(oe, i, ct);
function Cl(i) {
  const e = ke[i], t = Pt(i), o = i < 10 ? "<kbd>" + (i + 1) % 10 + "</kbd>" : "", s = "<small>" + e.type + "</small><b>" + e.name + "</b>", n = "<em>" + li(i) + "</em>";
  return t ? V("gun-" + i, o + s + n, X === i ? "chosen" : "") : "<button disabled>" + ve("lock") + s + n + "</button>";
}
let rt = -1;
function Ye() {
  te !== "loadout" && (rt = -1);
  const i = ue.querySelector(".weapons")?.scrollTop ?? 0;
  if (L?.active && L.room && !L.dead) return;
  const e = we[X], t = hi(e, He), o = Fe(Se);
  xe("loadout", r("Loadout"), `
    <div class="choice groups">${[r("All"), ...Dn].map((a, l) => V("family-" + l, a, rt === l - 1 ? "chosen" : "")).join("")}</div>
    <div class="armory">
      <div class="weapons">${Hi.filter((a) => rt === -1 || lt[a] === rt).map(Cl).join("")}</div>
      <div class="preview">
        <div class="previewArt"><small>${t.name} · ${t.burst > 1 ? r("{n} round burst", { n: t.burst }) : t.type}</small><img src="${Ue ? mi(e) : ""}" alt="${t.name}"><b>${t.mass.toFixed(2)} kg</b></div>
        <label class="skinRow">${r("Skin")}<select id="finish">${ee.map((a, l) => Vt(oe, l) ? `<option value="${l}" ${(e.skin ?? 0) === l ? "selected" : ""}>${a.name}${l ? " · " + mo(l) : ""}</option>` : "").join("")}</select></label>
        <div class="materialTitle"><label>${r("Frame material")}</label><small>${ho(wt(e))}</small></div>
        <div class="choice frames">${Et.map((a, l) => `<button data-action="frame-${l}" aria-pressed="${wt(e) === l}" class="${wt(e) === l ? "chosen" : ""}" style="--metal:${Oe(a.tint)}" title="${ho(l)}"><i></i><span>${a.name}</span></button>`).join("")}</div>
        <div class="opticRow"><label>${r("Optic")}</label><div class="choice">${In.map((a) => a === 8 && o < 3 ? '<button data-preview="zoom-8" disabled>8× · LV 3</button>' : V("zoom-" + a, a + "×", e.scope === a ? "chosen" : "")).join("")}</div>
        </div>${oa(e, Se)}
        <label>${r("Attachment · Level {level}", { level: o })}</label>
        <div class="choice upgrades">${Ct.map((a, l) => a.level > o ? `<button disabled data-preview="mod-${l}">${a.name} · LV ${a.level}</button>` : V("mod-" + l, a.name, (e.mod ?? 0) === l ? "chosen" : "")).join("")}</div>
        <p class="upgradeHint">${Ct[e.mod ?? 0].description} ${r("{n} eliminations until level {level}.", { n: 10 - Se % 10, level: o + 1 })}</p>
      </div>
      <div class="stats"><div class="statList" aria-live="polite"></div>
      ${V("close", r("Equipped") + " " + ve("arrow"), "solid")}</div>
    </div>`), Ao(e), ra(ue, e, He);
  const s = ue.querySelector(".weapons");
  s.scrollTop = i;
  const n = s.querySelector(".chosen");
  n && rt === -1 && n.scrollIntoView({ block: "nearest" });
}
function Vo() {
  Oo(), xe("room", r("Multiplayer"), `
    <small class="roomLabel">Skyline &nbsp; / &nbsp; ${r("Create room")}</small>
    ${V("loadout", ve("tune") + r("Loadout") + " &nbsp; / &nbsp; " + ke[X].name + ve("arrow"), "row")}
    <div class="hostGames">
      ${V("create-dm", "<span>" + r("Deathmatch") + "<small>" + r("2–4 · First to {goal}", { goal: Gi }) + "</small></span>" + ve("arrow"), "solid")}
      ${V("create", "<span>" + r("Duel") + "<small>" + r("1v1 · Unlimited") + "</small></span>" + ve("arrow"), "row")}
    </div>
    <label>${r("Join with code")}<input id="code" placeholder="${r("Room code")}" maxlength="11" spellcheck="false" autocomplete="off"></label>
    <div class="choice">${V("join", r("Join room"))}</div>
    <p id="response" role="status">${r("Only share your room code with friends.")}</p>`);
}
function Ls(i) {
  if (i.match) {
    const e = i.match.player(i.id);
    return ii(e.slot) + " · " + r("{count}/4 connected", { count: i.match.players.length });
  }
  return i.peer ? r("Opponent connected · 2/2") : r("Waiting for opponent · 1/2");
}
function $l(i, e = !1) {
  if (qe) return;
  const t = q("code").value.trim().toUpperCase();
  if (!i && !ul(t)) {
    q("response").textContent = r("Use the full room code, including DM- for Deathmatch.");
    return;
  }
  if (!Ue) return _i();
  let o;
  try {
    o = new ml(i ? void 0 : t, e ? "deathmatch" : "duel");
  } catch {
    Xe(r("Online rooms need a secure browser context."));
    return;
  }
  qe = o, q("response").textContent = r("Connecting…"), q("code").disabled = !0, ue.querySelectorAll("button:not(.tool)").forEach((s) => s.disabled = !0), o.onPeerChange = () => {
    te === "ready" && qe === o && (q("peerStatus").textContent = Ls(o));
  }, o.onError = (s) => {
    if (L?.active && L.room === o) {
      if (o.match?.winner) return;
      Wi();
    }
    qe === o && (qe = void 0, Vo()), Xe(s);
  }, o.onReady = () => {
    qe === o && (qe = void 0, xe("ready", i ? r("Room created") : r("Room joined"), `<small class="roomLabel">${o.match ? r("Deathmatch") : r("Duel")} &nbsp; / &nbsp; ${r("Room code")}</small><div class="bigCode">${o.code}</div>
    ${o.match ? "<p>" + r("Everyone fights everyone. First to {goal} eliminations wins. Friends can join mid-match.", { goal: Gi }) + "</p>" : ""}
    <p id="peerStatus" role="status">${Ls(o)}</p>
    <div class="choice">${i ? V("copy-code", r("Copy code")) : ""}${V("enter", r("Enter arena"), "solid")}</div>`), qe = o);
  }, o.connect();
}
let St = "levels", ci = 1, pt = 0;
function As() {
  return Ue ? '<div class="finishThumb" aria-hidden="true"></div>' : "";
}
function It(i, e) {
  (te !== "pass" || St !== i) && (pt = -1), St = i;
  const t = i === "weapons", o = `<div class="passBar"><small>${r("Free")} &nbsp; / &nbsp; ${r("Level {level}", { level: Fe(Se) })}</small><div class="meter"><div style="width:${Se % 10 * 10}%"></div></div><small>${r("{count} / 10 elims", { count: Se % 10 })}</small><span class="balance">${r("{n} coins", { n: oe.coins })}</span></div>
    <div class="choice groups">${["levels", "skins", "weapons"].map((M, A) => V("tab-" + M, [r("Level rewards"), r("Skin shop"), r("Weapon shop")][A], M === i ? "chosen" : "")).join("")}</div>`;
  if (i === "skins" && pt < 0) {
    xe("pass", r("Shop"), o + ta((M) => Vt(oe, M)));
    return;
  }
  if (i === "levels") {
    const M = ue.querySelector(".tierRail")?.scrollLeft ?? 0, A = At.find((g) => (g.skin || -g.level) === e) ?? At.find((g) => g.level + oe.start - 1 > oe.rewarded) ?? At.at(-1), { skin: R, coins: S } = A;
    ci = R;
    const $ = A.level + oe.start - 1, T = $ <= oe.rewarded, P = we[X].skin === R, E = '<div class="passCoin"><strong>PF</strong></div>', z = { ...we[X], skin: R }, x = At.map((g) => {
      const k = g.level + oe.start - 1, C = ee[g.skin], B = g.coins ? E : As();
      return `<button data-action="reward-${g.skin || -g.level}" class="${g === A ? "chosen" : ""}" aria-pressed="${g === A}" style="--finish:${g.coins ? "#b67618" : Oe(C.paint)};--trim:${g.coins ? "#ffc449" : Oe(C.trim)}">
        <span>LV ${k} <small>${k <= oe.rewarded ? g.coins ? r("Credited") : r("Owned") : g.coins ? r("Coins") : r("Skin")}</small></span>${B}<b>${g.coins ? r("{n} coins", { n: g.coins }) : C.name}</b><em>${g.coins ? r("Wallet bonus") : Ji(g.skin)}</em></button>`;
    }).join("");
    xe("pass", r("Battle Pass"), o + `<div class="catalog levelTrack"><div class="rewards tierRail">${x}</div>
    <div class="showcase" style="--halo:${S ? "#dc922b55" : Oe(ee[R].trim) + "52"}">
    <div class="previewArt">${S ? E : Ue ? '<img alt="" src="' + mi(z) + '">' : ""}</div>
    <small>${r("Level {level}", { level: $ })} · ${S ? r("Coin reward") : ke[X].name}</small>
    <h3>${S ? "+" + r("{n} coins", { n: S }) : ee[R].name}</h3>
    <p>${S ? r("Added automatically on top of the regular level bonus.") : mo(R) + " · " + r("All weapons")}</p>
    <button class="solid" ${T && !S && !P ? 'data-action="claim"' : "disabled"}>${T ? S ? r("Credited") : P ? r("Equipped") : r("Equip skin") : r("Unlocks at level {level}", { level: $ })}</button>
    </div></div><p>${r("Free track · {skins} skins · {coins} bonus coins · {perLevel} coins per level", { skins: At.filter((g) => g.skin).length, coins: At.reduce((g, k) => g + k.coins, 0), perLevel: ts })}</p>`), S || Ao(z), Rs(M, !0);
    return;
  }
  const s = t ? Hi.filter((M) => ct[M] > 1) : ee.map((M, A) => A).filter((M) => M > 0 && !!ee[M].price && (!pt || ee[M].series === pt));
  ci = e !== void 0 && s.includes(e) ? e : s[0];
  const n = ci, a = (M) => t ? On(ct[M]) : ee[M].price, l = (M) => t ? Pt(M) : Vt(oe, M), c = (M) => t ? ke[M].name : ee[M].name, d = t ? X === n : we[X].skin === n, p = t ? we[n] : { ...we[X], skin: n }, v = t ? ct[n] : ((M) => oe.start + ee[M].level - 1)(n), m = a(n), b = l(n) ? d ? r("Equipped") : t ? r("Equip weapon") : r("Equip skin") : m ? r("Unlock for {n} coins", { n: m }) : r("Unlocks at level {level}", { level: v }), u = ue.querySelector(".rewards")?.scrollTop ?? 0, f = i === "skins" && pt > 0, w = ue.querySelector(".tierRail")?.scrollLeft ?? 0, y = (M) => {
    const A = l(M) ? r("Owned") : a(M) + " C", R = M === n ? "chosen" : "";
    if (f) {
      const $ = Oe(ee[M].paint), T = Oe(ee[M].trim), P = As();
      return `<button data-action="reward-${M}" class="${R}" aria-pressed="${M === n}" style="--finish:${$};--trim:${T}">
        <span>${ee[M].triple ? r("Legendary") : r("No. {number}", { number: "0" + (s.indexOf(M) + 1) })} <small>${A}</small></span>${P}<b>${c(M)}</b><em>${Ji(M)}</em></button>`;
    }
    const S = t ? "LV " + ct[M] : '<i style="background:linear-gradient(120deg,' + Oe(ee[M].paint) + " 55%," + Oe(ee[M].trim) + ' 56%)"></i>';
    return V("reward-" + M, `<span>${S}</span><div class="perk">${c(M)}<em>${t ? li(M) : Ji(M)}</em></div><small>${A}</small>`, R);
  };
  xe("pass", r("Shop"), `
    ${o}
    ${i === "skins" ? ia(pt, l) : ""}
    <div class="catalog ${f ? "levelTrack" : ""}">
      <div  ${i === "skins" ? "data-shop" : ""} class="rewards ${f ? "tierRail" : ""}">${s.map(y).join("")}</div>
      <div class="showcase" style="--halo:${t ? "#67caff44" : Oe(ee[n].trim) + "52"}" data-series="${t ? 0 : ee[n].series ?? 0}">
        <div class="previewArt"><img src="${Ue ? mi(p) : ""}" alt="${t ? c(n) : c(n) + " · " + ke[X].name}"></div>
        <small>${t ? ke[n].type + " · " + r("Level {level}", { level: v }) : ke[X].name + (ee[n].series ? " · " + Bs[ee[n].series] : "") + (ee[n].triple ? " · " + r("Legendary") : "")}</small>
        <h3>${c(n)}</h3>
        <p>${t ? l(n) ? li(n) + "." : r("{status} or spend coins for early access.", { status: li(n) }) : mo(n) + " · " + r("Available on all weapons.")}</p>
        <button data-action="claim" class="solid" ${d || !l(n) && (!m || oe.coins < m) ? "disabled" : ""}>${b}</button>
      </div>
    </div>
    <p>${r("Earn {kill} coins per elimination and {level} more per level. Battle Pass rewards unlock automatically. Course rewards range from {min} to {max} coins.", { kill: Ds, level: ts, min: Math.min(...fo), max: Math.max(...fo) })}</p>`), Ao(p), f ? Rs(e === void 0 ? 0 : w, e !== void 0) : e !== void 0 && (ue.querySelector(".rewards").scrollTop = u);
}
function Rs(i, e) {
  const t = ue.querySelector(".rewards");
  if (Ue && t.style.setProperty("--gun-art", 'url("' + mi(we[X]) + '")'), t.scrollLeft = i, t.addEventListener("wheel", (o) => {
    if (Math.abs(o.deltaY) <= Math.abs(o.deltaX) || o.ctrlKey) return;
    const s = t.scrollLeft;
    t.scrollLeft += o.deltaY * (o.deltaMode === 1 ? 22 : 1), s !== t.scrollLeft && o.preventDefault();
  }, { passive: !1 }), e) {
    const o = t.querySelector(".chosen");
    o.focus({ preventScroll: !0 }), o.scrollIntoView({ block: "nearest", inline: "nearest" });
  }
}
function Tl() {
  if (St === "levels" && !ci) return;
  const i = St === "weapons", e = ci;
  if (i ? !Pt(e) : !Vt(oe, e)) {
    if (!_n(oe, i ? "gun" : "skin", e, ct)) return;
    Wt();
  }
  i || (we[X].skin = e), We(i ? e : X), It(St, e), Xe(r("Equipped") + " · " + (i ? ke[e].name : ee[e].name));
}
function El() {
  xe("courses", r("Parkour Challenge"), `
    <p>${r("Land on every marked rooftop in order. Time starts when you move or fire.")} <strong class="cleanBonus">${r("Zero eliminations · +50% coins")}</strong></p>
    <div class="tracks">${Mt.map((i, e) => {
    const t = _s(mt, e), o = mt[e];
    return `<button class="course" style="--course:${i.accent}" data-action="run-${e}" ${t ? "" : "disabled"}>
        ${br(i)}
        <span class="trackInfo">
          <small>0${e + 1} &nbsp; / &nbsp; ${Un(i.difficulty)}</small>
          <b>${i.name}</b>
          <span>${r("{gates} gates · {bots} bots", { gates: i.checkpoints.length, bots: i.bots.length })} · +${fo[e]} C <strong class="cleanBonus">+ ${Gs(e, 0).bonus} C</strong></span>
        </span>
        <span class="brief">${i.description}</span>
        <span class="go">${t ? (o ? r("Best {time}", { time: oi(o) }) : r("Start")) + ve("arrow") : ve("lock") + r("Clear {course}", { course: "0" + e })}</span>
      </button>`;
  }).join("")}</div>
    <p>M &nbsp; ${r("Map")} &nbsp; · &nbsp; T &nbsp; ${r("Retry from checkpoint")} &nbsp; · &nbsp; ${r("Falls and retries add 2 seconds. Best times are saved on this device.")}</p>`);
}
function Pl(i, e, t, o) {
  const s = Mt.indexOf(i);
  if (s < 0) {
    xe("finished", r("Route complete"), `<small>Mod IO · ${i.name}</small>
    <div class="resultTime">${oi(e)}</div><p>${r("{gates} gates · {retries} retries", { gates: i.checkpoints.length, retries: t })}</p>
    ${V("editor", r("Back to editor"), "solid")}${V("retest", r("Run again"), "row")}${V("lobby", r("Return to lobby"), "row")}`);
    return;
  }
  const n = Gs(s, o);
  oe.coins += n.total, Wt();
  const a = !mt[s] || e < mt[s];
  a && (mt[s] = e, it("challengeTimes", mt));
  const l = Mt[s + 1];
  xe("finished", l ? r("Level cleared") : r("Challenge complete"), `
    <small>${i.name} &nbsp; / &nbsp; ${a ? r("New personal best") : r("Best {time}", { time: oi(mt[s]) })}</small>
    <div class="resultTime">${oi(e)}</div>
    <span class="balance">+${r("{n} coins", { n: n.total })} &nbsp; / &nbsp; ${r("{n} total", { n: oe.coins })}</span>
    ${n.bonus ? `<p class="cleanBonus">${r("{base} C finish + {bonus} C zero-elimination bonus", { base: n.base, bonus: n.bonus })}</p>` : ""}
    <p>${r("{gates} gates", { gates: i.checkpoints.length })} &nbsp; · &nbsp; ${r("{n} eliminations", { n: o })} &nbsp; · &nbsp; ${r("{retries} retries", { retries: t })}</p>
    ${l ? V("run-" + (s + 1), r("Next") + " &nbsp; / &nbsp; " + l.name + ve("arrow"), "solid") : `<p>${r("All {count} courses cleared.", { count: Mt.length })}</p>`}
    ${V("run-" + s, r("Run again"), l ? "row" : "solid")}
    ${V("lobby", r("Return to lobby"), "row")}`);
}
function bn() {
  !L?.active || L.dead || L.run?.done || xe("mapPanel", r("Map"), yr(L.mapState) + V("close", "M &nbsp; / &nbsp; " + r("Close map"), "solid"));
}
function Bi() {
  !L?.active || L.dead || xe("pause", L.room?.match ? r("Deathmatch") : L.room ? r("Duel menu") : r("Paused"), `
    ${L.room ? "<p>" + r("Room {code}", { code: L.room.code }) + " &nbsp; / &nbsp; " + r("Match still live") + "</p>" : ""}
    ${V("close", r("Resume"), "solid")}
    ${V("map", ve("map") + "<span>" + r("Map") + "</span><kbd>M</kbd>", "row mapButton")}
    ${L.walk ? V("grounds", r("Parkour Maps") + ve("arrow"), "row") : ""}
    ${L.run?.course.difficulty === "Local" ? V("editor", r("Back to editor"), "row") + V("retest", r("Restart test"), "row") : L.run ? V("run-" + Mt.indexOf(L.run.course), r("Restart course"), "row") : ""}
    ${L.room ? "" : V("loadout", r("Loadout"), "row")}
    ${V("controls", r("Controls"), "row")}${V("settings", r("Settings"), "row")}${V("lobby", r("Return to lobby"), "row")}`);
}
function Ll(i, e) {
  Kt(), Fo?.reset(), document.pointerLockElement && document.exitPointerLock(), q("focus").hidden = !0, Ai = e, q("dead").hidden = !1, q("dead").innerHTML = `<section class="death">
    <small>${i === tn ? r("Out of bounds / Fall") : r("Spectating") + " &nbsp; / &nbsp; " + i}</small>
    <h2>${r("Respawn in {seconds}", { seconds: '<span id="timer">5</span>' })}</h2>
    <div class="respawnTime"></div>
    <div class="choice">${V("switch", ve("loadout") + r("Change weapon"), "chosen")}${V("lobby", r("Return to lobby"))}${e ? V("report", r("Report player")) : ""}</div>
    <div class="choice" id="quick"></div></section>`;
}
function _i() {
  xe("error", r("WebGL 2 required"), "<p>" + r("Open the game in Chrome or Edge with hardware acceleration enabled, then reload.") + "</p>");
}
function qt(i, e, t) {
  if (!Ue) {
    i?.close(), _i();
    return;
  }
  try {
    L ??= new on();
  } catch (o) {
    console.error(o), i?.close(), _i();
    return;
  }
  Kt(), qi(), L.resize(Be), q("home").hidden = !0, q("game").hidden = !1, Jt && (Fo ??= yl(q("game"), { enabled: () => !!L?.active && !L.paused && !L.dead && !te, key: (o, s) => document.dispatchEvent(new KeyboardEvent(s ? "keydown" : "keyup", { code: o })), look: (o, s) => L?.look(o, s), button: (o, s) => L?.button(o, s), gesture: () => qo(Uo()) })), L.onDeath = Ll, L.onElim = () => {
    Se++, it("elims", Se);
    const o = Fe(Se), s = Fn(oe, o);
    if (Wt(), s) {
      const n = [...ee.filter((a) => a.level > 1 && a.level + oe.start - 1 === o), ...tt.filter((a) => a.level === o), ...ke.filter((a, l) => ct[l] === o), ...Ct.filter((a) => a.level === o)].map((a) => a.name);
      o === 3 && n.push(r("8× optic")), o === Ti && n.push(r("Laser · Loadout")), Xe(r("Level {level}", { level: o }) + " · +" + r("{n} coins", { n: s }) + (n.length ? " · " + r("Unlocked {items}", { items: n.join(" / ") }) : ""));
    }
  }, L.onSpawn = () => {
    q("dead").hidden = !0, Kt(), L.paused = !1, Xt();
  }, L.onMatchEnd = () => {
    const o = L.room, s = o.match, n = s.winner;
    q("dead").hidden = !0, xe("finished", n.id === o.id ? r("Victory") : r("{name} wins", { name: ii(n.slot) }), `<small class="roomLabel">${r("Deathmatch")} &nbsp; / &nbsp; ${r("First to {goal}", { goal: Gi })}</small>
       ${Is(s.players, o.id)}${V("lobby", r("Return to lobby"), "solid")}`);
  }, L.onFinish = Pl, L.hasArmor = oe.armor, L.outfit = He, L.start(we[X], i, e, t), Xt();
}
function Ro() {
  const i = q("quick");
  i.classList.add("quickGear");
  const e = i.scrollTop;
  i.innerHTML = Hi.filter(Pt).map((t) => {
    const o = ke[t];
    return `<button data-action="pick-${t}" aria-pressed="${X === t}" class="${X === t ? "chosen" : ""}">
      <small>${o.type} ${t < 10 ? "<kbd>" + (t + 1) % 10 + "</kbd>" : ""}</small>
      <b>${o.name}</b><em>${X === t ? r("Equipped") : li(t)}</em>
    </button>`;
  }).join(""), i.scrollTop = e;
}
function Bo(i) {
  if (qo(Uo()), Ee("click"), i === "tutorial") return ri();
  if (i.startsWith("guide-")) return ri(Number(i.slice(6)));
  if (i === "skip-guide" || i === "keep-guide") return ri(No, i === "skip-guide");
  if (i === "end-guide") {
    it("tutorial-v1", !0), Kt();
    return;
  }
  if (i === "editor") return kl();
  if (i === "retest" && L?.run?.course.difficulty === "Local") return qt(void 0, L.run.course);
  if (i.startsWith("wear-")) return vn(Number(i.slice(5)));
  if (i === "focus-suit") {
    ue.querySelector(".detailBtn").textContent = Go?.focus() ? r("Full body") : r("Close-up");
    return;
  }
  if (i === "collections" || i === "tab-skins" || i.startsWith("collection-")) return pt = i.startsWith("collection-") ? Number(i.slice(11)) : -1, It("skins");
  if (i.startsWith("tab-")) return It(i.slice(4));
  if (i.startsWith("reward-")) return It(St, +i.slice(7));
  if (i === "claim") return Tl();
  if (i === "shop") return It("skins");
  if (i === "pass") return It("levels");
  if (i.startsWith("ground-")) {
    const e = Zn(i.slice(7));
    e && qt(void 0, void 0, e);
    return;
  }
  if (i.startsWith("visit-") && L?.walk) {
    L.visit(Number(i.slice(6))), Ot = "", ft();
    return;
  }
  if (i.startsWith("run-")) {
    const e = Number(i.slice(4));
    _s(mt, e) && qt(void 0, Mt[e]);
    return;
  }
  if (i.startsWith("family-")) {
    const e = Number(i.slice(7)) - 1;
    if (rt === e) return;
    rt = e;
    const t = Hi.find((o) => (rt === -1 || lt[o] === rt) && Pt(o));
    t !== void 0 && We(t), ue.querySelector(".weapons").scrollTop = 0, Ye();
    return;
  }
  if (i.startsWith("gun-")) {
    We(+i.slice(4)), Ye();
    return;
  }
  if (i.startsWith("pick-")) {
    We(+i.slice(5)), Ro();
    return;
  }
  if (te === "loadout" && i === "reticle") {
    sa(ue, we[X], () => {
      We(X), Ye(), ue.querySelector('[data-action="reticle"]')?.focus({ preventScroll: !0 });
    });
    return;
  }
  if (te === "loadout" && i === "laser") {
    jn(we[X], Fe(Se)), We(X), Ye();
    return;
  }
  if (i.startsWith("mod-")) {
    const e = +i.slice(4);
    Ct[e]?.level <= Fe(Se) && (we[X].mod = e, We(X), Ye());
    return;
  }
  if (i.startsWith("zoom-")) {
    if (+i.slice(5) == 8 && Fe(Se) < 3) return;
    we[X].scope = +i.slice(5), We(X), Ye();
    return;
  }
  if (i.startsWith("frame-")) {
    const e = Number(i.slice(6));
    if (!Number.isInteger(e) || !Et[e]) return;
    we[X].material = e, we[X].carbon = e === 1, We(X), Ye();
    return;
  }
  if (i.startsWith("reason-") && Ai && L?.room) {
    dl(L.room.id, Ai, cl[+i.slice(7)]).then(Xe), q("quick").textContent = "", Ai = "", document.querySelector('[data-action="report"]').disabled = !0;
    return;
  }
  switch (i) {
    case "challenge":
      El();
      break;
    case "map":
      bn();
      break;
    case "grounds":
      xe("grounds", r("Real parkour spots"), Xn(Qn));
      break;
    case "practice":
      qt();
      break;
    case "room":
      Vo();
      break;
    case "join":
    case "create":
    case "create-dm":
      $l(i !== "join", i === "create-dm");
      break;
    case "copy-code":
      if (te === "ready" && qe?.host) {
        const e = qe.code;
        navigator.clipboard?.writeText ? navigator.clipboard.writeText(e).then(() => Xe(r("Room code copied")), () => Xe(r("Select the room code and copy it manually"))) : Xe(r("Select the room code and copy it manually"));
      }
      break;
    case "enter": {
      const e = qe;
      qe = void 0, e && qt(e);
      break;
    }
    case "loadout":
      Ye();
      break;
    case "profile":
      Sl();
      break;
    case "buy-armor":
      oe.armor ? q("gearNotice").textContent = r("Armor equipped · Blocks gunfire. Falls bypass armor.") : es(oe, "armor") ? (Wt(), gn(), q("gearNotice").textContent = r("Armor equipped · Restores 50 armor on every spawn.")) : q("gearNotice").textContent = r("Earn {n} more coins to buy Armor.", { n: Fs - oe.coins });
      break;
    case "save-name":
      if (!Ni(Dt)) {
        if (!es(oe, Dt)) {
          q("gearNotice").textContent = r("Earn {n} more coins to unlock {name}.", { n: tt[Dt].price - oe.coins, name: tt[Dt].name });
          break;
        }
        Wt();
      }
      He = Dt, it("outfit", He), Vi(), Ae.name = q("callsign").value.trim() || "Runner_01", qi(), ft();
      break;
    case "settings":
      Ml();
      break;
    case "audio":
      Ae.mute = !Ae.mute, qi();
      break;
    case "full":
      (document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen()).catch(() => Xe(r("Fullscreen unavailable")));
      break;
    case "controls":
      xl();
      break;
    case "close":
      ft();
      break;
    case "lobby":
      Wi();
      break;
    case "switch":
      Ro();
      break;
    case "report":
      q("quick").classList.remove("quickGear"), q("quick").innerHTML = hl().map((e, t) => V("reason-" + t, e)).join("");
      break;
    case "focus":
      Xt();
      break;
  }
}
document.addEventListener("click", (i) => {
  const e = i.target, t = e.closest("button[data-action]");
  t && !t.disabled ? Bo(t.dataset.action) : e === _o && ft();
});
const Al = matchMedia("(prefers-reduced-motion: reduce)");
document.addEventListener("pointermove", (i) => {
  if (Al.matches || i.pointerType === "touch" || !(i.target instanceof Element)) return;
  const e = i.target.closest(".mode:not(:disabled),.kitCard,.solid:not(:disabled),.course:not(:disabled),.swatches button,.rewards button,.weapons button");
  if (!e) return;
  const t = e.getBoundingClientRect(), o = (i.clientX - t.left) / t.width, s = (i.clientY - t.top) / t.height;
  e.style.setProperty("--px", o * 100 + "%"), e.style.setProperty("--py", s * 100 + "%"), e.style.setProperty("--tilt", (o - 0.5) * -3 + "deg"), e.style.setProperty("--pitch", (s - 0.5) * 5 + "deg");
}), document.addEventListener("input", (i) => {
  const e = i.target;
  if (e.id === "finish" && te === "loadout" && Vt(oe, +e.value)) {
    we[X].skin = +e.value, We(X), Ye();
    return;
  }
  if (te === "options") {
    if (e.id === "language" && Rn(e.value) && e.value !== uo()) {
      Bn(e.value), L?.active ? (mn = !0, Xe(r("The new language applies when you return to the lobby."))) : location.reload();
      return;
    }
    e.id === "quality" && (Be.quality = +e.value), e.id === "resolution" && (Be.resolution = +e.value), e.id === "scale" && (Be.pixelScale = +e.value), e.id === "blur" && (Be.blur = e.checked), e.id === "showFps" && (Be.fps = e.checked), fn();
  }
  const t = e.dataset.slider;
  t && (Ae[t] = +e.value, t === "volume" && (Ae.mute = !1), q(t + "-out").textContent = e.value, qi());
}), document.addEventListener("pointerlockchange", () => {
  const i = !!document.pointerLockElement;
  L?.drag.reset(), ai = !1, q("focus").hidden = i || !!L?.dead || !!L?.walk, !i && !te && Bi();
}), document.addEventListener("pointerlockerror", Ri), document.addEventListener("contextmenu", (i) => {
  L?.active && i.preventDefault();
}), document.addEventListener("mousemove", (i) => {
  L?.active && !L.paused && !L.dead && (document.pointerLockElement || ai && !L.walk) && L.look(i.movementX, i.movementY);
}), document.addEventListener("mousedown", (i) => {
  !L?.active || L.dead || te || L.walk && !document.pointerLockElement && i.button === 0 || (document.pointerLockElement || ai ? L.button(i.button, !0) : i.target === L.canvas && Xt());
}), document.addEventListener("mouseup", (i) => L?.button(i.button, !1)), document.addEventListener("keyup", (i) => {
  L?.active && i.code === "AltLeft" && i.preventDefault(), L?.keys.delete(i.code);
}), document.addEventListener("keydown", (i) => {
  if (!ue.querySelector("dialog[open]")) {
    if (L?.active && !L.dead && i.code === "AltLeft" && (!te || te === "pause")) {
      i.preventDefault(), i.repeat || (te === "pause" ? ft() : Xt());
      return;
    }
    if (L?.active && !te && (i.code.startsWith("Control") || i.ctrlKey && /^(Key[WASDRFBTMG]|Digit[0-9]|Space)$/.test(i.code)) && i.preventDefault(), !i.repeat) {
      if (i.code === "KeyM" && L?.active && !L.dead && (!te || te === "mapPanel" || te === "pause")) {
        i.preventDefault(), te === "mapPanel" ? ft() : bn();
        return;
      }
      if (i.code === "Escape") {
        if (te === "pass" && St === "skins" && pt >= 0) return Bo("collections");
        te ? ft() : document.pointerLockElement || Bi();
        return;
      }
      if (te) {
        if (i.code === "Tab") {
          const e = [...ue.querySelectorAll("button:not(:disabled),input,select")], t = e.indexOf(document.activeElement);
          !i.shiftKey && t === e.length - 1 && (i.preventDefault(), e[0]?.focus()), i.shiftKey && t === 0 && (i.preventDefault(), e.at(-1)?.focus());
        }
        i.code === "Enter" && i.target.id === "code" && Bo("join"), i.code === "KeyB" && te === "loadout" && ft();
        return;
      }
      if (L?.active) {
        if (i.code === "Space" && i.preventDefault(), /^Digit[0-9]$/.test(i.code) && (!L.room || L.dead)) {
          We((+i.code.slice(-1) + 9) % 10), L.dead && Ro();
          return;
        }
        L.dead || (i.code === "KeyB" && !L.room ? Ye() : L.key(i.code));
      }
    }
  }
}), window.addEventListener("blur", () => {
  L?.clearInput(), !te && !L?.room && Bi();
}), window.addEventListener("pagehide", () => {
  Oo(), L?.room?.close();
}), Ho(), Vi(), Je("tutorial-v1", !1) || ri();
