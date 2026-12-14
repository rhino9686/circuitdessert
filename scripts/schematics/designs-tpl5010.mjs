// Drawing for the Texas Instruments TPL5010 system timer (SNAS651A): Figure 11, "Manual Reset With SPST Switch" (page 12), redrawn without the battery, regulator and
// microcontroller blocks. The 0.1 µF bypass capacitor (section 10) and the 100 kΩ pull-up (section 8.3.3) are values from the text; the figure prints neither.
import { Sheet } from './lib.mjs';

export function nanoTimer({ id }) {
  const s = new Sheet(590, 240, {
    id,
    title: 'TPL5010 timer, watchdog and reset button',
    desc:
      'Figure 11 of the TPL5010 datasheet redrawn. VDD (1.8 to 5.5 V) feeds the VDD pin, with a 0.1 µF capacitor CVDD to ground. A push button SW1 connects VDD to the DELAY/M_RST pin, and a resistor REXT connects that pin to ground. ' +
      'A 100 kΩ pull-up RP goes from VDD to the open-drain RSTn output. RSTn, WAKE and DONE connect to the microcontroller.',
  });
  const top = 36;
  s.port(56, top, 'VDD', 'in');
  s.text(10, top + 26, '1.8–5.5 V', { cls: 'sch-net' });
  s.wire([56, top], [470, top]);
  // supply bypass
  s.dot(100, top).capacitor(100, top, 100, 120).label(100, 84, 'CVDD', '0.1 µF', 'right');
  s.ground(100, 120);
  // push button from VDD to the delay pin
  const bx = 210;
  s.dot(bx, top).wire([bx, top], [bx, 80]).wire([bx, 110], [bx, 150]);
  s.add(`<circle class="sch-w" cx="${bx}" cy="83" r="3" fill="none"/>`).add(`<circle class="sch-w" cx="${bx}" cy="107" r="3" fill="none"/>`);
  s.wire([bx - 9, 83], [bx - 9, 107]).wire([bx - 18, 95], [bx - 9, 95]);
  s.text(bx - 24, 99, 'SW1', { cls: 'sch-ref', anchor: 'end' });
  // interval resistor
  s.dot(bx, 150).resistor(bx, 150, bx, 206).label(bx, 180, 'REXT', 'sets interval', 'left');
  s.ground(bx, 206);
  // timer
  s.ic(300, 74, 120, 120, {
    top: [{ name: 'VDD', x: 360 }],
    bottom: [{ name: 'GND', x: 360 }],
    left: [{ name: 'DELAY/M_RST', y: 150 }],
    right: [{ name: 'RSTn', y: 98 }, { name: 'WAKE', y: 134 }, { name: 'DONE', y: 170 }],
  });
  s.text(360, 120, 'TPL5010', { cls: 'sch-ictitle', anchor: 'middle' });
  s.wire([360, top], [360, 62]).dot(360, top);
  s.wire([360, 206], [360, 210]).ground(360, 210);
  s.wire([bx, 150], [288, 150]);
  // pull-up and the three signals to the microcontroller
  s.resistor(470, top, 470, 98).label(470, 68, 'RP', '100 kΩ', 'right');
  s.wire([432, 98], [520, 98]).dot(470, 98);
  s.wire([432, 134], [520, 134]).wire([432, 170], [520, 170]);
  s.port(520, 98, 'RSTn', 'out').port(520, 134, 'WAKE', 'out').port(520, 170, 'DONE', 'out');
  s.text(543, 196, 'to the MCU', { cls: 'sch-val', anchor: 'middle' });
  return s;
}
