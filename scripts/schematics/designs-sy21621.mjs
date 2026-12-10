// Drawing for the Silergy SY21621 dual H-bridge motor driver with I2C (DS_S21621 Rev 1.0).
//
// sy21621Application: Figure 1 "Typical Application Circuit" (page 1). The figure draws VM with one polarized capacitor, the logic pins as arrows (SDA both ways, nFAULT out),
// OUT1 to OUT4, a resistor from each ISEN pin to ground, and shows "two DC motors or one stepper motor" in the same drawing. No component values are given anywhere in the
// datasheet. Two DC motors are drawn here; a stepper uses the same four outputs. The figure labels the second sense pin "ISNE2" (a typo for ISEN2).
// The ESP32-S3 wiring is shared with the DRV8847S, see designs-drv8847.mjs.
import { Sheet } from './lib.mjs';

function head(s, x, y, dir) {
  const d = {
    right: `M${x} ${y} L${x - 9} ${y - 4} L${x - 9} ${y + 4} Z`,
    left: `M${x} ${y} L${x + 9} ${y - 4} L${x + 9} ${y + 4} Z`,
  }[dir];
  return s.add(`<path class="sch-dot" d="${d}"/>`);
}

export function sy21621Application({ id, part = 'SY21621' }) {
  const s = new Sheet(860, 520, {
    top: 40,
    id,
    title: `${part} typical application`,
    desc:
      `Typical application circuit of the ${part} dual H-bridge motor driver, redrawn from Figure 1 of the datasheet (DS_S21621 Rev 1.0). ` +
      `The motor supply VM, 2.7 to 18 volts, has a polarized capacitor to ground and goes to the VM pin; the GND pin goes to ground. ` +
      `A controller drives the SCL, IN1, IN2, IN3, IN4 and EN pins, and the SDA pin carries data both ways. The nFAULT pin is an open-drain output to the controller. ` +
      `One brushed DC motor is connected between OUT1 and OUT2 and a second between OUT3 and OUT4; the datasheet's figure also shows a stepper motor on the same outputs. ` +
      `A sense resistor goes from ISEN1 to ground and another from ISEN2 to ground. The datasheet gives no component values.`,
  });
  const ic = { x: 330, y: 70, w: 220, h: 410 };
  const lx = ic.x - 12, rx = ic.x + ic.w + 12;
  const L = { VM: 100, GND: 140, SCL: 200, SDA: 230, IN1: 270, IN2: 300, IN3: 330, IN4: 360, EN: 390, nFAULT: 420 };
  const R = { OUT1: 100, OUT2: 150, ISEN1: 200, OUT3: 250, OUT4: 300, ISEN2: 350 };
  s.ic(ic.x, ic.y, ic.w, ic.h, {
    left: Object.entries(L).map(([name, y]) => ({ name, y })),
    right: Object.entries(R).map(([name, y]) => ({ name, y })),
  }, { title: part });

  // supply and ground, with the one capacitor the figure draws
  s.wire([lx, L.VM], [110, L.VM]).port(110, L.VM, 'VM', 'in');
  s.text(8, L.VM + 24, '2.7–18 V', { cls: 'sch-net', anchor: 'start' });
  s.wire([lx, L.GND], [150, L.GND]).ground(150, L.GND);
  s.dot(250, L.VM).dot(250, L.GND).capacitor(250, L.VM, 250, L.GND, { polarized: true }).label(250, 120, 'CVM', '', 'left');

  // logic pins
  for (const pin of ['SCL', 'IN1', 'IN2', 'IN3', 'IN4', 'EN']) {
    s.wire([200, L[pin]], [lx - 9, L[pin]]);
    head(s, lx, L[pin], 'right');
  }
  s.wire([200, L.SDA], [lx - 9, L.SDA]);
  head(s, lx, L.SDA, 'right');
  head(s, 200, L.SDA, 'left');
  s.wire([lx, L.nFAULT], [209, L.nFAULT]);
  head(s, 200, L.nFAULT, 'left');
  s.text(190, L.SCL - 16, 'from the controller', { cls: 'sch-val', anchor: 'end' });

  // two DC motors on OUT1/OUT2 and OUT3/OUT4
  for (const [cy, top, bot] of [[125, 'OUT1', 'OUT2'], [275, 'OUT3', 'OUT4']]) {
    s.wire([rx, R[top]], [650, R[top]]);
    s.wire([rx, R[bot]], [650, R[bot]]);
    s.add(`<circle class="sch-w" cx="650" cy="${cy}" r="25"/>`);
    s.text(650, cy + 4, 'M', { cls: 'sch-ref', anchor: 'middle' });
  }
  s.text(700, 130, 'or one stepper motor', { cls: 'sch-val', anchor: 'start' });
  s.text(700, 143, 'on OUT1 to OUT4', { cls: 'sch-val', anchor: 'start' });

  // sense resistors, values not given
  s.resistor(rx, R.ISEN1, 640, R.ISEN1).ground(640, R.ISEN1).label(601, R.ISEN1, 'RSENSE1', '', 'above');
  s.resistor(rx, R.ISEN2, 640, R.ISEN2).ground(640, R.ISEN2).label(601, R.ISEN2, 'RSENSE2', '', 'above');
  return s;
}
