// Skutečný plánek hřiště jako SVG, ze stejného soupisu jako herní mapa.
// Neobsahuje věže ani jiné herní prvky. Výsledek je uložený v plan.svg a test
// map.test.mjs hlídá, že soubor odpovídá soupisu.
import { obrys, povrch, prekazky, vstupy, zony, type Prekazka } from './prvky.ts'

const PX = 20 // pixelů na metr
const PAD = 40
const minX = Math.floor(Math.min(...obrys.map((p) => p[0]))) - 1
const maxX = Math.ceil(Math.max(...obrys.map((p) => p[0]))) + 1
const minZ = Math.floor(Math.min(...obrys.map((p) => p[1]))) - 1
const maxZ = Math.ceil(Math.max(...obrys.map((p) => p[1]))) + 1
const W = Math.max((maxX - minX) * PX + 2 * PAD, 1000)
const H = (maxZ - minZ) * PX + 2 * PAD + 150

const sx = (x: number) => +((x - minX) * PX + PAD).toFixed(1)
const sz = (z: number) => +((z - minZ) * PX + PAD + 10).toFixed(1)
const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;')

const colors = {
  ocel: '#5d6b78',
  beton: '#cfc6b3',
  drevo: '#a8844f',
  kamen: '#8d8a83',
}

function colorOf(p: Prekazka) {
  const m = p.material
  if (m.startsWith('ocel')) return colors.ocel
  if (m.includes('beton')) return colors.beton
  if (m.includes('kámen') || m.includes('žula')) return colors.kamen
  return colors.drevo
}

const rect = (x: number, z: number, w: number, d: number, fill: string, extra = '') =>
  `<rect x="${sx(x - w / 2)}" y="${sz(z - d / 2)}" width="${(w * PX).toFixed(1)}" height="${(d * PX).toFixed(1)}" fill="${fill}"${extra}/>`

function obstacle(p: Prekazka) {
  const c = colorOf(p)
  const parts = p.dily.map((e) => rect(e.x, e.z, Math.max(e.w, 0.14), Math.max(e.d, 0.14), c)).join('')
  const box = rect(p.x, p.z, p.w, p.d, 'none', ' stroke="#222" stroke-dasharray="4 3"')
  const label = `<text x="${sx(p.x)}" y="${sz(p.z) + 4}" class="id">${p.id}</text>`
  return `<g>${parts}${box}${label}</g>`
}

export function planSvg(): string {
  const outline = obrys.map(([x, z]) => `${sx(x)},${sz(z)}`).join(' ')
  const areas = zony.map((s) => rect(s.x, s.z, s.w, s.d, s.barva)).join('')
  const entries = vstupy
    .map(
      (v) =>
        `<circle cx="${sx(v.x)}" cy="${sz(v.z)}" r="7" fill="#7bb26a" stroke="#fff"/><text x="${sx(v.x) + 10}" y="${sz(v.z) + 4}" class="small">${esc(v.nazev)}</text>`,
    )
    .join('')
  const legendY = (maxZ - minZ) * PX + 2 * PAD + 30
  const legend = [
    [povrch.barva, povrch.nazev],
    ...zony.filter((s, i) => zony.findIndex((t) => t.nazev === s.nazev) === i).map((s) => [s.barva, s.nazev]),
    [colors.drevo, 'dřevo'],
    [colors.ocel, 'ocelové trubky a hrazdy'],
    [colors.beton, 'beton'],
    [colors.kamen, 'kámen'],
  ]
    .map(
      ([c, t], i) =>
        `<rect x="${PAD + (i % 3) * 320}" y="${legendY + Math.floor(i / 3) * 24}" width="16" height="16" fill="${c}" stroke="#555"/><text x="${PAD + (i % 3) * 320 + 24}" y="${legendY + Math.floor(i / 3) * 24 + 13}" class="small">${esc(t)}</text>`,
    )
    .join('')
  const scaleY = legendY + 76
  const scale = `<line x1="${PAD}" y1="${scaleY}" x2="${PAD + 5 * PX}" y2="${scaleY}" stroke="#222" stroke-width="3"/><text x="${PAD + 5 * PX + 8}" y="${scaleY + 5}" class="small">5 m</text>`
  const note = `<text x="${PAD + 180}" y="${scaleY + 5}" class="small">Čárkovaně: poloha a rozměr odhadem z leteckého snímku (±0,5 m). Sever je pootočený o 23°.</text>`
  const north = `<g transform="translate(${W - PAD - 10},${PAD + 10}) rotate(-23)"><path d="M0,-18 L7,6 L0,1 L-7,6 Z" fill="#222"/><text x="0" y="24" class="small" text-anchor="middle">S</text></g>`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" font-family="sans-serif">
<style>.id{font-size:11px;font-weight:bold;text-anchor:middle;fill:#111;paint-order:stroke;stroke:#fff;stroke-width:3px}.small{font-size:12px;fill:#222}.title{font-size:18px;font-weight:bold;fill:#111}</style>
<rect width="${W}" height="${H}" fill="#f4f1e8"/>
<text x="${PAD}" y="26" class="title">Výstaviště, Praha 7 – skutečný plánek</text>
<polygon points="${outline}" fill="${povrch.barva}" stroke="#7a7a72" stroke-width="3"/>
${areas}
${entries}
${prekazky.map(obstacle).join('\n')}
${north}
${legend}
${scale}
${note}
</svg>
`
}
