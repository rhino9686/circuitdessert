// Schematic of the Silergy SY24657/B I2C power monitor, redrawn from the "Application Schematic" on page 19 of its datasheet (Rev 1.0A).
// The datasheet figure has a bill of materials with every value: RSENSE 10 mΩ, CBYPASS 100 nF, RSDA and RSCL 1 kΩ, RALERT 10 kΩ. It draws a
// high-side shunt, the BUS pin tied to the supply side of the shunt (the IN+ node), A0 and A1 tied to ground, and the VS rail feeding the
// pull-ups. The figure draws no NC pin (B2); the pin table says to leave it floating, and the drawing says so.
// The pins are regrouped by function (inputs on the left, the I2C lines on the right), as in the SQ52201 drawing.
import { Sheet } from './lib.mjs';

export function powerMonitorAccum({ id, part = 'SY24657/B' }) {
  const s = new Sheet(1000, 470, {
    top: 30,
    id,
    title: `${part} reference circuit`,
    desc:
      `Application schematic of the ${part} I2C power monitor with energy accumulator, redrawn from the datasheet. A high-side shunt resistor RSENSE of 10 mΩ sits in the supply line. ` +
      `The supply side of the shunt goes to the IN+ pin and the load side to the IN- pin, and the BUS pin is tied to the supply side as well, so the bus voltage is read before the shunt. ` +
      `The VS pin takes 2.7 to 5.5 V and has a 100 nF bypass capacitor CBYPASS to ground. SDA, SCL and ALERT are open-drain lines that each have a pull-up resistor to the VS rail ` +
      `(1 kΩ for RSDA and RSCL, 10 kΩ for RALERT) and go to the host. The A0 and A1 address pins and the GND pin are tied to ground, which gives the I2C address 1000000. The NC pin is left floating.`,
  });

  const ic = { x: 420, y: 110, w: 190, h: 240 };
  const lx = ic.x - 12;
  const rx = ic.x + ic.w + 12;
  const yB = 170, yP = 230, yN = 290; // BUS, IN+, IN-
  const ySda = 170, ySc = 230, yAl = 290;
  const xA1 = 465, xA0 = 515, xG = 565;
  const by = ic.y + ic.h + 12;

  s.ic(ic.x, ic.y, ic.w, ic.h, {
    left: [{ name: 'BUS', y: yB }, { name: 'IN+', y: yP }, { name: 'IN−', y: yN }],
    right: [{ name: 'SDA', y: ySda }, { name: 'SCL', y: ySc }, { name: 'ALERT', y: yAl }],
    top: [{ name: 'VS', x: 515 }],
    bottom: [{ name: 'A1', x: xA1 }, { name: 'A0', x: xA0 }, { name: 'GND', x: xG }],
  }, { title: part, subtitle: 'U1' });

  // ---- high-side shunt: IN+ on the supply side, IN- on the load side
  const xs = 180;
  s.port(60, yP, 'IN+', 'in').wire([60, yP], [xs, yP]).text(66, yP - 14, 'supply side', { cls: 'sch-net', anchor: 'start' });
  s.port(60, yN, 'IN−', 'in').wire([60, yN], [xs, yN]).text(66, yN + 22, 'load side', { cls: 'sch-net', anchor: 'start' });
  s.dot(xs, yP).dot(xs, yN).resistor(xs, yP, xs, yN).label(xs, 266, 'RSENSE', '10 mΩ', 'right');
  s.wire([xs, yP], [lx, yP]).wire([xs, yN], [lx, yN]);
  // BUS tied to the supply side of the shunt
  s.dot(330, yP).wire([330, yP], [330, yB], [lx, yB]);
  s.text(324, yB - 8, 'BUS 0–36 V', { cls: 'sch-val', anchor: 'end' });

  // ---- VS rail with the bypass capacitor and the three pull-ups
  const rail = 62, xR = 920;
  s.wire([515, ic.y - 12], [515, rail]).wire([360, rail], [xR - 20, rail]).dot(515, rail);
  s.dot(360, rail).capacitor(360, rail, 360, 100).ground(360, 100);
  s.label(360, 84, 'CBYPASS', '100 nF', 'left');
  s.text(560, rail - 10, 'VS = 2.7–5.5 V', { cls: 'sch-net', anchor: 'start' });
  const xp = [700, 760, 820];
  s.hwire(ySda, rx, xR, [xp[1], xp[2]]);
  s.hwire(ySc, rx, xR, [xp[2]]);
  s.wire([rx, yAl], [xR, yAl]);
  [[xp[0], ySda, 'RSDA', '1 kΩ'], [xp[1], ySc, 'RSCL', '1 kΩ'], [xp[2], yAl, 'RALERT', '10 kΩ']].forEach(([x, y, name, v]) => {
    s.dot(x, y).wire([x, y], [x, 130]).resistor(x, 130, x, rail).dot(x, rail);
    s.label(x, 100, name, v, 'right');
  });
  s.port(xR, ySda, 'SDA', 'out').port(xR, ySc, 'SCL', 'out').port(xR, yAl, 'ALERT', 'out');
  s.text(xR + 52, ySda - 14, 'to the host', { cls: 'sch-net', anchor: 'end' });

  // ---- address pins and ground
  const gy = 400;
  s.wire([xA1, by], [xA1, gy], [xG, gy], [xG, by]).wire([xA0, by], [xA0, gy]).dot(xA0, gy).ground(xA0, gy);
  s.text(xA0 + 70, gy + 24, 'A0 and A1 low: address 1000000', { cls: 'sch-val', anchor: 'start' });
  s.text(60, 420, 'NC (ball B2) is left floating, as the pin table says', { cls: 'sch-net', anchor: 'start' });
  return s;
}
