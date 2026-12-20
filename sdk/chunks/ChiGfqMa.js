import * as v from "three";
const Y = (i) => /^[a-z0-9]+(-[a-z0-9]+)*$/.test(i);
function Gt(i) {
  const t = [];
  for (const [e, s] of i) !s?.id || !Y(s.id) ? console.error("Skipping map without a valid id:", e) : t.some((r) => r.id === s.id) ? console.error("Skipping duplicate map id " + s.id + ":", e) : t.push(s);
  return t.sort((e, s) => (e.order ?? 100) - (s.order ?? 100) || e.name.localeCompare(s.name, "cs"));
}
function _(i, t, e, s, r, a) {
  return { kind: i, x: t, z: e, w: s, d: r, top: a, bottom: i === "rail" ? a - 0.075 : 0 };
}
function Lt(i, t, e, s, r) {
  return _("rail", i, t, e || 0.075, s || 0.075, r);
}
function tt(i) {
  return [-1, 1].map((t) => ({ x: i.x + (i.w > i.d ? t * i.w / 2 : 0), z: i.z + (i.d > i.w ? t * i.d / 2 : 0), w: 0.087, d: 0.087, bottom: 0, top: i.top }));
}
function et(i, t = 0) {
  return i.filter((e) => e.kind === "rail" && e.top >= 2).map((e) => ({ x: e.x, z: e.z, y: t + e.top - 0.038, base: t, horizontal: e.w > e.d, half: Math.max(e.w, e.d) / 2 }));
}
function it(i, t) {
  if (!(i.sliding || i.rolling || i.vaulting || i.climbing || i.crouch > 0.3)) for (const e of t) {
    if (i.y < e.base - 0.05 || i.y > e.y - 1.66) continue;
    const s = e.horizontal ? i.x - e.x : i.z - e.z, r = e.horizontal ? i.z - e.z : i.x - e.x;
    if (Math.abs(s) > e.half - 0.43 || Math.abs(r) > 1.05) continue;
    const a = e.horizontal ? Math.cos(i.yaw) : Math.sin(i.yaw), n = Math.sign(Math.abs(r) < 0.16 ? a : r) || 1;
    if (n * a < 0.25 && Math.abs(r) > 0.16) continue;
    const d = e.horizontal ? 0 : n, h = e.horizontal ? n : 0;
    return { x: e.horizontal ? i.x : e.x, z: e.horizontal ? e.z : i.z, y: e.y, base: e.base, nx: d, nz: h, yaw: Math.atan2(d, h) };
  }
}
const F = (i) => i * i * (3 - 2 * i);
class st {
  anchor;
  start;
  time = 0;
  lift = 0;
  constructor(t, e) {
    this.anchor = e, this.start = { x: t.x, y: t.y, z: t.z, yaw: t.yaw, pitch: t.pitch };
  }
  update(t, e, s) {
    const r = this.anchor, a = this.start;
    this.time = Math.max(0, Math.min(1, this.time + e * (s ? 1.18 : -1.6)));
    const n = F(Math.min(1, this.time / 0.28));
    this.lift = F(Math.max(0, (this.time - 0.28) / 0.72));
    const d = 0.46 - 0.074 * this.lift, h = r.yaw - a.yaw;
    t.yaw = a.yaw + Math.atan2(Math.sin(h), Math.cos(h)) * n, t.pitch = a.pitch + (0.56 - 0.73 * this.lift - a.pitch) * n, t.x = a.x + (r.x + r.nx * d - a.x) * n, t.z = a.z + (r.z + r.nz * d - a.z) * n;
    const c = r.y - 2.04;
    return t.y = t.peak = a.y + (c - a.y) * n + 0.68 * this.lift, this.time > 0;
  }
}
const at = ["All skins", "Solar Forge", "Abyss", "Celestial", "Overdrive", "Bloom District", "Polar Front", "Signal Lost", "Wildlands", "Contour", "Kintsugi", "After Hours", "Deep Space", "Foundry", "Voltage", "Marina", "Prism"];
function f(i, t) {
  return t.map(([e, s, r], a) => ({ name: e, paint: s, trim: r, series: i, variant: a, level: 0, price: i <= 3 ? [500, 625, 750, 900, 1200][a] : [125, 250, 375, 650, 1e3][a], weight: [0.8, 0.78, 0.76, 0.73, 0.7][a], triple: a === 4 }));
}
const z = [{ name: "No skin", paint: 0, trim: 0, level: 1, price: 0, weight: 1, triple: !1 }, { name: "Afterburn", paint: 15484193, trim: 16760145, level: 2, price: 0, weight: 1, triple: !1 }, { name: "Cirrus", paint: 12776703, trim: 3771083, level: 3, price: 0, weight: 0.9, triple: !1 }, { name: "Ultraviolet", paint: 9780202, trim: 16736701, level: 4, price: 0, weight: 1, triple: !1 }, { name: "Jade Rush", paint: 1021308, trim: 11796435, level: 5, price: 0, weight: 0.85, triple: !1 }, { name: "Solar Flare", paint: 15177766, trim: 16772564, level: 6, price: 0, weight: 0.8, triple: !1 }, { name: "Slipstream", paint: 1277882, trim: 3670015, level: 0, price: 100, weight: 0.88, triple: !1 }, { name: "Seraph", paint: 16381148, trim: 16759076, level: 0, price: 450, weight: 1, triple: !0 }, { name: "Heatwave", paint: 16736294, trim: 5773126, level: 0, price: 75, weight: 1, triple: !1 }, { name: "Black Ice", paint: 1385280, trim: 8049919, level: 0, price: 75, weight: 1, triple: !1 }, { name: "Cherry Static", paint: 13375299, trim: 16757692, level: 0, price: 100, weight: 1, triple: !1 }, { name: "Acid Rain", paint: 1580567, trim: 13238030, level: 0, price: 125, weight: 0.95, triple: !1 }, { name: "Porcelain", paint: 16774888, trim: 2312899, level: 0, price: 125, weight: 1, triple: !1 }, { name: "Redline", paint: 3673362, trim: 16718123, level: 0, price: 150, weight: 0.9, triple: !1 }, { name: "Vapor Trail", paint: 3687850, trim: 16737246, level: 0, price: 150, weight: 0.88, triple: !1 }, { name: "Honeycomb", paint: 3944495, trim: 16760610, level: 0, price: 150, weight: 1, triple: !1 }, { name: "Wild Orchid", paint: 5510753, trim: 16755694, level: 0, price: 175, weight: 0.9, triple: !1 }, { name: "Deep Current", paint: 406091, trim: 1635018, level: 0, price: 175, weight: 1, triple: !1 }, { name: "Copperhead", paint: 12020805, trim: 2504510, level: 0, price: 200, weight: 0.85, triple: !1 }, { name: "Phantom Grid", paint: 1448230, trim: 8875007, level: 0, price: 225, weight: 0.84, triple: !1 }, { name: "Moonstone", paint: 12898559, trim: 4416941, level: 0, price: 225, weight: 0.85, triple: !1 }, { name: "Dragon Scale", paint: 11013140, trim: 16758571, level: 0, price: 250, weight: 0.82, triple: !1 }, { name: "Supernova", paint: 4465014, trim: 16741944, level: 0, price: 300, weight: 0.8, triple: !1 }, { name: "Frostbite", paint: 3643327, trim: 15990783, level: 0, price: 75, weight: 1, triple: !1 }, { name: "Hotwire", paint: 15010385, trim: 16770850, level: 0, price: 125, weight: 0.94, triple: !1 }, { name: "Eclipse", paint: 1051423, trim: 16733475, level: 0, price: 250, weight: 0.8, triple: !1 }, ...f(1, [["Ember Vein", 3478033, 16738338], ["Lava Bloom", 12129840, 16765515], ["Gilded Ash", 1644827, 16761182], ["Sunstrike", 11814919, 16775334], ["Phoenix Crown", 8196144, 16747028]]), ...f(2, [["Tidal Glass", 743803, 5439477], ["Ghost Ray", 1459011, 11992972], ["Siren Song", 1062802, 16747231], ["Blue Trench", 200483, 3574527], ["Leviathan", 598837, 1505207]]), ...f(3, [["Dark Matter", 1904457, 9661439], ["Aurora", 2641548, 9109166], ["Pulsar", 5506623, 16731307], ["Starfall", 2106188, 16768407], ["Astral Halo", 5588398, 12514559]]), ...f(4, [["Motor Oil", 1448228, 15679562], ["Pit Lane", 1328753, 16757546], ["Apex White", 15132650, 1405916], ["Carbon Rush", 1123111, 11206464], ["Velocity", 10294309, 15919053]]), ...f(5, [["Ume", 5514053, 16301001], ["Midnight Lily", 1056312, 13226495], ["Paper Crane", 15588811, 14170948], ["Hanami", 11809129, 16768202], ["Imperial Rose", 5380404, 16758629]]), ...f(6, [["Permafrost", 3230300, 10405844], ["Whiteout", 14479596, 5859192], ["Cobalt Shelf", 1518662, 5152191], ["Ice Core", 1473740, 10284281], ["Borealis", 3354975, 7536619]]), ...f(7, [["Modem", 4274491, 11206628], ["Data Leak", 2035517, 14629631], ["Packet Storm", 1257025, 10807086], ["Emergency", 5576227, 16008748], ["Zero Day", 1118233, 9565183]]), ...f(8, [["Sandcat", 9988168, 3286301], ["Tiger Eye", 2564401, 14914101], ["Mangrove", 2379067, 11917956], ["Arctic Lynx", 15855583, 5264481], ["Night Prowler", 1512236, 15095799]]), ...f(9, [["Bedrock", 2636095, 15379052], ["Mesa", 7546924, 16683090], ["Oasis", 1594707, 9632723], ["Timberline", 3950899, 14275473], ["Summit", 2634071, 14741247]]), ...f(10, [["Bone China", 14869734, 11701824], ["Lacquer", 7934762, 13940327], ["Jade Vase", 1074531, 16766322], ["Black Pearl", 792098, 15654830], ["Shogun", 2102824, 16758066]]), ...f(11, [["Night Bus", 2174546, 16740686], ["Lemon Soda", 7711272, 15204243], ["Mint Club", 410961, 5827774], ["Pink Noise", 9707138, 16763625], ["Laser Disco", 2824036, 16729794]]), ...f(12, [["Moon Dust", 7502213, 13823994], ["Pluto", 4725043, 15637911], ["Gravity Well", 1908795, 9475839], ["Gas Giant", 5188643, 16750422], ["Event Horizon", 1904943, 14587647]]), ...f(13, [["Weathered Iron", 3159868, 13271387], ["Warning Strip", 2105646, 16565284], ["Pressure", 5449004, 16733e3], ["Hot Rivet", 4413296, 14216443], ["Titanium", 3818065, 12365567]]), ...f(14, [["Spark Gap", 993362, 2540284], ["Ion Beam", 4536222, 14265599], ["Plasma Coil", 6559814, 16745865], ["Surge", 2314832, 14548823], ["Arc Flash", 1126500, 15531775]]), ...f(15, [["Breakwater", 2642530, 9026507], ["Riptide", 1459340, 4842987], ["Pearl Diver", 14608860, 3376798], ["Coral Reef", 4728147, 16746596], ["Sea Dragon", 866873, 16698473]]), ...f(16, [["Graphite", 2369075, 9741231], ["Opaline", 13352161, 2901915], ["Spinel", 7475502, 15747711], ["Blue Diamond", 2380185, 14679039], ["Chroma", 3543101, 2224895]])];
function Rt(i) {
  const t = z[i], e = [];
  return t.weight < 1 && e.push(Math.round(100 * (1 - t.weight)) + "% lighter"), t.triple && e.push("Triple jump"), e.join(" · ") || "Cosmetic";
}
const Jt = at.map((i, t) => {
  const e = z.filter((a) => a.price && (!t || a.series === t));
  if (!t) return i + " · " + e.length;
  const s = e.map((a) => Math.round((1 - a.weight) * 100)), r = e.find((a) => a.triple);
  return i + " · " + e.length + " — " + Math.min(...s) + "–" + Math.max(...s) + "% lighter" + (r ? " · " + r.name + " + Triple jump" : "");
}), Tt = (i) => z[i].triple ? z[i].series ? "30% lighter frame · Triple jump" : "Angel wings · Triple jump" : z[i].weight < 1 ? Math.round((1 - z[i].weight) * 100) + "% lighter frame" : "Cosmetic finish", rt = 5, nt = 50, Dt = [100, 150, 200, 225, 250, 275, 300, 350, 400], ot = (i) => i * 50;
function Ft(i, t) {
  const e = { start: Number.isSafeInteger(i.start) && i.start > 0 ? i.start : t, coins: Number.isSafeInteger(i.coins) && i.coins >= 0 ? i.coins : 0, rewarded: Number.isSafeInteger(i.rewarded) && i.rewarded > 0 ? i.rewarded : t, weapons: Array.isArray(i.weapons) ? i.weapons : [], finishes: Array.isArray(i.finishes) ? i.finishes : [] };
  return O(e, t), e;
}
function O(i, t) {
  const e = Math.max(0, t - i.rewarded) * nt;
  return i.coins += e, i.rewarded = Math.max(i.rewarded, t), e;
}
function Wt(i, t) {
  return i.coins += rt, O(i, t);
}
function ht(i, t) {
  const e = z[t];
  return Number.isInteger(t) && !!e && (e.price ? i.finishes.includes(t) : t === 0 || i.start + e.level - 1 <= i.rewarded);
}
function lt(i, t, e) {
  return Number.isInteger(t) && !!e[t] && (e[t] <= i.rewarded || i.weapons.includes(t));
}
function Et(i, t, e, s) {
  if (!Number.isInteger(e) || (t === "skin" ? !z[e]?.price || ht(i, e) : !s[e] || lt(i, e, s))) return !1;
  const r = t === "skin" ? z[e].price : ot(s[e]);
  return i.coins < r ? !1 : (i.coins -= r, t === "skin" ? i.finishes.push(e) : i.weapons.push(e), !0);
}
const K = [{ name: "Krait P9", type: "Pistol", mass: 1, damage: 38, rpm: 340, ammo: 14, reload: 1.15, kick: 0.55, auto: !1, length: 0.35 }, { name: "Zipline X5", type: "SMG", mass: 2.1, damage: 19, rpm: 900, ammo: 30, reload: 1.55, kick: 0.35, auto: !0, length: 0.55 }, { name: "Redshift AR", type: "Assault rifle", mass: 3.4, damage: 28, rpm: 630, ammo: 30, reload: 1.95, kick: 0.65, auto: !0, length: 0.77 }, { name: "Nightglass", type: "Marksman rifle", mass: 4.5, damage: 82, rpm: 110, ammo: 8, reload: 2.25, kick: 1.75, auto: !1, length: 0.96 }, { name: "Ironclad M6", type: "Heavy LMG", mass: 6, damage: 34, rpm: 720, ammo: 60, reload: 3.1, kick: 0.85, auto: !0, length: 0.88 }, { name: "Deadlight .50", type: "Heavy sniper", mass: 6.9, damage: 100, rpm: 43, ammo: 5, reload: 3.45, kick: 2.45, auto: !1, length: 1.26 }, { name: "Drift C7", type: "Carbine", mass: 2.85, damage: 25, rpm: 845, ammo: 32, reload: 1.73, kick: 0.62, auto: !0, length: 0.68 }, { name: "Blackout BR", type: "Battle rifle", mass: 4.15, damage: 55, rpm: 410, ammo: 20, reload: 2.15, kick: 1.22, auto: !0, length: 0.89 }, { name: "Doorbreaker", type: "Pump shotgun", mass: 3.98, damage: 14, pellets: 9, cone: 0.061, rpm: 73, ammo: 6, reload: 2.55, kick: 1.26, auto: !1, length: 0.935 }, { name: "Street Sweeper", type: "Semi shotgun", mass: 4.92, damage: 12, pellets: 7, cone: 0.073, rpm: 192, ammo: 9, reload: 2.35, kick: 1.37, auto: !1, length: 0.819 }, { name: "Firefly 18", type: "Machine pistol", mass: 1.55, damage: 16, rpm: 1060, ammo: 23, reload: 1.37, kick: 0.42, auto: !0, length: 0.422 }, { name: "Trident K3", type: "Burst rifle", burst: 3, mass: 3.64, damage: 32, rpm: 882, ammo: 27, reload: 2, kick: 0.76, auto: !1, length: 0.825 }, { name: "Skyneedle", type: "Scout rifle", mass: 3.25, damage: 68, rpm: 142, ammo: 10, reload: 1.98, kick: 0.77, auto: !1, length: 0.912 }, { name: "High Noon", type: "Revolver", mass: 1.87, damage: 69, rpm: 168, ammo: 6, reload: 2.16, kick: 0.7, auto: !1, length: 0.497 }, { name: "Whisper SX", type: "Silent SMG", mass: 2.43, damage: 22, rpm: 793, ammo: 34, reload: 1.74, kick: 0.42, auto: !0, length: 0.68 }, { name: "Splitbeat", type: "Burst PDW", burst: 2, mass: 2.64, damage: 34, rpm: 1100, ammo: 28, reload: 1.6, kick: 0.55, auto: !1, length: 0.59 }, { name: "Cyclone GT", type: "Rotary LMG", mass: 6.37, damage: 21, rpm: 1200, ammo: 80, reload: 4.15, kick: 0.92, auto: !0, length: 1.046 }, { name: "Event Horizon", type: "Rail sniper", mass: 5.59, damage: 94, rpm: 67, ammo: 7, reload: 2.86, kick: 1.46, auto: !1, length: 1.167 }, { name: "Twin Fang", type: "Double shotgun", mass: 3.81, damage: 13, pellets: 12, cone: 0.096, rpm: 224, ammo: 2, reload: 1.69, kick: 1.17, auto: !1, length: 0.711 }, { name: "Overvolt", type: "Pulse rifle", mass: 3.09, damage: 28, rpm: 716, ammo: 36, reload: 1.8, kick: 0.63, auto: !0, length: 0.765 }], Vt = ["Sidearms", "SMG", "Rifles", "Snipers", "Heavy", "Shotguns"], U = [0, 1, 2, 3, 4, 3, 2, 2, 5, 5, 0, 2, 3, 0, 1, 1, 4, 3, 5, 2], jt = (i) => U[i] === 0, qt = (i) => U[i] === 3, G = [{ name: "Standard", weight: 1, recoil: 1, tint: 6450809 }, { name: "Carbon", weight: 0.7, recoil: 1.28, tint: 3159612 }, { name: "Titanium", weight: 0.88, recoil: 1.08, tint: 9939131 }, { name: "Ceramic", weight: 0.94, recoil: 1.03, tint: 14275518 }, { name: "Alloy", weight: 0.82, recoil: 1.14, tint: 12416593 }, { name: "Polymer", weight: 0.76, recoil: 1.2, tint: 5660740 }];
function Q(i) {
  const t = i.material;
  return t !== void 0 && Number.isInteger(t) && G[t] ? t : i.carbon === !0 ? 1 : 0;
}
function Ot(i) {
  const t = G[i];
  return i ? Math.round(100 * (1 - t.weight)) + "% lighter frame · +" + Math.round(100 * (t.recoil - 1)) + "% recoil" : "Standard weight and recoil";
}
const Kt = [1, 1, 1, 1, 1, 1, 2, 4, 1, 1, 1, 1, 2, 1, 1, 3, 5, 6, 2, 4], dt = [{ name: "Stock", level: 1, description: "Standard handling." }, { name: "Grip", level: 2, description: "Reduces recoil by 24%. Adds 0.14 kg." }, { name: "Fast mag", level: 3, description: "Reloads 24% faster. Adds 0.09 kg." }, { name: "Extended", level: 5, description: "Adds 40% capacity. Adds 0.35 kg." }], Ut = (i) => 1 + Math.floor(i / 10), W = (i = 0) => ({ gun: i, carbon: !1, scope: i === 5 || i === 17 ? 5 : i === 12 ? 2 : 1, mod: 0 });
function Qt(i, t, e) {
  const s = { ...W(i), ...t, gun: i };
  (![1, 2, 5, 8].includes(s.scope) || s.scope === 8 && e < 3) && (s.scope = W(i).scope);
  const r = s.mod ?? 0;
  return s.mod = Number.isInteger(r) && dt[r]?.level <= e ? r : 0, s.material !== void 0 && (!Number.isInteger(s.material) || !G[s.material]) && delete s.material, s.carbon = Q(s) === 1, s;
}
const ct = (i) => i === 8 ? 0.84 : i === 5 ? 0.53 : i === 2 ? 0.21 : 0;
function Zt(i) {
  const t = K[i.gun], e = i.mod ?? 0, s = z[i.skin ?? 0] ?? z[0], r = G[Q(i)], a = t.mass * r.weight * s.weight + ct(i.scope) + [0, 0.14, 0.09, 0.35][e];
  return { ...t, triple: s.triple, pellets: t.pellets ?? 1, cone: t.cone ?? 0, burst: t.burst ?? 1, mass: a, sprint: 11.2 - 0.8 * a, height: 2.75 - 0.19 * a, endurance: 10.4 - a, safe: 11.5 - 1.1 * a, climb: 6.9 - 0.45 * a, reach: 5 - 0.35 * a, kick: (0.245 + 0.203 * (a + t.mass * (1 - r.weight)) + t.kick * 0.112) * r.recoil * (e === 1 ? 0.76 : 1), ammo: e === 3 ? Math.ceil(t.ammo * 1.4) : t.ammo, reload: t.reload * (e === 2 ? 0.76 : 1) };
}
const J = [];
function l(i, t, e, s, r, a = 0) {
  J.push({ x: i, z: t, w: e, d: s, top: r, bottom: a });
}
l(0, 0, 54, 60, 0, -4), l(-6, 13, 5, 5, 1.35), l(-9, 6.5, 6, 6, 3.8), l(-11, -1, 5, 5, 6.8), l(-12, -10, 8, 7, 9.5), l(-5, -17, 6, 6, 12.5), l(4, -18, 8, 6, 14.4), l(12, -10, 6, 7, 10), l(12, -1, 7, 6, 7), l(11, 7, 5, 6, 4), l(8, 14, 5, 5, 1.8), l(0, 3, 7, 5, 2.7), l(0, -6, 5, 6, 5.6), l(-19, 13, 5, 8, 5.5), l(19, 14, 5, 7, 6.5), l(-21, -1, 4, 10, 9), l(21, -2, 4, 10, 10), l(-20, -18, 6, 5, 4), l(20, -19, 7, 6, 5), l(0, -25, 18, 3, 6.5), l(-14, 23, 7, 3, 2.5), l(15, 24, 7, 3, 3.1), l(-16, -1, 6, 2.4, 6.8, 6.25), l(16, -1, 6, 2.4, 7, 6.45), l(-21, 6, 4, 4, 2.4), l(21, 6, 4, 4, 3.3), l(-4, -12, 4, 3, 2), l(6, -11, 3.5, 5, 3.6), l(0, 27, 9, 3, 2), l(-6.5, 18.6, 4.5, 0.48, 1.08), l(9, 19, 4, 0.54, 1.22), l(-17, -11, 0.5, 4.2, 1.17), l(17, -9, 0.5, 4.2, 1.17);
const mt = [{ x: 0, z: 10, y: 0 }, { x: 5, z: -2, y: 0 }, { x: -16, z: 5, y: 0 }, { x: 16, z: -15, y: 0 }, { x: -10, z: -22, y: 0 }, { x: 0, z: -25, y: 6.5 }, { x: 16, z: 20, y: 0 }], ut = [{ x: 0, y: 2.7, z: 3, range: 2.5 }, { x: -9, y: 3.8, z: 6.5, range: 2 }, { x: 11, y: 4, z: 7, range: 1.5 }, { x: -11, y: 9.5, z: -10, range: 2.7 }, { x: 4, y: 14.4, z: -18, range: 2.8 }, { x: 20, y: 5, z: -19, range: 2.5 }, { x: -15, y: 0, z: 18, range: 3 }, { x: 15, y: 3.1, z: 24, range: 2.5 }], pt = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((i) => J[i]);
function Xt(i, t) {
  try {
    return JSON.parse(localStorage.getItem("pf." + i) || "null") ?? t;
  } catch {
    return t;
  }
}
function Yt(i, t) {
  try {
    localStorage.setItem("pf." + i, JSON.stringify(t));
  } catch {
  }
}
const gt = { blocks: J, pads: mt, bots: ut, checkpoints: pt };
function A({ route: i, guards: t, launches: e = [], obstacles: s = [], ...r }) {
  function a([u, g, x, S = 5, P = 5]) {
    return { x: u, z: g, top: x, w: S, d: P, bottom: x - 5.2 };
  }
  const n = i.map(a), d = n.slice(1), h = t.map(([u, g, x, S]) => ({ x: u, y: x, z: g, from: S, range: 1.04 })), c = [...n, ...h.map((u) => a([u.x, u.z, u.y, 3.8, 3.8])), ...s.map(a)], b = e.map((u) => {
    const g = n[u], x = n[u + 1];
    return { x: g.x + Math.sign(x.x - g.x) * 2.4, y: g.top, z: g.z + Math.sign(x.z - g.z) * 2.4 };
  });
  return { ...r, blocks: c, platforms: n, checkpoints: d, pads: b, bots: h, launches: e };
}
const E = [A({ name: "Neon Run", difficulty: "Easy", accent: "#25e5ed", description: "Wide rooftops, short climbs and a sharp turn across the canal.", route: [[-12, 22, 2, 7, 8], [-12, 13, 2.4, 6, 6], [-12, 5, 3.2, 6, 6], [-12, -3, 3.2, 6, 6], [-12, -10, 5.9, 6, 6], [-12, -18, 6.3, 7, 6], [-3, -18, 6.3, 6, 6], [5, -18, 7.2, 6, 6], [13, -16, 7.2, 6, 7], [13, -7, 8.2, 6, 6], [13, 1, 8.2, 6, 6], [13, 9, 10.6, 6, 6], [13, 18, 11, 7, 7]], guards: [[-4, 3, 4, 0], [-20, -14, 7, 3], [2, -9, 8, 5], [21, 3, 10, 8]] }), A({ name: "Switchback", difficulty: "Medium", accent: "#ff983c", description: "Cross the freight lanes and ride a launch pad to the upper deck.", route: [[-19, 22, 3, 6, 7], [-19, 13, 3, 5, 5], [-19, 5, 4, 5, 5], [-19, -3, 4, 5, 5], [-19, -11, 5, 5, 5], [-19, -19, 7.6, 6, 6], [-10, -19, 7.6, 5, 5], [-2, -19, 8.4, 5, 5], [-2, -10, 8.4, 6, 9], [-2, 2, 16, 6, 7], [-2, 11, 16.3, 5, 5], [-2, 19, 17, 5, 5], [6, 19, 17, 5, 4], [14, 19, 17.5, 5, 5], [14, 11, 20, 5, 5], [14, 2, 20, 6, 7]], launches: [8], guards: [[-11, 10, 4, 0], [-26, -9, 7, 2], [-10, -11, 9, 4], [7, -9, 12, 6], [-11, 5, 17, 8], [6, 11, 19, 10], [22, 4, 21, 12]] }), A({ name: "The Spire", difficulty: "Hard", accent: "#ee63ff", description: "Narrow ledges spiral above the reactor. Two launches lead to the summit.", route: [[-18, 20, 3, 6, 7], [-18, 11, 3.6, 4.6, 4.6], [-18, 3, 4, 4.5, 4.5], [-18, -6, 4, 5, 9], [-18, -18, 11.5, 6, 7], [-9, -18, 12, 5, 4], [-1, -18, 12, 4, 4], [7, -18, 12.7, 4.6, 4.6], [15, -18, 13, 5, 5], [15, -10, 15.7, 4, 5], [15, -2, 15.7, 4, 4], [15, 6, 16.3, 4, 4.5], [15, 14, 16.6, 5, 5], [6, 14, 17, 4.5, 4], [-3, 14, 17, 9, 5], [-15, 14, 24.5, 7, 6], [-15, 5, 25, 4, 4.5], [-8, 2, 27.7, 5, 4.5], [0, 2, 28, 6, 6]], launches: [3, 14], guards: [[-10, 9, 5, 0], [-25, -8, 8, 2], [-9, -10, 13, 4], [7, -26, 14, 6], [23, -7, 17, 8], [6, 5, 18, 10], [-3, 22, 21, 12], [-8, -6, 28, 15]] }), A({ name: "Glass Harbor", difficulty: "Hard", accent: "#38fabb", description: "Climb the harbor cranes and double back along the glass piers.", route: [[-20, 20, 2, 7, 7], [-12, 20, 2.4], [-12, 12, 3], [-20, 12, 3.7], [-20, 4, 6.3], [-12, 4, 6.8], [-12, -5, 7.4, 6, 9], [-12, -17, 14.9, 6, 7], [-4, -17, 15.4], [4, -17, 16], [4, -9, 16.3], [-4, -9, 17], [-4, -1, 19.5], [4, -1, 20], [12, -1, 20.6], [20, -1, 21], [20, 7, 21.6], [12, 7, 22.2], [12, 15, 24.7, 6, 6]], launches: [6], guards: [[-4, 12, 5, 0], [-20, -5, 8, 2], [-4, 5, 8, 4], [-20, -17, 15, 6], [12, -12, 18, 8], [-4, -24, 18, 10], [12, -8, 22, 12], [4, 12, 24, 15]] }), A({ name: "Copper Canyon", difficulty: "Hard", accent: "#ff754a", description: "Ride two updrafts on the canyon rim. Save a jump for the last climb.", route: [[1, 21, 2, 6, 7], [1, 13, 2.5], [-7, 13, 3], [-15, 13, 3.5], [-21, 7, 4], [-21, -1, 6.6], [-21, -10, 7, 5, 9], [-21, -22, 14.5, 6, 7], [-13, -22, 15], [-5, -22, 15.3], [3, -22, 16], [11, -22, 16.4], [19, -22, 17], [19, -13, 17.4, 5, 9], [19, -1, 25, 6, 7], [11, -1, 25.6], [3, -1, 26], [3, -9, 26.5], [-5, -9, 27], [-5, -1, 29.6, 6, 6]], launches: [6, 13], guards: [[-7, 21, 4, 0], [-13, 4, 7, 2], [-13, -11, 11, 4], [-5, -15, 16, 7], [11, -14, 18, 9], [11, -7, 23, 12], [18, 8, 27, 14], [3, 7, 29, 16]] }), A({ name: "Lotus Market", difficulty: "Expert", accent: "#ff589a", description: "Thread a figure eight over the market. Watch for guards on the crossing.", route: [[-21, 20, 2, 7, 7], [-13, 20, 2.6], [-5, 20, 3.1], [-5, 12, 3.6], [-13, 12, 4.2], [-13, 4, 6.7], [-5, 4, 7.2], [1, -2, 7.6], [9, -2, 8.2], [17, -2, 8.6], [17, -10, 9], [17, -18, 11.5], [9, -18, 12.1], [1, -18, 12.6], [1, -10, 13.2, 5, 9], [1, 2, 20.7, 6, 7], [-7, 2, 21.1], [-15, 2, 21.7], [-21, 8, 22.2], [-21, 16, 22.6], [-13, 16, 25.1, 6, 6]], launches: [14], guards: [[-21, 12, 4, 0], [3, 12, 6, 2], [-13, -5, 8, 5], [9, 6, 10, 7], [9, -10, 13, 9], [-7, -16, 15, 11], [-7, 10, 22, 14], [-21, -1, 24, 16]] }), A({ name: "Frost Relay", difficulty: "Expert", accent: "#90d5ff", description: "Leap between the cooling fins. Chain the launches to escape the lower decks.", route: [[20, 22, 2, 7, 7], [20, 13, 2.5, 4.6, 4.6], [20, 5, 3], [12, 5, 3.7], [12, 13, 4.1], [4, 13, 6.7], [4, 4, 7, 5, 9], [4, -8, 14.5, 6, 7], [12, -8, 15], [20, -8, 15.6], [20, -16, 16], [12, -16, 16.5], [4, -16, 17], [-5, -16, 17.5, 9, 5], [-17, -16, 25, 7, 6], [-17, -8, 25.6], [-9, -8, 26], [-9, 0, 26.6], [-17, 0, 27], [-17, 8, 27.7], [-9, 8, 28.2], [-9, 16, 30.7, 6, 6]], launches: [6, 13], guards: [[12, 21, 4, 0], [12, -2, 6, 2], [-4, 8, 8, 4], [12, -23, 18, 8], [-4, -23, 20, 11], [-24, -8, 26, 14], [-2, 0, 28, 16], [-18, 16, 31, 18]] }), A({ name: "Helix Station", difficulty: "Expert", accent: "#b490ff", description: "Double helix around a signal mast. Cross your old route one storey up.", route: [[-16, 22, 3, 7, 7], [-16, 14, 3.6], [-8, 14, 4.2], [0, 14, 4.7], [8, 14, 5.3], [16, 14, 6], [16, 5, 6.5, 5, 9], [16, -7, 14, 6, 7], [16, -15, 14.6], [8, -15, 15.1], [0, -15, 15.6], [-8, -15, 16.2], [-16, -15, 16.8], [-16, -6, 17.4, 5, 9], [-16, 6, 24.9, 6, 7], [-16, 14, 25.5], [-8, 14, 26.1], [-8, 6, 26.6], [0, 6, 27.1], [8, 6, 27.6], [8, -2, 28.2], [0, -2, 28.8], [-8, -2, 31.4, 6, 6]], launches: [6, 13], obstacles: [[0, -7, 33, 2.4, 2.4]], guards: [[-8, 22, 5, 0], [8, 22, 7, 3], [23, -7, 15, 6], [8, -7, 17, 8], [-8, -23, 18, 11], [-23, 6, 26, 13], [0, 15, 28, 16], [8, -9, 30, 19]] }), A({ name: "Sunrise Terminal", difficulty: "Master", accent: "#ffcc54", description: "Three launch pads and a final hairpin high above the eastern grid.", route: [[-22, 21, 1, 7, 7], [-14, 21, 1.4], [-6, 21, 1.9], [-6, 13, 2.5], [-14, 13, 3.1], [-22, 13, 3.6], [-22, 4, 4, 5, 9], [-22, -8, 11.5, 6, 7], [-22, -16, 12], [-14, -16, 12.6], [-14, -8, 13.2], [-6, -8, 13.8], [-6, -16, 14.3], [3, -16, 14.9, 9, 5], [15, -16, 22.4, 7, 6], [15, -8, 23], [7, -8, 23.5], [7, 0, 24], [15, 0, 24.6], [15, 9, 25, 5, 9], [15, 21, 32.5, 6, 7], [7, 21, 32.8], [7, 13, 33.2], [-1, 13, 33.6], [-1, 5, 34.1], [-9, 5, 36.6, 6, 6]], launches: [6, 13, 19], guards: [[2, 21, 4, 0], [-14, 4, 5, 3], [-14, -23, 14, 7], [1, -7, 16, 10], [23, -9, 24, 13], [23, 8, 26, 16], [0, 21, 34, 19], [-9, 13, 36, 21]] })];
function _t(i, t) {
  return !!E[t] && E.slice(0, t).every((e, s) => Number.isFinite(i[s]) && i[s] > 0);
}
function te(i) {
  const t = Math.round(i * 100);
  return Math.floor(t / 6e3) + ":" + String(Math.floor(t / 100) % 60).padStart(2, "0") + "." + String(t % 100).padStart(2, "0");
}
const ft = (i, t) => Math.atan2(i.x - t.x, i.z - t.z);
class ee {
  course;
  step = 0;
  started = !1;
  constructor(t) {
    this.course = t;
  }
  get last() {
    return this.course.platforms[this.step];
  }
  get target() {
    return this.course.checkpoints[this.step];
  }
  get done() {
    return this.step === this.course.checkpoints.length;
  }
  get spawn() {
    const t = this.last;
    return { x: t.x, z: t.z, y: t.top, peak: t.top, yaw: this.done ? 0 : ft(t, this.target), pitch: -0.12 };
  }
  get cue() {
    return this.done ? "Finish" : this.course.launches.includes(this.step) ? "Launch pad" : this.target.top - this.last.top >= 2 ? "Climb · Hold W + Space" : this.step === this.course.checkpoints.length - 1 ? "Finish" : "Jump";
  }
  advance(t) {
    if (this.done || !t.grounded && t.sound !== "boost") return !1;
    const e = this.target;
    return t.y !== e.top || Math.abs(t.x - e.x) > e.w / 2 + 0.32 || Math.abs(t.z - e.z) > e.d / 2 + 0.32 ? !1 : (this.step++, !0);
  }
  canFire(t) {
    const e = this.course.bots[t];
    return this.started && e && this.step >= e.from && this.step < e.from + 5;
  }
}
const N = 0.32, L = 1.8, $ = 23, vt = 1.58, C = (i, t, e) => Math.abs(i - t) < e * 0.5 + N - 1e-6, yt = (i, t) => Math.max(0, Math.ceil((i - t) * 14));
class bt {
  terrain;
  bars;
  bar;
  releasedBar = !1;
  get nearbyBar() {
    return it(this, this.bars);
  }
  constructor(t = gt, e = []) {
    this.bars = e, this.terrain = t;
  }
  x = 0;
  y = 0;
  z = 21;
  vx = 0;
  vy = 0;
  vz = 0;
  yaw = 0;
  pitch = 0.035;
  grounded = !0;
  climbing = !1;
  stamina = 1;
  running = !1;
  crouch = 0;
  sliding = 0;
  rolling = 0;
  rollWindow = 0;
  controlHeld = !1;
  slideCooldown = 0;
  get lookPitch() {
    return this.pitch - (this.rolling ? 0.3 * Math.sin(this.rolling / 0.48 * Math.PI) : 0);
  }
  get viewHeight() {
    return vt - this.crouch * 0.6;
  }
  posture(t, e, s) {
    const r = e.has("ControlLeft") || e.has("ControlRight") || e.has("KeyC"), a = r && !this.controlHeld;
    if (this.controlHeld = r, this.rollWindow = Math.max(0, this.rollWindow - t), this.sliding = Math.max(0, this.sliding - t), this.rolling = Math.max(0, this.rolling - t), this.slideCooldown = Math.max(0, this.slideCooldown - t), a && !this.grounded && this.vy < 0 && !this.climbing && (this.rollWindow = 0.35), a && this.running && this.grounded && !this.slideCooldown && !this.rolling && this.stamina > 0.1) {
      this.sliding = 0.62, this.slideCooldown = 1.05, this.sound = "slide";
      const h = Math.hypot(this.vx, this.vz), c = 1.16 * s.sprint / Math.max(0.5, h);
      this.vx *= c, this.vz *= c, this.stamina -= 0.09, this.recovery = 0.7;
    }
    const n = this.crouch > 0 && this.terrain.blocks.some((h) => h.bottom > this.y && h.bottom < this.y + L && C(this.x, h.x, h.w) && C(this.z, h.z, h.d)), d = !!this.rolling || !!this.sliding || n || r && this.grounded;
    this.crouch += ((d ? 1 : 0) - this.crouch) * (1 - Math.exp(-t * 17)), this.crouch < 2e-3 && (this.crouch = 0), n && (this.crouch = Math.max(this.crouch, 0.99));
  }
  exhausted = !1;
  peak = 0;
  boosted = !1;
  tuck = !1;
  holster = 0;
  step = 0;
  roll = 0;
  doubleJumped = !1;
  tripleJumped = !1;
  wallGrace = 0;
  recovery = 0;
  coyote = 0.09;
  buffer = 0;
  climbed = 0;
  floorAtJump = 0;
  vault;
  get vaulting() {
    return this.vault?.t ?? 0;
  }
  mantle;
  get pulling() {
    return this.mantle?.t ?? 0;
  }
  nx = 0;
  nz = 0;
  lockout = 0;
  damage = 0;
  sound = "";
  jump() {
    this.buffer = 0.15;
  }
  clearLedge(t, e = 0.86, s = 0.08) {
    const r = this.x - this.nx * e, a = this.z - this.nz * e;
    return !this.terrain.blocks.some((n) => n !== t && n.top > t.top && n.bottom < t.top + L + s && C((this.x + r) * 0.5, n.x, n.w + Math.abs(r - this.x)) && C((this.z + a) * 0.5, n.z, n.d + Math.abs(a - this.z)));
  }
  quickVault(t) {
    const e = this.vault, s = 0.208 + (e.wall.top - e.y) * 0.035;
    e.t = Math.min(1, e.t + t / s);
    const r = Math.min(1, e.t / 0.56), a = Math.max(0, (e.t - 0.5) * 2), n = e.travel * a * a * (2 - a);
    this.x = e.x - this.nx * n, this.z = e.z - this.nz * n, this.y = e.y + (e.wall.top - e.y) * (1 - (1 - r) ** 2) + 0.18 * Math.sin(e.t * Math.PI), this.vx = -this.nx * e.speed, this.vz = -this.nz * e.speed, this.vy = 0, this.peak = Math.max(this.peak, this.y), this.grounded = this.climbing = this.tuck = !1, this.holster = this.buffer = this.wallGrace = this.coyote = 0, e.t === 1 && (this.y = e.wall.top, this.grounded = C(this.x, e.wall.x, e.wall.w) && C(this.z, e.wall.z, e.wall.d), this.vault = void 0, this.grounded && (this.doubleJumped = this.tripleJumped = !1, this.sound = "land"));
  }
  pullUp(t, e) {
    const s = this.mantle;
    s.t = Math.min(1, s.t + t / (0.33 + 0.014 * e.mass));
    const r = Math.min(1, s.t / 0.68), a = Math.max(0, (s.t - 0.59) / 0.41);
    this.y = s.y + (s.wall.top - s.y) * (1 - (1 - r) ** 2) + Math.sin(Math.PI * s.t) * 0.07, this.x = s.x - this.nx * 0.86 * a * a * (3 - 2 * a), this.z = s.z - this.nz * 0.86 * a * a * (3 - 2 * a), this.vx = this.vy = this.vz = 0, this.running = this.grounded = !1, this.climbing = this.tuck = !0, this.holster = Math.min(1, this.holster + t * 10), this.buffer = this.coyote = 0, this.peak = this.y, s.t === 1 && (this.y = this.peak = s.wall.top, this.climbing = this.boosted = this.doubleJumped = this.tripleJumped = !1, this.climbed = this.wallGrace = 0, this.mantle = void 0, this.grounded = !0, this.sound = "land");
  }
  update(t, e, s, r = !1) {
    this.damage = 0, this.sound = "";
    const a = e.has("KeyE");
    if (a || (this.releasedBar = !1), a && !this.releasedBar && !this.bar) {
      const o = this.nearbyBar;
      o && (this.bar = new st(this, o), this.sound = "climb", this.buffer = this.wallGrace = this.coyote = this.climbed = this.crouch = this.roll = 0, this.boosted = this.doubleJumped = this.tripleJumped = !1);
    }
    if (this.bar) {
      if (this.grounded = this.running = !1, this.tuck = !0, this.holster = Math.min(1, this.holster + t * 10), this.vx = this.vy = this.vz = 0, this.buffer > 0) {
        const { nx: o, nz: m } = this.bar.anchor;
        this.vx = o * 4, this.vz = m * 4, this.vy = Math.sqrt(2 * $ * s.height), this.buffer = 0, this.lockout = 0.22, this.releasedBar = !0, this.sound = "jump";
      } else if (this.bar.update(this, t, a)) return;
      this.bar = void 0, this.tuck = !1;
    }
    this.posture(t, e, s);
    const n = L - this.crouch * 0.6;
    if (this.grounded && (this.floorAtJump = this.y), this.vault) {
      this.quickVault(t);
      return;
    }
    if (this.mantle) {
      this.pullUp(t, s);
      return;
    }
    this.buffer = Math.max(0, this.buffer - t), this.coyote = this.grounded ? 0.1 : Math.max(0, this.coyote - t), this.lockout = Math.max(0, this.lockout - t), this.recovery = Math.max(0, this.recovery - t);
    const d = Number(e.has("KeyW")) - Number(e.has("KeyS")), h = Number(e.has("KeyD")) - Number(e.has("KeyA")), c = Math.hypot(d, h) || 1, b = Math.sin(this.yaw), u = Math.cos(this.yaw), g = (h * u - d * b) / c, x = (-h * b - d * u) / c;
    this.running = this.crouch < 0.1 && !this.sliding && !this.rolling && !!(d || h) && !this.exhausted && (e.has("ShiftLeft") || e.has("ShiftRight")) && !r;
    const S = this.running ? s.sprint : s.sprint * (r ? 0.4 : 0.61) * (1 - this.crouch * 0.5), P = 1 - Math.exp(-t * (this.grounded ? 17 : this.lockout > 0 ? 1.5 : 5));
    if (this.sliding || this.rolling) {
      const o = Math.exp(-t * (this.rolling ? 2.45 : 1.55));
      this.vx *= o, this.vz *= o;
    } else this.vx += (g * S - this.vx) * P, this.vz += (x * S - this.vz) * P;
    const M = Math.sqrt(2 * $ * s.height);
    this.wallGrace = Math.max(0, this.wallGrace - t), this.buffer > 0 && (this.coyote > 0 || this.wallGrace > 0) && (this.wallGrace > 0 && (this.vx = this.nx * 8, this.vz = this.nz * 8, this.lockout = 0.32, this.wallGrace = 0), this.sliding = this.rolling = 0, this.vy = M, this.grounded = this.climbing = !1, this.buffer = this.coyote = 0, this.sound = "jump");
    const I = this.y, H = Math.hypot(this.vx, this.vz);
    let p, B = 0, T = 0;
    for (const o of ["x", "z"]) {
      this[o] += t * (o === "x" ? this.vx : this.vz);
      for (const m of this.terrain.blocks) {
        if (this.y >= m.top - 1e-4 || this.y + n <= m.bottom || !C(this.x, m.x, m.w) || !C(this.z, m.z, m.d)) continue;
        const k = this[o] < m[o] ? -1 : 1;
        this[o] = m[o] + k * ((o === "x" ? m.w : m.d) / 2 + N), o === "x" ? this.vx = 0 : this.vz = 0, m.top > 0 && d > 0 && (o === "x" ? b : u) * k > 0.36 && (p = m, B = o === "x" ? k : 0, T = o === "z" ? k : 0);
      }
    }
    if (p && e.has("Space") && !this.exhausted && !this.lockout && this.climbed < s.reach) {
      if (this.nx = B, this.nz = T, !this.climbing && !this.climbed && this.vy >= 0 && p.top - this.floorAtJump <= 1.85 && p.top - this.y <= 1.85) {
        const m = B ? p.w : p.d, k = m <= 0.8 ? m + 2 * N + 0.15 : Math.min(1.48, m * 0.5 + N);
        if (this.clearLedge(p, k, 0.19)) {
          this.vault = { x: this.x, y: this.y, z: this.z, wall: p, t: 0, travel: k, speed: Math.max(S, H) }, this.sound = "jump", this.quickVault(t);
          return;
        }
      }
      if (this.climbing || (this.sound = "climb"), this.climbing = !0, this.wallGrace = 0.22, this.buffer = 0, p.top - this.y <= 1.26 && this.clearLedge(p)) {
        this.mantle = { x: this.x, y: this.y, z: this.z, wall: p, t: 0 }, this.pullUp(t, s);
        return;
      }
      const o = Math.min(s.reach - this.climbed, s.climb * t);
      this.climbed += o, this.vy = o / t + $ * t, this.peak = this.y;
    } else this.climbing && (this.vy = 0), this.climbing = !1, this.buffer > 0 && (!this.doubleJumped || s.triple && !this.tripleJumped) && !this.grounded && (this.doubleJumped && (this.tripleJumped = !0), this.doubleJumped = !0, this.buffer = 0, this.vy = Math.max(this.vy, M), this.peak = this.y, this.sound = this.tripleJumped ? "triple" : "double");
    this.vy -= $ * t, this.y += this.vy * t, this.peak = Math.max(this.peak, this.y);
    const D = this.grounded;
    this.grounded = !1;
    for (const o of this.terrain.blocks) !C(this.x, o.x, o.w) || !C(this.z, o.z, o.d) || (I >= o.top - 1e-4 && this.y <= o.top && this.vy <= 0 ? (this.y = o.top, this.grounded = !0, this.vy = 0) : I + n <= o.bottom && this.y + n >= o.bottom && this.vy > 0 && (this.y = o.bottom - n, this.vy = 0));
    if (this.grounded) {
      this.doubleJumped = this.tripleJumped = !1, this.wallGrace = 0, this.climbed = 0;
      const o = this.terrain.pads.some((k) => k.y === this.y && Math.abs(this.x - k.x) < 1.65 && Math.abs(this.z - k.z) < 1.65), m = this.peak - this.y;
      !D && m > 0.7 && (this.sound = "land"), o || (this.damage = yt(m, s.safe + (this.boosted ? 8 : 0))), !o && !D && m >= 3.2 && this.rollWindow > 0 && (this.damage = Math.ceil(this.damage * 0.35), this.rolling = 0.48, this.sound = "roll", this.vx -= b * 3.1, this.vz -= u * 3.1), this.rollWindow = 0, this.peak = this.y, this.boosted = o, o && (this.grounded = !1, this.vy = 22.25 + 2 * s.height, this.coyote = 0, this.sound = "boost");
    }
    this.y < -14 && (this.damage = 100), this.climbing || this.running && this.grounded ? (this.stamina = Math.max(0, this.stamina - t * (this.climbing ? 1.85 : 1) / s.endurance), this.recovery = 0.75, this.stamina || (this.exhausted = !0)) : this.recovery || (this.stamina = Math.min(1, this.stamina + t * 0.275), this.stamina > 0.23 && (this.exhausted = !1)), this.grounded && (this.step += Math.hypot(this.vx, this.vz) * t * 1.35), this.tuck = this.climbing;
    const X = this.tuck ? 1 : -1;
    this.holster = Math.min(1, Math.max(0, this.holster + X * t * (s.mass < 2 ? 8.5 : 9.5))), !this.grounded && !this.tuck && r && (this.holster = 0), this.roll += ((this.rolling ? -0.38 * Math.sin(this.rolling / 0.48 * Math.PI) : this.sliding ? -0.11 : this.climbing ? -0.065 : 0) - h * 0.021 - this.roll) * t * 9;
  }
  get stowed() {
    return this.tuck || this.holster > 0;
  }
}
function wt({ pieces: i, bounds: t }) {
  const e = [{ x: 0, z: 0, w: 2 * t.x + 4, d: 2 * t.z + 4, bottom: -2, top: 0 }, ...i];
  for (const s of i) s.kind === "rail" && e.push(...tt(s));
  return e;
}
class ie {
  court;
  body;
  swimming = !1;
  constructor(t, e = wt(t)) {
    this.court = t, this.body = new bt({ blocks: e, pads: t.pads }, et(t.pieces)), this.visit(0);
  }
  visit(t) {
    const { spawn: e, halfWidth: s } = this.court, r = t === 1 ? -s - 1 : t === 2 ? s + 1 : 0;
    Object.assign(this.body, { x: r, y: 0, z: r ? 0 : e, yaw: Math.sign(r) * Math.PI / 2, pitch: 0.075 });
  }
  update(t, e, s, r = !1) {
    const { bounds: a } = this.court;
    this.body.update(t, e, s, r), this.body.x = Math.min(a.x, Math.max(-a.x, this.body.x)), this.body.z = Math.min(a.z, Math.max(-a.z, this.body.z));
  }
}
function se(i) {
  return () => (i = Math.imul(i, 1664525) + 1013904223 >>> 0) / 4294967296;
}
function ae(i, t) {
  const e = document.createElement("canvas");
  e.width = e.height = i, t(e.getContext("2d"));
  const s = new v.CanvasTexture(e);
  return s.colorSpace = v.SRGBColorSpace, s.anisotropy = 4, s;
}
const xt = new v.Vector3(0, 1, 0), V = new v.BoxGeometry(), j = new v.CylinderGeometry(1, 1, 1, 12), Mt = new v.DodecahedronGeometry(1, 0), kt = new v.CylinderGeometry(0.42, 1, 1, 4, 1, !1, Math.PI / 4), zt = new v.MeshLambertMaterial();
class re {
  parts = /* @__PURE__ */ new Map();
  add(t, e, s, r, a, n, d, h, c = 0, b = 0, u = 0) {
    const g = new v.Matrix4().makeRotationFromEuler(new v.Euler(b, c, u, "YXZ"));
    g.scale(new v.Vector3(a, n, d)).setPosition(e, s, r), this.push(t, g, h);
  }
  push(t, e, s) {
    this.parts.has(t) || this.parts.set(t, []), this.parts.get(t).push({ matrix: e, color: new v.Color(s) });
  }
  box(t, e, s, r, a, n, d, h = 0, c = 0, b = 0) {
    this.add(V, t, e, s, r, a, n, d, h, c, b);
  }
  cylinder(t, e, s, r, a, n) {
    this.add(j, t, e, s, r, a, r, n);
  }
  stone(t, e, s, r, a, n, d, h = 0) {
    this.add(Mt, t, e, s, r, a, n, d, h, 0.13, 0.17);
  }
  hip(t, e, s, r, a, n, d, h = 0) {
    this.add(kt, t, e, s, r / Math.SQRT2, a, n / Math.SQRT2, d, h);
  }
  rod(t, e, s, r, a = 1) {
    const n = e.clone().sub(t), d = new v.Quaternion().setFromUnitVectors(xt, n.clone().normalize());
    this.push(a === 1 ? j : V, new v.Matrix4().compose(t.clone().lerp(e, 0.5), d, new v.Vector3(s, n.length(), s * a)), r);
  }
  build(t, e = zt, s = !0) {
    for (const [r, a] of this.parts) {
      const n = new v.InstancedMesh(r, e, a.length);
      a.forEach(({ matrix: d, color: h }, c) => {
        n.setMatrixAt(c, d), n.setColorAt(c, h);
      }), n.castShadow = s, n.receiveShadow = !0, t.add(n);
    }
    this.parts.clear();
  }
}
class ne {
  count = 0;
  until = 0;
  add(t) {
    this.count = t < this.until ? this.count + 1 : 1, this.until = t + 5;
  }
  label(t, e) {
    return t < this.until ? e + " combo " + this.count + "×" : "";
  }
}
function St(i, t, e, s) {
  return !Number.isInteger(e) || !Number.isInteger(s) || e < 1 || e > t || s < 0 || s > e ? 0 : i * (e + s);
}
const Z = 10, Ct = 5e3, At = 2e3, q = /^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$/, R = [{ x: -14, z: 23, y: 2.5 }, { x: 20, z: -19, y: 5 }, { x: 15, z: 24, y: 3.1 }, { x: -20, z: -18, y: 4 }].map((i) => ({ ...i, yaw: Math.atan2(i.x, i.z), peak: i.y })), Ht = (i) => "Runner 0" + (i + 1);
function Pt(i) {
  return [...i].sort((t, e) => e.kills - t.kills || t.deaths - e.deaths || t.slot - e.slot);
}
function Bt(i) {
  return i && typeof i.id == "string" && q.test(i.id) && (i.attacker === "" || typeof i.attacker == "string" && q.test(i.attacker)) && [i.slot, i.life, i.kills, i.deaths, i.hp].every((t) => Number.isSafeInteger(t) && t >= 0) && i.slot < R.length && i.kills <= Z && i.hp <= 100 && typeof i.shield == "boolean";
}
class oe {
  players = [];
  poses = /* @__PURE__ */ new Map();
  sequence = /* @__PURE__ */ new Map();
  revision = 0;
  timers = /* @__PURE__ */ new Map();
  get winner() {
    return this.players.find((t) => t.kills === Z);
  }
  player(t) {
    return this.players.find((e) => e.id === t);
  }
  board() {
    return { revision: ++this.revision, players: this.players.map((t) => ({ ...t })) };
  }
  accept(t, e, s) {
    if (this.winner || !t || !Number.isSafeInteger(t.revision) || t.revision <= this.revision) return !1;
    const r = t.players;
    if (!Array.isArray(r) || !r.length || r.length > R.length || !r.every(Bt) || r[0].id !== e || r[0].slot !== 0 || !r.some((a) => a.id === s) || new Set(r.map((a) => a.id)).size !== r.length || new Set(r.map((a) => a.slot)).size !== r.length) return !1;
    this.revision = t.revision;
    for (const a of this.players) r.some((n) => n.id === a.id) || this.drop(a.id);
    return this.players = r, !0;
  }
  join(t) {
    if (this.player(t)) return !0;
    const e = R.findIndex((s, r) => !this.players.some((a) => a.slot === r));
    return e < 0 || this.winner ? !1 : (this.players.push({ id: t, slot: e, life: 0, hp: 0, kills: 0, deaths: 0, shield: !1, attacker: "" }), this.timers.set(t, { shield: 0, revive: 0, regen: 0, shot: 0 }), !0);
  }
  drop(t) {
    this.players = this.players.filter((e) => e.id !== t), this.timers.delete(t), this.poses.delete(t), this.sequence.delete(t);
  }
  advance(t) {
    for (const e of this.players) {
      const s = this.timers.get(e.id);
      if (!(!s || !e.hp || this.winner) && (t >= s.shield && (e.shield = !1), e.hp < 100 && t > s.regen)) {
        const r = Math.floor((t - s.regen) * 0.013);
        e.hp = Math.min(100, e.hp + r), s.regen += r / 0.013;
      }
    }
  }
  damage(t, e, s, r) {
    if (!e || !t.hp || this.winner || r && t.shield) return;
    const a = this.timers.get(t.id);
    a.regen = s + 5e3, t.hp = Math.max(0, t.hp - e), t.attacker = r?.id ?? "", t.hp || (t.deaths++, t.shield = !1, a.revive = s + Ct, r && r.kills++);
  }
  update(t, e, s) {
    const r = this.player(t), { state: a, seq: n, strikes: d, fall: h = 0 } = e;
    if (!r || this.winner || !Number.isSafeInteger(n) || n <= (this.sequence.get(t) ?? 0) || !Number.isSafeInteger(a.shot) || a.shot < 0 || !Number.isSafeInteger(a.life) || a.life < Math.max(1, r.life) || a.life > r.life + 1) return !1;
    this.sequence.set(t, n);
    const c = this.timers.get(t);
    if (!c) return this.poses.set(t, a), !1;
    if (a.shot < c.shot) return !1;
    const b = a.life === r.life + 1;
    if (b) {
      if (r.hp || s < c.revive) return !1;
      r.life > 0 && (c.shot = a.shot), r.life++, r.hp = 100, r.attacker = "", r.shield = !0, c.shield = s + At;
    }
    const u = this.poses.get(t);
    if (!r.hp || !b && u && u.kit.gun !== a.kit.gun) return !1;
    if (this.poses.set(t, a), this.advance(s), Number.isSafeInteger(h) && h > 0 && this.damage(r, Math.min(100, h), s), !r.hp) return !0;
    const g = c.shot;
    c.shot = a.shot, a.shot > g && (r.shield = !1);
    let x = b;
    if (Array.isArray(d) && d.length <= 16) {
      const S = K[a.kit.gun];
      let P = g;
      for (const M of d) {
        if (!M || !Number.isSafeInteger(M.shot) || M.shot <= P || M.shot > a.shot || !Array.isArray(M.targets) || M.targets.length > 3) continue;
        P = M.shot;
        let I = S.pellets ?? 1;
        for (const H of M.targets) {
          const p = H && this.player(H.id);
          if (!p || p === r || H.life !== p.life || !p.hp) continue;
          const B = St(S.damage, I, H.hits, H.heads);
          B && (I -= H.hits, this.damage(p, B, s, r), p.hp || (x = !0));
        }
      }
    }
    return x;
  }
}
const It = "0.4.0", $t = { version: It }, Nt = { lobby: '<path d="M3 10 12 3l9 7v11h-7v-7h-4v7H3z"/>', loadout: '<path d="M3 8h18v12H3zM8 8V5h8v3M3 13h18M10 12v3h4v-3"/>', audio: '<path d="M3 9h4l5-4v14l-5-4H3zM16 8a6 6 0 0 1 0 8m3-11a10 10 0 0 1 0 14"/>', mute: '<path d="M3 9h4l5-4v14l-5-4H3zM16 10l5 5m0-5-5 5"/>', settings: '<circle cx="12" cy="12" r="3.2"/><path d="M10 2h4l.7 2.4 2 .9 2.4-1.1 2.4 3.6-1.7 1.9v4.6l1.7 1.9-2.4 3.6-2.4-1.1-2 .9L14 22h-4l-.7-2.4-2-.9-2.4 1.1-2.4-3.6 1.7-1.9V9.7L2.5 7.8l2.4-3.6 2.4 1.1 2-.9z"/>', full: '<path d="M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6"/>', challenge: '<path d="M2 19h5v-5h5V9h5V4h5M3 11l7-7m-6 0h6v6"/>', map: '<path d="M2 5l7-3 6 3 7-3v17l-7 3-6-3-7 3zM9 2v17M15 5v17"/>', practice: '<circle cx="12" cy="12" r="8"/><path d="M12 1v6m0 10v6M1 12h6m10 0h6"/><circle fill="currentColor" cx="12" cy="12" r="1"/>', users: '<circle cx="9" cy="8" r="3.6"/><path d="M2 20v-1.2C2 15.7 5 14 9 14s7 1.7 7 4.8V20M15 4.8a3.5 3.5 0 0 1 0 6.4m2 3c3 .5 5 2 5 5.5"/>', code: '<path d="m10 3-4 18M18 3l-4 18M3 9h18M2 15h18"/>', arrow: '<path d="m9 6 6 6-6 6"/>', double: '<path d="m4 5 6 7-6 7m9-14 6 7-6 7" stroke-width="2.8"/>', close: '<path d="M5 5l14 14m0-14L5 19"/>', keys: '<rect x="1.5" y="5" width="21" height="14" rx="1"/><path d="M5 9h.5m2.8 0h.5m2.8 0h.5m2.8 0h.5m2.8 0h.5M5 12h.5m2.8 0h.5m2.8 0h.5m2.8 0h.5m2.8 0h.5M8 15h8"/>', tune: '<path d="M3 7h3m5 0h10M3 17h10m5 0h3"/><circle cx="8.5" cy="7" r="2.5"/><circle cx="15.5" cy="17" r="2.5"/>', lock: '<rect x="5" y="10" width="14" height="11" rx="1"/><path d="M8 10V7a4 4 0 0 1 8 0v3m-4 4v3"/>', plus: '<path d="M12 4v16M4 12h16"/>', bolt: '<path fill="currentColor" stroke="none" d="M14 1 3 14h7l-1 9 12-14h-8z"/>', edit: '<path d="M4 20l5-1L21 7l-4-4L5 15zM14 6l4 4"/>' };
function w(i) {
  return '<svg class="icon" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round" stroke-linecap="round">' + Nt[i] + "</svg>";
}
function y(i, t, e = "", s = "") {
  return `<button data-action="${i}" class="${e}" ${s ? 'title="' + s + '" aria-label="' + s + '"' : ""}>${t}</button>`;
}
function he(i, t) {
  return `<div class="scores"><div><span>Skyline</span><span>Elims</span><span>Deaths</span></div>${Pt(i).map((e) => `<div class="${e.id === t ? "local" : ""}"><span>${Ht(e.slot)}${e.id === t ? " · You" : ""}</span><span>${e.life ? e.kills : "–"}</span><span>${e.life ? e.deaths : "–"}</span></div>`).join("")}</div>`;
}
const le = [["Move", "W A S D"], ["Look", "Mouse"], ["Lock cursor", "Left Alt"], ["Open / close map", "M"], ["Crouch", "Hold Ctrl"], ["Slide", "Sprint + Ctrl"], ["Landing roll", "Ctrl before landing"], ["Sprint", "Shift"], ["Jump", "Space"], ["Double jump", "Space in midair"], ["Quick vault", "W + Space at low wall"], ["Climb wall", "W + hold Space"], ["Jump off wall", "Tap Space again"], ["Fire", "Left click"], ["Aim", "Right click"], ["Reload", "R"], ["Solo loadout", "B / 1–9, 0"], ["Practice bot fire", "F"], ["Start / checkpoint", "T"], ["Menu", "Esc"]], de = `
<div id="home">
  <div id="art"><img id="poster" alt="" fetchpriority="high"></div>
  <div id="shade"></div>
  <div class="sparks" aria-hidden="true">${Array.from({ length: 28 }, (i, t) => `<i style="left:${t * 59 % 101}%;bottom:${t * 41 % 88}%;animation-delay:-${t * 71 % 85 / 10}s;animation-duration:${4 + t * 17 % 47 / 10}s"></i>`).join("")}</div>
  <header>
    ${y("lobby", '<img src="/mark.svg" alt="PF">', "logo", "Parkour and Fight")}
    <nav>${y("lobby", "Lobby", "navItem current")}${y("loadout", "Loadout", "navItem")}${y("pass", "Battle Pass", "navItem")}${y("shop", 'Shop <span id="coins"></span>', "navItem")}</nav>
    <div class="tools">
      ${y("audio", w("audio"), "tool", "Toggle sound")}
      ${y("full", w("full"), "tool", "Fullscreen")}
      ${y("settings", w("settings"), "tool", "Settings")}
    </div>
    ${y("profile", '<i class="avatar"></i><div><strong id="name"></strong><small id="level"></small></div>', "profile", "Runner profile")}
  </header>
  <main>
    <h1 aria-label="Parkour & Fight"><span>Parkour</span><span>&amp; Fight</span></h1>
    <div class="modes">
      ${y("practice", w("practice") + "Practice" + w("double"), "mode primary")}
      ${y("challenge", w("challenge") + "Parkour Challenge" + w("arrow"), "mode challengeMode")}
      ${y("grounds", w("map") + "Parkour Maps" + w("arrow"), "mode groundsMode")}
      ${y("room", w("users") + "Multiplayer <small>2–4</small>" + w("arrow"), "mode")}
    </div>
  </main>
  <footer>
    ${y("controls", w("keys") + "Controls", "controls")}
    <span>ALPHA &nbsp; v${$t.version}</span>
  </footer>
  ${y("loadout", '<div><small>Equipped</small><b id="equipped"></b><span id="kitType"></span></div><img id="gun" alt="">' + w("tune"), "kitCard", "Edit loadout")}
</div>
<section id="game" hidden>
  <div id="hit"></div>
  <div id="scope"></div>
  <svg id="reticle" viewBox="-200 -200 400 400" aria-label="Sniper reticle" role="img">
    <g fill="none" stroke="#070b10">
      ${[0, 90, 180, 270].map((i) => `<g transform="rotate(${i})">
        <path stroke-width="1.27" d="M0 4V198"/>
        <path stroke-width="3.6" d="M0 119V199"/>
        <path stroke-width=".92" d="M-3 15H3 M-5 30H5 M-3 45H3 M-6 60H6 M-3 75H3 M-5 90H5 M-3 105H3"/>
      </g>`).join("")}
    </g>
    <circle r="1.9" fill="#ff492b" stroke="#210601" stroke-width=".8"/>
  </svg>
  <div id="cross"><i></i></div><div id="marker"></div>
  <div id="hud">
    <div id="fps" hidden></div>
    <div id="damage" hidden></div><div id="combos"><div id="heads"></div><div id="streak"></div><div id="payout"></div></div>
    <div id="modeHud"><b id="gamemode"></b><small id="task"></small></div>
    <div id="routeGuide" hidden><span id="compass"><svg viewBox="0 0 24 24"><path d="m12 1 10 21-10-5-10 5Z" fill="currentColor"/></svg></span><span id="objective"></span></div>
    <div id="matchHud"><div id="leaderboard" hidden></div><div id="feed" hidden></div></div>
    <div id="scoreHud"><small>Elims / Deaths</small><b id="score"></b></div>
    <div id="hint" hidden></div><div id="move"></div>
    <div id="vitals">
      <strong>${w("plus")}<span id="health"></span></strong>
      <div class="meter"><div id="healthbar"></div></div>
      <div class="meter energy"><div id="stamina"></div></div>
    </div>
    <div id="tutorial"></div>
    <div id="ammoHud"><small id="weaponName"></small><strong id="count"></strong><span id="capacity"></span></div>
  </div>
  <button id="focus" data-action="focus" class="focus" hidden>Click to capture mouse</button>
  <div id="dead" hidden></div>
</section>
<div id="overlay" hidden><section id="panel" role="dialog" aria-modal="true" aria-labelledby="modalName"></section></div>
<div id="toast" hidden></div>
`;
export {
  Jt as $,
  St as A,
  re as B,
  ie as C,
  R as D,
  Ct as E,
  Ht as F,
  rt as G,
  pt as H,
  te as I,
  he as J,
  Z as K,
  oe as L,
  bt as M,
  q as N,
  de as O,
  Xt as P,
  E as Q,
  ee as R,
  Ft as S,
  Qt as T,
  ht as U,
  Yt as V,
  Ut as W,
  lt as X,
  _t as Y,
  Kt as Z,
  nt as _,
  tt as a,
  Rt as a0,
  at as a1,
  Tt as a2,
  Dt as a3,
  Vt as a4,
  w as a5,
  Et as a6,
  Wt as a7,
  le as a8,
  ot as a9,
  y as b,
  Gt as c,
  wt as d,
  et as e,
  vt as f,
  Lt as g,
  ut as h,
  Ot as i,
  Q as j,
  G as k,
  z as l,
  K as m,
  W as n,
  jt as o,
  _ as p,
  U as q,
  se as r,
  Zt as s,
  ae as t,
  dt as u,
  Y as v,
  qt as w,
  gt as x,
  ft as y,
  ne as z
};
