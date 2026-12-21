# PKGen Republic – Londýn

Krytá hala [Parkour Generations](https://parkourgenerationslondon.com/london-parkour-gym/) v komplexu Republic (Import Building, Blackwall, Londýn E14). Provozovatel ji popisuje jako halu s modulární parkourovou zónou, silovou zónou a kalistenikou, s velkými okny a spoustou denního světla.

- Typ: krytá hala (`defineMap`) se stěnami, stropem a světly
- Schéma haly: [plan.svg](plan.svg) (generuje ho `plan.ts` ze stejného soupisu jako hru, bez měřítka k realitě)
- Soupis překážek: [prvky.ts](prvky.ts), jediný zdroj pro hru, schéma i testy
- Přístup: od 14 let, lekce a volné tréninky podle rozvrhu provozovatele
- Autor: Parkour & Fight

## Zdroje

| Zdroj                                                                                                  | Co dokládá                                                                             | Ověřeno      |
| ------------------------------------------------------------------------------------------------------ | -------------------------------------------------------------------------------------- | ------------ |
| [Parkour Generations London – hala Republic](https://parkourgenerationslondon.com/london-parkour-gym/) | adresa, popis zón haly, fotky                                                          | 20. 12. 2026 |
| [Fotka haly (Wide_1)](https://parkourgenerationslondon.com/wp-content/uploads/2023/04/Wide_1.jpg)      | překližkové stěny, červené lešení, šikmé desky, vysoký sloup, lešenářská krychle, okna | 20. 12. 2026 |
| [Fotka haly (Wide_2)](https://parkourgenerationslondon.com/wp-content/uploads/2023/04/Wide_2.jpg)      | černá pryžová podlaha, sloupy, kalistenická konstrukce                                 | 20. 12. 2026 |

## Postup

1. Vzhled haly a druhy prvků jsou z fotek provozovatele.
2. Rozměry haly, polohy a výšky prvků provozovatel nezveřejňuje. Jsou odhadnuté z fotek podle výšky dveří a lidí, proto mají všechny prvky jistotu _odhad_ a plánek je jen schéma.
3. Modulární prvky se v hale přestavují, mapa ukazuje stav z fotek z roku 2023.

## Soupis překážek

Polohy jsou středy v metrech od středu haly (x / z), rozměry w × d × h v metrech.

| ID  | Typ                               | Poloha x / z | w   | d   | h   | Materiál  | Jistota (poloha / výška) | Zdroj                                      |
| --- | --------------------------------- | ------------ | --- | --- | --- | --------- | ------------------------ | ------------------------------------------ |
| P01 | Překližková stěna u zadní stěny   | -6.0 / -6.5  | 3   | 0.7 | 2.6 | překližka | odhad                    | fotky haly na parkourgenerationslondon.com |
| P02 | Šikmá překližková deska           | -3.7 / -6.2  | 1.2 | 1.4 | 2.2 | překližka | odhad                    | fotky haly na parkourgenerationslondon.com |
| P03 | Nízká překližková stěna           | -1.4 / -6.5  | 2.6 | 0.8 | 1.6 | překližka | odhad                    | fotky haly na parkourgenerationslondon.com |
| P04 | Překližková stěna                 | 1.9 / -6.5   | 3   | 0.8 | 2   | překližka | odhad                    | fotky haly na parkourgenerationslondon.com |
| P05 | Červené trubkové lešení s hrazdou | -2.0 / -4.9  | 8   | 0.1 | 2.3 | ocel      | odhad                    | fotky haly na parkourgenerationslondon.com |
| P06 | Vysoký překližkový sloup          | 5.0 / -3.2   | 0.9 | 0.9 | 2.4 | překližka | odhad                    | fotky haly na parkourgenerationslondon.com |
| P07 | Překližková bedna                 | 8.2 / -4.6   | 1.3 | 0.9 | 1.2 | překližka | odhad                    | fotky haly na parkourgenerationslondon.com |
| P08 | Nízká překližková bedna           | 0.0 / 0.4    | 1.6 | 1.2 | 0.8 | překližka | odhad                    | fotky haly na parkourgenerationslondon.com |
| P09 | Překližková bedna                 | -2.6 / -0.8  | 1.4 | 1   | 1.2 | překližka | odhad                    | fotky haly na parkourgenerationslondon.com |
| P10 | Překližková bedna                 | 2.8 / -1.2   | 1.2 | 1.2 | 1.5 | překližka | odhad                    | fotky haly na parkourgenerationslondon.com |
| P11 | Pozinkovaná lešenářská krychle    | 5.0 / 3.6    | 2.4 | 2.5 | 2.1 | ocel      | odhad                    | fotky haly na parkourgenerationslondon.com |
| P12 | Kalistenická konstrukce s ringy   | -7.0 / 3.2   | 4   | 0.1 | 2.4 | ocel      | odhad                    | fotky haly na parkourgenerationslondon.com |
| P13 | Překližková bedna u okna          | 9.0 / 0.6    | 1.4 | 1   | 1   | překližka | odhad                    | fotky haly na parkourgenerationslondon.com |

## Číslovaná trasa

Trasa vede jen po skutečných blocích haly, žádné herní věže mapa nemá. Pořadí je **pouze ve hře**.

1. P08 nízká překližková bedna
2. P02 šikmá překližková deska
3. P01 překližková stěna u zadní stěny
4. P03 nízká překližková stěna
5. P04 překližková stěna
6. P06 vysoký překližkový sloup
7. P07 překližková bedna
8. P13 překližková bedna u okna
9. P10 překližková bedna
10. P09 překližková bedna

## Rozdíly mezi skutečností a hrou

- Bílé kulaté sloupy uprostřed haly a silová zóna s činkami ve hře chybí.
- Červené a pozinkované lešení je zjednodušené na hrazdy, svislé trubky chybí.
- Rozměry haly jsou odhad.

## Co chybí

- půdorys nebo rozměry haly
- výšky prvků a stropu
- aktuální rozestavění modulárních prvků
