const turf = require('@turf/turf');

// Test polygon (small square ~1km)
const polyA = turf.polygon([[[0,0],[0,0.01],[0.01,0.01],[0.01,0],[0,0]]]);
const polyB = turf.polygon([[[0.005,0.005],[0.005,0.015],[0.015,0.015],[0.015,0.005],[0.005,0.005]]]);

// 1. Area + perimeter
console.log('area A:', turf.area(polyA).toFixed(0), 'm2');
const lineA = turf.polygonToLine(polyA);
console.log('perimeter A:', (turf.length(lineA, {units:'kilometers'}) * 1000).toFixed(0), 'm');

// 2. Intersect
const inter = turf.intersect(turf.featureCollection([polyA, polyB]));
console.log('intersect:', inter ? turf.area(inter).toFixed(0) + ' m2' : 'NULL');

// 3. Difference
const diff = turf.difference(turf.featureCollection([polyA, polyB]));
console.log('difference A-B:', diff ? turf.area(diff).toFixed(0) + ' m2' : 'NULL');

// 4. Buffer (point)
const pt = turf.point([0, 0]);
const buf = turf.buffer(pt, 0.5, { units: 'kilometers' });
console.log('buffer 500m area:', turf.area(buf).toFixed(0), 'm2 (expected ~785k)');

// 5. Bearing
console.log('bearing N-E:', turf.bearing([0,0],[0,1]).toFixed(1), 'deg');

// 6. booleanPointInPolygon
console.log('point inside A:', turf.booleanPointInPolygon(turf.point([0.005, 0.005]), polyA));
console.log('point outside A:', turf.booleanPointInPolygon(turf.point([0.02, 0.02]), polyA));

console.log('ALL TURF OPS OK');
