// LM5017, Figure 8-1 ("Final Schematic for 12.5-V to 95-V Input, and 10-V, 600-mA Output Buck Converter", SNVS783K, datasheet page 15).
// VIN feeds VIN (C4 2.2 µF and C5 0.47 µF to ground) and, through R5 127 kΩ, the UVLO divider (R7 14 kΩ to ground, with a UVLO/SD test point); R3 499 kΩ runs from VIN to RON.
// C1 0.01 µF is BST to SW; L1 220 µH and R8 0 Ω run from SW to VOUT. The type III ripple circuit is R4 46.4 kΩ from SW in series with C6 3300 pF to VOUT, with C8 0.1 µF from the R4/C6 node to FB.
// R1 6.98 kΩ and R6 1 kΩ divide VOUT to FB. D2 runs from VOUT to VCC (anode on VOUT); C7 1 µF is on VCC; R2 0 Ω in series with C9 22 µF is the output capacitor.
// The RTN pin and the exposed pad (EXP) are grounded. Of the figure's test points only those that name a net are drawn (SW and UVLO/SD); TP1 to TP3 and TP5 are the VIN, GND and VOUT terminals.
// The datasheet's Figure 8-5 (the isolated Fly-Buck circuit) is not drawn.
import { Sheet } from './lib.mjs';

function terminal(s, x, y, text, side = 'right') {
  const cx = side === 'right' ? x + 4 : x - 4;
  s.add(`<circle class="sch-w" cx="${cx}" cy="${y}" r="3.5"/>`);
  if (side === 'right') s.text(x + 14, y + 4, text, { cls: 'sch-net', anchor: 'start' });
  else s.text(x - 14, y + 4, text, { cls: 'sch-net', anchor: 'end' });
}

