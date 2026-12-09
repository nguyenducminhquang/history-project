import * as THREE from 'three';

export interface CrossbowTextureSet {
  woodAlbedo: THREE.CanvasTexture;
  woodBump: THREE.CanvasTexture;
  stockTrimAlbedo: THREE.CanvasTexture;
  bowProdAlbedo: THREE.CanvasTexture;
  bowProdBump: THREE.CanvasTexture;
  arrowShaftAlbedo: THREE.CanvasTexture;
  hempRopeAlbedo: THREE.CanvasTexture;
  bronzeBump: THREE.CanvasTexture;
  contactShadowMap: THREE.CanvasTexture;
  targetFaceAlbedo: THREE.CanvasTexture;
  dispose: () => void;
}

function makeCanvas(w: number, h: number): [HTMLCanvasElement, CanvasRenderingContext2D] {
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d')!;
  return [canvas, ctx];
}

function configureTexture(
  canvas: HTMLCanvasElement,
  anisotropy: number,
  isColor: boolean,
  repeatX = 1,
  repeatY = 1,
): THREE.CanvasTexture {
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(repeatX, repeatY);
  tex.anisotropy = anisotropy;
  if (isColor) {
    tex.colorSpace = THREE.SRGBColorSpace;
  }
  tex.needsUpdate = true;
  return tex;
}

