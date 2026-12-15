// Make the static export portable: relative paths and no "_"-prefixed files.
// Vercel serves the native Next export, so keep _next intact there.
import fs from 'fs'; import path from 'path';
const out = 'out';
if (process.env.VERCEL) process.exit(0);
fs.renameSync(path.join(out, '_next'), path.join(out, 'assets'));

// Files at the top level that belong to the site and must survive the cleanup.
const keepRoot = new Set(['index.html', '404.html', 'icon.svg', 'favicon.ico', 'apple-icon.png', 'apple-touch-icon.png', 'icon-512.png', 'og.jpg', 'robots.txt', 'sitemap.xml']);
const keep = f => f.startsWith('out/assets') || f.startsWith('out/img') || f.startsWith('out/fonts')
  || (path.dirname(f) === 'out' && keepRoot.has(path.basename(f)));

const walk = d => fs.readdirSync(d, { withFileTypes: true }).flatMap(e => e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]);
for (const f of walk(out)) {
  if (path.basename(f).startsWith('_') || !keep(f)) { fs.rmSync(f); continue; }
  if (/\.(html|js|css)$/.test(f)) { const s = fs.readFileSync(f, 'utf8'); const t = s.replaceAll('_next/', 'assets/'); if (s !== t) fs.writeFileSync(f, t); }
}

// Remove folders the cleanup emptied (e.g. build manifests).
const prune = d => {
  for (const e of fs.readdirSync(d, { withFileTypes: true })) if (e.isDirectory()) prune(path.join(d, e.name));
  if (d !== out && fs.readdirSync(d).length === 0) fs.rmdirSync(d);
};
prune(out);
