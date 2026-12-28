// Packages whose land pattern is a list of explicit pads (irregular patterns: merged pads, long pads, comb shapes): pads, footprint and package illustration.
// Used by build.mjs for packages whose data.mjs entry has layout: 'pads'.
//
// Pad coordinates in data.mjs are in mm from the top-left corner of the land pattern's overall extent (`extent`), x to the right and y down,
// as the datasheet draws it (a view from above, pin 1 top left). The footprint puts the middle of the extent at the origin; the body is centred on it (ours).
// Where the datasheet shows the body off the middle of the land pattern, `origin: { x, y }` gives the body centre in the same coordinates and goes to the origin instead.
// A pad is `rect: [x0, y0, x1, y1]` or `poly: [[x, y], ...]` with an `anchor: [x, y]` inside it. `stacked: true` marks a numbered pad that lies inside
// another pad's copper (the pins the datasheet merges into one shape): it has copper and mask but no paste of its own.
// `lab` (l, r, t or b) says on which side of the pad its number is written in the illustration.
// Rectangular pads get a corner radius of 25% of the short side; `maxPadRadius` (mm) caps it, so that large pads keep their copper.
// For very small packages: `fabChamfer` (mm) and `silkDot` {x, y, r, width} replace the default pin 1 marks, and in `illustration`,
// `dotInset` (mm) moves the pin 1 dot of the top view. `illustration.heightText` replaces the height line.
// For modules (ESP32-S3-WROOM-1): `illustration.dot: [x, y]` puts the top view's pin 1 dot at that point (mm from the body centre) instead of in a corner;
// a pad's `lab: 'none'` writes no number for it; `areas: [{ rect: [x0, y0, x1, y1], text }]` (land-pattern coordinates)
// marks a region such as an antenna area: a rectangle and a note on Dwgs.User in the footprint, and a dashed outline with the note in both panels of the illustration.
const n = (v) => String(+v.toFixed(4));
const mid = (r) => (r.min + r.max) / 2;
const rng = (r, d = 2) => `${r.min.toFixed(d)}–${r.max.toFixed(d)}`;
const ratio = (pk, p) => Math.min(0.25, (pk.maxPadRadius ?? Infinity) / Math.min(p.w, p.h));

export function padListPads(pk) {
  const cx = pk.origin?.x ?? pk.extent.width / 2, cy = pk.origin?.y ?? pk.extent.height / 2;
  return pk.pads.map((p) => {
    if (p.poly) {
      const poly = p.poly.map(([x, y]) => [x - cx, y - cy]);
      return { num: p.num, poly, ax: p.anchor[0] - cx, ay: p.anchor[1] - cy, lab: p.lab, bbox: bbox(poly) };
    }
    const [x0, y0, x1, y1] = p.rect;
    return { num: p.num, x: (x0 + x1) / 2 - cx, y: (y0 + y1) / 2 - cy, w: x1 - x0, h: y1 - y0, stacked: !!p.stacked, lab: p.lab, bbox: { x0: x0 - cx, y0: y0 - cy, x1: x1 - cx, y1: y1 - cy } };
  });
}
function bbox(pts) {
  const xs = pts.map((p) => p[0]), ys = pts.map((p) => p[1]);
  return { x0: Math.min(...xs), y0: Math.min(...ys), x1: Math.max(...xs), y1: Math.max(...ys) };
}

// `areas`, moved to footprint coordinates (origin at the body centre)
function areaList(pk) {
  const cx = pk.origin?.x ?? pk.extent.width / 2, cy = pk.origin?.y ?? pk.extent.height / 2;
  return (pk.areas ?? []).map(({ rect: [x0, y0, x1, y1], text }) => ({ x0: x0 - cx, y0: y0 - cy, x1: x1 - cx, y1: y1 - cy, text }));
}

