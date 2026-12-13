// npm test: every Cesium.X (and Cesium.X.y) that src/js/index.js uses must exist in the installed Cesium.
// Catches calls that Cesium removed (createWorldTerrain, createOsmBuildings, ... in 1.107). Needs no browser.
import { readFileSync } from 'node:fs';
const Cesium = await import('@cesium/engine').then(e => import('@cesium/widgets').then(w => ({ ...e, ...w })));
const src = readFileSync(new URL('../src/js/index.js', import.meta.url), 'utf8').replace(/\/\/.*$/gm, '');
const used = [...new Set([...src.matchAll(/Cesium\.([A-Za-z_]\w*)(?:\.([A-Za-z_]\w*))?/g)].map(m => m.slice(1).filter(Boolean).join('.')))];
let bad = 0;
for (const name of used) {
  const [a, b] = name.split('.');
  const ok = b ? Cesium[a] !== undefined && Cesium[a][b] !== undefined : Cesium[a] !== undefined;
  console.log(`${ok ? 'PASS' : 'FAIL'} Cesium.${name}`); if (!ok) bad++;
}
process.exit(bad ? 1 : 0);
