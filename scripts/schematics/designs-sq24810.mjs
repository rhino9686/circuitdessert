// Schematics for the two 10-pin eFuses with the same pinout and the same 2 x 2 mm style of package.
// sq24810Application: Figure 1 ("Schematic Diagram", the typical application) of the Silergy SQ24810 datasheet (Rev 1.0A2), with its values.
// tps259813Reverse: Figure 7-8 ("Reverse Current Blocking Using External FET") of the TI TPS25981 datasheet (SLVSGG6D). The figure prints no component values.
import { Sheet } from './lib.mjs';

export function sq24810Application({ id }) {
  const s = new Sheet(1000, 540, {
    id,
    top: 20,
    title: 'SQ24810 typical application',
    desc:
      'Typical application of the SQ24810 programmable current limit switch, redrawn from Figure 1 of its datasheet. VIN, 12 volts, feeds the IN pin through a rail with a TVS diode D1 to ground and a 0.1 microfarad capacitor CIN. ' +
      'A divider ROVP_H 100 kilohms and ROVP_L 8.25 kilohms from IN to ground sets the OVP pin. The EN pin is driven by an enable control and pulled down by REN, 1 megohm. ' +
      'OUT is the output VOUT with COUT 100 microfarads and a Schottky diode D2 to ground. FLT_N is pulled up to VOUT through RFLT, 10 kilohms, and PG through RPG, 10 kilohms, and both go out as signals. ' +
      'CSST 1800 picofarads from SST to ground sets the soft-start, CTIMER 2700 picofarads from TIMER to ground sets the overcurrent response time, and RILIM 619 ohms from ILIM to ground sets the current limit. GND is grounded.',
  });
  const ic = { x: 380, y: 80, w: 210, h: 270 };
  const lx = ic.x - 12, rx = ic.x + ic.w + 12;
  const yIN = 110, yOVP = 180, yEN = 270;
  const yOUT = 110, yFL = 200, yPG = 250, ySS = 300;
  s.ic(ic.x, ic.y, ic.w, ic.h, {
    left: [{ name: 'IN', y: yIN }, { name: 'OVP', y: yOVP }, { name: 'EN', y: yEN }],
    right: [{ name: 'OUT', y: yOUT }, { name: 'FLT_N', y: yFL }, { name: 'PG', y: yPG }, { name: 'SST', y: ySS }],
    bottom: [{ name: 'TIMER', x: 430 }, { name: 'GND', x: 485 }, { name: 'ILIM', x: 540 }],
  }, { title: 'SQ24810', subtitle: 'U1' });
  const yB = ic.y + ic.h + 12; // 362: bottom pin ends

  // ---- input rail: VIN, TVS D1, CIN, and the OVP divider
  s.port(100, yIN, 'VIN', 'in', 46).text(24, yIN - 18, '12 V', { cls: 'sch-net', anchor: 'start' });
  s.wire([100, yIN], [lx, yIN]);
  s.dot(130, yIN).diode(130, 170, 130, yIN, { kind: 'zener' }).ground(130, 170).label(130, 140, 'D1', 'TVS', 'left');
  s.dot(200, yIN).capacitor(200, yIN, 200, 160).ground(200, 160).label(200, 134, 'CIN', '0.1 µF', 'right');
  s.dot(290, yIN).resistor(290, yIN, 290, yOVP).label(290, 150, 'ROVP_H', '100 kΩ', 'right');
  s.dot(290, yOVP).wire([290, yOVP], [lx, yOVP]);
  s.resistor(290, yOVP, 290, 240).ground(290, 240).label(290, 214, 'ROVP_L', '8.25 kΩ', 'right');

  // ---- EN control and REN
  s.port(110, yEN, 'EN control', 'in', 80).wire([110, yEN], [lx, yEN]);
  s.dot(210, yEN).resistor(210, yEN, 210, 340).ground(210, 340).label(210, 308, 'REN', '1 MΩ', 'right');

  // ---- output rail: VOUT, COUT, D2
  s.wire([rx, yOUT], [880, yOUT]);
  s.port(880, yOUT, 'VOUT', 'out', 46);
  s.dot(800, yOUT).capacitor(800, yOUT, 800, 160).ground(800, 160).label(800, 134, 'COUT', '100 µF', 'left');
  s.dot(850, yOUT).diode(850, 170, 850, yOUT).ground(850, 170).label(850, 140, 'D2', 'Schottky', 'right');

  // ---- FLT_N and PG pull-ups to VOUT
  s.dot(660, yOUT).resistor(660, yOUT, 660, yFL).label(660, 150, 'RFLT', '10 kΩ', 'left').dot(660, yFL);
  s.hwire(yFL, rx, 880, [730]);
  s.port(880, yFL, 'FLT_N', 'out', 56);
  s.dot(730, yOUT).resistor(730, yOUT, 730, yPG).label(730, 170, 'RPG', '10 kΩ', 'right').dot(730, yPG);
  s.hwire(yPG, rx, 880);
  s.port(880, yPG, 'PG', 'out', 46);

  // ---- soft start, TIMER, GND, ILIM
  s.wire([rx, ySS], [680, ySS]).dot(680, ySS).capacitor(680, ySS, 680, 350).ground(680, 350).label(680, 322, 'CSST', '1800 pF', 'right');
  s.wire([430, yB], [430, 372]).capacitor(430, 372, 430, 422).ground(430, 422).label(430, 394, 'CTIMER', '2700 pF', 'left');
  s.wire([485, yB], [485, 420]).ground(485, 420);
  s.wire([540, yB], [540, 372]).resistor(540, 372, 540, 440).ground(540, 440).label(540, 410, 'RILIM', '619 Ω', 'right');

  s.text(24, 490, 'Redrawn from Figure 1 of the datasheet with its values. In the figure D1 is labelled TVS and D2 Schottky, with no part numbers;', { cls: 'sch-net', anchor: 'start' });
  s.text(24, 506, 'the datasheet says a TVS is required when VIN is 9 V or more, and a Schottky from OUT to ground is required above 5 V out.', { cls: 'sch-net', anchor: 'start' });
  s.text(24, 522, 'The EN control is the datasheet\u2019s own label; its text also allows a divider on EN to set an undervoltage threshold.', { cls: 'sch-net', anchor: 'start' });
  return s;
}

