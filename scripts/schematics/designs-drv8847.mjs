// Drawings for the TI DRV8847 / DRV8847S dual H-bridge motor driver (SLVSE65C).
//
// 1. drv8847Application: the two typical-application schematics of the datasheet, Figure 8-1 (stepper motor) and Figure 8-17 (two brushed DC motors), as one function with a
//    `motor` switch. Both draw the sense resistors at the datasheet's 330 mΩ, the 10 µF and 0.1 µF on VM, the nFAULT pull-up to VEXT and arrows into every logic pin.
//    The figures draw no ground symbol on the GND pin and no supply on VM; both are added here, and the description says so.
// 2. esp32s3I2cWiringDrv8847s: our own wiring for the Arduino section (DRV8847S, the I2C variant). The datasheet draws no host connection, so the pull-up values,
//    the nSLEEP and nFAULT connections and the grounded INx pins are our choices, described on the part page.
import { Sheet } from './lib.mjs';

// Filled arrowhead with its tip at (x, y), pointing left, right or down.
function head(s, x, y, dir) {
  const d = {
    right: `M${x} ${y} L${x - 9} ${y - 4} L${x - 9} ${y + 4} Z`,
    left: `M${x} ${y} L${x + 9} ${y - 4} L${x + 9} ${y + 4} Z`,
    down: `M${x} ${y} L${x - 4} ${y - 9} L${x + 4} ${y - 9} Z`,
  }[dir];
  return s.add(`<path class="sch-dot" d="${d}"/>`);
}

