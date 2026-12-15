'use client';
import { useEffect } from 'react';
import { useRoute } from './route';

// Scroll reveal: any element with data-r fades/slides in when it enters the viewport.
// data-r="img" reveals an image with a soft clip, data-r="lines" staggers its child spans.
// data-count="48" counts a number up once visible.
export default function Reveal() {
  const route = useRoute();
  useEffect(() => {
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const show = (el) => {
      el.dataset.in = '';
      const n = el.dataset.count;
      if (n && !reduce) {
        const end = parseFloat(n),
          t0 = performance.now();
        const tick = (t) => {
          const k = Math.min(1, (t - t0) / 1400),
            e = 1 - Math.pow(1 - k, 3);
          el.textContent = Math.round(end * e) + (el.dataset.suffix || '');
          if (k < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      }
    };
    const io = new IntersectionObserver(
      (es) =>
        es.forEach((e) => {
          if (e.isIntersecting) {
            show(e.target);
            io.unobserve(e.target);
          }
        }),
      { rootMargin: '0px 0px -8% 0px', threshold: 0.12 },
    );
    const scan = () =>
      document
        .querySelectorAll('[data-r]:not([data-in]),[data-count]:not([data-in])')
        .forEach((el) => (reduce ? show(el) : io.observe(el)));
    const t = setTimeout(scan, 50);
    const mo = new MutationObserver(scan);
    mo.observe(document.querySelector('main') || document.body, { childList: true, subtree: true });
    // gentle parallax for [data-par] images
    let raf;
    const par = () => {
      document.querySelectorAll('[data-par]').forEach((el) => {
        const b = el.getBoundingClientRect();
        const k = (b.top + b.height / 2 - innerHeight / 2) / innerHeight;
        el.style.setProperty('--py', `${(k * -parseFloat(el.dataset.par || 8)).toFixed(2)}%`);
      });
      raf = requestAnimationFrame(par);
    };
    if (!reduce) par();
    return () => {
      clearTimeout(t);
      mo.disconnect();
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [route]);
  return null;
}
