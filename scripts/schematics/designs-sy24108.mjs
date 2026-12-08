// Application circuits of the Silergy SY24108 stereo Class-D amplifier (Rev.1.0), redrawn from Figure 1 on page 2: (a) stereo BTL, (b) mono PBTL.
// Figure 1 prints no values. The values drawn are from the datasheet's text (supply, bootstrap, snubber and input capacitors), Figure 7 (output LC filter)
// and Table 1 with Figure 3 (gain resistors; the 26 dB master row is our choice, the gain of the electrical characteristics). No value is given for the GREG capacitor.
// Pins are regrouped by function, and the pins that exist more than once (PVDD, PGND) are drawn once.
import { Sheet } from './lib.mjs';

/** Left-edge net flag. kind: 'in' (arrow points at the circuit), 'out' (arrow points away), 'io' (both ways). */
export function flag(s, x, y, name, kind) {
  const W = 78;
  const x0 = x - W;
  const d =
    kind === 'in'
      ? `M${x} ${y} L${x - 8} ${y - 8} L${x0} ${y - 8} L${x0} ${y + 8} L${x - 8} ${y + 8} Z`
      : kind === 'out'
        ? `M${x0} ${y} L${x0 + 8} ${y - 8} L${x} ${y - 8} L${x} ${y + 8} L${x0 + 8} ${y + 8} Z`
        : `M${x0} ${y} L${x0 + 8} ${y - 8} L${x - 8} ${y - 8} L${x} ${y} L${x - 8} ${y + 8} L${x0 + 8} ${y + 8} Z`;
  s.add(`<path class="sch-flag" d="${d}"/>`);
  s.text(x - W / 2, y + 4, name, { cls: 'sch-net', anchor: 'middle' });
}

