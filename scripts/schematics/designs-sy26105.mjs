// Drawing for the Silergy SY26105 16 V, 6 A synchronous step-down regulator: Figure 1, "Application Circuit", on page 2 of the datasheet (DS_SY26105 Rev1.0),
// with its values (1.8 V out, 0.68 µH, 1100 kHz). The figure draws the input and output capacitors as one symbol each with a count ("22µF×2"); they are drawn the
// same way here. EN is an ON/OFF input through a switch, as in the figure; VCC is an optional external supply (the internal LDO supplies it when the node is left
// open) and the PG pull-up RPG goes to that node. GND and AGND are tied together at the ground symbol, as in the figure. The figure does not number the pins.
//
// Netlist as read from the figure:
//   VIN: port VIN (2.85 V to 16 V) to IN; CIN (22 µF ×2) to ground.
//   VCC node: VCC pin, port "External VCC supply (opt.)", CVCC (1 µF) to ground, RPG (100 kΩ) to PG.
//   EN: switch ON/OFF (the figure shows no resistors). ILMT: RILMT (5.6 kΩ) to ground. MODE: RMODE (0 Ω) to ground. SS: CSS (22 nF) to ground.
//   BS to LX: CBS (0.1 µF). LX to L (0.68 µH) to VOUT (1.8 V). RH (100 kΩ) from VOUT to FB, CFF (220 pF) across RH, RL (50 kΩ) from FB to ground. COUT (22 µF ×2) to ground.
//   GND and AGND: both to ground.
import { Sheet } from './lib.mjs';

