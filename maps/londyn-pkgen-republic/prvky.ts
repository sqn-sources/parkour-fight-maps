// Soupis překážek krytné parkourové haly: PKGen Republic, Londýn.
//
// Z tohoto jediného soupisu vzniká herní mapa (index.ts), schéma haly
// (plan.ts → plan.svg) i tabulka v README.md. Soubor nepoužívá prohlížeč,
// takže ho jde načíst i v Node.js.
//
// Souřadnice ve hře: metry od středu haly, +x podél delší osy, +z napříč.
// Orientace ke světovým stranám není ověřená.
//
// Co je doložené (fotky provozovatele na parkourgenerationslondon.com):
// - černá pryžová podlaha, bílé stěny a bílé kulaté sloupy, velká okna do ulice,
// - překližkové stěny a šikmé desky u zadní stěny s červeným trubkovým lešením,
// - vysoký překližkový sloup, menší překližkové bedny,
// - pozinkovaná lešenářská krychle z trubek a černá kalistenická konstrukce s ringy.
// Co doložené není: rozměry haly, poloha prvků a výšky. Hala má ve hře
// rozměr 24 × 14 m a výšku 4,6 m, obojí je odhad z fotek.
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
export const hala = { x: 12, z: 7, obklad: 0.15, vazniky: 4.1, strecha: 4.6 }

/** Obrys podlahy haly. */
export const obrys: [number, number][] = [
  [-12, -7],
  [12, -7],
  [12, 7],
  [-12, 7],
]

/** Žíněnky, pásy a jámy na podlaze (h je výška nad podlahou). */
export const zony: { nazev: string; barva: string; x: number; z: number; w: number; d: number; h: number }[] =
  [{ nazev: 'modrá žíněnka', barva: '#3d5fa8', x: -9, z: -5.6, w: 1.2, d: 2, h: 0.05 }]

/** Vstupy do haly. */
export const vstupy: { nazev: string; x: number; z: number }[] = [
  { nazev: 'Vstup z Clove Crescent', x: 12, z: 4 },
]

/** Podlaha haly. */
export const povrch = { nazev: 'černá pryž', barva: '#2a2b2e' }

