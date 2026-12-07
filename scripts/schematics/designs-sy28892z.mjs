// Schematic for the SY28892Z 2 A programmable current-limit switch (Silergy), redrawn from Figure 1 on page 1 of the datasheet (Rev. 1.0).
// Figure 1 gives CIN and COUT as 10 µF and RSET as 230 Ω (a limit of 1 A); the application schematic on page 8 is a second drawing and is not redrawn here.
import { Sheet } from './lib.mjs';

const openTerm = (s, x, y) => s.add(`<circle class="sch-w" cx="${x}" cy="${y}" r="3.5" fill="none"/>`);

export function sy28892zTypical({ id }) {
  const s = new Sheet(780, 360, {
    top: 10,
    id,
    title: 'SY28892Z typical application circuit',
    desc:
      'Typical application circuit of the SY28892Z programmable current-limit switch, redrawn from Figure 1 of the datasheet. ' +
      'The supply voltage goes to the IN pin, with a 10 microfarad capacitor CIN to ground. The EN pin is the chip enable input. ' +
      'The OUT pin is the VBUS output, with a 10 microfarad capacitor COUT to ground. The ISET pin has a 230 ohm resistor RSET to ground, which sets a current limit of 1 ampere. ' +
      'The open-drain OCB pin is the over-current signal and has a pull-up resistor of 10 to 100 kilohms to the supply voltage. The GND pin goes to ground.',
  });
  const ic = { x: 300, y: 100, w: 170, h: 150 };
  const lx = ic.x - 12, rx = ic.x + ic.w + 12;
  const yIN = 140, yEN = 220, yOCB = 140, yOUT = 190, yISET = 240;
  const gx = 385;
  s.ic(ic.x, ic.y, ic.w, ic.h, {
    left: [{ name: 'IN', y: yIN }, { name: 'EN', y: yEN }],
    right: [{ name: 'OCB', y: yOCB }, { name: 'OUT', y: yOUT }, { name: 'ISET', y: yISET }],
    bottom: [{ name: 'GND', x: gx }],
  }, { title: 'SY28892Z' });

  // supply, CIN, and the pull-up for OCB from the supply rail over the top
  openTerm(s, 80, yIN);
  s.text(80, yIN - 14, 'Supply voltage', { anchor: 'start' });
  s.wire([84, yIN], [lx, yIN]);
  s.dot(190, yIN).capacitor(190, yIN, 190, 180).ground(190, 180).label(190, 168, 'CIN', '10 µF', 'right');
  s.dot(240, yIN).wire([240, yIN], [240, 60]);
  s.resistor(240, 60, 540, 60);
  s.text(390, 38, 'Pull-up resistor', { anchor: 'middle' });
  s.text(390, 51, '10 kΩ to 100 kΩ', { anchor: 'middle' });
  s.wire([540, 60], [540, yOCB]);

  // enable
  openTerm(s, 80, yEN);
  s.text(80, yEN - 14, 'Chip enable', { anchor: 'start' });
  s.wire([84, yEN], [lx, yEN]);

  // OCB, OUT with COUT, ISET with RSET
  s.wire([rx, yOCB], [630, yOCB]).dot(540, yOCB);
  openTerm(s, 634, yOCB);
  s.text(646, yOCB + 4, 'Over-current signal');
  s.wire([rx, yOUT], [630, yOUT]).dot(570, yOUT);
  openTerm(s, 634, yOUT);
  s.text(646, yOUT + 4, 'VBUS');
  s.capacitor(570, yOUT, 570, 270).ground(570, 270).label(570, 235, 'COUT', '10 µF', 'right');
  s.wire([rx, yISET], [520, yISET]);
  s.resistor(520, yISET, 520, 320).ground(520, 320).label(520, 285, 'RSET', '230 Ω', 'left');

  // ground pin
  s.wire([gx, ic.y + ic.h + 12], [gx, 290]).ground(gx, 290);
  return s;
}
