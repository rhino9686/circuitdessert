// DRV8706-Q1, Figure 8-1 ("DRV8706-Q1 Typical Application", SLLSFA7A, PDF page 54): the H-bridge gate driver with four external N-channel MOSFETs, a brushed DC motor (BDC) and a shunt resistor in line with the motor,
// between the half-bridge 1 midpoint (SH1) and the motor, with SP on the MOSFET side and SN on the motor side. The controller drives nSLEEP, nSCS/GAIN, SCLK/VDS, SDI/IDRIVE (its MDO), DRVOFF, IN1/EN and IN2/PH (two PWM outputs),
// reads SDO/MODE (its MDI) and nFAULT, and samples SO on an ADC input. nHIZ1 and nHIZ2 are tied to ground, as the figure draws them (H-bridge control, where they are unused). RSVD is left open.
// Redrawn as a logical schematic, not in the figure's pin order. Values are the figure's: 1 uF on DVDD, 1 uF from VCP to PVDD, 0.1 uF from CPH to CPL, 0.1 uF on PVDD, 0.1 uF on AREF; the bulk capacitors, RPU and RSHUNT have
// no values in the figure. The figure also runs a line from VCP to the reverse-polarity block (VCP can bias a reverse-polarity MOSFET's gate); it is left out here because it would cross the PVDD, DRAIN and drain-bus wires, and the
// page says so. The block is a labelled rectangle, as in the figure, because the datasheet gives no circuit.
// The figure numbers the power pad "0" (PPAD); the RHB0032T drawing numbers it 33, which this sheet uses. Designators C1 to C5 and Q1 to Q4 are ours.
import { Sheet } from './lib.mjs';

function terminal(s, x, y, text) {
  s.add(`<circle class="sch-w" cx="${x}" cy="${y}" r="3.5"/>`);
  s.text(x + 12, y + 4, text, { cls: 'sch-net', anchor: 'start' });
}

