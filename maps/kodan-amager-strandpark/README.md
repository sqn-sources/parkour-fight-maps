# Amager Strandpark – Kodaň

Parkourové prvky na pláži [Amager Strandparku](https://www.kk.dk/amagerstrandpark) v Kodani, hned u betonové promenády. Kodaňská obec uvádí v parku parkourové tréninkové dráhy a hrazdy, na leteckém snímku je ohraničená písková plocha se čtyřmi betonovými stěnami a nízkým blokem. Kde v parku stojí hrazdy, které obec zmiňuje, se ze snímku určit nepodařilo.

- Typ: venkovní hřiště ve skutečné velikosti 1 : 1 (`defineMap`), kolem trávník a stromy parku
- Plánek skutečného stavu: [plan.svg](plan.svg) (generuje ho `plan.ts` ze stejného soupisu jako hru)
- Soupis překážek: [prvky.ts](prvky.ts), jediný zdroj pro hru, plánek i testy
- Přístup: veřejná pláž a park, vstup zdarma
- Autor: Parkour & Fight

## Zdroje

| Zdroj                                                                                                            | Co dokládá                                                | Ověřeno      |
| ---------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------- | ------------ |
| [Letecký snímek Bing](https://www.bing.com/maps?cp=55.648090~12.647500&lvl=20&style=a)                           | obrys plochy, půdorys stěn a bloku, stíny pro odhad výšek | 20. 12. 2026 |
| [OpenStreetMap, Parkour spot](https://www.openstreetmap.org/node/4241799350)                                     | poloha parkourového místa u promenády                     | 20. 12. 2026 |
| [Københavns Kommune, Amager Strandpark](https://www.kk.dk/amagerstrandpark)                                      | v parku jsou parkourové tréninkové dráhy a hrazdy         | 20. 12. 2026 |
| [calisthenics-parks.com](https://calisthenics-parks.com/spots/4234-en-copenhagen-parkour-park-amager-strandpark) | na místě jsou parkourové stěny a bloky (bez rozměrů)      | 20. 12. 2026 |

## Postup

1. Poloha je z OSM, obrys pískové plochy a půdorys prvků jsou odměřené z leteckého snímku Bing (±0,5 m).
2. Stěny jsou na snímku jen tenké čáry se stíny, mřížka čar bez stínů je spárování betonové plochy. Jejich výška je odhadnutá z délky stínů v poměru ke stínu zídky promenády, proto mají všechny prvky jistotu _odhad_.

## Soupis překážek

Polohy jsou středy v metrech (x / z, počátek je popsaný v prvky.ts), rozměry w × d × h v metrech.

| ID  | Typ                    | Poloha x / z | w   | d   | h   | Materiál | Jistota (poloha / výška) | Zdroj               |
| --- | ---------------------- | ------------ | --- | --- | --- | -------- | ------------------------ | ------------------- |
| P01 | Nízký blok             | 0.0 / -3.0   | 1.2 | 1.6 | 0.9 | beton    | odhad                    | letecký snímek Bing |
| P02 | Dlouhá stěna           | 7.6 / 1.3    | 0.4 | 6.6 | 1.8 | beton    | odhad                    | letecký snímek Bing |
| P03 | Krátká stěna           | 9.3 / 8.5    | 0.4 | 1.4 | 1.8 | beton    | odhad                    | letecký snímek Bing |
| P04 | Krátká stěna           | 10.1 / 10.8  | 0.4 | 1.4 | 1.8 | beton    | odhad                    | letecký snímek Bing |
| P05 | Stěna u jižního okraje | 3.3 / 13.4   | 0.4 | 4.2 | 1.8 | beton    | odhad                    | letecký snímek Bing |

## Číslovaná trasa

Trasa vede jen po skutečných prvcích, žádné herní věže mapa nemá. Pořadí je **pouze ve hře**, na skutečném hřišti čísla nejsou.

1. P01 nízký blok

## Rozdíly mezi skutečností a hrou

- Hřiště má skutečnou velikost a orientaci. Trávník, stromy a cesty kolem jsou zjednodušené, polohy stromů jsou **pouze ve hře**.
- Prvky jsou ve skutečnosti natočené asi o 15° k severu, ve hře jsou srovnané do os.
- Číslovaná trasa má jen jeden blok: ostatní prvky jsou úzké stěny, na které ve hře nejde doskočit.
- Pláž a promenáda kolem jsou jen plochy povrchu, moře ve hře není.

## Co chybí

- fotky z úrovně země (výšky a tloušťky stěn)
- zda jsou čáry bez stínů jen spáry, nebo nízké prvky
