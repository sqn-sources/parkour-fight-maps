// Schéma haly In Motion Academy na Jarově jako SVG, ze stejného soupisu jako
// herní mapa. Je bez měřítka: půdorysné rozměry haly ani poloha prvků nejsou
// doložené. Výsledek je uložený v plan.svg a test map.test.mjs hlídá, že
// soubor odpovídá soupisu.
import { hala, prekazky, vstup, type Prekazka } from './prvky.ts'

const PX = 28
const PAD = 40
const W = hala.x * 2 * PX + 2 * PAD + 130
const H = hala.z * 2 * PX + 2 * PAD + 150

const sx = (x: number) => +((x + hala.x) * PX + PAD).toFixed(1)
const sz = (z: number) => +((z + hala.z) * PX + PAD + 20).toFixed(1)
const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;')

const colors = {
  podlaha: '#2b2c30',
  obklad: '#d9bf94',
  koberec: '#4a7fc9',
  jama: '#e4e4dc',
  preklizka: '#c9a66b',
  ocel: '#e2b812',
}

function colorOf(p: Prekazka) {
  if (p.material.startsWith('ocel')) return colors.ocel
  if (p.material.startsWith('gymnast')) return colors.koberec
  if (p.material.startsWith('molitan')) return colors.jama
  return colors.preklizka
}

const rect = (x: number, z: number, w: number, d: number, fill: string, extra = '') =>
  `<rect x="${sx(x - w / 2)}" y="${sz(z - d / 2)}" width="${(w * PX).toFixed(1)}" height="${(d * PX).toFixed(1)}" fill="${fill}"${extra}/>`

function obstacle(p: Prekazka) {
  const c = colorOf(p)
  const parts = p.dily.length
    ? p.dily.map((e) => rect(e.x, e.z, Math.max(e.w, 0.14), Math.max(e.d, 0.14), c)).join('')
    : rect(p.x, p.z, p.w, p.d, c)
  const box = rect(p.x, p.z, p.w, p.d, 'none', ' stroke="#f4f1e8" stroke-dasharray="4 3"')
  const fill = p.material.startsWith('molitan') ? '#111' : '#fff'
  const label = `<text x="${sx(p.x)}" y="${sz(p.z) + 4}" class="id" fill="${fill}">${p.id}</text>`
  return `<g>${parts}${box}${label}</g>`
}

export function planSvg(): string {
  const t = 0.35
  const legendY = hala.z * 2 * PX + 2 * PAD + 40
  const legend = [
    [colors.podlaha, 'černá pryžová podlaha'],
    [colors.obklad, 'překližkové obložení stěn'],
    [colors.koberec, 'gymnastický pás'],
    [colors.jama, 'molitanová jáma'],
    [colors.preklizka, 'překližkové bloky a stěny'],
    [colors.ocel, 'žluté ocelové hrazdy a trubky'],
  ]
    .map(
      ([c, s], i) =>
        `<rect x="${PAD + (i % 3) * 300}" y="${legendY + Math.floor(i / 3) * 24}" width="16" height="16" fill="${c}" stroke="#555"/><text x="${PAD + (i % 3) * 300 + 24}" y="${legendY + Math.floor(i / 3) * 24 + 13}" class="small">${esc(s)}</text>`,
    )
    .join('')
  const noteY = legendY + 66
  const notes = [
    'Schéma bez měřítka. Doložená je jen plocha haly 504 m²; poměr stran, poloha prvků a výšky jsou odhad z fotek.',
    'Prostředek haly provozovatel mění (posuvné překážky). Orientace ke světovým stranám není ověřená.',
  ]
    .map((s, i) => `<text x="${PAD}" y="${noteY + i * 18}" class="small">${esc(s)}</text>`)
    .join('')
  const door = `<rect x="${sx(vstup.x) - 4}" y="${sz(vstup.z - vstup.d / 2)}" width="12" height="${(vstup.d * PX).toFixed(1)}" fill="#7bb26a"/><text x="${sx(vstup.x) + 22}" y="${sz(vstup.z) + 4}" class="small">${esc(vstup.nazev)}</text>`
  const windows = `<rect x="${sx(-hala.x + 1)}" y="${sz(hala.z) - 3}" width="${((hala.x * 2 - 2) * PX).toFixed(1)}" height="6" fill="#9cc7e6"/><text x="${sx(0)}" y="${sz(hala.z) + 20}" class="small" text-anchor="middle">pás oken nad obložením</text>`
  const north = `<g transform="translate(${W - PAD - 150},22)"><path d="M0,-14 L6,6 L0,2 L-6,6 Z" fill="#999"/><text x="14" y="4" class="small">sever neověřen</text></g>`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" font-family="sans-serif">
<style>.id{font-size:12px;font-weight:bold;text-anchor:middle}.small{font-size:12px;fill:#222}.title{font-size:18px;font-weight:bold;fill:#111}</style>
<rect width="${W}" height="${H}" fill="#f4f1e8"/>
<text x="${PAD}" y="26" class="title">Parkourová hala In Motion Academy, Praha – Jarov (schéma)</text>
${rect(0, 0, hala.x * 2 + 2 * t, hala.z * 2 + 2 * t, colors.obklad)}
${rect(0, 0, hala.x * 2, hala.z * 2, colors.podlaha)}
${windows}
${door}
${prekazky.map(obstacle).join('\n')}
${north}
${legend}
${notes}
</svg>
`
}
