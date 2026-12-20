// Soupis skutečných překážek: Penzer Park, Langley.
//
// Z tohoto jediného soupisu vzniká herní mapa (index.ts), skutečný plánek
// (plan.ts → plan.svg) i tabulka v README.md. Soubor nepoužívá prohlížeč,
// takže ho jde načíst i v Node.js.
//
// Souřadnice jsou v metrech, měřítko 1 : 1: +x východ, +z jih, výška nahoru.
// Sever je skutečný sever. Počátek x leží na prvním bloku číslované trasy,
// počátek z uprostřed hřiště.
//
// Původ údajů:
// - obrys pryžové plochy: OpenStreetMap, cesta 1043526470 (924 m², odpovídá
//   10 000 sq ft z údajů projektanta), ověřeno na leteckém snímku Bing,
// - poloha a půdorys prvků: odměřeno z leteckého snímku Bing (±0,5 m), prvky
//   hlavní části jsou ve skutečnosti natočené o 26,6° a ve hře srovnané do os,
// - výšky: odhad podle délky stínů na leteckém snímku.
import { piece, rail, type Equipment } from '#sdk'

export type Jistota = 'doloženo' | 'odhad' | 'neznámé' | 'pouze ve hře'

export type Prekazka = {
  id: string
  nazev: string
  material: string
  /** Opsaný obdélník a nejvyšší bod v metrech. */
  x: number
  z: number
  w: number
  d: number
  h: number
  poloha: Jistota
  vyska: Jistota
  zdroj: string
  /** Herní model překážky. */
  dily: Equipment[]
}

/** Blok zavěšený ve výšce, např. horní trám rámu. */
export function lifted(
  kind: Equipment['kind'],
  x: number,
  z: number,
  w: number,
  d: number,
  top: number,
  bottom: number,
) {
  return { ...piece(kind, x, z, w, d, top), bottom }
}

/** Číslo trasy na skutečném prvku. */
function step(e: Equipment, n: number): Equipment {
  e.number = n
  return e
}

/** Obrys skutečného povrchu hřiště. */
export const obrys: [number, number][] = [
  [-1.63, 13.97],
  [1.1, 15.13],
  [4.8, 15.18],
  [9.67, 13.29],
  [12.38, 10.38],
  [13.92, 6.85],
  [14.63, 2.71],
  [14.22, -0.99],
  [12.29, -4.94],
  [8.16, -8.05],
  [2.73, -10.75],
  [-4.39, -13.32],
  [-10.45, -14.57],
  [-13.39, -15.12],
  [-18.56, -15.17],
  [-24.01, -14.69],
  [-29.26, -13.8],
  [-35.81, -11.94],
  [-38.58, -10.92],
  [-39.87, -9.98],
  [-40.82, -8.64],
  [-41.09, -6.87],
  [-40.83, -5.1],
  [-39.71, -3.81],
  [-38.66, -3.31],
  [-37.64, -2.76],
  [-35.32, -2.65],
  [-32.51, -3.15],
  [-28.95, -3.29],
  [-25.51, -3.19],
  [-22.3, -2.63],
  [-19.02, -1.49],
  [-15.97, 0.44],
  [-13.56, 2.4],
  [-10.12, 5.69],
  [-8.27, 8.24],
  [-5.89, 10.7],
  [-3.72, 12.65],
]

/** Plochy jiného povrchu uvnitř obrysu. */
export const zony: { nazev: string; barva: string; x: number; z: number; w: number; d: number }[] = [
  { nazev: 'zapuštěná trampolína', barva: '#6a5f5a', x: -18.85, z: -4.66, w: 3.2, d: 3.2 },
]

/** Vstupy na hřiště. */
export const vstupy: { nazev: string; x: number; z: number }[] = []

/** Sousední plochy v parku podle leteckého snímku (jen povrch, bez prvků). */
export const okoli: { nazev: string; barva: string; body: [number, number][] }[] = []

/** Cesty v parku podle leteckého snímku. */
export const cesty: { sirka: number; body: [number, number][] }[] = []

/** Povrch hřiště. */
export const povrch = { nazev: 'pryžová dopadová plocha (obrys z OSM)', barva: '#45474b' }

