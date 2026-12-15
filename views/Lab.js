'use client';
import { useRef, useState } from 'react';
import { lab } from '../components/data';
import { sound } from '../components/sound';
import Twist from '../components/Twist';
import Icon from '../components/Icon';
// A row of large paper cards; the one you hover twists over to its second image.
const BACKS = [
  '1719294082942-68cb3d9e31b7',
  '1559032195-42b455e61dfe',
  '1610792709724-7c2568d6180d',
  '1596433904500-97b901c5d274',
  '1619422306166-ac08c06b02e3',
  '1621341104239-d11fd41673ec',
].map((i) => `img/p-${i}.jpg`);
const ITEMS = lab.map((l, k) => ({ ...l, srcs: [l.image, BACKS[k % BACKS.length]] }));
export default function Lab() {
  const [hov, setHov] = useState(-1);
  const t = useRef(null);
  const by = (d) => t.current?.scrollBy({ left: d * t.current.clientWidth * 0.5, behavior: 'smooth' });
  return (
    <section className="lab fade">
      <header className="pg-head lab__head">
        <h1>
          Lab <small className="jp">実験</small>
        </h1>
        <p>Small experiments in code, light and paper — where new ideas for client work begin.</p>
        <div className="lab__nav">
          <button aria-label="Previous" onClick={() => by(-1)}>
            <Icon name="arrow" size={18} className="flip" />
          </button>
          <button aria-label="Next" onClick={() => by(1)}>
            <Icon name="arrow" size={18} />
          </button>
        </div>
      </header>
      <div className="lab__row" ref={t}>
        {ITEMS.map((l, k) => (
          <article
            key={l.n}
            className="lab__card"
            data-cursor="Play"
            onMouseEnter={() => {
              setHov(k);
              sound.blip(480 + k * 40, 0.08, 0.05);
            }}
            onMouseLeave={() => setHov(-1)}
          >
            <Twist srcs={l.srcs} index={hov === k ? 1 : 0} radius={6} dur={1000} alt={l.title} snapBack />
            <div className="lab__meta">
              <span className="n">{l.n}</span>
              <div>
                <h3>{l.title}</h3>
                <p>{l.tags}</p>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
