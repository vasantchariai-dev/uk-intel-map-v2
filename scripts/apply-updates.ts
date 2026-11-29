// npm run apply-updates: review proposed changes in updates/ and merge the ones
// you accept into data/schemes.json. Nothing is applied without a yes.
//
//   npm run apply-updates                    review every pending file, one change at a time
//   npm run apply-updates -- updates/x.json  review one file
//   npm run apply-updates -- --dry-run       show what would change, change nothing
//   npm run apply-updates -- --yes           accept every change (use only on a reviewed pull request)
//
// Accepted patches change the scheme, add a history entry and the source, and
// set last_checked. A new scheme needs its type, stage and themes: you are asked
// for them, or, with --yes, it stays in updates/ until someone supplies them.
// Reviewed files move to updates/applied/ with a note of what was accepted.
import { existsSync, mkdirSync, readFileSync, unlinkSync, writeFileSync } from 'node:fs';
import { basename, join } from 'node:path';
import { execFileSync } from 'node:child_process';
import { createInterface } from 'node:readline';
import { LOC_PRECISIONS, SCHEME_TYPES, STAGES, THEMES, type Scheme } from '../src/schema';
import {
  applyPatch,
  buildScheme,
  checkFile,
  describePatch,
  missingForNew,
  pendingFiles,
  updateFileSchema,
  type NewScheme,
} from './updates-lib';

const args = process.argv.slice(2);
const flag = (name: string) => args.includes(name);
const option = (name: string) => {
  const i = args.indexOf(name);
  return i >= 0 ? args[i + 1] : undefined;
};
const DRY = flag('--dry-run');
const YES = flag('--yes');
const DATA = option('--data-dir') ?? 'data';
const UPDATES = option('--updates-dir') ?? 'updates';
const TODAY = option('--today') ?? new Date().toISOString().slice(0, 10);
const named = args.filter((a, i) => !a.startsWith('--') && !['--data-dir', '--updates-dir', '--today'].includes(args[i - 1]));

const schemesPath = join(DATA, 'schemes.json');
const schemesFile = JSON.parse(readFileSync(schemesPath, 'utf8'));
const schemes: Scheme[] = schemesFile.schemes;
const regions: { id: string }[] = JSON.parse(readFileSync(join(DATA, 'regions.json'), 'utf8')).regions;
const regionIds = new Set(regions.map((r) => r.id));

// Region-wide schemes need a nominal point; use the middle of the region's other schemes.
function regionPoint(region: string): [number, number] {
  const inRegion = schemes.filter((s) => s.region === region);
  if (!inRegion.length) return [-1.5, 53];
  return [inRegion.reduce((t, s) => t + s.lng, 0) / inRegion.length, inRegion.reduce((t, s) => t + s.lat, 0) / inRegion.length];
}

// Answers are queued line by line, so typed and piped input both work. If input
// ends, every further question is answered "q" (stop, leave the rest pending).
const rl = YES || DRY ? null : createInterface({ input: process.stdin, terminal: false });
const queued: string[] = [];
const waiting: ((line: string) => void)[] = [];
let inputClosed = false;
rl?.on('line', (line) => (waiting.length ? waiting.shift()!(line) : queued.push(line)));
rl?.on('close', () => {
  inputClosed = true;
  while (waiting.length) waiting.shift()!('q');
});
async function ask(question: string): Promise<string> {
  process.stdout.write(question);
  const line = queued.length ? queued.shift()! : inputClosed ? 'q' : await new Promise<string>((resolve) => waiting.push(resolve));
  if (!process.stdin.isTTY) process.stdout.write(line + '\n');
  return line.trim();
}
/** Thrown when the reviewer types q part-way through a new scheme. */
class Quit extends Error {}

async function choose<T extends string>(label: string, options: readonly T[]): Promise<T> {
  for (;;) {
    const answer = await ask(`  ${label} (${options.join(', ')}): `);
    if (answer === 'q') throw new Quit();
    if ((options as readonly string[]).includes(answer)) return answer as T;
    console.log('  Not one of the options. Try again.');
  }
}

async function completeNew(n: NewScheme): Promise<Partial<Scheme> | null> {
  const answers: Partial<Scheme> = {};
  for (const field of missingForNew(n)) {
    if (field === 'type') answers.type = await choose('Type', SCHEME_TYPES);
    if (field === 'stage') answers.stage = await choose('Stage', STAGES);
    if (field === 'themes') {
      for (;;) {
        const typed = await ask(`  Themes, comma-separated (${THEMES.join(', ')}): `);
        if (typed === 'q') throw new Quit();
        const list = typed.split(',').map((t) => t.trim()).filter(Boolean);
        if (list.length && list.every((t) => (THEMES as readonly string[]).includes(t))) {
          answers.themes = list as Scheme['themes'];
          break;
        }
        console.log('  Use one or more of the listed themes.');
      }
    }
  }
  if (!n.loc_precision) {
    answers.loc_precision = await choose('Location precision ("region" if it covers the whole area)', LOC_PRECISIONS);
    if (answers.loc_precision !== 'region') {
      answers.place = await ask('  Place name: ');
      const lat = Number(await ask('  Latitude: '));
      const lng = Number(await ask('  Longitude: '));
      if (!Number.isFinite(lat) || !Number.isFinite(lng)) {
        console.log('  Coordinates not valid: skipped. It stays in updates/.');
        return null;
      }
      Object.assign(answers, { lat, lng });
    }
  }
  return answers;
}

