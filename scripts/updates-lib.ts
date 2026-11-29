// Shared code for proposed map updates (CLAUDE.md section 8, AGENT.md).
// An update file is written by the council papers watcher (or by hand) into
// updates/, reviewed, and only then applied to data/schemes.json.
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { z } from 'zod';
import { CONFIDENCES, LOC_PRECISIONS, SCHEME_TYPES, STAGES, THEMES, schemeSchema, sourceSchema, type Scheme } from '../src/schema';

const isoDate = z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'Use an ISO date (YYYY-MM-DD)');

/** The quote and finding a change rests on. Every change must have one. */
export const evidenceSchema = z.object({
  quote: z.string().min(1).max(400),
  page: z.number().int().positive().nullable().optional(),
  summary: z.string().optional(),
  finding_id: z.string().optional(),
});

/** Fields a patch may change. Identity fields (id, region) never change. */
const patchableSchema = schemeSchema
  .pick({
    name: true,
    aliases: true,
    type: true,
    themes: true,
    value_gbp_m: true,
    value_note: true,
    funding: true,
    stage: true,
    status: true,
    status_date: true,
    unknowns: true,
    lat: true,
    lng: true,
    loc_precision: true,
    place: true,
    confidence: true,
    parent: true,
    corridor: true,
  })
  .partial()
  .strict();

export const patchSchema = z.object({
  id: z.string().min(1),
  changes: patchableSchema.refine((c) => Object.keys(c).length > 0, 'A patch needs at least one change'),
  source: sourceSchema,
  evidence: evidenceSchema,
  note: z.string().optional(),
});

/** A possible new scheme. Only what the paper states; the reviewer fills the rest when applying. */
export const newSchemeSchema = z.object({
  id: z.string().regex(/^[a-z]+-[a-z0-9-]+$/),
  name: z.string().min(1),
  region: z.string(),
  status: z.string().min(1),
  status_date: isoDate,
  sources: z.array(sourceSchema).min(1),
  confidence: z.enum(CONFIDENCES),
  unknowns: z.string(),
  evidence: evidenceSchema,
  // Optional: if the proposer knows these from the paper, they can be given.
  aliases: z.array(z.string()).optional(),
  type: z.enum(SCHEME_TYPES).optional(),
  themes: z.array(z.enum(THEMES)).min(1).optional(),
  stage: z.enum(STAGES).optional(),
  value_gbp_m: z.number().positive().nullable().optional(),
  value_note: z.string().optional(),
  funding: z.string().optional(),
  place: z.string().optional(),
  loc_precision: z.enum(LOC_PRECISIONS).optional(),
  lat: z.number().optional(),
  lng: z.number().optional(),
});

export const updateFileSchema = z.object({
  _meta: z.object({ generated_by: z.string(), date: isoDate, region: z.string(), how_to_review: z.string().optional() }).passthrough(),
  patches: z.array(patchSchema),
  new: z.array(newSchemeSchema),
});

export type UpdateFile = z.infer<typeof updateFileSchema>;
export type Patch = z.infer<typeof patchSchema>;
export type NewScheme = z.infer<typeof newSchemeSchema>;

export const UPDATE_NAME = /^\d{4}-\d{2}-\d{2}-[a-z0-9]+\.json$/;

/** Update files waiting in updates/ (applied ones are moved to updates/applied/). */
export function pendingFiles(dir: string): string[] {
  if (!existsSync(dir)) return [];
  return readdirSync(dir)
    .filter((f) => f.endsWith('.json'))
    .sort()
    .map((f) => join(dir, f));
}

