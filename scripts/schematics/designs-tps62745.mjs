// Drawings for the TI TPS62745 / TPS627451 ultra-low-IQ buck converter (SLVSC68A), from three figures of the datasheet that share one circuit:
//   'fixed-1v8'   Figure 5 (page 13), the typical application: all four VSEL pins grounded, VOUT = 1.8 V, VIN 3.3 to 10 V.
//   'fixed-3v3'   Figure 34 (page 21): all four VSEL pins tied to VOUT, VOUT = 3.3 V. The datasheet prints VIN = 3.9 V to 10 V on the figure.
//   'two-voltage' Figure 37 (page 23): VSEL1, VSEL3 and VSEL4 driven together, VSEL2 tied to VOUT, so VOUT = 2.0 V (control low) or 3.3 V (control high).
// In all three EN is tied to VIN, EN_VIN_SW to ground, and PG and VIN_SW are left open. The values are Table 3 and Table 8 of the datasheet:
// CIN 10 µF, L 4.7 µH, COUT 10 µF. The pins are grouped as in the figures, not in package order.
import { Sheet } from './lib.mjs';

const VARIANTS = {
  'fixed-1v8': {
    vin: '3.3–10 V',
    vout: '1.8 V',
    what: 'Figure 5: all four VSEL pins are grounded, which selects 1.8 V.',
  },
  'fixed-3v3': {
    vin: '3.9–10 V',
    vout: '3.3 V',
    what: 'Figure 34: all four VSEL pins are tied to VOUT, which selects 3.3 V.',
  },
  'two-voltage': {
    vin: '3.9–10 V',
    vout: '2.0 / 3.3 V',
    what: 'Figure 37: VSEL1, VSEL3 and VSEL4 are driven together and VSEL2 is tied to VOUT, so the output is 2.0 V with the control low and 3.3 V with it high.',
  },
};

