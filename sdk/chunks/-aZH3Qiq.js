import * as b from "three";
const pt = (e) => /^[a-z0-9]+(-[a-z0-9]+)*$/.test(e);
function re(e) {
  const t = [];
  for (const [i, s] of e) !s?.id || !pt(s.id) ? console.error("Skipping map without a valid id:", i) : t.some((a) => a.id === s.id) ? console.error("Skipping duplicate map id " + s.id + ":", i) : t.push(s);
  return t.sort((i, s) => (i.order ?? 100) - (s.order ?? 100) || i.name.localeCompare(s.name, "cs"));
}
function mt(e, t, i, s, a, r) {
  return { kind: e, x: t, z: i, w: s, d: a, top: r, bottom: e === "rail" ? r - 0.075 : 0 };
}
function ne(e, t, i, s, a) {
  return mt("rail", e, t, i || 0.075, s || 0.075, a);
}
function ut(e) {
  return [-1, 1].map((t) => ({ x: e.x + (e.w > e.d ? t * e.w / 2 : 0), z: e.z + (e.d > e.w ? t * e.d / 2 : 0), w: 0.087, d: 0.087, bottom: 0, top: e.top }));
}
function gt(e, t = 0) {
  return e.filter((i) => i.kind === "rail" && i.top >= 2).map((i) => ({ x: i.x, z: i.z, y: t + i.top - 0.038, base: t, horizontal: i.w > i.d, half: Math.max(i.w, i.d) / 2 }));
}
function vt(e, t) {
  if (!(e.sliding || e.rolling || e.vaulting || e.climbing || e.crouch > 0.3)) for (const i of t) {
    if (e.y < i.base - 0.05 || e.y > i.y - 1.66) continue;
    const s = i.horizontal ? e.x - i.x : e.z - i.z, a = i.horizontal ? e.z - i.z : e.x - i.x;
    if (Math.abs(s) > i.half - 0.43 || Math.abs(a) > 1.05) continue;
    const r = i.horizontal ? Math.cos(e.yaw) : Math.sin(e.yaw), n = Math.sign(Math.abs(a) < 0.16 ? r : a) || 1;
    if (n * r < 0.25 && Math.abs(a) > 0.16) continue;
    const l = i.horizontal ? 0 : n, o = i.horizontal ? n : 0;
    return { x: i.horizontal ? e.x : i.x, z: i.horizontal ? i.z : e.z, y: i.y, base: i.base, nx: l, nz: o, yaw: Math.atan2(l, o) };
  }
}
const O = (e) => e * e * (3 - 2 * e);
class ft {
  anchor;
  start;
  time = 0;
  lift = 0;
  constructor(t, i) {
    this.anchor = i, this.start = { x: t.x, y: t.y, z: t.z, yaw: t.yaw, pitch: t.pitch };
  }
  update(t, i, s) {
    const a = this.anchor, r = this.start;
    this.time = Math.max(0, Math.min(1, this.time + i * (s ? 1.18 : -1.6)));
    const n = O(Math.min(1, this.time / 0.28));
    this.lift = O(Math.max(0, (this.time - 0.28) / 0.72));
    const l = 0.46 - 0.074 * this.lift, o = a.yaw - r.yaw;
    t.yaw = r.yaw + Math.atan2(Math.sin(o), Math.cos(o)) * n, t.pitch = r.pitch + (0.56 - 0.73 * this.lift - r.pitch) * n, t.x = r.x + (a.x + a.nx * l - r.x) * n, t.z = r.z + (a.z + a.nz * l - r.z) * n;
    const p = a.y - 2.04;
    return t.y = t.peak = r.y + (p - r.y) * n + 0.68 * this.lift, this.time > 0;
  }
}
function M(e, t, i, s, a, r) {
  return { name: e, level: t, cloth: i, plate: s, tape: a, visor: r };
}
function _(e) {
  return { discount: e === q ? yt : !e || !V[e] ? 0 : e === 12 || e === 13 ? 15 : 5, jump: [2, 4, 6, 9, 11, 13].includes(e) ? 0.35 : 0, reach: [1, 3, 5, 7, 8, 10, 12].includes(e) ? 2 : 0, triple: e === q };
}
function oe(e) {
  const { discount: t, jump: i, reach: s, triple: a } = _(e);
  return [t && "All weapons " + t + "% lighter", i && "+" + i + " m jump", s && "+" + s + " m wall climb", a && "Triple jump"].filter(Boolean).join(" · ") || "Standard movement";
}
const tt = [M("Rooftop", 1, 2238770, 12371141, 13106706, 16766260), M("Icebreaker", 2, 1916240, 14742527, 5172735, 5619711), M("Furnace", 3, 3415588, 9517101, 16737827, 16751399), M("Ronin", 4, 2301736, 3946813, 16724827, 16718149), M("Outrider", 5, 4801079, 11770999, 16628850, 16757827), M("Koi", 6, 1518389, 15855066, 16733218, 5373907), M("Orchid", 7, 3679819, 7492220, 16749805, 13600767), M("Vesper", 8, 2106417, 3487820, 10267391, 7047167), M("Biosphere", 9, 1653555, 5803891, 8519578, 2752485), M("Quicksilver", 10, 4344147, 13687014, 16121855, 13236735), M("Black Lotus", 12, 2366766, 1447203, 15421676, 16733324), M("Gold Rush", 15, 1645341, 11896648, 16764266, 16756009)], q = tt.length + 2, yt = 40, V = [...tt.map((e) => ({ ...e, price: 0 })), { ...M("Midnight", 1 / 0, 1380900, 2366786, 5886463, 13982207), price: 650 }, { ...M("Solar Warden", 1 / 0, 2953740, 13587755, 16764771, 16736264), price: 1100 }, { ...M("Angel", 1 / 0, 13818081, 16775389, 16761928, 7012351), price: 4500 }];
function he(e, t = 1 / 0, i = []) {
  const s = V[e];
  return Number.isInteger(e) && !!s && (s.level <= t || s.price > 0 && i.includes(e));
}
const bt = ["All skins", "Solar Forge", "Abyss", "Celestial", "Overdrive", "Bloom District", "Polar Front", "Signal Lost", "Wildlands", "Contour", "Kintsugi", "After Hours", "Deep Space", "Foundry", "Voltage", "Marina", "Prism"];
function f(e, t) {
  return t.map(([i, s, a], r) => ({ name: i, paint: s, trim: a, series: e, variant: r, level: 0, price: e <= 3 ? [500, 625, 750, 900, 1200][r] : [125, 250, 375, 650, 1e3][r], weight: [0.8, 0.78, 0.76, 0.73, 0.7][r], triple: r === 4, jump: r === 2 && e % 2 === 1 ? 0.35 : 0, reach: r === 2 && e % 2 === 0 ? 2 : 0 }));
}
const j = [{ name: "No skin", paint: 0, trim: 0, level: 1, price: 0, weight: 1, triple: !1 }, { name: "Afterburn", paint: 15484193, trim: 16760145, level: 2, price: 0, weight: 0.95, triple: !1 }, { name: "Cirrus", jump: 0.25, paint: 12776703, trim: 3771083, level: 3, price: 0, weight: 0.9, triple: !1 }, { name: "Ultraviolet", reach: 2, paint: 9780202, trim: 16736701, level: 4, price: 0, weight: 0.95, triple: !1 }, { name: "Jade Rush", paint: 1021308, trim: 11796435, level: 5, price: 0, weight: 0.85, triple: !1 }, { name: "Solar Flare", paint: 15177766, trim: 16772564, level: 6, price: 0, weight: 0.8, triple: !1 }, { name: "Slipstream", paint: 1277882, trim: 3670015, level: 0, price: 100, weight: 0.88, triple: !1 }, { name: "Seraph", paint: 16381148, trim: 16759076, level: 0, price: 450, weight: 0.95, triple: !0 }, { name: "Heatwave", paint: 16736294, trim: 5773126, level: 0, price: 75, weight: 0.95, triple: !1 }, { name: "Black Ice", paint: 1385280, trim: 8049919, level: 0, price: 75, weight: 0.95, triple: !1 }, { name: "Cherry Static", paint: 13375299, trim: 16757692, level: 0, price: 100, weight: 0.95, triple: !1 }, { name: "Acid Rain", paint: 1580567, trim: 13238030, level: 0, price: 125, weight: 0.95, triple: !1 }, { name: "Porcelain", paint: 16774888, trim: 2312899, level: 0, price: 125, weight: 0.95, triple: !1 }, { name: "Redline", paint: 3673362, trim: 16718123, level: 0, price: 150, weight: 0.9, triple: !1 }, { name: "Vapor Trail", paint: 3687850, trim: 16737246, level: 0, price: 150, weight: 0.88, triple: !1 }, { name: "Honeycomb", paint: 3944495, trim: 16760610, level: 0, price: 150, weight: 0.95, triple: !1 }, { name: "Wild Orchid", paint: 5510753, trim: 16755694, level: 0, price: 175, weight: 0.9, triple: !1 }, { name: "Deep Current", paint: 406091, trim: 1635018, level: 0, price: 175, weight: 0.95, triple: !1 }, { name: "Copperhead", paint: 12020805, trim: 2504510, level: 0, price: 200, weight: 0.85, triple: !1 }, { name: "Phantom Grid", paint: 1448230, trim: 8875007, level: 0, price: 225, weight: 0.84, triple: !1 }, { name: "Moonstone", paint: 12898559, trim: 4416941, level: 0, price: 225, weight: 0.85, triple: !1 }, { name: "Dragon Scale", paint: 11013140, trim: 16758571, level: 0, price: 250, weight: 0.82, triple: !1 }, { name: "Supernova", paint: 4465014, trim: 16741944, level: 0, price: 300, weight: 0.8, triple: !1 }, { name: "Frostbite", paint: 3643327, trim: 15990783, level: 0, price: 75, weight: 0.95, triple: !1 }, { name: "Hotwire", paint: 15010385, trim: 16770850, level: 0, price: 125, weight: 0.94, triple: !1 }, { name: "Eclipse", paint: 1051423, trim: 16733475, level: 0, price: 250, weight: 0.8, triple: !1 }, ...f(1, [["Ember Vein", 3478033, 16738338], ["Lava Bloom", 12129840, 16765515], ["Gilded Ash", 1644827, 16761182], ["Sunstrike", 11814919, 16775334], ["Phoenix Crown", 8196144, 16747028]]), ...f(2, [["Tidal Glass", 743803, 5439477], ["Ghost Ray", 1459011, 11992972], ["Siren Song", 1062802, 16747231], ["Blue Trench", 200483, 3574527], ["Leviathan", 598837, 1505207]]), ...f(3, [["Dark Matter", 1904457, 9661439], ["Aurora", 2641548, 9109166], ["Pulsar", 5506623, 16731307], ["Starfall", 2106188, 16768407], ["Astral Halo", 5588398, 12514559]]), ...f(4, [["Motor Oil", 1448228, 15679562], ["Pit Lane", 1328753, 16757546], ["Apex White", 15132650, 1405916], ["Carbon Rush", 1123111, 11206464], ["Velocity", 10294309, 15919053]]), ...f(5, [["Ume", 5514053, 16301001], ["Midnight Lily", 1056312, 13226495], ["Paper Crane", 15588811, 14170948], ["Hanami", 11809129, 16768202], ["Imperial Rose", 5380404, 16758629]]), ...f(6, [["Permafrost", 3230300, 10405844], ["Whiteout", 14479596, 5859192], ["Cobalt Shelf", 1518662, 5152191], ["Ice Core", 1473740, 10284281], ["Borealis", 3354975, 7536619]]), ...f(7, [["Modem", 4274491, 11206628], ["Data Leak", 2035517, 14629631], ["Packet Storm", 1257025, 10807086], ["Emergency", 5576227, 16008748], ["Zero Day", 1118233, 9565183]]), ...f(8, [["Sandcat", 9988168, 3286301], ["Tiger Eye", 2564401, 14914101], ["Mangrove", 2379067, 11917956], ["Arctic Lynx", 15855583, 5264481], ["Night Prowler", 1512236, 15095799]]), ...f(9, [["Bedrock", 2636095, 15379052], ["Mesa", 7546924, 16683090], ["Oasis", 1594707, 9632723], ["Timberline", 3950899, 14275473], ["Summit", 2634071, 14741247]]), ...f(10, [["Bone China", 14869734, 11701824], ["Lacquer", 7934762, 13940327], ["Jade Vase", 1074531, 16766322], ["Black Pearl", 792098, 15654830], ["Shogun", 2102824, 16758066]]), ...f(11, [["Night Bus", 2174546, 16740686], ["Lemon Soda", 7711272, 15204243], ["Mint Club", 410961, 5827774], ["Pink Noise", 9707138, 16763625], ["Laser Disco", 2824036, 16729794]]), ...f(12, [["Moon Dust", 7502213, 13823994], ["Pluto", 4725043, 15637911], ["Gravity Well", 1908795, 9475839], ["Gas Giant", 5188643, 16750422], ["Event Horizon", 1904943, 14587647]]), ...f(13, [["Weathered Iron", 3159868, 13271387], ["Warning Strip", 2105646, 16565284], ["Pressure", 5449004, 16733e3], ["Hot Rivet", 4413296, 14216443], ["Titanium", 3818065, 12365567]]), ...f(14, [["Spark Gap", 993362, 2540284], ["Ion Beam", 4536222, 14265599], ["Plasma Coil", 6559814, 16745865], ["Surge", 2314832, 14548823], ["Arc Flash", 1126500, 15531775]]), ...f(15, [["Breakwater", 2642530, 9026507], ["Riptide", 1459340, 4842987], ["Pearl Diver", 14608860, 3376798], ["Coral Reef", 4728147, 16746596], ["Sea Dragon", 866873, 16698473]]), ...f(16, [["Graphite", 2369075, 9741231], ["Opaline", 13352161, 2901915], ["Spinel", 7475502, 15747711], ["Blue Diamond", 2380185, 14679039], ["Chroma", 3543101, 2224895]]), { name: "Turbine", paint: 1721938, trim: 11533603, level: 8, price: 0, weight: 0.9, triple: !1, jump: 0.3 }, { name: "Cinder Sky", paint: 4600645, trim: 16749150, level: 9, price: 0, weight: 0.9, triple: !1, reach: 2 }, { name: "Crosswind", paint: 2309531, trim: 10547199, level: 10, price: 0, weight: 0.9, triple: !1, jump: 0.2, reach: 1 }, { name: "Vinewire", paint: 607288, trim: 11403156, level: 12, price: 0, weight: 0.88, triple: !1, jump: 0.3 }, { name: "Glasswing", paint: 7863786, trim: 15634171, level: 13, price: 0, weight: 0.88, triple: !1, reach: 2 }, { name: "Ultramarine", paint: 1384298, trim: 16763481, level: 14, price: 0, weight: 0.88, triple: !1, jump: 0.2, reach: 1 }, { name: "Firecrest", paint: 15350803, trim: 16767875, level: 16, price: 0, weight: 0.86, triple: !1, jump: 0.3 }, { name: "Echolocation", paint: 3286880, trim: 6680319, level: 17, price: 0, weight: 0.86, triple: !1, reach: 2 }, { name: "Ionosphere", paint: 8214011, trim: 12058587, level: 18, price: 0, weight: 0.86, triple: !1, jump: 0.2, reach: 1 }, { name: "Altitude", paint: 1581101, trim: 12840703, level: 20, price: 0, weight: 0.84, triple: !1, jump: 0.3 }, { name: "Neon Crane", paint: 11875670, trim: 16052956, level: 21, price: 0, weight: 0.84, triple: !1, reach: 2 }, { name: "Orbit Breaker", paint: 1595241, trim: 15375672, level: 22, price: 0, weight: 0.84, triple: !1, jump: 0.2, reach: 1 }, { name: "Blizzard", paint: 15265009, trim: 2444529, level: 24, price: 0, weight: 0.82, triple: !1, jump: 0.3 }, { name: "Hardlight", paint: 2117877, trim: 16765226, level: 25, price: 0, weight: 0.82, triple: !1, reach: 2 }, { name: "Canyon Echo", paint: 7741238, trim: 16617334, level: 26, price: 0, weight: 0.82, triple: !1, jump: 0.2, reach: 1 }, { name: "Nightfall", paint: 1645614, trim: 12089855, level: 28, price: 0, weight: 0.8, triple: !1, jump: 0.3 }, { name: "Zenith", paint: 1458772, trim: 15400536, level: 29, price: 0, weight: 0.8, triple: !1, reach: 2 }, { name: "Sky Monarch", paint: 2302782, trim: 16767857, level: 30, price: 0, weight: 0.8, triple: !0, jump: 0.2, reach: 1 }];
function Mt(e) {
  const t = j[e], i = [];
  return t.weight < 1 && i.push(Math.round(100 * (1 - t.weight)) + "% lighter"), t.jump && i.push("+" + t.jump + " m jump"), t.reach && i.push("+" + t.reach + " m wall climb"), t.triple && i.push("Triple jump"), i.join(" · ") || "Cosmetic";
}
function wt(e) {
  return e.filter((t) => t.jump || t.reach).map((t) => " · " + t.name + " +" + (t.jump ? t.jump + " m jump" : t.reach + " m wall climb")).join("");
}
const le = bt.map((e, t) => {
  const i = j.filter((r) => r.price && (!t || r.series === t));
  if (!t) return e + " · " + i.length;
  const s = i.map((r) => Math.round((1 - r.weight) * 100)), a = i.find((r) => r.triple);
  return e + " · " + i.length + " — " + Math.min(...s) + "–" + Math.max(...s) + "% lighter" + wt(i) + (a ? " · " + a.name + " + Triple jump" : "");
}), de = (e) => (e === 7 ? "Angel wings · " : "") + Mt(e), et = [7, 11, 15, 19, 23, 27, 31], it = 200, ce = [...j.flatMap((e, t) => e.level > 1 ? [{ level: e.level, skin: t, coins: 0 }] : []), ...et.map((e) => ({ level: e, skin: 0, coins: it }))].sort((e, t) => e.level - t.level), kt = 5, xt = 50, zt = [100, 150, 200, 225, 250, 275, 300, 350, 400];
function pe(e, t) {
  const i = zt[e] ?? 0, s = t === 0 ? Math.ceil(i / 2) : 0;
  return { base: i, bonus: s, total: i + s };
}
const St = (e) => e * 50;
function me(e, t) {
  const i = { start: Number.isSafeInteger(e.start) && e.start > 0 ? e.start : t, coins: Number.isSafeInteger(e.coins) && e.coins >= 0 ? e.coins : 0, rewarded: Number.isSafeInteger(e.rewarded) && e.rewarded > 0 ? e.rewarded : t, weapons: Array.isArray(e.weapons) ? e.weapons : [], boughtAt: { ...e.boughtAt }, suits: Array.isArray(e.suits) ? e.suits.filter((s) => Number.isInteger(s) && V[s]?.price > 0) : [], armor: e.armor === !0, finishes: Array.isArray(e.finishes) ? e.finishes : [] };
  return st(i, t), i;
}
const Ct = 800, ue = 50;
function ge(e, t) {
  if (t === "armor" ? e.armor : !Number.isInteger(t) || e.suits.includes(t)) return !1;
  const i = t === "armor" ? Ct : V[t]?.price;
  return !i || e.coins < i ? !1 : (e.coins -= i, t === "armor" ? e.armor = !0 : e.suits.push(t), !0);
}
function ve(e, t, i, s = !1) {
  const a = s ? 0 : Math.min(i, t);
  return { hp: Math.max(0, e - (i - a)), armor: t - a, blocked: a };
}
function st(e, t) {
  const i = et.filter((a) => e.rewarded < e.start + a - 1 && e.start + a - 1 <= t).length, s = Math.max(0, t - e.rewarded) * xt + i * it;
  return e.coins += s, e.rewarded = Math.max(e.rewarded, t), s;
}
function fe(e, t) {
  return e.coins += kt, st(e, t);
}
function Ht(e, t) {
  const i = j[t];
  return Number.isInteger(t) && !!i && (i.price ? e.finishes.includes(t) : t === 0 || e.start + i.level - 1 <= e.rewarded);
}
function at(e, t, i) {
  return Number.isInteger(t) && !!i[t] && (i[t] <= e.rewarded || e.weapons.includes(t));
}
function ye(e, t, i) {
  if (!at(e, t, i)) return "Unlocks at level " + i[t];
  if (!e.weapons.includes(t)) return "Unlocked at level " + i[t];
  const s = e.boughtAt[t];
  return Number.isInteger(s) && s > 0 && s < i[t] ? "Unlocked at level " + s + " · Shop" : "Unlocked early · Shop";
}
function be(e, t, i, s) {
  if (!Number.isInteger(i) || (t === "skin" ? !j[i]?.price || Ht(e, i) : !s[i] || at(e, i, s))) return !1;
  const a = t === "skin" ? j[i].price : St(s[i]);
  return e.coins < a ? !1 : (e.coins -= a, t === "skin" ? e.finishes.push(i) : (e.weapons.push(i), e.boughtAt[i] = e.rewarded), !0);
}
const rt = [1, 2, 5, 8], At = ["Mil dot", "Dot", "Halo", "Chevron", "Cross", "Range"], nt = [["Red", "#ff483f"], ["Amber", "#ffb826"], ["Lime", "#b6ff23"], ["Cyan", "#38faff"], ["Pink", "#ff6bd1"], ["White", "#ffffff"]], It = ["Small", "Medium", "Large"], jt = { shape: 0, ink: 0, size: 1 };
function Bt(e) {
  const t = {};
  for (const i of rt) {
    const s = e?.[i];
    s && Number.isInteger(s.shape) && At[s.shape] && Number.isInteger(s.ink) && nt[s.ink] && Number.isInteger(s.size) && It[s.size] && (t[i] = { shape: s.shape, ink: s.ink, size: s.size });
  }
  return t;
}
function Me(e, t) {
  return e.sights?.[e.scope] ?? (e.scope === 1 && !t ? void 0 : jt);
}
const Nt = [0, 90, 180, 270].map((e) => `<g transform="rotate(${e})">
  <path stroke-width="1.3" d="M0 5V198"/><path stroke-width="3.7" d="M0 119V199"/>
  <path d="M-3 15H3 M-5 30H5 M-3 45H3 M-6 60H6 M-3 75H3 M-5 90H5 M-3 105H3"/>
</g>`).join(""), Pt = [`<g stroke="#060a0e">${Nt}</g><path d="M0 6V13M0 -6V-13M6 0H13M-6 0H-13" stroke-width="1.5"/>`, "", '<circle r="17" stroke-width="2"/><path stroke-width="2.4" d="M0 -26V-14M0 14V26M14 0H26M-14 0H-26"/>', '<path d="M-16 17L0 3L16 17L0 9Z" fill="currentColor"/><path stroke-width="2" d="M-30 5H-15M30 5H15M0 18V29"/>', '<path stroke-width="2.4" d="M0 -21V-5M0 5V21M-21 0H-5M5 0H21"/>', '<path stroke-width="1.5" d="M-195 0H-10M10 0H195M0 -32V-7M0 9V144M-45 -4V4M45 -4V4M-90 -6V6M90 -6V6M-6 15H6M-10 30H10M-14 45H14M-18 60H18M-22 75H22"/><path stroke-width="3.6" d="M-197 0H-123M123 0H197M0 120V197"/>'];
function $t(e, t = !1, i = !1) {
  const s = i ? 1 : [0.75, 1, 1.35][e.size] * (t ? 0.72 : 1), a = e.shape === 1 ? i ? 6 : 2.65 : e.shape === 3 ? 1.15 : 1.8, r = nt[e.ink][1];
  return `<g transform="scale(${s})" color="${r}" fill="none" stroke="currentColor" stroke-linejoin="round">
    ${Pt[e.shape]}
    <circle r="${a}" fill="currentColor" stroke="#0c0810" stroke-width=".66"/>
  </g>`;
}
function we(e) {
  return `<svg aria-hidden="true" viewBox="-32 -32 64 64">${$t(e, !1, !0)}</svg>`;
}
const J = [{ name: "Krait P9", type: "Pistol", mass: 1, damage: 38, rpm: 340, ammo: 14, reload: 1.15, kick: 0.55, auto: !1, length: 0.35 }, { name: "Zipline X5", type: "SMG", mass: 2.1, damage: 19, rpm: 900, ammo: 30, reload: 1.55, kick: 0.35, auto: !0, length: 0.55 }, { name: "Redshift AR", type: "Assault rifle", mass: 3.4, damage: 28, rpm: 630, ammo: 30, reload: 1.95, kick: 0.65, auto: !0, length: 0.77 }, { name: "Nightglass", type: "Marksman rifle", mass: 4.5, damage: 82, rpm: 110, ammo: 8, reload: 2.25, kick: 1.75, auto: !1, length: 0.96 }, { name: "Ironclad M6", type: "Heavy LMG", mass: 6, damage: 34, rpm: 720, ammo: 60, reload: 3.1, kick: 0.85, auto: !0, length: 0.88 }, { name: "Deadlight .50", type: "Heavy sniper", mass: 6.9, damage: 100, rpm: 43, ammo: 5, reload: 3.45, kick: 2.45, auto: !1, length: 1.26 }, { name: "Drift C7", type: "Carbine", mass: 2.85, damage: 25, rpm: 845, ammo: 32, reload: 1.73, kick: 0.62, auto: !0, length: 0.68 }, { name: "Blackout BR", type: "Battle rifle", mass: 4.15, damage: 55, rpm: 410, ammo: 20, reload: 2.15, kick: 1.22, auto: !0, length: 0.89 }, { name: "Doorbreaker", type: "Pump shotgun", mass: 3.98, damage: 14, pellets: 9, cone: 0.061, rpm: 73, ammo: 6, reload: 2.55, kick: 1.26, auto: !1, length: 0.935 }, { name: "Street Sweeper", type: "Semi shotgun", mass: 4.92, damage: 12, pellets: 7, cone: 0.073, rpm: 192, ammo: 9, reload: 2.35, kick: 1.37, auto: !1, length: 0.819 }, { name: "Firefly 18", type: "Machine pistol", mass: 1.55, damage: 16, rpm: 1060, ammo: 23, reload: 1.37, kick: 0.42, auto: !0, length: 0.422 }, { name: "Trident K3", type: "Burst rifle", burst: 3, mass: 3.64, damage: 32, rpm: 882, ammo: 27, reload: 2, kick: 0.76, auto: !1, length: 0.825 }, { name: "Skyneedle", type: "Scout rifle", mass: 3.25, damage: 68, rpm: 142, ammo: 10, reload: 1.98, kick: 0.77, auto: !1, length: 0.912 }, { name: "High Noon", type: "Revolver", mass: 1.87, damage: 69, rpm: 168, ammo: 6, reload: 2.16, kick: 0.7, auto: !1, length: 0.497 }, { name: "Whisper SX", type: "Silent SMG", mass: 2.43, damage: 22, rpm: 793, ammo: 34, reload: 1.74, kick: 0.42, auto: !0, length: 0.68 }, { name: "Splitbeat", type: "Burst PDW", burst: 2, mass: 2.64, damage: 34, rpm: 1100, ammo: 28, reload: 1.6, kick: 0.55, auto: !1, length: 0.59 }, { name: "Cyclone GT", type: "Rotary LMG", mass: 6.37, damage: 21, rpm: 1200, ammo: 80, reload: 4.15, kick: 0.92, auto: !0, length: 1.046 }, { name: "Event Horizon", type: "Rail sniper", mass: 5.59, damage: 94, rpm: 67, ammo: 7, reload: 2.86, kick: 1.46, auto: !1, length: 1.167 }, { name: "Twin Fang", type: "Double shotgun", mass: 3.81, damage: 13, pellets: 12, cone: 0.096, rpm: 224, ammo: 2, reload: 1.69, kick: 1.17, auto: !1, length: 0.711 }, { name: "Overvolt", type: "Pulse rifle", mass: 3.09, damage: 28, rpm: 716, ammo: 36, reload: 1.8, kick: 0.63, auto: !0, length: 0.765 }], ke = ["Sidearms", "SMG", "Rifles", "Snipers", "Heavy", "Shotguns"], ot = [0, 1, 2, 3, 4, 3, 2, 2, 5, 5, 0, 2, 3, 0, 1, 1, 4, 3, 5, 2], xe = (e) => ot[e] === 0, ze = (e) => ot[e] === 3, G = [{ name: "Standard", weight: 1, recoil: 1, tint: 6450809 }, { name: "Carbon", weight: 0.7, recoil: 1.28, tint: 3159612 }, { name: "Titanium", weight: 0.88, recoil: 1.08, tint: 9939131 }, { name: "Ceramic", weight: 0.94, recoil: 1.03, tint: 14275518 }, { name: "Alloy", weight: 0.82, recoil: 1.14, tint: 12416593 }, { name: "Polymer", weight: 0.76, recoil: 1.2, tint: 5660740 }];
function ht(e) {
  const t = e.material;
  return t !== void 0 && Number.isInteger(t) && G[t] ? t : e.carbon === !0 ? 1 : 0;
}
function Se(e) {
  const t = G[e];
  return e ? Math.round(100 * (1 - t.weight)) + "% lighter frame · +" + Math.round(100 * (t.recoil - 1)) + "% recoil" : "Standard weight and recoil";
}
const U = [1, 1, 1, 1, 1, 1, 2, 4, 1, 1, 1, 1, 2, 1, 1, 3, 5, 6, 2, 4], Ce = J.map((e, t) => t).sort((e, t) => U[e] - U[t] || e - t), lt = 50;
function He(e, t) {
  t >= lt && (e.laser = !e.laser);
}
const Lt = [{ name: "Stock", level: 1, description: "Standard handling." }, { name: "Grip", level: 2, description: "Reduces recoil by 24%. Adds 0.14 kg." }, { name: "Fast mag", level: 3, description: "Reloads 24% faster. Adds 0.09 kg." }, { name: "Extended", level: 5, description: "Adds 40% capacity. Adds 0.35 kg." }], Ae = (e) => 1 + Math.floor(e / 10), K = (e = 0) => ({ gun: e, carbon: !1, scope: e === 5 || e === 17 ? 5 : e === 12 ? 2 : 1, mod: 0 });
function Ie(e, t, i) {
  const s = { ...K(e), ...t, gun: e };
  (!rt.includes(s.scope) || s.scope === 8 && i < 3) && (s.scope = K(e).scope), s.sights !== void 0 && (s.sights = Bt(s.sights)), s.laser = i >= lt && s.laser === !0;
  const a = s.mod ?? 0;
  return s.mod = Number.isInteger(a) && Lt[a]?.level <= i ? a : 0, s.material !== void 0 && (!Number.isInteger(s.material) || !G[s.material]) && delete s.material, s.carbon = ht(s) === 1, s;
}
const Vt = (e) => e === 8 ? 0.84 : e === 5 ? 0.53 : e === 2 ? 0.21 : 0;
function je(e, t = 0) {
  const i = J[e.gun], s = e.mod ?? 0, a = j[e.skin ?? 0] ?? j[0], r = G[ht(e)], n = i.mass * r.weight * a.weight + Vt(e.scope) + [0, 0.14, 0.09, 0.35][s], l = _(t), o = n * (1 - l.discount / 100);
  return { ...i, triple: a.triple || l.triple, pellets: i.pellets ?? 1, cone: i.cone ?? 0, burst: i.burst ?? 1, mass: o, sprint: 11.2 - 0.8 * o, height: 2.75 - 0.19 * o + l.jump + (a.jump ?? 0), endurance: 10.4 - o, safe: 11.5 - 1.1 * o, climb: 6.9 - 0.45 * o, reach: 5 - 0.35 * o + l.reach + (a.reach ?? 0), kick: (0.245 + 0.203 * (o + i.mass * (1 - r.weight)) + i.kick * 0.112) * r.recoil * (s === 1 ? 0.76 : 1), ammo: s === 3 ? Math.ceil(i.ammo * 1.4) : i.ammo, reload: i.reload * (s === 2 ? 0.76 : 1) };
}
const T = [];
function d(e, t, i, s, a, r = 0) {
  T.push({ x: e, z: t, w: i, d: s, top: a, bottom: r });
}
d(0, 0, 54, 60, 0, -4), d(-6, 13, 5, 5, 1.35), d(-9, 6.5, 6, 6, 3.8), d(-11, -1, 5, 5, 6.8), d(-12, -10, 8, 7, 9.5), d(-5, -17, 6, 6, 12.5), d(4, -18, 8, 6, 14.4), d(12, -10, 6, 7, 10), d(12, -1, 7, 6, 7), d(11, 7, 5, 6, 4), d(8, 14, 5, 5, 1.8), d(0, 3, 7, 5, 2.7), d(0, -6, 5, 6, 5.6), d(-19, 13, 5, 8, 5.5), d(19, 14, 5, 7, 6.5), d(-21, -1, 4, 10, 9), d(21, -2, 4, 10, 10), d(-20, -18, 6, 5, 4), d(20, -19, 7, 6, 5), d(0, -25, 18, 3, 6.5), d(-14, 23, 7, 3, 2.5), d(15, 24, 7, 3, 3.1), d(-16, -1, 6, 2.4, 6.8, 6.25), d(16, -1, 6, 2.4, 7, 6.45), d(-21, 6, 4, 4, 2.4), d(21, 6, 4, 4, 3.3), d(-4, -12, 4, 3, 2), d(6, -11, 3.5, 5, 3.6), d(0, 27, 9, 3, 2), d(-6.5, 18.6, 4.5, 0.48, 1.08), d(9, 19, 4, 0.54, 1.22), d(-17, -11, 0.5, 4.2, 1.17), d(17, -9, 0.5, 4.2, 1.17);
const Gt = [{ x: 0, z: 10, y: 0 }, { x: 5, z: -2, y: 0 }, { x: -16, z: 5, y: 0 }, { x: 16, z: -15, y: 0 }, { x: -10, z: -22, y: 0 }, { x: 0, z: -25, y: 6.5 }, { x: 16, z: 20, y: 0 }], Rt = [{ x: 0, y: 2.7, z: 3, range: 2.5 }, { x: -9, y: 3.8, z: 6.5, range: 2 }, { x: 11, y: 4, z: 7, range: 1.5 }, { x: -11, y: 9.5, z: -10, range: 2.7 }, { x: 4, y: 14.4, z: -18, range: 2.8 }, { x: 20, y: 5, z: -19, range: 2.5 }, { x: -15, y: 0, z: 18, range: 3 }, { x: 15, y: 3.1, z: 24, range: 2.5 }], Dt = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((e) => T[e]);
function Be(e, t) {
  try {
    return JSON.parse(localStorage.getItem("pf." + e) || "null") ?? t;
  } catch {
    return t;
  }
}
function Ne(e, t) {
  try {
    localStorage.setItem("pf." + e, JSON.stringify(t));
  } catch {
  }
}
const Jt = { blocks: T, pads: Gt, bots: Rt, checkpoints: Dt };
function A({ route: e, guards: t, launches: i = [], obstacles: s = [], ...a }) {
  function r([m, g, k, H = 5, B = 5]) {
    return { x: m, z: g, top: k, w: H, d: B, bottom: k - 5.2 };
  }
  const n = e.map(r), l = n.slice(1), o = t.map(([m, g, k, H]) => ({ x: m, y: k, z: g, from: H, range: 1.04 })), p = [...n, ...o.map((m) => r([m.x, m.z, m.y, 3.8, 3.8])), ...s.map(r)], w = i.map((m) => {
    const g = n[m], k = n[m + 1];
    return { x: g.x + Math.sign(k.x - g.x) * 2.4, y: g.top, z: g.z + Math.sign(k.z - g.z) * 2.4 };
  });
  return { ...a, blocks: p, platforms: n, checkpoints: l, pads: w, bots: o, launches: i };
}
const Z = [A({ name: "Neon Run", difficulty: "Easy", accent: "#25e5ed", description: "Wide rooftops, short climbs and a sharp turn across the canal.", route: [[-12, 22, 2, 7, 8], [-12, 13, 2.4, 6, 6], [-12, 5, 3.2, 6, 6], [-12, -3, 3.2, 6, 6], [-12, -10, 5.9, 6, 6], [-12, -18, 6.3, 7, 6], [-3, -18, 6.3, 6, 6], [5, -18, 7.2, 6, 6], [13, -16, 7.2, 6, 7], [13, -7, 8.2, 6, 6], [13, 1, 8.2, 6, 6], [13, 9, 10.6, 6, 6], [13, 18, 11, 7, 7]], guards: [[-4, 3, 4, 0], [-20, -14, 7, 3], [2, -9, 8, 5], [21, 3, 10, 8]] }), A({ name: "Switchback", difficulty: "Medium", accent: "#ff983c", description: "Cross the freight lanes and ride a launch pad to the upper deck.", route: [[-19, 22, 3, 6, 7], [-19, 13, 3, 5, 5], [-19, 5, 4, 5, 5], [-19, -3, 4, 5, 5], [-19, -11, 5, 5, 5], [-19, -19, 7.6, 6, 6], [-10, -19, 7.6, 5, 5], [-2, -19, 8.4, 5, 5], [-2, -10, 8.4, 6, 9], [-2, 2, 16, 6, 7], [-2, 11, 16.3, 5, 5], [-2, 19, 17, 5, 5], [6, 19, 17, 5, 4], [14, 19, 17.5, 5, 5], [14, 11, 20, 5, 5], [14, 2, 20, 6, 7]], launches: [8], guards: [[-11, 10, 4, 0], [-26, -9, 7, 2], [-10, -11, 9, 4], [7, -9, 12, 6], [-11, 5, 17, 8], [6, 11, 19, 10], [22, 4, 21, 12]] }), A({ name: "The Spire", difficulty: "Hard", accent: "#ee63ff", description: "Narrow ledges spiral above the reactor. Two launches lead to the summit.", route: [[-18, 20, 3, 6, 7], [-18, 11, 3.6, 4.6, 4.6], [-18, 3, 4, 4.5, 4.5], [-18, -6, 4, 5, 9], [-18, -18, 11.5, 6, 7], [-9, -18, 12, 5, 4], [-1, -18, 12, 4, 4], [7, -18, 12.7, 4.6, 4.6], [15, -18, 13, 5, 5], [15, -10, 15.7, 4, 5], [15, -2, 15.7, 4, 4], [15, 6, 16.3, 4, 4.5], [15, 14, 16.6, 5, 5], [6, 14, 17, 4.5, 4], [-3, 14, 17, 9, 5], [-15, 14, 24.5, 7, 6], [-15, 5, 25, 4, 4.5], [-8, 2, 27.7, 5, 4.5], [0, 2, 28, 6, 6]], launches: [3, 14], guards: [[-10, 9, 5, 0], [-25, -8, 8, 2], [-9, -10, 13, 4], [7, -26, 14, 6], [23, -7, 17, 8], [6, 5, 18, 10], [-3, 22, 21, 12], [-8, -6, 28, 15]] }), A({ name: "Glass Harbor", difficulty: "Hard", accent: "#38fabb", description: "Climb the harbor cranes and double back along the glass piers.", route: [[-20, 20, 2, 7, 7], [-12, 20, 2.4], [-12, 12, 3], [-20, 12, 3.7], [-20, 4, 6.3], [-12, 4, 6.8], [-12, -5, 7.4, 6, 9], [-12, -17, 14.9, 6, 7], [-4, -17, 15.4], [4, -17, 16], [4, -9, 16.3], [-4, -9, 17], [-4, -1, 19.5], [4, -1, 20], [12, -1, 20.6], [20, -1, 21], [20, 7, 21.6], [12, 7, 22.2], [12, 15, 24.7, 6, 6]], launches: [6], guards: [[-4, 12, 5, 0], [-20, -5, 8, 2], [-4, 5, 8, 4], [-20, -17, 15, 6], [12, -12, 18, 8], [-4, -24, 18, 10], [12, -8, 22, 12], [4, 12, 24, 15]] }), A({ name: "Copper Canyon", difficulty: "Hard", accent: "#ff754a", description: "Ride two updrafts on the canyon rim. Save a jump for the last climb.", route: [[1, 21, 2, 6, 7], [1, 13, 2.5], [-7, 13, 3], [-15, 13, 3.5], [-21, 7, 4], [-21, -1, 6.6], [-21, -10, 7, 5, 9], [-21, -22, 14.5, 6, 7], [-13, -22, 15], [-5, -22, 15.3], [3, -22, 16], [11, -22, 16.4], [19, -22, 17], [19, -13, 17.4, 5, 9], [19, -1, 25, 6, 7], [11, -1, 25.6], [3, -1, 26], [3, -9, 26.5], [-5, -9, 27], [-5, -1, 29.6, 6, 6]], launches: [6, 13], guards: [[-7, 21, 4, 0], [-13, 4, 7, 2], [-13, -11, 11, 4], [-5, -15, 16, 7], [11, -14, 18, 9], [11, -7, 23, 12], [18, 8, 27, 14], [3, 7, 29, 16]] }), A({ name: "Lotus Market", difficulty: "Expert", accent: "#ff589a", description: "Thread a figure eight over the market. Watch for guards on the crossing.", route: [[-21, 20, 2, 7, 7], [-13, 20, 2.6], [-5, 20, 3.1], [-5, 12, 3.6], [-13, 12, 4.2], [-13, 4, 6.7], [-5, 4, 7.2], [1, -2, 7.6], [9, -2, 8.2], [17, -2, 8.6], [17, -10, 9], [17, -18, 11.5], [9, -18, 12.1], [1, -18, 12.6], [1, -10, 13.2, 5, 9], [1, 2, 20.7, 6, 7], [-7, 2, 21.1], [-15, 2, 21.7], [-21, 8, 22.2], [-21, 16, 22.6], [-13, 16, 25.1, 6, 6]], launches: [14], guards: [[-21, 12, 4, 0], [3, 12, 6, 2], [-13, -5, 8, 5], [9, 6, 10, 7], [9, -10, 13, 9], [-7, -16, 15, 11], [-7, 10, 22, 14], [-21, -1, 24, 16]] }), A({ name: "Frost Relay", difficulty: "Expert", accent: "#90d5ff", description: "Leap between the cooling fins. Chain the launches to escape the lower decks.", route: [[20, 22, 2, 7, 7], [20, 13, 2.5, 4.6, 4.6], [20, 5, 3], [12, 5, 3.7], [12, 13, 4.1], [4, 13, 6.7], [4, 4, 7, 5, 9], [4, -8, 14.5, 6, 7], [12, -8, 15], [20, -8, 15.6], [20, -16, 16], [12, -16, 16.5], [4, -16, 17], [-5, -16, 17.5, 9, 5], [-17, -16, 25, 7, 6], [-17, -8, 25.6], [-9, -8, 26], [-9, 0, 26.6], [-17, 0, 27], [-17, 8, 27.7], [-9, 8, 28.2], [-9, 16, 30.7, 6, 6]], launches: [6, 13], guards: [[12, 21, 4, 0], [12, -2, 6, 2], [-4, 8, 8, 4], [12, -23, 18, 8], [-4, -23, 20, 11], [-24, -8, 26, 14], [-2, 0, 28, 16], [-18, 16, 31, 18]] }), A({ name: "Helix Station", difficulty: "Expert", accent: "#b490ff", description: "Double helix around a signal mast. Cross your old route one storey up.", route: [[-16, 22, 3, 7, 7], [-16, 14, 3.6], [-8, 14, 4.2], [0, 14, 4.7], [8, 14, 5.3], [16, 14, 6], [16, 5, 6.5, 5, 9], [16, -7, 14, 6, 7], [16, -15, 14.6], [8, -15, 15.1], [0, -15, 15.6], [-8, -15, 16.2], [-16, -15, 16.8], [-16, -6, 17.4, 5, 9], [-16, 6, 24.9, 6, 7], [-16, 14, 25.5], [-8, 14, 26.1], [-8, 6, 26.6], [0, 6, 27.1], [8, 6, 27.6], [8, -2, 28.2], [0, -2, 28.8], [-8, -2, 31.4, 6, 6]], launches: [6, 13], obstacles: [[0, -7, 33, 2.4, 2.4]], guards: [[-8, 22, 5, 0], [8, 22, 7, 3], [23, -7, 15, 6], [8, -7, 17, 8], [-8, -23, 18, 11], [-23, 6, 26, 13], [0, 15, 28, 16], [8, -9, 30, 19]] }), A({ name: "Sunrise Terminal", difficulty: "Master", accent: "#ffcc54", description: "Three launch pads and a final hairpin high above the eastern grid.", route: [[-22, 21, 1, 7, 7], [-14, 21, 1.4], [-6, 21, 1.9], [-6, 13, 2.5], [-14, 13, 3.1], [-22, 13, 3.6], [-22, 4, 4, 5, 9], [-22, -8, 11.5, 6, 7], [-22, -16, 12], [-14, -16, 12.6], [-14, -8, 13.2], [-6, -8, 13.8], [-6, -16, 14.3], [3, -16, 14.9, 9, 5], [15, -16, 22.4, 7, 6], [15, -8, 23], [7, -8, 23.5], [7, 0, 24], [15, 0, 24.6], [15, 9, 25, 5, 9], [15, 21, 32.5, 6, 7], [7, 21, 32.8], [7, 13, 33.2], [-1, 13, 33.6], [-1, 5, 34.1], [-9, 5, 36.6, 6, 6]], launches: [6, 13, 19], guards: [[2, 21, 4, 0], [-14, 4, 5, 3], [-14, -23, 14, 7], [1, -7, 16, 10], [23, -9, 24, 13], [23, 8, 26, 16], [0, 21, 34, 19], [-9, 13, 36, 21]] })];
function Pe(e, t) {
  return !!Z[t] && Z.slice(0, t).every((i, s) => Number.isFinite(e[s]) && e[s] > 0);
}
function $e(e) {
  const t = Math.round(e * 100);
  return Math.floor(t / 6e3) + ":" + String(Math.floor(t / 100) % 60).padStart(2, "0") + "." + String(t % 100).padStart(2, "0");
}
const Tt = (e, t) => Math.atan2(e.x - t.x, e.z - t.z);
class Le {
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
    return { x: t.x, z: t.z, y: t.top, peak: t.top, yaw: this.done ? 0 : Tt(t, this.target), pitch: -0.12 };
  }
  get cue() {
    return this.done ? "Finish" : this.course.launches.includes(this.step) ? "Launch pad" : this.target.top - this.last.top >= 2 ? "Climb · Hold W + Space" : this.step === this.course.checkpoints.length - 1 ? "Finish" : "Jump";
  }
  advance(t) {
    if (this.done || !t.grounded && t.sound !== "boost") return !1;
    const i = this.target;
    return t.y !== i.top || Math.abs(t.x - i.x) > i.w / 2 + 0.32 || Math.abs(t.z - i.z) > i.d / 2 + 0.32 ? !1 : (this.step++, !0);
  }
  canFire(t) {
    const i = this.course.bots[t];
    return this.started && i && this.step >= i.from && this.step < i.from + 5;
  }
}
const L = 0.32, R = 1.8, $ = 23, Ft = 1.58, x = (e, t, i) => Math.abs(e - t) < i * 0.5 + L - 1e-6, Wt = (e, t) => Math.max(0, Math.ceil((e - t) * 14));
class Et {
  terrain;
  bars;
  bar;
  releasedBar = !1;
  get nearbyBar() {
    return vt(this, this.bars);
  }
  constructor(t = Jt, i = []) {
    this.bars = i, this.terrain = t;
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
    return Ft - this.crouch * 0.6;
  }
  posture(t, i, s) {
    const a = i.has("ControlLeft") || i.has("ControlRight") || i.has("KeyC"), r = a && !this.controlHeld;
    if (this.controlHeld = a, this.rollWindow = Math.max(0, this.rollWindow - t), this.sliding = Math.max(0, this.sliding - t), this.rolling = Math.max(0, this.rolling - t), this.slideCooldown = Math.max(0, this.slideCooldown - t), r && !this.grounded && this.vy < 0 && !this.climbing && (this.rollWindow = 0.35), r && this.running && this.grounded && !this.slideCooldown && !this.rolling && this.stamina > 0.1) {
      this.sliding = 0.62, this.slideCooldown = 1.05, this.sound = "slide";
      const o = Math.hypot(this.vx, this.vz), p = 1.16 * s.sprint / Math.max(0.5, o);
      this.vx *= p, this.vz *= p, this.stamina -= 0.09, this.recovery = 0.7;
    }
    const n = this.crouch > 0 && this.terrain.blocks.some((o) => o.bottom > this.y && o.bottom < this.y + R && x(this.x, o.x, o.w) && x(this.z, o.z, o.d)), l = !!this.rolling || !!this.sliding || n || a && this.grounded;
    this.crouch += ((l ? 1 : 0) - this.crouch) * (1 - Math.exp(-t * 17)), this.crouch < 2e-3 && (this.crouch = 0), n && (this.crouch = Math.max(this.crouch, 0.99));
  }
  exhausted = !1;
  peak = 0;
  boosted = !1;
  tuck = !1;
  manualStow = !1;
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
  clearLedge(t, i = 0.86, s = 0.08) {
    const a = this.x - this.nx * i, r = this.z - this.nz * i;
    return !this.terrain.blocks.some((n) => n !== t && n.top > t.top && n.bottom < t.top + R + s && x((this.x + a) * 0.5, n.x, n.w + Math.abs(a - this.x)) && x((this.z + r) * 0.5, n.z, n.d + Math.abs(r - this.z)));
  }
  quickVault(t) {
    const i = this.vault, s = 0.208 + (i.wall.top - i.y) * 0.035;
    i.t = Math.min(1, i.t + t / s);
    const a = Math.min(1, i.t / 0.56), r = Math.max(0, (i.t - 0.5) * 2), n = i.travel * r * r * (2 - r);
    this.x = i.x - this.nx * n, this.z = i.z - this.nz * n, this.y = i.y + (i.wall.top - i.y) * (a * a * (3 - 2 * a)) + 0.18 * Math.sin(i.t * Math.PI), this.vx = -this.nx * i.speed, this.vz = -this.nz * i.speed, this.vy = 0, this.peak = Math.max(this.peak, this.y), this.grounded = this.climbing = this.tuck = !1, this.holster = this.manualStow ? 1 : 0, this.buffer = this.wallGrace = this.coyote = 0, i.t === 1 && (this.y = i.wall.top, this.grounded = x(this.x, i.wall.x, i.wall.w) && x(this.z, i.wall.z, i.wall.d), this.vault = void 0, this.grounded && (this.doubleJumped = this.tripleJumped = !1, this.sound = "land"));
  }
  pullUp(t, i) {
    const s = this.mantle;
    s.t = Math.min(1, s.t + t / (0.33 + 0.014 * i.mass));
    const a = Math.min(1, s.t / 0.68), r = Math.max(0, (s.t - 0.59) / 0.41);
    this.y = s.y + (s.wall.top - s.y) * (1 - (1 - a) ** 2) + Math.sin(Math.PI * s.t) * 0.07, this.x = s.x - this.nx * 0.86 * r * r * (3 - 2 * r), this.z = s.z - this.nz * 0.86 * r * r * (3 - 2 * r), this.vx = this.vy = this.vz = 0, this.running = this.grounded = !1, this.climbing = this.tuck = !0, this.holster = Math.min(1, this.holster + t * 10), this.buffer = this.coyote = 0, this.peak = this.y, s.t === 1 && (this.y = this.peak = s.wall.top, this.climbing = this.boosted = this.doubleJumped = this.tripleJumped = !1, this.climbed = this.wallGrace = 0, this.mantle = void 0, this.grounded = !0, this.sound = "land");
  }
  update(t, i, s, a = !1) {
    this.damage = 0, this.sound = "";
    const r = i.has("KeyE");
    if (r || (this.releasedBar = !1), r && !this.releasedBar && !this.bar) {
      const h = this.nearbyBar;
      h && (this.bar = new ft(this, h), this.sound = "climb", this.buffer = this.wallGrace = this.coyote = this.climbed = this.crouch = this.roll = 0, this.boosted = this.doubleJumped = this.tripleJumped = !1);
    }
    if (this.bar) {
      if (this.grounded = this.running = !1, this.tuck = !0, this.holster = Math.min(1, this.holster + t * 10), this.vx = this.vy = this.vz = 0, this.buffer > 0) {
        const { nx: h, nz: c } = this.bar.anchor;
        this.vx = h * 4, this.vz = c * 4, this.vy = Math.sqrt(2 * $ * s.height), this.buffer = 0, this.lockout = 0.22, this.releasedBar = !0, this.sound = "jump";
      } else if (this.bar.update(this, t, r)) return;
      this.bar = void 0, this.tuck = !1;
    }
    this.posture(t, i, s);
    const n = R - this.crouch * 0.6;
    if (this.grounded && (this.floorAtJump = this.y), this.vault) {
      this.quickVault(t);
      return;
    }
    if (this.mantle) {
      this.pullUp(t, s);
      return;
    }
    this.buffer = Math.max(0, this.buffer - t), this.coyote = this.grounded ? 0.1 : Math.max(0, this.coyote - t), this.lockout = Math.max(0, this.lockout - t), this.recovery = Math.max(0, this.recovery - t);
    const l = Number(i.has("KeyW")) - Number(i.has("KeyS")), o = Number(i.has("KeyD")) - Number(i.has("KeyA")), p = Math.hypot(l, o) || 1, w = Math.sin(this.yaw), m = Math.cos(this.yaw), g = (o * m - l * w) / p, k = (-o * w - l * m) / p;
    this.running = this.crouch < 0.1 && !this.sliding && !this.rolling && !!(l || o) && !this.exhausted && (i.has("ShiftLeft") || i.has("ShiftRight")) && !a;
    const H = this.running ? s.sprint : s.sprint * (a ? 0.4 : 0.61) * (1 - this.crouch * 0.5), B = 1 - Math.exp(-t * (this.grounded ? 17 : this.lockout > 0 ? 1.5 : 5));
    if (this.sliding || this.rolling) {
      const h = Math.exp(-t * (this.rolling ? 2.45 : 1.55));
      this.vx *= h, this.vz *= h;
    } else this.vx += (g * H - this.vx) * B, this.vz += (k * H - this.vz) * B;
    const z = Math.sqrt(2 * $ * s.height);
    this.wallGrace = Math.max(0, this.wallGrace - t), this.buffer > 0 && (this.coyote > 0 || this.wallGrace > 0) && (this.wallGrace > 0 && (this.vx = this.nx ? this.nx * 8 : this.vx * 0.74, this.vz = this.nz ? this.nz * 8 : this.vz * 0.74, this.lockout = 0.32, this.wallGrace = 0), this.sliding = this.rolling = 0, this.vy = z, this.grounded = this.climbing = !1, this.buffer = this.coyote = 0, this.sound = "jump");
    let N = this.y;
    const I = Math.hypot(this.vx, this.vz);
    let u, P = 0, F = 0;
    for (const h of ["x", "z"]) {
      this[h] += t * (h === "x" ? this.vx : this.vz);
      for (const c of this.terrain.blocks) {
        if (this.y >= c.top - 1e-4 || this.y + n <= c.bottom || !x(this.x, c.x, c.w) || !x(this.z, c.z, c.d)) continue;
        if (c.stair && this.grounded && c.top - N <= 0.501 && !this.terrain.blocks.some((C) => C !== c && C.top > c.top && C.bottom < c.top + n && x(this.x, C.x, C.w) && x(this.z, C.z, C.d))) {
          this.y = N = c.top;
          continue;
        }
        const S = this[h] < c[h] ? -1 : 1;
        this[h] = c[h] + S * ((h === "x" ? c.w : c.d) / 2 + L), h === "x" ? this.vx = 0 : this.vz = 0, c.top > 0 && l > 0 && (h === "x" ? w : m) * S > 0.36 && (u = c, P = h === "x" ? S : 0, F = h === "z" ? S : 0);
      }
    }
    if (u && i.has("Space") && !this.exhausted && !this.lockout && this.climbed < s.reach) {
      if (this.nx = P, this.nz = F, !this.climbing && !this.climbed && this.vy >= 0 && u.top - this.floorAtJump <= 1.85 && u.top - this.y <= 1.85) {
        const C = P ? u.w : u.d, E = C <= 0.8 ? C + 2 * L + 0.15 : Math.min(1.48, C * 0.5 + L);
        if (this.clearLedge(u, E, 0.19)) {
          this.vault = { x: this.x, y: this.y, z: this.z, wall: u, t: 0, travel: E, speed: Math.max(H, I) }, this.sound = "jump", this.quickVault(t);
          return;
        }
      }
      if (this.climbing || (this.sound = "climb"), this.climbing = !0, this.wallGrace = 0.22, this.buffer = 0, u.top - this.y <= 1.26 && this.clearLedge(u)) {
        this.mantle = { x: this.x, y: this.y, z: this.z, wall: u, t: 0 }, this.pullUp(t, s);
        return;
      }
      const h = 1 + 0.21 * Math.sin(this.climbed * 2 * Math.PI / 0.72), c = 0.82 + 0.18 * Math.min(1, this.stamina * 3), S = Math.min(s.reach - this.climbed, s.climb * h * c * t);
      this.climbed += S, this.vy = S / t + $ * t, this.peak = this.y;
    } else this.climbing && (this.vy = 0), this.climbing = !1, this.buffer > 0 && (!this.doubleJumped || s.triple && !this.tripleJumped) && !this.grounded && (this.doubleJumped && (this.tripleJumped = !0), this.doubleJumped = !0, this.buffer = 0, this.vy = Math.max(this.vy, z), this.peak = this.y, this.sound = this.tripleJumped ? "triple" : "double");
    this.vy -= $ * t, this.y += this.vy * t, this.peak = Math.max(this.peak, this.y);
    const W = this.grounded;
    this.grounded = !1;
    for (const h of this.terrain.blocks) !x(this.x, h.x, h.w) || !x(this.z, h.z, h.d) || (N >= h.top - 1e-4 && this.y <= h.top && this.vy <= 0 ? (this.y = h.top, this.grounded = !0, this.vy = 0) : N + n <= h.bottom && this.y + n >= h.bottom && this.vy > 0 && (this.y = h.bottom - n, this.vy = 0));
    if (this.grounded) {
      this.doubleJumped = this.tripleJumped = !1, this.wallGrace = 0, this.climbed = 0;
      const h = this.terrain.pads.some((S) => S.y === this.y && Math.abs(this.x - S.x) < 1.65 && Math.abs(this.z - S.z) < 1.65), c = this.peak - this.y;
      !W && c > 0.7 && (this.sound = "land"), h || (this.damage = Wt(c, s.safe + (this.boosted ? 8 : 0))), !h && !W && c >= 3.2 && this.rollWindow > 0 && (this.damage = Math.ceil(this.damage * 0.35), this.rolling = 0.48, this.sound = "roll", this.vx -= w * 3.1, this.vz -= m * 3.1), this.rollWindow = 0, this.peak = this.y, this.boosted = h, h && (this.grounded = !1, this.vy = 22.25 + 2 * s.height, this.coyote = 0, this.sound = "boost");
    }
    this.y < -14 && (this.damage = 100), this.climbing || this.running && this.grounded ? (this.stamina = Math.max(0, this.stamina - t * (this.climbing ? 1.85 : 1) / s.endurance), this.recovery = 0.75, this.stamina || (this.exhausted = !0)) : this.recovery || (this.stamina = Math.min(1, this.stamina + t * 0.275), this.stamina > 0.23 && (this.exhausted = !1)), this.grounded && (this.step += Math.hypot(this.vx, this.vz) * t * 1.35), this.tuck = this.climbing;
    const ct = this.tuck || this.manualStow ? 1 : -1;
    this.holster = Math.min(1, Math.max(0, this.holster + ct * t * (s.mass < 2 ? 8.5 : 9.5))), !this.grounded && !this.tuck && !this.manualStow && a && (this.holster = 0), this.roll += ((this.rolling ? -0.38 * Math.sin(this.rolling / 0.48 * Math.PI) : this.sliding ? -0.11 : this.climbing ? -0.04 + 0.041 * Math.sin(this.climbed * Math.PI / 0.72) : 0) - o * 0.021 - this.roll) * t * 9;
  }
  get stowed() {
    return this.manualStow || this.tuck || this.holster > 0;
  }
}
function Ot({ pieces: e, bounds: t }) {
  const i = [{ x: 0, z: 0, w: 2 * t.x + 4, d: 2 * t.z + 4, bottom: -2, top: 0 }, ...e];
  for (const s of e) s.kind === "rail" && i.push(...ut(s));
  return i;
}
class Ve {
  court;
  body;
  swimming = !1;
  constructor(t, i = Ot(t)) {
    this.court = t, this.body = new Et({ blocks: i, pads: t.pads }, gt(t.pieces)), this.visit(0);
  }
  visit(t) {
    const { spawn: i, halfWidth: s } = this.court, a = t === 1 ? -s - 1 : t === 2 ? s + 1 : 0;
    Object.assign(this.body, { x: a, y: 0, z: a ? 0 : i, yaw: Math.sign(a) * Math.PI / 2, pitch: 0.075 });
  }
  update(t, i, s, a = !1) {
    const { bounds: r } = this.court;
    this.body.update(t, i, s, a), this.body.x = Math.min(r.x, Math.max(-r.x, this.body.x)), this.body.z = Math.min(r.z, Math.max(-r.z, this.body.z));
  }
}
function Ge(e) {
  return () => (e = Math.imul(e, 1664525) + 1013904223 >>> 0) / 4294967296;
}
function Re(e, t) {
  const i = document.createElement("canvas");
  i.width = i.height = e, t(i.getContext("2d"));
  const s = new b.CanvasTexture(i);
  return s.colorSpace = b.SRGBColorSpace, s.anisotropy = 4, s;
}
const qt = new b.Vector3(0, 1, 0), Q = new b.BoxGeometry(), X = new b.CylinderGeometry(1, 1, 1, 12), Ut = new b.DodecahedronGeometry(1, 0), Kt = new b.CylinderGeometry(0.42, 1, 1, 4, 1, !1, Math.PI / 4), Zt = new b.MeshLambertMaterial();
class De {
  parts = /* @__PURE__ */ new Map();
  add(t, i, s, a, r, n, l, o, p = 0, w = 0, m = 0) {
    const g = new b.Matrix4().makeRotationFromEuler(new b.Euler(w, p, m, "YXZ"));
    g.scale(new b.Vector3(r, n, l)).setPosition(i, s, a), this.push(t, g, o);
  }
  push(t, i, s) {
    this.parts.has(t) || this.parts.set(t, []), this.parts.get(t).push({ matrix: i, color: new b.Color(s) });
  }
  box(t, i, s, a, r, n, l, o = 0, p = 0, w = 0) {
    this.add(Q, t, i, s, a, r, n, l, o, p, w);
  }
  cylinder(t, i, s, a, r, n) {
    this.add(X, t, i, s, a, r, a, n);
  }
  stone(t, i, s, a, r, n, l, o = 0) {
    this.add(Ut, t, i, s, a, r, n, l, o, 0.13, 0.17);
  }
  hip(t, i, s, a, r, n, l, o = 0) {
    this.add(Kt, t, i, s, a / Math.SQRT2, r, n / Math.SQRT2, l, o);
  }
  rod(t, i, s, a, r = 1) {
    const n = i.clone().sub(t), l = new b.Quaternion().setFromUnitVectors(qt, n.clone().normalize());
    this.push(r === 1 ? X : Q, new b.Matrix4().compose(t.clone().lerp(i, 0.5), l, new b.Vector3(s, n.length(), s * r)), a);
  }
  build(t, i = Zt, s = !0) {
    for (const [a, r] of this.parts) {
      const n = new b.InstancedMesh(a, i, r.length);
      r.forEach(({ matrix: l, color: o }, p) => {
        n.setMatrixAt(p, l), n.setColorAt(p, o);
      }), n.castShadow = s, n.receiveShadow = !0, t.add(n);
    }
    this.parts.clear();
  }
}
class Je {
  count = 0;
  until = 0;
  add(t) {
    this.count = t < this.until ? this.count + 1 : 1, this.until = t + 5;
  }
  label(t, i) {
    return t < this.until ? i + " combo " + this.count + "×" : "";
  }
}
function Qt(e, t, i, s) {
  return !Number.isInteger(i) || !Number.isInteger(s) || i < 1 || i > t || s < 0 || s > i ? 0 : e * (i + s);
}
const dt = 10, Xt = 5e3, Yt = 2e3, Y = /^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$/, D = [{ x: -14, z: 23, y: 2.5 }, { x: 20, z: -19, y: 5 }, { x: 15, z: 24, y: 3.1 }, { x: -20, z: -18, y: 4 }].map((e) => ({ ...e, yaw: Math.atan2(e.x, e.z), peak: e.y })), _t = (e) => "Runner 0" + (e + 1);
function te(e) {
  return [...e].sort((t, i) => i.kills - t.kills || t.deaths - i.deaths || t.slot - i.slot);
}
function ee(e) {
  return e && typeof e.id == "string" && Y.test(e.id) && (e.attacker === "" || typeof e.attacker == "string" && Y.test(e.attacker)) && [e.slot, e.life, e.kills, e.deaths, e.hp].every((t) => Number.isSafeInteger(t) && t >= 0) && e.slot < D.length && e.kills <= dt && e.hp <= 100 && typeof e.shield == "boolean";
}
class Te {
  players = [];
  poses = /* @__PURE__ */ new Map();
  sequence = /* @__PURE__ */ new Map();
  revision = 0;
  timers = /* @__PURE__ */ new Map();
  get winner() {
    return this.players.find((t) => t.kills === dt);
  }
  player(t) {
    return this.players.find((i) => i.id === t);
  }
  board() {
    return { revision: ++this.revision, players: this.players.map((t) => ({ ...t })) };
  }
  accept(t, i, s) {
    if (this.winner || !t || !Number.isSafeInteger(t.revision) || t.revision <= this.revision) return !1;
    const a = t.players;
    if (!Array.isArray(a) || !a.length || a.length > D.length || !a.every(ee) || a[0].id !== i || a[0].slot !== 0 || !a.some((r) => r.id === s) || new Set(a.map((r) => r.id)).size !== a.length || new Set(a.map((r) => r.slot)).size !== a.length) return !1;
    this.revision = t.revision;
    for (const r of this.players) a.some((n) => n.id === r.id) || this.drop(r.id);
    return this.players = a, !0;
  }
  join(t) {
    if (this.player(t)) return !0;
    const i = D.findIndex((s, a) => !this.players.some((r) => r.slot === a));
    return i < 0 || this.winner ? !1 : (this.players.push({ id: t, slot: i, life: 0, hp: 0, kills: 0, deaths: 0, shield: !1, attacker: "" }), this.timers.set(t, { shield: 0, revive: 0, regen: 0, shot: 0 }), !0);
  }
  drop(t) {
    this.players = this.players.filter((i) => i.id !== t), this.timers.delete(t), this.poses.delete(t), this.sequence.delete(t);
  }
  advance(t) {
    for (const i of this.players) {
      const s = this.timers.get(i.id);
      if (!(!s || !i.hp || this.winner) && (t >= s.shield && (i.shield = !1), i.hp < 100 && t > s.regen)) {
        const a = Math.floor((t - s.regen) * 0.013);
        i.hp = Math.min(100, i.hp + a), s.regen += a / 0.013;
      }
    }
  }
  damage(t, i, s, a) {
    if (!i || !t.hp || this.winner || a && t.shield) return;
    const r = this.timers.get(t.id);
    r.regen = s + 5e3, t.hp = Math.max(0, t.hp - i), t.attacker = a?.id ?? "", t.hp || (t.deaths++, t.shield = !1, r.revive = s + Xt, a && a.kills++);
  }
  update(t, i, s) {
    const a = this.player(t), { state: r, seq: n, strikes: l, fall: o = 0 } = i;
    if (!a || this.winner || !Number.isSafeInteger(n) || n <= (this.sequence.get(t) ?? 0) || !Number.isSafeInteger(r.shot) || r.shot < 0 || !Number.isSafeInteger(r.life) || r.life < Math.max(1, a.life) || r.life > a.life + 1) return !1;
    this.sequence.set(t, n);
    const p = this.timers.get(t);
    if (!p) return this.poses.set(t, r), !1;
    if (r.shot < p.shot) return !1;
    const w = r.life === a.life + 1;
    if (w) {
      if (a.hp || s < p.revive) return !1;
      a.life > 0 && (p.shot = r.shot), a.life++, a.hp = 100, a.attacker = "", a.shield = !0, p.shield = s + Yt;
    }
    const m = this.poses.get(t);
    if (!a.hp || !w && m && m.kit.gun !== r.kit.gun) return !1;
    if (this.poses.set(t, r), this.advance(s), Number.isSafeInteger(o) && o > 0 && this.damage(a, Math.min(100, o), s), !a.hp) return !0;
    const g = p.shot;
    p.shot = r.shot, r.shot > g && (a.shield = !1);
    let k = w;
    if (Array.isArray(l) && l.length <= 16) {
      const H = J[r.kit.gun];
      let B = g;
      for (const z of l) {
        if (!z || !Number.isSafeInteger(z.shot) || z.shot <= B || z.shot > r.shot || !Array.isArray(z.targets) || z.targets.length > 3) continue;
        B = z.shot;
        let N = H.pellets ?? 1;
        for (const I of z.targets) {
          const u = I && this.player(I.id);
          if (!u || u === a || I.life !== u.life || !u.hp) continue;
          const P = Qt(H.damage, N, I.hits, I.heads);
          P && (N -= I.hits, this.damage(u, P, s, a), u.hp || (k = !0));
        }
      }
    }
    return k;
  }
}
const ie = "0.5.0", se = { version: ie }, ae = { lobby: '<path d="M3 10 12 3l9 7v11h-7v-7h-4v7H3z"/>', loadout: '<path d="M3 8h18v12H3zM8 8V5h8v3M3 13h18M10 12v3h4v-3"/>', audio: '<path d="M3 9h4l5-4v14l-5-4H3zM16 8a6 6 0 0 1 0 8m3-11a10 10 0 0 1 0 14"/>', mute: '<path d="M3 9h4l5-4v14l-5-4H3zM16 10l5 5m0-5-5 5"/>', settings: '<circle cx="12" cy="12" r="3.2"/><path d="M10 2h4l.7 2.4 2 .9 2.4-1.1 2.4 3.6-1.7 1.9v4.6l1.7 1.9-2.4 3.6-2.4-1.1-2 .9L14 22h-4l-.7-2.4-2-.9-2.4 1.1-2.4-3.6 1.7-1.9V9.7L2.5 7.8l2.4-3.6 2.4 1.1 2-.9z"/>', full: '<path d="M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6"/>', challenge: '<path d="M2 19h5v-5h5V9h5V4h5M3 11l7-7m-6 0h6v6"/>', map: '<path d="M2 5l7-3 6 3 7-3v17l-7 3-6-3-7 3zM9 2v17M15 5v17"/>', practice: '<circle cx="12" cy="12" r="8"/><path d="M12 1v6m0 10v6M1 12h6m10 0h6"/><circle fill="currentColor" cx="12" cy="12" r="1"/>', users: '<circle cx="9" cy="8" r="3.6"/><path d="M2 20v-1.2C2 15.7 5 14 9 14s7 1.7 7 4.8V20M15 4.8a3.5 3.5 0 0 1 0 6.4m2 3c3 .5 5 2 5 5.5"/>', code: '<path d="m10 3-4 18M18 3l-4 18M3 9h18M2 15h18"/>', arrow: '<path d="m9 6 6 6-6 6"/>', double: '<path d="m4 5 6 7-6 7m9-14 6 7-6 7" stroke-width="2.8"/>', close: '<path d="M5 5l14 14m0-14L5 19"/>', keys: '<rect x="1.5" y="5" width="21" height="14" rx="1"/><path d="M5 9h.5m2.8 0h.5m2.8 0h.5m2.8 0h.5m2.8 0h.5M5 12h.5m2.8 0h.5m2.8 0h.5m2.8 0h.5m2.8 0h.5M8 15h8"/>', tune: '<path d="M3 7h3m5 0h10M3 17h10m5 0h3"/><circle cx="8.5" cy="7" r="2.5"/><circle cx="15.5" cy="17" r="2.5"/>', lock: '<rect x="5" y="10" width="14" height="11" rx="1"/><path d="M8 10V7a4 4 0 0 1 8 0v3m-4 4v3"/>', shield: '<path d="M12 2 3 6v5c0 6 6 10 9 11 3-1 9-5 9-11V6Z"/><path d="M8 12h8m-4-4v8"/>', plus: '<path d="M12 4v16M4 12h16"/>', bolt: '<path fill="currentColor" stroke="none" d="M14 1 3 14h7l-1 9 12-14h-8z"/>', edit: '<path d="M4 20l5-1L21 7l-4-4L5 15zM14 6l4 4"/>' };
function y(e) {
  return '<svg class="icon" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round" stroke-linecap="round">' + ae[e] + "</svg>";
}
function v(e, t, i = "", s = "") {
  return `<button data-action="${e}" class="${i}" ${s ? 'title="' + s + '" aria-label="' + s + '"' : ""}>${t}</button>`;
}
function Fe(e, t) {
  return `<div class="scores"><div><span>Skyline</span><span>Elims</span><span>Deaths</span></div>${te(e).map((i) => `<div class="${i.id === t ? "local" : ""}"><span>${_t(i.slot)}${i.id === t ? " · You" : ""}</span><span>${i.life ? i.kills : "–"}</span><span>${i.life ? i.deaths : "–"}</span></div>`).join("")}</div>`;
}
const We = [["Move", "W A S D"], ["Look", "Mouse"], ["Lock cursor", "Left Alt"], ["Open / close map", "M"], ["Crouch", "Hold Ctrl"], ["Slide", "Sprint + Ctrl"], ["Landing roll", "Ctrl before landing"], ["Sprint", "Shift"], ["Jump", "Space"], ["Double jump", "Space in midair"], ["Quick vault", "W + Space at low wall"], ["Climb wall", "W + hold Space"], ["Jump off wall", "Tap Space again"], ["Fire", "Left click"], ["Aim", "Right click"], ["Reload", "R"], ["Holster / draw", "G"], ["Solo loadout", "B / 1–9, 0"], ["Practice bot fire", "F"], ["Start / checkpoint", "T"], ["Menu", "Esc"]], Ee = `
<div id="home">
  <div id="art"><img id="poster" alt="" hidden></div>
  <button id="hero" data-action="profile" aria-label="Customize displayed avatar"><span id="avatarName"></span></button>
  <div id="shade"></div>
  <div class="sparks" aria-hidden="true">${Array.from({ length: 28 }, (e, t) => `<i style="left:${t * 59 % 101}%;bottom:${t * 41 % 88}%;animation-delay:-${t * 71 % 85 / 10}s;animation-duration:${4 + t * 17 % 47 / 10}s"></i>`).join("")}</div>
  <header>
    ${v("lobby", '<img src="/mark.svg" alt="PF">', "logo", "Parkour and Fight")}
    <nav>${v("lobby", "Lobby", "navItem current")}${v("loadout", "Loadout", "navItem")}${v("pass", "Battle Pass", "navItem")}${v("shop", 'Shop <span id="coins"></span>', "navItem")}${v("profile", "Custom Avatar", "navItem")}</nav>
    <div class="tools">
      ${v("audio", y("audio"), "tool", "Toggle sound")}
      ${v("full", y("full"), "tool", "Fullscreen")}
      ${v("settings", y("settings"), "tool", "Settings")}
    </div>
    ${v("profile", '<i class="avatar"></i><div><strong id="name"></strong><small id="level"></small></div>', "profile", "Runner profile")}
  </header>
  <main>
    <h1 aria-label="Parkour & Fight"><span>Parkour</span><span>&amp; Fight</span></h1>
    <div class="modes">
      ${v("practice", y("practice") + "Practice" + y("double"), "mode primary")}
      ${v("challenge", y("challenge") + "Parkour Challenge" + y("arrow"), "mode challengeMode")}
      ${v("grounds", y("map") + "Parkour Maps" + y("arrow"), "mode groundsMode")}
      ${v("editor", y("loadout") + "Mod IO <small>Local editor</small>" + y("arrow"), "mode editorMode")}
      ${v("room", y("users") + "Multiplayer <small>2–4</small>" + y("arrow"), "mode")}
    </div>
  </main>
  <footer>
    ${v("controls", y("keys") + "Controls", "controls")}
    <span>ALPHA &nbsp; v${se.version}</span>
  </footer>
  ${v("loadout", '<div><small>Equipped</small><b id="equipped"></b><span id="kitType"></span></div><img id="gun" alt="">' + y("tune"), "kitCard", "Edit loadout")}
</div>
<section id="game" hidden>
  <div id="hit"></div>
  <div id="scope"></div>
  <svg id="reticle" viewBox="-200 -200 400 400" aria-label="Optic crosshair" role="img"></svg>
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
      <div id="armorHud" hidden><span>Armor <b id="armorCount"></b></span><div class="meter"><div id="armorbar"></div></div></div>
      <strong>${y("plus")}<span id="health"></span></strong>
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
  Dt as $,
  $t as A,
  De as B,
  Ve as C,
  It as D,
  Ae as E,
  Se as F,
  ht as G,
  Lt as H,
  G as I,
  Be as J,
  Ne as K,
  xe as L,
  Et as M,
  ot as N,
  V as O,
  q as P,
  Jt as Q,
  Tt as R,
  Je as S,
  Le as T,
  Qt as U,
  D as V,
  ue as W,
  ve as X,
  Xt as Y,
  _t as Z,
  kt as _,
  ut as a,
  $e as a0,
  Fe as a1,
  dt as a2,
  Te as a3,
  Y as a4,
  he as a5,
  Ee as a6,
  Z as a7,
  me as a8,
  Ie as a9,
  Ht as aa,
  at as ab,
  Pe as ac,
  Ce as ad,
  He as ae,
  ge as af,
  Ct as ag,
  ke as ah,
  de as ai,
  rt as aj,
  oe as ak,
  ce as al,
  Mt as am,
  xt as an,
  U as ao,
  zt as ap,
  be as aq,
  fe as ar,
  We as as,
  pe as at,
  St as au,
  ye as av,
  v as b,
  re as c,
  Ot as d,
  gt as e,
  Ft as f,
  ne as g,
  Rt as h,
  bt as i,
  j,
  le as k,
  y as l,
  Me as m,
  K as n,
  ze as o,
  mt as p,
  jt as q,
  Ge as r,
  je as s,
  Re as t,
  J as u,
  pt as v,
  nt as w,
  we as x,
  At as y,
  lt as z
};
