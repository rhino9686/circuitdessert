// Drawing for the Silergy SQ27693 60 V, 3.5 A asynchronous buck: the "Application Schematic (VOUT = 12V)" on page 12 of the datasheet (DS_SQ27693 Rev. 1.0),
// with the values from its figure and BOM list. The figure draws the input and output capacitors as one symbol each with a count ("2.2 µF ×3");
// they are drawn the same way here. EN is shown as an ON/OFF input through a switch, as in the figure. The figure does not draw the exposed pad; the pin
// table requires it to be connected to GND, and a note in the drawing says so.
import { Sheet } from './lib.mjs';

export function asyncBuckSq27693({ id, part = 'SQ27693' }) {
  const GY = 330; // ground row
  const s = new Sheet(900, 360, {
    id,
    title: `${part} application schematic`,
    desc:
      `Application schematic of the ${part} asynchronous buck converter for a 12 V output at 500 kHz, redrawn from the datasheet with the values from its figure and BOM list. ` +
      `VIN (4.5–60 V) feeds the VIN pin, with a 47 µF electrolytic (CIN1), three 2.2 µF ceramics (CIN2) and a 100 nF ceramic (CIN3) to ground. ` +
      `EN is an ON/OFF input through a switch. FS has a 200 kΩ resistor RFS to ground. A 100 nF capacitor CBS connects BS to the LX node. ` +
      `LX drives a 15 µH inductor L to the 12 V output, and the diode D1 runs from ground to the LX node. The output has three 22 µF capacitors (COUT). ` +
      `RH (100 kΩ) from the output and RL (7.14 kΩ) to ground form the feedback divider to FB, with a 22 pF capacitor CFF across RH. ` +
      `COMP has CC1 (22 pF) to ground and RC (20 kΩ) in series with CC (6.8 nF) to ground. GND is grounded; the exposed pad must be connected to GND.`,
  });
  const ic = { x: 340, y: 90, w: 130, h: 190 };
  const L = ic.x - 12; // left pin stubs end here (328)
  const R = ic.x + ic.w + 12; // right pin stubs end here (482)
  const pin = { in: 120, en: 190, fs: 250, lx: 120, fb: 190, comp: 250 };
  s.ic(ic.x, ic.y, ic.w, ic.h, {
    left: [{ name: 'VIN', y: pin.in }, { name: 'EN', y: pin.en }, { name: 'FS', y: pin.fs }],
    right: [{ name: 'LX', y: pin.lx }, { name: 'FB', y: pin.fb }, { name: 'COMP', y: pin.comp }],
    top: [{ name: 'BS', x: 375 }],
    bottom: [{ name: 'GND', x: 405 }],
  }, { title: part });
  s.wire([405, ic.y + ic.h + 12], [405, GY]).ground(405, GY);
  s.text(418, 312, 'EP to GND', { cls: 'sch-val', anchor: 'start' });

  // input: VIN rail, 47 µF electrolytic, 2.2 µF x3, 100 nF
  s.port(54, pin.in, 'VIN', 'in').text(10, pin.in + 26, '4.5–60 V', { cls: 'sch-net', anchor: 'start' });
  s.wire([54, pin.in], [L, pin.in]);
  s.dot(80, pin.in).capacitor(80, pin.in, 80, GY, { polarized: true }).ground(80, GY).label(80, 275, 'CIN1', '47 µF');
  s.dot(160, pin.in).capacitor(160, pin.in, 160, GY).ground(160, GY).label(160, 275, 'CIN2', '2.2 µF ×3');
  s.dot(240, pin.in).capacitor(240, pin.in, 240, GY).ground(240, GY).label(240, 275, 'CIN3', '100 nF');

  // EN: an ON/OFF input through a switch (drawn as in the figure)
  s.wire([L, pin.en], [310, pin.en]);
  s.add(`<circle class="sch-w" cx="307.5" cy="${pin.en}" r="2.5"/>`).add(`<circle class="sch-w" cx="282" cy="${pin.en}" r="2.5"/>`);
  s.wire([305.5, pin.en - 2], [286, pin.en - 22]);
  s.text(295, pin.en - 32, 'ON/OFF', { cls: 'sch-val', anchor: 'middle' });

  // FS: RFS to ground
  s.wire([L, pin.fs], [300, pin.fs]).resistor(300, pin.fs, 300, GY).ground(300, GY).label(300, 290, 'RFS', '200 kΩ');

  // bootstrap: CBS from BS over to the LX node
  const lxX = 520;
  s.wire([375, ic.y - 12], [375, 40]).capacitor(375, 40, 445, 40).wire([445, 40], [lxX, 40], [lxX, pin.lx]);
  s.label(410, 40, 'CBS', '100 nF', 'above');

  // LX node: the diode to ground, the inductor to the output
  s.wire([R, pin.lx], [lxX, pin.lx]).dot(lxX, pin.lx);
  s.diode(lxX, 160, lxX, pin.lx).ground(lxX, 160).label(lxX, 142, 'D1', 'V10P10HM3');
  s.inductor(lxX, pin.lx, 630, pin.lx).label(575, pin.lx, 'L', '15 µH', 'above');
  const outEnd = 840;
  s.wire([630, pin.lx], [outEnd, pin.lx]);
  s.port(outEnd, pin.lx, 'VOUT', 'out').text(outEnd + 46, pin.lx + 26, '12 V', { cls: 'sch-net', anchor: 'end' });

  // feedback divider with the feedforward capacitor
  const xh = 660, xff = 720, xo = 790;
  s.dot(xh, pin.lx).resistor(xh, pin.lx, xh, pin.fb).label(xh, 155, 'RH', '100 kΩ', 'left');
  s.wire([R, pin.fb], [xff, pin.fb]).dot(xh, pin.fb);
  s.resistor(xh, pin.fb, xh, GY).ground(xh, GY).label(xh, 260, 'RL', '7.14 kΩ');
  s.dot(xff, pin.lx).capacitor(xff, pin.lx, xff, pin.fb).dot(xff, pin.fb).label(xff, 155, 'CFF', '22 pF');

  // output capacitors (three, drawn as one symbol as in the figure)
  s.dot(xo, pin.lx).capacitor(xo, pin.lx, xo, GY).ground(xo, GY).label(xo, 275, 'COUT', '22 µF ×3');

  // compensation: CC1 from COMP to ground, RC in series with CC to ground
  const xc1 = 530, xrc = 590;
  s.wire([R, pin.comp], [xrc, pin.comp]).dot(xc1, pin.comp);
  s.capacitor(xc1, pin.comp, xc1, GY).ground(xc1, GY).label(xc1, 285, 'CC1', '22 pF');
  s.resistor(xrc, pin.comp, xrc, 290).label(xrc, 270, 'RC', '20 kΩ');
  s.capacitor(xrc, 290, xrc, GY).ground(xrc, GY).label(xrc, 315, 'CC', '6.8 nF');
  return s;
}
