// Silergy SY21643 (also listed as SY67343) three-phase sensorless sine-wave motor driver: Figure 1 ("Typical Application Circuit", page 1 of DS_SY21643 Rev.1.0), redrawn as a logical schematic, not in the figure's pin order.
// The figure draws VM with a capacitor to VCP, a decoupling capacitor on VM and GND, a capacitor between CP1 and CP2, a capacitor on V3P3, the LX inductor into VREG with a capacitor on VREG, the three phases on a motor, PGND grounded, and SDA, SCL, SP, FG and CW/CCW as arrows to a host.
// The values are the pin table's (page 2): 100 nF from VCP to VM, 100 nF between CP1 and CP2, 47 uH on LX, 10 uF / 6.3 V on VREG, 1 uF / 6.3 V on V3P3, at least 10 uF ceramic on VM. The figure has no designators and no values; C1 to C5, L1 and RFG are ours.
// RFG is not in the figure: the pin table says FG is an open-drain output that needs a pull-up resistor, and gives no value, so it goes to V3P3 without one. The datasheet does not mention pull-ups on SDA and SCL; none are drawn.
// The figure ties GND (the regulator and analog grounds, pins 5 and 8) and PGND to ground; the thermal pad (25 in our footprint, "-" in the pin table) is drawn grounded too, as the pin table says to connect it to PGND. Pin 7 is NC and not drawn.
import { Sheet } from './lib.mjs';

