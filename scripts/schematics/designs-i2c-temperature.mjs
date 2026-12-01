// Two-wire digital temperature sensor with its three pull-ups, supply bypass and address pin tied to ground. Drawn for the SY24697
// (Application Schematic and BOM list, page 17 of DS_SY24697 Rev 1.0) and reused for other sensors with the same six-pin pinout.
// The pull-up resistors run to the supply rail. SDA, SCL and ALERT enter at staggered positions so that no wire crosses another.
import { Sheet } from './lib.mjs';

export function temperatureSensor({ id, part, addrName, vccName, supply, pullup, bypass, addrNote, desc, notes = [] }) {
  const s = new Sheet(780, 398 + notes.length * 16, { id, top: 20, title: `${part} temperature sensor circuit`, desc });
  const ic = { x: 330, y: 150, w: 170, h: 110 };
  const lx = ic.x - 12, rx = ic.x + ic.w + 12;
  const yALERT = 180, ySCL = 215, yGND = 250; // left pins
  const ySDA = 180, yVCC = 215, yADDR = 250; // right pins
  const yRail = 70, ySDAbus = 110;
  const xSCL = 100, xALERT = 230, xSDA = 340, xVCC = 580;

  s.ic(ic.x, ic.y, ic.w, ic.h, {
    left: [{ name: 'ALERT', y: yALERT }, { name: 'SCL', y: ySCL }, { name: 'GND', y: yGND }],
    right: [{ name: 'SDA', y: ySDA }, { name: vccName, y: yVCC }, { name: addrName, y: yADDR }],
  });
  s.text(ic.x + ic.w / 2, ic.y + 26, part, { cls: 'sch-ictitle', anchor: 'middle' });
  s.text(ic.x + ic.w / 2, ic.y + 42, 'U1', { cls: 'sch-val', anchor: 'middle' });

  // ---- supply rail with the three pull-ups and the bypass capacitor
  s.wire([xSCL, yRail], [xVCC + 50, yRail]);
  s.dot(xSCL, yRail).dot(xALERT, yRail).dot(xSDA, yRail).dot(xVCC, yRail);
  s.port(xVCC + 50, yRail, vccName, 'out').text(xVCC + 40, yRail - 18, supply, { cls: 'sch-net', anchor: 'start' });

  // ---- SCL
  s.port(60, ySCL, 'SCL', 'in').wire([60, ySCL], [lx, ySCL]).dot(xSCL, ySCL);
  s.resistor(xSCL, yRail, xSCL, ySCL).label(xSCL, 140, 'RSCL', pullup, 'left');
  // ---- ALERT
  s.port(200, yALERT, 'ALERT', 'in').wire([200, yALERT], [lx, yALERT]).dot(xALERT, yALERT);
  s.resistor(xALERT, yRail, xALERT, yALERT).label(xALERT, 128, 'RALERT', pullup, 'left');
  // ---- SDA: the pin is on the right, so the bus runs over the top of the package
  s.port(300, ySDAbus, 'SDA', 'in').wire([300, ySDAbus], [540, ySDAbus], [540, ySDA], [rx, ySDA]).dot(xSDA, ySDAbus);
  s.resistor(xSDA, yRail, xSDA, ySDAbus).label(xSDA, 94, 'RSDA', pullup, 'right');

  // ---- supply pin and bypass
  s.wire([rx, yVCC], [xVCC, yVCC]).dot(xVCC, yVCC).wire([xVCC, yRail], [xVCC, yVCC]);
  s.capacitor(xVCC, yVCC, xVCC, 300).ground(xVCC, 300).label(xVCC, 262, 'CBYPASS', bypass, 'right');

  // ---- ground and address pins
  s.wire([lx, yGND], [300, yGND], [300, 320]).ground(300, 320);
  s.wire([rx, yADDR], [530, yADDR], [530, 320]).ground(530, 320);
  s.text(530, 356, addrNote, { cls: 'sch-net', anchor: 'middle' });

  notes.forEach((t, i) => s.text(40, 388 + i * 16, t, { cls: 'sch-net', anchor: 'start' }));
  return s;
}
