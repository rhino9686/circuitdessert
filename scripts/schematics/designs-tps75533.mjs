// TPS75533 (TPS755xx family, SLVS293D), redrawn from Figure 1, "Typical Application Configuration (For Fixed Output Options)".
// EN is tied to ground (active low, so the regulator is always on), the open-drain PG has a pull-up to VOUT, CIN is 1 uF and COUT is 47 uF.
import { Sheet } from './lib.mjs';

export function tps75533Typical({ id = 'tps75533', part = 'TPS75533' } = {}) {
  const s = new Sheet(800, 360, {
    top: 70,
    id,
    title: `${part} typical application circuit`,
    desc:
      `Typical application circuit of the ${part} fixed 3.3 V, 5 A LDO, redrawn from Figure 1 of the TPS755xx datasheet. ` +
      'The input VIN feeds the IN pin (pin 2), with a 1 microfarad input capacitor CIN to ground. The active-low enable pin EN (pin 1) is wired to ground, so the regulator is always on. ' +
      'The OUT pin (pin 4) is the output VOUT with a 47 microfarad polarised output capacitor COUT to ground, drawn inside a dashed box that points to the datasheet\'s capacitor selection section. ' +
      'The open-drain, active-low PG pin (pin 5) has a pull-up resistor RPG to VOUT, with no value given in the datasheet, and is also brought out as the power-good signal PG. The GND pin (pin 3) goes to ground.',
  });
  const ic = { x: 260, y: 110, w: 150, h: 170 };
  const lx = ic.x - 12;
  const rx = ic.x + ic.w + 12;
  const yIN = 150, yEN = 230; // left pins
  const yPG = 150, yOUT = 230; // right pins: PG above OUT, as in the figure
  const gx = 335;
  const rail = 320; // ground rail
  s.ic(ic.x, ic.y, ic.w, ic.h, {
    left: [{ name: 'IN', y: yIN }, { name: '~{EN}', y: yEN }],
    right: [{ name: '~{PG}', y: yPG }, { name: 'OUT', y: yOUT }],
    bottom: [{ name: 'GND', x: gx }],
  }, { title: part });

  // input: VIN flag and CIN
  const cinX = 130, tapX = 215;
  s.port(50, yIN, 'VIN', 'in');
  s.wire([50, yIN], [lx, yIN]);
  s.dot(cinX, yIN).capacitor(cinX, yIN, cinX, rail).label(cinX, 205, 'CIN', '1 µF', 'left');

  // EN and GND to the ground rail
  s.wire([lx, yEN], [tapX, yEN], [tapX, rail]).dot(tapX, rail);
  s.wire([gx, ic.y + ic.h + 12], [gx, rail]).dot(gx, rail);

  // output: VOUT flag, COUT in its dashed box, and the PG pull-up to VOUT
  const rpgX = 510, coutX = 630, portX = 740;
  s.wire([rx, yOUT], [portX, yOUT]);
  s.port(portX, yOUT, 'VOUT', 'out');
  s.dot(rpgX, yOUT).dot(coutX, yOUT);
  s.add('<rect class="sch-w" x="592" y="248" width="112" height="56" rx="3" stroke-dasharray="4 3" fill="none"/>');
  s.capacitor(coutX, yOUT, coutX, rail, { polarized: true }).label(coutX, 282, 'COUT', '47 µF', 'right');
  s.resistor(rpgX, yPG, rpgX, yOUT).label(rpgX, 190, 'RPG', '', 'left');
  s.dot(rpgX, yPG).wire([rx, yPG], [portX, yPG]);
  s.port(portX, yPG, '~{PG}', 'out');

  // ground rail with one ground symbol at the right end
  s.wire([cinX, rail], [coutX, rail]).dot(coutX, rail).ground(coutX, rail);
  return s;
}
