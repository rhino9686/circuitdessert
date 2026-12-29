// Silergy SQ76002B/C: the datasheet's "Application Schematic" (Rev. 1.0, page 21) with its BOM, drawn for the 1.8 V output (RL 49.9 kΩ).
import { Sheet } from './lib.mjs';

export function sq76002Application({ id, part = 'SQ76002C' }) {
  const s = new Sheet(900, 340, {
    top: 36,
    id,
    title: `${part} application circuit, 1.8 V output`,
    desc:
      `Application schematic of the ${part} step-down module, redrawn from page 21 of the datasheet with the 1.8 volt values of its bill of materials. VIN, 2.5 to 5.5 V, feeds the VIN pin, with a 10 microfarad ceramic CIN to ground. ` +
      `PG is open drain, pulled up to VIN by a 100 kilohm resistor RPG. EN is driven from the host. The inductor is inside the module, so OUT is the output, with a 22 microfarad capacitor COUT to ground. ` +
      `RH (100 kilohms, with 100 picofarads CFF across it) goes from the output to FB and RL (49.9 kilohms) from FB to ground. GND goes to ground.`,
  });
  const ic = { x: 330, y: 90, w: 150, h: 170 };
  const lx = ic.x - 12, rx = ic.x + ic.w + 12;
  const yVIN = 120, yPG = 170, yEN = 220, yFB = 220;
  s.ic(ic.x, ic.y, ic.w, ic.h, {
    left: [{ name: 'VIN', y: yVIN }, { name: 'PG', y: yPG }, { name: 'EN', y: yEN }],
    right: [{ name: 'OUT', y: yVIN }, { name: 'FB', y: yFB }],
    bottom: [{ name: 'GND', x: 405 }],
  }, { title: part, subtitle: 'inductor inside' });

  const xCin = 130, xPg = 260;
  s.port(40, yVIN, 'VIN', 'in').text(14, yVIN + 26, '2.5 V to 5.5 V', { cls: 'sch-net', anchor: 'start' });
  s.wire([40, yVIN], [lx, yVIN]);
  s.dot(xCin, yVIN).capacitor(xCin, yVIN, xCin, 260).ground(xCin, 260).label(xCin, 190, 'CIN', '10 µF', 'left');
  s.dot(xPg, yVIN).resistor(xPg, yVIN, xPg, yPG).dot(xPg, yPG).label(xPg, 145, 'RPG', '100 kΩ', 'right');
  s.wire([lx, yPG], [xPg, yPG]).wire([xPg, yPG], [200, yPG]);
  s.add(`<circle class="sch-w" cx="200" cy="${yPG}" r="3" fill="none"/>`);
  s.text(194, yPG + 4, 'PG', { cls: 'sch-pin', anchor: 'end' });
  s.wire([lx, yEN], [200, yEN]);
  s.add(`<circle class="sch-w" cx="200" cy="${yEN}" r="3" fill="none"/>`);
  s.text(194, yEN + 4, 'EN', { cls: 'sch-pin', anchor: 'end' }).text(150, yEN + 24, 'driven from the host', { cls: 'sch-val', anchor: 'start' });
  s.ground(405, 272);

  const xRH = 590, xCff = 650, xCo = 750, outEnd = 820;
  s.wire([rx, yVIN], [outEnd, yVIN]);
  s.dot(xRH, yVIN).resistor(xRH, yVIN, xRH, yFB).label(xRH, 170, 'RH', '100 kΩ', 'left');
  s.dot(xCff, yVIN).capacitor(xCff, yVIN, xCff, yFB).label(xCff, 175, 'CFF', '100 pF', 'right');
  s.wire([rx, yFB], [xCff, yFB]).dot(xRH, yFB);
  s.resistor(xRH, yFB, xRH, 300).ground(xRH, 300).label(xRH, 262, 'RL', '49.9 kΩ', 'right');
  s.dot(xCo, yVIN).capacitor(xCo, yVIN, xCo, 260).ground(xCo, 260).label(xCo, 190, 'COUT', '22 µF', 'right');
  s.port(outEnd, yVIN, 'VOUT', 'out').text(outEnd + 2, yVIN + 26, '1.8 V', { cls: 'sch-net', anchor: 'start' });
  return s;
}
