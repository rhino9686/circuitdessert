// TI DRV10983 (SLVSCP6H): Figure 40 ("Typical Application Schematics for DRV10983 (Top Image) and DRV10983Z (Bottom Image)", PDF page 48), the top image: the standby-mode device with the step-down regulator in buck mode.
// The figure draws a 10 uF capacitor from VCC to ground, 0.1 uF from VCP to VCC and between CPP and CPN, a 47 uH inductor from SW to VREG with a 10 uF capacitor on VREG, 1 uF on V1P8 and on V3P3, the motor on U, V and W, and the interface to a microcontroller on SCL, SDA and FG,
// with DIR and SPEED to terminals. Redrawn as a logical schematic, not in the figure's pin order. The component names are Table 11's (CVCC, CVCP, CCP, LSW-VREG, CVREG, CV1P8, CV3P3, RSCL, RSDA, RFG).
// The 4.75 kOhm pull-ups to V3P3 are Table 11's and the layout example's (Figure 43), not the figure's; the figure leaves SCL, SDA and FG open. The figure ties SWGND, GND and PGND to ground; the thermal pad (a pin with no number in the pin table, 25 in our footprint) is drawn grounded too, as the pin table says to connect it to ground.
// Table 11 also gives ratings: CVCC rated for VCC, CVCP 10 V, CCP twice VCC, CVREG 10 V, CV1P8 and CV3P3 5 V. The DRV10983Z (bottom image: a 39 ohm resistor in place of the inductor and a Zener diode across the VREG capacitor) is not drawn.
import { Sheet } from './lib.mjs';

