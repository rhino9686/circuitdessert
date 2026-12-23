// Schematic of the Silergy SY2A29302 (SA22300) boost controller, redrawn from the "Boost Application Schematic" (VIN 9-16 V, VOUT 24 V, 1 A)
// and its BOM on page 13 of the datasheet (DS_SY2A29302 Rev. 1.0, PDF page 15). Values are the BOM's.
//
// Netlist read from the figure rendered at 300 dpi:
// PIN 1 EN: tied to VIN (pin 6)
// PIN 2 ISEN: Q1 source, top of R2
// PIN 3 GND: ground
// PIN 4 GATE: R5 to Q1 gate
// PIN 5 VCC: C15 to ground
// PIN 6 VIN: input rail; C7 to ground
// PIN 7 COMP: R7 in series with C16 to ground
// PIN 8 FB: R8 to ground; R9 and R10 in series to VOUT
// PART C1 47 uF electrolytic, C2-C6 10 uF: input rail to ground
// PART L 47 uH from the input rail to the switch node (Q1 drain, D anode)
// PART D SS310 from the switch node to VOUT
// PART C8-C13 10 uF, C14 47 uF electrolytic: VOUT to ground
// PART R3 10 kOhm from Q1 gate to Q1 source (ISEN node)
// PART R2 50 mOhm from Q1 source to ground
import { Sheet, refMarkup } from './lib.mjs';

