// SA21340PFCP, Figure 1 ("Schematic Diagram", DS_SA21340PFCP Rev1.0): 3.3 V LDO with a programmable reset. VIN has CIN; EN is driven by a separate signal;
// a capacitor CTO from TO to ground sets the reset timeout; the open-drain /RESET pin has a pull-up R/RESET to VOUT; OUT has COUT; GND is grounded.
// The figure prints no values. The 10 µF and 4.7 µF are the capacitors the pin table recommends; R/RESET and CTO are left without values.
import { Sheet } from './lib.mjs';

export function ldoResetTimeout({ id, part = 'SA21340PFCP', cin = '10 µF', cout = '4.7 µF' }) {
  const s = new Sheet(800, 400, {
    top: 50,
    id,
    title: `${part} typical application circuit`,
    desc:
      `Typical application of the ${part} 3.3 V LDO with programmable reset, redrawn from Figure 1 of the datasheet. The input VIN feeds the IN pin with an input capacitor CIN (${cin}) to ground. ` +
      `The enable pin EN is driven by a separate signal. A timeout capacitor CTO goes from the TO pin to ground and sets the reset delay. ` +
      `The OUT pin is the output VOUT with an output capacitor COUT (${cout}) to ground. The open-drain /RESET pin has a pull-up resistor R/RESET to VOUT; the figure draws no separate /RESET terminal. The GND pin goes to ground. ` +
      `The figure gives no values; the capacitor values are the ones the pin table recommends, and R/RESET and CTO have none.`,
  });
  const ic = { x: 300, y: 100, w: 190, h: 210 };
  const lx = ic.x - 12, rx = ic.x + ic.w + 12;
  const yIN = 140, yEN = 210, yTO = 280, yRST = 140, yOUT = 210, gx = 395;
  s.ic(ic.x, ic.y, ic.w, ic.h, {
    left: [{ name: 'IN', y: yIN }, { name: 'EN', y: yEN }, { name: 'TO', y: yTO }],
    right: [{ name: '/RESET', y: yRST }, { name: 'OUT', y: yOUT }],
    bottom: [{ name: 'GND', x: gx }],
  }, { title: part });
  const cinX = 150;
  s.port(60, yIN, 'VIN', 'in').wire([60, yIN], [lx, yIN]);
  s.dot(cinX, yIN).capacitor(cinX, yIN, cinX, 185).ground(cinX, 185).label(cinX, 160, 'CIN', cin, 'left');
  s.port(60, yEN, 'EN', 'in').wire([60, yEN], [lx, yEN]);
  s.wire([lx, yTO], [210, yTO]).dot(210, yTO).capacitor(210, yTO, 210, 345).ground(210, 345).label(210, 315, 'CTO', '', 'right');
  const rX = 570, coutX = 650, portX = 720;
  s.wire([rx, yOUT], [portX, yOUT]).port(portX, yOUT, 'VOUT', 'out');
  s.dot(rX, yRST).resistor(rX, yRST, rX, yOUT).label(rX, 175, 'R/RESET', '', 'right').dot(rX, yOUT);
  s.dot(coutX, yOUT).capacitor(coutX, yOUT, coutX, 340).ground(coutX, 340).label(coutX, 295, 'COUT', cout, 'right');
  s.wire([gx, ic.y + ic.h + 12], [gx, 350]).ground(gx, 350);
  return s;
}
