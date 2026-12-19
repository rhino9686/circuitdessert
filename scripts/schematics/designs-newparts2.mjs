// Drawings for the LTC2944, SA59202 and SY69410B pages.
//
// 1. senseGaugeApp: the "Typical Application" of the LTC2944 (page 1) and Figure 1 of the SA59202 (page 1). Both draw the same circuit:
//    a host with three 2 kΩ pull-ups to 3.3 V on the alert, SDA and SCL lines, a 1 µF capacitor on the positive sense pin, a sense resistor
//    between that pin and the negative sense pin, and the multi-cell battery under the sense resistor.
// 2. senseGaugeWiring: our own wiring for the Arduino sections of both gauge pages (ESP32-S3, 10 kΩ pull-ups, a bench supply instead of a battery).
// 3. tcpcApplication: Figure 1 of the SY69410B (page 2), the smartphone application schematic, reduced to the part and its own components.
// 4. tcpcWiring: our own wiring for the SY69410B Arduino section.
import { Sheet } from './lib.mjs';

export function senseGaugeApp({ id, part, plus, minus, alert, rsense, range, source, figure }) {
  const s = new Sheet(780, 430, {
    id,
    top: 20,
    title: `${part} typical application`,
    desc:
      `Typical application of the ${part} battery gas gauge, redrawn from ${figure} of the datasheet. A host microcontroller has three 2 kΩ pull-up resistors to 3.3 V on the ${alert}, SDA and SCL lines, which go to the matching pins of the ${part}. ` +
      `A charger or load, drawn at the top, connects to the ${plus} pin, which has a 1 µF capacitor to ground. A ${rsense} sense resistor RSENSE connects between the ${plus} pin and the ${minus} pin. ` +
      `The ${minus} pin goes to the positive terminal of a multi-cell battery, ${range}, whose negative terminal is grounded together with the GND pin and the host.`,
  });
  const ic = { x: 330, y: 130, w: 150, h: 200 };
  const lx = ic.x - 12;
  const rx = ic.x + ic.w + 12;
  const yAl = 175, ySda = 215, ySc = 255, yP = 170, yM = 270;
  s.ic(ic.x, ic.y, ic.w, ic.h, {
    left: [{ name: alert, y: yAl }, { name: 'SDA', y: ySda }, { name: 'SCL', y: ySc }],
    right: [{ name: plus, y: yP }, { name: minus, y: yM }],
    bottom: [{ name: 'GND', x: 405 }],
  }, { title: part });
  // host
  const mcu = { x: 20, y: 130, w: 90, h: 200 };
  s.ic(mcu.x, mcu.y, mcu.w, mcu.h, {
    right: [{ name: 'GPIO', y: yAl }, { name: 'SDA', y: ySda }, { name: 'SCL', y: ySc }],
    top: [{ name: 'VDD', x: 65 }],
    bottom: [{ name: 'GND', x: 65 }],
  }, { title: 'Host µP' });
  const rail = 70;
  s.text(20, rail - 10, '3.3 V', { cls: 'sch-net', anchor: 'start' });
  s.wire([65, mcu.y - 12], [65, rail]).wire([65, rail], [250, rail]);
  const xs = [170, 210, 250];
  s.hwire(yAl, 122, lx, [xs[1], xs[2]]);
  s.hwire(ySda, 122, lx, [xs[2]]);
  s.wire([122, ySc], [lx, ySc]);
  [yAl, ySda, ySc].forEach((y, i) => {
    s.dot(xs[i], y).resistor(xs[i], y, xs[i], rail).dot(xs[i], rail);
    s.label(xs[i], 105, `R${i + 1}`, '2 kΩ', i === 0 ? 'left' : 'right');
  });
  s.wire([65, mcu.y + mcu.h + 12], [65, 380]).ground(65, 380);
  // charger / load node, 1 µF on the positive sense pin
  const xn = 600;
  s.wire([rx, yP], [xn, yP]).dot(xn - 60, yP);
  s.wire([xn - 60, yP], [xn - 60, 70], [xn + 40, 70]);
  s.text(xn - 56, 58, 'to charger and load', { cls: 'sch-net', anchor: 'start' });
  s.add(`<circle class="sch-w" cx="${xn + 44}" cy="70" r="3"/>`);
  s.dot(xn, yP).wire([xn, yP], [xn, 170]);
  s.capacitor(xn - 60, yP, xn - 60, 215).ground(xn - 60, 215).label(xn - 60, 195, 'C1', '1 µF', 'left');
  // sense resistor between the two sense pins
  s.resistor(xn, yP, xn, yM).label(xn, 220, 'RSENSE', rsense, 'right');
  s.wire([rx, yM], [xn, yM]).dot(xn, yM);
  // battery below RSENSE
  s.wire([xn, yM], [xn, 290]);
  s.capacitor(xn, 290, xn, 340, { polarized: true }).label(xn, 315, 'Multi-cell', 'battery', 'right');
  s.wire([xn, 340], [xn, 380]).ground(xn, 380);
  s.wire([405, ic.y + ic.h + 12], [405, 380]).ground(405, 380);
  s.text(20, 418, source, { cls: 'sch-val', anchor: 'start' });
  return s;
}

