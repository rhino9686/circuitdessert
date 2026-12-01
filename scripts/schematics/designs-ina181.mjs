// Schematic of the TI INA181 bidirectional current-sense circuit, redrawn from Figure 8-7 ("Measuring Bidirectional Current") of the INAx181
// datasheet (SBOS793H). The figure shows the amplifier inside the device as an op amp and four resistors; here the device is a box. The figure's
// reference stage is a divider with a unity-gain buffer and a two-way switch that picks the buffered divider or the reference voltage itself.
import { Sheet } from './lib.mjs';

export function bidirectionalSense({ id }) {
  const s = new Sheet(900, 440, {
    id,
    top: 20,
    title: 'INA181 bidirectional current-sense circuit',
    desc:
      'Bidirectional current-sense circuit redrawn from Figure 8-7 of the INAx181 datasheet. A bus voltage of minus 0.2 V to 26 V feeds a sense resistor RSENSE in series with a load that returns to ground. ' +
      'The bus side of RSENSE goes to the IN+ pin and the load side to the IN- pin. The VS pin takes 2.7 V to 5.5 V with a 0.1 microfarad bypass capacitor CBYPASS to ground, and GND is grounded. ' +
      'OUT is the output. The REF pin goes through a two-way switch to either the reference voltage itself or the output of a unity-gain buffer that follows a resistor divider across the reference voltage, so the output rests at the REF voltage with no current.',
  });

  const ic = { x: 330, y: 140, w: 170, h: 160 };
  const lx = ic.x - 12, rx = ic.x + ic.w + 12;
  const yINN = 180, yINP = 260, yOUT = 180, yREF = 260, xVS = 415, xGND = 415;

  s.ic(ic.x, ic.y, ic.w, ic.h, {
    left: [{ name: 'IN−', y: yINN }, { name: 'IN+', y: yINP }],
    right: [{ name: 'OUT', y: yOUT }, { name: 'REF', y: yREF }],
    top: [{ name: 'VS', x: xVS }],
    bottom: [{ name: 'GND', x: xGND }],
  }, { title: 'INA181', subtitle: 'U1' });

  // ---- bus, RSENSE and load (high side: the load returns to ground)
  s.add('<circle class="sch-w" cx="60" cy="60" r="3"/>');
  s.text(60, 30, 'Bus voltage', { cls: 'sch-net', anchor: 'middle' });
  s.text(60, 44, '−0.2 V to +26 V', { cls: 'sch-net', anchor: 'middle' });
  s.wire([63, 60], [120, 60]).dot(120, 60);
  s.resistor(120, 60, 230, 60).label(175, 40, 'RSENSE', '', 'right');
  s.dot(230, 60).wire([230, 60], [270, 60]);
  s.add('<rect class="sch-ic" x="270" y="36" width="80" height="48" rx="3"/>');
  s.text(310, 65, 'Load', { cls: 'sch-ictitle', anchor: 'middle' });
  s.wire([350, 60], [380, 60]).ground(380, 60);
  s.wire([120, 60], [120, yINP], [lx, yINP]);
  s.wire([230, 60], [230, yINN], [lx, yINN]);

  // ---- supply and bypass
  s.wire([xVS, ic.y - 12], [xVS, 96], [340, 96]).port(340, 96, 'VS', 'in');
  s.text(300, 122, '2.7 V to 5.5 V', { cls: 'sch-net', anchor: 'start' });
  s.dot(xVS, 96).wire([xVS, 96], [560, 96]).capacitor(560, 96, 560, 150).ground(560, 150).label(560, 118, 'CBYPASS', '0.1 µF', 'right');
  s.wire([xGND, ic.y + ic.h + 12], [xGND, 330]).ground(xGND, 330);

  // ---- output
  s.wire([rx, yOUT], [600, yOUT]).port(600, yOUT, 'OUT', 'out');

  // ---- REF through a two-way switch
  const cx = 660, cy = yREF; // switch common contact
  s.wire([rx, yREF], [cx - 3, cy]);
  s.add(`<circle class="sch-w" cx="${cx}" cy="${cy}" r="3"/>`);
  s.add('<circle class="sch-w" cx="716" cy="236" r="3"/><circle class="sch-w" cx="716" cy="284" r="3"/>');
  s.add(`<line class="sch-w" x1="${cx + 3}" y1="${cy - 2}" x2="712" y2="240"/>`); // blade rests on the reference-voltage contact
  s.wire([716, 233], [716, 200], [830, 200]).dot(830, 200);
  s.add('<circle class="sch-w" cx="830" cy="150" r="3"/>');
  s.text(830, 124, 'Reference', { cls: 'sch-net', anchor: 'middle' });
  s.text(830, 138, 'voltage', { cls: 'sch-net', anchor: 'middle' });
  s.wire([830, 153], [830, 240]);
  s.resistor(830, 240, 830, 312).dot(830, 312).resistor(830, 312, 830, 392).ground(830, 392);

  // unity-gain buffer: + input on the divider midpoint, - input to the output, output to the lower contact
  s.add('<path class="sch-ic" d="M790 300 L790 360 L740 330 Z"/>');
  s.text(784, 316, '+', { cls: 'sch-pin', anchor: 'end' });
  s.text(784, 356, '−', { cls: 'sch-pin', anchor: 'end' });
  s.wire([790, 312], [830, 312]);
  s.wire([790, 348], [808, 348], [808, 380], [716, 380], [716, 330]);
  s.wire([740, 330], [716, 330]).dot(716, 330);
  s.wire([716, 287], [716, 330]);

  s.text(60, 412, 'The datasheet figure draws the amplifier inside the device (an op amp and four resistors); here it is a box.', { cls: 'sch-net', anchor: 'start' });
  s.text(60, 428, 'The gain version is not named in the figure ("Single-Channel TI Device"). The resistors in the reference stage have no values.', { cls: 'sch-net', anchor: 'start' });
  return s;
}