async function decide(): Promise<'y' | 'n' | 'q'> {
  if (YES) return 'y';
  for (;;) {
    const a = (await ask('  Apply this? [y]es, [n]o, [q]uit: ')).toLowerCase();
    if (a === 'y' || a === 'n' || a === 'q') return a;
  }
}

const files = named.length ? named : pendingFiles(UPDATES);
if (!files.length) {
  console.log('No pending update files in updates/.');
  process.exit(0);
}

let quit = false;
let applied = 0;
for (const file of files) {
  if (quit) break;
  console.log(`\n=== ${basename(file)}`);
  const problems = checkFile(file, schemes, regionIds);
  if (problems.length) {
    console.log('Skipped: this file has problems.');
    for (const p of problems) console.log('  - ' + p);
    continue;
  }
  const doc = updateFileSchema.parse(JSON.parse(readFileSync(file, 'utf8')));
  const accepted: string[] = [];
  const rejected: string[] = [];
  const pendingNew: NewScheme[] = [];

  for (const p of doc.patches) {
    if (quit) break;
    const i = schemes.findIndex((s) => s.id === p.id);
    console.log('\n' + describePatch(p, schemes[i]).join('\n'));
    if (DRY) continue;
    const answer = await decide();
    if (answer === 'q') quit = true;
    else if (answer === 'y') {
      schemes[i] = applyPatch(schemes[i], p, TODAY);
      accepted.push(p.id);
    } else rejected.push(p.id);
  }

  for (const n of doc.new) {
    if (quit) {
      pendingNew.push(n);
      continue;
    }
    const missing = missingForNew(n);
    console.log(`\nNew scheme: ${n.name} (${n.id})`);
    console.log(`  status: ${n.status}`, `\n  source: ${n.sources[0].title} <${n.sources[0].url}>`, `\n  quote: "${n.evidence.quote}"`);
    if (missing.length) console.log(`  still needs: ${missing.join(', ')}`);
    if (DRY) continue;
    if (YES && (missing.length || !n.loc_precision)) {
      console.log('  Left in updates/: it needs a person to set its type, stage, themes or location.');
      pendingNew.push(n);
      continue;
    }
    const answer = await decide();
    if (answer === 'q') {
      quit = true;
      pendingNew.push(n);
      continue;
    }
    if (answer === 'n') {
      rejected.push(n.id);
      continue;
    }
    let answers: Partial<Scheme> | null = {};
    if (!YES) {
      try {
        answers = await completeNew(n);
      } catch (e) {
        if (!(e instanceof Quit)) throw e;
        quit = true;
        answers = null;
      }
    }
    if (!answers) {
      pendingNew.push(n);
      continue;
    }
    schemes.push(buildScheme(n, answers, regionPoint(n.region), TODAY));
    accepted.push(n.id);
  }

  if (DRY) continue;
  applied += accepted.length;
  // Patches not reached because of quit stay pending too.
  const reviewed = new Set([...accepted, ...rejected]);
  const pendingPatches = doc.patches.filter((p) => !reviewed.has(p.id));
  mkdirSync(join(UPDATES, 'applied'), { recursive: true });
  const record = { ...doc, _review: { reviewed: TODAY, accepted, rejected } };
  writeFileSync(join(UPDATES, 'applied', basename(file)), JSON.stringify(record, null, 2) + '\n');
  if (pendingPatches.length || pendingNew.length) {
    writeFileSync(file, JSON.stringify({ ...doc, patches: pendingPatches, new: pendingNew }, null, 2) + '\n');
    console.log(`\n${basename(file)}: ${accepted.length} accepted, ${rejected.length} rejected, ${pendingPatches.length + pendingNew.length} left in updates/.`);
  } else {
    if (existsSync(file)) unlinkSync(file);
    console.log(`\n${basename(file)}: ${accepted.length} accepted, ${rejected.length} rejected. Moved to updates/applied/.`);
  }
}

rl?.close();
if (!DRY && applied) {
  schemesFile.schemes = schemes;
  schemesFile._meta.last_checked = TODAY;
  writeFileSync(schemesPath, JSON.stringify(schemesFile, null, 2) + '\n');
  console.log(`\n${applied} change(s) written to ${schemesPath}. Run npm run validate, then commit.`);
  // Keep the watcher's list of scheme names in step with the data.
  if (DATA === 'data') execFileSync('node', ['scripts/export-watch-list.mjs'], { stdio: 'inherit' });
} else if (!DRY) console.log('\nNothing applied.');
