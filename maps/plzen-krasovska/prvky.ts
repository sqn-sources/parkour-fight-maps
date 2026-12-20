// Soupis skutečných překážek: Krašovská, Plzeň.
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
// - obrys povrchu: OpenStreetMap, cesta 1097023365 (source=survey), ověřeno
//   na ortofotu Mapy.com z 20. 7. 2022 (délka 44,4 m, šířka 14,1 m na východě),
// - poloha a půdorys prvků: odhad ze snímku z dronu na stránkách provozovatele
//   (2020), srovnaného s obrysem z OSM, přesnost asi ±0,4 m,
// - výšky: odhad z fotek, kde u prvků stojí lidé (výška postavy ~1,7 m).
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
  [-16.1, -2.25],
  [-15.75, 2.7],
  [-13.95, 7.85],
  [28.5, 6.3],
  [28.05, -7.75],
  [9.9, -7.85],
]

/** Plochy jiného povrchu uvnitř obrysu. */
export const zony: { nazev: string; barva: string; x: number; z: number; w: number; d: number }[] = [
  { nazev: 'písek', barva: '#d9c99a', x: 25.6, z: -2.05, w: 5.1, d: 7.65 },
  { nazev: 'písek', barva: '#d9c99a', x: 8.5, z: 1.25, w: 6.8, d: 6.9 },
  { nazev: 'písek', barva: '#d9c99a', x: -1.15, z: 2.1, w: 2.75, d: 2.8 },
]

/** Vstupy na hřiště. */
export const vstupy: { nazev: string; x: number; z: number }[] = [
  { nazev: 'Schody z ulice Krašovská', x: 8.4, z: 7.4 },
]

/** Sousední plochy v parku podle leteckého snímku (jen povrch, bez prvků). */
export const okoli: { nazev: string; barva: string; body: [number, number][] }[] = []

/** Cesty v parku podle leteckého snímku. */
export const cesty: { sirka: number; body: [number, number][] }[] = [
  {
    sirka: 3,
    body: [
      [8.4, 8.2],
      [8.6, 20],
    ],
  },
]

/** Povrch hřiště. */
export const povrch = { nazev: 'červený tartan', barva: '#a85540' }

