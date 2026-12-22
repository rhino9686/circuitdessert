// Schematic of the MPS MPQ8633B and MPQ8633A buck converters, redrawn from the "Typical Application" figure on page 2 of their datasheets (Rev. 1.1; the two figures are the same).
// The figure gives designators but no values, so none are drawn. It uses two ground symbols, as here: the bars for PGND and the triangle for AGND.
import { Sheet, refMarkup } from './lib.mjs';

export function mpq8633bApplication({ id, part = 'MPQ8633B', rating = '20 A' }) {
  const s = new Sheet(840, 610, {
    id,
    top: 20,
    title: `${part} typical application`,
    desc:
      `Typical application of the ${part} synchronous buck converter, redrawn from the datasheet, with designators only. VIN has CIN1, CIN2 and CIN3 to ground. CBST sits between BST and SW, and L1 goes from SW to VOUT. ` +
      `COUT1 is across the two remote-sense points, VOSENSE+ and VOSENSE−. RFB1, with CFF and RFF in series across it, goes from VOSENSE+ to FB, RFB2 goes from FB to RGND, and COL is across the sense lines. RGND returns to VOSENSE−. ` +
      `TRK/REF has CSS1 to RGND and CSS2 to analog ground. PGOOD drives the PG output through RPG, with CPG to ground. VCC has CVCC to power ground, and the resistor RGND joins that point to analog ground. MODE and CS each have a resistor to analog ground. EN is an input.`,
  });
  const agnd = (x, y) => s.wire([x, y], [x, y + 8]).add(`<path class="sch-w" d="M${x - 10} ${y + 8} L${x + 10} ${y + 8} L${x} ${y + 20} Z"/>`);
  const ref = (x, y, name, anchor = 'start') => s.text(x, y, refMarkup(name), { cls: 'sch-ref', anchor, raw: true });

  const ic = { x: 300, y: 90, w: 200, h: 390 };
  const lx = ic.x - 12, rx = ic.x + ic.w + 12;
  const y = { VIN: 120, EN: 220, PGOOD: 260, VCC: 320, MODE: 400, CS: 440, SW: 120, FB: 250, RGND: 340, TRK: 410 };
  s.ic(ic.x, ic.y, ic.w, ic.h, {
    left: ['VIN', 'EN', 'PGOOD', 'VCC', 'MODE', 'CS'].map((n) => ({ name: n, y: y[n] })),
    right: [{ name: 'SW', y: y.SW }, { name: 'FB', y: y.FB }, { name: 'RGND', y: y.RGND }, { name: 'TRK/REF', y: y.TRK }],
    top: [{ name: 'BST', x: 400 }],
    bottom: [{ name: 'PGND', x: 360 }, { name: 'AGND', x: 440 }],
  }, { title: part, subtitle: `${rating} buck` });

  // ---- input
  s.port(54, y.VIN, 'VIN', 'in').wire([54, y.VIN], [lx, y.VIN]);
  for (const [x, n] of [[110, 'CIN1'], [170, 'CIN2'], [230, 'CIN3']]) {
    s.dot(x, y.VIN).capacitor(x, y.VIN, x, 170).ground(x, 170);
    ref(x + 14, 149, n);
  }
  // ---- EN and PGOOD
  s.port(54, y.EN, 'EN', 'in').wire([54, y.EN], [lx, y.EN]);
  s.port(54, y.PGOOD, 'PG', 'in'); // the flag sits left of the wire; PG is an output
  s.wire([54, y.PGOOD], [170, y.PGOOD]).resistor(170, y.PGOOD, 260, y.PGOOD).wire([260, y.PGOOD], [lx, y.PGOOD]);
  ref(215, y.PGOOD - 12, 'RPG', 'middle');
  s.dot(120, y.PGOOD).capacitor(120, y.PGOOD, 120, 310).ground(120, 310);
  ref(104, 290, 'CPG', 'end');
  // ---- VCC: CVCC to PGND, resistor RGND from that point to AGND
  s.wire([lx, y.VCC], [250, y.VCC]).capacitor(250, y.VCC, 250, 360);
  ref(264, 344, 'CVCC');
  s.dot(250, 360).ground(250, 360);
  s.resistor(170, 360, 250, 360);
  ref(210, 348, 'RGND', 'middle');
  agnd(170, 360);
  // ---- MODE and CS
  s.wire([lx, y.MODE], [100, y.MODE]).resistor(100, y.MODE, 100, 500);
  agnd(100, 500);
  ref(86, 454, 'RMODE', 'end');
  s.wire([lx, y.CS], [190, y.CS]).resistor(190, y.CS, 190, 500);
  agnd(190, 500);
  ref(204, 474, 'RCS');

  // ---- bootstrap, SW, inductor, output
  s.wire([400, ic.y - 12], [400, 50], [540, 50]).capacitor(540, 50, 540, y.SW);
  ref(556, 90, 'CBST');
  s.wire([rx, y.SW], [570, y.SW]).dot(540, y.SW);
  s.inductor(570, y.SW, 660, y.SW);
  ref(615, y.SW - 14, 'L1', 'middle');
  s.wire([660, y.SW], [786, y.SW]).port(786, y.SW, 'VOUT', 'out');
  // COUT1 across the sense points
  s.dot(760, y.SW).wire([760, y.SW], [760, 170]).capacitor(760, 170, 760, 310).wire([760, 310], [760, y.RGND]);
  ref(776, 244, 'COUT1');
  s.dot(760, y.RGND).ground(760, y.RGND);

  // ---- feedback divider, feed-forward, sense lines
  s.wire([rx, y.FB], [550, y.FB]).dot(550, y.FB);
  s.resistor(550, y.FB, 660, y.FB);
  ref(605, y.FB + 22, 'RFB1', 'middle');
  s.wire([550, y.FB], [550, 200]).capacitor(550, 200, 600, 200).resistor(600, 200, 660, 200).wire([660, 200], [660, y.FB]);
  ref(575, 182, 'CFF', 'middle');
  ref(630, 182, 'RFF', 'middle');
  s.resistor(550, y.FB, 550, y.RGND);
  ref(564, 300, 'RFB2');
  s.dot(660, y.FB).capacitor(660, y.FB, 660, y.RGND);
  ref(676, 300, 'COL');
  // VOSENSE+ up to the top of COUT1, VOSENSE- along the RGND row
  s.wire([660, y.FB], [720, y.FB], [720, 170], [760, 170]).dot(760, 170);
  s.text(714, 160, 'VOSENSE+', { cls: 'sch-net', anchor: 'middle' });
  s.wire([rx, y.RGND], [760, y.RGND]).dot(550, y.RGND).dot(660, y.RGND);
  s.text(712, y.RGND + 18, 'VOSENSE−', { cls: 'sch-net', anchor: 'middle' });

  // ---- TRK/REF: CSS1 to RGND, CSS2 to AGND
  s.wire([rx, y.TRK], [540, y.TRK]).dot(540, y.TRK);
  s.capacitor(540, y.TRK, 610, y.TRK).wire([610, y.TRK], [610, y.RGND]).dot(610, y.RGND);
  ref(575, y.TRK + 28, 'CSS1', 'middle');
  s.capacitor(540, y.TRK, 540, 470);
  agnd(540, 470);
  ref(554, 466, 'CSS2');

  // ---- grounds under the IC
  s.wire([360, ic.y + ic.h + 12], [360, 510]).ground(360, 510);
  s.wire([440, ic.y + ic.h + 12], [440, 510]);
  agnd(440, 510);
  s.text(40, 575, 'Bars: PGND. Triangles: AGND.', { cls: 'sch-val' });
  return s;
}
