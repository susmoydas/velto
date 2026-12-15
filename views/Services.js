'use client';
import { useState } from 'react';
import { services, serviceDetail, steps, stats, clients, testimonials } from '../components/data';
import Twist from '../components/Twist';
import ClientLogo from '../components/ClientLogo';
import Icon from '../components/Icon';
import { sound } from '../components/sound';

export function Logos({ dark }) {
  return (
    <div className={'logos' + (dark ? ' logos--dark' : '')} data-r>
      {clients.map((c) => (
        <div key={c} className="logos__i">
          <ClientLogo name={c} />
        </div>
      ))}
    </div>
  );
}

export function Quotes() {
  const [i, setI] = useState(0);
  const [q, n, r] = testimonials[i];
  return (
    <figure className="qt" data-r>
      <span className="hanko qt__stamp">声</span>
      <blockquote key={i} className="qt__q">
        “{q}”
      </blockquote>
      <figcaption>
        <b>{n}</b> <span>{r}</span>
      </figcaption>
      <div className="qt__dots">
        {testimonials.map((t, k) => (
          <button key={k} aria-label={`Testimonial ${k + 1}`} className={k === i ? 'on' : ''} onClick={() => setI(k)} />
        ))}
      </div>
    </figure>
  );
}

export default function Services() {
  const [hov, setHov] = useState(-1);
  return (
    <section className="page fade">
      <header className="pg-head">
        <h1 data-r="lines">
          <span>Services</span> <small className="jp">仕事</small>
        </h1>
        <p data-r>Four ways we help brands grow — alone or together, from first sketch to launch and beyond.</p>
      </header>

      <div className="svx">
        {services.map(([k, t, d], i) => (
          <article
            key={k}
            className={'svx__row' + (i % 2 ? ' svx__row--r' : '')}
            onMouseEnter={() => {
              setHov(i);
              sound.blip(460 + i * 60, 0.08, 0.04);
            }}
            onMouseLeave={() => setHov(-1)}
          >
            <div className="svx__img" data-r="img" data-cursor={t}>
              <Twist srcs={serviceDetail[k].imgs} index={hov === i ? 1 : 0} dur={1000} alt={t} snapBack />
            </div>
            <div className="svx__txt" data-r>
              <span className="svx__n">0{i + 1}</span>
              <h2>{t}</h2>
              <p>{d}</p>
              <ul>
                {serviceDetail[k].items.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </div>

      <div className="block">
        <p className="lbl" data-r>
          How we work <span className="jp">流れ</span>
        </p>
        <ol className="flow">
          {steps.map(([t, d], i) => (
            <li key={t} data-r style={{ transitionDelay: `${i * 120}ms` }}>
              <b>0{i + 1}</b>
              <h3>{t}</h3>
              <p>{d}</p>
            </li>
          ))}
        </ol>
      </div>

      <div className="dark-band" data-r>
        <div className="stats">
          {stats.map(([n, l]) => (
            <div key={l}>
              <b data-count={n}>{n}</b>
              <span>{l}</span>
            </div>
          ))}
        </div>
        <Quotes />
      </div>

      <div className="block">
        <p className="lbl" data-r>
          Trusted by <span className="jp">信頼</span>
        </p>
        <Logos />
      </div>

      <a className="cta" href="#pricing" data-r>
        See plans & pricing <Icon name="arrow" size={20} />
      </a>
    </section>
  );
}
