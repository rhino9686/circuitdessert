// Two drawings for the pin-to-pin dual 5 A low-side gate drivers.
//  - lowSideDriverTypical: Figure 7-1 of the UCC27524A datasheet (SLUSBP4C), "Typical Application Diagram".
//  - srDriverPart: the driver part (the dashed box) of Figure 8 of the SQ33080/A/B datasheet (Rev. 1.0), "Typical Application Circuit".
import { Sheet } from './lib.mjs';

const openCirc = (s, x, y) => s.add(`<circle class="sch-w" cx="${x}" cy="${y}" r="3.5" fill="none"/>`);
function nmosWithDiode(s, x, yd, ys, label) {
  s.nmosV(x, yd, ys, { flip: true });
  s.wire([x, yd], [x + 40, yd]).diode(x + 40, ys, x + 40, yd).wire([x, ys], [x + 40, ys]);
  if (label) s.text(x + 52, (yd + ys) / 2 + 4, label, { cls: 'sch-ref' });
}
function lab(s, x, y, ref, vals = [], side = 'right') {
  const anchor = side === 'left' ? 'end' : side === 'right' ? 'start' : 'middle';
  const dx = side === 'left' ? -16 : side === 'right' ? 16 : 0;
  const n = 1 + vals.length;
  let y0;
  if (side === 'above') y0 = y - 18 - 13 * (n - 1);
  else if (side === 'below') y0 = y + 24;
  else y0 = y + 4 - 6.5 * (n - 1);
  s.text(x + dx, y0, ref, { cls: 'sch-ref', anchor });
  vals.forEach((v, i) => s.text(x + dx, y0 + 13 * (i + 1), v, { cls: 'sch-val', anchor }));
}

export function lowSideDriverTypical({ id, part = 'UCC27524A' }) {
  const s = new Sheet(840, 450, {
    top: 30,
    id,
    title: `${part} typical application`,
    desc:
      `Typical application of the ${part} dual low-side gate driver, redrawn from Figure 7-1 of the datasheet. The four logic signals ENA, INA, INB and ENB are inputs to pins 1, 2, 4 and 8. The GND pin goes to ground, and the VDD pin goes to the supply V+ with a capacitor from VDD to ground. ` +
      `OUTA drives the gate of one N-channel MOSFET and OUTB the gate of another, each through a series resistor; both MOSFET sources go to ground and the drains are left open. The figure draws a body diode on each MOSFET, and gives no values for the capacitor or the resistors; the text recommends a 0.1 microfarad ceramic capacitor close to the VDD and GND pins with a larger one of about 1 microfarad in parallel.`,
  });
  const ic = { x: 270, y: 100, w: 170, h: 230 };
  const lx = ic.x - 12, rx = ic.x + ic.w + 12;
  s.ic(ic.x, ic.y, ic.w, ic.h, {
    left: [{ name: 'ENA', y: 140 }, { name: 'INA', y: 190 }, { name: 'GND', y: 240 }, { name: 'INB', y: 290 }],
    right: [{ name: 'ENB', y: 140 }, { name: 'OUTA', y: 190 }, { name: 'VDD', y: 240 }, { name: 'OUTB', y: 290 }],
  }, { title: part });
  s.port(110, 140, 'ENA', 'in').wire([110, 140], [lx, 140]);
  s.port(110, 190, 'INA', 'in').wire([110, 190], [lx, 190]);
  s.port(110, 290, 'INB', 'in').hwire(290, 110, lx, [230]);
  s.port(110, 60, 'ENB', 'in').wire([110, 60], [560, 60], [560, 140], [rx, 140]);
  // GND and the capacitor from VDD to GND
  s.wire([lx, 240], [170, 240]).ground(170, 240);
  s.dot(230, 240).wire([230, 240], [230, 385]).capacitor(230, 385, 490, 385).wire([490, 385], [490, 240]);
  s.dot(490, 240).wire([rx, 240], [560, 240]).port(560, 240, 'V+', 'out');
  // outputs, series resistors, MOSFETs (drains open)
  s.wire([rx, 190], [520, 190]).resistor(520, 190, 590, 190).wire([590, 190], [628, 190]);
  nmosWithDiode(s, 650, 150, 230, 'Q1');
  s.wire([650, 150], [650, 112]); openCirc(s, 650, 108.5);
  s.wire([650, 230], [650, 345]).ground(650, 345);
  s.wire([rx, 290], [520, 290]).resistor(520, 290, 590, 290).hwire(290, 590, 748, [650]);
  nmosWithDiode(s, 770, 250, 330, 'Q2');
  s.wire([770, 250], [770, 212]); openCirc(s, 770, 208.5);
  s.wire([770, 330], [770, 392]).ground(770, 392);
  return s;
}

