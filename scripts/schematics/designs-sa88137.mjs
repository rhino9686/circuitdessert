// Drawings for the Silergy SA88137AS22-J00 ambient light sensor and the shared I2C drawings for light sensors with the same pinout.
//
// 1. alsApplication: the "Typical Application Schematic" (Figure 1, page 1 of DS_SA88137AS22-J00 Rev. 1.0B), also used for the
//    OPT3001-Q1's Figure 8-1 (SBOS853C, page 29). The SA88137 circuit has a 10 ohm resistor and a 0.1 to 1 uF capacitor on VDD and three
//    pull-ups of 10 to 100 kohm to VBUS; the OPT3001-Q1 circuit has one bypass capacitor (100 nF in its text) and three pull-ups
//    (10 kohm typical). The host is shown only as the three net flags, as the datasheets draw a box with no parts in it.
// 2. esp32s3I2cWiringAls: our own wiring for the Arduino section. The datasheets draw no host connection, so the pull-up values,
//    the ADDR strap and the GPIOs are our choices, described on the part pages.
import { Sheet } from './lib.mjs';

export function alsApplication({
  id,
  part,
  vddRange,
  seriesRes = null, // e.g. '10 Ω' to draw the SA88137's series resistor on VDD
  capVal,
  capRef = 'C1',
  intName,
  pullVal,
  pullNote,
  addrText,
  desc,
}) {
  const s = new Sheet(790, 420, { id, top: 30, title: `${part} typical application`, desc });
  const ic = { x: 300, y: 100, w: 150, h: 260 };
  const L = ic.x - 12;
  const R = ic.x + ic.w + 12;
  const pin = { vdd: 140, addr: 280, int: 140, scl: 190, sda: 280 };
  s.ic(ic.x, ic.y, ic.w, ic.h, {
    left: [{ name: 'VDD', y: pin.vdd }, { name: 'ADDR', y: pin.addr }],
    right: [{ name: intName, y: pin.int }, { name: 'SCL', y: pin.scl }, { name: 'SDA', y: pin.sda }],
    bottom: [{ name: 'GND', x: 375 }],
  }, { title: part });
  s.wire([375, ic.y + ic.h + 12], [375, 380]).ground(375, 380);

  // supply with its bypass capacitor (and the series resistor, where the datasheet draws one)
  s.port(60, pin.vdd, 'VDD', 'in').text(14, pin.vdd + 26, vddRange, { cls: 'sch-net', anchor: 'start' });
  const nodeX = seriesRes ? 250 : 200;
  if (seriesRes) {
    s.wire([60, pin.vdd], [100, pin.vdd]).resistor(100, pin.vdd, 170, pin.vdd).label(135, pin.vdd, 'R4', seriesRes, 'above');
    s.wire([170, pin.vdd], [L, pin.vdd]);
  } else {
    s.wire([60, pin.vdd], [L, pin.vdd]);
  }
  s.dot(nodeX, pin.vdd).capacitor(nodeX, pin.vdd, nodeX, 230).ground(nodeX, 230).label(nodeX, 190, capRef, capVal, 'left');

  // address pin strapped to ground (or to VDD, as the text beside it says)
  s.wire([L, pin.addr], [240, pin.addr]).ground(240, pin.addr);
  (Array.isArray(addrText) ? addrText : [addrText]).forEach((t, i) => s.text(232, pin.addr + 34 + 14 * i, t, { cls: 'sch-val', anchor: 'end' }));

  // open-drain lines: each has its own pull-up to the bus supply and goes to the host through a net flag (staircase, so nothing crosses)
  const railY = 60;
  const cols = [
    { name: intName, y: pin.int, vx: 480, px: 510 },
    { name: 'SCL', y: pin.scl, vx: 590, px: 620 },
    { name: 'SDA', y: pin.sda, vx: 690, px: 720 },
  ];
  s.text(480, railY - 14, 'VBUS: ' + pullNote, { cls: 'sch-net', anchor: 'start' });
  s.wire([480, railY], [690, railY]);
  cols.forEach((c, i) => {
    s.wire([R, c.y], [c.px, c.y]).port(c.px, c.y, c.name, 'out');
    s.dot(c.vx, railY).dot(c.vx, c.y).resistor(c.vx, railY, c.vx, c.y).label(c.vx, (railY + c.y) / 2 + 2, `R${i + 1}`, pullVal, 'right');
  });
  return s;
}

