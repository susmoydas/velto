# velto — Next.js studio site

Run locally: `npm install && npm run dev` → http://localhost:3000
Static build: `npm run build` → `out/` (upload anywhere: Vercel, Netlify, any static host).

Routes are hash-based (#works, #work-<slug>, #about, #lab, #contact, #legal-privacy) so the build runs on any host.
Edit content in `components/data.js`; images in `public/img`, Satoshi font in `app/fonts`.
