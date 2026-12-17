// DRV8906-Q1 (DRV89xx-Q1 datasheet SLVSEC9C): the six half-bridge driver in the independent-motor connection of Figure 142 ("Primary Application Schematic (Automotive HVAC Application)", PDF page 130).
// Figure 142 is drawn with the DRV8912-Q1 (twelve outputs, six motors); this sheet is the same circuit for the DRV8906-Q1's six outputs, so three motors, one between OUT1 and OUT2, one between OUT3 and OUT4 and one
// between OUT5 and OUT6. Which outputs are paired is ours. Redrawn as a logical schematic, not in the figure's pin order.
// Designators C1 to C5 are ours (the figure has none). The figure gives no values for the bulk capacitors or the nFAULT pull-up (RPU1); the 0.1 uF ceramics are the figure's, and the bulk minimums (10 uF on VM, 1 uF on VDD) are Table 1's. The six NC pins are not drawn.
// The figure ties the GND pins to ground; the thermal pad (25 on the PWP0024W drawing) is drawn grounded too, as the layout example (Figure 163) shows it in the ground pour.
import { Sheet } from './lib.mjs';

/** Three brushed DC motors on the three output pairs, with the regulator, SPI controller and nFAULT pull-up of Figure 142. */
export function drv8906Application({ id }) {
  const s = new Sheet(1120, 680, {
    top: 40,
    id,
    title: 'DRV8906-Q1 application with three motors',
    desc:
      'Application circuit for the DRV8906-Q1 six half-bridge motor driver, after Figure 142 of the DRV89xx-Q1 datasheet, which draws the same circuit with the twelve-output DRV8912-Q1. Three brushed DC motors are connected one between OUT1 and OUT2, one between OUT3 and OUT4 and one between OUT5 and OUT6. ' +
      'The two VM pins go to the battery supply with a bulk capacitor of at least 10 microfarads and two 0.1 microfarad ceramic capacitors to ground. A 3.3 or 5 volt regulator supplies the VDD pin, with a bulk capacitor of at least 1 microfarad and a 0.1 microfarad ceramic capacitor, and the controller. ' +
      'The open-drain nFAULT pin has a pull-up resistor RPU1 to the logic supply and goes to a controller input. The controller drives nSCS, SCLK, SDI and nSLEEP and reads SDO. The GND pins and the thermal pad are grounded.',
  });
  const ic = { x: 440, y: 150, w: 240, h: 420 };
  const lx = ic.x - 12, rx = ic.x + ic.w + 12, top = ic.y - 12, bot = ic.y + ic.h + 12;
  const L = { nFAULT: 210, nSLEEP: 270, SDO: 340, SDI: 390, SCLK: 440, nSCS: 490 };
  const R = { OUT1: 220, OUT2: 280, OUT3: 340, OUT4: 400, OUT5: 460, OUT6: 520 };
  const T = { VDD: 500, VM1: 560, VM2: 610 };
  const B = [470, 520, 570, 620];
  s.ic(ic.x, ic.y, ic.w, ic.h, {
    left: Object.entries(L).map(([name, y]) => ({ name, y })),
    right: Object.entries(R).map(([name, y]) => ({ name, y })),
    top: [{ name: 'VDD', x: T.VDD }, { name: 'VM', x: T.VM1 }, { name: 'VM', x: T.VM2 }],
    bottom: [{ name: 'GND', x: B[0] }, { name: 'GND', x: B[1] }, { name: 'GND', x: B[2] }, { name: 'PAD', x: B[3] }],
  }, { title: 'DRV8906-Q1', subtitle: 'HTSSOP-24 (PWP)' });

  // ---- logic rail from the regulator: VDD with its bulk and 0.1 uF, and RPU1 to nFAULT
  const v5 = 90;
  s.port(130, v5, 'VDD', 'in').text(84, v5 + 26, '3.3 V or 5 V', { cls: 'sch-net', anchor: 'middle' });
  s.wire([130, v5], [T.VDD, v5]);
  s.wire([T.VDD, top], [T.VDD, v5]).dot(T.VDD, v5);
  s.dot(270, v5).capacitor(270, v5, 270, 150, { polarized: true }).ground(270, 150).label(270, 134, 'C5', '≥ 1 µF', 'left');
  s.dot(340, v5).capacitor(340, v5, 340, 150).ground(340, 150).label(340, 120, 'C4', '0.1 µF', 'right');
  s.dot(400, v5).resistor(400, v5, 400, L.nFAULT).label(400, 165, 'RPU1', '', 'right');
  s.dot(400, L.nFAULT);

  // ---- controller: nSLEEP, nFAULT, SPI
  s.ic(150, 185, 90, 335, {
    right: [{ name: 'GP-I', y: L.nFAULT }, { name: 'GP-O', y: L.nSLEEP }, { name: 'GP-I', y: L.SDO }, { name: 'GP-O', y: L.SDI }, { name: 'GP-O', y: L.SCLK }, { name: 'GP-O', y: L.nSCS }],
  });
  s.text(195, 545, 'Controller', { cls: 'sch-ictitle', anchor: 'middle' });
  for (const y of Object.values(L)) s.wire([252, y], [lx, y]);

  // ---- ground pins and the thermal pad
  const gy = 616;
  for (const x of B) s.wire([x, bot], [x, gy]);
  s.wire([B[0], gy], [B[3], gy]).dot(B[1], gy).dot(B[2], gy);
  s.ground(545, gy);
  s.dot(545, gy);

  // ---- VM rail: two 0.1 uF ceramics and the bulk capacitor
  const vm = 90;
  s.wire([T.VM1, top], [T.VM1, vm]).wire([T.VM2, top], [T.VM2, vm]).dot(T.VM2, vm);
  s.wire([T.VM1, vm], [1030, vm]);
  s.port(1030, vm, 'VBAT', 'out');
  s.dot(740, vm).capacitor(740, vm, 740, 140).ground(740, 140).label(740, 115, 'C1', '0.1 µF', 'right');
  s.dot(850, vm).capacitor(850, vm, 850, 140).ground(850, 140).label(850, 115, 'C2', '0.1 µF', 'right');
  s.dot(960, vm).capacitor(960, vm, 960, 140, { polarized: true }).ground(960, 140).label(960, 115, 'C3', '≥ 10 µF', 'right');

  // ---- three DC motors, each between a pair of outputs
  const mx = 860;
  [['OUT1', 'OUT2', 'M1'], ['OUT3', 'OUT4', 'M2'], ['OUT5', 'OUT6', 'M3']].forEach(([a, b, ref]) => {
    const ya = R[a], yb = R[b], cy = (ya + yb) / 2;
    s.wire([rx, ya], [mx, ya], [mx, cy - 20]);
    s.wire([rx, yb], [mx, yb], [mx, cy + 20]);
    s.add(`<circle class="sch-w" cx="${mx}" cy="${cy}" r="20"/>`);
    s.text(mx, cy + 5, 'M', { cls: 'sch-ref', anchor: 'middle' });
    s.text(mx + 30, cy + 4, `${ref}  DC motor`, { cls: 'sch-ref' });
  });
  return s;
}
