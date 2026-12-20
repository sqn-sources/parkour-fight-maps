import { b as p, a5 as x } from "./ChiGfqMa.js";
class d {
  x = 0;
  z = 0;
  y = 0;
  yaw = 0;
  step = 0;
  speed = 0;
  next;
  pace = 0;
  wait = 0;
  zone;
  walls;
  area;
  random;
  constructor(a, t, i, s) {
    this.zone = a, this.area = i, this.random = s;
    const [e, n, o] = a;
    this.walls = t.filter((h) => Math.abs(h.x - e) < o + h.w / 2 + 1 && Math.abs(h.z - n) < o + h.d / 2 + 1), this.respawn();
  }
  ground(a, t) {
    return this.area.ground ? this.area.ground(a, t) : 0;
  }
  free(a, t) {
    const i = this.ground(a, t);
    return Number.isFinite(i) && (!this.area.walkable || this.area.walkable(a, t)) && !this.walls.some((s) => s.top > i + 1e-3 && s.bottom < i + 1.85 && Math.abs(s.x - a) < s.w / 2 + 0.43 && Math.abs(s.z - t) < s.d / 2 + 0.43);
  }
  sample() {
    const [a, t, i] = this.zone, s = 2 * Math.PI * this.random(), e = i * Math.sqrt(this.random());
    return { x: a + e * Math.cos(s), z: t + e * Math.sin(s) };
  }
  respawn(a) {
    let t;
    for (let i = 0; i < 60; i++) {
      const s = this.sample();
      if (this.free(s.x, s.z) && (t = s, !a || Math.hypot(s.x - a.x, s.z - a.z) > 4)) break;
    }
    if (!t) {
      const [i, s, e] = this.zone;
      for (let n = 0; !t && n < e; n += 0.5) for (let o = 0; o < 32; o++) {
        const h = i + Math.sin(o * Math.PI / 16) * n, u = s + Math.cos(o * Math.PI / 16) * n;
        if (this.free(h, u)) {
          t = { x: h, z: u };
          break;
        }
      }
      if (!t) throw Error("No walkable ground in patrol zone");
    }
    this.x = t.x, this.z = t.z, this.y = this.ground(this.x, this.z), this.next = void 0, this.speed = this.wait = 0;
  }
  choose() {
    for (let a = 0; a < 22; a++) {
      const t = this.sample(), i = t.x - this.x, s = t.z - this.z, e = Math.hypot(i, s);
      if (e < 2) continue;
      const n = Math.ceil(e / 0.22);
      let o = !0;
      for (let h = 1; h <= n; h++) if (!this.free(this.x + i * h / n, this.z + s * h / n)) {
        o = !1;
        break;
      }
      if (o) {
        this.pace = 1.6 + this.random() * 2.2, this.next = t;
        return;
      }
    }
    this.wait = 0.15;
  }
  update(a, t) {
    if (this.wait = Math.max(0, this.wait - a), !this.next && !this.wait && this.choose(), !this.next) {
      this.speed = 0;
      return;
    }
    const i = this.next.x - this.x, s = this.next.z - this.z, e = Math.hypot(i, s);
    this.speed = Math.min(this.pace, this.speed + a * 9);
    const n = Math.min(e, this.speed * a), o = this.x + i * n / e, h = this.z + s * n / e;
    if (Math.hypot(o - t.x, h - t.z) < 0.95 && Math.hypot(this.x - t.x, this.z - t.z) > Math.hypot(o - t.x, h - t.z)) {
      this.next = void 0, this.speed = 0;
      return;
    }
    this.x = o, this.z = h, this.y = this.ground(o, h), this.step += n * 2.9;
    const u = Math.atan2(-i, -s) - this.yaw;
    this.yaw += Math.atan2(Math.sin(u), Math.cos(u)) * (1 - Math.exp(-a * 12)), e <= n && (this.wait = this.random() * 0.5, this.next = void 0);
  }
}
function l(r, a, t = Math.random) {
  return r.zones.map((i) => new d(i, a, r, t));
}
function z(r) {
  return r.length ? `<div class="groundChoices">${r.map((a) => {
    const { id: t, name: i, city: s, description: e } = a;
    return p("ground-" + t, `${a.preview()}
      <span class="groundInfo"><small>${s}</small><strong>${i}</strong>
      <span>${e}</span></span><span class="enterGround">Hrát ${x("arrow")}</span>`, "groundChoice", i);
  }).join("")}</div>
  <p>V Hradci si zkus přítahy na hrazdě. V Praze a Brně tě čekají 5× větší hřiště s věžemi. Na všech mapách se pohybují tréninkoví boti. Vlastní mapu můžeš přidat do repozitáře parkour-fight-maps.</p>` : "<p>Žádné mapy nejsou k dispozici. Stáhni komunitní mapy příkazem <code>git submodule update --init</code> a sestav hru znovu.</p>";
}
export {
  z as g,
  l as p
};
