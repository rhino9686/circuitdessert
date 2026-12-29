// Schematics for the "Boost your knowledge" recipe: a guide to step-up converter design with Silergy parts. Our own designs,
// not datasheet figures. boostBasics is the textbook boost power stage. boostGuideBoardA is a 2S Li-ion board with two
// converters on one input: an SY2A29117 making 12 V (it follows the SY2A29117 typical application, see designs-sy2a29117.mjs)
// and an SY21225 making 24 V (it follows the SY21225 typical design, see designs-sy21225.mjs). boostGuideBoardB is an SY7070B
// running a 2.8 V rail from one AA NiMH cell (it follows the SY7070B typical application, see designs-sy7070b.mjs).
// The values are the ones chosen in the recipe.
import { Sheet, refMarkup } from './lib.mjs';

/** Fuse: a small box with a line through it, horizontal between x1 and x2. */
function fuse(s, x1, x2, y) {
  const c = (x1 + x2) / 2;
  s.wire([x1, y], [c - 15, y]).wire([c + 15, y], [x2, y]);
  s.add(`<rect class="sch-w" x="${c - 15}" y="${y - 6}" width="30" height="12" fill="none"/>`);
  s.wire([c - 15, y], [c + 15, y]);
}

/** Battery or cell, vertical, + at the top (ty) and − at the bottom (by): a long and a short plate. */
function cell(s, x, ty, by) {
  const m = (ty + by) / 2;
  s.wire([x, ty], [x, m - 5]).wire([x, m + 5], [x, by]);
  s.wire([x - 16, m - 5], [x + 16, m - 5]).wire([x - 8, m + 5], [x + 8, m + 5]);
  s.text(x - 20, m - 8, '+', { cls: 'sch-ref', anchor: 'end' });
}

/** A signal that ends at a small open circle, with a name beside it (left of the circle). */
function signalEnd(s, x, y, name) {
  s.add(`<circle class="sch-w" cx="${x}" cy="${y}" r="3.5"/>`);
  s.text(x - 8, y + 4, name, { cls: 'sch-val', anchor: 'end' });
}

/** The textbook boost: inductor from VIN to the switch node, a low-side switch, a diode to the output, COUT and a load. */
export function boostBasics({ id }) {
  const s = new Sheet(720, 290, {
    id,
    top: 20,
    title: 'Boost converter power stage',
    desc:
      'The basic boost converter. The input VIN has an input capacitor CIN to ground and feeds the inductor L, whose other end is the switch node SW. ' +
      'An N-channel switch Q from SW to ground is turned on and off by the controller (gate drive). A diode D runs from SW (anode) to the output VOUT (cathode). ' +
      'VOUT has the output capacitor COUT and the load RLOAD to ground. In a synchronous converter a second switch replaces the diode.',
  });
  const y = 90, gy = 250;
  s.port(60, y, 'VIN', 'in').wire([60, y], [200, y]);
  s.dot(120, y).capacitor(120, y, 120, 170).ground(120, 170).label(120, 140, 'CIN', '', 'left');
  s.inductor(200, y, 300, y).label(250, y, 'L', 'stores energy', 'above');
  s.wire([300, y], [380, y]).dot(340, y);
  s.text(340, y - 12, 'SW', { cls: 'sch-net', anchor: 'middle' });
  s.wire([340, y], [340, 140]).nmosV(340, 140, 200, { flip: true }).wire([340, 200], [340, gy - 20]).ground(340, gy - 20);
  s.wire([318, 170], [270, 170]);
  signalEnd(s, 266, 170, 'gate drive');
  s.text(360, 175, refMarkup('Q'), { cls: 'sch-ref', anchor: 'start', raw: true });
  s.diode(380, y, 460, y).label(420, y, 'D', '', 'above');
  s.wire([460, y], [660, y]).port(660, y, 'VOUT', 'out');
  s.dot(520, y).capacitor(520, y, 520, 170).ground(520, 170).label(520, 140, 'COUT', '', 'right');
  s.dot(610, y).resistor(610, y, 610, 170).ground(610, 170).label(610, 140, 'RLOAD', '', 'right');
  return s;
}

