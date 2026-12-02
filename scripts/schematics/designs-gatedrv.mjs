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

// UCC27624, Figure 7-1 ("Typical Application Diagram", SLUSE44E): the driver in an interleaved two-phase boost stage.
// ENA and ENB are tied to the VBias rail that feeds VDD; OUTA and OUTB each reach a MOSFET gate through a resistor in parallel with a resistor and diode (the diode conducts from the gate toward the driver).
export function interleavedBoostDriver({ id, part = 'UCC27624' }) {
  const s = new Sheet(1070, 580, {
    top: 10,
    id,
    title: `${part} typical application`,
    desc:
      `Typical application of the ${part} dual low-side gate driver, redrawn from Figure 7-1 of the datasheet: the driver in an interleaved two-phase boost converter. ` +
      `A bias supply VBias feeds the VDD pin, which has a capacitor CVDD to ground, and also holds the ENA and ENB enable pins high. The GND pin goes to ground, and the INA and INB inputs come from a controller. ` +
      `Each output reaches its MOSFET gate through two parallel paths: a resistor, and a second resistor in series with a diode that conducts from the gate toward the driver, so that turn-off is faster than turn-on. A resistor RGS from each gate to ground holds the gate low. ` +
      `A DC or rectified AC source Vin feeds two boost inductors LBoost. The drain of the MOSFET driven by OUTA joins the first inductor and the drain of the one driven by OUTB joins the second, each through a diode to a 400 V output with a capacitor to ground and the load. ` +
      `The figure gives no values for the resistors, the capacitors or VBias, and draws a resistor symbol in each of the two input lines, which is not drawn here.`,
  });
  const ic = { x: 130, y: 240, w: 150, h: 290 };
  const lx = ic.x - 12, rx = ic.x + ic.w + 12;
  s.ic(ic.x, ic.y, ic.w, ic.h, {
    left: [{ name: 'ENB', y: 280 }, { name: 'ENA', y: 340 }, { name: 'INA', y: 430 }, { name: 'INB', y: 490 }],
    right: [{ name: 'VDD', y: 280 }, { name: 'OUTA', y: 340 }, { name: 'OUTB', y: 430 }, { name: 'GND', y: 490 }],
  }, { title: part });
  // inputs
  s.port(100, 430, 'INA', 'in').wire([100, 430], [lx, 430]);
  s.port(100, 490, 'INB', 'in').wire([100, 490], [lx, 490]);
  s.text(54, 456, 'From', { cls: 'sch-val' }).text(54, 469, 'controller', { cls: 'sch-val' });
  // ENA and ENB tied to the VBias rail
  s.wire([lx, 280], [90, 280], [90, 340], [lx, 340]).dot(90, 280);
  s.wire([90, 280], [90, 200], [340, 200]);
  s.text(215, 190, 'VBias', { cls: 'sch-net', anchor: 'middle' });
  // VDD, CVDD, ground
  s.wire([rx, 280], [340, 280]).dot(340, 280).wire([340, 200], [340, 280]);
  s.capacitor(340, 280, 340, 490).label(340, 385, 'CVDD', '', 'right');
  s.wire([rx, 490], [900, 490]).dot(310, 490).ground(310, 490).dot(340, 490);
  // OUTA: ROFF + diode and RON in parallel, RGS, MOSFET Q1
  s.hwire(340, rx, 420, [340]).dot(420, 340);
  s.wire([420, 340], [420, 300]).resistor(420, 300, 490, 300).wire([490, 300], [500, 300]).diode(560, 300, 500, 300).wire([560, 300], [580, 300], [580, 340]);
  s.resistor(420, 340, 520, 340).wire([520, 340], [618, 340]).dot(580, 340).dot(600, 340);
  s.resistor(600, 340, 600, 380).wire([600, 380], [600, 490]).dot(600, 490);
  s.label(600, 360, 'RGS', '', 'left');
  nmosWithDiode(s, 640, 300, 380);
  s.wire([640, 380], [640, 490]).dot(640, 490);
  // OUTB: same again, MOSFET Q2
  s.hwire(430, rx, 420, [340]).dot(420, 430);
  s.wire([420, 430], [420, 390]).resistor(420, 390, 490, 390).wire([490, 390], [500, 390]).diode(560, 390, 500, 390).wire([560, 390], [580, 390], [580, 430]);
  s.resistor(420, 430, 520, 430).wire([520, 430], [580, 430]).dot(580, 430);
  s.hwire(430, 580, 738, [600, 640]).dot(710, 430);
  s.resistor(710, 430, 710, 470).wire([710, 470], [710, 490]).dot(710, 490);
  s.label(710, 450, 'RGS', '', 'left');
  nmosWithDiode(s, 760, 390, 470);
  s.wire([760, 470], [760, 490]).dot(760, 490);
  // boost stage: Vin, two inductors, two diodes, 400 V output
  s.add('<circle class="sch-w" cx="380" cy="150" r="15" fill="none"/>');
  s.text(380, 148, '+', { cls: 'sch-ref', anchor: 'middle' }).text(380, 162, '−', { cls: 'sch-ref', anchor: 'middle' });
  s.text(402, 155, 'Vin', { cls: 'sch-ref' });
  s.text(362, 146, 'DC or', { cls: 'sch-val', anchor: 'end' }).text(362, 159, 'rectified AC', { cls: 'sch-val', anchor: 'end' });
  s.wire([380, 135], [380, 60]).dot(380, 100).ground(380, 165);
  s.wire([380, 60], [430, 60]).inductor(430, 60, 530, 60).wire([530, 60], [680, 60]).dot(640, 60);
  s.text(480, 44, 'LBoost', { cls: 'sch-ref', anchor: 'middle' });
  s.diode(680, 60, 740, 60).wire([740, 60], [900, 60]);
  s.wire([640, 300], [640, 60]);
  s.wire([380, 100], [430, 100]).inductor(430, 100, 530, 100);
  s.text(480, 124, 'LBoost', { cls: 'sch-ref', anchor: 'middle' });
  s.hwire(100, 530, 760, [640]).dot(760, 100).wire([760, 100], [760, 390]);
  s.diode(790, 100, 850, 100).wire([760, 100], [790, 100]).wire([850, 100], [900, 100]);
  s.wire([900, 60], [900, 300]).dot(900, 100);
  s.text(900, 46, '400 V', { cls: 'sch-net', anchor: 'middle' });
  s.capacitor(900, 300, 900, 380).wire([900, 380], [900, 490]).dot(900, 490);
  s.dot(850, 490).ground(850, 490);
  s.wire([900, 100], [940, 100]).port(940, 100, 'To load', 'out');
  return s;
}
