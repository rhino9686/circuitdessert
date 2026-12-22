// Drawing for the TI TPS27S100B 40 V, 4 A high-side switch with current monitor.
// Figure 35, "Typical Application Circuitry", with Table 3 (Recommended External Components) on page 25 of SLVSE42B (revised September 2019).
// The figure is shared by the TPS27S100A (FLT) and the TPS27S100B (IMON); this drawing is the B version, so the FLT branch is left out.
//
// Netlist as read from the figure and Table 3:
//   Supply (3.5 V to 40 V in the figure): IN; CVIN1 and CVIN2 to ground; D_TVS across the supply. Table 3: CVIN1/2 are 4.7 nF to device GND and 220 nF to module GND, D_TVS is a 36 V TVS diode.
//   OUT: COUT (22 nF) to ground, and the load (resistive, capacitive or inductive) to ground.
//   MCU: EN through RSER (15 kΩ); DIAG_EN through RSER; IMON through RSER to the ADC input, with CSNS (100 pF to 10 nF) from the ADC node to GND and RIMON (1 kΩ) from the pin to GND.
//   ILIM: RILIM (0.82 kΩ) to GND. GND: ground.
import { Sheet, refMarkup } from './lib.mjs';

export function tps27s100bApplication({ id }) {
  const s = new Sheet(900, 545, {
    id, top: 20,
    title: 'TPS27S100B typical application',
    desc:
      'Typical application of the TPS27S100B high-side switch with current monitor, redrawn from Figure 35 and Table 3 of the datasheet, with the TPS27S100A FLT branch left out. ' +
      'The supply (3.5 V to 40 V in the figure) feeds IN, with CVIN1 and CVIN2 and a 36 volt TVS diode D_TVS to ground. A microcontroller drives EN and DIAG_EN, each through a 15 kilohm series resistor RSER. ' +
      'IMON goes through a 15 kilohm RSER to the microcontroller ADC input, with a capacitor CSNS of 100 picofarads to 10 nanofarads from that node to ground, and a 1 kilohm RIMON from the pin to ground. ' +
      'ILIM has a 0.82 kilohm resistor RILIM to ground. OUT feeds a general resistive, capacitive or inductive load, with a 22 nanofarad capacitor COUT to ground.',
  });
  const ic = { x: 370, y: 150, w: 200, h: 270 };
  const lx = ic.x - 12, rx = ic.x + ic.w + 12;
  const yEN = 205, yDE = 260, yIM = 330;
  const ref = (x, y, name, val, anchor = 'start') => {
    s.text(x, y, refMarkup(name), { cls: 'sch-ref', anchor, raw: true });
    if (val) s.text(x, y + 13, val, { cls: 'sch-val', anchor });
  };
  s.ic(ic.x, ic.y, ic.w, ic.h, {
    left: [{ name: 'EN', y: yEN }, { name: 'DIAG_EN', y: yDE }, { name: 'IMON', y: yIM }],
    right: [{ name: 'OUT', y: 205 }],
    top: [{ name: 'IN', x: 470 }],
    bottom: [{ name: 'ILIM', x: 430 }, { name: 'GND', x: 510 }],
  }, { title: 'TPS27S100B', subtitle: 'U1' });

  // microcontroller block
  s.add('<rect class="sch-w" x="30" y="175" width="70" height="200" rx="3"/>');
  s.text(65, 279, 'MCU', { cls: 'sch-val', anchor: 'middle' });
  const rs = (y, label, val) => {
    s.wire([100, y], [140, y]).resistor(140, y, 200, y);
    ref(170, y - 22, label, val, 'middle');
  };
  rs(yEN, 'RSER', '15 kΩ'); s.wire([200, yEN], [lx, yEN]);
  rs(yDE, 'RSER', '15 kΩ'); s.wire([200, yDE], [lx, yDE]);
  // IMON: pin node with RIMON to ground; RSER from the node to the ADC; CSNS from the ADC node to ground
  s.wire([lx, yIM], [300, yIM]).dot(300, yIM).resistor(300, yIM, 300, 400).ground(300, 400);
  ref(314, 363, 'RIMON', '1 kΩ');
  s.wire([300, yIM], [255, yIM]).resistor(195, yIM, 255, yIM).wire([195, yIM], [100, yIM]);
  s.dot(135, yIM).capacitor(135, yIM, 135, 400).ground(135, 400);
  ref(149, 360, 'CSNS', '100 pF to 10 nF');
  ref(225, yIM - 22, 'RSER', '15 kΩ', 'middle');

  // supply, CVIN1/2, D_TVS
  s.port(300, 70, 'Supply', 'in').text(236, 46, '3.5 V to 40 V in the figure', { cls: 'sch-net' });
  s.wire([300, 70], [470, 70], [470, ic.y - 12]);
  s.dot(320, 70).capacitor(320, 70, 320, 120).ground(320, 120);
  ref(334, 88, 'CVIN1', '4.7 nF');
  s.dot(400, 70).capacitor(400, 70, 400, 120).ground(400, 120);
  ref(414, 88, 'CVIN2', '220 nF');
  s.dot(560, 70).wire([470, 70], [560, 70]).diode(560, 120, 560, 70, { kind: 'zener' }).ground(560, 120);
  ref(574, 88, 'D_TVS', '36 V TVS');

  // ILIM and GND
  const yb = ic.y + ic.h + 12;
  s.resistor(430, yb, 430, 480);
  ref(444, 447, 'RILIM', '0.82 kΩ');
  s.wire([430, 480], [510, 480]).dot(510, 480).wire([510, yb], [510, 480]).ground(510, 480);

  // output
  s.wire([rx, 205], [720, 205]).dot(650, 205).capacitor(650, 205, 650, 265).ground(650, 265);
  ref(664, 231, 'COUT', '22 nF');
  s.add('<rect class="sch-w" x="720" y="185" width="120" height="40" rx="3"/>');
  s.text(780, 202, 'Load', { cls: 'sch-val', anchor: 'middle' });
  s.text(780, 216, 'R, C or L', { cls: 'sch-val', anchor: 'middle' });
  s.wire([780, 225], [780, 285]).ground(780, 285);

  s.text(10, 520, 'The datasheet figure is shared with the TPS27S100A, which has FLT on pin 14 in place of IMON, with a pull-up', { cls: 'sch-net' });
  s.text(10, 535, 'to 3.3 or 5 V (15 kΩ recommended in the text). That branch is not drawn.', { cls: 'sch-net' });
  return s;
}
