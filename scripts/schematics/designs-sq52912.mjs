// Drawing for the Silergy SQ52912 DDR5 temperature sensor: Figure 57 ("I2C /SMBus Application Schematic", page 40 of DS_SQ52912 Rev 1.0) and its BOM list.
// R2 pulls SCL and R1 pulls SDA up to the 1.0 V rail that also feeds VDDIO (ball A2); VDDSPD (C2) is on 1.8 V; SA (B2) is tied to ground.
// C1 decouples VDDIO and C2 decouples VDDSPD; the figure draws both between their supply and the ground line that SA and VSS share.
// The balls are drawn in the datasheet's grid order, one column on each side of the body (column 1 on the left, column 2 on the right).
// Figure 1 on page 1 (two sensors on a SPD hub's local bus, SA on VDDSPD for one and on ground for the other) is not drawn.
import { Sheet } from './lib.mjs';

export function sq52912Application({ id, part = 'SQ52912' }) {
  const s = new Sheet(640, 340, {
    top: 20,
    id,
    title: `${part} application schematic`,
    desc:
      `Application schematic of the ${part} DDR5 temperature sensor, redrawn from Figure 57 of the datasheet. ` +
      `The SCL ball (A1) has a pull-up resistor R2 and the SDA ball (B1) has a pull-up resistor R1, both to the 1.0 volt supply that also feeds the VDDIO ball (A2). ` +
      `The VDDSPD ball (C2) is connected to the 1.8 volt supply. Capacitor C1 connects VDDIO to ground and capacitor C2 connects VDDSPD to ground. ` +
      `The SA ball (B2) and the VSS ball (C1) are connected to ground, which selects the serial address with the local device type code 0010. SCL and SDA go out to the host's two-wire bus.`,
  });
  const ic = { x: 270, y: 70, w: 130, h: 200 };
  const lx = ic.x - 12, rx = ic.x + ic.w + 12;
  const yA = 100, yB = 170, yC = 240;
  s.ic(ic.x, ic.y, ic.w, ic.h, {
    left: [{ name: 'SCL', y: yA }, { name: 'SDA', y: yB }, { name: 'VSS', y: yC }],
    right: [{ name: 'VDDIO', y: yA }, { name: 'SA', y: yB }, { name: 'VDDSPD', y: yC }],
  });
  s.text(ic.x + ic.w / 2, ic.y + 62, part, { cls: 'sch-ictitle', anchor: 'middle' });
  s.text(ic.x + ic.w / 2, ic.y + 78, 'U1', { cls: 'sch-val', anchor: 'middle' });
  // ball names, as the datasheet draws them beside the pins
  for (const [t, y] of [['A1', yA], ['B1', yB], ['C1', yC]]) s.text(ic.x - 14, y - 6, t, { cls: 'sch-val', anchor: 'end' });
  for (const [t, y] of [['A2', yA], ['B2', yB], ['C2', yC]]) s.text(rx + 2, y - 6, t, { cls: 'sch-val', anchor: 'start' });

  // ---- left: the 1.0 V rail with the two pull-ups, SCL and SDA. SDA's resistor is the outer one so that SCL's wire does not cross it.
  const yRail = 50, xSDA = 100, xSCL = 200;
  s.port(56, yRail, '1.0 V', 'in').wire([56, yRail], [xSCL, yRail]).dot(xSDA, yRail);
  s.resistor(xSCL, yRail, xSCL, yA).label(xSCL, 76, 'R2', '2 kΩ', 'right');
  s.resistor(xSDA, yRail, xSDA, yB).label(xSDA, 112, 'R1', '2 kΩ', 'left');
  s.port(170, yA, 'SCL', 'in').wire([170, yA], [lx, yA]).dot(xSCL, yA);
  s.port(56, yB, 'SDA', 'in').wire([56, yB], [lx, yB]).dot(xSDA, yB);
  // VSS to ground
  s.wire([lx, yC], [230, yC], [230, 296]).ground(230, 296);

  // ---- right: VDDIO on 1.0 V, VDDSPD on 1.8 V, SA to ground; C1 and C2 stand on the ground line that SA ties to
  const xC = 520, xEnd = 560;
  s.wire([rx, yA], [xEnd, yA]).dot(xC, yA).port(xEnd, yA, '1.0 V', 'out');
  s.wire([rx, yC], [xEnd, yC]).dot(xC, yC).port(xEnd, yC, '1.8 V', 'out');
  s.wire([rx, yB], [xEnd, yB]).dot(xC, yB).ground(xEnd, yB);
  s.capacitor(xC, yA, xC, yB).label(xC, 130, 'C1', '100 nF', 'right');
  s.capacitor(xC, yB, xC, yC).label(xC, 200, 'C2', '100 nF', 'right');

  s.text(rx + 4, yB + 18, 'SA to GND:', { cls: 'sch-net', anchor: 'start' });
  s.text(rx + 4, yB + 32, 'address 0010111', { cls: 'sch-net', anchor: 'start' });
  s.text(40, 328, 'Figure 57 draws R1, R2 as 2 kΩ, 0603, 1% and C1, C2 as 100 nF, 50 V, 0603 (BOM list); no part numbers are given.', { cls: 'sch-net', anchor: 'start' });
  return s;
}
