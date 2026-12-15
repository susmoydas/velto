'use client';
import { useEffect, useState } from 'react';
import { useRoute } from './route';
import { sound } from './sound';
const nav = [
  ['Works', '#works'],
  ['Services', '#services'],
  ['About', '#about'],
  ['Journal', '#journal'],
  ['Lab', '#lab'],
  ['Contact', '#contact'],
];
const legal = [
  ['Home — Slider', '#'],
  ['Home — Studio', '#home-2'],
  ['Studio & Careers', '#studio'],
  ['Pricing', '#pricing'],
  ['Privacy', '#legal-privacy'],
  ['Cookies', '#legal-cookie'],
  ['Terms', '#legal-terms'],
  ['Company', '#legal-company'],
];
const JP = {
  '#works': '作品',
  '#services': '仕事',
  '#about': '私たち',
  '#journal': '日誌',
  '#lab': '実験',
  '#contact': '連絡',
};
export function Header() {
  const route = useRoute();
  const p = '#' + route;
  const [menu, setMenu] = useState(false);
  useEffect(() => setMenu(false), [route]);
  useEffect(() => {
    document.documentElement.classList.toggle('menu-open', menu);
    if (!menu) return;
    const key = (e) => e.key === 'Escape' && setMenu(false);
    addEventListener('keydown', key);
    return () => removeEventListener('keydown', key);
  }, [menu]);
  const isOn = (h) =>
    p === h || (h === '#works' && p.startsWith('#work-')) || (h === '#journal' && p.startsWith('#post-'));
  return (
    <header className="hd">
      <div className="hd__l">
        <a href="#" className="logo" onMouseEnter={() => sound.blip(660)}>
          velto
        </a>
        <span className="hanko" aria-hidden>
          創
        </span>
        <span className="tag">Creative Studio — Kyoto 京都</span>
      </div>
      <nav className="hd__nav" aria-label="Main">
        {nav.map(([t, h]) => (
          <a key={h} href={h} className={isOn(h) ? 'on' : ''} onMouseEnter={() => sound.blip(780)}>
            {t}
          </a>
        ))}
      </nav>
      <button className="hd__menu" aria-expanded={menu} aria-controls="mnav" onClick={() => setMenu(!menu)}>
        {menu ? 'Close' : 'Menu'}
      </button>
      {menu && (
        <nav id="mnav" className="mnav" aria-label="Mobile">
          {nav.map(([t, h], i) => (
            <a key={h} href={h} className={isOn(h) ? 'on' : ''} style={{ animationDelay: `${i * 50}ms` }}>
              <span>{t}</span>
              <small className="jp">{JP[h]}</small>
            </a>
          ))}
          <div className="mnav__sub">
            <a href="#studio">Studio</a>
            <a href="#pricing">Pricing</a>
            <a href={`mailto:studio@velto.jp`}>studio@velto.jp</a>
          </div>
        </nav>
      )}
    </header>
  );
}
export function Footer() {
  const route = useRoute();
  const [open, setOpen] = useState(false);
  const [on, setOn] = useState(false);
  useEffect(() => sound.sub(setOn), []);
  useEffect(() => setOpen(false), [route]);
  useEffect(() => {
    if (!open) return;
    const down = (e) => {
      if (!e.target.closest?.('.legal')) setOpen(false);
    };
    const key = (e) => {
      if (e.key === 'Escape') setOpen(false);
    };
    addEventListener('pointerdown', down);
    addEventListener('keydown', key);
    return () => {
      removeEventListener('pointerdown', down);
      removeEventListener('keydown', key);
    };
  }, [open]);
  return (
    <footer className="ft">
      <div className="ft__l">
        <div className="legal">
          <button aria-expanded={open} aria-haspopup="true" onClick={() => setOpen(!open)}>
            Pages <i>{open ? '−' : '+'}</i>
          </button>
          {open && (
            <div className="legal__menu" aria-label="More pages">
              {legal.map(([t, h]) => (
                <a key={h} href={h} onClick={() => setOpen(false)}>
                  {t}
                </a>
              ))}
            </div>
          )}
        </div>
        <button
          className="snd"
          aria-pressed={on}
          onClick={() => {
            sound.toggle();
            sound.blip(880);
          }}
        >
          <i className={'eq' + (on ? ' on' : '')}>
            <b />
            <b />
            <b />
          </i>
          Sound {on ? 'Off' : 'On'}
        </button>
      </div>
    </footer>
  );
}
