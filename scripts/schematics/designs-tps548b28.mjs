// Schematic of the TI TPS548B28 20 A buck converter, redrawn from Figure 8-1, "TPS548B28 Application Circuit Diagram", on page 26 of its datasheet (SNVSBC5A).
// Netlist as read from the figure:
//   VIN (pins 10 and 21): C1-C4 22 µF and C5-C7, C9 1 µF to PGND. VCC (19): C8 2.2 µF to PGND. EN (8): R5 20.0 kΩ from VIN, R6 10.0 kΩ to AGND.
//   PGOOD (9): R7 30.1 kΩ to VCC. MODE (4): RMODE 30.1 kΩ to AGND. TRIP (3): RTRIP 6.04 kΩ to AGND. SS/REFIN (5): C10 0.22 µF to VSNS-.
//   BOOT (1): RBOOT 0 Ω and CBOOT 0.1 µF in series to SW (20). SW: L1 300 nH (XAL7070-301MEB, 1.06 mΩ) to VOUT. VOUT: C11 0.1 µF and C12-C19 47 µF to PGND.
//   FB (7): R2 10.0 kΩ to VSNS- (6); R1 6.65 kΩ with CFF across it, then R3 10 Ω (for Bode measurements), to VOUT. VSNS- goes to PGND at the output through R4 0 Ω.
//   AGND (2) to the AGND net; PGND (11-18) to PGND; the net tie NT1 joins PGND and AGND.
// Bars are PGND and triangles AGND, as in the figure. The output capacitors and the input capacitors are drawn as groups.
import { Sheet, refMarkup } from './lib.mjs';

