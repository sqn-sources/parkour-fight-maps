# Jak vytvořit a sdílet mapu

Doporučený postup je s AI agentem a skilly z `.claude/skills/` (viz [README](README.md#vývoj-map-s-agenty)). Agent dělá stejné kroky, jaké jsou popsané níže.

## 1. Připrav si repozitář

Potřebuješ Node.js 24 a pnpm 11.

```sh
git clone https://github.com/sqn-sources/parkour-fight-maps.git
cd parkour-fight-maps
pnpm install
```

Pokud nemáš právo zápisu, nejdřív si repozitář forkni na GitHubu a klonuj svůj fork.

## 2. Založ mapu

```sh
pnpm new ostrava-komenskeho-sady
```

Příkaz zkopíruje vzor [`templates/hriste`](templates/hriste/index.ts) do `local-maps/ostrava-komenskeho-sady/` a nastaví `id`. Další možnosti:

- `--template vlastni-svet` použije vzor s vlastní 3D scénou místo deklarativního hřiště.
- `--shared` založí mapu rovnou v `maps/`, připravenou ke sdílení.

Název složky i `id` piš malými písmeny bez diakritiky, slova odděl pomlčkou. U skutečných hřišť začni městem: `brno-zluty-kopec`, `praha-vystaviste`.

## 3. Vyvíjej

Spusť `pnpm dev`, otevři **Parkour Maps** a vyber svou mapu. Po uložení souboru se stránka obnoví. Klávesou **M** otevřeš plánek a přesuneš se na jiné místo.

Co upravit ve vzoru `hriste`:

1. `name`, `city`, `description` a `author` jsou vidět v menu.
2. `training` obsahuje skutečné prvky hřiště. Změř je na místě nebo z ortofoto mapy. Rozměry jsou v metrech, x roste na východ, z na jih.
3. `size` je poloviční šířka a hloubka skutečného povrchu. Hra hřiště zvětší pětkrát, aby se kolem něj vešly věže.
4. `route` určuje pořadí skoků po věžích pro testy. Ve volném tréninku hráč čísla nevidí. Mezi středy věží nech nejvýš 8 m a výšku zvedej nejvýš o 2,3 m na skok.
5. `colors`, `towers`, `trees` a `scenery` určují vzhled okolí.

Celý popis je v [docs/map-api.md](docs/map-api.md).

## 4. Otestuj

```sh
pnpm test
pnpm check
```

`pnpm test` projde každou mapu v `maps/`, `local-maps/` i `templates/` a ověří:

- jedinečné `id`, náhled v menu a plánek s tlačítkem pro každé místo,
- že scéna jde postavit a všechny kolize mají konečné rozměry,
- že na každém místě ze `spots` jde stát nebo plavat,
- přítah na každé vysoké hrazdě z obou stran,
- že se osm botů pohybuje ve svých zónách a neprochází překážkami,
- u hřiště s `court` také rozběh a přeskok prvního bloku, plot, každý skok číslované trasy se dvěma různými výbavami a výšku odrazových desek.

`pnpm check` zkontroluje typy a formát (Prettier). Opravu formátu udělá `npx prettier --write maps/<mapa>`.

Vlastní testy přidej do `map.test.mjs` vedle `index.ts` (viz [Labská kotlina](maps/hradec-labska-kotlina/map.test.mjs)). Pomocné funkce najdeš v `#sdk/testing`.

## 5. Sdílej mapu

Do tohoto repozitáře se mapy přidávají přes pull request do větve `main`.

```sh
mv local-maps/ostrava-komenskeho-sady maps/
git switch -c mapa/ostrava-komenskeho-sady
git add maps/ostrava-komenskeho-sady
git commit -m "Přidat mapu Komenského sady v Ostravě"
git push -u origin mapa/ostrava-komenskeho-sady
```

Na GitHubu pak otevři pull request a vyplň šablonu. Po schválení a sloučení tým hry zabuduje mapu do příštího vydání.

Odesláním pull requestu souhlasíš, že tvůj příspěvek bude pod licencí [MIT](LICENSE) a že ho tým může zabudovat do vydané hry, i do placené verze.

## Pravidla pro mapy

- Mapa importuje jen `#sdk` a `three`. Nepoužívá síť, `localStorage` ani nic ze složky `sdk/` mimo `#sdk`.
- Složku `sdk/` neupravuj. Je to předpřipravená hra, kterou aktualizuje tým hry.
- Každá náhodnost používá `randomSequence(seed)`, aby mapa vypadala pokaždé stejně a testy byly opakovatelné.
- Grafiku kresli kódem nebo na canvas (`texture()`). Nepřidávej cizí obrázky, modely ani loga, ke kterým nemáš práva.
- Skutečné hřiště popiš v `README.md` mapy: adresa, odkaz na správce nebo fotky a jak jsi prvky měřil.
- Drž výkon: okolí stav přes `Batch` (instancované geometrie), ne tisíce samostatných meshů. Stromy a domy mimo hřiště nemusí mít kolize.
- Neměň cizí mapu bez domluvy s autorem v pull requestu.
