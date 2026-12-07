// Drawings shared by the Silergy 1S battery gauges SY24621 (DS_SY24621 Rev 1.0, Figures 1 and 2) and SY62510 (DS_SY62510 Rev 1.0B, Figures 1 and 2).
// 1. gaugeApplication: the datasheet's pack-side circuit for the CSP (ball names) or the DFN (pin numbers). Capacitor, resistor and thermistor values are the figures';
//    reference designators are ours. The figures return the I2C clamps to the cell-side ground symbol (SY24621) or the pack-side one (SY62510), kept here as a text label.
// 2. esp32s3I2cWiringGauge: our own wiring for the Arduino section. The datasheets draw no particular host; what matters is that the host's ground is PACK(-), not VSS.
import { Sheet } from './lib.mjs';

const CIRCUITS = {
  csp: { bat: 'C3', ts: 'B1', reg: 'B3', vss: 'B2', gpio0: 'A1', scl: 'A3', sda: 'A2', srn: 'C1', srp: 'C2' },
  dfn: { bat: '12', bats: '11', ts: '4', reg: '10', vss: '1', gpio1: '7', gpio0: '8', scl: '5', sda: '6', srn: '2', srp: '3' },
};

export function gaugeApplication({ id, part, pkg, figure, ntc, clamp, gpio1Pullup }) {
  const p = CIRCUITS[pkg];
  const dfn = pkg === 'dfn';
  const full = `${part}${dfn ? 'SZD (DFN-12)' : 'VXS (CSP-9)'}`;
  const s = new Sheet(920, 460, {
    id,
    top: 10,
    title: `${full} pack-side application circuit`,
    desc:
      `Pack-side application circuit of the ${full} battery gauge, redrawn from Figure ${figure} of the datasheet. ` +
      `The cell's positive terminal goes to PACK(+) and, by its own wire, to the BAT pin (${p.bat}) with 0.1 µF to ground` +
      (dfn ? `, and by another wire to the BATS pin (${p.bats}) with 0.1 µF to ground. ` : '. ') +
      `A 10 kΩ NTC thermistor connects the TS pin (${p.ts}) to ground, and 2.2 µF connects REGOUT (${p.reg}) to ground. ` +
      `A sense resistor of 1 to 10 milliohm sits between the cell's negative terminal, which is the VSS pin's ground (${p.vss}), and PACK(−). ` +
      `SRP (${p.srp}) senses the cell side and SRN (${p.srn}) the pack side, each through 100 Ω, with 0.1 µF between the two pins. ` +
      `SCL (${p.scl}) and SDA (${p.sda}) each go through two 100 Ω resistors in series to the connector, with an MM3Z5V6 zener clamp from the point between them and a 4.7 kΩ pull-up to VCC at the connector side. ` +
      `GPIO0 (${p.gpio0}) has a 4.7 kΩ pull-up to VCC.` +
      (dfn ? (gpio1Pullup ? ` GPIO1 (${p.gpio1}) has a 4.7 kΩ pull-up too.` : ` GPIO1 (${p.gpio1}) is not connected.`) + ' Pin 9 is not connected and the exposed pad, 13, goes to VSS.' : ''),
  });
  const GY = 400, TOP = 34, VCC = 62, END = 850;
  const ic = { x: 340, y: 90, w: 160, h: 250 };
  const L = ic.x - 12, R = ic.x + ic.w + 12;
  const y = { bat: 120, bats: 160, ts: 220, reg: 270, vss: 320, gpio1: 112, gpio0: 142, scl: 178, sda: 214, srn: 292, srp: 326 };
  const left = [{ name: 'BAT', y: y.bat }, ...(dfn ? [{ name: 'BATS', y: y.bats }] : []), { name: 'TS', y: y.ts }, { name: 'REGOUT', y: y.reg }, { name: 'VSS', y: y.vss }];
  const right = [...(dfn ? [{ name: 'GPIO1', y: y.gpio1 }] : []), { name: 'GPIO0', y: y.gpio0 }, { name: 'SCL', y: y.scl }, { name: 'SDA', y: y.sda }, { name: 'SRN', y: y.srn }, { name: 'SRP', y: y.srp }];
  s.ic(ic.x, ic.y, ic.w, ic.h, { left, right });
  s.text(ic.x + ic.w / 2, 244, part, { cls: 'sch-ictitle', anchor: 'middle' });
  s.text(ic.x + ic.w / 2, 258, dfn ? 'SZD, DFN-12' : 'VXS, CSP-9', { cls: 'sch-val', anchor: 'middle' });
  const num = { bat: y.bat, bats: y.bats, ts: y.ts, reg: y.reg, vss: y.vss };
  for (const [k, yy] of Object.entries(num)) if (p[k]) s.text(ic.x - 3, yy - 5, p[k], { cls: 'sch-val', anchor: 'end' });
  for (const k of ['gpio1', 'gpio0', 'scl', 'sda', 'srn', 'srp']) if (p[k]) s.text(ic.x + ic.w + 3, y[k] - 5, p[k], { cls: 'sch-val', anchor: 'start' });

  // cell and PACK(+)
  const cx = 40;
  s.wire([cx, TOP], [cx, 214]);
  s.add(`<path class="sch-w" d="M${cx - 16} 214 L${cx + 16} 214"/>`).add(`<path class="sch-w" d="M${cx - 8} 224 L${cx + 8} 224"/>`);
  s.wire([cx, 224], [cx, GY]);
  s.text(cx - 20, 244, 'cell', { cls: 'sch-net', anchor: 'start' });
  s.wire([cx, TOP], [END, TOP]).port(END, TOP, 'PACK+', 'out');

  // BAT (and BATS) each by its own wire from the cell
  s.dot(88, TOP);
  s.hwire(y.bat, 88, L, dfn ? [132] : []).wire([88, TOP], [88, y.bat]);
  s.dot(108, y.bat).capacitor(108, y.bat, 108, GY).dot(108, GY).label(108, 360, 'C1', '0.1 µF', 'left');
  if (dfn) {
    s.dot(132, TOP).wire([132, TOP], [132, y.bats], [L, y.bats]);
    s.dot(165, y.bats).capacitor(165, y.bats, 165, GY).dot(165, GY).label(165, 312, 'C2', '0.1 µF', 'left');
  }
  // TS: thermistor
  s.wire([L, y.ts], [225, y.ts]).resistor(225, y.ts, 225, GY).dot(225, GY);
  s.add(`<path class="sch-w" d="M211 328 L239 296"/>`);
  s.label(225, 360, 'RT', '10 kΩ', 'left');
  s.text(209, 388, ntc, { cls: 'sch-val', anchor: 'end' });
  // REGOUT and VSS
  s.wire([L, y.reg], [290, y.reg]).capacitor(290, y.reg, 290, GY).dot(290, GY).label(290, 360, 'C3', '2.2 µF', 'left');
  s.wire([L, y.vss], [318, y.vss], [318, GY]).dot(318, GY);
  if (dfn) {
    s.wire([ic.x + 70, ic.y + ic.h], [ic.x + 70, ic.y + ic.h + 18], [318, ic.y + ic.h + 18]).dot(318, ic.y + ic.h + 18);
    s.text(ic.x + 70, ic.y + ic.h - 8, '13 pad', { cls: 'sch-pin', anchor: 'middle' });
    s.wire([ic.x + 40, ic.y - 12], [ic.x + 40, ic.y]);
    s.text(ic.x + 40, ic.y + 15, '9 NC', { cls: 'sch-pin', anchor: 'middle' });
  }

  // right side: pull-ups to VCC, series resistors and clamps
  const pu = { scl: 706, sda: 740, gpio0: 778, gpio1: 814 };
  const hasG1 = dfn && gpio1Pullup;
  s.wire([pu.scl, VCC], [END, VCC]).port(END, VCC, 'VCC', 'out');
  const pull = (x, yy, ref) => { s.dot(x, VCC).resistor(x, VCC, x, 98).wire([x, 98], [x, yy]).dot(x, yy); s.text(x + 9, 78, ref, { cls: 'sch-ref', anchor: 'start' }); };
  const crossing = (yy) => [pu.scl, pu.sda, pu.gpio0, ...(hasG1 ? [pu.gpio1] : [])].filter((x) => {
    const own = { [pu.scl]: y.scl, [pu.sda]: y.sda, [pu.gpio0]: y.gpio0, [pu.gpio1]: y.gpio1 }[x];
    return own > yy;
  });
  if (hasG1) {
    s.hwire(y.gpio1, R, END, crossing(y.gpio1)).port(END, y.gpio1, 'GPIO1', 'out');
  }
  s.hwire(y.gpio0, R, END, crossing(y.gpio0)).port(END, y.gpio0, dfn && gpio1Pullup ? 'GPIO0' : 'INT', 'out');
  s.resistor(526, y.scl, 576, y.scl).wire([R, y.scl], [526, y.scl]);
  s.resistor(526, y.sda, 576, y.sda).wire([R, y.sda], [526, y.sda]);
  s.wire([576, y.scl], [620, y.scl]).resistor(620, y.scl, 670, y.scl).hwire(y.scl, 670, END, crossing(y.scl)).port(END, y.scl, 'SCL', 'out');
  s.hwire(y.sda, 576, 620, [592]).resistor(620, y.sda, 670, y.sda).hwire(y.sda, 670, END, crossing(y.sda)).port(END, y.sda, 'SDA', 'out');
  pull(pu.scl, y.scl, 'R8');
  pull(pu.sda, y.sda, 'R9');
  pull(pu.gpio0, y.gpio0, 'R10');
  if (hasG1) pull(pu.gpio1, y.gpio1, 'R11');
  s.text(626, 234, 'R4 to R7: 100 Ω', { cls: 'sch-val', anchor: 'start' });
  s.text(626, 248, 'R8 to R' + (hasG1 ? '11' : '10') + ': 4.7 kΩ', { cls: 'sch-val', anchor: 'start' });
  // clamps from the mid points
  s.dot(592, y.scl).wire([592, y.scl], [592, 232]).diode(592, 262, 592, 232, { kind: 'zener' });
  s.dot(610, y.sda).wire([610, y.sda], [610, 232]).diode(610, 262, 610, 232, { kind: 'zener' });
  s.wire([592, 262], [610, 262]).dot(601, 262).wire([601, 262], [601, 266]).ground(601, 266);
  s.text(626, 262, 'D1, D2: MM3Z5V6', { cls: 'sch-val', anchor: 'start' });
  s.text(626, 276, 'to ' + clamp, { cls: 'sch-val', anchor: 'start' });

  // sense resistor and SRP/SRN filter
  const xp = 560, xn = 660;
  s.wire([R, y.srn], [xn, y.srn], [xn, 350]).wire([R, y.srp], [xp, y.srp], [xp, 350]);
  s.dot(xp, 350).dot(xn, 350).capacitor(xp, 350, xn, 350).label(610, 334, 'C4', '0.1 µF', 'above');
  s.resistor(xp, 350, xp, GY).resistor(xn, 350, xn, GY).label(xp, 376, 'R2', '100 Ω', 'left').label(xn, 376, 'R3', '100 Ω', 'right');
  s.wire([cx, GY], [xp, GY]).dot(xp, GY).resistor(xp, GY, xn, GY).dot(xn, GY).wire([xn, GY], [END, GY]).port(END, GY, 'PACK−', 'out');
  s;
  s.text(610, GY + 26, 'R1: 1 to 10 mΩ', { cls: 'sch-val', anchor: 'middle' });
  s.text(cx, GY + 20, 'cell − = VSS', { cls: 'sch-net', anchor: 'start' });
  return s;
}

