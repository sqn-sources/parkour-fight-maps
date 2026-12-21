---
name: nova-mapa
description: Založí novou mapu pro Parkour & Fight a vyplní ji podle skutečného parkourového hřiště nebo zadání. Použij vždy, když člověk chce novou mapu, převést reálné hřiště do hry nebo začít od vzoru.
---

# Nová mapa

## 1. Zjisti zadání

Než začneš psát kód, ujasni si s člověkem (nebo z jeho zadání):

- Místo: město, název hřiště, adresa. Hledej veřejné zdroje (stránky města nebo správce, články, fotky, ortofoto mapy). Odkazy si zapiš do README mapy.
- Rozměry povrchu hřiště a hlavní prvky: zídky, kostky, šikmé bloky, hrazdy (výška!), kladiny, kůly. Když přesné míry nejsou, odhadni je z fotek a napiš to do README.
- Okolí: park, domy, řeka, dominanty (kostel, hala, kopec).
- Jestli se mapa má sdílet hned (`--shared`), nebo zůstat lokální.

## 2. Vyber vzor

- `hriste` (`defineCourt`): oplocené hřiště na rovině. Stačí data: prvky, trasa, barvy, okolí. Vhodné pro většinu skutečných hřišť. Hotové příklady: `maps/praha-vystaviste`, `maps/brno-zluty-kopec`.
- `vlastni-svet` (`defineMap`): svažitý terén, voda, mosty, střechy, vlastní pohyb nebo plánek. Pokračuj skillem `vlastni-svet`. Příklad: `maps/hradec-labska-kotlina`.

## 3. Založ složku

```sh
pnpm new <mesto-nazev> [--template vlastni-svet] [--shared]
```

`id` je malými písmeny bez diakritiky s pomlčkami a musí být unikátní. Zkontroluj `id` existujících map v `maps/*/index.ts`.

## 4. Vyplň `index.ts` (vzor `hriste`)

Projdi pole ve stejném pořadí. Význam všech polí je v `docs/map-api.md` a typ `CourtSpec` v `sdk/index.d.ts`.

1. `name`, `city`, `description` (jedna věta do menu) anglicky, s českým překladem jako `{ en: '…', cs: '…' }`, a `author`.
2. `shape` (`'oval'` / `'rect'`) a `size`: poloviční šířka a hloubka skutečného povrchu v metrech.
3. `training`: skutečné prvky vůči středu hřiště.
   - `piece(druh, x, z, šířka, hloubka, výška)`, druhy `panel`, `vault`, `slope`, `print`, `beam`, `post`.
   - `rail(x, z, délkaX, délkaZ, výška)`, jedna délka je 0. Hrazda od 2 m výšky slouží k přítahům, dej na hřiště aspoň jednu.
   - Prvky se nesmí překrývat. Nech mezi nimi aspoň 1 m na průchod.
4. `trainingAt`: kam na zvětšeném hřišti (`size × 5`) skutečnou plochu umístit, aby nekolidovala s věžemi trasy.
5. `route` a `sideRuns`: navrhni podle skillu `navrh-trasy`.
6. `towers`, `colors`, `trees` (`seed`, `height`, `clearing`, `menu`) podle skutečného místa. Barvy povrchu: tartan je cihlový (`#b8624a`), písek je světlý (`#deb88b`), beton je šedý.
7. `scenery`: dominanty za plotem z `batch.box/hip/cylinder`. Drž je mimo `court.bounds` a do `solids` přidej jen to, na co hráč dosáhne.

## 5. Napiš README mapy

`README.md` ve složce mapy: název a město, odkaz na zdroje, jak byly prvky měřeny, typ (`defineCourt`/`defineMap`), autor.

## 6. Ověř

Pokračuj skillem `overeni-mapy`: `pnpm test`, `pnpm check` a vizuální kontrola v `pnpm dev`. Mapa je hotová, až všechno projde. Pak nabídni sdílení (skill `sdileni-mapy`).
