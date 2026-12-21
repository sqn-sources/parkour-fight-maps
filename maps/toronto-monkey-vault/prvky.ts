// Soupis překážek krytné parkourové haly: The Monkey Vault, Toronto.
//
// Z tohoto jediného soupisu vzniká herní mapa (index.ts), schéma haly
// (plan.ts → plan.svg) i tabulka v README.md. Soubor nepoužívá prohlížeč,
// takže ho jde načíst i v Node.js.
//
// Souřadnice ve hře: metry od středu haly, +x podél delší osy, +z napříč.
// Orientace ke světovým stranám není ověřená.
//
// Co je doložené (fotky a text provozovatele na themonkeyvault.com):
// - hala má podle provozovatele přes 10 000 čtverečních stop (asi 930 m²),
// - šedé hranaté bloky, lichoběžníkové bloky a dlouhé nízké stěny,
// - pruh umělého trávníku, tmavá pryžová podlaha, ocelové zábradlí a hrazdy,
// - vysoký ocelový strop s příhradovými vazníky a okna podél stěny.
// Co doložené není: půdorys, polohy prvků a jejich výšky. Hala má ve hře
// rozměr 40 × 23 m (920 m²), polohy a výšky jsou odhad z fotek.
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

/** Blok zavěšený ve výšce. */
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

/** Poloviční rozměry haly ve hře, výška obkladu, vazníků a stropu v metrech. */
export const hala = { x: 20, z: 11.5, obklad: 1.2, vazniky: 7.5, strecha: 8.2 }

/** Obrys podlahy haly. */
export const obrys: [number, number][] = [
  [-20, -11.5],
  [20, -11.5],
  [20, 11.5],
  [-20, 11.5],
]

/** Žíněnky, pásy a jámy na podlaze (h je výška nad podlahou). */
export const zony: { nazev: string; barva: string; x: number; z: number; w: number; d: number; h: number }[] =
  [
    { nazev: 'umělý trávník', barva: '#3f8f3a', x: -4, z: 2, w: 12, d: 9, h: 0.02 },
    { nazev: 'pěnová jáma', barva: '#2f5fa0', x: 14, z: -8, w: 6, d: 4, h: 0.05 },
  ]

/** Vstupy do haly. */
export const vstupy: { nazev: string; x: number; z: number }[] = [
  { nazev: 'Vstup z Carl Hall Rd', x: 20, z: 6 },
]

/** Podlaha haly. */
export const povrch = { nazev: 'tmavá pryž', barva: '#3a3b3d' }

