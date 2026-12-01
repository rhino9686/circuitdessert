// Schematic of the TI TPS62810-Q1 typical application, redrawn from Figure 9-1 of the TPS6281x-Q1 datasheet (SLVSDU1K). Figure 7-1 (the measurement setup for the TPS62810-Q1 and
// TPS62813-Q1) is the same circuit. Values are from the figure and Table 7-1.
import { Sheet } from './lib.mjs';

export function typicalApplication({ id }) {
  const s = new Sheet(940, 480, {
    id,
    top: 60,
    title: 'TPS62810-Q1 typical application',
    desc:
      'Typical application of the TPS62810-Q1 4 A step-down converter, redrawn from Figure 9-1 of the TPS6281x-Q1 datasheet. VIN is 2.75 V to 6 V with a 22 microfarad input capacitor CIN to ground. ' +
      'The EN and MODE/SYNC pins are both tied to VIN, so the converter is enabled and in forced PWM mode. A resistor RCF from COMP/FSET to ground sets the switching frequency and the loop compensation, and a capacitor CSS from SS/TR to ground sets the start-up ramp. ' +
      'The SW pin drives a 0.47 microhenry inductor L to the output VOUT. A divider R1 from VOUT to FB and R2 from FB to ground sets the output voltage, with a feed-forward capacitor CFF across R1. ' +
      'The output capacitor COUT is 2 times 22 microfarads plus 10 microfarads. PG is open drain, with a 100 kilohm resistor R3 pulling it up to VOUT. GND goes to ground.',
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
  s.text(ic.x + ic.w - 10, 252, 'TPS62810-Q1', { cls: 'sch-ictitle', anchor: 'end' });
  s.text(ic.x + ic.w - 10, 268, 'U1', { cls: 'sch-val', anchor: 'end' });

  // ---- input: VIN rail, CIN, EN and MODE/SYNC tied to VIN
  s.port(110, yVIN, 'VIN', 'in').text(60, yVIN - 20, '2.75 V to 6 V', { cls: 'sch-net', anchor: 'start' });
  s.wire([110, yVIN], [lx, yVIN]);
  s.dot(200, yVIN).capacitor(200, yVIN, 200, 200).ground(200, 200).label(200, 160, 'CIN', '22 µF', 'left');
  s.dot(270, yVIN).wire([270, yVIN], [270, yMODE]);
  s.wire([270, yEN], [lx, yEN]).dot(270, yEN);
  s.wire([270, yMODE], [lx, yMODE]);

  // ---- COMP/FSET and SS/TR
  s.wire([lx, yCOMP], [190, yCOMP]).resistor(190, yCOMP, 190, 335).ground(190, 335).label(190, 297, 'RCF', '8.06 kΩ', 'left');
  s.wire([lx, ySS], [270, ySS]).capacitor(270, ySS, 270, 350).ground(270, 350).label(270, 322, 'CSS', '4.7 nF', 'left');

  // ---- inductor and output rail
  const xR1 = 660, xCFF = 710, xR3 = 760, xCO = 810;
  s.wire([rx, ySW], [560, ySW]).inductor(560, ySW, 640, ySW).label(600, ySW, 'L', '0.47 µH', 'above');
  s.wire([640, ySW], [xCO, ySW], [860, ySW]).port(860, ySW, 'VOUT', 'out');
  s.dot(xR1, ySW).dot(xCFF, ySW).dot(xR3, ySW).dot(xCO, ySW);

  // ---- feedback divider and CFF
  s.wire([rx, yFB], [xR1, yFB]).dot(xR1, yFB);
  s.resistor(xR1, ySW, xR1, yFB).label(xR1, 160, 'R1', 'sets VOUT', 'left');
  s.capacitor(xCFF, ySW, xCFF, yFB).wire([xCFF, yFB], [xR1, yFB]).label(xCFF, 160, 'CFF', '10 pF', 'right');
  s.resistor(xR1, yFB, xR1, 280).ground(xR1, 280).label(xR1, 240, 'R2', 'sets VOUT', 'left');

  // ---- power good with its pull-up
  s.wire([rx, yPG], [xR3, yPG]).dot(xR3, yPG).wire([xR3, yPG], [787, yPG]);
  s.add('<circle class="sch-w" cx="790" cy="325" r="3"/>');
  s.text(804, 329, 'PG', { cls: 'sch-net', anchor: 'start' });
  s.resistor(xR3, ySW, xR3, yPG).label(xR3, 235, 'R3', '100 kΩ', 'left');

  // ---- output capacitor
  s.capacitor(xCO, ySW, xCO, 210).ground(xCO, 210).label(xCO, 165, 'COUT', '2 × 22 µF + 10 µF', 'right');

  // ---- ground pin
  s.wire([xGND, ic.y + ic.h + 12], [xGND, 400]).ground(xGND, 400);

  s.text(60, 435, 'Figure 9-1 runs EN and MODE/SYNC from the VIN rail: the converter is enabled and in forced PWM mode.', { cls: 'sch-net', anchor: 'start' });
  s.text(60, 451, 'R1 and R2 depend on VOUT (Table 9-2). The other values are from Table 7-1, the measurement setup of the same circuit;', { cls: 'sch-net', anchor: 'start' });
  s.text(60, 467, 'the figure itself prints only L, CIN, COUT and the 2.75 V to 6 V range.', { cls: 'sch-net', anchor: 'start' });
  return s;
}
