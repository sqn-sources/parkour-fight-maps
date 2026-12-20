// Skutečný plánek hřiště Krašovská jako SVG, ze stejného soupisu jako herní mapa.
// Neobsahuje věže ani jiné herní prvky. Výsledek je uložený v plan.svg a test
// map.test.mjs hlídá, že soubor odpovídá soupisu.
import { obrys, piskoveZony, prekazky, vstupy, type Prekazka } from './prvky.ts'

const PX = 22 // pixelů na metr
const PAD = 40
const minX = -23
const maxX = 23
const minZ = -9
const maxZ = 9
const W = (maxX - minX) * PX + 2 * PAD
const H = (maxZ - minZ) * PX + 2 * PAD + 150

const sx = (x: number) => +((x - minX) * PX + PAD).toFixed(1)
const sz = (z: number) => +((z - minZ) * PX + PAD).toFixed(1)
const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;')

const colors: Record<string, string> = {
  ocel: '#5d6b78',
  beton: '#cfc6b3',
  sede: '#6e7173',
  drevo: '#9a7748',
}

function colorOf(p: Prekazka) {
  if (p.material.startsWith('ocel')) return colors.ocel
  if (p.material.includes('beton')) return colors.beton
  if (p.material === 'akát' || p.material === 'dub') return colors.drevo
  return colors.sede
}

function obstacle(p: Prekazka) {
  const c = colorOf(p)
  const dash = p.poloha === 'doloženo' ? '' : ' stroke-dasharray="4 3"'
  const parts = p.dily
    .map((e) => {
      const w = Math.max(e.w, 0.12)
      const d = Math.max(e.d, 0.12)
      return `<rect x="${sx(e.x - w / 2)}" y="${sz(e.z - d / 2)}" width="${(w * PX).toFixed(1)}" height="${(d * PX).toFixed(1)}" fill="${c}"/>`
    })
    .join('')
  const box = `<rect x="${sx(p.x - p.w / 2)}" y="${sz(p.z - p.d / 2)}" width="${(p.w * PX).toFixed(1)}" height="${(p.d * PX).toFixed(1)}" fill="none" stroke="#222"${dash}/>`
  const label = `<text x="${sx(p.x)}" y="${sz(p.z) + 4}" class="id">${p.id}</text>`
  return `<g>${parts}${box}${label}</g>`
}

export function planSvg(): string {
  const outline = obrys.map(([x, z]) => `${sx(x)},${sz(z)}`).join(' ')
  const sand = piskoveZony
    .map(
      (s) =>
        `<rect x="${sx(s.x - s.w / 2)}" y="${sz(s.z - s.d / 2)}" width="${(s.w * PX).toFixed(1)}" height="${(s.d * PX).toFixed(1)}" fill="#dcbc84"/>`,
    )
    .join('')
  const entries = vstupy
    .map(
      (v) =>
        `<rect x="${sx(v.x - v.w / 2)}" y="${sz(v.z) + 8}" width="${(v.w * PX).toFixed(1)}" height="14" fill="#b9b9b2"/><text x="${sx(v.x)}" y="${sz(v.z) + 38}" class="small">${esc(v.nazev)}</text>`,
    )
    .join('')
  const legendY = (maxZ - minZ) * PX + 2 * PAD + 20
  const legend = [
    ['#a85540', 'tartan (obrys z OSM, ověřen na ortofotu)'],
    ['#dcbc84', 'písek v tartanu'],
    [colors.ocel, 'ocelové trubky a hrazdy'],
    [colors.sede, 'šedé bloky a zdi'],
    [colors.beton, 'světlý beton – soustava krychlí'],
    [colors.drevo, 'akát a dub'],
  ]
    .map(
      ([c, t], i) =>
        `<rect x="${PAD + (i % 3) * 330}" y="${legendY + Math.floor(i / 3) * 24}" width="16" height="16" fill="${c}"/><text x="${PAD + (i % 3) * 330 + 24}" y="${legendY + Math.floor(i / 3) * 24 + 13}" class="small">${esc(t)}</text>`,
    )
    .join('')
  const scaleY = legendY + 64
  const scale = `<line x1="${PAD}" y1="${scaleY}" x2="${PAD + 5 * PX}" y2="${scaleY}" stroke="#222" stroke-width="3"/><text x="${PAD + 5 * PX + 8}" y="${scaleY + 5}" class="small">5 m</text>`
  const note = `<text x="${PAD + 180}" y="${scaleY + 5}" class="small">Čárkovaně: poloha a rozměr odhadem ze snímku z dronu (±0,4 m). Výšky jsou v README.</text>`
  const north = `<g transform="translate(${W - PAD - 10},${PAD + 10})"><path d="M0,-18 L7,6 L0,1 L-7,6 Z" fill="#222"/><text x="0" y="24" class="small" text-anchor="middle">S</text></g>`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" font-family="sans-serif">
<style>.id{font-size:11px;font-weight:bold;text-anchor:middle;fill:#111}.small{font-size:12px;fill:#222}.title{font-size:18px;font-weight:bold;fill:#111}</style>
<rect width="${W}" height="${H}" fill="#f4f1e8"/>
<text x="${PAD}" y="26" class="title">Parkourové hřiště Krašovská, Plzeň – skutečný plánek</text>
<polygon points="${outline}" fill="#a85540" stroke="#7a7a72" stroke-width="3"/>
${sand}
${entries}
${prekazky.map(obstacle).join('\n')}
${north}
${legend}
${scale}
${note}
</svg>
`
}
