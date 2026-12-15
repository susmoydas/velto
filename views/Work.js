'use client';
import { works } from '../components/data';
import Icon from '../components/Icon';
export default function Work({ slug }) {
  const i = works.findIndex((w) => w.slug === slug);
  const w = works[i];
  if (!w)
    return (
      <section className="works fade">
        <header className="pg-head">
          <h1>
            Project not found <small className="jp">見つかりません</small>
          </h1>
          <p>This project may have moved, or the link is wrong.</p>
        </header>
        <a className="pill" href="#works">
          See all work{' '}
          <i className="circ">
            <Icon name="arrow" size={18} />
          </i>
        </a>
      </section>
    );
  const next = works[(i + 1) % works.length];
  return (
    <article className="wd fade">
      <header className="wd__head">
        <span className="n">
          {w.n} — {w.industry}
        </span>
        <h1>{w.title}</h1>
      </header>
      <img className="wd__hero" src={w.image} alt={w.title} />
      <div className="wd__body">
        <dl className="wd__facts">
          {[
            ['Client', w.client],
            ['Year', w.year],
            ['Services', w.scope],
            ['Duration', w.duration],
          ].map(([k, v]) => (
            <div key={k}>
              <dt>{k}</dt>
              <dd>{v}</dd>
            </div>
          ))}
        </dl>
        <p className="wd__desc">{w.desc}</p>
      </div>
      <div className="wd__gal">
        {w.gallery.map((g, k) => (
          <img key={k} src={g} alt="" className={'g' + k} />
        ))}
      </div>
      <a className="wd__next" href={`#work-${next.slug}`} data-cursor="Next">
        <img src={next.image} alt="" />
        <span className="lbl">Next project</span>
        <b>{next.title}</b>
        <i className="circ">
          <Icon name="arrow" size={22} />
        </i>
      </a>
    </article>
  );
}