export function srDriverPart({ id, part = 'SQ33080' }) {
  const s = new Sheet(1100, 470, {
    top: 20,
    id,
    title: `${part} driver circuit for a synchronous rectifier`,
    desc:
      `The driver part of Figure 8 of the SQ33080/A/B datasheet: an ${part} U1 driving the gates of synchronous-rectifier MOSFETs. A controller block supplies ENA, INA, INB and ENB. INA and INB each go through a series resistor RIN1 or RIN2 with a capacitor CIN1 or CIN2 from the pin to ground. ` +
      `The GND pin goes to ground. VDD is fed from a 12 V source and has two capacitors to ground, CVDD2 (0.1 microfarad) and CVDD1 (1 microfarad). ` +
      `Each output reaches its gate node through two parallel paths: a resistor RON in one, and a resistor ROFF in series with a diode DOFF in the other, with the diode conducting from the gate toward the driver so that turn-off is faster than turn-on. A resistor RGS from each gate node to ground holds the gate low. ` +
      `The OUTA gate node goes to the gates of the rectifier MOSFETs QS3 and QS4 and the OUTB gate node to QS1 and QS2. The rest of the figure, the half-bridge and transformer with the output rectifier, is not drawn.`,
  });
  const ic = { x: 300, y: 100, w: 160, h: 220 };
  const lx = ic.x - 12, rx = ic.x + ic.w + 12;
  s.ic(ic.x, ic.y, ic.w, ic.h, {
    left: [{ name: 'ENA', y: 140 }, { name: 'INA', y: 190 }, { name: 'GND', y: 240 }, { name: 'INB', y: 290 }],
    right: [{ name: 'ENB', y: 140 }, { name: 'OUTA', y: 190 }, { name: 'VDD', y: 240 }, { name: 'OUTB', y: 290 }],
  }, { title: part, subtitle: 'U1' });
  s.add('<rect class="sch-ic" x="40" y="90" width="60" height="230" rx="3"/>');
  s.text(70, 200, 'From', { cls: 'sch-ref', anchor: 'middle' }).text(70, 214, 'controller', { cls: 'sch-ref', anchor: 'middle' });
  s.wire([100, 140], [lx, 140]);
  s.wire([70, 90], [70, 50], [560, 50], [560, 140], [rx, 140]);
  // inputs: series resistor and capacitor to ground
  s.wire([100, 190], [130, 190]).resistor(130, 190, 200, 190).wire([200, 190], [lx, 190]);
  s.dot(240, 190).capacitor(240, 190, 240, 235).ground(240, 235);
  lab(s, 165, 190, 'RIN1', [], 'above'); lab(s, 240, 212, 'CIN1', [], 'left');
  s.wire([100, 290], [130, 290]).resistor(130, 290, 200, 290).hwire(290, 200, lx, [265]);
  s.dot(240, 290).capacitor(240, 290, 240, 335).ground(240, 335);
  lab(s, 165, 290, 'RIN2', [], 'above'); lab(s, 240, 312, 'CIN2', [], 'left');
  // ground
  s.wire([lx, 240], [265, 240], [265, 420], [600, 420]);
  s.dot(350, 420).ground(350, 420);
  // VDD, its two capacitors and the 12 V source
  s.wire([rx, 240], [580, 240]);
  s.dot(500, 240).capacitor(500, 240, 500, 420).dot(500, 420);
  s.dot(540, 240).capacitor(540, 240, 540, 420).dot(540, 420);
  lab(s, 500, 380, 'CVDD2', ['0.1 µF'], 'left'); lab(s, 540, 380, 'CVDD1', ['1 µF'], 'right');
  s.wire([580, 240], [580, 315]).add('<circle class="sch-w" cx="580" cy="330" r="15" fill="none"/>').wire([580, 345], [580, 420]).dot(580, 420);
  s.text(580, 335, '+', { cls: 'sch-ref', anchor: 'middle' }).text(602, 335, '12 V', { cls: 'sch-net' });
  // OUTA: RON1 and ROFF1 + DOFF1 to the gate node, RGS1 to ground
  s.wire([rx, 190], [600, 190]).dot(600, 190).wire([600, 190], [600, 150]);
  s.resistor(600, 150, 680, 150).wire([680, 150], [690, 150]).diode(750, 150, 690, 150).wire([750, 150], [790, 150], [790, 190]);
  s.resistor(600, 190, 700, 190).wire([700, 190], [790, 190]);
  lab(s, 640, 150, 'ROFF1', [], 'above'); lab(s, 720, 150, 'DOFF1', [], 'above'); lab(s, 650, 190, 'RON1', [], 'below');
  s.dot(790, 190).resistor(790, 200, 790, 250).ground(790, 262).wire([790, 190], [790, 200]).wire([790, 250], [790, 250]);
  lab(s, 790, 225, 'RGS1', [], 'right');
  s.wire([790, 190], [900, 190]).port(900, 190, 'to QS3, QS4 gates', 'out');
  // OUTB
  s.hwire(290, rx, 630, [500, 540, 580]).dot(630, 290).wire([630, 290], [630, 330]);
  s.resistor(630, 330, 700, 330).wire([700, 330], [710, 330]).diode(790, 330, 710, 330).wire([790, 330], [830, 330], [830, 290]);
  s.resistor(630, 290, 730, 290).wire([730, 290], [830, 290]);
  lab(s, 665, 330, 'ROFF2', [], 'below'); lab(s, 750, 330, 'DOFF2', [], 'below'); lab(s, 680, 290, 'RON2', [], 'above');
  s.dot(830, 290).wire([830, 290], [830, 300]).resistor(830, 300, 830, 350).ground(830, 362);
  lab(s, 830, 325, 'RGS2', [], 'right');
  s.wire([830, 290], [900, 290]).port(900, 290, 'to QS1, QS2 gates', 'out');
  return s;
}
