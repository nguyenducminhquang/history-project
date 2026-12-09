import type {
  AchievementCategory,
  AchievementItem,
  CrossbowCameraPreset,
  CrossbowPartId,
  Language,
  MapLandmark,
  MapLayerId,
  MapMode,
  ThemeMode,
} from '../types/exhibition';

export interface CameraTarget {
  position: [number, number, number];
  lookAt: [number, number, number];
}

export interface CrossbowKinematics {
  /** 0 = resting/drawn ready, 0..1 = firing progress */
  bowFlex: number;
  /** Z-coordinate of bowstring midpoint (local space) */
  stringMidZ: number;
  /** Forward displacement along +Z for arrows (in scene units) */
  arrowTravel: number;
  /** Subtle vertical drop during arrow flight */
  arrowDrop: number;
  /** Trigger lever pull rotation in radians */
  triggerAngle: number;
}

export interface ExplodedOffsets {
  stockY: number;
  bowZ: number;
  arrowsY: number;
  triggerY: number;
  standY: number;
}

export const CROSSBOW_RANGE_CONFIG = {
  targetZ: 5.4,
  targetFaceZ: 5.34,
  targetCenterY: 1.02,
  targetRadius: 0.74,
  launchSpeed: 8.6,
  gravity: 2.8,
  defaultAimYawDeg: 0,
  defaultAimPitchDeg: 4.5,
  minAimYawDeg: -14,
  maxAimYawDeg: 14,
  minAimPitchDeg: -4,
  maxAimPitchDeg: 10,
} as const;

export interface AimAngles {
  yawDeg: number;
  pitchDeg: number;
}

export interface ArrowLaunchVector {
  originX: number;
  originY: number;
  originZ: number;
  dirX: number;
  dirY: number;
  dirZ: number;
}

export type ArrowFlightStatus = 'flying' | 'hit-target' | 'hit-ground' | 'missed';

export interface ArrowBallisticState {
  x: number;
  y: number;
  z: number;
  /** Velocity pitch angle in radians (positive = nose up, negative = nose diving) */
  pitchRad: number;
  /** Velocity yaw angle in radians around Y */
  yawRad: number;
  status: ArrowFlightStatus;
  /** 10 = bullseye, 8 = inner ring, 6 = mid ring, 4 = outer ring, 0 = miss */
  points: number;
  /** Radial distance from target center when status === 'hit-target' */
  radialError: number;
}

export const CAMERA_PRESETS: Record<CrossbowCameraPreset, CameraTarget> = {
  overview: {
    position: [2.85, 1.82, 2.55],
    lookAt: [0.05, 0.72, 0.12],
  },
  range: {
    position: [-1.55, 1.88, -2.25],
    lookAt: [0.0, 0.98, 2.35],
  },
  trigger: {
    position: [-1.15, 1.5, -1.55],
    lookAt: [0, 0.96, -0.78],
  },
  arrows: {
    position: [1.22, 1.58, 1.68],
    lookAt: [0.05, 1.0, 0.72],
  },
  bow: {
    position: [2.95, 1.52, 0.55],
    lookAt: [0.25, 0.96, 0.42],
  },
  profile: {
    position: [3.3, 1.22, -0.05],
    lookAt: [0, 0.76, 0.05],
  },
};

export function clamp01(value: number): number {
  if (!Number.isFinite(value)) return 0;
  return Math.max(0, Math.min(1, value));
}

/**
 * Computes frame-rate independent exponential damping factor.
 */
export function expDampFactor(lambda: number, dt: number): number {
  if (dt <= 0 || lambda <= 0) return 0;
  return 1 - Math.exp(-lambda * Math.min(dt, 0.1));
}

/**
 * Computes physically believable kinematics for the Nỏ Liên Châu firing cycle.
 * phase = 0: fully cocked and ready on display (matches museum photograph).
 * phase 0..0.18: trigger pull & release impulse.
 * phase 0.18..0.72: bow snaps forward, string accelerates, 6 arrows launch in tight fan.
 * phase 0.72..1.0: smooth recoil settle & automatic reload cycle.
 */
