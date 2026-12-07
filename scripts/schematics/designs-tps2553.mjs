// Schematic for the TPS2552/TPS2553 adjustable current-limited switches (TI), redrawn from Figure 9-6, "Typical Application as USB Power Switch",
// on page 23 of the TPS2552/TPS2553 datasheet (SLVS841G). The figure is titled TPS2552/53; the drawing is for the TPS2553, whose EN input is active high.
import { Sheet } from './lib.mjs';

const openTerm = (s, x, y) => s.add(`<circle class="sch-w" cx="${x}" cy="${y}" r="3.5" fill="none"/>`);

export function tps2553UsbSwitch({ id, part = 'TPS2553' }) {
  const s = new Sheet(820, 380, {
    top: 30,
    id,
    title: `${part} typical application as a USB power switch`,
    desc:
      `Typical application of the ${part} adjustable current-limited switch as a USB power switch, redrawn from Figure 9-6 of the datasheet. ` +
      'The 5 volt USB input goes to the IN pin, with a 0.1 microfarad capacitor to ground. A 100 kilohm resistor RFAULT pulls the open-drain FAULT pin up to the input and the fault signal is taken from that pin. ' +
      'The EN pin is the control signal input. The OUT pin goes to the USB port, with a 120 microfarad capacitor to ground, which the figure marks as a USB requirement only. ' +
      'The ILIM pin has a 20 kilohm resistor RILIM to ground, which sets a current limit of about 1.3 amperes. The GND pin and the PowerPAD both go to ground.',
  });
  const ic = { x: 300, y: 100, w: 170, h: 170 };
  const lx = ic.x - 12, rx = ic.x + ic.w + 12;
  const yIN = 140, yFLT = 200, yEN = 250, yOUT = 140, yILIM = 200, yGND = 250;
  const px = 385, railY = 330;
  s.ic(ic.x, ic.y, ic.w, ic.h, {
    left: [{ name: 'IN', y: yIN }, { name: 'FAULT', y: yFLT }, { name: 'EN', y: yEN }],
    right: [{ name: 'OUT', y: yOUT }, { name: 'ILIM', y: yILIM }, { name: 'GND', y: yGND }],
    bottom: [{ name: 'PowerPAD', x: px }],
  }, { title: part });

  // input, CIN, and RFAULT from the input rail to the FAULT pin
  openTerm(s, 70, yIN);
  s.text(70, yIN - 14, '5 V USB input', { anchor: 'start' });
  s.wire([74, yIN], [lx, yIN]);
  s.dot(130, yIN).capacitor(130, yIN, 130, 230).ground(130, 230).label(130, 190, 'CIN', '0.1 µF', 'left');
  s.dot(230, yIN).wire([230, yIN], [230, 150]);
  s.resistor(230, 150, 230, yFLT).label(230, 175, 'RFAULT', '100 kΩ', 'right');
  s.wire([230, yFLT], [lx, yFLT]).dot(230, yFLT);
  openTerm(s, 170, yFLT);
  s.text(170, yFLT + 18, 'Fault signal', { anchor: 'start' });
  s.wire([174, yFLT], [230, yFLT]);

  // enable
  openTerm(s, 170, yEN);
  s.text(170, yEN + 18, 'Control signal', { anchor: 'start' });
  s.wire([174, yEN], [lx, yEN]);

  // output with the 120 µF capacitor
  s.wire([rx, yOUT], [700, yOUT]).dot(640, yOUT);
  openTerm(s, 704, yOUT);
  s.text(716, yOUT + 4, 'USB port');
  s.capacitor(640, yOUT, 640, 230, { polarized: true }).wire([640, 230], [640, railY]).dot(640, railY);
  s.text(656, 185, '120 µF', { anchor: 'start' });
  s.text(656, 198, 'USB requirement only', { anchor: 'start' });

  // ILIM resistor, GND pin and PowerPAD on one ground rail
  s.wire([rx, yILIM], [530, yILIM]);
  s.resistor(530, yILIM, 530, railY).label(530, 255, 'RILIM', '20 kΩ', 'right').dot(530, railY);
  s.wire([rx, yGND], [490, yGND], [490, railY]).dot(490, railY);
  s.wire([px, ic.y + ic.h + 12], [px, railY]).dot(px, railY);
  s.wire([px, railY], [640, railY]);
  s.dot(580, railY).ground(580, railY);
  return s;
}
