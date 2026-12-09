import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import {
  Camera,
  ChevronDown,
  ChevronUp,
  Crosshair,
  Image as ImageIcon,
  Layers,
  RefreshCw,
  RotateCcw,
  Target,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import { CROSSBOW_PARTS, UI_COPY } from '../data/content';
import type {
  CrossbowCameraPreset,
  CrossbowFiringState,
  CrossbowPartId,
  Language,
  ThemeMode,
} from '../types/exhibition';
import {
  CAMERA_PRESETS,
  CROSSBOW_RANGE_CONFIG,
  clamp01,
  clampAimAngles,
  computeArrowBallisticState,
  computeCrossbowRecoil,
  computeExplodedOffsets,
  expDampFactor,
  getPartCameraPreset,
  type ArrowFlightStatus,
  type ArrowLaunchVector,
} from '../utils/exhibitionLogic';
import {
  playCrossbowFireSound,
  playCrossbowReloadSound,
  playTargetImpactSound,
} from '../utils/crossbowAudio';
import { createCrossbowTextures } from '../three/crossbowTextures';
import { buildNoLienChau, type NoLienChauRig } from '../three/buildNoLienChau';

interface NoLienChauViewerProps {
  lang: Language;
  theme: ThemeMode;
}

interface VolleyResult {
  hits: number;
  totalArrows: number;
  totalScore: number;
  maxScore: number;
  bullseyes: number;
}

interface ActiveProjectile {
  launch: ArrowLaunchVector;
  status: ArrowFlightStatus;
  points: number;
  impactTime: number;
  impactSoundPlayed: boolean;
}

const _camGoal = new THREE.Vector3();
const _targetGoal = new THREE.Vector3();
const _tmpPos = new THREE.Vector3();
const _tmpQuat = new THREE.Quaternion();
const _tmpDir = new THREE.Vector3();
const _forwardZ = new THREE.Vector3(0, 0, 1);

function detectSoftwareWebGL(): boolean {
  try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl2') || canvas.getContext('webgl');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param) || '');
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return true;
  }
}