export function footprintPads(pk) {
  const pads = padListPads(pk);
  const bw = mid(pk.body.width) / 2, bl = mid(pk.body.length) / 2; // half sizes: across (x), along (y)
  const ex = Math.max(...pads.map((p) => Math.max(Math.abs(p.bbox.x0), Math.abs(p.bbox.x1))));
  const ey = Math.max(...pads.map((p) => Math.max(Math.abs(p.bbox.y0), Math.abs(p.bbox.y1))));
  const cx = Math.ceil((Math.max(ex, bw) + pk.courtyardMargin) * 20) / 20;
  const cy = Math.ceil((Math.max(ey, bl) + pk.courtyardMargin) * 20) / 20;
  const line = (x1, y1, x2, y2, layer, w) => `  (fp_line (start ${n(x1)} ${n(y1)}) (end ${n(x2)} ${n(y2)}) (stroke (width ${w}) (type solid)) (layer "${layer}"))`;
  const ch = pk.fabChamfer ?? 0.5; // pin 1 chamfer on the fab outline (ours)
  const L = [];
  L.push(`(footprint "${pk.file}" (version 20221018) (generator pcbnew)`);
  L.push(`  (layer "F.Cu")`);
  L.push(`  (descr "${pk.descr}")`);
  L.push(`  (tags "${pk.tags}")`);
  L.push(`  (attr smd)`);
  L.push(`  (fp_text reference "REF**" (at 0 ${n(-(cy + 0.7))}) (layer "F.SilkS")\n    (effects (font (size 1 1) (thickness 0.15)))\n  )`);
  L.push(`  (fp_text value "${pk.file}" (at 0 ${n(cy + 0.7)}) (layer "F.Fab")\n    (effects (font (size 1 1) (thickness 0.15)))\n  )`);
  L.push(`  (fp_text user "\${REFERENCE}" (at 0 0) (layer "F.Fab")\n    (effects (font (size 0.5 0.5) (thickness 0.075)))\n  )`);
  // silkscreen: a dot outside the body's pin 1 corner, clear of every pad
  const dot = pk.silkDot ?? { x: -bw - 0.15, y: -bl - 0.15, r: 0.1, width: 0.2 };
  L.push(`  (fp_circle (center ${n(dot.x)} ${n(dot.y)}) (end ${n(dot.x + dot.r)} ${n(dot.y)}) (stroke (width ${dot.width}) (type solid)) (fill solid) (layer "F.SilkS"))`);
  // fab outline with the pin 1 chamfer
  const pts = [[-bw, -bl + ch], [-bw + ch, -bl], [bw, -bl], [bw, bl], [-bw, bl]];
  pts.forEach((p, i) => { const q = pts[(i + 1) % pts.length]; L.push(line(p[0], p[1], q[0], q[1], 'F.Fab', 0.1)); });
  // courtyard
  const c = [[-cx, -cy], [cx, -cy], [cx, cy], [-cx, cy]];
  c.forEach((p, i) => { const q = c[(i + 1) % 4]; L.push(line(p[0], p[1], q[0], q[1], 'F.CrtYd', 0.05)); });
  for (const a of areaList(pk)) {
    const r = [[a.x0, a.y0], [a.x1, a.y0], [a.x1, a.y1], [a.x0, a.y1]];
    r.forEach((p, i) => { const q = r[(i + 1) % 4]; L.push(line(p[0], p[1], q[0], q[1], 'Dwgs.User', 0.1)); });
    L.push(`  (fp_text user "${a.text}" (at ${n((a.x0 + a.x1) / 2)} ${n((a.y0 + a.y1) / 2)}) (layer "Dwgs.User")\n    (effects (font (size 1 1) (thickness 0.15)))\n  )`);
  }
  for (const p of pads) {
    if (p.poly) {
      const poly = p.poly.map(([x, y]) => `(xy ${n(x - p.ax)} ${n(y - p.ay)})`).join(' ');
      L.push(`  (pad "${p.num}" smd custom (at ${n(p.ax)} ${n(p.ay)}) (size 0.2 0.2) (layers "F.Cu" "F.Paste" "F.Mask")\n    (options (clearance outline) (anchor rect))\n    (primitives\n      (gr_poly (pts ${poly}) (width 0) (fill yes))\n    )\n  )`);
    } else {
      L.push(`  (pad "${p.num}" smd roundrect (at ${n(p.x)} ${n(p.y)}) (size ${n(p.w)} ${n(p.h)}) (layers "F.Cu" ${p.stacked ? '' : '"F.Paste" '}"F.Mask") (roundrect_rratio ${n(ratio(pk, p))}))`);
    }
  }
  L.push(')');
  return L.join('\n') + '\n';
}

