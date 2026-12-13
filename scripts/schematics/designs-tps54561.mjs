// Drawing for the Texas Instruments TPS54561 60 V, 5 A step-down converter: Figure 8-1, "5-V Output TPS54561 Design Example" (datasheet SLVSBO1G,
// page 30). The values are the figure's. The figure draws the pins in package order and joins FB to the divider with a net label; here the two
// right-hand pins FB and COMP are drawn in swapped order so the feedback wire runs above the compensation network without crossing it, and PWRGD
// is drawn on the bottom edge so its pull-up resistor does not cross the bootstrap wire. The part number printed in the figure is TPS54561DPR; the
// pin numbers are not drawn. The figure's headers and test points are left out, as is its unpopulated electrolytic input capacitor C11 and output
// capacitor C12 (both marked DNP).
import { Sheet } from './lib.mjs';

export function buckTps54561({ id, part = 'TPS54561' }) {
  const GY = 340; // ground row
  const s = new Sheet(1130, 410, {
    id,
    title: `${part} 5 V design example`,
    desc:
      `Figure 8-1 of the ${part} datasheet redrawn: a 5 V, 5 A step-down converter for a 7 V to 60 V input. ` +
      `VIN feeds the VIN pin, with four 2.2 µF ceramic capacitors (C10, C3, C1, C2) to ground. ` +
      `EN is set by R1 (442 kΩ) from VIN and R2 (90.9 kΩ) to ground, SS/TR has C13 (0.01 µF) to ground, and RT/CLK has R3 (243 kΩ) to ground. ` +
      `C4 (0.1 µF) connects BOOT to the SW node. SW drives the 7.2 µH inductor L1 to the 5 V output; the catch diode D1 (PDS760) runs from ground to the SW node. ` +
      `The output has three 47 µF capacitors (C6, C7, C9). R7 (49.9 Ω), R5 (53.6 kΩ) and R6 (10.2 kΩ) run in series from the output to ground, and the feedback pin FB is taken from the junction of R5 and R6. ` +
      `COMP has R4 (16.9 kΩ) in series with C5 (4700 pF) to ground, and C8 (47 pF) from COMP to ground. PWRGD has the pull-up R8 (1 kΩ) to a pull-up supply that the figure leaves open. The exposed pad and GND are grounded.`,
  });
  const ic = { x: 460, y: 80, w: 150, h: 220 };
  const L = ic.x - 12; // left pin stubs end here (448)
  const R = ic.x + ic.w + 12; // right pin stubs end here (622)
  const pin = { boot: 110, vin: 150, en: 190, ss: 230, rt: 270, sw: 110, gnd: 150, fb: 190, comp: 230 };
  s.ic(ic.x, ic.y, ic.w, ic.h, {
    left: [{ name: 'BOOT', y: pin.boot }, { name: 'VIN', y: pin.vin }, { name: 'EN', y: pin.en }, { name: 'SS/TR', y: pin.ss }, { name: 'RT/CLK', y: pin.rt }],
    right: [{ name: 'SW', y: pin.sw }, { name: 'GND', y: pin.gnd }, { name: 'FB', y: pin.fb }, { name: 'COMP', y: pin.comp }],
    bottom: [{ name: 'PWRGD', x: 500 }, { name: 'PAD', x: 570 }],
  }, { title: part });
  const yb = ic.y + ic.h + 12; // bottom pin stubs end here (312)

  // exposed pad and GND pin to ground
  s.wire([570, yb], [570, GY]).ground(570, GY);
  s.ground(R, pin.gnd);

  // power good: pull-up R8 from PWRGD to a supply the figure does not name
  s.wire([500, yb], [500, 322]).resistor(500, 322, 500, 362).label(500, 342, 'R8', '1 kΩ');
  s.text(500, 392, 'PWRGD PULL UP', { cls: 'sch-net', anchor: 'middle' });

  // input: VIN rail, four 2.2 µF ceramic capacitors
  s.port(54, pin.vin, 'VIN', 'in').text(10, pin.vin + 26, '7 V to 60 V', { cls: 'sch-net', anchor: 'start' });
  s.wire([54, pin.vin], [L, pin.vin]);
  [['C10', 80], ['C3', 135], ['C1', 190], ['C2', 245]].forEach(([ref, x]) => {
    s.dot(x, pin.vin).capacitor(x, pin.vin, x, GY).ground(x, GY).label(x, 262, ref, '2.2 µF');
  });

  // enable: R1 from VIN, R2 to ground
  const xe = 305;
  s.dot(xe, pin.vin).resistor(xe, pin.vin, xe, pin.en).label(xe, 170, 'R1', '442 kΩ');
  s.dot(xe, pin.en).wire([xe, pin.en], [L, pin.en]);
  s.resistor(xe, pin.en, xe, GY).ground(xe, GY).label(xe, 265, 'R2', '90.9 kΩ');

  // soft start / tracking: C13 to ground
  const xs = 385;
  s.wire([L, pin.ss], [xs, pin.ss]).capacitor(xs, pin.ss, xs, GY).ground(xs, GY).label(xs, 290, 'C13', '0.01 µF', 'left');

  // frequency: R3 from RT/CLK to ground
  const xr3 = 430;
  s.wire([L, pin.rt], [xr3, pin.rt]).resistor(xr3, pin.rt, xr3, GY).ground(xr3, GY).label(xr3, 318, 'R3', '243 kΩ');

  // bootstrap: BOOT, C4 over to the SW node
  const swX = 656;
  s.wire([L, pin.boot], [L, 50]).capacitor(L, 50, 540, 50).wire([540, 50], [swX, 50], [swX, pin.sw]);
  s.label(494, 50, 'C4', '0.1 µF', 'above');

  // SW node: catch diode to ground, inductor to the output
  s.wire([R, pin.sw], [swX, pin.sw]).dot(swX, pin.sw);
  s.diode(swX, 160, swX, pin.sw).ground(swX, 160).label(swX, 135, 'D1', 'PDS760');
  s.inductor(swX, pin.sw, 756, pin.sw).label(706, pin.sw, 'L1', '7.2 µH', 'above');
  const outEnd = 1070;
  s.wire([756, pin.sw], [outEnd, pin.sw]);
  s.port(outEnd, pin.sw, 'VOUT', 'out').text(outEnd + 46, pin.sw + 26, '5 V, 5 A', { cls: 'sch-net', anchor: 'end' });

  // feedback divider: R7, R5 from the output, R6 to ground, FB tapped between R5 and R6 and drawn above the compensation network
  const xf = 840;
  s.dot(xf, pin.sw).resistor(xf, pin.sw, xf, 150).label(xf, 130, 'R7', '49.9 Ω');
  s.resistor(xf, 150, xf, pin.fb).label(xf, 170, 'R5', '53.6 kΩ');
  s.wire([R, pin.fb], [xf, pin.fb]).dot(xf, pin.fb);
  s.resistor(xf, pin.fb, xf, GY).ground(xf, GY).label(xf, 265, 'R6', '10.2 kΩ');

  // output capacitors
  [['C6', 910], ['C7', 966], ['C9', 1022]].forEach(([ref, x]) => {
    s.dot(x, pin.sw).capacitor(x, pin.sw, x, GY).ground(x, GY).label(x, 262, ref, '47 µF');
  });

  // compensation: R4 in series with C5 to ground, C8 from COMP to ground
  const xr = 680, xc8 = 756;
  s.wire([R, pin.comp], [xc8, pin.comp]).dot(xr, pin.comp);
  s.resistor(xr, pin.comp, xr, 270).label(xr, 250, 'R4', '16.9 kΩ');
  s.capacitor(xr, 270, xr, GY).ground(xr, GY).label(xr, 305, 'C5', '4700 pF');
  s.capacitor(xc8, pin.comp, xc8, GY).ground(xc8, GY).label(xc8, 290, 'C8', '47 pF');
  return s;
}
