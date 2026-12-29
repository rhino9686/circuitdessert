// Schematics for the two eight-pin current-shunt monitors with an overcurrent comparator (TI INA301, Silergy SY24631), which share a pinout.
// shuntAlert: one device on a shunt, drawn from the Silergy SY24631 application schematic (page 7, 50 mOhm shunt, 25 kOhm RLIMIT) and, with no values, from the INA301
// functional block diagram (section 7.2) and the input-filter and protection figures (39 and 41). ina301Bidirectional: Figure 42 of the INA301 datasheet (SBOS713A), two devices and an AND gate.
import { Sheet } from './lib.mjs';

export function shuntAlert({ id, part, title, desc, vals, notes }) {
  const s = new Sheet(900, 440, { id, top: 20, title, desc });
  const ic = { x: 300, y: 90, w: 190, h: 220 };
  const lx = ic.x - 12, rx = ic.x + ic.w + 12;
  const yP = 150, yN = 230;
  const yOUT = 120, yAL = 170, yRS = 220, yLI = 270;
  s.ic(ic.x, ic.y, ic.w, ic.h, {
    left: [{ name: 'IN+', y: yP }, { name: 'IN−', y: yN }],
    right: [{ name: 'OUT', y: yOUT }, { name: 'ALERT', y: yAL }, { name: 'RESET', y: yRS }, { name: 'LIMIT', y: yLI }],
    top: [{ name: 'VS', x: 340 }],
    bottom: [{ name: 'GND', x: 410 }],
  }, { title: part, subtitle: 'U1' });

  // ---- supply, shunt and load
  s.add('<circle class="sch-w" cx="90" cy="100" r="3"/>');
  s.text(90, 54, 'Supply to', { cls: 'sch-net', anchor: 'middle' });
  s.text(90, 70, 'the load', { cls: 'sch-net', anchor: 'middle' });
  s.text(90, 86, '0 V to 36 V', { cls: 'sch-net', anchor: 'middle' });
  s.wire([90, 103], [90, yP]).dot(90, yP);
  s.resistor(90, yP, 90, yN).label(90, 190, 'RSENSE', vals.rsense, 'right');
  s.dot(90, yN).wire([90, yN], [90, 262]);
  s.add('<rect class="sch-w" x="55" y="262" width="70" height="44" rx="3" fill="none"/>');
  s.text(90, 289, 'Load', { cls: 'sch-ictitle', anchor: 'middle' });
  s.wire([90, 306], [90, 326]).ground(90, 326);
  s.wire([90, yP], [lx, yP]);
  s.wire([90, yN], [lx, yN]);

  // ---- VS rail, bypass capacitor and the ALERT pull-up
  s.wire([340, ic.y - 12], [340, 50], [250, 50]).port(250, 50, 'VS', 'in').text(252, 34, '2.7 V to 5.5 V', { cls: 'sch-net', anchor: 'end' });
  s.dot(290, 50).capacitor(290, 50, 290, 100).ground(290, 100).label(290, 74, 'CBYPASS', vals.cbypass, 'left');
  s.wire([340, 50], [600, 50]);
  s.wire([600, 50], [600, 62]).resistor(600, 62, 600, 142);
  s.label(600, 100, 'RALERT', vals.ralert, 'right');
  s.wire([600, 142], [600, yAL]).dot(600, yAL);

  // ---- output nets
  s.wire([rx, yOUT], [700, yOUT]).port(700, yOUT, 'OUT', 'out', 56);
  s.wire([rx, yAL], [700, yAL]).port(700, yAL, 'ALERT', 'out', 64);
  s.hwire(yRS, rx, 700, []);
  s.port(700, yRS, 'RESET', 'out', 64);

  // ---- RLIMIT
  s.wire([rx, yLI], [560, yLI]).dot(560, yLI);
  s.wire([560, yLI], [560, 280]).resistor(560, 280, 560, 350).ground(560, 350).label(560, 316, 'RLIMIT', vals.rlimit, 'right');

  // ---- GND
  s.wire([410, ic.y + ic.h + 12], [410, 350]).ground(410, 350);

  notes.forEach((t, i) => s.text(54, 390 + i * 16, t, { cls: 'sch-net', anchor: 'start' }));
  return s;
}

