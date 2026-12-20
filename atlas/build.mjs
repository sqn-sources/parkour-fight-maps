// Sestaví atlas.html z mista.geojson. Data se vloží přímo do stránky, takže
// atlas jde otevřít i dvojklikem bez serveru. Spuštění: node atlas/build.mjs
import { readFileSync, writeFileSync } from 'node:fs'

const dir = new URL('./', import.meta.url)
const data = JSON.parse(readFileSync(new URL('mista.geojson', dir), 'utf8'))

const html = `<!doctype html>
<html lang="cs">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Atlas parkourových hřišť a hal</title>
<link rel="stylesheet" href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css" crossorigin="">
<script src="https://unpkg.com/leaflet@1.9.4/dist/leaflet.js" crossorigin=""></script>
<style>
  :root { --out: #2f8f4e; --in: #2f6fb8; --ink: #1d2126; --muted: #6a7078; --line: #dfe3e6; }
  * { box-sizing: border-box; }
  body { margin: 0; font: 14px/1.4 system-ui, sans-serif; color: var(--ink); display: grid; grid-template-columns: 380px 1fr; height: 100vh; }
  aside { display: flex; flex-direction: column; border-right: 1px solid var(--line); min-height: 0; }
  header { padding: 14px 16px 8px; }
  h1 { font-size: 18px; margin: 0 0 8px; }
  .filters { display: grid; grid-template-columns: 1fr 1fr; gap: 6px; padding: 0 16px 10px; }
  .filters input { grid-column: 1 / -1; }
  input, select, button { font: inherit; padding: 6px 8px; border: 1px solid var(--line); border-radius: 6px; background: #fff; }
  button { cursor: pointer; }
  .tools { display: flex; gap: 6px; padding: 0 16px 10px; }
  #count { color: var(--muted); padding: 0 16px 6px; }
  ul { list-style: none; margin: 0; padding: 0; overflow: auto; flex: 1; }
  li { display: flex; gap: 10px; padding: 9px 16px; border-top: 1px solid var(--line); cursor: pointer; }
  li:hover { background: #f5f7f8; }
  li.on { background: #e9f1fb; }
  li small { display: block; color: var(--muted); }
  .ico { flex: none; width: 26px; height: 26px; border-radius: 50%; display: grid; place-items: center; color: #fff; }
  .ico.outdoor { background: var(--out); }
  .ico.indoor { background: var(--in); }
  .ico svg { width: 16px; height: 16px; fill: #fff; }
  .nogeo { color: #a35b00; }
  main { position: relative; min-height: 0; }
  #map { position: absolute; inset: 0; }
  #detail { position: absolute; z-index: 1000; top: 12px; right: 12px; width: 360px; max-height: calc(100% - 24px); overflow: auto; background: #fff; border-radius: 10px; box-shadow: 0 4px 18px rgba(0,0,0,.18); padding: 14px 16px; display: none; }
  #detail.open { display: block; }
  #detail h2 { font-size: 17px; margin: 0 22px 4px 0; }
  #detail .close { position: absolute; top: 8px; right: 8px; border: 0; background: none; font-size: 18px; }
  #detail table { border-collapse: collapse; width: 100%; margin: 8px 0; }
  #detail td { border-top: 1px solid var(--line); padding: 4px 4px 4px 0; vertical-align: top; }
  #detail td:first-child { color: var(--muted); width: 38%; }
  #detail img { width: 100%; border: 1px solid var(--line); border-radius: 6px; }
  .st { display: inline-block; padding: 1px 6px; border-radius: 4px; font-size: 12px; background: #eee; }
  .st.hotovo { background: #d7f0dc; } .st.rozpracovano { background: #fff1c7; }
  .st.ceka-na-overeni { background: #fbe6cf; } .st.ceka-na-podklady { background: #eceff1; }
  .pin { width: 28px; height: 28px; border-radius: 50% 50% 50% 0; transform: rotate(-45deg); display: grid; place-items: center; border: 2px solid #fff; box-shadow: 0 1px 4px rgba(0,0,0,.4); }
  .pin svg { transform: rotate(45deg); width: 15px; height: 15px; fill: #fff; }
  .pin.outdoor { background: var(--out); } .pin.indoor { background: var(--in); }
  .pin.on { outline: 3px solid #f2b705; }
  @media (max-width: 760px) { body { grid-template-columns: 1fr; grid-template-rows: 45vh 55vh; } aside { order: 2; } #detail { width: auto; left: 12px; } }
</style>
</head>
<body>
<aside>
  <header>
    <h1>Atlas parkourových hřišť a hal</h1>
    <div>Zelená: venkovní hřiště · modrá: krytá hala</div>
  </header>
  <div class="filters">
    <input id="q" type="search" placeholder="Hledat název, město, zemi…" aria-label="Hledat">
    <select id="type" aria-label="Typ"><option value="">Všechny typy</option><option value="outdoor">Venkovní</option><option value="indoor">Kryté</option></select>
    <select id="area" aria-label="Kontinent nebo země"></select>
  </div>
  <div class="tools">
    <button id="all">Celý přehled</button>
    <button id="near" disabled>Okolí vybraného</button>
  </div>
  <div id="count"></div>
  <ul id="list"></ul>
</aside>
<main>
  <div id="map"></div>
  <section id="detail" aria-live="polite"></section>
</main>
<script>
const DATA = ${JSON.stringify(data)};
const ICON = {
  outdoor: '<svg viewBox="0 0 16 16"><path d="M8 1 3 8h3l-3 4h4v3h2v-3h4l-3-4h3z"/></svg>',
  indoor: '<svg viewBox="0 0 16 16"><path d="M8 1 1 7h2v8h4v-4h2v4h4V7h2z"/></svg>',
};
const TYPE = { outdoor: 'venkovní hřiště', indoor: 'krytá hala' };
const fold = (s) => (s || '').normalize('NFD').replace(/[\\u0300-\\u036f]/g, '').toLowerCase();
const esc = (s) => String(s ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const slug = (s) => fold(s).replace(/[^a-z]+/g, '-');
const places = DATA.features.map((f) => ({ ...f.properties, geo: f.geometry && [f.geometry.coordinates[1], f.geometry.coordinates[0]] }));

const map = L.map('map', { worldCopyJump: true }).setView([30, 10], 2);
L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', { maxZoom: 19, attribution: '&copy; přispěvatelé OpenStreetMap' }).addTo(map);

const markers = new Map();
for (const p of places) {
  if (!p.geo) continue;
  const icon = L.divIcon({ className: '', html: '<div class="pin ' + p.type + '">' + ICON[p.type] + '</div>', iconSize: [28, 28], iconAnchor: [14, 28] });
  const m = L.marker(p.geo, { icon, title: p.name, keyboard: true }).addTo(map);
  m.on('click', () => select(p.id, false));
  markers.set(p.id, m);
}

const areas = [...new Set(places.map((p) => p.continent))].sort();
const area = document.getElementById('area');
area.innerHTML = '<option value="">Všechny kontinenty a země</option>' + areas.map((c) => {
  const countries = [...new Set(places.filter((p) => p.continent === c).map((p) => p.country))].sort();
  return '<option value="c:' + esc(c) + '">' + esc(c) + '</option>' + countries.map((k) => '<option value="k:' + esc(k) + '">&nbsp;&nbsp;' + esc(k) + '</option>').join('');
}).join('');

let current = null;
function visible() {
  const q = fold(document.getElementById('q').value).trim();
  const t = document.getElementById('type').value;
  const a = area.value;
  return places.filter((p) =>
    (!t || p.type === t) &&
    (!a || (a.startsWith('c:') ? p.continent === a.slice(2) : p.country === a.slice(2))) &&
    (!q || fold([p.name, p.city, p.country, p.continent, p.address].join(' ')).includes(q)));
}

function render() {
  const list = visible();
  const ids = new Set(list.map((p) => p.id));
  for (const [id, m] of markers) ids.has(id) ? m.addTo(map) : m.remove();
  document.getElementById('count').textContent = list.length + ' z ' + places.length + ' míst';
  document.getElementById('list').innerHTML = list.map((p) =>
    '<li data-id="' + p.id + '" class="' + (p.id === current ? 'on' : '') + '" tabindex="0"><span class="ico ' + p.type + '">' + ICON[p.type] + '</span><span><b>' + esc(p.name) + '</b><small>' + esc(p.city) + ', ' + esc(p.country) + ' · ' + TYPE[p.type] + (p.geo ? '' : ' · <span class="nogeo">bez ověřené polohy</span>') + '</small></span></li>').join('');
}

function fit(list) {
  const pts = list.filter((p) => p.geo).map((p) => p.geo);
  if (pts.length === 1) map.setView(pts[0], 15);
  else if (pts.length) map.fitBounds(pts, { padding: [40, 40], maxZoom: 15 });
}

const status = (s) => '<span class="st ' + slug(s) + '">' + esc(s) + '</span>';
function select(id, fly = true) {
  current = id;
  const p = places.find((x) => x.id === id);
  for (const [k, m] of markers) m.getElement()?.firstChild?.classList.toggle('on', k === id);
  document.getElementById('near').disabled = !p.geo;
  if (p.geo && fly) map.setView(p.geo, 16);
  const nav = p.geo
    ? '<a href="https://www.openstreetmap.org/directions?to=' + p.geo.join('%2C') + '" target="_blank" rel="noopener">Navigovat (OpenStreetMap)</a> · <a href="https://www.google.com/maps/dir/?api=1&destination=' + p.geo.join(',') + '" target="_blank" rel="noopener">Google Mapy</a>'
    : 'Poloha není ověřená, navigace není k dispozici.';
  const d = document.getElementById('detail');
  d.innerHTML = '<button class="close" aria-label="Zavřít">×</button>' +
    '<h2>' + esc(p.name) + '</h2><div>' + esc(p.city) + ', ' + esc(p.country) + ' · ' + TYPE[p.type] + '</div>' +
    '<p>' + esc(p.description) + '</p>' +
    '<table>' +
    '<tr><td>Adresa</td><td>' + esc(p.address) + '</td></tr>' +
    '<tr><td>Přístup</td><td>' + esc(p.access) + '</td></tr>' +
    '<tr><td>Přesnost polohy</td><td>' + esc(p.locationAccuracy) + '</td></tr>' +
    '<tr><td>Atlas</td><td>' + status(p.status.atlas) + '</td></tr>' +
    '<tr><td>Plánek</td><td>' + status(p.status.plan) + '</td></tr>' +
    '<tr><td>Mapa ve hře</td><td>' + status(p.status.game) + (p.game ? ' · <a href="' + p.game + '" target="_blank" rel="noopener">složka mapy</a>' : '') + '</td></tr>' +
    '</table>' +
    (p.plan ? '<p><b>Plánek</b><br><a href="' + p.plan + '" target="_blank" rel="noopener"><img src="' + p.plan + '" alt="Plánek: ' + esc(p.name) + '"></a></p>' : '') +
    (p.missing.length ? '<p><b>Co chybí</b></p><ul style="padding-left:18px">' + p.missing.map((m) => '<li style="display:list-item;border:0;padding:0;cursor:auto">' + esc(m) + '</li>').join('') + '</ul>' : '') +
    '<p><b>Zdroje</b></p>' + (p.sources.length ? '<ul style="padding-left:18px">' + p.sources.map((s) => '<li style="display:list-item;border:0;padding:0;cursor:auto"><a href="' + esc(s.url) + '" target="_blank" rel="noopener">' + esc(new URL(s.url).hostname) + '</a> – ' + esc(s.proves) + ' (ověřeno ' + esc(s.checked) + ')</li>').join('') + '</ul>' : '<p>Zatím žádný ověřený zdroj.</p>') +
    '<p>' + nav + (p.mapUrl ? ' · <a href="' + p.mapUrl + '" target="_blank" rel="noopener">Otevřít v mapě</a>' : '') + '</p>';
  d.classList.add('open');
  d.querySelector('.close').onclick = () => { d.classList.remove('open'); current = null; render(); select_none(); };
  render();
  document.querySelector('li[data-id="' + id + '"]')?.scrollIntoView({ block: 'nearest' });
}
function select_none() { for (const m of markers.values()) m.getElement()?.firstChild?.classList.remove('on'); document.getElementById('near').disabled = true; }

document.getElementById('list').addEventListener('click', (e) => { const li = e.target.closest('li[data-id]'); if (li) select(li.dataset.id); });
document.getElementById('list').addEventListener('keydown', (e) => { const li = e.target.closest('li[data-id]'); if (li && e.key === 'Enter') select(li.dataset.id); });
for (const id of ['q', 'type']) document.getElementById(id).addEventListener('input', () => { render(); fit(visible()); });
area.addEventListener('change', () => { render(); fit(visible()); });
document.getElementById('all').onclick = () => fit(visible());
document.getElementById('near').onclick = () => {
  const p = places.find((x) => x.id === current);
  if (!p?.geo) return;
  const near = places.filter((x) => x.geo && map.distance(p.geo, x.geo) < 1500000);
  fit(near.length > 1 ? near : [p]);
};
render();
fit(places);
</script>
</body>
</html>
`

writeFileSync(new URL('atlas.html', dir), html)
console.log('atlas.html:', data.features.length, 'míst')
