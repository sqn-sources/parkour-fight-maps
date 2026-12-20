# Parkour & Fight – komunitní mapy

Veřejné mapy parkourových hřišť pro hru Parkour & Fight. Každá mapa je jedna složka v `maps/`. Repozitář obsahuje i předpřipravenou hru (`sdk/`), takže mapu vyvineš, zahraješ si ji a otestuješ bez přístupu ke zdrojovým kódům hry.

| Mapa | Místo | Typ | Složka |
| --- | --- | --- | --- |
| Labská kotlina | Hradec Králové | vlastní svět s řekou, mostem Hučák a plaváním | [`maps/hradec-labska-kotlina`](maps/hradec-labska-kotlina) |
| Výstaviště | Praha 7 | hřiště `defineCourt` s věžemi a odrazovými deskami | [`maps/praha-vystaviste`](maps/praha-vystaviste) |
| Žlutý kopec | Brno | hřiště `defineCourt` s bloky z 3D tisku | [`maps/brno-zluty-kopec`](maps/brno-zluty-kopec) |

Vzorové mapy pro začátek jsou v [`templates/`](templates):

- [`templates/hriste`](templates/hriste/index.ts) popisuje skutečné hřiště jen daty: změřené prvky, číslovanou trasu, barvy a budovu za plotem. Tak vznikly mapy Prahy a Brna.
- [`templates/vlastni-svet`](templates/vlastni-svet/index.ts) staví celou scénu přímo z API: dlažbu, kašnu, domy, vlastní plánek a text v HUD. Tak vznikla Labská kotlina.

## Vývoj map s agenty

Nové mapy se vyvíjí s AI agentem (Claude Code, Codex a podobně) pomocí skillů ve složce [`.claude/skills/`](.claude/skills). Otevři agenta v kořeni repozitáře a popiš, co chceš, třeba „Vytvoř mapu parkourového hřiště v Komenského sadech v Ostravě“. Agent podle [AGENTS.md](AGENTS.md) použije tyto skilly:

| Skill | K čemu |
| --- | --- |
| [`nova-mapa`](.claude/skills/nova-mapa/SKILL.md) | Založí mapu ze vzoru a vyplní ji podle skutečného místa. |
| [`navrh-trasy`](.claude/skills/navrh-trasy/SKILL.md) | Navrhne číslovanou trasu a boční trasy, které projdou fyzikou hry. |
| [`vlastni-svet`](.claude/skills/vlastni-svet/SKILL.md) | Postaví vlastní 3D scénu: terén, budovy, vodu, pohyb hráče, plánek. |
| [`overeni-mapy`](.claude/skills/overeni-mapy/SKILL.md) | Spustí testy, kontrolu typů a formátu a opraví chyby. |
| [`sdileni-mapy`](.claude/skills/sdileni-mapy/SKILL.md) | Připraví větev, commit a pull request do tohoto repozitáře. |

## Rychlý start bez agenta

Potřebuješ Node.js 24 a pnpm 11.

```sh
git clone https://github.com/sqn-sources/parkour-fight-maps.git
cd parkour-fight-maps
pnpm install
pnpm new moje-hriste      # vytvoří local-maps/moje-hriste ze vzoru
pnpm dev                  # otevře hru, mapa je v Parkour Maps
pnpm test                 # ověří trasu, hrazdy, boty, plánek a spawn místa
pnpm check                # typy a formát
```

Mapa v `local-maps/` zůstane jen u tebe, git ji ignoruje. Když ji chceš sdílet, přesuň ji do `maps/` a pošli pull request podle [CONTRIBUTING.md](CONTRIBUTING.md). Vzorové mapy uvidíš ve hře s adresou `http://localhost:5173/?vzory`.

## Struktura

```
maps/<mapa>/
  index.ts          výchozí export: defineCourt({...}) nebo defineMap({...})
  map.test.mjs      volitelné testy jen pro tuto mapu
  README.md         odkud hřiště je a jak bylo změřené
templates/          vzorové mapy pro pnpm new
sdk/                předpřipravená hra a API #sdk (needitovat, aktualizuje tým hry), licence v THIRD_PARTY_NOTICES.txt
dev/main.ts         spustí hru s mapami z tohoto repozitáře
tests/              společné testy pro všechny mapy
docs/map-api.md     popis API pro mapy
.claude/skills/     skilly pro agenty
```

Mapa importuje jen `#sdk` (soubory v `sdk/`) a knihovnu `three`. Tým hry sdílené mapy z `maps/` zabuduje do vydané hry.

## Dokumentace

- [CONTRIBUTING.md](CONTRIBUTING.md) – vývoj mapy krok za krokem, pravidla a sdílení
- [docs/map-api.md](docs/map-api.md) – `defineCourt`, `defineMap` a pomocné funkce `#sdk`
- [AGENTS.md](AGENTS.md) – pravidla pro AI agenty

## Licence

- Mapy, vzory, testy, návody a skilly jsou pod licencí [MIT](LICENSE). Odesláním pull requestu souhlasíš, že tvůj příspěvek bude pod stejnou licencí a že ho tým může zabudovat do vydané hry.
- Složka `sdk/` je předpřipravená hra pod vlastní licencí [sdk/LICENSE](sdk/LICENSE). Smí se používat jen k vývoji a testování map pro Parkour & Fight. Nesmí se upravovat, dekompilovat ani šířit samostatně.
- Knihovny třetích stran v `sdk/` mají své licence v [sdk/THIRD_PARTY_NOTICES.txt](sdk/THIRD_PARTY_NOTICES.txt).
