# API pro mapy (`#sdk`)

Mapa je složka s `index.ts`, jehož výchozí export je definice mapy. Všechno potřebné importuje z `#sdk`, tedy z předpřipravené hry ve složce `sdk/`. Typy celého API jsou v [`sdk/index.d.ts`](../sdk/index.d.ts) a [`sdk/testing.d.ts`](../sdk/testing.d.ts). Pro 3D grafiku může používat i knihovnu [`three`](https://threejs.org/docs/).

```ts
import { defineCourt, piece, rail } from '#sdk'

export default defineCourt({ ... })
```

Souřadnice jsou v metrech. Osa x míří na východ, osa z na jih a y nahoru. Úhel `yaw` 0 znamená pohled na sever (−z), kladný úhel otáčí doleva.

## Texty a překlady

Hra je výchozí v angličtině a hráč si v nastavení může vybrat jiný jazyk. Každý text, který hráč uvidí (`name`, `city`, `description`, `spots`, `status`, texty v plánku), je typu `Text`:

```ts
name: 'Penzer Park' // řetězec je anglický text, vhodný pro vlastní jména
description: { en: 'Steel cubes on tartan', cs: 'Ocelové krychle na tartanu', de: 'Stahlwürfel auf Tartan' }
```

Angličtina (`en`) je povinná, ostatní jazyky volitelné. Chybějící překlad hra nahradí angličtinou. Jazyky jsou v `languages` (`en`, `cs`, `de`, `es`, `fr`, `pl`, `pt`, `ru`, `zh`, `ja`).

- `localize(text)` vrátí řetězec v jazyce hráče, hodí se pro vlastní HTML plánku a `status`.
- `t('Start')` přeloží text, který už zná hra, např. `'Start'`, `'West side'`, `'East side'`, `'Free training'`, `'You are here'`, `'Bots'`, `'Travel'`. Neznámý text vrátí beze změny.
- `language()` vrátí kód zvoleného jazyka.

## `defineCourt(spec)` – hřiště z dat

Postaví celou mapu oploceného hřiště: povrch, skutečné prvky zvětšené pětkrát, trasu po věžích, boční trasy s odrazovými deskami, park se stromy, plot, lavičky, náhled v menu, plánek a zóny pro boty. Vzor je v [`templates/hriste`](../templates/hriste/index.ts).

| Pole | Význam |
| --- | --- |
| `id`, `name`, `city`, `description` | Identifikátor (malá písmena, číslice, pomlčky) a texty do menu (`Text`, viz výše). |
| `author?`, `order?` | Autor do menu, pořadí v menu (komunitní mapy mají výchozí 100). |
| `shape` | `'oval'` nebo `'rect'`, tvar povrchu hřiště. |
| `size` | `[poloviční šířka, poloviční hloubka]` skutečného povrchu v metrech. |
| `scale?` | Zvětšení hřiště kolem tréninkové plochy, výchozí 5. |
| `training` | Skutečné prvky vůči středu tréninkové plochy, viz `piece()` a `rail()`. |
| `trainingAt` | `[x, z]`, kde na zvětšeném hřišti leží tréninková plocha. |
| `route` | Trasa v pořadí skoků, pole `[x, z, výška, šířka?, hloubka?]`. První krok je nízký blok u startu. |
| `sideRuns?` | Boční trasy `[x, z, směrZ, směrX, počet]`. Věže stoupají k 18 m a zase klesají, u čtvrté věže je odrazová deska. |
| `starter?` | Druh prvního bloku trasy, výchozí `'slope'`. |
| `towers` | Vzhled věží: `{ facades: [barva, barva], pitch: rozestup spár v m, joints?: barva spár }`. |
| `colors` | `lawn` tráva, `surface` a `edge` povrch a jeho okraj ve 3D, `plan` povrch v menu a na plánku, `menuGrass` tráva v menu. |
| `trees` | `seed` pro náhodné rozmístění, `height` minimální výška stromu, `clearing?(x, z)` místa bez stromů, `menu` stromy v náhledu. |
| `menuZoom?` | Měřítko náhledu v menu, výchozí 6,25 px/m. |
| `scenery?(ctx)` | Budovy a dominanty za plotem, viz níže. |
| `zones?` | Vlastní zóny pro osm botů. |

Výsledek má navíc vlastnost `court` s rozmístěním všech prvků (`CourtPlan`). Testy podle ní ověří průchodnost trasy. V SDK 0.6.2 je trénink volný. Pořadí skoků v `route` dál určuje pořadí v testech, ve hře a na plánku se čísla ani spojnice trasy nezobrazují.

### Prvky

- `piece(druh, x, z, šířka, hloubka, výška)` vytvoří blok stojící na zemi. Druhy: `'panel'` betonová stěna, `'vault'` nízká zídka na přeskok, `'slope'` šikmý blok, `'print'` světlý blok z 3D tisku, `'beam'` dřevěný trám, `'post'` dřevěný kůl, `'tower'` věž, `'deck'` zavěšená lávka.
- `rail(x, z, délkaX, délkaZ, výška)` vytvoří ocelovou hrazdu. Jedna z délek je 0. Hrazdy od 2 m výšky slouží k přítahům (drž E).

### Trasa a fyzika

Hráč s nejtěžší výbavou doskočí asi 8 m mezi středy věží a vyšplhá asi 2,3 m na jeden skok s dvojskokem. Test `every jump of the numbered route` každý skok trasy opravdu odehraje se dvěma výbavami, takže hned uvidíš, který skok je moc dlouhý.

### `scenery(ctx)`

Dostane `{ scene, batch, solids, rand, court }`:

- `batch` je `Batch` pro instancované tvary. Souřadnice `y` je vždy střed tvaru. `box(x, y, z, w, h, d, barva, otočení?, náklon?, klopení?)`, `cylinder(x, y, z, poloměr, výška, barva)`, `hip(x, y, z, w, h, d, barva)` valbová střecha, `stone(x, y, z, w, h, d, barva)` balvan, `rod(a, b, tloušťka, barva)` tyč mezi dvěma body `THREE.Vector3`, `add(geometrie, x, y, z, sx, sy, sz, barva, otočení?)` libovolná geometrie z `three`.
- `solids` je pole kolizí `{ x, z, w, d, bottom, top }`. Přidej sem všechno, na co hráč dosáhne.
- `rand()` pokračuje v deterministické náhodné řadě po stromech.
- `court.bounds` jsou poloviční rozměry plotu.

## `defineMap(map)` – vlastní svět

Pro mapy, které se do hřiště nevejdou: řeky, mosty, střechy, terén. Vzory jsou [`templates/vlastni-svet`](../templates/vlastni-svet/index.ts) a [Labská kotlina](../maps/hradec-labska-kotlina/index.ts).

| Pole | Význam |
| --- | --- |
| `id`, `name`, `city`, `description`, `author?`, `order?` | Stejně jako u hřiště. |
| `spots` | Názvy míst (`Text`) pro přesun z plánku. Index 0 je start. |
| `startSpot?` | Místo pro první spawn a každý respawn, výchozí 0. |
| `water?` | Mapa má hlubokou vodu, nápověda ovládání pak ukáže plavání. |
| `build(fx)` | Postaví 3D scénu a vrátí `{ scene, solids, render(renderer, camera, čas, kvalita) }`. Běží jen v prohlížeči, jednou za hru. |
| `walker(solids)` | Vytvoří pohyb hráče: objekt s `body` (`Movement`), `swimming`, `visit(index)` a `update(dt, klávesy, stats)`. Pro rovný terén stačí `new CourtWalk(plan, solids)`. |
| `bots` | `{ zones, ground?, walkable? }`: osm kruhů `[x, z, poloměr]`, výška terénu (NaN = voda) a omezení pohybu botů. |
| `preview()` | SVG pro menu s `viewBox="0 0 320 194"`. Pomůže `isoPreview()`. |
| `minimap(view)` | HTML plánku pro klávesu M s tlačítkem `visit-<index>` pro každé místo. Pomůže `courtMinimap()` a `btn()`. |
| `status?(x, z, výškaKamery)` | `Text` pod názvem mapy v HUD, výchozí „město / Free training“. |
| `court?` | Volitelný `CourtPlan`, zapne testy trasy, odrazových desek a plotu. |

## Pomocné funkce v `#sdk`

| Funkce | K čemu |
| --- | --- |
| `outdoors(dosah)` | Scéna s oblohou, mraky, sluncem, mlhou a stíny do vzdálenosti `dosah`. Vrací `{ scene, time }`. |
| `Batch` | Rychlé instancované boxy, válce, střechy a kameny. Na konci zavolej `build(scene)`. |
| `texture(velikost, kresli)` | Textura nakreslená na canvas. |
| `randomSequence(seed)` | Deterministická náhodná čísla 0–1. |
| `equipment(scene, batch, prvky, styl?, základna?)` | 3D modely prvků, věží a hrazd. |
| `markings(scene, time, trasa, desky, základna?)` | Animované odrazové desky. Parametry `trasa` a `základna` zůstávají kvůli kompatibilitě. |
| `grove(scene, batch, solids, rand, terén?)` | Stromy a břízy s listím. `tree(x, z, výška, úzký, y?, bříza?)`, pak `finish()`. |
| `towerCourse(kroky, bočníTrasy?, první?)` | Věže hlavní trasy a bočních tras s deskami. |
| `courtPlan(spec)`, `courseBlocks(plan)`, `CourtWalk` | Rozmístění hřiště, jeho kolize a pohyb hráče na rovném terénu. |
| `isoPreview(spec)`, `surfaceSvg(...)`, `courtMinimap(...)`, `routeMarks(...)` | Náhled do menu a plánek. Funkce `routeMarks(trasa, desky)` vykreslí jen odrazové desky. |
| `exerciseBars(prvky, základna?)`, `Movement`, `eye` | Pro vlastní pohyb hráče (viz `walk.ts` Labské kotliny). |
| `waterShader` | GLSL s funkcemi `noise()` a `submerged()` pro vodu a pohled pod hladinu. |

## Testy (`#sdk/testing`)

`map.test.mjs` vedle mapy spustí `pnpm test` spolu se společnými testy z `tests/maps.test.mjs`.

| Funkce | K čemu |
| --- | --- |
| `kit(zbraň?, { scope?, mod? })` | Vlastnosti výbavy včetně počtu skoků (`jumps`) a zdraví (`health`). |
| `step(walk, snímky, ...klávesy)` | Posune simulaci o `snímky × 1/120 s` s drženými klávesami, např. `'KeyW'`, `'Space'`, `'ShiftLeft'`. |
| `jumpLeg(walk, z, na, kit?)` | Odehraje skok z jednoho prvku na druhý a vrátí, jestli hráč přistál. |
| `barsOf(walk)`, `standAtBar(walk, hrazda, strana?)` | Hrazdy na mapě a postavení hráče pod ni. |
| `withCanvasStub(fn)` | Spustí kód, který kreslí textury, i v Node.js. |
| `botCount` | Počet botů, tedy potřebný počet zón. |
| `registerMapTests`, `registerMenuTest` | Společné testy, které `tests/maps.test.mjs` spouští pro každou mapu. |