export const prekazky: Prekazka[] = [
  {
    id: 'P01',
    nazev: 'Překližková stěna u zadní stěny',
    material: 'překližka',
    x: -6,
    z: -6.55,
    w: 3,
    d: 0.7,
    h: 2.6,
    poloha: 'odhad',
    vyska: 'odhad',
    zdroj: 'fotky haly na parkourgenerationslondon.com',
    dily: [step(piece('print', -6, -6.55, 3, 0.7, 2.6), 3)],
  },
  {
    id: 'P02',
    nazev: 'Šikmá překližková deska',
    material: 'překližka',
    x: -3.7,
    z: -6.2,
    w: 1.2,
    d: 1.4,
    h: 2.2,
    poloha: 'odhad',
    vyska: 'odhad',
    zdroj: 'fotky haly na parkourgenerationslondon.com',
    dily: [step(piece('slope', -3.7, -6.2, 1.2, 1.4, 2.2), 2)],
  },
  {
    id: 'P03',
    nazev: 'Nízká překližková stěna',
    material: 'překližka',
    x: -1.4,
    z: -6.55,
    w: 2.6,
    d: 0.8,
    h: 1.6,
    poloha: 'odhad',
    vyska: 'odhad',
    zdroj: 'fotky haly na parkourgenerationslondon.com',
    dily: [step(piece('print', -1.4, -6.55, 2.6, 0.8, 1.6), 4)],
  },
  {
    id: 'P04',
    nazev: 'Překližková stěna',
    material: 'překližka',
    x: 1.9,
    z: -6.55,
    w: 3,
    d: 0.8,
    h: 2,
    poloha: 'odhad',
    vyska: 'odhad',
    zdroj: 'fotky haly na parkourgenerationslondon.com',
    dily: [step(piece('print', 1.9, -6.55, 3, 0.8, 2), 5)],
  },
  {
    id: 'P05',
    nazev: 'Červené trubkové lešení s hrazdou',
    material: 'ocel',
    x: -2,
    z: -4.9,
    w: 8,
    d: 0.1,
    h: 2.3,
    poloha: 'odhad',
    vyska: 'odhad',
    zdroj: 'fotky haly na parkourgenerationslondon.com',
    dily: [rail(-2, -4.9, 8, 0, 2.3)],
  },
  {
    id: 'P06',
    nazev: 'Vysoký překližkový sloup',
    material: 'překližka',
    x: 5,
    z: -3.2,
    w: 0.9,
    d: 0.9,
    h: 2.4,
    poloha: 'odhad',
    vyska: 'odhad',
    zdroj: 'fotky haly na parkourgenerationslondon.com',
    dily: [step(piece('print', 5, -3.2, 0.9, 0.9, 2.4), 6)],
  },
  {
    id: 'P07',
    nazev: 'Překližková bedna',
    material: 'překližka',
    x: 8.2,
    z: -4.6,
    w: 1.3,
    d: 0.9,
    h: 1.2,
    poloha: 'odhad',
    vyska: 'odhad',
    zdroj: 'fotky haly na parkourgenerationslondon.com',
    dily: [step(piece('print', 8.2, -4.6, 1.3, 0.9, 1.2), 7)],
  },
  {
    id: 'P08',
    nazev: 'Nízká překližková bedna',
    material: 'překližka',
    x: 0,
    z: 0.4,
    w: 1.6,
    d: 1.2,
    h: 0.8,
    poloha: 'odhad',
    vyska: 'odhad',
    zdroj: 'fotky haly na parkourgenerationslondon.com',
    dily: [step(piece('print', 0, 0.4, 1.6, 1.2, 0.8), 1)],
  },
  {
    id: 'P09',
    nazev: 'Překližková bedna',
    material: 'překližka',
    x: -2.6,
    z: -0.8,
    w: 1.4,
    d: 1,
    h: 1.2,
    poloha: 'odhad',
    vyska: 'odhad',
    zdroj: 'fotky haly na parkourgenerationslondon.com',
    dily: [step(piece('print', -2.6, -0.8, 1.4, 1, 1.2), 10)],
  },
  {
    id: 'P10',
    nazev: 'Překližková bedna',
    material: 'překližka',
    x: 2.8,
    z: -1.2,
    w: 1.2,
    d: 1.2,
    h: 1.5,
    poloha: 'odhad',
    vyska: 'odhad',
    zdroj: 'fotky haly na parkourgenerationslondon.com',
    dily: [step(piece('print', 2.8, -1.2, 1.2, 1.2, 1.5), 9)],
  },
  {
    id: 'P11',
    nazev: 'Pozinkovaná lešenářská krychle',
    material: 'ocel',
    x: 5,
    z: 3.6,
    w: 2.4,
    d: 2.5,
    h: 2.1,
    poloha: 'odhad',
    vyska: 'odhad',
    zdroj: 'fotky haly na parkourgenerationslondon.com',
    dily: [rail(5, 2.4, 2.4, 0, 2.1), rail(5, 4.8, 2.4, 0, 2.1)],
  },
  {
    id: 'P12',
    nazev: 'Kalistenická konstrukce s ringy',
    material: 'ocel',
    x: -7,
    z: 3.2,
    w: 4,
    d: 0.1,
    h: 2.4,
    poloha: 'odhad',
    vyska: 'odhad',
    zdroj: 'fotky haly na parkourgenerationslondon.com',
    dily: [rail(-7, 3.2, 4, 0, 2.4)],
  },
  {
    id: 'P13',
    nazev: 'Překližková bedna u okna',
    material: 'překližka',
    x: 9,
    z: 0.6,
    w: 1.4,
    d: 1,
    h: 1,
    poloha: 'odhad',
    vyska: 'odhad',
    zdroj: 'fotky haly na parkourgenerationslondon.com',
    dily: [step(piece('print', 9, 0.6, 1.4, 1, 1), 8)],
  },
]

export const dily: Equipment[] = prekazky.flatMap((p) => p.dily)

/** Číslovaná trasa po skutečných prvcích. */
export const trasa: Equipment[] = dily
  .filter((e) => e.number !== undefined)
  .sort((a, b) => a.number! - b.number!)
