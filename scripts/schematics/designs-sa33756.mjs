// SA33756: the first device of the datasheet's Typical Application (page 18), with the values from the table on page 19.
import { Sheet } from './lib.mjs';

export function sa33756Application({ id }) {
  const s = new Sheet(660, 750, {
    id,
    title: 'SA33756 typical application',
    desc:
      'SA33756 across 16 series LEDs fed by an external current source. LED16 anode is at the top, LED1 cathode is grounded; LED4 joins LED5K, LED8 joins LED9K and LED12 joins LED13K. ' +
      '5 V feeds V5S with 100 nF. CPUMP has 10 nF to VMAX, and VMAX 470 pF to 1 nF to ground. VDDO feeds two dividers into ADC1 and ADC2, the second with an NTC at the bottom. RX and TX go to a CAN transceiver. FS, ADDR0_1, ADDR2, ADDR3, the GND pins and the exposed pad are grounded.',
  });
  const ic = { x: 300, y: 40, w: 130, h: 660 };
  const names = ['16', '15', '14', '13A', '13K', '12', '11', '10', '9A', '9K', '8', '7', '6', '5A', '5K', '4', '3', '2', '1A', '1K'];
  const Y = (i) => 70 + i * 32;
  const left = { V5S: 70, VDDO: 140, ADC1: 250, ADC2: 310, RX: 420, TX: 450, FS: 500, ADDR0_1: 530, ADDR2: 560, ADDR3: 590, CPUMP: 630, VMAX: 670 };
  s.ic(ic.x, ic.y, ic.w, ic.h, {
    left: Object.entries(left).map(([name, y]) => ({ name, y })),
    right: names.map((n, i) => ({ name: `LED${n}`, y: Y(i) })),
    bottom: [{ name: 'GND, EP', x: 365 }],
  }, {});
  s.text(348, 385, 'SA33756', { cls: 'sch-ictitle', anchor: 'middle' });
  s.wire([365, ic.y + ic.h + 12], [365, 718]).ground(365, 718);

  // LED string: an LED between neighbouring pins of a group, a plain link between groups
  const lx = 500;
  names.forEach((n, i) => s.wire([ic.x + ic.w + 12, Y(i)], [lx, Y(i)]).dot(lx, Y(i)));
  let led = 16;
  for (let i = 0; i < 19; i++) {
    if (i % 5 === 4) { s.wire([lx, Y(i)], [lx, Y(i + 1)]); continue; }
    s.diode(lx, Y(i), lx, Y(i + 1), { kind: 'led', side: 1 });
    s.text(lx + 34, Y(i) + 20, `LED${led}`, { cls: 'sch-ref' });
    led -= 1;
  }
  s.wire([lx, Y(0)], [lx, 30]).wire([lx, 30], [580, 30]).text(580, 22, 'LED+', { cls: 'sch-net', anchor: 'end' }).text(580, 46, 'from current source', { cls: 'sch-val', anchor: 'end' });
  s.ground(lx, Y(19));

  // supply
  s.port(54, left.V5S, '+5V', 'in').wire([54, left.V5S], [ic.x - 12, left.V5S]);
  s.capacitor(230, left.V5S, 230, 120).ground(230, 120).dot(230, left.V5S);
  s.text(216, 96, 'CV5S', { cls: 'sch-ref', anchor: 'end' }).text(216, 109, '100 nF', { anchor: 'end' });

  // ADC dividers from VDDO
  s.wire([ic.x - 12, left.VDDO], [80, left.VDDO]).dot(170, left.VDDO);
  s.resistor(80, left.VDDO, 80, left.ADC1).text(64, 198, 'RADC1H', { cls: 'sch-ref', anchor: 'end' });
  s.dot(80, left.ADC1).hwire(left.ADC1, 80, ic.x - 12, [170]);
  s.resistor(80, left.ADC1, 80, 330).ground(80, 330).text(64, 294, 'RADC1L', { cls: 'sch-ref', anchor: 'end' });
  s.resistor(170, left.VDDO, 170, left.ADC2).text(186, 198, 'RADC2H', { cls: 'sch-ref' });
  s.dot(170, left.ADC2).wire([170, left.ADC2], [ic.x - 12, left.ADC2]);
  s.resistor(170, left.ADC2, 170, 380).ground(170, 380).text(186, 349, 'NTC (RADC2L)', { cls: 'sch-ref' });

  // UART to the transceiver
  for (const [name, y] of [['transceiver RXD', left.RX], ['transceiver TXD', left.TX]]) {
    s.wire([200, y], [ic.x - 12, y]).text(194, y + 4, name, { cls: 'sch-net', anchor: 'end' });
  }

  // FS and address pins to ground
  for (const y of [left.FS, left.ADDR0_1, left.ADDR2, left.ADDR3]) s.wire([240, y], [ic.x - 12, y]);
  s.wire([240, left.FS], [240, 594]).dot(240, left.ADDR0_1).dot(240, left.ADDR2).dot(240, left.ADDR3).ground(240, 594);

  // charge pump
  s.wire([200, left.CPUMP], [ic.x - 12, left.CPUMP]).wire([200, left.VMAX], [ic.x - 12, left.VMAX]);
  s.capacitor(200, left.CPUMP, 200, left.VMAX).dot(200, left.VMAX);
  s.text(184, 646, 'CPUMP', { cls: 'sch-ref', anchor: 'end' }).text(184, 659, '10 nF', { anchor: 'end' });
  s.capacitor(200, left.VMAX, 200, 718).ground(200, 718);
  s.text(184, 694, 'CVMAX', { cls: 'sch-ref', anchor: 'end' }).text(184, 707, '470 pF–1 nF', { anchor: 'end' });
  return s;
}
