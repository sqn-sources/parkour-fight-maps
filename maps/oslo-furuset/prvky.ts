// Soupis skutečných překážek: Furuset, Oslo.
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

/** Číslo trasy na skutečném prvku. */
function step(e: Equipment, n: number): Equipment {
  e.number = n
  return e
}

/** Obrys skutečného povrchu hřiště. */
export const obrys: [number, number][] = [
  [-16.75, -8.17],
  [-5.6, -8.52],
  [0.5, -4.82],
  [0.5, -2.12],
  [-0.25, 3.83],
  [-2.7, 4.98],
  [-2.7, 8.18],
  [-11.75, 8.52],
  [-13.55, 3.63],
  [-11.4, 0.73],
  [-15.45, -3.27],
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
export const povrch = { nazev: 'štěrkový dopadový povrch', barva: '#d8cba4' }

export const prekazky: Prekazka[] = [
  {
    id: 'P01',
    nazev: 'Ocelové lešení s hrazdami v několika výškách',
    material: 'ocel',
    x: -6.92,
    z: -1.84,
    w: 8.6,
    d: 6.25,
    h: 3,
    poloha: 'odhad',
    vyska: 'odhad',
    zdroj: 'letecký snímek Bing',
    dily: [
      rail(-6.75, -2.37, 6.05, 0, 2.6),
      rail(-6.3, -0.87, 5.6, 0, 2),
      rail(-7.2, 0.88, 2.35, 0, 1.4),
      rail(-4.65, 0.08, 2.95, 0, 1.6),
      rail(-4.2, 1.23, 3.15, 0, 1),
      rail(-8.5, -4.92, 5.45, 0, 3),
    ],
  },
  {
    id: 'P02',
    nazev: 'Skupina vysokých kůlů',
    material: 'dřevo',
    x: -10.57,
    z: 2.76,
    w: 5.05,
    d: 2.15,
    h: 3,
    poloha: 'odhad',
    vyska: 'odhad',
    zdroj: 'letecký snímek Bing',
    dily: [
      piece('post', -12.95, 3.68, 0.3, 0.3, 2.6),
      piece('post', -11.85, 2.38, 0.3, 0.3, 2.2),
      piece('post', -9.8, 3.52, 0.3, 0.3, 2.8),
      piece('post', -8.75, 1.83, 0.3, 0.3, 2.4),
      piece('post', -8.2, 3.63, 0.3, 0.3, 3),
    ],
  },
  {
    id: 'P03',
    nazev: 'Nízký betonový blok nebo lavice u okraje',
    material: 'beton',
    x: 0,
    z: -3.48,
    w: 0.6,
    d: 2.05,
    h: 0.45,
    poloha: 'odhad',
    vyska: 'odhad',
    zdroj: 'letecký snímek Bing',
    dily: [step(piece('vault', 0, -3.48, 0.6, 2.05, 0.45), 1)],
  },
]

export const dily: Equipment[] = prekazky.flatMap((p) => p.dily)

/** Číslovaná trasa po skutečných prvcích. */
export const trasa: Equipment[] = dily
  .filter((e) => e.number !== undefined)
  .sort((a, b) => a.number! - b.number!)
