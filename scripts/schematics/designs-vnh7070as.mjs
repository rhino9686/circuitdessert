// Schematic of the ST VNH7070AS H-bridge, redrawn from Figure 15 of its datasheet (DocID028088 Rev 5): the application circuit with a P-channel MOSFET for reverse-battery protection.
// Values are the figure's. Rsense and Rpull_up have no value there. The figure's 5 V regulator box is not drawn.
import { Sheet, refMarkup } from './lib.mjs';

export function vnh7070asApplication({ id, part = 'VNH7070AS' }) {
  const s = new Sheet(840, 560, {
    id,
    title: `${part} application circuit with a P-channel MOSFET`,
    desc:
      `Application circuit of the ${part} H-bridge, redrawn from Figure 15 of the datasheet. A P-channel MOSFET sits between VBATT and the VCC pin, drain to the battery, with a 15 V zener ZD1 from its gate to VCC and 1 kΩ from the gate to ground. ` +
      `VCC has 100 nF and 270 µF to ground. The microcontroller drives INA, INB, PWM and SEL0 through 1 kΩ resistors. The CS pin has Rsense to ground and reaches the microcontroller through 10 kΩ, with 10 nF to ground at the microcontroller end. ` +
      `The motor is between OUTA and OUTB. Optional open-load circuitry, a resistor Rpull_up and a switch from VBATT, connects to OUTB through the dashed line.`,
  });
  const ref = (x, y, name, anchor = 'start') => s.text(x, y, refMarkup(name), { cls: 'sch-ref', anchor, raw: true });
  const val = (x, y, t, anchor = 'start') => s.text(x, y, t, { cls: 'sch-val', anchor });

  const ic = { x: 340, y: 190, w: 190, h: 260 };
  const lx = ic.x - 12, rx = ic.x + ic.w + 12;
  const row = { INA: 220, INB: 260, PWM: 300, SEL0: 340, CS: 410 };
  const outA = 300, outB = 410, vx = 450, RAIL = 40, GR = 500;
  s.ic(ic.x, ic.y, ic.w, ic.h, {
    left: Object.entries(row).map(([name, y]) => ({ name, y })),
    right: [{ name: 'OUTA', y: outA }, { name: 'OUTB', y: outB }],
    top: [{ name: 'VCC', x: vx }],
    bottom: [{ name: 'GNDA', x: 400 }, { name: 'GNDB', x: 480 }],
  }, { title: part, subtitle: 'H-bridge' });

  // ---- battery rail and the P-channel MOSFET (drain up, source down, body diode from drain to source)
  s.port(236, RAIL, 'VBATT', 'in').wire([236, RAIL], [780, RAIL]);
  const yc = 85, cx = vx - 8;
  s.dot(vx, RAIL).wire([vx, RAIL], [vx, yc - 12], [cx, yc - 12]);
  s.wire([vx, 140], [vx, yc]).wire([vx, yc + 12], [cx, yc + 12]).wire([vx, yc], [cx, yc]);
  s.add(`<path class="sch-w" d="M${cx + 7} ${yc} L${cx + 2} ${yc - 3} L${cx + 2} ${yc + 3} Z"/>`); // P channel: arrow away from the channel
  s.wire([cx, yc - 14], [cx, yc - 9]).wire([cx, yc - 4], [cx, yc + 4]).wire([cx, yc + 9], [cx, yc + 14]);
  s.wire([cx - 5, yc - 14], [cx - 5, yc + 14]);
  const gx = 360;
  s.wire([cx - 5, yc], [gx, yc], [gx, 140]);
  s.wire([vx, yc - 20], [vx + 18, yc - 20]).diode(vx + 18, yc - 20, vx + 18, yc + 20).wire([vx + 18, yc + 20], [vx, yc + 20]);
  s.dot(vx, yc - 20).dot(vx, yc + 20);
  val(vx + 34, yc + 4, 'P-channel MOSFET');
  // zener from the gate to VCC (cathode at VCC), 1 kΩ from the gate to ground
  s.dot(gx, 140).diode(gx, 140, vx, 140, { kind: 'zener' }).dot(vx, 140);
  ref(405, 122, 'ZD1', 'middle');
  val(405, 164, '15 V', 'middle');
  s.resistor(gx, 140, 300, 140).ground(300, 140);
  val(330, 128, '1 kΩ', 'middle');
  // VCC down to the pin, with the two capacitors
  s.wire([vx, 140], [vx, ic.y - 12]);
  s.dot(vx, 165).wire([vx, 165], [660, 165]);
  s.dot(580, 165).capacitor(580, 165, 580, 225).ground(580, 225);
  val(596, 199, '100 nF');
  s.capacitor(660, 165, 660, 225).ground(660, 225);
  val(676, 199, '270 µF');

  // ---- microcontroller and logic inputs
  s.add(`<rect class="sch-ic" x="30" y="200" width="70" height="230" rx="3"/>`);
  s.text(65, 320, 'µC', { cls: 'sch-ictitle', anchor: 'middle' });
  for (const name of ['INA', 'INB', 'PWM', 'SEL0']) {
    const y = row[name];
    s.wire([100, y], [170, y]).resistor(170, y, 260, y).wire([260, y], [lx, y]);
    val(215, y - 11, '1 kΩ', 'middle');
  }
  // ---- CS: Rsense on the pin side, 10 kΩ and 10 nF towards the microcontroller
  const yCS = row.CS;
  s.wire([100, yCS], [180, yCS]).resistor(180, yCS, 270, yCS).wire([270, yCS], [lx, yCS]);
  val(225, yCS - 11, '10 kΩ', 'middle');
  s.dot(290, yCS).resistor(290, yCS, 290, GR);
  ref(304, 466, 'Rsense');
  s.dot(140, yCS).capacitor(140, yCS, 140, GR);
  val(156, 466, '10 nF');
  // ---- ground rail: µC, CS parts and the two GND pins
  s.wire([65, 430], [65, GR], [480, GR]).dot(140, GR).dot(290, GR).dot(400, GR);
  s.wire([400, ic.y + ic.h + 12], [400, GR]).wire([480, ic.y + ic.h + 12], [480, GR]);
  s.ground(400, GR);

  // ---- motor
  const mx = 650, my = 355, mr = 28;
  s.wire([rx, outA], [mx, outA], [mx, my - mr]).wire([rx, outB], [mx, outB], [mx, my + mr]);
  s.add(`<circle class="sch-w" cx="${mx}" cy="${my}" r="${mr}"/>`);
  s.text(mx, my + 5, 'M', { cls: 'sch-ictitle', anchor: 'middle' });

  // ---- optional open-load circuitry: Rpull_up and a switch, dashed to OUTB
  const px = 780;
  s.wire([px, RAIL], [px, 70]).resistor(px, 70, px, 150);
  ref(px - 14, 114, 'Rpull_up', 'end');
  s.wire([px, 150], [px, 250]).wire([px, 250], [px + 13, 274]).wire([px, 280], [px, 300]);
  s.add(`<circle class="sch-dot" cx="${px}" cy="250" r="2.5"/><circle class="sch-dot" cx="${px}" cy="280" r="2.5"/>`);
  val(px - 12, 270, 'pull-up switch', 'end');
  s.add(`<path class="sch-w" style="stroke-dasharray:6 4" d="M${px} 300 L${px} 460 L600 460 L600 ${outB}"/>`);
  s.dot(600, outB);
  val(690, 478, 'optional: open-load check', 'middle');
  return s;
}
