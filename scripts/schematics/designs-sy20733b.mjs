// SY20733B bias-rail LDO: the datasheet's "Application Schematic (VOUT = 1.0V)" with its BOM (PDF page 11).
// The datasheet's Figure 1 (page 1) is drawn by ldoAdjustable() in designs-ldo-basic.mjs; this one adds the parts Figure 1 leaves out:
// the bulk input capacitor C4 (electrolytic), the switch K from VIN to EN and the 1 MΩ pull-down R3 on EN.
import { Sheet } from './lib.mjs';

const openTerm = (s, x, y) => s.add(`<circle class="sch-w" cx="${x}" cy="${y}" r="3" fill="none"/>`);

export function biasLdoApplication({ id, part, desc }) {
  const w = 800;
  const h = 450;
  const s = new Sheet(w, h, { top: 70, id, title: `${part} application schematic, 1.0 V output`, desc });
  const ic = { x: 280, y: 100, w: 150, h: 220 };
  const lx = ic.x - 12;
  const rx = ic.x + ic.w + 12;
  const yIN = 140, yEN = 200, yBIAS = 290, yADJ = 210;
  const gx = 360;
  const gndY = ic.y + ic.h + 50;
  s.ic(ic.x, ic.y, ic.w, ic.h, {
    left: [{ name: 'IN', y: yIN }, { name: 'EN', y: yEN }, { name: 'Bias', y: yBIAS }],
    right: [{ name: 'OUT', y: yIN }, { name: 'ADJ', y: yADJ }],
    bottom: [{ name: 'GND', x: gx }],
  }, { title: part });

  // input rail: C4 (electrolytic) and C1, then the switch K to EN
  s.port(60, yIN, 'VIN', 'in');
  s.text(14, yIN - 18, '1.2–5.5 V');
  s.wire([60, yIN], [lx, yIN]);
  s.dot(100, yIN).capacitor(100, yIN, 100, 240, { polarized: true }).ground(100, 240).label(100, 215, 'C4', '100 µF', 'left');
  s.dot(160, yIN).capacitor(160, yIN, 160, 240).ground(160, 240).label(160, 215, 'C1', '1 µF', 'left');

  // switch K from the input rail to EN (drawn open, as in the datasheet), and R3 from EN to ground
  const kx = 215;
  s.dot(kx, yIN).wire([kx, yIN], [kx, 158]);
  openTerm(s, kx, 161);
  s.wire([kx, 164], [kx + 11, 184]);
  openTerm(s, kx, 189);
  s.wire([kx, 192], [kx, yEN]);
  s.text(kx + 18, 176, 'K', { cls: 'sch-ref' });
  s.dot(kx, yEN).wire([kx, yEN], [lx, yEN]);
  s.resistor(kx, yEN, kx, 250).ground(kx, 250).label(kx, 232, 'R3', '1 MΩ', 'left');

  // bias rail and C3
  s.port(60, yBIAS, 'VBIAS', 'in');
  s.text(14, yBIAS - 18, '2.4–5.5 V');
  s.wire([60, yBIAS], [lx, yBIAS]);
  s.dot(kx, yBIAS).capacitor(kx, yBIAS, kx, gndY).ground(kx, gndY).label(kx, gndY - 40, 'C3', '0.1 µF', 'left');

  // output rail, divider R1/R2 and C2
  const rX = 520, coutX = 640, portX = 720;
  s.wire([rx, yIN], [portX, yIN]);
  s.port(portX, yIN, 'VOUT', 'out');
  s.text(portX - 8, yIN - 18, '1.0 V');
  s.dot(rX, yIN).dot(coutX, yIN);
  s.resistor(rX, yIN, rX, yADJ).label(rX, (yIN + yADJ) / 2, 'R1', '49.9 kΩ', 'right');
  s.dot(rX, yADJ).wire([rx, yADJ], [rX, yADJ]);
  s.resistor(rX, yADJ, rX, gndY).ground(rX, gndY).label(rX, (yADJ + gndY) / 2, 'R2', '200 kΩ', 'right');
  s.capacitor(coutX, yIN, coutX, gndY).ground(coutX, gndY).label(coutX, gndY - 40, 'C2', '2.2 µF', 'right');

  s.wire([gx, ic.y + ic.h + 12], [gx, gndY + 20]).ground(gx, gndY + 20);
  return s;
}
