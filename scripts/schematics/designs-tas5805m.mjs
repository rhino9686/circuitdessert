// Stereo bridge-tied application of the TI TAS5805M digital-input Class-D amplifier (SLASEH5D), redrawn from Figure 8-1 on PDF page 79 with the
// values of Table 8-3: the "2.0 (Stereo BTL with Ferrite Bead as Output Filter)" circuit.
// Pins are regrouped by function. The repeated PVDD pins (15, 16, 27, 28) are drawn as one, and the figure's two groups of PVDD decoupling
// (C1, C2, C3 and C4, C5, C6, both on PVDD1) are drawn as one rail. DGND (1, 5), AGND (14), PGND (19, 24) and the exposed pad (29) are drawn as one ground pin.
// The figure puts the controller in boxes ("FROM CONTROLLER", "TO CONTROLLER"); here they are net flags. It draws no I²C pull-ups.
// The figure draws every ferrite bead as a box with its current rating (3.1 A for L1 to L4, 4 A for L5); Table 8-3 gives 300 Ω and 100 Ω.
import { Sheet } from './lib.mjs';
import { flag } from './designs-sy24108.mjs';

/** Ferrite bead between (x1, y) and (x2, y): a box with a line through it. */
function bead(s, x1, x2, y) {
  const xm = (x1 + x2) / 2;
  s.wire([x1, y], [xm - 18, y]).wire([xm + 18, y], [x2, y]);
  s.add(`<rect class="sch-ic" x="${xm - 18}" y="${y - 7}" width="36" height="14" rx="1"/>`);
  s.wire([xm - 18, y], [xm + 18, y]);
}

