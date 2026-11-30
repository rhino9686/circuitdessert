// Figure 8 of the LinkSwitch-TN2 datasheet (Rev. Q, 06/23, page 5; drawing PI-7857-120424): "Universal Input, 12 V, 120 mA Constant Voltage Power Supply
// using LinkSwitch-TN2", a high-side buck with direct feedback, drawn with the LNK3204. Every designator and value is the figure's. The figure draws U1
// as a box with FB and BP/M on top, D on the left and S on the right, and no pin numbers; drawn the same way here.
import { Sheet } from './lib.mjs';

const openTerm = (s, x, y) => s.add(`<circle class="sch-w" cx="${x}" cy="${y}" r="3.5" fill="none"/>`);
function lab(s, x, y, ref, vals = [], side = 'right') {
  const anchor = side === 'left' ? 'end' : side === 'right' ? 'start' : 'middle';
  const dx = side === 'left' ? -16 : side === 'right' ? 16 : 0;
  const n = 1 + vals.length;
  let y0;
  if (side === 'above') y0 = y - 18 - 13 * (n - 1);
  else if (side === 'below') y0 = y + 24;
  else y0 = y + 4 - 6.5 * (n - 1);
  s.text(x + dx, y0, ref, { cls: 'sch-ref', anchor });
  vals.forEach((v, i) => s.text(x + dx, y0 + 13 * (i + 1), v, { cls: 'sch-val', anchor }));
}

