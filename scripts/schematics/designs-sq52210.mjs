// SQ52210 (Silergy, DS_SQ52210 Rev. 1.0): the "Application Schematic" on page 26 and its BOM, redrawn.
// Three high-side shunts (10 mΩ in the BOM), each with a 100 Ω resistor in series with IN+ and IN− and a 100 nF capacitor across the two pins;
// 2 kΩ pull-ups on SDA, SCL, Warning, Critical, PV and TC; 0.1 µF on VS; A0 to ground. The figure draws VPU and the pull-ups' supply as separate
// flags, each labelled "VS = 2.7 ~ 5.5V"; they are drawn here as one VS rail. The exposed pad is not drawn.
import { Sheet } from './lib.mjs';

function loadBox(s, x, y, w, h, label) {
  s.add(`<rect class="sch-ic" x="${x}" y="${y}" width="${w}" height="${h}" rx="3"/>`);
  s.text(x + w / 2, y + h / 2 + 4, label, { cls: 'sch-ref', anchor: 'middle' });
}

export function sq52210Application({ id, part = 'SQ52210' }) {
  const s = new Sheet(1190, 770, {
    top: 0,
    id,
    title: `${part} application schematic`,
    desc:
      `Application schematic of the ${part} triple-channel I2C current and power monitor, redrawn from page 26 of the datasheet. Each of the three supplies feeds its load through a 10 milliohm shunt resistor (RSHUNT1 to RSHUNT3). ` +
      `The supply side of each shunt goes through a 100 ohm resistor (R1, R3, R5) to the IN+ pin and the load side through a 100 ohm resistor (R2, R4, R6) to the IN- pin, with a 100 nanofarad capacitor (C1 to C3) across the two pins on the chip side. ` +
      `The VS and VPU pins and the pull-up resistors share one supply rail of 2.7 to 5.5 volts, and VS has a 0.1 microfarad capacitor CBYPASS to ground. SDA, SCL, Warning, Critical, PV and TC are open-drain pins that each have a 2 kilohm pull-up to that rail; A0 and GND are tied to ground, which gives the I2C address 1000000. ` +
      `The figure gives no values for the supplies; the exposed pad is not drawn, and the figure's separate "VS = 2.7 to 5.5 V" flags for VPU and the pull-ups are drawn as one rail.`,
  });
  const ic = { x: 380, y: 90, w: 230, h: 590 };
  const lx = ic.x - 12, rx = ic.x + ic.w + 12, xR = 1070;
  const ch = [[120, 200], [330, 410], [540, 620]];
  const yp = { SDA: 130, SCL: 170, A0: 210, PV: 340, CRITICAL: 395, WARNING: 450, TC: 505 };
  const xVS = 475, xVPU = 525;
  const pinName = { SDA: 'SDA', SCL: 'SCL', A0: 'A0', PV: 'PV', CRITICAL: 'Critical', WARNING: 'Warning', TC: 'TC' };
  s.ic(ic.x, ic.y, ic.w, ic.h, {
    top: [{ name: 'VS', x: xVS }, { name: 'VPU', x: xVPU }],
    left: ch.flatMap(([a, b], i) => [{ name: `IN+${i + 1}`, y: a }, { name: `IN−${i + 1}`, y: b }]),
    right: Object.entries(yp).map(([k, y]) => ({ name: pinName[k], y })),
    bottom: [{ name: 'GND', x: xVS }],
  }, { title: part, subtitle: 'U1' });

  // ---- the three channels: supply port, shunt, 100 ohm filter resistors, 100 nF across the pins, load
  const cx = 150, xf = 310;
  ch.forEach(([a, b], i) => {
    const rp = 2 * i + 1, rn = 2 * i + 2;
    s.port(100, a, `Supply ${i + 1}`, 'in').wire([100, a], [cx, a]);
    s.dot(cx, a).dot(cx, b).resistor(cx, a, cx, b).label(cx, (a + b) / 2 + 2, `RSHUNT${i + 1}`, '10 mΩ', 'left');
    s.resistor(cx, a, xf, a).label(230, a, `R${rp}`, '100 Ω', 'above');
    s.resistor(cx, b, xf, b).label(230, b, `R${rn}`, '100 Ω', 'above');
    s.dot(xf, a).dot(xf, b).capacitor(xf, a, xf, b).label(xf, (a + b) / 2 + 2, `C${i + 1}`, '100 nF', 'right');
    s.wire([xf, a], [lx, a]).wire([xf, b], [lx, b]);
    s.wire([cx, b], [cx, b + 30]);
    loadBox(s, cx - 30, b + 30, 60, 36, `Load ${i + 1}`);
    s.wire([cx, b + 66], [cx, b + 85]).ground(cx, b + 85);
  });

  // ---- one VS rail at y=40 carrying VS, VPU, the six pull-ups and the bypass capacitor
  const xs = { PV: 690, SDA: 752, SCL: 814, CRITICAL: 876, WARNING: 938, TC: 1000 };
  const names = { PV: 'RPV', SDA: 'RSDA', SCL: 'RSCL', CRITICAL: 'RCRIT', WARNING: 'RWARN', TC: 'RTC' };
  s.wire([xVS, ic.y - 12], [xVS, 40]).wire([xVS, 40], [1060, 40]).dot(xVS, 40);
  s.wire([xVPU, ic.y - 12], [xVPU, 40]).dot(xVPU, 40);
  s.text(xVS + 20, 32, 'VS = 2.7–5.5 V', { cls: 'sch-net', anchor: 'start' });
  s.dot(1060, 40).capacitor(1060, 40, 1060, 75).ground(1060, 75).label(1060, 58, 'CBYPASS', '0.1 µF', 'right');
  Object.keys(xs).forEach((k) => {
    const x = xs[k], y = yp[k];
    s.dot(x, 40).wire([x, 40], [x, 55]).resistor(x, 55, x, 105).wire([x, 105], [x, y]).dot(x, y).label(x, 80, names[k], '2 kΩ', 'right');
  });
  // pin lines to the ports, hopping the pull-up verticals that end below them
  const out = ['SDA', 'SCL', 'PV', 'CRITICAL', 'WARNING', 'TC'];
  out.forEach((k) => {
    const y = yp[k];
    const hop = Object.keys(xs).filter((n) => n !== k && yp[n] > y).map((n) => xs[n]);
    s.hwire(y, rx, xR, hop);
  });
  out.forEach((k) => s.port(xR, yp[k], pinName[k], 'out'));

  // ---- A0 and GND to ground
  s.wire([rx, yp.A0], [rx + 34, yp.A0]).wire([rx + 34, yp.A0], [rx + 34, yp.A0 + 40]).ground(rx + 34, yp.A0 + 40);
  s.wire([xVS, ic.y + ic.h + 12], [xVS, 720]).ground(xVS, 720);
  return s;
}
