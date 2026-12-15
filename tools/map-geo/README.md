# Map geo data

Regenerates the `LAND` and `WORKED` constants inlined in `index.html`'s dot-map script
(Natural Earth 1:50m land and the worked countries, simplified and delta-encoded at 0.1°).

```
cd tools/map-geo
npm i world-atlas@2.0.2 topojson-client@3.1.0
node prep.js geo.js
```

Then replace the two `const LAND = …; const WORKED = …;` lines in the map script with the contents of `geo.js`.
To change the highlighted countries, edit `want` in `prep.js` (names as in world-atlas).
