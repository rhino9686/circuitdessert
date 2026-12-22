// Schematic of the TI TPS62827 typical application, redrawn from Figure 8-2 of the TPS6282x datasheet (SLVSEF9I):
// 2.5 V to 5.5 V in, 1.8 V out, L1 0.47 uH, C1 4.7 uF, C2 3 x 10 uF, C3 120 pF, R1 200 k, R2 100 k, R3 100 k power-good pull-up.
// Figure 8-1 (TPS62826x) differs: C2 is 2 x 10 uF and EN is wired to VIN; it is not drawn. EN is drawn with nothing connected, as in Figure 8-2.
import { Sheet } from './lib.mjs';

export function tps62827Application({ id }) {
  const s = new Sheet(900, 340, {
    id,
    top: 40,
    title: 'TPS62827 reference circuit',
    desc:
      'Typical application of the TPS62827 buck converter, redrawn from Figure 8-2 of the TPS6282x datasheet. VIN (2.5 V to 5.5 V) feeds the VIN pin with a 4.7 microfarad capacitor C1 to ground. ' +
      'R3, 100 kilohms, pulls the open-drain PG pin up to VIN and the PG node is the VPG output. The EN pin is drawn with nothing connected, as in the figure. ' +
      'SW drives the 0.47 microhenry inductor L1 to the 1.8 V output, which has C2, three 10 microfarad capacitors. R1 (200 kilohms) and R2 (100 kilohms) form the feedback divider to FB, with a 120 picofarad capacitor C3 across R1.',
  });
  const ic = { x: 290, y: 80, w: 150, h: 140 };
  const yV = 110, yE = 150, yP = 190; // VIN, EN, PG rows on the left; SW and FB on the right
  const lx = ic.x - 12, rx = ic.x + ic.w + 12;
  const GY = 280;
  s.ic(ic.x, ic.y, ic.w, ic.h, {
    left: [{ name: 'VIN', y: yV }, { name: 'EN', y: yE }, { name: 'PG', y: yP }],
    right: [{ name: 'SW', y: yV }, { name: 'FB', y: yP }],
    bottom: [{ name: 'GND', x: 365 }],
  }, { title: 'TPS62827', subtitle: 'U1' });
  s.wire([365, ic.y + ic.h + 12], [365, GY]).ground(365, GY);

  // ---- input rail, C1, and the power-good pull-up R3 with the VPG output
  s.port(54, yV, 'VIN', 'in').text(10, yV + 26, '2.5 V to 5.5 V', { cls: 'sch-net', anchor: 'start' });
  s.wire([54, yV], [lx, yV]);
  s.dot(100, yV).resistor(100, yV, 100, yP).label(100, 140, 'R3', '100 kΩ', 'right');
  s.wire([100, yP], [lx, yP]).dot(100, yP);
  s.wire([100, yP], [54, yP]).port(54, yP, 'VPG', 'in');
  s.dot(210, yV).capacitor(210, yV, 210, 160).ground(210, 160).label(210, 128, 'C1', '4.7 µF', 'right');
  s.text(lx - 8, yE + 4, 'open', { cls: 'sch-net', anchor: 'end' });

  // ---- SW, inductor, output rail
  const outEnd = 830;
  s.wire([rx, yV], [480, yV]).inductor(480, yV, 560, yV).label(520, yV, 'L1', '0.47 µH', 'above');
  s.wire([560, yV], [outEnd, yV]);
  s.port(outEnd, yV, 'VOUT', 'out').text(outEnd + 46, yV + 26, '1.8 V', { cls: 'sch-net', anchor: 'end' });
  s.dot(620, yV).capacitor(620, yV, 620, 160).ground(620, 160).label(620, 128, 'C2', '3 × 10 µF', 'right');

  // ---- feedback divider and C3
  s.dot(700, yV).resistor(700, yV, 700, yP).label(700, 150, 'R1', '200 kΩ', 'right');
  s.wire([rx, yP], [780, yP]).dot(700, yP);
  s.resistor(700, yP, 700, GY).ground(700, GY).label(700, 238, 'R2', '100 kΩ', 'right');
  s.dot(780, yV).capacitor(780, yV, 780, yP).dot(780, yP).label(780, 140, 'C3', '120 pF', 'right');

  s.text(54, 306, 'EN is drawn with nothing connected, as in the datasheet figure; the pin table says not to leave it floating.', { cls: 'sch-net', anchor: 'start' });
  s.text(54, 322, 'Figure 8-1 (TPS62826x), not drawn, ties EN to VIN and uses 2 × 10 µF at C2.', { cls: 'sch-net', anchor: 'start' });
  return s;
}