export function tas5805mApplication({ id, part = 'TAS5805M' }) {
  const s = new Sheet(1070, 800, {
    top: 14,
    id,
    minWidth: 880,
    title: `${part} stereo application circuit`,
    desc:
      `Stereo bridge-tied application circuit of the ${part} digital-input Class-D amplifier with a ferrite-bead output filter, redrawn from Figure 8-1 of the datasheet with the values of Table 8-3. ` +
      'DVDD has 4.7 µF and 0.1 µF to ground. ADR/FAULT is pulled up to DVDD by 4.70 kΩ, which sets the I²C address, and PDN by 10.0 kΩ. SDA and SCL go to the controller. LRCLK, SCLK and SDIN come from the controller, and SDOUT goes back to it. ' +
      'AVDD and VR_DIG each have 1 µF to ground. PVDD passes through a 100 Ω ferrite bead, with 2200 pF at its input, to a PVDD1 rail that has four 22 µF and two 0.1 µF capacitors to ground. ' +
      'Each output has a 0.22 µF bootstrap capacitor to its BST pin, a 300 Ω ferrite bead, 2200 pF to ground, and a 68 Ω plus 2200 pF snubber to ground, and each speaker sits between the two filtered outputs of its channel.',
  });

  const ic = { x: 370, y: 30, w: 170, h: 750 };
  const lx = ic.x - 12;
  const rx = ic.x + ic.w + 12;
  const L = [
    ['DVDD', 56], ['VR_DIG', 110], ['AVDD', 190],
    ['ADR/FAULT', 250], ['~{PDN}', 336],
    ['SDA', 380], ['SCL', 410],
    ['LRCLK', 500], ['SCLK', 530], ['SDIN', 560],
    ['SDOUT', 640],
  ];
  const R = [
    ['PVDD', 56], ['DGND AGND PGND PAD', 82],
    ['BST_A+', 140], ['OUT_A+', 170], ['OUT_A-', 330], ['BST_A-', 360],
    ['BST_B+', 530], ['OUT_B+', 560], ['OUT_B-', 720], ['BST_B-', 750],
  ];
  s.ic(ic.x, ic.y, ic.w, ic.h, { left: L.map(([name, y]) => ({ name, y })), right: R.map(([name, y]) => ({ name, y })) });
  s.text(ic.x + ic.w / 2, 450, 'TAS5805M', { cls: 'sch-ictitle', anchor: 'middle' });

  // ---------------- left: DVDD with 4.7 µF and 0.1 µF
  s.port(74, 56, 'DVDD', 'in').wire([74, 56], [lx, 56]);
  for (const [x, val, left] of [[104, '4.7 µF', true], [164, '0.1 µF', false]]) {
    s.dot(x, 56).capacitor(x, 56, x, 86).ground(x, 86);
    s.text(left ? x - 14 : x + 14, 80, val, { cls: 'sch-val', anchor: left ? 'end' : 'start' });
  }
  // ---------------- left: VR_DIG and AVDD, 1 µF each (internal regulators, nothing else on them)
  for (const [y, name] of [[110, 'VR_DIG'], [190, 'AVDD']]) {
    s.wire([lx, y], [340, y]).dot(340, y).capacitor(340, y, 340, y + 30).ground(340, y + 30);
    s.text(326, y + 24, '1 µF', { cls: 'sch-val', anchor: 'end' });
  }
  s.text(20, 120, 'VR_DIG, AVDD: decoupling only', { cls: 'sch-val' });

  // ---------------- left: ADR/FAULT (4.70 kΩ to DVDD) and PDN (10.0 kΩ to DVDD)
  const xf = 104;
  s.wire([224, 56], [224, 150]).dot(224, 56).resistor(224, 150, 224, 250).dot(224, 250);
  s.text(212, 204, '4.70 kΩ', { cls: 'sch-val', anchor: 'end' });
  s.wire([280, 56], [280, 270]).dot(280, 56).resistor(280, 270, 280, 336).dot(280, 336);
  s.text(292, 307, '10.0 kΩ', { cls: 'sch-val' });
  s.hwire(250, xf, lx, [280]);
  flag(s, xf, 250, 'ADR/FAULT', 'io');
  s.wire([xf, 336], [lx, 336]);
  flag(s, xf, 336, 'PDN', 'in');

  // ---------------- left: control and audio ports
  s.wire([xf, 380], [lx, 380]); flag(s, xf, 380, 'SDA', 'io');
  s.wire([xf, 410], [lx, 410]); flag(s, xf, 410, 'SCL', 'in');
  s.wire([xf, 500], [lx, 500]); flag(s, xf, 500, 'LRCLK', 'in');
  s.wire([xf, 530], [lx, 530]); flag(s, xf, 530, 'SCLK', 'in');
  s.wire([xf, 560], [lx, 560]); flag(s, xf, 560, 'SDIN', 'in');
  s.wire([xf, 640], [lx, 640]); flag(s, xf, 640, 'SDOUT', 'out');

  // ---------------- right: ground pin and the PVDD1 rail
  s.wire([rx, 82], [rx + 10, 82]).ground(rx + 10, 82);
  s.wire([rx, 56], [rx + 410, 56]);
  s.text(rx + 8, 44, 'PVDD1', { cls: 'sch-net' });
  const caps = ['22 µF', '22 µF', '0.1 µF', '0.1 µF', '22 µF', '22 µF'];
  caps.forEach((val, i) => {
    const x = rx + 50 + i * 52;
    s.dot(x, 56).capacitor(x, 56, x, 80).ground(x, 80);
    s.text(x, 113, val, { cls: 'sch-val', anchor: 'middle' });
  });
  // 100 Ω ferrite bead from the PVDD input to PVDD1, 2200 pF at the input
  s.dot(rx + 50 + 5 * 52 + 38, 56);
  const xb = rx + 50 + 5 * 52 + 38; // the rail ends here; the bead follows
  bead(s, xb, xb + 60, 56);
  s.text(xb + 30, 34, '100 Ω', { cls: 'sch-val', anchor: 'middle' });
  s.wire([xb + 60, 56], [xb + 90, 56]).dot(xb + 90, 56);
  s.capacitor(xb + 90, 56, xb + 90, 80).ground(xb + 90, 80);
  s.text(xb + 78, 78, '2200 pF', { cls: 'sch-val', anchor: 'end' });
  s.wire([xb + 90, 56], [xb + 110, 56]).port(xb + 110, 56, 'PVDD', 'out');

  // ---------------- right: bootstrap capacitors, 0.22 µF from each BST pin to its output
  const boot = (yout, ybs) => {
    s.wire([rx, ybs], [rx + 30, ybs]).capacitor(rx + 30, ybs, rx + 30, yout).dot(rx + 30, yout);
    s.text(rx + 44, (yout + ybs) / 2 + 4, '0.22 µF', { cls: 'sch-val' });
  };
  boot(170, 140);
  boot(330, 360);
  boot(560, 530);
  boot(720, 750);

  // ---------------- right: ferrite bead, 2200 pF and the 68 Ω + 2200 pF snubber, per output; speaker between the outputs
  const xl = rx + 70, xn1 = rx + 190, xn3 = rx + 260, xsp = rx + 340;
  const channel = (ya, yb, name) => {
    const ym = (ya + yb) / 2;
    for (const y of [ya, yb]) {
      s.wire([rx, y], [xl, y]);
      bead(s, xl, xl + 70, y);
      s.wire([xl + 70, y], [xsp, y]);
      // the bootstrap capacitor of the positive output sits just above its leg, so that label goes below the bead
      s.text(xl + 35, y === ya ? y + 24 : y - 12, '300 Ω', { cls: 'sch-val', anchor: 'middle' });
      for (const xc of [xn1, xn3]) s.dot(xc, y);
    }
    // 2200 pF from each output to the ground in the middle of the chain
    s.capacitor(xn1, ya, xn1, ym).capacitor(xn1, ym, xn1, yb);
    s.text(xn1 - 14, (ya + ym) / 2 + 4, '2200 pF', { cls: 'sch-val', anchor: 'end' });
    s.text(xn1 - 14, (ym + yb) / 2 + 4, '2200 pF', { cls: 'sch-val', anchor: 'end' });
    // 68 Ω and 2200 pF snubber from each output to ground
    for (const [y, dir] of [[ya, 1], [yb, -1]]) {
      s.resistor(xn3, y, xn3, y + dir * 46).capacitor(xn3, y + dir * 46, xn3, y + dir * 74);
      s.text(xn3 + 12, y + dir * 27 + 4, '68 Ω', { cls: 'sch-val' });
      s.text(xn3 + 14, y + dir * 60 + 4, '2200 pF', { cls: 'sch-val' });
    }
    s.wire([xn3, ya + 74], [xn3, yb - 74]);
    s.wire([xn1, ym], [xn3, ym]).dot(xn1, ym).dot(xn3, ym);
    s.dot(xn1 + 25, ym).ground(xn1 + 25, ym);
    // speaker between the two filtered outputs
    s.wire([xsp, ya], [xsp, ym - 26]).wire([xsp, ym + 26], [xsp, yb]);
    s.add(`<rect class="sch-ic" x="${xsp - 9}" y="${ym - 26}" width="18" height="52" rx="2"/>`);
    s.add(`<path class="sch-w" d="M${xsp + 9} ${ym - 14} L${xsp + 30} ${ym - 30} L${xsp + 30} ${ym + 30} L${xsp + 9} ${ym + 14}"/>`);
    s.text(xsp + 38, ym - 2, name, { cls: 'sch-val' });
  };
  channel(170, 330, 'L channel');
  channel(560, 720, 'R channel');
  return s;
}
