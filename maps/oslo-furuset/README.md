# Furuset – Oslo

Parkourový park ve [Verdensparken](https://www.openstreetmap.org/way/156523957) na Furusetu ve východním Oslu. Na štěrkové ploše stojí velké lešení z ocelových tyčí s hrazdami v několika výškách a žebříkem, vedle něj skupina vysokých kůlů.

- Typ: venkovní hřiště z dat (`defineCourt`)
- Plánek skutečného stavu: [plan.svg](plan.svg) (generuje ho `plan.ts` ze stejného soupisu jako hru)
- Soupis překážek: [prvky.ts](prvky.ts), jediný zdroj pro hru, plánek i testy
- Přístup: veřejný park, vstup zdarma
- Autor: Parkour & Fight

## Zdroje

| Zdroj                                                                                  | Co dokládá                                         | Ověřeno      |
| -------------------------------------------------------------------------------------- | -------------------------------------------------- | ------------ |
| [Letecký snímek Bing](https://www.bing.com/maps?cp=59.944370~10.896580&lvl=21&style=a) | obrys štěrkové plochy, poloha lešení a kůlů, stíny | 20. 12. 2026 |
| [OpenStreetMap, Furuset parkourpark](https://www.openstreetmap.org/node/7490649694)    | název a poloha parkourového parku                  | 20. 12. 2026 |
| [OpenStreetMap, sport=parkour](https://www.openstreetmap.org/node/2501479523)          | poloha parkourové plochy                           | 20. 12. 2026 |

## Postup

1. Poloha parkourového parku je z OSM, obrys štěrkové plochy a prvky jsou odměřené z leteckého snímku Bing (±0,5 m).
2. Výšky tyčí lešení jsou odhadnuté z perspektivy na snímku, výšky kůlů podle délky stínů. Všechny prvky mají jistotu _odhad_.

## Soupis překážek

Polohy jsou středy v metrech od středu plochy (x / z), rozměry w × d × h v metrech.

| ID  | Typ                                          | Poloha x / z | w    | d    | h   | Materiál | Jistota (poloha / výška) | Zdroj               |
| --- | -------------------------------------------- | ------------ | ---- | ---- | --- | -------- | ------------------------ | ------------------- |
| P01 | Ocelové lešení s hrazdami v několika výškách | 1.6 / -1.8   | 8.6  | 6.15 | 3   | ocel     | odhad                    | letecký snímek Bing |
| P02 | Skupina vysokých kůlů                        | -2.1 / 2.8   | 5.05 | 2.15 | 3   | dřevo    | odhad                    | letecký snímek Bing |

## Rozdíly mezi skutečností a hrou

- Hřiště je ve hře zvětšené 9× (plocha 148,5 × 153,36 m), aby se vešla číslovaná trasa. Skutečné prvky stojí v měřítku 1 : 1 na západě plochy, trasa po věžích je **pouze ve hře**.
- Lešení je ve skutečnosti natočené asi o 18° a má svislé sloupky, žebřík a šikmé vzpěry. Ve hře je zjednodušené na šest podélných hrazd ve stejných výškách.

## Co chybí

- fotky z úrovně země (výšky lešení a kůlů)
- plán parku od města Oslo