export function drv8847Application({ id, part = 'DRV8847', motor = 'stepper', fig = 'Figure 8-1' }) {
  const stepper = motor === 'stepper';
  const s = new Sheet(860, 560, {
    top: 40,
    id,
    title: stepper ? `${part} driving a stepper motor` : `${part} driving two brushed DC motors`,
    desc:
      `Typical application of the ${part} dual H-bridge driver, redrawn from ${fig} of the datasheet (SLVSE65C). ` +
      (stepper
        ? `A bipolar stepper motor is connected between OUT1 and OUT2 for one winding and between OUT4 and OUT3 for the other. `
        : `One brushed DC motor is connected between OUT1 and OUT2 and a second between OUT4 and OUT3. `) +
      `A 330 milliohm sense resistor goes from ISEN12 to ground and another from ISEN34 to ground. The nSLEEP, IN1 to IN4, MODE and TRQ pins are logic inputs from a controller. ` +
      `The nFAULT pin is open drain, with a pull-up resistor to the logic supply VEXT and a line to the controller. VM has a 10 microfarad and a 0.1 microfarad capacitor to ground, ` +
      `and goes to the motor supply, 2.7 to 18 volts. The figure draws no ground symbol on GND and no supply on VM; both are added here.`,
  });
  const ic = { x: 330, y: 70, w: 220, h: 410 };
  const lx = ic.x - 12, rx = ic.x + ic.w + 12;
  const L = { nSLEEP: 100, OUT1: 150, ISEN12: 200, OUT2: 250, OUT4: 300, ISEN34: 350, OUT3: 400, nFAULT: 450 };
  const R = { IN1: 100, IN2: 150, MODE: 200, GND: 250, VM: 300, TRQ: 350, IN4: 400, IN3: 450 };
  s.ic(ic.x, ic.y, ic.w, ic.h, {
    left: Object.entries(L).map(([name, y]) => ({ name, y })),
    right: Object.entries(R).map(([name, y]) => ({ name, y })),
  }, { title: part });

  // logic inputs: an arrow into the pin from the controller
  head(s, lx, L.nSLEEP, 'right');
  s.wire([250, L.nSLEEP], [lx - 9, L.nSLEEP]);
  for (const pin of ['IN1', 'IN2', 'MODE', 'TRQ', 'IN4', 'IN3']) {
    s.wire([rx + 60, R[pin]], [rx + 9, R[pin]]);
    head(s, rx, R[pin], 'left');
  }
  s.text(rx + 70, R.IN1 + 4, 'from the controller', { cls: 'sch-val', anchor: 'start' });

  // sense resistors, 330 mΩ each
  s.resistor(lx, L.ISEN12, 230, L.ISEN12).ground(230, L.ISEN12).label(274, L.ISEN12, 'RSENSE12', '330 mΩ', 'above');
  s.resistor(lx, L.ISEN34, 230, L.ISEN34).ground(230, L.ISEN34).label(274, L.ISEN34, 'RSENSE34', '330 mΩ', 'above');

  if (stepper) {
    // one circle with four terminals: OUT1 left, OUT2 top, OUT4 right, OUT3 bottom, as in the figure
    s.wire([lx, L.OUT1], [40, L.OUT1], [40, 278], [82, 278]);
    s.wire([lx, L.OUT2], [110, L.OUT2]);
    s.wire([lx, L.OUT4], [160, L.OUT4], [160, 278], [138, 278]);
    s.wire([lx, L.OUT3], [110, L.OUT3], [110, 306]);
    s.add(`<circle class="sch-w" cx="110" cy="278" r="28"/>`);
    s.text(110, 275, 'Stepper', { cls: 'sch-val', anchor: 'middle' });
    s.text(110, 288, 'motor', { cls: 'sch-val', anchor: 'middle' });
  } else {
    // two brushed DC motors, one between OUT1 and OUT2, one between OUT4 and OUT3
    for (const [cy, top, bot] of [[200, 'OUT1', 'OUT2'], [350, 'OUT4', 'OUT3']]) {
      s.wire([lx, L[top]], [110, L[top]], [110, cy - 24]);
      s.wire([lx, L[bot]], [110, L[bot]], [110, cy + 24]);
      s.add(`<circle class="sch-w" cx="110" cy="${cy}" r="24"/>`);
      s.text(110, cy + 4, 'BDC', { cls: 'sch-ref', anchor: 'middle' });
    }
  }

  // VM and GND with the two capacitors across them
  s.wire([rx, R.GND], [780, R.GND]).ground(780, R.GND);
  s.wire([rx, R.VM], [800, R.VM]).port(800, R.VM, 'VM', 'out');
  s.text(800, R.VM + 26, '2.7–18 V', { cls: 'sch-net', anchor: 'start' });
  s.dot(650, R.GND).dot(650, R.VM).capacitor(650, R.VM, 650, R.GND).label(650, 275, 'C1', '10 µF', 'left');
  s.dot(710, R.GND).dot(710, R.VM).capacitor(710, R.VM, 710, R.GND).label(710, 275, 'C2', '0.1 µF');

  // nFAULT: open drain, pull-up to VEXT, line to the controller
  s.wire([lx, L.nFAULT], [260, L.nFAULT]).dot(260, L.nFAULT);
  s.resistor(260, L.nFAULT, 170, L.nFAULT).label(215, L.nFAULT, 'RPU', '', 'above');
  s.wire([170, L.nFAULT], [130, L.nFAULT]).port(130, L.nFAULT, 'VEXT', 'in');
  s.text(84, L.nFAULT + 22, '(logic supply)', { cls: 'sch-val', anchor: 'start' });
  s.wire([260, L.nFAULT], [260, 515]);
  head(s, 260, 520, 'down');
  s.text(260, 540, 'To controller', { cls: 'sch-val', anchor: 'middle' });
  return s;
}

