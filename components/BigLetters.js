'use client';
import { useEffect, useRef } from 'react';
import { useRoute } from './route';
import { sound } from './sound';
const WORD = 'velto';
export default function BigLetters() {
  const refs = useRef([]);
  const home = useRoute() === '';
  useEffect(() => {
    const st = WORD.split('').map(() => ({ x: 0, y: 0, r: 0, vx: 0, vy: 0, vr: 0, hit: false }));
    let mx = -9999,
      my = -9999,
      pmx = 0,
      pmy = 0,
      raf;
    const move = (e) => {
      mx = e.clientX;
      my = e.clientY;
    };
    const leave = () => {
      mx = my = -9999;
    };
    window.addEventListener('pointermove', move);
    document.addEventListener('pointerleave', leave);
    const tick = () => {
      const dmx = mx - pmx,
        dmy = my - pmy;
      pmx = mx;
      pmy = my;
      refs.current.forEach((el, i) => {
        if (!el) return;
        const s = st[i];
        const b = el.getBoundingClientRect();
        const cx = b.left + b.width / 2 - s.x,
          cy = b.top + b.height * 0.62 - s.y;
        const dx = mx - cx,
          dy = my - cy,
          d = Math.hypot(dx, dy),
          R = b.width * 0.75;
        if (d < R && Math.abs(dmx) + Math.abs(dmy) < 300) {
          const f = 1 - d / R;
          s.vx += (-dx / (d || 1)) * f * 2.2 + dmx * f * 0.12;
          s.vy += (-dy / (d || 1)) * f * 1.4 + dmy * f * 0.08;
          s.vr += dmx * f * 0.05 * (dy < 0 ? -1 : 1);
          if (!s.hit && f > 0.35) {
            s.hit = true;
            sound.blip(300 + i * 90, 0.12);
          }
        } else if (d > R) s.hit = false;
        s.vx += -s.x * 0.06;
        s.vy += -s.y * 0.06;
        s.vr += -s.r * 0.06;
        s.vx *= 0.84;
        s.vy *= 0.84;
        s.vr *= 0.84;
        s.x += s.vx;
        s.y += s.vy;
        s.r += s.vr;
        el.style.transform = `translate3d(${s.x}px,${s.y}px,0) rotate(${s.r}deg)`;
      });
      raf = requestAnimationFrame(tick);
    };
    tick();
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('pointermove', move);
      document.removeEventListener('pointerleave', leave);
    };
  }, []);
  return (
    <div className={'big' + (home ? ' big--home' : '')} aria-hidden>
      {WORD.split('').map((c, i) => (
        <span key={i} ref={(el) => (refs.current[i] = el)}>
          {c}
        </span>
      ))}
    </div>
  );
}
