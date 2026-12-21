// Soupis skutečných překážek: Výstaviště, Praha 7.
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
// - obrys: plocha sport=parkour v OSM (cesta 1182020911, 426 m²) zpřesněná
//   podle leteckého snímku Bing,
// - poloha a půdorys prvků: odměřeno z leteckého snímku Bing (±0,5 m), část
//   hřiště zakrývají koruny stromů,
// - výšky: převzaté z předchozí verze mapy a odhadnuté podle stínů.
// Osa x vede podél delší osy hřiště, sever je o 23° pootočený (viz plan.svg).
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
  [-1.4, -3.4],
  [0.45, -4.85],
  [3.2, -5.7],
  [10.8, -4.55],
  [17.35, -6.75],
  [23.65, -6.6],
  [29.5, -4.45],
  [31.15, 0.15],
  [27.55, 2.6],
  [22.75, 5.9],
  [20, 6.75],
  [14.6, 4.4],
  [10.5, 2.7],
  [6.55, 2.2],
  [3.6, 2.55],
  [1.3, 3.65],
  [-0.75, 0.35],
]

/** Plochy jiného povrchu uvnitř obrysu. */
export const zony: { nazev: string; barva: string; x: number; z: number; w: number; d: number }[] = []

/** Vstupy na hřiště. */
export const vstupy: { nazev: string; x: number; z: number }[] = []

/** Sousední plochy v parku podle leteckého snímku (jen povrch, bez prvků). */
export const okoli: { nazev: string; barva: string; body: [number, number][] }[] = []

/** Cesty v parku podle leteckého snímku. */
export const cesty: { sirka: number; body: [number, number][] }[] = []

/** Povrch hřiště. */
export const povrch = { nazev: 'červený tartan', barva: '#a1594b' }