/** Checks one update file against the schema and the current data. Returns a list of problems. */
export function checkFile(path: string, schemes: Scheme[], regionIds: Set<string>): string[] {
  const problems: string[] = [];
  const name = path.split('/').pop()!;
  if (!UPDATE_NAME.test(name)) problems.push(`${name}: name must be YYYY-MM-DD-<region>.json`);
  let raw: unknown;
  try {
    raw = JSON.parse(readFileSync(path, 'utf8'));
  } catch (e) {
    return [`${name}: not valid JSON (${(e as Error).message})`];
  }
  const parsed = updateFileSchema.safeParse(raw);
  if (!parsed.success) {
    for (const issue of parsed.error.issues) problems.push(`${name}: ${issue.path.join('.')}: ${issue.message}`);
    return problems;
  }
  const ids = new Set(schemes.map((s) => s.id));
  for (const p of parsed.data.patches) if (!ids.has(p.id)) problems.push(`${name}: patch for unknown scheme "${p.id}"`);
  for (const n of parsed.data.new) {
    if (!regionIds.has(n.region)) problems.push(`${name}: new scheme "${n.id}" has unknown region "${n.region}"`);
    if (!n.id.startsWith(n.region + '-')) problems.push(`${name}: new scheme id "${n.id}" must start with "${n.region}-"`);
    if (ids.has(n.id)) problems.push(`${name}: new scheme id "${n.id}" already exists`);
    if (schemes.some((s) => s.region === n.region && s.name.toLowerCase() === n.name.toLowerCase()))
      problems.push(`${name}: new scheme "${n.name}" has the same name as an existing scheme`);
  }
  return problems;
}

const show = (v: unknown) => (v === undefined || v === '' ? '(empty)' : typeof v === 'string' ? v : JSON.stringify(v));

/** Lines describing what a patch would change, old value then new. */
export function describePatch(p: Patch, scheme: Scheme): string[] {
  const lines = [`Update ${scheme.name} (${scheme.id})`];
  for (const [field, value] of Object.entries(p.changes)) {
    const before = (scheme as Record<string, unknown>)[field];
    if (JSON.stringify(before) === JSON.stringify(value)) continue;
    lines.push(`  ${field}:`, `    was: ${show(before)}`, `    now: ${show(value)}`);
  }
  lines.push(`  source: ${p.source.title} <${p.source.url}>`, `  quote${p.evidence.page ? ` (page ${p.evidence.page})` : ''}: "${p.evidence.quote}"`);
  if (p.note) lines.push(`  note: ${p.note}`);
  return lines;
}

/** Applies a patch to a scheme: changes, history entry, source and last_checked. Never deletes anything. */
export function applyPatch(scheme: Scheme, p: Patch, today: string): Scheme {
  const changed = Object.keys(p.changes).filter(
    (k) => JSON.stringify((scheme as Record<string, unknown>)[k]) !== JSON.stringify((p.changes as Record<string, unknown>)[k]),
  );
  const next = { ...scheme, ...p.changes } as Scheme;
  if (!next.sources.some((s) => s.url === p.source.url)) next.sources = [...next.sources, p.source];
  const what = p.changes.status
    ? p.changes.status
    : `Changed ${changed.join(', ')}.`;
  next.history = [...next.history, { date: p.changes.status_date ?? today, change: what, source: p.source.url }];
  next.last_checked = today;
  return next;
}

/** Builds a full scheme record from a proposed new scheme plus the reviewer's answers. */
export function buildScheme(n: NewScheme, answers: Partial<Scheme>, regionPoint: [number, number], today: string): Scheme {
  const loc = answers.loc_precision ?? n.loc_precision ?? 'region';
  const lat = answers.lat ?? n.lat ?? regionPoint[1];
  const lng = answers.lng ?? n.lng ?? regionPoint[0];
  return {
    id: n.id,
    region: n.region,
    name: n.name,
    aliases: n.aliases ?? [],
    type: (answers.type ?? n.type)!,
    themes: (answers.themes ?? n.themes)!,
    value_gbp_m: n.value_gbp_m ?? null,
    value_note: n.value_note ?? '',
    funding: n.funding ?? '',
    stage: (answers.stage ?? n.stage)!,
    status: n.status,
    status_date: n.status_date,
    unknowns: n.unknowns,
    lat,
    lng,
    loc_precision: loc,
    place: answers.place ?? n.place ?? '',
    sources: n.sources,
    confidence: n.confidence,
    history: [{ date: today, change: 'Record added from a reviewed update.', source: n.sources[0].url }],
    last_checked: today,
  } as Scheme;
}

/** What a new scheme still needs from the reviewer before it can be added. */
export function missingForNew(n: NewScheme): ('type' | 'themes' | 'stage')[] {
  return (['type', 'themes', 'stage'] as const).filter((k) => n[k] === undefined);
}
