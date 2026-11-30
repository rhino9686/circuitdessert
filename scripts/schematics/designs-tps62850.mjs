// TPS62850x-Q1 step-down converter, redrawn from Figure 9-1 ("Typical Application") of the datasheet (SLUSDM0N).
// EN and MODE/SYNC are tied to VIN (forced PWM), RCF sets frequency and compensation, R3 pulls PG up to VOUT.
// The figure prints CIN, L and COUT; the divider values and CFF come from Table 9-2 (3.3 V row); RCF and R3 have no value.
import { Sheet } from './lib.mjs';

export function buckTps62850({ id, part = 'TPS62850x-Q1', vin = '2.7–6 V', vout = '3.3 V', r1 = '88.7 kΩ', r2 = '19.6 kΩ', cff = '10 pF' }) {
  const GY = 330;
  const s = new Sheet(960, 350, {
    top: 50,
    id,
    title: `${part} typical application circuit`,
    desc:
      `Typical application of the ${part} buck converter, redrawn from Figure 9-1 of the datasheet. VIN (${vin}) feeds the VIN pin with CIN, two 10 µF capacitors, to ground. ` +
      `The EN and MODE/SYNC pins are wired to VIN, so the converter is always on and runs in forced PWM. A resistor RCF from COMP/FSET to ground sets the switching frequency and compensation. ` +
      `The SW pin drives a 0.47 µH inductor L to the output VOUT (${vout}), which has COUT, two 10 µF capacitors, to ground. ` +
      `R1 (${r1}) from VOUT to FB and R2 (${r2}) from FB to ground set the output, with a feedforward capacitor CFF (${cff}) across R1. ` +
      `R3 pulls the open-drain PG pin up to VOUT, and PG is brought out as a signal. The GND pin goes to ground.`,
  });
  const ic = { x: 260, y: 80, w: 220, h: 210 };
  const lx = ic.x - 12, rx = ic.x + ic.w + 12;
  const yVIN = 110, yEN = 160, yMODE = 200, yCOMP = 240; // left
  const ySW = 110, yFB = 160, yPG = 260; // right
  const gx = 370;
  s.ic(ic.x, ic.y, ic.w, ic.h, {
    left: [{ name: 'VIN', y: yVIN }, { name: 'EN', y: yEN }, { name: 'MODE/SYNC', y: yMODE }, { name: 'COMP/FSET', y: yCOMP }],
    right: [{ name: 'SW', y: ySW }, { name: 'FB', y: yFB }, { name: 'PG', y: yPG }],
    bottom: [{ name: 'GND', x: gx }],
  }, { title: part });

  // input, EN and MODE tied to VIN
  const cinX = 130, busX = 215, rcfX = 180;
  s.port(60, yVIN, 'VIN', 'in').text(30, yVIN - 16, vin, { cls: 'sch-net', anchor: 'start' });
  s.wire([60, yVIN], [lx, yVIN]);
  s.dot(cinX, yVIN).capacitor(cinX, yVIN, cinX, 190).ground(cinX, 190).label(cinX, 150, 'CIN', '2 × 10 µF', 'left');
  s.dot(busX, yVIN).wire([busX, yVIN], [busX, yMODE], [lx, yMODE]);
  s.dot(busX, yEN).wire([busX, yEN], [lx, yEN]);
  // RCF from COMP/FSET to ground
  s.wire([lx, yCOMP], [rcfX, yCOMP]).resistor(rcfX, yCOMP, rcfX, GY - 20).ground(rcfX, GY - 20).label(rcfX, 280, 'RCF', '', 'right');

  // inductor and output rail
  const lA = 530, lB = 610, r1X = 650, cffX = 710, r3X = 780, coutX = 850, outX = 900;
  s.wire([rx, ySW], [lA, ySW]).inductor(lA, ySW, lB, ySW).label(570, ySW, 'L', '0.47 µH', 'above');
  s.wire([lB, ySW], [outX, ySW]).port(outX, ySW, 'VOUT', 'out');
  // divider and feedforward capacitor
  s.dot(r1X, ySW).resistor(r1X, ySW, r1X, yFB).label(r1X, 136, 'R1', r1, 'left');
  s.dot(cffX, ySW).capacitor(cffX, ySW, cffX, yFB).label(cffX, 136, 'CFF', cff, 'right');
  s.wire([rx, yFB], [cffX, yFB]).dot(r1X, yFB);
  s.resistor(r1X, yFB, r1X, 210).ground(r1X, 210).label(r1X, 186, 'R2', r2, 'left');
  // PG pull-up R3 to VOUT
  s.dot(r3X, ySW).resistor(r3X, ySW, r3X, yPG).label(r3X, 186, 'R3', '', 'right');
  s.wire([rx, yPG], [outX, yPG]).dot(r3X, yPG).port(outX, yPG, 'PG', 'out');
  // output capacitors
  s.dot(coutX, ySW).capacitor(coutX, ySW, coutX, 190).ground(coutX, 190).label(coutX, 150, 'COUT', '2 × 10 µF', 'right');
  // ground pin
  s.wire([gx, ic.y + ic.h + 12], [gx, GY - 20]).ground(gx, GY - 20);
  return s;
}
