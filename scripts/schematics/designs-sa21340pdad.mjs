// SA21340PDAD, Figure 1 ("Typical Application Schematic", DS_SA21340PDAD Rev1.0) and the "Schematic" with its BOM on page 14: a 3.3 V LDO with an enable pin.
// VIN has CIN, a switch K1 joins VIN to EN, a 1 MΩ resistor pulls EN to ground when the switch is open, OUT has COUT, GND is grounded.
// Designators follow the BOM on page 14 (C1, C2, R1, K1); Figure 1 calls them CIN, COUT and REN. The values are Figure 1's (10 µF, 4.7 µF, 1 MΩ).
import { Sheet } from './lib.mjs';

export function ldoEnableSwitch({ id, part = 'SA21340PDAD', v = {} }) {
  const val = { vin: '4–36 V', vout: '3.3 V', c1: '10 µF', c2: '4.7 µF', r1: '1 MΩ', ...v };
  const s = new Sheet(800, 400, {
    top: 50,
    id,
    title: `${part} typical application circuit`,
    desc:
      `Typical application of the ${part} 3.3 V LDO, redrawn from Figure 1 and the schematic on page 14 of the datasheet. ` +
      `The input VIN (${val.vin}) has a ${val.c1} capacitor C1 to ground and feeds the IN pin. ` +
      `A switch K1 connects VIN to the EN pin, and a ${val.r1} resistor R1 pulls EN to ground when the switch is open. ` +
      `The OUT pin is the output VOUT (${val.vout}), which has a ${val.c2} capacitor C2 to ground. The GND pin goes to ground. ` +
      `The four no-connect pins of the DFN3x3-8 package are not drawn.`,
  });

  const ic = { x: 320, y: 150, w: 170, h: 150 };
  const lx = ic.x - 12;
  const rx = ic.x + ic.w + 12;
  const rail = 100;
  const yIN = 180, yEN = 240, yOUT = 180;
  const gx = 405;
  const gy = ic.y + ic.h + 40;

  s.ic(ic.x, ic.y, ic.w, ic.h, {
    left: [{ name: 'IN', y: yIN }, { name: 'EN', y: yEN }],
    right: [{ name: 'OUT', y: yOUT }],
    bottom: [{ name: 'GND', x: gx }],
  }, { title: part });

  // input: VIN flag, C1, and the tap that feeds IN
  const c1x = 100, kx = 190, tapX = 250;
  s.port(54, rail, 'VIN', 'in').text(10, rail - 14, val.vin, { cls: 'sch-net', anchor: 'start' });
  s.wire([54, rail], [tapX, rail]);
  s.dot(c1x, rail).capacitor(c1x, rail, c1x, 200).ground(c1x, 200).label(c1x, 150, 'C1', val.c1, 'left');
  s.dot(tapX, rail).wire([tapX, rail], [tapX, yIN], [lx, yIN]);

  // enable: switch K1 from VIN to EN, R1 from EN to ground
  s.dot(kx, rail).wire([kx, rail], [kx, 148]);
  s.add(`<circle class="sch-w" cx="${kx}" cy="151" r="3"/>`).add(`<circle class="sch-w" cx="${kx}" cy="189" r="3"/>`);
  s.wire([kx, 186], [kx + 14, 158]).wire([kx, 192], [kx, yEN]).wire([kx, yEN], [lx, yEN]);
  s.dot(kx, yEN).resistor(kx, yEN, kx, 330).ground(kx, 330);
  s.label(kx, 212, 'K1', 'ON / OFF', 'right');
  s.label(kx, 290, 'R1', val.r1, 'right');

  // output: OUT node with C2, and the VOUT flag
  const c2x = 640, portX = 700;
  s.wire([rx, yOUT], [portX, yOUT]);
  s.dot(c2x, yOUT);
  s.port(portX, yOUT, 'VOUT', 'out').text(portX + 56, yOUT - 14, val.vout, { cls: 'sch-net', anchor: 'end' });
  s.capacitor(c2x, yOUT, c2x, 300).ground(c2x, 300).label(c2x, 240, 'C2', val.c2, 'right');

  s.wire([gx, ic.y + ic.h + 12], [gx, gy]).ground(gx, gy);
  return s;
}
