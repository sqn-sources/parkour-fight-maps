# Parkour & Fight – community maps

Public maps of real parkour parks for the game Parkour & Fight. Each map is one folder in `maps/`. The repository also contains a prebuilt game (`sdk/`), so you can develop a map, play it and test it without access to the game's source code.

## Czech Republic

| Map | Place | Type | Folder |
| --- | --- | --- | --- |
| Labská kotlina | Hradec Králové | custom world with a river, the Hučák bridge and swimming | [`maps/hradec-labska-kotlina`](maps/hradec-labska-kotlina) |
| Výstaviště | Prague 7 | elongated tartan playground under trees: a concrete cube, angled concrete walls, wooden frames and bars, measured from aerial imagery and the OSM outline | [`maps/praha-vystaviste`](maps/praha-vystaviste) |
| Žlutý kopec | Brno | grey 3D-printed concrete blocks and steel rails on wood chips, placed by the district's press photos | [`maps/brno-zluty-kopec`](maps/brno-zluty-kopec) |
| Krašovská | Plzeň | the largest outdoor parkour park in the Czech Republic: steel cubes, concrete frames and acacia and oak beams on tartan, with all 29 real obstacles placed from a drone photo and the OSM outline | [`maps/plzen-krasovska`](maps/plzen-krasovska) |
| In Motion Jarov | Prague 3 | indoor plywood parkour hall (504 m²) with a foam pit, a gymnastics strip and perimeter platforms, built from the operator's photos | [`maps/praha-in-motion-jarov`](maps/praha-in-motion-jarov) |

## Europe and the world

| Map | Place | Type | Folder |
| --- | --- | --- | --- |
| Amager Strandpark | Copenhagen, Denmark | concrete walls and a low block on the beach by the promenade | [`maps/kodan-amager-strandpark`](maps/kodan-amager-strandpark) |
| Furuset | Oslo, Norway | Norway's first parkour park: a steel bar scaffold and posts on gravel in Verdensparken | [`maps/oslo-furuset`](maps/oslo-furuset) |
| Penzer Park | Langley, Canada | cedar walls, beams, bars and platforms on dark rubber | [`maps/langley-penzer-park`](maps/langley-penzer-park) |
| Lincoln Park | Somerville, USA | a stepped concrete wall, bars and blocks between the basketball court and the skatepark | [`maps/somerville-lincoln-park`](maps/somerville-lincoln-park) |
| PKGen Republic | London, UK | indoor Parkour Generations gym: plywood walls with red scaffolding, a scaffold cube and rings on black rubber | [`maps/londyn-pkgen-republic`](maps/londyn-pkgen-republic) |
| The Monkey Vault | Toronto, Canada | indoor gym of about 930 m²: grey blocks and walls, rails and a turf strip under a steel truss roof | [`maps/toronto-monkey-vault`](maps/toronto-monkey-vault) |

Outdoor maps of real places show the playground at its real size (1 : 1) and in its real orientation, in a park with lawn and trees. Players choose their own route in free training. The tests still use an ordered list of real obstacles to check every jump with the game's physics. Indoor halls are built from the operators' photos; their size and the positions of the obstacles are estimates, which each map's README says.

## Atlas of parkour parks

[`atlas/atlas.html`](atlas/atlas.html) is a standalone map of 20 notable parkour parks and halls in Europe and the world, with search, filters, sources and the status of each place's plan and game map. The data is in [`atlas/mista.geojson`](atlas/mista.geojson). The atlas is not part of the game.

Maps of real places follow these rules:

- A map is added only when there is evidence of the layout (photos, aerial images, plans). A place without evidence stays in the atlas with a list of what is missing.
- Each real map has `prvky.ts`, one inventory of the real obstacles (P01, P02, …) with their certainty (`doloženo`, `odhad`, `neznámé`, `pouze ve hře`) and source. The game map, the real plan `plan.svg` and the table in the map's `README.md` are all generated from it.

Every map's `README.md` links the public sources it was built from and says which dimensions are estimates.

