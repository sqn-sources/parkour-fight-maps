// Vzorová mapa: skutečné hřiště popsané jen daty.
//
// defineCourt() z deklarativního popisu postaví celou mapu: povrch hřiště,
// skutečné prvky (zídky, hrazdy, kladiny), číslovanou trasu po věžích,
// odrazové desky, park se stromy a plot. Stačí změřit prvky na hřišti.
//
// Souřadnice jsou v metrech: x roste na východ, z na jih, výška nahoru.
import { defineCourt, piece, rail, type Equipment, type SceneryContext, type Step } from '#sdk'

// Skutečné prvky hřiště vůči jeho středu. Hra je kvůli věžím zvětší 5×.
//   piece(druh, x, z, šířka, hloubka, výška)
//   rail(x, z, délka ve směru x, délka ve směru z, výška) – jedna z délek je 0
const training: Equipment[] = [
  piece('panel', 0, 0, 2.4, 2.4, 1.8),
  piece('vault', -3, 1.5, 1.6, 0.5, 1.1),
  piece('slope', 3, 2, 1.8, 1.2, 0.9),
  piece('beam', -1.5, -3, 3, 0.4, 0.5),
  rail(3.5, -2, 3, 0, 2.3),
  rail(3.5, -0.5, 3, 0, 1.2),
]

// Číslovaná trasa: střed věže, výška plochy a volitelně rozměry (výchozí 5,8 × 5,8 m).
// Mezi středy věží nech nejvýš 8 m a stoupání nejvýš ~2,3 m na skok.
const route: Step[] = [
  [0, 20, 1.05, 3.8, 2.4],
  [0, 12, 3],
  [8, 12, 5],
  [8, 4, 7],
  [8, -4, 9],
  [0, -4, 10.5, 7, 7],
  [-8, -4, 8.6],
  [-8, -12, 6.4],
  [-8, -20, 4.2],
  [0, -20, 2],
]

// Volitelné: budovy a další dominanty za plotem. Kolize přidej do solids.
function scenery({ batch: b, court }: SceneryContext) {
  const z = -court.bounds.z - 18
  b.box(0, 5, z, 30, 10, 12, 0xd8cdb4) // škola
  b.hip(0, 11.6, z, 32, 3.2, 13, 0x8d4a35) // střecha
  for (let i = -6; i <= 6; i++) b.box(i * 2.2, 5.5, z + 6.02, 1.3, 1.6, 0.06, 0x4d5a60) // okna
}

export default defineCourt({
  id: 'moje-hriste',
  // Texty pro hráče píšeš anglicky. Překlady jsou volitelné: { en: '…', cs: '…', de: '…' }.
  name: 'My park',
  city: { en: 'City', cs: 'Město' },
  description: { en: 'Short description for the menu', cs: 'Krátký popis hřiště do menu' },
  author: 'Tvoje jméno',
  shape: 'rect',
  size: [6, 5], // poloviční šířka a hloubka skutečného povrchu v metrech
  training,
  trainingAt: [-14, 10], // kde na zvětšeném hřišti leží skutečné prvky
  route,
  sideRuns: [[18, -12, 1, 1, 9]], // vysoká boční trasa s odrazovou deskou
  starter: 'slope',
  towers: { facades: [0xa7a39a, 0x8f8b83], pitch: 1.2 },
  colors: { lawn: '#7f9a4d', surface: '#c47a5a', edge: '#8f6a52', plan: '#cf8466', menuGrass: '#5f8a5a' },
  trees: {
    seed: 1234,
    height: 6,
    menu: [
      [-8, -8],
      [6, -9],
      [-10, 2],
    ],
  },
  scenery,
})
