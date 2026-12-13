'use client';
import { useRoute } from '../components/route';
import Works from '../views/Works'; import Work from '../views/Work'; import About from '../views/About';
import Home from '../views/Home'; import Lab from '../views/Lab'; import Contact from '../views/Contact'; import Legal from '../views/Legal';
export default function Page() {
  const r = useRoute();
  let v = <Home />;
  if (r === 'works') v = <Works />; else if (r.startsWith('work-')) v = <Work slug={r.slice(5)} />;
  else if (r === 'about') v = <About />; else if (r === 'lab') v = <Lab />; else if (r === 'contact') v = <Contact />;
  else if (r.startsWith('legal-')) v = <Legal p={r.slice(6)} />;
  return <div key={r}>{v}</div>;
}
