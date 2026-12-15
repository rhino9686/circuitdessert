// SA52902 (SA52902QEQ), Figure 22 ("Typical Application Schematic", DS_SA52902 Rev.1.0, PDF page 41, printed page 39): the H-bridge gate driver with four external N-channel MOSFETs Q1 to Q4, a brushed DC motor (BDC)
// and a 7 mohm shunt resistor between the half-bridge 1 midpoint and the motor. The MCU drives SCLK, SDI, SDO, nSCS, nSLEEP, nHIZ1, nHIZ2, IN1/EN, IN2/PH and the Limp input, reads nFLT and reads SO through R1 and C6.
// Redrawn as a logical schematic, not in the figure's pin order: the IC's own pins are placed where the wires run cleanly, and the figure's hatched multi-connections for GHx, SHx, GLx and SLx are drawn as one wire
// per pin. Designators and values are the figure's and its BOM's. The figure puts the shunt in the left-hand half-bridge and SP on its MOSFET side, SN on its motor side; which half-bridge (1 or 2) that is, is ours.
// L1, the reverse-polarity box and C10 to C15 are drawn as in the figure; the box is a labelled rectangle, as in the figure, because the datasheet gives no circuit for it.
import { Sheet } from './lib.mjs';

function terminal(s, x, y, text) {
  s.add(`<circle class="sch-w" cx="${x}" cy="${y}" r="3.5"/>`);
  s.text(x + 12, y + 4, text, { cls: 'sch-net', anchor: 'start' });
}

