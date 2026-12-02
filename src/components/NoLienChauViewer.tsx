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
  RotateCcw,
  X,
} from 'lucide-react';
import { CROSSBOW_PARTS, UI_COPY } from '../data/content';
import type {
  CrossbowCameraPreset,
  CrossbowPartId,
  Language,
  ThemeMode,
} from '../types/exhibition';
import {
  CAMERA_PRESETS,
  computeCrossbowKinematics,
  computeExplodedOffsets,
  expDampFactor,
  getPartCameraPreset,
} from '../utils/exhibitionLogic';
import { createCrossbowTextures } from '../three/crossbowTextures';
import { buildNoLienChau, type NoLienChauRig } from '../three/buildNoLienChau';

interface NoLienChauViewerProps {
  lang: Language;
  theme: ThemeMode;
}

const _camGoal = new THREE.Vector3();
const _targetGoal = new THREE.Vector3();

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

  const mountRef = useRef<HTMLDivElement | null>(null);
  const [selectedPart, setSelectedPart] = useState<CrossbowPartId>('stock');
  const [activePreset, setActivePreset] = useState<CrossbowCameraPreset>('overview');
  const [explodeFactor, setExplodeFactor] = useState<number>(0);
  const [isFiring, setIsFiring] = useState<boolean>(false);
  const [dockOpen, setDockOpen] = useState<boolean>(true);
  const [showPhotoModal, setShowPhotoModal] = useState<boolean>(false);
  const [webglError, setWebglError] = useState<boolean>(false);

  // Mutable refs read by Three.js loop without re-creating the WebGLRenderer
  const targetExplodeRef = useRef<number>(0);
  const currentExplodeRef = useRef<number>(0);
  const firingRef = useRef<{ active: boolean; phase: number }>({ active: false, phase: 0 });
  const cameraTransitionRef = useRef<{
    active: boolean;
    pos: THREE.Vector3;
    target: THREE.Vector3;
  }>({
    active: false,
    pos: new THREE.Vector3(...CAMERA_PRESETS.overview.position),
    target: new THREE.Vector3(...CAMERA_PRESETS.overview.lookAt),
  });
  const themeRef = useRef<ThemeMode>(theme);
  const requestRenderRef = useRef<() => void>(() => {});
  const applyThemeRef = useRef<(mode: ThemeMode) => void>(() => {});
  const setFiringStateRef = useRef<(v: boolean) => void>(setIsFiring);

  setFiringStateRef.current = setIsFiring;

  useEffect(() => {
    targetExplodeRef.current = explodeFactor;
    requestRenderRef.current();
  }, [explodeFactor]);

  useEffect(() => {
    themeRef.current = theme;
    applyThemeRef.current(theme);
    requestRenderRef.current();
  }, [theme]);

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

    // Mandatory procedural RoomEnvironment for PBR bronze/wood reflections
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envTex = pmremGenerator.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = envTex;
    pmremGenerator.dispose();

    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 45);
    camera.position.set(...CAMERA_PRESETS.overview.position);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.target.set(...CAMERA_PRESETS.overview.lookAt);
    controls.enableDamping = !isSoftwareGl;
    controls.dampingFactor = 0.08;
    controls.minDistance = 1.25;
    controls.maxDistance = 6.2;
    controls.maxPolarAngle = Math.PI * 0.49;
    controls.minPolarAngle = 0.15;
    controls.update();

    // Museum studio floor cyclorama (large radius + horizon fog for seamless blend)
    const floorGeo = new THREE.CircleGeometry(24, 64);
    floorGeo.rotateX(-Math.PI / 2);
    const floorMat = new THREE.MeshStandardMaterial({
      color: 0xeae4d9,
      roughness: 0.92,
      metalness: 0.02,
    });
    const floorMesh = new THREE.Mesh(floorGeo, floorMat);
    floorMesh.receiveShadow = true;
    scene.add(floorMesh);

    // Subtle inlaid bronze ring on museum display floor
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

    // 3-Point Warm/Cool Studio Lighting Rig
    const hemiLight = new THREE.HemisphereLight(0xdfe8f5, 0x5c4132, 0.95);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xfff1dc, 2.25);
    keyLight.position.set(3.8, 5.2, 3.2);
    keyLight.castShadow = !isSoftwareGl;
    keyLight.shadow.mapSize.set(1024, 1024);
    keyLight.shadow.camera.near = 1;
    keyLight.shadow.camera.far = 14;
    keyLight.shadow.camera.left = -2.8;
    keyLight.shadow.camera.right = 2.8;
    keyLight.shadow.camera.top = 2.8;
    keyLight.shadow.camera.bottom = -2.8;
    keyLight.shadow.bias = -0.0005;
    keyLight.shadow.normalBias = 0.02;
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xcfe0ff, 0.9);
    rimLight.position.set(-3.5, 2.6, -3.2);
    scene.add(rimLight);

    // Subtle warm fill spotlight reflecting the terracotta museum gallery ambiance
    const warmBounce = new THREE.PointLight(0xd4783c, 1.6, 8, 2);
    warmBounce.position.set(-2.0, 1.4, 1.8);
    scene.add(warmBounce);

    const applyTheme = (mode: ThemeMode) => {
      if (mode === 'dark') {
        const bg = new THREE.Color(0x161412);
        scene.background = bg;
        scene.fog = new THREE.Fog(0x161412, 4.8, 12.5);
        floorMat.color.setHex(0x181613);
        hemiLight.intensity = 0.85;
        keyLight.intensity = 2.4;
      } else {
        const bg = new THREE.Color(0xeee9df);
        scene.background = bg;
        scene.fog = new THREE.Fog(0xeee9df, 5.2, 13.5);
        floorMat.color.setHex(0xece6db);
        hemiLight.intensity = 1.05;
        keyLight.intensity = 2.15;
      }
    };
    applyThemeRef.current = applyTheme;
    applyTheme(themeRef.current);

    // Build procedural textures & composite No Lien Chau model
    const textures = createCrossbowTextures(renderer.capabilities.getMaxAnisotropy());
    const rig: NoLienChauRig = buildNoLienChau(textures);
    scene.add(rig.root);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    // Cancel scripted camera transition when user interacts manually
    const onControlStart = () => {
      cameraTransitionRef.current.active = false;
    };
    controls.addEventListener('start', onControlStart);

    // Coalesced on-demand render + software-WebGL afterDraw fence pacing
    let frameId = 0;
    let disposed = false;
    let renderBusy = false;
    let renderDirty = false;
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

    function stepSimulation(dt: number): boolean {
      let needsMoreFrames = false;

      // 1. Exploded view smooth damping
      const explodeDiff = Math.abs(targetExplodeRef.current - currentExplodeRef.current);
      if (explodeDiff > 0.001) {
        const k = isSoftwareGl ? 1 : expDampFactor(10, dt);
        currentExplodeRef.current += (targetExplodeRef.current - currentExplodeRef.current) * k;
        if (Math.abs(targetExplodeRef.current - currentExplodeRef.current) <= 0.002) {
          currentExplodeRef.current = targetExplodeRef.current;
        } else {
          needsMoreFrames = true;
        }
      }
      const offsets = computeExplodedOffsets(currentExplodeRef.current);
      rig.stockGroup.position.y = 0.98 + offsets.stockY;
      rig.bowGroup.position.z = 0.56 + offsets.bowZ;
      rig.arrowsGroup.position.y = 1.012 + offsets.arrowsY;
      rig.triggerGroup.position.y = 0.98 + offsets.triggerY;
      rig.standGroup.position.y = offsets.standY;

      // 2. Firing simulation kinematics
      if (firingRef.current.active) {
        firingRef.current.phase += Math.min(dt, 0.08) * 0.52;
        if (firingRef.current.phase >= 1) {
          firingRef.current.phase = 0;
          firingRef.current.active = false;
          setFiringStateRef.current(false);
        } else {
          needsMoreFrames = true;
        }
        const kin = computeCrossbowKinematics(firingRef.current.phase);
        rig.updateBowstring(kin.stringMidZ, kin.bowFlex);
        rig.triggerLever.rotation.x = -kin.triggerAngle;

        for (let i = 0; i < rig.arrowEntries.length; i++) {
          const entry = rig.arrowEntries[i];
          const sinA = Math.sin(entry.fanAngle);
          const cosA = Math.cos(entry.fanAngle);
          entry.mesh.position.set(
            entry.basePos.x + sinA * kin.arrowTravel,
            entry.basePos.y - kin.arrowDrop,
            entry.basePos.z + cosA * kin.arrowTravel,
          );
          entry.mesh.rotation.x = kin.arrowDrop * 0.35;
        }
      }

      // 3. Smooth camera preset transition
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

      controls.update();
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
        const dt = Math.max(0.001, Math.min((now - lastTime) / 1000, 0.08));
        lastTime = now;
        renderDirty = false;

        const keepGoing = stepSimulation(dt);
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
    controls.addEventListener('change', requestRender);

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
      controls.removeEventListener('change', requestRender);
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

  const handleCameraPreset = (preset: CrossbowCameraPreset) => {
    setActivePreset(preset);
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
    if (firingRef.current.active) return;
    setExplodeFactor(0);
    targetExplodeRef.current = 0;
    firingRef.current = { active: true, phase: 0.002 };
    setIsFiring(true);
    handleCameraPreset('overview');
    requestRenderRef.current();
  };

  const handleReset = () => {
    setExplodeFactor(0);
    setSelectedPart('stock');
    handleCameraPreset('overview');
  };

  const activePartSpec =
    CROSSBOW_PARTS.find((p) => p.id === selectedPart) ?? CROSSBOW_PARTS[0];

  const presetKeys: CrossbowCameraPreset[] = ['overview', 'arrows', 'trigger', 'bow', 'profile'];

  return (
    <section
      id="crossbow"
      className="py-16 lg:py-24 border-t border-[#DDD8CE] dark:border-[#2E2A24]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-widest uppercase text-[#8C5A2B] dark:text-[#D4A359] mb-2">
              {copy.kicker}
            </p>
            <h2 className="text-3xl lg:text-4xl font-semibold text-[#181614] dark:text-[#F2EFE9] tracking-tight">
              {copy.title}
            </h2>
            <p className="mt-3 text-base text-[#57524B] dark:text-[#A8A095] leading-relaxed">
              {copy.lead}
            </p>
          </div>
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => setShowPhotoModal((v) => !v)}
              className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium rounded-lg border border-[#DDD8CE] dark:border-[#342F28] bg-[#FFFFFF] dark:bg-[#1A1815] text-[#181614] dark:text-[#F2EFE9] hover:border-[#8C5A2B] dark:hover:border-[#D4A359] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <ImageIcon className="w-4 h-4 text-[#8C5A2B] dark:text-[#D4A359]" aria-hidden="true" />
              <span>{showPhotoModal ? copy.closePhoto : copy.comparePhoto}</span>
            </button>
          </div>
        </div>

        {/* Full-Width Unobstructed 3D Studio Viewport with Collapsible Bottom Dock */}
        <div
          className="relative w-full h-[540px] sm:h-[600px] lg:h-[640px] rounded-xl overflow-hidden border border-[#DDD8CE] dark:border-[#2E2A24] bg-[#EEE9DF] dark:bg-[#161412]"
          data-testid="crossbow-3d-viewport"
          data-firing={isFiring ? 'true' : 'false'}
          data-explode={explodeFactor.toFixed(2)}
        >
          {/* Isolated WebGL mount container */}
          <div ref={mountRef} className="w-full h-full" />

          {/* Graceful WebGL fallback */}
          {webglError && (
            <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center bg-[#EEE9DF] dark:bg-[#161412]">
              <img
                src="/assets/aistudio/image_e8661344.png"
                alt={copy.photoCaption}
                referrerPolicy="no-referrer"
                className="max-h-[380px] rounded-lg object-contain mb-4 border border-[#DDD8CE] dark:border-[#2E2A24]"
              />
              <p className="text-sm text-[#57524B] dark:text-[#A8A095] max-w-md">
                {copy.photoCaption}
              </p>
            </div>
          )}

          {/* Minimal Top-Left Curatorial Spec Label (zero backdrop-filter over WebGL) */}
          <div className="pointer-events-none absolute top-4 left-4 z-10 max-w-md">
            <div className="px-3.5 py-2 rounded-lg bg-[#F7F6F2]/92 dark:bg-[#1A1815]/92 border border-[#DDD8CE] dark:border-[#2E2A24]">
              <p className="text-xs font-mono tabular-nums text-[#8C5A2B] dark:text-[#D4A359]">
                ACC. AL-MIL-002 · 257–179 BCE
              </p>
              <p className="text-xs text-[#57524B] dark:text-[#A8A095] mt-0.5">
                {copy.controlsHint}
              </p>
            </div>
          </div>

          {/* Toggleable Reference Museum Photograph Overlay (solid backing, never blocks permanently) */}
          {showPhotoModal && (
            <div className="absolute top-4 right-4 z-20 w-[300px] sm:w-[360px] rounded-xl overflow-hidden border border-[#DDD8CE] dark:border-[#342F28] bg-[#FFFFFF] dark:bg-[#1A1815] shadow-lg">
              <div className="flex items-center justify-between px-3.5 py-2.5 border-b border-[#EAE5DC] dark:border-[#2E2A24]">
                <span className="text-xs font-medium text-[#181614] dark:text-[#F2EFE9]">
                  {copy.comparePhoto}
                </span>
                <button
                  type="button"
                  onClick={() => setShowPhotoModal(false)}
                  aria-label={copy.closePhoto}
                  className="p-1 rounded hover:bg-[#EFECE6] dark:hover:bg-[#2A2621] text-[#57524B] dark:text-[#A8A095] cursor-pointer"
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
              <p className="px-3.5 py-2.5 text-xs text-[#57524B] dark:text-[#A8A095] leading-relaxed">
                {copy.photoCaption}
              </p>
            </div>
          )}

          {/* Collapsible Bottom Control Dock (solid/rgba surface — zero backdrop-filter over WebGL) */}
          <div className="absolute bottom-3 left-1/2 -translate-x-1/2 z-20 w-[min(1060px,calc(100%-24px))] flex flex-col items-center">
            <button
              type="button"
              onClick={() => setDockOpen((open) => !open)}
              className="mb-1.5 inline-flex items-center gap-1.5 px-3 py-1 text-xs font-medium rounded-md border border-[#DDD8CE] dark:border-[#342F28] bg-[#F7F6F2]/95 dark:bg-[#1A1815]/95 text-[#181614] dark:text-[#F2EFE9] hover:border-[#8C5A2B] dark:hover:border-[#D4A359] transition-colors cursor-pointer"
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
              <div className="w-full rounded-xl border border-[#DDD8CE] dark:border-[#342F28] bg-[#F7F6F2]/96 dark:bg-[#1A1815]/96 px-3.5 py-2.5 shadow-md">
                <div className="flex flex-wrap lg:flex-nowrap items-center justify-between gap-2.5">
                  {/* Camera Presets */}
                  <div className="flex flex-wrap lg:flex-nowrap items-center gap-1">
                    <span className="inline-flex items-center text-xs text-[#57524B] dark:text-[#A8A095] mr-1">
                      <Camera className="w-3.5 h-3.5" aria-hidden="true" />
                    </span>
                    {presetKeys.map((preset) => {
                      const active = activePreset === preset;
                      return (
                        <button
                          key={preset}
                          type="button"
                          onClick={() => handleCameraPreset(preset)}
                          className={`px-2.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                            active
                              ? 'bg-[#8C5A2B] dark:bg-[#D4A359] text-[#FFFFFF] dark:text-[#141210]'
                              : 'bg-[#EAE5DC] dark:bg-[#26221D] text-[#181614] dark:text-[#E5DFD5] hover:bg-[#DDD6C9] dark:hover:bg-[#332E27]'
                          }`}
                        >
                          {copy.presets[preset]}
                        </button>
                      );
                    })}
                  </div>

                  {/* Exploded View Slider */}
                  <div className="flex items-center gap-2 shrink-0">
                    <label
                      htmlFor="explode-slider"
                      className="inline-flex items-center gap-1 text-xs font-medium text-[#181614] dark:text-[#F2EFE9] whitespace-nowrap"
                    >
                      <Layers className="w-3.5 h-3.5 text-[#8C5A2B] dark:text-[#D4A359]" aria-hidden="true" />
                      <span>{copy.explodeLabel}</span>
                    </label>
                    <input
                      id="explode-slider"
                      type="range"
                      min={0}
                      max={100}
                      value={Math.round(explodeFactor * 100)}
                      onChange={(e) => setExplodeFactor(Number(e.target.value) / 100)}
                      className="w-20 sm:w-24 accent-[#8C5A2B] dark:accent-[#D4A359] cursor-pointer"
                    />
                    <span className="text-xs font-mono tabular-nums text-[#57524B] dark:text-[#A8A095] w-8 text-right">
                      {Math.round(explodeFactor * 100)}%
                    </span>
                  </div>

                  {/* Primary Fire Simulation & Reset */}
                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      type="button"
                      onClick={handleFire}
                      disabled={isFiring}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-md bg-[#9E2A2B] dark:bg-[#C84B42] text-white hover:bg-[#822122] dark:hover:bg-[#B23D35] disabled:opacity-60 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <Crosshair className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{isFiring ? copy.firingLabel : copy.fireButton}</span>
                    </button>
                    <button
                      type="button"
                      onClick={handleReset}
                      aria-label={copy.resetView}
                      title={copy.resetView}
                      className="p-1.5 rounded-md border border-[#DDD8CE] dark:border-[#342F28] text-[#57524B] dark:text-[#A8A095] hover:text-[#181614] dark:hover:text-[#F2EFE9] hover:border-[#8C5A2B] transition-colors cursor-pointer"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Below-Viewport Artifact Anatomy Selector & Accession Specs */}
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5">
            <h3 className="text-sm font-medium uppercase tracking-widest text-[#57524B] dark:text-[#A8A095] mb-3 font-sans">
              {copy.partsTitle}
            </h3>
            <div className="divide-y divide-[#DDD8CE] dark:divide-[#2E2A24] border-y border-[#DDD8CE] dark:border-[#2E2A24]">
              {CROSSBOW_PARTS.map((part, idx) => {
                const isSelected = part.id === selectedPart;
                return (
                  <button
                    key={part.id}
                    type="button"
                    onClick={() => handlePartSelect(part.id)}
                    className={`w-full text-left py-3.5 px-3 flex items-center justify-between gap-4 transition-colors cursor-pointer ${
                      isSelected
                        ? 'bg-[#EFECE6] dark:bg-[#1E1B17] text-[#181614] dark:text-[#F2EFE9]'
                        : 'text-[#57524B] dark:text-[#A8A095] hover:bg-[#F1EEE8] dark:hover:bg-[#171512]'
                    }`}
                  >
                    <span className="flex items-baseline gap-3">
                      <span className="font-mono text-xs tabular-nums text-[#8C5A2B] dark:text-[#D4A359]">
                        0{idx + 1}
                      </span>
                      <span className="text-sm font-medium">{part.name[lang]}</span>
                    </span>
                    <span className="text-xs font-mono tabular-nums text-[#7A736A] dark:text-[#8E867B] shrink-0">
                      {part.measurement.split('·')[0].trim()}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-7 rounded-xl border border-[#DDD8CE] dark:border-[#2E2A24] bg-[#FFFFFF] dark:bg-[#1A1815] p-6 sm:p-8">
            <div className="flex flex-wrap items-baseline justify-between gap-2 pb-4 border-b border-[#EAE5DC] dark:border-[#2E2A24]">
              <h3 className="text-2xl font-semibold text-[#181614] dark:text-[#F2EFE9]">
                {activePartSpec.name[lang]}
              </h3>
              <span className="font-mono text-xs tabular-nums text-[#8C5A2B] dark:text-[#D4A359]">
                {activePartSpec.measurement}
              </span>
            </div>
            <p className="mt-4 text-base text-[#3D3934] dark:text-[#CFC8BC] leading-relaxed">
              {activePartSpec.description[lang]}
            </p>
            <dl className="mt-6 pt-5 border-t border-[#EAE5DC] dark:border-[#2E2A24] grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <dt className="text-xs uppercase tracking-wider text-[#7A736A] dark:text-[#8E867B]">
                  {copy.materialLabel}
                </dt>
                <dd className="mt-1 text-sm font-medium text-[#181614] dark:text-[#F2EFE9]">
                  {activePartSpec.material[lang]}
                </dd>
              </div>
              <div>
                <dt className="text-xs uppercase tracking-wider text-[#7A736A] dark:text-[#8E867B]">
                  {copy.dimensionLabel}
                </dt>
                <dd className="mt-1 text-sm font-mono tabular-nums font-medium text-[#181614] dark:text-[#F2EFE9]">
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
