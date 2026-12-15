const fs = require('fs'), path = require('path');
// usage: npm i world-atlas@2.0.2 topojson-client@3.1.0 (in this folder), then: node prep.js geo.js
const P = path.join(__dirname, 'node_modules');
const tc = require(path.join(P, 'topojson-client/dist/topojson-client.js'));
const land = JSON.parse(fs.readFileSync(path.join(P, 'world-atlas/land-50m.json')));
const ctry = JSON.parse(fs.readFileSync(path.join(P, 'world-atlas/countries-50m.json')));
const dp = (pts, eps) => { if (pts.length < 3) return pts; const keep = new Uint8Array(pts.length); keep[0] = keep[pts.length - 1] = 1; const st = [[0, pts.length - 1]];
  while (st.length) { const [a, b] = st.pop(); let md = 0, mi = -1; const [x1, y1] = pts[a], [x2, y2] = pts[b], dx = x2 - x1, dy = y2 - y1, L = Math.hypot(dx, dy) || 1e-9;
    for (let i = a + 1; i < b; i++) { const d = Math.abs(dy * pts[i][0] - dx * pts[i][1] + x2 * y1 - y2 * x1) / L; if (d > md) { md = d; mi = i; } }
    if (md > eps) { keep[mi] = 1; st.push([a, mi], [mi, b]); } }
  return pts.filter((_, i) => keep[i]); };
const area = (r) => { let s = 0; for (let i = 0; i < r.length; i++) { const [x1, y1] = r[i], [x2, y2] = r[(i + 1) % r.length]; s += x1 * y2 - x2 * y1; } return Math.abs(s / 2); };
const enc = (rings, eps, minA) => { const out = []; let n = 0;
  for (const r0 of rings) { if (area(r0) < minA) continue; const h = Math.floor(r0.length / 2), r = dp(r0.slice(0, h + 1), eps).concat(dp(r0.slice(h), eps).slice(1));   // a closed ring: simplify each half if (r.length < 4) continue; n += r.length;
    let px = 0, py = 0; const a = [];
    for (const [x, y] of r) { const qx = Math.round(x * 10), qy = Math.round(y * 10); a.push(qx - px, qy - py); px = qx; py = qy; }
    out.push(a.join(',')); }
  return [out.join('|'), n]; };
const geo = tc.feature(land, land.objects.land);
const rings = []; for (const f of geo.features || [geo]) { const g = f.geometry; const polys = g.type === 'Polygon' ? [g.coordinates] : g.coordinates; for (const p of polys) for (const r of p) rings.push(r); }
const [L, ln] = enc(rings, 0.12, 0.3);
const want = { 'Iran': 1, 'United Arab Emirates': 1, 'Germany': 1, 'Armenia': 1, 'United States of America': 1, 'Portugal': 1 };
const cs = tc.feature(ctry, ctry.objects.countries).features.filter((f) => want[f.properties.name]);
const W = {}; for (const f of cs) { const g = f.geometry; const polys = g.type === 'Polygon' ? [g.coordinates] : g.coordinates; const rr = []; for (const p of polys) for (const r of p) rr.push(r); W[f.properties.name] = enc(rr, 0.12, 0.05)[0]; }
fs.writeFileSync(process.argv[2], 'const LAND = ' + JSON.stringify(L) + ';\nconst WORKED = ' + JSON.stringify(W) + ';\n');
console.log('land pts', ln, 'bytes', fs.statSync(process.argv[2]).size, Object.keys(W));
