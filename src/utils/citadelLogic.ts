import type {
  CitadelCameraPreset,
  CitadelLayerId,
  CitadelStructureId,
  CitadelStructureSpec,
} from '../types/exhibition';
import type { CameraTarget } from './exhibitionLogic';

export const CITADEL_CAMERA_PRESETS: Record<CitadelCameraPreset, CameraTarget> = {
  overview: {
    position: [10.4, 8.2, 11.1],
    lookAt: [0, 0.45, 0.5],
  },
  inner: {
    position: [2.95, 3.05, 3.65],
    lookAt: [0, 0.62, -0.1],
  },
  watergate: {
    position: [3.15, 2.75, 8.35],
    lookAt: [0.22, 0.32, 4.75],
  },
  ramparts: {
    position: [-6.35, 2.45, 2.85],
    lookAt: [-3.72, 0.32, 0.45],
  },
  plan: {
    position: [0.05, 16.5, 1.4],
    lookAt: [0, 0, 0.4],
  },
};

export const ALL_CITADEL_LAYERS: CitadelLayerId[] = [
  'outer',
  'middle',
  'inner',
  'waterways',
  'landmarks',
  'engineering',
];

/**
 * Toggles a 3D citadel architectural layer while keeping at least one layer active.
 */
export function toggleCitadelLayer(
  current: ReadonlySet<CitadelLayerId>,
  layer: CitadelLayerId,
): Set<CitadelLayerId> {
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
 * Generates an organic spiral-like closed polygon ring approximating Co Loa's mound-hugging ramparts.
 */
export function generateOrganicRampartPoints(
  radiusX: number,
  radiusZ: number,
  segments: number,
  wobbleAmp: number,
  phaseOffset: number,
): Array<[number, number]> {
  const pts: Array<[number, number]> = [];
  for (let i = 0; i < segments; i++) {
    const theta = (i / segments) * Math.PI * 2;
    const harmonic =
      Math.sin(theta * 3 + phaseOffset) * wobbleAmp +
      Math.cos(theta * 5 - phaseOffset * 0.7) * (wobbleAmp * 0.45);
    const rx = radiusX * (1 + harmonic);
    const rz = radiusZ * (1 + harmonic * 0.85);
    pts.push([Math.cos(theta) * rx, Math.sin(theta) * rz]);
  }
  return pts;
}

export interface BastionSpec {
  x: number;
  z: number;
  outX: number;
  outZ: number;
  isCorner: boolean;
}

/**
 * Computes the 18 historically documented projecting earthen bastions ("18 ụ hỏa hồi")
 * arranged around Thành Nội for interlocking flanking crossbow fire while keeping the
 * single South Gate (Cửa Nam) clear.
 * Layout: 4 corner bastions + 4 North flank + 3 West flank + 3 East flank + 4 South flank = 18.
 */
export function computeInnerBastionCoords(halfW: number, halfD: number): BastionSpec[] {
  const list: BastionSpec[] = [];
  const proj = 0.2;

  // 4 Corner bastions
  list.push(
    { x: -halfW - 0.08, z: -halfD - 0.08, outX: -0.707, outZ: -0.707, isCorner: true },
    { x: halfW + 0.08, z: -halfD - 0.08, outX: 0.707, outZ: -0.707, isCorner: true },
    { x: -halfW - 0.08, z: halfD + 0.08, outX: -0.707, outZ: 0.707, isCorner: true },
    { x: halfW + 0.08, z: halfD + 0.08, outX: 0.707, outZ: 0.707, isCorner: true },
  );

  // 4 North wall bastions
  [-1.08, -0.36, 0.36, 1.08].forEach((x) => {
    list.push({ x, z: -halfD - proj, outX: 0, outZ: -1, isCorner: false });
  });

  // 3 West wall bastions + 3 East wall bastions
  [-0.64, 0, 0.64].forEach((z) => {
    list.push({ x: -halfW - proj, z, outX: -1, outZ: 0, isCorner: false });
    list.push({ x: halfW + proj, z, outX: 1, outZ: 0, isCorner: false });
  });

  // 4 South wall bastions (2 left + 2 right, framing the central Cửa Nam gateway)
  [-1.22, -0.68, 0.68, 1.22].forEach((x) => {
    list.push({ x, z: halfD + proj, outX: 0, outZ: 1, isCorner: false });
  });

  return list;
}

export interface RampartProfileVertex {
  /** Signed radial offset from rampart centerline (+ outward toward moat, - inward toward citadel) */
  offset: number;
  /** Height above base */
  y: number;
  /** Texture V coordinate (CanvasTexture flipY=true: 0 at basal stone footing, 1 at grassy crest) */
  v: number;
}

/**
 * Generates an archaeologically faithful asymmetric rammed-earth rampart cross-section:
 * - Outer stone-revetted basal berm (+baseOuter, v = 0)
 * - Steeper outer scarp slope (harder for attackers crossing the moat)
 * - Flat defensive walkway crest with slight outer breastwork lip (v = 0.94..1.0)
 * - Stepped inner defender firing bench & gentler inner ramp (rapid troop movement)
 */
export function computeAsymmetricRampartProfile(
  outerBase: number,
  innerBase: number,
  crestHalfWidth: number,
  height: number,
): RampartProfileVertex[] {
  const outerFoot = Math.max(outerBase, crestHalfWidth + 0.14);
  const innerFoot = Math.max(innerBase, crestHalfWidth + 0.2);
  const parapetH = height + 0.055;
  const benchH = height * 0.58;
  const benchInner = -(crestHalfWidth + (innerFoot - crestHalfWidth) * 0.45);
  const benchOuter = -(crestHalfWidth + (innerFoot - crestHalfWidth) * 0.16);

  return [
    { offset: outerFoot, y: 0, v: 0.0 }, // 0: outer toe (stone revetment footing)
    { offset: outerFoot * 0.84, y: height * 0.24, v: 0.22 }, // 1: stone revetment berm shoulder
    { offset: crestHalfWidth + 0.03, y: parapetH, v: 0.88 }, // 2: outer steep scarp to breastwork lip
    { offset: crestHalfWidth - 0.03, y: parapetH, v: 0.96 }, // 3: breastwork crest
    { offset: crestHalfWidth - 0.06, y: height, v: 0.86 }, // 4: inner parapet step-down to walkway
    { offset: -crestHalfWidth, y: height, v: 0.86 }, // 5: inner walkway edge
    { offset: benchOuter, y: benchH, v: 0.54 }, // 6: inner defender firing terrace top
    { offset: benchInner, y: benchH, v: 0.48 }, // 7: inner firing terrace outer edge
    { offset: -innerFoot, y: 0, v: 0.0 }, // 8: gentle inner slope base
  ];
}

/**
 * Resolves the camera target for a selected citadel architectural element, or falls back to a preset.
 */
export function resolveCitadelCameraForStructure(
  structures: CitadelStructureSpec[],
  structureId: CitadelStructureId | null,
  preset: CitadelCameraPreset,
): CameraTarget {
  if (structureId) {
    const found = structures.find((s) => s.id === structureId);
    if (found) {
      return {
        position: found.focusPosition,
        lookAt: found.focusTarget,
      };
    }
  }
  return CITADEL_CAMERA_PRESETS[preset];
}

/**
 * Computes whether a structure is currently visible given the active citadel layers.
 */
export function isStructureVisible(
  structure: CitadelStructureSpec,
  activeLayers: ReadonlySet<CitadelLayerId>,
): boolean {
  return activeLayers.has(structure.layer);
}
