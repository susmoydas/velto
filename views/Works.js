'use client';
import { useState } from 'react';
import { works } from '../components/data';
import WorkCard from '../components/WorkCard';
import { sound } from '../components/sound';
export default function Works() {
  const cats = ['All', ...new Set(works.map((w) => w.category))];
  const [f, setF] = useState('All');
  const [view, setView] = useState('grid');
  const [open, setOpen] = useState(false);
  const [hov, setHov] = useState(null);
  const [hk, setHk] = useState(null);
  const [pos, setPos] = useState([0, 0]);
  const list = works.filter((w) => f === 'All' || w.category === f);
  // Keep the floating preview inside the viewport when the cursor is near an edge.
  const pw = typeof window === 'undefined' ? 320 : Math.min(window.innerWidth * 0.22, 320);
  const px = typeof window === 'undefined' ? 0 : Math.max(12, Math.min(pos[0] + 24, window.innerWidth - pw - 12));
  const py =
    typeof window === 'undefined' ? 0 : Math.max(12, Math.min(pos[1] - 120, window.innerHeight - pw * 1.25 - 12));
  return (
    <section className="works fade" onMouseMove={(e) => setPos([e.clientX, e.clientY])}>
      <header className="pg-head">
        <h1>
          Selected work <small className="jp">作品</small>
          <sup>{String(list.length).padStart(2, '0')}</sup>
        </h1>
        <p>Brands, campaigns and websites made with patient hands, 2023 — 2026.</p>
      </header>
      <div className="filter">
        <button
          onClick={() => {
            setOpen(!open);
            sound.blip(600);
          }}
        >
          Filter <i>{open ? '−' : '+'}</i>
        </button>
        {open && (
          <div className="filter__opts">
            {cats.map((c) => (
              <button
                key={c}
                className={c === f ? 'on' : ''}
                onClick={() => {
                  setF(c);
                  sound.blip(700);
                }}
              >
                {c}
              </button>
            ))}
          </div>
        )}
        <div className="viewsw">
          {['grid', 'list'].map((v) => (
            <button
              key={v}
              className={v === view ? 'on' : ''}
              onClick={() => {
                setView(v);
                sound.blip(520);
              }}
            >
              {v === 'grid' ? 'Grid' : 'List'}
            </button>
          ))}
        </div>
      </div>
      {view === 'grid' ? (
        <div className="wg">
          {list.map((w, k) => (
            <WorkCard key={w.slug} w={w} k={k} hover={hk} setHover={setHk} />
          ))}
        </div>
      ) : (
        <ul className="wl" onMouseLeave={() => setHov(null)}>
          {list.map((w) => (
            <li
              key={w.slug}
              onMouseEnter={() => {
                setHov(w);
                sound.blip(520, 0.05, 0.04);
              }}
              className={hov && hov !== w ? 'dim' : ''}
            >
              <a href={`#work-${w.slug}`} data-cursor="View">
                <span className="n">{w.n}</span>
                <span>{w.title}</span>
                <span>{w.industry}</span>
                <span>{w.scope}</span>
                <span>{w.year}</span>
              </a>
            </li>
          ))}
        </ul>
      )}
      {view === 'list' && hov && <img className="preview" src={hov.image} alt="" style={{ left: px, top: py }} />}
    </section>
  );
}
