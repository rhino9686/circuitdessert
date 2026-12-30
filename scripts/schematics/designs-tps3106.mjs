// TPS3106K33 (TI, SLVS363H, January 2026): the "Typical Application Schematic" on page 1 of the datasheet. The TPS3106K33DBV watches its own 3.3 V supply on VDD
// and a 1.6 V rail through the divider R1 / R2 on SENSE. The two open-drain outputs RSTVDD and RSTSENSE are tied together and share one pull-up R3 to 3.3 V, and the
// pair drives the RESET input of a DSP whose VIO runs from 3.3 V and VCORE from 1.6 V. MR is drawn with a short open stub. The figure gives no resistor values.
// The active-low names (MR, RSTVDD, RSTSENSE and the DSP's RESET) are drawn with a bar, as the datasheet draws them.
import { Sheet } from './lib.mjs';

export function tps3106Application({ id, part = 'TPS3106K33' }) {
  const R33 = 50, R16 = 78, GY = 262;
  const s = new Sheet(780, 296, {
    top: 0,
    id,
    title: `${part} typical application`,
    desc:
      `Typical application of the ${part} supervisory circuit, redrawn from the figure on the first page of the datasheet. ` +
      `A 3.3 V rail feeds the VDD pin and the DSP's VIO pin, and a 1.6 V rail feeds the DSP's VCORE pin. ` +
      `A divider, R1 from the 1.6 V rail to the SENSE pin and R2 from SENSE to ground, sets the voltage at which RSTSENSE asserts; the figure gives no values. ` +
      `The open-drain outputs RSTVDD and RSTSENSE are joined, and a pull-up resistor R3 from 3.3 V to that node feeds the DSP's active-low RESET input. ` +
      `The MR pin is drawn with a short open stub, left unconnected. GND is grounded.`,
  });
  const ic = { x: 240, y: 100, w: 180, h: 120 };
  const pMR = 130, pSENSE = 170, pRSTVDD = 130, pRSTSENSE = 170;
  const xVdd = ic.x + ic.w / 2;
  s.ic(ic.x, ic.y, ic.w, ic.h, {
    top: [{ name: 'VDD', x: xVdd }],
    left: [{ name: '~{MR}', y: pMR }, { name: 'SENSE', y: pSENSE }],
    right: [{ name: '~{RSTVDD}', y: pRSTVDD }, { name: '~{RSTSENSE}', y: pRSTSENSE }],
    bottom: [{ name: 'GND', x: xVdd }],
  }, { title: part + 'DBV', subtitle: 'U1' });
  s.wire([xVdd, ic.y + ic.h + 12], [xVdd, GY]).ground(xVdd, GY);

  // rails
  const xPro = 600, xPu = 560, xDsp = 640;
  s.port(54, R33, '3.3 V', 'in').wire([54, R33], [xDsp + 75, R33]);
  s.port(54, R16, '1.6 V', 'in').wire([54, R16], [xDsp + 30, R16]);
  s.dot(xVdd, R33).wire([xVdd, R33], [xVdd, ic.y - 12]);

  // SENSE divider from the 1.6 V rail
  const xR = 120;
  s.dot(xR, R16).resistor(xR, R16, xR, pSENSE).label(xR, 118, 'R1', '', 'left');
  s.dot(xR, pSENSE).resistor(xR, pSENSE, xR, GY).ground(xR, GY).label(xR, 210, 'R2', '', 'left');
  s.wire([xR, pSENSE], [ic.x - 12, pSENSE]);

  // MR: a short open stub
  const mrEnd = ic.x - 44;
  s.wire([ic.x - 12, pMR], [mrEnd, pMR]).add(`<circle class="sch-w" cx="${mrEnd - 2.5}" cy="${pMR}" r="2.5"/>`);
  s.text(mrEnd - 10, pMR + 4, 'not used', { cls: 'sch-net', anchor: 'end' });

  // the two outputs joined, pull-up R3 and the DSP RESET input
  const xJ = ic.x + ic.w + 40;
  s.wire([ic.x + ic.w + 12, pRSTVDD], [xJ, pRSTVDD]).wire([ic.x + ic.w + 12, pRSTSENSE], [xJ, pRSTSENSE], [xJ, pRSTVDD]).dot(xJ, pRSTVDD);
  s.wire([xJ, pRSTVDD], [xDsp - 12 - 0, pRSTVDD]);
  s.dot(xPu, R33).resistor(xPu, R33, xPu, pRSTVDD).dot(xPu, pRSTVDD).label(xPu, 100, 'R3', '', 'right');
  s.ic(xDsp, 100, 100, 120, {
    top: [{ name: 'VIO', x: xDsp + 80 }, { name: 'VCORE', x: xDsp + 28 }],
    left: [{ name: '~{RESET}', y: pRSTVDD }],
    bottom: [{ name: 'GND', x: xDsp + 50 }],
  }, { title: 'DSP' });
  s.wire([xDsp + 80, R33], [xDsp + 80, 88]).dot(xDsp + 80, R33);
  s.wire([xDsp + 28, R16], [xDsp + 28, 88]).dot(xDsp + 28, R16);
  s.wire([xDsp + 50, 232], [xDsp + 50, GY]).ground(xDsp + 50, GY);
  return s;
}