Starter maps are in [`templates/`](templates):

- [`templates/hriste`](templates/hriste/index.ts) describes a playground with data only: measured equipment, a numbered route over towers, colours and a building behind the fence.
- [`templates/vlastni-svet`](templates/vlastni-svet/index.ts) builds the whole scene directly from the API: paving, a fountain, houses, a custom overhead map and HUD text. Labská kotlina and the maps of real places above were made this way.

## Developing maps with agents

New maps are developed with an AI agent (Claude Code, Codex and similar) using the skills in [`.claude/skills/`](.claude/skills). Open the agent in the repository root and describe what you want, for example "Create a map of the parkour playground in Komenského sady in Ostrava". Following [AGENTS.md](AGENTS.md), the agent uses these skills:

| Skill | Purpose |
| --- | --- |
| [`nova-mapa`](.claude/skills/nova-mapa/SKILL.md) | Creates a map from a template and fills it in from a real place. |
| [`navrh-trasy`](.claude/skills/navrh-trasy/SKILL.md) | Designs a numbered route and side runs that pass the game's physics. |
| [`vlastni-svet`](.claude/skills/vlastni-svet/SKILL.md) | Builds a custom 3D scene: terrain, buildings, water, player movement, overhead map. |
| [`overeni-mapy`](.claude/skills/overeni-mapy/SKILL.md) | Runs the tests and the type and format checks, and fixes errors. |
| [`sdileni-mapy`](.claude/skills/sdileni-mapy/SKILL.md) | Prepares a branch, a commit and a pull request to this repository. |

The skills, the in-game texts and the rest of the documentation are in Czech.

## Quick start without an agent

You need Node.js 24 and pnpm 11.

```sh
git clone https://github.com/sqn-sources/parkour-fight-maps.git
cd parkour-fight-maps
pnpm install
pnpm new my-playground    # creates local-maps/my-playground from the template
pnpm dev                  # opens the game, the map is under Parkour Maps
pnpm test                 # checks the route, bars, bots, overhead map and spawn spots
pnpm check                # types and formatting
```

A map in `local-maps/` stays on your machine only, git ignores it. When you want to share it, move it to `maps/` and open a pull request as described in [CONTRIBUTING.md](CONTRIBUTING.md). The starter maps are visible in the game at `http://localhost:5173/?vzory`.

## Structure

```
maps/<map>/
  index.ts          default export: defineCourt({...}) or defineMap({...})
  map.test.mjs      optional tests for this map only
  README.md         where the playground is and how it was measured
  prvky.ts          inventory of the real obstacles (maps of real places)
  plan.ts, plan.svg real plan generated from the inventory
atlas/              atlas of parkour parks (not part of the game)
templates/          starter maps for pnpm new
sdk/                prebuilt game and the #sdk API (do not edit, updated by the game team), licences in THIRD_PARTY_NOTICES.txt
dev/main.ts         runs the game with the maps from this repository
tests/              shared tests for all maps
docs/map-api.md     description of the map API
.claude/skills/     skills for agents
```

A map imports only `#sdk` (the files in `sdk/`) and the `three` library. The game team builds the shared maps from `maps/` into the released game.

## Documentation

- [CONTRIBUTING.md](CONTRIBUTING.md) – developing a map step by step, rules and sharing
- [docs/map-api.md](docs/map-api.md) – `defineCourt`, `defineMap` and the `#sdk` helper functions
- [AGENTS.md](AGENTS.md) – rules for AI agents

## Licence

- Maps, templates, tests, guides and skills are licensed under [MIT](LICENSE). By submitting a pull request you agree that your contribution is under the same licence and that the team may build it into the released game.
- The `sdk/` folder is a prebuilt game under its own licence, [sdk/LICENSE](sdk/LICENSE). It may be used only to develop and test maps for Parkour & Fight. It must not be modified, decompiled or distributed on its own.
- Third-party libraries in `sdk/` carry their own licences in [sdk/THIRD_PARTY_NOTICES.txt](sdk/THIRD_PARTY_NOTICES.txt).
