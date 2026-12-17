// Schematic of the TI INA190 basic connections, redrawn from Figure 39 ("Basic Connections for the INA190") of the INA190 datasheet
// (SBOS863D). The figure draws the device as a box; so does this. ENABLE is drawn open, as in the figure (only the DDF and RSW packages have the pin).
import { Sheet } from './lib.mjs';

export function basicConnections({ id }) {
  const s = new Sheet(780, 420, {
    id,
    top: 20,
    title: 'INA190 basic connections',
    desc:
      'Basic connections of the INA190 current-sense amplifier, redrawn from Figure 39 of its datasheet. A bus voltage of minus 0.2 V to 40 V feeds a sense resistor RSENSE in series with a load that returns to ground. ' +
      'The bus side of RSENSE goes to the IN+ pin and the load side to the IN- pin. The VS pin takes 1.7 V to 5.5 V with a 0.1 microfarad bypass capacitor CBYPASS to ground, and GND is grounded. ' +
      'The ENABLE pin, present only on the DDF and RSW packages, is drawn as an open control input. The REF pin is grounded, so the output is 0 V with no current. The OUT pin is the output, which goes to an analog-to-digital converter.',
  });

  const ic = { x: 330, y: 140, w: 170, h: 150 };
  const lx = ic.x - 12, rx = ic.x + ic.w + 12;
  const yINN = 180, yINP = 250, yOUT = 190, yREF = 250, xEN = 372, xVS = 458, xGND = 415;

  s.ic(ic.x, ic.y, ic.w, ic.h, {
    left: [{ name: 'IN−', y: yINN }, { name: 'IN+', y: yINP }],
    right: [{ name: 'OUT', y: yOUT }, { name: 'REF', y: yREF }],
    top: [{ name: 'ENABLE', x: xEN }, { name: 'VS', x: xVS }],
    bottom: [{ name: 'GND', x: xGND }],
  }, { title: 'INA190', subtitle: 'U1' });

  // ---- bus, RSENSE and load (high side: the load returns to ground)
  s.add('<circle class="sch-w" cx="60" cy="70" r="3"/>');
  s.text(60, 40, 'Bus voltage', { cls: 'sch-net', anchor: 'middle' });
  s.text(60, 54, '−0.2 V to +40 V', { cls: 'sch-net', anchor: 'middle' });
  s.wire([63, 70], [120, 70]).dot(120, 70);
  s.resistor(120, 70, 230, 70).label(175, 50, 'RSENSE', '', 'right');
  s.dot(230, 70).wire([230, 70], [270, 70]);
  s.add('<rect class="sch-ic" x="270" y="46" width="80" height="48" rx="3"/>');
  s.text(310, 75, 'Load', { cls: 'sch-ictitle', anchor: 'middle' });
  s.wire([350, 70], [380, 70]).ground(380, 70);
  s.wire([120, 70], [120, yINP], [lx, yINP]);
  s.wire([230, 70], [230, yINN], [lx, yINN]);

  // ---- ENABLE (open control input), supply and bypass
  s.wire([xEN, ic.y - 12], [xEN, 106]).port(xEN, 106, 'ENABLE', 'in');
  s.text(xEN - 8, 134, 'DDF and RSW only', { cls: 'sch-net', anchor: 'end' });
  s.wire([xVS, ic.y - 12], [xVS, 106], [650, 106]).port(650, 106, 'VS', 'out');
  s.text(650, 90, '1.7 V to 5.5 V', { cls: 'sch-net', anchor: 'middle' });
  s.dot(560, 106).capacitor(560, 106, 560, 160).ground(560, 160).label(560, 128, 'CBYPASS', '0.1 µF', 'right');
  s.wire([xGND, ic.y + ic.h + 12], [xGND, 340]).ground(xGND, 340);

  // ---- output to the ADC
  s.wire([rx, yOUT], [650, yOUT]).port(650, yOUT, 'OUT', 'out');
  s.text(650, yOUT - 14, 'to the ADC', { cls: 'sch-net', anchor: 'middle' });

  // ---- REF to ground
  s.wire([rx, yREF], [560, yREF], [560, 340]).ground(560, 340);

  s.text(60, 392, 'ENABLE is drawn open, as in the datasheet figure; the datasheet says to drive it externally or tie it to VS if it is not used.', { cls: 'sch-net', anchor: 'start' });
  s.text(60, 408, 'The datasheet suggests REF go to the ADC reference input to cancel ground offset; the figure draws it to ground.', { cls: 'sch-net', anchor: 'start' });
  return s;
}
