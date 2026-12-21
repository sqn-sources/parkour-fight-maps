# Žlutý kopec – Brno

Parkourové hřiště na [Žlutém kopci](https://www.brno-stred.cz/tiskove-zpravy/parkouriste-maji-nove-hriste-na-zlutem-kopci~p30390) v Brně stojí na konci Tomešovy ulice u zahrádkářské kolonie, s výhledem na město. Bloky jsou z 3D tištěného betonu a dají se přemístit, doplňují je ocelová zábradlí. Povrch je ze štěpky s dřevěnými obrubami. Hřiště za 2,3 milionu korun bylo hotové na podzim 2025.

- Typ: venkovní hřiště ve skutečné velikosti 1 : 1 (`defineMap`), kolem trávník a stromy parku
- Plánek skutečného stavu: [plan.svg](plan.svg) (generuje ho `plan.ts` ze stejného soupisu jako hru)
- Soupis překážek: [prvky.ts](prvky.ts), jediný zdroj pro hru, plánek i testy
- Přístup: veřejné, denně, vstup zdarma
- Autor: Parkour & Fight

## Zdroje

| Zdroj                                                                                                                                                                             | Co dokládá                                                                | Ověřeno      |
| --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------- | ------------ |
| [MČ Brno-střed, tisková zpráva 5. 5. 2026](https://www.brno-stred.cz/tiskove-zpravy/parkouriste-maji-nove-hriste-na-zlutem-kopci~p30390)                                          | poloha, 3D tištěné betonové bloky, ocelová zábradlí, mobilní hřiště, cena | 20. 12. 2026 |
| [Fotka MČ Brno-střed](https://www.brno-stred.cz/obrazky-fotografie/tiskove-zpravy/tiskove-zpravy-2026/kveten-2026/25159/image-thumb__25159__width1920/parkour%20-1-.89dfce89.jpg) | vzhled bloků, povrch ze štěpky, dřevěné obruby, zábradlí                  | 20. 12. 2026 |

## Postup

1. Poloha a materiály jsou z tiskové zprávy a fotek městské části.
2. Půdorys a výšky bloků jsou převzaté z předchozí verze mapy a porovnané s fotkami. Rozměry nikdo nezveřejnil, proto mají všechny prvky jistotu _odhad_.
3. Letecké snímky jsou starší než hřiště, obrys plochy je proto odhad podle rozmístění bloků.

## Soupis překážek

Polohy jsou středy v metrech (x / z, počátek je popsaný v prvky.ts), rozměry w × d × h v metrech.

| ID  | Typ                        | Poloha x / z | w    | d    | h    | Materiál        | Jistota (poloha / výška) | Zdroj                                                  |
| --- | -------------------------- | ------------ | ---- | ---- | ---- | --------------- | ------------------------ | ------------------------------------------------------ |
| P01 | Blok z 3D tištěného betonu | 0.0 / 6.2    | 1.73 | 1    | 0.65 | beton (3D tisk) | odhad                    | fotky MČ Brno-střed (5. 5. 2026), předchozí verze mapy |
| P02 | Blok z 3D tištěného betonu | -0.6 / 3.3   | 1.6  | 1.08 | 1.1  | beton (3D tisk) | odhad                    | fotky MČ Brno-střed (5. 5. 2026), předchozí verze mapy |
| P03 | Blok z 3D tištěného betonu | 0.0 / 0.2    | 2.24 | 1.66 | 1.58 | beton (3D tisk) | odhad                    | fotky MČ Brno-střed (5. 5. 2026), předchozí verze mapy |
| P04 | Blok z 3D tištěného betonu | -2.8 / -0.9  | 1.6  | 1.6  | 2.05 | beton (3D tisk) | odhad                    | fotky MČ Brno-střed (5. 5. 2026), předchozí verze mapy |
| P05 | Blok z 3D tištěného betonu | -5.4 / -3.0  | 1.21 | 3.1  | 2.57 | beton (3D tisk) | odhad                    | fotky MČ Brno-střed (5. 5. 2026), předchozí verze mapy |
| P06 | Blok z 3D tištěného betonu | -3.1 / -4.0  | 3.27 | 1.1  | 1.29 | beton (3D tisk) | odhad                    | fotky MČ Brno-střed (5. 5. 2026), předchozí verze mapy |
| P07 | Blok z 3D tištěného betonu | -6.5 / 1.6   | 1.32 | 2.09 | 1.64 | beton (3D tisk) | odhad                    | fotky MČ Brno-střed (5. 5. 2026), předchozí verze mapy |
| P08 | Blok z 3D tištěného betonu | -7.7 / 4.7   | 2.53 | 0.72 | 0.89 | beton (3D tisk) | odhad                    | fotky MČ Brno-střed (5. 5. 2026), předchozí verze mapy |
| P09 | Blok z 3D tištěného betonu | 5.9 / 0.9    | 1.25 | 2.8  | 1.18 | beton (3D tisk) | odhad                    | fotky MČ Brno-střed (5. 5. 2026), předchozí verze mapy |
| P10 | Blok z 3D tištěného betonu | 6.1 / -2.1   | 1.75 | 1.7  | 1.84 | beton (3D tisk) | odhad                    | fotky MČ Brno-střed (5. 5. 2026), předchozí verze mapy |
| P11 | Blok z 3D tištěného betonu | 3.2 / -4.6   | 2.52 | 1.11 | 2.4  | beton (3D tisk) | odhad                    | fotky MČ Brno-střed (5. 5. 2026), předchozí verze mapy |
| P12 | Blok z 3D tištěného betonu | 0.4 / -5.5   | 1.32 | 1.32 | 1.68 | beton (3D tisk) | odhad                    | fotky MČ Brno-střed (5. 5. 2026), předchozí verze mapy |
| P13 | Blok z 3D tištěného betonu | -1.8 / -7.5  | 2.37 | 1.12 | 0.86 | beton (3D tisk) | odhad                    | fotky MČ Brno-střed (5. 5. 2026), předchozí verze mapy |
| P14 | Ocelové zábradlí           | 8.2 / 2.4    | 0.1  | 3.6  | 2.32 | ocel            | odhad                    | fotky MČ Brno-střed (5. 5. 2026), předchozí verze mapy |
| P15 | Ocelové zábradlí           | -4.8 / 4.4   | 0.1  | 3.6  | 0.92 | ocel            | odhad                    | fotky MČ Brno-střed (5. 5. 2026), předchozí verze mapy |
| P16 | Ocelové zábradlí           | -3.5 / 4.4   | 0.1  | 3.6  | 1.16 | ocel            | odhad                    | fotky MČ Brno-střed (5. 5. 2026), předchozí verze mapy |
| P17 | Ocelové zábradlí           | 3.4 / 1.0    | 0.1  | 4.22 | 1.3  | ocel            | odhad                    | fotky MČ Brno-střed (5. 5. 2026), předchozí verze mapy |
| P18 | Ocelové zábradlí           | 4.9 / 5.7    | 3.35 | 0.1  | 0.9  | ocel            | odhad                    | fotky MČ Brno-střed (5. 5. 2026), předchozí verze mapy |
| P19 | Ocelové zábradlí           | 1.3 / -2.1   | 3.55 | 0.1  | 1.75 | ocel            | odhad                    | fotky MČ Brno-střed (5. 5. 2026), předchozí verze mapy |

## Číslovaná trasa

Trasa vede jen po skutečných prvcích, žádné herní věže mapa nemá. Pořadí je **pouze ve hře**, na skutečném hřišti čísla nejsou.

1. P01 blok z 3d tištěného betonu
2. P02 blok z 3d tištěného betonu
3. P03 blok z 3d tištěného betonu
4. P04 blok z 3d tištěného betonu
5. P05 blok z 3d tištěného betonu
6. P06 blok z 3d tištěného betonu
7. P11 blok z 3d tištěného betonu
8. P10 blok z 3d tištěného betonu
9. P09 blok z 3d tištěného betonu
10. P12 blok z 3d tištěného betonu
11. P07 blok z 3d tištěného betonu
12. P08 blok z 3d tištěného betonu

## Rozdíly mezi skutečností a hrou

- Hřiště má skutečnou velikost a orientaci. Trávník, stromy a cesty kolem jsou zjednodušené, polohy stromů jsou **pouze ve hře**.
- Bloky z 3D tisku mají šikmé a zkosené strany, ve hře jsou to kvádry s vrstvenou texturou.
- Hřiště leží ve svahu, ve hře je rovné. Výhled na město chybí.

## Co chybí

- letecký snímek nebo plánek hřiště po dokončení
- změřené rozměry a výšky bloků
- přesný obrys plochy se štěpkou
