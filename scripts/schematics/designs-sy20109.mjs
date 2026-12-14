// Drawing for the Silergy SY20109 (SY8871) and SY20109B 400 nA buck converters: Figure 1 of each datasheet (VOUT = 1.8 V), with its values.
// EN and STB are control inputs; the OUT pin senses the output separately from the inductor path.
import { Sheet } from './lib.mjs';

export function lowIqBuck65({ id, part = 'SY20109', vin = '2.2–6.5 V' }) {
  const GY = 300;
  const s = new Sheet(850, 330, {
    id,
    title: `${part} reference circuit`,
    desc:
      `Figure 1 of the ${part} datasheet for a 1.8 V output. VIN (${vin.replace('–', ' to ')}) feeds the VIN pin, with a 10 µF capacitor CIN to ground. ` +
      'The open-drain PG output is pulled up to VIN through 100 kΩ (RPG). EN and STB are control inputs. LX drives a 2.2 µH inductor to the 1.8 V output, ' +
      'which has a 10 µF capacitor COUT. The OUT pin connects to the output. RH (10 MΩ) from the output to FB and RL (20 MΩ) from FB to ground set the voltage, with a 10 pF capacitor CFF across RH.',
  });
  const ic = { x: 320, y: 90, w: 130, h: 160 };
  const L = ic.x - 12;
  const R = ic.x + ic.w + 12;
  const pin = { in: 110, pg: 160, en: 195, stb: 225, lx: 110, out: 160, fb: 220 };
  s.ic(ic.x, ic.y, ic.w, ic.h, {
    left: [{ name: 'VIN', y: pin.in }, { name: 'PG', y: pin.pg }, { name: 'EN', y: pin.en }, { name: 'STB', y: pin.stb }],
    right: [{ name: 'LX', y: pin.lx }, { name: 'OUT', y: pin.out }, { name: 'FB', y: pin.fb }],
    bottom: [{ name: 'GND', x: 385 }],
  }, { title: part });
  s.wire([385, ic.y + ic.h + 12], [385, GY]).ground(385, GY);

  // input side and PG pull-up
  s.port(54, pin.in, 'VIN', 'in').text(10, pin.in + 26, vin, { cls: 'sch-net', anchor: 'start' });
  s.wire([54, pin.in], [L, pin.in]);
  s.dot(120, pin.in).capacitor(120, pin.in, 120, GY).ground(120, GY).label(120, 215, 'CIN', '10 µF');
  s.dot(220, pin.in).resistor(220, pin.in, 220, pin.pg).wire([220, pin.pg], [L, pin.pg]).label(220, 138, 'RPG', '100 kΩ', 'left');
  s.port(250, pin.en, 'EN', 'in').wire([250, pin.en], [L, pin.en]);
  s.port(250, pin.stb, 'STB', 'in').wire([250, pin.stb], [L, pin.stb]);

  // LX, inductor and output rail
  s.wire([R, pin.lx], [500, pin.lx]).inductor(500, pin.lx, 580, pin.lx).label(540, pin.lx, 'L', '2.2 µH', 'above');
  s.wire([580, pin.lx], [790, pin.lx]);
  s.port(790, pin.lx, 'VOUT', 'out').text(836, pin.lx + 26, '1.8 V', { cls: 'sch-net', anchor: 'end' });

  // OUT sense, divider and CFF
  const xo = 595, xh = 640, xf = 690, xc = 745;
  s.wire([R, pin.out], [xo, pin.out], [xo, pin.lx]).dot(xo, pin.lx);
  s.dot(xh, pin.lx).resistor(xh, pin.lx, xh, pin.fb).label(xh, 185, 'RH', '10 MΩ', 'left');
  s.wire([R, pin.fb], [xf, pin.fb]).dot(xh, pin.fb);
  s.resistor(xh, pin.fb, xh, GY).ground(xh, GY).label(xh, 265, 'RL', '20 MΩ', 'left');
  s.dot(xf, pin.lx).capacitor(xf, pin.lx, xf, pin.fb).label(xf, 185, 'CFF', '10 pF');
  s.dot(xc, pin.lx).capacitor(xc, pin.lx, xc, GY).ground(xc, GY).label(xc, 260, 'COUT', '10 µF');
  return s;
}
