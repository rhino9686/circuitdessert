// Drawing for the Silergy SQ76101 buck regulator with built-in inductor: Figure 1 ("Schematic Diagram", page 1) of DS_SQ76101 Rev. 1.0A.
// VIN feeds IN with CIN (4.7 µF); EN is a control input (ON/OFF); the 2.2 µH inductor is drawn inside the package between the LX node and OUT; CBS (100 nF) joins BS to LX;
// OUT feeds VOUT with COUT (22 µF); R1 (100 kΩ) with Cff (100 pF) across it runs from OUT to FB and R2 (22.1 kΩ) from FB to ground; PG is an open-drain output with no pull-up drawn.
// The figure gives no VIN or VOUT value; 100 kΩ and 22.1 kΩ are the datasheet's 3.3 V example (page 7), the VOUT of its electrical table.
import { Sheet } from './lib.mjs';

export function sq76101Application({ id, part = 'SQ76101' }) {
  const GY = 340; // every ground terminal sits on this row
  const s = new Sheet(660, 380, {
    top: 30,
    id,
    title: `${part} reference circuit`,
    desc:
      `Typical application of the ${part} step-down regulator with a built-in inductor, redrawn from Figure 1 of the datasheet. ` +
      `VIN feeds the IN pin with a 4.7 µF capacitor CIN to ground, and EN is a control input (ON/OFF). ` +
      `The 2.2 µH inductor is inside the package, between the LX node and the OUT pin, so OUT is the regulator output: it feeds VOUT with a 22 µF output capacitor COUT to ground. ` +
      `A 100 nF capacitor CBS joins the BS pin to the LX pin. ` +
      `A divider from OUT to the FB pin sets the output voltage: R1 (100 kΩ) from OUT to FB and R2 (22.1 kΩ) from FB to ground, with a 100 pF capacitor Cff across R1. ` +
      `PG is an open-drain power-good output; the figure draws no pull-up resistor. The GND pin is connected to ground.`,
  });
  const ic = { x: 220, y: 60, w: 130, h: 240 };
  const yIN = 100, yEN = 180;
  const yPG = 90, yBS = 135, yLX = 180, yOUT = 225, yFB = 270;
  const xg = ic.x + ic.w / 2;
  const lx = ic.x - 12, rx = ic.x + ic.w + 12;
  s.ic(ic.x, ic.y, ic.w, ic.h, {
    left: [{ name: 'IN', y: yIN }, { name: 'EN', y: yEN }],
    right: [{ name: 'PG', y: yPG }, { name: 'BS', y: yBS }, { name: 'LX', y: yLX }, { name: 'OUT', y: yOUT }, { name: 'FB', y: yFB }],
    bottom: [{ name: 'GND', x: xg }],
  }, { title: part, subtitle: '2.2 µH inside' });
  s.wire([xg, ic.y + ic.h + 12], [xg, GY]).ground(xg, GY);

  // input side: VIN, CIN, and the EN control input
  const xCin = 120;
  s.port(50, yIN, 'VIN', 'in');
  s.wire([50, yIN], [lx, yIN]);
  s.dot(xCin, yIN).capacitor(xCin, yIN, xCin, GY).ground(xCin, GY).label(xCin, 220, 'CIN', '4.7 µF');
  s.port(lx, yEN, 'EN', 'in').text(lx - 12, yEN + 26, 'ON / OFF', { cls: 'sch-net', anchor: 'end' });

  // PG: open drain, nothing drawn on it
  const xEnd = 610;
  s.wire([rx, yPG], [xEnd, yPG]);
  s.port(xEnd, yPG, 'PG', 'out').text(xEnd - 4, yPG - 14, 'open drain', { cls: 'sch-val', anchor: 'end' });

  // bootstrap capacitor from BS to LX; LX has nothing else on it
  const xBs = 430;
  s.wire([rx, yBS], [xBs, yBS]).wire([rx, yLX], [xBs, yLX]);
  s.dot(xBs, yBS).dot(xBs, yLX).capacitor(xBs, yBS, xBs, yLX).label(xBs, 150, 'CBS', '100 nF');

  // output: OUT, the R1 / R2 divider with Cff across R1, and COUT
  const xDiv = 430, xCff = 490, xCo = 560;
  s.wire([rx, yOUT], [xEnd, yOUT]);
  s.dot(xDiv, yOUT).resistor(xDiv, yOUT, xDiv, yFB).label(xDiv, 248, 'R1', '100 kΩ', 'left');
  s.wire([rx, yFB], [xCff, yFB]).dot(xDiv, yFB);
  s.dot(xCff, yOUT).capacitor(xCff, yOUT, xCff, yFB).label(xCff, 248, 'Cff', '100 pF');
  s.dot(xDiv, yFB).resistor(xDiv, yFB, xDiv, GY).ground(xDiv, GY).label(xDiv, 310, 'R2', '22.1 kΩ', 'left');
  s.dot(xCo, yOUT).capacitor(xCo, yOUT, xCo, GY).ground(xCo, GY).label(xCo, 290, 'COUT', '22 µF');
  s.port(xEnd, yOUT, 'VOUT', 'out');
  return s;
}