export function createCrossbowTextures(maxAnisotropy: number): CrossbowTextureSet {
  const aniso = Math.max(1, Math.min(maxAnisotropy, 8));

  // 1. Dark reddish-brown lacquered hardwood grain (stock & stand)
  const [woodCanvas, wCtx] = makeCanvas(512, 512);
  wCtx.fillStyle = '#5B291B';
  wCtx.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 160; i++) {
    const y = (i / 160) * 512;
    const tone = i % 3 === 0 ? 'rgba(35, 14, 9, 0.32)' : 'rgba(122, 56, 33, 0.22)';
    wCtx.strokeStyle = tone;
    wCtx.lineWidth = 1.5 + (i % 4);
    wCtx.beginPath();
    wCtx.moveTo(0, y);
    wCtx.bezierCurveTo(
      170,
      y + Math.sin(i * 0.4) * 6,
      340,
      y - Math.cos(i * 0.35) * 6,
      512,
      y,
    );
    wCtx.stroke();
  }
  const woodAlbedo = configureTexture(woodCanvas, aniso, true, 1, 2);

  // Wood bump map (linear)
  const [woodBumpCanvas, wbCtx] = makeCanvas(256, 256);
  wbCtx.fillStyle = '#808080';
  wbCtx.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 120; i++) {
    const y = (i / 120) * 256;
    const v = 100 + ((i * 37) % 55);
    wbCtx.strokeStyle = `rgb(${v},${v},${v})`;
    wbCtx.lineWidth = 1.4;
    wbCtx.beginPath();
    wbCtx.moveTo(0, y);
    wbCtx.lineTo(256, y + Math.sin(i) * 2);
    wbCtx.stroke();
  }
  const woodBump = configureTexture(woodBumpCanvas, aniso, false, 1, 2);

  // 2. Painted folk geometric border along stock edges (matching attached photo)
  const [trimCanvas, tCtx] = makeCanvas(512, 128);
  tCtx.fillStyle = '#3C1B12';
  tCtx.fillRect(0, 0, 512, 128);
  // Gold top and bottom pin-stripes
  tCtx.fillStyle = '#D9A438';
  tCtx.fillRect(0, 8, 512, 8);
  tCtx.fillRect(0, 112, 512, 8);
  // Repeating triangular / scalloped Dong Son motif in crimson, ochre, dark-green, ivory dots
  const step = 32;
  for (let x = 0; x < 512; x += step) {
    // Crimson triangle
    tCtx.fillStyle = '#A8261B';
    tCtx.beginPath();
    tCtx.moveTo(x, 108);
    tCtx.lineTo(x + step / 2, 24);
    tCtx.lineTo(x + step, 108);
    tCtx.closePath();
    tCtx.fill();

    // Inner dark teal/green scallop
    tCtx.fillStyle = '#1E4638';
    tCtx.beginPath();
    tCtx.arc(x + step / 2, 84, 9, 0, Math.PI * 2);
    tCtx.fill();

    // Yellow-gold dot inside
    tCtx.fillStyle = '#E5B94C';
    tCtx.beginPath();
    tCtx.arc(x + step / 2, 84, 4, 0, Math.PI * 2);
    tCtx.fill();

    // Ivory dot near apex
    tCtx.fillStyle = '#EDE3C8';
    tCtx.beginPath();
    tCtx.arc(x + step / 2, 42, 3, 0, Math.PI * 2);
    tCtx.fill();
  }
  const stockTrimAlbedo = configureTexture(trimCanvas, aniso, true, 3, 1);

  // 3. Pale bamboo/ivory composite bow prod with painted black/crimson/ochre bands (matching photo!)
  const [bowCanvas, bCtx] = makeCanvas(1024, 256);
  // Pale aged bamboo cream base
  const grad = bCtx.createLinearGradient(0, 0, 0, 256);
  grad.addColorStop(0, '#DFD3AD');
  grad.addColorStop(0.5, '#E9DFC0');
  grad.addColorStop(1, '#CBB98A');
  bCtx.fillStyle = grad;
  bCtx.fillRect(0, 0, 1024, 256);

  // Subtle organic bamboo fiber streaks & mottling
  for (let i = 0; i < 240; i++) {
    const y = (i / 240) * 256;
    bCtx.strokeStyle = i % 2 === 0 ? 'rgba(130, 102, 62, 0.14)' : 'rgba(255, 248, 228, 0.18)';
    bCtx.lineWidth = 1.2;
    bCtx.beginPath();
    bCtx.moveTo(0, y);
    bCtx.lineTo(1024, y);
    bCtx.stroke();
  }

  // Paint decorative stripes along limb (u = 0 at center, u = 1 at tip)
  const drawBand = (uStart: number, uWidth: number, color: string) => {
    bCtx.fillStyle = color;
    bCtx.fillRect(uStart * 1024, 0, uWidth * 1024, 256);
  };

  // Near-center colored collars
  drawBand(0.06, 0.015, '#D8A234');
  drawBand(0.08, 0.018, '#9B2219');
  drawBand(0.102, 0.014, '#1B1A18');

  // Mid-limb polychrome bands (matching visible red/gold/black stripes on the photo)
  drawBand(0.28, 0.022, '#9B2219');
  drawBand(0.305, 0.016, '#D8A234');
  drawBand(0.324, 0.024, '#1A1918');
  drawBand(0.352, 0.014, '#9B2219');

  // Outer-limb tribal rhythmic dark/red/yellow stripes toward the bow tip
  for (let k = 0; k < 8; k++) {
    const baseU = 0.56 + k * 0.044;
    drawBand(baseU, 0.016, '#1D1B18');
    drawBand(baseU + 0.018, 0.012, k % 2 === 0 ? '#A5271C' : '#D49E32');
  }
  // Tip reinforcement dark cap
  drawBand(0.94, 0.06, '#5A3A24');

  const bowProdAlbedo = configureTexture(bowCanvas, aniso, true, 1, 1);

  // Bow bump map
  const [bowBumpCanvas, bbCtx] = makeCanvas(512, 128);
  bbCtx.fillStyle = '#808080';
  bbCtx.fillRect(0, 0, 512, 128);
  for (let i = 0; i < 80; i++) {
    bbCtx.strokeStyle = i % 2 === 0 ? '#6A6A6A' : '#969696';
    bbCtx.lineWidth = 1.5;
    bbCtx.beginPath();
    bbCtx.moveTo(0, (i / 80) * 128);
    bbCtx.lineTo(512, (i / 80) * 128);
    bbCtx.stroke();
  }
  const bowProdBump = configureTexture(bowBumpCanvas, aniso, false, 1, 1);

  // 4. Banded arrow shaft texture (red-brown & black shafts with crisp white/red rings as seen in photo)
  const [arrowCanvas, aCtx] = makeCanvas(512, 64);
  aCtx.fillStyle = '#6B241A';
  aCtx.fillRect(0, 0, 512, 64);
  const ringPositions = [0.12, 0.28, 0.45, 0.62, 0.78, 0.88];
  ringPositions.forEach((p, idx) => {
    const x = p * 512;
    aCtx.fillStyle = '#191716';
    aCtx.fillRect(x - 10, 0, 20, 64);
    aCtx.fillStyle = '#F0EAE0';
    aCtx.fillRect(x - 5, 0, 3, 64);
    aCtx.fillRect(x + 2, 0, 3, 64);
    if (idx % 2 === 0) {
      aCtx.fillStyle = '#C63827';
      aCtx.fillRect(x + 12, 0, 14, 64);
    }
  });
  const arrowShaftAlbedo = configureTexture(arrowCanvas, aniso, true, 1, 1);

  // 5. Braided hemp rope texture (bowstring & limb lashings)
  const [ropeCanvas, rCtx] = makeCanvas(256, 256);
  rCtx.fillStyle = '#B89E74';
  rCtx.fillRect(0, 0, 256, 256);
  rCtx.strokeStyle = '#7E6744';
  rCtx.lineWidth = 6;
  for (let i = -256; i < 512; i += 18) {
    rCtx.beginPath();
    rCtx.moveTo(i, 0);
    rCtx.lineTo(i + 256, 256);
    rCtx.stroke();
  }
  rCtx.strokeStyle = 'rgba(232, 214, 178, 0.45)';
  rCtx.lineWidth = 3;
  for (let i = -256; i < 512; i += 18) {
    rCtx.beginPath();
    rCtx.moveTo(i + 5, 0);
    rCtx.lineTo(i + 261, 256);
    rCtx.stroke();
  }
  const hempRopeAlbedo = configureTexture(ropeCanvas, aniso, true, 6, 1);

  // 6. Cast antique bronze micro-relief bump map
  const [bronzeCanvas, brCtx] = makeCanvas(256, 256);
  brCtx.fillStyle = '#808080';
  brCtx.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 1600; i++) {
    const x = (i * 73) % 256;
    const y = (i * 137) % 256;
    const shade = 100 + ((i * 29) % 56);
    brCtx.fillStyle = `rgb(${shade},${shade},${shade})`;
    brCtx.fillRect(x, y, 2, 2);
  }
  const bronzeBump = configureTexture(bronzeCanvas, aniso, false, 2, 2);

  // 7. Radial soft contact shadow texture
  const [shadowCanvas, sCtx] = makeCanvas(256, 256);
  const radGrad = sCtx.createRadialGradient(128, 128, 10, 128, 128, 124);
  radGrad.addColorStop(0, 'rgba(15, 11, 8, 0.65)');
  radGrad.addColorStop(0.5, 'rgba(15, 11, 8, 0.25)');
  radGrad.addColorStop(1, 'rgba(15, 11, 8, 0)');
  sCtx.fillStyle = radGrad;
  sCtx.fillRect(0, 0, 256, 256);
  const contactShadowMap = new THREE.CanvasTexture(shadowCanvas);
  contactShadowMap.colorSpace = THREE.SRGBColorSpace;
  contactShadowMap.needsUpdate = true;

  // 8. Archaic woven-straw & painted wood archery target face (concentric ochre/vermilion/ebony rings)
  const [targetCanvas, tgCtx] = makeCanvas(512, 512);
  const cx = 256;
  const cy = 256;
  tgCtx.fillStyle = '#C9A86A';
  tgCtx.fillRect(0, 0, 512, 512);

  // Subtle concentric woven straw braid grain
  for (let r = 8; r < 254; r += 6) {
    tgCtx.strokeStyle = r % 12 === 0 ? 'rgba(92, 65, 32, 0.22)' : 'rgba(244, 224, 178, 0.20)';
    tgCtx.lineWidth = 3;
    tgCtx.beginPath();
    tgCtx.arc(cx, cy, r, 0, Math.PI * 2);
    tgCtx.stroke();
  }

  // Painted archaic target rings matching scoring radii (1.0, 0.72, 0.46, 0.22)
  const drawRing = (radius: number, fill: string, stroke?: string, lineWidth = 4) => {
    tgCtx.beginPath();
    tgCtx.arc(cx, cy, radius, 0, Math.PI * 2);
    tgCtx.fillStyle = fill;
    tgCtx.fill();
    if (stroke) {
      tgCtx.strokeStyle = stroke;
      tgCtx.lineWidth = lineWidth;
      tgCtx.stroke();
    }
  };

  drawRing(248, 'rgba(205, 174, 114, 0.72)', '#4B321C', 10); // Outer straw & dark wood rim
  drawRing(182, 'rgba(232, 217, 184, 0.88)', '#3B2818', 4); // 6-pt ivory ring
  drawRing(116, 'rgba(38, 32, 26, 0.88)', '#D4A244', 4); // 8-pt charcoal ring with gold hairline
  drawRing(55, '#9E2A2B', '#E5B94C', 4); // 10-pt vermilion bullseye
  drawRing(14, '#E5B94C'); // Center bronze/gold dot

  // Subtle Dong Son 8-ray compass tick marks around outer edge
  tgCtx.strokeStyle = 'rgba(59, 40, 24, 0.55)';
  tgCtx.lineWidth = 3;
  for (let i = 0; i < 8; i++) {
    const a = (i * Math.PI) / 4;
    tgCtx.beginPath();
    tgCtx.moveTo(cx + Math.cos(a) * 188, cy + Math.sin(a) * 188);
    tgCtx.lineTo(cx + Math.cos(a) * 238, cy + Math.sin(a) * 238);
    tgCtx.stroke();
  }

  const targetFaceAlbedo = new THREE.CanvasTexture(targetCanvas);
  targetFaceAlbedo.colorSpace = THREE.SRGBColorSpace;
  targetFaceAlbedo.anisotropy = aniso;
  targetFaceAlbedo.needsUpdate = true;

  return {
    woodAlbedo,
    woodBump,
    stockTrimAlbedo,
    bowProdAlbedo,
    bowProdBump,
    arrowShaftAlbedo,
    hempRopeAlbedo,
    bronzeBump,
    contactShadowMap,
    targetFaceAlbedo,
    dispose: () => {
      woodAlbedo.dispose();
      woodBump.dispose();
      stockTrimAlbedo.dispose();
      bowProdAlbedo.dispose();
      bowProdBump.dispose();
      arrowShaftAlbedo.dispose();
      hempRopeAlbedo.dispose();
      bronzeBump.dispose();
      contactShadowMap.dispose();
      targetFaceAlbedo.dispose();
    },
  };
}
