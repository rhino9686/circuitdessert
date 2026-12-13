// Drawing for the Silergy SY26425TOD 60 V, 5 A asynchronous buck converter: the "Application Schematic (VOUT = 12V)" and BOM on page 13 of the datasheet
// (DS_SY26425TOD Rev. 1.0A), 500 kHz. The catch diode D is external (a 10 A, 100 V Schottky from ground up to the LX node). EN is an open ON/OFF input, as in the
// datasheet's figure. The datasheet names the feedback resistors RH (upper) and RL (lower), the compensation parts RC, CC and CC1, and the feedforward capacitor CFF; the same names are used here.
import { Sheet } from './lib.mjs';

export function asyncBuck60V({ id, part = 'SY26425TOD' }) {
  const GY = 350; // the grounds of the input-side and compensation parts
  const s = new Sheet(1030, 380, {
    id,
    title: `${part} application schematic, 12 V output`,
    desc:
      `Application schematic of the ${part} asynchronous buck converter for a 12 V output at 500 kHz, redrawn from page 13 of the datasheet with the values from its bill of materials. ` +
      `VIN (4.5 to 60 V) feeds the IN pin, with CIN1 (47 microfarads, electrolytic), CIN2 (2.2 microfarads, three in parallel) and CIN3 (100 nanofarads) to ground. ` +
      `PG is an open-drain output with a 100 kilohm pull-up RPG to VIN, and EN is an open ON/OFF input. CSS (2.2 nanofarads) from SS to ground sets the soft-start time, and RFS (200 kilohms) from FS to ground sets the switching frequency. ` +
      `A 100 nanofarad capacitor CBS connects BS to LX. LX drives a 10 microhenry inductor to the 12 V output, and a Schottky diode D (V10P10HM3) runs from ground up to the LX node. The output has COUT (three 22 microfarad capacitors). ` +
      `RH (100 kilohms) from the output and RL (7.14 kilohms) to ground form the feedback divider to FB, with a 22 picofarad feedforward capacitor CFF across RH. ` +
      `The COMP pin has CC1 (220 picofarads) to ground and, in parallel with it, RC (24 kilohms) in series with CC (4.7 nanofarads) to ground. GND goes to ground.`,
  });
  const ic = { x: 420, y: 80, w: 130, h: 225 };
  const L = ic.x - 12; // left pin stubs end here
  const R = ic.x + ic.w + 12; // right pin stubs end here
  const yIN = 110, yPG = 160, yEN = 205, ySS = 245, yFS = 275; // left pins
  const yLX = 110, yFB = 175, yCOMP = 235; // right pins
  s.ic(ic.x, ic.y, ic.w, ic.h, {
    left: [{ name: 'IN', y: yIN }, { name: 'PG', y: yPG }, { name: 'EN', y: yEN }, { name: 'SS', y: ySS }, { name: 'FS', y: yFS }],
    right: [{ name: 'LX', y: yLX }, { name: 'FB', y: yFB }, { name: 'COMP', y: yCOMP }],
    top: [{ name: 'BS', x: 470 }],
    bottom: [{ name: 'GND', x: 485 }],
  }, { title: part });
  s.wire([485, ic.y + ic.h + 12], [485, GY]).ground(485, GY);

  // input side: VIN port, bulk, ceramic and high-frequency input capacitors, each to its own ground
  s.port(60, yIN, 'VIN', 'in').text(14, yIN - 14, '4.5–60 V', { cls: 'sch-net', anchor: 'start' });
  s.wire([60, yIN], [L, yIN]);
  s.dot(100, yIN).capacitor(100, yIN, 100, 175, { polarized: true }).ground(100, 175).label(100, 142, 'CIN1', '47 µF');
  s.dot(180, yIN).capacitor(180, yIN, 180, 175).ground(180, 175).label(180, 142, 'CIN2', '2.2 µF × 3');
  s.dot(265, yIN).capacitor(265, yIN, 265, 175).ground(265, 175).label(265, 142, 'CIN3', '100 nF');

  // PG: pull-up from VIN; EN: an open ON/OFF input
  s.dot(330, yIN).resistor(330, yIN, 330, yPG).label(330, 135, 'RPG', '100 kΩ');
  s.wire([330, yPG], [L, yPG]);
  s.port(330, yEN, 'ON/OFF', 'in').wire([330, yEN], [L, yEN]);

  // SS: CSS to ground; FS: RFS to ground
  s.wire([L, ySS], [300, ySS]).capacitor(300, ySS, 300, GY).ground(300, GY).label(300, 300, 'CSS', '2.2 nF', 'left');
  s.wire([L, yFS], [385, yFS]).resistor(385, yFS, 385, GY).ground(385, GY).label(385, 312, 'RFS', '200 kΩ', 'left');

  // bootstrap: BS, CBS to the LX node
  const lxX = 650;
  s.wire([470, ic.y - 12], [470, 50]).capacitor(470, 50, lxX, 50).wire([lxX, 50], [lxX, yLX]);
  s.label(545, 50, 'CBS', '100 nF', 'above');

  // LX node: the catch diode to ground, then the inductor to the output
  s.wire([R, yLX], [lxX, yLX]).dot(lxX, yLX);
  s.diode(lxX, 152, lxX, yLX).ground(lxX, 152).label(lxX, 138, 'D', 'V10P10HM3', 'left');
  s.inductor(lxX, yLX, 730, yLX).label(690, yLX, 'L', '10 µH', 'above');
  const X = { rh: 780, cff: 840, cout: 920 };
  const outEnd = 960;
  s.wire([730, yLX], [outEnd, yLX]);
  s.port(outEnd, yLX, 'VOUT', 'out').text(outEnd + 46, yLX + 26, '12 V', { cls: 'sch-net', anchor: 'end' });

  // feedback divider with feedforward capacitor
  s.dot(X.rh, yLX).resistor(X.rh, yLX, X.rh, yFB).label(X.rh, 142, 'RH', '100 kΩ', 'left');
  s.wire([R, yFB], [X.rh, yFB]).dot(X.rh, yFB);
  s.resistor(X.rh, yFB, X.rh, 300).ground(X.rh, 300).label(X.rh, 237, 'RL', '7.14 kΩ');
  s.wire([X.rh, yFB], [X.cff, yFB]);
  s.capacitor(X.cff, yLX, X.cff, yFB).dot(X.cff, yLX).label(X.cff, 142, 'CFF', '22 pF');

  // output capacitors
  s.dot(X.cout, yLX).capacitor(X.cout, yLX, X.cout, 300).ground(X.cout, 300).label(X.cout, 205, 'COUT', '3 × 22 µF', 'left');

  // compensation: CC1 to ground, and RC in series with CC to ground
  s.wire([R, yCOMP], [660, yCOMP]).dot(600, yCOMP);
  s.capacitor(600, yCOMP, 600, 300).ground(600, 300).label(600, 268, 'CC1', '220 pF', 'left');
  s.resistor(660, yCOMP, 660, 285).label(660, 260, 'RC', '24 kΩ');
  s.capacitor(660, 285, 660, 335).ground(660, 335).label(660, 310, 'CC', '4.7 nF');
  return s;
}
