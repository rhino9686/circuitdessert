// Drawings for the Diodes AP431S adjustable shunt regulator: the five "Typical Applications Circuit" figures on pages 2 and 3 of the datasheet
// (DS39195 Rev. 1 - 2, January 2017). The datasheet gives values only for the 5 V 1 A regulator (8.2 kΩ, 250 Ω, 250 Ω) and the PWM converter (680 Ω);
// the other parts are drawn with their designators only. The regulator is drawn as a zener-style shunt with its REF lead on a tail of the bar.
import { Sheet } from './lib.mjs';

function terminal(s, x, y, text, side = 'right') {
  const cx = side === 'right' ? x + 4 : x - 4;
  s.add(`<circle class="sch-w" cx="${cx}" cy="${y}" r="3.5"/>`);
  if (side === 'right') s.text(x + 14, y + 4, text, { cls: 'sch-net', anchor: 'start' });
  else s.text(x - 14, y + 4, text, { cls: 'sch-net', anchor: 'end' });
}

/**
 * The shunt regulator, vertical. The cathode lead ends at (x, yc) and the anode lead at (x, ya) with yc above ya, so the symbol is upright.
 * Returns the end of the bar's tail on each side, where the REF lead is wired: right tail (x + 8, yRight) and left tail (x - 8, yLeft).
 */
function shunt(s, x, yc, ya) {
  s.diode(x, ya, x, yc, { kind: 'zener' });
  const k = (ya - yc) / 2 + 8; // distance from the anode end to the cathode bar
  return { yRight: ya - k + 4, yLeft: ya - k - 4 };
}

/**
 * Bipolar transistor, vertical: collector and emitter leads on the line x, base lead to the left ending at (x - 30, ym).
 * The top lead runs from (x, yTop) and the bottom lead to (x, yBot). pnp: the arrow is on the top (emitter) leg, pointing at the base;
 * npn: the arrow is on the bottom (emitter) leg, pointing away from the base. base: false leaves the base lead out (a phototransistor).
 */
function bjt(s, x, ym, yTop, yBot, { type, base = true }) {
  s.wire([x - 10, ym - 14], [x - 10, ym + 14]);
  if (base) s.wire([x - 30, ym], [x - 10, ym]);
  s.wire([x, yTop], [x, ym - 16], [x - 10, ym - 6]);
  s.wire([x, yBot], [x, ym + 16], [x - 10, ym + 6]);
  const head = (tx, ty, dx, dy) => {
    // solid arrowhead with its tip at (tx, ty), pointing along the unit vector (dx, dy)
    const bx = tx - 6 * dx;
    const by = ty - 6 * dy;
    const px = -dy * 3;
    const py = dx * 3;
    s.add(`<path class="sch-dot" d="M${tx} ${ty} L${(bx + px).toFixed(2)} ${(by + py).toFixed(2)} L${(bx - px).toFixed(2)} ${(by - py).toFixed(2)} Z"/>`);
  };
  const r = Math.SQRT1_2;
  if (type === 'pnp') head(x - 8, ym - 8, -r, r);
  else head(x - 2, ym + 14, r, r);
}

/** Variable resistor mark: a diagonal arrow across a vertical resistor centred at (x, y). */
function variableMark(s, x, y) {
  s.wire([x - 12, y + 12], [x + 12, y - 12]).wire([x + 5, y - 12], [x + 12, y - 12], [x + 12, y - 5]);
}

