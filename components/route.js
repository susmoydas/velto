'use client';
import { useEffect, useState } from 'react';
const read = () => (typeof window === 'undefined' ? '' : decodeURIComponent(location.hash.slice(1)));
export function useRoute() {
  const [r, setR] = useState('');
  useEffect(() => { const f = () => { setR(read()); window.scrollTo(0, 0); }; f(); addEventListener('hashchange', f); return () => removeEventListener('hashchange', f); }, []);
  return r;
}
