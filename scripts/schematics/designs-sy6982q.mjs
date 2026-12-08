// Application circuit of the Silergy SY6982Q two-cell boost charger (Rev.1.0), redrawn from Figure 1 on page 1, with the R1 / R2 thermistor network of page 10.
// Figure 1 prints no values. From the datasheet's text and test conditions: CBST 100 nF, CSVIN 4.7 µF or more, CBD and COUT 10 µF or more, RICHG 10 kΩ (1 A), CTIM 330 nF.
// Ours: L, RUP / RDOWN, the thermistor and R1 / R2 (the page's worked example), CV tied low (8.4 V) and the LED's series resistor, which the figure does not draw.
// No value is given for CICHG.
import { Sheet } from './lib.mjs';
import { flag } from './designs-sy24108.mjs';

export function sy6982qApplication({ id, part = 'SY6982Q' }) {
  const s = new Sheet(880, 630, {
    top: 14,
    id,
    minWidth: 780,
    title: `${part} two-cell charger application circuit`,
    desc:
      `Application circuit of the ${part} boost charger, redrawn from Figure 1 of the datasheet. A 5 V input feeds a 2.2 µH inductor to LX and also SVIN, which has 4.7 µF or more to ground. ` +
      'A 100 nF capacitor connects BST to LX. A status LED with a 1 kΩ resistor runs from SVIN to STAT. CV is tied to ground for 8.4 V. EN comes from the host and SYSRT goes to the system. ' +
      'BD has 10 µF or more to ground. BAT goes to the positive end of a two-cell pack and has 10 µF or more to ground. ' +
      'NTC is the junction of 10.7 kΩ from SVIN and 357 Ω in series with a 10 kΩ thermistor in the pack to ground. ' +
      'ICHG has 10 kΩ to ground with a capacitor of unstated value across it. TIM has 330 nF to ground. VSEN is the junction of 27.4 kΩ from SVIN and 10 kΩ to ground. SGND and PGND are ground.',
  });

  const ic = { x: 320, y: 30, w: 170, h: 540 };
  const lx = ic.x - 12;
  const rx = ic.x + ic.w + 12;
  const L = [['BST', 60], ['LX', 120], ['SVIN', 200], ['STAT', 290], ['EN', 390], ['CV', 440], ['SYSRT', 500]];
  const R = [['BD', 60], ['BAT', 150], ['NTC', 260], ['ICHG', 350], ['TIM', 450], ['VSEN', 520]];
  s.ic(ic.x, ic.y, ic.w, ic.h, {
    left: L.map(([name, y]) => ({ name, y })),
    right: R.map(([name, y]) => ({ name, y })),
    bottom: [{ name: 'SGND', x: 375 }, { name: 'PGND', x: 435 }],
  });
  s.text(ic.x + ic.w / 2, 310, part, { cls: 'sch-ictitle', anchor: 'middle' });
  s.wire([375, 582], [435, 582]).dot(405, 582).ground(405, 582);

  // ---------------- input side
  flag(s, 90, 120, 'VIN 5 V', 'in');
  s.wire([90, 120], [140, 120]).inductor(140, 120, 210, 120).wire([210, 120], [lx, 120]);
  s.label(175, 120, 'L', '2.2 µH', 'above');
  s.wire([lx, 60], [270, 60]).capacitor(270, 60, 270, 120).dot(270, 120).label(270, 88, 'CBST', '100 nF', 'left');
  s.dot(120, 120).wire([120, 120], [120, 200], [lx, 200]);
  s.dot(235, 200).capacitor(235, 200, 235, 232).ground(235, 232).label(235, 220, 'CSVIN', '≥4.7 µF', 'right');
  s.dot(150, 200).diode(150, 200, 150, 240, { kind: 'led', side: -1 }).resistor(150, 240, 150, 290).wire([150, 290], [lx, 290]);
  s.text(122, 214, 'LED', { cls: 'sch-ref', anchor: 'end' });
  s.label(150, 270, 'RLED', '1 kΩ', 'left');

  flag(s, 200, 390, 'EN', 'in');
  s.wire([200, 390], [lx, 390]);
  s.wire([lx, 440], [270, 440]).ground(270, 440);
  s.text(300, 430, 'low: 8.4 V', { cls: 'sch-val', anchor: 'end' });
  flag(s, 200, 500, 'SYSRT', 'out');
  s.wire([200, 500], [lx, 500]);

  // ---------------- output side
  s.wire([rx, 60], [610, 60]).capacitor(610, 60, 610, 92).ground(610, 92).label(610, 78, 'CBD', '≥10 µF', 'right');

  s.wire([rx, 150], [800, 150]);
  s.dot(610, 150).capacitor(610, 150, 610, 182).ground(610, 182).label(610, 168, 'COUT', '≥10 µF', 'right');

  // thermistor network and the pack
  s.add('<rect class="sch-w" x="682" y="165" width="150" height="178" rx="4" style="fill:none" stroke-dasharray="6 4"/>');
  s.text(757, 183, '2-cell pack', { cls: 'sch-val', anchor: 'middle' });
  s.text(580, 207, 'SVIN', { cls: 'sch-net', anchor: 'middle' });
  s.resistor(580, 213, 580, 260).dot(580, 260).wire([rx, 260], [596, 260]).resistor(596, 260, 656, 260).wire([656, 260], [710, 260]);
  s.label(580, 236, 'R1', '10.7 kΩ', 'left');
  s.label(626, 260, 'R2', '357 Ω', 'above');
  s.resistor(710, 260, 710, 312).ground(710, 312).add('<path class="sch-w" d="M696 302 L724 270"/>');
  s.label(710, 286, 'RNTC', '10 kΩ', 'right');
  // two cells in series
  s.wire([800, 150], [800, 196]);
  for (const y of [196, 220]) {
    s.wire([787, y], [813, y]).wire([793, y + 8], [807, y + 8]);
  }
  s.wire([800, 204], [800, 220]).wire([800, 228], [800, 312]).ground(800, 312);
  s.text(818, 196, '+', { cls: 'sch-val' });

  s.wire([rx, 350], [660, 350]).dot(580, 350);
  s.resistor(580, 350, 580, 395).ground(580, 395).label(580, 374, 'RICHG', '10 kΩ', 'left');
  s.capacitor(660, 350, 660, 395).ground(660, 395).label(660, 374, 'CICHG', 'value not given', 'right');

  s.wire([rx, 450], [580, 450]).capacitor(580, 450, 580, 482).ground(580, 482).label(580, 468, 'CTIM', '330 nF', 'right');

  s.wire([rx, 520], [700, 520]).dot(700, 520);
  s.text(700, 462, 'SVIN', { cls: 'sch-net', anchor: 'middle' });
  s.resistor(700, 468, 700, 520).resistor(700, 520, 700, 565).ground(700, 565);
  s.label(700, 494, 'RUP', '27.4 kΩ', 'right');
  s.label(700, 546, 'RDOWN', '10 kΩ', 'right');
  return s;
}
