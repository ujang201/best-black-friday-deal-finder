// DealHound — the hand-in program (Node 22, standard library only).
//
// The site is the plain static files in app/ beside this file: index.html,
// style.css and the ES modules that render the deals, with the deals held in
// app/data.js. Nothing the site runs, styles or shows loads over the
// network, and every deal links out to its store.
//
// This program hands the entry in: it copies app/ and screenshots/ into the
// grader's output directory and writes dossier.json there, the summary the
// judge reads (the screenshots, the first load's files and bytes, and the
// source), using the vendored make.fun library. vendor/makefun-frontend.ts
// stays exactly as the kit shipped it: the scorer rebuilds the dossier with
// its own copy and compares the two byte for byte.
//
// Outside the grader, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
// Serve the site locally with `node serve.ts`, then open http://localhost:8080.

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// Fail loudly instead of handing in an empty site: the entry is worthless
// without its index page, and a silent copy would hide a broken repo.
if (!existsSync(join(here, 'app', 'index.html'))) {
  throw new Error('app/index.html is missing: the site cannot be handed in');
}

mkdirSync(out, { recursive: true });
cpSync(join(here, 'app'), join(out, 'app'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) {
  cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });
}

// The scorer's own caps (from the kit's reference/gate.json): only
// text_max_bytes shapes the bytes; the other limits refuse an entry the
// scorer would refuse — more than 4 screenshots or one over 256 KiB, more
// than 993 files and directories in app/, or app/ over 16 MiB in all.
writeFileSync(
  join(out, 'dossier.json'),
  buildDossier(out, {
    text_max_bytes: 163840,
    screenshots: { max: 4, max_bytes: 262144 },
    app_max_files: 993,
    app_max_bytes: 16777216,
  }),
);
