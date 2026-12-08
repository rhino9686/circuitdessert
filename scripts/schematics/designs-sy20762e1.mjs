// Drawing for the Silergy SY20762E1 two-cell boost charger: Figure 1, "Schematic Diagram", on page 1 of DS_SY20762E1 Rev. 0.9.
// The figure draws the internal FETs; here the IC is a block. It gives designators and no values, so none are drawn. The LED DIND has no series resistor in the figure.
//
// Netlist as read from the figure:
//   INPUT: LB to LX; the same rail to SVIN, with CSVIN to ground and DIND from SVIN to STAT.
//   CBST between BST and LX. CBD from BD to ground. BAT: COUT to ground and the battery's positive terminal.
//   NTC: RNOR from the input rail to NTC, and the pack's thermistor RNTC from NTC to ground.
//   ICHG: RICHG and CICHG to ground. TIM: CTIM to ground. VSEN: Rup from SVIN, Rdown to ground.
//   EN: enable input. CV: high or low. SYSRT: to the system's on/off control. SGND and PGND to ground.
import { Sheet, refMarkup } from './lib.mjs';

export function chargerSy20762e1({ id, part = 'SY20762E1' }) {
  const s = new Sheet(920, 525, {
    id,
    title: `${part} typical application`,
    desc:
      `Typical application of the ${part} two-cell boost charger, redrawn from the datasheet's Figure 1, with designators only. The input feeds inductor LB to LX, and also SVIN, which has the capacitor CSVIN to ground and the LED DIND to STAT. ` +
      `CBST connects BST to LX and CBD connects BD to ground. BAT has COUT to ground and goes to the positive terminal of the two-cell battery. NTC is pulled to SVIN by RNOR and to ground by the pack thermistor RNTC. ` +
      `TIM has CTIM to ground, and ICHG has RICHG and CICHG in parallel to ground. Rup from SVIN and Rdown to ground divide the input voltage for VSEN. EN and CV are inputs, SYSRT goes to the system on/off control, and SGND and PGND are grounded.`,
  });
  const ref = (x, y, name, anchor = 'start') => s.text(x, y, refMarkup(name), { cls: 'sch-ref', anchor, raw: true });

  const ic = { x: 340, y: 70, w: 180, h: 385 };
  const L = ic.x - 12, R = ic.x + ic.w + 12;
  const pin = { lx: 100, svin: 190, stat: 250, sysrt: 305, en: 350, cv: 395, vsen: 435, bat: 100, ntc: 190, tim: 265, ichg: 350 };
  s.ic(ic.x, ic.y, ic.w, ic.h, {
    left: [{ name: 'LX', y: pin.lx }, { name: 'SVIN', y: pin.svin }, { name: 'STAT', y: pin.stat }, { name: 'SYSRT', y: pin.sysrt }, { name: 'EN', y: pin.en }, { name: 'CV', y: pin.cv }, { name: 'VSEN', y: pin.vsen }],
    right: [{ name: 'BAT', y: pin.bat }, { name: 'NTC', y: pin.ntc }, { name: 'TIM', y: pin.tim }, { name: 'ICHG', y: pin.ichg }],
    top: [{ name: 'BST', x: 380 }, { name: 'BD', x: 470 }],
    bottom: [{ name: 'SGND', x: 400 }, { name: 'PGND', x: 460 }],
  }, { title: part, subtitle: '2-cell boost charger' });
  s.wire([400, ic.y + ic.h + 12], [400, 485], [460, 485], [460, ic.y + ic.h + 12]).dot(430, 485).ground(430, 485);

  // input, inductor, SVIN with CSVIN, and the status LED
  s.port(54, pin.lx, 'VIN', 'in').text(8, pin.lx - 18, 'INPUT', { cls: 'sch-net' });
  s.wire([54, pin.lx], [170, pin.lx]).inductor(170, pin.lx, 260, pin.lx).wire([260, pin.lx], [L, pin.lx]);
  ref(215, pin.lx - 14, 'LB', 'middle');
  s.dot(100, pin.lx).wire([100, pin.lx], [100, pin.svin], [L, pin.svin]);
  s.dot(100, pin.svin).wire([100, pin.svin], [60, pin.svin]).capacitor(60, pin.svin, 60, 250).ground(60, 250);
  ref(76, 224, 'CSVIN');
  s.dot(190, pin.svin).diode(190, pin.svin, 190, pin.stat, { kind: 'led', side: -1 }).wire([190, pin.stat], [L, pin.stat]);
  ref(204, 224, 'DIND');

  // SYSRT, EN, CV
  s.port(300, pin.sysrt, 'SYSRT', 'in').wire([300, pin.sysrt], [L, pin.sysrt]);
  s.text(248, pin.sysrt + 4, 'to system on/off', { cls: 'sch-val', anchor: 'end' });
  s.port(300, pin.en, 'EN', 'in').wire([300, pin.en], [L, pin.en]);
  s.port(300, pin.cv, 'CV', 'in').wire([300, pin.cv], [L, pin.cv]);
  s.text(248, pin.cv + 4, 'high or low', { cls: 'sch-val', anchor: 'end' });

  // VSEN divider from SVIN
  s.wire([L, pin.vsen], [130, pin.vsen]).dot(130, pin.vsen);
  s.resistor(130, 375, 130, pin.vsen).resistor(130, pin.vsen, 130, 490).ground(130, 490);
  s.text(130, 368, 'SVIN', { cls: 'sch-net', anchor: 'middle' });
  ref(116, 408, 'Rup', 'end');
  ref(116, 468, 'Rdown', 'end');

  // CBST and CBD
  s.wire([380, ic.y - 12], [380, 36], [305, 36]).capacitor(305, 36, 305, pin.lx).dot(305, pin.lx);
  ref(291, 66, 'CBST', 'end');
  s.wire([470, ic.y - 12], [470, 36], [530, 36]).capacitor(530, 36, 590, 36).ground(590, 36);
  ref(560, 20, 'CBD', 'middle');

  // BAT: COUT and the battery
  s.wire([R, pin.bat], [760, pin.bat]);
  s.dot(610, pin.bat).capacitor(610, pin.bat, 610, 155).ground(610, 155);
  ref(624, 132, 'COUT');
  // two cells in series (plates drawn here)
  s.wire([760, pin.bat], [760, 128]);
  for (const y of [128, 146]) {
    s.wire([746, y], [774, y]);
    s.wire([753, y + 8], [767, y + 8]);
    if (y === 128) s.wire([760, y + 8], [760, 146]);
  }
  s.hwire(pin.ntc, R, 845, [760]);
  s.wire([760, 154], [760, 270]);
  s.add('<rect class="sch-w" x="728" y="116" width="170" height="170" rx="4" stroke-dasharray="5 4"/>');
  s.text(890, 134, 'Li-ion pack', { cls: 'sch-val', anchor: 'end' });
  // RNOR to the input rail, RNTC in the pack
  s.dot(690, pin.ntc).resistor(690, 130, 690, pin.ntc);
  s.text(690, 124, 'SVIN', { cls: 'sch-net', anchor: 'middle' });
  ref(676, 172, 'RNOR', 'end');
  s.resistor(845, pin.ntc, 845, 270).wire([845, 270], [760, 270]).dot(800, 270).ground(800, 270);
  s.wire([832, 248], [858, 212]).wire([850, 214], [858, 212], [857, 221]); // thermistor arrow
  ref(855, 250, 'RNTC');

  // TIM and ICHG
  s.wire([R, pin.tim], [570, pin.tim]).capacitor(570, pin.tim, 570, 315).ground(570, 315);
  ref(584, 294, 'CTIM');
  s.wire([R, pin.ichg], [690, pin.ichg]).dot(620, pin.ichg);
  s.resistor(620, pin.ichg, 620, 415).ground(620, 415);
  ref(606, 388, 'RICHG', 'end');
  s.capacitor(690, pin.ichg, 690, 415).ground(690, 415);
  ref(704, 388, 'CICHG');
  return s;
}
