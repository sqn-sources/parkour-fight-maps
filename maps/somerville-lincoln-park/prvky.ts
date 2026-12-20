// Soupis skutečných překážek: Lincoln Park, Somerville.
//
// Z tohoto jediného soupisu vzniká herní mapa (index.ts), skutečný plánek
// (plan.ts → plan.svg) i tabulka v README.md. Soubor nepoužívá prohlížeč,
// takže ho jde načíst i v Node.js.
//
// Souřadnice jsou v metrech vůči středu obdélníku opsaného povrchu hřiště:
// +x východ, +z jih, výška nahoru. Sever je skutečný sever.
//
// Původ údajů:
// - obrys betonové plochy a poloha prvků: odměřeno z leteckého snímku Bing
//   (±0,4 m); plocha leží mezi basketbalovým hřištěm a skateparkem (OSM 784089746),
// - výšky: odhad podle délky stínů na leteckém snímku (slunce asi 60° nad obzorem).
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
  [-9.37, -2.9],
  [9.38, -0.25],
  [9.28, 2.9],
  [-9.37, 2.8],
]

/** Plochy jiného povrchu uvnitř obrysu. */
export const zony: { nazev: string; barva: string; x: number; z: number; w: number; d: number }[] = []

/** Vstupy na hřiště. */
export const vstupy: { nazev: string; x: number; z: number }[] = []

/** Povrch hřiště pro plánek. */
export const povrch = { nazev: 'betonová plocha', barva: '#c9c6bd' }

export const prekazky: Prekazka[] = [
  {
    id: 'P01',
    nazev: 'Stupňovitá betonová zeď u basketbalu',
    material: 'beton',
    x: -0.01,
    z: -1.05,
    w: 18.58,
    d: 2.55,
    h: 2.6,
    poloha: 'odhad',
    vyska: 'odhad',
    zdroj: 'letecký snímek Bing',
    dily: [
      piece('panel', -8.52, -2.15, 1.55, 0.35, 2.6),
      piece('panel', -6.82, -1.9, 1.85, 0.35, 1),
      piece('panel', -4.52, -1.55, 2.7, 0.35, 1.2),
      piece('panel', -2.32, -1.25, 1.75, 0.35, 1),
      piece('panel', 0.23, -0.9, 3.4, 0.35, 2.6),
      piece('panel', 2.88, -0.55, 1.85, 0.35, 1),
      piece('panel', 4.38, -0.3, 1.15, 0.35, 2.4),
      piece('panel', 7.13, 0.05, 4.3, 0.35, 1.2),
    ],
  },
  {
    id: 'P02',
    nazev: 'Nízký široký blok',
    material: 'beton',
    x: -7.57,
    z: -0.4,
    w: 1.75,
    d: 2.4,
    h: 0.7,
    poloha: 'odhad',
    vyska: 'odhad',
    zdroj: 'letecký snímek Bing',
    dily: [piece('panel', -7.57, -0.4, 1.75, 2.4, 0.7)],
  },
  {
    id: 'P03',
    nazev: 'Dvojice hrazd',
    material: 'ocel',
    x: -2.57,
    z: 0.4,
    w: 7.6,
    d: 1.5,
    h: 2.3,
    poloha: 'odhad',
    vyska: 'odhad',
    zdroj: 'letecký snímek Bing',
    dily: [rail(-2.57, -0.35, 7.6, 0, 2.3), rail(-2.57, 1.15, 7.6, 0, 1.5)],
  },
  {
    id: 'P04',
    nazev: 'Malý blok',
    material: 'beton',
    x: 2.73,
    z: 0.35,
    w: 0.6,
    d: 0.9,
    h: 0.8,
    poloha: 'odhad',
    vyska: 'odhad',
    zdroj: 'letecký snímek Bing',
    dily: [piece('panel', 2.73, 0.35, 0.6, 0.9, 0.8)],
  },
  {
    id: 'P05',
    nazev: 'Malý blok',
    material: 'beton',
    x: 4.38,
    z: 0.7,
    w: 0.5,
    d: 1,
    h: 0.9,
    poloha: 'odhad',
    vyska: 'odhad',
    zdroj: 'letecký snímek Bing',
    dily: [piece('panel', 4.38, 0.7, 0.5, 1, 0.9)],
  },
  {
    id: 'P06',
    nazev: 'Úzký sloupek',
    material: 'beton',
    x: 5.68,
    z: 0.7,
    w: 0.3,
    d: 0.7,
    h: 0.6,
    poloha: 'odhad',
    vyska: 'odhad',
    zdroj: 'letecký snímek Bing',
    dily: [piece('panel', 5.68, 0.7, 0.3, 0.7, 0.6)],
  },
  {
    id: 'P07',
    nazev: 'Blok u východního okraje',
    material: 'beton',
    x: 7.28,
    z: 1.4,
    w: 1.4,
    d: 1.6,
    h: 1,
    poloha: 'odhad',
    vyska: 'odhad',
    zdroj: 'letecký snímek Bing',
    dily: [piece('panel', 7.28, 1.4, 1.4, 1.6, 1)],
  },
  {
    id: 'P08',
    nazev: 'Nízká obruba ke skateparku',
    material: 'beton',
    x: 3.78,
    z: 2.25,
    w: 4.7,
    d: 0.35,
    h: 0.45,
    poloha: 'odhad',
    vyska: 'odhad',
    zdroj: 'letecký snímek Bing',
    dily: [piece('panel', 3.78, 2.25, 4.7, 0.35, 0.45)],
  },
]
