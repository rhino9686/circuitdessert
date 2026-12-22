// Schematics for the two 2.7-18 V eFuse parts with the same pinout.
// tps25944lApplication: the TI TPS25942x/44x typical application (Figure 55 of SLVSCE9D, "Active ORing Configuration"), one rail of it, with the datasheet's values.
// sy28846bConnections: the SY28846B basic connections, ours. The datasheet's Figure 1 is a test board with jumpers (K1-K8) and no component values, so this draws the
// connections its application text and Figure 3 describe, with the same arrangement of pins and no values. Both use the same drawing code.
import { Sheet } from './lib.mjs';

function efuse({ id, part, title, desc, inName, inText, dName, dPort, outName, outW, vals, cinNote = 'optional', notes }) {
  const s = new Sheet(920, 520, { id, top: 30, title, desc });
  const ic = { x: 300, y: 80, w: 210, h: 300 };
  const lx = ic.x - 12, rx = ic.x + ic.w + 12;
  const yIN = 110, yEN = 150, yOV = 190, yDM = 230, yDV = 270;
  const yOUT = 110, yFL = 190, yPG = 230, yPT = 270, yIM = 310, yIL = 350;
  s.ic(ic.x, ic.y, ic.w, ic.h, {
    left: [{ name: 'IN', y: yIN }, { name: 'EN/UVLO', y: yEN }, { name: 'OVP', y: yOV }, { name: dName, y: yDM }, { name: 'dVdT', y: yDV }],
    right: [{ name: 'OUT', y: yOUT }, { name: 'FLT', y: yFL }, { name: 'PGOOD', y: yPG }, { name: 'PGTH', y: yPT }, { name: 'IMON', y: yIM }, { name: 'ILIM', y: yIL }],
    bottom: [{ name: 'GND', x: 385 }],
  }, { title: part, subtitle: 'U1' });
  s.wire([385, ic.y + ic.h + 12], [385, 408]).ground(385, 408);
  const v = (k) => vals[k] ?? '';

  // ---- input rail, CIN, and the UVLO / OVP divider R1, R2, R3
  s.port(60, yIN, inName, 'in').text(10, yIN - 18, inText, { cls: 'sch-net', anchor: 'start' });
  s.wire([60, yIN], [lx, yIN]);
  s.dot(100, yIN).capacitor(100, yIN, 100, 160).ground(100, 160).label(100, 134, 'CIN', v('cin'), 'left');
  if (cinNote) s.text(100, 196, cinNote, { cls: 'sch-net', anchor: 'middle' });
  s.dot(170, yIN).resistor(170, yIN, 170, yEN).label(170, 130, 'R1', v('r1'), 'right');
  s.dot(170, yEN).wire([170, yEN], [lx, yEN]);
  s.resistor(170, yEN, 170, yOV).label(170, 170, 'R2', v('r2'), 'right');
  s.dot(170, yOV).wire([170, yOV], [lx, yOV]);
  s.resistor(170, yOV, 170, 270).ground(170, 270).label(170, 236, 'R3', v('r3'), 'left');

  // ---- DMODE / DEVSLP control input and the dVdT capacitor
  s.port(250, yDM, dPort, 'in', 62 + (dPort.length > 8 ? 10 : 0)).wire([250, yDM], [lx, yDM]);
  s.wire([lx, yDV], [250, yDV]).dot(250, yDV).capacitor(250, yDV, 250, 330).ground(250, 330).label(250, 304, 'CdVdT', v('cdvdt'), 'left');

  // ---- OUT rail, COUT and the port
  const railEnd = 840;
  s.wire([rx, yOUT], [railEnd, yOUT]);
  s.port(railEnd, yOUT, outName, 'out', outW);
  s.dot(760, yOUT).capacitor(760, yOUT, 760, 160).ground(760, 160).label(760, 134, 'COUT', v('cout'), 'left');

  // ---- FLT and PGOOD pull-ups and the monitor ports
  s.dot(560, yOUT).resistor(560, yOUT, 560, yFL).label(560, 150, vals.rflt ?? 'R6', v('r6'), 'right').dot(560, yFL);
  s.hwire(yFL, rx, 800, [620, 690]);
  s.port(800, yFL, 'Health monitor', 'out', 96);
  s.dot(620, yOUT).resistor(620, yOUT, 620, yPG).label(620, 130, vals.rpg ?? 'R7', v('r7'), 'right').dot(620, yPG);
  s.hwire(yPG, rx, 800, [690]);
  s.port(800, yPG, 'Health monitor', 'out', 96);

  // ---- PGTH divider
  s.dot(690, yOUT).wire([690, yOUT], [690, 150]).resistor(690, 150, 690, yPT).label(690, 211, 'R4', v('r4'), 'left').dot(690, yPT);
  s.wire([rx, yPT], [690, yPT]);
  s.resistor(690, yPT, 690, 400).ground(690, 400).label(690, 336, 'R5', v('r5'), 'right');

  // ---- IMON and RIMON, ILIM and RILIM
  s.hwire(yIM, rx, 780, [690]).dot(780, yIM).wire([780, yIM], [810, yIM]);
  s.port(810, yIM, 'Load monitor', 'out', 90);
  s.resistor(780, yIM, 780, 380).ground(780, 380).label(780, 345, 'RIMON', v('rimon'), 'right');
  s.wire([rx, yIL], [560, yIL]).resistor(560, yIL, 560, 410).ground(560, 410).label(560, 385, 'RILIM', v('rilim'), 'right');

  notes.forEach((t, i) => s.text(10, 452 + i * 15, t, { cls: 'sch-net', anchor: 'start' }));
  return s;
}

