// Drawing for the Texas Instruments LMR51603-Q1 65 V, 300 mA synchronous buck converter: Figure 8-1, "Application Circuit" (datasheet SLUSFS7, September 2024,
// page 15), the 24 V to 5 V design example. The figure draws the pins as boxes with names and no numbers, VIN, EN and GND down the left side and CB, SW and FB
// down the right, and the drawing keeps that order. Values are the figure's (CIN 2.2 µF, CBOOT 0.1 µF, L 82 µH, RFBT 118 kΩ, RFBB 22.1 kΩ, COUT 15 µF); the
// figure gives no reference designators for the inductor (it prints "Lout"), so L1 is ours.
import { Sheet } from './lib.mjs';

export function buck5VLmr51603({ id, part = 'LMR51603-Q1' }) {
  const GY = 262; // ground row
  const s = new Sheet(800, 292, {
    id,
    title: `${part} 24 V to 5 V application circuit`,
    desc:
      `Figure 8-1 of the ${part} datasheet redrawn: a 5 V, 300 mA step-down converter for a 24 V input. ` +
      `VIN feeds the VIN pin with a 2.2 µF input capacitor CIN to ground, and the same node is wired to the EN pin, so the converter starts by itself. ` +
      `GND is grounded. CBOOT (0.1 µF) connects the CB pin to the SW pin. SW drives the 82 µH inductor L1 to the 5 V output. ` +
      `RFBT (118 kΩ) from the output and RFBB (22.1 kΩ) to ground form the feedback divider to the FB pin. COUT (15 µF) is the output capacitor.`,
  });
  const ic = { x: 300, y: 56, w: 140, h: 174 };
  const L = ic.x - 12; // left pin stubs end here (288)
  const R = ic.x + ic.w + 12; // right pin stubs end here (452)
  const pin = { vin: 90, en: 140, gnd: 190, cb: 90, sw: 140, fb: 190 };
  s.ic(ic.x, ic.y, ic.w, ic.h, {
    left: [{ name: 'VIN', y: pin.vin }, { name: 'EN', y: pin.en }, { name: 'GND', y: pin.gnd }],
    right: [{ name: 'CB', y: pin.cb }, { name: 'SW', y: pin.sw }, { name: 'FB', y: pin.fb }],
  });
  s.text(ic.x + ic.w / 2, ic.y + ic.h - 14, part, { cls: 'sch-ictitle', anchor: 'middle' });

  // input: VIN rail with CIN, EN tied to VIN
  s.port(54, pin.vin, 'VIN', 'in').text(10, pin.vin + 26, '24 V', { cls: 'sch-net', anchor: 'start' });
  s.wire([54, pin.vin], [L, pin.vin]);
  s.dot(120, pin.vin).capacitor(120, pin.vin, 120, GY).ground(120, GY).label(120, 175, 'CIN', '2.2 µF', 'left');
  s.dot(250, pin.vin).wire([250, pin.vin], [250, pin.en], [L, pin.en]);

  // GND pin to ground
  s.ground(L, pin.gnd);

  // bootstrap: CB to the SW node through CBOOT
  const xs = 520; // SW node
  s.wire([R, pin.cb], [xs, pin.cb]).capacitor(xs, pin.cb, xs, pin.sw).label(xs, 115, 'CBOOT', '0.1 µF', 'left');

  // SW node, inductor and output
  s.wire([R, pin.sw], [xs, pin.sw]).dot(xs, pin.sw);
  s.inductor(xs, pin.sw, 640, pin.sw).label(580, pin.sw, 'L1', '82 µH', 'above');
  const xo = 700; // output capacitor
  const outEnd = 740;
  s.wire([640, pin.sw], [outEnd, pin.sw]);
  s.port(outEnd, pin.sw, 'VOUT', 'out').text(outEnd + 46, pin.sw + 26, '5 V', { cls: 'sch-net', anchor: 'end' });

  // feedback divider: RFBT from the output, RFBB to ground, FB wired to the middle
  const xf = 660;
  s.dot(xf, pin.sw).resistor(xf, pin.sw, xf, pin.fb).label(xf, 165, 'RFBT', '118 kΩ', 'left');
  s.wire([R, pin.fb], [xf, pin.fb]).dot(xf, pin.fb);
  s.resistor(xf, pin.fb, xf, GY).ground(xf, GY).label(xf, 228, 'RFBB', '22.1 kΩ', 'left');

  // output capacitor
  s.dot(xo, pin.sw).capacitor(xo, pin.sw, xo, GY).ground(xo, GY).label(xo, 205, 'COUT', '15 µF');
  return s;
}
