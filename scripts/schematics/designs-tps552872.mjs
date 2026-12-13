// TPS552872, Figure 8-1 ("12-V Power Supply With 9-V to 18-V Input Voltage", SLVSHG1, datasheet page 21), redrawn.
// The figure gives one value, C2 = 4 x 22 µF, and the design section gives others in text: the FSW resistor R5 9.3 kΩ for 2 MHz (8.2.2.1), the 1 µH inductor L1 (8.2.2.3, Coilcraft XGL5030-102),
// about 20 µF of input capacitance C1 (8.2.2.4), the 20 mΩ current-sense resistor R4 (8.2.2.6), the 0.1 µF bootstrap capacitors C4 and C5 and a VCC capacitor C3 of more than 4.7 µF (pin table).
// R1, R2, C6, C7, R3, C8 and the CDC resistor have no value in the datasheet and are drawn without one. The figure labels both the lower feedback resistor and the CDC resistor R2; the CDC one is drawn as RCDC.
// The pins are as in Figure 8-1: BOOT1 and SW1, SW2 and BOOT2 on top; VIN, VCC, AGND, EN/UVLO, PG, CC, EXTVCC, DITH/SYNC and FSW on the left; VOUT, PGND, ISP, ISN, FB, COMP, MODE and CDC on the right.
import { Sheet } from './lib.mjs';

function terminal(s, x, y, text, side = 'right') {
  const cx = side === 'right' ? x + 4 : x - 4;
  s.add(`<circle class="sch-w" cx="${cx}" cy="${y}" r="3.5"/>`);
  if (side === 'right') s.text(x + 14, y + 4, text, { cls: 'sch-net', anchor: 'start' });
  else s.text(x - 14, y + 4, text, { cls: 'sch-net', anchor: 'end' });
}

