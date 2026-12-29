// Schematic for the "two-motor tank drive with two SY67134 H-bridges" recipe: a hypothetical design of our own, not a datasheet figure.
// Each channel is the SY67134 typical application (see designs-sy67134.mjs) with values chosen in the recipe. The motor supply VM and the
// reference voltage VREF are drawn as net flags; drawPower draws what makes them, below the channels on the same sheet.
import { Sheet, refMarkup } from './lib.mjs';

export function sy67134TankDrive({ id, part, v = {} }) {
  const val = { vm: 'VM', cbulk: '100 µF', cvm: '10 µF', cref: '0.1 µF', rsense: '50 mΩ', ...v };
  const CH = 340; // vertical distance between the two channels
  const PY = 770; // the power section starts here, below the two channels
  const pv = { ...PVAL, ...(v.power || {}) };
  const s = new Sheet(1060, PY + 760, {
    top: 60,
    id,
    title: `${part} two-motor drive with its battery, boost and reference`,
    desc:
      `Two ${part} H-bridge motor drivers, one for each motor of a tracked robot. Each driver has its VM pin on the shared motor supply net VM, with a ${val.cbulk} electrolytic capacitor CBULK and a ${val.cvm} ceramic capacitor CVM from VM to ground. ` +
      `The VREF pins of both drivers go to one shared reference voltage net VREF, and each has its own ${val.cref} capacitor CREF to ground. IN1 and IN2 of each driver come from a controller (nets IN1L and IN2L for the left driver U1, IN1R and IN2R for the right driver U2). ` +
      `A brushed DC motor connects between OUT1 and OUT2 of each driver (M1 on the left, M2 on the right). ISEN of each driver goes to ground through a ${val.rsense} current-sense resistor (RSENSE1 and RSENSE2). Below the two channels is the power section. ` + powerDesc(pv),
  });

  const ic = { x: 300, w: 170, h: 250 };
  const channels = [
    { n: 1, oy: 0, side: 'L', who: 'Left motor' },
    { n: 2, oy: CH, side: 'R', who: 'Right motor' },
  ];

  for (const { n, oy, side, who } of channels) {
    const Y = (y) => y + oy;
    const icy = Y(90);
    const lx = ic.x - 12;
    const rx = ic.x + ic.w + 12;
    const yVM = Y(120), yGND = Y(170), yIN1 = Y(225), yIN2 = Y(260), yVREF = Y(310);
    const yOUT1 = Y(120), yOUT2 = Y(260), yISEN = Y(310);

    s.ic(ic.x, icy, ic.w, ic.h, {
      left: [{ name: 'VM', y: yVM }, { name: 'GND', y: yGND }, { name: 'IN1', y: yIN1 }, { name: 'IN2', y: yIN2 }, { name: 'VREF', y: yVREF }],
      right: [{ name: 'OUT1', y: yOUT1 }, { name: 'OUT2', y: yOUT2 }, { name: 'ISEN', y: yISEN }],
    }, { title: part, subtitle: `U${n}, ${who.toLowerCase()}` });

    // ---- supply: VM flag, bulk and ceramic capacitors from VM to the GND pin, GND to ground
    const cbX = 150, cvX = 220;
    s.port(50, yVM, val.vm, 'in');
    s.wire([50, yVM], [lx, yVM]);
    s.dot(cbX, yVM).capacitor(cbX, yVM, cbX, yGND, { polarized: true }).label(cbX, Y(156), `CBULK${n}`, val.cbulk, 'left');
    s.dot(cvX, yVM).capacitor(cvX, yVM, cvX, yGND).label(cvX, Y(145), `CVM${n}`, val.cvm, 'right');
    s.wire([cbX, yGND], [lx, yGND]).dot(cvX, yGND).ground(cbX, yGND);

    // ---- logic inputs from the controller
    for (const [name, y] of [[`IN1${side}`, yIN1], [`IN2${side}`, yIN2]]) s.port(50, y, name, 'in').wire([50, y], [lx, y]);

    // ---- reference: shared VREF net, CREF to ground
    const crX = 190;
    s.port(50, yVREF, 'VREF', 'in');
    s.wire([50, yVREF], [lx, yVREF]).dot(crX, yVREF).capacitor(crX, yVREF, crX, Y(360)).ground(crX, Y(360)).label(crX, Y(336), `CREF${n}`, val.cref, 'right');

    // ---- motor between OUT1 and OUT2
    const mx = 600, my = Y(190), mr = 30;
    s.wire([rx, yOUT1], [mx, yOUT1], [mx, my - mr]);
    s.wire([rx, yOUT2], [mx, yOUT2], [mx, my + mr]);
    s.add(`<circle class="sch-w" cx="${mx}" cy="${my}" r="${mr}"/>`);
    s.text(mx, my + 5, `M${n}`, { cls: 'sch-ictitle', anchor: 'middle' });
    s.text(mx + mr + 10, my + 5, who, { cls: 'sch-val', anchor: 'start' });

    // ---- current sense: ISEN through RSENSE to ground
    const rsX = 540;
    s.wire([rx, yISEN], [rsX, yISEN]).resistor(rsX, yISEN, rsX, Y(370)).ground(rsX, Y(370));
    s.text(rsX + 16, Y(336), refMarkup(`RSENSE${n}`), { cls: 'sch-ref', anchor: 'start', raw: true }).text(rsX + 16, Y(349), val.rsense, { cls: 'sch-val', anchor: 'start' });
  }
  s.add(`<g transform="translate(0 ${PY})">`);
  s.text(40, 60, 'Power: battery, 12 V boost and reference', { cls: 'sch-net', anchor: 'start' });
  drawPower(s, pv);
  s.add('</g>');
  return s;
}

