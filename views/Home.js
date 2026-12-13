'use client';
import { useCallback, useEffect, useRef, useState } from 'react';
import { works } from '../components/data';
import { sound } from '../components/sound';
import Twist from '../components/Twist';
const DUR = 4000;
// Hero: one rounded image that changes on its own, on mouse wheel / trackpad scroll, on swipe and on arrow keys.
export default function Home() {
  const feat = works.slice(0, 6); const n = feat.length;
  const [i, setI] = useState(0); const [dir, setDir] = useState(1); const [pause, setPause] = useState(false); const lock = useRef(0);
  const go = useCallback(d => { setDir(d); setI(v => (v + d + n) % n); sound.blip(d > 0 ? 560 : 420, 0.1); }, [n]);
  useEffect(() => { if (pause) return; const t = setTimeout(() => go(1), DUR); return () => clearTimeout(t); }, [i, pause, go]);
  useEffect(() => {
    const step = d => { const now = Date.now(); if (now - lock.current < 900) return; lock.current = now; go(d); };
    const wheel = e => { if (Math.abs(e.deltaY) + Math.abs(e.deltaX) < 8) return; e.preventDefault(); step((e.deltaY || e.deltaX) > 0 ? 1 : -1); };
    let sy = null; const ts = e => (sy = e.touches[0].clientY); const te = e => { if (sy === null) return; const d = sy - e.changedTouches[0].clientY; if (Math.abs(d) > 40) step(d > 0 ? 1 : -1); sy = null; };
    const key = e => { if (e.key === 'ArrowDown' || e.key === 'ArrowRight') step(1); if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') step(-1); };
    addEventListener('wheel', wheel, { passive: false }); addEventListener('touchstart', ts, { passive: true }); addEventListener('touchend', te); addEventListener('keydown', key);
    return () => { removeEventListener('wheel', wheel); removeEventListener('touchstart', ts); removeEventListener('touchend', te); removeEventListener('keydown', key); };
  }, [go]);
  return (
    <section className="hero">
      <a className="hero__media" href={`#work-${feat[i].slug}`} data-cursor="View" onMouseEnter={() => setPause(true)} onMouseLeave={() => setPause(false)}>
        <Twist srcs={feat.map(f => f.image)} index={i} alt={feat[i].title} dur={1300} />
      </a>
      <p className="hero__jp" aria-hidden>京都の小さな創作スタジオ</p>
    </section>
  );
}
