// Schematic for the SY21664B 120 V half-bridge gate driver (Silergy), redrawn from Figure 1 on page 1 of the datasheet (Rev. 1.0A).
// The figure gives no values and names only Q1 and Q2; the capacitors and the diode are drawn without designators.
import { Sheet } from './lib.mjs';

/**
 * Typical application: Vbulk feeds the drain of Q1 and, through a capacitor, ground; 12 V feeds VCC with a capacitor to ground;
 * a diode runs from the 12 V rail to VB and a capacitor joins VB to VS; HO drives the gate of Q1, VS joins the source of Q1 and
 * the drain of Q2, LO drives the gate of Q2, and the source of Q2 and the GND pin are grounded. HIN and LIN are inputs.
 */
export function sy21664bTypical({ id }) {
  const s = new Sheet(760, 370, {
    top: 40,
    id,
    title: 'SY21664B typical application',
    desc:
      'Typical application of the SY21664B 120 volt high-side and low-side gate driver, redrawn from Figure 1 of the datasheet, which gives no component values. ' +
      'The bulk supply Vbulk goes to the drain of the high-side N-channel MOSFET Q1 and has a capacitor to ground. The 12 volt supply goes to the VCC pin, with a capacitor to ground, and through a diode to the VB pin. ' +
      'A capacitor joins the VB pin to the VS pin, which connects to the source of Q1 and the drain of the low-side N-channel MOSFET Q2. The HO pin drives the gate of Q1 and the LO pin the gate of Q2. ' +
      'The source of Q2 and the GND pin go to ground. HIN and LIN are the two logic inputs.',
  });
  const ic = { x: 300, y: 100, w: 150, h: 210 };
  const lx = ic.x - 12, rx = ic.x + ic.w + 12;
  const yVCC = 130, yHIN = 200, yLIN = 240, yGND = 280;
  const yVB = 130, yHO = 160, yVS = 230, yLO = 280;
  s.ic(ic.x, ic.y, ic.w, ic.h, {
    left: [{ name: 'VCC', y: yVCC }, { name: 'HIN', y: yHIN }, { name: 'LIN', y: yLIN }, { name: 'GND', y: yGND }],
    right: [{ name: 'VB', y: yVB }, { name: 'HO', y: yHO }, { name: 'VS', y: yVS }, { name: 'LO', y: yLO }],
  }, { title: 'SY21664B' });

  // Vbulk rail with its capacitor, down to the drain of Q1
  const qx = 640, railY = 60;
  s.port(100, railY, 'Vbulk', 'in');
  s.wire([100, railY], [qx, railY]);
  s.dot(150, railY).capacitor(150, railY, 150, 95, { polarized: true }).ground(150, 95);

  // 12 V into VCC, capacitor to ground, and the bootstrap diode up and over to VB
  s.port(100, yVCC, '12V', 'in');
  s.wire([100, yVCC], [lx, yVCC]);
  s.dot(180, yVCC).capacitor(180, yVCC, 180, 190).ground(180, 190);
  s.dot(240, yVCC).wire([240, yVCC], [240, 90]);
  s.diode(240, 90, 520, 90);
  s.wire([520, 90], [520, yVB]);

  // HIN and LIN come in to the right of the VCC capacitor; GND goes to ground
  s.port(260, yHIN, 'HIN', 'in').wire([260, yHIN], [lx, yHIN]);
  s.port(260, yLIN, 'LIN', 'in').wire([260, yLIN], [lx, yLIN]);
  s.wire([lx, yGND], [250, yGND]).ground(250, yGND);

  // VB, the bootstrap capacitor to VS, HO across it to the gate of Q1
  s.wire([rx, yVB], [520, yVB]).dot(520, yVB);
  s.capacitor(520, yVB, 520, yVS);
  s.dot(520, yVS);
  s.hwire(yHO, rx, 590, [520]);
  s.wire([590, yHO], [590, 180], [qx - 22, 180]);

  // Q1 (high side) and Q2 (low side); the gates face the driver
  s.wire([qx, 130], [qx, railY]).dot(qx, railY);
  s.nmosV(qx, 130, 230, { flip: true });
  s.nmosV(qx, 230, 330, { flip: true });
  s.wire([rx, yVS], [qx, yVS]).dot(qx, yVS);
  s.wire([rx, yLO], [qx - 22, 280]);
  s.ground(qx, 330);
  s.text(qx + 16, 180 + 4, 'Q1', { cls: 'sch-ref' });
  s.text(qx + 16, 280 + 4, 'Q2', { cls: 'sch-ref' });
  return s;
}