const AVAL = {
  // input
  f1: '12 A', cbulk: '220 µF, 16 V',
  // 12 V: SY2A29117
  cin1: '22 µF, 25 V', csvin1: '2.2 µF', l1: '4.7 µH', cbs1: '100 nF', cvcc: '1 µF', cbd1: '2 × 22 µF, 25 V', cout1: '2 × 22 µF, 25 V',
  r1: '200 kΩ', r2: '18.2 kΩ', css: '10 nF', rilim: '180 kΩ', rz1: '47 kΩ', cz1: '6.8 nF', ren1: '1 MΩ',
  // 24 V: SY21225
  cin2: '22 µF, 25 V', rsvin: '10 Ω', csvin2: '2.2 µF', l2: '6.8 µH', cbs2: '100 nF', cbd2: '2 × 10 µF, 50 V', cout2: '2 × 10 µF, 50 V',
  r3: '230 kΩ', r4: '10 kΩ', rpg: '100 kΩ', ren2: '1 MΩ', rz2: '56 kΩ', cz2: '8.2 nF', rfs: '240 kΩ', rlim: '20 kΩ', clim: '10 pF',
};

/** Board A: a 2S Li-ion pack feeding an SY2A29117 (12 V) and an SY21225 (24 V). */
export function boostGuideBoardA({ id, v = {} }) {
  const val = { ...AVAL, ...v };
  const BY = 560; // the 24 V section starts here
  const s = new Sheet(1060, BY + 560, {
    top: 20,
    id,
    title: 'Board A: 2S Li-ion to 12 V and 24 V with an SY2A29117 and an SY21225',
    desc:
      `A 2S lithium-ion pack on connector J1 feeds, through a ${val.f1} fuse F1, the VBAT node, which has a ${val.cbulk} electrolytic capacitor CBULK and the input capacitor CIN1 (${val.cin1}) to ground. ` +
      `Top section, the 12 V converter U1, an SY2A29117: VBAT goes to its SVIN pin, with CSVIN1 (${val.csvin1}) to ground, and through the ${val.l1} inductor L1 to its LX pin. CBS1 (${val.cbs1}) connects BS to LX. ` +
      `BD has CBD1 (${val.cbd1}) to ground. OUT is the 12 V output, with COUT1 (${val.cout1}) to ground and the feedback divider R1 (${val.r1}) from OUT to FB and R2 (${val.r2}) from FB to FGND. ` +
      `COMP has RZ1 (${val.rz1}) in series with CZ1 (${val.cz1}) to ground, VCC has CVCC (${val.cvcc}), SS has CSS (${val.css}) and ILIM has RILIM (${val.rilim}) to ground. ` +
      `EN1 comes from the controller and has REN1 (${val.ren1}) to ground. BAT, PGND and SGND go to ground. ` +
      `Bottom section, the 24 V converter U2, an SY21225, on the same VBAT net: CIN2 (${val.cin2}) to ground, the ${val.l2} inductor L2 from VBAT to LX, and RSVIN (${val.rsvin}) from VBAT to SVIN with CSVIN2 (${val.csvin2}) to ground. CBS2 (${val.cbs2}) connects BS to LX. ` +
      `EN2 comes from the controller and has REN2 (${val.ren2}) to ground. RPG (${val.rpg}) pulls PG up to VLOGIC, the controller's logic supply, and PG goes to the controller. ` +
      `COMP has RZ2 (${val.rz2}) in series with CZ2 (${val.cz2}) to ground, FS has RFS (${val.rfs}) to ground, and ILIM has RLIM (${val.rlim}) in parallel with CLIM (${val.clim}) to ground. ` +
      `BD has CBD2 (${val.cbd2}) to ground. OUT is the 24 V output, with COUT2 (${val.cout2}) to ground and the feedback divider R3 (${val.r3}) from OUT to FB and R4 (${val.r4}) from FB to ground. SGND and PGND go to ground.`,
  });

  s.text(40, 40, 'Input and 12 V converter', { cls: 'sch-net', anchor: 'start' });
  drawA12(s, val);
  s.add(`<g transform="translate(0 ${BY})">`);
  s.text(40, 40, '24 V converter (same VBAT net)', { cls: 'sch-net', anchor: 'start' });
  drawA24(s, val);
  s.add('</g>');
  return s;
}

