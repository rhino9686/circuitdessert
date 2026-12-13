// Drawing for the TI TPS82130 step-down module (inductor inside): Figure 8-1, "1.8-V Output Application" (SLVSCY5F, page 11), with the component values of Table 8-2.
// VIN feeds the VIN pin with C1 to ground, and EN is tied to VIN. C3 from SS/TR to ground sets the soft start. The inductor is inside, so VOUT is the output with C2. The divider R1 (VOUT to FB) and
// R2 (FB to ground) sets the voltage. PG is open drain with a pull-up R3 to VOUT and a power-good flag. The datasheet's figure names the resistors R1, R2 and R3, and the capacitors C1, C2 and C3.
import { Sheet } from './lib.mjs';

export function tps82130Application({ id, part = 'TPS82130' }) {
  const s = new Sheet(980, 400, {
    top: 36,
    id,
    title: `${part} reference circuit, 1.8 V output`,
    desc:
      `Typical application of the ${part} step-down module, redrawn from Figure 8-1 of the datasheet (1.8 V output, 3 A) with the values of its table of components. ` +
      `The input VIN (12 V in the figure; 3 to 17 V allowed) feeds the VIN pin, with a 10 microfarad capacitor C1 to ground, and the EN pin is tied to VIN. A 3.3 nanofarad capacitor C3 from the SS/TR pin to ground sets the soft-start time. ` +
      `The inductor is inside the module, so the VOUT pin is the output: it feeds VOUT (1.8 V) with a 22 microfarad output capacitor C2 to ground. ` +
      `A divider sets the output voltage: R1 (124 kilohms) from the output to the FB pin and R2 (100 kilohms) from FB to ground. PG is an open-drain output with a 100 kilohm pull-up R3 to VOUT and a power-good flag. ` +
      `The GND pin and the exposed pad go to ground.`,
  });
  const ic = { x: 360, y: 90, w: 170, h: 230 };
  const lx = ic.x - 12, rx = ic.x + ic.w + 12;
  const yVIN = 120, yEN = 170, ySS = 240, yGND = 290; // left pins
  const yVO = 120, yPG = 170, yFB = 240; // right pins
  s.ic(ic.x, ic.y, ic.w, ic.h, {
    left: [{ name: 'VIN', y: yVIN }, { name: 'EN', y: yEN }, { name: 'SS/TR', y: ySS }, { name: 'GND', y: yGND }],
    right: [{ name: 'VOUT', y: yVO }, { name: 'PG', y: yPG }, { name: 'FB', y: yFB }],
  }, { title: part, subtitle: 'inductor inside' });

  // input side: VIN, C1, EN tied to VIN, C3, ground
  const xCin = 120, xCss = 250, xEn = 300;
  s.port(60, yVIN, 'VIN', 'in').text(14, yVIN + 26, '12 V', { cls: 'sch-net', anchor: 'start' });
  s.wire([60, yVIN], [lx, yVIN]);
  s.dot(xCin, yVIN).capacitor(xCin, yVIN, xCin, yGND).label(xCin, 205, 'C1', '10 µF', 'left');
  s.dot(xEn, yVIN).wire([lx, yEN], [xEn, yEN], [xEn, yVIN]);
  s.wire([lx, ySS], [xCss, ySS]).capacitor(xCss, ySS, xCss, yGND).label(xCss, 265, 'C3', '3.3 nF', 'left');
  s.wire([xCin, yGND], [lx, yGND]).dot(xCin, yGND).dot(xCss, yGND).ground(xCin, yGND);

  // output side: VOUT rail, R3 to the PG flag, divider R1 and R2, C2
  const xR3 = 580, xR1 = 720, xCo = 830, outEnd = 900;
  s.wire([rx, yVO], [outEnd, yVO]);
  s.dot(xR3, yVO).resistor(xR3, yVO, xR3, yPG).label(xR3, 145, 'R3', '100 kΩ', 'right');
  s.wire([rx, yPG], [640, yPG]).dot(xR3, yPG);
  s.port(640, yPG, 'PG', 'out');
  s.dot(xR1, yVO).resistor(xR1, yVO, xR1, yFB).label(xR1, 180, 'R1', '124 kΩ', 'right');
  s.wire([rx, yFB], [xR1, yFB]).dot(xR1, yFB);
  s.resistor(xR1, yFB, xR1, 360).ground(xR1, 360).label(xR1, 300, 'R2', '100 kΩ', 'right');
  s.dot(xCo, yVO).capacitor(xCo, yVO, xCo, yGND).ground(xCo, yGND).label(xCo, 205, 'C2', '22 µF', 'right');
  s.port(outEnd, yVO, 'VOUT', 'out').text(outEnd + 2, yVO + 26, '1.8 V / 3 A', { cls: 'sch-net', anchor: 'start' });
  return s;
}
