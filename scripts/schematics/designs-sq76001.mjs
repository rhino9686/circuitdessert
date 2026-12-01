// Drawing for the Silergy SQ76001 buck regulator with built-in inductor: Figure 1 ("Schematic Diagram") of the datasheet. VIN (2.5–5.5 V) feeds IN with CIN (10 µF / 6.3 V);
// EN is a control input; OUT is the inductor's far end and feeds VOUT (1.8 V) with COUT (10 µF / 6.3 V). The divider RH (100 kΩ) / RL (49.9 kΩ) from OUT to FB sets the output,
// with the 10 pF feed-forward capacitor Cff across RH. The figure draws the 1.0 µH inductor inside the package, between the LX pads and OUT; the LX pads are not connected on the board.
import { Sheet } from './lib.mjs';

export function builtInInductorBuck({ id, part = 'SQ76001' }) {
  const GY = 230; // every ground terminal sits on this row
  const s = new Sheet(620, 270, {
    top: 36,
    id,
    title: `${part} reference circuit`,
    desc:
      `Typical application of the ${part} step-down regulator with a built-in inductor, redrawn from Figure 1 of the datasheet. ` +
      `VIN (2.5–5.5 V) feeds the IN pin with a 10 µF capacitor CIN to ground, and EN is a control input. ` +
      `The 1.0 µH inductor is inside the package, between the LX pads and the OUT pin, so OUT is the regulator output: it feeds VOUT (1.8 V) with a 10 µF output capacitor COUT to ground. ` +
      `A divider from OUT to the FB pin sets the output voltage: RH (100 kΩ) from OUT to FB and RL (49.9 kΩ) from FB to ground, with a 10 pF capacitor Cff across RH. ` +
      `The two GND pads are tied together and connected to ground. The two LX pads are left open.`,
  });
  const ic = { x: 230, y: 70, w: 120, h: 120 };
  const yIN = 100, yEN = 150, yOUT = 100, yFB = 150;
  const xg = ic.x + ic.w / 2;
  s.ic(ic.x, ic.y, ic.w, ic.h, {
    top: [{ name: 'LX', x: xg }],
    left: [{ name: 'IN', y: yIN }, { name: 'EN', y: yEN }],
    right: [{ name: 'OUT', y: yOUT }, { name: 'FB', y: yFB }],
    bottom: [{ name: 'GND', x: xg }],
  }, { title: part, subtitle: '1.0 µH inside' });
  s.text(xg, ic.y - 20, 'LX: left open', { cls: 'sch-val', anchor: 'middle' });
  s.wire([xg, ic.y + ic.h + 12], [xg, GY]).ground(xg, GY);

  // input side
  const xCin = 130;
  s.port(54, yIN, 'VIN', 'in').text(10, yIN + 26, '2.5–5.5 V', { cls: 'sch-net', anchor: 'start' });
  s.wire([54, yIN], [ic.x - 12, yIN]);
  s.dot(xCin, yIN).capacitor(xCin, yIN, xCin, GY).ground(xCin, GY).label(xCin, 165, 'CIN', '10 µF');
  s.port(ic.x - 12, yEN, 'EN', 'in');

  // output side: OUT, the RH / RL divider with Cff across RH, and COUT
  const xDiv = 420, xCff = 460, xCo = 520, outEnd = 560;
  s.wire([ic.x + ic.w + 12, yOUT], [outEnd, yOUT]);
  s.dot(xDiv, yOUT).resistor(xDiv, yOUT, xDiv, yFB).label(xDiv, 125, 'RH', '100 kΩ', 'left');
  s.wire([ic.x + ic.w + 12, yFB], [xCff, yFB]).dot(xDiv, yFB);
  s.dot(xCff, yOUT).capacitor(xCff, yOUT, xCff, yFB).label(xCff, 125, 'Cff', '10 pF');
  s.dot(xDiv, yFB).resistor(xDiv, yFB, xDiv, GY).ground(xDiv, GY).label(xDiv, 190, 'RL', '49.9 kΩ', 'left');
  s.dot(xCo, yOUT).capacitor(xCo, yOUT, xCo, GY).ground(xCo, GY).label(xCo, 165, 'COUT', '10 µF');
  s.port(outEnd, yOUT, 'VOUT', 'out').text(outEnd + 2, yOUT + 26, '1.8 V', { cls: 'sch-net', anchor: 'start' });
  return s;
}
