# Proposed updates

Files here are proposed changes to `data/schemes.json`. Nothing in this folder is on the map until it has been reviewed and applied.

- **Format and rules:** [`AGENT.md`](../AGENT.md).
- **Collect the watcher's proposals:** `npm run pull-updates`.
- **Check the files:** `npm run check-updates`.
- **See what they would change:** `npm run apply-updates -- --dry-run`.
- **Review and apply:** `npm run apply-updates`. You see each change as "was" and "now", with its source and quote, and answer yes or no. New schemes ask you for their type, stage, themes and location.
- **Afterwards:** run `npm run validate`, then commit `data/schemes.json` and the `updates/` folder together.

Reviewed files move to `applied/` with a note of what was accepted and rejected.
