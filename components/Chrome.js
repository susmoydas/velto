'use client';
import { useEffect, useState } from 'react';
import { useRoute } from './route';
import { sound } from './sound';
const nav = [['About', '#about'], ['Works', '#works'], ['Lab', '#lab'], ['Contact', '#contact']];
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
  const [open, setOpen] = useState(false); const [on, setOn] = useState(false);
  useEffect(() => sound.sub(setOn), []);
  return (
    <footer className="ft">
      <button className="snd" onClick={() => { sound.toggle(); sound.blip(880); }}><i className={'eq' + (on ? ' on' : '')}><b /><b /><b /></i>Sound {on ? 'Off' : 'On'}</button>
    </footer>
  );
}