export const prekazky: Prekazka[] = [
  {
    id: 'P01',
    nazev: 'Ocelová krychle z trubek',
    material: 'ocel',
    x: 22,
    z: 3.65,
    w: 2.45,
    d: 2.5,
    h: 2.2,
    poloha: 'odhad',
    vyska: 'odhad',
    zdroj: 'dron provozovatele 2020 + obrys OSM, fotky provozovatele 2018',
    dily: [rail(22, 2.45, 2.4499999999999997, 0, 2.2), rail(22, 4.85, 2.4499999999999997, 0, 2.2)],
  },
  {
    id: 'P02',
    nazev: 'Ocelová krychle z trubek',
    material: 'ocel',
    x: 19.6,
    z: 2.5,
    w: 2.5,
    d: 2.6,
    h: 2.1,
    poloha: 'odhad',
    vyska: 'odhad',
    zdroj: 'dron provozovatele 2020 + obrys OSM, fotky provozovatele 2018',
    dily: [rail(19.6, 1.25, 2.5, 0, 2.1), rail(19.6, 3.75, 2.5, 0, 2.1)],
  },
  {
    id: 'P03',
    nazev: 'Ocelová krychle z trubek',
    material: 'ocel',
    x: 17.1,
    z: 3.86,
    w: 2.9,
    d: 2.55,
    h: 2.2,
    poloha: 'odhad',
    vyska: 'odhad',
    zdroj: 'dron provozovatele 2020 + obrys OSM, fotky provozovatele 2018',
    dily: [rail(17.1, 2.63, 2.9, 0, 2.2), rail(17.1, 5.08, 2.9, 0, 2.2)],
  },
  {
    id: 'P04',
    nazev: 'Ocelová krychle z trubek',
    material: 'ocel',
    x: 14.65,
    z: 2.66,
    w: 3.1,
    d: 2.65,
    h: 2,
    poloha: 'odhad',
    vyska: 'odhad',
    zdroj: 'dron provozovatele 2020 + obrys OSM, fotky provozovatele 2018',
    dily: [rail(14.65, 1.38, 3.0999999999999996, 0, 2), rail(14.65, 3.93, 3.0999999999999996, 0, 2)],
  },
  {
    id: 'P05',
    nazev: 'Šikmá balanční trubka',
    material: 'ocel',
    x: 25.95,
    z: 5.25,
    w: 3.55,
    d: 0.1,
    h: 0.45,
    poloha: 'odhad',
    vyska: 'odhad',
    zdroj: 'dron provozovatele 2020 + obrys OSM',
    dily: [rail(25.95, 5.25, 3.55, 0, 0.45)],
  },
  {
    id: 'P06',
    nazev: 'Balanční trubka ve tvaru L',
    material: 'ocel',
    x: 25.25,
    z: 1.71,
    w: 2,
    d: 2.63,
    h: 0.5,
    poloha: 'odhad',
    vyska: 'odhad',
    zdroj: 'dron provozovatele 2020 + obrys OSM',
    dily: [rail(24.55, 2, 0, 2.05, 0.5), rail(25.25, 0.45, 2, 0, 0.5)],
  },
  {
    id: 'P07',
    nazev: 'Betonová koule',
    material: 'beton',
    x: 26.5,
    z: 2.9,
    w: 0.5,
    d: 0.5,
    h: 0.5,
    poloha: 'odhad',
    vyska: 'odhad',
    zdroj: 'dron provozovatele 2020 + obrys OSM',
    dily: [piece('print', 26.5, 2.9, 0.5, 0.5, 0.5)],
  },
  {
    id: 'P08',
    nazev: 'Sestava zdí a hrazd',
    material: 'ocel, šedé desky',
    x: 24.05,
    z: -2.04,
    w: 5,
    d: 3.68,
    h: 2.2,
    poloha: 'odhad',
    vyska: 'odhad',
    zdroj: 'dron provozovatele 2020 + obrys OSM, fotky provozovatele 2018',
    dily: [
      rail(23.25, -0.25, 2.3, 0, 2.2),
      step(piece('panel', 24.15, -2.1, 0.7, 1.15, 1.3), 5),
      step(piece('panel', 21.9, -2, 0.7, 1.05, 1.3), 6),
      rail(25.55, -2.6, 2, 0, 1.6),
      step(piece('panel', 24.5, -3.65, 1.4, 0.45, 0.5), 7),
    ],
  },
  {
    id: 'P09',
    nazev: 'Ocelová krychle z trubek',
    material: 'ocel',
    x: 21.8,
    z: -4.74,
    w: 2.2,
    d: 2.35,
    h: 2.1,
    poloha: 'odhad',
    vyska: 'odhad',
    zdroj: 'dron provozovatele 2020 + obrys OSM',
    dily: [rail(21.8, -5.87, 2.1999999999999997, 0, 2.1), rail(21.8, -3.62, 2.1999999999999997, 0, 2.1)],
  },
  {
    id: 'P10',
    nazev: 'Dvojice šedých bloků',
    material: 'šedé desky v ocelovém rámu',
    x: 18.64,
    z: -1.82,
    w: 1.78,
    d: 1.1,
    h: 1.9,
    poloha: 'odhad',
    vyska: 'odhad',
    zdroj: 'dron provozovatele 2020 + obrys OSM, fotky provozovatele 2018',
    dily: [
      step(piece('panel', 19.1, -1.85, 0.85, 1.05, 1), 4),
      step(piece('panel', 18.2, -1.8, 0.9, 1.05, 1.9), 9),
    ],
  },
  {
    id: 'P11',
    nazev: 'Blok s nízkou hrazdou',
    material: 'šedé desky, ocel',
    x: 16.7,
    z: -4.3,
    w: 3.05,
    d: 1.05,
    h: 1,
    poloha: 'odhad',
    vyska: 'odhad',
    zdroj: 'dron provozovatele 2020 + obrys OSM',
    dily: [step(piece('panel', 17.55, -4.3, 1.35, 1.05, 0.9), 8), rail(16, -4.65, 1.65, 0, 1)],
  },
  {
    id: 'P12',
    nazev: 'Dvojice šedých bloků',
    material: 'šedé desky v ocelovém rámu',
    x: 14.45,
    z: -1.95,
    w: 2.25,
    d: 1.6,
    h: 1.7,
    poloha: 'odhad',
    vyska: 'odhad',
    zdroj: 'dron provozovatele 2020 + obrys OSM',
    dily: [
      step(piece('panel', 15.1, -2, 0.95, 1.5, 1.2), 3),
      step(piece('panel', 13.95, -1.9, 1.25, 1.5, 1.7), 10),
    ],
  },
  {
    id: 'P13',
    nazev: 'Šedý blok',
    material: 'šedé desky v ocelovém rámu',
    x: 14.5,
    z: -4.9,
    w: 1.2,
    d: 0.95,
    h: 1,
    poloha: 'odhad',
    vyska: 'odhad',
    zdroj: 'dron provozovatele 2020 + obrys OSM',
    dily: [step(piece('panel', 14.5, -4.9, 1.2, 0.95, 1), 11)],
  },
  {
    id: 'P14',
    nazev: 'Dvojblok u severního okraje',
    material: 'šedé desky v ocelovém rámu',
    x: 10.63,
    z: -5.15,
    w: 2.65,
    d: 1.4,
    h: 1.2,
    poloha: 'odhad',
    vyska: 'odhad',
    zdroj: 'dron provozovatele 2020 + obrys OSM',
    dily: [step(piece('panel', 11.3, -5.2, 1.3, 1.3, 1.2), 12), piece('panel', 9.95, -5.1, 1.3, 1.3, 0.8)],
  },
  {
    id: 'P15',
    nazev: 'Betonová soustava krychlí, nejvyšší rám',
    material: 'světlý pohledový beton',
    x: 7.2,
    z: 2.6,
    w: 3.9,
    d: 3.3,
    h: 3.4,
    poloha: 'odhad',
    vyska: 'odhad',
    zdroj: 'dron provozovatele 2020 + obrys OSM, fotky provozovatele 2018',
    dily: [
      piece('print', 5.41, 1.11, 0.32, 0.32, 3.08),
      piece('print', 5.41, 4.09, 0.32, 0.32, 3.08),
      piece('print', 8.99, 1.11, 0.32, 0.32, 3.08),
      piece('print', 8.99, 4.09, 0.32, 0.32, 3.08),
      lifted('print', 7.2, 1.11, 3.9, 0.32, 3.4, 3.08),
      lifted('print', 5.41, 2.6, 0.32, 2.6599999999999997, 3.4, 3.08),
      step(lifted('print', 7.2, 4.09, 3.9, 0.32, 3.4, 3.08), 2),
      lifted('print', 8.99, 2.6, 0.32, 2.6599999999999997, 3.4, 3.08),
    ],
  },
  {
    id: 'P16',
    nazev: 'Betonová soustava krychlí, střední rám',
    material: 'světlý pohledový beton',
    x: 9.15,
    z: 0.9,
    w: 3.56,
    d: 3.5,
    h: 2.4,
    poloha: 'odhad',
    vyska: 'odhad',
    zdroj: 'dron provozovatele 2020 + obrys OSM, fotky provozovatele 2018',
    dily: [
      piece('print', 7.54, -0.69, 0.32, 0.32, 2.08),
      piece('print', 7.54, 2.49, 0.32, 0.32, 2.08),
      piece('print', 10.77, -0.69, 0.32, 0.32, 2.08),
      piece('print', 10.77, 2.49, 0.32, 0.32, 2.08),
      lifted('print', 9.15, -0.69, 3.55, 0.32, 2.4, 2.08),
      lifted('print', 7.54, 0.9, 0.32, 2.86, 2.4, 2.08),
      lifted('print', 9.15, 2.49, 3.55, 0.32, 2.4, 2.08),
      lifted('print', 10.77, 0.9, 0.32, 2.86, 2.4, 2.08),
    ],
  },
  {
    id: 'P17',
    nazev: 'Betonová soustava krychlí, nízký rám',
    material: 'světlý pohledový beton',
    x: 10.65,
    z: -0.8,
    w: 2.96,
    d: 3.1,
    h: 1.9,
    poloha: 'odhad',
    vyska: 'odhad',
    zdroj: 'dron provozovatele 2020 + obrys OSM, fotky provozovatele 2018',
    dily: [
      piece('print', 9.34, -2.19, 0.32, 0.32, 1.5799999999999998),
      piece('print', 9.34, 0.59, 0.32, 0.32, 1.5799999999999998),
      piece('print', 11.97, -2.19, 0.32, 0.32, 1.5799999999999998),
      piece('print', 11.97, 0.59, 0.32, 0.32, 1.5799999999999998),
      lifted('print', 10.65, -2.19, 2.95, 0.32, 1.9, 1.5799999999999998),
      lifted('print', 9.34, -0.8, 0.32, 2.46, 1.9, 1.5799999999999998),
      lifted('print', 10.65, 0.59, 2.95, 0.32, 1.9, 1.5799999999999998),
      lifted('print', 11.97, -0.8, 0.32, 2.46, 1.9, 1.5799999999999998),
    ],
  },
  {
    id: 'P18',
    nazev: 'Had ze zdí a bloků',
    material: 'šedé desky v ocelovém rámu',
    x: 1.09,
    z: -1.69,
    w: 5.08,
    d: 6.38,
    h: 1.6,
    poloha: 'odhad',
    vyska: 'odhad',
    zdroj: 'dron provozovatele 2020 + obrys OSM',
    dily: [
      piece('panel', 0.65, 1, 2.4, 1, 1.3),
      piece('panel', -0.95, -0.25, 1, 1.45, 1.6),
      piece('panel', -0.85, -1.9, 1, 1.85, 1.2),
      piece('panel', 1.65, -1.1, 1.75, 1.5, 1.5),
      piece('panel', 2.4, -2.8, 0.25, 1.8, 1.1),
      piece('panel', 2.4, -4.3, 2.45, 1.15, 0.9),
    ],
  },
  {
    id: 'P19',
    nazev: 'Schodovitá skupina bloků',
    material: 'šedé desky v ocelovém rámu',
    x: 6.75,
    z: -3.67,
    w: 3.3,
    d: 3.75,
    h: 1.6,
    poloha: 'odhad',
    vyska: 'odhad',
    zdroj: 'dron provozovatele 2020 + obrys OSM',
    dily: [
      piece('panel', 6.6, -3.95, 1.5, 0.95, 1.2),
      piece('panel', 6.5, -5, 1.05, 1.1, 0.8),
      piece('panel', 5.6, -2.55, 1, 1.5, 1.6),
      piece('panel', 7.9, -3.4, 1, 0.45, 0.5),
    ],
  },
  {
    id: 'P20',
    nazev: 'Samostatný šedý blok',
    material: 'šedé desky v ocelovém rámu',
    x: 0,
    z: 4.25,
    w: 1.4,
    d: 0.95,
    h: 1,
    poloha: 'odhad',
    vyska: 'odhad',
    zdroj: 'dron provozovatele 2020 + obrys OSM',
    dily: [step(piece('panel', 0, 4.25, 1.4, 0.95, 1), 1)],
  },
  {
    id: 'P21',
    nazev: 'Dlouhá nízká betonová zídka',
    material: 'beton',
    x: -5.8,
    z: 5.15,
    w: 0.45,
    d: 3.2,
    h: 0.6,
    poloha: 'odhad',
    vyska: 'odhad',
    zdroj: 'dron provozovatele 2020 + obrys OSM',
    dily: [piece('panel', -5.8, 5.15, 0.45, 3.2, 0.6)],
  },
  {
    id: 'P22',
    nazev: 'Dřevěná krychle z akátových trámů',
    material: 'akát',
    x: -5.75,
    z: 0.95,
    w: 2.6,
    d: 2.54,
    h: 1.8,
    poloha: 'odhad',
    vyska: 'odhad',
    zdroj: 'dron provozovatele 2020 + obrys OSM',
    dily: [
      piece('post', -6.94, -0.21, 0.22, 0.22, 1.58),
      piece('post', -6.94, 2.11, 0.22, 0.22, 1.58),
      piece('post', -4.56, -0.21, 0.22, 0.22, 1.58),
      piece('post', -4.56, 2.11, 0.22, 0.22, 1.58),
      lifted('beam', -5.75, -0.21, 2.6, 0.22, 1.8, 1.58),
      lifted('beam', -6.94, 0.95, 0.22, 2.11, 1.8, 1.58),
      lifted('beam', -5.75, 2.11, 2.6, 0.22, 1.8, 1.58),
      lifted('beam', -4.56, 0.95, 0.22, 2.11, 1.8, 1.58),
    ],
  },
  {
    id: 'P23',
    nazev: 'Dřevěný rám z akátových trámů',
    material: 'akát',
    x: -4.45,
    z: -2.45,
    w: 2.7,
    d: 2.7,
    h: 1.5,
    poloha: 'odhad',
    vyska: 'odhad',
    zdroj: 'dron provozovatele 2020 + obrys OSM',
    dily: [
      piece('post', -5.69, -3.69, 0.22, 0.22, 1.28),
      piece('post', -5.69, -1.21, 0.22, 0.22, 1.28),
      piece('post', -3.21, -3.69, 0.22, 0.22, 1.28),
      piece('post', -3.21, -1.21, 0.22, 0.22, 1.28),
      lifted('beam', -4.45, -3.69, 2.7, 0.22, 1.5, 1.28),
      lifted('beam', -5.69, -2.45, 0.22, 2.2600000000000002, 1.5, 1.28),
      lifted('beam', -4.45, -1.21, 2.7, 0.22, 1.5, 1.28),
      lifted('beam', -3.21, -2.45, 0.22, 2.2600000000000002, 1.5, 1.28),
    ],
  },
  {
    id: 'P24',
    nazev: 'Lomená dubová kláda',
    material: 'dub',
    x: -8.75,
    z: 4.1,
    w: 1.65,
    d: 3.15,
    h: 0.7,
    poloha: 'odhad',
    vyska: 'odhad',
    zdroj: 'dron provozovatele 2020 + obrys OSM',
    dily: [piece('beam', -8.35, 4.55, 0.35, 2.25, 0.7), piece('beam', -8.75, 2.7, 1.65, 0.35, 0.6)],
  },
  {
    id: 'P25',
    nazev: 'Lomená dubová kláda',
    material: 'dub',
    x: -10.36,
    z: 0.13,
    w: 2.47,
    d: 4,
    h: 0.8,
    poloha: 'odhad',
    vyska: 'odhad',
    zdroj: 'dron provozovatele 2020 + obrys OSM',
    dily: [
      piece('beam', -10.5, 1.95, 2.2, 0.35, 0.8),
      piece('beam', -9.3, 0.75, 0.35, 1.8, 0.6),
      piece('beam', -10.15, -1, 0.35, 1.75, 0.5),
    ],
  },
  {
    id: 'P26',
    nazev: 'Šikmá kláda',
    material: 'dub',
    x: -12.45,
    z: 6,
    w: 2.75,
    d: 0.35,
    h: 0.7,
    poloha: 'odhad',
    vyska: 'odhad',
    zdroj: 'dron provozovatele 2020 + obrys OSM',
    dily: [piece('beam', -12.45, 6, 2.75, 0.35, 0.7)],
  },
  {
    id: 'P27',
    nazev: 'Nízká kláda',
    material: 'dub',
    x: -12.35,
    z: -0.2,
    w: 3.1,
    d: 0.35,
    h: 0.5,
    poloha: 'odhad',
    vyska: 'odhad',
    zdroj: 'dron provozovatele 2020 + obrys OSM',
    dily: [piece('beam', -12.35, -0.2, 3.1, 0.35, 0.5)],
  },
  {
    id: 'P28',
    nazev: 'Šikmá kláda u západního okraje',
    material: 'dub',
    x: -14.5,
    z: 3.35,
    w: 0.9,
    d: 3.1,
    h: 0.7,
    poloha: 'odhad',
    vyska: 'odhad',
    zdroj: 'dron provozovatele 2020 + obrys OSM',
    dily: [piece('beam', -14.5, 3.35, 0.9, 3.1, 0.7)],
  },
  {
    id: 'P29',
    nazev: 'Dlouhá balanční trubka u severního okraje',
    material: 'ocel',
    x: -0.95,
    z: -4.55,
    w: 3.7,
    d: 0.1,
    h: 0.4,
    poloha: 'odhad',
    vyska: 'odhad',
    zdroj: 'dron provozovatele 2020 + obrys OSM',
    dily: [rail(-0.95, -4.55, 3.7, 0, 0.4)],
  },
]

export const dily: Equipment[] = prekazky.flatMap((p) => p.dily)

/** Číslovaná trasa po skutečných prvcích. */
export const trasa: Equipment[] = dily
  .filter((e) => e.number !== undefined)
  .sort((a, b) => a.number! - b.number!)
