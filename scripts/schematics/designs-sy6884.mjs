// Drawing for the Silergy SY6884 overvoltage protection switch: Figure 1 ("Schematic Diagram") of the datasheet. VIN (2.5–25 V) feeds the two IN balls (A2, B2) with a 0.1 µF
// input capacitor; the divider R1 (VIN to OVLO) / R2 (OVLO to ground) programs the overvoltage threshold, and the two OUT balls (A1, B1) feed VOUT with a 1 µF output capacitor.
// The figure gives no values for R1 and R2 (the datasheet's equation does: VIN_OVLO = 1.2 V x (1 + R1/R2), with R1 = 1 MΩ as a starting value).
import { Sheet } from './lib.mjs';

export function ovpSwitch({ id, part = 'SY6884' }) {
  const GY = 240; // every ground terminal sits on this row
  const s = new Sheet(600, 280, {
    top: 40,
    id,
    title: `${part} reference circuit`,
    desc:
      `Typical application of the ${part} overvoltage protection switch, redrawn from Figure 1 of the datasheet. ` +
      `VIN (2.5–25 V) feeds the two IN balls, A2 and B2, which are tied together, with a 0.1 µF input capacitor CIN to ground. ` +
      `A resistor divider sets the overvoltage threshold: R1 from VIN to the OVLO ball (C2) and R2 from OVLO to ground. The figure gives no values for R1 and R2. ` +
      `The two OUT balls, A1 and B1, are tied together and feed the load at VOUT, with a 1 µF output capacitor COUT to ground. The GND ball (C1) is connected to ground.`,
  });
  const ic = { x: 270, y: 70, w: 110, h: 130 };
  const yA = 90, yB = 120, yC = 170; // rows A, B, C
  const xg = ic.x + ic.w / 2;
  s.ic(ic.x, ic.y, ic.w, ic.h, {
    left: [{ name: 'IN', y: yA }, { name: 'IN', y: yB }, { name: 'OVLO', y: yC }],
    right: [{ name: 'OUT', y: yA }, { name: 'OUT', y: yB }],
    bottom: [{ name: 'GND', x: xg }],
  }, { title: part });
  s.wire([xg, ic.y + ic.h + 12], [xg, GY]).ground(xg, GY);
  // ball names, as the datasheet draws them beside the pins
  for (const [t, y] of [['A2', yA], ['B2', yB], ['C2', yC]]) s.text(ic.x - 4, y - 4, t, { cls: 'sch-val', anchor: 'end' });
  for (const [t, y] of [['A1', yA], ['B1', yB]]) s.text(ic.x + ic.w + 4, y - 4, t, { cls: 'sch-val', anchor: 'start' });
  s.text(xg + 6, ic.y + ic.h + 26, 'C1', { cls: 'sch-val', anchor: 'start' });

  // input side: both IN balls on one net, CIN, and the OVLO divider
  const xIn2 = 240, xC = 130, xDiv = 190;
  s.port(54, yA, 'VIN', 'in').text(10, yA + 26, '2.5–25 V', { cls: 'sch-net', anchor: 'start' });
  s.wire([54, yA], [ic.x - 12, yA]);
  s.wire([ic.x - 12, yB], [xIn2, yB], [xIn2, yA]).dot(xIn2, yA);
  s.dot(xC, yA).capacitor(xC, yA, xC, GY).ground(xC, GY).label(xC, 170, 'CIN', '0.1 µF');
  s.dot(xDiv, yA).resistor(xDiv, yA, xDiv, yC).label(xDiv, 130, 'R1', '');
  s.dot(xDiv, yC).resistor(xDiv, yC, xDiv, GY).ground(xDiv, GY).label(xDiv, 205, 'R2', '');
  s.wire([xDiv, yC], [ic.x - 12, yC]);

  // output side: both OUT balls on one net, COUT
  const xOut2 = 410, xCo = 470, outEnd = 540;
  s.wire([ic.x + ic.w + 12, yA], [outEnd, yA]);
  s.wire([ic.x + ic.w + 12, yB], [xOut2, yB], [xOut2, yA]).dot(xOut2, yA);
  s.dot(xCo, yA).capacitor(xCo, yA, xCo, GY).ground(xCo, GY).label(xCo, 170, 'COUT', '1 µF');
  s.port(outEnd, yA, 'VOUT', 'out');
  return s;
}
