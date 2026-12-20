# Lincoln Park – Somerville

Parkourová plocha v [Lincoln Parku](https://www.somervillema.gov/news/lincoln-park-groundbreaking-ceremony-friday-june-17) na Washington Street 290 v Somerville (Massachusetts). Město ji při rekonstrukci parku (otevřeno 2018) zařadilo do „komunitního koridoru“ se skateparkem a hřištěm. Je to úzký betonový pás mezi basketbalovým hřištěm a skateparkem: stupňovitá zeď, dvě hrazdy a několik bloků.

- Typ: venkovní hřiště ve skutečné velikosti 1 : 1 (`defineMap`), kolem trávník a stromy parku
- Plánek skutečného stavu: [plan.svg](plan.svg) (generuje ho `plan.ts` ze stejného soupisu jako hru)
- Soupis překážek: [prvky.ts](prvky.ts), jediný zdroj pro hru, plánek i testy
- Přístup: veřejný městský park, vstup zdarma
- Autor: Parkour & Fight

## Zdroje

| Zdroj                                                                                                            | Co dokládá                                                  | Ověřeno      |
| ---------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------- | ------------ |
| [Letecký snímek Bing](https://www.bing.com/maps?cp=42.378990~-71.100320&lvl=21&style=a)                          | obrys plochy, poloha a půdorys prvků, stíny pro odhad výšek | 20. 12. 2026 |
| [OpenStreetMap, skatepark 784089746](https://www.openstreetmap.org/way/784089746)                                | poloha skateparku, k němuž plocha přiléhá                   | 20. 12. 2026 |
| [City of Somerville](https://www.somervillema.gov/news/lincoln-park-renovations-be-discussed-community-meetings) | parkour a skatepark jako součást rekonstrukce parku         | 20. 12. 2026 |

## Postup

1. Obrys betonové plochy a polohy prvků jsou odměřené z leteckého snímku Bing v metrech (±0,4 m).
2. Výšky zdi a bloků jsou odhadnuté podle délky stínů. Provozovatel rozměry nezveřejňuje, proto mají všechny prvky jistotu _odhad_.

## Soupis překážek

Polohy jsou středy v metrech (x / z, osa x od prvního bloku trasy, osa z od středu hřiště), rozměry w × d × h v metrech.

| ID  | Typ                                  | Poloha x / z | w     | d    | h    | Materiál | Jistota (poloha / výška) | Zdroj               |
| --- | ------------------------------------ | ------------ | ----- | ---- | ---- | -------- | ------------------------ | ------------------- |
| P01 | Stupňovitá betonová zeď u basketbalu | -7.3 / -1.1  | 18.58 | 2.55 | 2.6  | beton    | odhad                    | letecký snímek Bing |
| P02 | Nízký široký blok                    | -14.8 / -0.4 | 1.75  | 2.4  | 0.7  | beton    | odhad                    | letecký snímek Bing |
| P03 | Dvojice hrazd                        | -9.8 / 0.4   | 7.6   | 1.6  | 2.3  | ocel     | odhad                    | letecký snímek Bing |
| P04 | Malý blok                            | -4.5 / 0.3   | 0.6   | 0.9  | 0.8  | beton    | odhad                    | letecký snímek Bing |
| P05 | Malý blok                            | -2.9 / 0.7   | 0.5   | 1    | 0.9  | beton    | odhad                    | letecký snímek Bing |
| P06 | Úzký sloupek                         | -1.6 / 0.7   | 0.3   | 0.7  | 0.6  | beton    | odhad                    | letecký snímek Bing |
| P07 | Blok u východního okraje             | 0.0 / 1.4    | 1.4   | 1.6  | 1    | beton    | odhad                    | letecký snímek Bing |
| P08 | Nízká obruba ke skateparku           | -3.5 / 2.3   | 4.7   | 0.35 | 0.45 | beton    | odhad                    | letecký snímek Bing |

## Číslovaná trasa

Trasa vede jen po skutečných prvcích, žádné herní věže mapa nemá. Pořadí je **pouze ve hře**, na skutečném hřišti čísla nejsou.

1. P07 blok u východního okraje
2. P05 malý blok
3. P01 stupňovitá betonová zeď u basketbalu
4. P01 stupňovitá betonová zeď u basketbalu
5. P01 stupňovitá betonová zeď u basketbalu
6. P04 malý blok
7. P08 nízká obruba ke skateparku
8. P01 stupňovitá betonová zeď u basketbalu
9. P01 stupňovitá betonová zeď u basketbalu
10. P01 stupňovitá betonová zeď u basketbalu
11. P01 stupňovitá betonová zeď u basketbalu
12. P02 nízký široký blok

## Rozdíly mezi skutečností a hrou

- Hřiště má skutečnou velikost a orientaci. Trávník, stromy a cesty kolem jsou zjednodušené, polohy stromů jsou **pouze ve hře**.
- Zeď je ve skutečnosti mírně šikmá (asi 9°), ve hře jsou její úseky srovnané do osy x.
- Basketbalové hřiště, skatepark a cesta jsou jen plochy povrchu bez prvků.
- Hrazdy jsou zjednodušené na dvě podélné tyče, svislé sloupky lešení chybí.

## Co chybí

- fotky z úrovně země (výšky zdi a hrazd)
- plán rekonstrukce parku s rozměry
