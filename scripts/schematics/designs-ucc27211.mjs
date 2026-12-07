// Schematic for the UCC27211 120 V half-bridge gate driver (TI), redrawn from the Typical Application (Figure 7-1, page 15, and Figure 7-2, page 16 of SLUSAT7H).
// The figures draw a 12 V supply with a capacitor on VDD, the HB-to-HS capacitor, a 100 V rail with a capacitor, the two MOSFETs and, around them, a PWM controller,
// a transformer to a "secondary side circuit" and an isolation and feedback block. None of them has a value, and the MOSFETs have no designators. This sheet keeps the half
// bridge and its capacitors and leaves out the controller, the transformer and the blocks; Q1 and Q2 are our designators. The boot diode is inside the part and is not drawn.
import { Sheet } from './lib.mjs';

/**
 * 12 V feeds VDD with a capacitor to ground; the 100 V rail feeds the drain of Q1; a capacitor joins HB to HS (the boot diode is inside the part);
 * HO drives the gate of Q1, HS joins the source of Q1 and the drain of Q2, LO drives the gate of Q2, and the source of Q2 and VSS are grounded.
 */
export function ucc27211Typical({ id }) {
  const s = new Sheet(760, 370, {
    top: 40,
    id,
    title: 'UCC27211 typical application',
    desc:
      'Typical application of the UCC27211 120 volt half-bridge gate driver, redrawn from the datasheet figures 7-1 and 7-2 without the PWM controller, transformer and secondary side, and without component values, which the figures do not give. ' +
      'The 100 volt supply goes to the drain of the high-side N-channel MOSFET Q1 and has a capacitor to ground. The 12 volt supply goes to the VDD pin, with a capacitor to ground. ' +
      'A capacitor joins the HB pin to the HS pin, which connects to the source of Q1 and the drain of the low-side N-channel MOSFET Q2; the bootstrap diode is inside the part. ' +
      'The HO pin drives the gate of Q1 and the LO pin the gate of Q2. The source of Q2 and the VSS pin go to ground. HI and LI are the two logic inputs.',
  });
  const ic = { x: 300, y: 100, w: 150, h: 210 };
  const lx = ic.x - 12, rx = ic.x + ic.w + 12;
  const yVDD = 130, yHI = 200, yLI = 240, yVSS = 280;
  const yHB = 130, yHO = 160, yHS = 230, yLO = 280;
  s.ic(ic.x, ic.y, ic.w, ic.h, {
    left: [{ name: 'VDD', y: yVDD }, { name: 'HI', y: yHI }, { name: 'LI', y: yLI }, { name: 'VSS', y: yVSS }],
    right: [{ name: 'HB', y: yHB }, { name: 'HO', y: yHO }, { name: 'HS', y: yHS }, { name: 'LO', y: yLO }],
  }, { title: 'UCC27211' });

  // 100 V rail with its capacitor, down to the drain of Q1
  const qx = 640, railY = 60;
  s.port(100, railY, '100V', 'in');
  s.wire([100, railY], [qx, railY]);
  s.dot(150, railY).capacitor(150, railY, 150, 95, { polarized: true }).ground(150, 95);

  // 12 V into VDD with a capacitor to ground
  s.port(100, yVDD, '12V', 'in');
  s.wire([100, yVDD], [lx, yVDD]);
  s.dot(180, yVDD).capacitor(180, yVDD, 180, 190).ground(180, 190);

  // HI and LI come in on the left; VSS goes to ground
  s.port(260, yHI, 'HI', 'in').wire([260, yHI], [lx, yHI]);
  s.port(260, yLI, 'LI', 'in').wire([260, yLI], [lx, yLI]);
  s.wire([lx, yVSS], [250, yVSS]).ground(250, yVSS);

  // HB, the bootstrap capacitor to HS, HO across it to the gate of Q1
  s.wire([rx, yHB], [520, yHB]).dot(520, yHB);
  s.capacitor(520, yHB, 520, yHS);
  s.dot(520, yHS);
  s.hwire(yHO, rx, 590, [520]);
  s.wire([590, yHO], [590, 180], [qx - 22, 180]);

  // Q1 (high side) and Q2 (low side); the gates face the driver
  s.wire([qx, 130], [qx, railY]).dot(qx, railY);
  s.nmosV(qx, 130, 230, { flip: true });
  s.nmosV(qx, 230, 330, { flip: true });
  s.wire([rx, yHS], [qx, yHS]).dot(qx, yHS);
  s.wire([rx, yLO], [qx - 22, 280]);
  s.ground(qx, 330);
  s.text(qx + 16, 180 + 4, 'Q1', { cls: 'sch-ref' });
  s.text(qx + 16, 280 + 4, 'Q2', { cls: 'sch-ref' });
  return s;
}
