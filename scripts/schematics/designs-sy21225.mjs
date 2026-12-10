// Schematic of the Silergy SY21225 15 A synchronous boost regulator, redrawn from the "Typical Schematic" on page 11
// of its datasheet (DS_SY21225 Rev. 1.0A). Designators and values follow the datasheet's BOM list. The figure draws C2 but
// the BOM does not list it, so it has no value here. The BOM has no entries for C12 or R7 (the figure has none either).
import { Sheet } from './lib.mjs';

export function sy21225Application({ id, part, v = {} }) {
  const val = {
    c1: '220 µF, 35 V', c3: '22 µF, 25 V', c4: '2.2 µF, 25 V', c8: '100 nF', c9: '1 nF', c10: '22 pF', c13: '10 pF',
    cbd: '22 µF, 25 V', cout: '22 µF, 25 V', l1: '2.2 µH', r1: '110 kΩ', r2: '10 kΩ', r3: '100 kΩ', r4: '1 MΩ',
    r5: '7.5 kΩ', r6: '30 kΩ', r8: '10 Ω', r9: '390 kΩ', ...v,
  };
  const s = new Sheet(1300, 540, {
    top: 24,
    id,
    title: `${part} typical application`,
    desc:
      `Typical schematic of the ${part} synchronous boost regulator, redrawn from the datasheet. The input VIN has C1 (${val.c1}, polarized), C2 and C3 (${val.c3}) to ground, and the inductor L1 (${val.l1}) runs from VIN to the LX pin. ` +
      `R8 (${val.r8}) runs from VIN to the SVIN pin, which has C4 (${val.c4}) to ground. R3 (${val.r3}) pulls the PG pin up to VIN. A jumper, Jump-EN, joins VIN to the EN pin, which has R4 (${val.r4}) to ground. ` +
      `C8 (${val.c8}) connects LX to the BS pin. The BD pin has C5 and C11 (${val.cbd}) to ground. The OUT pin is the output VOUT, with C6 and C7 (${val.cout}) to ground and the feedback divider R1 (${val.r1}) from OUT to FB and R2 (${val.r2}) from FB to ground. ` +
      `COMP has C10 (${val.c10}) to ground and R6 (${val.r6}) in series with C9 (${val.c9}) to ground, FS has R9 (${val.r9}) to ground, and ILIM has R5 (${val.r5}) in parallel with C13 (${val.c13}) to ground. SGND and PGND go to ground.`,
  });

  const ic = { x: 560, y: 120, w: 200, h: 360 };
  const lx = ic.x - 12, rx = ic.x + ic.w + 12, by = ic.y + ic.h + 12;
  const ySVIN = 160, yEN = 235, yPG = 300, yCOMP = 345, yFS = 390, yILIM = 435; // left pins
  const yLX = 160, yBS = 215, yBD = 290, yOUT = 360, yFB = 420; // right pins
  const xSGND = 640, xPGND = 700;
  const rail = 90;

  s.ic(ic.x, ic.y, ic.w, ic.h, {
    left: [{ name: 'SVIN', y: ySVIN }, { name: 'EN', y: yEN }, { name: 'PG', y: yPG }, { name: 'COMP', y: yCOMP }, { name: 'FS', y: yFS }, { name: 'ILIM', y: yILIM }],
    right: [{ name: 'LX', y: yLX }, { name: 'BS', y: yBS }, { name: 'BD', y: yBD }, { name: 'OUT', y: yOUT }, { name: 'FB', y: yFB }],
    bottom: [{ name: 'SGND', x: xSGND }, { name: 'PGND', x: xPGND }],
  }, { title: part });

  // ---- input rail: VIN, C1 to C3, then L1 to LX
  s.port(40, rail, 'VIN', 'in');
  s.wire([40, rail], [610, rail]);
  s.dot(100, rail).capacitor(100, rail, 100, 165, { polarized: true }).ground(100, 165).label(100, 128, 'C1', val.c1, 'right');
  s.dot(200, rail).capacitor(200, rail, 200, 165).ground(200, 165).label(200, 128, 'C2', '', 'right');
  s.dot(260, rail).capacitor(260, rail, 260, 165).ground(260, 165).label(260, 128, 'C3', val.c3, 'right');
  s.inductor(610, rail, 700, rail).label(655, rail, 'L1', val.l1, 'above');
  s.wire([700, rail], [800, rail], [800, yLX]).dot(800, yLX).wire([800, yLX], [rx, yLX]);
  s.capacitor(800, yLX, 800, yBS).label(800, 188, 'C8', val.c8, 'right').wire([800, yBS], [rx, yBS]);

  // ---- SVIN: R8 from VIN, C4 to ground
  s.dot(500, rail).resistor(500, rail, 500, 135).label(500, 112, 'R8', val.r8, 'left');
  s.wire([500, 135], [500, ySVIN], [lx, ySVIN]).dot(500, ySVIN);
  s.capacitor(500, ySVIN, 500, 195).ground(500, 195).label(500, 178, 'C4', val.c4, 'left');

  // ---- PG pull-up R3 from VIN
  s.dot(420, rail).resistor(420, rail, 420, 180).label(420, 150, 'R3', val.r3, 'right');
  s.wire([420, 180], [420, yPG], [lx, yPG]);

  // ---- EN: jumper Jump-EN from VIN, R4 to ground
  const kx = 360;
  s.dot(kx, rail).wire([kx, rail], [kx, rail + 48]);
  s.add(`<circle class="sch-w" cx="${kx}" cy="${rail + 51}" r="3"/>`).add(`<circle class="sch-w" cx="${kx}" cy="${rail + 89}" r="3"/>`);
  s.wire([kx, rail + 86], [kx + 14, rail + 58]).wire([kx, rail + 92], [kx, yEN]);
  s.text(kx - 10, rail + 80, 'Jump-EN', { cls: 'sch-net', anchor: 'end' });
  s.dot(kx, yEN).wire([kx, yEN], [lx, yEN]);
  s.resistor(kx, yEN, kx, 275).ground(kx, 275).label(kx, 255, 'R4', val.r4, 'left');

  // ---- COMP network: C10 to ground, R6 in series with C9 to ground
  s.wire([lx, yCOMP], [80, yCOMP]).dot(150, yCOMP);
  s.resistor(150, yCOMP, 150, 395).label(150, 370, 'R6', val.r6, 'right');
  s.capacitor(150, 395, 150, 440).ground(150, 440).label(150, 418, 'C9', val.c9, 'right');
  s.capacitor(80, yCOMP, 80, 400).ground(80, 400).label(80, 372, 'C10', val.c10, 'left');

  // ---- FS: R9 to ground
  s.wire([lx, yFS], [250, yFS]).resistor(250, yFS, 250, 470).ground(250, 470).label(250, 430, 'R9', val.r9, 'right');

  // ---- ILIM: R5 in parallel with C13 to ground
  s.wire([lx, yILIM], [430, yILIM]).dot(430, yILIM).resistor(430, yILIM, 430, 490).label(430, 462, 'R5', val.r5, 'right');
  s.wire([430, yILIM], [360, yILIM]).capacitor(360, yILIM, 360, 490).label(360, 462, 'C13', val.c13, 'left');
  s.wire([360, 490], [430, 490]).dot(430, 490).ground(430, 490);

  // ---- BD: C5 and C11 to ground
  s.wire([rx, yBD], [830, yBD]).dot(830, yBD).capacitor(830, yBD, 830, 335).ground(830, 335).label(830, 312, 'C5', val.cbd, 'left');
  s.wire([830, yBD], [900, yBD]).capacitor(900, yBD, 900, 335).ground(900, 335).label(900, 312, 'C11', val.cbd, 'right');

  // ---- OUT: VOUT, C6 and C7, feedback divider
  s.wire([rx, yOUT], [1240, yOUT]).port(1240, yOUT, 'VOUT', 'out');
  s.dot(960, yOUT).resistor(960, yOUT, 960, yFB).label(960, 390, 'R1', val.r1, 'left');
  s.dot(960, yFB).wire([rx, yFB], [960, yFB]);
  s.resistor(960, yFB, 960, 485).ground(960, 485).label(960, 452, 'R2', val.r2, 'left');
  s.dot(1030, yOUT).capacitor(1030, yOUT, 1030, 435).ground(1030, 435).label(1030, 398, 'C6', val.cout, 'right');
  s.dot(1140, yOUT).capacitor(1140, yOUT, 1140, 435).ground(1140, 435).label(1140, 398, 'C7', val.cout, 'right');

  // ---- grounds
  s.wire([xSGND, by], [xSGND, 515], [xPGND, 515], [xPGND, by]).ground(670, 515);
  return s;
}
