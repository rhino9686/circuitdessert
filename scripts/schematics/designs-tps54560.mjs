// Drawing for the Texas Instruments TPS54560 60 V, 5 A step-down converter: Figure 33, "5 V Output TPS54560 Design Example" (datasheet SLVSBN0C,
// page 24). The values are the figure's. The figure draws the pins in package order and joins FB to the divider with a net label; here the two right-hand
// pins FB and COMP are drawn in swapped order so the feedback wire runs above the compensation network without crossing it. The part number printed
// in the figure is TPS54560DDA; the pin numbers are not drawn.
import { Sheet } from './lib.mjs';

export function buckTps54560({ id, part = 'TPS54560' }) {
  const GY = 310; // ground row
  const s = new Sheet(1080, 340, {
    id,
    title: `${part} 5 V design example`,
    desc:
      `Figure 33 of the ${part} datasheet redrawn: a 5 V, 5 A step-down converter for a 7 V to 60 V input. ` +
      `VIN feeds the VIN pin, with four 2.2 µF ceramic capacitors (C10, C3, C1, C2) to ground. ` +
      `EN is set by R1 (442 kΩ) from VIN and R2 (90.9 kΩ) to ground, and RT/CLK has R3 (243 kΩ) to ground. ` +
      `C4 (0.1 µF) connects BOOT to the SW node. SW drives the 7.2 µH inductor L1 to the 5 V output; the catch diode D1 (B560C) runs from ground to the SW node. ` +
      `The output has three 47 µF capacitors (C6, C7, C9). R5 (53.6 kΩ) from the output and R6 (10.2 kΩ) to ground form the feedback divider to FB. ` +
      `COMP has R4 (16.9 kΩ) in series with C5 (4700 pF) to ground, and C8 (47 pF) from COMP to ground. The exposed pad and GND are grounded.`,
  });
  const ic = { x: 420, y: 80, w: 150, h: 180 };
  const L = ic.x - 12; // left pin stubs end here (408)
  const R = ic.x + ic.w + 12; // right pin stubs end here (582)
  const pin = { boot: 110, vin: 150, en: 190, rt: 230, sw: 110, gnd: 150, fb: 190, comp: 230 };
  s.ic(ic.x, ic.y, ic.w, ic.h, {
    left: [{ name: 'BOOT', y: pin.boot }, { name: 'VIN', y: pin.vin }, { name: 'EN', y: pin.en }, { name: 'RT/CLK', y: pin.rt }],
    right: [{ name: 'SW', y: pin.sw }, { name: 'GND', y: pin.gnd }, { name: 'FB', y: pin.fb }, { name: 'COMP', y: pin.comp }],
    bottom: [{ name: 'PAD', x: 495 }],
  }, { title: part });

  // exposed pad and GND pin to ground
  s.wire([495, ic.y + ic.h + 12], [495, GY]).ground(495, GY);
  s.ground(R, pin.gnd);

  // input: VIN rail, four 2.2 µF ceramic capacitors
  s.port(54, pin.vin, 'VIN', 'in').text(10, pin.vin + 26, '7 V to 60 V', { cls: 'sch-net', anchor: 'start' });
  s.wire([54, pin.vin], [L, pin.vin]);
  [['C10', 90], ['C3', 150], ['C1', 210], ['C2', 270]].forEach(([ref, x]) => {
    s.dot(x, pin.vin).capacitor(x, pin.vin, x, GY).ground(x, GY).label(x, 262, ref, '2.2 µF');
  });

  // enable: R1 from VIN, R2 to ground
  const xe = 365;
  s.dot(xe, pin.vin).resistor(xe, pin.vin, xe, pin.en).label(xe, 170, 'R1', '442 kΩ', 'left');
  s.dot(xe, pin.en).wire([xe, pin.en], [L, pin.en]);
  s.resistor(xe, pin.en, xe, GY).ground(xe, GY).label(xe, 232, 'R2', '90.9 kΩ', 'left');

  // frequency: R3 from RT/CLK to ground
  s.wire([L, pin.rt], [395, pin.rt]).resistor(395, pin.rt, 395, GY).ground(395, GY).label(395, 270, 'R3', '243 kΩ');

  // bootstrap: BOOT, C4 over to the SW node
  const swX = 616;
  s.wire([L, pin.boot], [L, 50]).capacitor(L, 50, 500, 50).wire([500, 50], [swX, 50], [swX, pin.sw]);
  s.label(454, 50, 'C4', '0.1 µF', 'above');

  // SW node: catch diode to ground, inductor to the output
  s.wire([R, pin.sw], [swX, pin.sw]).dot(swX, pin.sw);
  s.diode(swX, 160, swX, pin.sw).ground(swX, 160).label(swX, 135, 'D1', 'B560C');
  s.inductor(swX, pin.sw, 716, pin.sw).label(666, pin.sw, 'L1', '7.2 µH', 'above');
  const outEnd = 1020;
  s.wire([716, pin.sw], [outEnd, pin.sw]);
  s.port(outEnd, pin.sw, 'VOUT', 'out').text(outEnd + 46, pin.sw + 26, '5 V, 5 A', { cls: 'sch-net', anchor: 'end' });

  // feedback divider: R5 from the output, R6 to ground, FB wire above the compensation network
  const xf = 800;
  s.dot(xf, pin.sw).resistor(xf, pin.sw, xf, pin.fb).label(xf, 150, 'R5', '53.6 kΩ');
  s.wire([R, pin.fb], [xf, pin.fb]).dot(xf, pin.fb);
  s.resistor(xf, pin.fb, xf, GY).ground(xf, GY).label(xf, 250, 'R6', '10.2 kΩ');

  // output capacitors
  [['C6', 870], ['C7', 926], ['C9', 982]].forEach(([ref, x]) => {
    s.dot(x, pin.sw).capacitor(x, pin.sw, x, GY).ground(x, GY).label(x, 262, ref, '47 µF');
  });

  // compensation: R4 in series with C5 to ground, C8 from COMP to ground
  const xr = 640, xc8 = 716;
  s.wire([R, pin.comp], [xc8, pin.comp]).dot(xr, pin.comp);
  s.resistor(xr, pin.comp, xr, 270).label(xr, 250, 'R4', '16.9 kΩ');
  s.capacitor(xr, 270, xr, GY).ground(xr, GY).label(xr, 292, 'C5', '4700 pF');
  s.capacitor(xc8, pin.comp, xc8, GY).ground(xc8, GY).label(xc8, 262, 'C8', '47 pF');
  return s;
}
