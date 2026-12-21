# In Motion Academy – Praha, Jarov

Krytá parkourová hala [In Motion Academy](https://imacademy.cz/praha/pronajem-parkourove-haly) na adrese Na Jarově 2424/2, Praha 3 – Žižkov. Vstup je za bránou areálu hned vlevo. Hala slouží pro lekce, volné tréninky a pronájem podle rozvrhu provozovatele; volné tréninky nevyžadují objednání.

- Typ: vnitřní hala, vlastní svět (`defineMap`)
- Schéma haly: [plan.svg](plan.svg) (generuje ho `plan.ts` ze stejného soupisu jako hru), **bez měřítka**
- Soupis překážek: [prvky.ts](prvky.ts)
- Autor: Parkour & Fight

## Zdroje

| Zdroj                                                                                     | Co dokládá                                                                           | Ověřeno      |
| ----------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------ | ------------ |
| [imacademy.cz – pronájem haly Praha](https://imacademy.cz/praha/pronajem-parkourove-haly) | plocha 504 m², 8 fotek haly a zázemí, posuvné překážky, terasa a posezení u vstupu   | 20. 12. 2026 |
| [imacademy.cz](https://imacademy.cz/)                                                     | haly ve 4 městech, pražská na Jarově                                                 | 20. 12. 2026 |
| [OpenStreetMap, budova 30440846](https://www.openstreetmap.org/way/30440846)              | adresní bod 2424/2 leží v průmyslové budově o ploše asi 3 100 m², hala je její částí | 20. 12. 2026 |

## Co je doložené a co ne

- **Doloženo z fotek:** překližkové obložení stěn a plošiny po obvodu, černá pryžová podlaha, modrý gymnastický pás podél dlouhé stěny, molitanová jáma pod vysokou plošinou se šikmou stěnou, schodiště, řada trojbokých bloků, trubková konstrukce, žluté hrazdy, posuvné bedny se žlutými žíněnkami, ocelové příhradové vazníky se zářivkami, vzduchotechnika a pás oken nad obložením.
- **Doloženo číslem:** plocha 504 m².
- **Odhad:** poměr stran haly (ve hře 30 × 16,8 m, aby plocha seděla), poloha všech prvků, výšky (z fotek s lidmi, postava ~1,7 m) a výška vazníků (~7 m).
- **Neznámé:** orientace haly ke světovým stranám, přesný půdorys. Provozovatel prostředek haly mění, takže rozestavení beden se liší den ode dne.

## Soupis překážek

Polohy jsou středy v metrech od středu haly ve hře (x / z), rozměry w × d × h v metrech. Osa +x vede ke konci se vstupem a jámou, +z ke straně s okny.

| ID  | Typ                                       | Poloha x / z | w    | d    | h   | Materiál                              | Jistota (poloha / výška) | Zdroj                                             |
| --- | ----------------------------------------- | ------------ | ---- | ---- | --- | ------------------------------------- | ------------------------ | ------------------------------------------------- |
| P01 | Modrý gymnastický pás                     | -0.8 / -6.5  | 20.5 | 3.8  | 0   | gymnastický koberec                   | odhad                    | fotky haly na imacademy.cz (pronájem haly, Praha) |
| P02 | Molitanová jáma                           | 12.1 / 5.8   | 5.1  | 4.8  | 0.9 | molitanové kostky v překližkovém rámu | odhad                    | fotky haly na imacademy.cz (pronájem haly, Praha) |
| P03 | Vysoká plošina nad jámou se šikmou stěnou | 12.1 / 1.1   | 5.1  | 4.6  | 2.4 | překližka                             | odhad                    | fotky haly na imacademy.cz (pronájem haly, Praha) |
| P04 | Schodiště ze čtyř stupňů                  | 12.8 / -2.9  | 3.6  | 3.2  | 1.8 | překližka                             | odhad                    | fotky haly na imacademy.cz (pronájem haly, Praha) |
| P05 | Plošina v rohu u oken                     | -10.0 / 5.5  | 3.6  | 5.4  | 3   | překližka                             | odhad                    | fotky haly na imacademy.cz (pronájem haly, Praha) |
| P06 | Vysoká stěna na čele haly                 | -13.4 / 2.0  | 2.9  | 8    | 3.6 | překližka, žlutá hrazda               | odhad                    | fotky haly na imacademy.cz (pronájem haly, Praha) |
| P07 | Plošina v rohu u gymnastického pásu       | -13.4 / -5.9 | 2.9  | 4.6  | 2.6 | překližka                             | odhad                    | fotky haly na imacademy.cz (pronájem haly, Praha) |
| P08 | Řada stupňovitých beden                   | -3.1 / 2.5   | 8.5  | 3.7  | 2.3 | překližka                             | odhad                    | fotky haly na imacademy.cz (pronájem haly, Praha) |
| P09 | Dvojice beden uprostřed                   | -7.3 / -1.9  | 6.1  | 2.3  | 1.9 | překližka                             | odhad                    | fotky haly na imacademy.cz (pronájem haly, Praha) |
| P10 | Řada trojbokých bloků                     | 5.2 / 5.5    | 6.3  | 1.6  | 1.2 | překližka                             | odhad                    | fotky haly na imacademy.cz (pronájem haly, Praha) |
| P11 | Trubková konstrukce                       | 4.5 / 1.8    | 3    | 2.07 | 2.4 | ocel                                  | odhad                    | fotky haly na imacademy.cz (pronájem haly, Praha) |
| P12 | Samostatná žlutá hrazda                   | 1.5 / -1.8   | 2.6  | 0.08 | 2.3 | ocel                                  | odhad                    | fotky haly na imacademy.cz (pronájem haly, Praha) |
| P13 | Posuvné bedny na gymnastickém pásu        | -4.7 / -6.6  | 4.1  | 1.05 | 1   | překližka, žlutá žíněnka              | odhad                    | fotky haly na imacademy.cz (pronájem haly, Praha) |

## Herní vrstva

- Číslovaná trasa 1–8 vede jen po skutečných blocích P05–P09 (bedny, plošiny a vysoká stěna). Věže ani odrazové desky v hale nejsou.
- Molitanová jáma je ve hře měkká plocha ve výšce 0,8 m, ne propadlina.
- Hrazdy kreslí hra standardní ocelovou barvou, ve skutečnosti jsou žluté.
- Logo provozovatele na stěně záměrně chybí.

## Co chybí

- Půdorys nebo rozměry haly od provozovatele (stačí délka a šířka).
- Fotka nebo plánek celé haly shora, ze kterého by šly odměřit polohy prvků.
- Výška vazníků.
