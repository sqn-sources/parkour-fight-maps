// Soupis skutečných překážek: Furuset, Oslo.
//
// Z tohoto jediného soupisu vzniká herní mapa (index.ts), skutečný plánek
// (plan.ts → plan.svg) i tabulka v README.md. Soubor nepoužívá prohlížeč,
// takže ho jde načíst i v Node.js.
//
// Souřadnice jsou v metrech vůči středu obdélníku opsaného povrchu hřiště:
// +x východ, +z jih, výška nahoru. Sever je skutečný sever.
//
// Původ údajů:
// - obrys štěrkové plochy a poloha prvků: odměřeno z leteckého snímku Bing
//   (±0,5 m); poloha souhlasí s body „Furuset parkourpark“ a sport=parkour v OSM,
// - výšky: odhad podle délky stínů a perspektivy lešení na leteckém snímku.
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
  [-8.25, -8.17],
  [2.9, -8.52],
  [8, -4.42],
  [8.25, 3.83],
  [5.8, 4.98],
  [5.8, 8.18],
  [-3.25, 8.52],
  [-5.05, 3.63],
  [-2.9, 0.73],
  [-6.95, -3.27],
]

/** Plochy jiného povrchu uvnitř obrysu. */
export const zony: { nazev: string; barva: string; x: number; z: number; w: number; d: number }[] = []

/** Vstupy na hřiště. */
export const vstupy: { nazev: string; x: number; z: number }[] = []

/** Povrch hřiště pro plánek. */
export const povrch = { nazev: 'štěrkový dopadový povrch', barva: '#d8cba4' }

export const prekazky: Prekazka[] = [
  {
    id: 'P01',
    nazev: 'Ocelové lešení s hrazdami v několika výškách',
    material: 'ocel',
    x: 1.58,
    z: -1.84,
    w: 8.6,
    d: 6.15,
    h: 3,
    poloha: 'odhad',
    vyska: 'odhad',
    zdroj: 'letecký snímek Bing',
    dily: [
      rail(1.75, -2.37, 6.05, 0, 2.6),
      rail(2.2, -0.87, 5.6, 0, 2),
      rail(1.3, 0.88, 2.35, 0, 1.4),
      rail(3.85, 0.08, 2.95, 0, 1.6),
      rail(4.3, 1.23, 3.15, 0, 1),
      rail(0, -4.92, 5.45, 0, 3),
    ],
  },
  {
    id: 'P02',
    nazev: 'Skupina vysokých kůlů',
    material: 'dřevo',
    x: -2.08,
    z: 2.76,
    w: 5.05,
    d: 2.15,
    h: 3,
    poloha: 'odhad',
    vyska: 'odhad',
    zdroj: 'letecký snímek Bing',
    dily: [
      piece('post', -4.45, 3.68, 0.3, 0.3, 2.6),
      piece('post', -3.35, 2.38, 0.3, 0.3, 2.2),
      piece('post', -1.3, 3.52, 0.3, 0.3, 2.8),
      piece('post', -0.25, 1.83, 0.3, 0.3, 2.4),
      piece('post', 0.3, 3.63, 0.3, 0.3, 3),
    ],
  },
]
