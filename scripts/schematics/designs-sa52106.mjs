// SA52106 (SA52106HHP), Figure 23 ("Typical Application of SA52106", DS_SA52106 Rev1.0, page 36): the six half-bridge driver with three DC motors, each between a pair of outputs, an SPI controller on four 100 ohm series resistors,
// 5 V on VDD with EN tied to it through R1, and a red LED with R2 from the 5 V rail to nFAULT, so the LED lights when nFAULT pulls low. VS is the 13.5 V rail with C1, C2 and E1.
// Redrawn as a logical schematic, not in the figure's pin order. Values and designators are the figure's and its BOM's (Rso, Rsi, Rsclk, Rcsb and R1 100 ohm, R2 10 kohm, C1 and C2 1 uF 50 V, C3 1 uF 16 V, E1 100 uF 50 V, E2 100 uF 25 V).
// The figure gives no package or part number for the LED beyond "Red LED". The six NC pins are not drawn. The figure draws one GND pin; the drawing ties the three GND pins and the exposed pad to ground.
import { Sheet } from './lib.mjs';

/** The three-motor application of Figure 23. */
export function sa52106Typical({ id }) {
  const s = new Sheet(1120, 680, {
    top: 40,
    id,
    title: 'SA52106 typical application',
    desc:
      'Typical application of the SA52106 six half-bridge motor driver, redrawn from Figure 23 of the datasheet. The six half-bridge outputs drive three DC motors, one between OUT1 and OUT2, one between OUT3 and OUT4 and one between OUT5 and OUT6. ' +
      'The VS pins go to a 13.5 volt supply with C1 and C2, 1 microfarad 50 volt ceramic capacitors, and E1, a 100 microfarad 50 volt electrolytic, to ground. The VDD pin goes to a 5 volt supply with E2, a 100 microfarad 25 volt electrolytic, and C3, a 1 microfarad 16 volt ceramic capacitor, to ground. ' +
      'EN is tied to the 5 volt supply through R1, 100 ohms. A red LED and R2, 10 kilohms, are in series from the 5 volt supply to the open-drain nFAULT pin, so the LED lights when a fault pulls nFAULT low. ' +
      'The SPI controller connects to SO, SI, SCLK and CSB through four 100 ohm series resistors, Rso, Rsi, Rsclk and Rcsb. The GND pins and the exposed pad are grounded.',
  });
  const ic = { x: 440, y: 150, w: 240, h: 420 };
  const lx = ic.x - 12, rx = ic.x + ic.w + 12, top = ic.y - 12, bot = ic.y + ic.h + 12;
  const L = { EN: 200, nFAULT: 270, SO: 340, SI: 390, SCLK: 440, CSB: 490 };
  const R = { OUT1: 220, OUT2: 280, OUT3: 340, OUT4: 400, OUT5: 460, OUT6: 520 };
  const T = { VDD: 500, VS1: 560, VS2: 610 };
  const B = [470, 520, 570, 620];
  s.ic(ic.x, ic.y, ic.w, ic.h, {
    left: Object.entries(L).map(([name, y]) => ({ name, y })),
    right: Object.entries(R).map(([name, y]) => ({ name, y })),
    top: [{ name: 'VDD', x: T.VDD }, { name: 'VS', x: T.VS1 }, { name: 'VS', x: T.VS2 }],
    bottom: [{ name: 'GND', x: B[0] }, { name: 'GND', x: B[1] }, { name: 'GND', x: B[2] }, { name: 'EP', x: B[3] }],
  }, { title: 'SA52106', subtitle: 'TSSOP24E' });

  // ---- 5 V rail: VDD, E2, C3, R1 to EN, and the LED with R2 to nFAULT
  const v5 = 90;
  s.port(130, v5, '5 V', 'in');
  s.wire([130, v5], [T.VDD, v5]);
  s.wire([T.VDD, top], [T.VDD, v5]).dot(T.VDD, v5);
  s.dot(170, v5).capacitor(170, v5, 170, 150, { polarized: true }).ground(170, 150).label(170, 120, 'E2', '100 µF / 25 V', 'left');
  s.dot(270, v5).capacitor(270, v5, 270, 150).ground(270, 150).label(270, 120, 'C3', '1 µF / 16 V', 'left');
  s.dot(380, v5).resistor(380, v5, 380, L.EN).label(380, 145, 'R1', '100 Ω', 'right');
  s.wire([380, L.EN], [lx, L.EN]);
  s.dot(320, v5).diode(320, v5, 320, 230, { kind: 'led', side: -1 });
  s.text(336, 158, 'LED', { cls: 'sch-ref' }).text(336, 171, 'red', { cls: 'sch-val' });
  s.wire([320, 230], [320, L.nFAULT]);
  s.resistor(320, L.nFAULT, 380, L.nFAULT).label(350, L.nFAULT, 'R2', '10 kΩ', 'above');
  s.wire([380, L.nFAULT], [lx, L.nFAULT]);

  // ---- SPI controller through four series resistors
  s.ic(150, 310, 80, 210, { right: [{ name: '', y: L.SO }, { name: '', y: L.SI }, { name: '', y: L.SCLK }, { name: '', y: L.CSB }] }, { title: 'SPI', subtitle: 'controller' });
  for (const [pin, ref] of [['SO', 'Rso'], ['SI', 'Rsi'], ['SCLK', 'Rsclk'], ['CSB', 'Rcsb']]) {
    const y = L[pin];
    s.wire([242, y], [330, y]);
    s.resistor(330, y, 400, y).label(365, y, ref, '100 Ω', 'above');
    s.wire([400, y], [lx, y]);
  }

  // ---- ground pins and the exposed pad
  const gy = 616;
  for (const x of B) s.wire([x, bot], [x, gy]);
  s.wire([B[0], gy], [B[3], gy]).dot(B[1], gy).dot(B[2], gy);
  s.ground(545, gy);
  s.dot(545, gy);

  // ---- VS rail: C1, C2, E1
  const vs = 90;
  s.wire([T.VS1, top], [T.VS1, vs]).wire([T.VS2, top], [T.VS2, vs]).dot(T.VS2, vs);
  s.wire([T.VS1, vs], [1030, vs]);
  s.port(1030, vs, '13.5 V', 'out');
  s.dot(740, vs).capacitor(740, vs, 740, 140).ground(740, 140).label(740, 115, 'C1', '1 µF / 50 V', 'right');
  s.dot(850, vs).capacitor(850, vs, 850, 140).ground(850, 140).label(850, 115, 'C2', '1 µF / 50 V', 'right');
  s.dot(960, vs).capacitor(960, vs, 960, 140, { polarized: true }).ground(960, 140).label(960, 115, 'E1', '100 µF / 50 V', 'right');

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