export const prekazky: Prekazka[] = [
  {
    id: 'P01',
    nazev: 'Šedý blok',
    material: 'beton (vzhled)',
    x: 0,
    z: 4,
    w: 1.4,
    d: 1,
    h: 0.8,
    poloha: 'odhad',
    vyska: 'odhad',
    zdroj: 'fotky haly na themonkeyvault.com',
    dily: [step(piece('print', 0, 4, 1.4, 1, 0.8), 1)],
  },
  {
    id: 'P02',
    nazev: 'Nízký lichoběžníkový blok',
    material: 'beton (vzhled)',
    x: -3,
    z: 5,
    w: 1.8,
    d: 0.9,
    h: 0.9,
    poloha: 'odhad',
    vyska: 'odhad',
    zdroj: 'fotky haly na themonkeyvault.com',
    dily: [step(piece('print', -3, 5, 1.8, 0.9, 0.9), 2)],
  },
  {
    id: 'P03',
    nazev: 'Tmavý blok',
    material: 'beton (vzhled)',
    x: -3.4,
    z: 1.8,
    w: 1.5,
    d: 0.9,
    h: 1.1,
    poloha: 'odhad',
    vyska: 'odhad',
    zdroj: 'fotky haly na themonkeyvault.com',
    dily: [step(piece('print', -3.4, 1.8, 1.5, 0.9, 1.1), 3)],
  },
  {
    id: 'P04',
    nazev: 'Šedý blok',
    material: 'beton (vzhled)',
    x: -6.4,
    z: 2.6,
    w: 1.2,
    d: 1.2,
    h: 1.2,
    poloha: 'odhad',
    vyska: 'odhad',
    zdroj: 'fotky haly na themonkeyvault.com',
    dily: [step(piece('print', -6.4, 2.6, 1.2, 1.2, 1.2), 4)],
  },
  {
    id: 'P05',
    nazev: 'Dlouhá nízká stěna',
    material: 'beton (vzhled)',
    x: -8.8,
    z: 5,
    w: 3.2,
    d: 1.1,
    h: 1,
    poloha: 'odhad',
    vyska: 'odhad',
    zdroj: 'fotky haly na themonkeyvault.com',
    dily: [step(piece('print', -8.8, 5, 3.2, 1.1, 1), 5)],
  },
  {
    id: 'P06',
    nazev: 'Blok s dřevěnou deskou',
    material: 'beton a dřevo',
    x: 0,
    z: -0.6,
    w: 1.4,
    d: 1,
    h: 1.3,
    poloha: 'odhad',
    vyska: 'odhad',
    zdroj: 'fotky haly na themonkeyvault.com',
    dily: [step(piece('print', 0, -0.6, 1.4, 1, 1.3), 8)],
  },
  {
    id: 'P07',
    nazev: 'Tmavý blok',
    material: 'beton (vzhled)',
    x: 0.4,
    z: -3.4,
    w: 1.6,
    d: 0.9,
    h: 1,
    poloha: 'odhad',
    vyska: 'odhad',
    zdroj: 'fotky haly na themonkeyvault.com',
    dily: [step(piece('print', 0.4, -3.4, 1.6, 0.9, 1), 9)],
  },
  {
    id: 'P08',
    nazev: 'Šedá stěna s oknem',
    material: 'beton (vzhled)',
    x: -7,
    z: -2,
    w: 1.4,
    d: 0.4,
    h: 2.2,
    poloha: 'odhad',
    vyska: 'odhad',
    zdroj: 'fotky haly na themonkeyvault.com',
    dily: [step(piece('print', -7, -2, 1.4, 0.4, 2.2), 7)],
  },
  {
    id: 'P09',
    nazev: 'Nízká stěna do U',
    material: 'beton (vzhled)',
    x: 4.5,
    z: 0.4,
    w: 5,
    d: 4,
    h: 1,
    poloha: 'odhad',
    vyska: 'odhad',
    zdroj: 'fotky haly na themonkeyvault.com',
    dily: [
      step(piece('print', 4.5, 2.2, 5, 0.4, 1), 11),
      step(piece('print', 2.2, 0.2, 0.4, 3.6, 1), 10),
      step(piece('print', 6.8, 0.2, 0.4, 3.6, 1), 12),
    ],
  },
  {
    id: 'P10',
    nazev: 'Tmavý vysoký blok',
    material: 'beton (vzhled)',
    x: 9,
    z: 1.2,
    w: 1.4,
    d: 1.4,
    h: 1.5,
    poloha: 'odhad',
    vyska: 'odhad',
    zdroj: 'fotky haly na themonkeyvault.com',
    dily: [piece('print', 9, 1.2, 1.4, 1.4, 1.5)],
  },
  {
    id: 'P11',
    nazev: 'Dlouhá stěna u oken',
    material: 'beton (vzhled)',
    x: 9.5,
    z: -3.6,
    w: 6,
    d: 1,
    h: 1.2,
    poloha: 'odhad',
    vyska: 'odhad',
    zdroj: 'fotky haly na themonkeyvault.com',
    dily: [piece('print', 9.5, -3.6, 6, 1, 1.2)],
  },
  {
    id: 'P12',
    nazev: 'Vysoká šedá stěna',
    material: 'beton (vzhled)',
    x: 4,
    z: -7.5,
    w: 4,
    d: 1.4,
    h: 2.4,
    poloha: 'odhad',
    vyska: 'odhad',
    zdroj: 'fotky haly na themonkeyvault.com',
    dily: [piece('print', 4, -7.5, 4, 1.4, 2.4)],
  },
  {
    id: 'P13',
    nazev: 'Ocelové zábradlí',
    material: 'ocel',
    x: -3,
    z: -6,
    w: 4,
    d: 0.1,
    h: 1.1,
    poloha: 'odhad',
    vyska: 'odhad',
    zdroj: 'fotky haly na themonkeyvault.com',
    dily: [rail(-3, -6, 4, 0, 1.1)],
  },
  {
    id: 'P14',
    nazev: 'Hrazda nad stěnou',
    material: 'ocel',
    x: 4,
    z: -5.6,
    w: 3.2,
    d: 0.1,
    h: 2.1,
    poloha: 'odhad',
    vyska: 'odhad',
    zdroj: 'fotky haly na themonkeyvault.com',
    dily: [rail(4, -5.6, 3.2, 0, 2.1)],
  },
  {
    id: 'P15',
    nazev: 'Šedý blok',
    material: 'beton (vzhled)',
    x: 13,
    z: 3.4,
    w: 1.3,
    d: 1.3,
    h: 1,
    poloha: 'odhad',
    vyska: 'odhad',
    zdroj: 'fotky haly na themonkeyvault.com',
    dily: [piece('print', 13, 3.4, 1.3, 1.3, 1)],
  },
  {
    id: 'P16',
    nazev: 'Šedá stěna',
    material: 'beton (vzhled)',
    x: -13,
    z: -1,
    w: 4,
    d: 1,
    h: 1.6,
    poloha: 'odhad',
    vyska: 'odhad',
    zdroj: 'fotky haly na themonkeyvault.com',
    dily: [step(piece('print', -13, -1, 4, 1, 1.6), 6)],
  },
]

export const dily: Equipment[] = prekazky.flatMap((p) => p.dily)

/** Číslovaná trasa po skutečných prvcích. */
export const trasa: Equipment[] = dily
  .filter((e) => e.number !== undefined)
  .sort((a, b) => a.number! - b.number!)
