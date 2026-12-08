// Drawings for the TI TMP139 DDR5 temperature sensor.
// tmp139Application: Figure 8-1 "Typical Connections" (SNIS217C page 47): two sensors on an SPD hub's local bus, one with SA on VDDSPD and one with SA on ground,
// VDDIO = 1.0 V and VDDSPD = 1.8 V, the pull-up inside the hub. The 0.01 uF capacitors are from sections 8.3 and 8.4; Figure 8-1 does not draw them.
// The pins are on the sides the figure uses (VDDIO, SDA, SCL left; VDDSPD, SA, VSS right).
// esp32s3I2cWiringTmp139: our own wiring for the Arduino section, with a TCA9517 translator (SCPS242D) between the 3.3 V board (B side) and the 1.0 V sensor (A side).
import { Sheet } from './lib.mjs';

export function tmp139Application({ id }) {
  const s = new Sheet(800, 480, {
    top: 20,
    id,
    title: 'TMP139 typical connections',
    desc:
      'Application schematic of two TMP139 temperature sensors, redrawn from Figure 8-1 of the datasheet. An SPD hub drives the local sideband bus: LSCL goes to the SCL ball (A1) of both sensors and LSDA to the SDA ball (B1) of both. ' +
      'The only pull-up resistor is inside the hub, from LSDA to the 1.0 volt supply, which also feeds both VDDIO balls (A2). Both VDDSPD balls (C2) are on 1.8 volts. ' +
      'The SA ball (B2) of the upper sensor U1 is tied to VDDSPD and that of the lower sensor U2 to ground, which gives them different addresses. Both VSS balls (C1) are grounded. ' +
      'Each supply ball has a 0.01 microfarad capacitor to ground, C1 to C4, taken from the datasheet text.',
  });
  const x = 320, w = 180, lx = x - 12, rx = x + w + 12;
  const units = [
    { y: 70, yv: 95, yd: 130, yc: 165, ref: 'U1', addr: 'SA to VDDSPD: address 0110111' },
    { y: 270, yv: 295, yd: 330, yc: 365, ref: 'U2', addr: 'SA to GND: address 0010111' },
  ];
  for (const u of units) {
    s.ic(x, u.y, w, 120, {
      left: [{ name: 'VDDIO (A2)', y: u.yv }, { name: 'SDA (B1)', y: u.yd }, { name: 'SCL (A1)', y: u.yc }],
      right: [{ name: 'VDDSPD (C2)', y: u.yv }, { name: 'SA (B2)', y: u.yd }, { name: 'VSS (C1)', y: u.yc }],
    });
    s.text(x + w / 2, u.y + 112, `TMP139  ${u.ref}`, { cls: 'sch-ictitle', anchor: 'middle' });
    s.text(x + w / 2, u.y + 138, u.addr, { cls: 'sch-net', anchor: 'middle' });
  }
  const [a, b] = units;

  // SPD hub with its internal pull-up on LSDA
  s.ic(20, 300, 90, 110, { right: [{ name: 'LSDA', y: b.yd }, { name: 'LSCL', y: b.yc }] });
  s.text(65, 394, 'SPD hub', { cls: 'sch-ictitle', anchor: 'middle' });

  // 1.0 V rail
  const xV = 290, xP = 150, yTop = 40;
  s.text(150, yTop - 8, 'VDDIO = 1.0 V', { cls: 'sch-net', anchor: 'start' });
  s.wire([xP, yTop], [xV, yTop]).dot(xV, yTop);
  s.wire([xV, yTop], [xV, b.yv]).dot(xV, a.yv);
  s.wire([xV, a.yv], [lx, a.yv]);
  s.wire([xV, b.yv], [lx, b.yv]);
  s.resistor(xP, yTop, xP, 100).wire([xP, 100], [xP, b.yd]).dot(xP, b.yd).label(xP, 70, 'in hub', '', 'left');

  // bus: LSDA and LSCL, with the branches up to U1
  const xD = 255, xC = 225;
  s.hwire(b.yd, 122, lx, [xC]).dot(xD, b.yd);
  s.wire([122, b.yc], [lx, b.yc]).dot(xC, b.yc);
  s.wire([xD, b.yd], [xD, a.yd]).hwire(a.yd, xD, lx, [xV]);
  s.wire([xC, b.yc], [xC, a.yc]).hwire(a.yc, xC, lx, [xV]);

  // 1.8 V rail, SA straps and grounds
  const xS = 540, xG = 570, xEnd = 700;
  s.text(580, yTop - 8, 'VDDSPD = 1.8 V', { cls: 'sch-net', anchor: 'start' });
  s.wire([xS, yTop], [xEnd, yTop]);
  s.wire([xS, yTop], [xS, a.yd]).dot(xS, a.yv);
  s.wire([rx, a.yv], [xS, a.yv]);
  s.wire([rx, a.yd], [xS, a.yd]);
  // U2's VDDSPD from the same rail, routed outside the capacitors
  s.wire([xEnd, yTop], [xEnd, 240], [xS, 240], [xS, b.yv]);
  s.wire([rx, b.yv], [xS, b.yv]);
  // grounds
  s.wire([rx, a.yc], [xG, a.yc]).ground(xG, a.yc);
  s.wire([rx, b.yd], [xG, b.yd], [xG, b.yc]);
  s.wire([rx, b.yc], [xG, b.yc]).dot(xG, b.yc).ground(xG, b.yc);

  // decoupling, drawn apart so the wiring above stays readable
  const caps = [[610, 'C1', 'U1 VDDIO'], [662, 'C2', 'U1 VDDSPD'], [714, 'C3', 'U2 VDDIO'], [766, 'C4', 'U2 VDDSPD']];
  for (const [cx, ref, net] of caps) {
    s.capacitor(cx, 400, cx, 430).ground(cx, 430);
    s.text(cx, 392, ref, { cls: 'sch-ref', anchor: 'middle' });
    s.text(cx, 465, net.split(' ')[0], { cls: 'sch-val', anchor: 'middle' });
    s.text(cx, 477, net.split(' ')[1], { cls: 'sch-val', anchor: 'middle' });
  }
  s.text(688, 372, '0.01 µF, supply ball to GND', { cls: 'sch-net', anchor: 'middle' });
  return s;
}

