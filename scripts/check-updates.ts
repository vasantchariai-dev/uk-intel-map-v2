// npm run check-updates: checks every pending file in updates/ against the
// format in AGENT.md and the current data. Runs on every pull request.
import { readFileSync } from 'node:fs';
import { checkFile, pendingFiles, updateFileSchema } from './updates-lib';

const schemes = JSON.parse(readFileSync('data/schemes.json', 'utf8')).schemes;
const regionIds = new Set<string>(JSON.parse(readFileSync('data/regions.json', 'utf8')).regions.map((r: { id: string }) => r.id));
const files = pendingFiles('updates');
let bad = 0;
for (const file of files) {
  const problems = checkFile(file, schemes, regionIds);
  if (problems.length) {
    bad++;
    for (const p of problems) console.error('  - ' + p);
  } else {
    const doc = updateFileSchema.parse(JSON.parse(readFileSync(file, 'utf8')));
    console.log(`${file}: ${doc.patches.length} scheme updates, ${doc.new.length} possible new schemes. OK.`);
  }
}
if (!files.length) console.log('No pending update files.');
if (bad) {
  console.error(`\n${bad} file(s) have problems.`);
  process.exit(1);
}
