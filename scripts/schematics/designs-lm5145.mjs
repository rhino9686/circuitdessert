// Drawings for the 75 V synchronous buck controllers LM5145 (Texas Instruments) and SQ33065 (Silergy). Both parts have the same 20-pin pinout and the same architecture, so one layout draws both:
// `controllerBuck({ variant: 'ti' | 'sq' })`. The SQ33065 export is in designs-sq33065.mjs.
//
// LM5145: Figure 9-5, "Application Circuit 1 With LM5145 48-V to 5-V, 20-A Buck Regulator at 230 kHz", page 37 of SNVSAI4B, with its values. The datasheet draws the pins in package order; here they are
// regrouped (power stage and bootstrap on the right, setting networks on the left) so wires do not cross, and the NC pins 9 and 16, pin 15 (EP) and the exposed pad are not drawn. AGND and PGND are both drawn to ground
// (the figure shows one ground). The figure draws CIN as "7 × 4.7 µF" while its bill of materials (Table 9-6) lists 2.2 µF, 100 V parts, ×7: the figure's value is drawn.
//   Netlist as read from the figure:
//     VIN (7 V to 72 V): CVIN (0.1 µF) to ground at the VIN pin; RUV1 (49.9 kΩ) VIN to EN/UVLO, RUV2 (11.3 kΩ) EN/UVLO to ground; Q1 drain; CIN (7 × 4.7 µF) to ground.
//     RT: RRT (49.9 kΩ) to ground. SS/TRK: CSS (47 nF) to ground. SYNCIN: SYNC in (230 kHz). SYNCOUT: SYNC out. PGOOD: RPG (20 kΩ) to VCC, and the PGOOD output.
//     COMP to FB: CC2 (150 pF), and RC1 (11 kΩ) in series with CC1 (4.7 nF). VOUT to FB: RFB1 (23.2 kΩ), and RC2 (1 kΩ) in series with CC3 (1.8 nF). FB to ground: RFB2 (4.42 kΩ).
//     BST to SW: CBST (0.1 µF). HO to Q1 gate, LO to Q2 gate, SW node to LF (3.3 µH) to VOUT (5 V); COUT (7 × 47 µF) and CBULK (220 µF) to ground. VCC: CVCC (2.2 µF) to ground.
//     ILIM: RILIM (422 Ω) to the SW node (the drain of Q2), CILIM (15 pF) to ground.
import { Sheet } from './lib.mjs';

