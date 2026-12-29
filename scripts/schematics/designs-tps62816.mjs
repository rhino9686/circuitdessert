// Schematics for the 6 A buck converters TPS62816-Q1 (TI) and SY2A23006 (Silergy), both 9-pin 2 x 3 mm QFNs with the same pin numbers and almost the same pin names.
//  - tps62816Application: TI TPS62816-Q1 typical application, redrawn from Figure 10-1 of the datasheet (SLUSDM1A). The figure prints L, CIN and COUT; RCF, CSS and R3 come from Table 8-1.
//  - sy2a23006Application: Silergy SY2A23006 typical application circuit, redrawn from Figure 1 on page 1 of the datasheet (Rev 1.0A, VOUT = 3.3 V), values as printed there.
import { Sheet } from './lib.mjs';

export function tps62816Application({ id }) {
  const s = new Sheet(980, 480, {
    id,
    top: 60,
    title: 'TPS62816-Q1 typical application',
    desc:
      'Typical application of the TPS62816-Q1 6 A step-down converter, redrawn from Figure 10-1 of the datasheet. VIN is 2.7 V to 6 V with a 22 microfarad input capacitor CIN to ground. ' +
      'The EN and MODE/SYNC pins are both tied to VIN, so the converter is enabled and in forced PWM mode. A resistor RCF from COMP/FSET to ground sets the switching frequency and the loop compensation, and a capacitor CSS from SS/TR to ground sets the start-up ramp. ' +
      'The SW pin drives a 0.22 microhenry inductor L to the output VOUT. A divider R1 from VOUT to FB and R2 from FB to ground sets the output voltage, with a feed-forward capacitor CFF across R1. ' +
      'The output capacitor COUT is three 22 microfarad capacitors. PG is open drain, with a 100 kilohm resistor R3 pulling it up to VOUT. GND goes to ground.',
  });

  const ic = { x: 330, y: 110, w: 200, h: 250 };
  const lx = ic.x - 12, rx = ic.x + ic.w + 12;
  const yVIN = 130, yEN = 180, yMODE = 215, yCOMP = 255, ySS = 290;
  const ySW = 130, yFB = 190, yPG = 325, xGND = 430;

  s.ic(ic.x, ic.y, ic.w, ic.h, {
    left: [{ name: 'VIN', y: yVIN }, { name: 'EN', y: yEN }, { name: 'MODE/SYNC', y: yMODE }, { name: 'COMP/FSET', y: yCOMP }, { name: 'SS/TR', y: ySS }],
    right: [{ name: 'SW', y: ySW }, { name: 'FB', y: yFB }, { name: 'PG', y: yPG }],
    bottom: [{ name: 'GND', x: xGND }],
  });
  s.text(ic.x + ic.w - 10, 252, 'TPS62816-Q1', { cls: 'sch-ictitle', anchor: 'end' });
  s.text(ic.x + ic.w - 10, 268, 'U1', { cls: 'sch-val', anchor: 'end' });

  // ---- input: VIN rail, CIN, EN and MODE/SYNC tied to VIN
  s.port(110, yVIN, 'VIN', 'in').text(60, yVIN - 20, '2.7 V to 6 V', { cls: 'sch-net', anchor: 'start' });
  s.wire([110, yVIN], [lx, yVIN]);
  s.dot(200, yVIN).capacitor(200, yVIN, 200, 200).ground(200, 200).label(200, 160, 'CIN', '22 µF', 'left');
  s.dot(270, yVIN).wire([270, yVIN], [270, yMODE]);
  s.wire([270, yEN], [lx, yEN]).dot(270, yEN);
  s.wire([270, yMODE], [lx, yMODE]);

  // ---- COMP/FSET and SS/TR
  s.wire([lx, yCOMP], [190, yCOMP]).resistor(190, yCOMP, 190, 335).ground(190, 335).label(190, 297, 'RCF', '8.06 kΩ', 'left');
  s.wire([lx, ySS], [270, ySS]).capacitor(270, ySS, 270, 350).ground(270, 350).label(270, 322, 'CSS', '15 nF', 'left');

  // ---- inductor and output rail
  const xR1 = 650, xCFF = 700, xR3 = 790, xCO = 850;
  s.wire([rx, ySW], [560, ySW]).inductor(560, ySW, 640, ySW).label(600, ySW, 'L', '0.22 µH', 'above');
  s.wire([640, ySW], [xCO, ySW], [900, ySW]).port(900, ySW, 'VOUT', 'out');
  s.dot(xR1, ySW).dot(xCFF, ySW).dot(xR3, ySW).dot(xCO, ySW);

  // ---- feedback divider and CFF
  s.wire([rx, yFB], [xR1, yFB]).dot(xR1, yFB);
  s.resistor(xR1, ySW, xR1, yFB).label(xR1, 160, 'R1', 'sets VOUT', 'left');
  s.capacitor(xCFF, ySW, xCFF, yFB).wire([xCFF, yFB], [xR1, yFB]).label(xCFF, 160, 'CFF', 'by VOUT', 'right');
  s.resistor(xR1, yFB, xR1, 280).ground(xR1, 280).label(xR1, 240, 'R2', 'sets VOUT', 'left');

  // ---- power good with its pull-up
  s.wire([rx, yPG], [xR3, yPG]).dot(xR3, yPG).wire([xR3, yPG], [817, yPG]);
  s.add('<circle class="sch-w" cx="820" cy="325" r="3"/>');
  s.text(834, 329, 'PG', { cls: 'sch-net', anchor: 'start' });
  s.resistor(xR3, ySW, xR3, yPG).label(xR3, 235, 'R3', '100 kΩ', 'left');

  // ---- output capacitor
  s.capacitor(xCO, ySW, xCO, 210).ground(xCO, 210).label(xCO, 165, 'COUT', '3 × 22 µF', 'right');

  // ---- ground pin
  s.wire([xGND, ic.y + ic.h + 12], [xGND, 400]).ground(xGND, 400);

  s.text(60, 435, 'Figure 10-1 runs EN and MODE/SYNC from the VIN rail: the converter is enabled and in forced PWM mode.', { cls: 'sch-net', anchor: 'start' });
  s.text(60, 451, 'R1, R2 and CFF depend on VOUT (Table 10-2). RCF, CSS and R3 are from Table 8-1, the measurement setup of the same circuit;', { cls: 'sch-net', anchor: 'start' });
  s.text(60, 467, 'the figure itself prints only L, CIN and COUT and the 2.7 V to 6 V range.', { cls: 'sch-net', anchor: 'start' });
  return s;
}

