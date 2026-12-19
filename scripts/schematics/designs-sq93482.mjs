// Drawing for the Silergy SQ93482RL43-J00 photorelay: the first circuit of Figure 1 ("Typical Application Schematic") of the datasheet (Rev. 1.0).
// Figure 1 draws the same hookup three times, with different signals on the switch: -80 V to 80 V, a low frequency signal, and a supply rail of 3.3 V to 80 V
// switched by a pulse train on the LED. The LED side is a 3.3 V I/O pin into pin 1 and pin 2 through a resistor to GND; the resistor has no designator or value in
// Figure 1 (the layout figure on page 7 calls it RLED, also with no value). Pin 4 takes the signal and pin 3 is VOUT. The figure draws the package as a box with
// the LED and the two MOSFETs; here the usual IC box is used, with the pin numbers as in the figure.
import { Sheet } from './lib.mjs';

export function sq93482Typical({ id, part = 'SQ93482RL43-J00' }) {
  const GY = 232; // the ground symbol hangs from here
  const s = new Sheet(660, 270, {
    top: 50,
    id,
    title: `${part} typical application`,
    desc:
      `Typical application of the ${part} photorelay, redrawn from the first circuit of Figure 1 of the datasheet. ` +
      `A 3.3 volt I/O control signal drives the LED anode, pin 1. The cathode, pin 2, goes through a resistor, called RLED on the layout figure, to ground; the datasheet gives it no value. ` +
      `A signal of minus 80 volts to plus 80 volts enters the switch at pin 4, one drain, and the switched signal VOUT leaves at pin 3, the other drain. ` +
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

  // LED side: the 3.3 V I/O control into pin 1; pin 2 through RLED to ground
  s.wire([40, pinA], [ic.x - 12, pinA]);
  s.text(40, pinA - 10, '3.3 V I/O control', { cls: 'sch-net', anchor: 'start' });
  s.wire([ic.x - 12, pinK], [180, pinK]);
  s.resistor(180, pinK, 180, GY).label(180, 196, 'RLED', 'value not given', 'left');
  s.ground(180, GY);

  // switch side: the signal into pin 4, VOUT out of pin 3
  s.wire([ic.x + ic.w + 12, pinA], [620, pinA]);
  s.text(620, pinA - 10, '−80 V to 80 V', { cls: 'sch-net', anchor: 'end' });
  s.wire([ic.x + ic.w + 12, pinK], [620, pinK]);
  s.text(620, pinK - 10, 'VOUT', { cls: 'sch-net', anchor: 'end' });
  return s;
}
