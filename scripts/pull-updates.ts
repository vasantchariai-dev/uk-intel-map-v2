// npm run pull-updates: collects the council papers watcher's proposed map
// updates from its own repository (vasantchariai-dev/councilwatch), on its
// watcher/YYYY-MM-DD branches, into this repository's updates/ folder for review.
//
// The watcher keeps its own data. Its scheme ids match the map's, but the map
// tracks some schemes the watcher doesn't know about yet, so this step:
//   - drops patches for schemes the map doesn't have (listed, not silent);
//   - drops "new scheme" proposals the map already tracks, by id, name or alias;
//   - skips files it has pulled before (recorded in updates/pulled.json).
// Nothing in data/ changes. Review with npm run apply-updates.
//
//   npm run pull-updates                 pull from GitHub
//   npm run pull-updates -- --repo <dir>  pull from a local copy (for testing)
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import type { Scheme } from '../src/schema';
import { updateFileSchema, UPDATE_NAME, type UpdateFile } from './updates-lib';

const args = process.argv.slice(2);
const option = (name: string) => {
  const i = args.indexOf(name);
  return i >= 0 ? args[i + 1] : undefined;
};
const REMOTE = option('--repo') ?? 'https://github.com/vasantchariai-dev/councilwatch';
const DATA = option('--data-dir') ?? 'data';
const UPDATES = option('--updates-dir') ?? 'updates';
const CACHE = option('--cache') ?? join('data', 'raw', 'councilwatch.git');

const git = (...a: string[]) => execFileSync('git', ['--git-dir', CACHE, ...a], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] });

// A bare cache of the watcher's branches. Public repository: no sign-in needed.
if (!existsSync(CACHE)) {
  mkdirSync(CACHE, { recursive: true });
  execFileSync('git', ['init', '--bare', '--quiet', CACHE]);
}
// Fetching a pattern that matches nothing is an error in git, so check first.
const remoteHeads = execFileSync('git', ['ls-remote', '--heads', REMOTE, 'refs/heads/watcher/*'], { encoding: 'utf8' }).trim();
if (!remoteHeads) {
  console.log('No watcher branches yet: nothing to pull.');
  process.exit(0);
}
git('fetch', '--quiet', '--prune', '--depth', '50', REMOTE, '+refs/heads/watcher/*:refs/remotes/watcher/*');
const branches = git('for-each-ref', '--format=%(refname:short)', 'refs/remotes/watcher/')
  .split('\n')
  .filter(Boolean)
  .filter((b) => !b.includes('/test-'));

const schemes: Scheme[] = JSON.parse(readFileSync(join(DATA, 'schemes.json'), 'utf8')).schemes;
const byId = new Set(schemes.map((s) => s.id));
const norm = (s: string) =>
  s.toLowerCase().replace(/&/g, ' and ').replace(/^the\s+/, '').replace(/[^a-z0-9]+/g, ' ').trim();
// "Smithfield, Birmingham", "Arden Cross, Solihull (HS2 Interchange)" and "BRT2 – Belfast Rapid Transit"
// also match "Smithfield", "Arden Cross" and "Belfast Rapid Transit".
const variants = (n: string) => [n, n.split(',')[0], n.split(' (')[0], ...n.split(/\s[–—-]\s/)];
const namesByRegion = new Map<string, Set<string>>();
for (const s of schemes) {
  const set = namesByRegion.get(s.region) ?? new Set<string>();
  for (const n of [s.name, ...s.aliases]) for (const v of variants(n)) set.add(norm(v));
  namesByRegion.set(s.region, set);
}
const knownName = (region: string, name: string) => variants(name).some((v) => namesByRegion.get(region)?.has(norm(v)));

mkdirSync(UPDATES, { recursive: true });
const logPath = join(UPDATES, 'pulled.json');
const log: { file: string; branch: string; commit: string; pulled: string; dropped: string[] }[] = existsSync(logPath)
  ? JSON.parse(readFileSync(logPath, 'utf8'))
  : [];
// A file is pulled once, whichever branch carries it: later watcher branches also contain earlier days' files.
const seen = new Set(log.map((l) => l.file));
const today = new Date().toISOString().slice(0, 10);

let pulled = 0;
for (const branch of branches) {
  const commit = git('rev-parse', branch).trim();
  const files = git('ls-tree', '--name-only', `${branch}:updates`)
    .split('\n')
    .filter((f) => UPDATE_NAME.test(f));
  for (const file of files) {
    if (seen.has(file) || existsSync(join(UPDATES, 'applied', file))) continue;
    const parsed = updateFileSchema.safeParse(JSON.parse(git('show', `${branch}:updates/${file}`)));
    if (!parsed.success) {
      console.log(`${branch} ${file}: not in the expected format, skipped.`);
      for (const issue of parsed.error.issues.slice(0, 5)) console.log(`  - ${issue.path.join('.')}: ${issue.message}`);
      continue;
    }
    const doc: UpdateFile = parsed.data;
    const dropped: string[] = [];
    const patches = doc.patches.filter((p) => byId.has(p.id) || (dropped.push(`patch for ${p.id}: not on the map`), false));
    const fresh = doc.new.filter((n) => {
      const known = byId.has(n.id) || knownName(n.region, n.name);
      if (known) dropped.push(`new scheme "${n.name}": the map already tracks it`);
      return !known;
    });
    log.push({ file, branch, commit, pulled: today, dropped });
    if (!patches.length && !fresh.length) {
      console.log(`${branch} ${file}: nothing new for the map.`);
      continue;
    }
    // A file of the same name already waiting for review is added to, not replaced.
    const target = join(UPDATES, file);
    const merged = existsSync(target) ? updateFileSchema.parse(JSON.parse(readFileSync(target, 'utf8'))) : { ...doc, patches: [], new: [] };
    merged.patches.push(...patches.filter((p) => !merged.patches.some((q) => q.id === p.id && q.evidence.quote === p.evidence.quote)));
    merged.new.push(...fresh.filter((n) => !merged.new.some((m) => m.id === n.id)));
    merged._meta = { ...merged._meta, pulled_from: `${REMOTE} ${branch}` };
    writeFileSync(target, JSON.stringify(merged, null, 2) + '\n');
    pulled++;
    console.log(`${branch} ${file}: ${patches.length} scheme updates, ${fresh.length} possible new schemes.`);
    for (const d of dropped) console.log(`  dropped: ${d}`);
  }
}
writeFileSync(logPath, JSON.stringify(log, null, 2) + '\n');
console.log(
  branches.length
    ? `\n${pulled} file(s) pulled from ${branches.length} watcher branch(es). Review with npm run apply-updates.`
    : '\nNo watcher branches yet.',
);
