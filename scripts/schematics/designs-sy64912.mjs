// Drawing for the Silergy SY64912 temperature sensor: the circuit of the Application Schematic (Figure 57, page 42 of DS_SY64912 Rev 1.0) with its BOM list,
// except that R1 and R2 go to the VDDIO rail. Figure 57 labels their rail 1.0 V while VDDIO is on 1.8 V, which cannot reach the 0.7 x VDDIO input high level;
// Figure 1 (page 1) and the layout figure (page 43) both put the pull-ups on VDDIO. SA (B2) is tied to ground as in Figure 57.
// The balls are drawn in the datasheet's grid order, one column on each side of the body (column 1 on the left, column 2 on the right).
import { Sheet } from './lib.mjs';

export function sy64912Application({ id }) {
  const s = new Sheet(640, 340, {
    top: 20,
    id,
    title: 'SY64912 application schematic',
    desc:
      'Application schematic of the SY64912 temperature sensor, after Figure 57 of the datasheet with the pull-ups moved to the VDDIO rail. ' +
      'The SCL ball (A1) has a pull-up resistor R2 and the SDA ball (B1) has a pull-up resistor R1, both to the VDDIO supply of 1.8 volts that also feeds the VDDIO ball (A2). ' +
      'The VDDSPD ball (C2) is connected to a 1.8 volt supply. Capacitor C1 connects VDDIO to ground and capacitor C2 connects VDDSPD to ground. ' +
      'The SA ball (B2) and the VSS ball (C1) are connected to ground, which selects the serial address 0010111. SCL and SDA go out to the host.',
  });
  const ic = { x: 270, y: 70, w: 130, h: 200 };
  const lx = ic.x - 12, rx = ic.x + ic.w + 12;
  const yA = 100, yB = 170, yC = 240;
  s.ic(ic.x, ic.y, ic.w, ic.h, {
    left: [{ name: 'SCL', y: yA }, { name: 'SDA', y: yB }, { name: 'VSS', y: yC }],
    right: [{ name: 'VDDIO', y: yA }, { name: 'SA', y: yB }, { name: 'VDDSPD', y: yC }],
  });
  s.text(ic.x + ic.w / 2, ic.y + 62, 'SY64912', { cls: 'sch-ictitle', anchor: 'middle' });
  s.text(ic.x + ic.w / 2, ic.y + 78, 'U1', { cls: 'sch-val', anchor: 'middle' });
  for (const [t, y] of [['A1', yA], ['B1', yB], ['C1', yC]]) s.text(ic.x - 14, y - 6, t, { cls: 'sch-val', anchor: 'end' });
  for (const [t, y] of [['A2', yA], ['B2', yB], ['C2', yC]]) s.text(rx + 2, y - 6, t, { cls: 'sch-val', anchor: 'start' });

  // left: the VDDIO rail with the two pull-ups. SDA's resistor is the outer one so that SCL's wire does not cross it.
  const yRail = 50, xSDA = 100, xSCL = 200;
  s.port(56, yRail, 'VDDIO', 'in').wire([56, yRail], [xSCL, yRail]).dot(xSDA, yRail);
  s.resistor(xSCL, yRail, xSCL, yA).label(xSCL, 76, 'R2', '2 kΩ', 'right');
  s.resistor(xSDA, yRail, xSDA, yB).label(xSDA, 112, 'R1', '2 kΩ', 'left');
  s.port(170, yA, 'SCL', 'in').wire([170, yA], [lx, yA]).dot(xSCL, yA);
  s.port(56, yB, 'SDA', 'in').wire([56, yB], [lx, yB]).dot(xSDA, yB);
  s.wire([lx, yC], [230, yC], [230, 296]).ground(230, 296);

  // right: VDDIO and VDDSPD, SA to ground; C1 and C2 stand on the ground line that SA ties to
  const xC = 520, xEnd = 560;
  s.wire([rx, yA], [xEnd, yA]).dot(xC, yA).port(xEnd, yA, 'VDDIO', 'out');
  s.wire([rx, yC], [xEnd, yC]).dot(xC, yC).port(xEnd, yC, '1.8 V', 'out');
  s.wire([rx, yB], [xEnd, yB]).dot(xC, yB).ground(xEnd, yB);
  s.capacitor(xC, yA, xC, yB).label(xC, 130, 'C1', '100 nF', 'right');
  s.capacitor(xC, yB, xC, yC).label(xC, 200, 'C2', '100 nF', 'right');

  s.text(rx + 4, yB + 18, 'SA to GND:', { cls: 'sch-net', anchor: 'start' });
  s.text(rx + 4, yB + 32, 'address 0010111', { cls: 'sch-net', anchor: 'start' });
  s.text(40, 328, 'VDDIO = 1.8 V here. Figure 57 labels the pull-up rail 1.0 V; see the page text.', { cls: 'sch-net', anchor: 'start' });
  return s;
}

