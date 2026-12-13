'use client';
import { useState } from 'react';
import { clients } from '../components/data';
import { sound } from '../components/sound';
import Twist from '../components/Twist';
const PRINCIPLES = [
  ['静', 'Quiet', 'We remove until only what matters is left. Calm layouts, soft motion, nothing that shouts.', ['img/p-1590422749897.jpg', 'img/p-1578749556568.jpg']],
  ['長', 'Lasting', 'Brands should age like good ceramics. We design systems that still feel right in ten years.', ['img/p-1565193566173.jpg', 'img/p-1610701596007.jpg']],
  ['美', 'Beautiful', 'Craft is in the details — the weight of a line, the timing of a fade, the paper a box is made of.', ['img/p-1517705008128.jpg', 'img/p-1503602642458.jpg']],
];
// Three large cards; the one you hover twists over to its second image.
function Principles() {
  const [h, setH] = useState(-1);
  return (
    <div className="pr3">{PRINCIPLES.map(([k, t, d, srcs], i) => (
      <article key={t} className="pr3__card" data-cursor={t} onMouseEnter={() => { setH(i); sound.blip(420 + i * 90, 0.12, 0.05); }} onMouseLeave={() => setH(-1)}>
        <Twist srcs={srcs} index={h === i ? 1 : 0} dur={1000} alt={t} snapBack />
        <div className="pr3__txt"><span className="jp">{k}</span><h3>{t}</h3><p>{d}</p></div>
      </article>))}
    </div>
  );
}
const FACTS = [['2021', 'Founded in Kyoto'], ['12', 'Designers & engineers'], ['80+', 'Projects shipped'], ['9', 'Countries served']];
export default function About() {
  return (
    <section className="about fade">
      <header className="pg-head"><h1>About <small className="jp">私たちについて</small></h1><p>velto is a small, independent studio in Kyoto. We shape brands, objects and websites for people who care about craft — calm on the surface, rich in detail.</p></header>
      <div className="ab2">
        <p className="lbl ab2__lbl">Three words we work by</p>
        <Principles />
        </div>
      <div className="ab3">
        <div className="ab3__grid">{FACTS.map(([n, l]) => <div key={l}><b>{n}</b><span>{l}</span></div>)}</div>
        <p className="ab3__cl">Founded by Aiko Tanabe. Working with {clients.slice(0, 5).join(', ')} and others.</p>
      </div>
    </section>
  );
}