// Shared by the DRV8847S and the SY21621: both have the same pins in the same places (EN in place of nSLEEP on the SY21621), the same I2C pins and four INx pins.
export function esp32s3I2cWiringMotorDriver({ id, part = 'DRV8847S', enPin = 'nSLEEP', pullup = '10 kΩ', ground = 'ground' }) {
  const s = new Sheet(760, 510, {
    top: 20,
    id,
    title: `${part} wired to an ESP32-S3 over I2C`,
    desc:
      `Wiring for talking to a ${part} from an ESP32-S3 dev board. The board's 3V3 pin feeds only the three pull-ups. ` +
      `ESP32-S3 GPIO9 (SCL) goes to the SCL pin and GPIO8 (SDA) to the SDA pin, each with a ${pullup} pull-up to 3.3 V. ` +
      `GPIO4 goes straight to the ${enPin} pin, which the sketch drives high, and GPIO10 reads nFAULT, which has a ${pullup} pull-up to 3.3 V. ` +
      `The IN1 to IN4 pins are tied to ${ground}, because the sketch sets the outputs through the registers. The grounds of the board and the driver are joined. ` +
      `VM goes to the motor supply, and the outputs, sense resistors and capacitors are as in the application circuit.`,
  });
  const rail = 50;
  const mcu = { x: 10, y: 90, w: 120, h: 340 };
  const rows = { scl: 140, sda: 200, en: 260, fault: 320 };
  s.ic(mcu.x, mcu.y, mcu.w, mcu.h, {
    right: [
      { name: 'GPIO9 (SCL)', y: rows.scl }, { name: 'GPIO8 (SDA)', y: rows.sda },
      { name: 'GPIO4', y: rows.en }, { name: 'GPIO10', y: rows.fault }, { name: 'GND', y: 400 },
    ],
    top: [{ name: '3V3', x: 70 }],
  });
  s.text(70, 372, 'ESP32-S3', { cls: 'sch-ictitle', anchor: 'middle' }).text(70, 388, 'dev board, 3.3 V', { cls: 'sch-val', anchor: 'middle' });
  s.text(10, rail - 8, '3.3 V', { cls: 'sch-net', anchor: 'start' });

  const ic = { x: 450, y: 90, w: 150, h: 340 };
  s.ic(ic.x, ic.y, ic.w, ic.h, {
    left: [{ name: 'SCL', y: rows.scl }, { name: 'SDA', y: rows.sda }, { name: enPin, y: rows.en }, { name: 'nFAULT', y: rows.fault }],
    right: [{ name: 'VM', y: 130 }, { name: 'IN1', y: 230 }, { name: 'IN2', y: 260 }, { name: 'IN3', y: 290 }, { name: 'IN4', y: 320 }],
    bottom: [{ name: 'GND', x: 525 }],
  });
  s.text(525, 380, part, { cls: 'sch-ictitle', anchor: 'middle' });

  // each pulled-up row has a pull-up to the 3.3 V rail; a row hops over the pull-up columns that come from rows below it
  const cols = { scl: 190, sda: 250, fault: 370 };
  const refs = { scl: 'RPU1', sda: 'RPU2', fault: 'RPU3' };
  const order = ['scl', 'sda', 'en', 'fault'];
  s.wire([70, mcu.y - 12], [70, rail], [cols.fault, rail]);
  order.forEach((k, i) => {
    const y = rows[k];
    s.hwire(y, mcu.x + mcu.w + 12, ic.x - 12, order.slice(i + 1).filter((o) => cols[o]).map((o) => cols[o]));
    if (!cols[k]) return;
    const x = cols[k];
    s.dot(x, y).resistor(x, y, x, y - 60).wire([x, y - 60], [x, rail]).dot(x, rail).label(x, y - 30, refs[k], pullup, 'right');
  });
  s.text(200, rows.en - 8, 'low = reset', { cls: 'sch-val', anchor: 'start' });

  // IN1 to IN4 tied low
  s.wire([612, 230], [650, 230], [650, 360]).wire([612, 260], [650, 260]).wire([612, 290], [650, 290]).wire([612, 320], [650, 320]);
  s.dot(650, 260).dot(650, 290).dot(650, 320).ground(650, 360);
  s.text(662, 296, 'IN1 to IN4 low', { cls: 'sch-val', anchor: 'start' });

  // supply
  s.wire([612, 130], [680, 130]).port(680, 130, 'VM', 'out');
  s.text(610, 104, '2.7–18 V', { cls: 'sch-net', anchor: 'start' });

  // common ground
  s.wire([142, 400], [200, 400], [200, 470], [525, 470], [525, ic.y + ic.h + 12]);
  s.dot(525, 470).ground(525, 470);
  s.text(206, 463, 'join the grounds', { cls: 'sch-val', anchor: 'start' });

  s.text(10, 500, `OUT1 to OUT4, the sense pins, the motor and the VM capacitors are as in the application circuit.`, { cls: 'sch-val', anchor: 'start' });
  return s;
}
