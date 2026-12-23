// Schematic of the Silergy SY89456 (QFN2x3-14) application, redrawn from "Recommended Schematic Diagram (VOUT = 5V)", Figure 18 on
// PDF page 20 of the SY89456 datasheet, Rev. 1.0, with the values of its BOM (Table 4). The other three recommended circuits
// (1.2, 3.3 and 12 V) differ in L, RL, CFF and the feedforward network; their values are in a table on the part page.
//
// Netlist read from the figure:
// PIN 10 IN: VIN; CIN1 47 uF electrolytic, CIN2 10 uF and CIN3 0.1 uF to ground; RPG and RENH also return to VIN
// PIN 9 EN: RENH 10k from VIN, RENL 1M to ground
// PIN 3 PG: RPG 100k to VIN
// PIN 2 BS: CBS 0.1 uF to LX
// PIN 1 LX: L 2.2 uH to VOUT
// PIN 7 FB: RH 100k from VOUT, RL 13.7k to ground, RFF 1k in series with CFF 470 pF from VOUT (across RH)
// PIN 8 MODE: RMODE 240k to ground (PFM, 6 A valley and 9 A peak limit)
// PIN 4 BYP: optional external 3.3 V (VBYP), CBYP 1 uF to ground
// PIN 5 VCC: CVCC 2.2 uF; its other side joins AGND and the GND pins
// PIN 6 AGND, PINS 11-14 GND: ground
// VOUT: COUT1, COUT2, COUT3 22 uF to ground
import { Sheet } from './lib.mjs';

