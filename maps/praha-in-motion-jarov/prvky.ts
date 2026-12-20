// Soupis překážek parkourové haly In Motion Academy, Na Jarově 2424/2, Praha 3.
//
// Z tohoto jediného soupisu vzniká herní mapa (index.ts), schéma haly
// (plan.ts → plan.svg) i tabulka v README.md. Soubor nepoužívá prohlížeč,
// takže ho jde načíst i v Node.js.
//
// Co je doložené:
// - plocha haly 504 m² (stránka pronájmu haly na imacademy.cz),
// - charakter haly z osmi fotek provozovatele: překližkové stěny po obvodu,
//   černá pryžová podlaha, modrý gymnastický pás podél jedné dlouhé stěny,
//   molitanová jáma u vysoké plošiny, schodiště, žluté ocelové hrazdy,
//   řada trojbokých bloků, trubková konstrukce a posuvné bedny uprostřed,
//   ocelové příhradové vazníky se zářivkami a pás oken nad obložením.
//
// Co doložené není: půdorysné rozměry haly, poloha prvků a výšky. Provozovatel
// navíc prostředek haly mění („posuvné překážky“). Hala má proto ve hře
// rozměr 30 × 16,8 m, který dává doloženou plochu 504 m², ale poměr stran je
// odhad z fotek. Plánek je schéma bez měřítka a orientace ke světovým
// stranám není ověřená.
//
// Souřadnice ve hře: metry od středu haly, +x podél delší osy (konec
// se vstupem a molitanovou jámou), +z ke straně s pásem oken.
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
  /** Herní model překážky. Prázdné pole znamená jen plochu na podlaze. */
  dily: Equipment[]
}

/** Poloviční rozměry haly ve hře (30 × 16,8 m = 504 m²). */
export const hala = { x: 15, z: 8.4, plocha: 504, obklad: 3.2, vazniky: 7, strecha: 8.2 }

/** Vstup ze zázemí (šatny, posezení) na konci haly. */
export const vstup = { nazev: 'Vstup ze zázemí', x: 15, z: -6.5, d: 1.6 }

const FOTO = 'fotky haly na imacademy.cz (pronájem haly, Praha)'

/** Číslo trasy pro herní model (trasa vede po skutečných blocích). */
function step(e: Equipment, n: number): Equipment {
  e.number = n
  return e
}

function around(dily: Equipment[]) {
  const x0 = Math.min(...dily.map((e) => e.x - e.w / 2))
  const x1 = Math.max(...dily.map((e) => e.x + e.w / 2))
  const z0 = Math.min(...dily.map((e) => e.z - e.d / 2))
  const z1 = Math.max(...dily.map((e) => e.z + e.d / 2))
  const r = (v: number) => Math.round(v * 100) / 100
  return {
    x: r((x0 + x1) / 2),
    z: r((z0 + z1) / 2),
    w: r(x1 - x0),
    d: r(z1 - z0),
    h: Math.max(...dily.map((e) => e.top)),
  }
}

type Zadani = Omit<Prekazka, 'x' | 'z' | 'w' | 'd' | 'h' | 'poloha' | 'vyska' | 'zdroj'> &
  Partial<Pick<Prekazka, 'x' | 'z' | 'w' | 'd' | 'h' | 'poloha' | 'vyska' | 'zdroj'>>

function p(z: Zadani): Prekazka {
  const box = z.dily.length ? around(z.dily) : { x: z.x!, z: z.z!, w: z.w!, d: z.d!, h: z.h ?? 0 }
  return { poloha: 'odhad', vyska: 'odhad', zdroj: FOTO, ...box, ...z } as Prekazka
}

export const prekazky: Prekazka[] = [
  p({
    id: 'P01',
    nazev: 'Modrý gymnastický pás',
    material: 'gymnastický koberec',
    x: -0.75,
    z: -6.5,
    w: 20.5,
    d: 3.8,
    h: 0,
    dily: [],
  }),
  p({
    id: 'P02',
    nazev: 'Molitanová jáma',
    material: 'molitanové kostky v překližkovém rámu',
    x: 12.05,
    z: 5.8,
    w: 5.1,
    d: 4.8,
    h: 0.9,
    dily: [],
  }),
  p({
    id: 'P03',
    nazev: 'Vysoká plošina nad jámou se šikmou stěnou',
    material: 'překližka',
    dily: [piece('print', 12.05, 1.1, 5.1, 4.6, 2.4)],
  }),
  p({
    id: 'P04',
    nazev: 'Schodiště ze čtyř stupňů',
    material: 'překližka',
    dily: [0.45, 0.9, 1.35, 1.8].map((h, i) => piece('print', 11.4 + i * 0.9, -2.9, 0.9, 3.2, h)),
  }),
  p({
    id: 'P05',
    nazev: 'Plošina v rohu u oken',
    material: 'překližka',
    dily: [step(piece('print', -10, 5.5, 3.6, 5.4, 3), 4)],
  }),
  p({
    id: 'P06',
    nazev: 'Vysoká stěna na čele haly',
    material: 'překližka, žlutá hrazda',
    dily: [step(piece('print', -13.45, 2, 2.9, 8, 3.6), 5)],
  }),
  p({
    id: 'P07',
    nazev: 'Plošina v rohu u gymnastického pásu',
    material: 'překližka',
    dily: [step(piece('print', -13.45, -5.9, 2.9, 4.6, 2.6), 6)],
  }),
  p({
    id: 'P08',
    nazev: 'Řada stupňovitých beden',
    material: 'překližka',
    dily: [
      step(piece('print', 0, 1.5, 2.2, 0.9, 1), 1),
      step(piece('print', -3.2, 1.5, 1.6, 1.6, 1.6), 2),
      step(piece('print', -6.4, 3.4, 2, 2, 2.3), 3),
    ],
  }),
  p({
    id: 'P09',
    nazev: 'Dvojice beden uprostřed',
    material: 'překližka',
    dily: [step(piece('print', -9.4, -1.8, 2, 2, 1.9), 7), step(piece('print', -5, -2.4, 1.4, 1.4, 1.2), 8)],
  }),
  p({
    id: 'P10',
    nazev: 'Řada trojbokých bloků',
    material: 'překližka',
    dily: [2.6, 4.3, 6, 7.7].map((x) => piece('slope', x, 5.5, 1.2, 1.6, 1.2)),
  }),
  p({
    id: 'P11',
    nazev: 'Trubková konstrukce',
    material: 'ocel',
    dily: [rail(4.5, 0.8, 3, 0, 1.6), rail(4.5, 2.8, 3, 0, 1.6), rail(4.5, 1.8, 3, 0, 2.4)],
  }),
  p({
    id: 'P12',
    nazev: 'Samostatná žlutá hrazda',
    material: 'ocel',
    dily: [rail(1.5, -1.8, 2.6, 0, 2.3)],
  }),
  p({
    id: 'P13',
    nazev: 'Posuvné bedny na gymnastickém pásu',
    material: 'překližka, žlutá žíněnka',
    dily: [piece('print', -6, -6.5, 1.4, 0.9, 1), piece('print', -3.4, -6.6, 1.6, 1, 0.6)],
  }),
]

/** Všechny herní díly. Trasa jsou díly s číslem. */
export const dily = prekazky.flatMap((p) => p.dily)
export const trasa = dily.filter((e) => e.number !== undefined).sort((a, b) => a.number! - b.number!)
