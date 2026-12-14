// Drawings for the Texas Instruments TLV7011 / TLV7021 / TLV7012 / TLV7022 micro-power comparators (datasheet SLVSDM5F, March 2020).
//   windowComparator: Figure 35, "Window Comparator" (page 19), 3.3 V supply, three 10 MΩ resistors, two open-drain comparators wired together with a pull-up.
//   invertingHysteresis: Figure 33, "TLV701x in an Inverting Configuration With Hysteresis" (page 17), 5 V supply, three 1 MΩ resistors and a 100 kΩ load.
// Both figures draw the comparator as a plain triangle with no pin numbers. The window comparator draws each comparator inside a dashed box labelled TLV7021 (a
// single-channel open-drain part); the drawing keeps that. In the hysteresis drawing the pin numbers beside the triangle are ours (channel A of the TLV7012, from the
// pin table); the figure has none. Reference designators R1 to R3, RPU and RLOAD are the figures' own.
import { Sheet } from './lib.mjs';

/** A comparator triangle with inputs at (x, y - 13) (+ or -) and (x, y + 13), tip at (x + 52, y). plusTop: the + input is the upper one. */
function comparator(s, x, y, plusTop) {
  s.add(`<path class="sch-w" d="M${x} ${y - 26} L${x + 52} ${y} L${x} ${y + 26} Z"/>`);
  const up = plusTop ? '+' : '−';
  const dn = plusTop ? '−' : '+';
  s.text(x + 6, y - 9, up, { cls: 'sch-pin' });
  s.text(x + 6, y + 17, dn, { cls: 'sch-pin' });
}

export function windowComparator({ id, part = 'TLV7021' }) {
  const GY = 232; // ground row for the divider
  const s = new Sheet(720, 282, {
    id,
    title: 'Window comparator with two open-drain comparators',
    desc:
      'Figure 35 of the TLV7011, TLV7021, TLV7012, TLV7022 datasheet redrawn. A 3.3 V rail feeds a divider of three equal 10 megaohm resistors R1, R2 and R3 to ground; the node under R1 is the upper threshold (2.2 V) and the node above R3 is the lower threshold (1.1 V). ' +
      'The upper threshold goes to the non-inverting input of the first comparator and the sensor signal to its inverting input; the sensor signal goes to the non-inverting input of the second comparator and the lower threshold to its inverting input. ' +
      'Both outputs are open drain and are tied together with a pull-up resistor RPU to 3.3 V; the shared node goes to an active-low input of a microcontroller.',
  });
  const x0 = 120; // divider column
  const yTop = 30;
  // 3.3 V rail
  s.wire([x0, yTop], [590, yTop]);
  s.text(596, yTop + 4, '3.3 V', { cls: 'sch-net' });
  // divider R1, R2, R3
  s.resistor(x0, yTop, x0, 90).label(x0, 60, 'R1', '10 MΩ', 'left');
  s.dot(x0, 90).resistor(x0, 90, x0, 170).label(x0, 130, 'R2', '10 MΩ', 'left');
  s.dot(x0, 170).resistor(x0, 170, x0, GY - 10).label(x0, 200, 'R3', '10 MΩ', 'left');
  s.wire([x0, GY - 10], [x0, GY]).ground(x0, GY);
  // comparators
  const cx = 300;
  const cyT = 90, cyB = 215;
  comparator(s, cx, cyT, true);
  comparator(s, cx, cyB, true);
  // upper threshold (node between R1 and R2) to the + input of the top comparator
  s.wire([x0, 90], [200, 90], [200, cyT - 13], [cx, cyT - 13]);
  // lower threshold (node between R2 and R3) to the - input of the bottom comparator
  s.wire([x0, 170], [170, 170], [170, cyB + 13], [cx, cyB + 13]);
  // sensor bus: top comparator - input and bottom comparator + input
  const sx = 240;
  s.wire([sx, cyT + 13], [sx, cyB - 13]).wire([sx, cyT + 13], [cx, cyT + 13]).wire([sx, cyB - 13], [cx, cyB - 13]);
  s.dot(sx, 152).wire([sx, 152], [196, 152]);
  s.add('<circle class="sch-w" cx="193" cy="152" r="3" fill="#fff"/>');
  s.text(190, 146, 'Sensor', { cls: 'sch-net', anchor: 'end' });
  // dashed boxes around the comparators
  for (const cy of [cyT, cyB]) {
    s.add(`<rect class="sch-w" x="${cx - 22}" y="${cy - 36}" width="122" height="72" fill="none" stroke-dasharray="4 3" stroke="#c33"/>`);
    s.text(cx + 39, cy + 52, part, { cls: 'sch-val', anchor: 'middle' });
  }
  // outputs tied together with the pull-up
  const ox = 460;
  s.wire([cx + 52, cyT], [ox, cyT]).wire([cx + 52, cyB], [ox, cyB]).wire([ox, cyT], [ox, cyB]);
  s.dot(ox, 152).wire([ox, 152], [540, 152]);
  s.resistor(ox, yTop, ox, cyT).label(ox, 60, 'RPU', '', 'right');
  s.dot(ox, yTop);
  // microcontroller
  s.ic(540, 112, 90, 80, { left: [{ name: '', y: 152 }] });
  s.text(585, 156, 'MCU', { cls: 'sch-ictitle', anchor: 'middle' });
  s.text(547, 138, '<tspan style="text-decoration:overline">UV_OV</tspan>', { cls: 'sch-pin', raw: true });
  s.wire([585, yTop], [585, 100], [585, 112]).dot(585, yTop);
  s.wire([585, 192], [585, 232]).ground(585, 232);
  return s;
}