// ---------------------------------------------------------------- 1. Shunt regulator
export function ap431sShuntRegulator({ id, part = 'AP431S' }) {
  const s = new Sheet(720, 290, {
    top: 15,
    id,
    title: `${part} shunt regulator circuit`,
    desc:
      `Shunt regulator circuit of the ${part}, redrawn from the datasheet's Typical Applications Circuit with no values, since the datasheet gives none. ` +
      `The input VIN feeds the output VOUT through a series resistor R3. The ${part} cathode is on VOUT and its anode is grounded. ` +
      `A divider R1 from VOUT to the REF pin and R2 from REF to ground sets the output, VOUT = (1 + R1 / R2) × VREF.`,
  });
  terminal(s, 60, 60, 'VIN', 'left');
  s.wire([60, 60], [130, 60]).resistor(130, 60, 200, 60).label(165, 60, 'R3', '', 'above').wire([200, 60], [560, 60]);
  terminal(s, 560, 60, 'VOUT');
  s.dot(340, 60).dot(430, 60);
  // the regulator: cathode to VOUT, anode to ground, REF from the divider
  const t = shunt(s, 340, 150, 230);
  s.wire([340, 60], [340, 150]);
  s.text(324, 112, 'AP431S', { cls: 'sch-ref', anchor: 'end' });
  s.wire([348, t.yRight], [430, t.yRight]).dot(430, t.yRight);
  s.resistor(430, 60, 430, t.yRight).label(430, 123, 'R1', '', 'right');
  s.resistor(430, t.yRight, 430, 230).label(430, 208, 'R2', '', 'right');
  s.wire([430, 230], [340, 230]).dot(340, 230).ground(340, 230);
  s.text(470, 250, 'VOUT = (1 + R1 / R2) × VREF', { cls: 'sch-val' });
  return s;
}

// ---------------------------------------------------------------- 2. High current shunt regulator
export function ap431sHighCurrentShunt({ id, part = 'AP431S' }) {
  const s = new Sheet(720, 300, {
    top: 15,
    id,
    title: `${part} high current shunt regulator`,
    desc:
      `High current shunt regulator of the ${part}, redrawn from the datasheet with no values, since the datasheet gives none. ` +
      `The input VIN feeds the output VOUT through a series resistor R1. A PNP transistor has its emitter on VOUT and its collector grounded, and carries the shunt current. ` +
      `Its base is on the ${part} cathode, with a resistor R4 from VOUT to the base. A divider R2 from VOUT to the REF pin and R3 from REF to the ${part} anode and ground sets the output, VOUT = (1 + R2 / R3) × VREF.`,
  });
  terminal(s, 60, 60, 'VIN', 'left');
  s.wire([60, 60], [100, 60]).resistor(100, 60, 180, 60).label(140, 60, 'R1', '', 'above').wire([180, 60], [520, 60]);
  terminal(s, 520, 60, 'VOUT');
  s.dot(230, 60).dot(330, 60).dot(430, 60);
  // regulator at x = 330: cathode to the base node, anode to the bottom rail
  const t = shunt(s, 330, 160, 240);
  s.text(314, 215, 'AP431S', { cls: 'sch-ref', anchor: 'end' });
  s.resistor(330, 60, 330, 130).label(330, 95, 'R4', '', 'right').dot(330, 130).wire([330, 130], [330, 160]);
  // divider on the left: R2 from the rail to REF, R3 from REF to the bottom rail
  s.resistor(230, 60, 230, t.yLeft).label(230, 124, 'R2', '', 'left').dot(230, t.yLeft);
  s.resistor(230, t.yLeft, 230, 240).label(230, 214, 'R3', '', 'left');
  s.wire([230, t.yLeft], [322, t.yLeft]);
  // PNP: emitter on the rail, collector to ground, base from the base node
  s.wire([330, 130], [400, 130]);
  bjt(s, 430, 130, 60, 200, { type: 'pnp' });
  s.text(446, 134, 'PNP', { cls: 'sch-val' });
  s.wire([430, 200], [430, 240]);
  s.wire([230, 240], [430, 240]).dot(330, 240).dot(430, 240).ground(430, 240);
  s.text(500, 200, 'VOUT = (1 + R2 / R3) × VREF', { cls: 'sch-val' });
  return s;
}

