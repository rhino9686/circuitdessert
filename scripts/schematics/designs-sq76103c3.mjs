// Silergy SQ76103C3 module: the datasheet's "Application Schematic (VOUT = 3.3V)" (Rev. 1.0D, page 15) with its bill of materials.
// CEL and CIN on VIN, EN tied to VIN, CSS on SS, RPG to PG, RH and RL divider with CFF across RH, COUT1 and COUT2.
import { Sheet } from './lib.mjs';

export function sq76103c3Application({ id, part = 'SQ76103C3' }) {
  const s = new Sheet(1100, 420, {
    top: 36,
    id,
    title: `${part} application circuit, 12 V to 3.3 V`,
    desc:
      `Application schematic of the ${part} step-down module, redrawn from page 15 of the datasheet. VIN 12 V feeds the VIN pin, with a 68 microfarad electrolytic CEL and a 10 microfarad ceramic CIN to ground; EN is tied to VIN. ` +
      `A 3.3 nanofarad capacitor CSS from SS to ground sets the soft start. The inductor is inside the module, so VOUT is the 3.3 V output, with 22 microfarad capacitors COUT1 and COUT2 to ground. ` +
      `RH (100 kilohms, with 68 picofarads CFF across it) goes from the output to FB and RL (32 kilohms) from FB to ground. PG is open drain with a 100 kilohm pull-up RPG to the output. GND and the exposed pad go to ground.`,
  });
  const ic = { x: 420, y: 90, w: 170, h: 230 };
  const lx = ic.x - 12, rx = ic.x + ic.w + 12;
  const yVIN = 120, yEN = 170, ySS = 240, yGND = 290;
  const yVO = 120, yPG = 170, yFB = 260;
  s.ic(ic.x, ic.y, ic.w, ic.h, {
    left: [{ name: 'VIN', y: yVIN }, { name: 'EN', y: yEN }, { name: 'SS', y: ySS }, { name: 'GND', y: yGND }],
    right: [{ name: 'VOUT', y: yVO }, { name: 'PG', y: yPG }, { name: 'FB', y: yFB }],
  }, { title: part, subtitle: 'inductor inside' });

  const xCel = 120, xCin = 220, xCss = 310, xEn = 370;
  s.port(60, yVIN, 'VIN', 'in').text(14, yVIN + 26, '12 V', { cls: 'sch-net', anchor: 'start' });
  s.wire([60, yVIN], [lx, yVIN]);
  s.dot(xCel, yVIN).capacitor(xCel, yVIN, xCel, yGND).label(xCel, 205, 'CEL', '68 µF', 'left');
  s.dot(xCin, yVIN).capacitor(xCin, yVIN, xCin, yGND).label(xCin, 205, 'CIN', '10 µF', 'left');
  s.dot(xEn, yVIN).wire([lx, yEN], [xEn, yEN], [xEn, yVIN]);
  s.wire([lx, ySS], [xCss, ySS]).capacitor(xCss, ySS, xCss, yGND).dot(xCss, yGND).label(xCss, 265, 'CSS', '3.3 nF', 'left');
  s.wire([xCel, yGND], [lx, yGND]).dot(xCin, yGND).ground(xCel, yGND);

  const xR = 640, xRH = 750, xCff = 815, xC1 = 920, xC2 = 990, outEnd = 1040;
  s.wire([rx, yVO], [outEnd, yVO]);
  s.dot(xR, yVO).resistor(xR, yVO, xR, yPG).label(xR, 145, 'RPG', '100 kΩ', 'right');
  s.wire([rx, yPG], [690, yPG]).dot(xR, yPG);
  s.port(690, yPG, 'PG', 'out');
  s.dot(xRH, yVO).resistor(xRH, yVO, xRH, yFB).label(xRH, 190, 'RH', '100 kΩ', 'left');
  s.dot(xCff, yVO).capacitor(xCff, yVO, xCff, yFB).label(xCff, 195, 'CFF', '68 pF', 'right');
  s.wire([rx, yFB], [xCff, yFB]).dot(xRH, yFB);
  s.resistor(xRH, yFB, xRH, 360).ground(xRH, 360).label(xRH, 310, 'RL', '32 kΩ', 'right');
  s.dot(xC1, yVO).capacitor(xC1, yVO, xC1, yGND).ground(xC1, yGND).label(xC1, 205, 'COUT1', '22 µF', 'left');
  s.dot(xC2, yVO).capacitor(xC2, yVO, xC2, yGND).ground(xC2, yGND).label(xC2, 205, 'COUT2', '22 µF', 'right');
  s.port(outEnd, yVO, 'VOUT', 'out').text(outEnd + 2, yVO + 26, '3.3 V', { cls: 'sch-net', anchor: 'start' });
  return s;
}
