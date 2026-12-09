/**
 * Zero-dependency Web Audio procedural sound synthesizer for the Nỏ Liên Châu crossbow.
 * Synthesizes authentic mechanical & acoustic foley:
 * - Metallic bronze trigger sear click
 * - Taut braided hemp bowstring snap + wooden limb vibration
 * - Multi-bolt air whoosh
 * - Solid wood/straw target impact thud
 * - Mechanical draw-back / reload click
 */

let sharedCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const AudioCtor =
    window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!AudioCtor) return null;
  if (!sharedCtx) {
    try {
      sharedCtx = new AudioCtor();
    } catch {
      return null;
    }
  }
  if (sharedCtx.state === 'suspended') {
    sharedCtx.resume().catch(() => {});
  }
  return sharedCtx;
}

function createNoiseBuffer(ctx: AudioContext, durationSec: number): AudioBuffer {
  const length = Math.max(1, Math.floor(ctx.sampleRate * durationSec));
  const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < length; i++) {
    data[i] = Math.random() * 2 - 1;
  }
  return buffer;
}

/**
 * Plays crisp bronze trigger click + deep hemp bowstring twang + 6-bolt air whoosh.
 */
export function playCrossbowFireSound(enabled: boolean): void {
  if (!enabled) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime;

  // 1. Metallic bronze trigger sear click (short high-Q ring)
  const clickOsc = ctx.createOscillator();
  const clickGain = ctx.createGain();
  clickOsc.type = 'triangle';
  clickOsc.frequency.setValueAtTime(1650, now);
  clickOsc.frequency.exponentialRampToValueAtTime(520, now + 0.032);
  clickGain.gain.setValueAtTime(0.18, now);
  clickGain.gain.exponentialRampToValueAtTime(0.001, now + 0.042);
  clickOsc.connect(clickGain).connect(ctx.destination);
  clickOsc.start(now);
  clickOsc.stop(now + 0.05);

  // 2. Deep taut hemp bowstring twang + bamboo limb snap (slightly after click)
  const twangStart = now + 0.025;
  const stringOsc = ctx.createOscillator();
  const stringOver = ctx.createOscillator();
  const stringFilter = ctx.createBiquadFilter();
  const stringGain = ctx.createGain();

  stringOsc.type = 'sawtooth';
  stringOsc.frequency.setValueAtTime(168, twangStart);
  stringOsc.frequency.exponentialRampToValueAtTime(78, twangStart + 0.24);

  stringOver.type = 'triangle';
  stringOver.frequency.setValueAtTime(342, twangStart);
  stringOver.frequency.exponentialRampToValueAtTime(155, twangStart + 0.19);

  stringFilter.type = 'lowpass';
  stringFilter.frequency.setValueAtTime(1400, twangStart);
  stringFilter.frequency.exponentialRampToValueAtTime(240, twangStart + 0.28);

  stringGain.gain.setValueAtTime(0.001, twangStart);
  stringGain.gain.linearRampToValueAtTime(0.28, twangStart + 0.01);
  stringGain.gain.exponentialRampToValueAtTime(0.001, twangStart + 0.34);

  stringOsc.connect(stringFilter);
  stringOver.connect(stringFilter);
  stringFilter.connect(stringGain).connect(ctx.destination);
  stringOsc.start(twangStart);
  stringOver.start(twangStart);
  stringOsc.stop(twangStart + 0.36);
  stringOver.stop(twangStart + 0.36);

  // 3. Layered 6-bolt aerodynamic whoosh (bandpass noise sweep)
  const whooshStart = now + 0.03;
  const noiseSrc = ctx.createBufferSource();
  noiseSrc.buffer = createNoiseBuffer(ctx, 0.32);

  const bandpass = ctx.createBiquadFilter();
  bandpass.type = 'bandpass';
  bandpass.Q.value = 1.8;
  bandpass.frequency.setValueAtTime(2200, whooshStart);
  bandpass.frequency.exponentialRampToValueAtTime(520, whooshStart + 0.26);

  const whooshGain = ctx.createGain();
  whooshGain.gain.setValueAtTime(0.001, whooshStart);
  whooshGain.gain.linearRampToValueAtTime(0.22, whooshStart + 0.04);
  whooshGain.gain.exponentialRampToValueAtTime(0.001, whooshStart + 0.3);

  noiseSrc.connect(bandpass).connect(whooshGain).connect(ctx.destination);
  noiseSrc.start(whooshStart);
  noiseSrc.stop(whooshStart + 0.32);
}