export function computeCrossbowKinematics(phase: number): CrossbowKinematics {
  const t = clamp01(phase);
  const restStringZ = -0.24;
  const releasedStringZ = 0.36;

  if (t <= 0.001) {
    return {
      bowFlex: 1,
      stringMidZ: restStringZ,
      arrowTravel: 0,
      arrowDrop: 0,
      triggerAngle: 0,
    };
  }

  if (t < 0.15) {
    const p = t / 0.15;
    return {
      bowFlex: 1,
      stringMidZ: restStringZ,
      arrowTravel: 0,
      arrowDrop: 0,
      triggerAngle: p * 0.42,
    };
  }

  if (t < 0.72) {
    const p = (t - 0.15) / 0.57;
    // Rapid snap forward of bowstring in first 22% of flight
    const snap = clamp01(p / 0.22);
    const dampedSnap = 1 - Math.pow(1 - snap, 3);
    const vibration = snap >= 1 ? Math.sin((p - 0.22) * 32) * 0.025 * (1 - p) : 0;

    return {
      bowFlex: Math.max(0, 1 - dampedSnap),
      stringMidZ: restStringZ + (releasedStringZ - restStringZ) * dampedSnap + vibration,
      arrowTravel: Math.pow(p, 0.85) * 4.2,
      arrowDrop: Math.pow(p, 2) * 0.26,
      triggerAngle: 0.42 * (1 - clamp01(p * 2)),
    };
  }

  // Reload / draw-back transition (0.72 -> 1.0)
  if (t >= 0.999) {
    return {
      bowFlex: 1,
      stringMidZ: restStringZ,
      arrowTravel: 0,
      arrowDrop: 0,
      triggerAngle: 0,
    };
  }
  const reload = (t - 0.72) / 0.28;
  const smoothReload = reload * reload * (3 - 2 * reload);
  return {
    bowFlex: smoothReload,
    stringMidZ: releasedStringZ + (restStringZ - releasedStringZ) * smoothReload,
    arrowTravel: 0,
    arrowDrop: 0,
    triggerAngle: 0,
  };
}

/**
 * Computes exploded-view displacements for inspecting individual sub-assemblies.
 */
export function computeExplodedOffsets(explodeFactor: number): ExplodedOffsets {
  const e = clamp01(explodeFactor);
  return {
    stockY: e * 0.12,
    bowZ: e * 0.42,
    arrowsY: e * 0.48,
    triggerY: e * 0.34,
    standY: e === 0 ? 0 : -e * 0.28,
  };
}

/**
 * Computes individual arrow fan angles (radians) for a 6-arrow Nỏ Liên Châu volley.
 */
export function computeArrowFanAngles(count: number, maxSpreadDeg = 6.5): number[] {
  if (count <= 0) return [];
  if (count === 1) return [0];
  const maxRad = (maxSpreadDeg * Math.PI) / 180;
  const angles: number[] = [];
  for (let i = 0; i < count; i++) {
    const normalized = (i / (count - 1)) * 2 - 1; // -1 .. +1
    angles.push(normalized * maxRad);
  }
  return angles;
}

/**
 * Clamps user aim angles into safe mechanical elevation/traverse bounds of the wooden trestle cradle.
 */
export function clampAimAngles(yawDeg: number, pitchDeg: number): AimAngles {
  const safeYaw = Number.isFinite(yawDeg) ? yawDeg : 0;
  const safePitch = Number.isFinite(pitchDeg) ? pitchDeg : CROSSBOW_RANGE_CONFIG.defaultAimPitchDeg;
  return {
    yawDeg: Math.max(
      CROSSBOW_RANGE_CONFIG.minAimYawDeg,
      Math.min(CROSSBOW_RANGE_CONFIG.maxAimYawDeg, safeYaw),
    ),
    pitchDeg: Math.max(
      CROSSBOW_RANGE_CONFIG.minAimPitchDeg,
      Math.min(CROSSBOW_RANGE_CONFIG.maxAimPitchDeg, safePitch),
    ),
  };
}

/**
 * Scores a target impact based on radial distance from the bullseye center.
 */
export function scoreTargetImpact(radialError: number, targetRadius: number): number {
  if (!Number.isFinite(radialError) || radialError > targetRadius) return 0;
  const ratio = radialError / Math.max(0.001, targetRadius);
  if (ratio <= 0.22) return 10;
  if (ratio <= 0.46) return 8;
  if (ratio <= 0.72) return 6;
  return 4;
}

