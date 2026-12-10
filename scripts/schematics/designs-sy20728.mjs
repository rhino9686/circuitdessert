// Application schematic of the Silergy SY20728 3 A LDO (VOUT = 5 V), redrawn from page 11 of its datasheet (DS_SY20728 Rev1.0A).
// The datasheet's Figure 1 (page 1) is the same circuit without values. Designators follow page 11's drawing and BOM:
// R3 is the top feedback resistor and R2 the bottom one, and R1 is the pull-down on EN, which is wired to IN.
import { Sheet } from './lib.mjs';

export function sy20728Application({ id, part, v = {} }) {
  const val = { c3: '10 µF, 50 V', c4: '10 µF, 16 V', r1: '1 MΩ', r2: '33 kΩ', r3: '100 kΩ', ...v };
  const s = new Sheet(800, 370, {
    top: 70,
    id,
    title: `${part} typical application circuit`,
    desc:
      `Application schematic of the ${part} 3 A adjustable LDO for a 5 V output, redrawn from the datasheet. The input VIN feeds the IN pin with an input capacitor C3 (${val.c3}) to ground. ` +
      `The EN pin is wired to the input, and a resistor R1 (${val.r1}) runs from the EN node to ground. The OUT pin is the output VOUT with an output capacitor C4 (${val.c4}) to ground. ` +
      `The feedback divider is R3 (${val.r3}) from VOUT to the FB pin and R2 (${val.r2}) from FB to ground. The GND pin goes to ground.`,
  });
  const ic = { x: 280, y: 100, w: 150, h: 150 };
  const lx = ic.x - 12, rx = ic.x + ic.w + 12;
  const yIN = 140, yEN = 210, yFB = 210;
  const gx = 360, gndY = ic.y + ic.h + 50;

  s.ic(ic.x, ic.y, ic.w, ic.h, {
    left: [{ name: 'IN', y: yIN }, { name: 'EN', y: yEN }],
    right: [{ name: 'OUT', y: yIN }, { name: 'FB', y: yFB }],
    bottom: [{ name: 'GND', x: gx }],
  }, { title: part });

  // input rail, C3, and EN tied to IN with R1 to ground
  s.port(60, yIN, 'VIN', 'in');
  s.wire([60, yIN], [lx, yIN]);
  s.dot(130, yIN).capacitor(130, yIN, 130, gndY).ground(130, gndY).label(130, gndY - 40, 'C3', val.c3, 'left');
  s.dot(215, yIN).wire([215, yIN], [215, yEN], [lx, yEN]).dot(215, yEN);
  s.resistor(215, yEN, 215, gndY).ground(215, gndY).label(215, (yEN + gndY) / 2, 'R1', val.r1, 'right');

  // output rail, feedback divider and C4
  const rX = 520, coutX = 640, portX = 720;
  s.wire([rx, yIN], [portX, yIN]);
  s.port(portX, yIN, 'VOUT', 'out');
  s.dot(rX, yIN).dot(coutX, yIN);
  s.resistor(rX, yIN, rX, yFB).label(rX, (yIN + yFB) / 2, 'R3', val.r3, 'right');
  s.dot(rX, yFB).wire([rx, yFB], [rX, yFB]);
  s.resistor(rX, yFB, rX, gndY).ground(rX, gndY).label(rX, (yFB + gndY) / 2, 'R2', val.r2, 'right');
  s.capacitor(coutX, yIN, coutX, gndY).ground(coutX, gndY).label(coutX, gndY - 40, 'C4', val.c4, 'right');

  // ground pin
  s.wire([gx, ic.y + ic.h + 12], [gx, gndY + 20]).ground(gx, gndY + 20);
  return s;
}
