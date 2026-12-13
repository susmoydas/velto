// Make the static export portable: relative paths and no "_"-prefixed files.
// Vercel serves the native Next export, so keep _next intact there.
import fs from 'fs'; import path from 'path';
if (process.env.VERCEL) process.exit(0);
const out = 'out'; fs.renameSync(path.join(out, '_next'), path.join(out, 'assets'));
const walk = d => fs.readdirSync(d, { withFileTypes: true }).flatMap(e => e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]);
for (const f of walk(out)) {
  if (path.basename(f).startsWith('_') || !(f.startsWith('out/assets') || f.startsWith('out/img') || f.startsWith('out/fonts') || f === 'out/index.html')) { fs.rmSync(f); continue; }
  if (/\.(html|js|css)$/.test(f)) { const s = fs.readFileSync(f, 'utf8'); const t = s.replaceAll('_next/', 'assets/'); if (s !== t) fs.writeFileSync(f, t); }
}
for (const e of fs.readdirSync(out)) if (!['assets', 'img', 'fonts', 'index.html'].includes(e)) fs.rmSync(path.join(out, e), { recursive: true, force: true });
