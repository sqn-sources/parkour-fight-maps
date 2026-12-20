---
name: vlastni-svet
description: Postaví mapu s vlastní 3D scénou přes defineMap (svažitý terén, voda, mosty, střechy, budovy, vlastní pohyb hráče, plánek a HUD). Použij, když se místo nevejde do oploceného hřiště defineCourt nebo člověk chce vlastní svět.
---

# Vlastní svět (`defineMap`)

Začni ze vzoru `templates/vlastni-svet` (`pnpm new <id> --template vlastni-svet`). Velký hotový příklad je `maps/hradec-labska-kotlina` (řeka, most, plavání, ryby). Rozhraní `MapDefinition` je v `sdk/index.d.ts`, popis polí v `docs/map-api.md`.

## Rozděl kód na dvě vrstvy

- `plan.ts`: čistá data a geometrie bez grafiky (prvky, kolize, výška terénu, místa pro spawn). Musí jít načíst v Node.js, protože ho používají testy a pohyb hráče.
- `index.ts` (a případně `world.ts`): 3D scéna v `build(fx)`. Běží jen v prohlížeči a jednou za hru.

## Povinné části definice

1. `spots`: názvy míst pro přesun z plánku. Index 0 je start. `startSpot` určuje spawn i respawn.
2. `build(fx)` vrací `{ scene, solids, render }`:
   - Scénu začni `outdoors(dosah)`. Dosah je poloměr stínů, takže drž hratelnou plochu uvnitř.
   - Statické tvary dávej do jednoho `Batch` a na konci zavolej `batch.build(scene)`. Tisíce samostatných `Mesh` hru zpomalí.
   - Prvky hřiště vykresli `equipment(...)`, čísla trasy a odrazové desky `markings(...)`, stromy `grove(...)`.
   - `solids` obsahuje kolize všeho, na co hráč dosáhne: `{ x, z, w, d, bottom, top }`, osově zarovnané kvádry.
   - `render(renderer, camera, t, quality)` nastaví `time.value = t`, zapne stíny při `quality > 0` a zavolá `fx.render(scene, camera, t, skupinaProKontaktníStíny)`. Opiš to ze vzoru.
3. `walker(solids)`: pohyb hráče. Na rovině stačí `new CourtWalk(plan, solids)` s `CourtPlan`. Pro terén, vodu nebo mosty napiš třídu podle `maps/hradec-labska-kotlina/walk.ts`: obal `Movement` a v `update()` řeš výšku země, hranice mapy a plavání.
4. `bots`: přesně osm zón `[x, z, poloměr]` na volné zemi mimo překážky. U terénu přidej `ground(x, z)` (výška, `NaN` ve vodě) a `walkable(x, z)`.
5. `preview()`: SVG 320 × 194 přes `isoPreview({...})`.
6. `minimap(view)`: HTML plánku. Na rovině `courtMinimap(...)`, jinak vlastní SVG. Pro každé místo ze `spots` musí obsahovat tlačítko `btn('visit-' + i, název, 'row')`.
7. Volitelné: `status(x, z, cameraY)` text v HUD, `water: true` pro nápovědu plavání, `court: plan` zapne testy trasy a odrazových desek.

## Pravidla

- Žádné externí soubory: textury kresli přes `texture(velikost, ctx => ...)`, shadery piš jako řetězce nebo `.glsl` soubory importované s `?raw` ve složce mapy. `waterShader` z `#sdk` dává `noise()` a `submerged()`.
- Všechna náhoda přes `randomSequence(seed)`.
- Sdílej jednu instanci geometrie a materiálu pro opakované objekty.
- Nic nepřidávej do `window` ani `document` kromě kreslení na canvas.

## Ověření

Skill `overeni-mapy`. Zvlášť zkontroluj test „every travel spot is a stable place“ (spawn nesmí být v překážce ani ve vzduchu) a „training bots wander“ (zóny mimo kolize a vodu).
