import { b as d, l, d as c, w as u } from "./BCfGehog.js";
class m {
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
    const [n, e, o] = a;
    this.walls = t.filter((h) => Math.abs(h.x - n) < o + h.w / 2 + 1 && Math.abs(h.z - e) < o + h.d / 2 + 1), this.respawn();
  }
  ground(a, t) {
    return this.area.ground ? this.area.ground(a, t) : 0;
  }
  free(a, t) {
    const i = this.ground(a, t);
    return Number.isFinite(i) && (!this.area.walkable || this.area.walkable(a, t)) && !this.walls.some((s) => s.top > i + 1e-3 && s.bottom < i + 1.85 && Math.abs(s.x - a) < s.w / 2 + 0.43 && Math.abs(s.z - t) < s.d / 2 + 0.43);
  }
  sample() {
    const [a, t, i] = this.zone, s = 2 * Math.PI * this.random(), n = i * Math.sqrt(this.random());
    return { x: a + n * Math.cos(s), z: t + n * Math.sin(s) };
  }
  respawn(a) {
    let t;
    for (let i = 0; i < 60; i++) {
      const s = this.sample();
      if (this.free(s.x, s.z) && (t = s, !a || Math.hypot(s.x - a.x, s.z - a.z) > 4)) break;
    }
    if (!t) {
      const [i, s, n] = this.zone;
      for (let e = 0; !t && e < n; e += 0.5) for (let o = 0; o < 32; o++) {
        const h = i + Math.sin(o * Math.PI / 16) * e, p = s + Math.cos(o * Math.PI / 16) * e;
        if (this.free(h, p)) {
          t = { x: h, z: p };
          break;
        }
      }
      if (!t) throw Error("No walkable ground in patrol zone");
    }
    this.x = t.x, this.z = t.z, this.y = this.ground(this.x, this.z), this.next = void 0, this.speed = this.wait = 0;
  }
  choose() {
    for (let a = 0; a < 22; a++) {
      const t = this.sample(), i = t.x - this.x, s = t.z - this.z, n = Math.hypot(i, s);
      if (n < 2) continue;
      const e = Math.ceil(n / 0.22);
      let o = !0;
      for (let h = 1; h <= e; h++) if (!this.free(this.x + i * h / e, this.z + s * h / e)) {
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
    const i = this.next.x - this.x, s = this.next.z - this.z, n = Math.hypot(i, s);
    this.speed = Math.min(this.pace, this.speed + a * 9);
    const e = Math.min(n, this.speed * a), o = this.x + i * e / n, h = this.z + s * e / n;
    if (Math.hypot(o - t.x, h - t.z) < 0.95 && Math.hypot(this.x - t.x, this.z - t.z) > Math.hypot(o - t.x, h - t.z)) {
      this.next = void 0, this.speed = 0;
      return;
    }
    this.x = o, this.z = h, this.y = this.ground(o, h), this.step += e * 2.9;
    const p = Math.atan2(-i, -s) - this.yaw;
    this.yaw += Math.atan2(Math.sin(p), Math.cos(p)) * (1 - Math.exp(-a * 12)), n <= e && (this.wait = this.random() * 0.5, this.next = void 0);
  }
}
function z(r, a, t = Math.random) {
  return r.zones.map((i) => new m(i, a, r, t));
}
function w(r) {
  return r.length ? `<div class="groundChoices">${r.map((a) => {
    const t = l(a.name);
    return c("ground-" + a.id, `${a.preview()}
      <span class="groundInfo"><small>${l(a.city)}</small><strong>${t}</strong>
      <span>${l(a.description)}</span></span><span class="enterGround">${d("Play")} ${u("arrow")}</span>`, "groundChoice", t);
  }).join("")}</div>
  <p>${d("Real parkour spots in their true size. Pull up on high bars and practise with the training bots. You can add your own map to the parkour-fight-maps repository.")}</p>` : `<p>${d("No maps are available. Download the community maps with {command} and build the game again.", { command: "<code>git submodule update --init</code>" })}</p>`;
}
export {
  w as g,
  z as p
};
