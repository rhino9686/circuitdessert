// DRV8701 (E and P), Figure 34 ("Typical Application Schematic", SLVSCX5B, page 28): the 24-pin gate driver with four external N-channel FETs, a brushed DC motor and a 50 mohm sense resistor.
// Redrawn as a logical schematic, not in the figure's pin order: the device's own pins are placed where the wires run cleanly. Everything the figure labels is drawn with its value: 0.1 uF and 1 uF
// on the charge pump, 0.1 uF and a bulk capacitor on VM, 1 uF on AVDD and on DVDD, 10 kohm pull-ups from DVDD on nFAULT and SNSOUT, 33 kohm from IDRIVE to ground, the 50 mohm sense resistor, and the
// divider R1 / R2 that sets VREF from AVDD. The figure gives no values for R1 and R2; 2 kohm and 3.3 kohm are the values in the text of Section 8.2.1.2.3. The designators are the ones in the datasheet's
// "External Passive Components" and "External FETs" tables. The figure shows no FET part number; Table 10's footnote names a CSD88537ND for the design example, which is not drawn.
import { Sheet } from './lib.mjs';

function terminal(s, x, y, text, side = 'left') {
  const cx = side === 'right' ? x + 4 : x - 4;
  s.add(`<circle class="sch-w" cx="${cx}" cy="${y}" r="3.5"/>`);
  if (side === 'right') s.text(x + 14, y + 4, text, { cls: 'sch-net', anchor: 'start' });
  else s.text(x - 14, y + 4, text, { cls: 'sch-net', anchor: 'end' });
}

function terminalDown(s, x, y, text) {
  s.add(`<circle class="sch-w" cx="${x}" cy="${y + 4}" r="3.5"/>`);
  s.text(x, y + 24, text, { cls: 'sch-net', anchor: 'middle' });
}