const PVAL = {
  f1: '15 A', cin: '2 × 22 µF', csvin: '2.2 µF', l: '2.2 µH', cbs: '100 nF', cvcc: '1 µF', cbd: '22 µF', cout: '2 × 22 µF',
  r1: '200 kΩ', r2: '18.2 kΩ', css: '22 nF', rilim: '80.6 kΩ', rz: '47 kΩ', cz: '22 nF', ren: '1 MΩ', tvs: 'SMBJ13A',
  cl1: '1 µF', cl2: '4.7 µF', rref1: '5.62 kΩ', rref2: '1 kΩ',
};

function powerDesc(val) {
  return (
    `A one-cell lithium-ion battery on connector J1 feeds, through a ${val.f1} fuse F1, the VBAT node, which has input capacitors CIN (${val.cin}) to ground. ` +
    `VBAT goes to the SVIN pin of the SY2A29117 boost U3, with CSVIN (${val.csvin}) to ground, and through the ${val.l} inductor L1 to its LX pin. A ${val.cbs} bootstrap capacitor CBS connects BS to LX. ` +
    `BD has CBD (${val.cbd}) to ground. OUT is the 12 V motor rail VM, with COUT (${val.cout}) to ground, a ${val.tvs} TVS diode D1 from VM to ground, and the feedback divider RFB1 (${val.r1}) from OUT to FB and RFB2 (${val.r2}) from FB to FGND. ` +
    `COMP has RZ (${val.rz}) in series with CZ (${val.cz}) to ground, VCC has CVCC (${val.cvcc}), SS has CSS (${val.css}) and ILIM has RILIM (${val.rilim}) to ground. ` +
    `EN comes from the controller and has REN (${val.ren}) to ground. BAT, PGND and SGND go to ground. ` +
    `Below, the SA21340I LDO U4 takes VM on its IN pin, with CLDO1 (${val.cl1}) to ground, and makes 3.3 V on OUT, with CLDO2 (${val.cl2}) to ground. ` +
    `A divider of RREF1 (${val.rref1}) from 3.3 V to the VREF net and RREF2 (${val.rref2}) from VREF to ground makes the drivers' reference voltage VREF, about 0.5 V.`
  );
}

