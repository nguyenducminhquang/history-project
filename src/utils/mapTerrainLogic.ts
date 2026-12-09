import type { MapMode } from '../types/exhibition';
import type { CrossSectionSample, TerrainTypeId, TerrainTypeSpec } from '../data/terrainTypes';

export interface ScaleBarSpec {
  ratioText: string;
  barLabel: string;
  segmentCount: number;
}

export interface ElevationProfileGeometry {
  linePath: string;
  areaPath: string;
  points: Array<{
    id: string;
    terrainId: TerrainTypeId;
    x: number;
    y: number;
    elevationLabel: string;
  }>;
}

/**
 * Returns terrain types that belong to the given map mode.
 */
export function getTerrainsForMapMode(
  terrains: TerrainTypeSpec[],
  mode: MapMode,
): TerrainTypeSpec[] {
  return terrains.filter((t) => t.mapMode === mode);
}

/**
 * Resolves selecting an illustrated terrain card: switches map mode if required,
 * toggles highlight off when clicking the already-active terrain (optional toggle mode),
 * and identifies the associated landmark to focus.
 */
export function resolveTerrainSelection(
  terrains: TerrainTypeSpec[],
  selectedId: TerrainTypeId | null,
  clickedId: TerrainTypeId,
): {
  nextTerrainId: TerrainTypeId | null;
  targetMapMode: MapMode | null;
  targetLandmarkId: string | null;
} {
  const target = terrains.find((t) => t.id === clickedId);
  if (!target) {
    return {
      nextTerrainId: selectedId,
      targetMapMode: null,
      targetLandmarkId: null,
    };
  }

  return {
    nextTerrainId: target.id,
    targetMapMode: target.mapMode,
    targetLandmarkId: target.relatedLandmarkId,
  };
}

/**
 * Keeps selected terrain synchronized when user switches map tabs directly.
 */
export function syncTerrainForMapMode(
  terrains: TerrainTypeSpec[],
  currentTerrainId: TerrainTypeId | null,
  nextMode: MapMode,
): TerrainTypeId | null {
  if (!currentTerrainId) return null;
  const current = terrains.find((t) => t.id === currentTerrainId);
  if (current && current.mapMode === nextMode) {
    return currentTerrainId;
  }
  const fallback = terrains.find((t) => t.mapMode === nextMode);
  return fallback ? fallback.id : null;
}

/**
 * Computes smooth cubic SVG curve and filled area paths for an elevation cross-section profile.
 */
export function computeElevationProfileGeometry(
  samples: CrossSectionSample[],
  width: number,
  height: number,
  paddingX = 28,
  paddingTop = 18,
  paddingBottom = 26,
): ElevationProfileGeometry {
  if (samples.length === 0 || width <= paddingX * 2 || height <= paddingTop + paddingBottom) {
    return { linePath: '', areaPath: '', points: [] };
  }

  const usableW = width - paddingX * 2;
  const usableH = height - paddingTop - paddingBottom;
  const baselineY = height - paddingBottom;

  const points = samples.map((s) => {
    const clampedPos = Math.max(0, Math.min(1, s.position));
    const clampedHeight = Math.max(0, Math.min(1, s.heightRatio));
    return {
      id: s.id,
      terrainId: s.terrainId,
      x: Number((paddingX + clampedPos * usableW).toFixed(1)),
      y: Number((baselineY - clampedHeight * usableH).toFixed(1)),
      elevationLabel: s.elevationLabel,
    };
  });

  if (points.length === 1) {
    const p = points[0];
    return {
      linePath: `M ${p.x} ${p.y}`,
      areaPath: `M ${p.x} ${baselineY} L ${p.x} ${p.y} L ${p.x} ${baselineY} Z`,
      points,
    };
  }

  let linePath = `M ${points[0].x} ${points[0].y}`;
  for (let i = 0; i < points.length - 1; i++) {
    const cur = points[i];
    const next = points[i + 1];
    const midX = Number(((cur.x + next.x) / 2).toFixed(1));
    linePath += ` C ${midX} ${cur.y}, ${midX} ${next.y}, ${next.x} ${next.y}`;
  }

  const first = points[0];
  const last = points[points.length - 1];
  const areaPath = `${linePath} L ${last.x} ${baselineY} L ${first.x} ${baselineY} Z`;

  return { linePath, areaPath, points };
}

/**
 * Returns cartographic scale bar specifications for each map zoom mode.
 */
export function getScaleBarSpec(mapMode: MapMode): ScaleBarSpec {
  if (mapMode === 'regional') {
    return {
      ratioText: '1 : 1.500.000',
      barLabel: '100 km',
      segmentCount: 4,
    };
  }
  return {
    ratioText: '1 : 25.000',
    barLabel: '1 km',
    segmentCount: 4,
  };
}