// ---------------------------------------------------------------- 3. Current source or current limit
export function ap431sCurrentSource({ id, part = 'AP431S' }) {
  const s = new Sheet(720, 300, {
    top: 15,
    id,
    title: `${part} current source`,
    desc:
      `Current source or current limit circuit of the ${part}, redrawn from the datasheet with no values, since the datasheet gives none, and with the transistor drawn upright. ` +
      `The input VIN feeds the collector of an NPN transistor, with a resistor R1 from VIN to the transistor's base. The emitter goes to a sense resistor R2, whose other end is the output IOUT. ` +
      `The ${part} has its REF pin on the emitter, its anode on IOUT and its cathode on the base, so it holds the voltage across R2 at VREF. The output current is IOUT = VREF / R2 + IKA.`,
  });
  terminal(s, 60, 60, 'VIN', 'left');
  s.wire([60, 60], [300, 60]).dot(150, 60);
  s.resistor(150, 60, 150, 260).label(150, 160, 'R1', '', 'left');
  // NPN: collector on VIN, emitter to the node N, base down to the bottom rail
  bjt(s, 300, 110, 60, 160, { type: 'npn' });
  s.text(316, 114, 'NPN', { cls: 'sch-val' });
  s.wire([270, 110], [270, 260]).dot(270, 260);
  s.wire([300, 160], [370, 160]).dot(370, 160);
  s.resistor(370, 160, 500, 160).label(435, 160, 'R2', '', 'above');
  s.dot(500, 160).wire([500, 160], [600, 160]);
  terminal(s, 600, 160, 'IOUT');
  // regulator turned over: anode at the top on IOUT, cathode at the bottom on the base rail
  s.diode(500, 160, 500, 260, { kind: 'zener' });
  s.dot(500, 260);
  s.text(516, 214, 'AP431S', { cls: 'sch-ref' });
  // turned over, the bar sits (260 - 160) / 2 + 8 below the anode end; REF goes to the left tail of the bar
  const yTailL = 160 + (260 - 160) / 2 + 8 + 4;
  s.wire([370, 160], [370, yTailL], [492, yTailL]);
  s.wire([150, 260], [500, 260]);
  return s;
}

// ---------------------------------------------------------------- 4. Precision 5 V 1 A regulator
export function ap431sPrecision5V({ id, part = 'AP431S' }) {
  const s = new Sheet(720, 350, {
    top: 15,
    id,
    title: `${part} precision 5 V 1 A regulator`,
    desc:
      `Precision 5 V 1 A regulator of the ${part}, redrawn from the datasheet with the values printed in it. An AZ1117 adjustable regulator takes VIN on its input and delivers VOUT, 5 V at 1 A, on its output. ` +
      `A resistor R1 of 8.2 kilohms runs from VIN to the AZ1117 adjust pin. The ${part} has its cathode on the adjust pin and its anode grounded. ` +
      `A divider of two 250 ohm resistors, R2 from VOUT to the REF pin and R3 from REF to ground, sets the output.`,
  });
  const box = { x: 250, y: 70, w: 130, h: 70 };
  s.ic(box.x, box.y, box.w, box.h, { left: [{ name: 'IN', y: 100 }], right: [{ name: 'OUT', y: 100 }], bottom: [{ name: 'ADJ', x: 315 }] }, { title: 'AZ1117' });
  terminal(s, 60, 100, 'VIN', 'left');
  s.wire([60, 100], [box.x - 12, 100]).dot(170, 100);
  s.resistor(170, 100, 170, 200).label(170, 150, 'R1', '8.2 kΩ', 'left');
  s.wire([170, 200], [315, 200]).dot(315, 200).wire([315, 152], [315, 200]);
  const t = shunt(s, 315, 200, 300);
  s.text(299, 258, 'AP431S', { cls: 'sch-ref', anchor: 'end' });
  s.wire([box.x + box.w + 12, 100], [560, 100]);
  terminal(s, 560, 100, 'VOUT');
  s.dot(440, 100);
  s.wire([323, t.yRight], [440, t.yRight]).dot(440, t.yRight);
  s.resistor(440, 100, 440, t.yRight).label(440, 160, 'R2', '250 Ω', 'right');
  s.resistor(440, t.yRight, 440, 300).label(440, 272, 'R3', '250 Ω', 'right');
  s.wire([440, 300], [315, 300]).dot(315, 300).ground(315, 300);
  s.text(470, 86, '5 V, 1 A', { cls: 'sch-val' });
  return s;
}

