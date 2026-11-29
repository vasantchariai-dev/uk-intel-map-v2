// Tests for the update pipeline: npm run apply-updates and npm run check-updates.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { cpSync, mkdtempSync, readFileSync, readdirSync, writeFileSync, existsSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { spawnSync } from 'node:child_process';

const tsx = join('node_modules', '.bin', 'tsx');
function workspace() {
  const dir = mkdtempSync(join(tmpdir(), 'updates-'));
  for (const f of ['schemes.json', 'regions.json']) cpSync(join('data', f), join(dir, 'data', f));
  cpSync('tests/fixtures/2026-11-30-wm.json', join(dir, 'updates', '2026-11-30-wm.json'));
  return dir;
}
const run = (dir, extra = [], input = '') =>
  spawnSync(tsx, ['scripts/apply-updates.ts', '--data-dir', join(dir, 'data'), '--updates-dir', join(dir, 'updates'), '--today', '2026-11-30', ...extra], { input, encoding: 'utf8' });
const scheme = (dir, id) => JSON.parse(readFileSync(join(dir, 'data', 'schemes.json'), 'utf8')).schemes.find((s) => s.id === id);

test('a dry run changes nothing', () => {
  const dir = workspace();
  const before = readFileSync(join(dir, 'data', 'schemes.json'), 'utf8');
  const r = run(dir, ['--dry-run']);
  assert.equal(r.status, 0, r.stderr);
  assert.match(r.stdout, /was: .*\n\s+now: Test status from a fixture\./);
  assert.equal(readFileSync(join(dir, 'data', 'schemes.json'), 'utf8'), before);
});

test('--yes applies the patch with history, source and last_checked, and leaves the incomplete new scheme pending', () => {
  const dir = workspace();
  const r = run(dir, ['--yes']);
  assert.equal(r.status, 0, r.stderr);
  const s = scheme(dir, 'wm-sports-quarter');
  assert.equal(s.status, 'Test status from a fixture.');
  assert.equal(s.status_date, '2026-11-27');
  assert.equal(s.last_checked, '2026-11-30');
  assert.deepEqual(s.history.at(-1), { date: '2026-11-27', change: 'Test status from a fixture.', source: 'https://governance.wmca.org.uk/test' });
  assert.ok(s.sources.some((x) => x.url === 'https://governance.wmca.org.uk/test'));
  assert.equal(scheme(dir, 'wm-fixture-hub'), undefined);
  const left = JSON.parse(readFileSync(join(dir, 'updates', '2026-11-30-wm.json'), 'utf8'));
  assert.equal(left.patches.length, 0);
  assert.equal(left.new.length, 1);
  assert.ok(existsSync(join(dir, 'updates', 'applied', '2026-11-30-wm.json')));
});

test('a reviewer can add the new scheme by answering the questions, and it passes the schema', () => {
  const dir = workspace();
  const r = run(dir, [], 'n\ny\nprogramme\ninnovation,growth\npipeline\nregion\n');
  assert.equal(r.status, 0, r.stderr);
  assert.notEqual(scheme(dir, 'wm-sports-quarter').status, 'Test status from a fixture.', 'the rejected patch must not apply');
  const added = scheme(dir, 'wm-fixture-hub');
  assert.equal(added.type, 'programme');
  assert.deepEqual(added.themes, ['innovation', 'growth']);
  assert.equal(added.loc_precision, 'region');
  assert.equal(readdirSync(join(dir, 'updates')).filter((f) => f.endsWith('.json')).length, 0, 'the file is fully reviewed');
  const review = JSON.parse(readFileSync(join(dir, 'updates', 'applied', '2026-11-30-wm.json'), 'utf8'))._review;
  assert.deepEqual(review, { reviewed: '2026-11-30', accepted: ['wm-fixture-hub'], rejected: ['wm-sports-quarter'] });
});

test('a file with an unknown scheme is refused and nothing changes', () => {
  const dir = workspace();
  const path = join(dir, 'updates', '2026-11-30-wm.json');
  writeFileSync(path, readFileSync(path, 'utf8').replace('"wm-sports-quarter"', '"wm-no-such-scheme"'));
  const before = readFileSync(join(dir, 'data', 'schemes.json'), 'utf8');
  const r = run(dir, ['--yes']);
  assert.match(r.stdout, /patch for unknown scheme "wm-no-such-scheme"/);
  assert.equal(readFileSync(join(dir, 'data', 'schemes.json'), 'utf8'), before);
});

test('the repository has no pending update files with problems', () => {
  const r = spawnSync(tsx, ['scripts/check-updates.ts'], { encoding: 'utf8' });
  assert.equal(r.status, 0, r.stdout + r.stderr);
});

test('pull-updates takes proposals from watcher branches, drops what the map already has, and never pulls twice', () => {
  const dir = mkdtempSync(join(tmpdir(), 'pull-'));
  const cw = join(dir, 'councilwatch');
  const sh = (cmd, cwd) => spawnSync('sh', ['-c', cmd], { cwd, encoding: 'utf8' });
  sh(`git init -q -b main "${cw}" && git -C "${cw}" -c user.email=t@t -c user.name=t commit -q --allow-empty -m init && git -C "${cw}" checkout -q -b watcher/2026-11-30`);
  const doc = JSON.parse(readFileSync('tests/fixtures/2026-11-30-wm.json', 'utf8'));
  doc.new.push({ ...doc.new[0], id: 'wm-smithfield-2', name: 'Smithfield' });
  doc.patches.push({ ...doc.patches[0], id: 'wm-not-on-map' });
  cpSync('tests/fixtures', join(cw, 'updates'), { recursive: true });
  writeFileSync(join(cw, 'updates', '2026-11-30-wm.json'), JSON.stringify(doc));
  sh(`git add -A && git -c user.email=t@t -c user.name=t commit -q -m proposals`, cw);
  for (const f of ['schemes.json', 'regions.json']) cpSync(join('data', f), join(dir, 'data', f));
  const pull = () =>
    spawnSync(tsx, ['scripts/pull-updates.ts', '--repo', cw, '--data-dir', join(dir, 'data'), '--updates-dir', join(dir, 'updates'), '--cache', join(dir, 'cache.git')], { encoding: 'utf8' });
  const first = pull();
  assert.equal(first.status, 0, first.stderr);
  assert.match(first.stdout, /dropped: patch for wm-not-on-map/);
  assert.match(first.stdout, /dropped: new scheme "Smithfield": the map already tracks it/);
  const got = JSON.parse(readFileSync(join(dir, 'updates', '2026-11-30-wm.json'), 'utf8'));
  assert.deepEqual(got.patches.map((p) => p.id), ['wm-sports-quarter']);
  assert.deepEqual(got.new.map((n) => n.id), ['wm-fixture-hub']);
  assert.match(pull().stdout, /0 file\(s\) pulled/);
});

test('exports/watch-list.json is up to date with the schemes', () => {
  const before = readFileSync('exports/watch-list.json', 'utf8');
  spawnSync('node', ['scripts/export-watch-list.mjs'], { encoding: 'utf8' });
  assert.equal(readFileSync('exports/watch-list.json', 'utf8'), before, 'run npm run export-watch-list and commit the result');
});
