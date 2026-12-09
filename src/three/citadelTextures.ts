import * as THREE from 'three';

export interface CitadelTextureSet {
  terrainAlbedo: THREE.CanvasTexture;
  terrainBump: THREE.CanvasTexture;
  rammedEarthAlbedo: THREE.CanvasTexture;
  rammedEarthBump: THREE.CanvasTexture;
  strataCutawayAlbedo: THREE.CanvasTexture;
  strataCutawayBump: THREE.CanvasTexture;
  waterAlbedo: THREE.CanvasTexture;
  terracottaRoofAlbedo: THREE.CanvasTexture;
  terracottaRoofBump: THREE.CanvasTexture;
  stonePathAlbedo: THREE.CanvasTexture;
  stonePathBump: THREE.CanvasTexture;
  timberAlbedo: THREE.CanvasTexture;
  dispose: () => void;
}

function makeCanvas(w: number, h: number): [HTMLCanvasElement, CanvasRenderingContext2D] {
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d')!;
  return [canvas, ctx];
}

function toTexture(
  canvas: HTMLCanvasElement,
  anisotropy: number,
  isColor: boolean,
  rx = 1,
  ry = 1,
): THREE.CanvasTexture {
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(rx, ry);
  tex.anisotropy = anisotropy;
  if (isColor) {
    tex.colorSpace = THREE.SRGBColorSpace;
  }
  tex.needsUpdate = true;
  return tex;
}

