---
name: navrh-trasy
description: Navrhne nebo opraví číslovanou trasu po věžích, boční trasy a odrazové desky mapy tak, aby prošly fyzikou hry. Použij při tvorbě pole route/sideRuns a vždy, když selže test "every jump of the numbered route" nebo "launch pads".
---

# Návrh trasy

Trasa je pole `Step`: `[x, z, výška, šířka?, hloubka?]`. Výchozí plocha věže je 5,8 × 5,8 m. První krok je nízký blok u startu (výška kolem 1 m, rozměr třeba `3.8 × 2.4`). Hráč startuje 6 m jižně od prvního kroku (`z + 6`) a dívá se na sever.

## Pravidla fyziky

Ověřeno testem, který každý skok odehraje se základní i nejtěžší výbavou:

- Vzdálenost středů sousedních věží nejvýš **8 m** (ve směru osy, ne diagonálně). Diagonální skoky nepoužívej.
- Stoupání nejvýš **2,3 m** na skok. Klesání může být větší, ale drž ho do 3 m.
- Hrana k hraně při 5,8m věžích a 8m rozestupu dává mezeru 2,2 m. Menší věže mezeru zvětší, takže pak zkrať rozestup.
- Velká odpočinková plošina (`10 × 10` nebo `7 × 7`) na vrcholu je v pořádku, pokud vzdálenost ke středu sousedů zůstane 8 m nebo méně a mezera mezi hranami se nezvětší.
- Trasa se nesmí křížit sama se sebou ani s prvky v `training`. Věže drž v ploše `±halfWidth` a `±halfDepth` (`size × 5`).

## Postup

1. Načrtni trasu jako hada po mřížce 8 m: start na jihu (kladné z), stoupání k vrcholu ve středu nebo na severu, sestup zpět.
2. Výšky zvedej po 1,5–2,3 m. Vrchol 15–26 m podle velikosti hřiště.
3. Boční trasy `sideRuns`: `[x, z, směrZ, směrX, počet]`. Vytvoří řady po třech věžích s krokem 8 m, výška stoupá k 18 m a klesá. Odrazová deska je 7,7 m vedle čtvrté věže ve směru `směrX`. Umísti je na okraje hřiště, aby se nekřížily s hlavní trasou ani s `training`. `počet` 9–17.
4. `starter` je druh prvního bloku (`'slope'`, `'print'`, `'vault'`).

## Když test selže

Hláška `jump N to N+1` ukazuje na skok z kroku N na N+1 (číslováno od 1, index v poli je N−1 a N).

- Zkrať vzdálenost středů na 8 m nebo méně, nebo zvětši plochu cílové věže.
- Sniž výškový rozdíl na 2,3 m nebo méně.
- Když skok projde se základní výbavou a selže s těžkou (`heavy`), je skok na hraně. Zkrať ho.
- `launch pads` selže, když nad deskou nebo vedle ní stojí překážka. Posuň boční trasu dál od ostatních prvků.
- `the start faces the court and the first block` selže, když před startem stojí jiný prvek blíž než první krok, nebo první krok není na ose x = 0.

Po každé úpravě spusť `pnpm test` (viz skill `overeni-mapy`).