function drawA12(s, val) {
  const ic = { x: 480, y: 110, w: 200, h: 290 };
  const lx = ic.x - 12, rx = ic.x + ic.w + 12, ty = ic.y - 12, by = ic.y + ic.h + 12;
  const yLX = 150, ySVIN = 200, yCOMP = 300, yVCC = 350;
  const yOUT = 150, yFB = 200, yFGND = 250, ySS = 310, yILIM = 360;
  const xBS = 530, xBD = 630, xEN = 510, xBAT = 560, xPGND = 610, xSGND = 650;
  s.ic(ic.x, ic.y, ic.w, ic.h, {
    left: [{ name: 'LX', y: yLX }, { name: 'SVIN', y: ySVIN }, { name: 'COMP', y: yCOMP }, { name: 'VCC', y: yVCC }],
    right: [{ name: 'OUT', y: yOUT }, { name: 'FB', y: yFB }, { name: 'FGND', y: yFGND }, { name: 'SS', y: ySS }, { name: 'ILIM', y: yILIM }],
    top: [{ name: 'BS', x: xBS }, { name: 'BD', x: xBD }],
    bottom: [{ name: 'EN', x: xEN }, { name: 'BAT', x: xBAT }, { name: 'PGND', x: xPGND }, { name: 'SGND', x: xSGND }],
  }, { title: 'SY2A29117', subtitle: 'U1, 12 V' });

  // ---- pack on J1, fuse, VBAT with CBULK and CIN1, SVIN tap with CSVIN1, inductor to LX
  const cx = 60;
  s.wire([cx, yLX], [cx, 185]);
  cell(s, cx, 185, 215);
  s.wire([cx, 215], [cx, 240]).ground(cx, 240);
  s.text(cx - 16, 285, refMarkup('J1'), { cls: 'sch-ref', anchor: 'start', raw: true });
  s.text(cx - 16, 299, '2S Li-ion pack', { cls: 'sch-val', anchor: 'start' }).text(cx - 16, 312, '6.0–8.4 V', { cls: 'sch-val', anchor: 'start' });
  fuse(s, cx, 150, yLX);
  s.label(105, yLX, 'F1', val.f1, 'above');
  const cbX = 190, cinX = 230, svX = 330, csvX = 380, lA = 350, lB = 430, bsX = 455;
  s.text(165, yLX - 8, 'VBAT', { cls: 'sch-net', anchor: 'middle' });
  s.wire([150, yLX], [lA, yLX]);
  s.dot(cbX, yLX).capacitor(cbX, yLX, cbX, 205, { polarized: true }).ground(cbX, 205).label(cbX, 240, 'CBULK', val.cbulk, 'right');
  s.dot(cinX, yLX).capacitor(cinX, yLX, cinX, 205).ground(cinX, 205);
  s.label(cinX, 180, 'CIN1', val.cin1, 'right');
  s.dot(svX, yLX).wire([svX, yLX], [svX, ySVIN], [lx, ySVIN]);
  s.dot(csvX, ySVIN).capacitor(csvX, ySVIN, csvX, 255).ground(csvX, 255).label(csvX, 230, 'CSVIN1', val.csvin1, 'right');
  s.inductor(lA, yLX, lB, yLX).label((lA + lB) / 2, yLX, 'L1', val.l1, 'above');
  s.wire([lB, yLX], [lx, yLX]).dot(bsX, yLX);
  s.wire([xBS, ty], [xBS, 70]).capacitor(xBS, 70, bsX, 70).wire([bsX, 70], [bsX, yLX]).label((xBS + bsX) / 2, 70, 'CBS1', val.cbs1, 'above');

  // ---- COMP network and VCC capacitor
  const rzX = 250, cvX = 400;
  s.wire([lx, yCOMP], [rzX, yCOMP]).resistor(rzX, yCOMP, rzX, 365).label(rzX, 335, 'RZ1', val.rz1, 'left');
  s.capacitor(rzX, 365, rzX, 415).ground(rzX, 415).label(rzX, 392, 'CZ1', val.cz1, 'left');
  s.wire([lx, yVCC], [cvX, yVCC]).capacitor(cvX, yVCC, cvX, 400).ground(cvX, 400).label(cvX, 377, 'CVCC', val.cvcc, 'left');

  // ---- bottom pins: EN from the controller with its pull-down, BAT and grounds
  const renX = 440, enY = 460;
  s.wire([xEN, by], [xEN, enY], [330, enY]).port(330, enY, 'EN1', 'in').text(240, enY + 26, 'from controller', { cls: 'sch-net', anchor: 'start' });
  s.dot(renX, enY).resistor(renX, enY, renX, 520).ground(renX, 520).label(renX, 490, 'REN1', val.ren1, 'left');
  s.wire([xBAT, by], [xBAT, 440]).ground(xBAT, 440);
  s.wire([xPGND, by], [xPGND, 440], [xSGND, 440], [xSGND, by]).ground(630, 440);

  // ---- BD capacitor, OUT = 12 V with COUT1 and the feedback divider
  const cbdX = 760, r1X = 790, coutX = 880, voX = 980;
  s.wire([xBD, ty], [xBD, 60], [cbdX, 60]).capacitor(cbdX, 60, cbdX, 110).ground(cbdX, 110).label(cbdX, 85, 'CBD1', val.cbd1, 'right');
  s.wire([rx, yOUT], [voX, yOUT]).port(voX, yOUT, '12 V', 'out');
  s.dot(r1X, yOUT).resistor(r1X, yOUT, r1X, yFB).label(r1X, 175, 'R1', val.r1, 'right');
  s.dot(r1X, yFB).wire([rx, yFB], [r1X, yFB]);
  s.resistor(r1X, yFB, r1X, yFGND).label(r1X, 225, 'R2', val.r2, 'right').wire([r1X, yFGND], [rx, yFGND]);
  s.dot(coutX, yOUT).capacitor(coutX, yOUT, coutX, 205).ground(coutX, 205).label(coutX, 180, 'COUT1', val.cout1, 'right');

  // ---- soft start and current-limit resistor
  const rlX = 760, cssX = 860;
  s.wire([rx, ySS], [cssX, ySS]).capacitor(cssX, ySS, cssX, 365).ground(cssX, 365).label(cssX, 338, 'CSS', val.css, 'right');
  s.wire([rx, yILIM], [rlX, yILIM]).resistor(rlX, yILIM, rlX, 415).ground(rlX, 415).label(rlX, 385, 'RILIM', val.rilim, 'left');
}

