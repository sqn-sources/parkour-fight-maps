# Pravidla pro AI agenty

Tento repozitář obsahuje komunitní mapy pro hru Parkour & Fight. Mapy se vyvíjí výhradně pomocí skillů v `.claude/skills/`. Před prací si přečti skill, který odpovídá úkolu, a postupuj podle něj:

| Úkol | Skill |
| --- | --- |
| Nová mapa nebo převod skutečného hřiště do hry | `.claude/skills/nova-mapa/SKILL.md` |
| Číslovaná trasa, boční trasy, odrazové desky, neprůchozí skok | `.claude/skills/navrh-trasy/SKILL.md` |
| Vlastní 3D scéna přes `defineMap` (terén, voda, budovy, vlastní pohyb) | `.claude/skills/vlastni-svet/SKILL.md` |
| Testy, kontrola typů a formátu, oprava chyb | `.claude/skills/overeni-mapy/SKILL.md` |
| Commit, push a pull request | `.claude/skills/sdileni-mapy/SKILL.md` |

## Pevná pravidla

- Měň jen složku mapy, na které pracuješ (`local-maps/<id>/` nebo `maps/<id>/`). Cizí mapy, `templates/`, `tests/` a `dev/` neměň, pokud o to člověk výslovně nepožádá.
- Složku `sdk/` nikdy neupravuj, neformátuj ani nerozbaluj. Je to předpřipravená, minifikovaná hra. API zjistíš z `sdk/index.d.ts`, `sdk/testing.d.ts` a `docs/map-api.md`, ne čtením minifikovaného kódu.
- Mapa importuje jen `#sdk`, `#sdk/testing` (v testech) a `three`. Žádná síť, `fetch`, `localStorage`, cizí balíčky ani soubory mimo složku mapy.
- Náhodnost jen přes `randomSequence(seed)`. `Math.random()` v mapě nepoužívej.
- Hotová mapa musí projít `pnpm test` i `pnpm check`. Nikdy nevypínej ani neupravuj testy, aby prošly. Oprav mapu.
- Grafiku kresli kódem. Nestahuj ani nevkládej obrázky, modely, loga ani textury z internetu.
- Do `main` nepushuj přímo. Sdílení vždy přes větev a pull request (skill `sdileni-mapy`).
- Texty ve hře jsou anglicky, překlady přidávej jako `{ en: '…', cs: '…' }` (viz [Texty a překlady](docs/map-api.md#texty-a-překlady)). Dokumentace je česky. Komentáře v kódu mohou být česky nebo anglicky.

## Příkazy

```sh
pnpm install                         # jednou po klonování
pnpm new <id> [--template hriste|vlastni-svet] [--shared]
pnpm dev                             # hra s mapami, vzory s ?vzory
pnpm test                            # společné testy každé mapy + map.test.mjs
pnpm check                           # typy (tsc) a formát (prettier)
pnpm build                           # produkční sestavení vývojové hry
```

Souřadnice jsou v metrech: x na východ, z na jih, y nahoru. `yaw` 0 je pohled na sever.
