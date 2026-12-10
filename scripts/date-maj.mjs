#!/usr/bin/env node
/**
 * date-maj.mjs — écrit src/data/date-maj.json (MASTERFACTORY IV.8.2), copie adaptée de la trame :
 *   date  : dernier vrai changement du site (commit qui touche src/ ou public/, hors fichiers que la tâche
 *           `rebuild` réécrit chaque jour : registre des sponsors, tables copiées, jours fériés) ;
 *   pages : pour chaque adresse, date du dernier commit qui touche SON fichier de contenu
 *           (src/content/pages/<id>.ts, src/content/home.ts pour l'accueil) : « mis à jour le », dateModified, lastmod ;
 *   created : date du premier commit de ce fichier (datePublished).
 *
 * Lancé avant chaque build (« prebuild »). Clone superficiel (CI, fetch-depth 1) ou pas de git : on garde le
 * fichier déjà enregistré, écrit au dernier build local ; il est commité.
 * Usage : node scripts/date-maj.mjs [--test]
 */
import { execSync } from 'node:child_process';
import { existsSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';

const FICHIER = 'src/data/date-maj.json';
const sh = (c) => { try { return execSync(c, { stdio: ['ignore', 'pipe', 'ignore'] }).toString().trim(); } catch { return ''; } };
const AUTO = ['src/data/date-maj.json', 'src/data/sponsors-meta.json', 'src/data/soc.json', 'src/data/fees.json', 'src/data/bank-holidays.json', 'public/data'];

export function dates() {
  if (sh('git rev-parse --is-shallow-repository') !== 'false') return null;
  const date = sh(`git log -1 --format=%cs -- src public ${AUTO.map((f) => `':!${f}'`).join(' ')}`);
  const pages = {}, created = {};
  const one = (path, file) => {
    pages[path] = sh(`git log -1 --format=%cs -- ${file}`);
    created[path] = sh(`git log --diff-filter=A --format=%cs -- ${file}`).split('\n').pop();
  };
  one('/en/', 'src/content/home.ts');
  for (const f of readdirSync('src/content/pages').filter((x) => x.endsWith('.ts') && !x.startsWith('_'))) {
    const slug = readFileSync(`src/content/pages/${f}`, 'utf8').match(/^\s*slug:\s*'([^']+)'/m)?.[1] ?? f.replace(/\.ts$/, '');
    one(`/en/${slug}/`, `src/content/pages/${f}`);
  }
  // A file not committed yet has no date: it changes today.
  const today = new Date().toISOString().slice(0, 10);
  for (const k of Object.keys(pages)) { pages[k] ||= today; created[k] ||= pages[k]; }
  return { date: date || today, pages, created };
}

if (process.argv.includes('--test')) {
  const d = dates();
  const ok = (x) => /^\d{4}-\d\d-\d\d$/.test(x);
  console.assert(d === null || (ok(d.date) && Object.values(d.pages).every(ok) && Object.keys(d.pages).every((k) => d.created[k] <= d.pages[k])), 'date mal formée ou création après mise à jour');
  console.log(`date-maj : ${d ? `${d.date}, ${Object.keys(d.pages).length} pages, ${new Set(Object.values(d.pages)).size} dates` : '(pas de git complet ici)'}`);
} else {
  const ancien = existsSync(FICHIER) ? readFileSync(FICHIER, 'utf8') : '';
  const d = dates();
  if (!d && !ancien) { console.error('date-maj : ni historique git ni date enregistrée'); process.exit(1); }
  const neuf = d ? JSON.stringify(d, null, 1) + '\n' : ancien;
  if (neuf !== ancien) writeFileSync(FICHIER, neuf);
  console.log(`date-maj : ${JSON.parse(neuf).date}${neuf === ancien ? ' (inchangée)' : ''}`);
}