/** The brushed-DC application of Figure 22. */
export function sa52902Typical({ id }) {
  const s = new Sheet(1800, 1010, {
    top: 30,
    id,
    title: 'SA52902 typical application',
    desc:
      'Typical application of the SA52902 H-bridge gate driver, redrawn from Figure 22 of the datasheet. Four external N-channel MOSFETs Q1 to Q4 form an H-bridge with a brushed DC motor between the two half-bridge midpoints, and a 7 milliohm shunt resistor Rshunt is in series with the motor on one side. ' +
      'The battery supply goes through two groups of three capacitors, C10 to C12 and C13 to C15, and an inductor L1 of 2.2 microhenries, then a reverse polarity protection block, to the PVDD node. PVDD, the DRAIN pin and the drains of the two high-side MOSFETs are on that node, with C5 and E1 to ground. ' +
      'C3 is between VCP and PVDD and C4 is between CPH and CPL. The BRAKE pin goes to PVDD through the zener diode D1, 20 volts in the figure, and to ground through RPD, 1 megohm. ' +
      'The DVDD pin and the AREF pin are on the controller supply VCC, each with a bypass capacitor, C1 and C2. The controller drives SCLK, SDI, nSCS, nSLEEP, nHIZ1, nHIZ2, IN1/EN, IN2/PH and the Limp input, reads SDO and the open-drain nFLT output, which has the pull-up RPU, and reads the SO current amplifier output through R1 and C6. ' +
      'The gate pins GH and GL go to the MOSFET gates, SH to the midpoints, and SL to the low-side MOSFET sources, which are grounded. SP and SN go to the two ends of Rshunt, with C8 from SP to ground, C7 between SP and SN and C9 from SN to ground.',
  });
  const ic = { x: 400, y: 200, w: 460, h: 720 };
  const lx = ic.x - 12, rx = ic.x + ic.w + 12, top = ic.y - 12, bot = ic.y + ic.h + 12;
  const L = { 'DRVOFF/LIMP': 250, SCLK: 310, SDI: 350, SDO: 390, nSCS: 430, nSLEEP: 490, nHIZ1: 530, nHIZ2: 570, 'IN1/EN': 630, 'IN2/PH': 670, nFLT: 760, SO: 830 };
  const R = { BRAKE: 250, GH2: 380, SH2: 420, GL2: 460, SL2: 500, GH1: 620, SH1: 660, GL1: 700, SL1: 740, SP: 820, SN: 890 };
  const T = { DVDD: 430, CPL: 600, CPH: 660, VCP: 720, PVDD: 780, DRAIN: 840 };
  const B = { GND: 440, AGND: 520, EP: 600, AREF: 700 };
  s.ic(ic.x, ic.y, ic.w, ic.h, {
    left: Object.entries(L).map(([name, y]) => ({ name, y })),
    right: Object.entries(R).map(([name, y]) => ({ name, y })),
    top: Object.entries(T).map(([name, x]) => ({ name, x })),
    bottom: Object.entries(B).map(([name, x]) => ({ name, x })),
  }, { title: 'SA52902', subtitle: 'QFN5×5-32' });

  // ---- controller (MCU) on the left; the figure draws its VCC and ground
  const mcu = { x: 60, y: 270, w: 110, h: 590 };
  const mcuPins = [['SCLK', 310], ['MDI', 350], ['MDO', 390], ['nSCS', 430], ['GPIO', 490], ['GPIO', 530], ['GPIO', 570], ['PWM', 630], ['PWM', 670], ['GPIO', 760], ['ADC', 830]];
  s.ic(mcu.x, mcu.y, mcu.w, mcu.h, { right: mcuPins.map(([name, y]) => ({ name, y })) });
  s.text(mcu.x + mcu.w / 2, 604, 'MCU', { cls: 'sch-ictitle', anchor: 'middle' });
  s.wire([115, mcu.y], [115, 222]).port(115, 222, 'VCC', 'in');
  s.wire([115, mcu.y + mcu.h], [115, 880]).ground(115, 880);
  for (const [name, y] of mcuPins) {
    if (name === 'ADC' || y === 760) continue;
    s.wire([mcu.x + mcu.w + 12, y], [lx, y]);
  }
  s.wire([240, L['DRVOFF/LIMP']], [lx, L['DRVOFF/LIMP']]);
  s.port(240, L['DRVOFF/LIMP'], 'Limp', 'in');

  // ---- nFLT with its pull-up RPU, and SO through R1 with C6 at the ADC
  s.wire([mcu.x + mcu.w + 12, L.nFLT], [lx, L.nFLT]).dot(330, L.nFLT);
  s.resistor(330, L.nFLT, 330, 705).label(330, 732, 'RPU', '1 kΩ', 'left');
  s.wire([330, 705], [330, 696]).port(330, 696, 'VCC', 'in');
  s.wire([mcu.x + mcu.w + 12, L.SO], [250, L.SO]).dot(250, L.SO);
  s.capacitor(250, L.SO, 250, 890).ground(250, 890).label(250, 860, 'C6', '100 nF', 'left');
  s.wire([250, L.SO], [290, L.SO]);
  s.resistor(290, L.SO, 360, L.SO).label(325, L.SO, 'R1', '1 kΩ', 'above');
  s.wire([360, L.SO], [lx, L.SO]);

  // ---- DVDD and its bypass capacitor
  const vcc = 110;
  s.wire([T.DVDD, top], [T.DVDD, vcc]).wire([T.DVDD, vcc], [330, vcc]).port(330, vcc, 'VCC', 'in');
  s.dot(480, vcc).wire([T.DVDD, vcc], [480, vcc]);
  s.capacitor(480, vcc, 480, 160).ground(480, 160).label(480, 140, 'C1', '1 µF', 'right');

  // ---- charge pump: C4 between CPL and CPH, C3 between VCP and PVDD
  const cpY = 140;
  s.wire([T.CPL, top], [T.CPL, cpY]).wire([T.CPH, top], [T.CPH, cpY]);
  s.capacitor(T.CPL, cpY, T.CPH, cpY).label(630, cpY, 'C4', '100 nF', 'above');
  s.wire([T.VCP, top], [T.VCP, cpY]);
  s.capacitor(T.VCP, cpY, T.PVDD, cpY).label(750, cpY, 'C3', '1 µF', 'above');

  // ---- PVDD rail: PVDD and DRAIN pins, D1, C5, E1, the drain bus, the reverse-polarity box, L1 and the battery capacitors
  const rail = 80, busX = 1110;
  s.wire([T.PVDD, top], [T.PVDD, rail]).wire([T.DRAIN, top], [T.DRAIN, rail]);
  s.wire([T.PVDD, rail], [busX, rail]).dot(T.PVDD, cpY).dot(T.PVDD, rail).dot(T.DRAIN, rail);
  s.text(T.PVDD - 10, rail - 10, 'PVDD', { cls: 'sch-net', anchor: 'end' });
  s.dot(900, rail).dot(960, rail).dot(1040, rail).dot(busX, rail);
  s.capacitor(960, rail, 960, 130).ground(960, 130).label(960, 105, 'C5', '100 nF', 'right');
  s.capacitor(1040, rail, 1040, 130, { polarized: true }).ground(1040, 130).label(1040, 105, 'E1', '100 µF / 50 V', 'right');

  // BRAKE: D1 (anode at BRAKE, cathode at the rail) and RPD to ground
  s.wire([rx, R.BRAKE], [900, R.BRAKE]).dot(900, R.BRAKE);
  s.diode(900, R.BRAKE, 900, rail, { kind: 'zener', side: 1 });
  s.text(916, 170, 'D1', { cls: 'sch-ref' }).text(916, 184, '20 V zener', { cls: 'sch-val' });
  s.wire([900, R.BRAKE], [930, R.BRAKE]).dot(930, R.BRAKE);
  s.resistor(930, R.BRAKE, 930, 320).ground(930, 320).label(930, 285, 'RPD', '1 MΩ', 'right');

  // reverse-polarity block, L1 and the battery-side capacitors
  s.add(`<rect class="sch-ic" x="1160" y="52" width="130" height="56" rx="3"/>`);
  s.text(1225, 76, 'Reverse polarity', { cls: 'sch-pin', anchor: 'middle' }).text(1225, 94, 'protection', { cls: 'sch-pin', anchor: 'middle' });
  s.wire([busX, rail], [1160, rail]).wire([1290, rail], [1560, rail]);
  for (const [x, ref] of [[1330, 'C15'], [1370, 'C14'], [1410, 'C13']]) {
    s.dot(x, rail).capacitor(x, rail, x, 130).ground(x, 130).text(x, 170, ref, { cls: 'sch-ref', anchor: 'middle' });
  }
  s.inductor(1440, rail, 1510, rail).label(1475, rail, 'L1', '2.2 µH', 'above');
  s.wire([1510, rail], [1700, rail]);
  for (const [x, ref] of [[1560, 'C12'], [1600, 'C11'], [1640, 'C10']]) {
    s.dot(x, rail).capacitor(x, rail, x, 130).ground(x, 130).text(x, 170, ref, { cls: 'sch-ref', anchor: 'middle' });
  }
  terminal(s, 1700, rail, 'Vbattery');

  // ---- H-bridge: leg 2 (Q4 over Q3) above, leg 1 (Q1 over Q2) below; the motor between the two midpoints
  const lg = 1030, motorX = 1380;
  s.wire([busX, rail], [busX, 580]);
  // leg 2
  s.nmosV(lg, 340, 420, { flip: true }).nmosV(lg, 420, 500, { flip: true });
  s.text(lg + 16, 384, 'Q4', { cls: 'sch-ref' }).text(lg + 16, 464, 'Q3', { cls: 'sch-ref' });
  s.wire([lg, 340], [busX, 340]).dot(busX, 340);
  s.wire([rx, R.GH2], [lg - 22, R.GH2]);
  s.wire([rx, R.SH2], [lg, R.SH2]).dot(lg, R.SH2);
  s.wire([rx, R.GL2], [lg - 22, R.GL2]);
  s.wire([rx, R.SL2], [lg, R.SL2]).dot(lg, R.SL2).ground(lg, R.SL2);
  // leg 1
  s.nmosV(lg, 580, 660, { flip: true }).nmosV(lg, 660, 740, { flip: true });
  s.text(lg + 16, 624, 'Q1', { cls: 'sch-ref' }).text(lg + 16, 704, 'Q2', { cls: 'sch-ref' });
  s.wire([lg, 580], [busX, 580]).dot(busX, 580);
  s.wire([rx, R.GH1], [lg - 22, R.GH1]);
  s.wire([rx, R.SH1], [lg, R.SH1]).dot(lg, R.SH1);
  s.wire([rx, R.GL1], [lg - 22, R.GL1]);
  s.wire([rx, R.SL1], [lg, R.SL1]).dot(lg, R.SL1).ground(lg, R.SL1);
  // DRAIN is on the same node as PVDD (the bus)
  // motor between the midpoints; Rshunt in series on the half-bridge 1 side
  s.wire([lg, R.SH2], [motorX, R.SH2], [motorX, 500]);
  s.add(`<circle class="sch-w" cx="${motorX}" cy="520" r="20"/>`);
  s.text(motorX, 524, 'M', { cls: 'sch-ref', anchor: 'middle' });
  s.text(motorX + 30, 524, 'BDC', { cls: 'sch-ref' });
  s.wire([motorX, 540], [motorX, R.SH1]);
  const rsA = 1150, rsB = 1230;
  s.wire([lg, R.SH1], [rsA, R.SH1]).dot(rsA, R.SH1);
  s.resistor(rsA, R.SH1, rsB, R.SH1).label(1190, R.SH1, 'Rshunt', '7 mΩ', 'above');
  s.wire([rsB, R.SH1], [motorX, R.SH1]).dot(rsB, R.SH1);

  // ---- current shunt amplifier inputs: SP on the MOSFET side of Rshunt, SN on the motor side; C8, C7, C9
  s.wire([rx, R.SP], [rsA, R.SP], [rsA, R.SH1]);
  s.wire([rx, R.SN], [rsB, R.SN], [rsB, R.SH1]);
  s.dot(930, R.SP).capacitor(930, R.SP, 930, 790).groundUp(930, 790).label(930, 806, 'C8', '100 nF', 'right');
  s.dot(1010, R.SP).dot(1010, R.SN).capacitor(1010, R.SP, 1010, R.SN).label(1010, 855, 'C7', '10 nF', 'right');
  s.dot(1090, R.SN).capacitor(1090, R.SN, 1090, 940).ground(1090, 940).label(1090, 915, 'C9', '100 nF', 'right');

  // ---- ground pins, exposed pad and AREF
  const gy = 960;
  for (const x of [B.GND, B.AGND, B.EP]) s.wire([x, bot], [x, gy]);
  s.wire([B.GND, gy], [B.EP, gy]).dot(B.AGND, gy);
  s.ground(B.AGND, gy);
  s.wire([B.AREF, bot], [B.AREF, 960], [770, 960]).port(770, 960, 'VCC', 'out');
  s.dot(730, 960).capacitor(730, 960, 730, 1000).ground(730, 1000).label(730, 985, 'C2', '100 nF', 'right');
  return s;
}