export const prekazky: Prekazka[] = [
  {
    id: 'P01',
    nazev: 'Skupina cedrových kůlů (dětská zóna)',
    material: 'žlutý cedr',
    x: -34.55,
    z: -7.56,
    w: 4.45,
    d: 4.54,
    h: 0.9,
    poloha: 'odhad',
    vyska: 'odhad',
    zdroj: 'letecký snímek Bing + obrys OSM',
    dily: [
      piece('post', -36, -8.91, 0.35, 0.35, 0.5),
      piece('post', -33.65, -9.66, 0.35, 0.35, 0.7),
      piece('post', -36.6, -6.66, 0.35, 0.35, 0.9),
      piece('post', -34.2, -7.26, 0.35, 0.35, 0.6),
      piece('post', -32.5, -6.41, 0.35, 0.35, 0.8),
      piece('post', -34.85, -5.47, 0.35, 0.35, 0.5),
    ],
  },
  {
    id: 'P02',
    nazev: 'Cedrová zídka',
    material: 'žlutý cedr',
    x: -28.65,
    z: -8.76,
    w: 4.65,
    d: 0.4,
    h: 1.6,
    poloha: 'odhad',
    vyska: 'odhad',
    zdroj: 'letecký snímek Bing + obrys OSM',
    dily: [piece('beam', -28.65, -8.76, 4.65, 0.4, 1.6)],
  },
  {
    id: 'P03',
    nazev: 'Trubkový rám',
    material: 'ocel',
    x: -24.85,
    z: -10.14,
    w: 2.4,
    d: 4.65,
    h: 1.4,
    poloha: 'odhad',
    vyska: 'odhad',
    zdroj: 'letecký snímek Bing + obrys OSM',
    dily: [rail(-24.85, -12.41, 2.4, 0, 1.4), rail(-24.85, -7.86, 2.4, 0, 1.4)],
  },
  {
    id: 'P04',
    nazev: 'Tři rovnoběžné cedrové trámy',
    material: 'žlutý cedr',
    x: -17.75,
    z: -10.71,
    w: 5.2,
    d: 3.65,
    h: 1,
    poloha: 'odhad',
    vyska: 'odhad',
    zdroj: 'letecký snímek Bing + obrys OSM',
    dily: [
      piece('beam', -20.15, -10.71, 0.4, 3.65, 1),
      piece('beam', -17.75, -10.71, 0.4, 3.65, 1),
      piece('beam', -15.35, -10.71, 0.4, 3.65, 1),
    ],
  },
  {
    id: 'P05',
    nazev: 'Vysoký cedrový blok',
    material: 'žlutý cedr',
    x: -11.6,
    z: -10.41,
    w: 2.35,
    d: 4.05,
    h: 2.8,
    poloha: 'odhad',
    vyska: 'odhad',
    zdroj: 'letecký snímek Bing + obrys OSM',
    dily: [piece('beam', -11.6, -10.41, 2.35, 4.05, 2.8)],
  },
  {
    id: 'P06',
    nazev: 'Rám s vysokou hrazdou',
    material: 'ocel',
    x: -3.05,
    z: -9.41,
    w: 5.1,
    d: 0.1,
    h: 2.3,
    poloha: 'odhad',
    vyska: 'odhad',
    zdroj: 'letecký snímek Bing + obrys OSM',
    dily: [rail(-3.05, -9.41, 5.1, 0, 2.3)],
  },
  {
    id: 'P07',
    nazev: 'Dvojice plošin',
    material: 'žlutý cedr',
    x: -5.07,
    z: -3.54,
    w: 2.75,
    d: 3.94,
    h: 2.4,
    poloha: 'odhad',
    vyska: 'odhad',
    zdroj: 'letecký snímek Bing + obrys OSM',
    dily: [step(piece('beam', -5.5, -4.66, 1.9, 1.7, 2.4), 3), piece('beam', -4.6, -3.02, 1.8, 2.9, 2)],
  },
  {
    id: 'P08',
    nazev: 'Hrazda ve tvaru L',
    material: 'ocel',
    x: -8.9,
    z: 0.43,
    w: 3.2,
    d: 3.05,
    h: 1.8,
    poloha: 'odhad',
    vyska: 'odhad',
    zdroj: 'letecký snímek Bing + obrys OSM',
    dily: [rail(-10.45, 0.43, 0, 3.05, 1.8), rail(-8.6, -0.17, 2.6, 0, 1.8)],
  },
  {
    id: 'P09',
    nazev: 'Balanční trám',
    material: 'žlutý cedr',
    x: -5.55,
    z: 2.38,
    w: 0.4,
    d: 4.5,
    h: 1,
    poloha: 'odhad',
    vyska: 'odhad',
    zdroj: 'letecký snímek Bing + obrys OSM',
    dily: [step(piece('beam', -5.55, 2.38, 0.4, 4.5, 1), 4)],
  },
  {
    id: 'P10',
    nazev: 'Vyšší balanční trám',
    material: 'žlutý cedr',
    x: -2.7,
    z: 1.98,
    w: 0.45,
    d: 4.5,
    h: 1.3,
    poloha: 'odhad',
    vyska: 'odhad',
    zdroj: 'letecký snímek Bing + obrys OSM',
    dily: [step(piece('beam', -2.7, 1.98, 0.45, 4.5, 1.3), 2)],
  },
  {
    id: 'P11',
    nazev: 'Nízký špalek',
    material: 'žlutý cedr',
    x: -9.4,
    z: 2.53,
    w: 1.3,
    d: 0.4,
    h: 0.6,
    poloha: 'odhad',
    vyska: 'odhad',
    zdroj: 'letecký snímek Bing + obrys OSM',
    dily: [step(piece('beam', -9.4, 2.53, 1.3, 0.4, 0.6), 5)],
  },
  {
    id: 'P12',
    nazev: 'Nízký špalek',
    material: 'žlutý cedr',
    x: -4.4,
    z: 4.14,
    w: 1.4,
    d: 0.4,
    h: 0.6,
    poloha: 'odhad',
    vyska: 'odhad',
    zdroj: 'letecký snímek Bing + obrys OSM',
    dily: [step(piece('beam', -4.4, 4.14, 1.4, 0.4, 0.6), 6)],
  },
  {
    id: 'P13',
    nazev: 'Síť cedrových zídek',
    material: 'žlutý cedr',
    x: 0.97,
    z: 3.59,
    w: 8.75,
    d: 5.31,
    h: 1.6,
    poloha: 'odhad',
    vyska: 'odhad',
    zdroj: 'letecký snímek Bing + obrys OSM',
    dily: [
      step(piece('beam', -0.3, 1.08, 2.1, 0.3, 1.4), 9),
      step(piece('beam', 0.65, 4.93, 5.55, 0.3, 1.2), 8),
      step(piece('beam', -2.35, 6.09, 2.1, 0.3, 0.8), 7),
      step(piece('beam', 3.65, 2.28, 2.4, 0.3, 1.6), 10),
      step(piece('beam', 4.6, 5.39, 1.5, 0.3, 0.8), 11),
    ],
  },
  {
    id: 'P14',
    nazev: 'Široké prkno',
    material: 'žlutý cedr',
    x: 0,
    z: 7.34,
    w: 1.2,
    d: 4.4,
    h: 0.5,
    poloha: 'odhad',
    vyska: 'odhad',
    zdroj: 'letecký snímek Bing + obrys OSM',
    dily: [step(piece('beam', 0, 7.34, 1.2, 4.4, 0.5), 1)],
  },
  {
    id: 'P15',
    nazev: 'Široký nízký trám',
    material: 'žlutý cedr',
    x: 7.15,
    z: 4.03,
    w: 4.25,
    d: 1.3,
    h: 0.9,
    poloha: 'odhad',
    vyska: 'odhad',
    zdroj: 'letecký snímek Bing + obrys OSM',
    dily: [step(piece('beam', 7.15, 4.03, 4.25, 1.3, 0.9), 12)],
  },
  {
    id: 'P16',
    nazev: 'Malý blok',
    material: 'žlutý cedr',
    x: 8.95,
    z: 2.98,
    w: 1.6,
    d: 0.6,
    h: 0.6,
    poloha: 'odhad',
    vyska: 'odhad',
    zdroj: 'letecký snímek Bing + obrys OSM',
    dily: [piece('beam', 8.95, 2.98, 1.6, 0.6, 0.6)],
  },
  {
    id: 'P17',
    nazev: 'Plošina se zábradlím',
    material: 'žlutý cedr, ocel',
    x: 7.5,
    z: -3.07,
    w: 6.3,
    d: 2.8,
    h: 2.6,
    poloha: 'odhad',
    vyska: 'odhad',
    zdroj: 'letecký snímek Bing + obrys OSM',
    dily: [piece('beam', 5.65, -3.07, 2.6, 2.8, 2.6), rail(8.95, -2.72, 3.4, 0, 1.1)],
  },
  {
    id: 'P18',
    nazev: 'Hrazda u plošiny',
    material: 'ocel',
    x: 3.5,
    z: -5.72,
    w: 2.8,
    d: 0.1,
    h: 2,
    poloha: 'odhad',
    vyska: 'odhad',
    zdroj: 'letecký snímek Bing + obrys OSM',
    dily: [rail(3.5, -5.72, 2.8, 0, 2)],
  },
  {
    id: 'P19',
    nazev: 'Nízký trám na okraji',
    material: 'žlutý cedr',
    x: 5.05,
    z: 8.93,
    w: 0.3,
    d: 2.2,
    h: 0.6,
    poloha: 'odhad',
    vyska: 'odhad',
    zdroj: 'letecký snímek Bing + obrys OSM',
    dily: [piece('beam', 5.05, 8.93, 0.3, 2.2, 0.6)],
  },
]

export const dily: Equipment[] = prekazky.flatMap((p) => p.dily)

/** Číslovaná trasa po skutečných prvcích. */
export const trasa: Equipment[] = dily
  .filter((e) => e.number !== undefined)
  .sort((a, b) => a.number! - b.number!)
