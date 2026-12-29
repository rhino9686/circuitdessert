// Schematic of the Silergy SY21314 boost converter (DFN3x3-10), redrawn from the "Typical Application Circuit" (Figure 1,
// page 1 of DS_SY21314 Rev. 1.0): CIN 10 µF, L 4.7 µH, two 22 µF output capacitors, R1 200 kΩ, R2 10.5 kΩ, R3 1 MΩ and an
// ON/OFF switch on EN. Figure 1 prints no designators or diode value; the designators are ours (C1, C4 and C5 follow the
// application schematic on page 9, which draws the same circuit with a 47 µF electrolytic added and a 2.2 µH inductor) and
// D1 is "5A Schottky diode, SS54" from that page's BOM. The five NC pins are not drawn.
import { Sheet } from './lib.mjs';

export function sy21314Application({ id, part = 'SY21314' }) {
  const val = {
    vin: '3–33 V', vout: '12 V', c1: '10 µF', l1: '4.7 µH', d1: 'Schottky, SS54', c4: '22 µF', c5: '22 µF',
    r1: '200 kΩ', r2: '10.5 kΩ', r3: '1 MΩ',
  };
  const s = new Sheet(880, 396, {
    top: 50,
    id,
    title: `${part} typical application`,
    desc:
      `Typical application of the ${part} boost converter, redrawn from Figure 1 of the datasheet. The input VIN (${val.vin}) has a ${val.c1} capacitor C1 to ground and feeds the IN pin. ` +
      `A switch (ON/OFF) connects VIN to the EN pin, and a ${val.r3} resistor R3 pulls EN to ground when the switch is open. ` +
      `The inductor L1 (${val.l1}) runs from VIN to the LX pin and to the anode of a Schottky diode D1. ` +
      `The cathode of D1 is the output VOUT (${val.vout}), which has two ${val.c4} capacitors C4 and C5 to ground. ` +
      `The feedback divider is R1 (${val.r1}) from VOUT to the FB pin and R2 (${val.r2}) from FB to ground. The GND pin goes to ground.`,
  });

  const ic = { x: 330, y: 170, w: 140, h: 160 };
  const lx = ic.x - 12;
  const rx = ic.x + ic.w + 12;
  const rail = 100;
  const yIN = 200, yEN = 260;
  const yLX = 200, yFB = 260;
  const gx = 400;
  const gy = ic.y + ic.h + 30;

  s.ic(ic.x, ic.y, ic.w, ic.h, {
    left: [{ name: 'IN', y: yIN }, { name: 'EN', y: yEN }],
    right: [{ name: 'LX', y: yLX }, { name: 'FB', y: yFB }],
    bottom: [{ name: 'GND', x: gx }],
  }, { title: part });

  const c1x = 100, kx = 190, tapX = 250;
  s.port(54, rail, 'VIN', 'in').text(10, rail - 14, val.vin, { cls: 'sch-net', anchor: 'start' });
  s.wire([54, rail], [tapX, rail]);
  s.dot(c1x, rail).capacitor(c1x, rail, c1x, 200).ground(c1x, 200).label(c1x, 150, 'C1', val.c1, 'left');
  s.dot(tapX, rail).wire([tapX, rail], [tapX, yIN], [lx, yIN]);

  // enable: ON/OFF switch from VIN to EN, R3 from EN to ground
  s.dot(kx, rail).wire([kx, rail], [kx, 148]);
  s.add(`<circle class="sch-w" cx="${kx}" cy="151" r="3"/>`).add(`<circle class="sch-w" cx="${kx}" cy="189" r="3"/>`);
  s.wire([kx, 186], [kx + 14, 158]).wire([kx, 192], [kx, yEN]).wire([kx, yEN], [lx, yEN]);
  s.dot(kx, yEN).resistor(kx, yEN, kx, 340).ground(kx, 340);
  s.label(kx, 222, 'S1', 'ON / OFF', 'right');
  s.label(kx, 300, 'R3', val.r3, 'right');

  // power path: L1 from VIN to the LX node, D1 from the LX node to VOUT
  const nodeX = 520, outX = 660, c4x = 730, c5x = 790;
  s.inductor(tapX, rail, nodeX, rail).label(385, rail, 'L1', val.l1, 'above');
  s.dot(nodeX, rail).wire([rx, yLX], [nodeX, yLX], [nodeX, rail]);
  s.diode(nodeX, rail, outX, rail).label(590, rail, 'D1', val.d1, 'above');

  // output: R1/R2 divider, C4 and C5, VOUT flag
  s.dot(outX, rail).resistor(outX, rail, outX, yFB).label(outX, 180, 'R1', val.r1, 'left');
  s.dot(outX, yFB).wire([rx, yFB], [outX, yFB]);
  s.resistor(outX, yFB, outX, 350).ground(outX, 350).label(outX, 305, 'R2', val.r2, 'left');
  s.wire([outX, rail], [c5x + 20, rail]);
  s.dot(c4x, rail).capacitor(c4x, rail, c4x, 260).ground(c4x, 260).label(c4x, 180, 'C4', val.c4, 'left');
  s.dot(c5x, rail).capacitor(c5x, rail, c5x, 260).ground(c5x, 260).label(c5x, 180, 'C5', val.c5, 'right');
  s.port(c5x + 20, rail, 'VOUT', 'out').text(c5x + 76, rail - 14, val.vout, { cls: 'sch-net', anchor: 'end' });

  s.wire([gx, ic.y + ic.h + 12], [gx, gy]).dot(gx, gy).ground(gx, gy);
  return s;
}
