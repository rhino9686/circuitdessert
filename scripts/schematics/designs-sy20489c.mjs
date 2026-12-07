// Silergy SY20489C boost with automatic bypass: Figure 1 ("Schematic Diagram") of the datasheet. VIN feeds an electrolytic Ce, CIN, a 1 µF capacitor at the IN pin and the inductor L1 to LX.
// EN is switched to VIN by K and pulled down by REN. RH / RL set the output at FB.
import { Sheet } from './lib.mjs';

export function boostBypass({ id, part = 'SY20489C' }) {
  const GY = 270; // every ground terminal sits on this row
  const s = new Sheet(840, 306, {
    top: 50,
    id,
    title: `${part} reference circuit`,
    desc:
      `Typical application of the ${part} boost converter, redrawn from Figure 1 of the datasheet. VIN (2.5–5.5 V) has a 100 µF, 25 V electrolytic capacitor Ce, a 22 µF capacitor CIN and a 1 µF capacitor C1 to ground, ` +
      `and feeds the IN pin and the 1.5 µH inductor L1, whose other end goes to the LX pin. A switch K connects EN to VIN, and a 1 MΩ resistor REN pulls EN to ground. ` +
      `The OUT pin is the 5.0 V output, with a 22 µF, 10 V capacitor COUT. RH (470 kΩ) and RL (150 kΩ) divide the output down to the FB pin. The GND pin is connected to ground.`,
  });
  const ic = { x: 480, y: 80, w: 130, h: 150 };
  const yLX = 110, yIN = 150, yEN = 200, yFB = 180;
  const X = { ce: 80, cin: 165, c1: 250, bus: 320, sw: 410, rh: 690, cout: 750 };

  s.ic(ic.x, ic.y, ic.w, ic.h, {
    left: [{ name: 'LX', y: yLX }, { name: 'IN', y: yIN }, { name: 'EN', y: yEN }],
    right: [{ name: 'OUT', y: yLX }, { name: 'FB', y: yFB }],
    bottom: [{ name: 'GND', x: 545 }],
  }, { title: part });
  s.wire([545, ic.y + ic.h + 12], [545, GY]).ground(545, GY);

  // input rail, capacitors, inductor and the IN pin
  s.port(54, yLX, 'VIN', 'in').text(10, yLX - 18, '2.5–5.5 V', { cls: 'sch-net', anchor: 'start' });
  s.wire([54, yLX], [X.bus, yLX]);
  s.capacitor(X.ce, yLX, X.ce, GY, { polarized: true }).ground(X.ce, GY).dot(X.ce, yLX).label(X.ce, 190, 'Ce', '100 µF');
  s.capacitor(X.cin, yLX, X.cin, GY).ground(X.cin, GY).dot(X.cin, yLX).label(X.cin, 190, 'CIN', '22 µF');
  s.capacitor(X.c1, yLX, X.c1, GY).ground(X.c1, GY).dot(X.c1, yLX).label(X.c1, 190, 'C1', '1 µF');
  s.inductor(X.bus, yLX, ic.x - 12, yLX).label((X.bus + ic.x - 12) / 2, yLX, 'L1', '1.5 µH', 'above');
  s.dot(X.bus, yLX).wire([X.bus, yLX], [X.bus, yIN], [ic.x - 12, yIN]);

  // enable switch K from the IN node, with REN to ground
  s.dot(X.sw, yIN).wire([X.sw, yIN], [X.sw, 162]);
  s.dot(X.sw, 162).dot(X.sw, 188);
  s.wire([X.sw, 188], [X.sw - 13, 166]).text(X.sw - 18, 180, 'K', { cls: 'sch-ref', anchor: 'end' });
  s.wire([X.sw, 188], [X.sw, yEN], [ic.x - 12, yEN]).dot(X.sw, yEN);
  s.resistor(X.sw, yEN, X.sw, GY).ground(X.sw, GY).label(X.sw, 236, 'REN', '1 MΩ', 'left');

  // output, feedback divider and output capacitor
  s.wire([ic.x + ic.w + 12, yLX], [780, yLX]);
  s.port(780, yLX, 'VOUT', 'out').text(826, yLX - 18, '5.0 V', { cls: 'sch-net', anchor: 'end' });
  s.dot(X.rh, yLX).resistor(X.rh, yLX, X.rh, yFB).label(X.rh, 145, 'RH', '470 kΩ', 'left');
  s.wire([ic.x + ic.w + 12, yFB], [X.rh, yFB]).dot(X.rh, yFB);
  s.resistor(X.rh, yFB, X.rh, GY).ground(X.rh, GY).label(X.rh, 225, 'RL', '150 kΩ', 'left');
  s.capacitor(X.cout, yLX, X.cout, GY).ground(X.cout, GY).dot(X.cout, yLX).label(X.cout, 190, 'COUT', '22 µF');
  return s;
}
