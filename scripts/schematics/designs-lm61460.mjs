// LM61460, "Figure 9-1. Example Application Circuit" (SNVSBD5D, page 28) with the 5 V, 400 kHz values of Table 9-2 and Section 9.2.2: a 5-36 V to 5 V buck converter.
import { Sheet } from './lib.mjs';

function lab(s, x, y, ref, vals = [], side = 'right') {
  const anchor = side === 'left' ? 'end' : side === 'right' ? 'start' : 'middle';
  const dx = side === 'left' ? -16 : side === 'right' ? 16 : 0;
  const n = 1 + vals.length;
  let y0;
  if (side === 'above') y0 = y - 18 - 13 * (n - 1);
  else if (side === 'below') y0 = y + 24;
  else y0 = y + 4 - 6.5 * (n - 1);
  s.text(x + dx, y0, ref, { cls: 'sch-ref', anchor });
  vals.forEach((v, i) => s.text(x + dx, y0 + 13 * (i + 1), v, { cls: 'sch-val', anchor }));
}

export function buck5V({ id, part = 'LM61460', fig = 'Figure 9-1', l = '4.7 µH', lWords = '4.7 microhenry', cout = '2 × 47 µF', coutWords = 'two 47 microfarad capacitors' }) {
  const s = new Sheet(1130, 580, {
    top: 10,
    id,
    title: `${part} application schematic, 5 V output at 400 kHz`,
    desc:
      `Application schematic of the ${part} synchronous buck converter for a 5 V output at 400 kHz, redrawn from ${fig} of the datasheet with the values of Table 9-2 and Section 9.2.2. The input VIN (5 to 36 V in the figure) feeds the VIN1 and VIN2 pins, each with a ceramic capacitor to ground at its own PGND pin (CIN_HF1 and CIN_HF2, 4.7 microfarads with a 100 nanofarad capacitor beside each) and a bulk capacitor CIN-BLK on the rail. ` +
      `RENT connects EN/SYNC to VIN. RRT (33.2 kilohms) from RT to ground sets 400 kHz. VCC has a 1 microfarad capacitor CVCC to ground. SW feeds the ${lWords} inductor L1 to the output, which has COUT (${coutWords}). ` +
      `The bootstrap capacitor CBT (100 nanofarads) goes between SW and the CBOOT pin, and the RBOOT pin connects to the CBOOT pin side of that capacitor (the figure draws a plain wire; Table 9-2 gives RBOOT as 0 ohms). The BIAS pin is wired to the output. PGOOD is an open-drain output with a pull-up RPG to the output and a flag terminal. ` +
      `The feedback divider RFBT (100 kilohms) and RFBB (24.9 kilohms) sets 5 V at FB, with CFF (22 picofarads) in series with RFF (1 kilohm) across RFBT. AGND goes to ground.`,
  });
  const ic = { x: 400, y: 100, w: 200, h: 400 };
  const lx = ic.x - 12, rx = ic.x + ic.w + 12;
  s.ic(ic.x, ic.y, ic.w, ic.h, {
    left: [{ name: 'VIN1', y: 130 }, { name: 'PGND1', y: 170 }, { name: 'EN/SYNC', y: 250 }, { name: 'RT', y: 290 }, { name: 'VCC', y: 370 }],
    right: [{ name: 'VIN2', y: 130 }, { name: 'PGND2', y: 170 }, { name: 'PGOOD', y: 215 }, { name: 'BIAS', y: 255 }, { name: 'SW', y: 310 }, { name: 'CBOOT', y: 370 }, { name: 'RBOOT', y: 415 }, { name: 'FB', y: 460 }],
    bottom: [{ name: 'AGND', x: 500 }],
  }, { title: part });
  s.wire([500, 512], [500, 512]).ground(500, 512);

  // input rail, left bank
  s.port(100, 50, 'VIN', 'in').text(66, 36, '5–36 V', { cls: 'sch-net' });
  s.wire([100, 50], [870, 50]);
  s.wire([lx, 130], [370, 130], [370, 50]).dot(370, 50);
  s.wire([190, 170], [lx, 170]).ground(190, 170);
  for (const [x, ref, val] of [[270, 'CIN_HF1', '4.7 µF'], [350, '', '100 nF']]) {
    s.dot(x, 50).capacitor(x, 50, x, 170).dot(x, 170);
    lab(s, x, 110, ref, [val], 'left');
  }
  // EN/SYNC from VIN through RENT
  s.dot(120, 50).wire([120, 50], [120, 100]).resistor(120, 100, 120, 180).wire([120, 180], [120, 250], [lx, 250]);
  lab(s, 120, 140, 'RENT', [], 'left');
  // RT, VCC
  s.wire([lx, 290], [370, 290]).resistor(370, 290, 370, 335).ground(370, 335);
  lab(s, 370, 312, 'RRT', ['33.2 kΩ'], 'left');
  s.wire([lx, 370], [340, 370]).capacitor(340, 370, 340, 405).ground(340, 405);
  lab(s, 340, 388, 'CVCC', ['1 µF'], 'left');

  // right bank of the input
  s.wire([rx, 130], [640, 130], [640, 50]).dot(640, 50).dot(680, 50);
  s.wire([rx, 170], [870, 170]).dot(680, 170).dot(750, 170).dot(715, 170).ground(715, 170);
  s.dot(750, 50);
  for (const [x, ref, val] of [[680, '', '100 nF'], [750, 'CIN_HF2', '4.7 µF']]) {
    s.capacitor(x, 50, x, 170);
    lab(s, x, 110, ref, [val], 'right');
  }
  s.dot(870, 50).capacitor(870, 50, 870, 170, { polarized: true }).dot(870, 170);
  lab(s, 870, 110, 'CIN-BLK', [], 'right');

  // PGOOD with its pull-up to the output, and the BIAS tie
  s.wire([rx, 215], [1070, 215]).dot(1000, 215);
  s.port(1070, 215, 'PGOOD', 'out');
  s.resistor(1000, 215, 1000, 310);
  lab(s, 1000, 262, 'RPG', ['100 kΩ'], 'right');
  s.wire([rx, 255], [860, 255], [860, 310]).dot(860, 310);

  // bootstrap, RBOOT and SW
  s.wire([rx, 310], [740, 310], [750, 310]).dot(740, 310).capacitor(740, 310, 740, 370).dot(740, 370);
  lab(s, 740, 340, 'CBT', ['100 nF'], 'left');
  s.wire([rx, 370], [740, 370]);
  s.wire([rx, 415], [640, 415]).resistor(640, 415, 720, 415).wire([720, 415], [740, 415], [740, 370]);
  lab(s, 680, 415, 'RBOOT', ['0 Ω'], 'above');
  s.inductor(750, 310, 830, 310).wire([830, 310], [1070, 310]);
  lab(s, 790, 310, 'L1', [l], 'above');
  s.port(1070, 310, 'Output', 'out').text(1034, 294, '5 V', { cls: 'sch-net' });
  s.dot(1030, 310).capacitor(1030, 310, 1030, 380).ground(1030, 380);
  lab(s, 1030, 345, 'COUT', [cout], 'left');

  // feedback: RFF + CFF in series across RFBT, divider to FB
  s.dot(860, 310).resistor(860, 310, 860, 370).capacitor(860, 370, 860, 460).wire([860, 460], [900, 460]);
  lab(s, 860, 340, 'RFF', ['1 kΩ'], 'left');
  lab(s, 860, 415, 'CFF', ['22 pF'], 'left');
  s.dot(900, 310).resistor(900, 310, 900, 460).dot(900, 460);
  lab(s, 900, 385, 'RFBT', ['100 kΩ'], 'right');
  s.wire([rx, 460], [900, 460]).dot(860, 460);
  s.resistor(900, 460, 900, 540).ground(900, 540);
  lab(s, 900, 500, 'RFBB', ['24.9 kΩ'], 'right');
  return s;
}