export function sy24108Application({ id, mono = false, part = 'SY24108' }) {
  const lc = mono ? { l: '15 µH', c: '2.2 µF', load: '4 Ω' } : { l: '33 µH', c: '1 µF', load: '8 Ω' };
  const s = new Sheet(960, 800, {
    top: 14,
    id,
    minWidth: 820,
    title: `${part} ${mono ? 'mono PBTL' : 'stereo BTL'} application circuit`,
    desc:
      `${mono ? 'Mono parallel bridge-tied' : 'Stereo bridge-tied'} application circuit of the ${part} Class-D amplifier, redrawn from Figure 1${mono ? '(b)' : '(a)'} of the datasheet with values from its text, Figure 7 and Table 1. ` +
      (mono
        ? 'LINP and LINN are tied to ground and the signal enters RINP and RINN through 1 µF each. OUTPL is joined to OUTNL and OUTPR to OUTNR, and one speaker sits between the two joined pairs. '
        : 'The left and right signals enter LINP, LINN, RINP and RINN through 1 µF each, and each channel drives its own speaker between its positive and negative outputs. ') +
      `AVDD has 10 µF to ground. PVDD has 220 µF, 0.1 to 1 µF and 220 pF to 1 nF to ground. VREF is tied to GREG, which has a capacitor of unstated value to ground. ` +
      `GAIN/SLV is set by 100 kΩ to GREG and 20 kΩ to ground (26 dB, master). Each output has a 220 nF bootstrap capacitor to its BS pin. ` +
      `Each speaker leg has a 10 Ω plus 470 pF snubber to ground, a ${lc.l} inductor and ${lc.c} to ground, for a ${lc.load} speaker. ` +
      `MODSEL, SDZ, FAULTZ, MUTE, AM2, AM1, AM0 and SYNC connect to the host or to straps.`,
  });

  const ic = { x: 330, y: 30, w: 170, h: 750 };
  const lx = ic.x - 12;
  const rx = ic.x + ic.w + 12;
  const L = [
    ['AVDD', 56], ['AGND', 108], ['LINP', 150], ['LINN', 184], ['RINP', 224], ['RINN', 258],
    ['VREF', 302], ['GREG', 332], ['GAIN/SLV', 422], ['MODSEL', 520], ['SDZ', 550], ['FAULTZ', 580], ['MUTE', 610],
    ['AM2', 650], ['AM1', 678], ['AM0', 706], ['SYNC', 746],
  ];
  const R = [
    ['PVDD', 56], ['PGND', 108],
    ['BSPL', 140], ['OUTPL', 170], ['OUTNL', 330], ['BSNL', 360],
    ['BSPR', 530], ['OUTPR', 560], ['OUTNR', 720], ['BSNR', 750],
  ];
  s.ic(ic.x, ic.y, ic.w, ic.h, { left: L.map(([name, y]) => ({ name, y })), right: R.map(([name, y]) => ({ name, y })) });
  s.text(ic.x + ic.w / 2, 440, part, { cls: 'sch-ictitle', anchor: 'middle' });

  // ---------------- left side
  const xf = 104; // flags end here
  flag(s, xf, 56, 'VDD', 'in');
  s.wire([xf, 56], [lx, 56]).dot(230, 56).capacitor(230, 56, 230, 80).ground(230, 80).text(244, 74, '10 µF', { cls: 'sch-val' });
  s.text(xf - 39, 40, '5.6–16 V', { cls: 'sch-val', anchor: 'middle' });
  s.ground(lx, 108);

  const input = (y, name) => {
    flag(s, xf, y, name, 'in');
    s.wire([xf, y], [190, y]).capacitor(190, y, 220, y).wire([220, y], [lx, y]);
    s.text(228, y - 6, '1 µF', { cls: 'sch-val' });
  };
  if (mono) {
    s.wire([lx, 150], [290, 150], [290, 192]).wire([lx, 184], [290, 184]).dot(290, 184).ground(290, 192);
    input(224, 'IN +');
    input(258, 'IN −');
  } else {
    input(150, 'LEFT +');
    input(184, 'LEFT −');
    input(224, 'RIGHT +');
    input(258, 'RIGHT −');
  }

  // VREF tied to GREG, the GREG capacitor and the gain divider
  s.wire([lx, 302], [280, 302], [280, 332]).dot(280, 332);
  s.wire([lx, 332], [170, 332]).dot(240, 332).capacitor(170, 332, 170, 356).ground(170, 356);
  s.text(156, 350, 'value not given', { cls: 'sch-val', anchor: 'end' });
  s.resistor(240, 332, 240, 422).dot(240, 422).wire([240, 422], [lx, 422]).resistor(240, 422, 240, 476).ground(240, 476);
  s.text(228, 382, '100 kΩ', { cls: 'sch-val', anchor: 'end' });
  s.text(228, 454, '20 kΩ', { cls: 'sch-val', anchor: 'end' });

  for (const [name, y, kind] of [['MODSEL', 520, 'in'], ['SDZ', 550, 'in'], ['FAULTZ', 580, 'out'], ['MUTE', 610, 'in'], ['AM2', 650, 'in'], ['AM1', 678, 'in'], ['AM0', 706, 'in'], ['SYNC', 746, 'io']]) {
    flag(s, 200, y, name, kind);
    s.wire([200, y], [lx, y]);
  }

  // ---------------- right side: supply
  s.wire([rx, 56], [rx + 260, 56]).port(rx + 260, 56, 'PVDD', 'out');
  for (const [dx, val, polarized] of [[50, '220 µF', true], [130, '0.1–1 µF', false], [215, '220 pF–1 nF', false]]) {
    s.dot(rx + dx, 56).capacitor(rx + dx, 56, rx + dx, 80, { polarized }).ground(rx + dx, 80);
    s.text(rx + dx + 14, 78, val, { cls: 'sch-val' });
  }
  s.wire([rx, 108], [rx + 14, 108]).ground(rx + 14, 108);

  // ---------------- right side: bootstrap capacitors
  const boot = (yout, ybs) => {
    s.wire([rx, ybs], [rx + 30, ybs]).capacitor(rx + 30, ybs, rx + 30, yout).dot(rx + 30, yout);
    s.text(rx + 44, (yout + ybs) / 2 + 4, '220 nF', { cls: 'sch-val' });
  };
  boot(170, 140);
  boot(330, 360);
  boot(560, 530);
  boot(720, 750);

  // ---------------- right side: snubbers, LC filters and speakers
  const xs = rx + 120, xl = rx + 170, xc = rx + 260, xsp = rx + 320;
  const load = (ya, yb) => {
    const ym = (ya + yb) / 2;
    for (const [y, dir] of [[ya, 1], [yb, -1]]) {
      s.dot(xs, y).resistor(xs, y, xs, y + dir * 46).capacitor(xs, y + dir * 46, xs, y + dir * 74);
      s.text(xs + 12, y + dir * 27 + 4, '10 Ω', { cls: 'sch-val' });
      s.text(xs + 14, y + dir * 60 + 4, '470 pF', { cls: 'sch-val' });
      s.wire([xs, y], [xl, y]).inductor(xl, y, xl + 60, y).wire([xl + 60, y], [xsp, y]);
      s.text(xl + 30, y - 12, lc.l, { cls: 'sch-val', anchor: 'middle' });
      s.dot(xc, y);
    }
    s.wire([xs, ya + 74], [xs, yb - 74]).dot(xs, ym).wire([xs, ym], [xs - 24, ym]).ground(xs - 24, ym);
    s.capacitor(xc, ya, xc, ym).capacitor(xc, ym, xc, yb).dot(xc, ym).wire([xc, ym], [xc + 24, ym]).ground(xc + 24, ym);
    s.text(xc + 14, (ya + ym) / 2 + 4, lc.c, { cls: 'sch-val' });
    s.text(xc + 14, (ym + yb) / 2 + 4, lc.c, { cls: 'sch-val' });
    s.wire([xsp, ya], [xsp, ym - 26]).wire([xsp, ym + 26], [xsp, yb]);
    s.add(`<rect class="sch-ic" x="${xsp - 9}" y="${ym - 26}" width="18" height="52" rx="2"/>`);
    s.add(`<path class="sch-w" d="M${xsp + 9} ${ym - 14} L${xsp + 30} ${ym - 30} L${xsp + 30} ${ym + 30} L${xsp + 9} ${ym + 14}"/>`);
    s.text(xsp + 38, ym - 2, 'Speaker', { cls: 'sch-val' }).text(xsp + 38, ym + 11, lc.load, { cls: 'sch-val' });
  };
  if (mono) {
    // each pair of outputs joined at xj, then one filtered speaker between the two joins
    const xj = rx + 90;
    s.wire([rx, 170], [xj, 170], [xj, 330]).wire([rx, 330], [xj, 330]).dot(xj, 330).wire([xj, 330], [xs, 330]);
    s.wire([rx, 720], [xj, 720], [xj, 560]).wire([rx, 560], [xj, 560]).dot(xj, 560).wire([xj, 560], [xs, 560]);
    load(330, 560);
  } else {
    for (const y of [170, 330, 560, 720]) s.wire([rx, y], [xs, y]);
    load(170, 330);
    load(560, 720);
  }
  return s;
}
