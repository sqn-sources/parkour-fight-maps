// Soupis skutečných překážek: Amager Strandpark, Kodaň.
//
// Z tohoto jediného soupisu vzniká herní mapa (index.ts), skutečný plánek
// (plan.ts → plan.svg) i tabulka v README.md. Soubor nepoužívá prohlížeč,
// takže ho jde načíst i v Node.js.
//
// Souřadnice jsou v metrech, měřítko 1 : 1: +x východ, +z jih, výška nahoru.
// Sever je skutečný sever. Počátek x leží na prvním bloku číslované trasy,
// počátek z 3 m jižně od něj.
//
// Původ údajů:
// - poloha: bod „Parkour spot“ v OSM (uzel 4241799350) u promenády,
// - obrys pískové plochy a půdorys prvků: odměřeno z leteckého snímku Bing
//   (±0,5 m); stěny jsou na snímku jen tenké čáry se stíny,
// - výšky: odhad podle délky stínů vůči zídce promenády.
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
  [-2.6, -8.56],
  [3.94, -9.07],
  [14, 4.02],
  [14.5, 13.07],
  [2.68, 15.84],
  [-0.09, 6.03],
]

/** Plochy jiného povrchu uvnitř obrysu. */
export const zony: { nazev: string; barva: string; x: number; z: number; w: number; d: number }[] = []

/** Vstupy na hřiště. */
export const vstupy: { nazev: string; x: number; z: number }[] = []

/** Sousední plochy v parku podle leteckého snímku (jen povrch, bez prvků). */
export const okoli: { nazev: string; barva: string; body: [number, number][] }[] = [
  {
    nazev: 'trávník za promenádou',
    barva: '#7d9455',
    body: [
      [-110.4, -110.95],
      [-14.9, -110.95],
      [-10.9, 119.05],
      [-110.4, 119.05],
    ],
  },
  {
    nazev: 'betonová promenáda',
    barva: '#c9c8c2',
    body: [
      [-14.9, -110.95],
      [-3.2, -110.95],
      [1.2, 119.05],
      [-10.9, 119.05],
    ],
  },
]

/** Cesty v parku podle leteckého snímku. */
export const cesty: { sirka: number; body: [number, number][] }[] = []

/** Povrch hřiště. */
export const povrch = { nazev: 'písek s ohraničenou parkourovou plochou', barva: '#d9cdb2' }

export const prekazky: Prekazka[] = [
  {
    id: 'P01',
    nazev: 'Nízký blok',
    material: 'beton',
    x: 0,
    z: -3,
    w: 1.2,
    d: 1.6,
    h: 0.9,
    poloha: 'odhad',
    vyska: 'odhad',
    zdroj: 'letecký snímek Bing',
    dily: [step(piece('vault', 0, -3, 1.2, 1.6, 0.9), 1)],
  },
  {
    id: 'P02',
    nazev: 'Dlouhá stěna',
    material: 'beton',
    x: 7.6,
    z: 1.25,
    w: 0.4,
    d: 6.6,
    h: 1.8,
    poloha: 'odhad',
    vyska: 'odhad',
    zdroj: 'letecký snímek Bing',
    dily: [piece('panel', 7.6, 1.25, 0.4, 6.6, 1.8)],
  },
  {
    id: 'P03',
    nazev: 'Krátká stěna',
    material: 'beton',
    x: 9.26,
    z: 8.47,
    w: 0.4,
    d: 1.4,
    h: 1.8,
    poloha: 'odhad',
    vyska: 'odhad',
    zdroj: 'letecký snímek Bing',
    dily: [piece('panel', 9.26, 8.47, 0.4, 1.4, 1.8)],
  },
  {
    id: 'P04',
    nazev: 'Krátká stěna',
    material: 'beton',
    x: 10.06,
    z: 10.83,
    w: 0.4,
    d: 1.4,
    h: 1.8,
    poloha: 'odhad',
    vyska: 'odhad',
    zdroj: 'letecký snímek Bing',
    dily: [piece('panel', 10.06, 10.83, 0.4, 1.4, 1.8)],
  },
  {
    id: 'P05',
    nazev: 'Stěna u jižního okraje',
    material: 'beton',
    x: 3.32,
    z: 13.45,
    w: 0.4,
    d: 4.2,
    h: 1.8,
    poloha: 'odhad',
    vyska: 'odhad',
    zdroj: 'letecký snímek Bing',
    dily: [piece('panel', 3.32, 13.45, 0.4, 4.2, 1.8)],
  },
]

export const dily: Equipment[] = prekazky.flatMap((p) => p.dily)

/** Číslovaná trasa po skutečných prvcích. */
export const trasa: Equipment[] = dily
  .filter((e) => e.number !== undefined)
  .sort((a, b) => a.number! - b.number!)
