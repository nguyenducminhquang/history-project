import test from 'node:test';
import assert from 'node:assert/strict';
import {
  clamp01,
  clampAimAngles,
  computeArrowBallisticState,
  computeArrowFanAngles,
  computeCrossbowKinematics,
  computeCrossbowRecoil,
  computeExplodedOffsets,
  CROSSBOW_RANGE_CONFIG,
  expDampFactor,
  filterAchievements,
  filterMapLandmarks,
  formatTimeMMSS,
  getActiveSubtitle,
  getPartCameraPreset,
  getSpeechLangTag,
  resolveNextTheme,
  scoreTargetImpact,
  splitScriptIntoSentences,
  toggleMapLayer,
} from './exhibitionLogic';
import type { AchievementItem, MapLandmark, MapLayerId } from '../types/exhibition';

test('crossbow kinematics starts cocked, fires arrows forward, and reloads cleanly', () => {
  const cocked = computeCrossbowKinematics(0);
  assert.equal(cocked.bowFlex, 1);
  assert.equal(cocked.arrowTravel, 0);
  assert.equal(cocked.triggerAngle, 0);

  const firing = computeCrossbowKinematics(0.45);
  assert.ok(firing.arrowTravel > 1.5, 'arrows should fly forward during mid-flight');
  assert.ok(firing.stringMidZ > cocked.stringMidZ, 'bowstring should snap forward');
  assert.ok(firing.bowFlex < 0.2, 'bow limbs should relax on release');

  const reloaded = computeCrossbowKinematics(1);
  assert.equal(reloaded.bowFlex, 1);
  assert.equal(reloaded.arrowTravel, 0);
  assert.equal(reloaded.stringMidZ, cocked.stringMidZ);
});

test('exploded offsets clamp input and separate components vertically and forward', () => {
  const closed = computeExplodedOffsets(-0.5);
  assert.equal(closed.arrowsY, 0);
  assert.equal(closed.standY, 0);

  const full = computeExplodedOffsets(1.4);
  assert.ok(full.arrowsY > full.stockY);
  assert.ok(full.bowZ > 0);
  assert.ok(full.standY < 0);
});

test('arrow fan angles are symmetric around 0 radians', () => {
  const angles = computeArrowFanAngles(6, 6);
  assert.equal(angles.length, 6);
  assert.ok(Math.abs(angles[0] + angles[5]) < 1e-9);
  assert.ok(Math.abs(angles[2] + angles[3]) < 1e-9);
  assert.ok(angles[0] < angles[5]);
});

test('map layer toggling prevents disabling the last active layer', () => {
  const initial = new Set<MapLayerId>(['topography', 'hydrology']);
  const afterRemove = toggleMapLayer(initial, 'hydrology');
  assert.equal(afterRemove.size, 1);
  assert.equal(afterRemove.has('topography'), true);

  const cannotEmpty = toggleMapLayer(afterRemove, 'topography');
  assert.equal(cannotEmpty.size, 1);
  assert.equal(cannotEmpty.has('topography'), true);

  const readded = toggleMapLayer(cannotEmpty, 'defense');
  assert.equal(readded.size, 2);
  assert.equal(readded.has('defense'), true);
});

test('filterMapLandmarks filters by mode and active layers', () => {
  const sample: MapLandmark[] = [
    {
      id: 'coloa',
      mapMode: 'regional',
      x: 50,
      y: 50,
      layer: 'defense',
      elevation: '12m',
      coordinates: '21°06′N 105°52′E',
      name: { vi: 'Cổ Loa', en: 'Co Loa', fr: 'Co Loa' },
      subtitle: { vi: 'Kinh đô', en: 'Capital', fr: 'Capitale' },
      naturalCondition: { vi: 'Gò đồi', en: 'Mounds', fr: 'Tertres' },
      strategicRole: { vi: 'Phòng thủ', en: 'Defense', fr: 'Défense' },
      archaeologicalNote: { vi: '3 vòng thành', en: '3 ramparts', fr: '3 remparts' },
    },
    {
      id: 'hoang-giang',
      mapMode: 'citadel',
      x: 40,
      y: 70,
      layer: 'hydrology',
      elevation: '5m',
      coordinates: '21°05′N 105°52′E',
      name: { vi: 'Hoàng Giang', en: 'Hoang Giang', fr: 'Hoang Giang' },
      subtitle: { vi: 'Thủy lộ', en: 'Waterway', fr: 'Voie fluviale' },
      naturalCondition: { vi: 'Sông cổ', en: 'Paleo-river', fr: 'Paléo-rivière' },
      strategicRole: { vi: 'Thủy quân', en: 'Naval', fr: 'Naval' },
      archaeologicalNote: { vi: 'Đầm Cả', en: 'Dam Ca', fr: 'Dam Ca' },
    },
  ];

  const regional = filterMapLandmarks(sample, 'regional', new Set<MapLayerId>(['defense']));
  assert.equal(regional.length, 1);
  assert.equal(regional[0].id, 'coloa');

  const empty = filterMapLandmarks(sample, 'regional', new Set<MapLayerId>(['hydrology']));
  assert.equal(empty.length, 0);
});

