// Web Audio UI sounds. Browsers allow audio only after a user gesture, so the
// context starts on the first click/tap anywhere and sound turns on then.
let ctx,
  on = false,
  userOff = false;
const subs = new Set();
const ensure = () => {
  if (!ctx) ctx = new (window.AudioContext || window.webkitAudioContext)();
  if (ctx.state === 'suspended') ctx.resume();
};
const set = (v) => {
  on = v;
  subs.forEach((f) => f(on));
};
if (typeof window !== 'undefined')
  window.addEventListener(
    'pointerdown',
    (e) => {
      if (e.target.closest?.('.snd')) return;
      if (!userOff && !on) {
        try {
          ensure();
          set(true);
        } catch {}
      }
    },
    { capture: true },
  );
export const sound = {
  get on() {
    return on;
  },
  toggle() {
    try {
      ensure();
    } catch {}
    userOff = on;
    set(!on);
  },
  sub(f) {
    subs.add(f);
    f(on);
    return () => subs.delete(f);
  },
  blip(freq = 520, dur = 0.09, vol = 0.07) {
    if (!on || !ctx) return;
    const t = ctx.currentTime;
    const o = ctx.createOscillator(),
      g = ctx.createGain(),
      f = ctx.createBiquadFilter();
    o.type = 'triangle';
    o.frequency.setValueAtTime(freq, t);
    o.frequency.exponentialRampToValueAtTime(freq * 0.6, t + dur);
    f.type = 'lowpass';
    f.frequency.value = 2400;
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(vol, t + 0.008);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(f).connect(g).connect(ctx.destination);
    o.start(t);
    o.stop(t + dur + 0.02);
  },
};