export function sy2a23006Application({ id }) {
  const s = new Sheet(940, 480, {
    id,
    top: 60,
    title: 'SY2A23006 typical application circuit',
    desc:
      'Typical application circuit of the SY2A23006 6 A step-down converter, redrawn from Figure 1 of the datasheet, with a 3.3 V output. VIN is 2.8 V to 5.5 V with three 10 microfarad input capacitors CIN to ground. ' +
      'EN is tied to VIN, so the converter is always enabled, and MODE_SYNC is tied to ground, so it runs in PFM at light load. A 100 kilohm resistor RPG pulls the open-drain PG pin up to VIN. A capacitor CSS of 15 nanofarads from SS/TR to ground sets the soft-start time, ' +
      'and a resistor RFS of 7.5 kilohms from FSET to ground sets the switching frequency and the compensation. The SW pin drives a 0.22 microhenry inductor L to the output VOUT. ' +
      'A divider RTOP of 100 kilohms from VOUT to FB and RBOT of 22.1 kilohms from FB to ground sets 3.3 volts, with a 47 picofarad feed-forward capacitor CFF across RTOP. The output capacitor COUT is three 22 microfarad capacitors. GND goes to ground.',
  });

  const ic = { x: 330, y: 110, w: 200, h: 250 };
  const lx = ic.x - 12, rx = ic.x + ic.w + 12;
  const yVIN = 130, yEN = 170, yPG = 210, ySS = 250, yFS = 290; // left
  const ySW = 130, yFB = 210, yMODE = 250, yGND = 290; // right

  s.ic(ic.x, ic.y, ic.w, ic.h, {
    left: [{ name: 'VIN', y: yVIN }, { name: 'EN', y: yEN }, { name: 'PG', y: yPG }, { name: 'SS/TR', y: ySS }, { name: 'FSET', y: yFS }],
    right: [{ name: 'SW', y: ySW }, { name: 'FB', y: yFB }, { name: 'MODE_SYNC', y: yMODE }, { name: 'GND', y: yGND }],
  });
  s.text(ic.x + ic.w / 2, 330, 'SY2A23006', { cls: 'sch-ictitle', anchor: 'middle' });
  s.text(ic.x + ic.w / 2, 346, 'U1', { cls: 'sch-val', anchor: 'middle' });

  // ---- input: VIN rail, CIN, EN tied to VIN, PG pull-up RPG to VIN
  s.port(110, yVIN, 'VIN', 'in').text(60, yVIN - 20, '2.8 V to 5.5 V', { cls: 'sch-net', anchor: 'start' });
  s.wire([110, yVIN], [lx, yVIN]);
  s.dot(160, yVIN).capacitor(160, yVIN, 160, 185).ground(160, 185).label(160, 158, 'CIN', '3 × 10 µF', 'left');
  s.dot(285, yVIN).wire([285, yVIN], [285, yEN]).wire([285, yEN], [lx, yEN]);
  s.dot(240, yVIN).resistor(240, yVIN, 240, yPG).label(240, 170, 'RPG', '100 kΩ', 'left');
  s.wire([240, yPG], [lx, yPG]).dot(240, yPG);

  // ---- SS/TR and FSET
  s.wire([lx, ySS], [190, ySS]).capacitor(190, ySS, 190, 350).ground(190, 350).label(190, 322, 'CSS', '15 nF', 'left');
  s.wire([lx, yFS], [270, yFS]).resistor(270, yFS, 270, 380).ground(270, 380).label(270, 335, 'RFS', '7.5 kΩ', 'left');

  // ---- inductor and output rail
  const xRT = 670, xCFF = 725, xCO = 790;
  s.wire([rx, ySW], [560, ySW]).inductor(560, ySW, 640, ySW).label(600, ySW, 'L', '0.22 µH', 'above');
  s.wire([640, ySW], [xCO, ySW], [860, ySW]).port(860, ySW, 'VOUT', 'out').text(838, ySW - 20, '3.3 V', { cls: 'sch-net', anchor: 'start' });
  s.dot(xRT, ySW).dot(xCFF, ySW).dot(xCO, ySW);

  // ---- feedback divider and CFF
  s.wire([rx, yFB], [xRT, yFB]).dot(xRT, yFB);
  s.resistor(xRT, ySW, xRT, yFB).label(xRT, 170, 'RTOP', '100 kΩ', 'left');
  s.capacitor(xCFF, ySW, xCFF, yFB).wire([xCFF, yFB], [xRT, yFB]).label(xCFF, 170, 'CFF', '47 pF', 'right');
  s.resistor(xRT, yFB, xRT, 320).ground(xRT, 320).label(xRT, 265, 'RBOT', '22.1 kΩ', 'right');

  // ---- output capacitor
  s.capacitor(xCO, ySW, xCO, 210).ground(xCO, 210).label(xCO, 165, 'COUT', '3 × 22 µF', 'right');

  // ---- MODE_SYNC and GND to ground
  s.wire([rx, yMODE], [600, yMODE], [600, yGND]).wire([rx, yGND], [600, yGND]).dot(600, yGND);
  s.wire([600, yGND], [600, 340]).ground(600, 340);

  s.text(60, 435, 'Figure 1 of the datasheet (VOUT = 3.3 V): EN on the VIN rail, MODE_SYNC on ground (PFM at light load), PG pulled up to VIN through RPG.', { cls: 'sch-net', anchor: 'start' });
  s.text(60, 451, 'The values are as printed in the figure. Its inductor is the 0.22 µH of the efficiency curve (VCHA042A-R22MS6) and its COUT are 22 µF capacitors;', { cls: 'sch-net', anchor: 'start' });
  s.text(60, 467, 'the figure gives no voltage rating for any capacitor. The page-12 schematic (VOUT = 1.1 V) has a BOM with parts.', { cls: 'sch-net', anchor: 'start' });
  return s;
}
