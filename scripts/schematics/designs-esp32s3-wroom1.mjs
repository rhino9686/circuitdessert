// The ESP32-S3-WROOM-1 / WROOM-1U datasheet's typical application circuit (v1.8, Figure 9-1 "Peripheral Schematics", PDF page 41), redrawn with the datasheet's
// reference designators and values. The figure is shared by both modules and every memory option, so one drawing serves every ESP32-S3-WROOM-1 and WROOM-1U part page;
// `part` only changes the module's label. Parts the figure greys out and marks NC are labelled "NC" here, and its "TBD" values are kept.
// The figure also runs every other GPIO to a net label; those labels are left out here and the note under the module says so.
import { Sheet } from './lib.mjs';

/** Supply symbol: a short stub up from (x, y) with a bar and the rail name. */
function rail(s, x, y, name = 'VDD33') {
  s.wire([x, y], [x, y - 10]).wire([x - 8, y - 10], [x + 8, y - 10]);
  s.text(x, y - 15, name, { cls: 'sch-net', anchor: 'middle' });
}

/** Push button between (x, y1) and (x, y2), vertical, y2 below y1. */
function button(s, x, y1, y2) {
  const m = (y1 + y2) / 2;
  const a = m - 9, b = m + 9;
  s.wire([x, y1], [x, a - 3]).wire([x, b + 3], [x, y2]);
  s.add(`<circle class="sch-w" cx="${x}" cy="${a}" r="3"/>`).add(`<circle class="sch-w" cx="${x}" cy="${b}" r="3"/>`);
  s.wire([x + 10, a - 6], [x + 10, b + 6]);
  s.wire([x + 10, m], [x + 18, m]);
}

/** Quartz crystal, vertical, between (x, y1) and (x, y2). */
function crystal(s, x, y1, y2) {
  const m = (y1 + y2) / 2;
  s.wire([x, y1], [x, m - 13]).wire([x - 12, m - 13], [x + 12, m - 13]);
  s.add(`<rect class="sch-ic" x="${x - 7}" y="${m - 7}" width="14" height="14" rx="1"/>`);
  s.wire([x - 12, m + 13], [x + 12, m + 13]).wire([x, m + 13], [x, y2]);
}

/** A header drawn as a box with numbered pins on its left side (or its right side with `right`), 40 units apart. */
function header(s, x, y, rows, ref, what, { right = false } = {}) {
  const h = (rows.length - 1) * 40 + 40;
  const pins = rows.map((r, i) => ({ name: String(i + 1), y: y + 20 + i * 40 }));
  s.ic(x, y, 56, h, right ? { right: pins } : { left: pins });
  s.text(x + 28, y - 8, ref, { cls: 'sch-ref', anchor: 'middle' });
  s.text(x + 28, y + h + 16, what, { cls: 'sch-val', anchor: 'middle' });
  return rows.map((_, i) => y + 20 + i * 40);
}

