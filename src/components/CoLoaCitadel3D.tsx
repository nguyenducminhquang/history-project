import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import {
  Camera,
  ChevronDown,
  ChevronUp,
  Compass,
  Eye,
  Info,
  Layers,
  RotateCcw,
} from 'lucide-react';
import { CITADEL_STRUCTURES, CITADEL_UI_COPY } from '../data/citadelContent';
import type {
  CitadelCameraPreset,
  CitadelLayerId,
  CitadelStructureId,
  Language,
  ThemeMode,
} from '../types/exhibition';
import {
  ALL_CITADEL_LAYERS,
  CITADEL_CAMERA_PRESETS,
  resolveCitadelCameraForStructure,
  toggleCitadelLayer,
} from '../utils/citadelLogic';
import { expDampFactor } from '../utils/exhibitionLogic';
import { createCitadelTextures } from '../three/citadelTextures';
import { buildCoLoaCitadel, type CoLoaCitadelRig } from '../three/buildCoLoaCitadel';

interface CoLoaCitadel3DProps {
  lang: Language;
  theme: ThemeMode;
}

const _camGoal = new THREE.Vector3();
const _targetGoal = new THREE.Vector3();
const _pointer = new THREE.Vector2();
const _raycaster = new THREE.Raycaster();
const _emissiveHighlight = new THREE.Color(0x523614);
const _emissiveHover = new THREE.Color(0x2d1e0b);
const _emissiveZero = new THREE.Color(0x000000);

const LAYER_BADGE_STYLES: Record<CitadelLayerId, { active: string; dot: string }> = {
  outer: {
    active:
      'border-[#B87D1E] dark:border-[#E8B857] bg-[#B87D1E]/14 dark:bg-[#E8B857]/18 text-[#6E470A] dark:text-[#F5D68E]',
    dot: 'bg-[#B87D1E] dark:bg-[#E8B857]',
  },
  middle: {
    active:
      'border-[#B33224] dark:border-[#EE6E5E] bg-[#B33224]/12 dark:bg-[#EE6E5E]/18 text-[#801E14] dark:text-[#F8ADA3]',
    dot: 'bg-[#B33224] dark:bg-[#EE6E5E]',
  },
  inner: {
    active:
      'border-[#A36A10] dark:border-[#F0C46B] bg-[#C48418]/15 dark:bg-[#F0C46B]/18 text-[#6B4306] dark:text-[#F7DCA0]',
    dot: 'bg-[#C48418] dark:bg-[#F0C46B]',
  },
  waterways: {
    active:
      'border-[#1C4E78] dark:border-[#63AFE6] bg-[#1C4E78]/12 dark:bg-[#63AFE6]/18 text-[#123757] dark:text-[#A5D3F5]',
    dot: 'bg-[#1C4E78] dark:bg-[#63AFE6]',
  },
  landmarks: {
    active:
      'border-[#146356] dark:border-[#44C0A8] bg-[#146356]/12 dark:bg-[#44C0A8]/18 text-[#0D4A40] dark:text-[#8EE0CE]',
    dot: 'bg-[#146356] dark:bg-[#44C0A8]',
  },
  engineering: {
    active:
      'border-[#0E7490] dark:border-[#38BDF8] bg-[#0E7490]/12 dark:bg-[#38BDF8]/18 text-[#0A5368] dark:text-[#93E0FD]',
    dot: 'bg-[#0E7490] dark:bg-[#38BDF8]',
  },
};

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

