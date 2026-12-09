import test from 'node:test';
import assert from 'node:assert/strict';
import {
  CITADEL_CROSS_SECTION,
  REGIONAL_CROSS_SECTION,
  TERRAIN_TYPES,
} from '../data/terrainTypes';
import {
  computeElevationProfileGeometry,
  getScaleBarSpec,
  getTerrainsForMapMode,
  resolveTerrainSelection,
  syncTerrainForMapMode,
} from './mapTerrainLogic';

test('getTerrainsForMapMode partitions regional and citadel landforms cleanly', () => {
  const regional = getTerrainsForMapMode(TERRAIN_TYPES, 'regional');
  const citadel = getTerrainsForMapMode(TERRAIN_TYPES, 'citadel');

  assert.equal(regional.length, 4);
  assert.equal(citadel.length, 2);
  assert.equal(regional.length + citadel.length, TERRAIN_TYPES.length);
  assert.ok(regional.every((item) => item.mapMode === 'regional'));
  assert.ok(citadel.every((item) => item.mapMode === 'citadel'));
});

test('resolveTerrainSelection maps clicked landform to its mapMode and linked landmark', () => {
  const res = resolveTerrainSelection(TERRAIN_TYPES, 'karst-highlands', 'hydraulic-moats');
  assert.equal(res.nextTerrainId, 'hydraulic-moats');
  assert.equal(res.targetMapMode, 'citadel');
  assert.equal(res.targetLandmarkId, 'dam-ca-hoang-giang');

  const regionalRes = resolveTerrainSelection(TERRAIN_TYPES, 'hydraulic-moats', 'alluvial-delta');
  assert.equal(regionalRes.nextTerrainId, 'alluvial-delta');
  assert.equal(regionalRes.targetMapMode, 'regional');
  assert.equal(regionalRes.targetLandmarkId, 'song-hong-delta');
});

test('syncTerrainForMapMode keeps compatible terrain and switches to matching fallback across modes', () => {
  assert.equal(
    syncTerrainForMapMode(TERRAIN_TYPES, 'piedmont-hills', 'regional'),
    'piedmont-hills',
  );
  assert.equal(
    syncTerrainForMapMode(TERRAIN_TYPES, 'piedmont-hills', 'citadel'),
    'ancient-mounds',
  );
  assert.equal(
    syncTerrainForMapMode(TERRAIN_TYPES, 'ancient-mounds', 'regional'),
    'karst-highlands',
  );
  assert.equal(syncTerrainForMapMode(TERRAIN_TYPES, null, 'citadel'), null);
});

test('computeElevationProfileGeometry produces monotonically increasing X points and valid SVG paths', () => {
  const geom = computeElevationProfileGeometry(REGIONAL_CROSS_SECTION, 600, 120);
  assert.equal(geom.points.length, REGIONAL_CROSS_SECTION.length);
  assert.ok(geom.linePath.startsWith('M '));
  assert.ok(geom.areaPath.endsWith(' Z'));

  for (let i = 1; i < geom.points.length; i++) {
    assert.ok(
      geom.points[i].x > geom.points[i - 1].x,
      'profile points should advance strictly left-to-right',
    );
  }
  // Karst peaks (first) must be higher on screen (smaller SVG y) than Gulf Coast (last)
  assert.ok(geom.points[0].y < geom.points[geom.points.length - 1].y);

  const citadelGeom = computeElevationProfileGeometry(CITADEL_CROSS_SECTION, 600, 120);
  assert.equal(citadelGeom.points.length, CITADEL_CROSS_SECTION.length);
  // Inner Keep (last) should be higher than Dam Ca lagoon (second)
  assert.ok(citadelGeom.points[citadelGeom.points.length - 1].y < citadelGeom.points[1].y);
});

test('getScaleBarSpec provides distinct authentic ratios for regional vs citadel views', () => {
  const regional = getScaleBarSpec('regional');
  const citadel = getScaleBarSpec('citadel');
  assert.equal(regional.barLabel, '100 km');
  assert.equal(citadel.barLabel, '1 km');
  assert.notEqual(regional.ratioText, citadel.ratioText);
});
