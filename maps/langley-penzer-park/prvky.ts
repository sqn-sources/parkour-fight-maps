// Soupis skutečných překážek: Penzer Park, Langley.
//
// Z tohoto jediného soupisu vzniká herní mapa (index.ts), skutečný plánek
// (plan.ts → plan.svg) i tabulka v README.md. Soubor nepoužívá prohlížeč,
// takže ho jde načíst i v Node.js.
//
// Souřadnice jsou v metrech vůči středu obdélníku opsaného povrchu hřiště:
// +x východ, +z jih, výška nahoru. Sever je skutečný sever.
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

/** Obrys skutečného povrchu. */
export const obrys: [number, number][] = [
  [11.6, 13.97],
  [14.33, 15.13],
  [18.03, 15.18],
  [22.9, 13.29],
  [25.61, 10.38],
  [27.15, 6.85],
  [27.86, 2.71],
  [27.45, -0.99],
  [25.52, -4.94],
  [21.39, -8.05],
  [15.96, -10.75],
  [8.84, -13.32],
  [2.78, -14.57],
  [-0.16, -15.12],
  [-5.33, -15.17],
  [-10.78, -14.69],
  [-16.03, -13.8],
  [-22.58, -11.94],
  [-25.35, -10.92],
  [-26.64, -9.98],
  [-27.59, -8.64],
  [-27.86, -6.87],
  [-27.6, -5.1],
  [-26.48, -3.81],
  [-25.43, -3.31],
  [-24.41, -2.76],
  [-22.09, -2.65],
  [-19.28, -3.15],
  [-15.72, -3.29],
  [-12.28, -3.19],
  [-9.07, -2.63],
  [-5.79, -1.49],
  [-2.74, 0.44],
  [-0.33, 2.4],
  [3.11, 5.69],
  [4.96, 8.24],
  [7.34, 10.7],
  [9.51, 12.65],
]

/** Plochy jiného povrchu uvnitř obrysu. */
export const zony: { nazev: string; barva: string; x: number; z: number; w: number; d: number }[] = [
  { nazev: 'zapuštěná trampolína', barva: '#6a5f5a', x: -5.62, z: -4.66, w: 3.2, d: 3.2 },
]

/** Vstupy na hřiště. */
export const vstupy: { nazev: string; x: number; z: number }[] = []

/** Povrch hřiště pro plánek. */
export const povrch = { nazev: 'pryžová dopadová plocha (obrys z OSM)', barva: '#45474b' }

