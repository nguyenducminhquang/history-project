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

export const CAMERA_PRESETS: Record<CrossbowCameraPreset, CameraTarget> = {
  overview: {
    position: [2.85, 1.82, 2.55],
    lookAt: [0.05, 0.72, 0.12],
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
