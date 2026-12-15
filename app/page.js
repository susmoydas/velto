'use client';
import { useRoute } from '../components/route';
import { works } from '../components/data';
import Works from '../views/Works';
import Work from '../views/Work';
import About from '../views/About';
import Home from '../views/Home';
import Lab from '../views/Lab';
import Contact from '../views/Contact';
import Legal from '../views/Legal';
import Services from '../views/Services';
import Pricing from '../views/Pricing';
import Team from '../views/Team';
import { Journal, Post } from '../views/Journal';
import NotFound from '../views/NotFound';
import HomeStudio from '../views/HomeStudio';
const simple = {
  works: Works,
  about: About,
  lab: Lab,
  contact: Contact,
  services: Services,
  pricing: Pricing,
  studio: Team,
  journal: Journal,
  'home-2': HomeStudio,
};
export default function Page() {
  const r = useRoute();
  let v;
  if (r === '') v = <Home />;
  else if (simple[r]) {
    const V = simple[r];
    v = <V />;
  } else if (r.startsWith('work-') && works.some((w) => w.slug === r.slice(5))) v = <Work slug={r.slice(5)} />;
  else if (r.startsWith('post-')) v = <Post slug={r.slice(5)} />;
  else if (['legal-privacy', 'legal-cookie', 'legal-terms', 'legal-company'].includes(r)) v = <Legal p={r.slice(6)} />;
  else v = <NotFound />;
  return <div key={r}>{v}</div>;
}