/**
 * Analytical ballistic projectile solver with exact plane-intersection target collision
 * so arrows never tunnel past the wooden archery target even at low frame rates.
 */
export function computeArrowBallisticState(
  launch: ArrowLaunchVector,
  elapsedSec: number,
  options?: {
    speed?: number;
    gravity?: number;
    targetFaceZ?: number;
    targetCenterY?: number;
    targetRadius?: number;
    tipOffset?: number;
  },
): ArrowBallisticState {
  const speed = options?.speed ?? CROSSBOW_RANGE_CONFIG.launchSpeed;
  const g = options?.gravity ?? CROSSBOW_RANGE_CONFIG.gravity;
  const targetFaceZ = options?.targetFaceZ ?? CROSSBOW_RANGE_CONFIG.targetFaceZ;
  const targetCenterY = options?.targetCenterY ?? CROSSBOW_RANGE_CONFIG.targetCenterY;
  const targetRadius = options?.targetRadius ?? CROSSBOW_RANGE_CONFIG.targetRadius;
  const tipOffset = options?.tipOffset ?? 0.78;

  const t = Math.max(0, Number.isFinite(elapsedSec) ? elapsedSec : 0);
  const mag = Math.hypot(launch.dirX, launch.dirY, launch.dirZ) || 1;
  const dx = launch.dirX / mag;
  const dy = launch.dirY / mag;
  const dz = launch.dirZ / mag;

  const vx = dx * speed;
  const vy = dy * speed;
  const vz = dz * speed;

  const evalAt = (time: number) => {
    const cx = launch.originX + vx * time;
    const cy = launch.originY + vy * time - 0.5 * g * time * time;
    const cz = launch.originZ + vz * time;
    const curVy = vy - g * time;
    const horiz = Math.hypot(vx, vz) || 0.0001;
    const pitchRad = Math.atan2(curVy, horiz);
    const yawRad = Math.atan2(vx, vz);
    const velMag = Math.hypot(vx, curVy, vz) || 1;
    const tipX = cx + (vx / velMag) * tipOffset;
    const tipY = cy + (curVy / velMag) * tipOffset;
    const tipZ = cz + (vz / velMag) * tipOffset;
    return { cx, cy, cz, pitchRad, yawRad, tipX, tipY, tipZ };
  };

  // 1. Check exact time when the arrow tip crosses targetFaceZ
  let hitTargetTime: number | null = null;
  let hitRadial = Infinity;
  if (vz > 0.05) {
    const tPlane = (targetFaceZ - (launch.originZ + dz * tipOffset)) / vz;
    if (tPlane >= 0) {
      const sample = evalAt(tPlane);
      const radial = Math.hypot(sample.tipX, sample.tipY - targetCenterY);
      if (radial <= targetRadius && sample.tipY > 0.08) {
        hitTargetTime = tPlane;
        hitRadial = radial;
      }
    }
  }

  // 2. Check exact time when the arrow center/tip hits the ground plane (y = 0.08)
  let hitGroundTime: number | null = null;
  const groundY = 0.08;
  if (g > 0.001) {
    // 0.5*g*t^2 - vy*t + (groundY - originY) = 0
    const a = 0.5 * g;
    const b = -vy;
    const c = groundY - launch.originY;
    const disc = b * b - 4 * a * c;
    if (disc >= 0) {
      const tG = (-b + Math.sqrt(disc)) / (2 * a);
      if (tG > 0.01) {
        hitGroundTime = tG;
      }
    }
  }

  // Determine earliest collision
  if (
    hitTargetTime !== null &&
    (hitGroundTime === null || hitTargetTime <= hitGroundTime) &&
    t >= hitTargetTime
  ) {
    // Embed bronze tip ~0.10 units into the straw-wood target face
    const embedT = hitTargetTime + 0.1 / Math.max(1, vz);
    const s = evalAt(embedT);
    return {
      x: s.cx,
      y: s.cy,
      z: s.cz,
      pitchRad: s.pitchRad,
      yawRad: s.yawRad,
      status: 'hit-target',
      points: scoreTargetImpact(hitRadial, targetRadius),
      radialError: hitRadial,
    };
  }

  if (hitGroundTime !== null && t >= hitGroundTime) {
    const s = evalAt(hitGroundTime);
    return {
      x: s.cx,
      y: Math.max(groundY, s.cy),
      z: s.cz,
      pitchRad: s.pitchRad,
      yawRad: s.yawRad,
      status: 'hit-ground',
      points: 0,
      radialError: Infinity,
    };
  }

  const cur = evalAt(t);
  if (cur.cz > targetFaceZ + 3.4) {
    return {
      x: cur.cx,
      y: cur.cy,
      z: cur.cz,
      pitchRad: cur.pitchRad,
      yawRad: cur.yawRad,
      status: 'missed',
      points: 0,
      radialError: Infinity,
    };
  }

  return {
    x: cur.cx,
    y: cur.cy,
    z: cur.cz,
    pitchRad: cur.pitchRad,
    yawRad: cur.yawRad,
    status: 'flying',
    points: 0,
    radialError: Infinity,
  };
}

