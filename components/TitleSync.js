'use client';
import { useEffect } from 'react';
import { useRoute } from './route';
import { works } from './data';
const pages = {
  about: 'About',
  works: 'Works',
  lab: 'Lab',
  contact: 'Contact',
  services: 'Services',
  pricing: 'Pricing',
  studio: 'Studio',
  journal: 'Journal',
  'home-2': 'Studio Home',
};
import { posts } from './data';
const legal = {
  'legal-privacy': 'Privacy',
  'legal-cookie': 'Cookies',
  'legal-terms': 'Terms',
  'legal-company': 'Company',
};
const base = 'velto - Web Creative Studio';
export default function TitleSync() {
  const route = useRoute();
  useEffect(() => {
    let title = base;
    if (pages[route]) title = `${pages[route]} — velto`;
    else if (legal[route]) title = `${legal[route]} — velto`;
    else if (route.startsWith('post-')) {
      const p = posts.find((x) => x.slug === route.slice(5));
      title = `${p ? p.title : 'Not found'} — velto`;
    } else if (route && !route.startsWith('work-')) title = 'Not found — velto';
    else if (route.startsWith('work-')) {
      const work = works.find((w) => w.slug === route.slice(5));
      title = work ? `${work.title} — velto` : 'Project not found — velto';
    }
    document.title = title;
  }, [route]);
  return null;
}
