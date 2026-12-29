// Silergy SQ76106C3 module: the datasheet's "Application Schematic (VOUT = 3.3V)" (Rev. 1.0A, page 21) with its BOM.
import { Sheet } from './lib.mjs';

export function sq76106c3Application({ id, part = 'SQ76106C3' }) {
  const s = new Sheet(1250, 500, {
    top: 36,
    id,
    title: `${part} application circuit, 3.3 V output`,
    desc:
      `Application schematic of the ${part} step-down module, redrawn from page 21 of the datasheet. VIN feeds the VIN pins with CIN1 (47 microfarads), CIN2 to CIN4 (three 10 microfarad) and CIN5 (1 microfarad) to ground; EN comes from VIN through RENH 10 kilohms, with RENL to ground not placed. ` +
      `PGOOD has a 100 kilohm pull-up RPG to the VCC pin, which has a 1 microfarad CVCC to ground. MODE has RMODE 34.8 kilohms to ground, SS has CSS 22 nanofarads, and CS has RCS 7.5 kilohms. The inductor is inside the module, so VOUT is the output, with six 22 microfarad capacitors COUT1 to COUT6 (three drawn, two each), ` +
      `RH (2 kilohms, with CFF 4.7 nanofarads across it) from the output to FB and RL (442 ohms) from FB to RGND. SW and BST are not connected; PGND and AGND go to ground, joined at one point.`,
  });
  const ic = { x: 560, y: 90, w: 190, h: 330 };
  const lx = ic.x - 12, rx = ic.x + ic.w + 12;
  const yVIN = 120, yEN = 190, yPG = 250, yVCC = 310, yMODE = 340;
  const yVO = 120, yFB = 190, yRG = 230, ySS = 270, yCS = 350;
  s.ic(ic.x, ic.y, ic.w, ic.h, {
    left: [{ name: 'VIN', y: yVIN }, { name: 'EN', y: yEN }, { name: 'PGOOD', y: yPG }, { name: 'VCC', y: yVCC }, { name: 'MODE', y: yMODE }],
    right: [{ name: 'VOUT', y: yVO }, { name: 'FB', y: yFB }, { name: 'RGND', y: yRG }, { name: 'SS', y: ySS }, { name: 'CS', y: yCS }],
    bottom: [{ x: 610, name: 'PGND' }, { x: 700, name: 'AGND' }],
  }, { title: part, subtitle: 'inductor inside' });
  s.text(ic.x + ic.w / 2, 150, 'SW, BST', { cls: 'sch-val', anchor: 'middle' }).text(ic.x + ic.w / 2, 164, 'not connected', { cls: 'sch-val', anchor: 'middle' });
  s.ground(610, 432);
  s.ground(700, 432);

  // input rail: CIN1 .. CIN5, EN divider
  const xC = [110, 230, 350];
  s.port(50, yVIN, 'VIN', 'in');
  s.wire([50, yVIN], [lx, yVIN]);
  s.dot(xC[0], yVIN).capacitor(xC[0], yVIN, xC[0], 250, { polarized: true }).ground(xC[0], 250).label(xC[0], 185, 'CIN1', '47 µF', 'left');
  s.dot(xC[1], yVIN).capacitor(xC[1], yVIN, xC[1], 250).ground(xC[1], 250).label(xC[1], 185, 'CIN2–4', '3 × 10 µF', 'right');
  s.dot(xC[2], yVIN).capacitor(xC[2], yVIN, xC[2], 250).ground(xC[2], 250).label(xC[2], 185, 'CIN5', '1 µF', 'right');
  const xE = 470;
  s.dot(xE, yVIN).resistor(xE, yVIN, xE, yEN).dot(xE, yEN).label(xE, 150, 'RENH', '10 kΩ', 'right');
  s.wire([xE, yEN], [lx, yEN]);
  s.text(xE + 10, yEN + 22, 'RENL not placed', { cls: 'sch-val', anchor: 'start' });
  // PGOOD pull-up to VCC, CVCC
  const xP = 500, xV = 430;
  s.wire([lx, yPG], [xP, yPG]).resistor(xP, yPG, xP, yVCC).dot(xP, yVCC).label(xP, 275, 'RPG', '100 kΩ', 'left');
  s.wire([lx, yVCC], [xV, yVCC]).dot(xV, yVCC).capacitor(xV, yVCC, xV, 395).ground(xV, 395).label(xV, 345, 'CVCC', '1 µF', 'left');
  // MODE
  s.wire([lx, yMODE], [520, yMODE]).resistor(520, yMODE, 520, 410).ground(520, 410).label(520, 372, 'RMODE', '34.8 kΩ', 'left');

  // output
  const xRH = 860, xCff = 930, outEnd = 1170;
  const xCo = [1030, 1080, 1130];
  s.wire([rx, yVO], [outEnd, yVO]);
  s.dot(xRH, yVO).resistor(xRH, yVO, xRH, yFB).label(xRH, 150, 'RH', '2 kΩ', 'left');
  s.dot(xCff, yVO).capacitor(xCff, yVO, xCff, yFB).label(xCff, 150, 'CFF', '4.7 nF', 'right');
  s.wire([rx, yFB], [xCff, yFB]).dot(xRH, yFB);
  s.resistor(xRH, yFB, xRH, yRG).dot(xRH, yRG).label(xRH, 214, 'RL', '442 Ω', 'right');
  s.wire([rx, yRG], [xRH, yRG]).wire([xRH, yRG], [xRH, yRG + 20]).ground(xRH, yRG + 20);
  s.wire([rx, ySS], [800, ySS]).capacitor(800, ySS, 800, 395).ground(800, 395).label(800, 320, 'CSS', '22 nF', 'right');
  s.wire([rx, yCS], [930, yCS]).resistor(930, yCS, 930, 410).ground(930, 410).label(930, 372, 'RCS', '7.5 kΩ', 'right');
  for (const x of xCo) s.dot(x, yVO).capacitor(x, yVO, x, 250).ground(x, 250);
  s.text(1080, 292, 'COUT1–6: 6 × 22 µF', { cls: 'sch-val', anchor: 'middle' }).text(1080, 306, '(three drawn, two each)', { cls: 'sch-val', anchor: 'middle' });
  s.port(outEnd, yVO, 'VOUT', 'out').text(outEnd + 2, yVO + 26, '3.3 V', { cls: 'sch-net', anchor: 'start' });
  return s;
}