export function esp32s3I2cWiringAls({ id, part, intName = 'INT', series = null, capVal = '0.1 µF', addr = '0x44', pullup = '4.7 kΩ' }) {
  const s = new Sheet(680, 470, {
    top: 20,
    id,
    title: `${part} wired to an ESP32-S3 over I2C`,
    desc:
      `Wiring for talking to an ${part} from an ESP32-S3 dev board. The board's 3V3 pin feeds the part's VDD${series ? ` through a ${series} resistor` : ''}, with a ${capVal} capacitor from VDD to ground, and the three pull-ups. ` +
      `ESP32-S3 GPIO9 (SCL) goes to the SCL pin, GPIO8 (SDA) to the SDA pin and GPIO4 to the ${intName} pin, each with a ${pullup} pull-up to 3.3 V. ` +
      `The ADDR pin is tied to ground, which selects the address ${addr}. The grounds of the board and the part are joined.`,
  });
  const rail = 70; // 3.3 V rail
  const ySCL = 160, ySDA = 190, yINT = 220;

  // ---- ESP32-S3 dev board (right-hand pins only)
  const mcu = { x: 10, y: 100, w: 120, h: 340 };
  s.ic(mcu.x, mcu.y, mcu.w, mcu.h, {
    right: [{ name: 'GPIO9 (SCL)', y: ySCL }, { name: 'GPIO8 (SDA)', y: ySDA }, { name: 'GPIO4', y: yINT }, { name: 'GND', y: 350 }],
    top: [{ name: '3V3', x: 70 }],
  }, { title: 'ESP32-S3', subtitle: 'dev board, 3.3 V' });
  s.text(10, rail - 8, '3.3 V', { cls: 'sch-net', anchor: 'start' });
  s.wire([70, mcu.y - 12], [70, rail]);

  // ---- the part
  const ic = { x: 440, y: 100, w: 150, h: 270 };
  s.ic(ic.x, ic.y, ic.w, ic.h, {
    left: [{ name: 'SCL', y: ySCL }, { name: 'SDA', y: ySDA }, { name: intName, y: yINT }, { name: 'ADDR', y: 310 }],
    top: [{ name: 'VDD', x: 515 }],
    bottom: [{ name: 'GND', x: 515 }],
  }, { title: part });

  // ---- 3.3 V rail to the pull-ups and to VDD (through the series resistor, if the datasheet draws one)
  const xScl = 200, xSda = 285, xInt = 370;
  if (series) {
    s.wire([70, rail], [380, rail]).resistor(380, rail, 460, rail).label(420, rail, 'R4', series, 'above');
    s.wire([460, rail], [570, rail]);
  } else {
    s.wire([70, rail], [570, rail]);
  }
  s.dot(515, rail).wire([515, rail], [515, ic.y - 12]);
  // bypass capacitor on VDD, on the part's side of the resistor
  s.capacitor(570, rail, 570, 150).ground(570, 150).label(580, 112, 'C1', capVal, 'right');

  // ---- SCL, SDA and INT, each with a pull-up to 3.3 V (wires hop over the pull-ups that cross them)
  s.hwire(ySCL, 142, 428, [xSda, xInt]);
  s.dot(xScl, ySCL).resistor(xScl, ySCL, xScl, rail).dot(xScl, rail).label(xScl, 112, 'RPU1', pullup, 'right');
  s.hwire(ySDA, 142, 428, [xInt]);
  s.dot(xSda, ySDA).resistor(xSda, ySDA, xSda, rail).dot(xSda, rail).label(xSda, 112, 'RPU2', pullup, 'right');
  s.wire([142, yINT], [428, yINT]);
  s.dot(xInt, yINT).resistor(xInt, yINT, xInt, rail).dot(xInt, rail).label(xInt, 112, 'RPU3', pullup, 'right');

  // ---- ADDR strapped low
  s.wire([428, 310], [390, 310]).ground(390, 310);
  s.text(382, 342, `address ${addr}`, { cls: 'sch-val', anchor: 'end' });

  // ---- common ground: board GND to the part's GND
  s.wire([142, 350], [200, 350], [200, 420], [515, 420], [515, ic.y + ic.h + 12]);
  s.dot(515, 420).ground(515, 420);
  s.text(206, 413, 'join the grounds', { cls: 'sch-val', anchor: 'start' });

  s.text(150, 462, `${intName} is not read by the sketch; the wire to GPIO4 is for your own use.`, { cls: 'sch-val', anchor: 'start' });
  return s;
}
