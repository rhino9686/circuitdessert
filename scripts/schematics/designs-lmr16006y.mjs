// Drawing for the Texas Instruments LMR16006Y-Q1 40 V, 0.6 A buck regulator: Figure 7, "Application Circuit, 5 V Output" (datasheet SNVSAC1, June 2015, page 10).
// Values are the figure's: CIN 2.2 µF, a 100 kΩ resistor from VIN to SHDN, CBOOT 100 nF, L1 6.8 µH, R1 54.9 kΩ, R2 10 kΩ, COUT 10 µF; the figure labels the inductor L1,
// the diode D1 and gives no part number or rating for the diode. The figure draws the pins CB, SW and FB on the right; VIN, SHDN and GND on the left.
import { Sheet } from './lib.mjs';

export function buck5VLmr16006y({ id, part = 'LMR16006Y-Q1' }) {
  const GY = 270;
  const s = new Sheet(800, 300, {
    id,
    title: `${part} 5 V output application circuit`,
    desc:
      `Figure 7 of the ${part} datasheet redrawn: a 5 V, 0.6 A step-down converter for a 9 V to 16 V input. ` +
      `VIN feeds the VIN pin with a 2.2 microfarad input capacitor CIN to ground, and a 100 kilohm resistor joins the VIN node to the SHDN pin. GND is grounded. ` +
      `CBOOT (100 nanofarad) connects the CB pin to the SW pin. SW drives the 6.8 microhenry inductor L1 to the 5 V output, and the Schottky diode D1 runs from ground to the SW node. ` +
      `R1 (54.9 kilohm) from the output and R2 (10 kilohm) to ground form the feedback divider to the FB pin. COUT (10 microfarad) is the output capacitor.`,
  });
  const ic = { x: 300, y: 56, w: 140, h: 174 };
  const L = ic.x - 12, R = ic.x + ic.w + 12;
  const pin = { vin: 90, shdn: 140, gnd: 190, cb: 90, sw: 140, fb: 190 };
  s.ic(ic.x, ic.y, ic.w, ic.h, {
    left: [{ name: 'VIN', y: pin.vin }, { name: 'SHDN', y: pin.shdn }, { name: 'GND', y: pin.gnd }],
    right: [{ name: 'CB', y: pin.cb }, { name: 'SW', y: pin.sw }, { name: 'FB', y: pin.fb }],
  });
  s.text(ic.x + ic.w / 2, ic.y + ic.h - 14, part, { cls: 'sch-ictitle', anchor: 'middle' });

  // input: VIN rail, CIN, and the 100 kΩ resistor from VIN to SHDN
  s.port(54, pin.vin, 'VIN', 'in').text(10, pin.vin + 26, '9 V to 16 V', { cls: 'sch-net', anchor: 'start' });
  s.wire([54, pin.vin], [L, pin.vin]);
  s.dot(120, pin.vin).capacitor(120, pin.vin, 120, GY).ground(120, GY).label(120, 175, 'CIN', '2.2 µF', 'left');
  s.dot(230, pin.vin).resistor(230, pin.vin, 230, pin.shdn).label(230, 115, 'R3', '100 kΩ', 'left');
  s.wire([230, pin.shdn], [L, pin.shdn]);
  s.ground(L, pin.gnd);

  // bootstrap and SW node
  const xs = 520;
  s.wire([R, pin.cb], [xs, pin.cb]).capacitor(xs, pin.cb, xs, pin.sw).label(xs, 115, 'CBOOT', '100 nF', 'left');
  s.wire([R, pin.sw], [xs, pin.sw]).dot(xs, pin.sw);
  s.diode(xs, GY, xs, pin.sw).ground(xs, GY).label(xs, 205, 'D1', '', 'left');
  s.inductor(xs, pin.sw, 640, pin.sw).label(580, pin.sw, 'L1', '6.8 µH', 'above');
  const xo = 710, outEnd = 740;
  s.wire([640, pin.sw], [outEnd, pin.sw]);
  s.port(outEnd, pin.sw, 'VOUT', 'out').text(outEnd + 46, pin.sw + 26, '5 V', { cls: 'sch-net', anchor: 'end' });

  // feedback divider
  const xf = 660;
  s.dot(xf, pin.sw).resistor(xf, pin.sw, xf, pin.fb).label(xf, 165, 'R1', '54.9 kΩ', 'left');
  s.hwire(pin.fb, R, xf, [xs]).dot(xf, pin.fb);
  s.resistor(xf, pin.fb, xf, GY).ground(xf, GY).label(xf, 232, 'R2', '10 kΩ', 'left');
  s.dot(xo - 0, pin.sw).capacitor(xo, pin.sw, xo, GY).ground(xo, GY).label(xo, 205, 'COUT', '10 µF');
  return s;
}
