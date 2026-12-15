'use client';
import { useEffect, useState } from 'react';
import { works, services } from '../components/data';
import Twist from '../components/Twist';
import WorkCard from '../components/WorkCard';
import Icon from '../components/Icon';
import { Logos, Quotes } from './Services';
import { sound } from '../components/sound';

// Home variant 2 — a scrolling agency landing page.
export default function HomeStudio() {
  const feat = works.slice(0, 5);
  const [i, setI] = useState(0);
  const [hov, setHov] = useState(null);
  const [sv, setSv] = useState(-1);
  useEffect(() => {
    const t = setTimeout(() => setI((v) => (v + 1) % feat.length), 4200);
    return () => clearTimeout(t);
  }, [i, feat.length]);
  return (
    <section className="page h2 fade">
      <header className="pg-head">
        <h1 data-r="lines">
          <span>Calm brands,</span> <span>crafted in 京都.</span>
        </h1>
        <p data-r>
          velto is an independent studio shaping identities, objects and websites for people who care about detail —
          calm on the surface, rich underneath.
        </p>
      </header>

      <div className="h2__hero" data-r="img">
        <a href={`#work-${feat[i].slug}`} data-cursor="View" aria-label={feat[i].title}>
          <Twist srcs={feat.map((f) => f.image)} index={i} dur={1300} alt={feat[i].title} />
        </a>
        <div className="h2__cap">
          <span className="n">
            0{i + 1} / 0{feat.length}
          </span>
          <b>{feat[i].title}</b>
        </div>
      </div>

      <div className="block">
        <p className="lbl" data-r>
          Selected work <span className="jp">作品</span>
        </p>
        <div className="wg">
          {works.slice(0, 5).map((w, k) => (
            <WorkCard key={w.slug} w={w} k={k} hover={hov} setHover={setHov} />
          ))}
        </div>
        <a className="cta" href="#works" data-r>
          All projects <Icon name="arrow" size={20} />
        </a>
      </div>

      <div className="block h2__svwrap">
        <p className="lbl" data-r>
          What we do <span className="jp">仕事</span>
        </p>
        <ul className={'h2__sv' + (sv >= 0 ? ' has' : '')} onMouseLeave={() => setSv(-1)}>
          {services.map(([k, t, d], n) => (
            <li
              key={k}
              className={sv === n ? 'on' : ''}
              onMouseEnter={() => setSv(n)}
              data-r
              style={{ transitionDelay: `${n * 90}ms` }}
            >
              <a href="#services">
                <span className="n">0{n + 1}</span>
                <b>{t}</b>
                <span className="h2__d">{d}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>

      <div className="dark-band" data-r>
        <Quotes />
      </div>

      <div className="block">
        <p className="lbl" data-r>
          Trusted by <span className="jp">信頼</span>
        </p>
        <Logos />
      </div>

      <a className="h2__end" href="#contact" data-r data-cursor="Hello">
        <span className="lbl">Have an idea?</span>
        <b>Let’s make something calm.</b>
        <span className="h2__go">
          <Icon name="arrow" size={28} />
        </span>
      </a>
    </section>
  );
}