export function tps259813Reverse({ id }) {
  const s = new Sheet(980, 520, {
    id,
    top: 20,
    title: 'TPS259813L with an external reverse-blocking FET',
    desc:
      'Reverse current blocking with a TPS259813x eFuse, redrawn from Figure 7-8 of the TPS25981 datasheet. VIN, 2.7 V to 16 V, feeds IN. A three-resistor divider from VIN to ground has taps on EN/UVLO and EN/OVLO. ' +
      'The OUT pin goes to the source of an external N-channel FET whose drain is the output VOUT, with COUT to ground. The DVDT pin goes through a resistor to the gate of the external FET, and a capacitor CDVDT from the gate node to ground sets the ramp. ' +
      'CITIMER from ITIMER to ground sets the overcurrent blanking time and RILM from ILM to ground sets the current limit. GND is grounded. PG and FLT are drawn with nothing connected. The figure prints no component values.',
  });
  const ic = { x: 330, y: 80, w: 220, h: 250 };
  const lx = ic.x - 12, rx = ic.x + ic.w + 12;
  const yIN = 110, yUV = 190, yOV = 250;
  const yOUT = 110, yPG = 170, yFL = 210, yDV = 270;
  s.ic(ic.x, ic.y, ic.w, ic.h, {
    left: [{ name: 'IN', y: yIN }, { name: 'EN/UVLO', y: yUV }, { name: 'EN/OVLO', y: yOV }],
    right: [{ name: 'OUT', y: yOUT }, { name: 'PG', y: yPG }, { name: 'FLT', y: yFL }, { name: 'DVDT', y: yDV }],
    bottom: [{ name: 'ITIMER', x: 380 }, { name: 'GND', x: 440 }, { name: 'ILM', x: 500 }],
  }, { title: 'TPS259813L', subtitle: 'U1' });
  const yB = ic.y + ic.h + 12; // 342

  // ---- VIN rail and the three-resistor divider
  s.port(100, yIN, 'VIN', 'in', 46).text(24, yIN - 18, '2.7 V to 16 V', { cls: 'sch-net', anchor: 'start' });
  s.wire([100, yIN], [lx, yIN]);
  s.dot(240, yIN).resistor(240, yIN, 240, yUV).label(240, 150, 'R1', '', 'left');
  s.dot(240, yUV).wire([240, yUV], [lx, yUV]);
  s.resistor(240, yUV, 240, yOV).label(240, 220, 'R2', '', 'left');
  s.dot(240, yOV).wire([240, yOV], [lx, yOV]);
  s.resistor(240, yOV, 240, 330).label(240, 290, 'R3', '', 'left');
  s.wire([240, 330], [240, 400]);

  // ---- ground rail
  const yG = 400;
  s.wire([240, yG], [500, yG]).dot(380, yG).dot(440, yG).dot(500, yG);
  s.wire([440, yB], [440, yG]);
  s.wire([380, yB], [380, 360]).capacitor(380, 360, 380, yG).label(380, 380, 'CITIMER', '', 'left');
  s.wire([500, yB], [500, 360]).resistor(500, 360, 500, yG).label(500, 382, 'RILM', '', 'right');
  s.wire([500, yG], [760, yG]).dot(760, yG);
  s.ground(760, yG);

  // ---- OUT, the external FET Q1 (source at OUT, drain at VOUT) and VOUT
  const qx = 700;
  s.wire([rx, yOUT], [640, yOUT], [640, 230], [qx, 230]);
  s.nmosV(qx, 130, 230);
  s.wire([qx, 130], [qx, yOUT], [880, yOUT]);
  s.port(880, yOUT, 'VOUT', 'out', 46);
  s.label(qx - 4, 166, 'Q1', '', 'left');
  s.dot(820, yOUT).capacitor(820, yOUT, 820, 160).ground(820, 160).label(820, 134, 'COUT', '', 'left');

  // ---- DVDT through a resistor to the gate of Q1, and CDVDT
  s.resistor(rx, yDV, 660, yDV);
  s.dot(760, yDV).wire([660, yDV], [760, yDV]);
  s.wire([qx + 22, 180], [760, 180], [760, yDV]);
  s.capacitor(760, yDV, 760, 360).wire([760, 360], [760, yG]).label(760, 322, 'CDVDT', '', 'right');

  s.text(rx + 6, yPG + 4, 'open', { cls: 'sch-net', anchor: 'start' });
  s.text(rx + 6, yFL + 4, 'open', { cls: 'sch-net', anchor: 'start' });
  s.text(24, 456, 'Redrawn from Figure 7-8 of the datasheet. The figure prints no values, and the resistor on DVDT is unlabelled; PG and FLT are drawn with', { cls: 'sch-net', anchor: 'start' });
  s.text(24, 472, 'nothing connected. The figure labels the middle tap and the lower tap EN/UVLO and EN/OVLO (the second with a bar over EN).', { cls: 'sch-net', anchor: 'start' });
  s.text(24, 488, 'The external FET is in series with the eFuse with its source at OUT (common-source with the internal FET), as the text describes.', { cls: 'sch-net', anchor: 'start' });
  return s;
}
