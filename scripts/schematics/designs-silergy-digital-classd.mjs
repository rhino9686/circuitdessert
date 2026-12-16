// Typical-application schematics for the Silergy digital-input Class-D amplifiers SY60023 (SY6045C), SY24150 and SY24175D, redrawn from
// "Figure 1. Typical Application Circuit" in each datasheet, plus the ESP32-S3 I2C wiring drawing of each part.
// The figures print values only (no designators, no voltage ratings): every value drawn is a value printed on the figure, with the pins
// regrouped by function (control on the left, one block per half-bridge on the right), so the pin order differs from the package.
import { Sheet } from './lib.mjs';

/** Left-edge net flag. kind: 'in' (arrow points at the circuit), 'out' (arrow points away), 'io' (both ways). */
function flag(s, x, y, name, kind) {
  const W = 88;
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

/** The four half-bridges, their LC filters, snubbers, bootstrap capacitors and the two speakers. Same drawing for all three parts. */
function outputStage(s, rx, { snubR, speaker }) {
  const xs = rx + 130, xi = rx + 175, xo1 = rx + 255, xo2 = rx + 325, xo3 = rx + 395, xgnd = rx + 425, xsp = rx + 465;
  const halfBridge = (y, top) => {
    s.wire([rx, y - 30], [rx + 30, y - 30]).capacitor(rx + 30, y - 30, rx + 30, y).dot(rx + 30, y);
    s.text(rx + 44, y - 11, '22 nF', { cls: 'sch-val' });
    const dir = top ? 1 : -1;
    s.dot(xs, y).resistor(xs, y, xs, y + dir * 46).capacitor(xs, y + dir * 46, xs, y + dir * 74);
    s.text(xs + 12, y + dir * 27 + 4, snubR, { cls: 'sch-val' });
    s.text(xs + 14, y + dir * 60 + 4, '390 pF', { cls: 'sch-val' });
    s.wire([rx, y], [xi, y]).inductor(xi, y, rx + 235, y).wire([rx + 235, y], [xsp, y]);
    s.text(rx + 205, y - 12, '10 µH', { cls: 'sch-val', anchor: 'middle' });
  };
  for (const [ya, yb] of [[170, 330], [560, 720]]) {
    const ym = (ya + yb) / 2;
    halfBridge(ya, true);
    halfBridge(yb, false);
    s.wire([xs, ya + 74], [xs, yb - 74]).dot(xs, ym).wire([xs, ym], [xs - 24, ym]).ground(xs - 24, ym);
    s.dot(xo1, ya).dot(xo1, yb).capacitor(xo1, ya, xo1, yb);
    s.text(xo1 + 14, ym + 4, '470 nF', { cls: 'sch-val' });
    s.dot(xo2, ya).dot(xo2, yb).dot(xo2, ym).dot(xo3, ya).dot(xo3, yb).dot(xo3, ym);
    s.capacitor(xo2, ya, xo2, ym).capacitor(xo2, ym, xo2, yb);
    s.resistor(xo3, ya, xo3, ym).resistor(xo3, ym, xo3, yb);
    for (const yc of [(ya + ym) / 2, (ym + yb) / 2]) {
      s.text(xo2 + 14, yc + 4, '100 nF', { cls: 'sch-val' });
      s.text(xo3 + 12, yc + 4, '4.7 kΩ', { cls: 'sch-val' });
    }
    s.wire([xo2, ym], [xgnd, ym]).ground(xgnd, ym);
    s.wire([xsp, ya], [xsp, ym - 26]).wire([xsp, ym + 26], [xsp, yb]);
    s.add(`<rect class="sch-ic" x="${xsp - 9}" y="${ym - 26}" width="18" height="52" rx="2"/>`);
    s.add(`<path class="sch-w" d="M${xsp + 9} ${ym - 14} L${xsp + 30} ${ym - 30} L${xsp + 30} ${ym + 30} L${xsp + 9} ${ym + 14}"/>`);
    s.text(xsp + 38, ym - 2, 'Speaker', { cls: 'sch-val' });
    if (speaker) s.text(xsp + 38, ym + 11, speaker, { cls: 'sch-val' });
  }
}

/** Supply bypass on the PVDD pins: one 10 µF capacitor for each pair, tied to the PVDD port. */
function pvddPair(s, rx, ya, yb) {
  const ym = (ya + yb) / 2;
  s.wire([rx, ya], [rx + 30, ya], [rx + 30, yb], [rx, yb]).dot(rx + 30, ym);
  s.wire([rx + 30, ym], [rx + 110, ym]).dot(rx + 70, ym);
  s.capacitor(rx + 70, ym, rx + 70, ym + 24).ground(rx + 70, ym + 24);
  s.text(rx + 84, ym + 20, '10 µF', { cls: 'sch-val' });
  s.port(rx + 110, ym, 'PVDD', 'out');
}

/** SY60023 / SY6045C: QFN6×6-40, Figure 1 on page 2. */
export function sy60023Typical({ id = 'sy60023', part = 'SY60023' } = {}) {
  const s = new Sheet(1070, 1070, {
    top: 14,
    id,
    minWidth: 820,
    title: `${part} typical application circuit`,
    desc:
      `Typical application circuit of the ${part} stereo Class-D amplifier, redrawn from the datasheet's Figure 1 with the pins regrouped by function. ` +
      `The host drives an active-low reset, SCLK, SDIN and LRCLK, and the I2C pins SDA and SCL each go through 100 Ω with 33 pF to ground. FAULT_B_OD, FAULT_B and MONITOR_0 to MONITOR_2 go to the host. ` +
      `The reset pin has 4.7 kΩ and 1 nF to ground. VDD_IO takes 3.3 V with 100 nF. VDD_PLL has a 1 µF capacitor position marked NC, V1P2D has 1 µF, and TEST and GND_IO are grounded. ` +
      `ADDR_SEL_1 and ADDR_SEL_2 each have two optional 15 kΩ resistors, one to 3.3 V and one to ground, that set the I2C address. ` +
      `PVDD_A with PVDD_B, and PVDD_C with PVDD_D, each share one 10 µF capacitor to ground. GDREG has 1 µF to ground, and all four PGND pins and AGND are grounded. ` +
      `Each of the four half-bridges has a 22 nF bootstrap capacitor from VBS to VOUT, a 10 Ω plus 390 pF snubber to ground, and a 10 µH inductor. ` +
      `Each pair of inductor outputs has 470 nF across the speaker, plus 100 nF and 4.7 kΩ from each output to ground, and drives a 6 Ω speaker.`,
  });
  const ic = { x: 300, y: 30, w: 190, h: 1030 };
  const lx = ic.x - 12, rx = ic.x + ic.w + 12;
  const L = [
    ['RST_B', 56], ['SCLK', 120], ['SDIN', 148], ['LRCLK', 176], ['SDA', 220], ['SCL', 280],
    ['FAULT_B_OD', 340], ['FAULT_B', 368], ['MONITOR_0', 396], ['MONITOR_1', 424], ['MONITOR_2', 452],
    ['ADDR_SEL_1', 560], ['ADDR_SEL_2', 710],
    ['VDD_IO', 810], ['VDD_PLL', 870], ['V1P2D', 930], ['TEST', 985], ['GND_IO', 1025],
  ];
  const R = [
    ['PVDD_A', 56], ['PVDD_B', 86], ['VBS_A', 140], ['VOUT_A', 170], ['PGND_A', 200],
    ['VBS_B', 300], ['VOUT_B', 330], ['PGND_B', 360],
    ['PVDD_C', 440], ['PVDD_D', 470], ['VBS_C', 530], ['VOUT_C', 560], ['PGND_C', 590],
    ['VBS_D', 690], ['VOUT_D', 720], ['PGND_D', 750], ['GDREG', 782], ['AGND', 820],
  ];
  s.ic(ic.x, ic.y, ic.w, ic.h, { left: L.map(([name, y]) => ({ name, y })), right: R.map(([name, y]) => ({ name, y })) });
  s.text(ic.x + ic.w / 2, 254, part, { cls: 'sch-ictitle', anchor: 'middle' });
  const xp = 120;
  flag(s, xp, 56, '/RESET', 'in');
  s.wire([xp, 56], [lx, 56]).dot(200, 56).dot(240, 56);
  s.resistor(200, 56, 200, 102).ground(200, 102).text(188, 84, '4.7 kΩ', { cls: 'sch-val', anchor: 'end' });
  s.capacitor(240, 56, 240, 80).ground(240, 80).text(254, 72, '1 nF', { cls: 'sch-val' });
  for (const [name, y] of [['SCLK', 120], ['SDIN', 148], ['LRCLK', 176]]) { flag(s, xp, y, name, 'in'); s.wire([xp, y], [lx, y]); }
  for (const [name, y] of [['SDA', 220], ['SCL', 280]]) {
    flag(s, xp, y, name, 'io');
    s.wire([xp, y], [150, y]).resistor(150, y, 190, y).wire([190, y], [lx, y]).dot(225, y);
    s.text(170, y - 10, '100 Ω', { cls: 'sch-val', anchor: 'middle' });
    s.capacitor(225, y, 225, y + 24).ground(225, y + 24).text(239, y + 20, '33 pF', { cls: 'sch-val' });
  }
  for (const [name, y, kind] of [['FAULT_B_OD', 340, 'out'], ['FAULT_B', 368, 'in'], ['MONITOR_0', 396, 'out'], ['MONITOR_1', 424, 'out'], ['MONITOR_2', 452, 'out']]) {
    flag(s, xp, y, name, kind); s.wire([xp, y], [lx, y]);
  }
  // address straps: a 15 kΩ to 3.3 V and a 15 kΩ to ground on each pin, one of them fitted
  for (const y of [560, 710]) {
    s.wire([lx, y], [190, y]).dot(190, y);
    s.resistor(190, y, 190, y - 46).wire([190, y - 46], [190, y - 60]);
    s.wire([180, y - 60], [200, y - 60]).text(190, y - 66, '+3.3 V', { cls: 'sch-net', anchor: 'middle' });
    s.resistor(190, y, 190, y + 46).ground(190, y + 46);
    s.text(204, y - 20, '(15 kΩ)', { cls: 'sch-val' }).text(204, y + 28, '(15 kΩ)', { cls: 'sch-val' });
  }
  s.text(20, 640, 'one 15 kΩ fitted per', { cls: 'sch-val' }).text(20, 653, 'address pin: up = high,', { cls: 'sch-val' }).text(20, 666, 'down = low', { cls: 'sch-val' });
  flag(s, xp, 810, '+3.3 V', 'in');
  s.wire([xp, 810], [lx, 810]).dot(215, 810).capacitor(215, 810, 215, 834).ground(215, 834).text(229, 828, '100 nF', { cls: 'sch-val' });
  s.wire([lx, 870], [215, 870]).capacitor(215, 870, 215, 894).ground(215, 894).text(229, 888, 'NC (1 µF)', { cls: 'sch-val' });
  s.wire([lx, 930], [215, 930]).capacitor(215, 930, 215, 954).ground(215, 954).text(229, 948, '1 µF', { cls: 'sch-val' });
  for (const y of [985, 1025]) s.ground(lx, y);
  for (const [ya, yb] of [[56, 86], [440, 470]]) pvddPair(s, rx, ya, yb);
  s.wire([rx, 782], [rx + 40, 782]).capacitor(rx + 40, 782, rx + 40, 806).ground(rx + 40, 806).text(rx + 54, 802, '1 µF', { cls: 'sch-val' });
  for (const y of [200, 360, 590, 750, 820]) s.wire([rx, y], [rx + 14, y]).ground(rx + 14, y);
  outputStage(s, rx, { snubR: '10 Ω', speaker: '6 Ω' });
  return s;
}

/** SY24150 and SY24175D: TQFP7×7-48E, Figure 1(a) on page 1 (stereo BTL). */
export function tqfpTypical({ id, part, variant }) {
  const is150 = variant === '150';
  const s = new Sheet(1070, 900, {
    top: 14,
    id,
    minWidth: 820,
    title: `${part} typical application circuit`,
    desc:
      `Typical application circuit of the ${part} stereo Class-D amplifier with BTL outputs, redrawn from the datasheet's Figure 1(a) with the pins regrouped by function. ` +
      `The host drives PDN_B, LRCLK, SCLK, SDIN, an active-low reset with 4.7 kΩ and 1 nF to ground, and an SDOUT line from the MONITOR pin; the I2C pins SDA and SCL each go through 100 Ω with 33 pF to ground. ` +
      `VDD_IO takes 3.3 V with 100 nF. VDD_PLL has 1 µF to ground, DVDD_1P2 has 1 µF to ground, and TEST, AVSS, DVSS, GND_IO and AGND are grounded. ADR/nFLT${is150 ? ' and ADR_2 are' : ' is'} grounded in the figure, which selects the I2C address 0x54. ` +
      `PVDD_AB and PVDD_CD each have 10 µF to ground, GDREG has 1 µF, and all four PGND pins are grounded. ` +
      `Each of the four half-bridges has a 22 nF bootstrap capacitor from VBS to VOUT, a 15 Ω plus 390 pF snubber to ground, and a 10 µH inductor. ` +
      `Each pair of inductor outputs has 470 nF across the speaker, plus 100 nF and 4.7 kΩ from each output to ground, and drives a speaker.`,
  });
  const ic = { x: 300, y: 30, w: 190, h: 860 };
  const lx = ic.x - 12, rx = ic.x + ic.w + 12;
  const monName = 'MONITOR';
  const L = [
    ['RST_B', 56], ['PDN_B', 96], ['SCLK', 136], ['SDIN', 164], ['LRCLK', 192], ['SDA', 236], ['SCL', 296],
    [monName, 360], ['VDD_IO', 430], ['VDD_PLL', 490], ['DVDD_1P2', 550], ['ADR/nFLT', 610],
  ];
  if (is150) L.push(['ADR_2', 640]);
  L.push(['TEST', 690], ['AVSS', 720], ['DVSS', 750], ['GND_IO', 780], ['AGND', 810]);
  const R = [
    ['PVDD_AB', 56], ['PVDD_AB', 86], ['VBS_A', 140], ['VOUT_A', 170], ['PGND_AB', 200], ['PGND_AB', 230],
    ['VBS_B', 300], ['VOUT_B', 330],
    ['PVDD_CD', 440], ['PVDD_CD', 470], ['VBS_C', 530], ['VOUT_C', 560], ['PGND_CD', 590], ['PGND_CD', 620],
    ['VBS_D', 690], ['VOUT_D', 720], ['GDREG', 782],
  ];
  s.ic(ic.x, ic.y, ic.w, ic.h, { left: L.map(([name, y]) => ({ name, y })), right: R.map(([name, y]) => ({ name, y })) });
  s.text(ic.x + ic.w / 2, 254, part, { cls: 'sch-ictitle', anchor: 'middle' });
  const xp = 120;
  flag(s, xp, 56, '/RESET', 'in');
  s.wire([xp, 56], [lx, 56]).dot(200, 56).dot(240, 56);
  s.resistor(200, 56, 200, 102).ground(200, 102).text(188, 84, '4.7 kΩ', { cls: 'sch-val', anchor: 'end' });
  s.capacitor(240, 56, 240, 80).ground(240, 80).text(254, 72, '1 nF', { cls: 'sch-val' });
  flag(s, xp, 96, 'PDN_B', 'in'); s.wire([xp, 96], [lx, 96]);
  for (const [name, y] of [['SCLK', 136], ['SDIN', 164], ['LRCLK', 192]]) { flag(s, xp, y, name, 'in'); s.wire([xp, y], [lx, y]); }
  for (const [name, y] of [['SDA', 236], ['SCL', 296]]) {
    flag(s, xp, y, name, 'io');
    s.wire([xp, y], [150, y]).resistor(150, y, 190, y).wire([190, y], [lx, y]).dot(225, y);
    s.text(170, y - 10, '100 Ω', { cls: 'sch-val', anchor: 'middle' });
    s.capacitor(225, y, 225, y + 24).ground(225, y + 24).text(239, y + 20, '33 pF', { cls: 'sch-val' });
  }
  flag(s, xp, 360, 'SDOUT', 'out'); s.wire([xp, 360], [lx, 360]);
  flag(s, xp, 430, '+3.3 V', 'in');
  s.wire([xp, 430], [lx, 430]).dot(215, 430).capacitor(215, 430, 215, 454).ground(215, 454).text(229, 448, '100 nF', { cls: 'sch-val' });
  for (const [y, v] of [[490, '1 µF'], [550, '1 µF']]) s.wire([lx, y], [215, y]).capacitor(215, y, 215, y + 24).ground(215, y + 24).text(229, y + 18, v, { cls: 'sch-val' });
  const grounded = [610].concat(is150 ? [640] : []).concat([690, 720, 750, 780, 810]);
  for (const y of grounded) s.ground(lx, y);
  s.text(lx - 12, 614, 'I²C address 0x54', { cls: 'sch-val', anchor: 'end' });
  for (const [ya, yb] of [[56, 86], [440, 470]]) pvddPair(s, rx, ya, yb);
  s.wire([rx, 782], [rx + 40, 782]).capacitor(rx + 40, 782, rx + 40, 806).ground(rx + 40, 806).text(rx + 54, 802, '1 µF', { cls: 'sch-val' });
  for (const y of [200, 230, 590, 620]) s.wire([rx, y], [rx + 14, y]).ground(rx + 14, y);
  outputStage(s, rx, { snubR: '15 Ω', speaker: null });
  return s;
}

/** ESP32-S3 dev board wired to the part over I2C: SCL, SDA, reset, the logic supply and the address straps. */
export function esp32s3I2cWiringClassD({ id, part, pdn = false, addrPins = [], addrRes = [] }) {
  const H = pdn ? 520 : 470;
  const s = new Sheet(780, H + 70, {
    top: 20,
    id,
    title: `${part} wired to an ESP32-S3 over I2C`,
    desc:
      `Wiring for talking to a ${part} from an ESP32-S3 dev board. The board's 3V3 pin feeds the pull-ups and the part's VDD_IO. ` +
      `ESP32-S3 GPIO9 (SCL) goes to the SCL pin and GPIO8 (SDA) to the SDA pin, each with a 10 kΩ pull-up to 3.3 V. ` +
      `GPIO4 goes straight to the active-low RST_B pin, which has its own 10 kΩ pull-up to 3.3 V; the sketch only ever pulls it low. ` +
      (pdn ? `PDN_B is held high with a 10 kΩ pull-up to 3.3 V. ` : '') +
      `The address pins are tied to ground${addrRes.length ? `, ${addrRes.join(' and ')} through 15 kΩ` : ''}, which gives the address 0x54. The grounds of the board and the part are joined. ` +
      `PVDD, the outputs, the filters and the speakers are as in the application circuit; the serial audio pins are not drawn.`,
  });
  const rail = 50;
  const rows = { scl: 140, sda: 200, rst: 260 };
  if (pdn) rows.pdn = 320;
  const yVdd = pdn ? 400 : 340;
  const mcu = { x: 10, y: 90, w: 120, h: H - 130 };
  s.ic(mcu.x, mcu.y, mcu.w, mcu.h, {
    right: [{ name: 'GPIO9 (SCL)', y: rows.scl }, { name: 'GPIO8 (SDA)', y: rows.sda }, { name: 'GPIO4', y: rows.rst }, { name: 'GND', y: H - 70 }],
    top: [{ name: '3V3', x: 70 }],
  });
  s.text(70, H - 110, 'ESP32-S3', { cls: 'sch-ictitle', anchor: 'middle' }).text(70, H - 96, 'dev board, 3.3 V', { cls: 'sch-val', anchor: 'middle' });
  s.text(150, rail - 10, '3.3 V', { cls: 'sch-net', anchor: 'start' });
  const ic = { x: 470, y: 90, w: 150, h: H - 130 };
  const left = [{ name: 'SCL', y: rows.scl }, { name: 'SDA', y: rows.sda }, { name: 'RST_B', y: rows.rst }];
  if (pdn) left.push({ name: 'PDN_B', y: rows.pdn });
  left.push({ name: 'VDD_IO', y: yVdd });
  s.ic(ic.x, ic.y, ic.w, ic.h, {
    left,
    right: addrPins.map((name, i) => ({ name, y: 140 + 40 * i })),
    bottom: [{ name: 'GND', x: ic.x + ic.w / 2 }],
  });
  s.text(ic.x + ic.w / 2, ic.y + ic.h - 40, part, { cls: 'sch-ictitle', anchor: 'middle' });
  const cols = { scl: 190, sda: 250, rst: 310 };
  if (pdn) cols.pdn = 370;
  const refs = { scl: 'RPU1', sda: 'RPU2', rst: 'RPU3', pdn: 'RPU4' };
  const xv = 430;                                  // the VDD_IO feed, right of all pull-up columns
  s.wire([70, mcu.y - 12], [70, rail], [xv, rail]);
  const order = Object.keys(rows);
  for (const k of order) {
    const y = rows[k];
    const x = cols[k];
    const hops = order.filter((o) => cols[o] && cols[o] > x && rows[o] > y ? false : cols[o] && cols[o] > x && rows[o] < y).map((o) => cols[o]).concat([xv]);
    if (k === 'pdn') s.hwire(y, x, ic.x - 12, [xv]); else s.hwire(y, mcu.x + mcu.w + 12, ic.x - 12, hops);
    s.dot(x, y).resistor(x, y, x, y - 60).wire([x, y - 60], [x, rail]).dot(x, rail).label(x, y - 30, refs[k], '10 kΩ', 'right');
  }
  s.text(142, rows.rst - 8, 'low = reset', { cls: 'sch-val', anchor: 'start' });
  s.wire([xv, rail], [xv, yVdd], [ic.x - 12, yVdd]).dot(xv, rail);
  s.text(xv - 8, yVdd - 8, 'from 3V3', { cls: 'sch-val', anchor: 'end' });
  const yy = addrPins.map((_, i) => 140 + 40 * i);
  if (yy.length) {
    const xd = ic.x + ic.w + 40, xr = ic.x + ic.w + 90;     // column of the resistor-to-ground pins, column of the direct pins
    const resY = yy.filter((_, i) => addrRes.includes(addrPins[i]));
    const dirY = yy.filter((_, i) => !addrRes.includes(addrPins[i]));
    resY.forEach((y) => { s.hwire(y, ic.x + ic.w + 12, xr).dot(xr, y).resistor(xr, y, xr, y + 60).ground(xr, y + 60); s.label(xr, y + 30, 'RADR', '15 kΩ', 'right'); });
    dirY.forEach((y) => { s.hwire(y, ic.x + ic.w + 12, xd).dot(xd, y).ground(xd, y); });
    s.text(ic.x + ic.w + 12, yy[yy.length - 1] + 100, 'address 0x54', { cls: 'sch-val', anchor: 'start' });
  }
  const yg = H - 70;
  s.wire([142, yg], [200, yg], [200, H - 20], [ic.x + ic.w / 2, H - 20], [ic.x + ic.w / 2, ic.y + ic.h + 12]);
  s.dot(ic.x + ic.w / 2, H - 20).ground(ic.x + ic.w / 2, H - 20);
  s.text(206, H - 28, 'join the grounds', { cls: 'sch-val', anchor: 'start' });
  s.text(10, H + 40, 'PVDD, the outputs, the filters and the speakers are as in the application circuit. The serial audio pins are not drawn.', { cls: 'sch-val', anchor: 'start' });
  return s;
}
