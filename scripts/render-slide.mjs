// npm run slides: draws slide images of the regions (slides/<name>.png at 3840×2160, plus .svg),
// from public/data/regions.geojson, the UK outline in data/uk-outline.geojson and the shared
// colours and font in exports/brand.json. The list of slides is slides/slides.json.
//
//   npm run slides               rebuild every slide in slides/slides.json
//   npm run slides -- yny-em     rebuild one
//
// The outline was made from the ONS LAD boundaries with mapshaper (-dissolve -simplify 4% keep-shapes).
import { readFileSync, writeFileSync } from 'node:fs';
import { geoMercator, geoPath, geoCentroid } from 'd3-geo';
import { chromium } from 'playwright';

const brand = JSON.parse(readFileSync('exports/brand.json', 'utf8'));
const config = JSON.parse(readFileSync('slides/slides.json', 'utf8'));
const W = 1920, H = 1080;
const C = brand.colours;

// d3-geo wants exterior rings clockwise; GeoJSON files use the opposite, so reverse every ring.
function rewind(gj) {
  const geoms = gj.features ? gj.features.map((f) => f.geometry) : gj.geometries ?? [gj.geometry ?? gj];
  for (const g of geoms) for (const poly of g.type === 'Polygon' ? [g.coordinates] : g.coordinates) for (const ring of poly) ring.reverse();
  return gj;
}
const uk = rewind(JSON.parse(readFileSync('data/uk-outline.geojson', 'utf8')));
const regions = rewind(JSON.parse(readFileSync('public/data/regions.geojson', 'utf8')));
const fontFace = (w) =>
  `@font-face{font-family:Montserrat;font-weight:${w};src:url(data:font/woff2;base64,${readFileSync(`node_modules/@fontsource/montserrat/files/montserrat-latin-${w}-normal.woff2`).toString('base64')}) format('woff2')}`;

function svgFor(slide) {
  const fill = C[slide.colour] ?? slide.colour;
  const specs = Object.fromEntries(Object.entries(slide.regions).map(([id, t]) => { const [text, side] = t.split('@'); return [id, { text, side: side === 'L' ? 'L' : 'R' }]; }));
  const hi = regions.features.filter((f) => specs[f.properties.id]);
  const missing = Object.keys(specs).filter((id) => !hi.some((f) => f.properties.id === id));
  if (missing.length) throw new Error(`${slide.name}: unknown region id(s) ${missing.join(', ')}`);
  const anyLeft = Object.values(specs).some((s) => s.side === 'L');
  // Great Britain and Northern Ireland, leaving out Shetland so the mainland stays large.
  const frame = { type: 'Feature', geometry: { type: 'MultiPoint', coordinates: [[-8.2, 49.9], [1.8, 59.4]] } };
  const mapH = H * 0.8;
  const proj = geoMercator().fitExtent([[0, (H - mapH) / 2], [W, (H + mapH) / 2]], frame);
  const path = geoPath(proj);
  const [[x0], [x1]] = path.bounds(frame);
  proj.translate([proj.translate()[0] + (W / 2 - (x0 + x1) / 2) - (anyLeft ? 0 : 120), proj.translate()[1]]);
  const [[mapLeft], [mapRight]] = path.bounds(frame);
  const place = (side) => {
    const items = hi.filter((f) => specs[f.properties.id].side === side)
      .map((f) => { const [cx, cy] = proj(geoCentroid(f)); return { cx, cy, y: cy, text: specs[f.properties.id].text }; })
      .sort((a, b) => a.cy - b.cy);
    for (let i = 1; i < items.length; i++) if (items[i].y - items[i - 1].y < 70) items[i].y = items[i - 1].y + 70;
    if (items.length) { const shift = items.reduce((t, i) => t + i.cy - i.y, 0) / items.length; for (const i of items) i.y += shift; }
    const lx = side === 'R' ? mapRight + 70 : mapLeft - 70, d = side === 'R' ? 1 : -1;
    return items.map((it) => {
      // Right-hand lines run diagonally; left-hand ones go vertically then across, so they don't cross regions.
      const line = side === 'L' ? `${it.cx},${it.cy + (it.y > it.cy ? 7 : -7)} ${it.cx},${it.y}` : `${it.cx + 8},${it.cy} ${lx - 40},${it.y}`;
      return `<circle cx="${it.cx}" cy="${it.cy}" r="5" fill="#fff" stroke="${fill}" stroke-width="2.5"/>`
        + `<polyline points="${line} ${lx - 12 * d},${it.y}" fill="none" stroke="${fill}" stroke-width="2"/>`
        + `<text x="${lx}" y="${it.y}" text-anchor="${side === 'R' ? 'start' : 'end'}" dominant-baseline="middle" font-family="${brand.font}" font-weight="600" font-size="34" fill="${C.text}">${it.text}</text>`;
    }).join('');
  };
  const top = (H - mapH) / 2 - 10;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">`
    + `<defs><clipPath id="c"><rect x="0" y="${top}" width="${W}" height="${mapH + 20}"/></clipPath></defs>`
    + `<rect width="${W}" height="${H}" fill="${C.background}"/>`
    + `<g clip-path="url(#c)"><path d="${path(uk)}" fill="${C.other_land}" stroke="${C.other_land}" stroke-width="0.6"/>`
    + hi.map((f) => `<path d="${path(f)}" fill="${fill}" stroke="#fff" stroke-width="1.5" stroke-linejoin="round"/>`).join('')
    + `</g>${place('R')}${place('L')}</svg>`;
}

const only = process.argv[2];
const slides = config.slides.filter((s) => !only || s.name === only);
if (!slides.length) throw new Error(`No slide called "${only}" in slides/slides.json`);
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: W, height: H }, deviceScaleFactor: 2 });
for (const slide of slides) {
  const svg = svgFor(slide);
  writeFileSync(`slides/${slide.name}.svg`, svg);
  await page.setContent(`<!doctype html><meta charset="utf-8"><style>${fontFace(600)}html,body{margin:0;background:#fff}</style>${svg}`);
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: `slides/${slide.name}.png` });
  console.log(`slides/${slide.name}.png and .svg`);
}
await browser.close();
