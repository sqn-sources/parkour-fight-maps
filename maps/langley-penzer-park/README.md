# Penzer Park – Langley

Parkourový park v [Penzer Action Park](https://www.langleycity.ca/ourcommunity/parks-trails) na adrese 4748 198C Street v Langley (Britská Kolumbie). Podle projektanta Parkour Visions má 10 000 čtverečních stop (asi 930 m²) a byl dokončený v roce 2017. Prvky jsou trámy, sloupy a plošiny ze žlutého cedru z ostrova Vancouver na pryžové dopadové ploše, s hrazdami, zapuštěnou trampolínou a menší dětskou zónou. Bike park a pumptrack ve stejném parku do mapy nepatří.

- Typ: venkovní hřiště ve skutečné velikosti 1 : 1 (`defineMap`), kolem trávník a stromy parku
- Plánek skutečného stavu: [plan.svg](plan.svg) (generuje ho `plan.ts` ze stejného soupisu jako hru)
- Soupis překážek: [prvky.ts](prvky.ts), jediný zdroj pro hru, plánek i testy
- Přístup: veřejný městský park, vstup zdarma
- Autor: Parkour & Fight

## Zdroje

| Zdroj                                                                                      | Co dokládá                                    | Ověřeno      |
| ------------------------------------------------------------------------------------------ | --------------------------------------------- | ------------ |
| [OpenStreetMap, cesta 1043526470](https://www.openstreetmap.org/way/1043526470)            | obrys pryžové plochy, 924 m²                  | 20. 12. 2026 |
| [Letecký snímek Bing](https://www.bing.com/maps?cp=49.088285~-122.670414&lvl=20&style=a)   | poloha a půdorys prvků, stíny pro odhad výšek | 20. 12. 2026 |
| [Parkour Visions – portfolio](https://colin-macdonald-8zhd.squarespace.com/parks)          | plocha 10 000 sq ft, dokončení 2017           | 20. 12. 2026 |
| [CBC News](https://amp.cbc.ca/news/canada/british-columbia/parkour-park-langley-1.4180862) | žlutý cedr, trampolína, šplhací stěny, hrazdy | 20. 12. 2026 |

## Postup

1. Obrys pryžové plochy je převzatý z OSM a sedí s leteckým snímkem.
2. Polohy a půdorysy prvků jsou odměřené z leteckého snímku Bing v metrové mřížce (±0,5 m).
3. Výšky jsou odhadnuté podle délky stínů. Žádný rozměr provozovatel nezveřejňuje, proto mají všechny prvky jistotu _odhad_. Obrys plochy je _doloženo_.

## Soupis překážek

Polohy jsou středy v metrech (x / z, osa x od prvního bloku trasy, osa z od středu hřiště), rozměry w × d × h v metrech.

| ID  | Typ                                  | Poloha x / z  | w    | d    | h   | Materiál         | Jistota (poloha / výška) | Zdroj                           |
| --- | ------------------------------------ | ------------- | ---- | ---- | --- | ---------------- | ------------------------ | ------------------------------- |
| P01 | Skupina cedrových kůlů (dětská zóna) | -34.5 / -7.6  | 4.45 | 4.54 | 0.9 | žlutý cedr       | odhad                    | letecký snímek Bing + obrys OSM |
| P02 | Cedrová zídka                        | -28.6 / -8.8  | 4.65 | 0.4  | 1.6 | žlutý cedr       | odhad                    | letecký snímek Bing + obrys OSM |
| P03 | Trubkový rám                         | -24.9 / -10.1 | 2.4  | 4.65 | 1.4 | ocel             | odhad                    | letecký snímek Bing + obrys OSM |
| P04 | Tři rovnoběžné cedrové trámy         | -17.8 / -10.7 | 5.2  | 3.65 | 1   | žlutý cedr       | odhad                    | letecký snímek Bing + obrys OSM |
| P05 | Vysoký cedrový blok                  | -11.6 / -10.4 | 2.35 | 4.05 | 2.8 | žlutý cedr       | odhad                    | letecký snímek Bing + obrys OSM |
| P06 | Rám s vysokou hrazdou                | -3.0 / -9.4   | 5.1  | 0.1  | 2.3 | ocel             | odhad                    | letecký snímek Bing + obrys OSM |
| P07 | Dvojice plošin                       | -5.1 / -3.5   | 2.75 | 3.94 | 2.4 | žlutý cedr       | odhad                    | letecký snímek Bing + obrys OSM |
| P08 | Hrazda ve tvaru L                    | -8.9 / 0.4    | 3.2  | 3.05 | 1.8 | ocel             | odhad                    | letecký snímek Bing + obrys OSM |
| P09 | Balanční trám                        | -5.5 / 2.4    | 0.4  | 4.5  | 1   | žlutý cedr       | odhad                    | letecký snímek Bing + obrys OSM |
| P10 | Vyšší balanční trám                  | -2.7 / 2.0    | 0.45 | 4.5  | 1.3 | žlutý cedr       | odhad                    | letecký snímek Bing + obrys OSM |
| P11 | Nízký špalek                         | -9.4 / 2.5    | 1.3  | 0.4  | 0.6 | žlutý cedr       | odhad                    | letecký snímek Bing + obrys OSM |
| P12 | Nízký špalek                         | -4.4 / 4.1    | 1.4  | 0.4  | 0.6 | žlutý cedr       | odhad                    | letecký snímek Bing + obrys OSM |
| P13 | Síť cedrových zídek                  | 1.0 / 3.6     | 8.75 | 5.31 | 1.6 | žlutý cedr       | odhad                    | letecký snímek Bing + obrys OSM |
| P14 | Široké prkno                         | 0.0 / 7.3     | 1.2  | 4.4  | 0.5 | žlutý cedr       | odhad                    | letecký snímek Bing + obrys OSM |
| P15 | Široký nízký trám                    | 7.2 / 4.0     | 4.25 | 1.3  | 0.9 | žlutý cedr       | odhad                    | letecký snímek Bing + obrys OSM |
| P16 | Malý blok                            | 8.9 / 3.0     | 1.6  | 0.6  | 0.6 | žlutý cedr       | odhad                    | letecký snímek Bing + obrys OSM |
| P17 | Plošina se zábradlím                 | 7.5 / -3.1    | 6.3  | 2.8  | 2.6 | žlutý cedr, ocel | odhad                    | letecký snímek Bing + obrys OSM |
| P18 | Hrazda u plošiny                     | 3.5 / -5.7    | 2.8  | 0.1  | 2   | ocel             | odhad                    | letecký snímek Bing + obrys OSM |
| P19 | Nízký trám na okraji                 | 5.0 / 8.9     | 0.3  | 2.2  | 0.6 | žlutý cedr       | odhad                    | letecký snímek Bing + obrys OSM |

## Číslovaná trasa

Trasa vede jen po skutečných prvcích, žádné herní věže mapa nemá. Pořadí je **pouze ve hře**, na skutečném hřišti čísla nejsou.

1. P14 široké prkno
2. P10 vyšší balanční trám
3. P07 dvojice plošin
4. P09 balanční trám
5. P11 nízký špalek
6. P12 nízký špalek
7. P13 síť cedrových zídek
8. P13 síť cedrových zídek
9. P13 síť cedrových zídek
10. P13 síť cedrových zídek
11. P13 síť cedrových zídek
12. P15 široký nízký trám

## Rozdíly mezi skutečností a hrou

- Hřiště má skutečnou velikost a orientaci. Trávník, stromy a cesty kolem jsou zjednodušené, polohy stromů jsou **pouze ve hře**.
- Prvky hlavní (východní) části jsou ve skutečnosti natočené asi o 26,6° k ose východ–západ. Ve hře jsou srovnané do os x a z, středy zůstávají na místě.
- Trubkový rám P03 má ve hře jen dvě podélné trubky.
- Zapuštěná trampolína je ve hře jen plocha jiné barvy.
- Dětská zóna s umělými kameny je zjednodušená na skupinu kůlů P01.

## Co chybí

- fotky s rozměry nebo výkres od projektanta (výšky prvků)
- snímek vyšší kvality pro tenké trubkové rámy v severní části
