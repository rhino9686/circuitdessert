// Figure 5 of the LNK362-364 datasheet (Rev. I, 12/21, page 4; drawing PI-4162-110205): "2 W Universal Input CV Adapter using LNK362",
// 6.2 V, 322 mA, 85-265 VAC, drawn with the LNK362P (DIP-8B). Every designator and value is the figure's. Not drawn: the transformer's pin 5
// stub (the figure draws a mid-point on the primary and labels it 5) and the figure's layout; the two windings labelled NC are drawn open.
import { Sheet } from './lib.mjs';

const openTerm = (s, x, y) => s.add(`<circle class="sch-w" cx="${x}" cy="${y}" r="3.5" fill="none"/>`);
const polDot = (s, x, y) => s.add(`<circle class="sch-dot" cx="${x}" cy="${y}" r="2.5"/>`);
const dashedBox = (s, x, y, w, h) => s.add(`<rect class="sch-w" stroke-dasharray="4 3" fill="none" x="${x}" y="${y}" width="${w}" height="${h}"/>`);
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
/** Phototransistor, light from the right; collector at (x, yTop), emitter 70 lower. */
function photoTransistor(s, x, yTop) {
  s.wire([x, yTop], [x, yTop + 20], [x + 18, yTop + 30]);
  s.wire([x + 18, yTop + 20], [x + 18, yTop + 50]);
  s.wire([x + 18, yTop + 40], [x, yTop + 50], [x, yTop + 70]);
  s.add(`<path class="sch-dot" d="M${x} ${yTop + 50} L${x + 8} ${yTop + 49.5} L${x + 2.5} ${yTop + 44} Z"/>`);
  for (const dy of [22, 38]) {
    const y = yTop + dy;
    s.wire([x + 52, y], [x + 34, y + 10]).wire([x + 42, y + 11], [x + 34, y + 10], [x + 37, y + 3]);
  }
}

