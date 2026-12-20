# Parkour & Fight – community maps

Public maps of real parkour parks for the game Parkour & Fight. Each map is one folder in `maps/`. The repository also contains a prebuilt game (`sdk/`), so you can develop a map, play it and test it without access to the game's source code.

## Czech Republic

| Map | Place | Type | Folder |
| --- | --- | --- | --- |
| Labská kotlina | Hradec Králové | custom world with a river, the Hučák bridge and swimming | [`maps/hradec-labska-kotlina`](maps/hradec-labska-kotlina) |
| Výstaviště | Prague 7 | `defineCourt` playground with towers and launch pads | [`maps/praha-vystaviste`](maps/praha-vystaviste) |
| Žlutý kopec | Brno | `defineCourt` playground with 3D-printed blocks | [`maps/brno-zluty-kopec`](maps/brno-zluty-kopec) |
| Krašovská | Plzeň | the largest parkour park in the Czech Republic (about 600 m²), concrete cubes and oak and acacia wood | [`maps/plzen-krasovska`](maps/plzen-krasovska) |
| Nový rybník | Příbram | the largest Dash parkour park in the Czech Republic, on a rubber surface | [`maps/pribram-novy-rybnik`](maps/pribram-novy-rybnik) |
| Kupeckého | Prague 11, Jižní Město | parkour park made of 14 blocks of 3D-printed concrete (2021) | [`maps/praha-jizni-mesto`](maps/praha-jizni-mesto) |

## Europe and the world

| Map | Place | Type | Folder |
| --- | --- | --- | --- |
| Dame du Lac | Évry-Courcouronnes, France | the cradle of parkour by the 17 m climbing sculpture near Lisses | [`maps/evry-dame-du-lac`](maps/evry-dame-du-lac) |
| LEAP Parkour Park | London, United Kingdom | bar scaffolding, concrete blocks and walls in Westbourne Green, about 700 m² | [`maps/londyn-leap`](maps/londyn-leap) |
| West End Park | Coatbridge, Scotland | the largest parkour park in the UK after its 2014 extension | [`maps/coatbridge-west-end-park`](maps/coatbridge-west-end-park) |
| StreetDome | Haderslev, Denmark | concrete street-sports landscape next to the 1,500 m² dome | [`maps/haderslev-streetdome`](maps/haderslev-streetdome) |
| Gerlev | Slagelse, Denmark | the first parkour training facility in Denmark (2007) | [`maps/gerlev-idraetshojskole`](maps/gerlev-idraetshojskole) |
| Penzer Park | Langley, Canada | the largest outdoor parkour park in Canada, yellow cedar on rubber | [`maps/langley-penzer-park`](maps/langley-penzer-park) |

Every map's `README.md` links the public sources it was built from and says which dimensions are estimates.

Starter maps are in [`templates/`](templates):

- [`templates/hriste`](templates/hriste/index.ts) describes a real playground with data only: measured equipment, a numbered route, colours and a building behind the fence. Most maps above were made this way.
- [`templates/vlastni-svet`](templates/vlastni-svet/index.ts) builds the whole scene directly from the API: paving, a fountain, houses, a custom overhead map and HUD text. Labská kotlina was made this way.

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
