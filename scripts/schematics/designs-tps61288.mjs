// TPS61288 / TPS61288L, Figure 9-1 ("TPS61288 3.6-V to 13-V/2.3-A Output Converter", SLVSFP3C, datasheet page 13): the input has C1 10 µF and, at the VIN pin, C2 0.1 µF; L1 2.2 µH runs from the input to SW;
// C5 0.1 µF sits between BST and SW; C3 2.2 µF is on VCC; EN is switched ON/OFF; PGND and AGND go to ground. The output has C4 (6 × 22 µF), the R1 294 kΩ / R2 14.3 kΩ divider to FB, and C6 27 pF across R2
// (recommended when R2 is above 15 kΩ, marked with an asterisk in the figure). COMP has Rc 36.5 kΩ in series with Cc 1 nF to ground, and Cp 30 pF to ground. SW is drawn as one pin, as in the figure; it is pins 4 and 9.
import { Sheet } from './lib.mjs';

function terminal(s, x, y, text, side = 'right') {
  const cx = side === 'right' ? x + 4 : x - 4;
  s.add(`<circle class="sch-w" cx="${cx}" cy="${y}" r="3.5"/>`);
  if (side === 'right') s.text(x + 14, y + 4, text, { cls: 'sch-net', anchor: 'start' });
  else s.text(x - 14, y + 4, text, { cls: 'sch-net', anchor: 'end' });
}

export function tps61288Application({ id }) {
  const s = new Sheet(920, 420, {
    top: 55,
    id,
    title: 'TPS61288 and TPS61288L typical application',
    desc:
      'Typical application of the TPS61288 and TPS61288L synchronous boost converters, redrawn from Figure 9-1 of the datasheet: a 2.7 to 4.4 volt input boosted to 13 volts at 2.3 amperes. ' +
      'The input has a 10 microfarad capacitor C1 to ground, and a 2.2 microhenry inductor L1 runs from the input to the SW pins. The VIN pin has a 0.1 microfarad capacitor C2 to ground, and the EN pin is switched on or off. ' +
      'A 0.1 microfarad capacitor C5 goes from BST to SW and a 2.2 microfarad capacitor C3 from VCC to ground. The output has six 22 microfarad capacitors C4 to ground and a feedback divider, R1 294 kilohms from the output to FB and R2 14.3 kilohms from FB to ground, ' +
      'with a 27 picofarad capacitor C6 across R2. The COMP pin has a 36.5 kilohm resistor Rc in series with a 1 nanofarad capacitor Cc to ground, and a 30 picofarad capacitor Cp to ground. PGND and AGND go to ground.',
  });
  const ic = { x: 340, y: 70, w: 200, h: 300 };
  const lx = ic.x - 12, rx = ic.x + ic.w + 12;
  const p = { sw: 110, bst: 150, vin: 200, en: 270, vcc: 320 };
  const q = { vout: 110, fb: 200, comp: 330 };
  s.ic(ic.x, ic.y, ic.w, ic.h, {
    left: [{ name: 'SW', y: p.sw }, { name: 'BST', y: p.bst }, { name: 'VIN', y: p.vin }, { name: 'EN', y: p.en }, { name: 'VCC', y: p.vcc }],
    right: [{ name: 'VOUT', y: q.vout }, { name: 'FB', y: q.fb }, { name: 'COMP', y: q.comp }],
    bottom: [{ name: 'PGND', x: 420 }, { name: 'AGND', x: 500 }],
  }, { title: 'TPS61288' });

  // input, C1, and the VIN pin with C2
  s.port(50, p.sw, 'VIN', 'in').text(14, p.sw - 16, '2.7–4.4 V', { cls: 'sch-net', anchor: 'start' });
  s.wire([50, p.sw], [150, p.sw]);
  s.dot(90, p.sw).capacitor(90, p.sw, 90, 170).ground(90, 170).label(90, 140, 'C1', '10 µF', 'left');
  s.dot(130, p.sw).wire([130, p.sw], [130, p.vin], [lx, p.vin]);
  s.dot(190, p.vin).capacitor(190, p.vin, 190, 240).ground(190, 240).label(190, 220, 'C2', '0.1 µF', 'right');
  // L1 to SW, and the bootstrap capacitor C5 from SW to BST
  s.inductor(150, p.sw, 250, p.sw).label(200, p.sw, 'L1', '2.2 µH', 'above');
  s.wire([250, p.sw], [lx, p.sw]);
  s.dot(290, p.sw).capacitor(290, p.sw, 290, p.bst).wire([290, p.bst], [lx, p.bst]).label(290, 130, 'C5', '0.1 µF', 'left');
  // enable switch
  s.wire([250, p.en], [lx, p.en]);
  terminal(s, 250, p.en, 'ON / OFF', 'left');
  // VCC capacitor
  s.wire([lx, p.vcc], [290, p.vcc]);
  s.dot(290, p.vcc).capacitor(290, p.vcc, 290, 360).ground(290, 360).label(290, 340, 'C3', '2.2 µF', 'left');
  // ground pins
  s.wire([420, ic.y + ic.h + 12], [420, 382]).ground(420, 382);
  s.wire([500, ic.y + ic.h + 12], [500, 382]).ground(500, 382);

  // output, C4, and the feedback divider with C6
  s.wire([rx, q.vout], [800, q.vout]);
  terminal(s, 800, q.vout, 'VOUT = 13 V');
  s.dot(620, q.vout).resistor(620, q.vout, 620, q.fb).label(620, 155, 'R1', '294 kΩ', 'right');
  s.dot(620, q.fb).wire([rx, q.fb], [620, q.fb]);
  s.resistor(620, q.fb, 620, 270).label(620, 235, 'R2', '14.3 kΩ', 'left');
  s.ground(620, 270);
  s.dot(680, q.fb).wire([620, q.fb], [680, q.fb]).capacitor(680, q.fb, 680, 270).wire([680, 270], [620, 270]).dot(620, 270);
  s.label(680, 235, 'C6*', '27 pF', 'right');
  s.dot(740, q.vout).capacitor(740, q.vout, 740, 170).ground(740, 170).label(740, 140, 'C4', '6 × 22 µF', 'right');
  s.text(900, 412, '* C6 is recommended when R2 is above 15 kΩ', { cls: 'sch-val', anchor: 'end' });

  // compensation: Cp from COMP to ground, and Rc in series with Cc
  s.wire([rx, q.comp], [610, q.comp]);
  s.dot(610, q.comp).capacitor(610, q.comp, 610, 380).ground(610, 380).label(610, 355, 'Cp', '30 pF', 'right');
  s.resistor(610, q.comp, 700, q.comp).label(655, q.comp, 'Rc', '36.5 kΩ', 'above');
  s.wire([700, q.comp], [710, q.comp]).capacitor(710, q.comp, 710, 380).ground(710, 380).label(710, 355, 'Cc', '1 nF', 'right');
  return s;
}