export function wroom1Peripherals({ id, part }) {
  const s = new Sheet(1100, 820, {
    id,
    top: 40,
    minWidth: 900,
    title: `${part} typical application circuit (datasheet Figure 9-1)`,
    desc:
      `The ${part} module U1. Its 3V3 pin (2) is on the VDD33 rail with a 22 µF capacitor C1 and a 0.1 µF capacitor C3 to ground; GND pins 1 and 40 and the exposed pad (pin 41) go to ground. ` +
      'EN (pin 3) has a pull-up R1 to VDD33 and a capacitor C2 to ground, both TBD in the figure (the datasheet suggests 10 kΩ and 1 µF), and a 0 Ω resistor R7 to a reset button SW1 to ground, with a 0.1 µF capacitor C8 across the button. ' +
      'IO15 (pin 8) and IO16 (pin 9) reach an optional 32.768 kHz crystal X1 through 0 Ω resistors R3 and R5, with 12 pF capacitors C4 and C7 to ground and a resistor R2 across the crystal; all of these are marked NC (not fitted). ' +
      'IO19 (pin 13, USB D−) and IO20 (pin 14, USB D+) go through 0 Ω resistors R6 and R4 to the USB OTG header JP3 (pin 1 D−, pin 2 D+), with capacitors C6 and C5 (TBD, not fitted) to ground. ' +
      'The UART header JP1 has pin 1 on VDD33, pin 2 on TXD0 (module pin 37), pin 3 on RXD0 (pin 36) and pin 4 on ground. ' +
      'The JTAG header JP2 has pin 1 TMS on IO42 (pin 35), pin 2 TDI on IO41 (pin 34), pin 3 TDO on IO40 (pin 33) and pin 4 TCK on IO39 (pin 32). ' +
      'The boot-option header JP4 has pin 1 on IO0 (pin 27) and pin 2 on ground.',
  });

  // ---- U1
  const ux = 470, uy = 80, uw = 220, uh = 580;
  const L = { v33: 110, en: 170, io15: 340, io16: 420, io19: 520, io20: 560 };
  const R = { txd: 130, rxd: 170, io42: 320, io41: 360, io40: 400, io39: 440, io0: 540 };
  s.ic(ux, uy, uw, uh, {
    left: [
      { name: '3V3  2', y: L.v33 }, { name: 'EN  3', y: L.en }, { name: 'IO15  8', y: L.io15 }, { name: 'IO16  9', y: L.io16 },
      { name: 'IO19  13', y: L.io19 }, { name: 'IO20  14', y: L.io20 },
    ],
    right: [
      { name: '37  TXD0', y: R.txd }, { name: '36  RXD0', y: R.rxd }, { name: '35  IO42', y: R.io42 }, { name: '34  IO41', y: R.io41 },
      { name: '33  IO40', y: R.io40 }, { name: '32  IO39', y: R.io39 }, { name: '27  IO0', y: R.io0 },
    ],
    bottom: [{ name: '1 GND', x: 520 }, { name: '40 GND', x: 580 }, { name: '41 EPAD', x: 640 }],
  });
  s.text(ux + uw / 2, uy + 160, 'U1', { cls: 'sch-ictitle', anchor: 'middle' });
  s.text(ux + uw / 2, uy + 178, part, { cls: 'sch-val', anchor: 'middle' });
  s.wire([520, uy + uh + 12], [640, uy + uh + 12]).dot(580, uy + uh + 12);
  s.ground(580, uy + uh + 12);
  s.text(ux + uw / 2, 740, 'Other GPIOs: to net labels in the figure, not drawn here', { cls: 'sch-val', anchor: 'middle' });
  const lp = ux - 12, rp = ux + uw + 12;

  // ---- VDD33: C1, C3 and R1
  s.wire([120, L.v33], [lp, L.v33]);
  rail(s, 120, L.v33);
  for (const [x, ref, val] of [[160, 'C1', '22 µF'], [215, 'C3', '0.1 µF']]) {
    s.dot(x, L.v33).capacitor(x, L.v33, x, L.v33 + 50).ground(x, L.v33 + 50);
    s.text(x + 16, L.v33 + 26, ref, { cls: 'sch-ref' }).text(x + 16, L.v33 + 39, val, { cls: 'sch-val' });
  }
  // R1 from VDD33 down to EN; C2 from EN to ground
  s.dot(330, L.v33).resistor(330, L.v33, 330, L.en).dot(330, L.en);
  s.text(344, L.v33 + 26, 'R1', { cls: 'sch-ref' }).text(344, L.v33 + 39, 'TBD', { cls: 'sch-val' });
  s.wire([260, L.en], [lp, L.en]);
  s.dot(400, L.en).capacitor(400, L.en, 400, L.en + 50).ground(400, L.en + 50);
  s.text(414, L.en + 26, 'C2', { cls: 'sch-ref' }).text(414, L.en + 39, 'TBD', { cls: 'sch-val' });
  s.text(lp - 6, L.en - 6, 'EN', { cls: 'sch-net', anchor: 'end' });

  // ---- reset: EN, R7 0 Ω, SW1 to ground, C8 across SW1
  s.resistor(260, L.en, 260, 230).dot(260, 230);
  s.text(244, 196, 'R7', { cls: 'sch-ref', anchor: 'end' }).text(244, 209, '0 Ω', { cls: 'sch-val', anchor: 'end' });
  button(s, 260, 230, 290);
  s.ground(260, 290);
  s.text(300, 256, 'SW1', { cls: 'sch-ref' });
  s.wire([260, 230], [200, 230]).capacitor(200, 230, 200, 280).ground(200, 280);
  s.text(184, 256, 'C8', { cls: 'sch-ref', anchor: 'end' }).text(184, 269, '0.1 µF', { cls: 'sch-val', anchor: 'end' });

  // ---- optional 32.768 kHz crystal on IO15 / IO16, all NC
  for (const [y, ref] of [[L.io15, 'R3'], [L.io16, 'R5']]) {
    s.wire([lp, y], [420, y]).resistor(420, y, 350, y).wire([350, y], [300, y]);
    s.text(385, y - 12, `${ref}  0 Ω, NC`, { cls: 'sch-val', anchor: 'middle' });
  }
  s.dot(300, L.io15).dot(300, L.io16);
  crystal(s, 300, L.io15, L.io16);
  s.text(316, 376, 'X1', { cls: 'sch-ref' }).text(316, 389, '32.768 kHz, NC', { cls: 'sch-val' });
  s.wire([300, L.io15], [250, L.io15]).wire([300, L.io16], [250, L.io16]).dot(250, L.io15).dot(250, L.io16);
  s.resistor(250, L.io15, 250, L.io16);
  s.text(236, 384, 'R2  NC', { cls: 'sch-val', anchor: 'end' });
  for (const [y, ref] of [[L.io15, 'C4'], [L.io16, 'C7']]) {
    s.capacitor(250, y, 180, y).wire([180, y], [160, y]).ground(160, y);
    s.text(200, y - 16, `${ref}  12 pF, NC`, { cls: 'sch-val', anchor: 'middle' });
  }

  // ---- USB: IO19 / IO20 through R6 / R4 to JP3; C6 / C5 not fitted
  header(s, 40, L.io19 - 20, ['D−', 'D+'], 'JP3', 'USB OTG', { right: true });
  s.wire([lp, L.io19], [420, L.io19]).resistor(420, L.io19, 350, L.io19).wire([350, L.io19], [108, L.io19]);
  s.wire([lp, L.io20], [420, L.io20]).resistor(420, L.io20, 350, L.io20);
  s.hwire(L.io20, 350, 108, [220]);
  s.text(385, L.io19 - 12, 'R6  0 Ω', { cls: 'sch-val', anchor: 'middle' });
  s.text(385, L.io20 + 22, 'R4  0 Ω', { cls: 'sch-val', anchor: 'middle' });
  s.text(176, L.io19 - 6, 'USB_D−', { cls: 'sch-net', anchor: 'middle' }).text(176, L.io20 - 6, 'USB_D+', { cls: 'sch-net', anchor: 'middle' });
  s.dot(220, L.io19).wire([220, L.io19], [220, 600]).capacitor(220, 600, 220, 650).ground(220, 650);
  s.dot(280, L.io20).wire([280, L.io20], [280, 600]).capacitor(280, 600, 280, 650).ground(280, 650);
  s.text(206, 629, 'C6', { cls: 'sch-ref', anchor: 'end' }).text(206, 642, 'TBD, NC', { cls: 'sch-val', anchor: 'end' });
  s.text(294, 629, 'C5', { cls: 'sch-ref' }).text(294, 642, 'TBD, NC', { cls: 'sch-val' });

  // ---- right side: JP1 UART, JP2 JTAG, JP4 boot option
  const hx = 940;
  const j1 = header(s, hx, R.txd - 60, ['VDD33', 'TXD0', 'RXD0', 'GND'], 'JP1', 'UART');
  s.wire([hx - 12, j1[0]], [880, j1[0]]); rail(s, 880, j1[0]);
  s.wire([rp, R.txd], [hx - 12, j1[1]]);
  s.wire([rp, R.rxd], [hx - 12, j1[2]]);
  s.wire([hx - 12, j1[3]], [880, j1[3]]).ground(880, j1[3]);
  s.text(rp + 8, R.txd - 6, 'TXD0', { cls: 'sch-net' }).text(rp + 8, R.rxd - 6, 'RXD0', { cls: 'sch-net' });

  const j2 = header(s, hx, R.io42 - 20, ['TMS', 'TDI', 'TDO', 'TCK'], 'JP2', 'JTAG');
  for (const [i, y, name] of [[0, R.io42, 'TMS'], [1, R.io41, 'TDI'], [2, R.io40, 'TDO'], [3, R.io39, 'TCK']]) {
    s.wire([rp, y], [hx - 12, j2[i]]);
    s.text(rp + 8, y - 6, name, { cls: 'sch-net' });
  }

  const j4 = header(s, hx, R.io0 - 20, ['IO0', 'GND'], 'JP4', 'Boot option');
  s.wire([rp, R.io0], [hx - 12, j4[0]]);
  s.wire([hx - 12, j4[1]], [880, j4[1]]).ground(880, j4[1]);
  s.text(rp + 8, R.io0 - 6, 'IO0', { cls: 'sch-net' });

  // ---- notes
  s.text(40, 720, 'NC: not fitted in the datasheet figure. TBD: no value given;', { cls: 'sch-val' });
  s.text(40, 736, 'for R1 and C2 the datasheet suggests 10 kΩ and 1 µF.', { cls: 'sch-val' });
  s.text(40, 752, 'X1: ESR 70 kΩ maximum.', { cls: 'sch-val' });
  return s;
}
