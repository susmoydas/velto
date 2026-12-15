'use client';
import { useState } from 'react';
import { people, jobs, studio, works } from '../components/data';
import Twist from '../components/Twist';
import { Logos } from './Services';
import Icon from '../components/Icon';

export default function Team() {
  const [hov, setHov] = useState(-1);
  return (
    <section className="page fade">
      <header className="pg-head">
        <h1 data-r="lines">
          <span>Studio</span> <small className="jp">仲間</small>
        </h1>
        <p data-r>Twelve designers and engineers in a wooden house near Gion. Small on purpose.</p>
      </header>
      <div className="tm" data-r>
        {people.map(([n, r, img], i) => (
          <figure
            key={n}
            className="tm__p"
            onMouseEnter={() => setHov(i)}
            onMouseLeave={() => setHov(-1)}
            data-cursor={n.split(' ')[0]}
          >
            <div className="tm__img">
              <Twist srcs={[img, works[i].image]} index={hov === i ? 1 : 0} dur={1000} alt={n} snapBack />
            </div>
            <figcaption className="card__meta">
              <span className="n">0{i + 1}</span>
              <b>{n}</b>
              <span>{r}</span>
            </figcaption>
          </figure>
        ))}
      </div>

      <div className="block">
        <p className="lbl" data-r>
          Clients <span className="jp">顧客</span>
        </p>
        <Logos />
      </div>

      <div className="block">
        <p className="lbl" data-r>
          Careers <span className="jp">採用</span>
        </p>
        <div className="jobs">
          {jobs.map(([t, m], i) => (
            <a
              key={t}
              href={`mailto:${studio.email}?subject=${encodeURIComponent(t)}`}
              data-r
              style={{ transitionDelay: `${i * 90}ms` }}
            >
              <b>{t}</b>
              <span>{m}</span>
              <i>
                <Icon name="arrow" size={22} />
              </i>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