export const prekazky: Prekazka[] = [
  {
    id: 'P01',
    nazev: 'Skupina cedrových kůlů (dětská zóna)',
    material: 'žlutý cedr',
    x: -21.32,
    z: -7.56,
    w: 4.45,
    d: 4.54,
    h: 0.9,
    poloha: 'odhad',
    vyska: 'odhad',
    zdroj: 'letecký snímek Bing + obrys OSM',
    dily: [
      piece('post', -22.77, -8.91, 0.35, 0.35, 0.5),
      piece('post', -20.42, -9.66, 0.35, 0.35, 0.7),
      piece('post', -23.37, -6.66, 0.35, 0.35, 0.9),
      piece('post', -20.97, -7.26, 0.35, 0.35, 0.6),
      piece('post', -19.27, -6.41, 0.35, 0.35, 0.8),
      piece('post', -21.62, -5.47, 0.35, 0.35, 0.5),
    ],
  },
  {
    id: 'P02',
    nazev: 'Cedrová zídka',
    material: 'žlutý cedr',
    x: -15.42,
    z: -8.76,
    w: 4.65,
    d: 0.4,
    h: 1.6,
    poloha: 'odhad',
    vyska: 'odhad',
    zdroj: 'letecký snímek Bing + obrys OSM',
    dily: [piece('beam', -15.42, -8.76, 4.65, 0.4, 1.6)],
  },
  {
    id: 'P03',
    nazev: 'Trubkový rám',
    material: 'ocel',
    x: -11.62,
    z: -10.13,
    w: 2.4,
    d: 4.55,
    h: 1.4,
    poloha: 'odhad',
    vyska: 'odhad',
    zdroj: 'letecký snímek Bing + obrys OSM',
    dily: [rail(-11.62, -12.41, 2.4, 0, 1.4), rail(-11.62, -7.86, 2.4, 0, 1.4)],
  },
  {
    id: 'P04',
    nazev: 'Tři rovnoběžné cedrové trámy',
    material: 'žlutý cedr',
    x: -4.52,
    z: -10.71,
    w: 5.2,
    d: 3.65,
    h: 1,
    poloha: 'odhad',
    vyska: 'odhad',
    zdroj: 'letecký snímek Bing + obrys OSM',
    dily: [
      piece('beam', -6.92, -10.71, 0.4, 3.65, 1),
      piece('beam', -4.52, -10.71, 0.4, 3.65, 1),
      piece('beam', -2.12, -10.71, 0.4, 3.65, 1),
    ],
  },
  {
    id: 'P05',
    nazev: 'Vysoký cedrový blok',
    material: 'žlutý cedr',
    x: 1.63,
    z: -10.41,
    w: 2.35,
    d: 4.05,
    h: 2.8,
    poloha: 'odhad',
    vyska: 'odhad',
    zdroj: 'letecký snímek Bing + obrys OSM',
    dily: [piece('beam', 1.63, -10.41, 2.35, 4.05, 2.8)],
  },
  {
    id: 'P06',
    nazev: 'Rám s vysokou hrazdou',
    material: 'ocel',
    x: 10.18,
    z: -9.41,
    w: 5.1,
    d: 0,
    h: 2.3,
    poloha: 'odhad',
    vyska: 'odhad',
    zdroj: 'letecký snímek Bing + obrys OSM',
    dily: [rail(10.18, -9.41, 5.1, 0, 2.3)],
  },
  {
    id: 'P07',
    nazev: 'Dvojice plošin',
    material: 'žlutý cedr',
    x: 8.16,
    z: -3.54,
    w: 2.75,
    d: 3.94,
    h: 2.4,
    poloha: 'odhad',
    vyska: 'odhad',
    zdroj: 'letecký snímek Bing + obrys OSM',
    dily: [piece('beam', 7.73, -4.66, 1.9, 1.7, 2.4), piece('beam', 8.63, -3.02, 1.8, 2.9, 2)],
  },
  {
    id: 'P08',
    nazev: 'Hrazda ve tvaru L',
    material: 'ocel',
    x: 4.35,
    z: 0.43,
    w: 3.15,
    d: 3.05,
    h: 1.8,
    poloha: 'odhad',
    vyska: 'odhad',
    zdroj: 'letecký snímek Bing + obrys OSM',
    dily: [rail(2.78, 0.43, 0, 3.05, 1.8), rail(4.63, -0.17, 2.6, 0, 1.8)],
  },
  {
    id: 'P09',
    nazev: 'Balanční trám',
    material: 'žlutý cedr',
    x: 7.68,
    z: 2.38,
    w: 0.4,
    d: 4.5,
    h: 1,
    poloha: 'odhad',
    vyska: 'odhad',
    zdroj: 'letecký snímek Bing + obrys OSM',
    dily: [piece('beam', 7.68, 2.38, 0.4, 4.5, 1)],
  },
  {
    id: 'P10',
    nazev: 'Vyšší balanční trám',
    material: 'žlutý cedr',
    x: 10.53,
    z: 1.98,
    w: 0.45,
    d: 4.5,
    h: 1.3,
    poloha: 'odhad',
    vyska: 'odhad',
    zdroj: 'letecký snímek Bing + obrys OSM',
    dily: [piece('beam', 10.53, 1.98, 0.45, 4.5, 1.3)],
  },
  {
    id: 'P11',
    nazev: 'Nízký špalek',
    material: 'žlutý cedr',
    x: 3.83,
    z: 2.53,
    w: 1.3,
    d: 0.4,
    h: 0.6,
    poloha: 'odhad',
    vyska: 'odhad',
    zdroj: 'letecký snímek Bing + obrys OSM',
    dily: [piece('beam', 3.83, 2.53, 1.3, 0.4, 0.6)],
  },
  {
    id: 'P12',
    nazev: 'Nízký špalek',
    material: 'žlutý cedr',
    x: 8.83,
    z: 4.14,
    w: 1.4,
    d: 0.4,
    h: 0.6,
    poloha: 'odhad',
    vyska: 'odhad',
    zdroj: 'letecký snímek Bing + obrys OSM',
    dily: [piece('beam', 8.83, 4.14, 1.4, 0.4, 0.6)],
  },
  {
    id: 'P13',
    nazev: 'Síť cedrových zídek',
    material: 'žlutý cedr',
    x: 14.2,
    z: 3.59,
    w: 8.75,
    d: 5.31,
    h: 1.6,
    poloha: 'odhad',
    vyska: 'odhad',
    zdroj: 'letecký snímek Bing + obrys OSM',
    dily: [
      piece('beam', 12.93, 1.08, 2.1, 0.3, 1.4),
      piece('beam', 13.88, 4.93, 5.55, 0.3, 1.2),
      piece('beam', 10.88, 6.09, 2.1, 0.3, 0.8),
      piece('beam', 16.88, 2.28, 2.4, 0.3, 1.6),
      piece('beam', 17.83, 5.39, 1.5, 0.3, 0.8),
    ],
  },
  {
    id: 'P14',
    nazev: 'Široké prkno',
    material: 'žlutý cedr',
    x: 13.23,
    z: 7.34,
    w: 1.2,
    d: 4.4,
    h: 0.5,
    poloha: 'odhad',
    vyska: 'odhad',
    zdroj: 'letecký snímek Bing + obrys OSM',
    dily: [piece('beam', 13.23, 7.34, 1.2, 4.4, 0.5)],
  },
  {
    id: 'P15',
    nazev: 'Široký nízký trám',
    material: 'žlutý cedr',
    x: 20.38,
    z: 4.03,
    w: 4.25,
    d: 1.3,
    h: 0.9,
    poloha: 'odhad',
    vyska: 'odhad',
    zdroj: 'letecký snímek Bing + obrys OSM',
    dily: [piece('beam', 20.38, 4.03, 4.25, 1.3, 0.9)],
  },
  {
    id: 'P16',
    nazev: 'Malý blok',
    material: 'žlutý cedr',
    x: 22.18,
    z: 2.98,
    w: 1.6,
    d: 0.6,
    h: 0.6,
    poloha: 'odhad',
    vyska: 'odhad',
    zdroj: 'letecký snímek Bing + obrys OSM',
    dily: [piece('beam', 22.18, 2.98, 1.6, 0.6, 0.6)],
  },
  {
    id: 'P17',
    nazev: 'Plošina se zábradlím',
    material: 'žlutý cedr, ocel',
    x: 20.73,
    z: -3.07,
    w: 6.3,
    d: 2.8,
    h: 2.6,
    poloha: 'odhad',
    vyska: 'odhad',
    zdroj: 'letecký snímek Bing + obrys OSM',
    dily: [piece('beam', 18.88, -3.07, 2.6, 2.8, 2.6), rail(22.18, -2.72, 3.4, 0, 1.1)],
  },
  {
    id: 'P18',
    nazev: 'Hrazda u plošiny',
    material: 'ocel',
    x: 16.73,
    z: -5.72,
    w: 2.8,
    d: 0,
    h: 2,
    poloha: 'odhad',
    vyska: 'odhad',
    zdroj: 'letecký snímek Bing + obrys OSM',
    dily: [rail(16.73, -5.72, 2.8, 0, 2)],
  },
  {
    id: 'P19',
    nazev: 'Nízký trám na okraji',
    material: 'žlutý cedr',
    x: 18.28,
    z: 8.93,
    w: 0.3,
    d: 2.2,
    h: 0.6,
    poloha: 'odhad',
    vyska: 'odhad',
    zdroj: 'letecký snímek Bing + obrys OSM',
    dily: [piece('beam', 18.28, 8.93, 0.3, 2.2, 0.6)],
  },
]