export function senseGaugeWiring({ id, part, plus, minus, alert, supply, rsense }) {
  const s = new Sheet(800, 490, {
    id,
    top: 20,
    title: `${part} wired to an ESP32-S3 over I2C`,
    desc:
      `Wiring for talking to a ${part} from an ESP32-S3 dev board. The board's 3V3 pin feeds only the three 10 kΩ pull-ups. ` +
      `GPIO9 (SCL) goes to the SCL pin, GPIO8 (SDA) to the SDA pin and GPIO4 to the ${alert} pin, each with a 10 kΩ pull-up to 3.3 V. ` +
      `A bench supply of ${supply} feeds the ${plus} pin, which has a 1 µF capacitor to ground, through the ${rsense} sense resistor RSENSE to the ${minus} pin; the ${minus} pin goes to a load. ` +
      `The GND pin of the ${part}, the supply return and the ESP32-S3 GND are joined.`,
  });
  const rail = 60;
  const mcu = { x: 20, y: 110, w: 130, h: 360 };
  s.ic(mcu.x, mcu.y, mcu.w, mcu.h, {
    right: [{ name: 'GPIO4', y: 175 }, { name: 'GPIO8 (SDA)', y: 215 }, { name: 'GPIO9 (SCL)', y: 255 }, { name: 'GND', y: 345 }],
    top: [{ name: '3V3', x: 85 }],
  }, { title: 'ESP32-S3', subtitle: 'dev board, 3.3 V' });
  s.text(20, rail - 10, '3.3 V', { cls: 'sch-net', anchor: 'start' });
  s.wire([85, mcu.y - 12], [85, rail]).wire([85, rail], [340, rail]);
  const ic = { x: 420, y: 110, w: 150, h: 230 };
  const lx = ic.x - 12;
  s.ic(ic.x, ic.y, ic.w, ic.h, {
    left: [{ name: alert, y: 175 }, { name: 'SDA', y: 215 }, { name: 'SCL', y: 255 }],
    right: [{ name: plus, y: 170 }, { name: minus, y: 290 }],
    bottom: [{ name: 'GND', x: 495 }],
  }, { title: part });
  const xs = [200, 270, 340];
  s.wire([162, 175], [lx, 175]);
  s.hwire(215, 162, lx, [xs[2]]);
  s.hwire(255, 162, lx, []);
  s.hwire(175, 162, lx, [xs[1], xs[2]]);
  [175, 215, 255].forEach((y, i) => {
    s.dot(xs[i], y).resistor(xs[i], y, xs[i], rail).dot(xs[i], rail);
    s.label(xs[i], 105, `RPU${i + 1}`, '10 kΩ', i === 0 ? 'left' : 'right');
  });
  s.wire([162, 345], [220, 345], [220, 440], [495, 440], [495, ic.y + ic.h + 12]);
  s.dot(495, 440).ground(495, 440);
  s.text(226, 433, 'join the grounds', { cls: 'sch-val', anchor: 'start' });
  // supply side
  const xn = 650;
  s.wire([582, 170], [720, 170]);
  s.port(720, 170, 'Supply', 'out').text(xn - 20, 140, supply, { cls: 'sch-net', anchor: 'start' });
  s.dot(615, 170).capacitor(615, 170, 615, 215).ground(615, 215).label(615, 195, 'C1', '1 µF', 'left');
  s.dot(xn, 170).resistor(xn, 170, xn, 290).label(xn, 230, 'RSENSE', rsense, 'right');
  s.wire([582, 290], [xn, 290]).dot(xn, 290).wire([xn, 290], [xn, 330]);
  s.port(xn, 335, 'Load', 'out');
  s.text(20, 485, 'The supply return is the ground at the bottom; the load returns to it too.', { cls: 'sch-val', anchor: 'start' });
  return s;
}

