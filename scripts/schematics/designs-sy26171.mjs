// Drawing for the Silergy SY26171 (SQ29071) 16 V, 20 A synchronous step-down regulator: "Application Schematic (VOUT = 1.2 V)", Figure 14 on page 22 of DS_SY26170/SY26171 Rev. 1.0.
// The same layout as the SY26180 and SY26190 drawings (designs-sy26180.mjs); differences: pin 5 is TRK/REF with CSS1 (0.1 µF) to GNDS and CSS2 (0.1 µF) to AGND, and the divider is R1 10 kΩ over R2 10 kΩ (SY26171; 30 kΩ on the SY26170).
// Netlist as read from the figure:
//   VIN: port to IN; CIN 22 µF ×2 and 0.1 µF ×2 to GND. VCC node: VCC pin, "External VCC supply (opt.)", CVCC (1 µF) to AGND, RPG (10 kΩ) to PG.
//   EN: ON/OFF input. ILMT: RILMT (5.6 kΩ) to AGND. MODE: RMODE (0 Ω) to AGND. BS to LX: CBS (0.1 µF). LX to L (0.22 µH) to VOUT = VSENSE+.
//   R1 (10 kΩ) from VSENSE+ to FBS with RFF (1 kΩ) in series with CFF (220 pF) across it; R2 (10 kΩ) from FBS to GNDS; GNDS to VSENSE-. COUT (47 µF ×5) and the load between VSENSE+ and VSENSE-; VSENSE- to GND.
// Bars are the GND symbol and triangles the AGND symbol, as in the figure.
import { Sheet, refMarkup } from './lib.mjs';

export function syncBuckSy26171({ id, part = 'SY26171' }) {
  const figure = 'the application schematic (Figure 14) on page 22 of the datasheet', rTop = 'R1', rBot = 'R2';
  const input = [{ x: 130, ref: 'CIN', val: '22 µF ×2' }, { x: 235, ref: 'CIN', val: '0.1 µF ×2' }];
  const s = new Sheet(960, 475, {
    id,
    title: `${part} application schematic`,
    desc:
      `Application circuit of the ${part} synchronous buck converter for a 1.2 V output at 600 kHz, redrawn from ${figure}. ` +
      `VIN feeds the IN pin, with ${input.map((c) => `${c.val} (${c.ref})`).join(', ')} to ground. PG has a 10 kΩ pull-up RPG to the VCC node; the VCC pin has a 1 µF capacitor CVCC and an optional external supply. ` +
      `EN is an on/off input. ILMT has a 5.6 kΩ resistor RILMT and MODE a 0 Ω resistor RMODE, each to analog ground. TRK/REF has CSS1 (0.1 µF) to GNDS and CSS2 (0.1 µF) to analog ground. A 0.1 µF capacitor CBS connects BS to LX. ` +
      `LX drives a 0.22 µH inductor L to the output, which is also the positive remote-sense point VSENSE+. Five 47 µF capacitors (COUT) and the load sit between VSENSE+ and VSENSE−. ` +
      `${rTop} (10 kΩ) from VSENSE+ to FBS, with RFF (1 kΩ) and CFF (220 pF) in series across it, and ${rBot} (10 kΩ) from FBS to GNDS set the output. GNDS connects to VSENSE−. GND and AGND are joined.`,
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
    right: [{ name: 'LX', y: pin.lx }, { name: 'FBS', y: pin.fbs }, { name: 'GNDS', y: pin.gnds }, { name: 'MODE', y: pin.mode }, { name: 'TRK/REF', y: pin.ss }],
    top: [{ name: 'BS', x: 380 }],
    bottom: [{ name: 'GND', x: 375 }, { name: 'AGND', x: 440 }],
  }, { title: part });
  // GND and AGND joined
  s.wire([375, ic.y + ic.h + 12], [375, 425], [440, 425], [440, ic.y + ic.h + 12]);
  s.dot(375, 425).dot(440, 425).ground(375, 425);
  agnd(440, 425);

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
  ref(645, pin.fbs + 20, rTop, '10 kΩ', 'middle');
  s.wire([xa, pin.fbs], [xa, 175]).resistor(xa, 175, 645, 175).capacitor(645, 175, xb, 175).wire([xb, 175], [xb, pin.fbs]);
  ref(608, 152, 'RFF', '1 kΩ', 'middle');
  ref(682, 148, 'CFF', '220 pF', 'middle');
  s.dot(xb, 175).wire([xb, 175], [xs, 175]);
  s.resistor(xa, pin.fbs, xa, pin.gnds).dot(xa, pin.gnds);
  ref(586, 252, rBot, '10 kΩ');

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
  s.hwire(pin.mode, R, 660, [600]).resistor(660, pin.mode, 660, 425);
  agnd(660, 425);
  ref(676, 380, 'RMODE', '0 Ω');
  // TRK/REF: CSS1 up to the GNDS row, CSS2 down to AGND
  s.wire([R, pin.ss], [600, pin.ss]).dot(600, pin.ss);
  s.capacitor(600, pin.ss, 600, pin.gnds).dot(600, pin.gnds);
  ref(614, 296, 'CSS1', '0.1 µF');
  s.capacitor(600, pin.ss, 600, 425);
  agnd(600, 425);
  ref(614, 400, 'CSS2', '0.1 µF');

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