export function createCitadelTextures(maxAnisotropy: number): CitadelTextureSet {
  const aniso = Math.max(1, Math.min(maxAnisotropy, 8));

  // 1. Alluvial terrace terrain (calm matte Red River delta loam with subtle organic soil tonal washes)
  const [tCanvas, tCtx] = makeCanvas(512, 512);
  tCtx.fillStyle = '#B7BC9B';
  tCtx.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 520; i++) {
    const x = (i * 137) % 512;
    const y = (i * 211) % 512;
    const r = 16 + (i % 42);
    tCtx.fillStyle =
      i % 4 === 0
        ? 'rgba(142, 154, 114, 0.14)'
        : i % 4 === 1
          ? 'rgba(198, 190, 160, 0.13)'
          : i % 4 === 2
            ? 'rgba(122, 134, 98, 0.11)'
            : 'rgba(176, 165, 134, 0.10)';
    tCtx.beginPath();
    tCtx.arc(x, y, r, 0, Math.PI * 2);
    tCtx.fill();
  }
  const terrainAlbedo = toTexture(tCanvas, aniso, true, 3, 3);

  const [tbCanvas, tbCtx] = makeCanvas(256, 256);
  tbCtx.fillStyle = '#808080';
  tbCtx.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 720; i++) {
    const x = (i * 67) % 256;
    const y = (i * 113) % 256;
    const shade = 102 + ((i * 19) % 52);
    tbCtx.fillStyle = `rgb(${shade},${shade},${shade})`;
    tbCtx.fillRect(x, y, 4, 4);
  }
  const terrainBump = toTexture(tbCanvas, aniso, false, 6, 6);

  // 2. Layered rammed-earth rampart texture:
  //    Top turf crest -> compacted ochre/laterite clay strata -> basal river-stone revetment footing
  const [eCanvas, eCtx] = makeCanvas(512, 256);
  const earthGrad = eCtx.createLinearGradient(0, 0, 0, 256);
  earthGrad.addColorStop(0.0, '#627347'); // grassy parapet crest
  earthGrad.addColorStop(0.16, '#768352'); // upper turf shoulder
  earthGrad.addColorStop(0.24, '#A8865A'); // upper compacted yellow clay
  earthGrad.addColorStop(0.46, '#936B42'); // mid lateritic loam strata
  earthGrad.addColorStop(0.68, '#7C5736'); // dense rammed brown clay
  earthGrad.addColorStop(0.79, '#6C5E4E'); // transition to stone revetment
  earthGrad.addColorStop(1.0, '#5E564A'); // basal river-cobble & stone footing
  eCtx.fillStyle = earthGrad;
  eCtx.fillRect(0, 0, 512, 256);

  // Fine compacted rammed-earth strata lines ("kỹ thuật đầm nện phân lớp")
  for (let i = 0; i < 34; i++) {
    const y = 52 + (i / 34) * 148;
    eCtx.strokeStyle =
      i % 3 === 0
        ? 'rgba(54, 34, 18, 0.28)'
        : i % 3 === 1
          ? 'rgba(226, 198, 152, 0.22)'
          : 'rgba(132, 62, 36, 0.18)';
    eCtx.lineWidth = 2 + (i % 2);
    eCtx.beginPath();
    eCtx.moveTo(0, y);
    eCtx.bezierCurveTo(170, y + 2.5, 340, y - 2.5, 512, y);
    eCtx.stroke();
  }

  // Basal stone revetment blocks along the bottom 22% (kè đá tảng chân thành)
  for (let row = 0; row < 3; row++) {
    const by = 202 + row * 18;
    for (let x = 0; x < 512; x += 28) {
      const ox = x + (row % 2 === 0 ? 0 : 14);
      const w = 22 + ((x + row * 7) % 6);
      const h = 13 + ((x + row * 3) % 4);
      eCtx.fillStyle =
        (x + row) % 3 === 0 ? '#787166' : (x + row) % 3 === 1 ? '#8C8476' : '#686156';
      eCtx.fillRect(ox % 512, by, w, h);
      eCtx.strokeStyle = 'rgba(38, 32, 26, 0.55)';
      eCtx.lineWidth = 1.5;
      eCtx.strokeRect(ox % 512, by, w, h);
    }
  }
  const rammedEarthAlbedo = toTexture(eCanvas, aniso, true, 12, 1);

  const [ebCanvas, ebCtx] = makeCanvas(256, 128);
  ebCtx.fillStyle = '#808080';
  ebCtx.fillRect(0, 0, 256, 128);
  for (let i = 0; i < 32; i++) {
    const y = 24 + (i / 32) * 76;
    const v = 92 + ((i * 29) % 72);
    ebCtx.strokeStyle = `rgb(${v},${v},${v})`;
    ebCtx.lineWidth = 2;
    ebCtx.beginPath();
    ebCtx.moveTo(0, y);
    ebCtx.lineTo(256, y);
    ebCtx.stroke();
  }
  // Stone revetment relief at base
  for (let y = 100; y < 128; y += 9) {
    for (let x = 0; x < 256; x += 14) {
      ebCtx.fillStyle = '#B8B8B8';
      ebCtx.fillRect(x + 1, y + 1, 11, 7);
    }
  }
  const rammedEarthBump = toTexture(ebCanvas, aniso, false, 12, 1);

  // 2B. Archaeological Stratigraphic Cross-Section Texture (2007-2008 Thành Trung trench!)
  // Shows real excavated strata: grass turf -> upper laterite clay -> broken ceramic/tile binder vein
  // -> alternating compacted clay/sand layers -> heavy river-stone basal footing
  const [csCanvas, csCtx] = makeCanvas(512, 256);
  // Top turf
  csCtx.fillStyle = '#5F7343';
  csCtx.fillRect(0, 0, 512, 24);
  // Layer 1: Upper compacted yellow-ochre clay (late phase)
  csCtx.fillStyle = '#B68E57';
  csCtx.fillRect(0, 24, 512, 46);
  // Layer 2: Compacted reddish laterite loam + terracotta ceramic shard binder vein
  csCtx.fillStyle = '#9A5438';
  csCtx.fillRect(0, 70, 512, 34);
  for (let i = 0; i < 65; i++) {
    const sx = (i * 37) % 500;
    const sy = 76 + ((i * 17) % 22);
    csCtx.fillStyle = i % 2 === 0 ? '#D46E4A' : '#E2C69B';
    csCtx.fillRect(sx, sy, 8 + (i % 6), 3);
  }
  // Layer 3: Alternating rammed clay & fine alluvial sand bands (core Âu Lạc phase)
  for (let band = 0; band < 7; band++) {
    const by = 104 + band * 14;
    csCtx.fillStyle = band % 2 === 0 ? '#8B6843' : '#C6A876';
    csCtx.fillRect(0, by, 512, 14);
    csCtx.strokeStyle = 'rgba(48, 30, 15, 0.35)';
    csCtx.lineWidth = 1.5;
    csCtx.beginPath();
    csCtx.moveTo(0, by);
    csCtx.lineTo(512, by);
    csCtx.stroke();
  }
  // Layer 4: Basal dark clay & stone boulder footing ("kè đá tảng chống lún")
  csCtx.fillStyle = '#4B3E31';
  csCtx.fillRect(0, 202, 512, 54);
  for (let i = 0; i < 36; i++) {
    const bx = 10 + (i * 41) % 490;
    const by = 212 + ((i * 19) % 34);
    const rx = 12 + (i % 10);
    const ry = 7 + (i % 5);
    csCtx.fillStyle = i % 3 === 0 ? '#918A7E' : i % 3 === 1 ? '#7B7468' : '#A8A092';
    csCtx.beginPath();
    csCtx.ellipse(bx, by, rx, ry, (i % 5) * 0.12, 0, Math.PI * 2);
    csCtx.fill();
    csCtx.strokeStyle = 'rgba(28, 22, 16, 0.65)';
    csCtx.lineWidth = 1.5;
    csCtx.stroke();
  }
  const strataCutawayAlbedo = toTexture(csCanvas, aniso, true, 1, 1);

  const [csbCanvas, csbCtx] = makeCanvas(256, 128);
  csbCtx.fillStyle = '#808080';
  csbCtx.fillRect(0, 0, 256, 128);
  for (let y = 12; y < 100; y += 7) {
    csbCtx.fillStyle = y % 14 === 0 ? '#9D9D9D' : '#686868';
    csbCtx.fillRect(0, y, 256, 4);
  }
  for (let i = 0; i < 28; i++) {
    csbCtx.fillStyle = '#D4D4D4';
    csbCtx.beginPath();
    csbCtx.ellipse(8 + (i * 23) % 240, 108 + (i % 14), 7, 4, 0, 0, Math.PI * 2);
    csbCtx.fill();
  }
  const strataCutawayBump = toTexture(csbCanvas, aniso, false, 1, 1);

  // 3. Jade-teal hydraulic moat & Hoàng Giang water surface with crisp directional current ripples
  const [wCanvas, wCtx] = makeCanvas(256, 256);
  const waterGrad = wCtx.createLinearGradient(0, 0, 0, 256);
  waterGrad.addColorStop(0, '#305B67');
  waterGrad.addColorStop(0.18, '#3E7280');
  waterGrad.addColorStop(0.5, '#467D8C');
  waterGrad.addColorStop(0.82, '#3E7280');
  waterGrad.addColorStop(1, '#305B67');
  wCtx.fillStyle = waterGrad;
  wCtx.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 110; i++) {
    const y = (i / 110) * 256;
    wCtx.strokeStyle = i % 2 === 0 ? 'rgba(155, 210, 222, 0.22)' : 'rgba(22, 48, 56, 0.24)';
    wCtx.lineWidth = 1.4;
    wCtx.beginPath();
    wCtx.moveTo(0, y);
    wCtx.bezierCurveTo(85, y + Math.sin(i * 0.5) * 4, 170, y - Math.cos(i * 0.4) * 4, 256, y);
    wCtx.stroke();
  }
  const waterAlbedo = toTexture(wCanvas, aniso, true, 10, 1);

  // 4. Terracotta tubular tile roof texture (authentic ngói ống Cổ Loa ridges & horizontal overlaps)
  const [rCanvas, rCtx] = makeCanvas(256, 256);
  rCtx.fillStyle = '#9D432C';
  rCtx.fillRect(0, 0, 256, 256);
  for (let x = 0; x < 256; x += 12) {
    rCtx.fillStyle = 'rgba(54, 18, 10, 0.44)';
    rCtx.fillRect(x, 0, 3, 256);
    rCtx.fillStyle = 'rgba(228, 138, 98, 0.28)';
    rCtx.fillRect(x + 3, 0, 4, 256);
    rCtx.fillStyle = 'rgba(138, 52, 32, 0.22)';
    rCtx.fillRect(x + 7, 0, 5, 256);
  }
  for (let y = 0; y < 256; y += 22) {
    rCtx.fillStyle = 'rgba(38, 12, 6, 0.34)';
    rCtx.fillRect(0, y, 256, 2.5);
    rCtx.fillStyle = 'rgba(235, 165, 124, 0.16)';
    rCtx.fillRect(0, y + 2.5, 256, 1.5);
  }
  const terracottaRoofAlbedo = toTexture(rCanvas, aniso, true, 3, 2);

  const [rbCanvas, rbCtx] = makeCanvas(128, 128);
  rbCtx.fillStyle = '#707070';
  rbCtx.fillRect(0, 0, 128, 128);
  for (let x = 0; x < 128; x += 6) {
    rbCtx.fillStyle = '#C8C8C8';
    rbCtx.fillRect(x + 1, 0, 3, 128);
  }
  for (let y = 0; y < 128; y += 11) {
    rbCtx.fillStyle = '#383838';
    rbCtx.fillRect(0, y, 128, 1.5);
  }
  const terracottaRoofBump = toTexture(rbCanvas, aniso, false, 3, 2);

  // 5. Laterite & stone courtyard paving + retaining wall masonry
  const [sCanvas, sCtx] = makeCanvas(256, 256);
  sCtx.fillStyle = '#C4B7A1';
  sCtx.fillRect(0, 0, 256, 256);
  for (let y = 0; y < 256; y += 24) {
    for (let x = 0; x < 256; x += 32) {
      const ox = x + ((y / 24) % 2 === 0 ? 0 : 16);
      const shade = ((x * 7 + y * 13) % 3);
      sCtx.fillStyle = shade === 0 ? '#C9BDA7' : shade === 1 ? '#BBAE97' : '#C1B39C';
      sCtx.fillRect(ox % 256, y, 31, 23);
      sCtx.strokeStyle = 'rgba(84, 74, 60, 0.42)';
      sCtx.lineWidth = 1.5;
      sCtx.strokeRect(ox % 256, y, 31, 23);
    }
  }
  const stonePathAlbedo = toTexture(sCanvas, aniso, true, 4, 4);

  const [sbCanvas, sbCtx] = makeCanvas(128, 128);
  sbCtx.fillStyle = '#505050';
  sbCtx.fillRect(0, 0, 128, 128);
  for (let y = 0; y < 128; y += 12) {
    for (let x = 0; x < 128; x += 16) {
      const ox = x + ((y / 12) % 2 === 0 ? 0 : 8);
      sbCtx.fillStyle = '#B8B8B8';
      sbCtx.fillRect((ox % 128) + 1, y + 1, 14, 10);
    }
  }
  const stonePathBump = toTexture(sbCanvas, aniso, false, 4, 4);

  // 6. Aged Vietnamese Ironwood (Gỗ Lim) timber grain for columns, lintels, bridges & war canoes
  const [wdCanvas, wdCtx] = makeCanvas(256, 256);
  wdCtx.fillStyle = '#512B1C';
  wdCtx.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 64; i++) {
    const x = (i / 64) * 256;
    wdCtx.strokeStyle = i % 2 === 0 ? 'rgba(32, 14, 8, 0.36)' : 'rgba(122, 72, 46, 0.24)';
    wdCtx.lineWidth = 2;
    wdCtx.beginPath();
    wdCtx.moveTo(x, 0);
    wdCtx.bezierCurveTo(x + 4, 85, x - 4, 170, x, 256);
    wdCtx.stroke();
  }
  const timberAlbedo = toTexture(wdCanvas, aniso, true, 2, 2);

  return {
    terrainAlbedo,
    terrainBump,
    rammedEarthAlbedo,
    rammedEarthBump,
    strataCutawayAlbedo,
    strataCutawayBump,
    waterAlbedo,
    terracottaRoofAlbedo,
    terracottaRoofBump,
    stonePathAlbedo,
    stonePathBump,
    timberAlbedo,
    dispose: () => {
      terrainAlbedo.dispose();
      terrainBump.dispose();
      rammedEarthAlbedo.dispose();
      rammedEarthBump.dispose();
      strataCutawayAlbedo.dispose();
      strataCutawayBump.dispose();
      waterAlbedo.dispose();
      terracottaRoofAlbedo.dispose();
      terracottaRoofBump.dispose();
      stonePathAlbedo.dispose();
      stonePathBump.dispose();
      timberAlbedo.dispose();
    },
  };
}
