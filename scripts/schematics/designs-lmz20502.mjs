// TI LMZ20502: Figure 16 (minimum circuit) and Figure 17 (full featured) of SNVS852D, both 1.8 V at 2 A.
import { Sheet } from './lib.mjs';

export function lmz20502Application({ id, full = false }) {
  const s = new Sheet(980, 400, {
    top: 36,
    id,
    title: full ? 'LMZ20502 full featured application, 1.8 V at 2 A' : 'LMZ20502 typical application, 1.8 V at 2 A',
    desc: full
      ? 'Full featured application circuit of the LMZ20502 step-down module, redrawn from Figure 17 of the datasheet. VIN, 2.7 to 5.5 V, feeds VIN with two 10 microfarad capacitors CIN. A microcontroller drives EN and MODE from two I/O pins and reads PG on its reset input, with a 100 kilohm pull-up from VIN. ' +
        'VOUT is 1.8 V at 2 A: RFBT 80.6 kilohms from the output to FB, with CFF 16 picofarads across it, RFBB 40.2 kilohms from FB to ground, and COUT 10 microfarads.'
      : 'Typical application circuit of the LMZ20502 step-down module, redrawn from Figure 16 of the datasheet. VIN, 2.7 to 5.5 V, feeds VIN with two 10 microfarad capacitors CIN, and EN is tied to VIN. MODE is tied to ground, which selects AUTO mode; PG is left open. ' +
        'VOUT is 1.8 V at 2 A: RFBT 80.6 kilohms from the output to FB, with CFF 16 picofarads across it, RFBB 40.2 kilohms from FB to ground, and COUT 10 microfarads.',
  });
  const ic = { x: 380, y: 90, w: 170, h: 230 };
  const lx = ic.x - 12, rx = ic.x + ic.w + 12;
  const yVIN = 120, yPG = 210, yMODE = 245, yEN = 280, yVO = 120, yFB = 280;
  s.ic(ic.x, ic.y, ic.w, ic.h, {
    left: [{ name: 'VIN', y: yVIN }, { name: 'PG', y: yPG }, { name: 'MODE', y: yMODE }, { name: 'EN', y: yEN }],
    right: [{ name: 'VOUT', y: yVO }, { name: 'FB', y: yFB }],
    bottom: [{ x: 465, name: 'GND' }],
  }, { title: 'LMZ20502', subtitle: 'inductor inside' });
  s.ground(465, 332);

  // input
  const xCin = full ? 300 : 130;
  s.port(40, yVIN, 'VIN', 'in').text(14, yVIN + 26, '2.7 V to 5.5 V', { cls: 'sch-net', anchor: 'start' });
  s.wire([40, yVIN], [lx, yVIN]);
  if (full) s.dot(xCin, yVIN).capacitor(xCin, yVIN, xCin, 175).ground(xCin, 175).label(xCin, 150, 'CIN', '2 × 10 µF', 'right');
  else s.dot(xCin, yVIN).capacitor(xCin, yVIN, xCin, 330).ground(xCin, 330).label(xCin, 215, 'CIN', '2 × 10 µF', 'left');
  if (!full) {
    // EN tied to VIN, MODE to ground, PG open
    const xEn = 330;
    s.dot(xEn, yVIN).wire([lx, yEN], [xEn, yEN], [xEn, yVIN]);
    s.wire([lx, yMODE], [350, yMODE]).ground(350, yMODE);
    s.wire([lx, yPG], [350, yPG]);
    s.text(322, yPG - 6, 'PG open', { cls: 'sch-val', anchor: 'end' });
  } else {
    const xPu = 220;
    s.dot(xPu, yVIN).resistor(xPu, yVIN, xPu, yPG).dot(xPu, yPG).label(xPu, 145, 'RPG', '100 kΩ', 'right');
    s.wire([lx, yPG], [xPu, yPG]).wire([xPu, yPG], [190, yPG]);
    s.wire([lx, yMODE], [190, yMODE]).wire([lx, yEN], [190, yEN]);
    // microcontroller box
    s.add(`<rect class="sch-ic" x="60" y="185" width="130" height="115" rx="3" stroke-dasharray="4 3"/>`);
    s.text(100, 207, 'µC', { cls: 'sch-ictitle', anchor: 'middle' });
    s.text(182, yPG + 4, 'RESET', { cls: 'sch-pin', anchor: 'end' });
    s.text(182, yMODE + 4, 'I/O', { cls: 'sch-pin', anchor: 'end' });
    s.text(182, yEN + 4, 'I/O', { cls: 'sch-pin', anchor: 'end' });
  }

  // output
  const xRH = 650, xCff = 725, xCo = 830, outEnd = 900;
  s.wire([rx, yVO], [outEnd, yVO]);
  s.dot(xRH, yVO).resistor(xRH, yVO, xRH, yFB).label(xRH, 205, 'RFBT', '80.6 kΩ', 'left');
  s.dot(xCff, yVO).capacitor(xCff, yVO, xCff, yFB).label(xCff, 205, 'CFF', '16 pF', 'right');
  s.wire([rx, yFB], [xCff, yFB]).dot(xRH, yFB);
  s.resistor(xRH, yFB, xRH, 350).ground(xRH, 350).label(xRH, 312, 'RFBB', '40.2 kΩ', 'right');
  s.dot(xCo, yVO).capacitor(xCo, yVO, xCo, 330).ground(xCo, 330).label(xCo, 215, 'COUT', '10 µF', 'right');
  s.port(outEnd, yVO, 'VOUT', 'out').text(outEnd + 2, yVO + 26, '1.8 V', { cls: 'sch-net', anchor: 'start' });
  return s;
}
