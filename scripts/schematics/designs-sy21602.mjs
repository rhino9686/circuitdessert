// SY21602 (SY6702), Figure 1 ("Schematic Diagram", DS_SY21602 Rev.1.0A): VCC with a capacitor to ground, VM with a capacitor to the GND pin, SLEEP (active low), IN1 and IN2 from the
// controller, and a brushed DC motor or one stepper winding between OUT1 and OUT2. The figure gives no values; the capacitors are the pin table's (10 µF ceramic on VM, 0.1 µF on VCC) and the
// supply ranges are the recommended operating conditions. The figure does not show the thermal pad, so it is not drawn.
import { Sheet } from './lib.mjs';

function terminal(s, x, y, text, side = 'right') {
  const cx = side === 'right' ? x + 4 : x - 4;
  s.add(`<circle class="sch-w" cx="${cx}" cy="${y}" r="3.5"/>`);
  if (side === 'right') s.text(x + 14, y + 4, text, { cls: 'sch-net', anchor: 'start' });
  else s.text(x - 14, y + 4, text, { cls: 'sch-net', anchor: 'end' });
}

export function sy21602Application({ id, part = 'SY21602' }) {
  const s = new Sheet(800, 270, {
    top: 0,
    id,
    title: `${part} typical application`,
    desc:
      `Typical application of the ${part} H-bridge motor driver, redrawn from Figure 1 of its datasheet. The logic supply VCC, 2.5 to 16 volts, goes to pin 8 with a 0.1 microfarad capacitor to ground. ` +
      'The motor supply VM, 2.5 to 16 volts, goes to pin 1 with a 10 microfarad ceramic capacitor to the GND pin. The active-low SLEEP input and the IN1 and IN2 inputs come from the controller. ' +
      'A brushed DC motor, or one winding of a stepper motor, is connected between OUT1 and OUT2. The figure does not show the thermal pad.',
  });
  const ic = { x: 300, y: 60, w: 200, h: 180 };
  const lx = ic.x - 12, rx = ic.x + ic.w + 12;
  s.ic(ic.x, ic.y, ic.w, ic.h, {
    left: [{ name: 'VCC', y: 90 }, { name: '~{SLEEP}', y: 140 }, { name: 'IN1', y: 180 }, { name: 'IN2', y: 220 }],
    right: [{ name: 'VM', y: 90 }, { name: 'GND', y: 130 }, { name: 'OUT1', y: 180 }, { name: 'OUT2', y: 220 }],
  }, { title: part });
  // VCC with its bypass capacitor
  terminal(s, 110, 90, 'VCC', 'left');
  s.text(96, 112, '2.5–16 V', { cls: 'sch-val', anchor: 'end' });
  s.wire([110, 90], [lx, 90]).dot(210, 90);
  s.capacitor(210, 90, 210, 50).groundUp(210, 50).label(210, 70, '', '0.1 µF', 'left');
  // controller inputs
  for (const [y, name] of [[140, '~{SLEEP}'], [180, 'IN1'], [220, 'IN2']]) {
    s.wire([110, y], [lx, y]);
    terminal(s, 110, y, name, 'left');
  }
  // VM with its capacitor to the GND pin, which goes to ground
  s.wire([rx, 90], [680, 90]);
  terminal(s, 680, 90, 'VM');
  s.text(694, 112, '2.5–16 V', { cls: 'sch-val', anchor: 'start' });
  s.dot(560, 90).capacitor(560, 90, 560, 130).label(560, 110, '', '10 µF', 'right');
  s.wire([rx, 130], [560, 130]).dot(560, 130).wire([560, 130], [560, 150]).ground(560, 150);
  // motor (or one stepper winding) between OUT1 and OUT2
  s.wire([rx, 180], [650, 180]);
  s.add(`<circle class="sch-w" cx="650" cy="200" r="20"/>`);
  s.text(650, 204, 'M', { cls: 'sch-ref', anchor: 'middle' });
  s.wire([rx, 220], [650, 220]);
  s.text(680, 204, 'DC motor or one', { cls: 'sch-val', anchor: 'start' });
  s.text(680, 220, 'stepper winding', { cls: 'sch-val', anchor: 'start' });
  return s;
}