/**
 * Plays resonant wooden-target arrow impact thud (slightly staggered per arrow if multiple hit).
 */
export function playTargetImpactSound(enabled: boolean, hitTarget: boolean, staggerSec = 0): void {
  if (!enabled) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  const t = ctx.currentTime + Math.max(0, staggerSec);

  // Low wooden body thump
  const thumpOsc = ctx.createOscillator();
  const thumpGain = ctx.createGain();
  thumpOsc.type = 'sine';
  thumpOsc.frequency.setValueAtTime(hitTarget ? 148 : 95, t);
  thumpOsc.frequency.exponentialRampToValueAtTime(hitTarget ? 48 : 34, t + 0.11);
  thumpGain.gain.setValueAtTime(hitTarget ? 0.26 : 0.14, t);
  thumpGain.gain.exponentialRampToValueAtTime(0.001, t + 0.13);
  thumpOsc.connect(thumpGain).connect(ctx.destination);
  thumpOsc.start(t);
  thumpOsc.stop(t + 0.14);

  // Crisp wood-fibers puncture transient
  const crackSrc = ctx.createBufferSource();
  crackSrc.buffer = createNoiseBuffer(ctx, 0.06);
  const crackFilter = ctx.createBiquadFilter();
  crackFilter.type = 'bandpass';
  crackFilter.frequency.value = hitTarget ? 950 : 420;
  crackFilter.Q.value = 1.4;
  const crackGain = ctx.createGain();
  crackGain.gain.setValueAtTime(hitTarget ? 0.2 : 0.1, t);
  crackGain.gain.exponentialRampToValueAtTime(0.001, t + 0.055);
  crackSrc.connect(crackFilter).connect(crackGain).connect(ctx.destination);
  crackSrc.start(t);
  crackSrc.stop(t + 0.06);
}

/**
 * Plays taut draw-back creak & bronze latch lock sound on reload.
 */
export function playCrossbowReloadSound(enabled: boolean): void {
  if (!enabled) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime;

  // Subtle wooden strain sweep
  const drawOsc = ctx.createOscillator();
  const drawGain = ctx.createGain();
  drawOsc.type = 'triangle';
  drawOsc.frequency.setValueAtTime(110, now);
  drawOsc.frequency.linearRampToValueAtTime(210, now + 0.22);
  drawGain.gain.setValueAtTime(0.001, now);
  drawGain.gain.linearRampToValueAtTime(0.08, now + 0.06);
  drawGain.gain.exponentialRampToValueAtTime(0.001, now + 0.24);
  drawOsc.connect(drawGain).connect(ctx.destination);
  drawOsc.start(now);
  drawOsc.stop(now + 0.25);

  // Crisp bronze sear lock click at end of draw
  const latchTime = now + 0.23;
  const latchOsc = ctx.createOscillator();
  const latchGain = ctx.createGain();
  latchOsc.type = 'sine';
  latchOsc.frequency.setValueAtTime(1240, latchTime);
  latchOsc.frequency.exponentialRampToValueAtTime(860, latchTime + 0.05);
  latchGain.gain.setValueAtTime(0.15, latchTime);
  latchGain.gain.exponentialRampToValueAtTime(0.001, latchTime + 0.06);
  latchOsc.connect(latchGain).connect(ctx.destination);
  latchOsc.start(latchTime);
  latchOsc.stop(latchTime + 0.07);
}
