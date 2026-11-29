# Proposing updates to the map

This is for any agent that proposes changes to the map's data, such as the council papers watcher in `vasantchariai-dev/councilwatch`. Read all of it before writing an update file.

## 1. The one rule

**Never edit the map's `data/` files.** Propose changes as files. A person reviews them and runs `npm run apply-updates`, which is the only thing that changes the data.

## 2. How the watcher and the map share work

- **The watcher keeps its own data** (`councilwatch/data/`). Its scheme ids are the same as the map's, so its proposals line up.
- **The watcher writes proposals in its own repository**: `updates/YYYY-MM-DD-<region>.json` on a branch named `watcher/YYYY-MM-DD`, pushed to `vasantchariai-dev/councilwatch`. Never to `main`.
- **The map pulls them.** `npm run pull-updates` in this repository fetches every `watcher/*` branch, copies new files into `updates/` here, and drops anything the map can't use:
  - patches for a scheme id the map doesn't have;
  - "new scheme" proposals the map already tracks, matched by id, name or alias.
  Each dropped item is listed, never silently lost. A file is pulled once; `updates/pulled.json` records what was taken.
- **Extra search terms.** The map tracks some schemes the watcher may not know yet. `exports/watch-list.json` in this repository lists every scheme on the map (id, region, tier, name, aliases). The watcher can add these names to its search terms without changing its own data. Its raw address is `https://raw.githubusercontent.com/vasantchariai-dev/uk-intel-map-v2/main/exports/watch-list.json`, and it is regenerated whenever the map's schemes change.

## 3. Files

- **Name:** `updates/YYYY-MM-DD-<region>.json`, using the region id (for example `2026-11-30-wm.json`). One file per region per day; a second run on the same day adds to the same file.
- **Ids:** patch only ids that exist in the watcher's data or in `exports/watch-list.json`. A new scheme's id starts with its region id and a hyphen.

## 4. The format

```json
{
  "_meta": {
    "generated_by": "council papers watcher",
    "date": "2026-11-30",
    "region": "wm",
    "how_to_review": "Each change has a source link and the quote it rests on."
  },
  "patches": [
    {
      "id": "wm-sports-quarter",
      "changes": { "status": "What was decided, in plain English.", "status_date": "2026-11-27" },
      "source": { "title": "WMCA Board, 27 November 2026: item title", "url": "https://…#page=4" },
      "evidence": { "quote": "Up to 25 words, verbatim.", "page": 4, "summary": "Two sentences.", "finding_id": "…" },
      "note": "Optional note for the reviewer."
    }
  ],
  "new": [
    {
      "id": "wm-short-slug",
      "name": "Name as the paper gives it",
      "region": "wm",
      "status": "What the paper says about it.",
      "status_date": "2026-11-27",
      "sources": [{ "title": "…", "url": "…" }],
      "confidence": "medium",
      "unknowns": "What the paper does not say: type, stage, value, location.",
      "evidence": { "quote": "…", "page": 7, "finding_id": "…" }
    }
  ]
}
```

### Patches: changes to a scheme we already track

`changes` may contain any of these fields, and nothing else: `name`, `aliases`, `type`, `themes`, `value_gbp_m`, `value_note`, `funding`, `stage`, `status`, `status_date`, `unknowns`, `lat`, `lng`, `loc_precision`, `place`, `confidence`, `parent`, `corridor`. The vocabularies are in `data/schemes.json` → `_meta.vocab`.

- **`status` and `status_date`:** the usual change. Only when the paper is newer than the scheme's current `status_date`.
- **`stage`:** only when the paper states the change, such as "approved", "business case submitted" or "paused".
- **`value_gbp_m`:** only when the paper gives one clear headline figure in pounds. Otherwise put the figures, as stated, in `value_note`. Never add figures together.
- **`unknowns`:** for exempt or restricted items, write that the item is exempt. Never guess what it contains.
- Don't change `id` or `region`. Don't propose deleting a scheme: if a scheme is withdrawn, propose `stage: "complete"` or a `status` saying it was withdrawn.

### New schemes

Give only what the paper states. `type`, `themes`, `stage`, `place`, `loc_precision`, `lat` and `lng` are optional: leave them out unless the paper makes them clear. The reviewer fills the rest when applying.

- `id` must start with the region id and a hyphen, and must not already exist.
- Don't propose a new scheme whose name, or any alias, matches an existing scheme in the same region: patch that one instead.

## 5. Evidence

Every patch and every new scheme needs:

- a `source` (or `sources`) with a working URL, at the right page where the site supports `#page=`;
- an `evidence.quote` copied word for word from that page, under 25 words.

If you can't quote it, don't propose it.

## 6. What happens next

1. `npm run pull-updates` brings the files into this repository; `npm run check-updates` checks them (it also runs on every pull request here).
2. A person runs `npm run apply-updates`, sees each change as "was" and "now" with its quote, and accepts or rejects it one at a time.
3. Accepted changes go into `data/schemes.json` with a `history` entry and the source. They then appear on the map's "What's moved" view.
4. Reviewed files move to `updates/applied/`, with a note of what was accepted and rejected. Don't propose a rejected change again unless a newer paper supports it.