function drawA24(s, val) {
  const ic = { x: 560, y: 120, w: 200, h: 360 };
  const lx = ic.x - 12, rx = ic.x + ic.w + 12, by = ic.y + ic.h + 12;
  const ySVIN = 160, yEN = 235, yPG = 300, yCOMP = 345, yFS = 390, yILIM = 435; // left pins
  const yLX = 160, yBS = 215, yBD = 290, yOUT = 360, yFB = 420; // right pins
  const xSGND = 640, xPGND = 700;
  const rail = 90;
  s.ic(ic.x, ic.y, ic.w, ic.h, {
    left: [{ name: 'SVIN', y: ySVIN }, { name: 'EN', y: yEN }, { name: 'PG', y: yPG }, { name: 'COMP', y: yCOMP }, { name: 'FS', y: yFS }, { name: 'ILIM', y: yILIM }],
    right: [{ name: 'LX', y: yLX }, { name: 'BS', y: yBS }, { name: 'BD', y: yBD }, { name: 'OUT', y: yOUT }, { name: 'FB', y: yFB }],
    bottom: [{ name: 'SGND', x: xSGND }, { name: 'PGND', x: xPGND }],
  }, { title: 'SY21225', subtitle: 'U2, 24 V' });

  // ---- VBAT rail, CIN2, then L2 to LX and the bootstrap capacitor
  s.port(70, rail, 'VBAT', 'in');
  s.wire([70, rail], [610, rail]);
  s.dot(120, rail).capacitor(120, rail, 120, 165).ground(120, 165).label(120, 128, 'CIN2', val.cin2, 'right');
  s.inductor(610, rail, 700, rail).label(655, rail, 'L2', val.l2, 'above');
  s.wire([700, rail], [800, rail], [800, yLX]).dot(800, yLX).wire([800, yLX], [rx, yLX]);
  s.capacitor(800, yLX, 800, yBS).label(800, 188, 'CBS2', val.cbs2, 'right').wire([800, yBS], [rx, yBS]);

  // ---- SVIN: RSVIN from VBAT, CSVIN2 to ground
  s.dot(500, rail).resistor(500, rail, 500, 135).label(500, 112, 'RSVIN', val.rsvin, 'left');
  s.wire([500, 135], [500, ySVIN], [lx, ySVIN]).dot(500, ySVIN);
  s.capacitor(500, ySVIN, 500, 195).ground(500, 195).label(500, 178, 'CSVIN2', val.csvin2, 'left');

  // ---- PG: RPG pull-up from VBAT, signal to the controller
  const pgX = 420;
  s.port(380, 130, 'VLOGIC', 'in', 60).wire([380, 130], [pgX, 130]);
  s.resistor(pgX, 130, pgX, 200).label(pgX, 170, 'RPG', val.rpg, 'left');
  s.wire([pgX, 200], [pgX, yPG]).dot(pgX, yPG).wire([lx, yPG], [300, yPG]);
  signalEnd(s, 296, yPG, 'PG to controller');

  // ---- EN from the controller, REN2 to ground (hops over the PG pull-up)
  const renX = 130;
  s.port(70, yEN, 'EN2', 'in');
  s.hwire(yEN, 70, lx, [pgX]);
  s.dot(renX, yEN).resistor(renX, yEN, renX, 275).ground(renX, 275).label(renX, 258, 'REN2', val.ren2, 'right');

  // ---- COMP: RZ2 in series with CZ2 to ground
  s.wire([lx, yCOMP], [150, yCOMP]);
  s.resistor(150, yCOMP, 150, 395).label(150, 370, 'RZ2', val.rz2, 'left');
  s.capacitor(150, 395, 150, 440).ground(150, 440).label(150, 418, 'CZ2', val.cz2, 'left');

  // ---- FS: RFS to ground
  s.wire([lx, yFS], [260, yFS]).resistor(260, yFS, 260, 470).ground(260, 470).label(260, 430, 'RFS', val.rfs, 'right');

  // ---- ILIM: RLIM in parallel with CLIM to ground
  s.wire([lx, yILIM], [430, yILIM]).dot(430, yILIM).resistor(430, yILIM, 430, 490).label(430, 462, 'RLIM', val.rlim, 'right');
  s.wire([430, yILIM], [360, yILIM]).capacitor(360, yILIM, 360, 490).label(360, 462, 'CLIM', val.clim, 'left');
  s.wire([360, 490], [430, 490]).dot(430, 490).ground(430, 490);

  // ---- BD: CBD2 to ground
  s.wire([rx, yBD], [860, yBD]).capacitor(860, yBD, 860, 335).ground(860, 335).label(860, 312, 'CBD2', val.cbd2, 'right');

  // ---- OUT: 24 V, COUT2 and the feedback divider
  s.wire([rx, yOUT], [990, yOUT]).port(990, yOUT, '24 V', 'out');
  s.dot(830, yOUT).resistor(830, yOUT, 830, yFB).label(830, 390, 'R3', val.r3, 'left');
  s.dot(830, yFB).wire([rx, yFB], [830, yFB]);
  s.resistor(830, yFB, 830, 485).ground(830, 485).label(830, 452, 'R4', val.r4, 'left');
  s.dot(900, yOUT).capacitor(900, yOUT, 900, 435).ground(900, 435).label(900, 398, 'COUT2', val.cout2, 'right');

  // ---- grounds
  s.wire([xSGND, by], [xSGND, 515], [xPGND, 515], [xPGND, by]).ground(670, 515);
}

