// SY20725 40 V, 300 mA LDO: the datasheet's "Application Schematic (VOUT = 5V)" with its BOM (PDF page 8).
// The datasheet's Figure 1 (page 1, no values) is drawn by ldoAdjustable() in designs-ldo-basic.mjs; this one adds what Figure 1 leaves out:
// the capacitor C4 across R1, the switch K1 from VIN to EN and the 1 MΩ resistor R3 from EN to ground.
import { Sheet } from './lib.mjs';

const openTerm = (s, x, y) => s.add(`<circle class="sch-w" cx="${x}" cy="${y}" r="3" fill="none"/>`);

export function ldoSwitchEnableApplication({ id, part, desc }) {
  const s = new Sheet(800, 370, { top: 70, id, title: `${part} application schematic, 5 V output`, desc });
  const ic = { x: 280, y: 100, w: 150, h: 150 };
  const lx = ic.x - 12;
  const rx = ic.x + ic.w + 12;
  const yIN = 140, yEN = 210, yADJ = 210;
  const gx = 360;
  const gndY = ic.y + ic.h + 50;
  s.ic(ic.x, ic.y, ic.w, ic.h, {
    left: [{ name: 'IN', y: yIN }, { name: 'EN', y: yEN }],
    right: [{ name: 'OUT', y: yIN }, { name: 'ADJ', y: yADJ }],
    bottom: [{ name: 'GND', x: gx }],
  }, { title: part });

  // input rail: C2, then the switch K1 from the rail to EN (drawn open, as in the datasheet) and R3 from EN to ground
  s.port(60, yIN, 'VIN', 'in');
  s.wire([60, yIN], [lx, yIN]);
  s.dot(120, yIN).capacitor(120, yIN, 120, 240).ground(120, 240).label(120, 205, 'C2', '2.2 µF', 'left');
  const kx = 215;
  s.dot(kx, yIN).wire([kx, yIN], [kx, 158]);
  openTerm(s, kx, 161);
  s.wire([kx, 164], [kx + 11, 184]);
  openTerm(s, kx, 189);
  s.wire([kx, 192], [kx, yEN]);
  s.text(kx + 18, 176, 'K1', { cls: 'sch-ref' });
  s.dot(kx, yEN).wire([kx, yEN], [lx, yEN]);
  s.resistor(kx, yEN, kx, 260).ground(kx, 260).label(kx, 237, 'R3', '1 MΩ', 'left');

  // output rail, divider R1/R2 with C4 across R1, and C3
  const rX = 520, c4X = 590, c3X = 670, portX = 724;
  s.wire([rx, yIN], [portX, yIN]);
  s.port(portX, yIN, 'VOUT', 'out');
  s.dot(rX, yIN).dot(c4X, yIN).dot(c3X, yIN);
  s.resistor(rX, yIN, rX, yADJ).label(rX, (yIN + yADJ) / 2, 'R1', '100 kΩ', 'left');
  s.dot(rX, yADJ).wire([rx, yADJ], [rX, yADJ]);
  s.resistor(rX, yADJ, rX, gndY).ground(rX, gndY).label(rX, (yADJ + gndY) / 2, 'R2', '13.7 kΩ', 'right');
  s.capacitor(c4X, yIN, c4X, yADJ).label(c4X, (yIN + yADJ) / 2, 'C4', '47 pF', 'right');
  s.dot(c4X, yADJ).wire([rX, yADJ], [c4X, yADJ]);
  s.capacitor(c3X, yIN, c3X, gndY).ground(c3X, gndY).label(c3X, gndY - 40, 'C3', '2.2 µF', 'right');

  s.wire([gx, ic.y + ic.h + 12], [gx, gndY + 20]).ground(gx, gndY + 20);
  return s;
}
