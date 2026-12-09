import * as THREE from 'three';
import { computeArrowFanAngles, CROSSBOW_RANGE_CONFIG } from '../utils/exhibitionLogic';
import type { CrossbowTextureSet } from './crossbowTextures';

export interface ArrowRigEntry {
  mesh: THREE.Group;
  trailMesh: THREE.Mesh;
  basePos: THREE.Vector3;
  fanAngle: number;
}

export interface NoLienChauRig {
  root: THREE.Group;
  aimPivot: THREE.Group;
  recoilGroup: THREE.Group;
  flightGroup: THREE.Group;
  stockGroup: THREE.Group;
  bowGroup: THREE.Group;
  arrowsGroup: THREE.Group;
  triggerGroup: THREE.Group;
  standGroup: THREE.Group;
  targetGroup: THREE.Group;
  targetBoardPivot: THREE.Group;
  triggerLever: THREE.Object3D;
  triggerInteractiveMeshes: THREE.Object3D[];
  leftLimbPivot: THREE.Group;
  rightLimbPivot: THREE.Group;
  arrowEntries: ArrowRigEntry[];
  baseLocalPositions: {
    stockY: number;
    bowZ: number;
    arrowsY: number;
    triggerY: number;
  };
  updateBowstring: (stringMidZ: number, bowFlex: number) => void;
  dispose: () => void;
}

/**
 * Builds a tapered curved cylinder along a 3D curve for authentic laminated bamboo bow limbs.
 */
