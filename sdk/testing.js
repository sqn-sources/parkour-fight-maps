import { h as x, s as z, n as w, v as M, d as m, c as v, r as N } from "./chunks/ChiGfqMa.js";
import * as S from "three";
import { p as q, g as j } from "./chunks/Cr4yuXAM.js";
const k = x.length;
function y(i = 0, t = {}) {
  return z({ ...w(i), ...t });
}
function b(i, t, ...r) {
  const h = new Set(r), e = y();
  for (let d = 0; d < t; d++) i.update(1 / 120, h, e);
}
function K(i) {
  const t = new Proxy({}, { get: () => () => {
  } }), r = globalThis.document;
  try {
    return globalThis.document = { createElement: () => ({ getContext: () => t }) }, i();
  } finally {
    r === void 0 ? delete globalThis.document : globalThis.document = r;
  }
}
function T(i) {
  return i.body.bars;
}
function E(i, t, r = 1) {
  Object.assign(i.body, { x: t.x + (t.horizontal ? 0 : r * 0.72), z: t.z + (t.horizontal ? r * 0.72 : 0), y: t.base, peak: t.base, yaw: t.horizontal ? r === 1 ? 0 : Math.PI : r * Math.PI / 2, pitch: 0.1, grounded: !0 });
}
function W(i, t, r, h = y()) {
  const e = i.body, d = Math.atan2(t.x - r.x, t.z - r.z);
  Object.assign(e, { x: t.x, y: t.top, z: t.z, yaw: d, grounded: !0, peak: t.top });
  const c = /* @__PURE__ */ new Set(["KeyW", "ShiftLeft"]), u = Math.min(t.w / 2 / Math.abs(Math.sin(d)), t.d / 2 / Math.abs(Math.cos(d)));
  for (let s = 0; s < 480; s++) {
    if (e.grounded && !c.has("Space") && Math.hypot(e.x - t.x, e.z - t.z) > u - 0.18 && (c.add("Space"), e.jump()), !e.grounded && !e.doubleJumped && !e.climbing && e.vy < 0.2 && !e.vaulting && e.jump(), Math.hypot(e.x - r.x, e.z - r.z) < h.sprint * 0.16 && c.delete("KeyW"), i.update(1 / 120, c, h), e.grounded && Math.abs(e.y - r.top) < 1e-3 && Math.abs(e.x - r.x) < r.w / 2 && Math.abs(e.z - r.z) < r.d / 2) return !0;
    if (e.y < t.top - 5.3) break;
  }
  return !1;
}
function O(i, t, r) {
  i("every map has a unique id and is listed in the menu with its own preview", () => {
    const h = v(r);
    t.equal(h.length, r.length, "Map ids must be unique and valid");
    const e = j(h);
    for (const d of h) t.ok(e.includes('data-action="ground-' + d.id + '"')), t.ok(e.includes(d.name) && e.includes(d.city));
    t.equal(new Set(e.match(/<svg viewBox="0 0 320 194"[\s\S]*?<\/svg>/g)).size, h.length), t.doesNotMatch(e, /NaN|undefined/);
  });
}
function C(i, t, r) {
  for (const [h, e] of r) {
    const d = h.replace(/^.*\//, ""), c = K(() => e.build({ reflection: { texture: new S.Texture() }, render() {
    } }));
    if (i(d + ": metadata, preview and overhead map", () => {
      t.ok(M(e.id), "id must be lowercase letters, digits and dashes");
      for (const o of ["name", "city", "description"]) t.ok(typeof e[o] == "string" && e[o], o);
      t.ok(e.spots.length >= 1), t.ok((e.startSpot ?? 0) < e.spots.length);
      const s = e.preview();
      t.match(s, /^<svg viewBox="0 0 320 194"/), t.doesNotMatch(s, /NaN|undefined/);
      const a = e.minimap({ x: 1, z: 2, yaw: 0.5, enemies: [{ x: 3, z: 4 }] });
      t.doesNotMatch(a, /NaN|undefined/), e.spots.forEach((o, n) => {
        t.ok(a.includes('data-action="visit-' + n + '"'), "travel button " + n), t.ok(a.includes(o), o);
      }), e.status && t.doesNotMatch(e.status(0, 0, 1.6), /NaN|undefined/);
    }), i(d + ": the scene builds and every collider is finite", () => {
      t.ok(c.scene.children.length > 0), t.ok(c.solids.length > 0);
      for (const s of c.solids) for (const a of ["x", "z", "w", "d", "top", "bottom"]) t.ok(Number.isFinite(s[a]), a);
    }), i(d + ": every travel spot is a stable place to stand or swim", () => {
      e.spots.forEach((s, a) => {
        const o = e.walker(c.solids);
        o.visit(a);
        const { x: n, z: l } = o.body;
        t.ok(Number.isFinite(o.body.y), s), b(o, 120), t.ok(Math.hypot(o.body.x - n, o.body.z - l) < 0.01, s + " is blocked"), t.ok(o.body.grounded || o.swimming, s + " is in the air");
      });
    }), i(d + ": high bars support a pull-up, a hold and a release from either side", () => {
      for (const s of T(e.walker(c.solids))) for (const a of [-1, 1]) {
        const o = e.walker(c.solids), n = o.body;
        E(o, s, a), t.ok(n.nearbyBar), b(o, 38, "KeyE"), t.ok(n.bar && n.stowed && !n.grounded);
        const l = n.y;
        b(o, 100, "KeyE", "KeyW"), t.ok(n.y > l + 0.6 && n.y + n.viewHeight > s.y);
        const p = n.y;
        b(o, 70, "KeyE"), t.equal(n.y, p), b(o, 120), t.ok(!n.bar && !n.stowed && n.grounded), t.equal(n.y, s.base), t.equal(n.damage, 0);
      }
    }), i(d + ": training bots wander through their zones without entering solids", () => {
      const s = q(e.bots, c.solids, N(928));
      t.equal(s.length, k, "one zone for each of the " + k + " bots");
      for (const a of s) {
        const o = { x: a.x, z: a.z };
        let n = 0, l = 0;
        for (let p = 0; p < 1200; p++) {
          const g = { x: a.x, z: a.z };
          a.update(1 / 60, { x: 300, z: 300 }), t.ok(Math.hypot(a.x - g.x, a.z - g.z) < 0.07), n = Math.max(n, Math.abs(a.x - o.x)), l = Math.max(l, Math.abs(a.z - o.z)), p % 10 === 0 && (e.bots.ground && t.equal(a.y, e.bots.ground(a.x, a.z)), e.bots.walkable && t.ok(e.bots.walkable(a.x, a.z)), t.ok(!c.solids.some((f) => f.top > a.y + 0.01 && f.bottom < a.y + 1.79 && Math.abs(a.x - f.x) < f.w / 2 + 0.31 && Math.abs(a.z - f.z) < f.d / 2 + 0.31)));
        }
        t.ok(n > 1 && l > 1, "a bot is stuck at " + o.x.toFixed(1) + ", " + o.z.toFixed(1));
      }
    }), !e.court) continue;
    const { court: u } = e;
    i(d + ": the start faces the court and the first block supports a run, vault and landing", () => {
      const s = e.walker(c.solids), { x: a, z: o, yaw: n } = s.body;
      t.ok(a * Math.sin(n) + o * Math.cos(n) > 0);
      const l = u.pieces.filter((p) => Math.abs(p.x) < p.w / 2).sort((p, g) => g.z - p.z)[0];
      b(s, 160, "KeyW"), t.ok(Math.abs(s.body.z - (l.z + l.d / 2 + 0.32)) < 1e-4, "run up to the first block"), s.body.jump(), b(s, 32, "KeyW", "Space"), t.equal(s.body.y, l.top), t.ok(s.body.grounded);
    }), i(d + ": rail supports are solid with open space below the bar, and the fence holds", () => {
      const s = m(u);
      for (const o of u.pieces.filter((n) => n.kind === "rail")) {
        t.ok(o.bottom > 0);
        const n = s.filter((l) => l.bottom === 0 && l.top === o.top && Math.abs(l.x - o.x) <= o.w / 2 + 1e-6 && Math.abs(l.z - o.z) <= o.d / 2 + 1e-6);
        t.ok(n.length >= 2);
      }
      const a = e.walker(m(u));
      b(a, 900, "KeyS", "ShiftLeft"), t.equal(a.body.z, u.bounds.z);
    }), i(d + ": every jump of the numbered route works with the starter and a heavy kit", () => {
      for (const s of [y(), y(5, { scope: 8, mod: 3 })]) for (let a = 1; a < u.route.length; a++) {
        const o = W(e.walker(m(u)), u.route[a - 1], u.route[a], s);
        t.ok(o, s.name + " jump " + a + " to " + (a + 1));
      }
    }), i(d + ": launch pads propel the player high above the side platforms", () => {
      for (const s of u.pads) {
        const a = e.walker(m(u));
        Object.assign(a.body, { ...s, peak: s.y, grounded: !0 });
        let o = 0;
        const n = y();
        for (let l = 0; l < 250; l++) a.update(1 / 120, /* @__PURE__ */ new Set(), n), o = Math.max(o, a.body.y);
        t.ok(o - s.y > 15);
      }
    });
  }
}
export {
  T as barsOf,
  k as botCount,
  W as jumpLeg,
  y as kit,
  C as registerMapTests,
  O as registerMenuTest,
  E as standAtBar,
  b as step,
  K as withCanvasStub
};