export function ina301Bidirectional({ id }) {
  const s = new Sheet(1040, 830, {
    id,
    top: 20,
    title: 'INA301 bidirectional application',
    desc:
      'Bidirectional overcurrent detection with two INA301 devices, redrawn from Figure 42 of its datasheet. A power supply of 0 V to 36 V feeds a shunt resistor and a load, with current either way. ' +
      'The first device U1 has IN+ on the supply side of the shunt and IN- on the load side and gives OCP+. The second, U2, has its inputs reversed, IN+ on the load side, and gives OCP-. ' +
      'Each has a 0.1 microfarad CBYPASS on a 2.7 V to 5.5 V supply, a 10 kilohm pull-up RPULL-UP on ALERT and a limit resistor RLIMIT from LIMIT to ground. The two ALERT outputs go to an AND gate whose output is high if neither limit is exceeded. OUT is drawn open and RESET is not drawn.',
  });
  const unit = (y0, ref, nameAlert) => {
    const ic = { x: 400, y: y0, w: 190, h: 170 };
    const lx = ic.x - 12, rx = ic.x + ic.w + 12;
    const yP = y0 + 50, yN = y0 + 100, yOUT = y0 + 30, yAL = y0 + 90, yLI = y0 + 140;
    s.ic(ic.x, ic.y, ic.w, ic.h, {
      left: [{ name: 'IN+', y: yP }, { name: 'IN−', y: yN }],
      right: [{ name: 'OUT', y: yOUT }, { name: 'ALERT', y: yAL }, { name: 'LIMIT', y: yLI }],
      top: [{ name: 'VS', x: 440 }],
      bottom: [{ name: 'GND', x: 510 }],
    }, { title: 'INA301', subtitle: ref });
    const yS = y0 - 60;
    s.wire([440, y0 - 12], [440, yS], [330, yS]).port(330, yS, 'VS', 'in', 40);
    s.text(290, yS - 14, '2.7 V to 5.5 V', { cls: 'sch-net', anchor: 'middle' });
    s.dot(380, yS).capacitor(380, yS, 380, yS + 50).ground(380, yS + 50).label(380, yS + 28, 'CBYPASS', '0.1 µF', 'left');
    s.wire([440, yS], [700, yS]).wire([700, yS], [700, yS + 10]).resistor(700, yS + 10, 700, yS + 90);
    s.text(716, yS + 48, 'R<tspan class="sch-sub" dy="2.5">PULL-UP</tspan>', { cls: 'sch-ref', raw: true });
    s.text(716, yS + 61, '10 kΩ', { cls: 'sch-val' });
    s.wire([700, yS + 90], [700, yAL]).dot(700, yAL);
    s.wire([rx, yAL], [700, yAL], [860, yAL]);
    s.text(780, yAL - 8, nameAlert, { cls: 'sch-net', anchor: 'middle' });
    s.wire([rx, yOUT], [rx + 36, yOUT]).text(rx + 42, yOUT + 4, 'open', { cls: 'sch-net', anchor: 'start' });
    s.wire([rx, yLI], [640, yLI]).dot(640, yLI);
    s.resistor(640, yLI, 640, yLI + 70).ground(640, yLI + 70).label(640, yLI + 40, 'RLIMIT', '', 'right');
    s.wire([510, ic.y + ic.h + 12], [510, ic.y + ic.h + 50]).ground(510, ic.y + ic.h + 50);
    return { yP, yN, lx, yAL };
  };
  const u1 = unit(160, 'U1', 'OCP+');
  const u2 = unit(500, 'U2', 'OCP−');

  // ---- supply, shunt and load; bus A (x 190) is the supply side, bus B (x 250) the load side
  s.add('<circle class="sch-w" cx="90" cy="150" r="3"/>');
  s.text(90, 108, 'Power supply', { cls: 'sch-net', anchor: 'middle' });
  s.text(90, 124, '0 V to 36 V', { cls: 'sch-net', anchor: 'middle' });
  s.wire([90, 153], [90, 200]).dot(90, 200);
  s.resistor(90, 200, 90, 320).label(90, 262, 'RSHUNT', '', 'right');
  s.dot(90, 320).wire([90, 320], [90, 370]);
  s.add('<rect class="sch-w" x="55" y="370" width="70" height="44" rx="3" fill="none"/>');
  s.text(90, 397, 'Load', { cls: 'sch-ictitle', anchor: 'middle' });
  s.wire([90, 414], [90, 440]).ground(90, 440);
  // bus A: supply side to U1 IN+ and U2 IN-
  s.wire([90, 200], [190, 200]).dot(190, 200);
  s.wire([190, 200], [190, u1.yP]).wire([190, u1.yP], [u1.lx, u1.yP]);
  s.wire([190, 200], [190, u2.yN]).wire([190, u2.yN], [u2.lx, u2.yN]);
  // bus B: load side to U1 IN- and U2 IN+
  s.hwire(320, 90, 250, [190]).dot(250, 320);
  s.wire([250, 320], [250, u1.yN]).wire([250, u1.yN], [u1.lx, u1.yN]);
  s.wire([250, 320], [250, u2.yP]).wire([250, u2.yP], [u2.lx, u2.yP]);

  // ---- AND gate
  const yA = 390;
  s.wire([860, u1.yAL], [860, yA - 25], [890, yA - 25]);
  s.wire([860, u2.yAL], [860, yA + 25], [890, yA + 25]);
  s.dot(860, u1.yAL).dot(860, u2.yAL);
  s.add(`<path class="sch-ic" d="M890 ${yA - 40} L915 ${yA - 40} A25 40 0 0 1 915 ${yA + 40} L890 ${yA + 40} Z"/>`);
  s.wire([940, yA], [1030, yA]);
  s.text(950, yA - 8, 'Output', { cls: 'sch-net', anchor: 'start' });
  s.text(900, yA + 4, 'AND', { cls: 'sch-pin', anchor: 'middle' });

  s.text(24, 780, 'Redrawn from Figure 42 of the datasheet. The figure labels the shunt only by a current arrow (RSHUNT is our name) and the two RLIMIT resistors have no values,', { cls: 'sch-net', anchor: 'start' });
  s.text(24, 796, 'and draws OUT open on both devices. It does not draw the RESET pins, which the datasheet says set transparent mode (low) or latch mode (high);', { cls: 'sch-net', anchor: 'start' });
  s.text(24, 812, 'a real design has to tie or drive them. The AND output is high when neither alert is active.', { cls: 'sch-net', anchor: 'start' });
  return s;
}