export function tps62745Application({ id, part = 'TPS62745', variant = 'fixed-1v8' }) {
  const v = VARIANTS[variant];
  if (!v) throw new Error(`unknown variant ${variant}`);
  const s = new Sheet(720, 392, {
    id,
    title: `${part} reference circuit (${variant})`,
    desc:
      `Typical application of the ${part} buck converter, redrawn from the datasheet. ${v.what} ` +
      `VIN (${v.vin}) feeds the VIN pin with a 10 µF input capacitor CIN to ground, and EN is tied to VIN. ` +
      `SW drives a 4.7 µH inductor L to the ${v.vout} output, which has a 10 µF capacitor COUT to ground and goes back to the VOUT pin. ` +
      `EN_VIN_SW is tied to ground, GND is grounded, and PG and VIN_SW are left open.`,
  });
  const ic = { x: 250, y: 66, w: 150, h: 290 };
  const L = ic.x - 12; // left pin stubs end here
  const R = ic.x + ic.w + 12; // right pin stubs end here
  const pin = { VIN: 100, EN: 140, EN_VIN_SW: 180, VSEL1: 240, VSEL2: 270, VSEL3: 300, VSEL4: 330 };
  const rpin = { SW: 100, VOUT: 140, PG: 180, VIN_SW: 220, GND: 330 };
  s.ic(ic.x, ic.y, ic.w, ic.h, {
    left: Object.entries(pin).map(([name, y]) => ({ name, y })),
    right: Object.entries(rpin).map(([name, y]) => ({ name, y })),
  });
  // the title sits above the box, as in the datasheet's figures, because VIN_SW is on the middle row
  s.text(ic.x + ic.w / 2, ic.y - 10, part, { cls: 'sch-ictitle', anchor: 'middle' });

  // input: VIN port, CIN to ground, EN tied to VIN
  s.port(54, pin.VIN, 'VIN', 'in').text(10, pin.VIN + 26, v.vin, { cls: 'sch-net', anchor: 'start' });
  s.wire([54, pin.VIN], [L, pin.VIN]);
  s.dot(120, pin.VIN).capacitor(120, pin.VIN, 120, 160).ground(120, 160).label(120, 130, 'CIN', '10 µF', 'left');
  s.dot(218, pin.VIN).wire([218, pin.VIN], [218, pin.EN], [L, pin.EN]);

  // right side: SW, inductor, output node
  const nodeX = 500;
  const coutX = 570;
  s.inductor(R, rpin.SW, nodeX, rpin.SW).label(456, rpin.SW, 'L', '4.7 µH', 'above');
  s.wire([nodeX, rpin.SW], [640, rpin.SW]).dot(nodeX, rpin.SW);
  s.port(640, rpin.SW, 'VOUT', 'out').text(710, rpin.SW + 26, v.vout, { cls: 'sch-net', anchor: 'end' });
  s.dot(coutX, rpin.SW).capacitor(coutX, rpin.SW, coutX, 150).ground(coutX, 150).label(coutX, 130, 'COUT', '10 µF');
  // VOUT pin senses the output node
  s.wire([R, rpin.VOUT], [nodeX, rpin.VOUT]).wire([nodeX, rpin.SW], [nodeX, rpin.VOUT]);
  // GND, and the two pins the figures leave open
  s.wire([R, rpin.GND], [R + 20, rpin.GND]).ground(R + 20, rpin.GND);
  s.text(R + 20, rpin.PG + 4, 'open', { cls: 'sch-val' });
  s.text(R + 20, rpin.VIN_SW + 4, 'open', { cls: 'sch-val' });

  // EN_VIN_SW: tied to ground
  if (variant === 'fixed-1v8') {
    // one ground rail for EN_VIN_SW and the four VSEL pins
    const rail = 196;
    s.wire([L, pin.EN_VIN_SW], [rail, pin.EN_VIN_SW], [rail, 356]).ground(rail, 356);
    for (const y of [pin.VSEL1, pin.VSEL2, pin.VSEL3, pin.VSEL4]) s.wire([L, y], [rail, y]);
    for (const y of [pin.VSEL1, pin.VSEL2, pin.VSEL3, pin.VSEL4]) s.dot(rail, y);
    s.text(rail - 8, 288, 'VSEL = 0000', { cls: 'sch-val', anchor: 'end' });
  } else {
    s.wire([L, pin.EN_VIN_SW], [170, pin.EN_VIN_SW]).ground(170, pin.EN_VIN_SW);
  }

  if (variant === 'fixed-3v3') {
    // VSEL1 to VSEL4 on one rail that runs under the IC to the output node
    const rail = 196;
    const under = 372;
    s.wire([rail, pin.VSEL1], [rail, pin.VSEL4], [rail, under], [nodeX, under], [nodeX, rpin.VOUT]);
    for (const y of [pin.VSEL1, pin.VSEL2, pin.VSEL3, pin.VSEL4]) s.wire([L, y], [rail, y]);
    for (const y of [pin.VSEL2, pin.VSEL3, pin.VSEL4]) s.dot(rail, y);
    s.dot(nodeX, rpin.VOUT);
    s.text(rail - 8, 288, 'VSEL = 1111', { cls: 'sch-val', anchor: 'end' });
  }

  if (variant === 'two-voltage') {
    const rail = 196;
    const under = 372;
    // control signal into VSEL1, with VSEL3 and VSEL4 on the same rail
    s.port(110, pin.VSEL1, 'VSEL', 'in').wire([110, pin.VSEL1], [L, pin.VSEL1]);
    s.text(64, pin.VSEL1 - 14, '0: VOUT = 2.0 V', { cls: 'sch-val', anchor: 'start' });
    s.text(64, pin.VSEL1 - 2 + 38, '1: VOUT = 3.3 V', { cls: 'sch-val', anchor: 'start' });
    s.wire([rail, pin.VSEL1], [rail, pin.VSEL4]);
    s.dot(rail, pin.VSEL1).dot(rail, pin.VSEL3);
    s.wire([L, pin.VSEL3], [rail, pin.VSEL3]).wire([L, pin.VSEL4], [rail, pin.VSEL4]);
    // VSEL2 crosses the rail (a hop) and runs round under the IC to the output node
    s.hwire(pin.VSEL2, L, 170, [rail]);
    s.wire([170, pin.VSEL2], [170, under], [nodeX, under], [nodeX, rpin.VOUT]).dot(nodeX, rpin.VOUT);
  }
  return s;
}
