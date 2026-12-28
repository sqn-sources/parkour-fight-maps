---
name: overeni-mapy
description: Ověří mapu testy, kontrolou typů a formátu a vizuálně ve hře, a opraví chyby. Použij po každé změně mapy a vždy před sdílením.
---

# Ověření mapy

## 1. Testy

```sh
pnpm test
```

Spustí společné testy z `tests/maps.test.mjs` pro každou mapu v `maps/`, `local-maps/` a `templates/` a navíc každý `map.test.mjs`. Při ladění jedné mapy můžeš spustit jen ji:

```sh
node --experimental-strip-types --import ./tests/register.mjs --test --test-name-pattern "<název-složky>" tests/maps.test.mjs
```

Co jednotlivé testy znamenají a jak je opravit:

| Test | Oprava |
| --- | --- |
| `unique id ... listed in the menu` | Změň `id` na unikátní, malá písmena, číslice, pomlčky. Náhled musí být jiný než u ostatních map. |
| `metadata, preview and overhead map` | Vyplň `name`, `city`, `description` anglicky, případně s překlady `{ en, cs }`. V plánku musí být tlačítko `visit-<i>` a název pro každé místo ze `spots`. Hledej `NaN` nebo `undefined` ve výpočtech SVG. |
| `the scene builds` | `build()` spadl nebo některá kolize má `NaN`. Hledej dělení nulou a chybějící hodnoty. |
| `every travel spot is a stable place` | Spawn stojí v překážce, na hraně nebo ve vzduchu. Posuň místo nebo prvek. |
| `high bars support a pull-up` | Kolem hrazdy chybí 0,8 m volného místa z obou stran, nebo je nad ní překážka. |
| `training bots wander` | Zóna bota leží v překážce, ve vodě nebo je moc malá. Posuň ji na volnou zem, poloměr aspoň 3 m. Potřeba je přesně 8 zón. |
| `the start faces the court and the first block` | První krok trasy musí ležet na ose x = 0 a být první překážkou před startem. |
| `rail supports ... fence holds` | Hrazda musí být `rail(...)` s výškou nad zemí. Plot musí držet hráče v `bounds`. |
| `every jump of the numbered route` | Použij skill `navrh-trasy`. |
| `launch pads propel the player` | Nad odrazovou deskou nebo těsně vedle ní je překážka. |

Testy nikdy neměň ani nevypínej, aby prošly. Oprav mapu.

## 2. Typy a formát

```sh
pnpm check
```

Chyby typů oprav podle `sdk/index.d.ts`. Formát oprav příkazem `npx prettier --write maps/<id>` nebo `local-maps/<id>`.

## 3. Vizuální kontrola

`pnpm dev` otevře hru. V **Parkour Maps** vyber mapu a zkontroluj:

- náhled v menu odpovídá hřišti,
- prvky stojí na zemi a nepřekrývají se,
- odrazové desky v terénu odpovídají plánku, ve volném tréninku se čísla trasy nezobrazují,
- klávesou **M** plánek ukazuje hráče na správném místě a tlačítka přesunou na všechna místa,
- okolí nepůsobí prázdně a nic neprochází plotem.

Když agent nemá prohlížeč, popiš člověku, co má zkontrolovat.

## 4. Hotovo

Mapa je hotová, až projde `pnpm test` i `pnpm check`. Pak nabídni sdílení skillem `sdileni-mapy`.