export function illustrationPads(pk) {
  const S = pk.illustration?.scale ?? 70; // px per mm
  const pads = padListPads(pk);
  const bw = mid(pk.body.width) / 2, bl = mid(pk.body.length) / 2;
  const oy = pk.origin?.y ?? pk.extent.height / 2;
  const hh = Math.max(oy, pk.extent.height - oy, bl);
  const ax = 165, bx = 440, cy = 50 + hh * S + 14; // panel centres
  const H = Math.ceil(cy + hh * S + 96);
  const X = (c, v) => n(c + v * S), Y = (v) => n(cy + v * S);
  const o = [];
  o.push(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 ${H}" role="img" aria-label="${pk.name} package outline and footprint">`);
  o.push(`<style>
.pk-body{fill:var(--cd-surface-2);stroke:var(--cd-border-strong);stroke-width:2}
.pk-pad{fill:var(--cd-accent);fill-opacity:.85}
.pk-out{fill:none;stroke:var(--cd-faint);stroke-width:1.5;stroke-dasharray:6 4}
.pk-dot{fill:var(--cd-text)}
.pk-t{fill:var(--cd-text);font:600 13px system-ui,sans-serif}
.pk-n{fill:var(--cd-muted);font:12.5px system-ui,sans-serif}
.pk-h{fill:var(--cd-text);font:600 15px system-ui,sans-serif}
</style>`);
  // panel A: package top view (the contacts are not drawn: see the page)
  o.push(`<text class="pk-h" x="${ax}" y="24" text-anchor="middle">Package, top view</text>`);
  o.push(`<rect class="pk-body" x="${X(ax, -bw)}" y="${Y(-bl)}" width="${n(bw * 2 * S)}" height="${n(bl * 2 * S)}" rx="4"/>`);
  if (pk.illustration?.dot) {
    const [dx, dy] = pk.illustration.dot;
    o.push(`<circle class="pk-dot" cx="${X(ax, dx)}" cy="${Y(dy)}" r="7"/>`);
    o.push(`<text class="pk-n" x="${n(ax + dx * S + 12)}" y="${n(cy + dy * S + 5)}">pin 1</text>`);
  } else {
    const inset = pk.illustration?.dotInset ?? 0.25;
    o.push(`<circle class="pk-dot" cx="${X(ax, -bw + inset)}" cy="${Y(-bl + inset)}" r="7"/>`);
    o.push(`<text class="pk-n" x="${X(ax, -bw + inset + 0.16)}" y="${n(cy + (-bl + inset) * S + 5)}">pin 1</text>`);
  }
  for (const a of areaList(pk)) {
    o.push(`<rect class="pk-out" x="${X(ax, a.x0)}" y="${Y(a.y0)}" width="${n((a.x1 - a.x0) * S)}" height="${n((a.y1 - a.y0) * S)}"/>`);
    o.push(`<text class="pk-n" x="${X(ax, (a.x0 + a.x1) / 2)}" y="${n(cy + (a.y0 + a.y1) / 2 * S + 5)}" text-anchor="middle">${a.text}</text>`);
  }
  const ty = cy + hh * S + 40; // below the pad numbers written under the lowest pads
  o.push(`<text class="pk-n" x="${ax}" y="${n(ty)}" text-anchor="middle">body ${rng(pk.body.width)} × ${rng(pk.body.length)}</text>`);
  o.push(`<text class="pk-n" x="${ax}" y="${n(ty + 18)}" text-anchor="middle">${pk.illustration?.heightText ?? `height ${pk.body.height.min === undefined ? `${pk.body.height.max.toFixed(2)} max` : rng(pk.body.height)}`}</text>`);
  o.push(`<text class="pk-n" x="${ax}" y="${n(ty + 36)}" text-anchor="middle">${pk.illustration?.noteA ?? 'contacts not drawn (irregular)'}</text>`);
  // panel B: footprint
  o.push(`<text class="pk-h" x="${bx}" y="24" text-anchor="middle">${pk.illustration?.titleB ?? 'Footprint (recommended pads)'}</text>`);
  o.push(`<rect class="pk-out" x="${X(bx, -bw)}" y="${Y(-bl)}" width="${n(bw * 2 * S)}" height="${n(bl * 2 * S)}" rx="4"/>`);
  for (const a of areaList(pk)) {
    o.push(`<rect class="pk-out" x="${X(bx, a.x0)}" y="${Y(a.y0)}" width="${n((a.x1 - a.x0) * S)}" height="${n((a.y1 - a.y0) * S)}"/>`);
    o.push(`<text class="pk-n" x="${X(bx, (a.x0 + a.x1) / 2)}" y="${n(cy + (a.y0 + a.y1) / 2 * S + 5)}" text-anchor="middle">${a.text}</text>`);
  }
  for (const p of pads) {
    if (p.poly) o.push(`<polygon class="pk-pad" points="${p.poly.map(([x, y]) => `${X(bx, x)},${Y(y)}`).join(' ')}"/>`);
    else o.push(`<rect class="pk-pad" x="${X(bx, p.x - p.w / 2)}" y="${Y(p.y - p.h / 2)}" width="${n(p.w * S)}" height="${n(p.h * S)}" rx="${n(Math.min(p.w, p.h) * S * ratio(pk, p))}"/>`);
  }
  for (const p of pads) {
    if (p.lab === 'none') continue;
    const b = p.bbox, gap = 6;
    const at = { l: [b.x0, (b.y0 + b.y1) / 2, 'end'], r: [b.x1, (b.y0 + b.y1) / 2, 'start'], t: [(b.x0 + b.x1) / 2, b.y0, 'middle'], b: [(b.x0 + b.x1) / 2, b.y1, 'middle'] }[p.lab ?? 'l'];
    const tx = bx + at[0] * S + (at[2] === 'end' ? -gap : at[2] === 'start' ? gap : 0);
    const ty2 = cy + at[1] * S + (p.lab === 't' ? -gap : p.lab === 'b' ? gap + 11 : 5);
    o.push(`<text class="pk-t" x="${n(tx)}" y="${n(ty2)}" text-anchor="${at[2]}">${p.num}</text>`);
  }
  o.push(`<circle class="pk-dot" cx="${X(bx, pk.silkDot?.x ?? -bw - 0.15)}" cy="${Y(pk.silkDot?.y ?? -bl - 0.15)}" r="4"/>`); // the silkscreen pin 1 dot
  for (const [i, t] of (pk.illustration?.captionB ?? []).entries()) o.push(`<text class="pk-n" x="${bx}" y="${n(ty + 18 * i)}" text-anchor="middle">${t}</text>`);
  o.push('</svg>');
  return o.join('\n') + '\n';
}
