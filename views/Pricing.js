'use client';
import { useState } from 'react';
import { plans, faqs } from '../components/data';
export default function Pricing() {
  const [o, setO] = useState(0);
  return (
    <section className="page fade">
      <header className="pg-head">
        <h1>
          Pricing <small className="jp">料金</small>
        </h1>
        <p data-r>Clear starting points. Every project is quoted after a free first conversation.</p>
      </header>
      <div className="plans">
        {plans.map(([n, p, d, f, hot]) => (
          <article key={n} className={'plan' + (hot ? ' plan--hot' : '')} data-r>
            {hot && <span className="hanko plan__stamp">推</span>}
            <h3>{n}</h3>
            <b className="plan__p">{p}</b>
            <p>{d}</p>
            <ul>
              {f.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
            <a className="plan__go" href="#contact">
              Start a project
            </a>
          </article>
        ))}
      </div>
      <div className="block">
        <p className="lbl" data-r>
          Questions <span className="jp">質問</span>
        </p>
        <div className="faq">
          {faqs.map(([q, a], i) => (
            <div key={q} className={'faq__i' + (o === i ? ' on' : '')} data-r>
              <button aria-expanded={o === i} onClick={() => setO(o === i ? -1 : i)}>
                {q}
                <i>{o === i ? '−' : '+'}</i>
              </button>
              {o === i && <p>{a}</p>}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