/** The brushed-DC application of Figure 8-1. */
export function drv8706Application({ id }) {
  const s = new Sheet(1560, 1040, {
    top: 30,
    id,
    title: 'DRV8706-Q1 typical application',
    desc:
      'Typical application of the DRV8706-Q1 H-bridge gate driver, redrawn from Figure 8-1 of the datasheet. Four external N-channel MOSFETs, Q1 and Q2 in half-bridge 1 and Q3 and Q4 in half-bridge 2, form an H-bridge with a brushed DC motor between the two midpoints, and a shunt resistor in series with the motor on the half-bridge 1 side. ' +
      'The battery goes through a reverse polarity protection block to the PVDD rail, which feeds the PVDD pin, the DRAIN pin and the high-side MOSFET drains, with a 0.1 microfarad ceramic capacitor and two bulk capacitors to ground. ' +
      'A 1 microfarad capacitor C2 goes between VCP and PVDD, and a 0.1 microfarad flying capacitor C3 between CPH and CPL. The figure also runs a line from VCP to the reverse polarity block, which is not drawn here. ' +
      'DVDD and AREF are on the controller supply VCC, with 1 microfarad (C1) and 0.1 microfarad (C5) to ground. The controller drives nSLEEP, nSCS, SCLK, SDI, DRVOFF, IN1/EN and IN2/PH, reads SDO and nFAULT, which has a pull-up RPU to VCC, and samples the amplifier output SO with an ADC. nHIZ1 and nHIZ2 are grounded. ' +
      'GH and GL go to the MOSFET gates, SH to the midpoints and SL to the low-side sources, which are grounded. SP and SN go to the two ends of the shunt. GND, AGND and the exposed pad are grounded; RSVD is open.',
  });
  const ic = { x: 400, y: 200, w: 420, h: 700 };
  const lx = ic.x - 12, rx = ic.x + ic.w + 12, top = ic.y - 12, bot = ic.y + ic.h + 12;
  const L = { nSLEEP: 250, 'nSCS/GAIN': 320, 'SCLK/VDS': 360, 'SDI/IDRIVE': 400, 'SDO/MODE': 440, DRVOFF: 510, 'IN1/EN': 570, nHIZ1: 610, 'IN2/PH': 650, nHIZ2: 690, nFAULT: 760, SO: 840 };
  const R = { GH2: 380, SH2: 420, GL2: 460, SL2: 500, GH1: 620, SH1: 660, GL1: 700, SL1: 740, SP: 820, SN: 870 };
  const T = { DVDD: 430, CPL: 560, CPH: 620, VCP: 680, PVDD: 740, DRAIN: 790 };
  const B = { GND: 470, AGND: 540, RSVD: 610, EP: 680, AREF: 750 };
  s.ic(ic.x, ic.y, ic.w, ic.h, {
    left: Object.entries(L).map(([name, y]) => ({ name, y })),
    right: Object.entries(R).map(([name, y]) => ({ name, y })),
    top: Object.entries(T).map(([name, x]) => ({ name, x })),
    bottom: Object.entries(B).map(([name, x]) => ({ name, x })),
  }, { title: 'DRV8706-Q1', subtitle: 'VQFN-32 (RHB)' });

  // ---- controller on the left
  const mcu = { x: 60, y: 220, w: 110, h: 660 };
  const mcuPins = [['GP-O', 250], ['nSCS', 320], ['SCLK', 360], ['MDO', 400], ['MDI', 440], ['GP-O', 510], ['PWM', 570], ['PWM', 650], ['GP-I', 760], ['ADC', 840]];
  s.ic(mcu.x, mcu.y, mcu.w, mcu.h, { right: mcuPins.map(([name, y]) => ({ name, y })) });
  s.text(mcu.x + mcu.w / 2, 560, 'Controller', { cls: 'sch-ictitle', anchor: 'middle' });
  s.wire([115, mcu.y], [115, 182]).port(115, 182, 'VCC', 'in');
  s.wire([115, mcu.y + mcu.h], [115, 930]).ground(115, 930);
  for (const [, y] of mcuPins) s.wire([mcu.x + mcu.w + 12, y], [lx, y]);

  // ---- nHIZ1 and nHIZ2 tied to ground
  for (const y of [L.nHIZ1, L.nHIZ2]) {
    s.wire([lx, y], [300, y]);
    s.add(`<path class="sch-w" d="M300 ${y - 11} L300 ${y + 11} M295 ${y - 7} L295 ${y + 7} M290 ${y - 3} L290 ${y + 3}"/>`);
  }

  // ---- nFAULT pull-up RPU to VCC
  s.dot(360, L.nFAULT);
  s.resistor(360, L.nFAULT, 360, 805).label(360, 785, 'RPU', '', 'left');
  s.port(360, 805, 'VCC', 'in');

  // ---- DVDD and C1
  const vcc = 110;
  s.wire([T.DVDD, top], [T.DVDD, vcc]).wire([T.DVDD, vcc], [330, vcc]).port(330, vcc, 'VCC', 'in');
  s.dot(480, vcc).wire([T.DVDD, vcc], [480, vcc]);
  s.capacitor(480, vcc, 480, 160).ground(480, 160).label(480, 140, 'C1', '1 µF', 'right');

  // ---- charge pump: C3 between CPL and CPH, C2 between VCP and PVDD
  const cpY = 140;
  s.wire([T.CPL, top], [T.CPL, cpY]).wire([T.CPH, top], [T.CPH, cpY]);
  s.capacitor(T.CPL, cpY, T.CPH, cpY).label(590, cpY, 'C3', '0.1 µF', 'above');
  s.wire([T.VCP, top], [T.VCP, cpY]);
  s.capacitor(T.VCP, cpY, T.PVDD, cpY).label(710, cpY, 'C2', '1 µF', 'above');

  // ---- PVDD rail: PVDD and DRAIN pins, C4 and the bulk capacitors, the drain bus and the reverse-polarity block
  const rail = 80, busX = 1060;
  s.wire([T.PVDD, top], [T.PVDD, rail]).wire([T.DRAIN, top], [T.DRAIN, rail]);
  s.wire([T.PVDD, rail], [1150, rail]).dot(T.PVDD, cpY).dot(T.PVDD, rail).dot(T.DRAIN, rail);
  s.text(T.PVDD - 10, rail - 10, 'PVDD', { cls: 'sch-net', anchor: 'end' });
  s.dot(880, rail).capacitor(880, rail, 880, 130).ground(880, 130).label(880, 105, 'C4', '0.1 µF', 'right');
  s.dot(960, rail).capacitor(960, rail, 960, 130, { polarized: true }).ground(960, 130).text(976, 110, 'CBULK', { cls: 'sch-ref' });
  s.dot(busX, rail).capacitor(busX - 1, rail, busX - 1, 130, { polarized: true }).ground(busX - 1, 130).text(busX + 15, 110, 'CBULK', { cls: 'sch-ref' });
  s.add(`<rect class="sch-ic" x="1150" y="52" width="150" height="56" rx="3"/>`);
  s.text(1225, 76, 'Reverse polarity', { cls: 'sch-pin', anchor: 'middle' }).text(1225, 94, 'protection', { cls: 'sch-pin', anchor: 'middle' });
  s.wire([1300, rail], [1400, rail]);
  terminal(s, 1400, rail, 'VBATT');

  // ---- H-bridge: half-bridge 2 (Q3 over Q4) above, half-bridge 1 (Q1 over Q2) below; the motor between the midpoints
  const lg = 980, motorX = 1330;
  s.wire([busX, rail], [busX, 580]);
  s.nmosV(lg, 340, 420, { flip: true }).nmosV(lg, 420, 500, { flip: true });
  s.text(lg + 16, 384, 'Q3', { cls: 'sch-ref' }).text(lg + 16, 464, 'Q4', { cls: 'sch-ref' });
  s.wire([lg, 340], [busX, 340]).dot(busX, 340);
  s.wire([rx, R.GH2], [lg - 22, R.GH2]);
  s.wire([rx, R.SH2], [lg, R.SH2]).dot(lg, R.SH2);
  s.wire([rx, R.GL2], [lg - 22, R.GL2]);
  s.wire([rx, R.SL2], [lg, R.SL2]).dot(lg, R.SL2).ground(lg, R.SL2);
  s.nmosV(lg, 580, 660, { flip: true }).nmosV(lg, 660, 740, { flip: true });
  s.text(lg + 16, 624, 'Q1', { cls: 'sch-ref' }).text(lg + 16, 704, 'Q2', { cls: 'sch-ref' });
  s.wire([lg, 580], [busX, 580]).dot(busX, 580);
  s.wire([rx, R.GH1], [lg - 22, R.GH1]);
  s.wire([rx, R.SH1], [lg, R.SH1]).dot(lg, R.SH1);
  s.wire([rx, R.GL1], [lg - 22, R.GL1]);
  s.wire([rx, R.SL1], [lg, R.SL1]).dot(lg, R.SL1).ground(lg, R.SL1);
  s.text(busX + 10, 300, 'DRAIN', { cls: 'sch-net' });
  // motor between the midpoints; RSHUNT in series on the half-bridge 1 side
  s.wire([lg, R.SH2], [motorX, R.SH2], [motorX, 500]);
  s.add(`<circle class="sch-w" cx="${motorX}" cy="520" r="20"/>`);
  s.text(motorX, 524, 'M', { cls: 'sch-ref', anchor: 'middle' });
  s.text(motorX + 30, 524, 'BDC', { cls: 'sch-ref' });
  s.wire([motorX, 540], [motorX, R.SH1]);
  const rsA = 1130, rsB = 1210;
  s.wire([lg, R.SH1], [rsA, R.SH1]).dot(rsA, R.SH1);
  s.resistor(rsA, R.SH1, rsB, R.SH1).label(1170, R.SH1, 'RSHUNT', '', 'above');
  s.wire([rsB, R.SH1], [motorX, R.SH1]).dot(rsB, R.SH1);

  // ---- shunt amplifier inputs: SP on the MOSFET side of RSHUNT, SN on the motor side
  s.wire([rx, R.SP], [rsA, R.SP], [rsA, R.SH1]);
  s.wire([rx, R.SN], [rsB, R.SN], [rsB, R.SH1]);

  // ---- ground pins, exposed pad, RSVD open, and AREF with C5
  const gy = 950;
  for (const x of [B.GND, B.AGND, B.EP]) s.wire([x, bot], [x, gy]);
  s.wire([B.GND, gy], [B.EP, gy]).dot(B.AGND, gy);
  s.ground(B.AGND, gy);
  s.text(B.RSVD, bot + 26, 'open', { cls: 'sch-val', anchor: 'middle' });
  s.wire([B.AREF, bot], [B.AREF, 950], [830, 950]).port(830, 950, 'VCC', 'out');
  s.dot(790, 950).capacitor(790, 950, 790, 990).ground(790, 990).label(790, 975, 'C5', '0.1 µF', 'right');
  return s;
}
