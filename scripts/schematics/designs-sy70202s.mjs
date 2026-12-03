// Drawings for the Silergy SY70202S SSD PMIC.
//
// 1. ssdPmicApplicationS: the "Application Schematic" and BOM list on page 39 of DS_SY70202S Rev. 1.0, redrawn. Designators and values follow
//    its BOM. R0 (in series with the AVIN pin) is drawn on the datasheet's schematic but is not in its BOM. Which GPIO each pull-up serves is read
//    from the drawing: R4 to R10 go to GPIO2 to GPIO8 in order, R1 to GPIO1 (nRESET) and R2, R3 to SCL and SDA.
// 2. esp32s3I2cWiringS: our own wiring for the Arduino section. The datasheet draws no host connection, so the pull-up values and the GPIOs
//    are our choices, described on the part page.
import { Sheet, refMarkup } from './lib.mjs';

export function ssdPmicApplicationS({ id = 'sy70202s', part = 'SY70202S' } = {}) {
  const s = new Sheet(900, 690, {
    top: 14,
    id,
    title: `${part} application schematic`,
    desc:
      `Application schematic of the ${part} PMIC (four buck converters and two LDOs), redrawn from the datasheet. ` +
      `The 2.8 to 3.7 V input VIN feeds the VIN_B1 to VIN_B4 and VIN_LDO1 pins, each with its own capacitor (10 µF for the bucks, 1 µF for the LDO) to the PGND pin beside it, ` +
      `and the AVIN pin through a series resistor R0 with a 1 µF capacitor C0 to ground. ` +
      `Each buck switch pin SW_B1 to SW_B4 goes through a 0.47 µH inductor to the output, which also returns to the matching FB_B pin; each output has two 22 µF capacitors. ` +
      `LDO1 and LDO2 have 1 µF output capacitors. GPIO2 to GPIO8 are pulled up to VIN through 100 kΩ resistors, GPIO1 (nRESET) through 10 kΩ, SCL and SDA through 4.7 kΩ resistors, and AGND is grounded.`,
  });

  const ic = { x: 345, y: 30, w: 210, h: 620 };
  const lx = ic.x - 12, rx = ic.x + ic.w + 12;
  const L = [
    ['VIN_B1', 60], ['PGND12', 90], ['VIN_B2', 120], ['PGND12', 150], ['VIN_B3', 180], ['PGND34', 210], ['VIN_B4', 240], ['PGND34', 270],
    ['VIN_LDO1', 300], ['AVIN', 350], ['GPIO2', 450], ['GPIO3', 478], ['GPIO4', 506], ['GPIO5', 534], ['GPIO6', 562], ['GPIO7', 590], ['GPIO8', 618],
  ];
  const R = [
    ['SW_B1', 60], ['FB_B1', 90], ['SW_B2', 120], ['FB_B2', 150], ['SW_B3', 180], ['FB_B3', 210], ['SW_B4', 240], ['FB_B4', 270],
    ['LDO1', 300], ['LDO2', 350], ['GPIO1', 494], ['SCL', 534], ['SDA', 574], ['AGND', 614],
  ];
  s.ic(ic.x, ic.y, ic.w, ic.h, { left: L.map(([name, y]) => ({ name, y })), right: R.map(([name, y]) => ({ name, y })) }, { title: part, subtitle: 'U1' });
  for (const [t, y] of [['Buck1/Buck2 bank', 450], ['Buck3/delay bank', 478], ['Buck4/LDO1 bank', 506], ['DPSLP', 534], ['LDO2 mode', 562], ['I2C IO', 590], ['SLEEP', 618]]) {
    s.text(ic.x + 62, y + 4, t, { cls: 'sch-val' });
  }

  // ---- input rail and the decoupling capacitors on the left
  const xr = 90, xc = 250;
  s.wire([xr, 40], [xr, 420]).port(xr, 40, 'VIN', 'in');
  const caps = [['C1', 60, 90], ['C2', 120, 150], ['C3', 180, 210], ['C4', 240, 270]];
  for (const [ref, yv, yp] of caps) {
    s.dot(xr, yv).wire([xr, yv], [lx, yv]).dot(xc, yv);
    s.capacitor(xc, yv, xc, yp).dot(xc, yp).wire([xc, yp], [lx, yp]).ground(xc, yp).label(xc, (yv + yp) / 2 + 2, ref, '10 µF', 'left');
  }
  s.dot(xr, 300).wire([xr, 300], [lx, 300]).dot(xc, 300).capacitor(xc, 300, xc, 324).ground(xc, 324).label(xc, 314, 'C5', '1 µF', 'left');
  // AVIN through R0, with C0 to ground
  s.dot(xr, 350).wire([xr, 350], [125, 350]).resistor(125, 350, 155, 350).wire([155, 350], [lx, 350]).dot(xc, 350);
  s.label(140, 350, 'R0', '', 'above');
  s.capacitor(xc, 350, xc, 374).ground(xc, 374).label(xc, 364, 'C0', '1 µF', 'left');

  // ---- GPIO2 to GPIO8 pull-ups to VIN (R4 to R10, in pin order)
  s.wire([xr, 420], [310, 420]).dot(xr, 420);
  const pu = [['R10', 130, 618], ['R9', 160, 590], ['R8', 190, 562], ['R7', 220, 534], ['R6', 250, 506], ['R5', 280, 478], ['R4', 310, 450]];
  for (const [ref, x, y] of pu) {
    s.dot(x, 420).resistor(x, 420, x, y).wire([x, y], [lx, y]).dot(x, y);
    s.text(x - 9, (420 + y) / 2 + 4, ref, { cls: 'sch-ref', anchor: 'end' });
  }
  s.text(xr, 656, 'R4 to R10: 100 kΩ pull-ups to VIN', { cls: 'sch-val' });

  // ---- bucks: inductor, feedback, output capacitors
  const outs = [['L1', 'C7, C8', 'VOUT1', 60], ['L2', 'C9, C10', 'VOUT2', 120], ['L3', 'C11, C12', 'VOUT3', 180], ['L4', 'C13, C14', 'VOUT4', 240]];
  const xo = rx + 108, xk = rx + 158, xp = rx + 248;
  for (const [ind, cap, net, y] of outs) {
    s.wire([rx, y], [rx + 18, y]).inductor(rx + 18, y, rx + 78, y).wire([rx + 78, y], [xk, y]).dot(xo, y).dot(xk, y);
    s.wire([rx, y + 30], [xo, y + 30], [xo, y]);
    s.text(rx + 46, y + 22, refMarkup(ind), { cls: 'sch-ref', anchor: 'end', raw: true });
    s.text(rx + 52, y + 22, '0.47 µH', { cls: 'sch-val' });
    s.capacitor(xk, y, xk, y + 22).ground(xk, y + 22).label(xk, y + 14, cap, '2 × 22 µF', 'right');
    s.wire([xk, y], [xp, y]).text(xp + 4, y + 4, net, { cls: 'sch-net' });
  }
  // ---- LDOs
  for (const [cap, net, y] of [['C15', 'VOUT5', 300], ['C16', 'VOUT6', 350]]) {
    s.wire([rx, y], [xp, y]).dot(xk, y).capacitor(xk, y, xk, y + 22).ground(xk, y + 22).label(xk, y + 14, cap, '1 µF', 'right');
    s.text(xp + 4, y + 4, net, { cls: 'sch-net' });
  }

  // ---- GPIO1 (nRESET), SCL and SDA pull-ups and ports
  const yRail = 440, x1 = rx + 38, x2 = rx + 108, x3 = rx + 178;
  s.wire([x1, yRail], [x3, yRail]).dot(x2, yRail).text(x2 + 30, yRail - 8, 'VIN', { cls: 'sch-net', anchor: 'start' });
  s.hwire(494, rx, xp, [x2, x3]).hwire(534, rx, xp, [x3]).wire([rx, 574], [xp, 574]);
  s.dot(x1, 494).resistor(x1, yRail, x1, 494).label(x1, 468, 'R1', '10 kΩ', 'right');
  s.dot(x2, 534).wire([x2, yRail], [x2, 498]).resistor(x2, 498, x2, 534).label(x2, 518, 'R2', '4.7 kΩ', 'right');
  s.dot(x3, 574).wire([x3, yRail], [x3, 537]).resistor(x3, 537, x3, 574).label(x3, 557, 'R3', '4.7 kΩ', 'right');
  s.port(xp, 494, 'nRESET', 'out').port(xp, 534, 'SCL', 'out').port(xp, 574, 'SDA', 'out');
  s.wire([rx, 614], [rx + 18, 614]).ground(rx + 18, 614);
  return s;
}