function buildTaperedLimbGeometry(
  curve: THREE.CatmullRomCurve3,
  tubularSegments: number,
  radialSegments: number,
  radiusStart: number,
  radiusEnd: number,
): THREE.BufferGeometry {
  const frames = curve.computeFrenetFrames(tubularSegments, false);
  const positions: number[] = [];
  const normals: number[] = [];
  const uvs: number[] = [];
  const indices: number[] = [];

  const P = new THREE.Vector3();
  const N = new THREE.Vector3();
  const vertex = new THREE.Vector3();

  for (let i = 0; i <= tubularSegments; i++) {
    const u = i / tubularSegments;
    curve.getPointAt(u, P);
    // Smooth taper: slight belly thickening then sleek taper toward tips
    const r = radiusStart + (radiusEnd - radiusStart) * Math.pow(u, 0.85);
    const normal = frames.normals[i];
    const binormal = frames.binormals[i];

    for (let j = 0; j <= radialSegments; j++) {
      const v = (j / radialSegments) * Math.PI * 2;
      const sin = Math.sin(v);
      const cos = -Math.cos(v);

      N.x = cos * normal.x + sin * binormal.x;
      N.y = cos * normal.y + sin * binormal.y;
      N.z = cos * normal.z + sin * binormal.z;
      N.normalize();

      vertex.x = P.x + r * N.x;
      vertex.y = P.y + r * N.y;
      vertex.z = P.z + r * N.z;

      positions.push(vertex.x, vertex.y, vertex.z);
      normals.push(N.x, N.y, N.z);
      uvs.push(u, j / radialSegments);
    }
  }

  for (let j = 1; j <= tubularSegments; j++) {
    for (let i = 1; i <= radialSegments; i++) {
      const a = (radialSegments + 1) * (j - 1) + (i - 1);
      const b = (radialSegments + 1) * j + (i - 1);
      const c = (radialSegments + 1) * j + i;
      const d = (radialSegments + 1) * (j - 1) + i;
      indices.push(a, b, d);
      indices.push(b, c, d);
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('normal', new THREE.Float32BufferAttribute(normals, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  return geo;
}

/**
 * Constructs the complete composite No Lien Chau crossbow matching the museum photograph:
 * - Flared lacquered hardwood stock with folk-painted geometric side panels & recessed arrow grooves
 * - Transverse pale-bamboo composite bow prod with painted crimson/gold/black stripes, hemp cord bindings, and rear reinforcement strut
 * - Dynamic braided bowstring connected to bow tips and trigger catch
 * - Six banded wooden arrows with tri-winged cast bronze Co Loa arrowheads & fletching
 * - Cast bronze trigger lock box, hanging grip lever, and vertical bone rear sighting pin
 * - Dark-stained wooden A-frame trestle stand with carved lower brace & triangular rear footpad
 */
export function buildNoLienChau(textures: CrossbowTextureSet): NoLienChauRig {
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

  // Shared calibrated PBR materials (varying roughness >= 0.25 across adjacent parts)
  const stockWoodMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0xffffff,
      map: textures.woodAlbedo,
      bumpMap: textures.woodBump,
      bumpScale: 0.015,
      roughness: 0.46,
      metalness: 0.04,
    }),
  );

  const stockTrimMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0xffffff,
      map: textures.stockTrimAlbedo,
      roughness: 0.36,
      metalness: 0.06,
    }),
  );

  const standWoodMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0x8f6c58,
      map: textures.woodAlbedo,
      bumpMap: textures.woodBump,
      bumpScale: 0.02,
      roughness: 0.72,
      metalness: 0.03,
    }),
  );

  const bowProdMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0xffffff,
      map: textures.bowProdAlbedo,
      bumpMap: textures.bowProdBump,
      bumpScale: 0.012,
      roughness: 0.52,
      metalness: 0.04,
    }),
  );

  const paleWoodMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0xe6dac0,
      roughness: 0.62,
      metalness: 0.02,
    }),
  );

  const hempRopeMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0xffffff,
      map: textures.hempRopeAlbedo,
      roughness: 0.88,
      metalness: 0.0,
    }),
  );

  const bronzeMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0xa68346,
      bumpMap: textures.bronzeBump,
      bumpScale: 0.008,
      roughness: 0.28,
      metalness: 0.86,
    }),
  );

  const darkPatinaMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0x3b352d,
      roughness: 0.68,
      metalness: 0.38,
    }),
  );

  const arrowShaftMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0xffffff,
      map: textures.arrowShaftAlbedo,
      roughness: 0.34,
      metalness: 0.06,
    }),
  );

  const featherMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0x2f251e,
      roughness: 0.84,
      metalness: 0.0,
      side: THREE.DoubleSide,
    }),
  );

  const root = new THREE.Group();
  root.name = 'NoLienChauRoot';

  const STOCK_HEIGHT_Y = 0.98;
  const PIVOT_Y = 0.9;
  const PIVOT_Z = 0.34;

  // Aiming pivot seated right atop the front wooden trestle cradle
  const aimPivot = new THREE.Group();
  aimPivot.name = 'aimPivot';
  aimPivot.position.set(0, PIVOT_Y, PIVOT_Z);
  aimPivot.rotation.order = 'YXZ';
  root.add(aimPivot);

  // Recoil sub-group inside aimPivot for crisp backward kick on discharge
  const recoilGroup = new THREE.Group();
  recoilGroup.name = 'recoilGroup';
  aimPivot.add(recoilGroup);

  // World-space group holding arrows while airborne or embedded in the floor
  const flightGroup = new THREE.Group();
  flightGroup.name = 'flightGroup';
  root.add(flightGroup);

  const baseLocalPositions = {
    stockY: STOCK_HEIGHT_Y - PIVOT_Y, // 0.08
    bowZ: 0.56 - PIVOT_Z, // 0.22
    arrowsY: STOCK_HEIGHT_Y + 0.032 - PIVOT_Y, // 0.112
    triggerY: STOCK_HEIGHT_Y - PIVOT_Y, // 0.08
  };

  // =========================================================================
  // 1. WOODEN STOCK & MULTI-GROOVE ARROW BED (stockGroup)
  // =========================================================================
  const stockGroup = new THREE.Group();
  stockGroup.name = 'stock';
  stockGroup.position.set(0, baseLocalPositions.stockY, -PIVOT_Z);
  recoilGroup.add(stockGroup);

  // Flared stock plan silhouette (X = width, Y in shape = Z along length)
  const stockShape = new THREE.Shape();
  stockShape.moveTo(-0.068, -1.24);
  stockShape.lineTo(0.068, -1.24);
  stockShape.lineTo(0.088, -0.78);
  stockShape.lineTo(0.215, -0.32);
  stockShape.lineTo(0.228, 0.72);
  stockShape.lineTo(-0.228, 0.72);
  stockShape.lineTo(-0.215, -0.32);
  stockShape.lineTo(-0.088, -0.78);
  stockShape.closePath();

  const stockGeo = trackGeo(
    new THREE.ExtrudeGeometry(stockShape, {
      depth: 0.082,
      bevelEnabled: true,
      bevelThickness: 0.012,
      bevelSize: 0.01,
      bevelSegments: 3,
    }),
  );
  // Rotate so shape X stays X, shape Y becomes +Z, extrusion depth goes downwards (-Y)
  stockGeo.rotateX(Math.PI / 2);

  const stockMesh = new THREE.Mesh(stockGeo, stockWoodMat);
  stockMesh.castShadow = true;
  stockMesh.receiveShadow = true;
  stockGroup.add(stockMesh);

  // Painted geometric trim strips flanking both sides of the wide arrow bed (exact visual cue from photo!)
  const trimStripGeo = trackGeo(new THREE.BoxGeometry(0.014, 0.068, 1.06));
  const leftTrim = new THREE.Mesh(trimStripGeo, stockTrimMat);
  leftTrim.position.set(-0.232, -0.042, 0.19);
  stockGroup.add(leftTrim);

  const rightTrim = new THREE.Mesh(trimStripGeo, stockTrimMat);
  rightTrim.position.set(0.232, -0.042, 0.19);
  stockGroup.add(rightTrim);

  // Front decorative carved under-apron beneath bow junction (green/gold/red painted motif in photo)
  const frontApronGeo = trackGeo(new THREE.BoxGeometry(0.46, 0.074, 0.022));
  const frontApron = new THREE.Mesh(frontApronGeo, stockTrimMat);
  frontApron.position.set(0, -0.044, 0.73);
  stockGroup.add(frontApron);

  // Raised side guard rails & central arrow-guide dividers along top of arrow bed
  const railGeo = trackGeo(new THREE.BoxGeometry(0.018, 0.022, 1.0));
  const leftRail = new THREE.Mesh(railGeo, stockWoodMat);
  leftRail.position.set(-0.212, 0.018, 0.21);
  stockGroup.add(leftRail);

  const rightRail = new THREE.Mesh(railGeo, stockWoodMat);
  rightRail.position.set(0.212, 0.018, 0.21);
  stockGroup.add(rightRail);

  // Subtle recessed dark arrow channels on top of the stock
  const grooveGeo = trackGeo(new THREE.BoxGeometry(0.012, 0.006, 0.96));
  for (let i = 0; i < 6; i++) {
    const gx = -0.15 + (i / 5) * 0.3;
    const groove = new THREE.Mesh(grooveGeo, darkPatinaMat);
    groove.position.set(gx, 0.013, 0.21);
    stockGroup.add(groove);
  }

  // Rear ivory-inlaid butt plate trim (matches light cream top inlay at tail in photo)
  const buttInlayGeo = trackGeo(new THREE.BoxGeometry(0.11, 0.008, 0.42));
  const buttInlay = new THREE.Mesh(buttInlayGeo, paleWoodMat);
  buttInlay.position.set(0, 0.015, -1.01);
  stockGroup.add(buttInlay);

  // Rear horizontal cocking cross-peg at very back of stock
  const rearPegGeo = trackGeo(new THREE.CylinderGeometry(0.016, 0.016, 0.22, 12));
  rearPegGeo.rotateZ(Math.PI / 2);
  const rearPeg = new THREE.Mesh(rearPegGeo, darkPatinaMat);
  rearPeg.position.set(0, -0.04, -1.19);
  stockGroup.add(rearPeg);

  // =========================================================================
  // 2. COMPOSITE BAMBOO BOW PROD, LASHINGS & BOWSTRING (bowGroup)
  // =========================================================================
  const bowGroup = new THREE.Group();
  bowGroup.name = 'bow';
  bowGroup.position.set(0, STOCK_HEIGHT_Y - 0.055 - PIVOT_Y, baseLocalPositions.bowZ);
  recoilGroup.add(bowGroup);

  // Transverse bow mounting collar block beneath front of stock
  const bowMountGeo = trackGeo(new THREE.BoxGeometry(0.5, 0.13, 0.16));
  const bowMount = new THREE.Mesh(bowMountGeo, stockTrimMat);
  bowMount.castShadow = true;
  bowGroup.add(bowMount);

  const buildLimbSide = (sign: 1 | -1): THREE.Group => {
    const pivot = new THREE.Group();
    pivot.position.set(sign * 0.18, 0, 0);

    // Graceful curved bow limb sweeping outward and slightly rearward
    const limbCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 0, 0),
      new THREE.Vector3(sign * 0.45, 0.005, -0.04),
      new THREE.Vector3(sign * 0.98, 0.012, -0.17),
      new THREE.Vector3(sign * 1.48, 0.018, -0.34),
    ]);

    const limbGeo = trackGeo(buildTaperedLimbGeometry(limbCurve, 28, 16, 0.064, 0.031));
    const limbMesh = new THREE.Mesh(limbGeo, bowProdMat);
    limbMesh.castShadow = true;
    limbMesh.receiveShadow = true;
    pivot.add(limbMesh);

    // Secondary pale-wood backing reinforcement bar behind the inner limb (prominent in photo!)
    const braceCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 0.01, -0.068),
      new THREE.Vector3(sign * 0.38, 0.012, -0.095),
      new THREE.Vector3(sign * 0.72, 0.012, -0.145),
    ]);
    const braceGeo = trackGeo(new THREE.TubeGeometry(braceCurve, 14, 0.022, 8, false));
    const braceMesh = new THREE.Mesh(braceGeo, paleWoodMat);
    braceMesh.castShadow = true;
    pivot.add(braceMesh);

    // 3D Coiled hemp lashing bands along limb (matching rope wraps in the photo)
    const lashUs = [0.06, 0.34, 0.52, 0.88, 0.96];
    lashUs.forEach((u, idx) => {
      const pt = limbCurve.getPointAt(u);
      const tan = limbCurve.getTangentAt(u);
      const radius = (0.064 + (0.031 - 0.064) * Math.pow(u, 0.85)) + 0.009;
      const width = idx === 1 || idx === 2 ? 0.095 : 0.055;
      const lashGeo = trackGeo(new THREE.CylinderGeometry(radius, radius, width, 16));
      const lashMesh = new THREE.Mesh(lashGeo, hempRopeMat);
      lashMesh.position.copy(pt);
      lashMesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), tan.normalize());
      pivot.add(lashMesh);
    });

    // Bow tip nock cap
    const tipPos = limbCurve.getPointAt(1);
    const tipGeo = trackGeo(new THREE.SphereGeometry(0.036, 12, 10));
    const tipMesh = new THREE.Mesh(tipGeo, darkPatinaMat);
    tipMesh.position.copy(tipPos);
    pivot.add(tipMesh);

    return pivot;
  };

  const leftLimbPivot = buildLimbSide(-1);
  const rightLimbPivot = buildLimbSide(1);
  bowGroup.add(leftLimbPivot);
  bowGroup.add(rightLimbPivot);

  // Dynamic taut 2-segment braided bowstring anchored flush to exact bow tip nocks
  const stringSegGeo = trackGeo(new THREE.CylinderGeometry(0.011, 0.011, 1, 10));
  const leftStringMesh = new THREE.Mesh(stringSegGeo, hempRopeMat);
  const rightStringMesh = new THREE.Mesh(stringSegGeo, hempRopeMat);
  leftStringMesh.castShadow = true;
  rightStringMesh.castShadow = true;
  bowGroup.add(leftStringMesh);
  bowGroup.add(rightStringMesh);

  // Reusable scratch objects for bowstring updates (zero GC churn)
  const _leftTip = new THREE.Vector3();
  const _rightTip = new THREE.Vector3();
  const _midPt = new THREE.Vector3();
  const _segDir = new THREE.Vector3();
  const _upAxis = new THREE.Vector3(0, 1, 0);

  const orientSegment = (mesh: THREE.Mesh, a: THREE.Vector3, b: THREE.Vector3) => {
    _segDir.subVectors(b, a);
    const len = Math.max(0.001, _segDir.length());
    mesh.position.copy(a).add(b).multiplyScalar(0.5);
    mesh.scale.set(1, len, 1);
    mesh.quaternion.setFromUnitVectors(_upAxis, _segDir.normalize());
  };

  const updateBowstring = (stringMidZ: number, bowFlex: number) => {
    // Flex bow limbs slightly rearward when drawn (bowFlex = 1) vs relaxed (bowFlex = 0)
    const flexAngle = (bowFlex - 0.3) * 0.075;
    leftLimbPivot.rotation.y = -flexAngle;
    rightLimbPivot.rotation.y = flexAngle;

    // Compute exact rotated world-in-bowGroup tip coordinates (pivot at ±0.18, tip at ±1.48, y=0.018, z=-0.34)
    const cosF = Math.cos(flexAngle);
    const sinF = Math.sin(flexAngle);
    const rx = 1.48 * cosF - 0.34 * sinF;
    const rz = -1.48 * sinF - 0.34 * cosF;

    _leftTip.set(-0.18 - rx, 0.018, rz);
    _rightTip.set(0.18 + rx, 0.018, rz);
    // Midpoint sits flush atop the arrow bed behind the arrow nocks (y = +0.088 in bowGroup local space)
    _midPt.set(0, 0.088, stringMidZ - 0.56);

    orientSegment(leftStringMesh, _leftTip, _midPt);
    orientSegment(rightStringMesh, _rightTip, _midPt);
  };

  // =========================================================================
  // 3. SIX MULTI-ARROW VOLLEY WITH TRI-WINGED BRONZE HEADS (arrowsGroup)
  // =========================================================================
  const arrowsGroup = new THREE.Group();
  arrowsGroup.name = 'arrows';
  arrowsGroup.position.set(0, baseLocalPositions.arrowsY, -PIVOT_Z);
  recoilGroup.add(arrowsGroup);

  const arrowCount = 6;
  const fanAngles = computeArrowFanAngles(arrowCount, 5.2);
  const shaftGeo = trackGeo(new THREE.CylinderGeometry(0.0115, 0.0125, 1.32, 12));
  shaftGeo.rotateX(Math.PI / 2);

  // Tri-winged Co Loa bronze arrowhead (3-sided aerodynamic pyramid + socket collar)
  const headConeGeo = trackGeo(new THREE.ConeGeometry(0.026, 0.145, 3));
  headConeGeo.rotateX(Math.PI / 2);
  const headCollarGeo = trackGeo(new THREE.CylinderGeometry(0.0135, 0.0155, 0.05, 10));
  headCollarGeo.rotateX(Math.PI / 2);

  const fletchGeo = trackGeo(new THREE.PlaneGeometry(0.042, 0.16));

  // Tapered translucent golden-air flight streak attached behind each arrow during flight
  const trailGeo = trackGeo(new THREE.CylinderGeometry(0.002, 0.022, 0.95, 8, 1, true));
  trailGeo.rotateX(Math.PI / 2);
  const trailMat = trackMat(
    new THREE.MeshBasicMaterial({
      color: 0xe6be68,
      transparent: true,
      opacity: 0.42,
      depthWrite: false,
      side: THREE.DoubleSide,
    }),
  );

  const arrowEntries: ArrowRigEntry[] = [];

  for (let i = 0; i < arrowCount; i++) {
    const arrow = new THREE.Group();
    const xOffset = -0.148 + (i / (arrowCount - 1)) * 0.296;
    const yOffset = i % 2 === 0 ? 0 : 0.004;
    const zBase = 0.44;

    arrow.position.set(xOffset, yOffset, zBase);
    arrow.rotation.y = fanAngles[i];

    // Shaft
    const shaft = new THREE.Mesh(shaftGeo, arrowShaftMat);
    shaft.castShadow = true;
    arrow.add(shaft);

    // Bronze socket collar
    const collar = new THREE.Mesh(headCollarGeo, bronzeMat);
    collar.position.set(0, 0, 0.67);
    arrow.add(collar);

    // Tri-winged Co Loa bronze arrowhead protruding prominently past the bow
    const head = new THREE.Mesh(headConeGeo, bronzeMat);
    head.position.set(0, 0, 0.76);
    head.castShadow = true;
    arrow.add(head);

    // 3 Fletching feather vanes near rear nock resting cleanly against bowstring
    for (let f = 0; f < 3; f++) {
      const vane = new THREE.Mesh(fletchGeo, featherMat);
      const angle = (f * Math.PI * 2) / 3;
      vane.rotation.x = Math.PI / 2;
      vane.rotation.z = angle;
      vane.position.set(Math.sin(angle) * 0.014, Math.cos(angle) * 0.014, -0.52);
      arrow.add(vane);
    }

    // Flight air-streak wake (hidden when cocked or embedded)
    const trailMesh = new THREE.Mesh(trailGeo, trailMat);
    trailMesh.position.set(0, 0, -0.92);
    trailMesh.visible = false;
    arrow.add(trailMesh);

    arrowsGroup.add(arrow);
    arrowEntries.push({
      mesh: arrow,
      trailMesh,
      basePos: new THREE.Vector3(xOffset, yOffset, zBase),
      fanAngle: fanAngles[i],
    });
  }

  // =========================================================================
  // 4. BRONZE TRIGGER LOCK, SIGHTING PEG & GRIP LEVER (triggerGroup)
  // =========================================================================
  const triggerGroup = new THREE.Group();
  triggerGroup.name = 'trigger';
  triggerGroup.position.set(0, baseLocalPositions.triggerY, -0.78 - PIVOT_Z);
  recoilGroup.add(triggerGroup);

  // Bronze lock housing embedded in stock
  const lockBoxGeo = trackGeo(new THREE.BoxGeometry(0.088, 0.095, 0.19));
  const lockBox = new THREE.Mesh(lockBoxGeo, bronzeMat);
  lockBox.position.set(0, -0.025, 0);
  lockBox.castShadow = true;
  triggerGroup.add(lockBox);

  // Twin bronze string-retaining hooks (lẫy giữ dây)
  const hookGeo = trackGeo(new THREE.BoxGeometry(0.016, 0.048, 0.032));
  const hookLeft = new THREE.Mesh(hookGeo, bronzeMat);
  hookLeft.position.set(-0.024, 0.038, 0.04);
  triggerGroup.add(hookLeft);

  const hookRight = new THREE.Mesh(hookGeo, bronzeMat);
  hookRight.position.set(0.024, 0.038, 0.04);
  triggerGroup.add(hookRight);

  // Upright pale bone sighting pin on rear left (distinctive vertical peg in photo!)
  const sightPinGeo = trackGeo(new THREE.CylinderGeometry(0.014, 0.017, 0.21, 12));
  const sightPin = new THREE.Mesh(sightPinGeo, paleWoodMat);
  sightPin.position.set(-0.062, 0.105, -0.2);
  sightPin.castShadow = true;
  triggerGroup.add(sightPin);

  const sightBaseGeo = trackGeo(new THREE.BoxGeometry(0.045, 0.025, 0.055));
  const sightBase = new THREE.Mesh(sightBaseGeo, bronzeMat);
  sightBase.position.set(-0.062, 0.012, -0.2);
  triggerGroup.add(sightBase);

  // Hanging vertical trigger grip lever beneath stock
  const triggerLever = new THREE.Group();
  triggerLever.position.set(0, -0.07, -0.04);
  const leverStemGeo = trackGeo(new THREE.BoxGeometry(0.036, 0.19, 0.048));
  const leverStem = new THREE.Mesh(leverStemGeo, darkPatinaMat);
  leverStem.position.set(0, -0.095, 0);
  leverStem.castShadow = true;
  triggerLever.add(leverStem);

  const leverKnobGeo = trackGeo(new THREE.CylinderGeometry(0.024, 0.022, 0.055, 10));
  const leverKnob = new THREE.Mesh(leverKnobGeo, bronzeMat);
  leverKnob.position.set(0, -0.19, 0);
  triggerLever.add(leverKnob);
  triggerGroup.add(triggerLever);

  // =========================================================================
  // 5. WOODEN A-FRAME TRESTLE DISPLAY STAND (standGroup) — grounded flush at y = 0
  // =========================================================================
  const standGroup = new THREE.Group();
  standGroup.name = 'stand';
  root.add(standGroup);

  const makeLeg = (start: THREE.Vector3, end: THREE.Vector3, width: number, depth: number) => {
    const dir = new THREE.Vector3().subVectors(end, start);
    const len = dir.length();
    const legGeo = trackGeo(new THREE.BoxGeometry(width, len, depth));
    const mesh = new THREE.Mesh(legGeo, standWoodMat);
    mesh.position.copy(start).add(end).multiplyScalar(0.5);
    mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.normalize());
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    return mesh;
  };

  // Front twin splayed wooden legs
  const frontLeftFoot = new THREE.Vector3(-0.36, 0, 0.56);
  const frontRightFoot = new THREE.Vector3(0.36, 0, 0.56);
  const frontLeftTop = new THREE.Vector3(-0.14, STOCK_HEIGHT_Y - 0.11, 0.48);
  const frontRightTop = new THREE.Vector3(0.14, STOCK_HEIGHT_Y - 0.11, 0.48);

  standGroup.add(makeLeg(frontLeftFoot, frontLeftTop, 0.068, 0.058));
  standGroup.add(makeLeg(frontRightFoot, frontRightTop, 0.068, 0.058));

  // Front horizontal cradle yoke under stock
  const yokeGeo = trackGeo(new THREE.BoxGeometry(0.42, 0.068, 0.14));
  const yoke = new THREE.Mesh(yokeGeo, standWoodMat);
  yoke.position.set(0, STOCK_HEIGHT_Y - 0.125, 0.48);
  standGroup.add(yoke);

  // Lower carved/painted trapezoidal brace between front legs (matching bottom-right detail in photo)
  const braceBoxGeo = trackGeo(new THREE.BoxGeometry(0.56, 0.11, 0.055));
  const braceBox = new THREE.Mesh(braceBoxGeo, darkPatinaMat);
  braceBox.position.set(0, 0.22, 0.54);
  braceBox.castShadow = true;
  standGroup.add(braceBox);

  const braceTrimGeo = trackGeo(new THREE.BoxGeometry(0.42, 0.062, 0.064));
  const braceTrim = new THREE.Mesh(braceTrimGeo, stockTrimMat);
  braceTrim.position.set(0, 0.22, 0.54);
  standGroup.add(braceTrim);

  // Angled rear single support leg + dark triangular base shoe (matching back leg in photo)
  const rearFoot = new THREE.Vector3(0, 0, -0.92);
  const rearTop = new THREE.Vector3(0, STOCK_HEIGHT_Y - 0.08, -0.58);
  standGroup.add(makeLeg(rearFoot, rearTop, 0.068, 0.062));

  const rearShoeGeo = trackGeo(new THREE.ConeGeometry(0.14, 0.09, 3));
  const rearShoe = new THREE.Mesh(rearShoeGeo, darkPatinaMat);
  rearShoe.position.set(0, 0.045, -0.92);
  rearShoe.rotation.y = Math.PI;
  standGroup.add(rearShoe);

  // Subtle floor foot pads under front legs
  const footPadGeo = trackGeo(new THREE.BoxGeometry(0.12, 0.03, 0.11));
  const padL = new THREE.Mesh(footPadGeo, darkPatinaMat);
  padL.position.set(-0.36, 0.015, 0.56);
  standGroup.add(padL);

  const padR = new THREE.Mesh(footPadGeo, darkPatinaMat);
  padR.position.set(0.36, 0.015, 0.56);
  standGroup.add(padR);

  // =========================================================================
  // 6. DOWNRANGE WOODEN ARCHERY TARGET STAND (targetGroup) — grounded at y = 0
  // =========================================================================
  const targetGroup = new THREE.Group();
  targetGroup.name = 'targetStand';
  root.add(targetGroup);

  const tz = CROSSBOW_RANGE_CONFIG.targetZ;
  const ty = CROSSBOW_RANGE_CONFIG.targetCenterY;
  const tr = CROSSBOW_RANGE_CONFIG.targetRadius;

  // Grounded timber easel legs (two front splayed legs + one rear brace leg)
  const tFrontLeftFoot = new THREE.Vector3(-0.62, 0, tz - 0.14);
  const tFrontRightFoot = new THREE.Vector3(0.62, 0, tz - 0.14);
  const tApex = new THREE.Vector3(0, ty + tr + 0.24, tz + 0.18);
  const tRearFoot = new THREE.Vector3(0, 0, tz + 0.92);

  targetGroup.add(makeLeg(tFrontLeftFoot, tApex, 0.075, 0.068));
  targetGroup.add(makeLeg(tFrontRightFoot, tApex, 0.075, 0.068));
  targetGroup.add(makeLeg(tRearFoot, tApex, 0.075, 0.068));

  // Horizontal wooden support ledge & lower tie-beam
  const shelfGeo = trackGeo(new THREE.BoxGeometry(1.18, 0.075, 0.12));
  const shelfMesh = new THREE.Mesh(shelfGeo, standWoodMat);
  shelfMesh.position.set(0, ty - tr - 0.02, tz - 0.02);
  shelfMesh.castShadow = true;
  shelfMesh.receiveShadow = true;
  targetGroup.add(shelfMesh);

  // Bronze apex finial lash cap on the easel tripod
  const apexTieGeo = trackGeo(new THREE.CylinderGeometry(0.082, 0.095, 0.14, 12));
  const apexTie = new THREE.Mesh(apexTieGeo, hempRopeMat);
  apexTie.position.copy(tApex).add(new THREE.Vector3(0, -0.05, 0));
  targetGroup.add(apexTie);

  // Hinged target board pivot (wobbles on arrow impact; embedded arrows parent here!)
  const targetBoardPivot = new THREE.Group();
  targetBoardPivot.name = 'targetBoardPivot';
  targetBoardPivot.position.set(0, ty, tz);
  targetGroup.add(targetBoardPivot);

  // Bundled woven straw & hardwood target shield cylinder (axis along Z)
  const targetFaceMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0xffffff,
      map: textures.targetFaceAlbedo,
      roughness: 0.84,
      metalness: 0.02,
    }),
  );
  const targetRimMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0x9b7c4a,
      map: textures.hempRopeAlbedo,
      roughness: 0.9,
      metalness: 0.0,
    }),
  );

  // CylinderGeometry caps: index 0 = side, 1 = top (+Y -> -Z facing crossbow after rotateX(-PI/2)), 2 = bottom (+Z back)
  const targetDiscGeo = trackGeo(new THREE.CylinderGeometry(tr, tr, 0.14, 40));
  targetDiscGeo.rotateX(-Math.PI / 2);
  const targetDiscMesh = new THREE.Mesh(targetDiscGeo, [
    targetRimMat,
    targetFaceMat,
    standWoodMat,
  ]);
  targetDiscMesh.castShadow = true;
  targetDiscMesh.receiveShadow = true;
  targetBoardPivot.add(targetDiscMesh);

  // Outer dark timber hoop reinforcing the straw target boss
  const hoopGeo = trackGeo(new THREE.TorusGeometry(tr + 0.012, 0.032, 10, 40));
  const hoopMesh = new THREE.Mesh(hoopGeo, standWoodMat);
  hoopMesh.position.z = -0.03;
  hoopMesh.castShadow = true;
  targetBoardPivot.add(hoopMesh);

  // Inlaid bronze range-lane floor markers leading from crossbow to target
  const laneMarkerGeo = trackGeo(new THREE.BoxGeometry(0.86, 0.005, 0.024));
  const laneRailGeo = trackGeo(new THREE.BoxGeometry(0.014, 0.004, 3.6));
  const leftLaneRail = new THREE.Mesh(laneRailGeo, bronzeMat);
  leftLaneRail.position.set(-0.76, 0.004, 3.4);
  root.add(leftLaneRail);
  const rightLaneRail = new THREE.Mesh(laneRailGeo, bronzeMat);
  rightLaneRail.position.set(0.76, 0.004, 3.4);
  root.add(rightLaneRail);

  [2.2, 3.3, 4.4, tz].forEach((mz) => {
    const tick = new THREE.Mesh(laneMarkerGeo, bronzeMat);
    tick.position.set(0, 0.005, mz);
    root.add(tick);
  });

  // Soft radial contact shadow discs grounded at y = 0.008 (crossbow + target easel)
  const contactMat = trackMat(
    new THREE.MeshBasicMaterial({
      map: textures.contactShadowMap,
      transparent: true,
      depthWrite: false,
      opacity: 0.58,
    }),
  );
  const addShadowDisc = (x: number, z: number, radius: number) => {
    const geo = trackGeo(new THREE.CircleGeometry(radius, 24));
    geo.rotateX(-Math.PI / 2);
    const disc = new THREE.Mesh(geo, contactMat);
    disc.position.set(x, 0.008, z);
    root.add(disc);
  };
  addShadowDisc(0, 0.02, 1.35);
  addShadowDisc(-0.36, 0.56, 0.34);
  addShadowDisc(0.36, 0.56, 0.34);
  addShadowDisc(0, -0.92, 0.36);
  // Target stand contact shadows
  addShadowDisc(0, tz + 0.12, 1.15);
  addShadowDisc(-0.62, tz - 0.14, 0.28);
  addShadowDisc(0.62, tz - 0.14, 0.28);
  addShadowDisc(0, tz + 0.92, 0.32);

  // Initialize bowstring in cocked museum display state
  updateBowstring(-0.24, 1);

  const triggerInteractiveMeshes: THREE.Object3D[] = [
    lockBox,
    hookLeft,
    hookRight,
    leverStem,
    leverKnob,
  ];

  return {
    root,
    aimPivot,
    recoilGroup,
    flightGroup,
    stockGroup,
    bowGroup,
    arrowsGroup,
    triggerGroup,
    standGroup,
    targetGroup,
    targetBoardPivot,
    triggerLever,
    triggerInteractiveMeshes,
    leftLimbPivot,
    rightLimbPivot,
    arrowEntries,
    baseLocalPositions,
    updateBowstring,
    dispose: () => {
      geometries.forEach((g) => g.dispose());
      materials.forEach((m) => m.dispose());
    },
  };
}