export function NoLienChauViewer({ lang, theme }: NoLienChauViewerProps) {
  const copy = UI_COPY[lang].crossbowSection;

  const sectionRef = useRef<HTMLElement | null>(null);
  const mountRef = useRef<HTMLDivElement | null>(null);

  const [selectedPart, setSelectedPart] = useState<CrossbowPartId>('stock');
  const [activePreset, setActivePreset] = useState<CrossbowCameraPreset>('range');
  const [explodeFactor, setExplodeFactor] = useState<number>(0);
  const [aimYawDeg, setAimYawDeg] = useState<number>(CROSSBOW_RANGE_CONFIG.defaultAimYawDeg);
  const [aimPitchDeg, setAimPitchDeg] = useState<number>(CROSSBOW_RANGE_CONFIG.defaultAimPitchDeg);
  const [firingState, setFiringState] = useState<CrossbowFiringState>('ready');
  const [volleyResult, setVolleyResult] = useState<VolleyResult | null>(null);
  const [soundEnabled, setSoundEnabled] = useState<boolean>(true);
  const [dockOpen, setDockOpen] = useState<boolean>(true);
  const [showPhotoModal, setShowPhotoModal] = useState<boolean>(false);
  const [webglError, setWebglError] = useState<boolean>(false);

  // Mutable refs read by Three.js loop without recreating WebGLRenderer
  const targetExplodeRef = useRef<number>(0);
  const currentExplodeRef = useRef<number>(0);
  const targetAimRef = useRef<{ yawDeg: number; pitchDeg: number }>({
    yawDeg: CROSSBOW_RANGE_CONFIG.defaultAimYawDeg,
    pitchDeg: CROSSBOW_RANGE_CONFIG.defaultAimPitchDeg,
  });
  const currentAimRef = useRef<{ yawDeg: number; pitchDeg: number }>({
    yawDeg: CROSSBOW_RANGE_CONFIG.defaultAimYawDeg,
    pitchDeg: CROSSBOW_RANGE_CONFIG.defaultAimPitchDeg,
  });
  const soundEnabledRef = useRef<boolean>(true);
  const themeRef = useRef<ThemeMode>(theme);
  const activePresetRef = useRef<CrossbowCameraPreset>('range');

  const cameraTransitionRef = useRef<{
    active: boolean;
    pos: THREE.Vector3;
    target: THREE.Vector3;
  }>({
    active: false,
    pos: new THREE.Vector3(...CAMERA_PRESETS.range.position),
    target: new THREE.Vector3(...CAMERA_PRESETS.range.lookAt),
  });

  const requestRenderRef = useRef<() => void>(() => {});
  const applyThemeRef = useRef<(mode: ThemeMode) => void>(() => {});
  const fireActionRef = useRef<() => void>(() => {});
  const reloadActionRef = useRef<() => void>(() => {});

  const setFiringStateRef = useRef(setFiringState);
  const setVolleyResultRef = useRef(setVolleyResult);
  const setExplodeFactorRef = useRef(setExplodeFactor);
  const setActivePresetRef = useRef(setActivePreset);

  setFiringStateRef.current = setFiringState;
  setVolleyResultRef.current = setVolleyResult;
  setExplodeFactorRef.current = setExplodeFactor;
  setActivePresetRef.current = setActivePreset;

  useEffect(() => {
    targetExplodeRef.current = explodeFactor;
    requestRenderRef.current();
  }, [explodeFactor]);

  useEffect(() => {
    const clamped = clampAimAngles(aimYawDeg, aimPitchDeg);
    targetAimRef.current = clamped;
    requestRenderRef.current();
  }, [aimYawDeg, aimPitchDeg]);

  useEffect(() => {
    soundEnabledRef.current = soundEnabled;
  }, [soundEnabled]);

  useEffect(() => {
    themeRef.current = theme;
    applyThemeRef.current(theme);
    requestRenderRef.current();
  }, [theme]);

  useEffect(() => {
    activePresetRef.current = activePreset;
  }, [activePreset]);

  // Mount Three.js scene ONCE
  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const isSoftwareGl = detectSoftwareWebGL();
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglError(true);
      return;
    }

    const width = Math.max(container.clientWidth, 320);
    const height = Math.max(container.clientHeight, 360);

    renderer.setSize(width, height);
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.12;
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    container.innerHTML = '';
    container.appendChild(renderer.domElement);
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.setAttribute('aria-label', '3D No Lien Chau Crossbow Viewport');

    const scene = new THREE.Scene();

    // Procedural RoomEnvironment for calibrated PBR bronze/wood reflections
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envTex = pmremGenerator.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = envTex;
    pmremGenerator.dispose();

    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 55);
    camera.position.set(...CAMERA_PRESETS.range.position);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.target.set(...CAMERA_PRESETS.range.lookAt);
    controls.enableDamping = !isSoftwareGl;
    controls.dampingFactor = 0.08;
    controls.minDistance = 1.25;
    controls.maxDistance = 9.8;
    controls.maxPolarAngle = Math.PI * 0.49;
    controls.minPolarAngle = 0.14;
    controls.update();

    // Museum studio floor cyclorama (large radius + extended horizon fog for clear shooting lane)
    const floorGeo = new THREE.CircleGeometry(32, 64);
    floorGeo.rotateX(-Math.PI / 2);
    const floorMat = new THREE.MeshStandardMaterial({
      color: 0xeae4d9,
      roughness: 0.92,
      metalness: 0.02,
    });
    const floorMesh = new THREE.Mesh(floorGeo, floorMat);
    floorMesh.receiveShadow = true;
    scene.add(floorMesh);

    // Subtle inlaid bronze ring beneath the crossbow stand
    const ringGeo = new THREE.RingGeometry(1.78, 1.81, 64);
    ringGeo.rotateX(-Math.PI / 2);
    const ringMat = new THREE.MeshStandardMaterial({
      color: 0x9c7240,
      roughness: 0.42,
      metalness: 0.72,
      polygonOffset: true,
      polygonOffsetFactor: -1,
      polygonOffsetUnits: -1,
    });
    const ringMesh = new THREE.Mesh(ringGeo, ringMat);
    ringMesh.position.y = 0.004;
    scene.add(ringMesh);

    // 3-Point Warm/Cool Studio Lighting Rig covering both crossbow & downrange target
    const hemiLight = new THREE.HemisphereLight(0xdfe8f5, 0x5c4132, 0.98);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xfff1dc, 2.25);
    keyLight.position.set(4.5, 6.2, 3.8);
    keyLight.castShadow = !isSoftwareGl;
    keyLight.shadow.mapSize.set(1024, 1024);
    keyLight.shadow.camera.near = 1;
    keyLight.shadow.camera.far = 20;
    keyLight.shadow.camera.left = -4.5;
    keyLight.shadow.camera.right = 4.5;
    keyLight.shadow.camera.top = 7.5;
    keyLight.shadow.camera.bottom = -3.0;
    keyLight.shadow.bias = -0.0005;
    keyLight.shadow.normalBias = 0.02;
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xcfe0ff, 0.92);
    rimLight.position.set(-4.2, 3.2, -3.5);
    scene.add(rimLight);

    // Warm bounce near crossbow & subtle accent near target stand
    const warmBounce = new THREE.PointLight(0xd4783c, 1.5, 9, 2);
    warmBounce.position.set(-2.0, 1.4, 1.8);
    scene.add(warmBounce);

    const targetFill = new THREE.PointLight(0xfff0d4, 1.45, 7, 2);
    targetFill.position.set(-1.4, 2.2, 4.1);
    scene.add(targetFill);

    const applyTheme = (mode: ThemeMode) => {
      if (mode === 'dark') {
        const bg = new THREE.Color(0x11181f);
        scene.background = bg;
        scene.fog = new THREE.Fog(0x11181f, 9.5, 24);
        floorMat.color.setHex(0x141c24);
        hemiLight.intensity = 0.9;
        keyLight.intensity = 2.4;
      } else {
        const bg = new THREE.Color(0xf3ece0);
        scene.background = bg;
        scene.fog = new THREE.Fog(0xf3ece0, 10.2, 26);
        floorMat.color.setHex(0xeee6d7);
        hemiLight.intensity = 1.08;
        keyLight.intensity = 2.2;
      }
    };
    applyThemeRef.current = applyTheme;
    applyTheme(themeRef.current);

    // Build procedural textures & composite No Lien Chau model + wooden target stand
    const textures = createCrossbowTextures(renderer.capabilities.getMaxAnisotropy());
    const rig: NoLienChauRig = buildNoLienChau(textures);
    scene.add(rig.root);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    // Internal shooting simulation state (zero React state churn during animation)
    const REST_STRING_Z = -0.24;
    const RELEASED_STRING_Z = 0.36;

    const sim = {
      state: 'ready' as CrossbowFiringState,
      elapsedSinceFire: 0,
      reloadProgress: 1,
      targetWobbleAngle: 0,
      targetWobbleVel: 0,
      projectiles: [] as ActiveProjectile[],
      summaryReported: false,
    };

    const reRackArrowsToGrooves = () => {
      rig.targetBoardPivot.rotation.set(0, 0, 0);
      sim.targetWobbleAngle = 0;
      sim.targetWobbleVel = 0;
      rig.recoilGroup.position.z = 0;
      rig.triggerLever.rotation.x = 0;

      for (let i = 0; i < rig.arrowEntries.length; i++) {
        const entry = rig.arrowEntries[i];
        rig.arrowsGroup.add(entry.mesh);
        entry.mesh.position.copy(entry.basePos);
        entry.mesh.rotation.order = 'YXZ';
        entry.mesh.rotation.set(0, entry.fanAngle, 0);
        entry.trailMesh.visible = false;
      }
    };

    const applyAimToPivot = (yawDeg: number, pitchDeg: number) => {
      rig.aimPivot.rotation.order = 'YXZ';
      rig.aimPivot.rotation.y = (yawDeg * Math.PI) / 180;
      // Negative rotation around +X tilts +Z front upward
      rig.aimPivot.rotation.x = -(pitchDeg * Math.PI) / 180;
    };

    // Initialize default aim angle
    applyAimToPivot(currentAimRef.current.yawDeg, currentAimRef.current.pitchDeg);

    const jumpCameraToPreset = (preset: CrossbowCameraPreset) => {
      const cfg = CAMERA_PRESETS[preset];
      activePresetRef.current = preset;
      setActivePresetRef.current(preset);
      cameraTransitionRef.current = {
        active: true,
        pos: new THREE.Vector3(...cfg.position),
        target: new THREE.Vector3(...cfg.lookAt),
      };
    };

    const launchVolley = () => {
      if (sim.state === 'firing') return;

      // If arrows are currently stuck in the target, silently re-rack before firing new volley
      if (sim.state === 'spent') {
        reRackArrowsToGrooves();
      }

      // Collapse exploded view & snap aim so launch vectors are exact
      currentExplodeRef.current = 0;
      targetExplodeRef.current = 0;
      setExplodeFactorRef.current(0);

      rig.stockGroup.position.y = rig.baseLocalPositions.stockY;
      rig.bowGroup.position.z = rig.baseLocalPositions.bowZ;
      rig.arrowsGroup.position.y = rig.baseLocalPositions.arrowsY;
      rig.triggerGroup.position.y = rig.baseLocalPositions.triggerY;
      rig.standGroup.position.y = 0;
      rig.recoilGroup.position.z = 0;

      currentAimRef.current = { ...targetAimRef.current };
      applyAimToPivot(currentAimRef.current.yawDeg, currentAimRef.current.pitchDeg);
      rig.root.updateMatrixWorld(true);

      // Capture exact world launch origin & direction for each of the 6 arrows
      const projectiles: ActiveProjectile[] = [];
      for (let i = 0; i < rig.arrowEntries.length; i++) {
        const entry = rig.arrowEntries[i];
        entry.mesh.getWorldPosition(_tmpPos);
        entry.mesh.getWorldQuaternion(_tmpQuat);
        _tmpDir.copy(_forwardZ).applyQuaternion(_tmpQuat).normalize();

        // Reparent into world-space flight group preserving exact transform
        rig.flightGroup.attach(entry.mesh);
        entry.mesh.rotation.order = 'YXZ';
        entry.trailMesh.visible = true;

        projectiles.push({
          launch: {
            originX: _tmpPos.x,
            originY: _tmpPos.y,
            originZ: _tmpPos.z,
            dirX: _tmpDir.x,
            dirY: _tmpDir.y,
            dirZ: _tmpDir.z,
          },
          status: 'flying',
          points: 0,
          impactTime: 0,
          impactSoundPlayed: false,
        });
      }

      sim.state = 'firing';
      sim.elapsedSinceFire = 0;
      sim.reloadProgress = 0;
      sim.projectiles = projectiles;
      sim.summaryReported = false;

      // Ensure camera frames the shooting range if user was on a close-up inspection preset
      if (activePresetRef.current !== 'range') {
        jumpCameraToPreset('range');
      }

      setVolleyResultRef.current(null);
      setFiringStateRef.current('firing');
      playCrossbowFireSound(soundEnabledRef.current);
      requestRender();
    };

    const reloadCrossbow = () => {
      if (sim.state === 'firing') return;
      reRackArrowsToGrooves();
      sim.state = 'ready';
      sim.elapsedSinceFire = 0;
      sim.reloadProgress = 0;
      sim.projectiles = [];
      sim.summaryReported = false;
      setVolleyResultRef.current(null);
      setFiringStateRef.current('ready');
      playCrossbowReloadSound(soundEnabledRef.current);
      requestRender();
    };

    fireActionRef.current = launchVolley;
    reloadActionRef.current = reloadCrossbow;

    // Cancel scripted camera transition when user orbits manually
    const onControlStart = () => {
      cameraTransitionRef.current.active = false;
    };
    controls.addEventListener('start', onControlStart);

    // Direct 3D raycast click on bronze trigger lock/lever to fire
    const raycaster = new THREE.Raycaster();
    const pointerNdc = new THREE.Vector2();
    let pointerDownX = 0;
    let pointerDownY = 0;

    const onPointerDown = (e: PointerEvent) => {
      pointerDownX = e.clientX;
      pointerDownY = e.clientY;
    };

    const onPointerUp = (e: PointerEvent) => {
      if (e.button !== 0) return;
      const dist = Math.hypot(e.clientX - pointerDownX, e.clientY - pointerDownY);
      if (dist > 6) return;

      const rect = renderer.domElement.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;
      pointerNdc.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointerNdc.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;

      raycaster.setFromCamera(pointerNdc, camera);
      const hits = raycaster.intersectObjects(rig.triggerInteractiveMeshes, false);
      if (hits.length > 0) {
        launchVolley();
      }
    };

    renderer.domElement.addEventListener('pointerdown', onPointerDown);
    renderer.domElement.addEventListener('pointerup', onPointerUp);

    // Coalesced on-demand render + software-WebGL afterDraw fence pacing
    let frameId = 0;
    let disposed = false;
    let renderBusy = false;
    let renderDirty = false;
    let updatingControls = false;
    let lastTime = performance.now();

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      if (typeof gl.fenceSync !== 'function') {
        frameId = window.setTimeout(cb, 80);
        return;
      }
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (disposed) {
          if (sync) gl.deleteSync(sync);
          return;
        }
        const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    }

    function stepSimulation(rawDt: number): boolean {
      let needsMoreFrames = false;
      const dt = isSoftwareGl ? Math.min(rawDt, 0.14) : Math.min(rawDt, 0.05);

      // 1. Exploded view smooth damping (only active when ready)
      const desiredExplode = sim.state === 'ready' ? targetExplodeRef.current : 0;
      const explodeDiff = Math.abs(desiredExplode - currentExplodeRef.current);
      if (explodeDiff > 0.001) {
        const k = isSoftwareGl ? 1 : expDampFactor(10, dt);
        currentExplodeRef.current += (desiredExplode - currentExplodeRef.current) * k;
        if (Math.abs(desiredExplode - currentExplodeRef.current) <= 0.002) {
          currentExplodeRef.current = desiredExplode;
        } else {
          needsMoreFrames = true;
        }
      }
      const offsets = computeExplodedOffsets(currentExplodeRef.current);
      rig.stockGroup.position.y = rig.baseLocalPositions.stockY + offsets.stockY;
      rig.bowGroup.position.z = rig.baseLocalPositions.bowZ + offsets.bowZ;
      rig.arrowsGroup.position.y = rig.baseLocalPositions.arrowsY + offsets.arrowsY;
      rig.triggerGroup.position.y = rig.baseLocalPositions.triggerY + offsets.triggerY;
      rig.standGroup.position.y = offsets.standY;

      // 2. Smooth aim yaw/pitch damping
      const yawDiff = targetAimRef.current.yawDeg - currentAimRef.current.yawDeg;
      const pitchDiff = targetAimRef.current.pitchDeg - currentAimRef.current.pitchDeg;
      if (Math.abs(yawDiff) > 0.02 || Math.abs(pitchDiff) > 0.02) {
        const k = isSoftwareGl ? 1 : expDampFactor(14, dt);
        currentAimRef.current.yawDeg += yawDiff * k;
        currentAimRef.current.pitchDeg += pitchDiff * k;
        if (
          Math.abs(targetAimRef.current.yawDeg - currentAimRef.current.yawDeg) <= 0.03 &&
          Math.abs(targetAimRef.current.pitchDeg - currentAimRef.current.pitchDeg) <= 0.03
        ) {
          currentAimRef.current.yawDeg = targetAimRef.current.yawDeg;
          currentAimRef.current.pitchDeg = targetAimRef.current.pitchDeg;
        } else {
          needsMoreFrames = true;
        }
      }
      applyAimToPivot(currentAimRef.current.yawDeg, currentAimRef.current.pitchDeg);

      // 3. Reload draw-back animation when returning to ready
      if (sim.state === 'ready' && sim.reloadProgress < 1) {
        sim.reloadProgress = Math.min(1, sim.reloadProgress + dt * 3.1);
        const s = sim.reloadProgress * sim.reloadProgress * (3 - 2 * sim.reloadProgress);
        rig.updateBowstring(RELEASED_STRING_Z + (REST_STRING_Z - RELEASED_STRING_Z) * s, s);
        rig.triggerLever.rotation.x = 0;
        if (sim.reloadProgress < 1) {
          needsMoreFrames = true;
        }
      }

      // 4. Ballistic firing & impact physics
      if (sim.state === 'firing') {
        sim.elapsedSinceFire += dt;
        const t = sim.elapsedSinceFire;

        // Crisp bowstring snap forward & damped string twang vibration
        const snap = clamp01(t / 0.085);
        const easedSnap = 1 - Math.pow(1 - snap, 3);
        const twang =
          snap >= 1 ? Math.sin((t - 0.085) * 44) * 0.026 * Math.exp(-(t - 0.085) * 7.5) : 0;
        const bowFlex = Math.max(0, 1 - easedSnap);
        const stringZ = REST_STRING_Z + (RELEASED_STRING_Z - REST_STRING_Z) * easedSnap + twang;
        rig.updateBowstring(stringZ, bowFlex);

        // Trigger lever pull & settle
        const trigPull = t < 0.06 ? (t / 0.06) * 0.44 : 0.44 * Math.exp(-(t - 0.06) * 9);
        rig.triggerLever.rotation.x = -trigPull;

        // Recoil kick along -Z
        rig.recoilGroup.position.z = computeCrossbowRecoil(t);

        let anyFlying = false;
        for (let i = 0; i < sim.projectiles.length; i++) {
          const proj = sim.projectiles[i];
          const entry = rig.arrowEntries[i];

          if (proj.status === 'flying') {
            const ballistic = computeArrowBallisticState(proj.launch, t);
            entry.mesh.position.set(ballistic.x, ballistic.y, ballistic.z);
            entry.mesh.rotation.order = 'YXZ';
            entry.mesh.rotation.y = ballistic.yawRad;
            entry.mesh.rotation.x = -ballistic.pitchRad;

            if (ballistic.status !== 'flying') {
              proj.status = ballistic.status;
              proj.points = ballistic.points;
              proj.impactTime = t;
              entry.trailMesh.visible = false;

              if (ballistic.status === 'hit-target') {
                // Attach arrow to hinged target board so it rocks WITH the target!
                rig.targetBoardPivot.attach(entry.mesh);
                sim.targetWobbleVel += 0.55;
                if (!proj.impactSoundPlayed) {
                  proj.impactSoundPlayed = true;
                  playTargetImpactSound(soundEnabledRef.current, true, i * 0.012);
                }
              } else if (ballistic.status === 'hit-ground') {
                if (!proj.impactSoundPlayed) {
                  proj.impactSoundPlayed = true;
                  playTargetImpactSound(soundEnabledRef.current, false, i * 0.012);
                }
              }
            } else {
              anyFlying = true;
            }
          }
        }

        if (anyFlying) {
          needsMoreFrames = true;
        } else {
          // Settle recoil and report final volley score once
          rig.recoilGroup.position.z = 0;
          rig.triggerLever.rotation.x = 0;
          rig.updateBowstring(RELEASED_STRING_Z, 0);
          sim.state = 'spent';

          if (!sim.summaryReported) {
            sim.summaryReported = true;
            let hits = 0;
            let totalScore = 0;
            let bullseyes = 0;
            for (const p of sim.projectiles) {
              if (p.status === 'hit-target') {
                hits += 1;
                totalScore += p.points;
                if (p.points === 10) bullseyes += 1;
              }
            }
            setVolleyResultRef.current({
              hits,
              totalArrows: sim.projectiles.length,
              totalScore,
              maxScore: sim.projectiles.length * 10,
              bullseyes,
            });
            setFiringStateRef.current('spent');
          }
        }
      }

      // 5. Damped wooden target board recoil wobble (substepped for stability)
      if (Math.abs(sim.targetWobbleAngle) > 0.0004 || Math.abs(sim.targetWobbleVel) > 0.002) {
        const subSteps = Math.max(1, Math.ceil(dt / 0.025));
        const h = dt / subSteps;
        for (let s = 0; s < subSteps; s++) {
          const acc = -52 * sim.targetWobbleAngle - 9.2 * sim.targetWobbleVel;
          sim.targetWobbleVel += acc * h;
          sim.targetWobbleAngle += sim.targetWobbleVel * h;
        }
        // Clamp angle to subtle physical rock backward (+X tilt pushes top of board toward +Z)
        sim.targetWobbleAngle = Math.max(-0.18, Math.min(0.24, sim.targetWobbleAngle));
        rig.targetBoardPivot.rotation.x = sim.targetWobbleAngle;
        if (Math.abs(sim.targetWobbleAngle) > 0.0008 || Math.abs(sim.targetWobbleVel) > 0.005) {
          needsMoreFrames = true;
        } else {
          sim.targetWobbleAngle = 0;
          sim.targetWobbleVel = 0;
          rig.targetBoardPivot.rotation.x = 0;
        }
      }

      // 6. Smooth camera preset transition
      if (cameraTransitionRef.current.active) {
        const factor = isSoftwareGl ? 1 : expDampFactor(8, dt);
        _camGoal.copy(cameraTransitionRef.current.pos);
        _targetGoal.copy(cameraTransitionRef.current.target);
        camera.position.lerp(_camGoal, factor);
        controls.target.lerp(_targetGoal, factor);

        if (
          camera.position.distanceTo(_camGoal) < 0.015 &&
          controls.target.distanceTo(_targetGoal) < 0.015
        ) {
          camera.position.copy(_camGoal);
          controls.target.copy(_targetGoal);
          cameraTransitionRef.current.active = false;
        } else {
          needsMoreFrames = true;
        }
      }

      // Guard controls.update() so OrbitControls 'change' never re-triggers extra frames
      updatingControls = true;
      controls.update();
      updatingControls = false;

      return needsMoreFrames;
    }

    function requestRender() {
      if (disposed) return;
      if (renderBusy) {
        renderDirty = true;
        return;
      }
      renderBusy = true;
      frameId = requestAnimationFrame(() => {
        if (disposed) return;
        const now = performance.now();
        const rawDt = Math.max(0.001, (now - lastTime) / 1000);
        lastTime = now;
        renderDirty = false;

        const keepGoing = stepSimulation(rawDt);
        renderer.render(scene, camera);

        const done = () => {
          renderBusy = false;
          if (!disposed && (renderDirty || keepGoing)) {
            requestRender();
          }
        };

        if (isSoftwareGl) {
          afterDraw(done);
        } else {
          done();
        }
      });
    }

    requestRenderRef.current = requestRender;
    const onControlsChange = () => {
      if (!updatingControls) {
        requestRender();
      }
    };
    controls.addEventListener('change', onControlsChange);

    const onResize = () => {
      if (!container || disposed) return;
      const w = Math.max(container.clientWidth, 320);
      const h = Math.max(container.clientHeight, 360);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      requestRender();
    };
    window.addEventListener('resize', onResize);

    const onContextLost = (e: Event) => {
      e.preventDefault();
      setWebglError(true);
    };
    renderer.domElement.addEventListener('webglcontextlost', onContextLost);

    // First draw
    requestRender();

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      window.removeEventListener('resize', onResize);
      controls.removeEventListener('start', onControlStart);
      controls.removeEventListener('change', onControlsChange);
      renderer.domElement.removeEventListener('pointerdown', onPointerDown);
      renderer.domElement.removeEventListener('pointerup', onPointerUp);
      renderer.domElement.removeEventListener('webglcontextlost', onContextLost);
      controls.dispose();
      rig.dispose();
      textures.dispose();
      floorGeo.dispose();
      floorMat.dispose();
      ringGeo.dispose();
      ringMat.dispose();
      envTex.dispose();
      renderer.dispose();
    };
  }, []);

  // Keyboard shortcuts (Space to fire, R to reload, Arrow keys to fine-aim) when section is in view
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable)
      ) {
        return;
      }
      const el = sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const inView = rect.top < window.innerHeight * 0.65 && rect.bottom > window.innerHeight * 0.35;
      if (!inView) return;

      if (e.code === 'Space') {
        e.preventDefault();
        fireActionRef.current();
      } else if (e.key === 'r' || e.key === 'R') {
        e.preventDefault();
        reloadActionRef.current();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        setAimYawDeg((v) => clampAimAngles(v + 1.5, 0).yawDeg);
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        setAimYawDeg((v) => clampAimAngles(v - 1.5, 0).yawDeg);
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setAimPitchDeg((v) => clampAimAngles(0, v + 1).pitchDeg);
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setAimPitchDeg((v) => clampAimAngles(0, v - 1).pitchDeg);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleCameraPreset = (preset: CrossbowCameraPreset) => {
    setActivePreset(preset);
    activePresetRef.current = preset;
    const cfg = CAMERA_PRESETS[preset];
    cameraTransitionRef.current = {
      active: true,
      pos: new THREE.Vector3(...cfg.position),
      target: new THREE.Vector3(...cfg.lookAt),
    };
    requestRenderRef.current();
  };

  const handlePartSelect = (partId: CrossbowPartId) => {
    setSelectedPart(partId);
    handleCameraPreset(getPartCameraPreset(partId));
  };

  const handleFire = () => {
    fireActionRef.current();
  };

  const handleReload = () => {
    reloadActionRef.current();
  };

  const handleReset = () => {
    setExplodeFactor(0);
    setAimYawDeg(CROSSBOW_RANGE_CONFIG.defaultAimYawDeg);
    setAimPitchDeg(CROSSBOW_RANGE_CONFIG.defaultAimPitchDeg);
    setSelectedPart('stock');
    reloadActionRef.current();
    handleCameraPreset('range');
  };

  const activePartSpec =
    CROSSBOW_PARTS.find((p) => p.id === selectedPart) ?? CROSSBOW_PARTS[0];

  const presetKeys: CrossbowCameraPreset[] = [
    'range',
    'overview',
    'arrows',
    'trigger',
    'bow',
    'profile',
  ];

  return (
    <section
      id="crossbow"
      ref={sectionRef}
      className="py-16 lg:py-24 border-t border-[#E4D7C0] dark:border-[#232D36] bg-[#F7F1E5] dark:bg-[#12171D]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#B87D1E] dark:text-[#E8B857] mb-2.5">
              {copy.kicker}
            </p>
            <h2 className="text-3xl lg:text-[2.6rem] leading-[1.12] font-semibold text-[#181614] dark:text-[#F2EFE9] tracking-tight">
              {copy.title}
            </h2>
            <p className="mt-3.5 text-base text-[#524A3E] dark:text-[#ABB4BE] leading-relaxed">
              {copy.lead}
            </p>
          </div>
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => setShowPhotoModal((v) => !v)}
              className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium rounded-sm border border-[#D8C6A8] dark:border-[#2B3945] bg-[#FBF7EF] dark:bg-[#18212A] text-[#181614] dark:text-[#F2EFE9] hover:border-[#B87D1E] dark:hover:border-[#E8B857] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <ImageIcon className="w-4 h-4 text-[#B87D1E] dark:text-[#E8B857]" aria-hidden="true" />
              <span>{showPhotoModal ? copy.closePhoto : copy.comparePhoto}</span>
            </button>
          </div>
        </div>

        {/* Full-Width Interactive 3D Shooting Range & Artifact Viewport */}
        <div
          className="relative w-full h-[540px] sm:h-[600px] lg:h-[640px] rounded-sm overflow-hidden border border-[#D8C6A8] dark:border-[#263440] bg-[#F3ECE0] dark:bg-[#11181F]"
          data-testid="crossbow-3d-viewport"
          data-crossbow-state={firingState}
          data-firing={firingState === 'firing' ? 'true' : 'false'}
          data-hits={volleyResult ? String(volleyResult.hits) : '0'}
          data-score={volleyResult ? String(volleyResult.totalScore) : '0'}
          data-explode={explodeFactor.toFixed(2)}
        >
          {/* Isolated WebGL mount container */}
          <div ref={mountRef} className="w-full h-full" />

          {/* Graceful WebGL fallback */}
          {webglError && (
            <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center bg-[#F3ECE0] dark:bg-[#11181F]">
              <img
                src="/assets/aistudio/image_e8661344.png"
                alt={copy.photoCaption}
                referrerPolicy="no-referrer"
                className="max-h-[380px] rounded-lg object-contain mb-4 border border-[#D8C6A8] dark:border-[#263440]"
              />
              <p className="text-sm text-[#575044] dark:text-[#ABB4BE] max-w-md">
                {copy.photoCaption}
              </p>
            </div>
          )}

          {/* Top-Left Curatorial Spec Label (solid surface — zero backdrop-filter over WebGL) */}
          <div className="pointer-events-none absolute top-4 left-4 z-10 max-w-md">
            <div className="px-3.5 py-2 rounded-lg bg-[#FBF8F1]/94 dark:bg-[#131C24]/94 border border-[#DBCBB0] dark:border-[#283745]">
              <p className="text-xs font-mono tabular-nums text-[#B87D1E] dark:text-[#E8B857]">
                ACC. AL-MIL-002 · 257–179 BCE
              </p>
              <p className="text-xs text-[#524A3E] dark:text-[#ABB4BE] mt-0.5">
                {copy.controlsHint}
              </p>
            </div>
          </div>

          {/* Top-Right Compact Firing Status & Target Telemetry (hidden when photo modal is open) */}
          {!showPhotoModal && (
            <div className="pointer-events-none absolute top-4 right-4 z-10 max-w-xs">
              <div className="px-3.5 py-2 rounded-lg bg-[#FBF8F1]/94 dark:bg-[#131C24]/94 border border-[#DBCBB0] dark:border-[#283745] text-right">
                {firingState === 'ready' && (
                  <>
                    <div className="inline-flex items-center gap-1.5 text-xs font-medium text-[#146356] dark:text-[#44C0A8]">
                      <Target className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{copy.readyStatus}</span>
                    </div>
                    <p className="text-[11px] font-mono tabular-nums text-[#635A4D] dark:text-[#9AA6B2] mt-0.5">
                      {copy.aimYawLabel}: {aimYawDeg > 0 ? `+${aimYawDeg.toFixed(1)}` : aimYawDeg.toFixed(1)}° ·{' '}
                      {copy.aimPitchLabel}: {aimPitchDeg > 0 ? `+${aimPitchDeg.toFixed(1)}` : aimPitchDeg.toFixed(1)}°
                    </p>
                  </>
                )}

                {firingState === 'firing' && (
                  <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#B33224] dark:text-[#EE6E5E]">
                    <Crosshair className="w-3.5 h-3.5 animate-spin" aria-hidden="true" />
                    <span>{copy.firingLabel}</span>
                  </div>
                )}

                {firingState === 'spent' && volleyResult && (
                  <div>
                    <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#181614] dark:text-[#F2EFE9]">
                      <Target className="w-3.5 h-3.5 text-[#B33224] dark:text-[#EE6E5E]" aria-hidden="true" />
                      <span className="font-mono tabular-nums">
                        {copy.hitsLabel}: {volleyResult.hits}/{volleyResult.totalArrows}
                      </span>
                      <span className="text-[#B87D1E] dark:text-[#E8B857] font-mono tabular-nums">
                        · {copy.scoreLabel}: {volleyResult.totalScore}/{volleyResult.maxScore}
                      </span>
                    </div>
                    <p className="text-[11px] text-[#575044] dark:text-[#ABB4BE] mt-0.5">
                      {volleyResult.hits > 0
                        ? volleyResult.bullseyes > 0
                          ? `${volleyResult.bullseyes} ${copy.bullseyeLabel}`
                          : copy.triggerClickTip
                        : copy.missedAllLabel}
                    </p>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Toggleable Reference Museum Photograph Overlay */}
          {showPhotoModal && (
            <div className="absolute top-4 right-4 z-20 w-[300px] sm:w-[360px] rounded-xl overflow-hidden border border-[#DBCBB0] dark:border-[#2B3A47] bg-[#FFFFFF] dark:bg-[#141D26] shadow-lg">
              <div className="flex items-center justify-between px-3.5 py-2.5 border-b border-[#EAE0CE] dark:border-[#253340]">
                <span className="text-xs font-medium text-[#181614] dark:text-[#F2EFE9]">
                  {copy.comparePhoto}
                </span>
                <button
                  type="button"
                  onClick={() => setShowPhotoModal(false)}
                  aria-label={copy.closePhoto}
                  className="p-1 rounded hover:bg-[#F1E8D8] dark:hover:bg-[#1F2C38] text-[#575044] dark:text-[#ABB4BE] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <img
                src="/assets/aistudio/image_e8661344.png"
                alt={copy.photoCaption}
                referrerPolicy="no-referrer"
                className="w-full aspect-video object-cover bg-[#2A1810]"
              />
              <p className="px-3.5 py-2.5 text-xs text-[#575044] dark:text-[#ABB4BE] leading-relaxed">
                {copy.photoCaption}
              </p>
            </div>
          )}

          {/* Collapsible Bottom Control Dock (solid/rgba surface — zero backdrop-filter over WebGL) */}
          <div className="absolute bottom-3 left-1/2 -translate-x-1/2 z-20 w-[min(1080px,calc(100%-24px))] flex flex-col items-center">
            <button
              type="button"
              onClick={() => setDockOpen((open) => !open)}
              className="mb-1.5 inline-flex items-center gap-1.5 px-3 py-1 text-xs font-medium rounded-md border border-[#DBCBB0] dark:border-[#2B3A47] bg-[#FBF8F1]/95 dark:bg-[#131C24]/95 text-[#181614] dark:text-[#F2EFE9] hover:border-[#B87D1E] dark:hover:border-[#E8B857] transition-colors cursor-pointer"
            >
              {dockOpen ? (
                <>
                  <ChevronDown className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{copy.hideDock}</span>
                </>
              ) : (
                <>
                  <ChevronUp className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{copy.showDock}</span>
                </>
              )}
            </button>

            {dockOpen && (
              <div className="w-full rounded-xl border border-[#DBCBB0] dark:border-[#2B3A47] bg-[#FBF8F1]/96 dark:bg-[#131C24]/96 px-3.5 py-2.5 shadow-md space-y-2">
                {/* Row 1: Camera Presets + Sound & Reset */}
                <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-[#E6DAC4] dark:border-[#23303C]">
                  <div className="flex flex-wrap items-center gap-1">
                    <span className="inline-flex items-center text-xs text-[#1C4E78] dark:text-[#63AFE6] mr-1">
                      <Camera className="w-3.5 h-3.5" aria-hidden="true" />
                    </span>
                    {presetKeys.map((preset) => {
                      const active = activePreset === preset;
                      return (
                        <button
                          key={preset}
                          type="button"
                          onClick={() => handleCameraPreset(preset)}
                          className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                            active
                              ? 'bg-[#1C4E78] dark:bg-[#5BA4DF] text-[#FFFFFF] dark:text-[#0C151D]'
                              : 'bg-[#EDE4D3] dark:bg-[#1D2934] text-[#181614] dark:text-[#E5ECEF] hover:bg-[#E1D4BC] dark:hover:bg-[#273847]'
                          }`}
                        >
                          {copy.presets[preset]}
                        </button>
                      );
                    })}
                  </div>

                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      type="button"
                      onClick={() => setSoundEnabled((v) => !v)}
                      aria-label={soundEnabled ? copy.soundOnLabel : copy.soundOffLabel}
                      title={soundEnabled ? copy.soundOnLabel : copy.soundOffLabel}
                      className={`p-1.5 rounded-md border transition-colors cursor-pointer ${
                        soundEnabled
                          ? 'border-[#146356]/45 dark:border-[#44C0A8]/45 bg-[#E6F2EE] dark:bg-[#142724] text-[#146356] dark:text-[#44C0A8]'
                          : 'border-[#DBCBB0] dark:border-[#2B3A47] text-[#7A736A] dark:text-[#8A96A2]'
                      }`}
                    >
                      {soundEnabled ? (
                        <Volume2 className="w-3.5 h-3.5" />
                      ) : (
                        <VolumeX className="w-3.5 h-3.5" />
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={handleReset}
                      aria-label={copy.resetView}
                      title={copy.resetView}
                      className="p-1.5 rounded-md border border-[#DBCBB0] dark:border-[#2B3A47] text-[#575044] dark:text-[#ABB4BE] hover:text-[#181614] dark:hover:text-[#F2EFE9] hover:border-[#B87D1E] dark:hover:border-[#E8B857] transition-colors cursor-pointer"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                {/* Row 2: Aiming Sliders, Exploded View & Primary Fire/Reload Actions */}
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-3.5">
                    {/* Aim Yaw (Horizontal Traverse) */}
                    <div className="flex items-center gap-1.5">
                      <label
                        htmlFor="aim-yaw-slider"
                        className="text-xs font-medium text-[#181614] dark:text-[#F2EFE9] whitespace-nowrap"
                      >
                        {copy.aimYawLabel}
                      </label>
                      <input
                        id="aim-yaw-slider"
                        type="range"
                        min={CROSSBOW_RANGE_CONFIG.minAimYawDeg}
                        max={CROSSBOW_RANGE_CONFIG.maxAimYawDeg}
                        step={0.5}
                        value={aimYawDeg}
                        onChange={(e) => setAimYawDeg(Number(e.target.value))}
                        className="w-20 sm:w-24 accent-[#B33224] dark:accent-[#EE6E5E] cursor-pointer"
                      />
                      <span className="text-xs font-mono tabular-nums text-[#575044] dark:text-[#ABB4BE] w-10 text-right">
                        {aimYawDeg > 0 ? `+${aimYawDeg.toFixed(1)}` : aimYawDeg.toFixed(1)}°
                      </span>
                    </div>

                    {/* Aim Pitch (Vertical Elevation) */}
                    <div className="flex items-center gap-1.5">
                      <label
                        htmlFor="aim-pitch-slider"
                        className="text-xs font-medium text-[#181614] dark:text-[#F2EFE9] whitespace-nowrap"
                      >
                        {copy.aimPitchLabel}
                      </label>
                      <input
                        id="aim-pitch-slider"
                        type="range"
                        min={CROSSBOW_RANGE_CONFIG.minAimPitchDeg}
                        max={CROSSBOW_RANGE_CONFIG.maxAimPitchDeg}
                        step={0.5}
                        value={aimPitchDeg}
                        onChange={(e) => setAimPitchDeg(Number(e.target.value))}
                        className="w-20 sm:w-24 accent-[#B33224] dark:accent-[#EE6E5E] cursor-pointer"
                      />
                      <span className="text-xs font-mono tabular-nums text-[#575044] dark:text-[#ABB4BE] w-10 text-right">
                        {aimPitchDeg > 0 ? `+${aimPitchDeg.toFixed(1)}` : aimPitchDeg.toFixed(1)}°
                      </span>
                    </div>

                    {/* Exploded View Slider */}
                    <div className="flex items-center gap-1.5">
                      <label
                        htmlFor="explode-slider"
                        className="inline-flex items-center gap-1 text-xs font-medium text-[#181614] dark:text-[#F2EFE9] whitespace-nowrap"
                      >
                        <Layers className="w-3.5 h-3.5 text-[#B87D1E] dark:text-[#E8B857]" aria-hidden="true" />
                        <span>{copy.explodeLabel}</span>
                      </label>
                      <input
                        id="explode-slider"
                        type="range"
                        min={0}
                        max={100}
                        value={Math.round(explodeFactor * 100)}
                        disabled={firingState !== 'ready'}
                        onChange={(e) => setExplodeFactor(Number(e.target.value) / 100)}
                        className="w-16 sm:w-20 accent-[#B87D1E] dark:accent-[#E8B857] disabled:opacity-40 cursor-pointer"
                      />
                      <span className="text-xs font-mono tabular-nums text-[#575044] dark:text-[#ABB4BE] w-8 text-right">
                        {Math.round(explodeFactor * 100)}%
                      </span>
                    </div>
                  </div>

                  {/* Primary Fire & Reload Controls */}
                  <div className="flex items-center gap-2 shrink-0">
                    {firingState === 'spent' && (
                      <button
                        type="button"
                        onClick={handleReload}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-md border border-[#B87D1E] dark:border-[#E8B857] bg-[#F5EBDA] dark:bg-[#262016] text-[#7A510F] dark:text-[#F4CE7C] hover:bg-[#ECDCBE] dark:hover:bg-[#352C1D] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        <RefreshCw className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>{copy.reloadButton}</span>
                      </button>
                    )}

                    <button
                      type="button"
                      onClick={handleFire}
                      disabled={firingState === 'firing'}
                      className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold rounded-md bg-[#B33224] dark:bg-[#D84C3F] text-white hover:bg-[#94261B] dark:hover:bg-[#C13E32] disabled:opacity-60 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <Crosshair className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>
                        {firingState === 'firing'
                          ? copy.firingLabel
                          : firingState === 'spent'
                            ? copy.fireAgainButton
                            : copy.fireButton}
                      </span>
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Below-Viewport Artifact Anatomy Selector & Accession Specs — Hairline Editorial Split */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          <div className="lg:col-span-5">
            <h3 className="text-xs font-medium uppercase tracking-[0.16em] text-[#B87D1E] dark:text-[#E8B857] mb-3 font-sans">
              {copy.partsTitle}
            </h3>
            <div className="divide-y divide-[#E2D5BE] dark:divide-[#23303B] border-y border-[#E2D5BE] dark:border-[#23303B]">
              {CROSSBOW_PARTS.map((part, idx) => {
                const isSelected = part.id === selectedPart;
                return (
                  <button
                    key={part.id}
                    type="button"
                    onClick={() => handlePartSelect(part.id)}
                    className={`w-full text-left py-3.5 px-3 flex items-center justify-between gap-4 transition-colors cursor-pointer ${
                      isSelected
                        ? 'bg-[#EDE2CE] dark:bg-[#1B252F] text-[#181614] dark:text-[#F2EFE9]'
                        : 'text-[#524A3E] dark:text-[#ABB4BE] hover:bg-[#F1E8D8] dark:hover:bg-[#161F27]'
                    }`}
                  >
                    <span className="flex items-baseline gap-3">
                      <span className="font-mono text-xs tabular-nums text-[#B33224] dark:text-[#E8B857]">
                        0{idx + 1}
                      </span>
                      <span className="text-sm font-medium">{part.name[lang]}</span>
                    </span>
                    <span className="text-xs font-mono tabular-nums text-[#7A6B55] dark:text-[#8E9AA6] shrink-0">
                      {part.measurement.split('·')[0].trim()}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-7 lg:pl-8 lg:border-l border-[#E2D5BE] dark:border-[#23303B]">
            <div className="flex flex-wrap items-baseline justify-between gap-2 pb-4 border-b border-[#E2D5BE] dark:border-[#23303B]">
              <h3 className="text-2xl sm:text-3xl font-semibold text-[#181614] dark:text-[#F2EFE9]">
                {activePartSpec.name[lang]}
              </h3>
              <span className="font-mono text-xs tabular-nums text-[#B87D1E] dark:text-[#E8B857]">
                {activePartSpec.measurement}
              </span>
            </div>
            <p className="mt-5 text-base text-[#3D362B] dark:text-[#CFD7DF] leading-relaxed">
              {activePartSpec.description[lang]}
            </p>
            <dl className="mt-7 pt-5 border-t border-[#E2D5BE] dark:border-[#23303B] grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="p-4 rounded-sm bg-[#F2E7D3]/75 dark:bg-[#1A2128] border border-[#E0CFAF] dark:border-[#2A3642]">
                <dt className="text-xs uppercase tracking-[0.14em] text-[#B87D1E] dark:text-[#E8B857]">
                  {copy.materialLabel}
                </dt>
                <dd className="mt-1.5 text-sm font-medium text-[#181614] dark:text-[#F2EFE9]">
                  {activePartSpec.material[lang]}
                </dd>
              </div>
              <div className="p-4 rounded-sm bg-[#E8EFF4]/75 dark:bg-[#14222D] border border-[#C9DAE6] dark:border-[#22394B]">
                <dt className="text-xs uppercase tracking-[0.14em] text-[#1C4E78] dark:text-[#63AFE6]">
                  {copy.dimensionLabel}
                </dt>
                <dd className="mt-1.5 text-sm font-mono tabular-nums font-medium text-[#181614] dark:text-[#F2EFE9]">
                  {activePartSpec.measurement}
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}

export default NoLienChauViewer;
