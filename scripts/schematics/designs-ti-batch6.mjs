// One-channel I2C power monitor with a high-side shunt and the VBUS pin tied to the supply side of the shunt, as drawn in
// Figure 10 of the SQ52206 datasheet (Rev. 1.0) and Figure 7-2 of the INA238 datasheet (SBOSA... SLYS025B).
import { Sheet } from './lib.mjs';

export function monitorBusAtSupply({ id, part, supplyPort, loadPort, rshunt = '', rref = 'RSHUNT', cbypass = '', pulls = ['', '', ''], vsText = 'VS = 2.7–5.5 V', busText = '', desc }) {
  const s = new Sheet(1000, 470, { top: 30, id, title: `${part} reference circuit`, desc });
  const ic = { x: 420, y: 110, w: 190, h: 240 };
  const lx = ic.x - 12, rx = ic.x + ic.w + 12;
  const yP = 170, yN = 230, yB = 290;
  const ySda = 170, ySc = 230, yAl = 290;
  const xA1 = 465, xA0 = 515, xG = 565;
  const by = ic.y + ic.h + 12;
  s.ic(ic.x, ic.y, ic.w, ic.h, {
    left: [{ name: 'IN+', y: yP }, { name: 'IN−', y: yN }, { name: 'VBUS', y: yB }],
    right: [{ name: 'SDA', y: ySda }, { name: 'SCL', y: ySc }, { name: 'ALERT', y: yAl }],
    top: [{ name: 'VS', x: 515 }],
    bottom: [{ name: 'A1', x: xA1 }, { name: 'A0', x: xA0 }, { name: 'GND', x: xG }],
  }, { title: part, subtitle: 'U1' });
  const xs = 180;
  s.port(60, yP, supplyPort, 'in').wire([60, yP], [xs, yP]);
  if (busText) s.text(66, yP - 14, busText, { cls: 'sch-net', anchor: 'start' });
  s.port(60, yN, loadPort, 'in');
  s.dot(xs, yP).dot(xs, yN).resistor(xs, yP, xs, yN).label(xs, 205, rref, rshunt, 'right');
  s.wire([xs, yP], [lx, yP]);
  s.hwire(yN, 60, lx, [330]);
  // VBUS tied to the supply side of the shunt
  s.dot(330, yP).wire([330, yP], [330, yB], [lx, yB]);
  s.text(324, yB - 8, 'VBUS at the supply side', { cls: 'sch-val', anchor: 'end' });
  // VS rail with the bypass capacitor and the three pull-ups
  const rail = 62, xR = 920;
  s.wire([515, ic.y - 12], [515, rail]).wire([360, rail], [xR - 20, rail]).dot(515, rail);
  s.dot(360, rail).capacitor(360, rail, 360, 100).ground(360, 100);
  s.label(340, 90, 'CBYPASS', cbypass, 'left');
  s.text(560, rail - 10, vsText, { cls: 'sch-net', anchor: 'start' });
  const xp = [700, 760, 820];
  s.hwire(ySda, rx, xR, [xp[1], xp[2]]);
  s.hwire(ySc, rx, xR, [xp[2]]);
  s.wire([rx, yAl], [xR, yAl]);
  [[xp[0], ySda, 'RSDA', pulls[0]], [xp[1], ySc, 'RSCL', pulls[1]], [xp[2], yAl, 'RALERT', pulls[2]]].forEach(([x, y, name, val]) => {
    s.dot(x, y).wire([x, y], [x, 130]).resistor(x, 130, x, rail).dot(x, rail);
    s.label(x, 100, name, val, 'right');
  });
  s.port(xR, ySda, 'SDA', 'out').port(xR, ySc, 'SCL', 'out').port(xR, yAl, 'ALERT', 'out');
  // address pins and ground
  const gy = 400;
  s.wire([xA1, by], [xA1, gy], [xG, gy], [xG, by]).wire([xA0, by], [xA0, gy]).dot(xA0, gy).ground(xA0, gy);
  s.text(xA0 + 70, gy + 24, 'A0 and A1 low: address 1000000 (0x40)', { cls: 'sch-val', anchor: 'start' });
  return s;
}