export default function CoLoaCitadel3D({ lang, theme }: CoLoaCitadel3DProps) {
  const copy = CITADEL_UI_COPY[lang];
  const mountRef = useRef<HTMLDivElement | null>(null);

  const [activeLayers, setActiveLayers] = useState<Set<CitadelLayerId>>(
    () => new Set(ALL_CITADEL_LAYERS),
  );
  const [selectedId, setSelectedId] = useState<CitadelStructureId>('inner-citadel');
  const [activePreset, setActivePreset] = useState<CitadelCameraPreset>('overview');
  const [dockOpen, setDockOpen] = useState<boolean>(true);
  const [webglError, setWebglError] = useState<boolean>(false);

  const activeLayersRef = useRef<Set<CitadelLayerId>>(activeLayers);
  const selectedIdRef = useRef<CitadelStructureId | null>(selectedId);
  const hoveredIdRef = useRef<CitadelStructureId | null>(null);
  const themeRef = useRef<ThemeMode>(theme);
  const cameraTransitionRef = useRef<{
    active: boolean;
    pos: THREE.Vector3;
    target: THREE.Vector3;
  }>({
    active: false,
    pos: new THREE.Vector3(...CITADEL_CAMERA_PRESETS.overview.position),
    target: new THREE.Vector3(...CITADEL_CAMERA_PRESETS.overview.lookAt),
  });

  const requestRenderRef = useRef<() => void>(() => {});
  const syncSceneRef = useRef<() => void>(() => {});
  const applyThemeRef = useRef<(m: ThemeMode) => void>(() => {});
  const selectStructureFrom3DRef = useRef<(id: CitadelStructureId) => void>(() => {});

  const handleSelectStructure = (id: CitadelStructureId, moveCamera = true) => {
    setSelectedId(id);
    const spec = CITADEL_STRUCTURES.find((s) => s.id === id);
    if (spec) {
      // Ensure the layer of the selected structure is visible
      setActiveLayers((prev) => {
        if (prev.has(spec.layer)) return prev;
        const next = new Set(prev);
        next.add(spec.layer);
        return next;
      });
      if (moveCamera) {
        setActivePreset(spec.cameraPreset);
        const target = resolveCitadelCameraForStructure(
          CITADEL_STRUCTURES,
          id,
          spec.cameraPreset,
        );
        cameraTransitionRef.current = {
          active: true,
          pos: new THREE.Vector3(...target.position),
          target: new THREE.Vector3(...target.lookAt),
        };
      }
    }
    requestRenderRef.current();
  };

  selectStructureFrom3DRef.current = (id: CitadelStructureId) => {
    handleSelectStructure(id, true);
  };

  useEffect(() => {
    activeLayersRef.current = activeLayers;
    syncSceneRef.current();
    requestRenderRef.current();
  }, [activeLayers]);

  useEffect(() => {
    selectedIdRef.current = selectedId;
    syncSceneRef.current();
    requestRenderRef.current();
  }, [selectedId]);

  useEffect(() => {
    themeRef.current = theme;
    applyThemeRef.current(theme);
    requestRenderRef.current();
  }, [theme]);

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
    const height = Math.max(container.clientHeight, 380);

    renderer.setSize(width, height);
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    container.innerHTML = '';
    container.appendChild(renderer.domElement);
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.setAttribute('aria-label', 'Interactive 3D Co Loa Citadel Reconstruction');

    const scene = new THREE.Scene();

    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envTex = pmremGenerator.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = envTex;
    pmremGenerator.dispose();

    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 90);
    camera.position.set(...CITADEL_CAMERA_PRESETS.overview.position);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.target.set(...CITADEL_CAMERA_PRESETS.overview.lookAt);
    controls.enableDamping = !isSoftwareGl;
    controls.dampingFactor = 0.08;
    controls.enablePan = true;
    controls.screenSpacePanning = false;
    controls.minDistance = 1.9;
    controls.maxDistance = 24.0;
    controls.maxPolarAngle = Math.PI * 0.46;
    controls.minPolarAngle = 0.14;
    controls.update();

    // Warm golden sunlight key vs cool atmospheric hemisphere fill
    const hemiLight = new THREE.HemisphereLight(0xd9e8f6, 0x5c4b37, 1.0);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xfff0d4, 2.2);
    keyLight.position.set(12, 16, 10);
    keyLight.castShadow = !isSoftwareGl;
    keyLight.shadow.mapSize.set(1024, 1024);
    keyLight.shadow.camera.near = 2;
    keyLight.shadow.camera.far = 42;
    keyLight.shadow.camera.left = -12;
    keyLight.shadow.camera.right = 12;
    keyLight.shadow.camera.top = 12;
    keyLight.shadow.camera.bottom = -12;
    keyLight.shadow.bias = -0.0005;
    keyLight.shadow.normalBias = 0.025;
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xc2d8f0, 0.75);
    rimLight.position.set(-12, 8, -10);
    scene.add(rimLight);

    const applyTheme = (mode: ThemeMode) => {
      if (mode === 'dark') {
        const sky = new THREE.Color(0x0e1821);
        scene.background = sky;
        scene.fog = new THREE.Fog(0x0e1821, 16, 36);
        hemiLight.intensity = 0.82;
        keyLight.intensity = 2.2;
      } else {
        const sky = new THREE.Color(0xdce9f0);
        scene.background = sky;
        scene.fog = new THREE.Fog(0xdce9f0, 18, 38);
        hemiLight.intensity = 1.08;
        keyLight.intensity = 2.3;
      }
    };
    applyThemeRef.current = applyTheme;
    applyTheme(themeRef.current);

    const textures = createCitadelTextures(renderer.capabilities.getMaxAnisotropy());
    const rig: CoLoaCitadelRig = buildCoLoaCitadel(textures);
    scene.add(rig.root);

    const syncSceneState = () => {
      ALL_CITADEL_LAYERS.forEach((layerId) => {
        rig.layerGroups[layerId].visible = activeLayersRef.current.has(layerId);
      });

      // Reset & apply subtle bronze emissive highlight for selected / hovered structure
      (Object.keys(rig.highlightMaterials) as CitadelStructureId[]).forEach((sid) => {
        const mats = rig.highlightMaterials[sid];
        const isSel = selectedIdRef.current === sid;
        const isHov = hoveredIdRef.current === sid;
        const color = isSel ? _emissiveHighlight : isHov ? _emissiveHover : _emissiveZero;
        mats.forEach((m) => m.emissive.copy(color));
      });

      const activeSpec = CITADEL_STRUCTURES.find((s) => s.id === selectedIdRef.current);
      if (activeSpec && activeLayersRef.current.has(activeSpec.layer)) {
        rig.beaconGroup.visible = true;
        rig.beaconGroup.position.set(
          activeSpec.focusTarget[0],
          0.22,
          activeSpec.focusTarget[2],
        );
      } else {
        rig.beaconGroup.visible = false;
      }
    };
    syncSceneRef.current = syncSceneState;
    syncSceneState();

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    // Raycasting pointer click & throttled hover on architectural elements
    let downX = 0;
    let downY = 0;
    let lastHoverTs = 0;

    const pickStructure = (clientX: number, clientY: number): CitadelStructureId | null => {
      const rect = renderer.domElement.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return null;
      _pointer.x = ((clientX - rect.left) / rect.width) * 2 - 1;
      _pointer.y = -((clientY - rect.top) / rect.height) * 2 + 1;
      _raycaster.setFromCamera(_pointer, camera);

      const visibleTargets = rig.interactables.filter((obj) => {
        let cur: THREE.Object3D | null = obj;
        while (cur) {
          if (!cur.visible) return false;
          cur = cur.parent;
        }
        return true;
      });
      const hits = _raycaster.intersectObjects(visibleTargets, false);
      if (hits.length > 0) {
        const sid = hits[0].object.userData.structureId as CitadelStructureId | undefined;
        return sid ?? null;
      }
      return null;
    };

    const onPointerDown = (e: PointerEvent) => {
      downX = e.clientX;
      downY = e.clientY;
    };

    const onPointerUp = (e: PointerEvent) => {
      const dist = Math.hypot(e.clientX - downX, e.clientY - downY);
      if (dist > 6) return; // Dragged to orbit/pan, not a click
      const picked = pickStructure(e.clientX, e.clientY);
      if (picked) {
        selectStructureFrom3DRef.current(picked);
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      const now = performance.now();
      if (now - lastHoverTs < 70) return;
      lastHoverTs = now;
      const picked = pickStructure(e.clientX, e.clientY);
      if (picked !== hoveredIdRef.current) {
        hoveredIdRef.current = picked;
        renderer.domElement.style.cursor = picked ? 'pointer' : 'grab';
        syncSceneState();
        requestRender();
      }
    };

    renderer.domElement.addEventListener('pointerdown', onPointerDown);
    renderer.domElement.addEventListener('pointerup', onPointerUp);
    renderer.domElement.addEventListener('pointermove', onPointerMove);

    const onControlStart = () => {
      cameraTransitionRef.current.active = false;
    };
    controls.addEventListener('start', onControlStart);

    // Coalesced on-demand renderer with software-WebGL afterDraw fence pacing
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

    function step(dt: number): boolean {
      let keepGoing = false;

      // Subtle water texture drift during camera motion
      rig.waterTexture.offset.x = (rig.waterTexture.offset.x + dt * 0.03) % 1;

      if (cameraTransitionRef.current.active) {
        const factor = isSoftwareGl ? 1 : expDampFactor(7.5, dt);
        _camGoal.copy(cameraTransitionRef.current.pos);
        _targetGoal.copy(cameraTransitionRef.current.target);
        camera.position.lerp(_camGoal, factor);
        controls.target.lerp(_targetGoal, factor);

        if (
          camera.position.distanceTo(_camGoal) < 0.04 &&
          controls.target.distanceTo(_targetGoal) < 0.04
        ) {
          camera.position.copy(_camGoal);
          controls.target.copy(_targetGoal);
          cameraTransitionRef.current.active = false;
        } else {
          keepGoing = true;
        }
      }

      updatingControls = true;
      controls.update();
      updatingControls = false;
      return keepGoing;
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

        const keepGoing = step(dt);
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
    const onControlChange = () => {
      if (!updatingControls) requestRender();
    };
    controls.addEventListener('change', onControlChange);

    const onResize = () => {
      if (!container || disposed) return;
      const w = Math.max(container.clientWidth, 320);
      const h = Math.max(container.clientHeight, 380);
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

    requestRender();

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      window.removeEventListener('resize', onResize);
      renderer.domElement.removeEventListener('pointerdown', onPointerDown);
      renderer.domElement.removeEventListener('pointerup', onPointerUp);
      renderer.domElement.removeEventListener('pointermove', onPointerMove);
      renderer.domElement.removeEventListener('webglcontextlost', onContextLost);
      controls.removeEventListener('start', onControlStart);
      controls.removeEventListener('change', onControlChange);
      controls.dispose();
      rig.dispose();
      textures.dispose();
      envTex.dispose();
      renderer.dispose();
    };
  }, []);

  const handleCameraPreset = (preset: CitadelCameraPreset) => {
    setActivePreset(preset);
    if (preset === 'ramparts') {
      setSelectedId('rampart-cutaway');
      setActiveLayers((prev) => {
        if (prev.has('middle')) return prev;
        const next = new Set(prev);
        next.add('middle');
        return next;
      });
    } else if (preset === 'watergate') {
      setSelectedId('south-watergate');
    } else if (preset === 'inner') {
      setSelectedId('inner-citadel');
    }
    const cfg = CITADEL_CAMERA_PRESETS[preset];
    cameraTransitionRef.current = {
      active: true,
      pos: new THREE.Vector3(...cfg.position),
      target: new THREE.Vector3(...cfg.lookAt),
    };
    requestRenderRef.current();
  };

  const handleToggleLayer = (layer: CitadelLayerId) => {
    setActiveLayers((prev) => toggleCitadelLayer(prev, layer));
  };

  const handleReset = () => {
    setActiveLayers(new Set(ALL_CITADEL_LAYERS));
    setSelectedId('inner-citadel');
    handleCameraPreset('overview');
  };

  const activeSpec =
    CITADEL_STRUCTURES.find((s) => s.id === selectedId) ?? CITADEL_STRUCTURES[2];

  const presetKeys: CitadelCameraPreset[] = ['overview', 'inner', 'watergate', 'ramparts', 'plan'];

  return (
    <section
      id="citadel-3d"
      className="py-16 lg:py-24 border-t border-[#CBE0D6] dark:border-[#1E3137] bg-[#EDF4F0] dark:bg-[#0F191C]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Editorial Chapter Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end mb-8">
          <div className="lg:col-span-8">
            <p className="text-xs font-mono tracking-widest uppercase text-[#146356] dark:text-[#44C0A8]">
              {copy.kicker}
            </p>
            <h2 className="mt-2 text-3xl lg:text-[2.6rem] leading-[1.12] font-semibold text-[#172124] dark:text-[#EFF3F2] tracking-tight">
              {copy.title}
            </h2>
            <p className="mt-3 text-base text-[#465659] dark:text-[#A5B8BC] leading-relaxed max-w-2xl">
              {copy.lead}
            </p>
          </div>
          <div className="lg:col-span-4 lg:text-right">
            <p className="text-xs text-[#54676A] dark:text-[#8BA3A8] leading-relaxed">
              {copy.epistemicDisclaimer}
            </p>
          </div>
        </div>

        {/* Full-Width Unobstructed 3D Archaeological Viewport */}
        <div
          className="relative w-full h-[540px] sm:h-[600px] lg:h-[650px] rounded-md overflow-hidden border border-[#BBD3DA] dark:border-[#243942] bg-[#DCE9F0] dark:bg-[#0E1821]"
          data-testid="citadel-3d-viewport"
          data-selected={selectedId}
          data-preset={activePreset}
          data-layers={Array.from(activeLayers).sort().join(',')}
        >
          <div ref={mountRef} className="w-full h-full" />

          {webglError && (
            <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center bg-[#DCE9F0] dark:bg-[#0E1821]">
              <img
                src="/assets/aistudio/th_nh-c_-loa-h_-n_i-ivivu_24062634.webp"
                alt={copy.title}
                referrerPolicy="no-referrer"
                className="max-h-[380px] rounded-sm object-contain mb-4 border border-[#BBD3DA] dark:border-[#243942]"
              />
              <p className="text-sm text-[#465659] dark:text-[#A5B8BC] max-w-md">
                {copy.epistemicDisclaimer}
              </p>
            </div>
          )}

          {/* Minimal Top-Left Navigation Guidance & Compact Engineering Key (zero backdrop-filter over WebGL) */}
          <div className="pointer-events-none absolute top-3.5 left-3.5 z-10 max-w-lg">
            <div className="px-3.5 py-2 rounded-sm bg-[#F8FBF9]/94 dark:bg-[#101B21]/94 border border-[#BBD3DA] dark:border-[#243942]">
              <p className="text-[11px] font-mono tabular-nums text-[#146356] dark:text-[#44C0A8]">
                CO LOA 3D · 18 BASTIONS · 3 MOATS · STRATIGRAPHIC CUTAWAY
              </p>
              <p className="text-xs text-[#465659] dark:text-[#A5B8BC] mt-0.5">
                {copy.controlsHint}
              </p>
              {activeLayers.has('engineering') && (
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mt-1.5 pt-1.5 border-t border-[#D2E2E6] dark:border-[#21333B] text-[11px] text-[#28393E] dark:text-[#CEE0E4]">
                  <span className="inline-flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-xs bg-[#C48418] dark:bg-[#E8B857]" aria-hidden="true" />
                    <span>{lang === 'vi' ? 'Chéo sườn 18 ụ' : lang === 'fr' ? 'Tir croisé (18)' : 'Bastion crossfire'}</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-xs bg-[#B33224] dark:bg-[#EE6E5E]" aria-hidden="true" />
                    <span>{lang === 'vi' ? 'Cửa lệch trục' : lang === 'fr' ? 'Portes décalées' : 'Gate deflection'}</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-xs bg-[#1C4E78] dark:bg-[#63AFE6]" aria-hidden="true" />
                    <span>{lang === 'vi' ? 'Thủy lưu hào' : lang === 'fr' ? 'Flux d’eau' : 'Hydraulic flow'}</span>
                  </span>
                </div>
              )}
            </div>
          </div>

          {/* Collapsible Bottom Control Dock (solid/rgba surface, single clean panel) */}
          <div className="absolute bottom-3 left-1/2 -translate-x-1/2 z-20 w-[min(1080px,calc(100%-24px))] flex flex-col items-center">
            <button
              type="button"
              onClick={() => setDockOpen((v) => !v)}
              className="mb-1.5 inline-flex items-center gap-1.5 px-3 py-1 text-xs font-medium rounded-sm border border-[#BBD3DA] dark:border-[#263C45] bg-[#F8FBF9]/96 dark:bg-[#101B21]/96 text-[#172124] dark:text-[#EFF3F2] hover:border-[#146356] dark:hover:border-[#44C0A8] transition-colors cursor-pointer"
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
              <div className="w-full rounded-sm border border-[#BBD3DA] dark:border-[#263C45] bg-[#F8FBF9]/96 dark:bg-[#101B21]/96 px-3.5 py-2.5 shadow-md space-y-2">
                {/* Row 1: Camera Presets + Reset */}
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-1">
                    <span className="inline-flex items-center gap-1 text-xs text-[#54676A] dark:text-[#8BA3A8] mr-1">
                      <Camera className="w-3.5 h-3.5 text-[#146356] dark:text-[#44C0A8]" aria-hidden="true" />
                    </span>
                    {presetKeys.map((preset) => {
                      const active = activePreset === preset;
                      return (
                        <button
                          key={preset}
                          type="button"
                          onClick={() => handleCameraPreset(preset)}
                          className={`px-2.5 py-1 text-xs font-medium rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                            active
                              ? 'bg-[#B33224] dark:bg-[#E5B454] text-[#FFFFFF] dark:text-[#10161B]'
                              : 'bg-[#E2ECEA] dark:bg-[#1A2A32] text-[#172124] dark:text-[#DFECEB] hover:bg-[#D2E2DF] dark:hover:bg-[#233842]'
                          }`}
                        >
                          {copy.presets[preset]}
                        </button>
                      );
                    })}
                  </div>

                  <button
                    type="button"
                    onClick={handleReset}
                    aria-label={copy.resetView}
                    title={copy.resetView}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs rounded-sm border border-[#BBD3DA] dark:border-[#263C45] text-[#465659] dark:text-[#A5B8BC] hover:text-[#172124] dark:hover:text-[#EFF3F2] hover:border-[#146356] dark:hover:border-[#44C0A8] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{copy.resetView}</span>
                  </button>
                </div>

                {/* Row 2: Color-Coded Architectural Layer Toggles */}
                <div className="flex flex-wrap items-center gap-1.5 pt-2 border-t border-[#D2E2E6] dark:border-[#20323A]">
                  <span className="inline-flex items-center gap-1 text-xs text-[#54676A] dark:text-[#8BA3A8] mr-1">
                    <Layers className="w-3.5 h-3.5 text-[#1C4E78] dark:text-[#63AFE6]" aria-hidden="true" />
                    <span>{copy.layersLabel}:</span>
                  </span>
                  {ALL_CITADEL_LAYERS.map((layer) => {
                    const enabled = activeLayers.has(layer);
                    const palette = LAYER_BADGE_STYLES[layer];
                    return (
                      <button
                        key={layer}
                        type="button"
                        aria-pressed={enabled}
                        onClick={() => handleToggleLayer(layer)}
                        className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium rounded-sm border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                          enabled
                            ? palette.active
                            : 'border-[#C8D8DC] dark:border-[#243740] text-[#6A7D80] dark:text-[#748B90] opacity-75 hover:opacity-100'
                        }`}
                      >
                        <span
                          className={`w-2 h-2 rounded-full shrink-0 ${enabled ? palette.dot : 'bg-[#94A5A8] dark:bg-[#495F66]'}`}
                          aria-hidden="true"
                        />
                        <Eye className="w-3 h-3 opacity-80" aria-hidden="true" />
                        <span>{copy.layers[layer]}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Below-Viewport Curatorial Architectural Index & Epistemic Dossier (asymmetric 5/7 editorial layout) */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Selectable Architectural Structures Index */}
          <div className="lg:col-span-5">
            <div className="flex items-center justify-between pb-3 border-b border-[#C5DAD0] dark:border-[#22373C]">
              <h3 className="text-xs font-mono uppercase tracking-widest text-[#146356] dark:text-[#44C0A8]">
                {copy.indexHeading}
              </h3>
              <Compass className="w-4 h-4 text-[#B87D1E] dark:text-[#E8B857]" aria-hidden="true" />
            </div>
            <div className="divide-y divide-[#D4E4DC] dark:divide-[#1D3035]">
              {CITADEL_STRUCTURES.map((item, idx) => {
                const isSelected = item.id === activeSpec.id;
                const layerDot = LAYER_BADGE_STYLES[item.layer].dot;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleSelectStructure(item.id, true)}
                    aria-pressed={isSelected}
                    className={`w-full text-left py-3 px-2.5 flex items-baseline justify-between gap-3 transition-colors cursor-pointer ${
                      isSelected
                        ? 'bg-[#DCECE5] dark:bg-[#17292E] text-[#142024] dark:text-[#EFF5F4]'
                        : 'text-[#465659] dark:text-[#9EB3B7] hover:bg-[#E4F0EA] dark:hover:bg-[#142327]'
                    }`}
                  >
                    <span className="flex items-center gap-2.5 min-w-0">
                      <span className={`w-2 h-2 rounded-full shrink-0 ${layerDot}`} aria-hidden="true" />
                      <span className="font-mono text-xs tabular-nums text-[#B33224] dark:text-[#E8B857] shrink-0">
                        0{idx + 1}
                      </span>
                      <span className="text-sm font-medium truncate">{item.title[lang]}</span>
                    </span>
                    <span className="text-[11px] font-mono text-[#5B7074] dark:text-[#869EA3] shrink-0">
                      {copy.epistemicShort[item.epistemic]}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Selected Architectural Dossier — Explicit Evidence vs Reconstruction */}
          <div className="lg:col-span-7 pt-1 lg:pl-6 lg:border-l border-[#C5DAD0] dark:border-[#22373C]">
            <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-[#146356] dark:text-[#44C0A8]">
              <span>{copy.epistemicLabels[activeSpec.epistemic]}</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums text-[#B87D1E] dark:text-[#E8B857]">
                {activeSpec.dimensions}
              </span>
            </div>

            <h3 className="mt-2.5 text-2xl sm:text-3xl font-semibold text-[#172124] dark:text-[#EFF3F2]">
              {activeSpec.title[lang]}
            </h3>
            <p className="mt-1 text-sm font-serif italic text-[#4D6166] dark:text-[#96AEB3]">
              {activeSpec.subtitle[lang]}
            </p>

            <p className="mt-5 text-base text-[#2D3B3F] dark:text-[#CFE0E3] leading-relaxed">
              {activeSpec.description[lang]}
            </p>

            <dl className="mt-6 pt-5 border-t border-[#C5DAD0] dark:border-[#22373C] grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="p-4 rounded-sm bg-[#E4F0F4]/80 dark:bg-[#12222C] border border-[#C2DAE4] dark:border-[#1F3A4A]">
                <dt className="flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-[#1C4E78] dark:text-[#63AFE6]">
                  <Info className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{copy.evidenceHeading}</span>
                </dt>
                <dd className="mt-2 text-sm text-[#31444D] dark:text-[#C5D8E2] leading-relaxed">
                  {activeSpec.evidenceNote[lang]}
                </dd>
              </div>
              <div className="p-4 rounded-sm bg-[#F5EAE6]/80 dark:bg-[#241717] border border-[#E6CEC6] dark:border-[#422726]">
                <dt className="text-xs font-mono uppercase tracking-wider text-[#B33224] dark:text-[#EE6E5E]">
                  {copy.reconstructionHeading}
                </dt>
                <dd className="mt-2 text-sm text-[#4A3633] dark:text-[#DFCCC8] leading-relaxed">
                  {activeSpec.reconstructionNote[lang]}
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
