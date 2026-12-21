import {
  west,
  courtBounds,
  gardens,
  east,
  paths,
  destinations,
  scale,
  obstacles,
  parkourCount,
  type Point,
} from './plan.ts'
import { btn, localize, t } from '#sdk'

export function riverMap(x: number, z: number, yaw: number, enemies: { x: number; z: number }[] = []) {
  const { left, right, north, south } = courtBounds
  const points = (line: Point[]) => line.map((p) => p.join(',')).join(' ')
  return `<div class="mapBody">
    <svg class="radar" viewBox="0 -30 1570 1610" role="img" aria-label="Labská kotlina">
      <rect x="0" y="-30" width="1570" height="1610" fill="#175872"/>
      ${[west, gardens, east].map((p) => `<polygon points="${points(p)}" fill="#254238" stroke="#679076" stroke-width="8"/>`).join('')}
      <g fill="none" stroke="#abbb98" stroke-linecap="round" stroke-linejoin="round" stroke-width="12">
      ${paths.map((p) => `<polyline points="${points(p)}"/>`).join('')}</g>
      <rect x="${left}" y="${north}" width="${right - left}" height="${south - north}" fill="#b56651"/>
      <g fill="#908471">${obstacles.map(({ w, d, x, z }, i) => `<rect x="${600 + (x - w / 2) / scale}" y="${700 + (z - d / 2) / scale}" width="${w / scale}" height="${d / scale}" fill="${i < parkourCount ? '#ffb468' : '#827869'}"/>`).join('')}
      <path d="M732 297l78 58 76-103-78-58Z" fill="#c15c3b"/></g>
      <path d="M600 216L800 366M1305 600L1327 764M375 1490H770" stroke="#f3e7c7" stroke-width="27"/>
      <g font-size="54" text-anchor="middle" fill="#afeaf4" font-style="italic">
        <text transform="translate(490 978) rotate(-87)">${localize({ en: 'Elbe', cs: 'Labe' })}</text>
        <text transform="translate(939 878) rotate(-42)">Orlice</text>
      </g>
      ${destinations
        .map(
          ({ u, v, name }, i) => `<g transform="translate(${u} ${v})">
        <circle r="27" fill="#d0fa35" stroke="#0c1a21" stroke-width="5"/>
        <text y="13" text-anchor="middle" font-weight="800" font-size="40">${i + 1}</text>
        ${[5, 6].includes(i) ? '' : `<text x="${i === 1 ? -32 : 33}" y="-28" text-anchor="${i === 1 ? 'end' : 'start'}" fill="white" stroke="#0c1a21" stroke-width="10" paint-order="stroke" font-size="48" font-weight="700">${localize(name)}</text>`}
      </g>`,
        )
        .join('')}
      ${enemies.map((p) => `<circle cx="${600 + p.x / scale}" cy="${700 + p.z / scale}" r="11" fill="#ff674d" stroke="#351c21" stroke-width="4"/>`).join('')}
      <g transform="translate(${600 + x / scale} ${700 + z / scale}) rotate(${(-yaw * 180) / Math.PI})">
        <path d="M0 0 -86 -160 Q0 -214 86 -160Z" fill="#fff" opacity=".27"/>
        <path d="M0 -46 32 32 0 18 -32 32Z" fill="white" stroke="#101c25" stroke-width="7"/>
      </g>
    </svg>
    <div class="mapKey riverKey"><small>Hradec Králové</small><h3>Labská kotlina</h3>
      <div><i class="you"></i>${t('You are here')}</div><div><i class="bot"></i>${t('Bots')}</div>
      <small>${t('Travel')}</small>
      ${destinations.map((spot, i) => btn('visit-' + i, `<b>${i + 1}</b> ${localize(spot.name)}`, 'row')).join('')}
    </div>
  </div>`
}
