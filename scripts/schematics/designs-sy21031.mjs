// Drawing for the Silergy SY21031 55 V, 0.8 A asynchronous buck converter: the "Application Schematic (VOUT = 12V)" on page 10 of the
// datasheet (DS_SY21031 Rev. 1.0), with the values from its bill of materials. The rectifier D1 is external (a Schottky diode from ground up to
// the LX node). EN is an open ON/OFF input, as in the datasheet's figures. The datasheet names the feedback resistors RH (upper, 100 kΩ)
// and RL (lower, 5.23 kΩ) and the feedforward capacitor CFF (47 pF), the same names used here.
import { Sheet } from './lib.mjs';

export function asyncBuck55V({ id, part = 'SY21031' }) {
  const GY = 270; // every ground terminal sits on this row, except the diode's
  const s = new Sheet(806, 300, {
    id,
    title: `${part} reference circuit`,
    desc:
      `Application schematic of the ${part} asynchronous buck converter for a 12 V output, redrawn from the datasheet with the values from its bill of materials. ` +
      `VIN (4.5–55 V) feeds the IN pin, with a 47 µF, 100 V electrolytic capacitor CIN1 and a 1 µF, 100 V ceramic CIN2 to ground. ` +
      `EN is an open ON/OFF input. A 100 nF capacitor CBS connects BS to LX. ` +
      `LX drives a 22 µH inductor to the 12 V output, and a Schottky diode D1 (SS310) runs from ground up to the LX node. The output has a 22 µF capacitor COUT. ` +
      `RH (100 kΩ) from the output and RL (5.23 kΩ) to ground form the feedback divider to FB, with a 47 pF feedforward capacitor CFF across RH.`,
  });
  const ic = { x: 290, y: 90, w: 110, h: 130 };
  const L = ic.x - 12; // left pin stubs end here
  const R = ic.x + ic.w + 12; // right pin stubs end here
  const pinIN = 120, pinEN = 190;
  s.ic(ic.x, ic.y, ic.w, ic.h, {
    left: [{ name: 'IN', y: pinIN }, { name: 'EN', y: pinEN }],
    right: [{ name: 'LX', y: pinIN }, { name: 'FB', y: pinEN }],
    top: [{ name: 'BS', x: 330 }],
    bottom: [{ name: 'GND', x: 345 }],
  }, { title: part });
  s.wire([345, ic.y + ic.h + 12], [345, GY]).ground(345, GY);

  // input side: VIN port, bulk and ceramic input capacitors
  s.port(54, pinIN, 'VIN', 'in').text(10, pinIN + 26, '4.5–55 V', { cls: 'sch-net', anchor: 'start' });
  s.wire([54, pinIN], [L, pinIN]);
  s.dot(84, pinIN).capacitor(84, pinIN, 84, GY, { polarized: true }).ground(84, GY).label(84, 200, 'CIN1', '47 µF');
  s.dot(150, pinIN).capacitor(150, pinIN, 150, GY).ground(150, GY).label(150, 200, 'CIN2', '1 µF');

  // EN: an open ON/OFF input
  s.port(L - 2, pinEN, 'ON/OFF', 'in').wire([L - 2, pinEN], [L, pinEN]);

  // bootstrap: BS, CBS to the LX node
  const lxX = 440;
  s.wire([330, ic.y - 12], [330, 50]).capacitor(330, 50, lxX, 50).wire([lxX, 50], [lxX, pinIN]);
  s.label(385, 50, 'CBS', '100 nF', 'above');

  // LX node: the rectifier to ground, then the inductor to the output
  s.wire([R, pinIN], [lxX, pinIN]).dot(lxX, pinIN);
  s.diode(lxX, 152, lxX, pinIN).ground(lxX, 152).label(lxX, 140, 'D1', 'SS310');
  s.inductor(lxX, pinIN, 520, pinIN).label(480, pinIN, 'L1', '22 µH', 'above');
  const X = { rh: 560, cff: 610, cout: 690 };
  const outEnd = 750;
  s.wire([520, pinIN], [outEnd, pinIN]);
  s.port(outEnd, pinIN, 'VOUT', 'out').text(outEnd + 46, pinIN + 26, '12 V', { cls: 'sch-net', anchor: 'end' });

  // feedback divider with feedforward capacitor
  s.dot(X.rh, pinIN).resistor(X.rh, pinIN, X.rh, pinEN).label(X.rh, 140, 'RH', '100 kΩ', 'left');
  s.wire([R, pinEN], [X.rh, pinEN]).dot(X.rh, pinEN);
  s.resistor(X.rh, pinEN, X.rh, GY).ground(X.rh, GY).label(X.rh, 235, 'RL', '5.23 kΩ', 'left');
  s.wire([X.rh, pinEN], [X.cff, pinEN]);
  s.capacitor(X.cff, pinIN, X.cff, pinEN).dot(X.cff, pinIN).label(X.cff, 140, 'CFF', '47 pF');

  // output capacitor
  s.dot(X.cout, pinIN).capacitor(X.cout, pinIN, X.cout, GY).ground(X.cout, GY).label(X.cout, 200, 'COUT', '22 µF');
  return s;
}
