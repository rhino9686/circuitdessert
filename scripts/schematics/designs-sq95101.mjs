// Schematic of the Silergy SQ95101C1AAT (SOT23-5) application, redrawn from "Application Schematic (SOT23-5)" and its BOM on
// PDF page 15 (printed page 16) of the SQ95101x datasheet, Rev. 1.0. Values are the BOM's.
//
// Netlist read from the figure:
// PIN 5 CSP: the CSP net (supply side of RSENSE); CBYPASS 100 nF to ground (the SOT23-5 part is powered from CSP)
// PIN 4 CSN: the CSN net (load side of RSENSE)
// PIN 3 OUT: output
// PIN 2 GND: ground
// PIN 1 NC: not shown in the figure
// PART RSENSE 10 mOhm from CSP to CSN
import { Sheet } from './lib.mjs';

export function sq95101Sot23({ id }) {
  const s = new Sheet(760, 380, {
    id,
    top: 20,
    title: 'SQ95101C1AAT application schematic (SOT23-5)',
    desc:
      'High-side current sensing with the SQ95101C1AAT, redrawn from the SOT23-5 application schematic of its datasheet with the BOM values. The sense resistor RSENSE, 10 milliohms, sits between the CSP net on the supply side and the CSN net on the load side. ' +
      'CSP goes to the CSP pin, which also powers the device, and has a 100 nanofarad bypass capacitor CBYPASS to ground. CSN goes to the CSN pin. GND is grounded and OUT is the output, 50 V/V times the voltage across RSENSE. Pin 1, NC, is not drawn, as in the datasheet figure.',
  });

  const ic = { x: 330, y: 130, w: 170, h: 150 };
  const lx = ic.x - 12, rx = ic.x + ic.w + 12;
  const yCSP = 170, yCSN = 240, yOUT = 205, xGND = 415;

  s.ic(ic.x, ic.y, ic.w, ic.h, {
    left: [{ name: 'CSP', y: yCSP }, { name: 'CSN', y: yCSN }],
    right: [{ name: 'OUT', y: yOUT }],
    bottom: [{ name: 'GND', x: xGND }],
  }, { title: 'SQ95101C1AAT', subtitle: 'U1' });

  // ---- CSP and CSN nets with RSENSE between them (supply side on top)
  s.port(110, yCSP, 'CSP', 'in').wire([110, yCSP], [lx, yCSP]);
  s.text(64, yCSP - 16, 'supply side', { cls: 'sch-net', anchor: 'middle' });
  s.port(110, yCSN, 'CSN', 'in').wire([110, yCSN], [lx, yCSN]);
  s.text(64, yCSN + 28, 'load side', { cls: 'sch-net', anchor: 'middle' });
  s.dot(240, yCSP).dot(240, yCSN).resistor(240, yCSP, 240, yCSN).label(240, 210, 'RSENSE', '10 mΩ', 'left');

  // ---- bypass from CSP to ground, above the CSP net
  s.dot(180, yCSP).wire([180, yCSP], [180, 80]).capacitor(180, 80, 240, 80).wire([240, 80], [260, 80]).ground(260, 80);
  s.label(210, 80, 'CBYPASS', '100 nF', 'above');

  // ---- ground and output
  s.wire([xGND, ic.y + ic.h + 12], [xGND, 320]).ground(xGND, 320);
  s.wire([rx, yOUT], [650, yOUT]).port(650, yOUT, 'OUT', 'out');
  s.text(650, yOUT - 14, '50 V/V × VSENSE', { cls: 'sch-net', anchor: 'middle' });
  return s;
}
