---
name: sdileni-mapy
description: Připraví hotovou mapu ke sdílení – přesun do maps/, větev, commit, push a pull request do sqn-sources/parkour-fight-maps. Použij, když člověk chce mapu sdílet, nahrát, commitnout nebo poslat ostatním.
---

# Sdílení mapy

## Předpoklady

- Mapa prošla `pnpm test` a `pnpm check` (skill `overeni-mapy`).
- Ve složce mapy je `README.md` se zdroji.
- Změny jsou jen ve složce mapy. Zkontroluj `git status`: nic v `sdk/`, `tests/`, `templates/`, `dev/` ani v cizích mapách. Když tam něco je, zeptej se člověka, než to commitneš.

## Postup

1. Lokální mapu přesuň mezi sdílené: `mv local-maps/<id> maps/<id>` a znovu spusť `pnpm test`.
2. Zjisti, kam pushovat. `git remote -v`: pokud `origin` je `sqn-sources/parkour-fight-maps` a člověk nemá právo zápisu, potřebuje fork. Fork vytvoří na GitHubu, nebo přes `gh repo fork --remote`.
3. Větev a commit:
   ```sh
   git switch -c mapa/<id>
   git add maps/<id>
   git commit -m "Přidat mapu <název> (<město>)"
   git push -u origin mapa/<id>
   ```
   Do `main` nikdy nepushuj přímo a nepoužívej `--force`.
4. Pull request do `main` repozitáře `sqn-sources/parkour-fight-maps`. S nástrojem `gh`:
   ```sh
   gh pr create --repo sqn-sources/parkour-fight-maps --base main --title "Mapa: <název> (<město>)" --body-file <soubor>
   ```
   Tělo vyplň podle `.github/pull_request_template.md`: název a místo, složka, typ, zaškrtnutý checklist. Bez `gh` dej člověku odkaz na porovnání větve na GitHubu.
5. Pošli člověku odkaz na pull request. Připomeň, že může přidat snímek obrazovky ze hry.

## Úprava existující mapy

Stejný postup s větví `mapa/<id>-<co>` a commitem „Upravit mapu <název>: <co>“. U cizí mapy zmiň autora v popisu pull requestu.