/**
 * Damped recoil kick along -Z (in scene units) after trigger release.
 */
export function computeCrossbowRecoil(timeSinceFireSec: number): number {
  if (timeSinceFireSec <= 0 || timeSinceFireSec > 0.55) return 0;
  const kick = Math.sin(Math.min(1, timeSinceFireSec / 0.065) * Math.PI * 0.5);
  const decay = Math.exp(-timeSinceFireSec * 11);
  return -0.055 * kick * decay;
}

/**
 * Filters map landmarks by current map mode and active layers.
 */
export function filterMapLandmarks(
  landmarks: MapLandmark[],
  mapMode: MapMode,
  activeLayers: ReadonlySet<MapLayerId>,
): MapLandmark[] {
  return landmarks.filter(
    (item) => item.mapMode === mapMode && activeLayers.has(item.layer),
  );
}

/**
 * Toggles a map layer while ensuring at least one layer remains enabled.
 */
export function toggleMapLayer(
  current: ReadonlySet<MapLayerId>,
  layer: MapLayerId,
): Set<MapLayerId> {
  const next = new Set(current);
  if (next.has(layer)) {
    if (next.size > 1) {
      next.delete(layer);
    }
  } else {
    next.add(layer);
  }
  return next;
}

/**
 * Filters exhibition achievements by category and optional keyword query across the active language.
 */
export function filterAchievements(
  items: AchievementItem[],
  category: AchievementCategory,
  query: string,
  lang: Language,
): AchievementItem[] {
  const normalized = query.trim().toLowerCase();
  return items.filter((item) => {
    const matchesCategory = category === 'all' || item.category === category;
    if (!matchesCategory) return false;
    if (!normalized) return true;
    const haystack = [
      item.title[lang],
      item.summary[lang],
      item.material[lang],
      item.location[lang],
      item.accessionNo,
    ]
      .join(' ')
      .toLowerCase();
    return haystack.includes(normalized);
  });
}

/**
 * Splits narration script into readable subtitle sentences and selects active line by progress (0..1).
 */
export function splitScriptIntoSentences(script: string): string[] {
  const cleaned = script.trim();
  if (!cleaned) return [];
  return cleaned
    .split(/(?<=[.!?])\s+/)
    .map((s) => s.trim())
    .filter(Boolean);
}

export function getActiveSubtitle(script: string, progress: number): string {
  const sentences = splitScriptIntoSentences(script);
  if (sentences.length === 0) return '';
  const p = clamp01(progress);
  const idx = Math.min(sentences.length - 1, Math.floor(p * sentences.length));
  return sentences[idx];
}

export function formatTimeMMSS(totalSeconds: number): string {
  const safe = Math.max(0, Math.floor(totalSeconds));
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export function getSpeechLangTag(lang: Language): string {
  switch (lang) {
    case 'vi':
      return 'vi-VN';
    case 'fr':
      return 'fr-FR';
    case 'en':
    default:
      return 'en-US';
  }
}

export function getPartCameraPreset(partId: CrossbowPartId): CrossbowCameraPreset {
  switch (partId) {
    case 'trigger':
      return 'trigger';
    case 'arrows':
      return 'arrows';
    case 'bow':
      return 'bow';
    case 'stand':
      return 'profile';
    case 'stock':
    default:
      return 'overview';
  }
}

export function resolveNextTheme(current: ThemeMode): ThemeMode {
  return current === 'light' ? 'dark' : 'light';
}
