// Drawing for the Silergy SY20834 programmable current limit switch.
// Figure 1, "Schematic Diagram", on page 1 of DS_SY20834 Rev. 1.0A. The figure numbers the pins.
//
// Netlist as read from the figure:
//   VIN (2.5-15 V): pins 1, 2 and 3 (IN) joined; CIN (10 µF) from that node to ground.
//   EN (pin 7): ON/OFF input. VCP (pin 4): RVCP (10 kΩ) to ground. GND: ground.
//   OUT: pins 8, 9 and 10 joined, to VOUT; COUT (10 µF) to ground.
//   ILIM (pin 5): RILIM (2.8 kΩ) to ground. SST (pin 6): CSST (0.1 µF) to ground.
import { Sheet, refMarkup } from './lib.mjs';

export function sy20834Application({ id }) {
  const s = new Sheet(760, 350, {
    id, top: 20,
    title: 'SY20834 typical application',
    desc:
      'Typical application of the SY20834 programmable current limit switch, redrawn from Figure 1 of the datasheet. VIN (2.5 V to 15 V) feeds the three IN pins, which are joined, with a 10 microfarad input capacitor CIN to ground. ' +
      'EN is an ON/OFF control input. VCP has a 10 kilohm resistor RVCP to ground, which selects the 3.3 volt clamp mode. The three OUT pins are joined and feed VOUT, with a 10 microfarad output capacitor COUT to ground. ' +
      'ILIM has a 2.8 kilohm resistor RILIM to ground, which sets a current limit of about 4 amps, and SST has a 0.1 microfarad capacitor CSST to ground, which sets the soft-start time. GND is grounded.',
  });
  const ic = { x: 260, y: 70, w: 210, h: 210 };
  const lx = ic.x - 12, rx = ic.x + ic.w + 12;
  const yIN = 100, yEN = 190, yVCP = 235;
  const yOUT = 100, yIL = 190, yST = 235;
  s.ic(ic.x, ic.y, ic.w, ic.h, {
    left: [{ name: 'IN', y: yIN }, { name: 'EN', y: yEN }, { name: 'VCP', y: yVCP }],
    right: [{ name: 'OUT', y: yOUT }, { name: 'ILIM', y: yIL }, { name: 'SST', y: yST }],
    bottom: [{ name: 'GND', x: 365 }],
  }, { title: 'SY20834', subtitle: 'U1' });
  s.wire([365, ic.y + ic.h + 12], [365, 305]).ground(365, 305);
  const ref = (x, y, name, val, anchor = 'start') => {
    s.text(x, y, refMarkup(name), { cls: 'sch-ref', anchor, raw: true });
    if (val) s.text(x, y + 13, val, { cls: 'sch-val', anchor });
  };

  // input
  s.port(54, yIN, 'VIN', 'in').text(8, yIN - 18, '2.5 to 15 V', { cls: 'sch-net' });
  s.wire([54, yIN], [lx, yIN]);
  s.dot(150, yIN).capacitor(150, yIN, 150, 150).ground(150, 150);
  ref(164, 128, 'CIN', '10 µF');
  // EN
  s.port(150, yEN, 'ON/OFF', 'in', 62).wire([150, yEN], [lx, yEN]);
  // VCP
  s.wire([lx, yVCP], [200, yVCP]).resistor(200, yVCP, 200, 290).ground(200, 290);
  ref(214, 254, 'RVCP', '10 kΩ');

  // output
  s.wire([rx, yOUT], [650, yOUT]).port(650, yOUT, 'VOUT', 'out');
  s.dot(600, yOUT).capacitor(600, yOUT, 600, 150).ground(600, 150);
  ref(614, 128, 'COUT', '10 µF');
  // ILIM and SST
  s.wire([rx, yIL], [570, yIL]).resistor(570, yIL, 570, 290).ground(570, 290);
  ref(584, 244, 'RILIM', '2.8 kΩ');
  s.wire([rx, yST], [510, yST]).capacitor(510, yST, 510, 290).ground(510, 290);
  ref(524, 262, 'CSST', '0.1 µF');

  s.text(10, 342, 'The three IN pins (1 to 3) and the three OUT pins (8 to 10) are each drawn once, as joined in the figure.', { cls: 'sch-net' });
  return s;
}
