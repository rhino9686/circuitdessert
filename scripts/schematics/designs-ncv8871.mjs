// Schematic of the onsemi NCV8871 boost controller, redrawn from Figure 1 of its datasheet (Rev. 18), "Simplified Block Diagram and Application Schematic".
// The figure gives designators but no values, so none are drawn; the internal blocks are left out.
import { Sheet, refMarkup } from './lib.mjs';

export function ncv8871Boost({ id, part = 'NCV8871' }) {
  const s = new Sheet(780, 480, {
    id,
    title: `${part} boost application circuit`,
    desc:
      `Boost converter around the ${part} controller, redrawn from Figure 1 of the datasheet, with designators only. The input Vg has the capacitor Cg and feeds the VIN pin and the inductor L. The N-channel MOSFET Q switches the other end of L to ground through the sense resistor RSNS, and the diode D feeds the output Vo, which has Co. ` +
      `GDRV drives the gate of Q, ISNS reads the voltage on RSNS, and CDRV bypasses VDRV. The divider RF1 and RF2 sets VFB from Vo. RC and CC in series run from VC to ground. EN/SYNC is the enable and synchronization input.`,
  });
  const ref = (x, y, name, anchor = 'start') => s.text(x, y, refMarkup(name), { cls: 'sch-ref', anchor, raw: true });
  const ic = { x: 210, y: 150, w: 160, h: 220 };
  const lx = ic.x - 12, rx = ic.x + ic.w + 12;
  const TOP = 40, yEN = 190, yVC = 300, yG = 190, yI = 250, yFB = 340;
  s.ic(ic.x, ic.y, ic.w, ic.h, {
    left: [{ name: 'EN/SYNC', y: yEN }, { name: 'VC', y: yVC }],
    right: [{ name: 'GDRV', y: yG }, { name: 'ISNS', y: yI }, { name: 'VFB', y: yFB }],
    top: [{ name: 'VIN', x: 250 }, { name: 'VDRV', x: 330 }],
    bottom: [{ name: 'GND', x: 290 }],
  }, { title: part, subtitle: 'boost controller' });

  // ---- input, inductor, diode, output
  s.port(54, TOP, 'Vg', 'in').wire([54, TOP], [400, TOP]);
  s.dot(130, TOP).capacitor(130, TOP, 130, 100).ground(130, 100);
  ref(146, 74, 'Cg');
  s.dot(250, TOP).wire([250, TOP], [250, ic.y - 12]);
  s.inductor(400, TOP, 480, TOP).wire([480, TOP], [500, TOP]);
  ref(440, TOP - 14, 'L', 'middle');
  s.dot(500, TOP).diode(500, TOP, 570, TOP);
  ref(535, TOP - 14, 'D', 'middle');
  s.wire([570, TOP], [716, TOP]).port(716, TOP, 'Vo', 'out');
  s.dot(610, TOP).capacitor(610, TOP, 610, 110).ground(610, 110);
  ref(626, 80, 'Co');

  // ---- VDRV bypass
  s.wire([330, ic.y - 12], [330, 100]).capacitor(330, 100, 390, 100).wire([390, 100], [410, 100]).ground(410, 100);
  ref(360, 82, 'CDRV', 'middle');

  // ---- MOSFET and sense resistor
  s.wire([500, TOP], [500, 160]).nmosV(500, 160, 220, { flip: true });
  s.wire([rx, yG], [478, yG]);
  ref(514, 194, 'Q');
  s.wire([500, 220], [500, yI]).resistor(500, yI, 500, 310).ground(500, 310);
  ref(514, 284, 'RSNS');
  s.dot(500, yI).wire([rx, yI], [500, yI]);

  // ---- feedback divider
  s.dot(660, TOP).resistor(660, TOP, 660, yFB);
  ref(674, 194, 'RF1');
  s.wire([rx, yFB], [660, yFB]).dot(660, yFB);
  s.resistor(660, yFB, 660, 420).ground(660, 420);
  ref(674, 384, 'RF2');

  // ---- enable, compensation, ground
  s.port(54, yEN, 'EN', 'in').wire([54, yEN], [lx, yEN]);
  s.wire([lx, yVC], [130, yVC]).resistor(130, yVC, 130, 370).capacitor(130, 370, 130, 420).ground(130, 420);
  ref(146, 339, 'RC');
  ref(146, 400, 'CC');
  s.wire([290, ic.y + ic.h + 12], [290, 420]).ground(290, 420);
  return s;
}
