'use client';
import { useState } from 'react';
import { posts, works } from '../components/data';
import Twist from '../components/Twist';
import NotFound from './NotFound';
import { sound } from '../components/sound';

const backs = works.map((w) => w.gallery[1]);

export function Journal() {
  const tags = ['All', ...new Set(posts.map((p) => p.tag))];
  const [tag, setTag] = useState('All');
  const [hov, setHov] = useState(-1);
  const list = posts.filter((p) => tag === 'All' || p.tag === tag);
  return (
    <section className="page fade">
      <header className="pg-head">
        <h1 data-r="lines">
          <span>Journal</span> <small className="jp">日誌</small>
        </h1>
        <p data-r>Notes on craft, process and the small decisions behind our work.</p>
      </header>
      <div className="jr__tags" data-r>
        {tags.map((t) => (
          <button
            key={t}
            className={tag === t ? 'on' : ''}
            onClick={() => {
              setTag(t);
              sound.blip(700, 0.05, 0.04);
            }}
          >
            {t}
          </button>
        ))}
      </div>
      <div className="jr" key={tag}>
        {list.map((p, i) => (
          <a
            key={p.slug}
            href={`#post-${p.slug}`}
            className={'jr__c jr__c--' + (i % 4)}
            data-cursor="Read"
            onMouseEnter={() => setHov(i)}
            onMouseLeave={() => setHov(-1)}
          >
            <div className="jr__img" data-r="img">
              <Twist srcs={[p.image, backs[i % backs.length]]} index={hov === i ? 1 : 0} dur={1000} alt="" snapBack />
            </div>
            <div className="jr__txt" data-r>
              <span className="lbl">
                {p.tag} · {p.date}
              </span>
              <h3>{p.title}</h3>
              <p>{p.excerpt}</p>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}

export function Post({ slug }) {
  const i = posts.findIndex((p) => p.slug === slug);
  const p = posts[i];
  if (!p) return <NotFound />;
  const next = posts[(i + 1) % posts.length];
  return (
    <article className="page post fade">
      <a className="lbl" href="#journal">
        ← Journal
      </a>
      <span className="lbl">
        {p.tag} · {p.date} · 4 min read
      </span>
      <h1 data-r="lines">
        <span>{p.title}</span>
      </h1>
      <div className="post__hero" data-r="img">
        <img src={p.image} alt="" data-par="6" />
      </div>
      <div className="post__body">
        <p className="post__lead" data-r>
          {p.excerpt}
        </p>
        <p data-r>
          This is sample article text. Write your own story here — the layout supports long reading with comfortable
          line length and quiet typography.
        </p>
        <h2 data-r>Start with listening</h2>
        <p data-r>
          Every project begins with questions, visits and notes. We collect more than we need, then remove until only
          the essential remains.
        </p>
        <blockquote data-r>“Remove until only what matters is left.”</blockquote>
        <p data-r>
          Replace this content in <code>components/data.js</code>, or connect a CMS such as Sanity or Notion for real
          posts.
        </p>
      </div>
      <a className="post__next" href={`#post-${next.slug}`} data-r data-cursor="Read">
        <img src={next.image} alt="" />
        <span className="lbl">Next article</span>
        <b>{next.title}</b>
      </a>
    </article>
  );
}
