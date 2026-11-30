// INA2227 (Figure 8-3, SBOSAL5) and INA3221 (Figure 9-1, SBOS576C), redrawn from the datasheets' typical applications.
import { Sheet } from './lib.mjs';

function loadBox(s, x, y, w, h, label) {
  s.add(`<rect class="sch-ic" x="${x}" y="${y}" width="${w}" height="${h}" rx="3"/>`);
  s.text(x + w / 2, y + h / 2 + 4, label, { cls: 'sch-ref', anchor: 'middle' });
}

// INA2227: channel 1 is a high-side shunt, channel 2 a low-side shunt (as the figure draws them). EN is tied to VS; DNC balls are not drawn.
export function dualMonitorYbj({ id, part = 'INA2227' }) {
  const s = new Sheet(1000, 520, {
    top: 30,
    id,
    title: `${part} typical application circuit`,
    desc:
      `Typical application of the ${part} dual-channel I2C power monitor, redrawn from Figure 8-3 of the datasheet. Channel 1 senses on the high side: the channel 1 bus voltage goes to the VBUS1 pin and to IN+1, a shunt resistor lies between IN+1 and IN-1, and Load 1 hangs from IN-1 to ground. ` +
      `Channel 2 senses on the low side: the channel 2 bus voltage goes to Load 2 and to the VBUS2 pin, the load's ground side goes to IN+2, and a shunt resistor lies between IN+2 and IN-2, which is grounded. ` +
      `The supply (1.7 to 5.5 V) feeds VS, which has a 0.1 microfarad bypass capacitor CBYPASS to ground, and EN is tied to VS. SDA, SCL and ALERT each have a pull-up resistor to VS, and A0 and A1 are brought out as open terminals for strapping. GND goes to ground. ` +
      `The two DNC balls are not drawn, and the figure gives no values for the shunts or the pull-ups.`,
  });
  const ic = { x: 300, y: 170, w: 260, h: 250 };
  const lx = ic.x - 12, rx = ic.x + ic.w + 12, ty = ic.y - 12;
  s.ic(ic.x, ic.y, ic.w, ic.h, {
    top: [{ name: 'VBUS1', x: 340 }, { name: 'IN+1', x: 390 }, { name: 'IN−1', x: 440 }, { name: 'EN', x: 490 }, { name: 'VS', x: 540 }],
    left: [{ name: 'VBUS2', y: 230 }, { name: 'IN+2', y: 290 }, { name: 'IN−2', y: 350 }],
    right: [{ name: 'SDA', y: 230 }, { name: 'SCL', y: 270 }, { name: 'ALERT', y: 310 }, { name: 'A0', y: 350 }, { name: 'A1', y: 390 }],
    bottom: [{ name: 'GND', x: 430 }],
  }, { title: part });
  // channel 1 (high side)
  s.port(100, 90, 'Ch1 VBUS', 'in').wire([100, 90], [390, 90]);
  s.dot(340, 90).wire([340, 90], [340, ty]);
  s.dot(390, 90).wire([390, 90], [390, ty]);
  s.resistor(390, 90, 440, 90).label(415, 68, 'RSHUNT1', '', 'right');
  s.dot(440, 90).wire([440, 90], [440, ty]).wire([440, 90], [500, 90]);
  loadBox(s, 500, 72, 80, 36, 'Load 1');
  s.wire([580, 90], [620, 90], [620, 108]).ground(620, 108);
  // channel 2 (low side)
  const xL = 170;
  s.port(100, 190, 'Ch2 VBUS', 'in').wire([100, 190], [250, 190]);
  s.dot(xL, 190).wire([xL, 190], [xL, 215]);
  s.wire([250, 190], [250, 230], [lx, 230]);
  loadBox(s, xL - 30, 215, 60, 40, 'Load 2');
  s.wire([xL, 255], [xL, 290]).dot(xL, 290).wire([xL, 290], [lx, 290]);
  s.wire([xL, 290], [xL, 295]).resistor(xL, 295, xL, 345).label(xL, 320, 'RSHUNT2', '', 'right').wire([xL, 345], [xL, 350]);
  s.dot(xL, 350).wire([xL, 350], [lx, 350]).wire([xL, 350], [xL, 385]).ground(xL, 385);
  // supply, EN, bypass, pull-ups
  const rail = 140, xR = 900;
  s.wire([490, ty], [490, rail]).wire([540, ty], [540, rail]).wire([490, rail], [860, rail]);
  s.dot(540, rail).dot(490, rail);
  s.dot(620, rail).capacitor(620, rail, 620, 100).ground(620, 100).label(620, 120, 'CBYPASS', '0.1 µF', 'right');
  s.port(860, rail, 'VS 1.7–5.5 V', 'out');
  const xp = [680, 750, 820], ys = [230, 270, 310];
  s.hwire(230, rx, xR, [750, 820]);
  s.hwire(270, rx, xR, [820]);
  s.wire([rx, 310], [xR, 310]);
  xp.forEach((x, i) => { s.dot(x, rail).wire([x, rail], [x, 160]).resistor(x, 160, x, 205).wire([x, 205], [x, ys[i]]).dot(x, ys[i]); });
  s.label(680, 185, 'RSDA', '', 'right').label(750, 185, 'RSCL', '', 'right').label(820, 185, 'RALERT', '', 'right');
  s.port(xR, 230, 'SDA', 'out').port(xR, 270, 'SCL', 'out').port(xR, 310, 'ALERT', 'out');
  s.wire([rx, 350], [xR, 350]).port(xR, 350, 'A0', 'out');
  s.wire([rx, 390], [xR, 390]).port(xR, 390, 'A1', 'out');
  s.wire([430, ic.y + ic.h + 12], [430, 470]).ground(430, 470);
  return s;
}

