# Source texts

Plain-text copies of the public documents behind the map's records, so they can be searched without reopening the PDFs.

- `index.json`: each document's title, link, date, page count and the scheme ids it supports.
- `<slug>.txt`: the text, with `--- page N ---` markers matching the PDF.

To add one: `node scripts/archive-source.mjs <file> <slug> <url> "<title>" "<dated>"`. The PDF itself is not kept.
