'use client';
import Twist from './Twist';
import { sound } from './sound';

// The project card used on Works and on the Studio home, so both look the same.
export default function WorkCard({ w, k, hover, setHover }) {
  return (
    <a
      href={`#work-${w.slug}`}
      className={'card c' + (k % 5)}
      data-cursor="View"
      onMouseEnter={() => {
        setHover(w.slug);
        sound.blip(460 + k * 30, 0.06, 0.04);
      }}
      onMouseLeave={() => setHover(null)}
      style={{ animationDelay: k * 0.06 + 's' }}
    >
      <div className="card__img">
        <Twist srcs={[w.image, w.gallery[0]]} index={hover === w.slug ? 1 : 0} alt={w.title} dur={950} snapBack />
      </div>
      <div className="card__meta">
        <span className="n">{w.n}</span>
        <b>{w.title}</b>
        <span>{w.category}</span>
        <span className="y">{w.year}</span>
      </div>
    </a>
  );
}
