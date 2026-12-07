// Silergy SY20213B buck: Figure 1 ("Schematic diagram") of the datasheet. EN and MODE are driven by the system (the figure draws both as inputs and connects MODE to nothing in particular);
// RH / RL set the output at FB, with a feedforward capacitor across RH.
import { Sheet } from './lib.mjs';

export function modeSelectBuck({ id, part = 'SY20213B' }) {
  const GY = 260; // every ground terminal sits on this row
  const s = new Sheet(720, 296, {
    top: 50,
    id,
    title: `${part} reference circuit`,
    desc:
      `Typical application of the ${part} buck converter, redrawn from Figure 1 of the datasheet. VIN (1.85–5.5 V) feeds the VIN pin with a 2.2 µF capacitor CIN to ground. EN is driven by an ON/OFF signal and the MODE pin by a MODE signal from the system. ` +
      `LX drives a 1 µH inductor L to the 1.2 V output, which has a 4.7 µF capacitor COUT. RH (100 kΩ) and RL (50 kΩ) divide the output down to the FB pin, with a 10 pF capacitor CFF across RH. The GND pin is connected to ground.`,
  });
  const ic = { x: 240, y: 90, w: 130, h: 130 };
  const yIN = 120, yEN = 160, yMODE = 200, yFB = 180;
  s.ic(ic.x, ic.y, ic.w, ic.h, {
    left: [{ name: 'VIN', y: yIN }, { name: 'EN', y: yEN }, { name: 'MODE', y: yMODE }],
    right: [{ name: 'LX', y: yIN }, { name: 'FB', y: yFB }],
    bottom: [{ name: 'GND', x: 305 }],
  }, { title: part });
  s.wire([305, ic.y + ic.h + 12], [305, GY]).ground(305, GY);

  s.port(54, yIN, 'VIN', 'in').text(10, yIN - 18, '1.85–5.5 V', { cls: 'sch-net', anchor: 'start' });
  s.wire([54, yIN], [ic.x - 12, yIN]);
  s.capacitor(110, yIN, 110, GY).ground(110, GY).dot(110, yIN).label(110, 190, 'CIN', '2.2 µF');
  s.port(ic.x - 12, yEN, 'ON/OFF', 'in');
  s.port(ic.x - 12, yMODE, 'MODE', 'in');

  s.inductor(ic.x + ic.w + 12, yIN, 460, yIN).label(421, yIN, 'L', '1 µH', 'above');
  s.wire([460, yIN], [660, yIN]);
  s.port(660, yIN, 'VOUT', 'out').text(706, yIN - 18, '1.2 V', { cls: 'sch-net', anchor: 'end' });
  const xr = 510, xf = 560, xc = 630;
  s.dot(xr, yIN).resistor(xr, yIN, xr, yFB).label(xr, 150, 'RH', '100 kΩ', 'left');
  s.wire([ic.x + ic.w + 12, yFB], [xf, yFB]).dot(xr, yFB);
  s.resistor(xr, yFB, xr, GY).ground(xr, GY).label(xr, 220, 'RL', '50 kΩ', 'left');
  s.capacitor(xf, yIN, xf, yFB).dot(xf, yIN).label(xf, 150, 'CFF', '10 pF');
  s.capacitor(xc, yIN, xc, GY).ground(xc, GY).dot(xc, yIN).label(xc, 215, 'COUT', '4.7 µF');
  return s;
}