export function syncBuckSy26105({ id, part = 'SY26105' }) {
  const GY = 350; // ground row
  const s = new Sheet(940, 385, {
    id,
    title: `${part} application schematic`,
    desc:
      `Application circuit of the ${part} synchronous buck converter for a 1.8 V output at 1100 kHz, redrawn from the datasheet's Figure 1. ` +
      `VIN (2.85–16 V) feeds the IN pin, with two 22 µF ceramics (CIN) to ground. PG has a 100 kΩ pull-up RPG to the VCC node; the VCC pin has a 1 µF capacitor CVCC to ground and an optional external supply. ` +
      `EN is an ON/OFF input through a switch. ILMT has a 5.6 kΩ resistor RILMT to ground. A 100 nF capacitor CBS connects BS to the LX node. ` +
      `MODE has a 0 Ω resistor RMODE to ground and SS a 22 nF capacitor CSS to ground. LX drives a 0.68 µH inductor L to the 1.8 V output, which has two 22 µF capacitors (COUT). ` +
      `RH (100 kΩ) from the output and RL (50 kΩ) to ground form the feedback divider to FB, with a 220 pF capacitor CFF across RH. GND and AGND are both grounded.`,
  });
  const ic = { x: 330, y: 70, w: 170, h: 250 };
  const L = ic.x - 12; // left pin stubs end here (318)
  const R = ic.x + ic.w + 12; // right pin stubs end here (512)
  const pin = { in: 100, pg: 145, vcc: 195, en: 245, ilmt: 290, lx: 100, fb: 160, mode: 220, ss: 270 };
  s.ic(ic.x, ic.y, ic.w, ic.h, {
    left: [{ name: 'IN', y: pin.in }, { name: 'PG', y: pin.pg }, { name: 'VCC', y: pin.vcc }, { name: 'EN', y: pin.en }, { name: 'ILMT', y: pin.ilmt }],
    right: [{ name: 'LX', y: pin.lx }, { name: 'FB', y: pin.fb }, { name: 'MODE', y: pin.mode }, { name: 'SS', y: pin.ss }],
    top: [{ name: 'BS', x: 365 }],
    bottom: [{ name: 'GND', x: 390 }, { name: 'AGND', x: 440 }],
  }, { title: part });

  // GND and AGND joined, to ground
  s.wire([390, ic.y + ic.h + 12], [390, GY], [440, GY], [440, ic.y + ic.h + 12]).ground(415, GY);

  // input: VIN rail with CIN
  s.port(54, pin.in, 'VIN', 'in').text(10, pin.in + 26, '2.85–16 V', { cls: 'sch-net', anchor: 'start' });
  s.wire([54, pin.in], [L, pin.in]);
  s.dot(170, pin.in).capacitor(170, pin.in, 170, GY).ground(170, GY).label(170, 275, 'CIN', '22 µF ×2', 'left');

  // VCC node: optional external supply, CVCC, and the pull-up for PG
  s.port(54, pin.vcc, 'VCC', 'in').text(10, pin.vcc + 26, 'external supply (opt.)', { cls: 'sch-net', anchor: 'start' });
  s.hwire(pin.vcc, 54, L, [170]);
  s.dot(235, pin.vcc).capacitor(235, pin.vcc, 235, GY).ground(235, GY).label(235, 275, 'CVCC', '1 µF');
  s.wire([L, pin.pg], [272, pin.pg]).resistor(272, pin.pg, 272, pin.vcc).dot(272, pin.vcc).label(272, 170, 'RPG', '100 kΩ', 'left');

  // EN: an ON/OFF input through a switch (drawn as in the figure)
  s.wire([L, pin.en], [310, pin.en]);
  s.add(`<circle class="sch-w" cx="307.5" cy="${pin.en}" r="2.5"/>`).add(`<circle class="sch-w" cx="282" cy="${pin.en}" r="2.5"/>`);
  s.wire([305.5, pin.en - 2], [286, pin.en - 22]);
  s.text(295, pin.en - 28, 'ON/OFF', { cls: 'sch-val', anchor: 'middle' });

  // ILMT: RILMT to ground
  s.wire([L, pin.ilmt], [290, pin.ilmt]).resistor(290, pin.ilmt, 290, GY).ground(290, GY).label(290, 340, 'RILMT', '5.6 kΩ');

  // bootstrap: CBS from BS over to the LX node
  const lxX = 545;
  s.wire([365, ic.y - 12], [365, 40]).capacitor(365, 40, 435, 40).wire([435, 40], [lxX, 40], [lxX, pin.lx]);
  s.label(400, 40, 'CBS', '0.1 µF', 'above');

  // LX node to the inductor and the output
  s.wire([R, pin.lx], [lxX, pin.lx]).dot(lxX, pin.lx);
  s.inductor(lxX, pin.lx, 655, pin.lx).label(600, pin.lx, 'L', '0.68 µH', 'above');
  const outEnd = 880;
  s.wire([655, pin.lx], [outEnd, pin.lx]);
  s.port(outEnd, pin.lx, 'VOUT', 'out').text(outEnd + 46, pin.lx + 26, '1.8 V', { cls: 'sch-net', anchor: 'end' });

  // feedback divider with the feedforward capacitor
  const xh = 690, xff = 750, xo = 820;
  s.dot(xh, pin.lx).resistor(xh, pin.lx, xh, pin.fb).label(xh, 135, 'RH', '100 kΩ', 'left');
  s.wire([R, pin.fb], [xff, pin.fb]).dot(xh, pin.fb);
  s.resistor(xh, pin.fb, xh, GY).ground(xh, GY).label(xh, 275, 'RL', '50 kΩ');
  s.dot(xff, pin.lx).capacitor(xff, pin.lx, xff, pin.fb).dot(xff, pin.fb).label(xff, 135, 'CFF', '220 pF');

  // output capacitors (two, drawn as one symbol as in the figure)
  s.dot(xo, pin.lx).capacitor(xo, pin.lx, xo, GY).ground(xo, GY).label(xo, 275, 'COUT', '22 µF ×2');

  // MODE: RMODE (0 Ω) to ground; SS: CSS to ground
  const xm = 625, xs = 560;
  s.wire([R, pin.mode], [xm, pin.mode]).resistor(xm, pin.mode, xm, GY).ground(xm, GY).label(xm, 300, 'RMODE', '0 Ω');
  s.wire([R, pin.ss], [xs, pin.ss]).capacitor(xs, pin.ss, xs, GY).ground(xs, GY).label(xs, 310, 'CSS', '22 nF');
  return s;
}
