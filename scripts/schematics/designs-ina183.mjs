// Schematic of the TI INA183 typical server application, redrawn from Figure 9-1 of the INA183 datasheet (SBOSA08, February 2021),
// with the design example's values (Table 9-1 and Section 9.2.2: 12 V, 5 A, INA183A1 at 50 V/V, RSENSE 40.2 mOhm).
//
// Netlist read from the figure:
// PIN 5 IN+: supply side of RSENSE; CBYP 0.1 uF to ground (the device is powered from IN+)
// PIN 4 IN-: load side of RSENSE
// PIN 3 OUT: output
// PIN 1, 2 GND: ground (the figure draws one GND; the pin table says both must be grounded)
import { Sheet } from './lib.mjs';

export function ina183Server({ id }) {
  const s = new Sheet(780, 400, {
    id,
    top: 20,
    title: 'INA183 typical server application',
    desc:
      'High-side current sensing with the INA183, redrawn from Figure 9-1 of its datasheet with the design example values. A 12 V server power supply feeds a 12 V server subsystem through the sense resistor RSENSE, 40.2 milliohms. ' +
      'The supply side of RSENSE goes to the IN+ pin and the load side to the IN- pin. The device takes its power from IN+, which has a 0.1 microfarad bypass capacitor CBYP to ground. ' +
      'Both GND pins, 1 and 2, are grounded. OUT is the output, 50 V/V times the voltage across RSENSE with the INA183A1.',
  });

  const ic = { x: 330, y: 150, w: 170, h: 140 };
  const lx = ic.x - 12, rx = ic.x + ic.w + 12;
  const yINP = 190, yINN = 250, yOUT = 220, xGND1 = 395, xGND2 = 435;

  s.ic(ic.x, ic.y, ic.w, ic.h, {
    left: [{ name: 'IN+', y: yINP }, { name: 'IN−', y: yINN }],
    right: [{ name: 'OUT', y: yOUT }],
    bottom: [{ name: 'GND', x: xGND1 }, { name: 'GND', x: xGND2 }],
  }, { title: 'INA183A1', subtitle: 'U1' });

  // ---- 12 V supply, RSENSE and the load (high side)
  s.add('<circle class="sch-w" cx="60" cy="70" r="3"/>');
  s.text(60, 40, '12 V server', { cls: 'sch-net', anchor: 'middle' });
  s.text(60, 54, 'power supply', { cls: 'sch-net', anchor: 'middle' });
  s.wire([63, 70], [140, 70]).dot(140, 70);
  s.resistor(140, 70, 250, 70).label(195, 70, 'RSENSE', '40.2 mΩ', 'above');
  s.dot(250, 70).wire([250, 70], [520, 70]);
  s.add('<rect class="sch-ic" x="520" y="46" width="120" height="48" rx="3"/>');
  s.text(580, 66, 'Server 12 V', { cls: 'sch-ictitle', anchor: 'middle' });
  s.text(580, 82, 'subsystem (load)', { cls: 'sch-val', anchor: 'middle' });
  s.wire([640, 70], [680, 70]).ground(680, 70);

  // ---- Kelvin connections: supply side to IN+, load side to IN-
  s.wire([140, 70], [140, yINP]).hwire(yINP, 140, lx, [250]);
  s.wire([250, 70], [250, yINN], [lx, yINN]);

  // ---- bypass on IN+ (the supply pin)
  s.dot(200, yINP).capacitor(200, yINP, 200, 300).ground(200, 300).label(200, 250, 'CBYP', '0.1 µF', 'left');

  // ---- ground pins and output
  s.wire([xGND1, ic.y + ic.h + 12], [xGND1, 330], [xGND2, 330]).wire([xGND2, ic.y + ic.h + 12], [xGND2, 330]).dot(415, 330).ground(415, 330);
  s.wire([rx, yOUT], [650, yOUT]).port(650, yOUT, 'OUT', 'out');
  s.text(650, yOUT - 14, '50 V/V × VSENSE', { cls: 'sch-net', anchor: 'middle' });
  return s;
}