export const prekazky: Prekazka[] = [
  {
    id: 'P01',
    nazev: 'Velká betonová kostka',
    material: 'beton',
    x: 6.7,
    z: -2.6,
    w: 2.5,
    d: 2.5,
    h: 2.45,
    poloha: 'odhad',
    vyska: 'odhad',
    zdroj: 'letecký snímek Bing',
    dily: [step(piece('panel', 6.7, -2.6, 2.5, 2.5, 2.45), 2)],
  },
  {
    id: 'P02',
    nazev: 'Lomená betonová stěna',
    material: 'beton',
    x: 4.2,
    z: -4.5,
    w: 1.8,
    d: 1.6,
    h: 2.54,
    poloha: 'odhad',
    vyska: 'odhad',
    zdroj: 'letecký snímek Bing',
    dily: [
      step(piece('panel', 4.2, -5.1, 1.8, 0.4, 1.76), 9),
      step(piece('panel', 3.5, -4.3, 0.4, 1.2, 2.54), 4),
    ],
  },
  {
    id: 'P03',
    nazev: 'Nízká lomená stěna',
    material: 'beton',
    x: 1.55,
    z: -0.85,
    w: 1.4,
    d: 1.4,
    h: 0.9,
    poloha: 'odhad',
    vyska: 'odhad',
    zdroj: 'letecký snímek Bing',
    dily: [
      step(piece('vault', 1.55, -1.35, 1.4, 0.4, 0.9), 3),
      step(piece('vault', 1.05, -0.65, 0.4, 1, 0.9), 5),
    ],
  },
  {
    id: 'P04',
    nazev: 'Lomená stěna',
    material: 'beton',
    x: 8.85,
    z: -1.4,
    w: 1.5,
    d: 1.6,
    h: 1.36,
    poloha: 'odhad',
    vyska: 'odhad',
    zdroj: 'letecký snímek Bing',
    dily: [
      step(piece('panel', 8.85, -2, 1.5, 0.4, 1.36), 6),
      step(piece('panel', 9.4, -1.2, 0.4, 1.2, 1.36), 8),
    ],
  },
  {
    id: 'P05',
    nazev: 'Lomená stěna',
    material: 'beton',
    x: 8.15,
    z: 0.7,
    w: 1.8,
    d: 1.8,
    h: 1.37,
    poloha: 'odhad',
    vyska: 'odhad',
    zdroj: 'letecký snímek Bing',
    dily: [
      step(piece('panel', 8.15, 1.4, 1.8, 0.4, 1.37), 7),
      step(piece('panel', 7.45, 0.5, 0.4, 1.4, 1.37), 10),
    ],
  },
  {
    id: 'P06',
    nazev: 'Dřevěný rám s hrazdami',
    material: 'ocel a dřevo',
    x: 13.85,
    z: -3,
    w: 3.4,
    d: 1.9,
    h: 2.42,
    poloha: 'odhad',
    vyska: 'odhad',
    zdroj: 'letecký snímek Bing',
    dily: [rail(13.85, -3.9, 3.4, 0, 2.42), rail(13.85, -2.1, 3.4, 0, 2.15)],
  },
  {
    id: 'P07',
    nazev: 'Šikmé dřevěné trámy',
    material: 'dřevo',
    x: 11.55,
    z: 0,
    w: 3.3,
    d: 1.65,
    h: 0.95,
    poloha: 'odhad',
    vyska: 'odhad',
    zdroj: 'letecký snímek Bing',
    dily: [piece('beam', 11.55, -0.6, 3.3, 0.45, 0.52), step(piece('beam', 11.55, 0.6, 3.3, 0.45, 0.95), 11)],
  },
  {
    id: 'P08',
    nazev: 'Nízké hrazdy',
    material: 'ocel',
    x: 16.4,
    z: 2.7,
    w: 2.8,
    d: 1.2,
    h: 0.92,
    poloha: 'odhad',
    vyska: 'odhad',
    zdroj: 'letecký snímek Bing',
    dily: [rail(16.4, 2.15, 2.8, 0, 0.92), rail(16.4, 3.25, 2.8, 0, 0.73)],
  },
  {
    id: 'P09',
    nazev: 'Dřevěné trámy u východního rámu',
    material: 'dřevo',
    x: 17.55,
    z: -3.4,
    w: 3.3,
    d: 0.45,
    h: 1.38,
    poloha: 'odhad',
    vyska: 'odhad',
    zdroj: 'letecký snímek Bing',
    dily: [step(piece('beam', 17.55, -3.4, 3.3, 0.45, 1.38), 12)],
  },
  {
    id: 'P10',
    nazev: 'Dlouhá betonová stěna',
    material: 'beton',
    x: 21.7,
    z: -4.6,
    w: 3.1,
    d: 0.5,
    h: 2.16,
    poloha: 'odhad',
    vyska: 'odhad',
    zdroj: 'letecký snímek Bing',
    dily: [piece('panel', 21.7, -4.6, 3.1, 0.5, 2.16)],
  },
  {
    id: 'P11',
    nazev: 'Lomená stěna u jižního okraje',
    material: 'beton',
    x: 22,
    z: 4.22,
    w: 1.89,
    d: 1.95,
    h: 2.53,
    poloha: 'odhad',
    vyska: 'odhad',
    zdroj: 'letecký snímek Bing',
    dily: [piece('panel', 21.95, 4.95, 1.8, 0.49, 1.84), piece('panel', 22.7, 4.05, 0.49, 1.6, 2.53)],
  },
  {
    id: 'P12',
    nazev: 'Šikmý blok',
    material: 'beton',
    x: 0,
    z: -1.9,
    w: 1.2,
    d: 1.2,
    h: 0.82,
    poloha: 'odhad',
    vyska: 'odhad',
    zdroj: 'letecký snímek Bing',
    dily: [step(piece('slope', 0, -1.9, 1.2, 1.2, 0.82), 1)],
  },
  {
    id: 'P13',
    nazev: 'Šikmý blok',
    material: 'beton',
    x: 1.65,
    z: 1.65,
    w: 1.31,
    d: 1.31,
    h: 1.23,
    poloha: 'odhad',
    vyska: 'odhad',
    zdroj: 'letecký snímek Bing',
    dily: [piece('slope', 1.65, 1.65, 1.31, 1.31, 1.23)],
  },
]

export const dily: Equipment[] = prekazky.flatMap((p) => p.dily)

/** Číslovaná trasa po skutečných prvcích. */
export const trasa: Equipment[] = dily
  .filter((e) => e.number !== undefined)
  .sort((a, b) => a.number! - b.number!)