/** Board B: an SY7070B running a 2.8 V rail from one AA NiMH cell, EN tied to the input so it is always on. */
export function boostGuideBoardB({ id, v = {} }) {
  const val = { cin: '10 µF', l: '4.7 µH', cout: '22 µF, 6.3 V', ...v };
  const s = new Sheet(700, 300, {
    id,
    top: 10,
    title: 'Board B: one AA NiMH cell to 2.8 V with an SY7070B',
    desc:
      `One AA NiMH cell in holder BT1 feeds the VIN node, which has a ${val.cin} capacitor CIN to ground and goes to the IN pin of the SY7070B U3. ` +
      `A ${val.l} inductor L runs from VIN to the LX pin. The EN pin is tied to VIN, so the converter is always on. ` +
      `The VOUT pin is the 2.8 V output, with COUT (${val.cout}) to ground, and the GND pin goes to ground.`,
  });
  const ic = { x: 330, y: 100, w: 150, h: 160 };
  const lx = ic.x - 12, rx = ic.x + ic.w + 12;
  const pin = { in: 130, en: 180, gnd: 230 };
  const right = { lx: 130, vout: 180 };
  s.ic(ic.x, ic.y, ic.w, ic.h, {
    left: [{ name: 'IN', y: pin.in }, { name: 'EN', y: pin.en }, { name: 'GND', y: pin.gnd }],
    right: [{ name: 'LX', y: right.lx }, { name: 'VOUT', y: right.vout }],
  });
  s.text(ic.x + ic.w / 2, 214, 'SY7070B', { cls: 'sch-ictitle', anchor: 'middle' });
  s.text(ic.x + ic.w / 2, 230, 'U1', { cls: 'sch-val', anchor: 'middle' });

  // cell, VIN rail, CIN and ground
  const bx = 50;
  s.wire([bx, pin.in], [bx, 165]);
  cell(s, bx, 165, 195);
  s.wire([bx, 195], [bx, pin.gnd]);
  s.text(bx + 22, 176, 'BT1', { cls: 'sch-ref', anchor: 'start' }).text(bx + 22, 190, 'AA NiMH', { cls: 'sch-val', anchor: 'start' });
  s.text(bx + 22, 203, '1.0–1.4 V', { cls: 'sch-val', anchor: 'start' });
  s.wire([bx, pin.in], [lx, pin.in]);
  s.text(140, pin.in - 8, 'VIN', { cls: 'sch-net', anchor: 'middle' });
  s.dot(170, pin.in).capacitor(170, pin.in, 170, pin.gnd).label(170, 180, 'CIN', val.cin, 'right');
  s.wire([bx, pin.gnd], [lx, pin.gnd]).dot(170, pin.gnd).ground(110, pin.gnd);
  s.dot(110, pin.gnd);

  // EN tied to VIN
  s.dot(270, pin.in).wire([270, pin.in], [270, pin.en], [lx, pin.en]);

  // inductor from VIN up and over to LX
  s.dot(240, pin.in).wire([240, pin.in], [240, 60], [320, 60]).inductor(320, 60, 400, 60).label(360, 60, 'L', val.l, 'above');
  s.wire([400, 60], [520, 60], [520, right.lx], [rx, right.lx]);

  // output
  s.wire([rx, right.vout], [620, right.vout]).port(620, right.vout, '2.8 V', 'out');
  s.dot(570, right.vout).capacitor(570, right.vout, 570, 240).ground(570, 240).label(570, 214, 'COUT', val.cout, 'right');
  return s;
}