/** Fuse: a small box with a line through it, horizontal between x1 and x2. */
function fuse(s, x1, x2, y) {
  const c = (x1 + x2) / 2;
  s.wire([x1, y], [c - 15, y]).wire([c + 15, y], [x2, y]);
  s.add(`<rect class="sch-w" x="${c - 15}" y="${y - 6}" width="30" height="12" fill="none"/>`);
  s.wire([c - 15, y], [c + 15, y]);
}

// Power section of the same recipe: a 1S Li-ion cell, an SY2A29117 boost to the 12 V motor rail VM, and an SA21340I
// 3.3 V LDO with a divider that makes VREF. Our own design; the boost follows the SY2A29117 typical application
// (see designs-sy2a29117.mjs) and the LDO the SA21340I one, with values chosen in the recipe.
function drawPower(s, val) {
  // ---------------------------------------------------------------- boost U3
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
  }, { title: 'SY2A29117', subtitle: 'U3, 12 V boost' });

  // ---- cell on J1, fuse, VBAT with CIN, SVIN tap with CSVIN, inductor to LX
  const cx = 40;
  s.wire([cx, yLX], [cx, 194]);
  s.add(`<path class="sch-w" d="M${cx - 16} 194 L${cx + 16} 194"/>`).add(`<path class="sch-w" d="M${cx - 8} 204 L${cx + 8} 204"/>`);
  s.wire([cx, 204], [cx, 240]).ground(cx, 240);
  s.text(cx + 20, 196, refMarkup('J1'), { cls: 'sch-ref', anchor: 'start', raw: true }).text(cx + 20, 210, '1S Li-ion', { cls: 'sch-val', anchor: 'start' });
  fuse(s, cx, 150, yLX);
  s.label(110, yLX, 'F1', val.f1, 'above');
  const cinX = 190, svX = 250, lA = 320, lB = 400, bsX = 440;
  s.text(165, yLX - 8, 'VBAT', { cls: 'sch-net', anchor: 'middle' });
  s.wire([150, yLX], [lA, yLX]);
  s.dot(cinX, yLX).capacitor(cinX, yLX, cinX, 205).ground(cinX, 205).label(cinX, 180, 'CIN', val.cin, 'left');
  s.dot(svX, yLX).wire([svX, yLX], [svX, ySVIN], [lx, ySVIN]);
  s.dot(svX + 60, ySVIN).capacitor(svX + 60, ySVIN, svX + 60, 255).ground(svX + 60, 255).label(svX + 60, 230, 'CSVIN', val.csvin, 'right');
  s.inductor(lA, yLX, lB, yLX).label((lA + lB) / 2, yLX, 'L1', val.l, 'above');
  s.wire([lB, yLX], [lx, yLX]).dot(bsX, yLX);
  s.wire([xBS, ty], [xBS, 70]).capacitor(xBS, 70, bsX, 70).wire([bsX, 70], [bsX, yLX]).label((xBS + bsX) / 2, 70, 'CBS', val.cbs, 'above');

  // ---- COMP network and VCC capacitor
  const rzX = 240, cvX = 380;
  s.wire([lx, yCOMP], [rzX, yCOMP]).resistor(rzX, yCOMP, rzX, 365).label(rzX, 335, 'RZ', val.rz, 'left');
  s.capacitor(rzX, 365, rzX, 415).ground(rzX, 415).label(rzX, 392, 'CZ', val.cz, 'left');
  s.wire([lx, yVCC], [cvX, yVCC]).capacitor(cvX, yVCC, cvX, 400).ground(cvX, 400).label(cvX, 377, 'CVCC', val.cvcc, 'left');

  // ---- bottom pins: EN from the controller with its pull-down, BAT and grounds
  const renX = 440, enY = 460;
  s.wire([xEN, by], [xEN, enY], [330, enY]).port(330, enY, 'EN', 'in').text(250, enY - 14, 'from controller', { cls: 'sch-net', anchor: 'start' });
  s.dot(renX, enY).resistor(renX, enY, renX, 520).ground(renX, 520).label(renX, 490, 'REN', val.ren, 'left');
  s.wire([xBAT, by], [xBAT, 440]).ground(xBAT, 440);
  s.wire([xPGND, by], [xPGND, 440], [xSGND, 440], [xSGND, by]).ground(630, 440);

  // ---- BD capacitor, OUT = VM with COUT, feedback divider and TVS
  const cbdX = 760, r1X = 790, coutX = 870, tvsX = 970, vmX = 1005;
  s.wire([xBD, ty], [xBD, 60], [cbdX, 60]).capacitor(cbdX, 60, cbdX, 110).ground(cbdX, 110).label(cbdX, 85, 'CBD', val.cbd, 'right');
  s.wire([rx, yOUT], [vmX, yOUT]).port(vmX, yOUT, 'VM', 'out');
  s.text(vmX + 4, yOUT + 26, '12 V', { cls: 'sch-net', anchor: 'start' });
  s.dot(r1X, yOUT).resistor(r1X, yOUT, r1X, yFB).label(r1X, 175, 'RFB1', val.r1, 'right');
  s.dot(r1X, yFB).wire([rx, yFB], [r1X, yFB]);
  s.resistor(r1X, yFB, r1X, yFGND).label(r1X, 225, 'RFB2', val.r2, 'right').wire([r1X, yFGND], [rx, yFGND]);
  s.dot(coutX, yOUT).capacitor(coutX, yOUT, coutX, 205).ground(coutX, 205).label(coutX, 180, 'COUT', val.cout, 'right');
  s.dot(tvsX, yOUT).diode(tvsX, 235, tvsX, yOUT, { kind: 'zener' }).ground(tvsX, 235);
  s.text(tvsX + 16, 255, refMarkup('D1'), { cls: 'sch-ref', anchor: 'start', raw: true }).text(tvsX + 16, 268, val.tvs, { cls: 'sch-val', anchor: 'start' });

  // ---- soft start and current-limit resistor
  const rlX = 760, cssX = 850;
  s.wire([rx, ySS], [cssX, ySS]).capacitor(cssX, ySS, cssX, 365).ground(cssX, 365).label(cssX, 338, 'CSS', val.css, 'right');
  s.wire([rx, yILIM], [rlX, yILIM]).resistor(rlX, yILIM, rlX, 415).ground(rlX, 415).label(rlX, 385, 'RILIM', val.rilim, 'left');

  // ---------------------------------------------------------------- LDO U4 and the VREF divider
  const ly = 590, lic = { x: 610, y: 540, w: 180, h: 100 };
  const llx = lic.x - 12, lrx = lic.x + lic.w + 12, lgx = lic.x + lic.w / 2;
  s.ic(lic.x, lic.y, lic.w, lic.h, { left: [{ name: 'IN', y: ly }], right: [{ name: 'OUT', y: ly }], bottom: [{ name: 'GND', x: lgx }] }, { title: 'SA21340I', subtitle: 'U4, 3.3 V' });
  s.port(520, ly, 'VM', 'in').wire([520, ly], [llx, ly]);
  s.dot(565, ly).capacitor(565, ly, 565, 640).ground(565, 640).label(565, 618, 'CLDO1', val.cl1, 'left');
  s.wire([lgx, lic.y + lic.h + 12], [lgx, 670]).ground(lgx, 670);
  const c2X = 860, rrX = 950;
  s.wire([lrx, ly], [rrX, ly]).dot(c2X, ly).capacitor(c2X, ly, c2X, 640).ground(c2X, 640).label(c2X, 618, 'CLDO2', val.cl2, 'left');
  s.text(c2X + 4, ly - 8, '3.3 V', { cls: 'sch-net', anchor: 'start' });
  s.resistor(rrX, ly, rrX, 640).label(rrX, 615, 'RREF1', val.rref1, 'right');
  s.dot(rrX, 640).wire([rrX, 640], [1000, 640]).port(1000, 640, 'VREF', 'out');
  s.resistor(rrX, 640, rrX, 690).ground(rrX, 690).label(rrX, 668, 'RREF2', val.rref2, 'right');
  return s;
}
