/**
 * The package height for the Packages table, read from the "Height" line of a package page's `dimensions`.
 *
 * Those lines are free text as printed in the datasheet, so this keeps only the numbers that are heights:
 *   "0.45–0.65 mm"                          -> "0.45–0.65 mm"
 *   "0.55 ± 0.05 mm; standoff printed ..."  -> "0.50–0.60 mm"
 *   "0.350 mm maximum"                      -> "≤ 0.35 mm"
 *   "0.45–0.65 mm (A), 0.80–0.90 mm (B)"    -> "0.45–0.90 mm" (the range across the drawings; the page has the detail)
 * Standoff, flank and "no minimum printed" notes are dropped. Pages with no Height line give "–".
 */

type Dim = { label: string; value: string };

const NOTE = /stand-?off|flank|wettable|no minimum|probably|printed as/i;
const num = String.raw`\d+(?:\.\d+)?`;

const fmt = (n: number) => {
  const s = n.toFixed(3).replace(/0+$/, '');
  const [i, d = ''] = s.replace(/\.$/, '').split('.');
  return d.length < 2 ? `${i}.${d.padEnd(2, '0')}` : `${i}.${d}`;
};

export function heightText(dimensions: Dim[]): string {
  const raw = dimensions.find((d) => d.label === 'Height')?.value;
  if (!raw) return '–';

  // Drop bracketed notes ("(SY6370A drawing)"), then split into clauses and drop the standoff-type ones.
  const clauses = raw
    .replace(/\([^)]*\)/g, '')
    .split(/[;,]/)
    .map((c) => c.trim())
    .filter((c) => c && !NOTE.test(c));

  const lows: number[] = [];
  const highs: number[] = [];
  let sawMax = false;
  for (const c of clauses) {
    let m: RegExpMatchArray | null;
    if ((m = c.match(new RegExp(`^(${num})\\s*±\\s*(${num})`)))) {
      lows.push(+m[1] - +m[2]);
      highs.push(+m[1] + +m[2]);
    } else if ((m = c.match(new RegExp(`^(${num})\\s*[–-]\\s*(${num})`)))) {
      lows.push(+m[1]);
      highs.push(+m[2]);
    } else if ((m = c.match(new RegExp(`^(${num})\\s*mm\\s*max`, 'i')))) {
      highs.push(+m[1]);
      sawMax = true;
    }
  }
  if (!highs.length) return '–';

  const hi = Math.max(...highs);
  // A maximum-only height has no low end to show; a range across clauses where one was max-only keeps its low ends.
  if (!lows.length) return `≤ ${fmt(hi)} mm`;
  const lo = Math.min(...lows);
  return sawMax && lo === hi ? `≤ ${fmt(hi)} mm` : `${fmt(lo)}–${fmt(hi)} mm`;
}