export function sy24631Application({ id }) {
  return shuntAlert({
    id, part: 'SY24631', title: 'SY24631 application schematic',
    desc:
      'Application schematic of the SY24631 current-shunt monitor with overcurrent comparator, redrawn from page 7 of its datasheet. A supply of 0 V to 36 V feeds a 50 milliohm sense resistor RSENSE in series with a load; IN+ is on the supply side and IN- on the load side. ' +
      'VS takes 2.7 V to 5.5 V with a 100 nanofarad capacitor CBYPASS to ground. The open-drain ALERT output is pulled up to VS through RALERT, 10 kilohms. RLIMIT, 25 kilohms from LIMIT to ground, sets the trip threshold. OUT, ALERT and RESET go out as nets.',
    vals: { rsense: '50 mΩ', cbypass: '100 nF', ralert: '10 kΩ', rlimit: '25 kΩ' },
    notes: [
      'Redrawn from the application schematic on page 7 of the datasheet, with its values. In the datasheet RESET is drawn as a net with a test point and no',
      'connection to the supply; tie it low for transparent mode or high for latch mode. The power rail on the left and the load are generic.',
    ],
  });
}

export function ina301Unidirectional({ id }) {
  return shuntAlert({
    id, part: 'INA301', title: 'INA301 on a shunt, one direction',
    desc:
      'Overcurrent detection on one direction of current with an INA301, drawn from the functional block diagram (section 7.2) and the input filter figure (Figure 39) of its datasheet. A power supply of 0 V to 36 V feeds a sense resistor in series with a load. ' +
      'VS takes 2.7 V to 5.5 V with a 0.1 microfarad capacitor CBYPASS to ground. The open-drain ALERT output is pulled up to VS through RPULL-UP, 10 kilohms. RLIMIT from LIMIT to ground sets the trip threshold. OUT, ALERT and RESET go out as nets.',
    vals: { rsense: '', cbypass: '0.1 µF', ralert: '10 kΩ', rlimit: '' },
    notes: [
      'Drawn from the INA301 functional block diagram (7.2) and the circuits of Figures 39 and 41. The datasheet gives no value for the sense resistor or RLIMIT,',
      'and its figures leave RESET undrawn; tie it low for transparent mode or high for latch mode. This page uses the Silergy SY24631 figure for the values.',
    ],
  });
}
