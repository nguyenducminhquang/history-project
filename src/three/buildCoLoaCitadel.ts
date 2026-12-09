import * as THREE from 'three';
import type { CitadelLayerId, CitadelStructureId } from '../types/exhibition';
import {
  computeAsymmetricRampartProfile,
  computeInnerBastionCoords,
  generateOrganicRampartPoints,
  type RampartProfileVertex,
} from '../utils/citadelLogic';
import type { CitadelTextureSet } from './citadelTextures';

export interface CoLoaCitadelRig {
  root: THREE.Group;
  layerGroups: Record<CitadelLayerId, THREE.Group>;
  interactables: THREE.Object3D[];
  highlightMaterials: Record<CitadelStructureId, THREE.MeshStandardMaterial[]>;
  waterTexture: THREE.CanvasTexture;
  beaconGroup: THREE.Group;
  dispose: () => void;
}

interface RampartGap {
  angleRad: number;
  halfGapRad: number;
  isCutaway?: boolean;
}

interface BuiltRampartResult {
  wallGeo: THREE.BufferGeometry;
  cutawayCapGeo: THREE.BufferGeometry | null;
  cutawayCenter: THREE.Vector3 | null;
  cutawayTangent: THREE.Vector2 | null;
  cutawayOutward: THREE.Vector2 | null;
  crestSamples: Array<{ x: number; z: number; nx: number; nz: number }>;
}

/**
 * Helper to compute outward 2D unit normal along a closed ring away from origin.
 */
function calcOutwardNormal(a: [number, number], b: [number, number]): [number, number] {
  const dx = b[0] - a[0];
  const dz = b[1] - a[1];
  const len = Math.hypot(dx, dz) || 1;
  let nx = dz / len;
  let nz = -dx / len;
  const mx = (a[0] + b[0]) * 0.5;
  const mz = (a[1] + b[1]) * 0.5;
  if (nx * mx + nz * mz < 0) {
    nx = -nx;
    nz = -nz;
  }
  return [nx, nz];
}

/**
 * Builds an archaeologically faithful asymmetric rammed-earth rampart ring with:
 * - Outer stone-revetted basal berm & steeper outer scarp
 * - Raised breastwork lip & flat fighting walkway
 * - Stepped inner defender firing terrace & gentler inner slope
 * - Sealed solid end-caps at gate breaches and optional stratigraphic cutaway trench
 */
function buildAsymmetricRampartGeometry(
  points: Array<[number, number]>,
  profile: RampartProfileVertex[],
  gaps: RampartGap[],
  baseY = 0,
): BuiltRampartResult {
  const positions: number[] = [];
  const uvs: number[] = [];
  const indices: number[] = [];

  const cutPositions: number[] = [];
  const cutUvs: number[] = [];
  const cutIndices: number[] = [];

  const crestSamples: Array<{ x: number; z: number; nx: number; nz: number }> = [];

  const n = points.length;
  const pLen = profile.length;

  const findGap = (idx: number): RampartGap | null => {
    const [x, z] = points[idx];
    const angle = Math.atan2(z, x);
    for (let g = 0; g < gaps.length; g++) {
      let diff = Math.abs(angle - gaps[g].angleRad);
      if (diff > Math.PI) diff = Math.PI * 2 - diff;
      if (diff < gaps[g].halfGapRad) return gaps[g];
    }
    return null;
  };

  // Precompute ring stations
  const stations: Array<Array<[number, number, number]>> = [];
  const normals2D: Array<[number, number]> = [];
  for (let i = 0; i < n; i++) {
    const prev = points[(i - 1 + n) % n];
    const next = points[(i + 1) % n];
    const p = points[i];
    const [nx, nz] = calcOutwardNormal(prev, next);
    normals2D.push([nx, nz]);
    const ring: Array<[number, number, number]> = [];
    for (let k = 0; k < pLen; k++) {
      const pv = profile[k];
      ring.push([p[0] + nx * pv.offset, baseY + pv.y, p[1] + nz * pv.offset]);
    }
    stations.push(ring);
  }

  let vCount = 0;
  let cutVCount = 0;
  let cutawayCenter: THREE.Vector3 | null = null;
  let cutawayTangent: THREE.Vector2 | null = null;
  let cutawayOutward: THREE.Vector2 | null = null;

  const pushProfileCap = (
    ring: Array<[number, number, number]>,
    flipWinding: boolean,
    targetPos: number[],
    targetUvs: number[],
    targetIdx: number[],
    baseVertex: number,
  ): number => {
    // Fan triangulate asymmetric profile from centroid at bottom-center
    const outerFoot = ring[0];
    const innerFoot = ring[ring.length - 1];
    const cx = (outerFoot[0] + innerFoot[0]) * 0.5;
    const cy = baseY;
    const cz = (outerFoot[2] + innerFoot[2]) * 0.5;

    const minOff = profile[profile.length - 1].offset;
    const maxOff = profile[0].offset;
    const offSpan = Math.max(0.01, maxOff - minOff);
    const maxH = Math.max(...profile.map((pv) => pv.y), 0.1);

    // Center vertex (at y = 0 -> v = 0.0 maps to bottom boulder footing on CanvasTexture!)
    targetPos.push(cx, cy, cz);
    targetUvs.push(0.5, 0.0);

    for (let k = 0; k < ring.length; k++) {
      const v = ring[k];
      const pv = profile[k];
      targetPos.push(v[0], v[1], v[2]);
      const u = (pv.offset - minOff) / offSpan;
      const vt = pv.y / maxH;
      targetUvs.push(u, vt);
    }

    for (let k = 0; k < ring.length - 1; k++) {
      const a = baseVertex;
      const b = baseVertex + 1 + k;
      const c = baseVertex + 2 + k;
      if (flipWinding) {
        targetIdx.push(a, c, b);
      } else {
        targetIdx.push(a, b, c);
      }
    }
    return baseVertex + 1 + ring.length;
  };

  // Track active segment presence so we cap transitions cleanly
  const segActive: boolean[] = [];
  const segGap: Array<RampartGap | null> = [];
  for (let i = 0; i < n; i++) {
    const next = (i + 1) % n;
    const g0 = findGap(i);
    const g1 = findGap(next);
    const gap = g0 || g1;
    segActive.push(!gap);
    segGap.push(gap);
  }

  for (let i = 0; i < n; i++) {
    const next = (i + 1) % n;
    if (!segActive[i]) {
      const g = segGap[i];
      if (g?.isCutaway && !cutawayCenter) {
        const p = points[i];
        const pNext = points[next];
        const [nx, nz] = normals2D[i];
        cutawayCenter = new THREE.Vector3(p[0], baseY, p[1]);
        cutawayOutward = new THREE.Vector2(nx, nz);
        cutawayTangent = new THREE.Vector2(pNext[0] - p[0], pNext[1] - p[1]).normalize();
      }
      continue;
    }

    const ring0 = stations[i];
    const ring1 = stations[next];
    const u0 = i / n;
    const u1 = (i + 1) / n;

    // Collect crest sample every second segment for optional timber palisade
    if (i % 2 === 0) {
      const [nx, nz] = normals2D[i];
      const crestV = ring0[2]; // outer breastwork lip
      crestSamples.push({ x: crestV[0], z: crestV[2], nx, nz });
    }

    for (let k = 0; k < pLen - 1; k++) {
      const a0 = ring0[k];
      const b0 = ring0[k + 1];
      const a1 = ring1[k];
      const b1 = ring1[k + 1];

      const va = profile[k].v;
      const vb = profile[k + 1].v;

      positions.push(
        a0[0], a0[1], a0[2],
        b0[0], b0[1], b0[2],
        b1[0], b1[1], b1[2],
        a1[0], a1[1], a1[2],
      );
      uvs.push(u0, va, u0, vb, u1, vb, u1, va);
      indices.push(vCount, vCount + 1, vCount + 2, vCount, vCount + 2, vCount + 3);
      vCount += 4;
    }

    // Cap start of segment if previous segment was a gap
    const prevSeg = (i - 1 + n) % n;
    if (!segActive[prevSeg]) {
      const gap = segGap[prevSeg];
      if (gap?.isCutaway) {
        cutVCount = pushProfileCap(ring0, false, cutPositions, cutUvs, cutIndices, cutVCount);
      } else {
        vCount = pushProfileCap(ring0, false, positions, uvs, indices, vCount);
      }
    }

    // Cap end of segment if next segment is a gap
    if (!segActive[next]) {
      const gap = segGap[next];
      if (gap?.isCutaway) {
        cutVCount = pushProfileCap(ring1, true, cutPositions, cutUvs, cutIndices, cutVCount);
      } else {
        vCount = pushProfileCap(ring1, true, positions, uvs, indices, vCount);
      }
    }
  }

  const wallGeo = new THREE.BufferGeometry();
  wallGeo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  wallGeo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  wallGeo.setIndex(indices);
  wallGeo.computeVertexNormals();

  let cutawayCapGeo: THREE.BufferGeometry | null = null;
  if (cutPositions.length > 0) {
    cutawayCapGeo = new THREE.BufferGeometry();
    cutawayCapGeo.setAttribute('position', new THREE.Float32BufferAttribute(cutPositions, 3));
    cutawayCapGeo.setAttribute('uv', new THREE.Float32BufferAttribute(cutUvs, 2));
    cutawayCapGeo.setIndex(cutIndices);
    cutawayCapGeo.computeVertexNormals();
  }

  return {
    wallGeo,
    cutawayCapGeo,
    cutawayCenter,
    cutawayTangent,
    cutawayOutward,
    crestSamples,
  };
}

/**
 * Builds an authentic sweeping curved Vietnamese hipped-gable tiled roof ("mái đao cong")
 * with subtle concave slope and flared upturned corner eaves.
 */