/** The brushed-DC application of Figure 34; the same drawing serves the DRV8701E (PH, EN) and the DRV8701P (IN1, IN2). */
export function drv8701Typical({ id }) {
  const s = new Sheet(1200, 800, {
    top: 30,
    id,
    title: 'DRV8701 typical application',
    desc:
      'Typical application of the DRV8701 brushed DC motor full-bridge gate driver, redrawn from Figure 34 of the datasheet. The driver has four external N-channel MOSFETs, QHS1, QLS1, QHS2 and QLS2, wired as an H-bridge with a brushed DC motor between the two phase nodes SH1 and SH2. ' +
      'The motor supply VM goes to the VM pin and to the drains of the two high-side MOSFETs, with a 0.1 microfarad capacitor and a bulk capacitor of at least 10 microfarads to ground. A 1 microfarad capacitor joins VCP to VM and a 0.1 microfarad capacitor joins CPH to CPL. ' +
      'AVDD and DVDD each have a 1 microfarad capacitor to ground, and 10 kilohm pull-up resistors from DVDD go to the nFAULT and SNSOUT open-drain outputs. A 33 kilohm resistor from IDRIVE to ground sets the gate drive current to 12.5 milliamps source and 25 milliamps sink. ' +
      'A 50 milliohm sense resistor lies between the low-side MOSFET sources, which go to SP, and ground, which goes to SN, and a divider R1 and R2 from AVDD sets the VREF pin voltage, which sets the current chopping level. The GND pins and the thermal pad are grounded. ' +
      'The nSLEEP, EN or IN2, and PH or IN1 pins are driven by the controller, and the SO sense amplifier output goes to the controller.',
  });
  const ic = { x: 300, y: 180, w: 300, h: 450 };
  const lx = ic.x - 12, rx = ic.x + ic.w + 12, top = ic.y - 12, bot = ic.y + ic.h + 12;
  const topPins = { VREF: 330, GND: 370, CPL: 410, CPH: 450, VCP: 500, VM: 560 };
  const botPins = { nSLEEP: 330, 'EN/IN2': 390, 'PH/IN1': 450, GND: 510, PPAD: 550, SN: 580 };
  const L = { AVDD: 210, DVDD: 260, nFAULT: 310, SNSOUT: 360, SO: 410, IDRIVE: 460 };
  const R = { GH2: 230, SH2: 280, GL2: 330, SP: 380, GH1: 490, SH1: 540, GL1: 590 };
  s.ic(ic.x, ic.y, ic.w, ic.h, {
    left: Object.entries(L).map(([name, y]) => ({ name, y })),
    right: Object.entries(R).map(([name, y]) => ({ name, y })),
    top: Object.entries(topPins).map(([name, x]) => ({ name, x })),
    bottom: Object.entries(botPins).map(([name, x]) => ({ name, x })),
  }, { title: 'DRV8701', subtitle: 'E: PH/EN   P: PWM' });

  // ---- VM rail, charge pump and bulk capacitors (top)
  const railY = 80, q2x = 820, q1x = 940;
  s.wire([topPins.VM, top], [topPins.VM, railY], [900, railY]);
  s.port(900, railY, 'VM', 'out');
  s.dot(topPins.VM, 140);
  s.wire([topPins.VCP, top], [topPins.VCP, 140]);
  s.capacitor(topPins.VCP, 140, topPins.VM, 140).label(530, 140, 'CVCP', '1 µF', 'above');
  s.wire([topPins.CPL, top], [topPins.CPL, 140]).wire([topPins.CPH, top], [topPins.CPH, 140]);
  s.capacitor(topPins.CPL, 140, topPins.CPH, 140).label(430, 140, 'CSW', '0.1 µF', 'above');
  s.dot(620, railY).capacitor(620, railY, 620, 130).ground(620, 130).label(620, 105, 'CVM1', '0.1 µF', 'right');
  s.dot(730, railY).capacitor(730, railY, 730, 130, { polarized: true }).ground(730, 130).label(730, 105, 'CVM2', '≥ 10 µF', 'right');

  // ---- VREF from AVDD (R1 over R2), ground pin
  s.wire([lx, L.AVDD], [240, L.AVDD]).dot(240, L.AVDD);
  s.resistor(240, L.AVDD, 240, 140).label(240, 175, 'R1', '2 kΩ', 'left');
  s.dot(240, 140).wire([topPins.VREF, top], [topPins.VREF, 140], [240, 140]);
  s.resistor(240, 140, 240, 70).label(240, 105, 'R2', '3.3 kΩ', 'left').groundUp(240, 70);
  s.wire([topPins.GND, top], [topPins.GND, 150]).groundUp(topPins.GND, 150);

  // ---- AVDD and DVDD capacitors, pull-ups on nFAULT and SNSOUT
  s.wire([240, L.AVDD], [150, L.AVDD]).dot(150, L.AVDD);
  s.capacitor(150, L.AVDD, 150, 165).groundUp(150, 165).label(150, 188, 'CAVDD', '1 µF', 'left');
  s.wire([lx, L.DVDD], [60, L.DVDD]).dot(60, L.DVDD);
  s.capacitor(60, L.DVDD, 60, 215).groundUp(60, 215).label(60, 238, 'CDVDD', '1 µF', 'right');
  s.dot(200, L.DVDD).dot(250, L.DVDD);
  s.resistor(200, L.DVDD, 200, L.nFAULT).label(200, 285, 'RnFAULT', '10 kΩ', 'left');
  s.resistor(250, L.DVDD, 250, L.SNSOUT).label(250, 335, 'RSNSOUT', '10 kΩ', 'left');
  s.hwire(L.nFAULT, lx, 114, [250]).dot(200, L.nFAULT);
  terminal(s, 110, L.nFAULT, 'nFAULT');
  s.wire([lx, L.SNSOUT], [114, L.SNSOUT]).dot(250, L.SNSOUT);
  terminal(s, 110, L.SNSOUT, 'SNSOUT');
  s.wire([lx, L.SO], [114, L.SO]);
  terminal(s, 110, L.SO, 'SO');
  s.wire([lx, L.IDRIVE], [180, L.IDRIVE]).dot(180, L.IDRIVE);
  s.resistor(180, L.IDRIVE, 180, 530).label(180, 495, 'RIDRIVE', '33 kΩ', 'left').ground(180, 530);

  // ---- controller inputs and grounds (bottom)
  for (const [pin, text] of [['nSLEEP', 'nSLEEP'], ['EN/IN2', 'EN or IN2'], ['PH/IN1', 'PH or IN1']]) {
    s.wire([botPins[pin], bot], [botPins[pin], 664]);
    terminalDown(s, botPins[pin], 664, text);
  }
  s.wire([botPins.GND, bot], [botPins.GND, 660]).ground(botPins.GND, 660);
  s.wire([botPins.PPAD, bot], [botPins.PPAD, 660]).ground(botPins.PPAD, 660);

  // ---- H-bridge: leg 2 (QHS2 over QLS2, gates GH2 and GL2) and leg 1 (QHS1 over QLS1), motor between SH2 and SH1
  const spX = 680;
  s.wire([q2x, 180], [q2x, railY]).dot(q2x, railY);
  s.nmosV(q2x, 180, 280, { flip: true }).nmosV(q2x, 280, 380, { flip: true });
  s.text(q2x + 16, 234, 'QHS2', { cls: 'sch-ref' }).text(q2x + 16, 334, 'QLS2', { cls: 'sch-ref' });
  s.wire([rx, R.GH2], [q2x - 22, R.GH2]);
  s.wire([rx, R.SH2], [q2x, R.SH2]).dot(q2x, R.SH2);
  s.wire([rx, R.GL2], [q2x - 22, R.GL2]);
  s.wire([rx, R.SP], [q2x, R.SP]).dot(spX, R.SP).dot(q2x, R.SP);

  s.nmosV(q1x, 440, 540, { flip: true }).nmosV(q1x, 540, 640, { flip: true });
  s.text(q1x + 16, 494, 'QHS1', { cls: 'sch-ref' }).text(q1x + 16, 594, 'QLS1', { cls: 'sch-ref' });
  s.wire([q1x, 440], [q1x, 400], [990, 400]);
  s.port(990, 400, 'VM', 'out');
  s.hwire(R.GH1, rx, q1x - 22, [spX]);
  s.hwire(R.SH1, rx, q1x, [spX]).dot(q1x, R.SH1);
  s.hwire(R.GL1, rx, q1x - 22, [spX]);

  // motor between the two phase nodes
  s.wire([q2x, R.SH2], [1100, R.SH2], [1100, 400]);
  s.add(`<circle class="sch-w" cx="1100" cy="420" r="20"/>`);
  s.text(1100, 424, 'M', { cls: 'sch-ref', anchor: 'middle' });
  s.wire([1100, 440], [1100, R.SH1], [q1x, R.SH1]);

  // sense resistor: low-side sources join SP, RSENSE goes to ground, SN is the ground side
  s.wire([spX, R.SP], [spX, 670], [q1x, 670], [q1x, 640]);
  s.dot(spX, 670);
  s.resistor(spX, 670, spX, 740).label(spX, 705, 'RSENSE', '50 mΩ', 'right');
  s.wire([botPins.SN, bot], [botPins.SN, 740], [spX, 740]).dot(spX, 740).ground(spX, 740);
  return s;
}
