'use client';
import { useEffect, useRef, useState } from 'react';
// Two-part cursor: a precise dot plus a trailing ring that fills with a label over [data-cursor].
export default function Cursor() {
  const dot = useRef(null),
    ring = useRef(null);
  const [label, setLabel] = useState('');
  const [link, setLink] = useState(false);
  const [down, setDown] = useState(false);
  useEffect(() => {
    let x = -100,
      y = -100,
      tx = -100,
      ty = -100,
      raf;
    const mv = (e) => {
      tx = e.clientX;
      ty = e.clientY;
      if (dot.current) dot.current.style.transform = `translate3d(${tx}px,${ty}px,0)`;
      const t = e.target.closest?.('[data-cursor]');
      setLabel(t ? t.dataset.cursor : '');
      setLink(!t && !!e.target.closest?.('a,button,input,select,textarea,label'));
    };
    const d = () => setDown(true),
      u = () => setDown(false);
    addEventListener('pointermove', mv);
    addEventListener('pointerdown', d);
    addEventListener('pointerup', u);
    const loop = () => {
      x += (tx - x) * 0.16;
      y += (ty - y) * 0.16;
      if (ring.current) ring.current.style.transform = `translate3d(${x}px,${y}px,0)`;
      raf = requestAnimationFrame(loop);
    };
    loop();
    return () => {
      cancelAnimationFrame(raf);
      removeEventListener('pointermove', mv);
      removeEventListener('pointerdown', d);
      removeEventListener('pointerup', u);
    };
  }, []);
  return (
    <>
      <div
        ref={ring}
        aria-hidden
        className={'c-ring' + (label ? ' is-label' : '') + (link ? ' is-link' : '') + (down ? ' is-down' : '')}
      >
        <span>{label}</span>
      </div>
      <div ref={dot} aria-hidden className={'c-dot' + (label ? ' is-hide' : '')} />
    </>
  );
}
