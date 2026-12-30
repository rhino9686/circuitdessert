// Schematic for the SY20704 (SY6340) 150 mA adjustable LDO (Silergy), redrawn from the "Application Schematic (VOUT = 3.3V)" on page 10 of DS_SY20704 Rev. 1.0.
// Same regulator as Figure 1 of the SY6340-titled datasheet (designs-sy6340.mjs), but EN is switched from VIN by K1 and pulled to ground by R3 (1 MΩ).
// Designators are the schematic's (C2, C3, C4, R1, R2, R3, K1); the bill of materials on the same page calls the capacitors C2, C5 and C6 (see the part page).
import { Sheet } from './lib.mjs';

export function sy20704Application({ id }) {
  const s = new Sheet(800, 360, {
    top: 70,
    id,
    title: 'SY20704 application schematic (VOUT = 3.3 V)',
    desc:
      'Application schematic of the SY20704 adjustable 150 mA LDO (VOUT = 3.3 V), redrawn from page 10 of the datasheet. ' +
      'The input VIN feeds the IN pin and has a 2.2 microfarad, 50 volt capacitor C2 to ground. A switch K1 joins VIN to the EN pin, ' +
      'and a 1 megohm resistor R3 pulls EN to ground when the switch is open. ' +
      'The OUT pin is the output VOUT with a 2.2 microfarad, 50 volt capacitor C3 to ground. A 100 kilohm resistor R1 runs from the output to the ADJ pin, ' +
      'with a 47 picofarad capacitor C4 in parallel with it, and a 22.1 kilohm resistor R2 runs from the ADJ pin to ground. The GND pin goes to ground.',
  });
  const ic = { x: 290, y: 100, w: 150, h: 150 };
  const lx = ic.x - 12, rx = ic.x + ic.w + 12;
  const yIN = 140, yEN = 220, yOUT = 140, yADJ = 220;
  const gx = 365, gndY = 310;
  s.ic(ic.x, ic.y, ic.w, ic.h, {
    left: [{ name: 'IN', y: yIN }, { name: 'EN', y: yEN }],
    right: [{ name: 'OUT', y: yOUT }, { name: 'ADJ', y: yADJ }],
    bottom: [{ name: 'GND', x: gx }],
  }, { title: 'SY20704' });

  // input rail, C2, and the switch K1 from VIN to EN with R3 from EN to ground
  const cinX = 120, kx = 232;
  s.port(54, yIN, 'VIN', 'in');
  s.wire([54, yIN], [lx, yIN]);
  s.dot(cinX, yIN).capacitor(cinX, yIN, cinX, gndY).ground(cinX, gndY).label(cinX, 225, 'C2', '2.2 µF / 50 V', 'left');
  s.dot(kx, yIN).wire([kx, yIN], [kx, 160]);
  s.add(`<circle class="sch-w" cx="${kx}" cy="163" r="3"/>`).add(`<circle class="sch-w" cx="${kx}" cy="193" r="3"/>`);
  s.wire([kx, 190], [kx + 12, 168]).wire([kx, 196], [kx, yEN]).wire([kx, yEN], [lx, yEN]);
  s.dot(kx, yEN).resistor(kx, yEN, kx, gndY).ground(kx, gndY);
  s.label(kx, 180, 'K1', '', 'left');
  s.label(kx, 268, 'R3', '1 MΩ', 'right');

  // output rail: R1 with C4 across it, R2 to ground, C3 on the output
  const r1X = 530, c4X = 600, c3X = 680, portX = 740;
  s.wire([rx, yADJ], [r1X, yADJ]);
  s.wire([rx, yOUT], [portX, yOUT]);
  s.port(portX, yOUT, 'VOUT', 'out');
  s.dot(r1X, yOUT).dot(c4X, yOUT).dot(c3X, yOUT).dot(r1X, yADJ).dot(c4X, yADJ);
  s.resistor(r1X, yOUT, r1X, yADJ).label(r1X, 180, 'R1', '100 kΩ', 'left');
  s.wire([r1X, yADJ], [c4X, yADJ]);
  s.capacitor(c4X, yOUT, c4X, yADJ).label(c4X, 180, 'C4', '47 pF', 'right');
  s.resistor(r1X, yADJ, r1X, gndY).ground(r1X, gndY).label(r1X, 270, 'R2', '22.1 kΩ', 'left');
  s.capacitor(c3X, yOUT, c3X, gndY).ground(c3X, gndY).label(c3X, 225, 'C3', '2.2 µF / 50 V', 'right');

  // ground pin
  s.wire([gx, ic.y + ic.h + 12], [gx, gndY + 20]).ground(gx, gndY + 20);
  return s;
}
