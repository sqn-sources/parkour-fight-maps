// Soupis skutečných překážek: Žlutý kopec, Brno.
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
// - poloha: konec Tomešovy ulice u zahrádkářské kolonie pod bývalou transfúzní
//   stanicí Masarykova onkologického ústavu (tisková zpráva MČ Brno-střed),
// - materiál a vzhled: čtyři fotky MČ Brno-střed: šedé vrstvené bloky z 3D
//   tištěného betonu, ocelová zábradlí, povrch ze štěpky s dřevěnými obrubami,
// - půdorys a výšky prvků: převzaté z předchozí verze mapy, ověřené jen
//   porovnáním s fotkami. Obrys plochy je odhad (letecký snímek je starší
//   než hřiště z podzimu 2025).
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
  [-10.2, -9.25],
  [10.2, -9.25],
  [10.2, 9.25],
  [-10.2, 9.25],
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
export const povrch = { nazev: 'štěpka s dřevěnou obrubou', barva: '#c8a878' }

export const prekazky: Prekazka[] = [
  {
    id: 'P01',
    nazev: 'Blok z 3D tištěného betonu',
    material: 'beton (3D tisk)',
    x: 0,
    z: 6.2,
    w: 1.73,
    d: 1,
    h: 0.65,
    poloha: 'odhad',
    vyska: 'odhad',
    zdroj: 'fotky MČ Brno-střed (5. 5. 2026), předchozí verze mapy',
    dily: [step(piece('print', 0, 6.2, 1.73, 1, 0.65), 1)],
  },
  {
    id: 'P02',
    nazev: 'Blok z 3D tištěného betonu',
    material: 'beton (3D tisk)',
    x: -0.64,
    z: 3.28,
    w: 1.6,
    d: 1.08,
    h: 1.1,
    poloha: 'odhad',
    vyska: 'odhad',
    zdroj: 'fotky MČ Brno-střed (5. 5. 2026), předchozí verze mapy',
    dily: [step(piece('print', -0.64, 3.28, 1.6, 1.08, 1.1), 2)],
  },
  {
    id: 'P03',
    nazev: 'Blok z 3D tištěného betonu',
    material: 'beton (3D tisk)',
    x: 0,
    z: 0.17,
    w: 2.24,
    d: 1.66,
    h: 1.58,
    poloha: 'odhad',
    vyska: 'odhad',
    zdroj: 'fotky MČ Brno-střed (5. 5. 2026), předchozí verze mapy',
    dily: [step(piece('print', 0, 0.17, 2.24, 1.66, 1.58), 3)],
  },
  {
    id: 'P04',
    nazev: 'Blok z 3D tištěného betonu',
    material: 'beton (3D tisk)',
    x: -2.82,
    z: -0.9,
    w: 1.6,
    d: 1.6,
    h: 2.05,
    poloha: 'odhad',
    vyska: 'odhad',
    zdroj: 'fotky MČ Brno-střed (5. 5. 2026), předchozí verze mapy',
    dily: [step(piece('print', -2.82, -0.9, 1.6, 1.6, 2.05), 4)],
  },
  {
    id: 'P05',
    nazev: 'Blok z 3D tištěného betonu',
    material: 'beton (3D tisk)',
    x: -5.42,
    z: -3,
    w: 1.21,
    d: 3.1,
    h: 2.57,
    poloha: 'odhad',
    vyska: 'odhad',
    zdroj: 'fotky MČ Brno-střed (5. 5. 2026), předchozí verze mapy',
    dily: [step(piece('print', -5.42, -3, 1.21, 3.1, 2.57), 5)],
  },
  {
    id: 'P06',
    nazev: 'Blok z 3D tištěného betonu',
    material: 'beton (3D tisk)',
    x: -3.15,
    z: -4,
    w: 3.27,
    d: 1.1,
    h: 1.29,
    poloha: 'odhad',
    vyska: 'odhad',
    zdroj: 'fotky MČ Brno-střed (5. 5. 2026), předchozí verze mapy',
    dily: [step(piece('print', -3.15, -4, 3.27, 1.1, 1.29), 6)],
  },
  {
    id: 'P07',
    nazev: 'Blok z 3D tištěného betonu',
    material: 'beton (3D tisk)',
    x: -6.5,
    z: 1.58,
    w: 1.32,
    d: 2.09,
    h: 1.64,
    poloha: 'odhad',
    vyska: 'odhad',
    zdroj: 'fotky MČ Brno-střed (5. 5. 2026), předchozí verze mapy',
    dily: [step(piece('print', -6.5, 1.58, 1.32, 2.09, 1.64), 11)],
  },
  {
    id: 'P08',
    nazev: 'Blok z 3D tištěného betonu',
    material: 'beton (3D tisk)',
    x: -7.69,
    z: 4.73,
    w: 2.53,
    d: 0.72,
    h: 0.89,
    poloha: 'odhad',
    vyska: 'odhad',
    zdroj: 'fotky MČ Brno-střed (5. 5. 2026), předchozí verze mapy',
    dily: [step(piece('print', -7.69, 4.73, 2.53, 0.72, 0.89), 12)],
  },
  {
    id: 'P09',
    nazev: 'Blok z 3D tištěného betonu',
    material: 'beton (3D tisk)',
    x: 5.86,
    z: 0.88,
    w: 1.25,
    d: 2.8,
    h: 1.18,
    poloha: 'odhad',
    vyska: 'odhad',
    zdroj: 'fotky MČ Brno-střed (5. 5. 2026), předchozí verze mapy',
    dily: [step(piece('print', 5.86, 0.88, 1.25, 2.8, 1.18), 9)],
  },
  {
    id: 'P10',
    nazev: 'Blok z 3D tištěného betonu',
    material: 'beton (3D tisk)',
    x: 6.12,
    z: -2.1,
    w: 1.75,
    d: 1.7,
    h: 1.84,
    poloha: 'odhad',
    vyska: 'odhad',
    zdroj: 'fotky MČ Brno-střed (5. 5. 2026), předchozí verze mapy',
    dily: [step(piece('print', 6.12, -2.1, 1.75, 1.7, 1.84), 8)],
  },
  {
    id: 'P11',
    nazev: 'Blok z 3D tištěného betonu',
    material: 'beton (3D tisk)',
    x: 3.23,
    z: -4.6,
    w: 2.52,
    d: 1.11,
    h: 2.4,
    poloha: 'odhad',
    vyska: 'odhad',
    zdroj: 'fotky MČ Brno-střed (5. 5. 2026), předchozí verze mapy',
    dily: [step(piece('print', 3.23, -4.6, 2.52, 1.11, 2.4), 7)],
  },
  {
    id: 'P12',
    nazev: 'Blok z 3D tištěného betonu',
    material: 'beton (3D tisk)',
    x: 0.39,
    z: -5.48,
    w: 1.32,
    d: 1.32,
    h: 1.68,
    poloha: 'odhad',
    vyska: 'odhad',
    zdroj: 'fotky MČ Brno-střed (5. 5. 2026), předchozí verze mapy',
    dily: [step(piece('print', 0.39, -5.48, 1.32, 1.32, 1.68), 10)],
  },
  {
    id: 'P13',
    nazev: 'Blok z 3D tištěného betonu',
    material: 'beton (3D tisk)',
    x: -1.8,
    z: -7.5,
    w: 2.37,
    d: 1.12,
    h: 0.86,
    poloha: 'odhad',
    vyska: 'odhad',
    zdroj: 'fotky MČ Brno-střed (5. 5. 2026), předchozí verze mapy',
    dily: [piece('print', -1.8, -7.5, 2.37, 1.12, 0.86)],
  },
  {
    id: 'P14',
    nazev: 'Ocelové zábradlí',
    material: 'ocel',
    x: 8.15,
    z: 2.4,
    w: 0.1,
    d: 3.6,
    h: 2.32,
    poloha: 'odhad',
    vyska: 'odhad',
    zdroj: 'fotky MČ Brno-střed (5. 5. 2026), předchozí verze mapy',
    dily: [rail(8.15, 2.4, 0, 3.6, 2.32)],
  },
  {
    id: 'P15',
    nazev: 'Ocelové zábradlí',
    material: 'ocel',
    x: -4.83,
    z: 4.36,
    w: 0.1,
    d: 3.6,
    h: 0.92,
    poloha: 'odhad',
    vyska: 'odhad',
    zdroj: 'fotky MČ Brno-střed (5. 5. 2026), předchozí verze mapy',
    dily: [rail(-4.83, 4.36, 0, 3.6, 0.92)],
  },
  {
    id: 'P16',
    nazev: 'Ocelové zábradlí',
    material: 'ocel',
    x: -3.52,
    z: 4.36,
    w: 0.1,
    d: 3.6,
    h: 1.16,
    poloha: 'odhad',
    vyska: 'odhad',
    zdroj: 'fotky MČ Brno-střed (5. 5. 2026), předchozí verze mapy',
    dily: [rail(-3.52, 4.36, 0, 3.6, 1.16)],
  },
  {
    id: 'P17',
    nazev: 'Ocelové zábradlí',
    material: 'ocel',
    x: 3.43,
    z: 1,
    w: 0.1,
    d: 4.22,
    h: 1.3,
    poloha: 'odhad',
    vyska: 'odhad',
    zdroj: 'fotky MČ Brno-střed (5. 5. 2026), předchozí verze mapy',
    dily: [rail(3.43, 1, 0, 4.22, 1.3)],
  },
  {
    id: 'P18',
    nazev: 'Ocelové zábradlí',
    material: 'ocel',
    x: 4.9,
    z: 5.67,
    w: 3.35,
    d: 0.1,
    h: 0.9,
    poloha: 'odhad',
    vyska: 'odhad',
    zdroj: 'fotky MČ Brno-střed (5. 5. 2026), předchozí verze mapy',
    dily: [rail(4.9, 5.67, 3.35, 0, 0.9)],
  },
  {
    id: 'P19',
    nazev: 'Ocelové zábradlí',
    material: 'ocel',
    x: 1.34,
    z: -2.15,
    w: 3.55,
    d: 0.1,
    h: 1.75,
    poloha: 'odhad',
    vyska: 'odhad',
    zdroj: 'fotky MČ Brno-střed (5. 5. 2026), předchozí verze mapy',
    dily: [rail(1.34, -2.15, 3.55, 0, 1.75)],
  },
]

export const dily: Equipment[] = prekazky.flatMap((p) => p.dily)

/** Číslovaná trasa po skutečných prvcích. */
export const trasa: Equipment[] = dily
  .filter((e) => e.number !== undefined)
  .sort((a, b) => a.number! - b.number!)
