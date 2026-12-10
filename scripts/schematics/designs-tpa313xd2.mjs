// Typical application of the TI TPA3131D2 and TPA3132D2 stereo Class-D amplifiers (SLOS841B, Rev. B), redrawn from Figure 29 on page 21.
// The figure prints every value except RP1 and RP2, which it gives in a small table by device and supply (75 kΩ and 27 kΩ for the TPA3131D2 at 7.4 V,
// 56 kΩ and 39 kΩ for the TPA3132D2 at 19 V). The µ is missing from the PDF's text layer ("10 H", "220 F"); the values are read from the rendered page and
// Figure 27 (10 µH, 0.68 µF) and are drawn here as 10 µH, 680 nF and 220 µF.
// Pins are regrouped by function; the repeated PVCC and GND pins are drawn once. The figure draws two PVCC decoupling boxes (one at pins 27 and 28, one at
// pins 13 and 14); one is drawn here. AVCC (pin 12) and SYNC (pin 11) have no wire in the figure and none here. The exposed pad is not drawn.
import { Sheet } from './lib.mjs';
import { flag } from './designs-sy24108.mjs';

export function tpa313xd2Application({ id, part = 'TPA313xD2' }) {
  const s = new Sheet(960, 800, {
    top: 14,
    id,
    minWidth: 820,
    title: `${part} stereo application circuit`,
    desc:
      `Typical stereo bridge-tied application circuit of the ${part} Class-D amplifiers, redrawn from Figure 29 of the datasheet. ` +
      'Each of the four audio inputs has a 1 µF series capacitor. GVDD has 1 µF to ground and feeds two resistor dividers: 100 kΩ and 20 kΩ set GAIN/SLV (26 dB, master), and RP1 and RP2 set PLIMIT. ' +
      'MUTE has 3.3 Ω to ground. AM2, AM1 and AM0 are tied to ground (400 kHz). SDZ and FAULTZ are joined and pulled up to PVCC by 100 kΩ. ' +
      'PVCC has 10 nF at the input and 220 µF, 100 nF and 1 nF at the pins. Each output has a 220 nF bootstrap capacitor, a 10 µH inductor with 680 nF to ground, 1 nF to ground and a 3.3 Ω plus 10 nF snubber to ground, and each speaker sits between the two filtered outputs of its channel.',
  });

  const ic = { x: 330, y: 30, w: 170, h: 750 };
  const lx = ic.x - 12;
  const rx = ic.x + ic.w + 12;
  const L = [
    ['INPL', 56], ['INNL', 90], ['INPR', 130], ['INNR', 164],
    ['GVDD', 214], ['PLIMIT', 274], ['GAIN/SLV', 380],
    ['MUTE', 480],
    ['AM2', 572], ['AM1', 600], ['AM0', 628],
    ['SYNC', 660],
    ['SDZ', 712], ['FAULTZ', 744],
  ];
  const R = [
    ['PVCC', 56], ['GND', 82], ['AVCC', 108],
    ['BSPL', 140], ['OUTPL', 170], ['OUTNL', 330], ['BSNL', 360],
    ['BSPR', 530], ['OUTPR', 560], ['OUTNR', 720], ['BSNR', 750],
  ];
  s.ic(ic.x, ic.y, ic.w, ic.h, { left: L.map(([name, y]) => ({ name, y })), right: R.map(([name, y]) => ({ name, y })) });
  s.text(ic.x + ic.w / 2, 500, 'TPA3131D2', { cls: 'sch-ictitle', anchor: 'middle' });
  s.text(ic.x + ic.w / 2, 518, 'TPA3132D2', { cls: 'sch-ictitle', anchor: 'middle' });

  // ---------------- left side: audio inputs
  const xf = 104; // flags end here
  const input = (y, name) => {
    flag(s, xf, y, name, 'in');
    s.wire([xf, y], [190, y]).capacitor(190, y, 220, y).wire([220, y], [lx, y]);
    s.text(228, y - 6, '1 µF', { cls: 'sch-val' });
  };
  input(56, 'IN_P_LEFT');
  input(90, 'IN_N_LEFT');
  input(130, 'IN_P_RIGHT');
  input(164, 'IN_N_RIGHT');

  // ---------------- left side: GVDD, the GAIN/SLV divider and the PLIMIT divider
  s.wire([lx, 214], [190, 214]).dot(300, 214).dot(230, 214).dot(190, 214);
  s.capacitor(190, 214, 190, 250).ground(190, 250).text(176, 244, '1 µF', { cls: 'sch-val', anchor: 'end' });
  // GAIN/SLV: 100 kΩ to GVDD, 20 kΩ to ground (26 dB, master)
  s.resistor(230, 214, 230, 380).dot(230, 380).wire([230, 380], [lx, 380]).resistor(230, 380, 230, 430).ground(230, 430);
  s.text(218, 300, '100 kΩ', { cls: 'sch-val', anchor: 'end' });
  s.text(218, 410, '20 kΩ', { cls: 'sch-val', anchor: 'end' });
  // PLIMIT: RP1 to GVDD, RP2 to ground
  s.resistor(300, 214, 300, 274).dot(300, 274).wire([300, 274], [lx, 274]).resistor(300, 274, 300, 334).ground(300, 334);
  s.text(288, 248, 'RP1', { cls: 'sch-ref', anchor: 'end' });
  s.text(288, 308, 'RP2', { cls: 'sch-ref', anchor: 'end' });
  s.text(20, 330, 'RP1, RP2 (figure’s table):', { cls: 'sch-val' });
  s.text(20, 345, '7.4 V (TPA3131D2): 75 kΩ, 27 kΩ', { cls: 'sch-val' });
  s.text(20, 360, '19 V (TPA3132D2): 56 kΩ, 39 kΩ', { cls: 'sch-val' });

  // ---------------- left side: MUTE with 3.3 Ω to ground, AM pins to ground, SYNC left open
  flag(s, xf, 480, 'MUTE', 'in');
  s.wire([xf, 480], [lx, 480]).dot(250, 480).resistor(250, 480, 250, 524).ground(250, 524);
  s.text(238, 506, '3.3 Ω', { cls: 'sch-val', anchor: 'end' });
  s.wire([lx, 572], [270, 572]).wire([lx, 600], [270, 600]).wire([lx, 628], [270, 628]).wire([270, 572], [270, 628]);
  s.dot(270, 600).dot(270, 628).wire([270, 600], [250, 600]).ground(250, 600);
  s.text(20, 604, 'AM2, AM1, AM0 to ground', { cls: 'sch-val' });
  s.text(20, 618, '(400 kHz)', { cls: 'sch-val' });
  s.text(310, 664, 'SYNC: no connection drawn in the figure', { cls: 'sch-val', anchor: 'end' });

  // ---------------- left side: SDZ and FAULTZ joined, 100 kΩ pull-up to PVCC
  s.wire([lx, 712], [270, 712], [270, 744], [lx, 744]).dot(270, 728).wire([270, 728], [xf, 728]).dot(210, 728);
  flag(s, xf, 728, 'FAULTZ', 'out');
  s.resistor(210, 728, 210, 682).wire([210, 682], [150, 682]).port(150, 682, 'PVCC', 'in');
  s.text(198, 710, '100 kΩ', { cls: 'sch-val', anchor: 'end' });

  // ---------------- right side: supply and decoupling
  s.wire([rx, 56], [rx + 300, 56]).port(rx + 300, 56, 'PVCC', 'out');
  for (const [dx, val, polarized] of [[40, '220 µF', true], [106, '100 nF', false], [172, '1 nF', false], [238, '10 nF', false]]) {
    s.dot(rx + dx, 56).capacitor(rx + dx, 56, rx + dx, 80, { polarized }).ground(rx + dx, 80);
    s.text(rx + dx + 14, 78, val, { cls: 'sch-val' });
  }
  s.text(rx + 14, 126, 'AVCC: no connection drawn in the figure', { cls: 'sch-val' });
  s.wire([rx, 82], [rx + 14, 82]).ground(rx + 14, 82);

  // ---------------- right side: bootstrap capacitors
  const boot = (yout, ybs) => {
    s.wire([rx, ybs], [rx + 30, ybs]).capacitor(rx + 30, ybs, rx + 30, yout).dot(rx + 30, yout);
    s.text(rx + 44, (yout + ybs) / 2 + 4, '220 nF', { cls: 'sch-val' });
  };
  boot(170, 140);
  boot(330, 360);
  boot(560, 530);
  boot(720, 750);

  // ---------------- right side: output filter (10 µH, 680 nF), 1 nF, RC snubber and speaker, per channel
  const xl = rx + 60, xn1 = rx + 160, xn2 = rx + 210, xn3 = rx + 270, xsp = rx + 350;
  const channel = (ya, yb) => {
    const ym = (ya + yb) / 2;
    for (const y of [ya, yb]) {
      s.wire([rx, y], [xl, y]).inductor(xl, y, xl + 60, y).wire([xl + 60, y], [xsp, y]);
      // the bootstrap capacitor of the positive output sits just above its leg, so that label goes below the inductor
      s.text(xl + 30, y === ya ? y + 24 : y - 12, '10 µH', { cls: 'sch-val', anchor: 'middle' });
      for (const xc of [xn1, xn2, xn3]) s.dot(xc, y);
    }
    // 680 nF and 1 nF from each output to the ground in the middle of the chain
    s.capacitor(xn1, ya, xn1, ym).capacitor(xn1, ym, xn1, yb);
    s.text(xn1 - 14, (ya + ym) / 2 + 4, '680 nF', { cls: 'sch-val', anchor: 'end' });
    s.text(xn1 - 14, (ym + yb) / 2 + 4, '680 nF', { cls: 'sch-val', anchor: 'end' });
    s.capacitor(xn2, ya, xn2, ym).capacitor(xn2, ym, xn2, yb);
    s.text(xn2 + 14, (ya + ym) / 2 + 4, '1 nF', { cls: 'sch-val' });
    s.text(xn2 + 14, (ym + yb) / 2 + 4, '1 nF', { cls: 'sch-val' });
    // 3.3 Ω and 10 nF snubber from each output to ground
    for (const [y, dir] of [[ya, 1], [yb, -1]]) {
      s.resistor(xn3, y, xn3, y + dir * 46).capacitor(xn3, y + dir * 46, xn3, y + dir * 74);
      s.text(xn3 + 12, y + dir * 27 + 4, '3.3 Ω', { cls: 'sch-val' });
      s.text(xn3 + 14, y + dir * 60 + 4, '10 nF', { cls: 'sch-val' });
    }
    s.wire([xn3, ya + 74], [xn3, yb - 74]);
    s.wire([xn1, ym], [xn3, ym]).dot(xn1, ym).dot(xn2, ym).dot(xn3, ym);
    s.dot(xn1 + 25, ym).ground(xn1 + 25, ym);
    // speaker between the two filtered outputs
    s.wire([xsp, ya], [xsp, ym - 26]).wire([xsp, ym + 26], [xsp, yb]);
    s.add(`<rect class="sch-ic" x="${xsp - 9}" y="${ym - 26}" width="18" height="52" rx="2"/>`);
    s.add(`<path class="sch-w" d="M${xsp + 9} ${ym - 14} L${xsp + 30} ${ym - 30} L${xsp + 30} ${ym + 30} L${xsp + 9} ${ym + 14}"/>`);
    s.text(xsp + 38, ym - 2, 'Speaker', { cls: 'sch-val' });
  };
  channel(170, 330);
  channel(560, 720);
  return s;
}
