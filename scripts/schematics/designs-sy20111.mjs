// Silergy SY20111A-F fixed-output buck: Figure 1 ("Schematic Diagram") of the datasheet. One input capacitor, the inductor, one output capacitor; OUT senses the output and
// SGND and PGND join at ground. There are no feedback resistors: the voltage is set by the part number.
import { Sheet } from './lib.mjs';

export function fixedBuck({ id, part = 'SY20111x' }) {
  const GY = 270; // every ground terminal sits on this row
  const s = new Sheet(640, 306, {
    top: 50,
    id,
    title: `${part} reference circuit`,
    desc:
      `Typical application of the ${part} fixed-output buck converter, redrawn from Figure 1 of the datasheet. VIN (2.5–5.5 V) feeds the IN pin with a 10 µF capacitor CIN to ground, and the EN pin is driven by an ON/OFF signal. ` +
      `The LX pin drives a 1.0 µH inductor L1 to the output, which has a 4.7 µF capacitor COUT. The OUT pin is wired to the output to sense it. The SGND and PGND pins are joined and connected to ground. ` +
      `The output voltage is 1.2, 1.5, 1.8, 2.5, 3.3 or 1.0 V for versions A to F.`,
  });
  const ic = { x: 240, y: 90, w: 140, h: 130 };
  const yIN = 120, yEN = 170;
  s.ic(ic.x, ic.y, ic.w, ic.h, {
    left: [{ name: 'IN', y: yIN }, { name: 'EN', y: yEN }],
    right: [{ name: 'LX', y: yIN }, { name: 'OUT', y: yEN }],
    bottom: [{ name: 'SGND', x: 280 }, { name: 'PGND', x: 340 }],
  }, { title: part });
  s.wire([280, ic.y + ic.h + 12], [280, 246], [340, 246], [340, ic.y + ic.h + 12]);
  s.dot(310, 246).wire([310, 246], [310, GY]).ground(310, GY);

  s.port(54, yIN, 'VIN', 'in').text(10, yIN - 18, '2.5–5.5 V', { cls: 'sch-net', anchor: 'start' });
  s.wire([54, yIN], [ic.x - 12, yIN]);
  s.capacitor(120, yIN, 120, GY).ground(120, GY).dot(120, yIN).label(120, 195, 'CIN', '10 µF');
  s.port(ic.x - 12, yEN, 'ON/OFF', 'in');

  s.inductor(ic.x + ic.w + 12, yIN, 470, yIN).label(431, yIN, 'L1', '1.0 µH', 'above');
  s.wire([470, yIN], [570, yIN]);
  s.port(570, yIN, 'VOUT', 'out').text(616, yIN - 18, 'fixed', { cls: 'sch-net', anchor: 'end' });
  s.dot(485, yIN).wire([ic.x + ic.w + 12, yEN], [485, yEN], [485, yIN]);
  s.capacitor(540, yIN, 540, GY).ground(540, GY).dot(540, yIN).label(540, 195, 'COUT', '4.7 µF');
  return s;
}
