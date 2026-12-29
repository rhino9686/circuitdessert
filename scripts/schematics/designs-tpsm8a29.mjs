// TI TPSM8A29: Figure 8-1 of SLVSFQ9A (VIN 4 to 16 V, VOUT 1 V at 15 A), with the design example's values.
import { Sheet } from './lib.mjs';

export function tpsm8a29Application({ id, part = 'TPSM8A29' }) {
  const s = new Sheet(1250, 470, {
    top: 36,
    id,
    title: `${part} application circuit, 1 V at 15 A`,
    desc:
      `Application circuit of the ${part} step-down power module, redrawn from Figure 8-1 of the datasheet. VIN, 4 to 16 V, feeds the VIN pins with CIN 2 by 22 microfarads; an EN divider of REN_T 20 kilohms and REN_B 10 kilohms sets the start voltage. ` +
      `MODE is tied to AGND, which selects forced continuous mode at 600 kilohertz, and TRIP has RTRIP 4.02 kilohms to AGND. PGOOD is pulled up to the VCC pin by RPGOOD 30.1 kilohms. SS/REFIN, BOOT and SW are not connected. ` +
      `The inductor is inside the module, so the VOUT pins are the 1 V output, with COUT 8 by 47 microfarads. R1 6.65 kilohms, with Cff across it, goes from the output to FB and R2 10.0 kilohms from FB to ground; VSNS- goes to ground through 0 ohms. AGND and PGND are joined by a net tie.`,
  });
  const ic = { x: 450, y: 90, w: 200, h: 340 };
  const lx = ic.x - 12, rx = ic.x + ic.w + 12;
  const yVIN = 120, yEN = 200, yMODE = 290, yTRIP = 340;
  const yVO = 120, yVCC = 190, yPG = 230, yFB = 290, yVS = 330;
  s.ic(ic.x, ic.y, ic.w, ic.h, {
    left: [{ name: 'VIN', y: yVIN }, { name: 'EN', y: yEN }, { name: 'MODE', y: yMODE }, { name: 'TRIP', y: yTRIP }],
    right: [{ name: 'VOUT', y: yVO }, { name: 'VCC', y: yVCC }, { name: 'PGOOD', y: yPG }, { name: 'FB', y: yFB }, { name: 'VSNS−', y: yVS }],
    bottom: [{ x: 500, name: 'AGND' }, { x: 600, name: 'PGND' }],
  }, { title: part, subtitle: 'inductor inside' });
  s.text(ic.x + ic.w / 2, 150, 'SW, BOOT, SS/REFIN', { cls: 'sch-val', anchor: 'middle' }).text(ic.x + ic.w / 2, 164, 'not connected', { cls: 'sch-val', anchor: 'middle' });
  s.ground(500, 442);
  s.ground(600, 442);

  // input
  const xCin = 120, xRt = 260;
  s.port(60, yVIN, 'VIN', 'in').text(34, yVIN + 26, '4 V to 16 V', { cls: 'sch-net', anchor: 'start' });
  s.wire([60, yVIN], [lx, yVIN]);
  s.dot(xCin, yVIN).capacitor(xCin, yVIN, xCin, 250).ground(xCin, 250).label(xCin, 185, 'CIN', '2 × 22 µF', 'left');
  s.dot(xRt, yVIN).resistor(xRt, yVIN, xRt, yEN).dot(xRt, yEN).label(xRt, 150, 'REN_T', '20 kΩ', 'left');
  s.wire([xRt, yEN], [lx, yEN]);
  s.resistor(xRt, yEN, xRt, 290).ground(xRt, 290).label(xRt, 245, 'REN_B', '10 kΩ', 'left');
  // MODE to AGND, RTRIP to AGND
  const xM = 320, xT = 400;
  s.wire([lx, yMODE], [xM, yMODE], [xM, 392]).dot(xM, 392);
  s.wire([lx, yTRIP], [xT, yTRIP]).resistor(xT, yTRIP, xT, 392).label(xT, 372, 'RTRIP', '4.02 kΩ', 'left');
  s.wire([xT, 392], [xM, 392]).wire([xM, 392], [xM, 400]).ground(xM, 400);

  // output
  const xRp = 715, xCo = 900, xR1 = 1030, xCf = 1100, outEnd = 1170;
  s.wire([rx, yVO], [outEnd, yVO]);
  s.dot(xCo, yVO).capacitor(xCo, yVO, xCo, 250).ground(xCo, 250).label(xCo, 185, 'COUT', '8 × 47 µF', 'right');
  // PGOOD pull-up to VCC
  s.wire([rx, yVCC], [xRp, yVCC]).dot(xRp, yVCC).resistor(xRp, yVCC, xRp, yPG).dot(xRp, yPG).label(xRp, 205, 'RPGOOD', '30.1 kΩ', 'right');
  s.wire([rx, yPG], [800, yPG]);
  s.add(`<circle class="sch-w" cx="800" cy="${yPG}" r="3" fill="none"/>`);
  s.text(808, yPG + 4, 'PGOOD', { cls: 'sch-net', anchor: 'start' });
  // divider
  s.dot(xR1, yVO).resistor(xR1, yVO, xR1, yFB).label(xR1, 170, 'R1', '6.65 kΩ', 'left');
  s.dot(xCf, yVO).capacitor(xCf, yVO, xCf, yFB).label(xCf, 195, 'Cff', 'no value given', 'right');
  s.wire([rx, yFB], [xCf, yFB]).dot(xR1, yFB);
  s.resistor(xR1, yFB, xR1, 360).label(xR1, 322, 'R2', '10.0 kΩ', 'left');
  s.wire([xR1, 360], [xR1, 390]).dot(xR1, 390).ground(xR1, 400);
  s.wire([rx, yVS], [950, yVS]).resistor(950, yVS, 950, 390).label(950, 362, '0 Ω', '', 'left');
  s.wire([950, 390], [xR1, 390]);
  s.port(outEnd, yVO, 'VOUT', 'out').text(outEnd - 34, yVO + 26, '1 V, 15 A', { cls: 'sch-net', anchor: 'start' });
  return s;
}
