// Drawing for the Toshiba TLP3483 photorelay: Figure 11.1 ("Switching Time Test Circuit") of the datasheet (Rev.4.0, 2026-07-03), the only circuit it gives.
// The figure draws the package as a plain box with pin numbers 1 to 4: the LED current IF enters pin 1, pin 2 goes through an unlabelled resistor to ground,
// pin 3 is grounded, pin 4 is the output VOUT and goes through RL to VDD. Test values are in the table: IF = 5 mA, VDD = 20 V, RL = 200 ohm. The resistor on pin 2 has no
// designator or value in the figure or the table, so it is drawn with none. The figure's IF is a current source (an arrow); it is drawn here as a tag with its value.
import { Sheet } from './lib.mjs';

export function tlp3483TestCircuit({ id, part = 'TLP3483' }) {
  const GY = 230; // the ground rail
  const s = new Sheet(660, 270, {
    top: 50,
    id,
    title: `${part} switching time test circuit`,
    desc:
      `Switching time test circuit of the ${part} photorelay, redrawn from Figure 11.1 of the datasheet. ` +
      `The LED current IF of 5 mA enters pin 1, the anode. Pin 2, the cathode, goes through a resistor to ground; the figure gives that resistor no designator or value. ` +
      `Pin 3, a drain, is grounded. Pin 4, the other drain, is the output VOUT and is pulled up to VDD, 20 V, through the load resistor RL of 200 ohms. ` +
      `The two sides of the package, LED and switch, are not connected inside it.`,
  });
  const ic = { x: 260, y: 70, w: 140, h: 120 };
  const pinA = 100, pinK = 160;
  s.ic(ic.x, ic.y, ic.w, ic.h, {
    left: [{ name: 'ANODE', y: pinA }, { name: 'CATHODE', y: pinK }],
    right: [{ name: 'DRAIN', y: pinA }, { name: 'DRAIN', y: pinK }],
  }, { title: part });
  // pin numbers, as the figure shows them
  s.text(ic.x - 14, pinA - 6, '1', { cls: 'sch-net', anchor: 'end' });
  s.text(ic.x - 14, pinK - 6, '2', { cls: 'sch-net', anchor: 'end' });
  s.text(ic.x + ic.w + 14, pinA - 6, '4', { cls: 'sch-net', anchor: 'start' });
  s.text(ic.x + ic.w + 14, pinK - 6, '3', { cls: 'sch-net', anchor: 'start' });

  // LED side: IF into pin 1; pin 2 through the figure's unlabelled resistor to ground
  s.port(54, pinA, 'IF', 'in').text(10, pinA + 26, '5 mA', { cls: 'sch-net', anchor: 'start' });
  s.wire([54, pinA], [ic.x - 12, pinA]);
  s.wire([ic.x - 12, pinK], [180, pinK]);
  s.resistor(180, pinK, 180, GY);
  s.text(164, 202, 'no designator', { cls: 'sch-val', anchor: 'end' });
  s.text(164, 215, 'or value in the figure', { cls: 'sch-val', anchor: 'end' });

  // ground rail: the resistor's lower end and pin 3 share it
  s.wire([180, GY], [440, GY]).ground(310, GY).dot(310, GY);
  s.wire([ic.x + ic.w + 12, pinK], [440, pinK], [440, GY]);

  // switch side: pin 4 to the output node; RL to VDD; VOUT taken off the node
  s.wire([ic.x + ic.w + 12, pinA], [460, pinA]);
  s.dot(460, pinA);
  s.wire([460, pinA], [460, 130], [500, 130]);
  s.port(500, 130, 'VOUT', 'out');
  s.resistor(460, pinA, 570, pinA).label(515, pinA, 'RL', '200 Ω', 'above');
  s.port(570, pinA, 'VDD', 'out').text(594, pinA + 26, '20 V', { cls: 'sch-net', anchor: 'middle' });
  return s;
}
