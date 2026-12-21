# The Monkey Vault – Toronto

Krytá parkourová hala [The Monkey Vault](https://www.themonkeyvault.com/about/) v Downsview Parku v Torontu (75 Carl Hall Rd). Provozovatel uvádí přes 10 000 čtverečních stop parkourových sestav, pěnové jámy, pružnou gymnastickou podlahu a silovou zónu.

- Typ: krytá hala (`defineMap`) se stěnami, stropem a světly
- Schéma haly: [plan.svg](plan.svg) (generuje ho `plan.ts` ze stejného soupisu jako hru, bez měřítka k realitě)
- Soupis překážek: [prvky.ts](prvky.ts), jediný zdroj pro hru, schéma i testy
- Přístup: lekce a volné tréninky podle rozvrhu provozovatele
- Autor: Parkour & Fight

## Zdroje

| Zdroj                                                                   | Co dokládá                                                                             | Ověřeno      |
| ----------------------------------------------------------------------- | -------------------------------------------------------------------------------------- | ------------ |
| [The Monkey Vault – Visit Us](https://www.themonkeyvault.com/about/)    | velikost haly přes 10 000 sq ft, pěnová jáma, pružná podlaha, stěny, hrazdy a zábradlí | 20. 12. 2026 |
| [Fotka haly (gym-04)](https://www.themonkeyvault.com/assets/gym-04.jpg) | šedé a tmavé bloky, nízké stěny, umělý trávník, zábradlí, strop s vazníky, okna        | 20. 12. 2026 |

## Postup

1. Velikost haly je z textu provozovatele, vzhled a druhy prvků z jeho fotek.
2. Půdorys, polohy a výšky prvků provozovatel nezveřejňuje. Jsou odhadnuté z fotek podle výšky lidí a zábradlí, proto mají všechny prvky jistotu _odhad_ a plánek je jen schéma.

## Soupis překážek

Polohy jsou středy v metrech od středu haly (x / z), rozměry w × d × h v metrech.

| ID  | Typ                       | Poloha x / z | w   | d   | h   | Materiál       | Jistota (poloha / výška) | Zdroj                            |
| --- | ------------------------- | ------------ | --- | --- | --- | -------------- | ------------------------ | -------------------------------- |
| P01 | Šedý blok                 | 0.0 / 4.0    | 1.4 | 1   | 0.8 | beton (vzhled) | odhad                    | fotky haly na themonkeyvault.com |
| P02 | Nízký lichoběžníkový blok | -3.0 / 5.0   | 1.8 | 0.9 | 0.9 | beton (vzhled) | odhad                    | fotky haly na themonkeyvault.com |
| P03 | Tmavý blok                | -3.4 / 1.8   | 1.5 | 0.9 | 1.1 | beton (vzhled) | odhad                    | fotky haly na themonkeyvault.com |
| P04 | Šedý blok                 | -6.4 / 2.6   | 1.2 | 1.2 | 1.2 | beton (vzhled) | odhad                    | fotky haly na themonkeyvault.com |
| P05 | Dlouhá nízká stěna        | -8.8 / 5.0   | 3.2 | 1.1 | 1   | beton (vzhled) | odhad                    | fotky haly na themonkeyvault.com |
| P06 | Blok s dřevěnou deskou    | 0.0 / -0.6   | 1.4 | 1   | 1.3 | beton a dřevo  | odhad                    | fotky haly na themonkeyvault.com |
| P07 | Tmavý blok                | 0.4 / -3.4   | 1.6 | 0.9 | 1   | beton (vzhled) | odhad                    | fotky haly na themonkeyvault.com |
| P08 | Šedá stěna s oknem        | -7.0 / -2.0  | 1.4 | 0.4 | 2.2 | beton (vzhled) | odhad                    | fotky haly na themonkeyvault.com |
| P09 | Nízká stěna do U          | 4.5 / 0.4    | 5   | 4   | 1   | beton (vzhled) | odhad                    | fotky haly na themonkeyvault.com |
| P10 | Tmavý vysoký blok         | 9.0 / 1.2    | 1.4 | 1.4 | 1.5 | beton (vzhled) | odhad                    | fotky haly na themonkeyvault.com |
| P11 | Dlouhá stěna u oken       | 9.5 / -3.6   | 6   | 1   | 1.2 | beton (vzhled) | odhad                    | fotky haly na themonkeyvault.com |
| P12 | Vysoká šedá stěna         | 4.0 / -7.5   | 4   | 1.4 | 2.4 | beton (vzhled) | odhad                    | fotky haly na themonkeyvault.com |
| P13 | Ocelové zábradlí          | -3.0 / -6.0  | 4   | 0.1 | 1.1 | ocel           | odhad                    | fotky haly na themonkeyvault.com |
| P14 | Hrazda nad stěnou         | 4.0 / -5.6   | 3.2 | 0.1 | 2.1 | ocel           | odhad                    | fotky haly na themonkeyvault.com |
| P15 | Šedý blok                 | 13.0 / 3.4   | 1.3 | 1.3 | 1   | beton (vzhled) | odhad                    | fotky haly na themonkeyvault.com |
| P16 | Šedá stěna                | -13.0 / -1.0 | 4   | 1   | 1.6 | beton (vzhled) | odhad                    | fotky haly na themonkeyvault.com |

## Číslovaná trasa

Trasa vede jen po skutečných blocích haly, žádné herní věže mapa nemá. Pořadí je **pouze ve hře**.

1. P01 šedý blok
2. P02 nízký lichoběžníkový blok
3. P03 tmavý blok
4. P04 šedý blok
5. P05 dlouhá nízká stěna
6. P16 šedá stěna
7. P08 šedá stěna s oknem
8. P06 blok s dřevěnou deskou
9. P07 tmavý blok
10. P09 nízká stěna do u
11. P09 nízká stěna do u
12. P09 nízká stěna do u

## Rozdíly mezi skutečností a hrou

- Pružná gymnastická podlaha, silová zóna a kontejner u stěny ve hře chybí.
- Pěnová jáma je ve hře jen modrá plocha na podlaze.
- Polohy prvků a rozměry haly jsou odhad.

## Co chybí

- půdorys haly
- polohy a výšky prvků
- výška stropu
