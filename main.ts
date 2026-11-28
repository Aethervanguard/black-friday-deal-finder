// RealPrice Friday — the handover program for black-friday-deal-finder-01.
// The site itself is plain static files in app/ beside this file: an
// index.html that opens in any browser, its deals in app/data.js, its look in
// app/style.css, its search and filters in app/main.js. Nothing it runs,
// styles or shows loads over the network. This program copies app/ and
// screenshots/ into the grading output directory and writes dossier.json,
// the summary the judge reads, with the vendored make.fun library.
// vendor/makefun-frontend.ts must stay exactly as the kit shipped it: the
// scorer rebuilds the dossier with its own copy and compares byte for byte.
//
// Run locally with:  mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
// (Node 22 or later. Outside the grader, MAKEFUN_OUTPUT_DIR stands in for
// /output.)

import { cpSync, existsSync, mkdirSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

const rootDir = dirname(fileURLToPath(import.meta.url));
const destDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

function copyTree(from, to) {
  mkdirSync(to, { recursive: true });
  cpSync(from, to, { recursive: true });
}

function countEntries(dir) {
  let n = 0;
  for (const name of readdirSync(dir)) {
    n += 1;
    const p = join(dir, name);
    if (statSync(p).isDirectory()) n += countEntries(p);
  }
  return n;
}

mkdirSync(destDir, { recursive: true });
copyTree(join(rootDir, 'app'), join(destDir, 'app'));
if (existsSync(join(rootDir, 'screenshots'))) {
  copyTree(join(rootDir, 'screenshots'), join(destDir, 'screenshots'));
}

const dossier = buildDossier(destDir, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
});
writeFileSync(join(destDir, 'dossier.json'), dossier);

console.log(
  'RealPrice Friday handed in: ' +
  countEntries(join(destDir, 'app')) + ' app entries -> ' + destDir,
);
