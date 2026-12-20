# Lincoln Park – Somerville

Parkourová plocha v [Lincoln Parku](https://www.somervillema.gov/news/lincoln-park-groundbreaking-ceremony-friday-june-17) na Washington Street 290 v Somerville (Massachusetts). Město ji při rekonstrukci parku (otevřeno 2018) zařadilo do „komunitního koridoru“ se skateparkem a hřištěm. Je to úzký betonový pás mezi basketbalovým hřištěm a skateparkem: stupňovitá zeď, dvě hrazdy a několik bloků.

- Typ: venkovní hřiště z dat (`defineCourt`)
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

Polohy jsou středy v metrech od středu plochy (x / z), rozměry w × d × h v metrech.

| ID  | Typ                                  | Poloha x / z | w     | d    | h    | Materiál | Jistota (poloha / výška) | Zdroj               |
| --- | ------------------------------------ | ------------ | ----- | ---- | ---- | -------- | ------------------------ | ------------------- |
| P01 | Stupňovitá betonová zeď u basketbalu | -0.0 / -1.1  | 18.58 | 2.55 | 2.6  | beton    | odhad                    | letecký snímek Bing |
| P02 | Nízký široký blok                    | -7.6 / -0.4  | 1.75  | 2.4  | 0.7  | beton    | odhad                    | letecký snímek Bing |
| P03 | Dvojice hrazd                        | -2.6 / 0.4   | 7.6   | 1.5  | 2.3  | ocel     | odhad                    | letecký snímek Bing |
| P04 | Malý blok                            | 2.7 / 0.3    | 0.6   | 0.9  | 0.8  | beton    | odhad                    | letecký snímek Bing |
| P05 | Malý blok                            | 4.4 / 0.7    | 0.5   | 1    | 0.9  | beton    | odhad                    | letecký snímek Bing |
| P06 | Úzký sloupek                         | 5.7 / 0.7    | 0.3   | 0.7  | 0.6  | beton    | odhad                    | letecký snímek Bing |
| P07 | Blok u východního okraje             | 7.3 / 1.4    | 1.4   | 1.6  | 1    | beton    | odhad                    | letecký snímek Bing |
| P08 | Nízká obruba ke skateparku           | 3.8 / 2.3    | 4.7   | 0.35 | 0.45 | beton    | odhad                    | letecký snímek Bing |

## Rozdíly mezi skutečností a hrou

- Hřiště je ve hře zvětšené 14× (plocha 262,64 × 81,2 m), aby se vešla číslovaná trasa. Skutečné prvky stojí v měřítku 1 : 1 na západě plochy, trasa po věžích je **pouze ve hře**.
- Zeď je ve skutečnosti mírně šikmá (asi 9°), ve hře jsou její úseky srovnané do osy x.
- Hrazdy jsou zjednodušené na dvě podélné tyče, svislé sloupky lešení chybí.

## Co chybí

- fotky z úrovně země (výšky zdi a hrazd)
- plán rekonstrukce parku s rozměry
