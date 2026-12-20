# Krašovská – Plzeň

[Parkourové hřiště Krašovská](https://www.krasovska.cz/parkour-hriste/) v areálu Krašovská Aktivity centrum (Krašovská 1696/30, Plzeň-Bolevec) provozovatel i [město Plzeň](https://plzen.eu/o-meste/aktuality/aktuality-z-mesta/plzen-navstivila-ceska-i-svetova-parkourova-spicka/) označují za největší parkourové hřiště v ČR. Na tartanu o ploše 583 m² stojí ocelové krychle z trubek, betonové rámy, šedé bloky, akátové a dubové trámy a pískové dopadové plochy.

- Typ: venkovní hřiště ve skutečné velikosti 1 : 1 (`defineMap`), kolem trávník a stromy parku
- Plánek skutečného stavu: [plan.svg](plan.svg) (generuje ho `plan.ts` ze stejného soupisu jako hru)
- Soupis překážek: [prvky.ts](prvky.ts), jediný zdroj pro hru, plánek i testy
- Přístup: zdarma, veřejnost denně 12–21 h (podle provozovatele, ověřeno 20. 12. 2026)
- Autor: Parkour & Fight

## Zdroje

| Zdroj                                                                                                                            | Co dokládá                                                                         | Ověřeno      |
| -------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------- | ------------ |
| [OpenStreetMap, way 1097023365](https://www.openstreetmap.org/way/1097023365)                                                    | obrys tartanové plochy (leisure=pitch, source=survey), 583 m²                      | 20. 12. 2026 |
| [Mapy.com, ortofoto 20. 7. 2022](https://mapy.com/cs/letecka?x=13.3547544&y=49.7788318&z=19)                                     | délka plochy 43,8–44,4 m, šířka na východě 14,1 m, pískové plochy                  | 20. 12. 2026 |
| [krasovska.cz – parkour hřiště](https://www.krasovska.cz/parkour-hriste/)                                                        | dronový snímek 2020 (rozmístění prvků), fotky 2018 s lidmi (výšky), otevírací doba | 20. 12. 2026 |
| [plzen.eu – aktualita](https://plzen.eu/o-meste/aktuality/aktuality-z-mesta/plzen-navstivila-ceska-i-svetova-parkourova-spicka/) | popis hřiště a jeho velikost                                                       | 20. 12. 2026 |

## Postup

1. Obrys je převzatý z OSM a zkontrolovaný na ortofotu (12,28 px/m).
2. Polohy a půdorysy prvků jsou odměřené z dronového snímku provozovatele. Snímek je otočený o 180° a asi o 3,5°. Po srovnání sedí rohy plochy s OSM do 0,3 m.
3. Výšky jsou odhadnuté z fotek, na kterých stojí lidé: ocelové krychle asi 2,1 m, betonové rámy 3,4 / 2,4 / 1,9 m, šedé bloky 1,0–1,9 m.
4. Žádný rozměr není zveřejněný provozovatelem, proto mají všechny prvky jistotu _odhad_. Obrys plochy je _doloženo_.

## Soupis překážek

Polohy jsou středy v metrech (x / z, počátek je popsaný v prvky.ts), rozměry w × d × h v metrech.

| ID  | Typ                                       | Poloha x / z | w    | d    | h    | Materiál                   | Jistota (poloha / výška) | Zdroj                                                         |
| --- | ----------------------------------------- | ------------ | ---- | ---- | ---- | -------------------------- | ------------------------ | ------------------------------------------------------------- |
| P01 | Ocelová krychle z trubek                  | 22.0 / 3.6   | 2.45 | 2.5  | 2.2  | ocel                       | odhad                    | dron provozovatele 2020 + obrys OSM, fotky provozovatele 2018 |
| P02 | Ocelová krychle z trubek                  | 19.6 / 2.5   | 2.5  | 2.6  | 2.1  | ocel                       | odhad                    | dron provozovatele 2020 + obrys OSM, fotky provozovatele 2018 |
| P03 | Ocelová krychle z trubek                  | 17.1 / 3.9   | 2.9  | 2.55 | 2.2  | ocel                       | odhad                    | dron provozovatele 2020 + obrys OSM, fotky provozovatele 2018 |
| P04 | Ocelová krychle z trubek                  | 14.7 / 2.7   | 3.1  | 2.65 | 2    | ocel                       | odhad                    | dron provozovatele 2020 + obrys OSM, fotky provozovatele 2018 |
| P05 | Šikmá balanční trubka                     | 25.9 / 5.3   | 3.55 | 0.1  | 0.45 | ocel                       | odhad                    | dron provozovatele 2020 + obrys OSM                           |
| P06 | Balanční trubka ve tvaru L                | 25.3 / 1.7   | 2    | 2.63 | 0.5  | ocel                       | odhad                    | dron provozovatele 2020 + obrys OSM                           |
| P07 | Betonová koule                            | 26.5 / 2.9   | 0.5  | 0.5  | 0.5  | beton                      | odhad                    | dron provozovatele 2020 + obrys OSM                           |
| P08 | Sestava zdí a hrazd                       | 24.1 / -2.0  | 5    | 3.68 | 2.2  | ocel, šedé desky           | odhad                    | dron provozovatele 2020 + obrys OSM, fotky provozovatele 2018 |
| P09 | Ocelová krychle z trubek                  | 21.8 / -4.7  | 2.2  | 2.35 | 2.1  | ocel                       | odhad                    | dron provozovatele 2020 + obrys OSM                           |
| P10 | Dvojice šedých bloků                      | 18.6 / -1.8  | 1.78 | 1.1  | 1.9  | šedé desky v ocelovém rámu | odhad                    | dron provozovatele 2020 + obrys OSM, fotky provozovatele 2018 |
| P11 | Blok s nízkou hrazdou                     | 16.7 / -4.3  | 3.05 | 1.05 | 1    | šedé desky, ocel           | odhad                    | dron provozovatele 2020 + obrys OSM                           |
| P12 | Dvojice šedých bloků                      | 14.4 / -1.9  | 2.25 | 1.6  | 1.7  | šedé desky v ocelovém rámu | odhad                    | dron provozovatele 2020 + obrys OSM                           |
| P13 | Šedý blok                                 | 14.5 / -4.9  | 1.2  | 0.95 | 1    | šedé desky v ocelovém rámu | odhad                    | dron provozovatele 2020 + obrys OSM                           |
| P14 | Dvojblok u severního okraje               | 10.6 / -5.2  | 2.65 | 1.4  | 1.2  | šedé desky v ocelovém rámu | odhad                    | dron provozovatele 2020 + obrys OSM                           |
| P15 | Betonová soustava krychlí, nejvyšší rám   | 7.2 / 2.6    | 3.9  | 3.3  | 3.4  | světlý pohledový beton     | odhad                    | dron provozovatele 2020 + obrys OSM, fotky provozovatele 2018 |
| P16 | Betonová soustava krychlí, střední rám    | 9.2 / 0.9    | 3.56 | 3.5  | 2.4  | světlý pohledový beton     | odhad                    | dron provozovatele 2020 + obrys OSM, fotky provozovatele 2018 |
| P17 | Betonová soustava krychlí, nízký rám      | 10.7 / -0.8  | 2.96 | 3.1  | 1.9  | světlý pohledový beton     | odhad                    | dron provozovatele 2020 + obrys OSM, fotky provozovatele 2018 |
| P18 | Had ze zdí a bloků                        | 1.1 / -1.7   | 5.08 | 6.38 | 1.6  | šedé desky v ocelovém rámu | odhad                    | dron provozovatele 2020 + obrys OSM                           |
| P19 | Schodovitá skupina bloků                  | 6.8 / -3.7   | 3.3  | 3.75 | 1.6  | šedé desky v ocelovém rámu | odhad                    | dron provozovatele 2020 + obrys OSM                           |
| P20 | Samostatný šedý blok                      | 0.0 / 4.3    | 1.4  | 0.95 | 1    | šedé desky v ocelovém rámu | odhad                    | dron provozovatele 2020 + obrys OSM                           |
| P21 | Dlouhá nízká betonová zídka               | -5.8 / 5.2   | 0.45 | 3.2  | 0.6  | beton                      | odhad                    | dron provozovatele 2020 + obrys OSM                           |
| P22 | Dřevěná krychle z akátových trámů         | -5.8 / 0.9   | 2.6  | 2.54 | 1.8  | akát                       | odhad                    | dron provozovatele 2020 + obrys OSM                           |
| P23 | Dřevěný rám z akátových trámů             | -4.5 / -2.5  | 2.7  | 2.7  | 1.5  | akát                       | odhad                    | dron provozovatele 2020 + obrys OSM                           |
| P24 | Lomená dubová kláda                       | -8.8 / 4.1   | 1.65 | 3.15 | 0.7  | dub                        | odhad                    | dron provozovatele 2020 + obrys OSM                           |
| P25 | Lomená dubová kláda                       | -10.4 / 0.1  | 2.47 | 4    | 0.8  | dub                        | odhad                    | dron provozovatele 2020 + obrys OSM                           |
| P26 | Šikmá kláda                               | -12.4 / 6.0  | 2.75 | 0.35 | 0.7  | dub                        | odhad                    | dron provozovatele 2020 + obrys OSM                           |
| P27 | Nízká kláda                               | -12.3 / -0.2 | 3.1  | 0.35 | 0.5  | dub                        | odhad                    | dron provozovatele 2020 + obrys OSM                           |
| P28 | Šikmá kláda u západního okraje            | -14.5 / 3.4  | 0.9  | 3.1  | 0.7  | dub                        | odhad                    | dron provozovatele 2020 + obrys OSM                           |
| P29 | Dlouhá balanční trubka u severního okraje | -0.9 / -4.5  | 3.7  | 0.1  | 0.4  | ocel                       | odhad                    | dron provozovatele 2020 + obrys OSM                           |

## Číslovaná trasa

Trasa vede jen po skutečných prvcích, žádné herní věže mapa nemá. Pořadí je **pouze ve hře**, na skutečném hřišti čísla nejsou.

1. P20 samostatný šedý blok
2. P15 betonová soustava krychlí, nejvyšší rám
3. P12 dvojice šedých bloků
4. P10 dvojice šedých bloků
5. P08 sestava zdí a hrazd
6. P08 sestava zdí a hrazd
7. P08 sestava zdí a hrazd
8. P11 blok s nízkou hrazdou
9. P10 dvojice šedých bloků
10. P12 dvojice šedých bloků
11. P13 šedý blok
12. P14 dvojblok u severního okraje

## Rozdíly mezi skutečností a hrou

- Hřiště má skutečnou velikost a orientaci. Trávník, stromy a cesty kolem jsou zjednodušené, polohy stromů jsou **pouze ve hře**.
- Šikmé a lomené prvky (P05, P24–P26, P28) jsou ve hře srovnané do os x a z.
- Dlouhá trubka P29 je zkrácená z asi 6 m na 3,7 m, aby se nekřížila s ostatními prvky.
- Nohy betonových rámů P15–P17 jsou ve skutečnosti skloněné, ve hře svislé.
- Ocelové krychle jsou zjednodušené na čtyři nohy a dvě horní trubky.
- Areál Krašovská Aktivity centra a sídliště Bolevec kolem chybí, hřiště obklopuje jen trávník se stromy.

## Co chybí

- změřené výšky a rozměry od provozovatele (stačil by výkres nebo fotka s metrem)
- aktuální stav po roce 2022, pokud se prvky měnily