export function adapter2w({ id, part = 'LNK362' }) {
  const s = new Sheet(1120, 570, {
    top: 40,
    id,
    title: `${part} 2 W universal-input adapter`,
    desc:
      `A 6.2 V, 322 mA adapter for 85 to 265 VAC using the ${part}, redrawn from Figure 5 of the LNK362-364 datasheet (which draws the LNK362P). The AC input J1 goes through the fusible resistor RF1 and J2 directly to a four-diode bridge D1 to D4 (1N4005). ` +
      `The bridge output is filtered by a pi filter: C1 (3.3 microfarads, 400 V), the inductor L1 (1 millihenry) with R1 (3.9 kilohms) across it, C2 (3.3 microfarads, 400 V), and the inductor L2 (1 millihenry) in the return. The filtered bus feeds the top of the transformer T1 primary. ` +
      `The bottom of the primary goes to the DRAIN pin of U1. The U1 SOURCE pin is the primary return, and C3 (100 nanofarads, 50 V) goes from the BYPASS pin to the return. The two extra windings of T1 are drawn unconnected (NC). ` +
      `A 100 picofarad, 250 VAC Y capacitor CY1 joins the bus side of the primary to the secondary return. On the secondary, D5 (1N4934) and C4 (330 microfarads, 16 V) make the 6.2 V output J3, with J4 as the return. ` +
      `Feedback: a 5.1 V zener VR1 (BZX79-B5V1) in series with R2 (390 ohms) feeds the LED of the optocoupler U2 (PC817A), and R3 (1 kilohm) lies across the LED. The phototransistor of U2 connects the FEEDBACK pin of U1 to its BYPASS pin. ` +
      `The part drawn in the figure is the LNK362P in DIP-8B; the SO-8C part has the same pin functions on different pin numbers.`,
  });
  const yT = 150, yB = 500, yR = 330;
  // ---- AC input and bridge
  openTerm(s, 30, 300); openTerm(s, 30, 350);
  s.text(30, 282, 'J1', { cls: 'sch-ref', anchor: 'middle' }).text(30, 336, 'J2', { cls: 'sch-ref', anchor: 'middle' });
  s.text(8, 372, '85–265', { cls: 'sch-net' }).text(8, 385, 'VRMS', { cls: 'sch-net' });
  s.wire([33.5, 300], [48, 300]).resistor(48, 300, 140, 300);
  lab(s, 94, 300, 'RF1', ['8.2 Ω', '2.5 W'], 'above');
  s.hwire(350, 33.5, 200, [140]);
  s.diode(140, 300, 140, yT).diode(200, 350, 200, yT).diode(140, yB, 140, 300).diode(200, yB, 200, 350);
  s.dot(140, 300).dot(200, 350).dot(140, yT).dot(200, yT).dot(140, yB).dot(200, yB);
  lab(s, 140, 225, 'D1', ['1N4005'], 'left'); lab(s, 200, 250, 'D2', ['1N4005'], 'right');
  lab(s, 140, 425, 'D3', ['1N4005'], 'left'); lab(s, 200, 430, 'D4', ['1N4005'], 'right');
  // ---- pi filter
  s.wire([140, yT], [260, yT]).inductor(260, yT, 360, yT).wire([360, yT], [610, yT]);
  s.dot(260, yT).dot(360, yT);
  lab(s, 310, yT, 'L1', ['1 mH'], 'above');
  s.capacitor(260, yT, 260, yB).capacitor(360, yT, 360, yB);
  lab(s, 260, 330, 'C1', ['3.3 µF', '400 V'], 'right'); lab(s, 360, 330, 'C2', ['3.3 µF', '400 V'], 'right');
  s.dot(260, 215).dot(360, 215).resistor(260, 215, 360, 215);
  lab(s, 310, 215, 'R1', ['3.9 k', '1/8 W'], 'below');
  s.wire([140, yB], [260, yB]).inductor(260, yB, 360, yB).wire([360, yB], [700, yB]);
  s.dot(260, yB).dot(360, yB).dot(610, yB).dot(700, yB);
  lab(s, 310, yB, 'L2', ['1 mH'], 'below');
  // ---- transformer T1
  s.dot(610, yT).wire([610, yT], [610, 170]).inductor(610, 170, 610, 290).wire([610, 290], [610, 326]);
  s.inductor(640, 170, 640, 290).inductor(670, 170, 670, 290);
  s.text(646, 312, 'NC', { cls: 'sch-val', anchor: 'middle' }).text(676, 312, 'NC', { cls: 'sch-val', anchor: 'middle' });
  s.wire([713, 160], [713, 300]).wire([718, 160], [718, 300]);
  s.wire([760, yT], [760, 170]).inductor(760, 170, 760, 290, { flip: true }).wire([760, 290], [760, yR]);
  polDot(s, 598, 180); polDot(s, 772, 180);
  s.text(598, 163, '4', { cls: 'sch-val', anchor: 'end' }).text(598, 302, '3', { cls: 'sch-val', anchor: 'end' });
  s.text(776, 163, '9', { cls: 'sch-val' }).text(776, 302, '8', { cls: 'sch-val' });
  s.text(688, 148, 'T1 EE16', { cls: 'sch-ref', anchor: 'middle' });
  // CY1 from the bus side of the primary to the secondary return
  s.wire([610, yT], [610, 95]).capacitor(610, 95, 740, 95).wire([740, 95], [740, yR]).dot(740, yR);
  lab(s, 675, 95, 'CY1', ['100 pF', '250 VAC'], 'above');
  // ---- LNK362P
  s.ic(550, 338, 120, 112, { top: [{ name: 'D', x: 610 }], right: [{ name: 'FB', y: 360 }, { name: 'BP', y: 430 }], bottom: [{ name: 'S', x: 610 }] }, { title: 'LNK362P', subtitle: 'U1' });
  s.wire([610, 462], [610, yB]);
  s.wire([682, 360], [860, 360]).wire([682, 430], [860, 430]);
  s.dot(700, 430).capacitor(700, 430, 700, yB);
  lab(s, 700, 465, 'C3', ['100 nF', '50 V'], 'right');
  // ---- output
  s.wire([770, yT], [770, yT]).diode(770, yT, 860, yT).wire([860, yT], [1044.5, yT]);
  s.wire([760, yT], [770, yT]);
  lab(s, 815, yT, 'D5', ['1N4934'], 'above');
  s.dot(880, yT).capacitor(880, yT, 880, yR, { polarized: true }).dot(880, yR);
  lab(s, 880, 240, 'C4', ['330 µF', '16 V'], 'left');
  s.hwire(yR, 740, 1044.5, [940]);
  s.dot(760, yR).dot(1000, yR);
  openTerm(s, 1048, yT); openTerm(s, 1048, yR);
  s.text(1056, 154, 'J3', { cls: 'sch-ref' }).text(1056, 334, 'J4', { cls: 'sch-ref' });
  s.text(1056, 122, '6.2 V,', { cls: 'sch-net' }).text(1056, 134, '322 mA', { cls: 'sch-net' });
  // ---- feedback: VR1, R2, R3, the LED of U2
  s.dot(940, yT).diode(940, 215, 940, yT, { kind: 'zener' });
  lab(s, 940, 185, 'VR1', ['BZX79-B5V1', '5.1 V, 2%'], 'right');
  s.wire([940, 215], [940, 245]).resistor(940, 245, 940, 305).wire([940, 305], [940, 360]);
  lab(s, 940, 275, 'R2', ['390 Ω', '1/8 W'], 'right');
  s.dot(940, 360).resistor(940, 360, 1000, 360).dot(1000, 360);
  lab(s, 970, 360, 'R3', ['1 k', '1/8 W'], 'below');
  s.diode(940, 360, 940, 450, { kind: 'led', side: -1 });
  s.wire([940, 450], [940, 520], [1000, 520], [1000, yR]);
  // ---- U2 optocoupler: phototransistor between FB and BP
  photoTransistor(s, 860, 360);
  dashedBox(s, 835, 340, 155, 125);
  s.text(912, 492, 'U2 PC817A', { cls: 'sch-ref', anchor: 'middle' });
  return s;
}
