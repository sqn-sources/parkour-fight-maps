import { k as z, s as M, n as v, v as N, l as b, e as k, c as S, r as q, m as j } from "./chunks/DyC3hRqK.js";
import * as K from "three";
import { p as E, g as T } from "./chunks/D1Aj2h2b.js";
const w = z.length;
function g(r = 0, t = {}) {
  return M({ ...v(r), ...t });
}
function f(r, t, ...i) {
  const c = new Set(i), e = g();
  for (let d = 0; d < t; d++) r.update(1 / 120, c, e);
}
function O(r) {
  const t = new Proxy({}, { get: () => () => {
  } }), i = globalThis.document;
  try {
    return globalThis.document = { createElement: () => ({ getContext: () => t }) }, r();
  } finally {
    i === void 0 ? delete globalThis.document : globalThis.document = i;
  }
}
function W(r) {
  return r.body.bars;
}
function B(r, t, i = 1) {
  Object.assign(r.body, { x: t.x + (t.horizontal ? 0 : i * 0.72), z: t.z + (t.horizontal ? i * 0.72 : 0), y: t.base, peak: t.base, yaw: t.horizontal ? i === 1 ? 0 : Math.PI : i * Math.PI / 2, pitch: 0.1, grounded: !0 });
}
function F(r, t, i, c = g()) {
  const e = r.body, d = Math.atan2(t.x - i.x, t.z - i.z);
  Object.assign(e, { x: t.x, y: t.top, z: t.z, yaw: d, grounded: !0, peak: t.top });
  const l = /* @__PURE__ */ new Set(["KeyW", "ShiftLeft"]), h = Math.min(t.w / 2 / Math.abs(Math.sin(d)), t.d / 2 / Math.abs(Math.cos(d)));
  for (let n = 0; n < 480; n++) {
    if (e.grounded && !l.has("Space") && Math.hypot(e.x - t.x, e.z - t.z) > h - 0.18 && (l.add("Space"), e.jump()), !e.grounded && !e.doubleJumped && !e.climbing && e.vy < 0.2 && !e.vaulting && e.jump(), Math.hypot(e.x - i.x, e.z - i.z) < c.sprint * 0.16 && l.delete("KeyW"), r.update(1 / 120, l, c), e.grounded && Math.abs(e.y - i.top) < 1e-3 && Math.abs(e.x - i.x) < i.w / 2 && Math.abs(e.z - i.z) < i.d / 2) return !0;
    if (e.y < t.top - 5.3) break;
  }
  return !1;
}
function C(r) {
  if (typeof r == "string") return r.trim() ? "" : "is empty";
  if (!r || typeof r != "object") return "must be a string or { en, ...translations }";
  const t = Object.entries(r);
  if (typeof r.en != "string" || !r.en.trim()) return "needs an English text under en";
  for (const [i, c] of t) {
    if (!j(i)) return "has an unknown language code " + i;
    if (typeof c != "string" || !c.trim()) return "has an empty " + i + " translation";
  }
  return "";
}
const x = (r, t, i) => r.equal(C(t), "", i);
function I(r, t, i) {
  r("every map has a unique id and is listed in the menu with its own preview", () => {
    const c = S(i);
    t.equal(c.length, i.length, "Map ids must be unique and valid");
    const e = T(c);
    for (const d of c) t.ok(e.includes('data-action="ground-' + d.id + '"')), t.ok(e.includes(b(d.name)) && e.includes(b(d.city)));
    t.equal(new Set(e.match(/<svg viewBox="0 0 320 194"[\s\S]*?<\/svg>/g)).size, c.length), t.doesNotMatch(e, /NaN|undefined/);
  });
}
function A(r, t, i) {
  for (const [c, e] of i) {
    const d = c.replace(/^.*\//, ""), l = O(() => e.build({ reflection: { texture: new K.Texture() }, render() {
    } }));
    if (r(d + ": metadata, preview and overhead map", () => {
      t.ok(N(e.id), "id must be lowercase letters, digits and dashes");
      for (const a of ["name", "city", "description"]) x(t, e[a], a);
      e.spots.forEach((a, s) => x(t, a, "spot " + s)), t.ok(e.spots.length >= 1), t.ok((e.startSpot ?? 0) < e.spots.length);
      const n = e.preview();
      t.match(n, /^<svg viewBox="0 0 320 194"/), t.doesNotMatch(n, /NaN|undefined/);
      const o = e.minimap({ x: 1, z: 2, yaw: 0.5, enemies: [{ x: 3, z: 4 }] });
      if (t.doesNotMatch(o, /NaN|undefined/), e.spots.forEach((a, s) => {
        t.ok(o.includes('data-action="visit-' + s + '"'), "travel button " + s), t.ok(o.includes(b(a)), b(a));
      }), e.status) {
        const a = e.status(0, 0, 1.6);
        x(t, a, "status"), t.doesNotMatch(b(a), /NaN|undefined/);
      }
    }), r(d + ": the scene builds and every collider is finite", () => {
      t.ok(l.scene.children.length > 0), t.ok(l.solids.length > 0);
      for (const n of l.solids) for (const o of ["x", "z", "w", "d", "top", "bottom"]) t.ok(Number.isFinite(n[o]), o);
    }), r(d + ": every travel spot is a stable place to stand or swim", () => {
      e.spots.forEach((n, o) => {
        const a = e.walker(l.solids);
        a.visit(o);
        const { x: s, z: u } = a.body;
        t.ok(Number.isFinite(a.body.y), b(n)), f(a, 120), t.ok(Math.hypot(a.body.x - s, a.body.z - u) < 0.01, b(n) + " is blocked"), t.ok(a.body.grounded || a.swimming, b(n) + " is in the air");
      });
    }), r(d + ": high bars support a pull-up, a hold and a release from either side", () => {
      for (const n of W(e.walker(l.solids))) for (const o of [-1, 1]) {
        const a = e.walker(l.solids), s = a.body;
        B(a, n, o), t.ok(s.nearbyBar), f(a, 38, "KeyE"), t.ok(s.bar && s.stowed && !s.grounded);
        const u = s.y;
        f(a, 100, "KeyE", "KeyW"), t.ok(s.y > u + 0.6 && s.y + s.viewHeight > n.y);
        const p = s.y;
        f(a, 70, "KeyE"), t.equal(s.y, p), f(a, 120), t.ok(!s.bar && !s.stowed && s.grounded), t.equal(s.y, n.base), t.equal(s.damage, 0);
      }
    }), r(d + ": training bots wander through their zones without entering solids", () => {
      const n = E(e.bots, l.solids, q(928));
      t.equal(n.length, w, "one zone for each of the " + w + " bots");
      for (const o of n) {
        const a = { x: o.x, z: o.z };
        let s = 0, u = 0;
        for (let p = 0; p < 1200; p++) {
          const m = { x: o.x, z: o.z };
          o.update(1 / 60, { x: 300, z: 300 }), t.ok(Math.hypot(o.x - m.x, o.z - m.z) < 0.07), s = Math.max(s, Math.abs(o.x - a.x)), u = Math.max(u, Math.abs(o.z - a.z)), p % 10 === 0 && (e.bots.ground && t.equal(o.y, e.bots.ground(o.x, o.z)), e.bots.walkable && t.ok(e.bots.walkable(o.x, o.z)), t.ok(!l.solids.some((y) => y.top > o.y + 0.01 && y.bottom < o.y + 1.79 && Math.abs(o.x - y.x) < y.w / 2 + 0.31 && Math.abs(o.z - y.z) < y.d / 2 + 0.31)));
        }
        t.ok(s > 1 && u > 1, "a bot is stuck at " + a.x.toFixed(1) + ", " + a.z.toFixed(1));
      }
    }), !e.court) continue;
    const { court: h } = e;
    r(d + ": the start faces the court and the first block supports a run, vault and landing", () => {
      const n = e.walker(l.solids), { x: o, z: a, yaw: s } = n.body;
      t.ok(o * Math.sin(s) + a * Math.cos(s) > 0);
      const u = h.pieces.filter((p) => Math.abs(p.x) < p.w / 2).sort((p, m) => m.z - p.z)[0];
      f(n, 160, "KeyW"), t.ok(Math.abs(n.body.z - (u.z + u.d / 2 + 0.32)) < 1e-4, "run up to the first block"), n.body.jump(), f(n, 32, "KeyW", "Space"), t.equal(n.body.y, u.top), t.ok(n.body.grounded);
    }), r(d + ": rail supports are solid with open space below the bar, and the fence holds", () => {
      const n = k(h);
      for (const a of h.pieces.filter((s) => s.kind === "rail")) {
        t.ok(a.bottom > 0);
        const s = n.filter((u) => u.bottom === 0 && u.top === a.top && Math.abs(u.x - a.x) <= a.w / 2 + 1e-6 && Math.abs(u.z - a.z) <= a.d / 2 + 1e-6);
        t.ok(s.length >= 2);
      }
      const o = e.walker(k(h));
      f(o, 900, "KeyS", "ShiftLeft"), t.equal(o.body.z, h.bounds.z);
    }), r(d + ": every jump of the numbered route works with the starter and a heavy kit", () => {
      for (const n of [g(), g(5, { scope: 8, mod: 3 })]) for (let o = 1; o < h.route.length; o++) {
        const a = F(e.walker(k(h)), h.route[o - 1], h.route[o], n);
        t.ok(a, n.name + " jump " + o + " to " + (o + 1));
      }
    }), r(d + ": launch pads propel the player high above the side platforms", () => {
      for (const n of h.pads) {
        const o = e.walker(k(h));
        Object.assign(o.body, { ...n, peak: n.y, grounded: !0 });
        let a = 0;
        const s = g();
        for (let u = 0; u < 250; u++) o.update(1 / 120, /* @__PURE__ */ new Set(), s), a = Math.max(a, o.body.y);
        t.ok(a - n.y > 15);
      }
    });
  }
}
export {
  W as barsOf,
  w as botCount,
  F as jumpLeg,
  g as kit,
  A as registerMapTests,
  I as registerMenuTest,
  B as standAtBar,
  f as step,
  O as withCanvasStub
};