test('filterAchievements matches category and localized keyword query', () => {
  const sample: AchievementItem[] = [
    {
      id: 'a1',
      accessionNo: 'AL-001',
      category: 'military',
      period: '257–179 TCN',
      dimensions: '140 cm',
      location: { vi: 'Cổ Loa', en: 'Co Loa', fr: 'Co Loa' },
      title: { vi: 'Nỏ Liên Châu', en: 'Repeating Crossbow', fr: 'Arbalète à répétition' },
      summary: { vi: 'Vũ khí bắn nhiều mũi tên', en: 'Multi-bolt weapon', fr: 'Arme multi-flèches' },
      material: { vi: 'Đồng và gỗ', en: 'Bronze and wood', fr: 'Bronze et bois' },
      significance: { vi: 'Phòng thủ', en: 'Defense', fr: 'Défense' },
      archaeologicalDetail: { vi: 'Cầu Vực', en: 'Cau Vuc', fr: 'Cau Vuc' },
      illustrationId: 'crossbow',
    },
  ];

  assert.equal(filterAchievements(sample, 'all', 'repeating', 'en').length, 1);
  assert.equal(filterAchievements(sample, 'metallurgy', '', 'vi').length, 0);
  assert.equal(filterAchievements(sample, 'military', 'AL-001', 'fr').length, 1);
});

test('audio guide subtitle splitting, progress lookup, and formatting work cleanly', () => {
  const script = 'Câu thứ nhất. Câu thứ hai! Câu thứ ba?';
  const parts = splitScriptIntoSentences(script);
  assert.equal(parts.length, 3);
  assert.equal(getActiveSubtitle(script, 0.05), 'Câu thứ nhất.');
  assert.equal(getActiveSubtitle(script, 0.5), 'Câu thứ hai!');
  assert.equal(getActiveSubtitle(script, 0.99), 'Câu thứ ba?');
  assert.equal(formatTimeMMSS(125), '02:05');
  assert.equal(getSpeechLangTag('vi'), 'vi-VN');
  assert.equal(getSpeechLangTag('en'), 'en-US');
  assert.equal(getSpeechLangTag('fr'), 'fr-FR');
});

test('utility helpers clamp, damp, map part cameras, and switch themes', () => {
  assert.equal(clamp01(NaN), 0);
  assert.ok(expDampFactor(8, 0.016) > 0 && expDampFactor(8, 0.016) < 1);
  assert.equal(getPartCameraPreset('trigger'), 'trigger');
  assert.equal(resolveNextTheme('light'), 'dark');
  assert.equal(resolveNextTheme('dark'), 'light');
});

test('aim angle clamping enforces mechanical cradle bounds safely', () => {
  const high = clampAimAngles(45, 30);
  assert.equal(high.yawDeg, CROSSBOW_RANGE_CONFIG.maxAimYawDeg);
  assert.equal(high.pitchDeg, CROSSBOW_RANGE_CONFIG.maxAimPitchDeg);

  const low = clampAimAngles(-50, -25);
  assert.equal(low.yawDeg, CROSSBOW_RANGE_CONFIG.minAimYawDeg);
  assert.equal(low.pitchDeg, CROSSBOW_RANGE_CONFIG.minAimPitchDeg);

  const invalid = clampAimAngles(NaN, NaN);
  assert.equal(invalid.yawDeg, 0);
  assert.equal(invalid.pitchDeg, CROSSBOW_RANGE_CONFIG.defaultAimPitchDeg);
});

test('target scoring assigns 10/8/6/4/0 across concentric rings', () => {
  const r = CROSSBOW_RANGE_CONFIG.targetRadius;
  assert.equal(scoreTargetImpact(0.05, r), 10);
  assert.equal(scoreTargetImpact(r * 0.35, r), 8);
  assert.equal(scoreTargetImpact(r * 0.6, r), 6);
  assert.equal(scoreTargetImpact(r * 0.9, r), 4);
  assert.equal(scoreTargetImpact(r * 1.1, r), 0);
});

test('ballistic solver hits target cleanly without tunneling and handles ground/miss cases', () => {
  const pitchRad = (CROSSBOW_RANGE_CONFIG.defaultAimPitchDeg * Math.PI) / 180;
  const centerLaunch = {
    originX: 0,
    originY: 1.012,
    originZ: 0.44,
    dirX: 0,
    dirY: Math.sin(pitchRad),
    dirZ: Math.cos(pitchRad),
  };

  // Mid-flight should still be flying forward
  const mid = computeArrowBallisticState(centerLaunch, 0.2);
  assert.equal(mid.status, 'flying');
  assert.ok(mid.z > centerLaunch.originZ + 1.0);

  // Even at a very large elapsed time, exact plane intersection locks onto target (zero tunneling!)
  const impact = computeArrowBallisticState(centerLaunch, 2.5);
  assert.equal(impact.status, 'hit-target');
  assert.equal(impact.points, 10, 'default center shot should score a 10-pt bullseye');

  // Extreme yaw should miss target cleanly
  const wideYawRad = (14 * Math.PI) / 180;
  const missLaunch = {
    originX: 0.15,
    originY: 1.012,
    originZ: 0.44,
    dirX: Math.sin(wideYawRad),
    dirY: Math.sin(pitchRad),
    dirZ: Math.cos(wideYawRad),
  };
  const missed = computeArrowBallisticState(missLaunch, 2.5);
  assert.notEqual(missed.status, 'hit-target');
  assert.equal(missed.points, 0);

  // Steep downward pitch should hit ground before reaching target
  const downLaunch = {
    originX: 0,
    originY: 1.012,
    originZ: 0.44,
    dirX: 0,
    dirY: -0.45,
    dirZ: 0.89,
  };
  const groundHit = computeArrowBallisticState(downLaunch, 2.0);
  assert.equal(groundHit.status, 'hit-ground');
  assert.equal(groundHit.points, 0);
});

test('crossbow recoil kicks backward immediately after fire and settles to zero', () => {
  assert.equal(computeCrossbowRecoil(0), 0);
  assert.ok(computeCrossbowRecoil(0.05) < -0.02, 'recoil should kick along -Z');
  assert.equal(computeCrossbowRecoil(0.7), 0, 'recoil should settle back to 0');
});
