import test from 'node:test';
import assert from 'node:assert/strict';
import {
  ALL_CITADEL_LAYERS,
  CITADEL_CAMERA_PRESETS,
  computeAsymmetricRampartProfile,
  computeInnerBastionCoords,
  generateOrganicRampartPoints,
  isStructureVisible,
  resolveCitadelCameraForStructure,
  toggleCitadelLayer,
} from './citadelLogic';
import { CITADEL_STRUCTURES } from '../data/citadelContent';

test('toggleCitadelLayer removes active layer and never leaves empty set', () => {
  const full = new Set(ALL_CITADEL_LAYERS);
  const withoutOuter = toggleCitadelLayer(full, 'outer');
  assert.equal(withoutOuter.has('outer'), false);
  assert.equal(withoutOuter.size, ALL_CITADEL_LAYERS.length - 1);

  // Toggling back restores it
  const restored = toggleCitadelLayer(withoutOuter, 'outer');
  assert.equal(restored.has('outer'), true);

  // Toggling the final remaining layer keeps it enabled
  const single = new Set(['inner'] as const);
  const unchanged = toggleCitadelLayer(single, 'inner');
  assert.equal(unchanged.size, 1);
  assert.equal(unchanged.has('inner'), true);
});

test('generateOrganicRampartPoints creates bounded organic polygon coordinates', () => {
  const pts = generateOrganicRampartPoints(5.5, 4.5, 48, 0.12, 1.2);

  assert.equal(pts.length, 48);
  for (const [x, z] of pts) {
    assert.ok(Number.isFinite(x) && Number.isFinite(z));
    const r = Math.hypot(x / 5.5, z / 4.5);
    assert.ok(r > 0.7 && r < 1.35, `Expected normalized radius within bounds, got ${r}`);
  }
});

test('computeInnerBastionCoords places exactly 18 bastions with clear South Gate corridor', () => {
  const bastions = computeInnerBastionCoords(1.65, 1.15);
  assert.equal(bastions.length, 18);

  const corners = bastions.filter((b) => b.isCorner);
  assert.equal(corners.length, 4);

  // South Gate corridor (|x| < 0.5, z > 0) must remain unobstructed
  const blockingSouthGate = bastions.filter((b) => b.z > 0 && Math.abs(b.x) < 0.5);
  assert.equal(blockingSouthGate.length, 0);
});

test('computeAsymmetricRampartProfile builds steeper outer scarp and stepped inner firing bench', () => {
  const profile = computeAsymmetricRampartProfile(0.46, 0.54, 0.15, 0.78);
  assert.equal(profile.length, 9);

  // Outer foot is narrower than inner foot (steeper outer face vs gentler inner ramp)
  assert.ok(profile[0].offset > 0);
  assert.ok(profile[profile.length - 1].offset < 0);
  assert.ok(profile[0].offset < Math.abs(profile[profile.length - 1].offset));

  // Raised outer breastwork lip stands taller than main walkway height
  assert.ok(profile[2].y > 0.78);
  // Inner firing bench sits at intermediate height between ground and walkway
  assert.ok(profile[6].y > 0.2 && profile[6].y < 0.78);
  assert.equal(profile[6].y, profile[7].y);
});

test('resolveCitadelCameraForStructure returns structure focus or preset fallback', () => {
  const inner = CITADEL_STRUCTURES.find((s) => s.id === 'inner-citadel');
  assert.ok(inner);
  const resolved = resolveCitadelCameraForStructure(
    CITADEL_STRUCTURES,
    'inner-citadel',
    'overview',
  );
  assert.deepEqual(resolved.position, inner.focusPosition);
  assert.deepEqual(resolved.lookAt, inner.focusTarget);

  const cutaway = CITADEL_STRUCTURES.find((s) => s.id === 'rampart-cutaway');
  assert.ok(cutaway);
  const resolvedCutaway = resolveCitadelCameraForStructure(
    CITADEL_STRUCTURES,
    'rampart-cutaway',
    'ramparts',
  );
  assert.deepEqual(resolvedCutaway.position, cutaway.focusPosition);

  const fallback = resolveCitadelCameraForStructure(CITADEL_STRUCTURES, null, 'plan');
  assert.deepEqual(fallback, CITADEL_CAMERA_PRESETS.plan);
});

test('isStructureVisible accurately tracks layer visibility', () => {
  const layers = new Set(['inner', 'waterways'] as const);
  const inner = CITADEL_STRUCTURES.find((s) => s.id === 'inner-citadel')!;
  const watergate = CITADEL_STRUCTURES.find((s) => s.id === 'south-watergate')!;
  const outer = CITADEL_STRUCTURES.find((s) => s.id === 'outer-rampart')!;

  assert.equal(isStructureVisible(inner, layers), true);
  assert.equal(isStructureVisible(watergate, layers), true);
  assert.equal(isStructureVisible(outer, layers), false);
});