export function invertingHysteresis({ id, part = 'TLV7012' }) {
  const s = new Sheet(560, 262, {
    id,
    title: 'Inverting comparator with hysteresis',
    desc:
      `Figure 33 of the TLV7011, TLV7021, TLV7012, TLV7022 datasheet redrawn with the pin numbers of channel A of the ${part}. A 5 V rail feeds R1 (1 megaohm) to the non-inverting input node VA; R2 (1 megaohm) takes VA to ground and R3 (1 megaohm) feeds the output back to VA. ` +
      'The input VIN goes to the inverting input. The push-pull output drives a 100 kilohm load RLOAD to ground. The comparator supply pin is on the 5 V rail and the negative supply pin on ground.',
  });
  const yRail = 36;
  s.wire([130, yRail], [276, yRail]);
  s.text(130, yRail - 12, '+VCC  +5 V', { cls: 'sch-net' });
  // divider on the + input
  s.resistor(130, yRail, 130, 90).label(130, 63, 'R1', '1 MΩ', 'left');
  s.wire([130, 90], [130, 133]);
  s.dot(130, 133).resistor(130, 133, 130, 195).label(130, 164, 'R2', '1 MΩ', 'left');
  s.wire([130, 195], [130, 206]).ground(130, 206);
  s.text(112, 128, 'VA', { cls: 'sch-ref', anchor: 'end' });
  // input VIN to the - input, hop over the R1-to-VA wire
  s.port(70, 107, 'VIN', 'in');
  s.hwire(107, 70, 250, [130]);
  // VA to the + input
  s.wire([130, 133], [250, 133]);
  comparator(s, 250, 120, false);
  // supply pins at the triangle edge
  s.wire([276, 107], [276, yRail]).dot(276, yRail);
  s.wire([276, 133], [276, 160]).ground(276, 160);
  // pin numbers (ours)
  s.text(244, 100, '2', { cls: 'sch-val', anchor: 'end' });
  s.text(244, 146, '3', { cls: 'sch-val', anchor: 'end' });
  s.text(312, 114, '1', { cls: 'sch-val' });
  s.text(284, 56, '8', { cls: 'sch-val' });
  s.text(284, 152, '4', { cls: 'sch-val' });
  // output, feedback R3, load
  s.wire([302, 120], [400, 120]);
  s.dot(340, 120).wire([340, 120], [340, 225]);
  s.resistor(340, 225, 190, 225).label(265, 225, 'R3', '1 MΩ', 'above');
  s.wire([190, 225], [190, 133]).dot(190, 133);
  s.dot(400, 120).resistor(400, 120, 400, 190).label(400, 155, 'RLOAD', '100 kΩ', 'right');
  s.wire([400, 190], [400, 200]).ground(400, 200);
  s.wire([400, 120], [470, 120]);
  s.port(470, 120, 'VO', 'out');
  return s;
}
