// Drawing for the Richtek RT6365GSP 60 V, 5 A asynchronous buck converter: the "400kHz, 5V, 5A Step-Down Converter" circuit in "Typical Application Circuit" (datasheet DS6365-02, March 2020, page 14).
// Values are the figure's: C1-C4 2.2 uF (drawn as one capacitor), CBOOT 0.1 uF, L1 6.8 uH (Cyntec VCHA075D-6R8MS6), D1 SS5P6, R1 52.3 kOhm, R2 10 kOhm, COMP network C5 8.2 nF in series with R3 10.5 kOhm
// and C6 100 pF, RRT 249 kOhm, C7-C9 47 uF (drawn as one capacitor). The figure draws VIN, EN and COMP on the left, BOOT, SW, FB and RT/SYNC on the right and GND with the exposed pad on the bottom; so does this drawing.
import { Sheet } from './lib.mjs';

export function buck5VRt6365({ id, part = 'RT6365GSP' }) {
  const GY = 300;
  const s = new Sheet(940, 330, {
    top: 0,
    id,
    title: `${part} 5 V, 5 A application circuit`,
    desc:
      `The 400 kilohertz, 5 volt, 5 amp circuit from the ${part} datasheet redrawn, for an 8 V to 60 V input. ` +
      `VIN feeds the VIN pin, with four 2.2 microfarad input capacitors C1 to C4 drawn as one capacitor to ground. The EN pin takes an enable signal. ` +
      `GND and the exposed pad go to ground. CBOOT (0.1 microfarad) connects BOOT to SW. SW drives the 6.8 microhenry inductor L1 to the 5 V output, and the Schottky diode D1 runs from ground to the SW node. ` +
      `R1 (52.3 kilohm) from the output and R2 (10 kilohm) to ground form the feedback divider to FB. C7 to C9 (three 47 microfarad capacitors, drawn as one) are the output capacitors. ` +
      `RRT (249 kilohm) from RT/SYNC to ground sets 400 kilohertz. The COMP pin goes to ground through R3 (10.5 kilohm) in series with C5 (8.2 nanofarad), and through C6 (100 picofarad) in parallel with them.`,
  });
  const ic = { x: 330, y: 40, w: 170, h: 214 };
  const L = ic.x - 12, R = ic.x + ic.w + 12, B = ic.y + ic.h + 12;
  const pin = { vin: 70, en: 120, comp: 190, boot: 70, sw: 110, fb: 170, rt: 220 };
  s.ic(ic.x, ic.y, ic.w, ic.h, {
    left: [{ name: 'VIN', y: pin.vin }, { name: 'EN', y: pin.en }, { name: 'COMP', y: pin.comp }],
    right: [{ name: 'BOOT', y: pin.boot }, { name: 'SW', y: pin.sw }, { name: 'FB', y: pin.fb }, { name: 'RT/SYNC', y: pin.rt }],
    bottom: [{ name: 'GND', x: 380 }, { name: 'PAD', x: 450 }],
  }, { title: part, subtitle: 'U1' });

  // input: VIN rail with C1-C4, enable signal
  s.port(54, pin.vin, 'VIN', 'in').text(10, pin.vin + 26, '8 V to 60 V', { cls: 'sch-net', anchor: 'start' });
  s.wire([54, pin.vin], [L, pin.vin]);
  s.dot(120, pin.vin).capacitor(120, pin.vin, 120, GY).ground(120, GY).label(120, 175, 'C1–C4', '4 × 2.2 µF', 'left');
  s.port(54, pin.en, 'EN', 'in').text(10, pin.en + 26, 'Enable signal', { cls: 'sch-net', anchor: 'start' });
  s.hwire(pin.en, 54, L, [120]);

  // compensation: C6 to ground, and R3 in series with C5 to ground
  s.wire([L, pin.comp], [210, pin.comp]);
  s.capacitor(210, pin.comp, 210, GY).ground(210, GY).label(210, 250, 'C6', '100 pF', 'left');
  s.dot(270, pin.comp).resistor(270, pin.comp, 270, 238).label(270, 214, 'R3', '10.5 kΩ', 'right');
  s.capacitor(270, 238, 270, GY).ground(270, GY).label(270, 268, 'C5', '8.2 nF', 'right');

  // ground and exposed pad
  s.wire([380, B], [380, GY]).ground(380, GY);
  s.wire([450, B], [450, 284], [380, 284]).dot(380, 284);

  // bootstrap and SW node
  const xb = 560, xd = 620;
  s.wire([R, pin.boot], [xb, pin.boot]).capacitor(xb, pin.boot, xb, pin.sw).label(xb, 90, 'CBOOT', '0.1 µF', 'right');
  s.wire([R, pin.sw], [xd, pin.sw]).dot(xb, pin.sw).dot(xd, pin.sw);
  s.diode(xd, GY, xd, pin.sw).ground(xd, GY).label(xd, 235, 'D1', 'SS5P6', 'right');
  s.inductor(xd, pin.sw, 740, pin.sw).label(680, pin.sw, 'L1', '6.8 µH', 'above');

  // RT/SYNC resistor to ground
  s.resistor(R, pin.rt, 580, pin.rt).ground(580, pin.rt).label(546, pin.rt, 'RRT', '249 kΩ', 'above');

  // output, feedback divider and output capacitors
  const xf = 780, xo = 836;
  s.wire([740, pin.sw], [880, pin.sw]);
  s.port(880, pin.sw, 'VOUT', 'out').text(930, pin.sw + 26, '5 V / 5 A', { cls: 'sch-net', anchor: 'end' });
  s.dot(xf, pin.sw).resistor(xf, pin.sw, xf, pin.fb).label(xf, 140, 'R1', '52.3 kΩ', 'left');
  s.hwire(pin.fb, R, xf, [xd]).dot(xf, pin.fb);
  s.resistor(xf, pin.fb, xf, GY).ground(xf, GY).label(xf, 235, 'R2', '10 kΩ', 'left');
  s.dot(xo, pin.sw).capacitor(xo, pin.sw, xo, GY).ground(xo, GY).label(xo, 205, 'C7–C9', '3 × 47 µF');
  return s;
}