// INA3221: three high-side shunts and loads, VS with bypass, 10 kOhm pull-ups on the five digital outputs and the open-drain alerts.
// The figure does not show what VPU connects to beyond the PV pull-up; it is drawn tied to that pull-up only, as the text describes.
export function tripleMonitorRgv({ id, part = 'INA3221' }) {
  const s = new Sheet(1060, 660, {
    top: 0,
    id,
    title: `${part} typical application circuit`,
    desc:
      `Typical application of the ${part} triple-channel I2C current and bus-voltage monitor as an overcurrent sensor, redrawn from Figure 9-1 of the datasheet. Each of the three supplies (0 to 26 V) feeds its load through a shunt resistor; the supply side of each shunt goes to VIN+ and the load side to VIN-, and each load goes to ground. ` +
      `VS has a 0.1 microfarad capacitor CBYPASS to ground. SDA, SCL, Critical, Warning and TC have 10 kilohm pull-up resistors to VS, and the power-valid output PV has a 10 kilohm pull-up to the VPU pin. A0 is brought out as an open terminal for strapping. GND goes to ground. ` +
      `The figure gives no shunt values and does not show what the VPU pin is connected to besides the PV pull-up; the thermal pad is not drawn.`,
  });
  const ic = { x: 330, y: 80, w: 230, h: 500 };
  const lx = ic.x - 12, rx = ic.x + ic.w + 12, xR = 920;
  const ch = [[120, 170], [290, 340], [460, 510]];
  const yp = { SDA: 130, SCL: 170, A0: 210, PV: 320, CRITICAL: 370, WARNING: 420, TC: 470 };
  s.ic(ic.x, ic.y, ic.w, ic.h, {
    top: [{ name: 'VS', x: 445 }, { name: 'VPU', x: 495 }],
    left: ch.flatMap(([a, b], i) => [{ name: `IN+${i + 1}`, y: a }, { name: `IN−${i + 1}`, y: b }]),
    right: Object.entries(yp).map(([name, y]) => ({ name, y })),
    bottom: [{ name: 'GND', x: 445 }],
  }, { title: part });
  const cx = 200;
  ch.forEach(([a, b], i) => {
    s.port(100, a, `Supply ${i + 1}`, 'in').wire([100, a], [lx, a]).dot(cx, a);
    s.wire([cx, a], [cx, a + 15]).resistor(cx, a + 15, cx, b - 15).wire([cx, b - 15], [cx, b]).label(cx, a + 25, `RSHUNT${i + 1}`, '', 'right');
    s.dot(cx, b).wire([cx, b], [lx, b]).wire([cx, b], [cx, b + 30]);
    loadBox(s, cx - 30, b + 30, 60, 36, `Load ${i + 1}`);
    s.wire([cx, b + 66], [cx, b + 85]).ground(cx, b + 85);
  });
  // VS rail y=40 with the bypass capacitor at its right end; VPU rail y=80 to the PV pull-up
  const xs = { PV: 600, SDA: 650, SCL: 705, CRITICAL: 760, WARNING: 815, TC: 870 };
  s.wire([445, ic.y - 12], [445, 40]).wire([445, 40], [960, 40]).dot(445, 40);
  s.dot(960, 40).capacitor(960, 40, 960, 75).ground(960, 75).label(960, 58, 'CBYPASS', '0.1 µF', 'right');
  s.text(470, 32, 'VS', { cls: 'sch-net', anchor: 'start' });
  s.wire([495, ic.y - 12], [495, 80]).wire([495, 80], [600, 80]).dot(600, 80);
  s.text(515, 74, 'VPU', { cls: 'sch-net', anchor: 'start' });
  ['SDA', 'SCL', 'CRITICAL', 'WARNING', 'TC'].forEach((k) => {
    const x = xs[k], y = yp[k];
    s.dot(x, 40).wire([x, 40], [x, 55]).resistor(x, 55, x, 105).wire([x, 105], [x, y]).dot(x, y).label(x, 80, `R${k === 'CRITICAL' ? 'CRIT' : k === 'WARNING' ? 'WARN' : k}`, '10 kΩ', 'right');
  });
  s.wire([600, 80], [600, 255]).resistor(600, 255, 600, 295).wire([600, 295], [600, 320]).dot(600, 320).label(600, 275, 'RPV', '10 kΩ', 'right');
  // horizontals, hopping the pull-up verticals that cross them (a vertical crosses a pin line if it ends below it)
  Object.entries(yp).forEach(([k, y]) => {
    const hop = Object.entries(xs).filter(([n, x]) => n !== k && (yp[n] ?? 0) > y && x > rx).map(([, x]) => x);
    s.hwire(y, rx, xR, hop);
  });
  [['SDA', 130], ['SCL', 170], ['A0', 210], ['PV', 320], ['Critical', 370], ['Warning', 420], ['TC', 470]].forEach(([n, y]) => s.port(xR, y, n, 'out'));
  s.wire([445, ic.y + ic.h + 12], [445, 620]).ground(445, 620);
  return s;
}