export function tps548b28Application({ id, part = 'TPS548B28' }) {
  const s = new Sheet(900, 600, {
    id,
    top: 20,
    title: `${part} application circuit`,
    desc:
      `Application circuit of the ${part} synchronous buck converter for 1 V at 20 A from 8 to 14 V, redrawn from Figure 8-1 of the datasheet. VIN feeds both VIN pins, with four 22 µF (C1 to C4) and four 1 µF (C5 to C7, C9) capacitors to power ground. ` +
      `R5 (20.0 kΩ) from VIN and R6 (10.0 kΩ) to analog ground set the EN start voltage. VCC has C8 (2.2 µF), and PGOOD has a 30.1 kΩ pull-up R7 to VCC. RMODE (30.1 kΩ) on MODE picks 800 kHz forced CCM, RTRIP (6.04 kΩ) on TRIP sets the current limit, and C10 (0.22 µF) from SS/REFIN to VSNS− sets the soft start. ` +
      `BOOT reaches SW through RBOOT (0 Ω) and CBOOT (0.1 µF). SW drives L1 (300 nH) to the 1 V output, which has C11 (0.1 µF) and eight 47 µF capacitors (C12 to C19). ` +
      `R1 (6.65 kΩ) with CFF across it, in series with R3 (10 Ω, for loop measurements), runs from VOUT to FB, and R2 (10.0 kΩ) from FB to VSNS−. VSNS− joins power ground at the output through R4 (0 Ω). AGND goes to analog ground, the PGND pins to power ground, and the net tie NT1 joins the two grounds.`,
  });
  const agnd = (x, y) => s.wire([x, y], [x, y + 8]).add(`<path class="sch-w" d="M${x - 10} ${y + 8} L${x + 10} ${y + 8} L${x} ${y + 20} Z"/>`);
  const ref = (x, y, name, val, anchor = 'start') => {
    s.text(x, y, refMarkup(name), { cls: 'sch-ref', anchor, raw: true });
    if (val) s.text(x, y + 13, val, { cls: 'sch-val', anchor });
  };

  const ic = { x: 340, y: 100, w: 190, h: 380 };
  const lx = ic.x - 12, rx = ic.x + ic.w + 12;
  const y = { VIN: 130, VCC: 180, EN: 245, PGOOD: 285, MODE: 330, TRIP: 380, SS: 430, SW: 130, FB: 250, VSNS: 340 };
  s.ic(ic.x, ic.y, ic.w, ic.h, {
    left: [{ name: 'VIN', y: y.VIN }, { name: 'VCC', y: y.VCC }, { name: 'EN', y: y.EN }, { name: 'PGOOD', y: y.PGOOD }, { name: 'MODE', y: y.MODE }, { name: 'TRIP', y: y.TRIP }, { name: 'SS/REFIN', y: y.SS }],
    right: [{ name: 'SW', y: y.SW }, { name: 'FB', y: y.FB }, { name: 'VSNS−', y: y.VSNS }],
    top: [{ name: 'BOOT', x: 460 }],
    bottom: [{ name: 'PGND', x: 400 }, { name: 'AGND', x: 470 }],
  }, { title: part, subtitle: '20 A buck' });

  const xv = 290; // VSNS- return column on the left (C10)

  // ---- input: both VIN pins drawn as one
  s.port(54, y.VIN, 'VIN', 'in').wire([54, y.VIN], [lx, y.VIN]);
  s.dot(110, y.VIN).capacitor(110, y.VIN, 110, 175).ground(110, 175);
  ref(96, 150, 'C1–C4', '22 µF ×4', 'end');
  s.dot(170, y.VIN).capacitor(170, y.VIN, 170, 175).ground(170, 175);
  ref(184, 150, 'C5–C7, C9', '1 µF ×4');
  s.text(lx - 4, y.VIN - 6, 'pins 10, 21', { cls: 'sch-val', anchor: 'end' });

  // ---- VCC: C8 to PGND; R7 from PGOOD to VCC
  s.wire([lx, y.VCC], [200, y.VCC]).dot(240, y.VCC).capacitor(200, y.VCC, 200, 205).ground(200, 205);
  ref(186, 222, 'C8', '2.2 µF', 'end');
  // EN divider from VIN
  s.dot(60, y.VIN).wire([60, y.VIN], [60, 190]).resistor(60, 190, 60, y.EN).dot(60, y.EN);
  ref(46, 216, 'R5', '20.0 kΩ', 'end');
  s.wire([60, y.EN], [lx, y.EN]);
  s.resistor(60, y.EN, 60, 520);
  ref(46, 480, 'R6', '10.0 kΩ', 'end');
  // PGOOD pull-up to VCC
  s.wire([lx, y.PGOOD], [240, y.PGOOD]).resistor(240, y.PGOOD, 240, y.VCC);
  ref(254, 222, 'R7', '30.1 kΩ');
  s.port(150, y.PGOOD, 'PGOOD', 'in', 56).wire([150, y.PGOOD], [240, y.PGOOD]).dot(240, y.PGOOD);
  // MODE, TRIP to AGND
  s.wire([lx, y.MODE], [130, y.MODE]).resistor(130, y.MODE, 130, 520);
  ref(144, 430, 'RMODE', '30.1 kΩ');
  s.wire([lx, y.TRIP], [220, y.TRIP]).resistor(220, y.TRIP, 220, 520);
  ref(234, 460, 'RTRIP', '6.04 kΩ');
  // AGND rail along the bottom
  s.hwire(520, 60, 470, [xv]).dot(130, 520).dot(220, 520);
  agnd(175, 520);
  s.dot(175, 520);
  s.wire([470, ic.y + ic.h + 12], [470, 520]);

  // ---- SS/REFIN: C10 to VSNS-
  s.wire([lx, y.SS], [xv, y.SS]).capacitor(xv, y.SS, xv, 470);
  ref(xv - 14, 410, 'C10', '0.22 µF', 'end');

  // ---- bootstrap, SW, inductor, output
  s.wire([460, ic.y - 12], [460, 50], [500, 50]).resistor(500, 50, 560, 50).capacitor(560, 50, 620, 50).wire([620, 50], [620, y.SW]);
  ref(530, 70, 'RBOOT', '0 Ω', 'middle');
  ref(590, 70, 'CBOOT', '0.1 µF', 'middle');
  s.wire([rx, y.SW], [640, y.SW]).dot(620, y.SW);
  s.inductor(640, y.SW, 720, y.SW);
  ref(680, y.SW - 14, 'L1', '', 'middle');
  s.text(680, y.SW + 22, '300 nH', { cls: 'sch-val', anchor: 'middle' });
  s.wire([720, y.SW], [846, y.SW]).port(846, y.SW, 'VOUT', 'out');
  s.dot(760, y.SW).capacitor(760, y.SW, 760, 200).ground(760, 200);
  ref(774, 160, 'C11', '0.1 µF');
  s.dot(830, y.SW).capacitor(830, y.SW, 830, 200).ground(830, 200);
  ref(844, 216, 'C12–C19', '47 µF ×8');

  // ---- feedback: R3 from VOUT, R1 with CFF across, R2 to VSNS-
  const xa = 580, xb = 660, xc = 720;
  s.wire([rx, y.FB], [xa, y.FB]).dot(xa, y.FB);
  s.resistor(xa, y.FB, xb, y.FB);
  ref(620, y.FB + 22, 'R1', '6.65 kΩ', 'middle');
  s.wire([xa, y.FB], [xa, 210]).capacitor(xa, 210, xb, 210).wire([xb, 210], [xb, y.FB]).dot(xb, y.FB);
  ref(620, 196, 'CFF', '', 'middle');
  s.resistor(xb, y.FB, xc, y.FB).wire([xc, y.FB], [xc, y.SW]).dot(xc, y.SW);
  ref(690, y.FB + 22, 'R3', '10 Ω', 'middle');
  s.resistor(xa, y.FB, xa, y.VSNS).dot(xa, y.VSNS);
  ref(594, 300, 'R2', '10.0 kΩ');
  // VSNS- net: pin, R2, C10 (left column, under the IC), and R4 to PGND at the output
  s.wire([rx, y.VSNS], [740, y.VSNS]).resistor(740, y.VSNS, 810, y.VSNS).wire([810, y.VSNS], [830, y.VSNS]).ground(830, y.VSNS);
  ref(775, y.VSNS - 30, 'R4', '0 Ω', 'middle');
  s.dot(560, y.VSNS).wire([560, y.VSNS], [560, 560], [xv, 560], [xv, 470]);
  s.text(570, 556, 'VSNS−', { cls: 'sch-net' });

  // ---- grounds under the IC, net tie
  s.wire([400, ic.y + ic.h + 12], [400, 500]).ground(400, 500);
  s.text(620, 480, 'NT1 joins PGND and AGND', { cls: 'sch-val' });
  s.text(620, 498, 'Bars: PGND. Triangles: AGND.', { cls: 'sch-val' });
  return s;
}
