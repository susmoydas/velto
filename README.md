# velto — Creative studio website (Next.js)

Live: https://velto-theta-three.vercel.app
Repo: https://github.com/susmoydas/velto

## Run it
1. Install Node.js 20 or newer (https://nodejs.org).
2. Open a terminal in this folder and run:
   npm install
   npm run dev
3. Open http://localhost:3000

## Build for upload
   npm run build
The finished website is created in the `out/` folder. Upload the contents of `out/` to any host (Netlify, Vercel, cPanel...).
To preview the built site: `npm run start` → http://localhost:3000

## Deploy
- Vercel: run `vercel --prod` from this folder. On Vercel the build keeps
  absolute `/_next/` paths; every other host gets portable relative paths.
- GitHub: `git push` updates https://github.com/susmoydas/velto.
  Connect the repo once in Vercel → Project → Settings → Git for auto-deploys.

## Where things are
- app/            layout, global styles (globals.css), fonts
- views/          one file per page: Home, Works, Work (project detail), About, Lab, Contact, Legal
- components/     shared parts: Chrome (header/footer), Twist (paper flip effect), BigLetters, Cursor, sound, data
- components/data.js   all text content: projects, lab items, studio info — edit here
- public/img/     all images

Pages use hash links (#works, #about, #lab, #contact, #work-<name>) so the site runs on any host without server setup.
The contact form is design-only; connect an email service (e.g. Formspree, Resend) before launch.
