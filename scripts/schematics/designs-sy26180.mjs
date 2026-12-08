// Drawings for the Silergy SY26180 and SY26190 16 V, 20 A synchronous step-down regulators.
// SY26180: Figure 1, "Typical Application Circuit", on page 1 of DS_SY26180 Rev. 1.0. SY26190: "Application Schematic (VOUT = 1.2 V)" on page 17 of DS_SY26190 Rev. 1.0.
// The two circuits are the same apart from the SY26180's extra 100 µF input capacitor and the designators of the input capacitors and feedback resistors.
// Bars are the GND symbol and triangles the AGND symbol, as in the figures; GND and AGND are joined under the IC. The figures do not number the pins.
//
// Netlist as read from the figures:
//   VIN: port to IN; the input capacitors to GND.
//   VCC node: VCC pin, "External VCC supply (opt.)", CVCC (1 µF) to AGND, RPG (10 kΩ) to PG.
//   EN: ON/OFF input. ILMT: RILMT (5.6 kΩ) to AGND. MODE: RMODE (0 Ω) to AGND. SS: CSS (0.22 µF) to AGND.
//   BS to LX: CBS (0.1 µF). LX to L (0.22 µH) to VOUT = VSENSE+. Upper feedback resistor (100 kΩ) from VSENSE+ to FBS, RFF (1 kΩ) in series with CFF (220 pF) across it,
//   lower resistor (100 kΩ) from FBS to GNDS. GNDS to VSENSE−. COUT (47 µF ×5) and the load between VSENSE+ and VSENSE−; VSENSE− to GND.
import { Sheet, refMarkup } from './lib.mjs';

