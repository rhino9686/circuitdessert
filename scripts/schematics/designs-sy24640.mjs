// Schematic of the Silergy SY24640 (SQ52110) typical application, redrawn from Figure 1 of the SY24640 datasheet (DS_SY24640 Rev. 1.0).
// The figure draws the device as a box with a comparator inside; this draws the box with its pins. DELAY and HYS have nothing connected in the figure (their lines end at the comparator inside the box).
// Same circuit as the INA300's Figure 8-1 (designs-ina300.mjs). The figure labels no value on the supply capacitor, the shunt or the load; the text says to pull ALERT up to the supply with 10 kΩ.
import { Sheet } from './lib.mjs';

export function sy24640Application({ id }) {
  const s = new Sheet(900, 430, {
    id,
    top: 20,
    title: 'SY24640 typical application',
    desc:
      'Overcurrent protection with the SY24640, redrawn from Figure 1 of its datasheet. A power supply of 0 V to 36 V feeds a sense resistor in series with a load that returns to ground. IN+ is on the supply side of the sense resistor and IN- on the load side. ' +
      'VS takes 2.7 V to 5.5 V with a bypass capacitor CBYPASS to ground, whose value the figure does not give, and GND is grounded. ' +
      'The open-drain ALERT output is pulled up to VS through RPULL-UP, 10 kilohms, and goes to a processor GPIO input. ENABLE and LATCH are driven from processor GPIO pins. ' +
      'RLIMIT from LIMIT to ground sets the trip threshold, and a dashed line shows that a DAC can drive LIMIT instead. DELAY and HYS are drawn with nothing connected.',
  });
  const ic = { x: 300, y: 90, w: 190, h: 220 };
  const lx = ic.x - 12, rx = ic.x + ic.w + 12;
  const yP = 150, yN = 230;
  const yEN = 120, yLA = 156, yAL = 192, yLI = 228, yDE = 264;
  s.ic(ic.x, ic.y, ic.w, ic.h, {
    left: [{ name: 'IN+', y: yP }, { name: 'IN−', y: yN }],
    right: [{ name: 'ENABLE', y: yEN }, { name: 'LATCH', y: yLA }, { name: 'ALERT', y: yAL }, { name: 'LIMIT', y: yLI }, { name: 'DELAY', y: yDE }],
    top: [{ name: 'VS', x: 340 }],
    bottom: [{ name: 'HYS', x: 340 }, { name: 'GND', x: 410 }],
  }, { title: 'SY24640', subtitle: 'U1' });

  // ---- supply, shunt and load
  s.add('<circle class="sch-w" cx="90" cy="100" r="3"/>');
  s.text(90, 54, 'Power supply', { cls: 'sch-net', anchor: 'middle' });
  s.text(90, 70, '0 V to 36 V', { cls: 'sch-net', anchor: 'middle' });
  s.wire([90, 103], [90, yP]).dot(90, yP);
  s.resistor(90, yP, 90, yN).text(106, 194, 'shunt', { cls: 'sch-val', anchor: 'start' });
  s.dot(90, yN).wire([90, yN], [90, 262]);
  s.add('<rect class="sch-ic" x="55" y="262" width="70" height="44" rx="3"/>');
  s.text(90, 289, 'Load', { cls: 'sch-ictitle', anchor: 'middle' });
  s.wire([90, 306], [90, 326]).ground(90, 326);
  s.wire([90, yP], [lx, yP]);
  s.wire([90, yN], [lx, yN]);

  // ---- VS rail, bypass capacitor and the ALERT pull-up
  s.wire([340, ic.y - 12], [340, 50], [250, 50]).port(250, 50, 'VS', 'in').text(252, 34, '2.7 V to 5.5 V', { cls: 'sch-net', anchor: 'end' });
  s.dot(290, 50).capacitor(290, 50, 290, 100).ground(290, 100).label(290, 74, 'CBYPASS', '', 'left');
  s.wire([340, 50], [600, 50]);
  s.wire([600, 50], [600, 62]).resistor(600, 62, 600, 142);
  s.text(616, 94, 'R<tspan class="sch-sub" dy="2.5">PULL-UP</tspan>', { cls: 'sch-ref', raw: true });
  s.text(616, 107, '10 kΩ', { cls: 'sch-val' });
  s.wire([600, 142], [600, yAL]).dot(600, yAL);

  // ---- processor
  s.add('<rect class="sch-ic" x="700" y="96" width="150" height="166" rx="3"/>');
  s.text(775, 114, 'Processor', { cls: 'sch-ictitle', anchor: 'middle' });
  s.hwire(yEN, rx, 700, [600]);
  s.hwire(yLA, rx, 700, [600]);
  s.wire([rx, yAL], [700, yAL]);
  [yEN, yLA, yAL].forEach((y) => s.text(716, y + 4, 'GPIO', { cls: 'sch-pin', anchor: 'start' }));

  // ---- RLIMIT and the DAC option
  s.wire([rx, yLI], [560, yLI]).dot(560, yLI);
  s.wire([560, yLI], [560, 250]).resistor(560, 250, 560, 330).ground(560, 330);
  s.text(576, 292, 'R<tspan class="sch-sub" dy="2.5">LIMIT</tspan>', { cls: 'sch-ref', raw: true });
  s.add(`<line class="sch-w" x1="560" y1="${yLI}" x2="716" y2="${yLI}" stroke-dasharray="4 3"/>`);
  s.add(`<path class="sch-w" d="M716 ${yLI} L728 ${yLI - 12} L802 ${yLI - 12} L802 ${yLI + 12} L728 ${yLI + 12} Z"/>`);
  s.text(765, yLI + 4, 'DAC', { cls: 'sch-pin', anchor: 'middle' });

  // ---- DELAY, HYS, GND
  s.text(rx + 6, yDE + 4, 'open', { cls: 'sch-net', anchor: 'start' });
  s.text(340, ic.y + ic.h + 28, 'open', { cls: 'sch-net', anchor: 'middle' });
  s.wire([410, ic.y + ic.h + 12], [410, 350]).ground(410, 350);

  s.text(54, 392, 'DELAY and HYS are drawn with nothing connected, as in the datasheet figure.', { cls: 'sch-net', anchor: 'start' });
  s.text(54, 408, 'The datasheet sets each by tying the pin to GND or VS, or leaving it open.', { cls: 'sch-net', anchor: 'start' });
  s.text(54, 424, 'The figure gives no values for the shunt, the load or the capacitor. The dashed line is its option to drive LIMIT from a DAC.', { cls: 'sch-net', anchor: 'start' });
  return s;
}
