// Four-pin Silergy load switches (SY20814, SY20806A, SY20815A/B): the datasheets' application circuit. VIN feeds IN with an input capacitor,
// ON (or EN) is the control input, OUT has an output capacitor. Where the datasheet's circuit or parts list has a resistor R1 from the control
// pin to ground, it is drawn; the mechanical switch some datasheets draw to VIN is shown as a control input instead.
import { Sheet } from './lib.mjs';

export function smallLoadSwitch({ id, part, ctrl = 'ON', vin, cap, r1, source }) {
  const GY = 240; // every ground terminal sits on this row
  const s = new Sheet(560, 278, {
    top: 50,
    id,
    title: `${part} reference circuit`,
    desc:
      `Typical application of the ${part} load switch, redrawn from ${source}. ` +
      `VIN (${vin}) feeds the IN pin, with a ${cap} input capacitor CIN to ground. ` +
      `${ctrl} is the control input, driven high to turn the switch on` +
      (r1 ? `, with a ${r1} resistor R1 to ground so that it does not float. ` : `; it must not float. `) +
      `OUT feeds the load at VOUT, with a ${cap} output capacitor COUT to ground. The GND pin is connected to ground.`,
  });
  const ic = { x: 240, y: 70, w: 110, h: 110 };
  const pinIN = 100, pinON = 150;
  s.ic(ic.x, ic.y, ic.w, ic.h, {
    left: [{ name: 'IN', y: pinIN }, { name: ctrl, y: pinON }],
    right: [{ name: 'OUT', y: pinIN }],
    bottom: [{ name: 'GND', x: 295 }],
  }, { title: part });
  s.wire([295, ic.y + ic.h + 12], [295, GY]).ground(295, GY);

  // input side
  s.port(54, pinIN, 'VIN', 'in').text(10, pinIN - 18, vin, { cls: 'sch-net', anchor: 'start' });
  s.wire([54, pinIN], [ic.x - 12, pinIN]);
  s.dot(100, pinIN).capacitor(100, pinIN, 100, GY).ground(100, GY).label(100, 180, 'CIN', cap);

  // control input, with the pull-down where the datasheet has one
  s.port(160, pinON, ctrl, 'in');
  s.wire([160, pinON], [ic.x - 12, pinON]);
  if (r1) s.dot(200, pinON).resistor(200, pinON, 200, GY).ground(200, GY).label(200, 200, 'R1', r1, 'left');

  // output side
  const outEnd = 500;
  s.wire([ic.x + ic.w + 12, pinIN], [outEnd, pinIN]);
  s.dot(430, pinIN).capacitor(430, pinIN, 430, GY).ground(430, GY).label(430, 180, 'COUT', cap);
  s.port(outEnd, pinIN, 'VOUT', 'out');
  return s;
}
