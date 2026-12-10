// TPS3808Gxx-Q1 (TI, SBVS085J): the two typical applications of section 9.2.
//   Figure 14 (`fixed`): a fixed-threshold version (TPS3808G33-Q1) monitoring its own 3.3 V supply. VDD and SENSE both go to the rail, a 50 kΩ pull-up joins RESET to the rail,
//     CT goes to ground through a capacitor, MR is drawn with a short open stub, and the processor's RESET input is the load.
//   Figure 15 (`adjustable`): the TPS3808G01-Q1 monitoring the same 3.3 V rail through a divider R1 / R2 with the 1 nF capacitor from SENSE to ground; same pull-up, CT capacitor and processor.
// The figures give no value for CT, R1 or R2. MR and RESET are active low (the datasheet draws a bar over each name; this drawing kit has no overbar, so the names are plain).
import { Sheet } from './lib.mjs';

export function tps3808Application({ id, part, adjustable = false }) {
  const RAIL = 50, GY = 250;
  const s = new Sheet(760, 290, {
    top: 0,
    id,
    title: `${part} typical application`,
    desc:
      `Typical application of the ${part} supervisory circuit, redrawn from ` + (adjustable ? 'Figure 15' : 'Figure 14') + ` of the datasheet. ` +
      `A 3.3 V rail feeds the VDD pin and the processor's VDD pin. ` +
      (adjustable
        ? `A divider, R1 from the rail to the SENSE pin and R2 from SENSE to ground, with a 1 nF capacitor from SENSE to ground, sets the threshold at (1 + R1/R2) x 0.405 V; the figure gives no values for R1 and R2. `
        : `The rail is also connected directly to the SENSE pin, which has the internal divider of the fixed-threshold version. `) +
      `A 50 kilohm pull-up resistor connects the open-drain RESET pin, which is active low, to the rail, and RESET drives the processor's reset input. ` +
      `A capacitor CT from the CT pin to ground sets the reset delay; the figure gives no value. The MR pin is drawn with a short open stub, left unconnected. GND is grounded.`,
  });
  const ic = { x: 250, y: 90, w: 130, h: 120 };
  const pSENSE = 120, pCT = 180, pMR = 120, pRESET = 180;
  const xVdd = ic.x + ic.w / 2;
  s.ic(ic.x, ic.y, ic.w, ic.h, {
    top: [{ name: 'VDD', x: xVdd }],
    left: [{ name: 'SENSE', y: pSENSE }, { name: 'CT', y: pCT }],
    right: [{ name: 'MR', y: pMR }, { name: 'RESET', y: pRESET }],
    bottom: [{ name: 'GND', x: xVdd }],
  }, { title: part, subtitle: 'U1' });
  s.wire([xVdd, ic.y + ic.h + 12], [xVdd, GY]).ground(xVdd, GY);

  // the 3.3 V rail, to the VDD pin, the pull-up and the processor
  const xPro = 630, xPu = 540;
  s.port(54, RAIL, '3.3 V', 'in');
  s.wire([54, RAIL], [xPro + 35, RAIL]);
  s.dot(xVdd, RAIL).wire([xVdd, RAIL], [xVdd, ic.y - 12]);

  // SENSE
  if (adjustable) {
    const xR = 90, xC = 170;
    s.dot(xR, RAIL).resistor(xR, RAIL, xR, pSENSE).label(xR, 85, 'R1', '', 'left');
    s.dot(xR, pSENSE).resistor(xR, pSENSE, xR, GY).ground(xR, GY).label(xR, 185, 'R2', '', 'left');
    s.wire([xR, pSENSE], [ic.x - 12, pSENSE]);
    s.dot(xC, pSENSE).capacitor(xC, pSENSE, xC, GY).ground(xC, GY).label(xC, 185, 'C1', '1 nF', 'left');
  } else {
    const xS = 170;
    s.dot(xS, RAIL).wire([xS, RAIL], [xS, pSENSE], [ic.x - 12, pSENSE]);
  }

  // CT capacitor
  const xCt = 215;
  s.wire([ic.x - 12, pCT], [xCt, pCT]).dot(xCt, pCT).capacitor(xCt, pCT, xCt, GY).ground(xCt, GY).label(xCt, 215, 'CT', '', 'right');

  // MR: a short open stub
  const mrEnd = ic.x + ic.w + 34;
  s.wire([ic.x + ic.w + 12, pMR], [mrEnd, pMR]).add(`<circle class="sch-w" cx="${mrEnd + 2.5}" cy="${pMR}" r="2.5"/>`);
  s.text(mrEnd + 12, pMR + 4, 'not used', { cls: 'sch-net', anchor: 'start' });

  // RESET, its pull-up and the processor
  s.wire([ic.x + ic.w + 12, pRESET], [xPro - 12, pRESET]);
  s.dot(xPu, RAIL).resistor(xPu, RAIL, xPu, pRESET).dot(xPu, pRESET).label(xPu, 118, 'RPU', '50 kΩ', 'right');
  s.ic(xPro, 90, 70, 120, {
    top: [{ name: 'VDD', x: xPro + 35 }],
    left: [{ name: 'RESET', y: pRESET }],
    bottom: [{ name: 'GND', x: xPro + 35 }],
  }, { title: 'Processor' });
  s.wire([xPro + 35, RAIL], [xPro + 35, 78]).dot(xPro + 35, RAIL);
  s.wire([xPro + 35, 222], [xPro + 35, GY]).ground(xPro + 35, GY);
  return s;
}