export function sy89456Buck({ id }) {
  const GY = 362; // ground row on the output side
  const LGY = 228; // ground row of the input capacitors and the enable divider, above the BYP line
  const X = { cin1: 80, cin2: 136, cin3: 192, cbyp: 110, en: 258, rpg: 304, cvcc: 500, rmode: 570, rff: 600, rh: 660 };
  X.couts = [730, 794, 858];
  const outEnd = X.couts[2] + 50;
  const s = new Sheet(outEnd + 56, 404, {
    id,
    title: 'SY89456 reference circuit',
    desc:
      'Recommended application of the SY89456 buck converter for a 5 V output, redrawn from Figure 18 of its datasheet with the BOM values. VIN (4 to 40 V) feeds the IN pin through a 47 µF electrolytic, a 10 µF and a 0.1 µF capacitor. ' +
      'A 10 kΩ / 1 MΩ divider from VIN sets the enable level on EN. The open-drain PG output is pulled up to VIN through 100 kΩ. The 0.1 µF bootstrap capacitor connects BS to LX. ' +
      'An optional external 3.3 V supply, VBYP, goes to the BYP pin, which has a 1 µF capacitor to ground. VCC has a 2.2 µF capacitor returned to AGND, which joins GND at that capacitor. MODE has 240 kΩ to ground, which selects PFM with 6 A valley and 9 A peak current limits. ' +
      'LX drives a 2.2 µH inductor to the 5 V output, which has three 22 µF output capacitors. RH (100 kΩ) and RL (13.7 kΩ) form the feedback divider to FB, with 1 kΩ in series with 470 pF across RH.',
  });
  const ic = { x: 330, y: 90, w: 130, h: 210 };
  const lx = ic.x - 12, rx = ic.x + ic.w + 12;
  const pinIN = 120, pinEN = 170, pinBYP = 260;
  const pinFB = 184, pinMODE = 222, pinVCC = 260;
  const pinBS = 420, pinPG = 360;

  s.ic(ic.x, ic.y, ic.w, ic.h, {
    left: [{ name: 'IN', y: pinIN }, { name: 'EN', y: pinEN }, { name: 'BYP', y: pinBYP }],
    right: [{ name: 'LX', y: pinIN }, { name: 'FB', y: pinFB }, { name: 'MODE', y: pinMODE }, { name: 'VCC', y: pinVCC }],
    top: [{ name: 'PG', x: pinPG }, { name: 'BS', x: pinBS }],
    bottom: [{ name: 'GND', x: 362 }, { name: 'AGND', x: 412 }],
  }, { title: 'SY89456' });
  const bot = ic.y + ic.h + 12;
  s.wire([362, bot], [362, GY]).ground(362, GY);

  // --- input rail, three capacitors, enable divider (grounded above the BYP line)
  s.port(54, pinIN, 'VIN', 'in').text(10, pinIN - 14, '4–40 V', { cls: 'sch-net', anchor: 'start' });
  s.wire([54, pinIN], [lx, pinIN]);
  s.capacitor(X.cin1, pinIN, X.cin1, LGY, { polarized: true }).ground(X.cin1, LGY).dot(X.cin1, pinIN).label(X.cin1, 175, 'CIN1', '47 µF');
  s.capacitor(X.cin2, pinIN, X.cin2, LGY).ground(X.cin2, LGY).dot(X.cin2, pinIN).label(X.cin2, 175, 'CIN2', '10 µF');
  s.capacitor(X.cin3, pinIN, X.cin3, LGY).ground(X.cin3, LGY).dot(X.cin3, pinIN).label(X.cin3, 175, 'CIN3', '0.1 µF');
  s.resistor(X.en, pinIN, X.en, pinEN).dot(X.en, pinIN).label(X.en, 145, 'RENH', '10 kΩ');
  s.wire([X.en, pinEN], [lx, pinEN]).dot(X.en, pinEN);
  s.resistor(X.en, pinEN, X.en, LGY).ground(X.en, LGY).label(X.en, 199, 'RENL', '1 MΩ');

  // --- optional external 3.3 V on BYP, with its capacitor
  s.port(54, pinBYP, 'VBYP', 'in').text(10, pinBYP + 26, '3.3 V, optional', { cls: 'sch-net', anchor: 'start' });
  s.wire([54, pinBYP], [lx, pinBYP]);
  s.dot(X.cbyp, pinBYP).capacitor(X.cbyp, pinBYP, X.cbyp, GY).ground(X.cbyp, GY).label(X.cbyp, 320, 'CBYP', '1 µF');

  // --- power-good pull-up: from the VIN rail, over the top, down to PG
  s.wire([X.rpg, pinIN], [X.rpg, 50]).dot(X.rpg, pinIN).resistor(X.rpg, 50, pinPG, 50).wire([pinPG, 50], [pinPG, ic.y - 12]).label((X.rpg + pinPG) / 2, 50, 'RPG', '100 kΩ', 'above');

  // --- bootstrap capacitor, BS to LX
  const lxX = 500;
  s.wire([pinBS, ic.y - 12], [pinBS, 50]).capacitor(pinBS, 50, lxX, 50).wire([lxX, 50], [lxX, pinIN]).label((pinBS + lxX) / 2, 50, 'CBS', '0.1 µF', 'above');
  s.wire([rx, pinIN], [lxX, pinIN]).dot(lxX, pinIN);

  // --- inductor and output rail
  s.inductor(lxX, pinIN, lxX + 80, pinIN).label(lxX + 40, pinIN, 'L', '2.2 µH', 'above');
  s.wire([lxX + 80, pinIN], [outEnd, pinIN]);
  s.port(outEnd, pinIN, 'VOUT', 'out').text(outEnd + 46, pinIN - 14, '5 V', { cls: 'sch-net', anchor: 'end' });

  // --- VCC capacitor, returned to AGND, which joins GND there
  s.wire([rx, pinVCC], [X.cvcc, pinVCC]).capacitor(X.cvcc, pinVCC, X.cvcc, 334).label(X.cvcc, 297, 'CVCC', '2.2 µF');
  s.wire([412, bot], [412, 334], [X.cvcc, 334]).wire([362, 334], [412, 334]).dot(362, 334).dot(412, 334); // AGND joins GND at the CVCC return, as in the figure

  // --- MODE resistor to ground
  s.wire([rx, pinMODE], [X.rmode, pinMODE]).resistor(X.rmode, pinMODE, X.rmode, GY).ground(X.rmode, GY).label(X.rmode, 292, 'RMODE', '240 kΩ');

  // --- feedback: RFF + CFF in series across RH, with RH/RL to ground
  s.dot(X.rff, pinIN).resistor(X.rff, pinIN, X.rff, 152).label(X.rff, 136, 'RFF', '1 kΩ', 'left');
  s.capacitor(X.rff, 152, X.rff, pinFB).label(X.rff, 168, 'CFF', '470 pF', 'left');
  s.wire([rx, pinFB], [X.rh, pinFB]).dot(X.rff, pinFB).dot(X.rh, pinFB);
  s.dot(X.rh, pinIN).resistor(X.rh, pinIN, X.rh, pinFB).label(X.rh, 152, 'RH', '100 kΩ');
  s.resistor(X.rh, pinFB, X.rh, GY).ground(X.rh, GY).label(X.rh, 273, 'RL', '13.7 kΩ');

  // --- output capacitors
  X.couts.forEach((x, i) => {
    s.capacitor(x, pinIN, x, GY).ground(x, GY).dot(x, pinIN).label(x, 240, `COUT${i + 1}`, '22 µF');
  });
  return s;
}
