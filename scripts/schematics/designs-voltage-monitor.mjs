// Drawing for the Silergy SY6370A and SQ24370F adjustable voltage monitors: the "Schematic Diagram" of each datasheet (Figure 1; the Application Information
// section redraws it with a bill of materials). The monitored supply VCC feeds the VCC pin (C1 1 µF to ground) and, through the divider R1 (500 kΩ) / R2 (100 kΩ),
// the SENSE pin, so the threshold is (1 + R1/R2) x 0.5 V = 3.0 V. EN is tied to VCC through the switch K1 and held low by R4 (1 MΩ) when K1 is open.
// C2 (47 nF) on CT sets the delay. The SQ24370F's open-drain OUT also has the pull-up R3 (10 kΩ) to VCC; the SY6370A's push-pull OUT needs none.
import { Sheet } from './lib.mjs';

export function voltageMonitor({ id, part, pullup = false }) {
  const GY = 250; // every ground terminal sits on this row
  const RAIL = 50; // the VCC rail
  const s = new Sheet(620, 280, {
    top: 28,
    id,
    title: `${part} reference circuit`,
    desc:
      `Typical application of the ${part} adjustable voltage monitor, redrawn from the datasheet's schematic diagram. ` +
      `The supply VCC (1.7–6.5 V) feeds the VCC pin, with a 1 µF capacitor C1 to ground, and also feeds a divider: R1 (500 kΩ) from VCC to the SENSE pin and R2 (100 kΩ) from SENSE to ground, ` +
      `so OUT is asserted once VCC rises above (1 + R1/R2) x 0.5 V = 3.0 V. ` +
      `The EN pin connects to VCC through the switch K1, and R4 (1 MΩ) pulls it to ground when K1 is open. ` +
      `A 47 nF capacitor C2 from the CT pin to ground sets the output delay. ` +
      (pullup
        ? `The open-drain OUT pin has a 10 kΩ pull-up R3 to VCC and feeds the output VOUT. `
        : `The push-pull OUT pin feeds the output VOUT directly, with no pull-up resistor. `) +
      `The GND pin is connected to ground.`,
  });
  const ic = { x: 290, y: 90, w: 110, h: 110 };
  const pinSENSE = 120, pinEN = 180, pinOUT = 120, pinCT = 180;
  const xVcc = ic.x + ic.w / 2;
  s.ic(ic.x, ic.y, ic.w, ic.h, {
    top: [{ name: 'VCC', x: xVcc }],
    left: [{ name: 'SENSE', y: pinSENSE }, { name: 'EN', y: pinEN }],
    right: [{ name: 'OUT', y: pinOUT }, { name: 'CT', y: pinCT }],
    bottom: [{ name: 'GND', x: xVcc }],
  }, { title: part });
  s.wire([xVcc, ic.y + ic.h + 12], [xVcc, GY]).ground(xVcc, GY);

  // supply rail: port, C1, the divider, K1, then the VCC pin (and R3 on the open-drain part)
  const xC1 = 100, xDiv = 150, xK1 = 220, xR4 = 255;
  const railEnd = pullup ? 480 : xVcc;
  s.port(54, RAIL, 'VCC', 'in').text(10, RAIL + 26, '1.7–6.5 V', { cls: 'sch-net', anchor: 'start' });
  s.wire([54, RAIL], [railEnd, RAIL]);
  s.wire([xVcc, RAIL], [xVcc, ic.y - 12]).dot(xVcc, RAIL);
  s.dot(xC1, RAIL).capacitor(xC1, RAIL, xC1, GY).ground(xC1, GY).label(xC1, 150, 'C1', '1 µF');

  // SENSE divider: R1 from the rail, R2 to ground, SENSE tapped between them; the wire hops over K1's lead to EN
  s.dot(xDiv, RAIL).resistor(xDiv, RAIL, xDiv, pinSENSE).label(xDiv, 85, 'R1', '500 kΩ');
  s.dot(xDiv, pinSENSE).resistor(xDiv, pinSENSE, xDiv, GY).ground(xDiv, GY).label(xDiv, 185, 'R2', '100 kΩ');
  s.hwire(pinSENSE, xDiv, ic.x - 12, [xK1]);

  // EN: K1 from the rail (open contact drawn), R4 to ground
  s.dot(xK1, RAIL).wire([xK1, RAIL], [xK1, 67.5]).wire([xK1, 100.5], [xK1, pinEN], [ic.x - 12, pinEN]);
  s.add(`<circle class="sch-w" cx="${xK1}" cy="70" r="2.5"/>`).add(`<circle class="sch-w" cx="${xK1}" cy="98" r="2.5"/>`);
  s.wire([xK1, 98], [xK1 - 10, 72]);
  s.text(xK1 + 12, 88, 'K1', { cls: 'sch-ref', anchor: 'start' });
  s.dot(xR4, pinEN).resistor(xR4, pinEN, xR4, GY).ground(xR4, GY).label(xR4, 215, 'R4', '1 MΩ', 'left');

  // CT delay capacitor
  const xC2 = 450;
  s.dot(xC2, pinCT).wire([ic.x + ic.w + 12, pinCT], [xC2, pinCT]).capacitor(xC2, pinCT, xC2, GY).ground(xC2, GY).label(xC2, 215, 'C2', '47 nF');

  // output
  const outEnd = 560;
  s.wire([ic.x + ic.w + 12, pinOUT], [outEnd, pinOUT]);
  if (pullup) {
    s.dot(480, RAIL).dot(480, pinOUT).resistor(480, RAIL, 480, pinOUT).label(480, 85, 'R3', '10 kΩ');
  }
  s.port(outEnd, pinOUT, 'VOUT', 'out');
  return s;
}
