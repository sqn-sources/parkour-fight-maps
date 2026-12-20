# Labská kotlina – Hradec Králové

Parkourové hřiště na západním břehu Labe (asi 20 × 24 m) s nízkými betonovými překážkami a hrazdami. Kolem je celá Labská kotlina: most u malé vodní elektrárny Hučák, Jiráskovy sady, lávka přes Orlici, soutok obou řek a most U Soutoku. Do řeky se dá vstoupit a plavat mezi rybami.

- Typ: vlastní svět (`defineMap`)
- Start a respawn: u parkourového hřiště (místo 2 na plánku)
- Autor: Parkour & Fight

## Soubory

| Soubor | Obsah |
| --- | --- |
| `index.ts` | Definice mapy: místa, boti, náhled, plánek a text v HUD. |
| `plan.ts` | Plán podle mapy se severem nahoře: břehy, cesty, výška terénu, mosty, hřiště a budovy. `X(u)` a `Z(v)` převádí body plánku na metry. |
| `park.ts` | Trávník, stromy, lampy, lavičky a budovy kolem. |
| `hucak.ts` | Elektrárna a most Hučák. |
| `river.ts`, `river.frag.glsl`, `fish.ts` | Hladina s odrazy, dno, jez a hejna ryb. |
| `walk.ts` | Pohyb hráče po svažitém břehu, mostech a ve vodě. |
| `map.ts` | Plánek pro klávesu M. |
| `map.test.mjs` | Testy mostů, plavání, ryb a hřiště. |
