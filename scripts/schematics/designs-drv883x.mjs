// DRV8837 / DRV8838, Figure 8-1 ("Schematic of DRV883x Application", SLVSBA4F): VM and VCC each have a 0.1 µF capacitor to ground, the motor sits between OUT1 and OUT2,
// GND and the thermal pad go to ground, and nSLEEP, IN1/PH and IN2/EN come from the controller. The figure gives no supply values; the ranges below are from the features list.
import { Sheet } from './lib.mjs';

function terminal(s, x, y, text, side = 'right') {
  const cx = side === 'right' ? x + 4 : x - 4;
  s.add(`<circle class="sch-w" cx="${cx}" cy="${y}" r="3.5"/>`);
  if (side === 'right') s.text(x + 14, y + 4, text, { cls: 'sch-net', anchor: 'start' });
  else s.text(x - 14, y + 4, text, { cls: 'sch-net', anchor: 'end' });
}

export function drv883xApplication({ id }) {
  const s = new Sheet(800, 340, {
    top: 30,
    id,
    title: 'DRV8837 and DRV8838 typical application',
    desc:
      'Typical application of the DRV8837 and DRV8838 H-bridge motor drivers, redrawn from Figure 8-1 of the DRV883x datasheet. The motor supply VM, 0 to 11 volts, goes to pin 1 with a 0.1 microfarad capacitor to ground. ' +
      'The logic supply VCC, 1.8 to 7 volts, goes to pin 8 with a 0.1 microfarad capacitor to ground. A brushed DC motor is connected between OUT1 and OUT2. ' +
      'The GND pin and the thermal pad go to ground. The nSLEEP, IN1 or PH, and IN2 or EN pins are driven by the controller.',
  });
  const ic = { x: 300, y: 70, w: 200, h: 180 };
  const lx = ic.x - 12, rx = ic.x + ic.w + 12;
  s.ic(ic.x, ic.y, ic.w, ic.h, {
    left: [{ name: 'VM', y: 100 }, { name: 'OUT1', y: 140 }, { name: 'OUT2', y: 180 }, { name: 'GND', y: 220 }],
    right: [{ name: 'VCC', y: 100 }, { name: 'nSLEEP', y: 140 }, { name: 'IN1/PH', y: 180 }, { name: 'IN2/EN', y: 220 }],
    bottom: [{ name: 'PAD', x: 400 }],
  }, { title: 'DRV8837 / DRV8838' });
  // VM with its bypass capacitor
  terminal(s, 110, 100, 'VM', 'left');
  s.text(96, 122, '0–11 V', { cls: 'sch-val', anchor: 'end' });
  s.wire([110, 100], [lx, 100]).dot(210, 100);
  s.capacitor(210, 100, 210, 60).groundUp(210, 60).label(210, 80, '', '0.1 µF', 'left');
  // motor between OUT1 and OUT2
  s.wire([lx, 140], [150, 140]);
  s.add(`<circle class="sch-w" cx="150" cy="160" r="20"/>`);
  s.text(150, 164, 'M', { cls: 'sch-ref', anchor: 'middle' });
  s.wire([150, 180], [lx, 180]);
  // GND and the thermal pad
  s.wire([lx, 220], [230, 220]).ground(230, 220);
  s.wire([400, ic.y + ic.h + 12], [400, 300]).ground(400, 300);
  // VCC with its bypass capacitor, and the three controller inputs
  s.wire([rx, 100], [680, 100]);
  terminal(s, 680, 100, 'VCC');
  s.text(694, 122, '1.8–7 V', { cls: 'sch-val', anchor: 'start' });
  s.dot(600, 100).capacitor(600, 100, 600, 60).groundUp(600, 60).label(600, 80, '', '0.1 µF', 'right');
  for (const [y, name] of [[140, 'nSLEEP'], [180, 'IN1 or PH'], [220, 'IN2 or EN']]) {
    s.wire([rx, y], [680, y]);
    terminal(s, 680, y, name);
  }
  return s;
}
