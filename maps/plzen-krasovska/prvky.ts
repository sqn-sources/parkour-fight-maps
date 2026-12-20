// Soupis skutečných překážek parkourového hřiště Krašovská v Plzni.
//
// Z tohoto jediného soupisu vzniká herní mapa (index.ts), skutečný plánek
// (plan.ts → plan.svg) i tabulka v README.md. Soubor nepoužívá prohlížeč,
// takže ho jde načíst i v Node.js.
//
// Souřadnice jsou v metrech vůči středu obdélníku opsaného povrchu hřiště:
// +x východ, +z jih, výška nahoru. Sever je skutečný sever.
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

const DRON = 'dron provozovatele 2020 + obrys OSM'
const FOTO = 'fotky provozovatele 2018'

/** Blok zavěšený ve výšce, např. horní trám rámu. */
function lifted(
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

/** Ocelová krychle z trubek: dvě horní hrazdy podél osy x. */
function steelCube(x: number, z: number, w: number, d: number, h: number): Equipment[] {
  return [rail(x, z - d / 2 + 0.1, w - 0.2, 0, h), rail(x, z + d / 2 - 0.1, w - 0.2, 0, h)]
}

/** Rám ze čtyř nohou a horních trámů (beton nebo dřevo). */
function frame(
  kind: Equipment['kind'],
  leg: Equipment['kind'],
  x: number,
  z: number,
  w: number,
  d: number,
  h: number,
  t: number,
) {
  const parts: Equipment[] = []
  for (const sx of [-1, 1])
    for (const sz of [-1, 1])
      parts.push(piece(leg, x + sx * (w / 2 - t / 2), z + sz * (d / 2 - t / 2), t, t, h - t))
  for (const s of [-1, 1]) {
    parts.push(lifted(kind, x, z + s * (d / 2 - t / 2), w, t, h, h - t))
    parts.push(lifted(kind, x + s * (w / 2 - t / 2), z, t, d - 2 * t, h, h - t))
  }
  return parts
}

/** Obrys skutečného povrchu (tartan) po směru hodinových ručiček od západu. */
export const obrys: [number, number][] = [
  [-22.3, -2.25],
  [-21.95, 2.7],
  [-20.15, 7.85],
  [22.3, 6.3],
  [21.85, -7.75],
  [3.7, -7.85],
]

/** Plochy ze světlého písku v tartanu, odhad z dronu. */
export const piskoveZony: { x: number; z: number; w: number; d: number }[] = [
  { x: 19.4, z: -2.05, w: 5.1, d: 7.65 },
  { x: 2.3, z: 1.25, w: 6.8, d: 6.9 },
  { x: -7.35, z: 2.1, w: 2.75, d: 2.8 },
]

/** Vstup po schodech z ulice Krašovská (jižní strana), dron a ortofoto. */
export const vstupy: { nazev: string; x: number; z: number; w: number }[] = [
  { nazev: 'Schody z ulice Krašovská', x: 2.2, z: 7.4, w: 6.6 },
]

export const prekazky: Prekazka[] = [
  {
    id: 'P01',
    nazev: 'Ocelová krychle z trubek',
    material: 'ocel',
    x: 15.8,
    z: 3.65,
    w: 2.65,
    d: 2.6,
    h: 2.2,
    poloha: 'odhad',
    vyska: 'odhad',
    zdroj: DRON + ', ' + FOTO,
    dily: steelCube(15.8, 3.65, 2.65, 2.6, 2.2),
  },
  {
    id: 'P02',
    nazev: 'Ocelová krychle z trubek',
    material: 'ocel',
    x: 13.4,
    z: 2.5,
    w: 2.7,
    d: 2.7,
    h: 2.1,
    poloha: 'odhad',
    vyska: 'odhad',
    zdroj: DRON + ', ' + FOTO,
    dily: steelCube(13.4, 2.5, 2.7, 2.7, 2.1),
  },
  {
    id: 'P03',
    nazev: 'Ocelová krychle z trubek',
    material: 'ocel',
    x: 10.9,
    z: 3.85,
    w: 3.1,
    d: 2.65,
    h: 2.2,
    poloha: 'odhad',
    vyska: 'odhad',
    zdroj: DRON + ', ' + FOTO,
    dily: steelCube(10.9, 3.85, 3.1, 2.65, 2.2),
  },
  {
    id: 'P04',
    nazev: 'Ocelová krychle z trubek',
    material: 'ocel',
    x: 8.45,
    z: 2.65,
    w: 3.3,
    d: 2.75,
    h: 2,
    poloha: 'odhad',
    vyska: 'odhad',
    zdroj: DRON + ', ' + FOTO,
    dily: steelCube(8.45, 2.65, 3.3, 2.75, 2),
  },
  {
    id: 'P05',
    nazev: 'Šikmá balanční trubka',
    material: 'ocel',
    x: 19.75,
    z: 5.25,
    w: 3.55,
    d: 1.05,
    h: 0.45,
    poloha: 'odhad',
    vyska: 'odhad',
    zdroj: DRON,
    dily: [rail(19.75, 5.25, 3.55, 0, 0.45)],
  },
  {
    id: 'P06',
    nazev: 'Balanční trubka ve tvaru L',
    material: 'ocel',
    x: 19.05,
    z: 1.5,
    w: 2,
    d: 2.6,
    h: 0.5,
    poloha: 'odhad',
    vyska: 'odhad',
    zdroj: DRON,
    dily: [rail(18.35, 2, 0, 2.05, 0.5), rail(19.05, 0.45, 2, 0, 0.5)],
  },
  {
    id: 'P07',
    nazev: 'Betonová koule',
    material: 'beton',
    x: 20.3,
    z: 2.9,
    w: 0.5,
    d: 0.5,
    h: 0.5,
    poloha: 'odhad',
    vyska: 'odhad',
    zdroj: DRON,
    dily: [piece('print', 20.3, 2.9, 0.5, 0.5, 0.5)],
  },
  {
    id: 'P08',
    nazev: 'Sestava zdí a hrazd',
    material: 'ocel, šedé desky',
    x: 17.65,
    z: -1.9,
    w: 4.7,
    d: 3.6,
    h: 2.2,
    poloha: 'odhad',
    vyska: 'odhad',
    zdroj: DRON + ', ' + FOTO,
    dily: [
      rail(17.05, -0.25, 2.3, 0, 2.2),
      piece('panel', 17.95, -2.1, 0.7, 1.15, 1.3),
      piece('panel', 15.7, -2, 0.7, 1.05, 1.3),
      rail(19.35, -2.6, 2, 0, 1.6),
      piece('panel', 18.3, -3.65, 1.4, 0.45, 0.5),
    ],
  },
  {
    id: 'P09',
    nazev: 'Ocelová krychle z trubek',
    material: 'ocel',
    x: 15.6,
    z: -4.75,
    w: 2.4,
    d: 2.45,
    h: 2.1,
    poloha: 'odhad',
    vyska: 'odhad',
    zdroj: DRON,
    dily: steelCube(15.6, -4.75, 2.4, 2.45, 2.1),
  },
  {
    id: 'P10',
    nazev: 'Dvojice šedých bloků',
    material: 'šedé desky v ocelovém rámu',
    x: 12.45,
    z: -1.85,
    w: 1.8,
    d: 1.05,
    h: 1.9,
    poloha: 'odhad',
    vyska: 'odhad',
    zdroj: DRON + ', ' + FOTO,
    dily: [piece('panel', 12.9, -1.85, 0.85, 1.05, 1), piece('panel', 12, -1.8, 0.9, 1.05, 1.9)],
  },
  {
    id: 'P11',
    nazev: 'Blok s nízkou hrazdou',
    material: 'šedé desky, ocel',
    x: 10.4,
    z: -4.4,
    w: 3.1,
    d: 1.05,
    h: 1,
    poloha: 'odhad',
    vyska: 'odhad',
    zdroj: DRON,
    dily: [piece('panel', 11.35, -4.3, 1.35, 1.05, 0.9), rail(9.8, -4.65, 1.65, 0, 1)],
  },
  {
    id: 'P12',
    nazev: 'Dvojice šedých bloků',
    material: 'šedé desky v ocelovém rámu',
    x: 8.25,
    z: -1.95,
    w: 2.25,
    d: 1.5,
    h: 1.7,
    poloha: 'odhad',
    vyska: 'odhad',
    zdroj: DRON,
    dily: [piece('panel', 8.9, -2, 0.95, 1.5, 1.2), piece('panel', 7.75, -1.9, 1.25, 1.5, 1.7)],
  },
  {
    id: 'P13',
    nazev: 'Šedý blok',
    material: 'šedé desky v ocelovém rámu',
    x: 8.3,
    z: -4.9,
    w: 1.2,
    d: 0.95,
    h: 1,
    poloha: 'odhad',
    vyska: 'odhad',
    zdroj: DRON,
    dily: [piece('panel', 8.3, -4.9, 1.2, 0.95, 1)],
  },
  {
    id: 'P14',
    nazev: 'Dvojblok u severního okraje',
    material: 'šedé desky v ocelovém rámu',
    x: 4.45,
    z: -5.15,
    w: 2.65,
    d: 1.3,
    h: 1.2,
    poloha: 'odhad',
    vyska: 'odhad',
    zdroj: DRON,
    dily: [piece('panel', 5.1, -5.2, 1.3, 1.3, 1.2), piece('panel', 3.75, -5.1, 1.3, 1.3, 0.8)],
  },
  {
    id: 'P15',
    nazev: 'Betonová soustava krychlí, nejvyšší rám',
    material: 'světlý pohledový beton',
    x: 1,
    z: 2.6,
    w: 3.9,
    d: 3.3,
    h: 3.4,
    poloha: 'odhad',
    vyska: 'odhad',
    zdroj: DRON + ', ' + FOTO,
    dily: frame('print', 'print', 1, 2.6, 3.9, 3.3, 3.4, 0.32),
  },
  {
    id: 'P16',
    nazev: 'Betonová soustava krychlí, střední rám',
    material: 'světlý pohledový beton',
    x: 2.95,
    z: 0.9,
    w: 3.55,
    d: 3.5,
    h: 2.4,
    poloha: 'odhad',
    vyska: 'odhad',
    zdroj: DRON + ', ' + FOTO,
    dily: frame('print', 'print', 2.95, 0.9, 3.55, 3.5, 2.4, 0.32),
  },
  {
    id: 'P17',
    nazev: 'Betonová soustava krychlí, nízký rám',
    material: 'světlý pohledový beton',
    x: 4.45,
    z: -0.8,
    w: 2.95,
    d: 3.1,
    h: 1.9,
    poloha: 'odhad',
    vyska: 'odhad',
    zdroj: DRON + ', ' + FOTO,
    dily: frame('print', 'print', 4.45, -0.8, 2.95, 3.1, 1.9, 0.32),
  },
  {
    id: 'P18',
    nazev: 'Had ze zdí a bloků',
    material: 'šedé desky v ocelovém rámu',
    x: -5.3,
    z: -1.7,
    w: 5.1,
    d: 6.4,
    h: 1.6,
    poloha: 'odhad',
    vyska: 'odhad',
    zdroj: DRON,
    dily: [
      piece('panel', -5.55, 1, 2.4, 1, 1.3),
      piece('panel', -7.15, -0.25, 1, 1.45, 1.6),
      piece('panel', -7.05, -1.9, 1, 1.85, 1.2),
      piece('panel', -4.55, -1.1, 1.75, 1.5, 1.5),
      piece('panel', -3.8, -2.8, 0.25, 1.8, 1.1),
      piece('panel', -3.8, -4.3, 2.45, 1.15, 0.9),
    ],
  },
  {
    id: 'P19',
    nazev: 'Schodovitá skupina bloků',
    material: 'šedé desky v ocelovém rámu',
    x: 0.5,
    z: -3.85,
    w: 3.3,
    d: 3.75,
    h: 1.6,
    poloha: 'odhad',
    vyska: 'odhad',
    zdroj: DRON,
    dily: [
      piece('panel', 0.4, -3.95, 1.5, 0.95, 1.2),
      piece('panel', 0.3, -5, 1.05, 1.1, 0.8),
      piece('panel', -0.6, -2.55, 1, 1.5, 1.6),
      piece('panel', 1.7, -3.4, 1, 0.45, 0.5),
    ],
  },
  {
    id: 'P20',
    nazev: 'Samostatný šedý blok',
    material: 'šedé desky v ocelovém rámu',
    x: -6.2,
    z: 4.25,
    w: 1.4,
    d: 0.95,
    h: 1,
    poloha: 'odhad',
    vyska: 'odhad',
    zdroj: DRON,
    dily: [piece('panel', -6.2, 4.25, 1.4, 0.95, 1)],
  },
  {
    id: 'P21',
    nazev: 'Dlouhá nízká betonová zídka',
    material: 'beton',
    x: -12,
    z: 5.15,
    w: 0.45,
    d: 3.2,
    h: 0.6,
    poloha: 'odhad',
    vyska: 'odhad',
    zdroj: DRON,
    dily: [piece('panel', -12, 5.15, 0.45, 3.2, 0.6)],
  },
  {
    id: 'P22',
    nazev: 'Dřevěná krychle z akátových trámů',
    material: 'akát',
    x: -11.95,
    z: 0.95,
    w: 2.6,
    d: 2.55,
    h: 1.8,
    poloha: 'odhad',
    vyska: 'odhad',
    zdroj: DRON,
    dily: frame('beam', 'post', -11.95, 0.95, 2.6, 2.55, 1.8, 0.22),
  },
  {
    id: 'P23',
    nazev: 'Dřevěný rám z akátových trámů',
    material: 'akát',
    x: -10.65,
    z: -2.45,
    w: 2.7,
    d: 2.7,
    h: 1.5,
    poloha: 'odhad',
    vyska: 'odhad',
    zdroj: DRON,
    dily: frame('beam', 'post', -10.65, -2.45, 2.7, 2.7, 1.5, 0.22),
  },
  {
    id: 'P24',
    nazev: 'Lomená dubová kláda',
    material: 'dub',
    x: -14.75,
    z: 3.9,
    w: 1.65,
    d: 3.15,
    h: 0.7,
    poloha: 'odhad',
    vyska: 'odhad',
    zdroj: DRON,
    dily: [piece('beam', -14.55, 4.55, 0.35, 2.25, 0.7), piece('beam', -14.95, 2.7, 1.65, 0.35, 0.6)],
  },
  {
    id: 'P25',
    nazev: 'Lomená dubová kláda',
    material: 'dub',
    x: -16.55,
    z: 0.15,
    w: 2.5,
    d: 4.1,
    h: 0.8,
    poloha: 'odhad',
    vyska: 'odhad',
    zdroj: DRON,
    dily: [
      piece('beam', -16.7, 1.95, 2.2, 0.35, 0.8),
      piece('beam', -15.5, 0.75, 0.35, 1.8, 0.6),
      piece('beam', -16.35, -1, 0.35, 1.75, 0.5),
    ],
  },
  {
    id: 'P26',
    nazev: 'Šikmá kláda',
    material: 'dub',
    x: -18.65,
    z: 6,
    w: 2.75,
    d: 0.35,
    h: 0.7,
    poloha: 'odhad',
    vyska: 'odhad',
    zdroj: DRON,
    dily: [piece('beam', -18.65, 6, 2.75, 0.35, 0.7)],
  },
  {
    id: 'P27',
    nazev: 'Nízká kláda',
    material: 'dub',
    x: -18.55,
    z: -0.2,
    w: 3.1,
    d: 0.35,
    h: 0.5,
    poloha: 'odhad',
    vyska: 'odhad',
    zdroj: DRON,
    dily: [piece('beam', -18.55, -0.2, 3.1, 0.35, 0.5)],
  },
  {
    id: 'P28',
    nazev: 'Šikmá kláda u západního okraje',
    material: 'dub',
    x: -20.7,
    z: 3.35,
    w: 0.9,
    d: 3.1,
    h: 0.7,
    poloha: 'odhad',
    vyska: 'odhad',
    zdroj: DRON,
    dily: [piece('beam', -20.7, 3.35, 0.9, 3.1, 0.7)],
  },
  {
    id: 'P29',
    nazev: 'Dlouhá balanční trubka u severního okraje',
    material: 'ocel',
    x: -7.15,
    z: -4.55,
    w: 3.7,
    d: 0.2,
    h: 0.4,
    poloha: 'odhad',
    vyska: 'odhad',
    zdroj: DRON,
    dily: [rail(-7.15, -4.55, 3.7, 0, 0.4)],
  },
]