export function tcpcApplication({ id, part = 'SY69410B' }) {
  const s = new Sheet(950, 500, {
    id,
    top: 20,
    title: `${part} typical application`,
    desc:
      `Typical application of the ${part} USB Type-C port controller in a smartphone, redrawn from Figure 1 of the datasheet with only the part's own components. ` +
      `The Type-C connector's CC1 and CC2 pins go to the CC1 and CC2 pins of the ${part}, each with a 330 pF capacitor to ground. The connector's VBUS goes through a 4.7 kΩ resistor R4 to the VBUS pin. ` +
      `The VDD pin has a 0.1 µF capacitor C3 and the VCONN pin has a 0.1 µF capacitor C4 to ground. The SCL, SDA and INT_N pins each have a 1 kΩ pull-up resistor, R1, R2 and R3, to a 1.8 V or 3.3 V rail and go to the processor. ` +
      `The datasheet figure also shows a GPIO that drives VDD, a VCONN DC/DC converter, a charger, a PMIC and a USB 3.1 switch, which are not part of this circuit.`,
  });
  const ic = { x: 380, y: 80, w: 170, h: 360 };
  const lx = ic.x - 12;
  const rx = ic.x + ic.w + 12;
  const yVB = 130, yC1 = 330, yC2 = 370, yVD = 120, yVC = 190, ySc = 330, ySd = 370, yIn = 410;
  s.ic(ic.x, ic.y, ic.w, ic.h, {
    left: [{ name: 'VBUS', y: yVB }, { name: 'CC1', y: yC1 }, { name: 'CC2', y: yC2 }],
    right: [{ name: 'VDD', y: yVD }, { name: 'VCONN', y: yVC }, { name: 'SCL', y: ySc }, { name: 'SDA', y: ySd }, { name: 'INT_N', y: yIn }],
    bottom: [{ name: 'GND', x: 465 }],
  }, { title: part });
  // connector
  s.add('<rect class="sch-ic" x="20" y="100" width="120" height="320" rx="3"/>');
  s.text(80, 252, 'Type-C', { cls: 'sch-ictitle', anchor: 'middle' });
  s.text(80, 270, 'connector', { cls: 'sch-val', anchor: 'middle' });
  [['VBUS', yVB], ['CC1', yC1], ['CC2', yC2]].forEach(([n, y]) => {
    s.wire([140, y], [150, y]);
    s.text(132, y - 6, n, { cls: 'sch-pin', anchor: 'end' });
  });
  s.text(80, 408, 'GND', { cls: 'sch-pin', anchor: 'middle' });
  s.wire([150, yVB], [190, yVB]);
  s.resistor(190, yVB, 280, yVB).label(235, yVB, 'R4', '4.7 kΩ', 'above');
  s.wire([280, yVB], [lx, yVB]);
  s.wire([150, yC1], [lx, yC1]);
  s.hwire(yC2, 150, lx, [280]);
  s.dot(280, yC1).capacitor(280, yC1, 280, 420).ground(280, 420).label(280, 395, 'C1', '330 pF', 'left');
  s.dot(340, yC2).capacitor(340, yC2, 340, 420).ground(340, 420).label(340, 395, 'C2', '330 pF', 'right');
  s.wire([80, 420], [80, 460]).ground(80, 460);
  s.wire([465, ic.y + ic.h + 12], [465, 460]).ground(465, 460);
  // VDD and VCONN, each with 0.1 µF
  s.wire([rx, yVD], [800, yVD]).port(800, yVD, 'VDD', 'out', 56);
  s.text(866, yVD + 4, '3.0–5.5 V', { cls: 'sch-net', anchor: 'start' });
  s.dot(640, yVD).capacitor(640, yVD, 640, 155).ground(640, 155).label(640, 140, 'C3', '0.1 µF', 'right');
  s.wire([rx, yVC], [800, yVC]).port(800, yVC, 'VCONN', 'out', 56);
  s.text(866, yVC + 4, '3.3–5.5 V', { cls: 'sch-net', anchor: 'start' });
  s.dot(640, yVC).capacitor(640, yVC, 640, 225).ground(640, 225).label(640, 210, 'C4', '0.1 µF', 'right');
  // I2C pull-ups to a 1.8 V or 3.3 V rail, then to the processor
  const rail = 290;
  const xp = [620, 690, 760];
  s.text(620, rail - 8, '1.8 V or 3.3 V', { cls: 'sch-net', anchor: 'start' });
  s.wire([xp[0], rail], [xp[2], rail]);
  s.hwire(ySc, rx, 800, [xp[1], xp[2]]);
  s.hwire(ySd, rx, 800, [xp[2]]);
  s.wire([rx, yIn], [800, yIn]);
  [ySc, ySd, yIn].forEach((y, i) => {
    s.dot(xp[i], y).resistor(xp[i], y, xp[i], rail).dot(xp[i], rail);
    s.label(xp[i], i === 2 ? 318 : (rail + y) / 2 + (i === 0 ? 0 : 10), `R${i + 1}`, '1 kΩ', i === 2 ? 'right' : 'left');
  });
  [['SCL', ySc], ['SDA', ySd], ['INT_N', yIn]].forEach(([n, y]) => s.port(800, y, n, 'out', 56));
  s.text(850, 448, 'to the processor', { cls: 'sch-net', anchor: 'middle' });
  return s;
}