export function esp32s3I2cWiringTmp139({ id }) {
  const s = new Sheet(860, 440, {
    id,
    top: 20,
    title: 'TMP139 wired to an ESP32-S3 through a TCA9517 level translator',
    desc:
      'Wiring for reading a TMP139 temperature sensor from an ESP32-S3 dev board through a TCA9517 translator. On the 3.3 volt B side, GPIO9 goes to SCLB (pin 7) and GPIO8 to SDAB (pin 6), each with a 10 kΩ pull-up, R3 and R4, to the board\'s 3.3 volts, which also feeds VCCB (pin 8) and EN (pin 5). ' +
      'On the 1.0 volt A side, SCLA (pin 2) and SDAA (pin 3) go to SCL and SDA of the sensor, with 2 kΩ pull-ups R2 and R1. A separate 1.0 volt supply feeds VCCA (pin 1) and the sensor\'s VDDIO, and a separate 1.8 volt supply feeds VDDSPD. ' +
      'SA and VSS of the sensor, the translator ground (pin 4) and the board ground are joined.',
  });
  const mcu = { x: 10, y: 110, w: 130, h: 240 };
  s.ic(mcu.x, mcu.y, mcu.w, mcu.h, {
    right: [{ name: 'GPIO9 (SCL)', y: 170 }, { name: 'GPIO8 (SDA)', y: 220 }, { name: 'GND', y: 320 }],
    top: [{ name: '3V3', x: 75 }],
  });
  s.text(75, 272, 'ESP32-S3', { cls: 'sch-ictitle', anchor: 'middle' });
  s.text(75, 288, 'dev board', { cls: 'sch-val', anchor: 'middle' });
  const tr = { x: 360, y: 110, w: 130, h: 240 };
  s.ic(tr.x, tr.y, tr.w, tr.h, {
    left: [{ name: 'SCLB (7)', y: 170 }, { name: 'SDAB (6)', y: 220 }, { name: 'VCCB (8)', y: 265 }, { name: 'EN (5)', y: 295 }],
    right: [{ name: 'SCLA (2)', y: 170 }, { name: 'SDAA (3)', y: 220 }, { name: 'VCCA (1)', y: 265 }],
    bottom: [{ name: 'GND (4)', x: 425 }],
  });
  s.text(425, 134, 'TCA9517', { cls: 'sch-ictitle', anchor: 'middle' });
  const sen = { x: 690, y: 110, w: 130, h: 240 };
  s.ic(sen.x, sen.y, sen.w, sen.h, {
    left: [{ name: 'SCL (A1)', y: 170 }, { name: 'SDA (B1)', y: 220 }, { name: 'VDDIO (A2)', y: 265 }, { name: 'VDDSPD (C2)', y: 295 }, { name: 'VSS, SA', y: 320 }],
  });
  s.text(755, 134, 'TMP139', { cls: 'sch-ictitle', anchor: 'middle' });

  const rail = 50;
  s.text(10, rail - 8, '3.3 V', { cls: 'sch-net', anchor: 'start' });
  s.wire([75, mcu.y - 12], [75, rail], [310, rail]);
  [[200, 170, 'R3'], [255, 220, 'R4']].forEach(([x, y, ref]) => {
    s.dot(x, rail);
    s.resistor(x, rail, x, 100).wire([x, 100], [x, y]).dot(x, y).label(x, 72, ref, '10 kΩ', 'right');
  });
  s.hwire(170, 152, tr.x - 12, [255, 310]);
  s.hwire(220, 152, tr.x - 12, [310]);
  s.wire([310, rail], [310, 295], [tr.x - 12, 295]).dot(310, 265);
  s.wire([310, 265], [tr.x - 12, 265]);

  const L = sen.x - 12, vr = 650;
  s.text(520, rail - 8, '1.0 V (own supply)', { cls: 'sch-net', anchor: 'start' });
  s.wire([530, rail], [vr, rail], [vr, 265]).dot(vr, 265);
  [[540, 170, 'R2'], [595, 220, 'R1']].forEach(([x, y, ref]) => {
    s.dot(x, rail);
    s.resistor(x, rail, x, 100).wire([x, 100], [x, y]).dot(x, y).label(x, 72, ref, '2 kΩ', 'right');
  });
  s.hwire(170, tr.x + tr.w + 12, L, [595, vr]);
  s.hwire(220, tr.x + tr.w + 12, L, [vr]);
  s.wire([tr.x + tr.w + 12, 265], [L, 265]);
  s.wire([L, 295], [560, 295]);
  s.text(520, 288, '1.8 V', { cls: 'sch-net', anchor: 'start' });
  s.wire([L, 320], [665, 320], [665, 345]).ground(665, 345);
  s.ground(425, tr.y + tr.h + 12);
  s.wire([152, 320], [180, 320]).ground(180, 320);
  s.text(10, 410, 'Not drawn: 0.01 µF on the sensor\'s VDDIO and VDDSPD, and 0.1 µF on VCCA and VCCB of the translator.', { cls: 'sch-net', anchor: 'start' });
  return s;
}