export function tps25944lApplication({ id }) {
  return efuse({
    id, part: 'TPS25944L', title: 'TPS25944L typical application (one rail)',
    desc:
      'Typical application of the TPS25942x and TPS25944x eFuse, redrawn from Figure 55 of the datasheet, one rail only. IN1 (2.7 V to 18 V) feeds the IN pins, with an optional 0.1 microfarad CIN. ' +
      'R1 475 kilohms, R2 16.7 kilohms and R3 31.2 kilohms form a divider from IN to EN/UVLO, OVP and ground. DMODE is driven from a microcontroller. CdVdT 1.5 nanofarads sets the output ramp. ' +
      'OUT feeds the common bus with COUT 100 microfarads. FLT and PGOOD are open drain, pulled up to OUT through R6 and R7, whose values the figure does not print, and go to a health monitor. ' +
      'R4 475 kilohms and R5 47 kilohms divide OUT into PGTH. IMON goes to a load monitor and RIMON 19.1 kilohms, and RILIM 17.8 kilohms sets the current limit.',
    inName: 'IN1', inText: '2.7 to 18 V', dName: 'DMODE', dPort: 'from µC', outName: 'OUT', outW: 46,
    vals: { cin: '0.1 µF', r1: '475 kΩ', r2: '16.7 kΩ', r3: '31.2 kΩ', cdvdt: '1.5 nF', cout: '100 µF', r4: '475 kΩ', r5: '47 kΩ', rimon: '19.1 kΩ', rilim: '17.8 kΩ' },
    notes: [
      'One rail of the datasheet figure. The figure also shows a second TPS25942 circuit "for IN2 rail" feeding the',
      'same common bus, which is not drawn, and labels the device TPS25942x. The five IN pins (9 to 13) and five OUT',
      'pins (4 to 8) are each drawn once, as in the figure. R6 and R7 are in the figure with no values printed.',
    ],
  });
}

export function sy28846bConnections({ id }) {
  return efuse({
    id, part: 'SY28846B', title: 'SY28846B basic connections',
    desc:
      'Basic connections of the SY28846B protection switch, drawn by us from the datasheet text and its Figure 3; the datasheet\u2019s own Figure 1 is a test board with jumpers and no values. VIN feeds the IN pins with a decoupling capacitor CIN. ' +
      'R1, R2 and R3 form a divider from IN to EN/UVLO, OVP and ground. DEVSLP is a control input. CdVdT sets the output ramp. OUT goes to the load with COUT. ' +
      'FLT and PGOOD are open drain, pulled up through RFLT and RPGOOD to an external rail. R4 and R5 divide OUT into PGTH. IMON goes through RIMON to ground, and RILIM sets the current limit. No values are drawn.',
    inName: 'VIN', inText: '2.7 to 18 V', dName: 'DEVSLP', dPort: 'DEVSLP', outName: 'OUT', outW: 46,
    vals: { rflt: 'RFLT', rpg: 'RPGOOD' }, cinNote: '',
    notes: [
      'Ours. The datasheet draws this device only as a test board (Figure 1: jumpers K1 to K8, designators and no values).',
      'This follows its text: CIN, the R1 to R3 divider of Figure 3, CdVdT, RILIM, RIMON and pull-ups to an external rail.',
      'Pin arrangement as on the TPS25944L drawing; no values are shown. R4 and R5 are the Figure 1 names for the PGTH',
      'divider; RFLT and RPGOOD are ours. IN and OUT are each drawn once for their five pins.',
    ],
  });
}