// Our own wiring for the Arduino section: the sensor's bus runs at 1.8 V, so a PCA9306 translator sits between it and the 3.3 V ESP32-S3.
// PCA9306 pin numbers (DCT/DCU) and the 200 kOhm and 100 pF on VREF2 and EN are from TI's PCA9306 datasheet (SCPS113O). R3 and R4 are our choice.
export function esp32s3I2cWiringSy64912({ id }) {
  const s = new Sheet(860, 440, {
    id,
    top: 20,
    title: 'SY64912 wired to an ESP32-S3 through a PCA9306 level translator',
    desc:
      'Wiring for reading an SY64912 temperature sensor from an ESP32-S3 dev board through a PCA9306 translator. On the 3.3 volt side, GPIO9 goes to SCL2 and GPIO8 to SDA2, each with a 10 kΩ pull-up, R3 and R4, to the board\'s 3.3 volts. ' +
      'VREF2 and EN are joined, pulled to 3.3 volts through R5, 200 kΩ, with C3, 100 pF, to ground. On the 1.8 volt side, SCL1 and SDA1 go to SCL and SDA of the sensor, with 2 kΩ pull-ups R2 and R1. ' +
      'A separate 1.8 volt supply feeds VREF1 and the sensor\'s VDDIO and VDDSPD. SA and VSS of the sensor, the translator ground and the board ground are joined.',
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
    left: [{ name: 'SCL2 (6)', y: 170 }, { name: 'SDA2 (5)', y: 220 }, { name: 'VREF2 (7)', y: 265 }, { name: 'EN (8)', y: 295 }],
    right: [{ name: 'SCL1 (3)', y: 170 }, { name: 'SDA1 (4)', y: 220 }, { name: 'VREF1 (2)', y: 265 }],
    bottom: [{ name: 'GND (1)', x: 425 }],
  });
  s.text(425, 134, 'PCA9306', { cls: 'sch-ictitle', anchor: 'middle' });
  const sen = { x: 690, y: 110, w: 130, h: 240 };
  s.ic(sen.x, sen.y, sen.w, sen.h, {
    left: [{ name: 'SCL (A1)', y: 170 }, { name: 'SDA (B1)', y: 220 }, { name: 'VDDIO (A2)', y: 265 }, { name: 'VDDSPD (C2)', y: 295 }, { name: 'VSS, SA', y: 320 }],
  });
  s.text(755, 134, 'SY64912', { cls: 'sch-ictitle', anchor: 'middle' });

  const rail = 50;
  s.text(10, rail - 8, '3.3 V', { cls: 'sch-net', anchor: 'start' });
  s.wire([75, mcu.y - 12], [75, rail], [310, rail]);
  [[200, 170, 'R3', '10 kΩ'], [255, 220, 'R4', '10 kΩ'], [310, 265, 'R5', '200 kΩ']].forEach(([x, y, ref, val]) => {
    if (x < 310) s.dot(x, rail);
    s.resistor(x, rail, x, 100).wire([x, 100], [x, y]).dot(x, y).label(x, 72, ref, val, 'right');
  });
  s.hwire(170, 152, tr.x - 12, [255, 310]);
  s.hwire(220, 152, tr.x - 12, [310]);
  s.wire([310, 265], [tr.x - 12, 265]);
  s.wire([310, 265], [310, 295], [tr.x - 12, 295]).dot(310, 295);
  s.wire([310, 295], [280, 295]).capacitor(280, 295, 280, 335).ground(280, 335).label(280, 315, 'C3', '100 pF', 'left');

  const L = sen.x - 12, vr = 650;
  s.text(530, rail - 8, '1.8 V (own supply)', { cls: 'sch-net', anchor: 'start' });
  s.wire([530, rail], [vr, rail], [vr, 295]).dot(vr, 265);
  [[540, 170, 'R2'], [595, 220, 'R1']].forEach(([x, y, ref]) => {
    s.dot(x, rail);
    s.resistor(x, rail, x, 100).wire([x, 100], [x, y]).dot(x, y).label(x, 72, ref, '2 kΩ', 'right');
  });
  s.hwire(170, tr.x + tr.w + 12, L, [595, vr]);
  s.hwire(220, tr.x + tr.w + 12, L, [vr]);
  s.wire([tr.x + tr.w + 12, 265], [L, 265]);
  s.wire([vr, 295], [L, 295]);
  s.wire([L, 320], [665, 320], [665, 345]).ground(665, 345);
  s.ground(425, tr.y + tr.h + 12);
  s.wire([152, 320], [180, 320]).ground(180, 320);
  s.text(10, 410, 'The sensor\'s 100 nF capacitors on VDDIO and VDDSPD are as in the application circuit.', { cls: 'sch-net', anchor: 'start' });
  return s;
}
