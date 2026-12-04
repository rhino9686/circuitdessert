// SY2A27352I, Figure 1 ("Schematic Diagram", AN_SY2A27352I Rev0.9B): fixed 3.3 V LDO with a programmable reset. Same circuit as the SY2A27352's application schematic
// (designs-sy2a27352.mjs) without the feedback divider: C1 on VIN, switch K1 from VIN to EN with R5 pulling EN to ground, C3 from TO to ground, R3 pulling /RESET up to VOUT, C2 on OUT.
// The values are Figure 1's (10 µF, 1 MΩ, 100 nF, 10 kΩ, 4.7 µF); the figure gives no voltage ratings.
import { Sheet } from './lib.mjs';

export function ldoFixedWithReset({ id, part = 'SY2A27352I', v = {} }) {
  const val = { vin: '4–36 V', vout: '3.3 V', c1: '10 µF', c2: '4.7 µF', c3: '100 nF', r3: '10 kΩ', r5: '1 MΩ', ...v };
  const s = new Sheet(800, 450, {
    top: 50,
    id,
    title: `${part} typical application circuit`,
    desc:
      `Typical application of the ${part} 3.3 V LDO with programmable reset, redrawn from Figure 1 of the datasheet. ` +
      `The input VIN (${val.vin}) has a ${val.c1} capacitor C1 to ground and feeds the IN pin. ` +
      `A switch K1 connects VIN to the EN pin, and a ${val.r5} resistor R5 pulls EN to ground when the switch is open. ` +
      `A ${val.c3} capacitor C3 from the TO pin to ground sets the reset timeout. ` +
      `The OUT pin is the output VOUT (${val.vout}), which has a ${val.c2} capacitor C2 to ground. ` +
      `The open-drain /RESET pin has a ${val.r3} pull-up resistor R3 to VOUT and is also brought out as the /RESET signal. The GND pin goes to ground. ` +
      `The two no-connect pins are not drawn.`,
  });

  const ic = { x: 320, y: 150, w: 170, h: 200 };
  const lx = ic.x - 12;
  const rx = ic.x + ic.w + 12;
  const rail = 100;
  const yIN = 180, yEN = 240, yTO = 300;
  const yRST = 180, yOUT = 240;
  const gx = 405;
  const gy = ic.y + ic.h + 40;

  s.ic(ic.x, ic.y, ic.w, ic.h, {
    left: [{ name: 'IN', y: yIN }, { name: 'EN', y: yEN }, { name: 'TO', y: yTO }],
    right: [{ name: '/RESET', y: yRST }, { name: 'OUT', y: yOUT }],
    bottom: [{ name: 'GND', x: gx }],
  }, { title: part });

  // input: VIN flag, C1, and the tap that feeds IN
  const c1x = 100, kx = 190, tapX = 250;
  s.port(54, rail, 'VIN', 'in').text(10, rail - 14, val.vin, { cls: 'sch-net', anchor: 'start' });
  s.wire([54, rail], [tapX, rail]);
  s.dot(c1x, rail).capacitor(c1x, rail, c1x, 200).ground(c1x, 200).label(c1x, 150, 'C1', val.c1, 'left');
  s.dot(tapX, rail).wire([tapX, rail], [tapX, yIN], [lx, yIN]);

  // enable: switch K1 from VIN to EN, R5 from EN to ground
  s.dot(kx, rail).wire([kx, rail], [kx, 148]);
  s.add(`<circle class="sch-w" cx="${kx}" cy="151" r="3"/>`).add(`<circle class="sch-w" cx="${kx}" cy="189" r="3"/>`);
  s.wire([kx, 186], [kx + 14, 158]).wire([kx, 192], [kx, yEN]).wire([kx, yEN], [lx, yEN]);
  s.dot(kx, yEN).resistor(kx, yEN, kx, 340).ground(kx, 340);
  s.label(kx, 212, 'K1', 'ON / OFF', 'right');
  s.label(kx, 295, 'R5', val.r5, 'right');

  // reset timeout: C3 from TO to ground
  const c3x = 270;
  s.wire([lx, yTO], [c3x, yTO]).dot(c3x, yTO).capacitor(c3x, yTO, c3x, 410).ground(c3x, 410).label(c3x, 370, 'C3', val.c3, 'left');

  // output: OUT node with R3 and C2 hanging off it, and the VOUT flag
  const r3x = 600, c2x = 690, portX = 730;
  s.wire([rx, yOUT], [portX, yOUT]);
  s.dot(r3x, yOUT).dot(c2x, yOUT);
  s.port(portX, yOUT, 'VOUT', 'out').text(portX + 56, yOUT - 14, val.vout, { cls: 'sch-net', anchor: 'end' });
  s.capacitor(c2x, yOUT, c2x, 400).ground(c2x, 400).label(c2x, 310, 'C2', val.c2, 'right');

  // /RESET: open drain, R3 pulls it up to VOUT, and the signal leaves on the right
  s.wire([rx, yRST], [portX, yRST]).dot(r3x, yRST).resistor(r3x, yRST, r3x, yOUT).label(r3x, 215, 'R3', val.r3, 'left');
  s.port(portX, yRST, '/RESET', 'out').text(portX + 56, yRST - 14, 'open drain', { cls: 'sch-net', anchor: 'end' });

  s.wire([gx, ic.y + ic.h + 12], [gx, gy]).ground(gx, gy);
  return s;
}
