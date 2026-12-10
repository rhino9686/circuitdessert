// Drawing for the TI LMZ21701 step-down module (inductor inside): Figure 14, "Typical Applications Circuit" (SNVS853E, page 13), with the 3.3 V values of Figure 18.
// VIN feeds the VIN pin with CIN to ground, and EN is tied to VIN. CSS from SS to ground sets the soft start. VOUT feeds the output with COUT; the VOS pin is tied to the output, and the divider
// RFBT (VOUT to FB) and RFBB (FB to ground) sets the voltage. PG is open drain with a pull-up RPG to VOUT. The other four output voltages of Figures 15 to 19 change only the two divider resistors.
import { Sheet } from './lib.mjs';

export function lmz21701Application({ id, part = 'LMZ21701' }) {
  const s = new Sheet(900, 400, {
    top: 36,
    id,
    title: `${part} reference circuit, 3.3 V output`,
    desc:
      `Typical application of the ${part} step-down module, redrawn from Figure 14 of the datasheet with the 3.3 V values of Figure 18. ` +
      `The input VIN (3 to 17 V) feeds the VIN pin, with a 22 microfarad capacitor CIN to ground, and the EN pin is tied to VIN. A 3300 picofarad capacitor CSS from the SS pin to ground sets the soft-start time. ` +
      `The 2.2 microhenry inductor is inside the module, so the VOUT pin is the output: it feeds VOUT (3.3 V) with a 22 microfarad output capacitor COUT to ground. The VOS pin is wired to the output. ` +
      `A divider sets the output voltage: RFBT (1.21 megohms) from the output to the FB pin and RFBB (383 kilohms) from FB to ground. PG is an open-drain output with a 10 kilohm pull-up RPG to VOUT and a flag terminal. ` +
      `The GND pin and the two exposed pads go to ground.`,
  });
  const ic = { x: 360, y: 90, w: 170, h: 230 };
  const lx = ic.x - 12, rx = ic.x + ic.w + 12;
  const yVIN = 120, yEN = 170, ySS = 240, yGND = 290; // left pins
  const yVO = 120, yPG = 170, yVOS = 240, yFB = 290; // right pins
  s.ic(ic.x, ic.y, ic.w, ic.h, {
    left: [{ name: 'VIN', y: yVIN }, { name: 'EN', y: yEN }, { name: 'SS', y: ySS }, { name: 'GND', y: yGND }],
    right: [{ name: 'VOUT', y: yVO }, { name: 'PG', y: yPG }, { name: 'VOS', y: yVOS }, { name: 'FB', y: yFB }],
  }, { title: part, subtitle: '2.2 µH inside' });

  // input side: VIN, CIN, EN tied to VIN, CSS, ground
  const xCin = 120, xCss = 250, xEn = 300;
  s.port(60, yVIN, 'VIN', 'in').text(14, yVIN + 26, '3–17 V', { cls: 'sch-net', anchor: 'start' });
  s.wire([60, yVIN], [lx, yVIN]);
  s.dot(xCin, yVIN).capacitor(xCin, yVIN, xCin, yGND).label(xCin, 205, 'CIN', '22 µF', 'left');
  s.dot(xEn, yVIN).wire([lx, yEN], [xEn, yEN], [xEn, yVIN]);
  s.wire([lx, ySS], [xCss, ySS]).capacitor(xCss, ySS, xCss, yGND).label(xCss, 265, 'CSS', '3300 pF', 'left');
  s.wire([xCin, yGND], [lx, yGND]).dot(xCin, yGND).dot(xCss, yGND).ground(xCin, yGND);

  // output side: VOUT rail, RPG to the PG flag, VOS tied to the output, divider, COUT
  const xRpg = 580, xFb = 600, xVos = 720, xCo = 770, outEnd = 820;
  s.wire([rx, yVO], [outEnd, yVO]);
  s.dot(xRpg, yVO).resistor(xRpg, yVO, xRpg, yPG).label(xRpg, 145, 'RPG', '10 kΩ', 'right');
  s.wire([rx, yPG], [630, yPG]).dot(xRpg, yPG);
  s.port(630, yPG, 'PG', 'out');
  s.dot(xVos, yVO).wire([xVos, yVO], [xVos, yFB]).wire([rx, yVOS], [xVos, yVOS]).dot(xVos, yVOS);
  s.wire([rx, yFB], [xFb, yFB]).dot(xFb, yFB);
  s.resistor(xFb, yFB, xVos, yFB).label(660, yFB, 'RFBT', '1.21 MΩ', 'above');
  s.resistor(xFb, yFB, xFb, 360).ground(xFb, 360).label(xFb, 325, 'RFBB', '383 kΩ', 'right');
  s.dot(xCo, yVO).capacitor(xCo, yVO, xCo, yGND).ground(xCo, yGND).label(xCo, 205, 'COUT', '22 µF', 'right');
  s.port(outEnd, yVO, 'VOUT', 'out').text(outEnd + 2, yVO + 26, '3.3 V', { cls: 'sch-net', anchor: 'start' });
  return s;
}
