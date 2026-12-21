# Výstaviště – Praha 7

Parkourové hřiště [Na Výstavišti](https://navystavisti.cz/sport/parkour-hriste/) v Praze 7 leží ve stínu stromů vedle skateparku. Je to protáhlá tartanová plocha (426 m² podle OSM) s velkou betonovou kostkou, lomenými betonovými stěnami, dřevěnými rámy s hrazdami a šikmými trámy.

- Typ: venkovní hřiště ve skutečné velikosti 1 : 1 (`defineMap`), kolem trávník a stromy parku
- Plánek skutečného stavu: [plan.svg](plan.svg) (generuje ho `plan.ts` ze stejného soupisu jako hru)
- Soupis překážek: [prvky.ts](prvky.ts), jediný zdroj pro hru, plánek i testy
- Přístup: veřejné, denně, vstup zdarma
- Autor: Parkour & Fight

## Zdroje

| Zdroj                                                                                       | Co dokládá                                     | Ověřeno      |
| ------------------------------------------------------------------------------------------- | ---------------------------------------------- | ------------ |
| [OpenStreetMap, parkourové hřiště 1182020911](https://www.openstreetmap.org/way/1182020911) | poloha a obrys tartanové plochy, 426 m²        | 20. 12. 2026 |
| [Letecký snímek Bing](https://www.bing.com/maps?cp=50.108650~14.423830&lvl=21&style=a)      | tvar plochy a půdorys prvků mimo koruny stromů | 20. 12. 2026 |
| [Na Výstavišti – parkourové hřiště](https://navystavisti.cz/sport/parkour-hriste/)          | provoz a otevírací doba hřiště                 | 20. 12. 2026 |

## Postup

1. Obrys je plocha sport=parkour z OSM zpřesněná podle leteckého snímku Bing.
2. Prvky jsou odměřené z leteckého snímku (±0,5 m). Výšky jsou převzaté z předchozí verze mapy nebo odhadnuté podle stínů, proto mají jistotu _odhad_.
3. Mapa je natočená o 23°, aby delší osa hřiště ležela na ose x a prvky šly postavit rovnoběžně s osami.

## Soupis překážek

Polohy jsou středy v metrech (x / z, počátek je popsaný v prvky.ts), rozměry w × d × h v metrech.

| ID  | Typ                             | Poloha x / z | w    | d    | h    | Materiál     | Jistota (poloha / výška) | Zdroj               |
| --- | ------------------------------- | ------------ | ---- | ---- | ---- | ------------ | ------------------------ | ------------------- |
| P01 | Velká betonová kostka           | 6.7 / -2.6   | 2.5  | 2.5  | 2.45 | beton        | odhad                    | letecký snímek Bing |
| P02 | Lomená betonová stěna           | 4.2 / -4.5   | 1.8  | 1.6  | 2.54 | beton        | odhad                    | letecký snímek Bing |
| P03 | Nízká lomená stěna              | 1.6 / -0.8   | 1.4  | 1.4  | 0.9  | beton        | odhad                    | letecký snímek Bing |
| P04 | Lomená stěna                    | 8.8 / -1.4   | 1.5  | 1.6  | 1.36 | beton        | odhad                    | letecký snímek Bing |
| P05 | Lomená stěna                    | 8.2 / 0.7    | 1.8  | 1.8  | 1.37 | beton        | odhad                    | letecký snímek Bing |
| P06 | Dřevěný rám s hrazdami          | 13.8 / -3.0  | 3.4  | 1.9  | 2.42 | ocel a dřevo | odhad                    | letecký snímek Bing |
| P07 | Šikmé dřevěné trámy             | 11.6 / 0.0   | 3.3  | 1.65 | 0.95 | dřevo        | odhad                    | letecký snímek Bing |
| P08 | Nízké hrazdy                    | 16.4 / 2.7   | 2.8  | 1.2  | 0.92 | ocel         | odhad                    | letecký snímek Bing |
| P09 | Dřevěné trámy u východního rámu | 17.6 / -3.4  | 3.3  | 0.45 | 1.38 | dřevo        | odhad                    | letecký snímek Bing |
| P10 | Dlouhá betonová stěna           | 21.7 / -4.6  | 3.1  | 0.5  | 2.16 | beton        | odhad                    | letecký snímek Bing |
| P11 | Lomená stěna u jižního okraje   | 22.0 / 4.2   | 1.89 | 1.95 | 2.53 | beton        | odhad                    | letecký snímek Bing |
| P12 | Šikmý blok                      | 0.0 / -1.9   | 1.2  | 1.2  | 0.82 | beton        | odhad                    | letecký snímek Bing |
| P13 | Šikmý blok                      | 1.6 / 1.6    | 1.31 | 1.31 | 1.23 | beton        | odhad                    | letecký snímek Bing |

## Číslovaná trasa

Trasa vede jen po skutečných prvcích, žádné herní věže mapa nemá. Pořadí je **pouze ve hře**, na skutečném hřišti čísla nejsou.

1. P12 šikmý blok
2. P01 velká betonová kostka
3. P03 nízká lomená stěna
4. P02 lomená betonová stěna
5. P03 nízká lomená stěna
6. P04 lomená stěna
7. P05 lomená stěna
8. P04 lomená stěna
9. P02 lomená betonová stěna
10. P05 lomená stěna
11. P07 šikmé dřevěné trámy
12. P09 dřevěné trámy u východního rámu

## Rozdíly mezi skutečností a hrou

- Hřiště má skutečnou velikost a orientaci. Trávník, stromy a cesty kolem jsou zjednodušené, polohy stromů jsou **pouze ve hře**.
- Lomené stěny jsou ve skutečnosti v různých úhlech, ve hře jsou složené ze dvou kolmých stěn.
- Dřevěné rámy jsou zjednodušené na hrazdy a trámy, svislé sloupky chybí.
- Část hřiště pod korunami stromů na snímku není vidět, prvky tam můžou chybět.

## Co chybí

- fotky z úrovně země s rozměry prvků
- pohled na část hřiště pod korunami stromů
