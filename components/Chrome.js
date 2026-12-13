'use client';
import { useEffect, useState } from 'react';
import { useRoute } from './route';
import { sound } from './sound';
const nav = [['About', '#about'], ['Works', '#works'], ['Lab', '#lab'], ['Contact', '#contact']];
const legal = [['Privacy', '#legal-privacy'], ['Cookies', '#legal-cookie'], ['Terms', '#legal-terms'], ['Company', '#legal-company']];
export function Header() {
  const p = '#' + useRoute();
  return (
    <header className="hd">
      <div className="hd__l"><a href="#" className="logo" onMouseEnter={() => sound.blip(660)}>velto</a><span className="hanko" aria-hidden>創</span><span className="tag">Creative Studio — Kyoto 京都</span></div>
      <nav className="hd__nav">{nav.map(([t, h]) => <a key={h} href={h} className={(p === h || (h === '#works' && p.startsWith('#work-'))) ? 'on' : ''} onMouseEnter={() => sound.blip(780)}>{t}</a>)}</nav>
    </header>
  );
}
export function Footer() {
  const route = useRoute();
  const [open, setOpen] = useState(false); const [on, setOn] = useState(false);
  useEffect(() => sound.sub(setOn), []);
  useEffect(() => setOpen(false), [route]);
  useEffect(() => {
    if (!open) return;
    const down = e => { if (!e.target.closest?.('.legal')) setOpen(false); };
    const key = e => { if (e.key === 'Escape') setOpen(false); };
    addEventListener('pointerdown', down); addEventListener('keydown', key);
    return () => { removeEventListener('pointerdown', down); removeEventListener('keydown', key); };
  }, [open]);
  return (
    <footer className="ft">
      <div className="ft__l">
        <div className="legal">
          <button aria-expanded={open} aria-haspopup="true" onClick={() => setOpen(!open)}>Legal <i>{open ? '−' : '+'}</i></button>
          {open && <div className="legal__menu" aria-label="Legal pages">{legal.map(([t, h]) => <a key={h} href={h} onClick={() => setOpen(false)}>{t}</a>)}</div>}
        </div>
        <button className="snd" aria-pressed={on} onClick={() => { sound.toggle(); sound.blip(880); }}><i className={'eq' + (on ? ' on' : '')}><b /><b /><b /></i>Sound {on ? 'Off' : 'On'}</button>
      </div>
    </footer>
  );
}
