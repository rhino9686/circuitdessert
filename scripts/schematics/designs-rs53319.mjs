// Schematic of the Reed Semiconductor RS53319 family buck converter (RS53319L is drawn), redrawn from the "Typical Application Circuit" on page 1 of its datasheet.
// The figure gives designators but no values, so none are drawn. It uses two ground symbols, as here: the bars for PGND and the triangle for AGND.
// The figure labels the pull-up resistor on PGOOD "RPOOD"; it is drawn here as RPGOOD.
import { Sheet, refMarkup } from './lib.mjs';

export function rs53319Application({ id, part = 'RS53319L' }) {
  const s = new Sheet(840, 610, {
    id,
    top: 20,
    title: `${part} typical application`,
    desc:
      `Typical application of the ${part} synchronous buck converter, redrawn from the datasheet, with designators only. VIN has CIN to ground. VCC has CVCC to ground, and RPGOOD joins VCC to PGOOD as a pull-up. ` +
      `CBOOT sits between BST and SW, and L goes from SW to VOUT. COUT is from VOUT to ground. R1, with CFF across it, goes from VOUT to FB, R2 goes from FB to RTN, and RTN returns to ground at COUT. ` +
      `REF has CSS1 to RTN and CSS2 to ground. MODE and CS each have a resistor to analog ground. EN is an on and off input. The power ground and analog ground pads are joined.`,
  });
  const agnd = (x, y) => s.wire([x, y], [x, y + 8]).add(`<path class="sch-w" d="M${x - 10} ${y + 8} L${x + 10} ${y + 8} L${x} ${y + 20} Z"/>`);
  const ref = (x, y, name, anchor = 'start') => s.text(x, y, refMarkup(name), { cls: 'sch-ref', anchor, raw: true });

  const ic = { x: 300, y: 90, w: 200, h: 390 };
  const lx = ic.x - 12, rx = ic.x + ic.w + 12;
  const y = { VIN: 120, VCC: 190, PGOOD: 270, EN: 330, MODE: 400, CS: 440, SW: 120, FB: 250, RTN: 340, REF: 410 };
  s.ic(ic.x, ic.y, ic.w, ic.h, {
    left: ['VIN', 'VCC', 'PGOOD', 'EN', 'MODE', 'CS'].map((n) => ({ name: n, y: y[n] })),
    right: [{ name: 'SW', y: y.SW }, { name: 'FB', y: y.FB }, { name: 'RTN', y: y.RTN }, { name: 'REF', y: y.REF }],
    top: [{ name: 'BST', x: 400 }],
    bottom: [{ name: 'PGND', x: 360 }, { name: 'AGND', x: 440 }],
  }, { title: part, subtitle: 'buck' });

  // ---- input
  s.port(54, y.VIN, 'VIN', 'in').wire([54, y.VIN], [lx, y.VIN]);
  s.dot(110, y.VIN).capacitor(110, y.VIN, 110, 170).ground(110, 170);
  ref(124, 149, 'CIN');
  // ---- VCC: CVCC to ground, RPGOOD from VCC to PGOOD
  s.wire([lx, y.VCC], [170, y.VCC]).dot(230, y.VCC).dot(170, y.VCC);
  s.capacitor(170, y.VCC, 170, 290).ground(170, 290);
  ref(184, 246, 'CVCC');
  s.resistor(230, y.PGOOD, 230, y.VCC);
  ref(244, 236, 'RPGOOD');
  s.wire([230, y.PGOOD], [lx, y.PGOOD]);
  // ---- EN
  s.port(54, y.EN, 'EN', 'in').wire([54, y.EN], [lx, y.EN]);
  // ---- MODE and CS
  s.wire([lx, y.MODE], [100, y.MODE]).resistor(100, y.MODE, 100, 500);
  agnd(100, 500);
  ref(86, 454, 'RMODE', 'end');
  s.wire([lx, y.CS], [190, y.CS]).resistor(190, y.CS, 190, 500);
  agnd(190, 500);
  ref(204, 474, 'RCS');

  // ---- bootstrap, SW, inductor, output
  s.wire([400, ic.y - 12], [400, 50], [540, 50]).capacitor(540, 50, 540, y.SW);
  ref(556, 90, 'CBOOT');
  s.wire([rx, y.SW], [570, y.SW]).dot(540, y.SW);
  s.inductor(570, y.SW, 660, y.SW);
  ref(615, y.SW - 14, 'L', 'middle');
  s.wire([660, y.SW], [786, y.SW]).port(786, y.SW, 'VOUT', 'out');
  // COUT from VOUT to the ground return
  s.dot(760, y.SW).wire([760, y.SW], [760, 200]).capacitor(760, 200, 760, 310).wire([760, 310], [760, y.RTN]);
  ref(776, 254, 'COUT');
  s.dot(760, y.RTN).ground(760, y.RTN);

  // ---- feedback: R1 with CFF across it from VOUT to FB, R2 from FB to RTN
  s.wire([rx, y.FB], [550, y.FB]).dot(550, y.FB);
  s.wire([550, y.FB], [550, 180]).resistor(550, 180, 660, 180);
  ref(605, 164, 'R1', 'middle');
  s.capacitor(550, y.FB, 660, y.FB);
  ref(605, y.FB + 26, 'CFF', 'middle');
  s.wire([660, 180], [660, y.FB]).dot(660, 180);
  s.wire([660, 180], [760, 180]).dot(760, 180);
  s.resistor(550, y.FB, 550, y.RTN);
  ref(564, 300, 'R2');
  s.wire([rx, y.RTN], [760, y.RTN]).dot(550, y.RTN).dot(620, y.RTN);

  // ---- REF: CSS1 to RTN, CSS2 to ground
  s.wire([rx, y.REF], [620, y.REF]).dot(620, y.REF);
  s.capacitor(620, y.RTN, 620, y.REF);
  ref(634, 380, 'CSS1');
  s.capacitor(620, y.REF, 620, 470).wire([620, 470], [620, 500], [440, 500]);
  ref(634, 446, 'CSS2');

  // ---- grounds under the IC: PGND and AGND are joined in the drawing
  s.wire([360, ic.y + ic.h + 12], [360, 510]).ground(360, 510);
  s.wire([440, ic.y + ic.h + 12], [440, 510]);
  agnd(440, 510);
  s.wire([360, 500], [440, 500]).dot(360, 500).dot(440, 500);
  s.text(40, 575, 'Bars: PGND. Triangles: AGND.', { cls: 'sch-val' });
  return s;
}
