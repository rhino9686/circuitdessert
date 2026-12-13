// Drawing for the Texas Instruments TPS65218D0 PMIC: the power connections of Figure 1-1, "Simplified Schematic" (datasheet SLDS234B, December 2017 revised September 2018, page 3).
// Values are the figure's: 4.7 uF on each input, 10 uF on the DCDC1, DCDC2 and DCDC3 outputs, 1.5 uH inductors on DCDC1 to DCDC4, 100 nF and 47 uF on DCDC4, 22 uF on DCDC5 and DCDC6, 10 uF on LDO1,
// 4.7 uF on IN_BU and CC with 10 ohm in the CC line, 1 uF on SYS_BU and INT_LDO. Figure 1-1 labels the DCDC5 inductor 1.5 uH and the DCDC6 inductor 10 uH; the text (section 6.2.2.1) and Table 6-2 say 10 uH
// for both, so this drawing uses 10 uH for both. Not drawn: the load switches LS1 to LS3 and their capacitors, the 100 kohm pull-ups on the digital pins, the push button, DC34_SEL, PFI, the GPIO pins and the optional parts around CC.
import { Sheet } from './lib.mjs';

export function tps65218Application({ id, part = 'TPS65218D0' }) {
  const GY = 730;
  const s = new Sheet(940, 770, {
    top: 0,
    id,
    title: `${part} power connections`,
    desc:
      `The power connections of the ${part} simplified schematic redrawn. A 2.7 V to 5.5 V system supply feeds IN_DCDC1, IN_DCDC2, IN_DCDC3, IN_DCDC4, IN_LDO1 and IN_BIAS, with a 4.7 microfarad capacitor on each input. ` +
      `DCDC1, DCDC2 and DCDC3 each have a 1.5 microhenry inductor from the L pin to the output, a 10 microfarad output capacitor and the FB pin tied to the output. ` +
      `DCDC4 has a 1.5 microhenry inductor between L4A and L4B, and 100 nanofarad and 47 microfarad capacitors on the DCDC4 pin. ` +
      `DCDC5 and DCDC6, the backup converters, each have a 10 microhenry inductor and a 22 microfarad output capacitor, with FB tied to the output. LDO1 has a 10 microfarad output capacitor. ` +
      `IN_BU and CC each have a 4.7 microfarad capacitor, CC through a 10 ohm resistor from a coin cell, and SYS_BU and INT_LDO each have 1 microfarad. The exposed pad goes to ground.`,
  });
  const ic = { x: 300, y: 30, w: 200, h: 660 };
  const R = ic.x + ic.w + 12, L = ic.x - 12, B = ic.y + ic.h + 12;
  const right = [
    { name: 'L1', y: 60 }, { name: 'FB1', y: 92 }, { name: 'L2', y: 150 }, { name: 'FB2', y: 182 }, { name: 'L3', y: 240 }, { name: 'FB3', y: 272 },
    { name: 'L4A', y: 330 }, { name: 'L4B', y: 358 }, { name: 'DCDC4', y: 386 },
    { name: 'L5', y: 480 }, { name: 'FB5', y: 512 }, { name: 'L6', y: 570 }, { name: 'FB6', y: 602 }, { name: 'LDO1', y: 660 },
  ];
  const left = [
    { name: 'IN_DCDC1', y: 60 }, { name: 'IN_DCDC2', y: 100 }, { name: 'IN_DCDC3', y: 140 }, { name: 'IN_DCDC4', y: 180 }, { name: 'IN_LDO1', y: 220 }, { name: 'IN_BIAS', y: 260 },
    { name: 'IN_BU', y: 380 }, { name: 'CC', y: 480 }, { name: 'SYS_BU', y: 580 }, { name: 'INT_LDO', y: 640 },
  ];
  s.ic(ic.x, ic.y, ic.w, ic.h, { left, right, bottom: [{ name: 'PAD', x: 400 }] }, { title: part, subtitle: 'U1' });

  // system supply bus to the six supply inputs
  const xb = 110;
  s.wire([xb, 60], [xb, 260]);
  for (const y of [60, 100, 140, 180, 220, 260]) s.wire([L, y], [xb, y]);
  for (const y of [100, 140, 180, 220]) s.dot(xb, y);
  s.port(54, 160, 'VIN', 'in').text(10, 186, '2.7 V to 5.5 V', { cls: 'sch-net', anchor: 'start' });
  s.wire([54, 160], [xb, 160]).dot(xb, 160);
  s.capacitor(xb, 260, xb, 330).ground(xb, 330).label(xb, 296, 'CIN', '4.7 µF each', 'left');

  // backup supply pins
  s.wire([L, 380], [xb, 380]).dot(xb, 380).capacitor(xb, 380, xb, 430).ground(xb, 430).label(xb, 405, 'C', '4.7 µF', 'left');
  s.wire([xb, 380], [54, 380]);
  s.port(54, 380, 'IN_BU', 'in');
  s.wire([L, 480], [xb, 480]).dot(xb, 480).capacitor(xb, 480, xb, 530).ground(xb, 530).label(xb, 505, 'C', '4.7 µF', 'left');
  s.resistor(xb, 480, 54, 480).label(82, 480, 'R', '10 Ω', 'above');
  s.port(54, 480, 'CELL', 'in').text(10, 506, 'coin cell', { cls: 'sch-net', anchor: 'start' });
  s.wire([L, 580], [xb, 580]).dot(xb, 580).capacitor(xb, 580, xb, 630).ground(xb, 630).label(xb, 605, 'C', '1 µF', 'left');
  s.wire([L, 640], [xb + 70, 640]).dot(xb + 70, 640).capacitor(xb + 70, 640, xb + 70, 700).ground(xb + 70, 700).label(xb + 70, 670, 'C', '1 µF', 'right');

  // exposed pad
  s.wire([400, B], [400, GY]).ground(400, GY);

  // outputs
  const xp = 880;
  const buck = (y, fb, ref, lv, cv, name, note) => {
    const xi = R + 100, xn = xi + 90;
    s.inductor(R, y, xi, y).label((R + xi) / 2, y, ref, lv, 'above');
    s.wire([xi, y], [xp, y]);
    s.wire([R, fb], [xi + 20, fb], [xi + 20, y]).dot(xi + 20, y);
    s.dot(xn, y).capacitor(xn, y, xn, y + 60).ground(xn, y + 60).label(xn, y + 30, 'C', cv, 'right');
    s.port(xp, y, name, 'out').text(xp + 46, y + 26, note, { cls: 'sch-net', anchor: 'end' });
  };
  buck(60, 92, 'L1', '1.5 µH', '10 µF', 'DCDC1', '1.1 V');
  buck(150, 182, 'L2', '1.5 µH', '10 µF', 'DCDC2', '1.1 V');
  buck(240, 272, 'L3', '1.5 µH', '10 µF', 'DCDC3', '1.2 V');
  buck(480, 512, 'L5', '10 µH', '22 µF', 'DCDC5', '1.0 V');
  buck(570, 602, 'L6', '10 µH', '22 µF', 'DCDC6', '1.8 V');
  // DCDC4: the inductor sits between L4A and L4B
  const xi4 = R + 100, xr4 = xi4 + 30, xn4 = xi4 + 90;
  s.inductor(R, 330, xi4, 330).label((R + xi4) / 2, 330, 'L4', '1.5 µH', 'above');
  s.wire([xi4, 330], [xr4, 330], [xr4, 358], [R, 358]);
  s.wire([R, 386], [xp, 386]).dot(xn4, 386).dot(xn4 + 50, 386);
  s.capacitor(xn4, 386, xn4, 440).ground(xn4, 440).label(xn4, 413, 'C', '100 nF', 'left');
  s.capacitor(xn4 + 50, 386, xn4 + 50, 440).ground(xn4 + 50, 440).label(xn4 + 50, 413, 'C', '47 µF', 'right');
  s.port(xp, 386, 'DCDC4', 'out').text(xp + 46, 412, '3.3 V', { cls: 'sch-net', anchor: 'end' });
  // LDO1
  s.wire([R, 660], [xp, 660]).dot(R + 90, 660).capacitor(R + 90, 660, R + 90, GY).ground(R + 90, GY).label(R + 90, 695, 'C', '10 µF', 'right');
  s.port(xp, 660, 'LDO1', 'out').text(xp + 46, 686, '1.8 V', { cls: 'sch-net', anchor: 'end' });
  return s;
}