export function tps552872Application({ id }) {
  const s = new Sheet(1160, 620, {
    top: 34,
    id,
    title: 'TPS552872 typical application',
    desc:
      'Typical application of the TPS552872 buck-boost converter, redrawn from Figure 8-1 of the datasheet: a 9 to 18 volt input and a 12 volt output. ' +
      'The input has a capacitor C1 to ground. A 1 microhenry inductor L1 runs between the SW1 and SW2 pins, with a 0.1 microfarad bootstrap capacitor C4 from BOOT1 to SW1 and C5 from BOOT2 to SW2. ' +
      'The VCC pin has a capacitor C3 to ground, AGND goes to ground, EN/UVLO is switched on or off, and PG, CC and EXTVCC have no connection drawn. DITH/SYNC has a capacitor C8 to ground and FSW a 9.3 kilohm resistor R5 to ground. ' +
      'The VOUT pin goes through a 20 milliohm current-sense resistor R4 to the 12 volt output, with ISP on the pin side and ISN on the output side, and has four 22 microfarad capacitors C2 to ground; PGND goes to ground. ' +
      'The output has a feedback divider, R1 from the output to FB and R2 from FB to ground. COMP has a capacitor C7 to ground and a resistor R3 in series with a capacitor C6 to ground. MODE has no connection drawn and CDC has a resistor RCDC to ground.',
  });
  const ic = { x: 380, y: 130, w: 260, h: 440 };
  const lx = ic.x - 12, rx = ic.x + ic.w + 12;
  const L = { vin: 170, vcc: 215, agnd: 260, en: 305, pg: 350, cc: 395, ext: 440, dith: 485, fsw: 530 };
  const R = { vout: 170, pgnd: 230, isp: 290, isn: 340, fb: 390, comp: 440, mode: 490, cdc: 535 };
  const T = { boot1: 430, sw1: 470, sw2: 550, boot2: 590 };
  s.ic(ic.x, ic.y, ic.w, ic.h, {
    left: [
      { name: 'VIN', y: L.vin }, { name: 'VCC', y: L.vcc }, { name: 'AGND', y: L.agnd }, { name: 'EN/UVLO', y: L.en }, { name: 'PG', y: L.pg },
      { name: 'CC', y: L.cc }, { name: 'EXTVCC', y: L.ext }, { name: 'DITH/SYNC', y: L.dith }, { name: 'FSW', y: L.fsw },
    ],
    right: [
      { name: 'VOUT', y: R.vout }, { name: 'PGND', y: R.pgnd }, { name: 'ISP', y: R.isp }, { name: 'ISN', y: R.isn },
      { name: 'FB', y: R.fb }, { name: 'COMP', y: R.comp }, { name: 'MODE', y: R.mode }, { name: 'CDC', y: R.cdc },
    ],
    top: [{ name: 'BOOT1', x: T.boot1 }, { name: 'SW1', x: T.sw1 }, { name: 'SW2', x: T.sw2 }, { name: 'BOOT2', x: T.boot2 }],
  }, { title: 'TPS552872' });
  const top = ic.y - 12; // end of the top pin wires

  // switching node: C4 from BOOT1 to SW1, L1 from SW1 to SW2, C5 from SW2 to BOOT2
  const yl = 78;
  s.capacitor(T.boot1, top, T.boot1, yl).label(T.boot1, 98, 'C4', '0.1 µF', 'left');
  s.wire([T.boot1, yl], [T.sw1, yl]).dot(T.sw1, yl).wire([T.sw1, top], [T.sw1, yl]);
  s.inductor(T.sw1, yl, T.sw2, yl).label((T.sw1 + T.sw2) / 2, yl, 'L1', '1 µH', 'above');
  s.dot(T.sw2, yl).wire([T.sw2, top], [T.sw2, yl]).wire([T.sw2, yl], [T.boot2, yl]);
  s.capacitor(T.boot2, yl, T.boot2, top).label(T.boot2, 98, 'C5', '0.1 µF', 'right');

  // input: port, C1, VIN pin
  s.port(60, L.vin, 'VIN', 'in').text(14, L.vin - 16, '9–18 V', { cls: 'sch-net', anchor: 'start' });
  s.wire([60, L.vin], [lx, L.vin]);
  s.dot(130, L.vin).capacitor(130, L.vin, 130, 230).ground(130, 230).label(130, 200, 'C1', '20 µF', 'right');
  // VCC capacitor and AGND share one ground
  s.wire([lx, L.vcc], [300, L.vcc]).dot(300, L.vcc).capacitor(300, L.vcc, 300, L.agnd).ground(300, L.agnd).label(300, 238, 'C3', '> 4.7 µF', 'left');
  s.wire([lx, L.agnd], [300, L.agnd]);
  // logic pins
  s.wire([290, L.en], [lx, L.en]); terminal(s, 290, L.en, 'ON / OFF', 'left');
  s.wire([290, L.pg], [lx, L.pg]); terminal(s, 290, L.pg, 'PG', 'left');
  s.wire([290, L.cc], [lx, L.cc]); terminal(s, 290, L.cc, 'CC', 'left');
  s.wire([290, L.ext], [lx, L.ext]); terminal(s, 290, L.ext, 'Internal or external VCC', 'left');
  // dithering capacitor and frequency resistor
  s.wire([lx, L.dith], [230, L.dith]).capacitor(230, L.dith, 230, 535).ground(230, 535).label(230, 510, 'C8', 'Eq. 4', 'left');
  s.wire([lx, L.fsw], [300, L.fsw]).resistor(300, L.fsw, 300, 580).ground(300, 580).label(300, 555, 'R5', '9.3 kΩ', 'right');

  // output: C2, PGND, ISP and ISN around the sense resistor R4, feedback divider
  s.wire([rx, R.vout], [1040, R.vout]);
  s.dot(700, R.vout).capacitor(700, R.vout, 700, R.pgnd).ground(700, R.pgnd).label(700, 200, 'C2', '4 × 22 µF', 'right');
  s.wire([rx, R.pgnd], [700, R.pgnd]);
  s.dot(800, R.vout).wire([rx, R.isp], [800, R.isp], [800, R.vout]);
  s.resistor(800, R.vout, 890, R.vout).label(845, R.vout, 'R4', '20 mΩ', 'above');
  s.dot(890, R.vout).wire([rx, R.isn], [890, R.isn], [890, R.vout]);
  terminal(s, 1040, R.vout, 'VOUT = 12 V');
  s.dot(980, R.vout).resistor(980, R.vout, 980, 260).label(980, 215, 'R1', '', 'right');
  s.wire([980, 260], [980, R.fb]).dot(980, R.fb).wire([rx, R.fb], [980, R.fb]);
  s.resistor(980, R.fb, 980, 470).label(980, 430, 'R2', '', 'right');
  s.ground(980, 470);

  // compensation: Cp from COMP to ground, and Rc in series with Cc
  s.wire([rx, R.comp], [770, R.comp]);
  s.dot(770, R.comp).capacitor(770, R.comp, 770, 500).ground(770, 500).label(770, 475, 'C7', '', 'left');
  s.resistor(770, R.comp, 860, R.comp).label(815, R.comp, 'R3', '', 'above');
  s.wire([860, R.comp], [880, R.comp]).capacitor(880, R.comp, 880, 500).ground(880, 500).label(880, 475, 'C6', '', 'right');
  // MODE and CDC
  s.wire([rx, R.mode], [690, R.mode]); terminal(s, 690, R.mode, 'MODE');
  s.wire([rx, R.cdc], [700, R.cdc]).resistor(700, R.cdc, 700, 585).ground(700, 585).label(700, 560, 'RCDC', '', 'right');
  return s;
}
