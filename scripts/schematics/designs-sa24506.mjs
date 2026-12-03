// SA24506, "Application Schematic (VOUT = 5 V)" and BOM, Rev. 1.0A page 21 (the same circuit as Figure 1 on page 1, with the bulk, high-frequency and sync parts added): a 3.5-36 V to 5 V buck converter at 400 kHz.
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

export function buck5V({ id, part = 'SA24506' }) {
  const s = new Sheet(1070, 580, {
    top: 10,
    id,
    title: `${part} application schematic, 5 V output`,
    desc:
      `Application schematic of the ${part} synchronous buck converter for a 5 V output at 400 kHz, redrawn from page 21 of the datasheet. The input VIN (3.5 to 36 V) feeds the IN pins (the figure's two IN pins, 8 and 12, are drawn as VIN1 and VIN2), with CIN1 (47 microfarads, electrolytic), CIN2 and CIN3 (10 microfarads) and CIN4 and CIN5 (100 nanofarads) to ground; the two PGND pins go to ground. ` +
      `A divider RENH (10 kilohms) and RENL (1 megohm) from VIN sets the level at EN/SYNC (the figure's jumper J1, which selects between that level and ground, is not drawn), and a clock CLK can be coupled in through CSYNC (1 nanofarad). RFS (33 kilohms) from FS to ground sets the switching frequency. ` +
      `VCC has a 1 microfarad capacitor CVCC to ground, and PG has a 100 kilohm pull-up RPG to VIN. The bootstrap capacitor CBS (100 nanofarads) goes between the CBS pin and LX, with RBS (10 ohms) between the RBS pin and the capacitor. ` +
      `LX feeds the 5.6 microhenry inductor L to VOUT, which has COUT (four 22 microfarad capacitors). The BIAS pin is fed from VOUT through RBIAS (0 ohms) with CBIAS (1 microfarad) to ground. The feedback divider RTOP (100 kilohms) and RBOT (24.9 kilohms) sets 5 V at FB, with a feed-forward capacitor CFF (47 picofarads) across RTOP. AGND goes to ground.`,
  });
  const ic = { x: 400, y: 100, w: 200, h: 400 };
  const lx = ic.x - 12, rx = ic.x + ic.w + 12;
  s.ic(ic.x, ic.y, ic.w, ic.h, {
    left: [{ name: 'VIN1', y: 130 }, { name: 'PGND1', y: 170 }, { name: 'EN/SYNC', y: 250 }, { name: 'FS', y: 290 }, { name: 'VCC', y: 370 }, { name: 'PG', y: 450 }],
    right: [{ name: 'VIN2', y: 130 }, { name: 'PGND2', y: 170 }, { name: 'BIAS', y: 210 }, { name: 'RBS', y: 260 }, { name: 'CBS', y: 310 }, { name: 'LX', y: 370 }, { name: 'FB', y: 450 }],
    bottom: [{ name: 'AGND', x: 500 }],
  }, { title: part });
  s.wire([500, 512], [500, 512]).ground(500, 512);

  // input rail, left bank
  s.port(100, 50, 'VIN', 'in').text(66, 36, '3.5–36 V', { cls: 'sch-net' });
  s.wire([100, 50], [750, 50]);
  s.wire([lx, 130], [370, 130], [370, 50]).dot(370, 50);
  s.wire([190, 170], [lx, 170]).ground(190, 170);
  for (const [x, ref, val, pol] of [[190, 'CIN1', '47 µF', true], [270, 'CIN2', '10 µF'], [350, 'CIN4', '100 nF']]) {
    s.dot(x, 50).capacitor(x, 50, x, 170, { polarized: !!pol });
    if (x !== 190) s.dot(x, 170);
    lab(s, pol ? x - 14 : x, 110, ref, [val], 'left');
  }
  // EN/SYNC: divider from VIN, CLK through CSYNC
  s.dot(120, 50).wire([120, 50], [120, 100]).resistor(120, 100, 120, 180).wire([120, 180], [120, 250]).dot(120, 250);
  s.resistor(120, 250, 120, 330).ground(120, 330);
  lab(s, 120, 140, 'RENH', ['10 kΩ'], 'left'); lab(s, 120, 290, 'RENL', ['1 MΩ'], 'left');
  s.wire([120, 250], [lx, 250]).dot(340, 250).capacitor(340, 250, 340, 210).wire([340, 210], [300, 210]).port(300, 210, 'CLK', 'in');
  lab(s, 340, 230, 'CSYNC', ['1 nF'], 'left');
  // FS, VCC, PG
  s.wire([lx, 290], [370, 290]).resistor(370, 290, 370, 325).ground(370, 325);
  lab(s, 370, 308, 'RFS', ['33 kΩ'], 'left');
  s.wire([lx, 370], [340, 370]).capacitor(340, 370, 340, 405).ground(340, 405);
  lab(s, 340, 388, 'CVCC', ['1 µF'], 'left');
  s.port(110, 450, 'VIN', 'in').wire([110, 450], [150, 450]).resistor(150, 450, 250, 450).wire([250, 450], [lx, 450]);
  lab(s, 200, 450, 'RPG', ['100 kΩ'], 'above');

  // right bank
  s.wire([rx, 130], [640, 130], [640, 50]).dot(640, 50).dot(680, 50);
  s.wire([rx, 170], [750, 170]).dot(680, 170).dot(715, 170).ground(715, 170);
  for (const [x, ref, val] of [[680, 'CIN5', '100 nF'], [750, 'CIN3', '10 µF']]) {
    s.capacitor(x, 50, x, 170);
    lab(s, x, 110, ref, [val], 'right');
  }
  // BIAS from VOUT through RBIAS, CBIAS to ground
  s.wire([rx, 210], [830, 210]).dot(800, 210).capacitor(800, 210, 800, 245).ground(800, 245);
  lab(s, 800, 228, 'CBIAS', ['1 µF'], 'right');
  s.resistor(830, 210, 910, 210).wire([910, 210], [930, 210], [930, 370]).dot(930, 370);
  lab(s, 870, 210, 'RBIAS', ['0 Ω'], 'above');
  // bootstrap and LX
  s.wire([rx, 260], [640, 260]).resistor(640, 260, 720, 260).wire([720, 260], [740, 260], [740, 310]);
  lab(s, 680, 260, 'RBS', ['10 Ω'], 'above');
  s.wire([rx, 310], [740, 310]).dot(740, 310).capacitor(740, 310, 740, 370).dot(740, 370);
  lab(s, 740, 340, 'CBS', ['100 nF'], 'left');
  s.wire([rx, 370], [740, 370], [750, 370]).inductor(750, 370, 830, 370).wire([830, 370], [1010, 370]);
  lab(s, 790, 370, 'L', ['5.6 µH'], 'above');
  s.port(1010, 370, 'VOUT', 'out').text(940, 354, '5 V', { cls: 'sch-net' });
  s.dot(975, 370).capacitor(975, 370, 975, 430).ground(975, 430);
  lab(s, 975, 400, 'COUT', ['4 × 22 µF'], 'right');
  // feedback
  s.dot(860, 370).capacitor(860, 370, 860, 450).wire([860, 450], [900, 450]);
  lab(s, 860, 410, 'CFF', ['47 pF'], 'left');
  s.dot(900, 370).resistor(900, 370, 900, 450).dot(900, 450);
  lab(s, 900, 410, 'RTOP', ['100 kΩ'], 'right');
  s.wire([rx, 450], [900, 450]).dot(860, 450);
  s.resistor(900, 450, 900, 530).ground(900, 530);
  lab(s, 900, 490, 'RBOT', ['24.9 kΩ'], 'right');
  return s;
}
