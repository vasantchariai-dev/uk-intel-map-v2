# Proposing updates to the map

This is for any agent that proposes changes to the map's data, such as the council papers watcher in `vasantchariai-dev/councilwatch`. Read all of it before writing an update file.

## 1. The one rule

**Never edit `data/schemes.json`, `data/regions.json` or `data/assets.json`.** Write a proposal file into `updates/`. A person reviews it and runs `npm run apply-updates`, which is the only thing that changes the data.

## 2. Where the current data is

Always read the live data from `main` of `vasantchariai-dev/uk-intel-map-v2`, not from a copy:

- schemes: `https://raw.githubusercontent.com/vasantchariai-dev/uk-intel-map-v2/main/data/schemes.json`
- regions (with `tier`, councils and sector strengths): `https://raw.githubusercontent.com/vasantchariai-dev/uk-intel-map-v2/main/data/regions.json`

Match findings to schemes by `id`, `name` and every entry in `aliases`. A scheme's `region` tells you which region it belongs to.

## 3. Where the file goes

- **Folder:** `updates/` in this repository.
- **Name:** `updates/YYYY-MM-DD-<region>.json`, using the region's `id` from `regions.json` (for example `2026-11-30-wm.json`). One file per region per day. A second run on the same day adds to the same file.
- **Branch:** commit on a branch named `watcher/YYYY-MM-DD` and push it. Never push to `main`. A pull request from that branch runs `npm run check-updates` automatically, which catches format errors before anyone reviews it.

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

1. The pull request runs the checks. A file that fails is not reviewed until it is fixed.
2. A person runs `npm run apply-updates`, sees each change as "was" and "now" with its quote, and accepts or rejects it one at a time.
3. Accepted changes go into `data/schemes.json` with a `history` entry and the source. They then appear on the map's "What's moved" view.
4. Reviewed files move to `updates/applied/`, with a note of what was accepted and rejected. Don't propose a rejected change again unless a newer paper supports it.