export function sy2a29302Boost({ id, part = 'SY2A29302' }) {
  const s = new Sheet(880, 520, {
    id,
    title: `${part} boost application, 9-16 V to 24 V at 1 A`,
    desc:
      `Boost converter around the ${part} controller, redrawn from the boost application schematic and BOM of its datasheet. The 9 to 16 V input has C1, 47 microfarads, and C2 to C6, five 10 microfarad capacitors, to ground. ` +
      `It feeds the VIN pin, which has C7, 100 nanofarads, to ground, and EN is tied to VIN. The 47 microhenry inductor L runs from the input to the switch node, which is the drain of the N-channel MOSFET Q1 and the anode of the Schottky diode D, an SS310. ` +
      `The diode feeds the 24 V, 1 A output, which has C8 to C13, six 10 microfarad capacitors, and C14, 47 microfarads, to ground. GATE drives the gate of Q1 through R5, 0 ohms, and R3, 10 kilohms, runs from the gate to the source. ` +
      `The source goes to ISEN and through R2, 50 milliohms, to ground. VCC has C15, 1 microfarad, to ground. COMP has R7, 2 kilohms, in series with C16, 47 nanofarads, to ground. ` +
      `FB has R8, 10 kilohms, to ground, and R9, 91 kilohms, and R10, 100 kilohms, in series to the output. GND is grounded.`,
  });
  const ic = { x: 260, y: 180, w: 160, h: 240 };
  const lx = ic.x - 12, rx = ic.x + ic.w + 12;
  const TOP = 60, yEN = 250, yCOMP = 380, yG = 220, yI = 290, yFB = 390, xVIN = 300, xVCC = 380, xGND = 340;
  s.ic(ic.x, ic.y, ic.w, ic.h, {
    left: [{ name: 'EN', y: yEN }, { name: 'COMP', y: yCOMP }],
    right: [{ name: 'GATE', y: yG }, { name: 'ISEN', y: yI }, { name: 'FB', y: yFB }],
    top: [{ name: 'VIN', x: xVIN }, { name: 'VCC', x: xVCC }],
    bottom: [{ name: 'GND', x: xGND }],
  }, { title: part, subtitle: 'U1' });

  // ---- input rail, input capacitors, inductor, diode, output
  s.port(70, TOP, 'VIN', 'in').wire([70, TOP], [440, TOP]);
  s.text(47, TOP - 16, '9–16 V', { cls: 'sch-net', anchor: 'middle' });
  s.dot(110, TOP).capacitor(110, TOP, 110, 120, { polarized: true }).ground(110, 120).label(110, 92, 'C1', '47 µF');
  s.dot(180, TOP).capacitor(180, TOP, 180, 120).ground(180, 120).label(180, 92, 'C2–C6', '5 × 10 µF');
  s.inductor(440, TOP, 520, TOP).label(480, TOP, 'L', '47 µH', 'above');
  s.wire([520, TOP], [560, TOP]).dot(560, TOP);
  s.diode(560, TOP, 630, TOP).label(595, TOP, 'D', 'SS310', 'above');
  s.wire([630, TOP], [830, TOP]).port(830, TOP, 'VOUT', 'out');
  s.text(853, TOP - 16, '24 V, 1 A', { cls: 'sch-net', anchor: 'middle' });
  s.dot(660, TOP).capacitor(660, TOP, 660, 120).ground(660, 120).label(660, 92, 'C8–C13', '6 × 10 µF');
  s.dot(750, TOP).capacitor(750, TOP, 750, 120, { polarized: true }).ground(750, 120).label(750, 92, 'C14', '47 µF');

  // ---- VIN pin with C7, EN tied to VIN
  s.dot(xVIN, TOP).wire([xVIN, TOP], [xVIN, ic.y - 12]);
  s.dot(xVIN, 130).wire([xVIN, 130], [210, 130], [210, yEN], [lx, yEN]);
  s.dot(245, 130).capacitor(245, 130, 245, 158).ground(245, 158);
  s.text(229, 150, refMarkup('C7'), { raw: true, cls: 'sch-ref', anchor: 'end' });
  s.text(229, 163, '100 nF', { cls: 'sch-val', anchor: 'end' });

  // ---- VCC capacitor
  s.wire([xVCC, ic.y - 12], [xVCC, 120]).capacitor(xVCC, 120, 440, 120).wire([440, 120], [460, 120]).ground(460, 120);
  s.label(410, 120, 'C15', '1 µF', 'above');

  // ---- MOSFET, gate resistors, sense resistor
  s.wire([560, TOP], [560, 190]).nmosV(560, 190, 250, { flip: true });
  s.wire([rx, yG], [455, yG]).resistor(455, yG, 505, yG).label(480, yG, 'R5', '0 Ω', 'above');
  s.wire([505, yG], [538, yG]).dot(515, yG);
  s.resistor(515, yG, 515, yI).dot(515, yI).label(515, 255, 'R3', '10 kΩ', 'left');
  s.text(574, 224, 'Q1', { cls: 'sch-ref', anchor: 'start' });
  s.wire([560, 250], [560, yI]).dot(560, yI).wire([rx, yI], [560, yI]);
  s.resistor(560, yI, 560, 345).ground(560, 345).label(560, 320, 'R2', '50 mΩ');

  // ---- feedback divider: R8 to ground, R9 and R10 to VOUT
  s.wire([rx, yFB], [470, yFB]).dot(470, yFB);
  s.resistor(470, yFB, 470, 450).ground(470, 450);
  s.text(486, 428, refMarkup('R8'), { raw: true, cls: 'sch-ref' });
  s.text(486, 441, '10 kΩ', { cls: 'sch-val' });
  s.resistor(470, yFB, 580, yFB).resistor(600, yFB, 710, yFB).wire([580, yFB], [600, yFB]);
  s.text(525, yFB + 24, refMarkup('R9'), { raw: true, cls: 'sch-ref', anchor: 'middle' });
  s.text(525, yFB + 37, '91 kΩ', { cls: 'sch-val', anchor: 'middle' });
  s.text(655, yFB + 24, refMarkup('R10'), { raw: true, cls: 'sch-ref', anchor: 'middle' });
  s.text(655, yFB + 37, '100 kΩ', { cls: 'sch-val', anchor: 'middle' });
  s.wire([710, yFB], [800, yFB], [800, TOP]).dot(800, TOP);

  // ---- compensation and ground
  s.wire([lx, yCOMP], [190, yCOMP]).resistor(190, yCOMP, 190, 430).capacitor(190, 430, 190, 470).ground(190, 470);
  s.label(190, 410, 'R7', '2 kΩ', 'left').label(190, 455, 'C16', '47 nF', 'left');
  s.wire([xGND, ic.y + ic.h + 12], [xGND, 460]).ground(xGND, 460);
  return s;
}
