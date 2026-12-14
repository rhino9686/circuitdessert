// Drawing for the TI TPS22925 load switch: Figure 33 ("Typical Application Schematic") of the datasheet (SLVS840D), with the
// values of the design example (Table 2: VIN 3.6 V, CL 1 µF). The figure and the example give no CIN; 10 µF is ours, from the 10-to-1 CIN to CL
// ratio of section 9.1.3 (section 9.1.2 says 1 µF is usually enough, and the recommended operating conditions give 1 µF minimum).
// The figure shows an SMPS feeding VIN, an on/off control on ON and CL with a load RL on VOUT.
import { Sheet } from './lib.mjs';

export function tps22925Application({ id, part = 'TPS22925C' }) {
  const GY = 230; // every ground terminal sits on this row
  const s = new Sheet(660, 270, {
    top: 50,
    id,
    title: `${part} typical application circuit`,
    desc:
      `Typical application of the ${part} load switch, redrawn from Figure 33 of the datasheet. ` +
      `A 3.6 V supply (an SMPS in the figure) feeds the two VIN balls, with a 10 µF ceramic input capacitor CIN to ground (our value: ten times CL, as section 9.1.3 recommends; the figure gives none). ` +
      `The ON pin is driven high to turn the switch on and low to turn it off; it must not float. ` +
      `The two VOUT balls feed the load RL, with the 1 µF load capacitor CL of the datasheet's design example to ground. The GND ball is connected to ground.`,
  });
  const ic = { x: 260, y: 70, w: 120, h: 120 };
  const pinIN = 100, pinON = 160;
  s.ic(ic.x, ic.y, ic.w, ic.h, {
    left: [{ name: 'VIN', y: pinIN }, { name: 'ON', y: pinON }],
    right: [{ name: 'VOUT', y: pinIN }],
    bottom: [{ name: 'GND', x: 320 }],
  }, { title: part });
  s.wire([320, ic.y + ic.h + 12], [320, GY]).ground(320, GY);

  // input side
  s.port(54, pinIN, 'VIN', 'in').text(10, pinIN + 26, '3.6 V', { cls: 'sch-net', anchor: 'start' });
  s.wire([54, pinIN], [ic.x - 12, pinIN]);
  s.dot(150, pinIN).capacitor(150, pinIN, 150, GY).ground(150, GY).label(150, 175, 'CIN', '10 µF');

  // control input
  s.port(ic.x - 12, pinON, 'ON', 'in');

  // output side
  const outEnd = 600;
  s.wire([ic.x + ic.w + 12, pinIN], [outEnd, pinIN]);
  s.dot(460, pinIN).capacitor(460, pinIN, 460, GY).ground(460, GY).label(460, 175, 'CL', '1 µF');
  s.dot(540, pinIN).resistor(540, pinIN, 540, GY).ground(540, GY).label(540, 175, 'RL', 'load');
  s.port(outEnd, pinIN, 'VOUT', 'out');
  return s;
}
