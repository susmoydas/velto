'use client';
import { useEffect, useState } from 'react';
const read = () => {
  if (typeof window === 'undefined') return '';
  const h = location.hash.slice(1);
  try {
    return decodeURIComponent(h);
  } catch {
    return h;
  }
};
export function useRoute() {
  const [r, setR] = useState('');
  useEffect(() => {
    const f = () => {
      setR(read());
      window.scrollTo(0, 0);
    };
    f();
    addEventListener('hashchange', f);
    return () => removeEventListener('hashchange', f);
  }, []);
  return r;
}