// ---------------------------------------------------------------- 5. PWM converter with reference
export function ap431sPwmConverter({ id, part = 'AP431S' }) {
  const s = new Sheet(760, 400, {
    top: 15,
    id,
    title: `${part} PWM converter with reference`,
    desc:
      `PWM converter feedback circuit of the ${part}, redrawn from the datasheet. The ${part} Q1 is the error amplifier on the isolated secondary side, with a divider R4 from VOUT and a variable resistor R3 to ground setting its REF pin. ` +
      `A resistor R5 in series with a capacitor C2 joins its REF pin to its cathode. The cathode drives the LED of a PS521 optocoupler U2, which is fed from VOUT through a resistor the datasheet does not label. ` +
      `On the primary side the optocoupler's phototransistor pulls the VFB pin of the PWM controller toward ground through a 680 ohm resistor R2, and a capacitor C1 in parallel with a resistor R1 joins the controller's COMP and VFB pins.`,
  });
  // secondary side: VOUT rail, divider, Q1, compensation
  s.wire([600, 60], [700, 60]).dot(600, 60).dot(650, 60);
  terminal(s, 700, 60, 'VOUT');
  const t = shunt(s, 500, 150, 260);
  s.text(484, 210, 'Q1 AP431S', { cls: 'sch-ref', anchor: 'end' });
  s.wire([508, t.yRight], [600, t.yRight]).dot(550, t.yRight).dot(600, t.yRight);
  s.resistor(600, 60, 600, t.yRight).label(600, 130, 'R4', '', 'right');
  s.resistor(600, t.yRight, 600, 280).label(600, 240, 'R3', '', 'right');
  variableMark(s, 600, 240);
  s.ground(600, 280);
  s.wire([500, 260], [500, 272]).ground(500, 260);
  // compensation R5 + C2 from the REF node up and across to the cathode node
  s.resistor(550, t.yRight, 550, 150).label(550, 175, 'R5', '', 'right');
  s.capacitor(550, 150, 550, 100).label(550, 125, 'C2', '', 'right');
  s.wire([550, 100], [500, 100]).dot(500, 100).wire([500, 100], [500, 150]);
  s.wire([500, 100], [450, 100], [450, 170], [422, 170]);
  // the optocoupler PS521
  const ob = { x: 300, y: 150, w: 110, h: 130 };
  s.ic(ob.x, ob.y, ob.w, ob.h, {
    left: [{ name: '', y: 180 }, { name: '', y: 250 }],
    right: [{ name: '', y: 170 }, { name: '', y: 260 }],
  }, {});
  for (const [x, y, name] of [[294, 174, '4'], [294, 244, '3'], [428, 164, '2'], [428, 254, '1']]) s.text(x, y, name, { cls: 'sch-pin', anchor: 'middle' });
  s.text(ob.x + ob.w / 2, ob.y - 8, 'U2 PS521', { cls: 'sch-ref', anchor: 'middle' });
  // LED inside (pin 1 anode at the bottom, pin 2 cathode at the top), phototransistor inside (pin 4 collector, pin 3 emitter)
  s.wire([ob.x + ob.w, 260], [388, 260], [388, 230]);
  s.diode(388, 230, 388, 190, { kind: 'led', side: -1 });
  s.wire([388, 190], [388, 170], [ob.x + ob.w, 170]);
  bjt(s, 345, 215, 180, 250, { type: 'npn', base: false });
  s.wire([ob.x, 180], [345, 180]).wire([ob.x, 250], [345, 250]);
  // the LED's series resistor, which the datasheet draws but does not label, from VOUT
  s.dot(650, 60).resistor(650, 60, 650, 320);
  s.wire([650, 320], [440, 320], [440, 260], [422, 260]);
  // primary side: R2 from the emitter, VFB node, R1 and C1, the PWM controller
  s.wire([ob.x - 12, 250], [270, 250], [270, 300]).resistor(270, 300, 270, 350).label(270, 325, 'R2', '680 Ω', 'left');
  s.ground(270, 350);
  s.wire([ob.x - 12, 180], [230, 180]).dot(230, 180);
  s.ic(40, 200, 100, 80, { right: [{ name: 'COMP', y: 220 }, { name: 'VFB', y: 260 }] }, { title: 'PWM' });
  s.wire([152, 260], [230, 260], [230, 70]);
  s.wire([152, 220], [170, 220], [170, 70]);
  s.dot(170, 140).dot(230, 140);
  s.capacitor(170, 70, 230, 70).label(200, 70, 'C1', '', 'above');
  s.resistor(170, 140, 230, 140).label(200, 140, 'R1', '', 'above');
  return s;
}
