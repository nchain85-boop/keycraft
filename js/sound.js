// Every key sound is made here from noise and a few ringing tones. No recordings.
import { KEYS } from './parts.js';
const KIND = {
  red: { tones: [[245, .30, 34], [610, .20, 58], [1480, .13, 95]], noise: [2600, .34, 70], low: [420, .30, 46], up: .34 },
  brown: { tones: [[205, .30, 32], [480, .22, 52], [1020, .10, 90]], noise: [1750, .30, 66], low: [340, .32, 44], up: .3, bump: [3400, .20, 210] },
  thock: { tones: [[128, .46, 25], [232, .26, 36], [395, .08, 60]], noise: [620, .15, 78], low: [190, .48, 34], up: .13 },
};
/** Schedule one key going down (or coming back up) on any audio context, so tests can render it without speakers. */
export function strike(ac, out, { sw, box, lube, code = 'KeyF', up = false, at = ac.currentTime, seed = Math.random() }) {
  const K = KIND[sw], k = KEYS.find((x) => x.code === code), size = Math.min(1.35, 1 + ((k?.w ?? 1) - 1) * .09), v = .95 + seed * .1, pc = box === 'pc', g = ac.createGain(), pan = ac.createStereoPanner?.();
  g.gain.value = (up ? K.up : 1) * .9; if (pan) { pan.pan.value = ((k?.x ?? 7) / 15 - .5) * .7; g.connect(pan); pan.connect(out); } else g.connect(out);
  const tone = (f, a, d, t = at) => { const o = ac.createOscillator(), e = ac.createGain(); o.frequency.setValueAtTime(f * 1.05, t); o.frequency.exponentialRampToValueAtTime(f, t + .02); e.gain.setValueAtTime(0, t); e.gain.linearRampToValueAtTime(a, t + .0012); e.gain.exponentialRampToValueAtTime(.0001, t + 5 / d); o.connect(e); e.connect(g); o.start(t); o.stop(t + 5.2 / d); };
  const hiss = (f, a, d, q, t = at) => { const n = Math.ceil(ac.sampleRate * 6 / d), b = ac.createBuffer(1, n, ac.sampleRate), x = b.getChannelData(0); let s = Math.floor(seed * 1e9) || 1; for (let i = 0; i < n; i++) { s = (s * 16807) % 2147483647; x[i] = (s / 1073741824 - 1) * Math.exp(-i / ac.sampleRate * d); } const r = ac.createBufferSource(), l = ac.createBiquadFilter(), e = ac.createGain(); r.buffer = b; l.type = q ? 'bandpass' : 'lowpass'; l.frequency.value = f; l.Q.value = q || .7; e.gain.value = a; r.connect(l); l.connect(e); e.connect(g); r.start(t); };
  const dry = { none: 1.25, light: .8, thick: .5 }[lube], t = up ? at : at + (K.bump ? .013 : 0);
  if (K.bump && !up) hiss(K.bump[0], K.bump[1] * dry, K.bump[2], 1.6, at);
  for (const [i, [f, a, d]] of K.tones.entries()) tone(f * v / size * (pc ? .84 : 1) * (up ? 1.35 : 1), a * (i && pc ? .62 : 1), d * (pc ? 1.2 : 1), t);
  if (!pc && !up) tone(2350 * v, sw === 'thock' ? .008 : .035, 42, t);
  hiss(K.noise[0] * (pc ? .7 : 1) * (up ? 1.3 : 1), K.noise[1] * dry * (pc ? .8 : 1), K.noise[2], .9, t); hiss(K.low[0] / size, K.low[1], K.low[2], 0, t);
}
let ac, bus;
export function play(o) {
  try {
    if (!ac) { ac = new (window.AudioContext || window.webkitAudioContext)(); const c = ac.createDynamicsCompressor(); c.threshold.value = -14; c.ratio.value = 4; bus = ac.createGain(); bus.gain.value = 1.15; bus.connect(c); c.connect(ac.destination); }
    if (ac.state === 'suspended') ac.resume();
    strike(ac, bus, { ...o, at: ac.currentTime + (o.delay ?? 0.002) });
  } catch { /* no audio here: the keys still move */ }
}