export function esp32s3I2cWiringGauge({ id, part }) {
  const s = new Sheet(760, 400, {
    id,
    top: 20,
    title: `${part} gauge board wired to an ESP32-S3 over I2C`,
    desc:
      `Wiring for talking to an ${part} gauge circuit from an ESP32-S3 dev board. ESP32-S3 GPIO9 (SCL) and GPIO8 (SDA) each have a 4.7 kΩ pull-up to 3.3 V ` +
      `and go to the gauge circuit's SCL and SDA terminals, behind which two 100 Ω resistors in series lead to the SCL and SDA pins. ` +
      `The ESP32-S3's ground goes to PACK(−), the load side of the sense resistor, and not to the VSS pin or the cell's negative terminal. ` +
      `The gauge is powered by the cell through its own BAT pin, so the board's 3V3 feeds only the two pull-ups.`,
  });
  const mcu = { x: 10, y: 90, w: 120, h: 230 };
  s.ic(mcu.x, mcu.y, mcu.w, mcu.h, {
    right: [{ name: 'GPIO9 (SCL)', y: 150 }, { name: 'GPIO8 (SDA)', y: 190 }, { name: 'GND', y: 300 }],
    top: [{ name: '3V3', x: 70 }],
  });
  s.text(mcu.x + mcu.w / 2, 238, 'ESP32-S3', { cls: 'sch-ictitle', anchor: 'middle' });
  s.text(mcu.x + mcu.w / 2, 254, 'dev board', { cls: 'sch-val', anchor: 'middle' });
  const rail = 50;
  s.text(10, rail - 8, '3.3 V', { cls: 'sch-net', anchor: 'start' });
  s.wire([70, mcu.y - 12], [70, rail], [260, rail]);
  s.dot(200, rail).resistor(200, rail, 200, 110).wire([200, 110], [200, 190]).label(200, 80, 'R9', '4.7 kΩ', 'left');
  s.resistor(260, rail, 260, 110).wire([260, 110], [260, 150]).label(260, 80, 'R8', '4.7 kΩ', 'right');
  const ic = { x: 520, y: 110, w: 130, h: 160 };
  s.ic(ic.x, ic.y, ic.w, ic.h, {
    left: [{ name: 'SCL', y: 150 }, { name: 'SDA', y: 190 }, { name: 'VSS', y: 244 }],
  });
  s.text(ic.x + ic.w / 2 + 14, 218, part, { cls: 'sch-ictitle', anchor: 'middle' });
  s.text(ic.x + ic.w / 2 + 14, 232, 'on the cell', { cls: 'sch-val', anchor: 'middle' });
  s.hwire(150, 142, 400, [200]).dot(260, 150).resistor(400, 150, 470, 150).wire([470, 150], [ic.x - 12, 150]);
  s.wire([142, 190], [400, 190]).dot(200, 190).resistor(400, 190, 470, 190).wire([470, 190], [ic.x - 12, 190]);
  s.text(435, 136, '2 × 100 Ω', { cls: 'sch-val', anchor: 'middle' });
  s.text(435, 214, '2 × 100 Ω', { cls: 'sch-val', anchor: 'middle' });
  // grounds: VSS = cell -, then the sense resistor, then PACK(-) = host ground
  s.wire([ic.x - 12, 244], [490, 244], [490, 300]);
  s.wire([142, 300], [330, 300]).resistor(330, 300, 420, 300).wire([420, 300], [690, 300]).dot(490, 300);
  s;
  s.text(375, 326, 'R1: sense, 1 to 10 mΩ', { cls: 'sch-val', anchor: 'middle' });
  s.dot(220, 300).ground(220, 300);
  s.text(180, 350, 'PACK(−): ESP32 ground here', { cls: 'sch-net', anchor: 'middle' });
  s.text(560, 322, 'cell − (VSS)', { cls: 'sch-net', anchor: 'middle' });
  s.port(690, 300, 'cell −', 'out');
  s.text(10, 380, 'Zener clamps and the other gauge parts are as in the application circuit.', { cls: 'sch-net', anchor: 'start' });
  return s;
}
