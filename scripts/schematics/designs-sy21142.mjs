// Silergy SY21142: the "Application Schematic (VOUT = 5V)" on page 13 of DS_SY21142 Rev. 1.0, with the values from its BOM.
// RPG goes to the input rail, as in the figure; the page warns about it.
import { Sheet } from './lib.mjs';

export function asyncBuckSy21142({ id }) {
  const GY = 340;
  const s = new Sheet(900, 370, {
    id,
    title: 'SY21142 application schematic',
    desc:
      'SY21142 asynchronous buck for 5 V at 500 kHz, redrawn from the datasheet. VIN (4.5 to 60 V) has CIN1 47 µF, CIN2 2.2 µF and CIN3 0.1 µF to ground and feeds IN. ' +
      'RENH 10 kΩ and RENL 1 MΩ divide VIN to EN. RPG 100 kΩ goes from VIN to PG. RFS 200 kΩ goes from FS to ground. CBS 100 nF goes from BS to LX. ' +
      'LX drives a 10 µH inductor to VOUT, with the diode D from ground to LX. RH 105 kΩ and RL 20 kΩ form the FB divider with CFF 22 pF across RH. COUT is 22 µF. ' +
      'GND and the exposed pad are grounded.',
  });
  const ic = { x: 390, y: 90, w: 130, h: 200 };
  const L = ic.x - 12, R = ic.x + ic.w + 12;
  const pin = { in: 120, pg: 180, en: 250, lx: 120, fb: 190, fs: 250 };
  s.ic(ic.x, ic.y, ic.w, ic.h, {
    left: [{ name: 'IN', y: pin.in }, { name: 'PG', y: pin.pg }, { name: 'EN', y: pin.en }],
    right: [{ name: 'LX', y: pin.lx }, { name: 'FB', y: pin.fb }, { name: 'FS', y: pin.fs }],
    top: [{ name: 'BS', x: 425 }],
    bottom: [{ name: 'GND', x: 455 }],
  }, { title: 'SY21142' });
  s.wire([455, ic.y + ic.h + 12], [455, GY]).ground(455, GY);
  s.text(468, 322, 'EP to GND', { cls: 'sch-val', anchor: 'start' });

  s.port(54, pin.in, 'VIN', 'in').text(10, pin.in - 18, '4.5–60 V', { cls: 'sch-net', anchor: 'start' });
  s.wire([54, pin.in], [L, pin.in]);
  s.dot(70, pin.in).capacitor(70, pin.in, 70, GY, { polarized: true }).ground(70, GY).label(70, 285, 'CIN1', '47 µF');
  s.dot(135, pin.in).capacitor(135, pin.in, 135, GY).ground(135, GY).label(135, 285, 'CIN2', '2.2 µF');
  s.dot(200, pin.in).capacitor(200, pin.in, 200, GY).ground(200, GY).label(200, 285, 'CIN3', '0.1 µF');

  // EN divider from VIN
  s.dot(270, pin.in).resistor(270, pin.in, 270, pin.en).label(270, 205, 'RENH', '10 kΩ', 'left');
  s.wire([L, pin.en], [270, pin.en]).dot(270, pin.en);
  s.resistor(270, pin.en, 270, GY).ground(270, GY).label(270, 295, 'RENL', '1 MΩ');

  // RPG from VIN to PG
  s.dot(340, pin.in).resistor(340, pin.in, 340, pin.pg).label(340, 150, 'RPG', '100 kΩ', 'left');
  s.wire([340, pin.pg], [L, pin.pg]);

  const lxX = 570;
  s.wire([425, ic.y - 12], [425, 40]).capacitor(425, 40, 495, 40).wire([495, 40], [lxX, 40], [lxX, pin.lx]);
  s.label(460, 40, 'CBS', '100 nF', 'above');
  s.wire([R, pin.lx], [lxX, pin.lx]).dot(lxX, pin.lx);
  s.diode(lxX, 170, lxX, pin.lx).ground(lxX, 170).label(lxX, 150, 'D', 'SS310');
  s.inductor(lxX, pin.lx, 660, pin.lx).label(620, pin.lx, 'L', '10 µH', 'above');
  const outEnd = 840;
  s.wire([660, pin.lx], [outEnd, pin.lx]);
  s.port(outEnd, pin.lx, 'VOUT', 'out').text(outEnd + 46, pin.lx + 26, '5 V', { cls: 'sch-net', anchor: 'end' });

  const xh = 690, xff = 745, xo = 815;
  s.dot(xh, pin.lx).resistor(xh, pin.lx, xh, pin.fb).label(xh, 155, 'RH', '105 kΩ', 'left');
  s.wire([R, pin.fb], [xff, pin.fb]).dot(xh, pin.fb);
  s.resistor(xh, pin.fb, xh, GY).ground(xh, GY).label(xh, 285, 'RL', '20 kΩ');
  s.dot(xff, pin.lx).capacitor(xff, pin.lx, xff, pin.fb).label(xff, 155, 'CFF', '22 pF');
  s.dot(xo, pin.lx).capacitor(xo, pin.lx, xo, GY).ground(xo, GY).label(xo, 285, 'COUT', '22 µF');

  s.wire([R, pin.fs], [610, pin.fs]).resistor(610, pin.fs, 610, GY).ground(610, GY).label(610, 295, 'RFS', '200 kΩ');
  return s;
}