function buck20a({ id, part, figure, input, rTop, rBot }) {
  const s = new Sheet(960, 475, {
    id,
    title: `${part} application schematic`,
    desc:
      `Application circuit of the ${part} synchronous buck converter for a 1.2 V output at 600 kHz, redrawn from ${figure}. ` +
      `VIN feeds the IN pin, with ${input.map((c) => `${c.val} (${c.ref})`).join(', ')} to ground. PG has a 10 kΩ pull-up RPG to the VCC node; the VCC pin has a 1 µF capacitor CVCC and an optional external supply. ` +
      `EN is an on/off input. ILMT has a 5.6 kΩ resistor RILMT, MODE a 0 Ω resistor RMODE and SS a 0.22 µF capacitor CSS, each to analog ground. A 0.1 µF capacitor CBS connects BS to LX. ` +
      `LX drives a 0.22 µH inductor L to the output, which is also the positive remote-sense point VSENSE+. Five 47 µF capacitors (COUT) and the load sit between VSENSE+ and VSENSE−. ` +
      `${rTop} (100 kΩ) from VSENSE+ to FBS, with RFF (1 kΩ) and CFF (220 pF) in series across it, and ${rBot} (100 kΩ) from FBS to GNDS set the output. GNDS connects to VSENSE−. GND and AGND are joined.`,
  });
  const agnd = (x, y) => s.wire([x, y], [x, y + 8]).add(`<path class="sch-w" d="M${x - 10} ${y + 8} L${x + 10} ${y + 8} L${x} ${y + 20} Z"/>`);
  const ref = (x, y, name, val, anchor = 'start') => {
    s.text(x, y, refMarkup(name), { cls: 'sch-ref', anchor, raw: true });
    if (val) s.text(x, y + 13, val, { cls: 'sch-val', anchor });
  };

  const ic = { x: 340, y: 90, w: 180, h: 305 };
  const L = ic.x - 12, R = ic.x + ic.w + 12;
  const pin = { in: 120, pg: 190, vcc: 250, en: 305, ilmt: 355, lx: 120, fbs: 220, gnds: 280, mode: 335, ss: 370 };
  s.ic(ic.x, ic.y, ic.w, ic.h, {
    left: [{ name: 'IN', y: pin.in }, { name: 'PG', y: pin.pg }, { name: 'VCC', y: pin.vcc }, { name: 'EN', y: pin.en }, { name: 'ILMT', y: pin.ilmt }],
    right: [{ name: 'LX', y: pin.lx }, { name: 'FBS', y: pin.fbs }, { name: 'GNDS', y: pin.gnds }, { name: 'MODE', y: pin.mode }, { name: 'SS', y: pin.ss }],
    top: [{ name: 'BS', x: 380 }],
    bottom: [{ name: 'GND', x: 390 }, { name: 'AGND', x: 470 }],
  }, { title: part });
  // GND and AGND joined
  s.wire([390, ic.y + ic.h + 12], [390, 425], [470, 425], [470, ic.y + ic.h + 12]);
  s.dot(390, 425).dot(470, 425).ground(390, 425);
  agnd(470, 425);

  // input
  s.port(54, pin.in, 'VIN', 'in').wire([54, pin.in], [L, pin.in]);
  for (const c of input) {
    s.dot(c.x, pin.in).capacitor(c.x, pin.in, c.x, 180, { polarized: !!c.polarized }).ground(c.x, 180);
    ref(c.x + 12, 145, c.ref, c.val);
  }

  // VCC node: external supply, CVCC to AGND, RPG up to PG
  s.port(54, pin.vcc, 'VCC', 'in').text(8, pin.vcc + 24, 'external supply (opt.)', { cls: 'sch-net' });
  s.wire([54, pin.vcc], [L, pin.vcc]);
  s.dot(150, pin.vcc).capacitor(150, pin.vcc, 150, 315);
  agnd(150, 315);
  ref(164, 281, 'CVCC', '1 µF');
  s.wire([L, pin.pg], [295, pin.pg]).resistor(295, pin.pg, 295, pin.vcc).dot(295, pin.vcc);
  ref(280, 216, 'RPG', '10 kΩ', 'end');

  // EN and ILMT
  s.port(250, pin.en, 'EN', 'in').wire([250, pin.en], [L, pin.en]);
  s.wire([L, pin.ilmt], [300, pin.ilmt]).resistor(300, pin.ilmt, 300, 425);
  agnd(300, 425);
  ref(285, 390, 'RILMT', '5.6 kΩ', 'end');

  // bootstrap and inductor
  const lxX = 560;
  s.wire([380, ic.y - 12], [380, 48], [430, 48]).capacitor(430, 48, 500, 48).wire([500, 48], [lxX, 48], [lxX, pin.lx]);
  s.label(465, 48, 'CBS', '0.1 µF', 'above');
  s.wire([R, pin.lx], [575, pin.lx]).dot(lxX, pin.lx);
  s.inductor(575, pin.lx, 665, pin.lx).label(620, pin.lx, 'L', '0.22 µH', 'above');
  const xs = 780; // sense column
  s.wire([665, pin.lx], [880, pin.lx]).port(880, pin.lx, 'VOUT', 'out').text(926, pin.lx + 24, '1.2 V', { cls: 'sch-net', anchor: 'end' });

  // feedback: upper resistor, RFF + CFF across it, lower resistor to GNDS
  const xa = 572, xb = 718;
  s.wire([R, pin.fbs], [xa, pin.fbs]).dot(xa, pin.fbs);
  s.resistor(xa, pin.fbs, xb, pin.fbs);
  ref(645, pin.fbs + 20, rTop, '100 kΩ', 'middle');
  s.wire([xa, pin.fbs], [xa, 175]).resistor(xa, 175, 645, 175).capacitor(645, 175, xb, 175).wire([xb, 175], [xb, pin.fbs]);
  ref(608, 152, 'RFF', '1 kΩ', 'middle');
  ref(682, 148, 'CFF', '220 pF', 'middle');
  s.dot(xb, 175).wire([xb, 175], [xs, 175]);
  s.resistor(xa, pin.fbs, xa, pin.gnds).dot(xa, pin.gnds);
  ref(586, 252, rBot, '100 kΩ');

  // VSENSE+, COUT, load, VSENSE−
  s.dot(xs, pin.lx).wire([xs, pin.lx], [xs, 175]).dot(xs, 175);
  s.capacitor(xs, 175, xs, pin.gnds);
  ref(xs - 14, 240, 'COUT', '47 µF ×5', 'end');
  s.dot(xs, 195).wire([xs, 195], [880, 195], [880, 210]);
  s.add('<rect class="sch-w" x="850" y="210" width="60" height="40" rx="3"/>');
  s.text(880, 234, 'Load', { cls: 'sch-val', anchor: 'middle' });
  s.wire([880, 250], [880, 265], [xs, 265]).dot(xs, 265);
  s.wire([R, pin.gnds], [xs, pin.gnds]).dot(xs, pin.gnds).ground(xs, pin.gnds);
  s.text(xs + 8, 168, 'VSENSE+', { cls: 'sch-net' });
  s.text(xs - 18, pin.gnds + 18, 'VSENSE−', { cls: 'sch-net', anchor: 'end' });

  // MODE and SS
  s.wire([R, pin.mode], [660, pin.mode]).resistor(660, pin.mode, 660, 425);
  agnd(660, 425);
  ref(676, 380, 'RMODE', '0 Ω');
  s.wire([R, pin.ss], [570, pin.ss]).capacitor(570, pin.ss, 570, 425);
  agnd(570, 425);
  ref(586, 400, 'CSS', '0.22 µF');

  s.text(40, 465, 'Bars: GND. Triangles: AGND.', { cls: 'sch-val' });
  return s;
}

export function syncBuckSy26180({ id, part = 'SY26180' }) {
  return buck20a({
    id, part, figure: 'Figure 1 of the datasheet', rTop: 'R1', rBot: 'R2',
    input: [
      { x: 95, ref: 'CIN', val: '100 µF', polarized: true },
      { x: 170, ref: 'CIN', val: '22 µF ×2' },
      { x: 255, ref: 'CIN', val: '0.1 µF ×2' },
    ],
  });
}

export function syncBuckSy26190({ id, part = 'SY26190' }) {
  return buck20a({
    id, part, figure: 'the application schematic on page 17 of the datasheet', rTop: 'RH', rBot: 'RL',
    input: [
      { x: 130, ref: 'CIN1', val: '22 µF ×2' },
      { x: 235, ref: 'CIN2', val: '0.1 µF ×2' },
    ],
  });
}
