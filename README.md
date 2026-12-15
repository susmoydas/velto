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
- views/          one file per page: Home, Works, Work (project detail), About, Services, Pricing (+FAQ),
                  Journal (+post), Team (studio & careers),
                  HomeStudio (#home-2), Lab, Contact, Legal, NotFound (404)
- components/     shared parts: Chrome (header/footer), Twist (paper flip effect), BigLetters, Cursor, sound, data
- components/data.js   all text content: projects, lab items, studio info — edit here
- public/img/     all images

Pages use hash links (#works, #services, #pricing, #journal, #post-<name>, #studio, #about, #lab, #contact, #work-<name>) so the site runs on any host without server setup.
## Contact form
Create a free form at https://formspree.io, then paste its URL into `studio.formEndpoint` in components/data.js.
Left empty, the form runs in demo mode (shows the thank-you screen, sends nothing).

## Content
Projects, services, pricing plans, FAQ, journal posts, team, jobs and testimonials are all in components/data.js.

## Credits
Font: Satoshi (Fontshare, free licence), Outfit (OFL), Noto Serif JP (OFL). Demo photos: Unsplash — replace with your own.
