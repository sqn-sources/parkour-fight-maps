# Krašovská – Plzeň

[Parkourové hřiště Krašovská](https://www.krasovska.cz/parkour-hriste/) v areálu Krašovská Aktivity centrum (Krašovská 1696/30, Plzeň-Bolevec) provozovatel i [město Plzeň](https://plzen.eu/o-meste/aktuality/aktuality-z-mesta/plzen-navstivila-ceska-i-svetova-parkourova-spicka/) označují za největší parkourové hřiště v ČR. Vstup je zdarma, veřejnost má přístup denně 12–21 h (podle provozovatele, ověřeno 20. 12. 2026).

- Typ: venkovní hřiště z dat (`defineCourt`)
- Plánek skutečného stavu: [plan.svg](plan.svg) (generuje ho `plan.ts` ze stejného soupisu jako hru)
- Soupis překážek: [prvky.ts](prvky.ts), jediný zdroj pro hru, plánek i testy
- Autor: Parkour & Fight

## Zdroje

| Zdroj                                                                                                                            | Co dokládá                                                                         | Ověřeno      |
| -------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------- | ------------ |
| [OpenStreetMap, way 1097023365](https://www.openstreetmap.org/way/1097023365)                                                    | obrys tartanové plochy (leisure=pitch, source=survey), 583 m²                      | 20. 12. 2026 |
| [Mapy.com, ortofoto 20. 7. 2022](https://mapy.com/cs/letecka?x=13.3547544&y=49.7788318&z=19)                                     | délka plochy 43,8–44,4 m, šířka na východě 14,1 m, pískové plochy                  | 20. 12. 2026 |
| [krasovska.cz – parkour hřiště](https://www.krasovska.cz/parkour-hriste/)                                                        | dronový snímek 2020 (rozmístění prvků), fotky 2018 s lidmi (výšky), otevírací doba | 20. 12. 2026 |
| [plzen.eu – aktualita](https://plzen.eu/o-meste/aktuality/aktuality-z-mesta/plzen-navstivila-ceska-i-svetova-parkourova-spicka/) | popis hřiště a jeho velikost                                                       | 20. 12. 2026 |

## Postup

1. Obrys je převzatý z OSM a zkontrolovaný na ortofotu (12,28 px/m). Počátek souřadnic je střed obálky plochy, x míří na východ, z na jih.
2. Polohy a půdorysy prvků jsou odměřené z dronového snímku provozovatele. Snímek je otočený o 180° a asi o 3,5°. Po srovnání sedí rohy plochy s OSM do 0,3 m.
3. Výšky jsou odhadnuté z fotek, na kterých stojí lidé: ocelové krychle asi 2,1 m, betonové rámy 3,4 / 2,4 / 1,9 m, šedé bloky 1,0–1,9 m.
4. Žádný rozměr není zveřejněný provozovatelem, proto mají všechny prvky jistotu _odhad_. Obrys plochy je _doloženo_.

## Soupis překážek

Polohy jsou středy v metrech od středu plochy (x / z), rozměry w × d × h v metrech.

| ID  | Typ                                       | Poloha x / z | w    | d    | h    | Materiál                   | Jistota (poloha / výška) | Zdroj                                                         |
| --- | ----------------------------------------- | ------------ | ---- | ---- | ---- | -------------------------- | ------------------------ | ------------------------------------------------------------- |
| P01 | Ocelová krychle z trubek                  | 15.8 / 3.6   | 2.65 | 2.6  | 2.2  | ocel                       | odhad                    | dron provozovatele 2020 + obrys OSM, fotky provozovatele 2018 |
| P02 | Ocelová krychle z trubek                  | 13.4 / 2.5   | 2.7  | 2.7  | 2.1  | ocel                       | odhad                    | dron provozovatele 2020 + obrys OSM, fotky provozovatele 2018 |
| P03 | Ocelová krychle z trubek                  | 10.9 / 3.9   | 3.1  | 2.65 | 2.2  | ocel                       | odhad                    | dron provozovatele 2020 + obrys OSM, fotky provozovatele 2018 |
| P04 | Ocelová krychle z trubek                  | 8.4 / 2.6    | 3.3  | 2.75 | 2    | ocel                       | odhad                    | dron provozovatele 2020 + obrys OSM, fotky provozovatele 2018 |
| P05 | Šikmá balanční trubka                     | 19.8 / 5.3   | 3.55 | 1.05 | 0.45 | ocel                       | odhad                    | dron provozovatele 2020 + obrys OSM                           |
| P06 | Balanční trubka ve tvaru L                | 19.1 / 1.5   | 2    | 2.6  | 0.5  | ocel                       | odhad                    | dron provozovatele 2020 + obrys OSM                           |
| P07 | Betonová koule                            | 20.3 / 2.9   | 0.5  | 0.5  | 0.5  | beton                      | odhad                    | dron provozovatele 2020 + obrys OSM                           |
| P08 | Sestava zdí a hrazd                       | 17.6 / -1.9  | 4.7  | 3.6  | 2.2  | ocel, šedé desky           | odhad                    | dron provozovatele 2020 + obrys OSM, fotky provozovatele 2018 |
| P09 | Ocelová krychle z trubek                  | 15.6 / -4.8  | 2.4  | 2.45 | 2.1  | ocel                       | odhad                    | dron provozovatele 2020 + obrys OSM                           |
| P10 | Dvojice šedých bloků                      | 12.4 / -1.9  | 1.8  | 1.05 | 1.9  | šedé desky v ocelovém rámu | odhad                    | dron provozovatele 2020 + obrys OSM, fotky provozovatele 2018 |
| P11 | Blok s nízkou hrazdou                     | 10.4 / -4.4  | 3.1  | 1.05 | 1    | šedé desky, ocel           | odhad                    | dron provozovatele 2020 + obrys OSM                           |
| P12 | Dvojice šedých bloků                      | 8.3 / -1.9   | 2.25 | 1.5  | 1.7  | šedé desky v ocelovém rámu | odhad                    | dron provozovatele 2020 + obrys OSM                           |
| P13 | Šedý blok                                 | 8.3 / -4.9   | 1.2  | 0.95 | 1    | šedé desky v ocelovém rámu | odhad                    | dron provozovatele 2020 + obrys OSM                           |
| P14 | Dvojblok u severního okraje               | 4.5 / -5.2   | 2.65 | 1.3  | 1.2  | šedé desky v ocelovém rámu | odhad                    | dron provozovatele 2020 + obrys OSM                           |
| P15 | Betonová soustava krychlí, nejvyšší rám   | 1.0 / 2.6    | 3.9  | 3.3  | 3.4  | světlý pohledový beton     | odhad                    | dron provozovatele 2020 + obrys OSM, fotky provozovatele 2018 |
| P16 | Betonová soustava krychlí, střední rám    | 3.0 / 0.9    | 3.55 | 3.5  | 2.4  | světlý pohledový beton     | odhad                    | dron provozovatele 2020 + obrys OSM, fotky provozovatele 2018 |
| P17 | Betonová soustava krychlí, nízký rám      | 4.5 / -0.8   | 2.95 | 3.1  | 1.9  | světlý pohledový beton     | odhad                    | dron provozovatele 2020 + obrys OSM, fotky provozovatele 2018 |
| P18 | Had ze zdí a bloků                        | -5.3 / -1.7  | 5.1  | 6.4  | 1.6  | šedé desky v ocelovém rámu | odhad                    | dron provozovatele 2020 + obrys OSM                           |
| P19 | Schodovitá skupina bloků                  | 0.5 / -3.9   | 3.3  | 3.75 | 1.6  | šedé desky v ocelovém rámu | odhad                    | dron provozovatele 2020 + obrys OSM                           |
| P20 | Samostatný šedý blok                      | -6.2 / 4.3   | 1.4  | 0.95 | 1    | šedé desky v ocelovém rámu | odhad                    | dron provozovatele 2020 + obrys OSM                           |
| P21 | Dlouhá nízká betonová zídka               | -12.0 / 5.2  | 0.45 | 3.2  | 0.6  | beton                      | odhad                    | dron provozovatele 2020 + obrys OSM                           |
| P22 | Dřevěná krychle z akátových trámů         | -11.9 / 0.9  | 2.6  | 2.55 | 1.8  | akát                       | odhad                    | dron provozovatele 2020 + obrys OSM                           |
| P23 | Dřevěný rám z akátových trámů             | -10.7 / -2.5 | 2.7  | 2.7  | 1.5  | akát                       | odhad                    | dron provozovatele 2020 + obrys OSM                           |
| P24 | Lomená dubová kláda                       | -14.8 / 3.9  | 1.65 | 3.15 | 0.7  | dub                        | odhad                    | dron provozovatele 2020 + obrys OSM                           |
| P25 | Lomená dubová kláda                       | -16.6 / 0.1  | 2.5  | 4.1  | 0.8  | dub                        | odhad                    | dron provozovatele 2020 + obrys OSM                           |
| P26 | Šikmá kláda                               | -18.6 / 6.0  | 2.75 | 0.35 | 0.7  | dub                        | odhad                    | dron provozovatele 2020 + obrys OSM                           |
| P27 | Nízká kláda                               | -18.6 / -0.2 | 3.1  | 0.35 | 0.5  | dub                        | odhad                    | dron provozovatele 2020 + obrys OSM                           |
| P28 | Šikmá kláda u západního okraje            | -20.7 / 3.4  | 0.9  | 3.1  | 0.7  | dub                        | odhad                    | dron provozovatele 2020 + obrys OSM                           |
| P29 | Dlouhá balanční trubka u severního okraje | -7.2 / -4.5  | 3.7  | 0.2  | 0.4  | ocel                       | odhad                    | dron provozovatele 2020 + obrys OSM                           |

Pískové plochy, vstup ze schodů od ulice Krašovská a obrys jsou v `prvky.ts` a v plánku.

## Rozdíly mezi skutečností a hrou

- Hřiště je ve hře zvětšené 6× (plocha 267,6 × 94,2 m), aby se vešla číslovaná trasa. Skutečné prvky stojí v měřítku 1 : 1 v rohu plochy, trasa po věžích je **pouze ve hře**.
- Šikmé a lomené prvky (P05, P24–P26, P28) jsou ve hře srovnané do os x a z.
- Dlouhá trubka P29 je zkrácená z asi 6 m na 3,7 m, aby se nekřížila s ostatními prvky.
- Nohy betonových rámů P15–P17 jsou ve skutečnosti skloněné, ve hře svislé.
- Ocelové krychle jsou zjednodušené na čtyři nohy a dvě horní trubky.
- Domy sídliště Bolevec a pavilony Krašovská Aktivity centra v okolí jsou jen kulisa, jejich poloha je přibližná.

## Co chybí

- Změřené výšky a rozměry od provozovatele (stačil by výkres nebo fotka s metrem).
- Aktuální stav po roce 2022, pokud se prvky měnily.
