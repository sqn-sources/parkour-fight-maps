# Furuset – Oslo

Parkourový park ve [Verdensparken](https://www.openstreetmap.org/way/156523957) na Furusetu ve východním Oslu. Na štěrkové ploše stojí velké lešení z ocelových tyčí s hrazdami v několika výškách a žebříkem, vedle něj skupina vysokých kůlů.

- Typ: venkovní hřiště ve skutečné velikosti 1 : 1 (`defineMap`), kolem trávník a stromy parku
- Plánek skutečného stavu: [plan.svg](plan.svg) (generuje ho `plan.ts` ze stejného soupisu jako hru)
- Soupis překážek: [prvky.ts](prvky.ts), jediný zdroj pro hru, plánek i testy
- Přístup: veřejný park, vstup zdarma
- Autor: Parkour & Fight

## Zdroje

| Zdroj                                                                                                                             | Co dokládá                                                                   | Ověřeno      |
| --------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------- | ------------ |
| [Oslo kommune, Furuset parkourpark](https://www.oslo.kommune.no/natur-kultur-og-fritid/idrett/idrettsanlegg/furuset-parkourpark/) | první parkourové hřiště v Norsku (2012), mnoho hrazd a překážek, volný vstup | 20. 12. 2026 |
| [Letecký snímek Bing](https://www.bing.com/maps?cp=59.944370~10.896580&lvl=21&style=a)                                            | obrys štěrkové plochy, poloha lešení a kůlů, stíny                           | 20. 12. 2026 |
| [OpenStreetMap, Furuset parkourpark](https://www.openstreetmap.org/node/7490649694)                                               | název a poloha parkourového parku                                            | 20. 12. 2026 |
| [OpenStreetMap, sport=parkour](https://www.openstreetmap.org/node/2501479523)                                                     | poloha parkourové plochy                                                     | 20. 12. 2026 |

## Postup

1. Poloha parkourového parku je z OSM, obrys štěrkové plochy a prvky jsou odměřené z leteckého snímku Bing (±0,5 m).
2. Výšky tyčí lešení jsou odhadnuté z perspektivy na snímku, výšky kůlů podle délky stínů. Všechny prvky mají jistotu _odhad_.

## Soupis překážek

Polohy jsou středy v metrech (x / z, osa x od prvního bloku trasy, osa z od středu hřiště), rozměry w × d × h v metrech.

| ID  | Typ                                          | Poloha x / z | w    | d    | h    | Materiál | Jistota (poloha / výška) | Zdroj               |
| --- | -------------------------------------------- | ------------ | ---- | ---- | ---- | -------- | ------------------------ | ------------------- |
| P01 | Ocelové lešení s hrazdami v několika výškách | -6.9 / -1.8  | 8.6  | 6.25 | 3    | ocel     | odhad                    | letecký snímek Bing |
| P02 | Skupina vysokých kůlů                        | -10.6 / 2.8  | 5.05 | 2.15 | 3    | dřevo    | odhad                    | letecký snímek Bing |
| P03 | Nízký betonový blok nebo lavice u okraje     | 0.0 / -3.5   | 0.6  | 2.05 | 0.45 | beton    | odhad                    | letecký snímek Bing |

## Číslovaná trasa

Trasa vede jen po skutečných prvcích, žádné herní věže mapa nemá. Pořadí je **pouze ve hře**, na skutečném hřišti čísla nejsou.

1. P03 nízký betonový blok nebo lavice u okraje

## Rozdíly mezi skutečností a hrou

- Hřiště má skutečnou velikost a orientaci. Trávník, stromy a cesty kolem jsou zjednodušené, polohy stromů jsou **pouze ve hře**.
- Číslovaná trasa má jen jeden blok: lešení tvoří hrazdy a tenké kůly, na které ve hře nejde doskočit, takže hlavní náplní mapy jsou hrazdy (přítahy, visy, přeskoky).
- Lešení je ve skutečnosti natočené asi o 18° a má svislé sloupky, žebřík a šikmé vzpěry. Ve hře je zjednodušené na šest podélných hrazd ve stejných výškách.

## Co chybí

- fotky z úrovně země (výšky lešení a kůlů)
- plán parku od města Oslo
