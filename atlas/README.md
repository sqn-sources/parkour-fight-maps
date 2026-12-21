# Atlas parkourových hřišť a hal

Samostatná stránka [atlas.html](atlas.html) s 20 místy z katalogu. Není součástí hry.

- `mista.geojson` jsou data: FeatureCollection bodů ve WGS84 (`[lon, lat]`). Místo bez ověřené polohy má `geometry: null`.
- Vlastnosti: `name`, `city`, `country`, `continent`, `type` (`outdoor` / `indoor`), `address`, `description`, `access`, `mapUrl`, `locationAccuracy`, `sources` (`url`, `proves`, `checked`), `status` (`atlas`, `plan`, `game`: čeká na podklady / rozpracováno / čeká na ověření / hotovo), `game`, `plan` a `missing`.
- `atlas.html` se generuje příkazem `node atlas/build.mjs`. Data jsou vložená přímo do stránky, takže jde otevřít i bez serveru. Podklad mapy jsou dlaždice OpenStreetMap přes knihovnu Leaflet, stránka proto potřebuje internet.

Polohy jsou ověřené přes OpenStreetMap (Nominatim) 20. 12. 2026. Kde OSM zná jen ulici nebo celý park, říká to `locationAccuracy` a stav atlasu je „čeká na ověření“.