export function lm5017Application({ id }) {
  const GY = 350; // ground row
  const s = new Sheet(1070, 400, {
    top: 60,
    id,
    title: 'LM5017 typical buck application',
    desc:
      'Typical application of the LM5017 100 volt, 600 milliamp synchronous buck regulator, redrawn from Figure 8-1 of the datasheet: a 12.5 to 95 volt input converted to 10 volts at 600 milliamps. ' +
      'The input has a 2.2 microfarad capacitor C4 and a 0.47 microfarad capacitor C5 to ground. Resistor R3, 499 kilohms, runs from the input to the RON pin. Resistor R5, 127 kilohms, and resistor R7, 14 kilohms to ground, divide the input down to the UVLO pin, ' +
      'which also goes to a UVLO and shutdown test point. A 0.01 microfarad capacitor C1 joins the BST pin to the SW pin, and a 220 microhenry inductor L1 in series with a 0 ohm resistor R8 runs from SW to the output. ' +
      'The ripple circuit is a 46.4 kilohm resistor R4 from SW in series with a 3300 picofarad capacitor C6 to the output, and a 0.1 microfarad capacitor C8 from the junction of R4 and C6 to the FB pin. ' +
      'The feedback divider is a 6.98 kilohm resistor R1 from the output to FB and a 1 kilohm resistor R6 from FB to ground. A diode D2 runs from the output to the VCC pin, which has a 1 microfarad capacitor C7 to ground. ' +
      'The output has a 0 ohm resistor R2 in series with a 22 microfarad capacitor C9 to ground. The RTN pin and the exposed pad are grounded.',
  });
  const ic = { x: 340, y: 100, w: 140, h: 230 };
  const L = ic.x - 12; // left pin stubs end here (328)
  const R = ic.x + ic.w + 12; // right pin stubs end here (492)
  const pin = { vin: 130, ron: 175, uvlo: 240, bst: 130, sw: 175, vcc: 240, fb: 290 };
  s.ic(ic.x, ic.y, ic.w, ic.h, {
    left: [{ name: 'VIN', y: pin.vin }, { name: 'RON', y: pin.ron }, { name: 'UVLO', y: pin.uvlo }],
    right: [{ name: 'BST', y: pin.bst }, { name: 'SW', y: pin.sw }, { name: 'VCC', y: pin.vcc }, { name: 'FB', y: pin.fb }],
    bottom: [{ name: 'EXP', x: 380 }, { name: 'RTN', x: 440 }],
  }, { title: 'LM5017' });
  // the exposed pad (EXP) is joined to RTN and both go to ground, as drawn in the figure
  const by = ic.y + ic.h + 12; // 342
  s.wire([380, by], [440, by]).dot(440, by).ground(440, by);

  // input rail with C4 and C5; the rail runs on to R5 (UVLO divider) and R3 (RON)
  s.port(54, pin.vin, 'VIN', 'in').text(10, pin.vin - 16, '12.5–95 V', { cls: 'sch-net', anchor: 'start' });
  s.wire([54, pin.vin], [L, pin.vin]);
  s.dot(90, pin.vin).capacitor(90, pin.vin, 90, 190, { polarized: true }).ground(90, 190).label(90, 182, 'C4', '2.2 µF', 'left');
  s.dot(150, pin.vin).capacitor(150, pin.vin, 150, 190, { polarized: true }).ground(150, 190).label(150, 182, 'C5', '0.47 µF', 'right');
  // R5 from VIN down to the UVLO node, R7 from there to ground
  s.dot(240, pin.vin).resistor(240, pin.vin, 240, pin.uvlo).label(240, 185, 'R5', '127 kΩ', 'right');
  s.dot(240, pin.uvlo).wire([240, pin.uvlo], [L, pin.uvlo]);
  s.resistor(240, pin.uvlo, 240, GY).ground(240, GY).label(240, 295, 'R7', '14 kΩ', 'left');
  // UVLO/SD test point on the UVLO node
  s.wire([240, pin.uvlo], [120, pin.uvlo]);
  terminal(s, 120, pin.uvlo, 'UVLO/SD', 'left');
  // R3 from VIN to RON
  s.dot(310, pin.vin).resistor(310, pin.vin, 310, pin.ron).label(310, 152, 'R3', '499 kΩ', 'left');
  s.wire([310, pin.ron], [L, pin.ron]);

  // bootstrap capacitor C1 from BST to the SW node
  const cx = 560;
  s.wire([R, pin.bst], [cx, pin.bst]).capacitor(cx, pin.bst, cx, pin.sw).label(cx, 152, 'C1', '0.01 µF', 'left');
  s.wire([R, pin.sw], [cx, pin.sw]).dot(cx, pin.sw);
  // SW node at x = 600 with a test point above it; L1 and R8 run on to VOUT
  const xs = 600;
  s.wire([cx, pin.sw], [xs, pin.sw]).dot(xs, pin.sw);
  s.wire([xs, pin.sw], [xs, 125]);
  s.add(`<circle class="sch-w" cx="${xs}" cy="121" r="3.5"/>`);
  s.text(xs + 14, 125, 'SW', { cls: 'sch-net', anchor: 'start' });
  s.wire([xs, pin.sw], [630, pin.sw]);
  s.inductor(630, pin.sw, 720, pin.sw).label(675, pin.sw, 'L1', '220 µH', 'above');
  s.resistor(720, pin.sw, 800, pin.sw).label(760, pin.sw, 'R8', '0 Ω', 'above');
  const xv = 820; // VOUT node
  s.wire([800, pin.sw], [1005, pin.sw]).dot(xv, pin.sw);
  s.port(1005, pin.sw, 'VOUT', 'out');
  s.text(1028, pin.sw - 14, '10 V', { cls: 'sch-net', anchor: 'middle' });

  // type III ripple: R4 from the SW node, C6 on to VOUT, C8 from the R4/C6 node down to FB
  const yr = 225;
  const xm = 710; // the R4/C6 node
  s.wire([xs, pin.sw], [xs, yr]);
  s.resistor(xs, yr, xm, yr).label(655, yr, 'R4', '46.4 kΩ', 'above');
  s.dot(xm, yr);
  s.capacitor(xm, yr, xv, yr).label(765, yr, 'C6', '3300 pF', 'above');
  s.wire([xv, yr], [xv, pin.sw]);
  s.capacitor(xm, yr, xm, pin.fb).label(xm, 262, 'C8', '0.1 µF', 'right');
  s.dot(xm, pin.fb);

  // VCC row: from the pin through the C7 node and a hop over the C8 wire to the cathode of D2; the anode drops from the VOUT rail
  const xdr = 850, xc7 = 590;
  s.hwire(pin.vcc, R, 770, [xm]);
  s.dot(xc7, pin.vcc);
  s.dot(xdr, pin.sw).wire([xdr, pin.sw], [xdr, pin.vcc]);
  s.diode(xdr, pin.vcc, 770, pin.vcc);
  s.text(810, 265, 'D2', { cls: 'sch-ref', anchor: 'middle' });
  // C7 hangs from the VCC node; the wire crosses the FB row, so the capacitor sits below it
  s.wire([xc7, pin.vcc], [xc7, 310]);
  s.capacitor(xc7, 310, xc7, GY, { polarized: true }).ground(xc7, GY).label(xc7, 332, 'C7', '1 µF', 'right');

  // feedback row from FB to the divider, hopping over the C7 wire
  const xr = 890;
  s.hwire(pin.fb, R, xr, [xc7]);
  s.dot(xr, pin.fb);
  s.dot(xr, pin.sw).resistor(xr, pin.sw, xr, pin.fb).label(xr, 235, 'R1', '6.98 kΩ', 'right');
  s.resistor(xr, pin.fb, xr, GY).ground(xr, GY).label(xr, 322, 'R6', '1 kΩ', 'right');

  // output: R2 (0 Ω) in series with C9
  const xo = 960;
  s.dot(xo, pin.sw).resistor(xo, pin.sw, xo, 235).label(xo, 205, 'R2', '0 Ω', 'right');
  s.capacitor(xo, 235, xo, 310, { polarized: true }).ground(xo, 310).label(xo, 262, 'C9', '22 µF', 'right');
  return s;
}
