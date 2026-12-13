// Static export. The relative asset prefix is only used for the production build,
// so the built site works from any folder or host; `npm run dev` uses normal paths.
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const dir = path.dirname(fileURLToPath(import.meta.url));
const isBuild = process.env.NODE_ENV === 'production';
// Vercel builds and serves from the domain root, so it needs normal absolute
// asset paths. Other static hosts get relative paths via postbuild so the
// exported folder works from any subdirectory.
const onVercel = !!process.env.VERCEL;

export default {
  output: 'export',
  assetPrefix: isBuild && !onVercel ? '.' : undefined,
  images: { unoptimized: true },
  // A lockfile in the home folder makes Turbopack infer ~ as the project root.
  // Pin it to this folder so it doesn't watch the whole home directory.
  turbopack: { root: dir },
};