/** Shared layout. `v` holds the values to print (null prints designators only). */
export function controllerBuck({ id, part, variant, v }) {
  const sq = variant === 'sq';
  const GY = 585; // ground row
  const s = new Sheet(sq ? 1130 : 1190, 625, {
    id,
    title: `${part} application schematic`,
    desc: sq
      ? `Typical application of the ${part} synchronous buck controller, redrawn from the datasheet's Figure 1, which prints designators and no values. ` +
        `The input rail feeds the VIN pin through RVIN with CVIN to ground, and feeds the drain of the high-side MOSFET Q1 with CIN to ground. A divider REN1 from the rail and REN2 to ground sets EN/UVLO. RRT from RT and CSS from SS/TRK go to ground. ` +
        `RFB1 from the output and RFB2 to ground form the feedback divider; C3 and the series pair R2 and C2 connect COMP to FB, and the series pair R1 and C1 is across RFB1. RSYNCIN connects SYNCIN to VCC, and RPGOOD connects PGOOD to VCC. ` +
        `HO drives Q1 and LO drives the low-side MOSFET Q2. CBST with an optional RBST in series connects BST to the LX node, which goes to the inductor LF and the output with COUT. RILIM from the LX node to ILIM has CILIM to ground, and CVCC is on VCC. AGND, PGND and the exposed pad are grounded; SYNCOUT is open.`
      : `Application circuit 1 of the ${part} synchronous buck controller, redrawn from the datasheet's Figure 9-5: 48 V (7 V to 72 V) in, 5 V at 20 A out at 230 kHz. ` +
        `The input rail has CVIN (0.1 µF) at the VIN pin, a divider RUV1 (49.9 kΩ) and RUV2 (11.3 kΩ) that sets EN/UVLO, the high-side MOSFET Q1 and seven 4.7 µF capacitors CIN. RT has RRT (49.9 kΩ) and SS/TRK has CSS (47 nF), both to ground. ` +
        `RFB1 (23.2 kΩ) from the output and RFB2 (4.42 kΩ) to ground form the feedback divider; CC2 (150 pF) and the series pair RC1 (11 kΩ) and CC1 (4.7 nF) connect COMP to FB, and the series pair RC2 (1 kΩ) and CC3 (1.8 nF) is across RFB1. ` +
        `SYNCIN takes a 230 kHz clock and SYNCOUT is brought out. PGOOD has a 20 kΩ pull-up RPG to VCC. HO drives Q1 and LO drives the low-side MOSFET Q2. CBST (0.1 µF) connects BST to the SW node, which goes to LF (3.3 µH) and the output with COUT (seven 47 µF) and CBULK (220 µF). ` +
        `RILIM (422 Ω) from the SW node to ILIM has CILIM (15 pF) to ground, and CVCC (2.2 µF) is on VCC. AGND and PGND are grounded.`,
  });
  const ic = { x: 350, y: 130, w: 190, h: 410 };
  const L = ic.x - 12; // left pin stubs end here (338)
  const R = ic.x + ic.w + 12; // right pin stubs end here (552)
  const SW = sq ? 'LX' : 'SW';
  const py = { en: 180, rt: 225, ss: 270, comp: 330, fb: 400, syo: 450, syi: 490, bst: 170, ho: 205, sw: 240, lo: 285, ilim: 335, vcc: 420, pg: 490 };
  s.ic(ic.x, ic.y, ic.w, ic.h, {
    left: [
      { name: 'EN/UVLO', y: py.en }, { name: 'RT', y: py.rt }, { name: 'SS/TRK', y: py.ss }, { name: 'COMP', y: py.comp }, { name: 'FB', y: py.fb },
      { name: 'SYNCOUT', y: py.syo }, { name: 'SYNCIN', y: py.syi },
    ],
    right: [
      { name: 'BST', y: py.bst }, { name: 'HO', y: py.ho }, { name: SW, y: py.sw }, { name: 'LO', y: py.lo }, { name: 'ILIM', y: py.ilim }, { name: 'VCC', y: py.vcc }, { name: 'PGOOD', y: py.pg },
    ],
    top: [{ name: 'VIN', x: 400 }],
    bottom: sq ? [{ name: 'AGND', x: 410 }, { name: 'EP', x: 455 }, { name: 'PGND', x: 500 }] : [{ name: 'AGND', x: 410 }, { name: 'PGND', x: 500 }],
  }, { title: part });
  const val = (k, fallback = null) => (v ? v[k] : fallback);

  // ground: AGND, PGND (and the exposed pad on the SQ33065) joined
  s.wire([410, ic.y + ic.h + 12], [410, GY], [500, GY], [500, ic.y + ic.h + 12]);
  if (sq) s.wire([455, ic.y + ic.h + 12], [455, GY]).dot(455, GY);
  s.ground(455, GY);

  // ---- input rail
  const rail = 40;
  s.port(54, rail, 'VIN', 'in');
  if (v) s.text(10, rail + 26, v.vinText, { cls: 'sch-net', anchor: 'start' });
  s.wire([54, rail], [830, rail]);
  // VIN pin: straight to the rail (LM5145), or through RVIN (SQ33065); CVIN to ground at the pin
  s.dot(400, rail);
  if (sq) {
    s.resistor(400, rail, 400, 100).label(400, 70, 'RVIN', null, 'right');
    s.wire([400, 100], [400, ic.y - 12]);
  } else {
    s.wire([400, rail], [400, ic.y - 12]);
  }
  s.dot(400, 100).wire([400, 100], [320, 100]).capacitor(320, 100, 320, 150).ground(320, 150).label(320, 128, 'CVIN', val('cvin'), 'left');
  // EN/UVLO divider
  s.dot(120, rail).resistor(120, rail, 120, py.en).dot(120, py.en).label(120, 112, sq ? 'REN1' : 'RUV1', val('ruv1'), 'left');
  s.wire([L, py.en], [120, py.en]).resistor(120, py.en, 120, 270).ground(120, 270).label(120, 228, sq ? 'REN2' : 'RUV2', val('ruv2'), 'left');
  // RT and SS/TRK
  s.wire([L, py.rt], [195, py.rt]).resistor(195, py.rt, 195, 305).ground(195, 305).label(195, 265, 'RRT', val('rrt'));
  s.wire([L, py.ss], [270, py.ss]).capacitor(270, py.ss, 270, 300).ground(270, 300).label(270, 292, 'CSS', val('css'));
  // COMP and FB networks
  const xA = 305, xB = 235, xR = 100, xC = 65;
  s.wire([L, py.comp], [xB, py.comp]).dot(xA, py.comp).dot(xB, py.comp);
  s.capacitor(xA, py.comp, xA, py.fb).label(xA, 368, sq ? 'C3' : 'CC2', val('cc2'), 'left');
  s.resistor(xB, py.comp, xB, 365).label(xB, 343, sq ? 'R2' : 'RC1', val('rc1'), 'left');
  s.capacitor(xB, 365, xB, py.fb).label(xB, 379, sq ? 'C2' : 'CC1', val('cc1'), 'left');
  s.wire([L, py.fb], [xC, py.fb]).dot(xA, py.fb).dot(xB, py.fb).dot(xR, py.fb).dot(xC, py.fb);
  s.wire([54, py.comp], [xR, py.comp]).dot(xC, py.comp).dot(xR, py.comp);
  s.port(54, py.comp, 'VOUT', 'in');
  s.resistor(xR, py.comp, xR, py.fb).label(xR, 372, sq ? 'RFB1' : 'RFB1', val('rfb1'), 'right');
  s.resistor(xC, py.comp, xC, 365).label(xC, 358, sq ? 'R1' : 'RC2', val('rc2'), 'left');
  s.capacitor(xC, 365, xC, py.fb).label(xC, 389, sq ? 'C1' : 'CC3', val('cc3'), 'left');
  s.resistor(xR, py.fb, xR, 480).ground(xR, 480).label(xR, 446, 'RFB2', val('rfb2'), 'right');
  // SYNC
  if (sq) {
    s.wire([L, py.syi], [290, py.syi]).resistor(290, py.syi, 220, py.syi).wire([220, py.syi], [200, py.syi]);
    s.port(200, py.syi, 'VCC', 'in').label(255, py.syi, 'RSYNCIN', null, 'above');
  } else {
    s.wire([L, py.syo], [250, py.syo]).port(250, py.syo, 'SYNC', 'in').text(206, py.syo + 22, 'SYNC out', { cls: 'sch-net', anchor: 'start' });
    s.wire([L, py.syi], [250, py.syi]).port(250, py.syi, 'SYNC', 'in').text(206, py.syi + 22, 'SYNC in, 230 kHz', { cls: 'sch-net', anchor: 'start' });
  }

  // ---- power stage (right)
  // bootstrap: CBST (with an optional RBST on the SQ33065) from BST to the SW node
  s.wire([R, py.bst], [600, py.bst]);
  if (sq) {
    s.resistor(600, py.bst, 600, 200).label(600, 190, 'RBST', 'optional', 'right');
    s.wire([600, 200], [600, 215]).capacitor(600, 215, 600, py.sw).label(600, 232, 'CBST', null, 'right');
  } else {
    s.capacitor(600, py.bst, 600, 198).label(600, 188, 'CBST', val('cbst'), 'right');
    s.wire([600, 198], [600, py.sw]);
  }
  // SW node
  s.wire([R, py.sw], [750, py.sw]).dot(600, py.sw).dot(630, py.sw).dot(750, py.sw);
  // HO to the gate of Q1
  s.hwire(py.ho, R, 670, [600]).wire([670, py.ho], [670, 115], [728, 115]);
  s.wire([750, rail], [750, 70]).dot(750, rail).nmosV(750, 70, 160, { flip: true }).wire([750, 160], [750, py.sw]);
  s.label(750, 115, 'Q1', val('q1'), 'right');
  // LO to the gate of Q2
  s.hwire(py.lo, R, 728, [630]).nmosV(750, py.sw, 330, { flip: true }).wire([750, 330], [750, 370]).ground(750, 370);
  s.label(750, 285, 'Q2', val('q2'), 'right');
  // ILIM: RILIM from the SW node, CILIM to ground
  s.wire([630, py.sw], [630, 300]).resistor(630, 300, 630, py.ilim).dot(630, py.ilim).label(630, 322, 'RILIM', val('rilim'), 'right');
  s.wire([R, py.ilim], [630, py.ilim]).dot(590, py.ilim).capacitor(590, py.ilim, 590, 370).ground(590, 370).label(590, 355, 'CILIM', val('cilim'), 'right');
  // VCC: CVCC to ground, and the pull-up for PGOOD
  s.wire([R, py.vcc], [670, py.vcc]).dot(600, py.vcc).dot(670, py.vcc).capacitor(600, py.vcc, 600, 455).ground(600, 455).label(600, 437, 'CVCC', val('cvcc'), 'right');
  s.resistor(670, py.vcc, 670, py.pg).dot(670, py.pg).label(670, 455, sq ? 'RPGOOD' : 'RPG', val('rpg'), 'right');
  s.wire([R, py.pg], [730, py.pg]);
  s.port(730, py.pg, 'PGOOD', 'out');
  // inductor and output
  s.hwire(py.sw, 750, 900, [830]);
  s.dot(830, rail).capacitor(830, rail, 830, GY).ground(830, GY).label(830, 300, 'CIN', val('cin'), 'right');
  s.inductor(900, py.sw, 1000, py.sw).label(950, py.sw, 'LF', val('lf'), 'above');
  const xo = 1030;
  s.wire([1000, py.sw], [sq ? xo + 40 : 1120, py.sw]).dot(xo, py.sw).capacitor(xo, py.sw, xo, GY).ground(xo, GY).label(xo, 300, 'COUT', val('cout'), 'left');
  if (sq) {
    s.port(xo + 40, py.sw, 'VOUT', 'out');
  } else {
    s.dot(1090, py.sw).capacitor(1090, py.sw, 1090, GY, { polarized: true }).ground(1090, GY).label(1090, 300, 'CBULK', val('cbulk'), 'right');
    s.port(1120, py.sw, 'VOUT', 'out').text(1166, py.sw + 26, '5 V, 20 A', { cls: 'sch-net', anchor: 'end' });
  }
  return s;
}

export function syncBuckLm5145({ id, part = 'LM5145' }) {
  return controllerBuck({
    id,
    part,
    variant: 'ti',
    v: {
      vinText: '7 V to 72 V', cvin: '0.1 µF', ruv1: '49.9 kΩ', ruv2: '11.3 kΩ', rrt: '49.9 kΩ', css: '47 nF', cc2: '150 pF', rc1: '11 kΩ', cc1: '4.7 nF', rfb1: '23.2 kΩ', rc2: '1 kΩ', cc3: '1.8 nF', rfb2: '4.42 kΩ',
      cbst: '0.1 µF', q1: '12 mΩ', q2: '4 mΩ', rilim: '422 Ω', cilim: '15 pF', cvcc: '2.2 µF', rpg: '20 kΩ', cin: '4.7 µF ×7', lf: '3.3 µH', cout: '47 µF ×7', cbulk: '220 µF',
    },
  });
}