export function esp32s3I2cWiringS({ id, part = 'SY70202S', pullup = '4.7 kΩ' }) {
  const s = new Sheet(700, 560, {
    top: 20,
    id,
    title: `${part} wired to an ESP32-S3 over I2C`,
    desc:
      `Wiring for talking to an ${part} from an ESP32-S3 dev board. The PMIC runs from its own 2.8 to 3.7 V supply VIN, which feeds the AVIN and buck input pins and, through 100 kΩ pull-ups, the GPIO5 (DPSLP) and GPIO8 (SLEEP) pins. ` +
      `ESP32-S3 GPIO9 (SCL) goes to the SCL pin and GPIO8 (SDA) to the SDA pin, each with a ${pullup} pull-up to the board's 3.3 V; GPIO4 reads the open-drain nRESET pin (GPIO1 of the PMIC), which has a 10 kΩ pull-up to the same 3.3 V. ` +
      `The grounds of the dev board and the PMIC are joined.`,
  });
  const rail = 70; // the dev board's 3.3 V rail
  const ySCL = 160, ySDA = 190, yRST = 220;

  // ---- ESP32-S3 dev board (right-hand pins only)
  const mcu = { x: 10, y: 100, w: 120, h: 380 };
  s.ic(mcu.x, mcu.y, mcu.w, mcu.h, {
    right: [{ name: 'GPIO9 (SCL)', y: ySCL }, { name: 'GPIO8 (SDA)', y: ySDA }, { name: 'GPIO4', y: yRST }, { name: 'GND', y: 440 }],
    top: [{ name: '3V3', x: 70 }],
  }, { title: 'ESP32-S3', subtitle: 'dev board, 3.3 V' });
  s.text(10, rail - 8, '3.3 V (dev board)', { cls: 'sch-net', anchor: 'start' });
  s.wire([70, mcu.y - 12], [70, rail]);

  // ---- the PMIC (only the pins this drawing uses)
  const ic = { x: 450, y: 100, w: 190, h: 330 };
  s.ic(ic.x, ic.y, ic.w, ic.h, {
    left: [{ name: 'SCL', y: ySCL }, { name: 'SDA', y: ySDA }, { name: 'GPIO1', y: yRST }, { name: 'GPIO5', y: 310 }, { name: 'GPIO8', y: 350 }],
    top: [{ name: 'AVIN', x: 545 }],
    bottom: [{ name: 'AGND, PGND', x: 545 }],
  }, { title: part, subtitle: 'U1' });
  s.text(ic.x + 62, yRST + 4, 'nRESET', { cls: 'sch-val' });
  s.text(ic.x + 62, 314, 'DPSLP', { cls: 'sch-val' });
  s.text(ic.x + 62, 354, 'SLEEP', { cls: 'sch-val' });
  s.text(ic.x + 62, ySCL + 4, 'I2C clock', { cls: 'sch-val' });
  s.text(ic.x + 62, ySDA + 4, 'I2C data', { cls: 'sch-val' });

  // ---- pull-ups to the dev board's 3.3 V
  const xScl = 205, xSda = 290, xRst = 375;
  s.wire([70, rail], [xRst + 10, rail]);
  s.hwire(ySCL, 142, 438, [xSda, xRst]);
  s.dot(xScl, ySCL).resistor(xScl, ySCL, xScl, rail).dot(xScl, rail).label(xScl, 112, 'RPU1', pullup, 'right');
  s.hwire(ySDA, 142, 438, [xRst]);
  s.dot(xSda, ySDA).resistor(xSda, ySDA, xSda, rail).dot(xSda, rail).label(xSda, 112, 'RPU2', pullup, 'right');
  s.wire([142, yRST], [438, yRST]);
  s.dot(xRst, yRST).resistor(xRst, yRST, xRst, rail).dot(xRst, rail).label(xRst, 112, 'R1', '10 kΩ', 'right');

  // ---- PMIC supply and the two pull-ups that hold SLEEP and DPSLP high
  s.wire([545, 60], [545, ic.y - 12]).port(545, 60, 'VIN', 'in').text(490, 56, '2.8 to 3.7 V, the PMIC\'s own supply', { cls: 'sch-net', anchor: 'end' });
  s.wire([300, 262], [385, 262]).port(300, 262, 'VIN', 'in').dot(340, 262).dot(385, 262);
  s.resistor(385, 262, 385, 310).label(385, 288, 'R7', '100 kΩ', 'right').wire([385, 310], [438, 310]).dot(385, 310);
  s.resistor(340, 262, 340, 350).label(340, 306, 'R10', '100 kΩ', 'left').wire([340, 350], [438, 350]).dot(340, 350);

  // ---- common ground
  s.wire([142, 440], [250, 440], [250, 490], [545, 490], [545, ic.y + ic.h + 12]);
  s.dot(545, 490).ground(545, 490);
  s.text(256, 483, 'join the grounds', { cls: 'sch-val', anchor: 'start' });
  s.text(10, 530, 'R7 and R10 as in the datasheet: GPIO5 and GPIO8 held high.', { cls: 'sch-val', anchor: 'start' });
  s.text(10, 546, 'GPIO2, 3, 4, 6 and 7 are left to your bank choice.', { cls: 'sch-val', anchor: 'start' });
  return s;
}