function buildCurvedVietnameseRoof(
  halfSpanX: number,
  halfSpanZ: number,
  ridgeHalfLen: number,
  roofHeight: number,
  eaveFlare = 0.035,
): THREE.BufferGeometry {
  const segsX = 8;
  const segsZ = 6;
  const positions: number[] = [];
  const uvs: number[] = [];
  const indices: number[] = [];

  const evalHeight = (nx: number, nz: number): number => {
    // nx, nz in [-1, 1]
    const ax = Math.abs(nx);
    const az = Math.abs(nz);
    const ridgeRatio = Math.min(0.85, ridgeHalfLen / Math.max(0.01, halfSpanX));
    // Distance from central horizontal ridge segment
    const dxRidge = Math.max(0, (ax - ridgeRatio) / Math.max(0.05, 1 - ridgeRatio));
    const t = Math.max(dxRidge, az); // 0 along ridge, 1 at eaves
    // Graceful concave Vietnamese roof sag
    const baseDrop = Math.pow(1 - t, 1.38);
    // Corner upturned eave flare ("đao mái cong")
    const cornerness = Math.pow(ax * az, 2.2);
    const flare = cornerness * eaveFlare * (t > 0.65 ? (t - 0.65) / 0.35 : 0);
    return roofHeight * baseDrop + flare;
  };

  for (let iz = 0; iz <= segsZ; iz++) {
    const v = iz / segsZ;
    const nz = v * 2 - 1;
    for (let ix = 0; ix <= segsX; ix++) {
      const u = ix / segsX;
      const nx = u * 2 - 1;
      // Slight horizontal outward flare at the four corners
      const cornerFlare = 1 + Math.pow(Math.abs(nx * nz), 2.4) * 0.08;
      const x = nx * halfSpanX * cornerFlare;
      const z = nz * halfSpanZ * cornerFlare;
      const y = evalHeight(nx, nz);
      positions.push(x, y, z);
      uvs.push(u * 2.4, v * 2.4);
    }
  }

  const row = segsX + 1;
  for (let iz = 0; iz < segsZ; iz++) {
    for (let ix = 0; ix < segsX; ix++) {
      const a = iz * row + ix;
      const b = a + 1;
      const c = a + row;
      const d = c + 1;
      indices.push(a, c, b, b, c, d);
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

/**
 * Builds a flat ribbon geometry along a 2D closed ring for hydraulic water moats.
 */
function buildMoatRibbonGeometry(
  points: Array<[number, number]>,
  halfWidth: number,
  yLevel: number,
): THREE.BufferGeometry {
  const positions: number[] = [];
  const uvs: number[] = [];
  const indices: number[] = [];
  const n = points.length;

  for (let i = 0; i <= n; i++) {
    const idx = i % n;
    const p = points[idx];
    const prev = points[(idx - 1 + n) % n];
    const next = points[(idx + 1) % n];

    const [nx, nz] = calcOutwardNormal(prev, next);
    positions.push(p[0] + nx * halfWidth, yLevel, p[1] + nz * halfWidth);
    positions.push(p[0] - nx * halfWidth, yLevel, p[1] - nz * halfWidth);
    const u = (i / n) * 10;
    uvs.push(u, 0, u, 1);
  }

  for (let i = 0; i < n; i++) {
    const a = i * 2;
    const b = a + 1;
    const c = a + 2;
    const d = a + 3;
    indices.push(a, b, c, b, d, c);
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

/**
 * Builds a composite multi-part ancient gatehouse with stone plinth, masonry piers,
 * timber lintels, curved Vietnamese hipped-gable roof, and bronze ridge crest.
 */
function buildDetailedGatehouse(
  timberMat: THREE.Material,
  brickMat: THREE.Material,
  stoneMat: THREE.Material,
  roofMat: THREE.Material,
  bronzeMat: THREE.Material,
  trackGeo: <T extends THREE.BufferGeometry>(g: T) => T,
  scale = 1,
  threeBay = false,
): THREE.Group {
  const gate = new THREE.Group();

  // Stone foundation curbs flanking passage
  const curbGeo = trackGeo(new THREE.BoxGeometry(0.24 * scale, 0.08 * scale, 0.36 * scale));
  const pierGeo = trackGeo(new THREE.BoxGeometry(0.18 * scale, 0.38 * scale, 0.28 * scale));
  const offsets = threeBay ? [-0.46, -0.18, 0.18, 0.46] : [-0.26, 0.26];

  offsets.forEach((ox) => {
    const curb = new THREE.Mesh(curbGeo, stoneMat);
    curb.position.set(ox * scale, 0.04 * scale, 0);
    curb.receiveShadow = true;
    gate.add(curb);

    const pier = new THREE.Mesh(pierGeo, brickMat);
    pier.position.set(ox * scale, 0.26 * scale, 0);
    pier.castShadow = true;
    pier.receiveShadow = true;
    gate.add(pier);
  });

  // Timber columns & tie-beam lintel
  const beamW = threeBay ? 1.18 * scale : 0.72 * scale;
  const lintelGeo = trackGeo(new THREE.BoxGeometry(beamW, 0.08 * scale, 0.26 * scale));
  const lintel = new THREE.Mesh(lintelGeo, timberMat);
  lintel.position.set(0, 0.46 * scale, 0);
  lintel.castShadow = true;
  gate.add(lintel);

  // Lower curved roof over side bays / main passage
  const lowerRoofGeo = trackGeo(
    buildCurvedVietnameseRoof(
      (threeBay ? 0.7 : 0.46) * scale,
      0.27 * scale,
      (threeBay ? 0.42 : 0.22) * scale,
      0.18 * scale,
      0.03 * scale,
    ),
  );
  const lowerRoof = new THREE.Mesh(lowerRoofGeo, roofMat);
  lowerRoof.position.set(0, 0.49 * scale, 0);
  lowerRoof.castShadow = true;
  gate.add(lowerRoof);

  // Raised central watch-pavilion tier (iconic Tam Quan / ancient watchtower silhouette)
  const upperBoxGeo = trackGeo(new THREE.BoxGeometry(0.36 * scale, 0.2 * scale, 0.24 * scale));
  const upperBox = new THREE.Mesh(upperBoxGeo, timberMat);
  upperBox.position.set(0, 0.66 * scale, 0);
  upperBox.castShadow = true;
  gate.add(upperBox);

  const upperRoofGeo = trackGeo(
    buildCurvedVietnameseRoof(0.34 * scale, 0.22 * scale, 0.16 * scale, 0.16 * scale, 0.035 * scale),
  );
  const upperRoof = new THREE.Mesh(upperRoofGeo, roofMat);
  upperRoof.position.set(0, 0.74 * scale, 0);
  upperRoof.castShadow = true;
  gate.add(upperRoof);

  // Ridge beam ornament
  const ridgeGeo = trackGeo(new THREE.BoxGeometry(0.24 * scale, 0.03 * scale, 0.03 * scale));
  const ridge = new THREE.Mesh(ridgeGeo, bronzeMat);
  ridge.position.set(0, 0.91 * scale, 0);
  gate.add(ridge);

  return gate;
}

/**
 * Builds a multi-pile timber causeway bridge crossing a hydraulic moat outside a staggered gate.
 */
function buildMoatTimberBridge(
  timberMat: THREE.Material,
  stoneMat: THREE.Material,
  trackGeo: <T extends THREE.BufferGeometry>(g: T) => T,
  length: number,
  width: number,
  deckY: number,
): THREE.Group {
  const bridge = new THREE.Group();

  // Deck planking
  const deckGeo = trackGeo(new THREE.BoxGeometry(width, 0.045, length));
  const deck = new THREE.Mesh(deckGeo, timberMat);
  deck.position.set(0, deckY, 0);
  deck.castShadow = true;
  deck.receiveShadow = true;
  bridge.add(deck);

  // Side timber guardrails
  const railGeo = trackGeo(new THREE.BoxGeometry(0.025, 0.06, length));
  [-width * 0.46, width * 0.46].forEach((rx) => {
    const rail = new THREE.Mesh(railGeo, timberMat);
    rail.position.set(rx, deckY + 0.05, 0);
    bridge.add(rail);
  });

  // Submerged wooden trestle pilings
  const pileGeo = trackGeo(new THREE.CylinderGeometry(0.022, 0.026, deckY + 0.05, 6));
  const rows = 4;
  for (let r = 0; r < rows; r++) {
    const z = -length * 0.38 + (r / (rows - 1)) * length * 0.76;
    [-width * 0.36, width * 0.36].forEach((px) => {
      const pile = new THREE.Mesh(pileGeo, timberMat);
      pile.position.set(px, deckY * 0.5, z);
      bridge.add(pile);
    });
  }

  // Stone bridge abutments at both banks
  const abutGeo = trackGeo(new THREE.BoxGeometry(width * 1.18, 0.1, 0.12));
  [-length * 0.48, length * 0.48].forEach((az) => {
    const abut = new THREE.Mesh(abutGeo, stoneMat);
    abut.position.set(0, deckY - 0.02, az);
    bridge.add(abut);
  });

  return bridge;
}

/**
 * Builds an illustrative Đông Sơn / Âu Lạc long war canoe ("thuyền độc mộc chiến đấu")
 * inspired by engravings on the Ngọc Lũ & Cổ Loa I bronze drums.
 */
function buildDongSonWarCanoe(
  timberMat: THREE.Material,
  bronzeMat: THREE.Material,
  roofMat: THREE.Material,
  trackGeo: <T extends THREE.BufferGeometry>(g: T) => T,
  scale = 1,
): THREE.Group {
  const boat = new THREE.Group();

  // Sweeping crescent hull using TubeGeometry along a graceful curve
  const hullCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-0.32 * scale, 0.11 * scale, 0),
    new THREE.Vector3(-0.18 * scale, 0.03 * scale, 0),
    new THREE.Vector3(0, 0.015 * scale, 0),
    new THREE.Vector3(0.18 * scale, 0.03 * scale, 0),
    new THREE.Vector3(0.34 * scale, 0.13 * scale, 0),
  ]);
  const hullGeo = trackGeo(new THREE.TubeGeometry(hullCurve, 14, 0.038 * scale, 7, false));
  const hull = new THREE.Mesh(hullGeo, timberMat);
  hull.scale.set(1, 0.85, 1.35);
  hull.castShadow = true;
  boat.add(hull);

  // Raised central archer platform deck
  const deckGeo = trackGeo(new THREE.BoxGeometry(0.24 * scale, 0.02 * scale, 0.08 * scale));
  const deck = new THREE.Mesh(deckGeo, timberMat);
  deck.position.set(0, 0.055 * scale, 0);
  boat.add(deck);

  // Miniature command pavilion canopy / banner mast
  const mastGeo = trackGeo(new THREE.CylinderGeometry(0.008 * scale, 0.009 * scale, 0.18 * scale, 5));
  const mast = new THREE.Mesh(mastGeo, timberMat);
  mast.position.set(-0.02 * scale, 0.14 * scale, 0);
  boat.add(mast);

  const pennantGeo = trackGeo(new THREE.BoxGeometry(0.07 * scale, 0.04 * scale, 0.008 * scale));
  const pennant = new THREE.Mesh(pennantGeo, roofMat);
  pennant.position.set(-0.06 * scale, 0.2 * scale, 0);
  boat.add(pennant);

  // Bronze prow finial
  const prowGeo = trackGeo(new THREE.ConeGeometry(0.022 * scale, 0.07 * scale, 5));
  prowGeo.rotateZ(-Math.PI * 0.35);
  const prow = new THREE.Mesh(prowGeo, bronzeMat);
  prow.position.set(0.36 * scale, 0.15 * scale, 0);
  boat.add(prow);

  return boat;
}

/**
 * Builds the detailed, historically grounded 3D archaeological & engineering model of Thành Cổ Loa:
 * - Asymmetric rammed-earth ramparts (steep outer scarp, stone basal footing, inner firing terrace)
 * - Exposed archaeological stratigraphic cutaway trench on Western Middle Rampart (2007-2008 excavation)
 * - All 18 projecting bastions ("18 ụ hỏa hồi") of Thành Nội with timber breastworks
 * - Staggered gates with curved Vietnamese roofs, earthen baffle mounds, and timber moat bridges
 * - Interconnected hydraulic moats, Sông Hoàng Giang, Đầm Cả naval harbor piers & Đông Sơn war canoes
 * - Cửa Thủy Môn sluice-portcullis watergate bastion
 * - Royal Palace / Đền Thượng complex with open timber colonnade, curved tiled roofs, axial stone stairs & twin ponds
 * - Giếng Ngọc (Pearl Well) stone ring + crescent pond + Cầu Vực bronze-casting foundry
 * - Toggleable Engineering & Tactical Overlay (crossfire arcs, hydraulic flow, gate deflection path)
 */
export function buildCoLoaCitadel(textures: CitadelTextureSet): CoLoaCitadelRig {
  const geometries: THREE.BufferGeometry[] = [];
  const materials: THREE.Material[] = [];

  const trackGeo = <T extends THREE.BufferGeometry>(g: T): T => {
    geometries.push(g);
    return g;
  };
  const trackMat = <T extends THREE.Material>(m: T): T => {
    materials.push(m);
    return m;
  };

  const highlightMaterials: Record<CitadelStructureId, THREE.MeshStandardMaterial[]> = {
    'outer-rampart': [],
    'middle-rampart': [],
    'inner-citadel': [],
    'rampart-cutaway': [],
    'water-moats': [],
    'south-watergate': [],
    'palace-platform': [],
    'pearl-well': [],
    'cau-vuc-foundry': [],
  };

  const interactables: THREE.Object3D[] = [];

  const registerSelectable = (
    mesh: THREE.Object3D,
    structureId: CitadelStructureId,
    mat?: THREE.MeshStandardMaterial,
  ) => {
    mesh.userData.structureId = structureId;
    interactables.push(mesh);
    if (mat && !highlightMaterials[structureId].includes(mat)) {
      highlightMaterials[structureId].push(mat);
    }
  };

  const root = new THREE.Group();
  root.name = 'CoLoaCitadelRoot';

  const layerGroups: Record<CitadelLayerId, THREE.Group> = {
    outer: new THREE.Group(),
    middle: new THREE.Group(),
    inner: new THREE.Group(),
    waterways: new THREE.Group(),
    landmarks: new THREE.Group(),
    engineering: new THREE.Group(),
  };

  Object.entries(layerGroups).forEach(([id, group]) => {
    group.name = `layer-${id}`;
    root.add(group);
  });

  // =========================================================================
  // 0. NATURAL EXTENDED ALLUVIAL TERRAIN & NATURAL PLEISTOCENE MOUNDS
  // =========================================================================
  const terrainGeo = trackGeo(new THREE.CircleGeometry(34, 72));
  terrainGeo.rotateX(-Math.PI / 2);
  const terrainMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0xffffff,
      map: textures.terrainAlbedo,
      bumpMap: textures.terrainBump,
      bumpScale: 0.045,
      roughness: 0.94,
      metalness: 0.02,
    }),
  );
  const terrainMesh = new THREE.Mesh(terrainGeo, terrainMat);
  terrainMesh.position.y = 0;
  terrainMesh.receiveShadow = true;
  root.add(terrainMesh);

  // Subtle elevated alluvial dry terrace beneath Inner & Middle Citadel
  const moundGeo = trackGeo(new THREE.CylinderGeometry(3.35, 4.45, 0.06, 48));
  const moundMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0xc2b89a,
      roughness: 0.92,
      metalness: 0.02,
    }),
  );
  const moundMesh = new THREE.Mesh(moundGeo, moundMat);
  moundMesh.position.set(0, 0.03, -0.05);
  moundMesh.receiveShadow = true;
  root.add(moundMesh);

  // Subtle natural hillocks integrated into the outer/middle delta bends (showing why ramparts curve!)
  const hillockGeo = trackGeo(new THREE.SphereGeometry(1, 18, 12, 0, Math.PI * 2, 0, Math.PI * 0.5));
  const hillockMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0xa7ad88,
      roughness: 0.94,
      metalness: 0.01,
    }),
  );
  const naturalMounds: Array<[number, number, number, number]> = [
    [-5.8, -1.9, 1.5, 0.24],
    [5.6, -2.4, 1.6, 0.22],
    [-4.2, 3.6, 1.35, 0.2],
    [4.8, 3.4, 1.4, 0.19],
    [-1.4, -4.7, 1.8, 0.26],
  ];
  naturalMounds.forEach(([mx, mz, mr, mh]) => {
    const h = new THREE.Mesh(hillockGeo, hillockMat);
    h.scale.set(mr, mh, mr * 0.85);
    h.position.set(mx, 0, mz);
    h.receiveShadow = true;
    root.add(h);
  });

  // =========================================================================
  // SHARED PBR ARCHITECTURAL MATERIALS (varied roughness & distinct highlight slots)
  // =========================================================================
  const makeEarthMat = (tint: number) =>
    trackMat(
      new THREE.MeshStandardMaterial({
        color: tint,
        map: textures.rammedEarthAlbedo,
        bumpMap: textures.rammedEarthBump,
        bumpScale: 0.055,
        roughness: 0.88,
        metalness: 0.02,
      }),
    );

  const outerEarthMat = makeEarthMat(0xffffff);
  const middleEarthMat = makeEarthMat(0xf5ecde);
  const innerEarthMat = makeEarthMat(0xebd9be);

  const cutawayStrataMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0xffffff,
      map: textures.strataCutawayAlbedo,
      bumpMap: textures.strataCutawayBump,
      bumpScale: 0.06,
      roughness: 0.84,
      metalness: 0.03,
      side: THREE.DoubleSide,
    }),
  );

  const stoneMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0xffffff,
      map: textures.stonePathAlbedo,
      bumpMap: textures.stonePathBump,
      bumpScale: 0.04,
      roughness: 0.8,
      metalness: 0.04,
    }),
  );

  const boulderMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0x80796d,
      roughness: 0.9,
      metalness: 0.04,
    }),
  );

  const brickMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0x9b503a,
      roughness: 0.76,
      metalness: 0.05,
    }),
  );

  const timberMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0xffffff,
      map: textures.timberAlbedo,
      roughness: 0.54,
      metalness: 0.05,
    }),
  );

  const palisadeMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0x5c3723,
      roughness: 0.72,
      metalness: 0.04,
    }),
  );

  const roofMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0xffffff,
      map: textures.terracottaRoofAlbedo,
      bumpMap: textures.terracottaRoofBump,
      bumpScale: 0.045,
      roughness: 0.58,
      metalness: 0.06,
      side: THREE.DoubleSide,
    }),
  );

  const waterMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0xe3f4f8,
      map: textures.waterAlbedo,
      roughness: 0.18,
      metalness: 0.24,
      side: THREE.DoubleSide,
      polygonOffset: true,
      polygonOffsetFactor: -1,
      polygonOffsetUnits: -1,
    }),
  );

  const bronzeAccentMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0xc29248,
      roughness: 0.28,
      metalness: 0.86,
    }),
  );

  // =========================================================================
  // 1. OUTER RAMPART (THÀNH NGOẠI — ~8 km irregular spiral with asymmetric profile)
  // =========================================================================
  const outerPts = generateOrganicRampartPoints(6.1, 4.75, 84, 0.075, 0.4);
  const outerGateAngles = [Math.PI * 0.5, -Math.PI * 0.08, Math.PI * 1.12];
  const outerProfile = computeAsymmetricRampartProfile(0.54, 0.62, 0.17, 0.64);
  const outerBuilt = buildAsymmetricRampartGeometry(
    outerPts,
    outerProfile,
    outerGateAngles.map((a) => ({ angleRad: a, halfGapRad: 0.065 })),
    0.02,
  );
  const outerGeo = trackGeo(outerBuilt.wallGeo);
  const outerMesh = new THREE.Mesh(outerGeo, outerEarthMat);
  outerMesh.castShadow = true;
  outerMesh.receiveShadow = true;
  registerSelectable(outerMesh, 'outer-rampart', outerEarthMat);
  layerGroups.outer.add(outerMesh);

  // Watch-gates + outer timber moat bridges + earthen defensive baffle mounds ("ụ án ngữ cửa")
  [-Math.PI * 0.08, Math.PI * 1.12].forEach((ang) => {
    const gx = Math.cos(ang) * 6.08;
    const gz = Math.sin(ang) * 4.74;
    const gate = buildDetailedGatehouse(
      timberMat,
      brickMat,
      stoneMat,
      roofMat,
      bronzeAccentMat,
      trackGeo,
      0.86,
      false,
    );
    gate.position.set(gx, 0.02, gz);
    gate.rotation.y = -ang + Math.PI / 2;
    gate.traverse((child) => {
      if ((child as THREE.Mesh).isMesh) {
        child.userData.structureId = 'outer-rampart';
        interactables.push(child);
      }
    });
    layerGroups.outer.add(gate);

    // Timber causeway bridge crossing Outer Moat
    const bx = Math.cos(ang) * 6.82;
    const bz = Math.sin(ang) * 5.42;
    const bridge = buildMoatTimberBridge(timberMat, stoneMat, trackGeo, 1.08, 0.34, 0.14);
    bridge.position.set(bx, 0, bz);
    bridge.rotation.y = -ang + Math.PI / 2;
    layerGroups.outer.add(bridge);

    // Inner earthen baffle mound ("ụ đất án ngữ") directly behind gate forcing sharp lateral turn
    const baffleGeo = trackGeo(new THREE.CylinderGeometry(0.18, 0.34, 0.38, 10));
    const baffle = new THREE.Mesh(baffleGeo, outerEarthMat);
    baffle.scale.set(1.45, 1, 0.75);
    baffle.position.set(Math.cos(ang) * 5.38, 0.2, Math.sin(ang) * 4.22);
    baffle.rotation.y = -ang + Math.PI / 2;
    baffle.castShadow = true;
    registerSelectable(baffle, 'outer-rampart', outerEarthMat);
    layerGroups.outer.add(baffle);
  });

  // =========================================================================
  // 2. MIDDLE RAMPART (THÀNH TRUNG — ~6.5 km) + ARCHAEOLOGICAL CUTAWAY TRENCH
  // =========================================================================
  const middlePts = generateOrganicRampartPoints(3.95, 3.15, 80, 0.085, 1.8);
  const middleGateAngles = [Math.PI * 0.52, -Math.PI * 0.32, Math.PI * 0.92, -Math.PI * 0.78];
  const cutawayAngle = Math.PI * 0.945; // Prominent western bend facing camera cleanly
  // Shift the western middle gate slightly north so cutaway trench has clean dedicated showcase space
  const adjustedMiddleGates = [Math.PI * 0.52, -Math.PI * 0.32, Math.PI * 1.16, -Math.PI * 0.78, -Math.PI * 0.04];

  const middleProfile = computeAsymmetricRampartProfile(0.46, 0.54, 0.15, 0.78);
  const middleBuilt = buildAsymmetricRampartGeometry(
    middlePts,
    middleProfile,
    [
      ...adjustedMiddleGates.map((a) => ({ angleRad: a, halfGapRad: 0.072 })),
      { angleRad: cutawayAngle, halfGapRad: 0.085, isCutaway: true },
    ],
    0.06,
  );
  const middleGeo = trackGeo(middleBuilt.wallGeo);
  const middleMesh = new THREE.Mesh(middleGeo, middleEarthMat);
  middleMesh.castShadow = true;
  middleMesh.receiveShadow = true;
  registerSelectable(middleMesh, 'middle-rampart', middleEarthMat);
  layerGroups.middle.add(middleMesh);

  // Instanced timber breastwork palisade along Middle Rampart outer crest
  const stakeGeo = trackGeo(new THREE.CylinderGeometry(0.013, 0.016, 0.14, 5));
  stakeGeo.translate(0, 0.07, 0);
  const palisadePositions: Array<[number, number, number]> = [];
  middleBuilt.crestSamples.forEach((s) => {
    palisadePositions.push([s.x, 0.06 + 0.82, s.z]);
  });
  if (palisadePositions.length > 0) {
    const palisadeMesh = new THREE.InstancedMesh(stakeGeo, palisadeMat, palisadePositions.length);
    const pDummy = new THREE.Object3D();
    palisadePositions.forEach(([px, py, pz], idx) => {
      pDummy.position.set(px, py, pz);
      pDummy.rotation.set(0, idx * 0.4, 0);
      pDummy.scale.set(1, 0.92 + (idx % 3) * 0.08, 1);
      pDummy.updateMatrix();
      palisadeMesh.setMatrixAt(idx, pDummy.matrix);
    });
    palisadeMesh.instanceMatrix.needsUpdate = true;
    palisadeMesh.computeBoundingSphere();
    layerGroups.middle.add(palisadeMesh);
  }

  // 5 Staggered defensive gates + timber moat bridges along Middle Rampart
  adjustedMiddleGates.forEach((ang) => {
    const gx = Math.cos(ang) * 3.88;
    const gz = Math.sin(ang) * 3.1;
    const gate = buildDetailedGatehouse(
      timberMat,
      brickMat,
      stoneMat,
      roofMat,
      bronzeAccentMat,
      trackGeo,
      0.8,
      false,
    );
    gate.position.set(gx, 0.06, gz);
    gate.rotation.y = -ang + Math.PI / 2;
    gate.traverse((child) => {
      if ((child as THREE.Mesh).isMesh) {
        child.userData.structureId = 'middle-rampart';
        interactables.push(child);
      }
    });
    layerGroups.middle.add(gate);

    // Timber bridge over Middle Moat
    const bx = Math.cos(ang) * 4.54;
    const bz = Math.sin(ang) * 3.7;
    const bridge = buildMoatTimberBridge(timberMat, stoneMat, trackGeo, 0.82, 0.3, 0.16);
    bridge.position.set(bx, 0, bz);
    bridge.rotation.y = -ang + Math.PI / 2;
    layerGroups.middle.add(bridge);
  });

  // =========================================================================
  // 2B. ARCHAEOLOGICAL STRATIGRAPHIC CUTAWAY TRENCH (Mặt cắt Địa tầng Kỹ thuật)
  //     Directly visualizes the 2007–2008 excavation findings in Thành Trung!
  // =========================================================================
  const cutawayGroup = new THREE.Group();
  if (middleBuilt.cutawayCapGeo) {
    const capGeo = trackGeo(middleBuilt.cutawayCapGeo);
    const capMesh = new THREE.Mesh(capGeo, cutawayStrataMat);
    capMesh.castShadow = true;
    capMesh.receiveShadow = true;
    registerSelectable(capMesh, 'rampart-cutaway', cutawayStrataMat);
    cutawayGroup.add(capMesh);
  }

  if (middleBuilt.cutawayCenter && middleBuilt.cutawayOutward && middleBuilt.cutawayTangent) {
    const cc = middleBuilt.cutawayCenter;
    const out = middleBuilt.cutawayOutward;
    const tan = middleBuilt.cutawayTangent;

    // Excavated trench floor slab exposing the basal stone cobble bed ("kè đá tảng chống lún")
    const trenchFloorGeo = trackGeo(new THREE.BoxGeometry(1.16, 0.04, 0.42));
    const trenchFloor = new THREE.Mesh(trenchFloorGeo, stoneMat);
    trenchFloor.position.set(cc.x, 0.08, cc.z);
    trenchFloor.rotation.y = -Math.atan2(out.y, out.x);
    registerSelectable(trenchFloor, 'rampart-cutaway', cutawayStrataMat);
    cutawayGroup.add(trenchFloor);

    // Exposed 3D basal river boulders protruding along the cutaway footing (single InstancedMesh!)
    const boulderGeo = trackGeo(new THREE.DodecahedronGeometry(0.068, 0));
    const boulderOffsets = [-0.42, -0.28, -0.14, 0.0, 0.14, 0.28, 0.42];
    const boulderInst = new THREE.InstancedMesh(boulderGeo, boulderMat, boulderOffsets.length * 2);
    const bDummy = new THREE.Object3D();
    let bIdx = 0;
    boulderOffsets.forEach((off, idx) => {
      [-0.2, 0.2].forEach((sideSign) => {
        bDummy.position.set(
          cc.x + out.x * off + tan.x * sideSign,
          0.115 + (idx % 2) * 0.015,
          cc.z + out.y * off + tan.y * sideSign,
        );
        bDummy.rotation.set(idx * 0.5, idx * 0.9, 0);
        bDummy.scale.set(1.2, 0.72, 0.95);
        bDummy.updateMatrix();
        boulderInst.setMatrixAt(bIdx++, bDummy.matrix);
      });
    });
    boulderInst.instanceMatrix.needsUpdate = true;
    boulderInst.computeBoundingSphere();
    registerSelectable(boulderInst, 'rampart-cutaway', cutawayStrataMat);
    cutawayGroup.add(boulderInst);

    // Timber ramming formwork guide posts inside the cutaway showing "kỹ thuật bản trúc / đầm nện"
    const formPostGeo = trackGeo(new THREE.CylinderGeometry(0.016, 0.018, 0.84, 6));
    [-0.18, 0.22].forEach((off) => {
      const post = new THREE.Mesh(formPostGeo, timberMat);
      post.position.set(cc.x + out.x * off, 0.48, cc.z + out.y * off);
      post.castShadow = true;
      registerSelectable(post, 'rampart-cutaway', cutawayStrataMat);
      cutawayGroup.add(post);
    });

    // Thin bronze stratigraphic datum frame highlighting the cutaway trench cleanly
    const datumGeo = trackGeo(new THREE.BoxGeometry(1.18, 0.025, 0.025));
    const datumBar = new THREE.Mesh(datumGeo, bronzeAccentMat);
    datumBar.position.set(cc.x, 0.11, cc.z);
    datumBar.rotation.y = -Math.atan2(out.y, out.x);
    registerSelectable(datumBar, 'rampart-cutaway', cutawayStrataMat);
    cutawayGroup.add(datumBar);
  }
  layerGroups.middle.add(cutawayGroup);

  // =========================================================================
  // 3. INNER CITADEL (THÀNH NỘI — rectangular royal enclosure + ALL 18 BASTIONS!)
  // =========================================================================
  const innerHalfW = 1.65;
  const innerHalfD = 1.15;
  const innerBaseY = 0.08;
  const innerWallH = 0.84;
  const innerWallMat = innerEarthMat;

  // Build trapezoidal battered walls for Thành Nội (instead of flat vertical boxes!)
  const addBatteredInnerWall = (
    length: number,
    height: number,
    bottomThick: number,
    topThick: number,
    cx: number,
    cz: number,
    alongZ: boolean,
  ) => {
    const shape = new THREE.Shape();
    shape.moveTo(-bottomThick * 0.5, 0);
    shape.lineTo(bottomThick * 0.5, 0);
    shape.lineTo(topThick * 0.5, height);
    shape.lineTo(-topThick * 0.5, height);
    shape.closePath();

    const geo = trackGeo(
      new THREE.ExtrudeGeometry(shape, {
        depth: length,
        bevelEnabled: false,
        steps: 1,
      }),
    );
    // Normalize vertical V to [0, 1] matching rammedEarthAlbedo (0 = basal stone, 1 = grassy top)
    const posAttr = geo.attributes.position;
    const uvAttr = geo.attributes.uv;
    for (let i = 0; i < posAttr.count; i++) {
      const py = posAttr.getY(i);
      const pz = posAttr.getZ(i);
      uvAttr.setXY(i, pz / Math.max(length, 1), Math.min(1, Math.max(0, py / height)));
    }
    uvAttr.needsUpdate = true;
    geo.translate(0, 0, -length * 0.5);
    if (!alongZ) {
      geo.rotateY(Math.PI / 2);
    }
    const mesh = new THREE.Mesh(geo, innerWallMat);
    mesh.position.set(cx, innerBaseY, cz);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    registerSelectable(mesh, 'inner-citadel', innerWallMat);
    layerGroups.inner.add(mesh);

    // Stone basal revetment plinth hugging the wall foot
    const footGeo = trackGeo(
      new THREE.BoxGeometry(
        alongZ ? bottomThick + 0.05 : length + 0.04,
        0.1,
        alongZ ? length + 0.04 : bottomThick + 0.05,
      ),
    );
    const foot = new THREE.Mesh(footGeo, stoneMat);
    foot.position.set(cx, innerBaseY + 0.05, cz);
    foot.receiveShadow = true;
    registerSelectable(foot, 'inner-citadel', innerWallMat);
    layerGroups.inner.add(foot);
  };

  // North, West, East continuous walls; South wall split cleanly for single main Cửa Nam
  addBatteredInnerWall(innerHalfW * 2 + 0.36, innerWallH, 0.42, 0.24, 0, -innerHalfD, false);
  addBatteredInnerWall(innerHalfD * 2 + 0.36, innerWallH, 0.42, 0.24, -innerHalfW, 0, true);
  addBatteredInnerWall(innerHalfD * 2 + 0.36, innerWallH, 0.42, 0.24, innerHalfW, 0, true);
  addBatteredInnerWall(1.28, innerWallH, 0.42, 0.24, -1.08, innerHalfD, false);
  addBatteredInnerWall(1.28, innerWallH, 0.42, 0.24, 1.08, innerHalfD, false);

  // ALL 18 historically documented projecting defensive bastions ("18 ụ hỏa hồi") — InstancedMesh (4 draw calls total!)
  const bastionSpecs = computeInnerBastionCoords(innerHalfW, innerHalfD);
  const bastionBodyGeo = trackGeo(new THREE.CylinderGeometry(0.16, 0.24, innerWallH * 1.05, 8));
  const bastionStoneCollarGeo = trackGeo(new THREE.CylinderGeometry(0.245, 0.27, 0.11, 8));
  const bastionDeckGeo = trackGeo(new THREE.CylinderGeometry(0.145, 0.155, 0.04, 8));
  const bastionParapetGeo = trackGeo(new THREE.TorusGeometry(0.14, 0.022, 6, 8));
  bastionParapetGeo.rotateX(Math.PI / 2);

  const bCount = bastionSpecs.length;
  const bastionCollars = new THREE.InstancedMesh(bastionStoneCollarGeo, stoneMat, bCount);
  const bastionBodies = new THREE.InstancedMesh(bastionBodyGeo, innerWallMat, bCount);
  const bastionDecks = new THREE.InstancedMesh(bastionDeckGeo, timberMat, bCount);
  const bastionParapets = new THREE.InstancedMesh(bastionParapetGeo, palisadeMat, bCount);
  bastionBodies.castShadow = true;
  bastionBodies.receiveShadow = true;

  const bastDummy = new THREE.Object3D();
  bastionSpecs.forEach((b, idx) => {
    const sm = b.isCorner ? 1.15 : 1.0;

    bastDummy.position.set(b.x, innerBaseY + 0.055, b.z);
    bastDummy.rotation.set(0, 0, 0);
    bastDummy.scale.set(sm, 1, sm);
    bastDummy.updateMatrix();
    bastionCollars.setMatrixAt(idx, bastDummy.matrix);

    bastDummy.position.set(b.x, innerBaseY + innerWallH * 0.525, b.z);
    bastDummy.updateMatrix();
    bastionBodies.setMatrixAt(idx, bastDummy.matrix);

    bastDummy.position.set(b.x, innerBaseY + innerWallH * 1.05 + 0.02, b.z);
    bastDummy.updateMatrix();
    bastionDecks.setMatrixAt(idx, bastDummy.matrix);

    bastDummy.position.set(b.x, innerBaseY + innerWallH * 1.05 + 0.065, b.z);
    bastDummy.updateMatrix();
    bastionParapets.setMatrixAt(idx, bastDummy.matrix);
  });
  [bastionCollars, bastionBodies, bastionDecks, bastionParapets].forEach((im) => {
    im.instanceMatrix.needsUpdate = true;
    im.computeBoundingSphere();
    registerSelectable(im, 'inner-citadel', innerWallMat);
    layerGroups.inner.add(im);
  });

  // Main Southern Ceremonial 3-Bay Tam Quan Gate into Thành Nội + stone approach bridge over Inner Moat
  const innerSouthGate = buildDetailedGatehouse(
    timberMat,
    brickMat,
    stoneMat,
    roofMat,
    bronzeAccentMat,
    trackGeo,
    0.92,
    true,
  );
  innerSouthGate.position.set(0, innerBaseY, innerHalfD + 0.04);
  innerSouthGate.traverse((child) => {
    if ((child as THREE.Mesh).isMesh) {
      child.userData.structureId = 'inner-citadel';
      interactables.push(child);
    }
  });
  layerGroups.inner.add(innerSouthGate);

  // Ceremonial timber-stone bridge crossing the Inner Moat into Cửa Nam
  const innerSouthBridge = buildMoatTimberBridge(timberMat, stoneMat, trackGeo, 0.72, 0.42, 0.16);
  innerSouthBridge.position.set(0, 0, 1.66);
  layerGroups.inner.add(innerSouthBridge);

  // Inner stone ceremonial courtyard paving & axial procession walkway
  const innerCourtGeo = trackGeo(new THREE.PlaneGeometry(innerHalfW * 1.84, innerHalfD * 1.78));
  innerCourtGeo.rotateX(-Math.PI / 2);
  const innerCourt = new THREE.Mesh(innerCourtGeo, stoneMat);
  innerCourt.position.set(0, innerBaseY + 0.025, 0);
  innerCourt.receiveShadow = true;
  layerGroups.inner.add(innerCourt);

  // =========================================================================
  // 4. HYDRAULIC MOATS, ĐẦM CẢ NAVAL LAGOON, PIERS, WAR CANOES & HOÀNG GIANG
  // =========================================================================
  const outerMoatPts = generateOrganicRampartPoints(6.82, 5.42, 84, 0.072, 0.4);
  const outerMoatGeo = trackGeo(buildMoatRibbonGeometry(outerMoatPts, 0.48, 0.045));
  const outerMoatMesh = new THREE.Mesh(outerMoatGeo, waterMat);
  registerSelectable(outerMoatMesh, 'water-moats', waterMat);
  layerGroups.waterways.add(outerMoatMesh);

  const middleMoatPts = generateOrganicRampartPoints(4.56, 3.72, 72, 0.08, 1.8);
  const middleMoatGeo = trackGeo(buildMoatRibbonGeometry(middleMoatPts, 0.36, 0.078));
  const middleMoatMesh = new THREE.Mesh(middleMoatGeo, waterMat);
  registerSelectable(middleMoatMesh, 'water-moats', waterMat);
  layerGroups.waterways.add(middleMoatMesh);

  // Inner moat surrounding Thành Nội
  const innerMoatPts: Array<[number, number]> = [];
  const ix = 2.18;
  const iz = 1.66;
  for (let s = 0; s < 8; s++) innerMoatPts.push([-ix + (s / 8) * (ix * 2), -iz]);
  for (let s = 0; s < 8; s++) innerMoatPts.push([ix, -iz + (s / 8) * (iz * 2)]);
  for (let s = 0; s < 8; s++) innerMoatPts.push([ix - (s / 8) * (ix * 2), iz]);
  for (let s = 0; s < 8; s++) innerMoatPts.push([-ix, iz - (s / 8) * (iz * 2)]);
  const innerMoatGeo = trackGeo(buildMoatRibbonGeometry(innerMoatPts, 0.25, 0.088));
  const innerMoatMesh = new THREE.Mesh(innerMoatGeo, waterMat);
  registerSelectable(innerMoatMesh, 'water-moats', waterMat);
  layerGroups.waterways.add(innerMoatMesh);

  // Đầm Cả (Sheltered Naval Lagoon between Middle & Outer Southern Rings)
  const damCaGeo = trackGeo(new THREE.CircleGeometry(1.18, 36));
  damCaGeo.rotateX(-Math.PI / 2);
  const damCaMesh = new THREE.Mesh(damCaGeo, waterMat);
  damCaMesh.scale.set(1.55, 1, 0.72);
  damCaMesh.position.set(0.25, 0.082, 4.35);
  registerSelectable(damCaMesh, 'water-moats', waterMat);
  layerGroups.waterways.add(damCaMesh);

  // Timber naval mooring piers jutting into Đầm Cả Lagoon ("bến thuyền quân cảng")
  [
    [-0.95, 3.82, 0.2],
    [1.32, 3.92, -0.35],
  ].forEach(([px, pz, rot]) => {
    const pier = buildMoatTimberBridge(timberMat, stoneMat, trackGeo, 0.56, 0.18, 0.14);
    pier.position.set(px, 0, pz);
    pier.rotation.y = rot;
    layerGroups.waterways.add(pier);
  });

  // 4 Đông Sơn / Âu Lạc long war canoes stationed in Đầm Cả & feeder channel
  const canoePlacements: Array<[number, number, number, number]> = [
    [-0.55, 4.22, 0.3, 0.92],
    [0.88, 4.42, -0.45, 0.95],
    [0.18, 5.75, Math.PI / 2, 0.88],
    [-2.4, 7.02, 0.14, 1.05],
  ];
  canoePlacements.forEach(([cx, cz, rot, sc]) => {
    const canoe = buildDongSonWarCanoe(timberMat, bronzeAccentMat, roofMat, trackGeo, sc);
    canoe.position.set(cx, 0.085, cz);
    canoe.rotation.y = rot;
    canoe.traverse((child) => {
      if ((child as THREE.Mesh).isMesh) {
        child.userData.structureId = 'water-moats';
        interactables.push(child);
      }
    });
    layerGroups.waterways.add(canoe);
  });

  // Sông Hoàng Giang meandering river along southern perimeter
  const riverCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-14, 0.045, 8.2),
    new THREE.Vector3(-7, 0.045, 7.1),
    new THREE.Vector3(0.3, 0.045, 6.75),
    new THREE.Vector3(7.5, 0.045, 7.3),
    new THREE.Vector3(14, 0.045, 6.4),
  ]);
  const riverPts2D = riverCurve.getPoints(52).map((v) => [v.x, v.z] as [number, number]);
  const rPos: number[] = [];
  const rUvs: number[] = [];
  const rIdx: number[] = [];
  for (let i = 0; i < riverPts2D.length; i++) {
    const p = riverPts2D[i];
    const next = riverPts2D[Math.min(i + 1, riverPts2D.length - 1)];
    const prev = riverPts2D[Math.max(i - 1, 0)];
    const dx = next[0] - prev[0];
    const dz = next[1] - prev[1];
    const len = Math.hypot(dx, dz) || 1;
    const nx = -dz / len;
    const nz = dx / len;
    rPos.push(p[0] + nx * 0.74, 0.044, p[1] + nz * 0.74);
    rPos.push(p[0] - nx * 0.74, 0.044, p[1] - nz * 0.74);
    rUvs.push((i / riverPts2D.length) * 10, 0, (i / riverPts2D.length) * 10, 1);
    if (i < riverPts2D.length - 1) {
      const a = i * 2;
      rIdx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2);
    }
  }
  const riverGeo = trackGeo(new THREE.BufferGeometry());
  riverGeo.setAttribute('position', new THREE.Float32BufferAttribute(rPos, 3));
  riverGeo.setAttribute('uv', new THREE.Float32BufferAttribute(rUvs, 2));
  riverGeo.setIndex(rIdx);
  riverGeo.computeVertexNormals();
  const riverMesh = new THREE.Mesh(riverGeo, waterMat);
  registerSelectable(riverMesh, 'water-moats', waterMat);
  layerGroups.waterways.add(riverMesh);

  // Connecting hydraulic feeder canal (Hoàng Giang -> Thủy Môn -> Đầm Cả -> Middle Moat -> Inner Moat)
  const canalGeo = trackGeo(new THREE.PlaneGeometry(0.5, 5.45));
  canalGeo.rotateX(-Math.PI / 2);
  const canalMesh = new THREE.Mesh(canalGeo, waterMat);
  canalMesh.position.set(0.18, 0.084, 4.18);
  registerSelectable(canalMesh, 'water-moats', waterMat);
  layerGroups.waterways.add(canalMesh);

  // =========================================================================
  // 4B. SOUTH WATERGATE BASTION (CỬA THỦY MÔN — fortified sluice/portcullis)
  // =========================================================================
  const watergateMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0x8f4d36,
      roughness: 0.72,
      metalness: 0.06,
    }),
  );
  const watergateGroup = new THREE.Group();
  watergateGroup.position.set(0.18, 0.04, 4.92);

  // Stone-revetted channel side walls constricting the waterway
  const channelWallGeo = trackGeo(new THREE.BoxGeometry(0.24, 0.24, 1.05));
  [-0.44, 0.44].forEach((sx) => {
    const cw = new THREE.Mesh(channelWallGeo, stoneMat);
    cw.position.set(sx, 0.12, 0);
    cw.receiveShadow = true;
    watergateGroup.add(cw);
  });

  // Twin battered watch-piers flanking the naval passage
  const wgTowerGeo = trackGeo(new THREE.CylinderGeometry(0.2, 0.28, 0.62, 4));
  wgTowerGeo.rotateY(Math.PI / 4);
  [-0.5, 0.5].forEach((tx) => {
    const tower = new THREE.Mesh(wgTowerGeo, watergateMat);
    tower.position.set(tx, 0.34, 0);
    tower.castShadow = true;
    watergateGroup.add(tower);
  });

  // Overhead timber watch-bridge + vertical sluice/portcullis drop-gate bars ("cổng chặn thủy lộ")
  const wgDeckGeo = trackGeo(new THREE.BoxGeometry(1.32, 0.09, 0.38));
  const wgDeck = new THREE.Mesh(wgDeckGeo, timberMat);
  wgDeck.position.set(0, 0.62, 0);
  wgDeck.castShadow = true;
  watergateGroup.add(wgDeck);

  // Portcullis / sluice timber vertical bars suspended half-raised above water
  const barGeo = trackGeo(new THREE.CylinderGeometry(0.014, 0.014, 0.38, 5));
  for (let b = -3; b <= 3; b++) {
    const bar = new THREE.Mesh(barGeo, timberMat);
    bar.position.set(b * 0.085, 0.4, 0.12);
    watergateGroup.add(bar);
  }
  const crossBarGeo = trackGeo(new THREE.BoxGeometry(0.62, 0.035, 0.035));
  const crossBar = new THREE.Mesh(crossBarGeo, bronzeAccentMat);
  crossBar.position.set(0, 0.26, 0.12);
  watergateGroup.add(crossBar);

  // Curved Vietnamese roof spanning the watergate gallery
  const wgRoofGeo = trackGeo(buildCurvedVietnameseRoof(0.84, 0.32, 0.56, 0.24, 0.04));
  const wgRoof = new THREE.Mesh(wgRoofGeo, roofMat);
  wgRoof.position.set(0, 0.66, 0);
  wgRoof.castShadow = true;
  watergateGroup.add(wgRoof);

  const wgRidgeGeo = trackGeo(new THREE.BoxGeometry(0.66, 0.035, 0.035));
  const wgRidge = new THREE.Mesh(wgRidgeGeo, bronzeAccentMat);
  wgRidge.position.set(0, 0.91, 0);
  watergateGroup.add(wgRidge);

  watergateGroup.traverse((child) => {
    if ((child as THREE.Mesh).isMesh) {
      registerSelectable(child, 'south-watergate', watergateMat);
    }
  });
  layerGroups.waterways.add(watergateGroup);

  // =========================================================================
  // 5. ARCHITECTURAL LANDMARKS (Composite Multi-Part Museum Models)
  // =========================================================================

  // 5A. Royal Palace / Đền Thượng Platform (Stylized Illustrative Timber-Colonnade Complex)
  const palaceMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0xffffff,
      map: textures.terracottaRoofAlbedo,
      bumpMap: textures.terracottaRoofBump,
      bumpScale: 0.05,
      roughness: 0.54,
      metalness: 0.06,
      side: THREE.DoubleSide,
    }),
  );
  const palaceGroup = new THREE.Group();
  palaceGroup.position.set(0, innerBaseY + 0.025, -0.22);

  // Two-tier rammed-earth & dressed laterite stone foundation terrace
  const lowerPlinthGeo = trackGeo(new THREE.BoxGeometry(1.66, 0.12, 1.06));
  const lowerPlinth = new THREE.Mesh(lowerPlinthGeo, stoneMat);
  lowerPlinth.position.set(0, 0.06, 0);
  lowerPlinth.castShadow = true;
  lowerPlinth.receiveShadow = true;
  palaceGroup.add(lowerPlinth);

  const upperPlinthGeo = trackGeo(new THREE.BoxGeometry(1.42, 0.1, 0.82));
  const upperPlinth = new THREE.Mesh(upperPlinthGeo, stoneMat);
  upperPlinth.position.set(0, 0.17, -0.02);
  upperPlinth.castShadow = true;
  upperPlinth.receiveShadow = true;
  palaceGroup.add(upperPlinth);

  // Axial ceremonial stone staircase with carved flanking balustrades (matching real Đền Thượng!)
  const stairGeo = trackGeo(new THREE.BoxGeometry(0.36, 0.18, 0.34));
  const stair = new THREE.Mesh(stairGeo, stoneMat);
  stair.position.set(0, 0.09, 0.54);
  palaceGroup.add(stair);
  const balGeo = trackGeo(new THREE.BoxGeometry(0.05, 0.22, 0.36));
  [-0.2, 0.2].forEach((bx) => {
    const bal = new THREE.Mesh(balGeo, stoneMat);
    bal.position.set(bx, 0.12, 0.54);
    palaceGroup.add(bal);
  });

  // Open ironwood timber colonnade (12 cylindrical columns on stone column bases — chân tảng đá!)
  const colGeo = trackGeo(new THREE.CylinderGeometry(0.028, 0.032, 0.34, 8));
  const colBaseGeo = trackGeo(new THREE.CylinderGeometry(0.044, 0.052, 0.035, 8));
  const colXs = [-0.54, -0.32, -0.11, 0.11, 0.32, 0.54];
  const colZs = [-0.26, 0.22];
  colXs.forEach((cx) => {
    colZs.forEach((cz) => {
      const base = new THREE.Mesh(colBaseGeo, stoneMat);
      base.position.set(cx, 0.235, cz);
      palaceGroup.add(base);

      const col = new THREE.Mesh(colGeo, timberMat);
      col.position.set(cx, 0.4, cz);
      col.castShadow = true;
      palaceGroup.add(col);
    });
  });

  // Recessed interior wooden sanctuary core behind colonnade
  const coreGeo = trackGeo(new THREE.BoxGeometry(0.96, 0.3, 0.34));
  const core = new THREE.Mesh(coreGeo, brickMat);
  core.position.set(0, 0.37, -0.04);
  palaceGroup.add(core);

  // Two-tier sweeping curved Vietnamese tiled roof (ngói ống Cổ Loa)
  const lowerPalaceRoofGeo = trackGeo(buildCurvedVietnameseRoof(0.84, 0.48, 0.52, 0.24, 0.055));
  const lowerPalaceRoof = new THREE.Mesh(lowerPalaceRoofGeo, palaceMat);
  lowerPalaceRoof.position.set(0, 0.55, -0.02);
  lowerPalaceRoof.castShadow = true;
  palaceGroup.add(lowerPalaceRoof);

  // Clerestory timber lantern tier between lower and upper roof
  const lanternGeo = trackGeo(new THREE.BoxGeometry(0.82, 0.12, 0.34));
  const lantern = new THREE.Mesh(lanternGeo, timberMat);
  lantern.position.set(0, 0.74, -0.02);
  palaceGroup.add(lantern);

  const upperPalaceRoofGeo = trackGeo(buildCurvedVietnameseRoof(0.62, 0.34, 0.38, 0.21, 0.05));
  const upperPalaceRoof = new THREE.Mesh(upperPalaceRoofGeo, palaceMat);
  upperPalaceRoof.position.set(0, 0.79, -0.02);
  upperPalaceRoof.castShadow = true;
  palaceGroup.add(upperPalaceRoof);

  // Cast bronze ridge crest & twin finials
  const ridgeGeo = trackGeo(new THREE.BoxGeometry(0.46, 0.04, 0.04));
  const ridge = new THREE.Mesh(ridgeGeo, bronzeAccentMat);
  ridge.position.set(0, 1.01, -0.02);
  palaceGroup.add(ridge);

  // Symmetrical Tả Vu & Hữu Vu ceremonial side wings + curved roofs
  const wingBaseGeo = trackGeo(new THREE.BoxGeometry(0.28, 0.08, 0.74));
  const wingBodyGeo = trackGeo(new THREE.BoxGeometry(0.22, 0.2, 0.66));
  const wingRoofGeo = trackGeo(buildCurvedVietnameseRoof(0.2, 0.44, 0.06, 0.14, 0.025));

  [-0.92, 0.92].forEach((wx) => {
    const wbPlinth = new THREE.Mesh(wingBaseGeo, stoneMat);
    wbPlinth.position.set(wx, 0.04, 0.44);
    palaceGroup.add(wbPlinth);

    const wb = new THREE.Mesh(wingBodyGeo, timberMat);
    wb.position.set(wx, 0.18, 0.44);
    wb.castShadow = true;
    palaceGroup.add(wb);

    const wr = new THREE.Mesh(wingRoofGeo, palaceMat);
    wr.position.set(wx, 0.28, 0.44);
    wr.castShadow = true;
    palaceGroup.add(wr);
  });

  // Twin flanking lotus ponds along ceremonial axis (directly matching the aerial site photos!)
  const miniPondGeo = trackGeo(new THREE.CircleGeometry(0.18, 18));
  miniPondGeo.rotateX(-Math.PI / 2);
  const miniCurbGeo = trackGeo(new THREE.TorusGeometry(0.18, 0.022, 6, 18));
  miniCurbGeo.rotateX(Math.PI / 2);
  [-0.5, 0.5].forEach((px) => {
    const mp = new THREE.Mesh(miniPondGeo, waterMat);
    mp.position.set(px, 0.022, 0.88);
    palaceGroup.add(mp);

    const mc = new THREE.Mesh(miniCurbGeo, stoneMat);
    mc.position.set(px, 0.028, 0.88);
    palaceGroup.add(mc);
  });

  palaceGroup.traverse((child) => {
    if ((child as THREE.Mesh).isMesh) {
      registerSelectable(child, 'palace-platform', palaceMat);
    }
  });
  layerGroups.landmarks.add(palaceGroup);

  // 5B. Giếng Ngọc (Pearl Well — circular stone curb ring inside crescent pond)
  const wellStoneMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0xd4cab8,
      roughness: 0.72,
      metalness: 0.06,
    }),
  );
  const wellGroup = new THREE.Group();
  wellGroup.position.set(-0.92, 0.065, 2.42);

  // Stone embankment border around crescent pond
  const pondBorderGeo = trackGeo(new THREE.TorusGeometry(0.64, 0.045, 8, 32));
  pondBorderGeo.rotateX(Math.PI / 2);
  const pondBorder = new THREE.Mesh(pondBorderGeo, stoneMat);
  pondBorder.position.y = 0.04;
  wellGroup.add(pondBorder);

  const pondGeo = trackGeo(new THREE.CircleGeometry(0.62, 32));
  pondGeo.rotateX(-Math.PI / 2);
  const pondMesh = new THREE.Mesh(pondGeo, waterMat);
  pondMesh.position.y = 0.032;
  wellGroup.add(pondMesh);

  // Iconic double-stepped circular stone Pearl Well curb ring
  const wellRingOuterGeo = trackGeo(new THREE.TorusGeometry(0.27, 0.048, 10, 28));
  wellRingOuterGeo.rotateX(Math.PI / 2);
  const wellRingOuter = new THREE.Mesh(wellRingOuterGeo, wellStoneMat);
  wellRingOuter.position.set(0.04, 0.065, 0);
  wellRingOuter.castShadow = true;
  wellGroup.add(wellRingOuter);

  const wellCopingGeo = trackGeo(new THREE.TorusGeometry(0.27, 0.026, 8, 28));
  wellCopingGeo.rotateX(Math.PI / 2);
  const wellCoping = new THREE.Mesh(wellCopingGeo, stoneMat);
  wellCoping.position.set(0.04, 0.105, 0);
  wellGroup.add(wellCoping);

  // Stone bank viewing steps on north shore facing Đền Thượng
  const wellStepGeo = trackGeo(new THREE.BoxGeometry(0.32, 0.05, 0.18));
  const wellStep = new THREE.Mesh(wellStepGeo, stoneMat);
  wellStep.position.set(0, 0.045, -0.62);
  wellGroup.add(wellStep);

  wellGroup.traverse((child) => {
    if ((child as THREE.Mesh).isMesh) {
      registerSelectable(child, 'pearl-well', wellStoneMat);
    }
  });
  layerGroups.landmarks.add(wellGroup);

  // 5C. Cầu Vực Bronze Foundry & Arrowhead Arsenal (Southeast zone)
  const foundryMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0xc29044,
      roughness: 0.32,
      metalness: 0.78,
    }),
  );
  const emberMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0xd65b28,
      emissive: 0x9c3210,
      emissiveIntensity: 0.9,
      roughness: 0.5,
    }),
  );
  const foundryGroup = new THREE.Group();
  foundryGroup.position.set(3.45, 0.04, 2.62);

  // Compacted workshop clay-stone pad
  const foundryPadGeo = trackGeo(new THREE.CylinderGeometry(0.76, 0.84, 0.07, 18));
  const foundryPad = new THREE.Mesh(foundryPadGeo, stoneMat);
  foundryPad.position.y = 0.035;
  foundryPad.receiveShadow = true;
  foundryGroup.add(foundryPad);

  // Open timber foundry shed roof sheltering mold-casting benches
  const shedPostGeo = trackGeo(new THREE.CylinderGeometry(0.022, 0.026, 0.32, 6));
  [
    [-0.42, -0.24],
    [0.08, -0.24],
    [-0.42, 0.18],
    [0.08, 0.18],
  ].forEach(([sx, sz]) => {
    const sp = new THREE.Mesh(shedPostGeo, timberMat);
    sp.position.set(sx, 0.22, sz);
    sp.castShadow = true;
    foundryGroup.add(sp);
  });
  const shedRoofGeo = trackGeo(buildCurvedVietnameseRoof(0.36, 0.3, 0.22, 0.15, 0.02));
  const shedRoof = new THREE.Mesh(shedRoofGeo, roofMat);
  shedRoof.position.set(-0.17, 0.38, -0.03);
  shedRoof.castShadow = true;
  foundryGroup.add(shedRoof);

  // 3 Clay shaft bronze-smelting furnaces with glowing tuyere vents
  const kilnBodyGeo = trackGeo(new THREE.CylinderGeometry(0.09, 0.18, 0.34, 12));
  const kilnRimGeo = trackGeo(new THREE.TorusGeometry(0.09, 0.022, 6, 12));
  kilnRimGeo.rotateX(Math.PI / 2);
  const ventGeo = trackGeo(new THREE.BoxGeometry(0.06, 0.06, 0.08));
  [
    [0.34, -0.18],
    [0.44, 0.16],
    [0.14, 0.36],
  ].forEach(([kx, kz]) => {
    const kiln = new THREE.Mesh(kilnBodyGeo, brickMat);
    kiln.position.set(kx, 0.23, kz);
    kiln.castShadow = true;
    foundryGroup.add(kiln);

    const rim = new THREE.Mesh(kilnRimGeo, emberMat);
    rim.position.set(kx, 0.4, kz);
    foundryGroup.add(rim);

    const vent = new THREE.Mesh(ventGeo, emberMat);
    vent.position.set(kx - 0.12, 0.14, kz);
    foundryGroup.add(vent);
  });

  // Stacked sandstone 3-piece molds & gleaming tri-winged bronze arrowhead display prism
  const moldGeo = trackGeo(new THREE.BoxGeometry(0.14, 0.08, 0.1));
  const moldStack = new THREE.Mesh(moldGeo, wellStoneMat);
  moldStack.position.set(-0.18, 0.11, -0.02);
  foundryGroup.add(moldStack);

  const boltMarkerGeo = trackGeo(new THREE.ConeGeometry(0.09, 0.36, 3));
  const boltMarker = new THREE.Mesh(boltMarkerGeo, foundryMat);
  boltMarker.position.set(-0.18, 0.28, 0.26);
  boltMarker.castShadow = true;
  foundryGroup.add(boltMarker);

  foundryGroup.traverse((child) => {
    if ((child as THREE.Mesh).isMesh) {
      registerSelectable(child, 'cau-vuc-foundry', foundryMat);
    }
  });
  layerGroups.landmarks.add(foundryGroup);

  // =========================================================================
  // 6. ENGINEERING & TACTICAL OVERLAY LAYER ("Kỹ xảo & Chiến thuật")
  //    Visualizes interlocking crossfire from the 18 bastions, staggered gate
  //    deflection, and hydraulic gravity-flow circulation!
  // =========================================================================
  const crossfireMat = trackMat(
    new THREE.MeshBasicMaterial({
      color: 0xd4a55b,
      transparent: true,
      opacity: 0.38,
      side: THREE.DoubleSide,
      depthWrite: false,
    }),
  );

  // Interlocking flanking crossbow fire fans (single InstancedMesh!)
  const arcGeo = trackGeo(new THREE.RingGeometry(0.28, 0.88, 18, 1, -Math.PI * 0.28, Math.PI * 0.56));
  arcGeo.rotateX(-Math.PI / 2);
  const fanBastions = bastionSpecs.filter((b, idx) => idx % 2 === 0 || b.isCorner);
  const fanInst = new THREE.InstancedMesh(arcGeo, crossfireMat, fanBastions.length);
  const fDummy = new THREE.Object3D();
  fanBastions.forEach((b, idx) => {
    fDummy.position.set(b.x, innerBaseY + innerWallH + 0.06, b.z);
    fDummy.rotation.set(0, -Math.atan2(b.outZ, b.outX), 0);
    fDummy.scale.set(1, 1, 1);
    fDummy.updateMatrix();
    fanInst.setMatrixAt(idx, fDummy.matrix);
  });
  fanInst.instanceMatrix.needsUpdate = true;
  fanInst.computeBoundingSphere();
  layerGroups.engineering.add(fanInst);

  // Hydraulic gravity-flow directional chevrons (single InstancedMesh!)
  const flowArrowMat = trackMat(
    new THREE.MeshBasicMaterial({
      color: 0x76d1e0,
      transparent: true,
      opacity: 0.88,
      side: THREE.DoubleSide,
      depthWrite: false,
    }),
  );
  const chevronShape = new THREE.Shape();
  chevronShape.moveTo(0, 0.14);
  chevronShape.lineTo(0.11, -0.08);
  chevronShape.lineTo(0, -0.02);
  chevronShape.lineTo(-0.11, -0.08);
  chevronShape.closePath();
  const chevronGeo = trackGeo(new THREE.ShapeGeometry(chevronShape));
  chevronGeo.rotateX(-Math.PI / 2);

  const flowMarkers: Array<[number, number, number, number]> = [
    [-4.2, 0.1, 6.98, Math.PI * 0.55],
    [-1.4, 0.1, 6.76, Math.PI * 0.48],
    [0.18, 0.12, 6.1, 0],
    [0.18, 0.12, 4.92, 0],
    [0.18, 0.12, 3.65, 0],
    [0.18, 0.12, 2.35, 0],
    [-4.4, 0.12, 2.4, -Math.PI * 0.25],
    [4.4, 0.12, 2.1, Math.PI * 0.25],
    [-6.6, 0.1, 1.8, -Math.PI * 0.15],
    [6.6, 0.1, 1.4, Math.PI * 0.15],
  ];
  const flowInst = new THREE.InstancedMesh(chevronGeo, flowArrowMat, flowMarkers.length);
  flowMarkers.forEach(([fx, fy, fz, rotY], idx) => {
    fDummy.position.set(fx, fy, fz);
    fDummy.rotation.set(0, rotY, 0);
    fDummy.scale.set(1, 1, 1);
    fDummy.updateMatrix();
    flowInst.setMatrixAt(idx, fDummy.matrix);
  });
  flowInst.instanceMatrix.needsUpdate = true;
  flowInst.computeBoundingSphere();
  layerGroups.engineering.add(flowInst);

  // Staggered-gate deflection route curve showing how attackers must turn sharply under crossfire
  const deflectionCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-7.6, 0.24, -2.5),
    new THREE.Vector3(-5.8, 0.24, -1.9), // Outer West Gate
    new THREE.Vector3(-5.0, 0.24, -2.8), // Forced detour around earthen baffle!
    new THREE.Vector3(-4.1, 0.24, -1.95), // Misaligned Middle Gate
    new THREE.Vector3(-2.6, 0.24, 1.2),
    new THREE.Vector3(0.0, 0.24, 2.0), // Only Inner South Gate!
  ]);
  const deflectGeo = trackGeo(new THREE.TubeGeometry(deflectionCurve, 44, 0.032, 6, false));
  const deflectMat = trackMat(
    new THREE.MeshBasicMaterial({
      color: 0xc9523b,
      transparent: true,
      opacity: 0.78,
    }),
  );
  const deflectTube = new THREE.Mesh(deflectGeo, deflectMat);
  layerGroups.engineering.add(deflectTube);

  // =========================================================================
  // 7. INSTANCED MULTI-CLUSTER ANCIENT BANYAN & DELTA TREES
  // =========================================================================
  const trunkGeo = trackGeo(new THREE.CylinderGeometry(0.032, 0.056, 0.25, 6));
  trunkGeo.translate(0, 0.125, 0);
  const canopyMainGeo = trackGeo(new THREE.DodecahedronGeometry(0.21, 1));
  canopyMainGeo.translate(0, 0.34, 0);
  const canopyTopGeo = trackGeo(new THREE.DodecahedronGeometry(0.14, 1));
  canopyTopGeo.translate(0.07, 0.44, -0.04);

  const trunkMat = trackMat(
    new THREE.MeshStandardMaterial({ color: 0x563d2b, roughness: 0.9, metalness: 0 }),
  );
  const canopyMat = trackMat(
    new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.85, metalness: 0.02 }),
  );

  const treeCoords: Array<[number, number, number]> = [];
  for (let i = 0; i < 185; i++) {
    const a = (i * 2.399963) % (Math.PI * 2);
    const ringBand = i % 3;
    const dist =
      ringBand === 0
        ? 2.65 + ((i * 17) % 10) * 0.065
        : ringBand === 1
          ? 5.08 + ((i * 13) % 10) * 0.055
          : 7.95 + ((i * 29) % 16) * 0.32;

    const tx = Math.cos(a) * dist * 1.18;
    const tz = Math.sin(a) * dist * 0.92;

    // Keep waterways, South Watergate, Đầm Cả, Giếng Ngọc, Cầu Vực, and Western Cutaway completely clear!
    if (Math.abs(tx) < 1.95 && tz > 1.75 && tz < 8.4) continue;
    if (tz > 5.75 && tz < 8.3) continue;
    if (Math.hypot(tx - 3.45, tz - 2.62) < 1.1) continue;
    if (Math.hypot(tx + 3.85, tz - 0.55) < 1.4) continue;

    const scale = 0.76 + ((i * 31) % 36) * 0.012;
    treeCoords.push([tx, tz, scale]);
  }

  const trunks = new THREE.InstancedMesh(trunkGeo, trunkMat, treeCoords.length);
  const canopiesMain = new THREE.InstancedMesh(canopyMainGeo, canopyMat, treeCoords.length);
  const canopiesTop = new THREE.InstancedMesh(canopyTopGeo, canopyMat, treeCoords.length);
  canopiesMain.castShadow = true;
  canopiesMain.receiveShadow = true;
  canopiesTop.castShadow = true;

  const dummy = new THREE.Object3D();
  const baseGreen = new THREE.Color();
  const paletteHex = [0x4c6b41, 0x5a7948, 0x3e5c37, 0x678350, 0x45633c];

  treeCoords.forEach(([tx, tz, s], idx) => {
    const groundY = Math.hypot(tx / 1.15, tz) < 4.4 ? 0.06 : 0.01;
    dummy.position.set(tx, groundY, tz);
    dummy.rotation.set(0, idx * 1.1, 0);
    dummy.scale.set(s, s * (0.88 + (idx % 3) * 0.1), s);
    dummy.updateMatrix();
    trunks.setMatrixAt(idx, dummy.matrix);
    canopiesMain.setMatrixAt(idx, dummy.matrix);
    canopiesTop.setMatrixAt(idx, dummy.matrix);

    baseGreen.setHex(paletteHex[idx % paletteHex.length]);
    canopiesMain.setColorAt(idx, baseGreen);
    baseGreen.offsetHSL(0.01, 0.02, 0.04);
    canopiesTop.setColorAt(idx, baseGreen);
  });
  trunks.instanceMatrix.needsUpdate = true;
  canopiesMain.instanceMatrix.needsUpdate = true;
  canopiesTop.instanceMatrix.needsUpdate = true;
  if (canopiesMain.instanceColor) canopiesMain.instanceColor.needsUpdate = true;
  if (canopiesTop.instanceColor) canopiesTop.instanceColor.needsUpdate = true;
  trunks.computeBoundingSphere();
  canopiesMain.computeBoundingSphere();
  canopiesTop.computeBoundingSphere();

  layerGroups.landmarks.add(trunks);
  layerGroups.landmarks.add(canopiesMain);
  layerGroups.landmarks.add(canopiesTop);

  // Subtle bronze selection ring indicator
  const beaconGroup = new THREE.Group();
  const beaconRingGeo = trackGeo(new THREE.RingGeometry(0.45, 0.56, 36));
  beaconRingGeo.rotateX(-Math.PI / 2);
  const beaconRingMat = trackMat(
    new THREE.MeshBasicMaterial({
      color: 0xd4a55b,
      transparent: true,
      opacity: 0.85,
      side: THREE.DoubleSide,
      depthWrite: false,
    }),
  );
  const beaconMesh = new THREE.Mesh(beaconRingGeo, beaconRingMat);
  beaconGroup.add(beaconMesh);
  beaconGroup.visible = false;
  root.add(beaconGroup);

  return {
    root,
    layerGroups,
    interactables,
    highlightMaterials,
    waterTexture: textures.waterAlbedo,
    beaconGroup,
    dispose: () => {
      geometries.forEach((g) => g.dispose());
      materials.forEach((m) => m.dispose());
    },
  };
}