/** The typical application of Figure 1, with a motor on U, V and W and a host on the I2C, speed, direction and FG pins. */
export function sy21643Application({ id }) {
  const s = new Sheet(1000, 660, {
    top: 30,
    id,
    title: 'SY21643 typical application',
    desc:
      'Typical application of the SY21643 three-phase sensorless motor driver, redrawn from Figure 1 of the datasheet. The motor supply VM feeds the two VM pins, with a ceramic decoupling capacitor of at least 10 microfarads to ground and a 100 nanofarad capacitor from VM to the VCP pin. ' +
      'A 100 nanofarad charge pump capacitor goes between CP1 and CP2. The LX pin drives a 47 microhenry inductor into the VREG pin, which has a 10 microfarad capacitor to ground and supplies 3.3 or 5 volts for external circuits. The V3P3 pin has a 1 microfarad capacitor to ground. ' +
      'The U, V and W pins drive a three-phase brushless motor. The GND, PGND and exposed pad connections are grounded. A host processor drives SDA and SCL (I2C), the SP speed input and the CW/CCW direction input, and reads the open-drain FG output, which has a pull-up resistor RFG to V3P3 whose value the datasheet does not give.',
  });
  const ic = { x: 420, y: 110, w: 240, h: 420 };
  const lx = ic.x - 12, rx = ic.x + ic.w + 12, top = ic.y - 12, bot = ic.y + ic.h + 12;
  const L = { VCP: 150, CP1: 195, CP2: 235, LX: 300, VREG: 345, V3P3: 425 };
  const R = { W: 140, V: 190, U: 240, SDA: 330, SCL: 370, SP: 410, 'CW/CCW': 450, FG: 490 };
  const T = [520, 580];
  const B = [470, 520, 570, 620];
  s.ic(ic.x, ic.y, ic.w, ic.h, {
    left: Object.entries(L).map(([name, y]) => ({ name, y })),
    right: Object.entries(R).map(([name, y]) => ({ name, y })),
    top: T.map((x) => ({ name: 'VM', x })),
    bottom: [{ name: 'GND', x: B[0] }, { name: 'PGND', x: B[1] }, { name: 'PGND', x: B[2] }, { name: 'PAD', x: B[3] }],
  }, { title: 'SY21643', subtitle: 'TSSOP24E' });

  // ---- VM rail: port, the VM pins, C1 (at least 10 uF) to ground, C2 from VM to VCP
  const vm = 70;
  s.port(120, vm, 'VM', 'in').text(60, vm + 26, '5–32 V', { cls: 'sch-net', anchor: 'middle' });
  s.wire([120, vm], [T[1], vm]);
  s.wire([T[0], top], [T[0], vm]).wire([T[1], top], [T[1], vm]).dot(T[0], vm);
  s.dot(250, vm).capacitor(250, vm, 250, 120).ground(250, 120).label(250, 95, 'C1', '≥ 10 µF', 'right');
  s.dot(350, vm).capacitor(350, vm, 350, L.VCP).label(350, 112, 'C2', '100 nF', 'left');
  s.wire([lx, L.VCP], [350, L.VCP]);

  // ---- charge pump capacitor between CP1 and CP2
  s.wire([lx, L.CP1], [350, L.CP1]).wire([lx, L.CP2], [350, L.CP2]);
  s.capacitor(350, L.CP1, 350, L.CP2).label(350, 205, 'C3', '100 nF', 'left');

  // ---- step-down regulator: L1 from LX to VREG, C4 on VREG
  s.wire([lx, L.LX], [320, L.LX]);
  s.inductor(320, L.LX, 240, L.LX).label(280, L.LX, 'L1', '47 µH', 'above');
  s.wire([240, L.LX], [240, L.VREG]).wire([lx, L.VREG], [240, L.VREG]).dot(240, L.VREG);
  s.capacitor(240, L.VREG, 240, 405).ground(240, 405).label(240, 370, 'C4', '10 µF', 'left');
  s.wire([240, L.VREG], [170, L.VREG]);
  s.port(170, L.VREG, 'VREG', 'in').text(124, L.VREG + 26, '3.3 or 5 V', { cls: 'sch-net', anchor: 'middle' });

  // ---- V3P3: C5 to ground
  s.wire([lx, L.V3P3], [330, L.V3P3]);
  s.capacitor(330, L.V3P3, 330, 485).ground(330, 485).label(330, 450, 'C5', '1 µF', 'left');

  // ---- ground pins and the exposed pad
  const gy = 590;
  for (const x of B) s.wire([x, bot], [x, gy]);
  s.wire([B[0], gy], [B[3], gy]).dot(B[1], gy).dot(B[2], gy);
  s.ground(545, gy).dot(545, gy);
  s.text(545, gy + 36, 'GND (pins 5 and 8) are grounded too', { cls: 'sch-net', anchor: 'middle' });

  // ---- motor on U, V and W
  const mx = 830, my = 190;
  s.wire([rx, R.U], [mx, R.U], [mx, my - 24]);
  s.wire([rx, R.V], [mx - 24, R.V]);
  s.wire([rx, R.W], [mx, R.W], [mx, my + 24]);
  s.add(`<circle class="sch-w" cx="${mx}" cy="${my}" r="24"/>`);
  s.text(mx, my + 5, 'M', { cls: 'sch-ref', anchor: 'middle' });
  s.text(mx + 34, my + 4, 'BLDC motor', { cls: 'sch-ref' });

  // ---- host on SDA, SCL, SP, CW/CCW and FG; RFG pulls FG up to V3P3
  s.ic(790, 305, 130, 215, {
    left: [{ name: 'SDA', y: R.SDA }, { name: 'SCL', y: R.SCL }, { name: 'SP', y: R.SP }, { name: 'CW/CCW', y: R['CW/CCW'] }, { name: 'FG', y: R.FG }],
  });
  s.text(855, 545, 'Host', { cls: 'sch-ictitle', anchor: 'middle' });
  const px = 730;
  for (const y of [R.SDA, R.SCL, R.SP, R['CW/CCW']]) s.wire([rx, y], [778, y]);
  s.hwire(R.FG, rx, 778);
  s.dot(px, R.FG).resistor(px, R.FG, px, 545).label(px, 520, 'RFG', '', 'left');
  s.wire([px, 545], [px, 570]);
  s.port(px, 570, 'V3P3', 'out');
  return s;
}