export function tcpcWiring({ id, part = 'SY69410B' }) {
  const s = new Sheet(960, 520, {
    id,
    top: 20,
    title: `${part} wired to an ESP32-S3 over I2C`,
    desc:
      `Wiring for talking to a ${part} from an ESP32-S3 dev board. The board's 3V3 pin feeds the VDD pin and the three 10 kΩ pull-ups, and the board's 5V pin feeds the VCONN pin. ` +
      `GPIO9 (SCL) goes to the SCL pin, GPIO8 (SDA) to the SDA pin and GPIO4 to the INT_N pin, each with a 10 kΩ pull-up to 3.3 V. ` +
      `The VDD pin and the VCONN pin each have a 0.1 µF capacitor to ground. A Type-C receptacle has its CC1 and CC2 pins joined to the CC1 and CC2 pins of the ${part}, each with a 330 pF capacitor to ground, and its VBUS pin joined through a 4.7 kΩ resistor to the VBUS pin. ` +
      `The grounds of the board, the ${part} and the receptacle are joined.`,
  });
  const mcu = { x: 20, y: 110, w: 130, h: 320 };
  s.ic(mcu.x, mcu.y, mcu.w, mcu.h, {
    right: [{ name: 'GPIO4', y: 270 }, { name: 'GPIO8 (SDA)', y: 310 }, { name: 'GPIO9 (SCL)', y: 350 }, { name: 'GND', y: 405 }],
    top: [{ name: '5V', x: 60 }, { name: '3V3', x: 110 }],
  });
  s.text(85, 165, 'ESP32-S3', { cls: 'sch-ictitle', anchor: 'middle' });
  s.text(85, 181, 'dev board', { cls: 'sch-val', anchor: 'middle' });
  const ic = { x: 540, y: 90, w: 150, h: 340 };
  const lx = ic.x - 12, rx = ic.x + ic.w + 12;
  const yVC = 130, yVD = 200, yIn = 270, ySd = 310, ySc = 350;
  s.ic(ic.x, ic.y, ic.w, ic.h, {
    left: [{ name: 'VCONN', y: yVC }, { name: 'VDD', y: yVD }, { name: 'INT_N', y: yIn }, { name: 'SDA', y: ySd }, { name: 'SCL', y: ySc }],
    right: [{ name: 'VBUS', y: 130 }, { name: 'CC1', y: 270 }, { name: 'CC2', y: 310 }],
    bottom: [{ name: 'GND', x: 615 }],
  });
  s.text(615, 160, part, { cls: 'sch-ictitle', anchor: 'middle' });
  s.text(20, 32, '5 V', { cls: 'sch-net', anchor: 'start' });
  s.text(116, 52, '3.3 V', { cls: 'sch-net', anchor: 'start' });
  s.wire([60, mcu.y - 12], [60, 40], [440, 40], [440, yVC], [lx, yVC]);
  s.wire([110, mcu.y - 12], [110, 60], [420, 60], [420, yVD], [lx, yVD]);
  s.dot(500, yVC).capacitor(500, yVC, 500, 160).ground(500, 160).label(500, 145, 'C4', '0.1 µF', 'left');
  s.dot(500, yVD).capacitor(500, yVD, 500, 230).ground(500, 230).label(500, 215, 'C3', '0.1 µF', 'left');
  // pull-ups hang from the 3.3 V line
  const xs = [220, 285, 350];
  s.hwire(yIn, 162, lx, [xs[1], xs[2]]);
  s.hwire(ySd, 162, lx, [xs[2]]);
  s.wire([162, ySc], [lx, ySc]);
  [yIn, ySd, ySc].forEach((y, i) => {
    s.dot(xs[i], y).resistor(xs[i], y, xs[i], 60).dot(xs[i], 60);
    s.label(xs[i], 115, `RPU${i + 1}`, '10 kΩ', 'right');
  });
  // Type-C receptacle
  s.add('<rect class="sch-ic" x="840" y="100" width="100" height="320" rx="3"/>');
  s.text(890, 252, 'Type-C', { cls: 'sch-ictitle', anchor: 'middle' });
  s.text(890, 270, 'receptacle', { cls: 'sch-val', anchor: 'middle' });
  s.wire([rx, 130], [740, 130]);
  s.resistor(740, 130, 810, 130).label(775, 130, 'R4', '4.7 kΩ', 'above');
  s.wire([810, 130], [840, 130]);
  s.text(832, 124, 'VBUS', { cls: 'sch-pin', anchor: 'end' });
  s.wire([rx, 270], [840, 270]);
  s.hwire(310, rx, 840, [730]);
  s.text(832, 264, 'CC1', { cls: 'sch-pin', anchor: 'end' });
  s.text(832, 304, 'CC2', { cls: 'sch-pin', anchor: 'end' });
  s.dot(730, 270).capacitor(730, 270, 730, 375).ground(730, 375).label(730, 345, 'C1', '330 pF', 'left');
  s.dot(800, 310).capacitor(800, 310, 800, 375).ground(800, 375).label(800, 345, 'C2', '330 pF', 'left');
  // grounds
  s.wire([162, 405], [200, 405], [200, 480], [890, 480], [890, 420]);
  s.wire([615, ic.y + ic.h + 12], [615, 480]).dot(615, 480).ground(615, 480);
  s.text(206, 472, 'join the grounds', { cls: 'sch-val', anchor: 'start' });
  s.text(20, 515, 'C1 and C2 are 330 pF, R4 is 4.7 kΩ and C3 and C4 are 0.1 µF, as in the application circuit.', { cls: 'sch-val', anchor: 'start' });
  return s;
}