/** The top image of Figure 40, with the interface lines to a host. */
export function drv10983Application({ id }) {
  const s = new Sheet(1000, 680, {
    top: 30,
    id,
    title: 'DRV10983 typical application',
    desc:
      'Typical application of the DRV10983 three-phase sensorless motor driver in buck mode, redrawn from the top image of Figure 40 of the datasheet. The supply VCC, 8 to 28 volts, feeds the two VCC pins with a 10 microfarad ceramic capacitor CVCC to ground and a 0.1 microfarad capacitor CVCP from VCC to the VCP pin. ' +
      'A 0.1 microfarad charge pump capacitor CCP goes between CPP and CPN. The SW pin drives a 47 microhenry inductor into the VREG pin, which has a 10 microfarad capacitor CVREG to ground and supplies 3.3 or 5 volts for external circuits. SWGND is grounded. V1P8 and V3P3 each have a 1 microfarad capacitor to ground. ' +
      'The U, V and W pins drive a three-phase brushless motor. GND, PGND and the exposed pad are grounded. A host drives the SPEED and DIR pins and connects to SCL, SDA and FG, each of which has a 4.75 kilohm pull-up resistor to V3P3 from Table 11 of the datasheet.',
  });
  const ic = { x: 420, y: 110, w: 240, h: 420 };
  const lx = ic.x - 12, rx = ic.x + ic.w + 12, top = ic.y - 12, bot = ic.y + ic.h + 12;
  const L = { VCP: 150, CPP: 195, CPN: 235, SW: 300, VREG: 345, SWGND: 385, V1P8: 425, V3P3: 465 };
  const R = { W: 140, V: 190, U: 240, SCL: 330, SDA: 370, FG: 410, SPEED: 450, DIR: 490 };
  const T = [520, 580];
  const B = [470, 520, 570, 620];
  s.ic(ic.x, ic.y, ic.w, ic.h, {
    left: Object.entries(L).map(([name, y]) => ({ name, y })),
    right: Object.entries(R).map(([name, y]) => ({ name, y })),
    top: T.map((x) => ({ name: 'VCC', x })),
    bottom: [{ name: 'GND', x: B[0] }, { name: 'PGND', x: B[1] }, { name: 'PGND', x: B[2] }, { name: 'PAD', x: B[3] }],
  }, { title: 'DRV10983', subtitle: 'HTSSOP-24 (PWP)' });

  // ---- VCC rail: port, the VCC pins, CVCC to ground, CVCP from VCC to VCP
  const vc = 70;
  s.port(120, vc, 'VCC', 'in').text(60, vc + 26, '8–28 V', { cls: 'sch-net', anchor: 'middle' });
  s.wire([120, vc], [T[1], vc]);
  s.wire([T[0], top], [T[0], vc]).wire([T[1], top], [T[1], vc]).dot(T[0], vc);
  s.dot(250, vc).capacitor(250, vc, 250, 120).ground(250, 120).label(250, 95, 'CVCC', '10 µF', 'right');
  s.dot(350, vc).capacitor(350, vc, 350, L.VCP).label(350, 112, 'CVCP', '0.1 µF', 'left');
  s.wire([lx, L.VCP], [350, L.VCP]);

  // ---- charge pump capacitor between CPP and CPN
  s.wire([lx, L.CPP], [350, L.CPP]).wire([lx, L.CPN], [350, L.CPN]);
  s.capacitor(350, L.CPP, 350, L.CPN).label(350, 205, 'CCP', '0.1 µF', 'left');

  // ---- step-down regulator in buck mode: inductor from SW to VREG, CVREG on VREG
  s.wire([lx, L.SW], [320, L.SW]);
  s.inductor(320, L.SW, 240, L.SW).label(280, L.SW, 'LSW-VREG', '47 µH', 'above');
  s.wire([240, L.SW], [240, L.VREG]).wire([lx, L.VREG], [240, L.VREG]).dot(240, L.VREG);
  s.capacitor(240, L.VREG, 240, 405).ground(240, 405).label(240, 370, 'CVREG', '10 µF', 'left');
  s.wire([240, L.VREG], [170, L.VREG]);
  s.port(170, L.VREG, 'VREG', 'in').text(124, L.VREG + 26, '3.3 or 5 V', { cls: 'sch-net', anchor: 'middle' });

  // ---- SWGND, V1P8 and V3P3
  s.wire([lx, L.SWGND], [300, L.SWGND]).ground(300, L.SWGND);
  s.wire([lx, L.V1P8], [330, L.V1P8]);
  s.capacitor(330, L.V1P8, 330, 485).ground(330, 485).label(330, 452, 'CV1P8', '1 µF', 'left');
  s.wire([lx, L.V3P3], [370, L.V3P3]);
  s.capacitor(370, L.V3P3, 370, 525).ground(370, 525).label(370, 492, 'CV3P3', '1 µF', 'right');

  // ---- ground pins and the exposed pad
  const gy = 590;
  for (const x of B) s.wire([x, bot], [x, gy]);
  s.wire([B[0], gy], [B[3], gy]).dot(B[1], gy).dot(B[2], gy);
  s.ground(545, gy).dot(545, gy);

  // ---- motor on U, V and W
  const mx = 830, my = 190;
  s.wire([rx, R.U], [mx, R.U], [mx, my - 24]);
  s.wire([rx, R.V], [mx - 24, R.V]);
  s.wire([rx, R.W], [mx, R.W], [mx, my + 24]);
  s.add(`<circle class="sch-w" cx="${mx}" cy="${my}" r="24"/>`);
  s.text(mx, my + 5, 'M', { cls: 'sch-ref', anchor: 'middle' });
  s.text(mx + 34, my + 4, 'BLDC motor', { cls: 'sch-ref' });

  // ---- host and the three pull-ups to V3P3 (SCL, SDA, FG)
  s.ic(870, 305, 100, 215, {
    left: [{ name: 'SCL', y: R.SCL }, { name: 'SDA', y: R.SDA }, { name: 'FG', y: R.FG }, { name: 'SPEED', y: R.SPEED }, { name: 'DIR', y: R.DIR }],
  });
  s.text(920, 545, 'Host', { cls: 'sch-ictitle', anchor: 'middle' });
  const rail = 285;
  const X = { SCL: 700, SDA: 760, FG: 820 };
  s.hwire(R.SCL, rx, 858, [X.SDA, X.FG]);
  s.hwire(R.SDA, rx, 858, [X.FG]);
  s.wire([rx, R.FG], [858, R.FG]).wire([rx, R.SPEED], [858, R.SPEED]).wire([rx, R.DIR], [858, R.DIR]);
  s.wire([X.SCL, rail], [X.FG, rail]).dot(X.SDA, rail);
  for (const [pin, ref] of [['SCL', 'RSCL'], ['SDA', 'RSDA'], ['FG', 'RFG']]) {
    s.dot(X[pin], R[pin]).resistor(X[pin], rail, X[pin], R[pin]).label(X[pin], (rail + R[pin]) / 2 + 8, ref, '', 'right');
  }
  s.wire([X.FG, rail], [850, rail]);
  s.port(850, rail, 'V3P3', 'out');
  s.text(X.SCL - 6, rail - 10, 'RSCL, RSDA, RFG: 4.75 kΩ each', { cls: 'sch-val', anchor: 'start' });
  return s;
}
