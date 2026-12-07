// Drawing for the Silergy SQ27000SXC 100 V, 0.6 A synchronous buck: Figure 1 (a), "Buck Schematic", on page 1 of the application note (AN_SQ27000SXC Rev. 0.9).
// The figure gives no component values, only designators; none are drawn here. C1 is marked optional in the figure, and the note's text puts it in parallel with R1 (Cff).
// The note's Figure 1 (b) (fly-buck) and (c) (buck-boost) are not drawn.
import { Sheet } from './lib.mjs';

/**
 * Buck: VIN feeds IN and, through RON, the RON pin; R3 and R4 divide VIN down to EN; CIN is across the input.
 * CBS joins BS to LX; the inductor L runs from LX to VOUT; R1 and R2 divide VOUT to FB with C1 (optional) across R1; COUT is across the output.
 * D1 runs from VOUT to VCC (anode on VOUT) and CVCC decouples VCC; the GND pin is grounded.
 */
export function sq27000sxcBuck({ id, part = 'SQ27000SXC' }) {
  const GY = 330; // ground row
  const s = new Sheet(900, 360, {
    top: 70,
    id,
    title: `${part} buck schematic`,
    desc:
      `Buck application of the ${part} 100 volt, 0.6 amp synchronous step-down regulator, redrawn from Figure 1 (a) of the application note, which gives no component values. ` +
      `VIN feeds the IN pin and has an input capacitor CIN to ground. Resistor RON runs from VIN to the RON pin. A divider R3 (from VIN) and R4 (to ground) sets the voltage at the EN pin. ` +
      `A capacitor CBS joins the BS pin to the LX pin, and the inductor L runs from LX to the output VOUT. The output has a feedback divider, R1 from VOUT to the FB pin and R2 from FB to ground, ` +
      `with an optional capacitor C1 across R1, and an output capacitor COUT to ground. A diode D1 runs from VOUT to the VCC pin, which has a capacitor CVCC to ground. The GND pin is grounded.`,
  });
  const ic = { x: 330, y: 90, w: 130, h: 190 };
  const L = ic.x - 12; // left pin stubs end here (318)
  const R = ic.x + ic.w + 12; // right pin stubs end here (472)
  const pin = { in: 120, ron: 165, en: 210, gnd: 255, bs: 120, lx: 165, fb: 210, vcc: 255 };
  s.ic(ic.x, ic.y, ic.w, ic.h, {
    left: [{ name: 'IN', y: pin.in }, { name: 'RON', y: pin.ron }, { name: 'EN', y: pin.en }, { name: 'GND', y: pin.gnd }],
    right: [{ name: 'BS', y: pin.bs }, { name: 'LX', y: pin.lx }, { name: 'FB', y: pin.fb }, { name: 'VCC', y: pin.vcc }],
  }, { title: part });

  // input: VIN rail with CIN
  s.port(54, pin.in, 'VIN', 'in').text(10, pin.in + 26, '7–100 V', { cls: 'sch-net', anchor: 'start' });
  s.wire([54, pin.in], [L, pin.in]);
  s.dot(100, pin.in).capacitor(100, pin.in, 100, GY, { polarized: false }).ground(100, GY).label(100, 275, 'CIN', '');

  // EN divider R3 (from VIN) and R4 (to ground)
  s.dot(190, pin.in).resistor(190, pin.in, 190, pin.en).label(190, 165, 'R3', '', 'left');
  s.dot(190, pin.en).wire([190, pin.en], [L, pin.en]);
  s.resistor(190, pin.en, 190, GY).ground(190, GY).label(190, 270, 'R4', '');

  // RON from VIN to the RON pin
  s.dot(260, pin.in).resistor(260, pin.in, 260, pin.ron).label(260, 142, 'RON', '');
  s.wire([260, pin.ron], [L, pin.ron]);

  // GND pin
  s.wire([L, pin.gnd], [290, pin.gnd]).ground(290, pin.gnd);

  // bootstrap capacitor CBS from BS down to the LX node
  const cx = 540;
  s.wire([R, pin.bs], [cx, pin.bs]).capacitor(cx, pin.bs, cx, pin.lx).label(cx, 142, 'CBS', '', 'left');
  s.wire([R, pin.lx], [cx, pin.lx]).dot(cx, pin.lx);

  // inductor to the output rail
  s.inductor(cx, pin.lx, 640, pin.lx).label(590, pin.lx, 'L', '', 'above');
  const outEnd = 840;
  s.wire([640, pin.lx], [outEnd, pin.lx]);
  s.port(outEnd, pin.lx, 'VOUT', 'out');

  // D1: anode on VOUT (down a wire from the rail), cathode to the VCC node
  const xd = 650;
  s.dot(xd, pin.lx).wire([xd, pin.lx], [xd, pin.vcc]);
  s.diode(xd, pin.vcc, 600, pin.vcc);
  s.text(625, 283, 'D1', { cls: 'sch-ref', anchor: 'middle' });
  s.wire([R, pin.vcc], [600, pin.vcc]).dot(560, pin.vcc);
  s.capacitor(560, pin.vcc, 560, GY).ground(560, GY).label(560, 285, 'CVCC', '');

  // feedback divider R1 (from VOUT) and R2 (to ground); C1 (optional) across R1; FB crosses the D1 wire with a hop
  const xr = 700, xc1 = 755, xo = 800;
  s.hwire(pin.fb, R, xc1, [xd]);
  s.dot(xr, pin.fb);
  s.dot(xr, pin.lx).resistor(xr, pin.lx, xr, pin.fb).label(xr, 187, 'R1', '');
  s.resistor(xr, pin.fb, xr, GY).ground(xr, GY).label(xr, 270, 'R2', '');
  s.dot(xc1, pin.lx).capacitor(xc1, pin.lx, xc1, pin.fb).dot(xc1, pin.fb).label(xc1, 187, 'C1', '(optional)');

  // output capacitor
  s.dot(xo, pin.lx).capacitor(xo, pin.lx, xo, GY).ground(xo, GY).label(xo, 275, 'COUT', '');
  return s;
}
