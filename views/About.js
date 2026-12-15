'use client';
import { useState } from 'react';
import { Logos } from './Services';
import { sound } from '../components/sound';
import Twist from '../components/Twist';
const PRINCIPLES = [
  [
    '静',
    'Quiet',
    'We remove until only what matters is left. Calm layouts, soft motion, nothing that shouts.',
    ['img/p-1766848482243-4379ac576b1d.jpg', 'img/p-1632601809698-5d3d51991ebd.jpg'],
  ],
  [
    '長',
    'Lasting',
    'Brands should age like good ceramics. We design systems that still feel right in ten years.',
    ['img/p-1631125916276-69bcd14e3980.jpg', 'img/p-1711357193682-0637d9478e08.jpg'],
  ],
  [
    '美',
    'Beautiful',
    'Craft is in the details — the weight of a line, the timing of a fade, the paper a box is made of.',
    ['img/p-1639146345978-a04a1b5141f0.jpg', 'img/p-1599070782121-5b0c8d831d15.jpg'],
  ],
];
// Three large cards; the one you hover twists over to its second image.
function Principles() {
  const [h, setH] = useState(-1);
  return (
    <div className="pr3">
      {PRINCIPLES.map(([k, t, d, srcs], i) => (
        <article
          key={t}
          className="pr3__card"
          data-cursor={t}
          onMouseEnter={() => {
            setH(i);
            sound.blip(420 + i * 90, 0.12, 0.05);
          }}
          onMouseLeave={() => setH(-1)}
        >
          <Twist srcs={srcs} index={h === i ? 1 : 0} dur={1000} alt={t} snapBack />
          <div className="pr3__txt">
            <span className="jp">{k}</span>
            <h3>{t}</h3>
            <p>{d}</p>
          </div>
        </article>
      ))}
    </div>
  );
}
const FACTS = [
  ['2021', 'Founded in Kyoto'],
  ['12', 'Designers & engineers'],
  ['80+', 'Projects shipped'],
  ['9', 'Countries served'],
];
export default function About() {
  return (
    <section className="about fade">
      <header className="pg-head">
        <h1>
          About <small className="jp">私たちについて</small>
        </h1>
        <p>
          velto is a small, independent studio in Kyoto. We shape brands, objects and websites for people who care about
          craft — calm on the surface, rich in detail.
        </p>
      </header>
      <div className="ab2">
        <p className="lbl ab2__lbl">
          Three words we work by <span className="jp">心得</span>
        </p>
        <Principles />
      </div>
      <div className="ab3">
        <div className="ab3__grid">
          {FACTS.map(([n, l]) => (
            <div key={l}>
              <b>{n}</b>
              <span>{l}</span>
            </div>
          ))}
        </div>
        <p className="ab3__cl">Founded by Aiko Tanabe. Some of the brands we’ve shaped:</p>
        <Logos dark />
      </div>
    </section>
  );
}