export function buck12v({ id, part = 'LNK3204' }) {
  const s = new Sheet(1290, 460, {
    top: 40,
    id,
    title: `${part} 12 V, 120 mA universal-input buck supply`,
    desc:
      `A 12 V, 120 mA non-isolated high-side buck converter with direct feedback for 85 to 265 VAC, redrawn from Figure 8 of the LinkSwitch-TN2 datasheet, which draws the ${part}. ` +
      `The line input goes through the fusible resistor RF1 (8.2 ohms, 2 W) and the diode D3 (1N4007) to the DC bus; the second input terminal goes through the diode D4 (1N4007) to the return rail. ` +
      `C4 (4.7 microfarads, 400 V), the inductor L2 (1 millihenry) and C5 (4.7 microfarads, 400 V) filter the bus, which feeds the DRAIN pin of U1. ` +
      `The SOURCE pin of U1 is the switching node. The freewheeling diode D1 (UF4005) goes from the return rail to the switching node, and the output inductor L1 (1 millihenry, 280 milliamps) leads from the switching node to the 12 V output with the output capacitor C2 (100 microfarads, 16 V) and the pre-load R4 (3.3 kilohms, 1 percent) to the return. ` +
      `The BYPASS pin has C1 (100 nanofarads) to the switching node and R5 (26.7 kilohms) to the top of the feedback capacitor C3 (10 microfarads, 25 V). C3 goes from that node to the switching node, and the feedback diode D2 (1N4005GP) goes from the output to the top of C3. ` +
      `The FEEDBACK pin is the tap of a divider: R1 (11.8 kilohms, 1 percent) from the top of C3 and R3 (2.49 kilohms, 1 percent) to the switching node. ` +
      `The figure draws the ${part} and labels U1's pins by name only; the SO-8C part has BP/M on pin 1, FB on pin 2, D on pin 4 and S on pins 5 to 8.`,
  });
  const yR5 = 80, yFB = 135, yM = 260, yB = 420;
  // ---- AC input, RF1, D3, D4
  openTerm(s, 30, yM); openTerm(s, 30, yB);
  s.text(30, yM - 18, 'J1', { cls: 'sch-ref', anchor: 'middle' }).text(30, yB - 18, 'J2', { cls: 'sch-ref', anchor: 'middle' });
  s.text(8, 308, '85–265', { cls: 'sch-net' }).text(8, 321, 'VAC', { cls: 'sch-net' });
  s.wire([33.5, yM], [60, yM]).resistor(60, yM, 140, yM);
  lab(s, 100, yM, 'RF1', ['8.2 Ω', '2 W'], 'above');
  s.diode(140, yM, 230, yM);
  lab(s, 185, yM, 'D3', ['1N4007'], 'below');
  s.wire([33.5, yB], [60, yB]).diode(260, yB, 60, yB);
  lab(s, 160, yB, 'D4', ['1N4007'], 'below');
  // ---- bus filter: C4, L2, C5
  s.wire([230, yM], [260, yM]).dot(260, yM).capacitor(260, yM, 260, yB).dot(260, yB);
  lab(s, 260, 340, 'C4', ['4.7 µF', '400 V'], 'right');
  s.wire([260, yM], [290, yM]).inductor(290, yM, 380, yM).wire([380, yM], [458, yM]);
  lab(s, 335, yM, 'L2', ['1 mH'], 'above');
  s.dot(410, yM).capacitor(410, yM, 410, yB).dot(410, yB);
  lab(s, 410, 340, 'C5', ['4.7 µF', '400 V'], 'right');
  // ---- U1: D on the left, S on the right, FB and BP/M on top
  s.ic(470, 225, 110, 70, { left: [{ name: 'D', y: yM }], right: [{ name: 'S', y: yM }], top: [{ name: 'FB', x: 495 }, { name: 'BP/M', x: 555 }] }, { title: part, subtitle: 'U1' });
  // ---- switching-node row from S
  s.wire([592, yM], [1010, yM]);
  s.dot(640, yM).dot(720, yM).dot(810, yM).dot(900, yM);
  // C1 from BP/M to the switching node
  s.wire([555, 213], [555, yR5]).dot(555, 190).wire([555, 190], [640, 190]);
  s.capacitor(640, 190, 640, yM);
  lab(s, 640, 225, 'C1', ['100 nF'], 'right');
  // R5 from BP/M to the top of C3
  s.wire([555, yR5], [700, yR5]).resistor(700, yR5, 860, yR5).wire([860, yR5], [1100, yR5]).wire([1100, yR5], [1100, yFB]);
  lab(s, 780, yR5, 'R5', ['26.7 kΩ'], 'above');
  // FB divider: R1 from the top of C3, R3 to the switching node (the FB wire hops over the BP/M wire)
  s.wire([495, 213], [495, yFB]).hwire(yFB, 495, 720, [555]);
  s.dot(720, yFB).resistor(720, yFB, 720, yM);
  lab(s, 720, 195, 'R3', ['2.49 kΩ', '1%'], 'left');
  s.resistor(720, yFB, 900, yFB);
  lab(s, 810, yFB, 'R1', ['11.8 kΩ', '1%'], 'below');
  s.dot(900, yFB).wire([900, yFB], [1100, yFB]).dot(1100, yFB);
  // C3 from the top node to the switching node
  s.capacitor(900, yFB, 900, yM);
  lab(s, 900, 195, 'C3', ['10 µF', '25 V'], 'left');
  // D1 freewheeling diode: anode on the return rail, cathode on the switching node
  s.diode(810, yB, 810, yM).dot(810, yB);
  lab(s, 810, 340, 'D1', ['UF4005'], 'left');
  // L1 to the output
  s.inductor(900, yM, 1010, yM, {}).wire([1010, yM], [1240 - 3.5, yM]);
  lab(s, 955, yM, 'L1', ['1 mH', '280 mA'], 'above');
  s.dot(1040, yM).capacitor(1040, yM, 1040, yB).dot(1040, yB);
  lab(s, 1040, 340, 'C2', ['100 µF', '16 V'], 'left');
  // D2 feedback diode: anode on the output, cathode on the top node
  s.dot(1100, yM).diode(1100, yM, 1100, yFB);
  lab(s, 1100, 195, 'D2', ['1N4005GP'], 'right');
  // R4 pre-load
  s.dot(1170, yM).resistor(1170, yM, 1170, yB).dot(1170, yB);
  lab(s, 1170, 340, 'R4', ['3.3 kΩ', '1%'], 'right');
  openTerm(s, 1240, yM); openTerm(s, 1240, yB);
  s.text(1236, yM - 40, '12 V,', { cls: 'sch-net', anchor: 'middle' }).text(1236, yM - 27, '120 mA', { cls: 'sch-net', anchor: 'middle' });
  s.text(1236, yB - 14, 'RTN', { cls: 'sch-net', anchor: 'middle' });
  // return rail
  s.wire([260, yB], [1236.5, yB]);
  return s;
}
