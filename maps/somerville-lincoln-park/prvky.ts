// Soupis skutečných překážek: Lincoln Park, Somerville.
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

/** Číslo trasy na skutečném prvku. */
function step(e: Equipment, n: number): Equipment {
  e.number = n
  return e
}

/** Obrys skutečného povrchu hřiště. */
export const obrys: [number, number][] = [
  [-16.65, -2.9],
  [2.1, -0.25],
  [2, 2.9],
  [-16.65, 2.8],
]

/** Plochy jiného povrchu uvnitř obrysu. */
export const zony: { nazev: string; barva: string; x: number; z: number; w: number; d: number }[] = []

/** Vstupy na hřiště. */
export const vstupy: { nazev: string; x: number; z: number }[] = []

/** Sousední plochy v parku podle leteckého snímku (jen povrch, bez prvků). */
export const okoli: { nazev: string; barva: string; body: [number, number][] }[] = [
  {
    nazev: 'okraj basketbalového hřiště',
    barva: '#8fa58f',
    body: [
      [-18.45, -22],
      [6.55, -22],
      [6.55, 0],
      [2.1, -0.25],
      [-16.65, -2.9],
      [-18.45, -3.1],
    ],
  },
  {
    nazev: 'basketbalové hřiště',
    barva: '#8fa9c9',
    body: [
      [-13.55, -21.4],
      [3.25, -21.4],
      [3.25, -3.4],
      [-13.55, -3.4],
    ],
  },
  {
    nazev: 'skatepark',
    barva: '#d2cec6',
    body: [
      [-25.05, 3],
      [1.95, 3],
      [3.45, 8],
      [-0.55, 14],
      [-8.55, 18.3],
      [-16.55, 17],
      [-22.55, 12],
    ],
  },
]

/** Cesty v parku podle leteckého snímku. */
export const cesty: { sirka: number; body: [number, number][] }[] = [
  {
    sirka: 2.6,
    body: [
      [-48.35, 9.7],
      [-38.55, 9],
      [-26.65, 4.4],
      [-22.05, -2.1],
      [-20.05, -12],
      [-16.85, -21.2],
    ],
  },
]

/** Povrch hřiště. */
export const povrch = { nazev: 'betonová plocha', barva: '#c9c6bd' }

export const prekazky: Prekazka[] = [
  {
    id: 'P01',
    nazev: 'Stupňovitá betonová zeď u basketbalu',
    material: 'beton',
    x: -7.29,
    z: -1.05,
    w: 18.58,
    d: 2.55,
    h: 2.6,
    poloha: 'odhad',
    vyska: 'odhad',
    zdroj: 'letecký snímek Bing',
    dily: [
      step(piece('panel', -15.8, -2.15, 1.55, 0.35, 2.6), 10),
      piece('panel', -14.1, -1.9, 1.85, 0.35, 1),
      step(piece('panel', -11.8, -1.55, 2.7, 0.35, 1.2), 9),
      step(piece('panel', -9.6, -1.25, 1.75, 0.35, 1), 11),
      step(piece('panel', -7.05, -0.9, 3.4, 0.35, 2.6), 3),
      step(piece('panel', -4.4, -0.55, 1.85, 0.35, 1), 8),
      step(piece('panel', -2.9, -0.3, 1.15, 0.35, 2.4), 4),
      step(piece('panel', -0.15, 0.05, 4.3, 0.35, 1.2), 5),
    ],
  },
  {
    id: 'P02',
    nazev: 'Nízký široký blok',
    material: 'beton',
    x: -14.85,
    z: -0.4,
    w: 1.75,
    d: 2.4,
    h: 0.7,
    poloha: 'odhad',
    vyska: 'odhad',
    zdroj: 'letecký snímek Bing',
    dily: [step(piece('panel', -14.85, -0.4, 1.75, 2.4, 0.7), 12)],
  },
  {
    id: 'P03',
    nazev: 'Dvojice hrazd',
    material: 'ocel',
    x: -9.85,
    z: 0.4,
    w: 7.6,
    d: 1.6,
    h: 2.3,
    poloha: 'odhad',
    vyska: 'odhad',
    zdroj: 'letecký snímek Bing',
    dily: [rail(-9.85, -0.35, 7.6, 0, 2.3), rail(-9.85, 1.15, 7.6, 0, 1.5)],
  },
  {
    id: 'P04',
    nazev: 'Malý blok',
    material: 'beton',
    x: -4.55,
    z: 0.35,
    w: 0.6,
    d: 0.9,
    h: 0.8,
    poloha: 'odhad',
    vyska: 'odhad',
    zdroj: 'letecký snímek Bing',
    dily: [step(piece('panel', -4.55, 0.35, 0.6, 0.9, 0.8), 6)],
  },
  {
    id: 'P05',
    nazev: 'Malý blok',
    material: 'beton',
    x: -2.9,
    z: 0.7,
    w: 0.5,
    d: 1,
    h: 0.9,
    poloha: 'odhad',
    vyska: 'odhad',
    zdroj: 'letecký snímek Bing',
    dily: [step(piece('panel', -2.9, 0.7, 0.5, 1, 0.9), 2)],
  },
  {
    id: 'P06',
    nazev: 'Úzký sloupek',
    material: 'beton',
    x: -1.6,
    z: 0.7,
    w: 0.3,
    d: 0.7,
    h: 0.6,
    poloha: 'odhad',
    vyska: 'odhad',
    zdroj: 'letecký snímek Bing',
    dily: [piece('panel', -1.6, 0.7, 0.3, 0.7, 0.6)],
  },
  {
    id: 'P07',
    nazev: 'Blok u východního okraje',
    material: 'beton',
    x: 0,
    z: 1.4,
    w: 1.4,
    d: 1.6,
    h: 1,
    poloha: 'odhad',
    vyska: 'odhad',
    zdroj: 'letecký snímek Bing',
    dily: [step(piece('panel', 0, 1.4, 1.4, 1.6, 1), 1)],
  },
  {
    id: 'P08',
    nazev: 'Nízká obruba ke skateparku',
    material: 'beton',
    x: -3.5,
    z: 2.25,
    w: 4.7,
    d: 0.35,
    h: 0.45,
    poloha: 'odhad',
    vyska: 'odhad',
    zdroj: 'letecký snímek Bing',
    dily: [step(piece('panel', -3.5, 2.25, 4.7, 0.35, 0.45), 7)],
  },
]

export const dily: Equipment[] = prekazky.flatMap((p) => p.dily)

/** Číslovaná trasa po skutečných prvcích. */
export const trasa: Equipment[] = dily
  .filter((e) => e.number !== undefined)
  .sort((a, b) => a.number! - b.number!)
