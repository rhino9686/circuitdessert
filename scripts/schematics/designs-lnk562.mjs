// Figure 5 of the LNK562-564 datasheet (Rev. L, 12/21, page 4; drawing PI-4106-061715): "6 V, 330 mA CV/CC Linear Replacement Power Supply",
// 90-265 VAC, drawn with the LNK564PN (DIP-8B). Every designator and value is the figure's. The figure draws the primary of T1 as two coils side by side
// (both tops tied to pin 2, the second coil's lower end open, a phasing dot on each lower end); drawn the same way here. Not drawn: the figure's layout.
import { Sheet } from './lib.mjs';

const openTerm = (s, x, y) => s.add(`<circle class="sch-w" cx="${x}" cy="${y}" r="3.5" fill="none"/>`);
const polDot = (s, x, y) => s.add(`<circle class="sch-dot" cx="${x}" cy="${y}" r="2.5"/>`);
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

export function linearReplace6v({ id, part = 'LNK564PN' }) {
  const s = new Sheet(1130, 560, {
    top: 60,
    id,
    title: `${part} 6 V, 330 mA CV/CC linear-replacement supply`,
    desc:
      `A 6 V, 330 mA constant-voltage, constant-current supply for 90 to 265 VAC using the ${part}, redrawn from Figure 5 of the LNK562-564 datasheet (which draws the LNK564PN in DIP-8B). ` +
      `The line input J1 goes through the diode D1 (1N4937), the optional fusible resistor RF1 (8.2 ohms, 2.5 W) and the inductor L1 (3300 microhenries) to the bulk capacitor C1 (10 microfarads, 400 V). The neutral input J2 goes through the diode D2 (1N4005), drawn with its cathode at J2, to the return of C1. ` +
      `C1 feeds pin 2 of the transformer T1 (EE16); pin 1 of the primary goes to the DRAIN pin of U1. The figure draws a second coil beside the primary with its top joined to pin 2 and its lower end open. The SOURCE pin of U1 is the primary return, and C2 (0.1 microfarad, 50 V) goes from the BYPASS pin to the return. ` +
      `The secondary, pins 7 and 6, feeds D4 (UF4002) and the output capacitor C5 (220 microfarads, 25 V); the preload R3 (2 kilohms) and the optional 10 V zener VR1 (1N5240B) lie across the output J3-2 and J3-1 (RTN). The optional Y capacitor C4 (100 picofarads, 250 VAC) joins the secondary return to the primary return. ` +
      `Feedback comes from the bias winding, pins 4 and 5. Pin 5 goes to the cathode of D3 (1N4005), whose anode is on the primary return. Pin 4 feeds the divider R1 (37.4 kilohms) and R2 (3 kilohms) to the primary return, and the capacitor C3 (330 nanofarads, 50 V) to the return. The R1 and R2 junction goes to the FEEDBACK pin of U1. ` +
      `The part drawn in the figure is the LNK564PN in DIP-8B; the SO-8C part has the same pin functions on different pin numbers.`,
  });
  const yT = 130, yR = 270, yB = 500; // top bus and output, secondary return, primary return
  // ---- AC input
  openTerm(s, 30, 130); openTerm(s, 30, 230);
  s.text(30, 112, 'J1', { cls: 'sch-ref', anchor: 'middle' }).text(30, 150, 'L', { cls: 'sch-net', anchor: 'middle' });
  s.text(30, 212, 'J2', { cls: 'sch-ref', anchor: 'middle' }).text(30, 252, 'N', { cls: 'sch-net', anchor: 'middle' });
  s.text(8, 168, '90–265', { cls: 'sch-net' }).text(8, 181, 'VAC', { cls: 'sch-net' });
  s.wire([33.5, 130], [60, 130]).diode(60, 130, 140, 130);
  lab(s, 100, 130, 'D1', ['1N4937'], 'above');
  s.resistor(140, 130, 230, 130);
  lab(s, 185, 130, 'RF1*', ['8.2 Ω', '2.5 W'], 'above');
  s.inductor(230, 130, 330, 130).wire([330, 130], [530, 130]);
  lab(s, 280, 130, 'L1', ['3300 µH'], 'above');
  s.wire([33.5, 230], [60, 230]).diode(360, 230, 60, 230).dot(360, 230);
  lab(s, 210, 230, 'D2', ['1N4005'], 'below');
  // ---- C1 and the primary return
  s.dot(360, 130).capacitor(360, 130, 360, 230, { polarized: true }).wire([360, 230], [360, yB]);
  lab(s, 360, 190, 'C1', ['10 µF', '400 V'], 'right');
  s.wire([360, yB], [950, yB]);
  // ---- transformer T1: primary (pins 2, 1), second coil, secondary (7, 6), bias winding (4, 5)
  s.dot(530, 130).wire([530, 130], [530, 150]).inductor(530, 150, 530, 250);
  s.wire([530, 130], [560, 130]).wire([560, 130], [560, 150]).inductor(560, 150, 560, 250);
  polDot(s, 518, 244); polDot(s, 548, 244);
  s.wire([602, 140], [602, 372]).wire([607, 140], [607, 372]);
  s.wire([650, yT], [650, 150]).inductor(650, 150, 650, 250, { flip: true }).wire([650, 250], [650, yR]);
  polDot(s, 662, 156);
  s.inductor(650, 310, 650, 360, { flip: true });
  polDot(s, 662, 316);
  s.text(516, 124, '2', { anchor: 'end' }).text(522, 270, '1', { anchor: 'end' });
  s.text(666, 124, '7').text(666, 264, '6').text(666, 304, '4').text(666, 354, '5');
  s.text(605, 122, 'T1 EE16', { cls: 'sch-ref', anchor: 'middle' });
  // ---- U1 (LNK564PN): D at the top, FB and BP on the right, S at the bottom
  s.ic(475, 370, 110, 118, { top: [{ name: 'D', x: 530 }], right: [{ name: 'FB', y: 400 }, { name: 'BP', y: 450 }], bottom: [{ name: 'S', x: 530 }] }, { title: part, subtitle: 'U1' });
  s.wire([530, 250], [530, 358]);
  s.dot(530, yB);
  // ---- C2 on BYPASS
  s.wire([597, 450], [650, 450]).dot(650, 450).capacitor(650, 450, 650, yB).dot(650, yB);
  lab(s, 650, 475, 'C2', ['0.1 µF', '50 V'], 'left');
  // ---- bias winding: pin 5 to D3, pin 4 to R1 and C3, divider to FB
  s.wire([650, 360], [700, 360]).diode(700, yB, 700, 360).dot(700, yB);
  lab(s, 700, 430, 'D3', ['1N4005'], 'left');
  s.wire([650, 310], [830, 310]).dot(770, 310);
  s.resistor(770, 310, 770, 400).dot(770, 400).resistor(770, 400, 770, yB).dot(770, yB);
  lab(s, 770, 355, 'R1', ['37.4 kΩ'], 'left'); lab(s, 770, 450, 'R2', ['3 kΩ'], 'left');
  s.hwire(400, 597, 770, [700]);
  s.capacitor(830, 310, 830, yB).dot(830, yB);
  lab(s, 830, 405, 'C3', ['330 nF', '50 V'], 'right');
  // ---- secondary: D4, C5, R3*, VR1*, outputs, C4*
  s.wire([650, yT], [690, yT]).diode(690, yT, 760, yT);
  lab(s, 725, yT, 'D4', ['UF4002'], 'above');
  s.wire([760, yT], [1046.5, yT]);
  s.wire([650, yR], [1046.5, yR]);
  s.dot(800, yT).capacitor(800, yT, 800, yR, { polarized: true }).dot(800, yR);
  lab(s, 800, 235, 'C5', ['220 µF', '25 V'], 'left');
  s.dot(870, yT).resistor(870, yT, 870, yR).dot(870, yR);
  lab(s, 870, 200, 'R3', ['2 kΩ'], 'right');
  s.dot(1010, yT).diode(1010, yR, 1010, yT, { kind: 'zener' }).dot(1010, yR);
  lab(s, 1010, 200, 'VR1*', ['1N5240B', '10 V'], 'left');
  openTerm(s, 1050, yT); openTerm(s, 1050, yR);
  s.text(1062, 100, '6 V,', { cls: 'sch-net' }).text(1062, 113, '0.33 A', { cls: 'sch-net' });
  s.text(1062, 148, 'J3-2', { cls: 'sch-ref' }).text(1062, 292, 'J3-1', { cls: 'sch-ref' }).text(1062, 305, 'RTN', { cls: 'sch-net' });
  s.dot(950, yR).capacitor(950, yR, 950, yB).dot(950, yB);
  lab(s, 950, 385, 'C4*', ['100 pF', '250 VAC'], 'right');
  s.text(990, 530, '*Optional components', { cls: 'sch-val' });
  return s;
}
