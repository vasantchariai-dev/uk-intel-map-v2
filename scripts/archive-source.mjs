// Saves a plain-text copy of a source document in sources/, and records it in
// sources/index.json, so later work can search the text instead of reopening PDFs.
//
//   node scripts/archive-source.mjs <file.pdf|file.csv> <slug> <url> "<title>" "<dated>"
//
// The PDF itself is not kept: the text and the link are enough.
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { existsSync, readFileSync, writeFileSync } from 'node:fs';

const [file, slug, url, title, dated] = process.argv.slice(2);
if (!file || !/^[a-z0-9-]+$/.test(slug ?? '') || !url || !title) {
  console.error('Usage: node scripts/archive-source.mjs <file> <slug> <url> "<title>" "<dated>"');
  process.exit(1);
}
const bytes = readFileSync(file);
let text = file.toLowerCase().endsWith('.pdf')
  ? execFileSync('pdftotext', ['-layout', file, '-'], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'], maxBuffer: 64 * 1024 * 1024 })
  : bytes.toString('utf8');
// Keep page breaks as markers so a quote can be found by page.
let page = 1;
text = text
  .split('\f')
  .map((p) => `\n--- page ${page++} ---\n` + p.replace(/[ \t]{3,}/g, '   ').replace(/\n{3,}/g, '\n\n'))
  .join('');

const schemes = JSON.parse(readFileSync('data/schemes.json', 'utf8')).schemes;
const used = schemes.filter((s) => s.sources.some((x) => x.url === url)).map((s) => s.id);
const header = `${title}\nSource: ${url}\nDated: ${dated ?? ''}\nArchived text of a public document. Page markers follow the PDF.\n`;
writeFileSync(`sources/${slug}.txt`, header + text.trimEnd() + '\n');

const indexPath = 'sources/index.json';
const index = existsSync(indexPath) ? JSON.parse(readFileSync(indexPath, 'utf8')) : [];
const entry = { slug, title, url, dated: dated ?? '', md5: createHash('md5').update(bytes).digest('hex'), pages: page - 1, used_by: used };
const i = index.findIndex((e) => e.slug === slug);
if (i >= 0) index[i] = entry;
else index.push(entry);
index.sort((a, b) => a.slug.localeCompare(b.slug));
writeFileSync(indexPath, JSON.stringify(index, null, 2) + '\n');
console.log(`sources/${slug}.txt: ${page - 1} pages; supports ${used.length} records.`);
