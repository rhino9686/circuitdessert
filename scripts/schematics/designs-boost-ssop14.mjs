// Boost controllers in 14-pin exposed-pad SSOPs with the same pin numbering: the Infineon TLE8386-2EL and the Silergy SY2A29303 (SA22301).
// TLE8386-2EL: Figure 8, "Boost converter application circuit", page 22 of the datasheet (Rev. 1.01), with the values from Figure 9 (bill of material).
//   VIN -> LINPUT (optional, for emissions) -> IN, with CIN2 (optional) before LINPUT and CIN1 after it. LBOOST from the IN node to the drain node; DBOOST to VBO with COUT.
//   SWO drives the MOSFET gate; source to SWCS and the top of RCS; the bottom of RCS to SGND and ground. RFBH from VBO to FB, RFBL from FB to ground.
//   COMP: RCOMP in series with CCOMP to ground, CCOMP2 (optional) straight to ground. FREQ: RFREQ to ground. SST: CSST to ground. IVCC: CIVCC to ground. EN and SYNC are inputs.
//   The figure draws the optional parts grey and gives no MOSFET part number.
// SY2A29303: Figure 1, "Typical Boost Application", page 1 of DS_SY2A29303 Rev. 0.9A. Designators only, no values.
//   VBAT -> CIN to ground, VIN, EN (tied to VBAT) and L1. L1 to the drain of Q1 and the anode of D1; D1 to VOUT with CO and the load RL. RFB1 from VOUT to FB, RFB2 from FB to ground.
//   GATE to the gate of Q1, RGS from gate to source; source to ISEN and the top of RSEN; the bottom of RSEN to SGND and ground. VCC: CVCC to ground.
//   FS: RFS to ground. SS: CSS to ground. COMP: Rz in series with Cz to ground. SYN is left open. NC pins 7 and 9 are left open in the figure and are not drawn here.
import { Sheet, refMarkup } from './lib.mjs';

function boostSsop14({ id, part, names, title, desc, values, tle }) {
  const s = new Sheet(820, 540, { id, title, desc });
  const ref = (x, y, name, val, anchor = 'start') => {
    s.text(x, y, refMarkup(name), { cls: 'sch-ref', anchor, raw: true });
    if (val) s.text(x, y + 13, val, { cls: 'sch-val', anchor });
  };
  const v = (k) => (values ? values[k] : undefined);
  const ic = { x: 250, y: 150, w: 170, h: 300 };
  const lx = ic.x - 12, rx = ic.x + ic.w + 12;
  const TOP = 50;
  const y = { en: 190, sync: 230, freq: 280, ss: 330, comp: 390, gate: 190, cs: 250, sgnd: 300, fb: 350, vcc: 410 };
  s.ic(ic.x, ic.y, ic.w, ic.h, {
    left: [{ name: names.en, y: y.en }, { name: names.sync, y: y.sync }, { name: names.freq, y: y.freq }, { name: names.ss, y: y.ss }, { name: 'COMP', y: y.comp }],
    right: [{ name: names.gate, y: y.gate }, { name: names.cs, y: y.cs }, { name: 'SGND', y: y.sgnd }, { name: 'FB', y: y.fb }, { name: names.vcc, y: y.vcc }],
    top: [{ name: names.vin, x: 300 }],
    bottom: [{ name: 'GND', x: 335 }],
  }, { title: part, subtitle: 'boost controller' });

  // ---- input
  s.port(54, TOP, names.port, 'in');
  let xIn = 54;
  if (tle) {
    // CIN2 and LINPUT, both optional
    s.wire([54, TOP], [110, TOP]).dot(90, TOP).capacitor(90, TOP, 90, 110).ground(90, 110);
    ref(104, 84, 'CIN2', '(opt.)');
    s.inductor(110, TOP, 170, TOP);
    ref(140, TOP - 14, 'LINPUT', '', 'middle');
    s.text(140, TOP + 22, '(opt.)', { cls: 'sch-val', anchor: 'middle' });
    xIn = 170;
  }
  s.wire([xIn, TOP], [440, TOP]);
  s.dot(210, TOP).capacitor(210, TOP, 210, 110, { polarized: !!tle }).ground(210, 110);
  ref(224, 84, tle ? 'CIN1' : 'CIN', v('cin'));
  s.dot(300, TOP).wire([300, TOP], [300, ic.y - 12]);

  // ---- inductor, diode, output
  s.inductor(440, TOP, 520, TOP).wire([520, TOP], [540, TOP]);
  ref(480, TOP - 14, tle ? 'LBOOST' : 'L1', '', 'middle');
  if (v('l')) s.text(480, TOP + 22, v('l'), { cls: 'sch-val', anchor: 'middle' });
  s.dot(540, TOP).diode(540, TOP, 610, TOP);
  ref(575, TOP - 14, tle ? 'DBOOST' : 'D1', '', 'middle');
  if (v('d')) s.text(575, TOP + 22, v('d'), { cls: 'sch-val', anchor: 'middle' });
  s.wire([610, TOP], [770, TOP]).port(770, TOP, names.out, 'out');
  s.dot(650, TOP).capacitor(650, TOP, 650, 120, { polarized: !!tle }).ground(650, 120);
  ref(664, 86, tle ? 'COUT' : 'CO', v('cout'));
  if (!tle) {
    s.dot(760, TOP).resistor(760, TOP, 760, 150).ground(760, 150);
    ref(746, 104, 'RL', '', 'end');
  }

  // ---- MOSFET, gate, sense resistor
  s.wire([540, TOP], [540, 160]).nmosV(540, 160, 220, { flip: true });
  s.wire([rx, y.gate], [518, y.gate]);
  ref(556, 194, 'Q1');
  if (!tle) {
    s.dot(470, y.gate).resistor(470, y.gate, 470, y.cs).dot(470, y.cs);
    ref(456, 224, 'RGS', '', 'end');
  }
  s.wire([540, 220], [540, y.cs]).dot(540, y.cs).wire([rx, y.cs], [540, y.cs]);
  s.resistor(540, y.cs, 540, y.sgnd).dot(540, y.sgnd).ground(540, y.sgnd);
  ref(556, 280, tle ? 'RCS' : 'RSEN', v('rcs'));
  s.wire([rx, y.sgnd], [540, y.sgnd]);

  // ---- feedback divider
  s.dot(710, TOP).resistor(710, TOP, 710, y.fb);
  ref(724, 194, tle ? 'RFBH' : 'RFB1', v('rfbh'));
  s.wire([rx, y.fb], [710, y.fb]).dot(710, y.fb);
  s.resistor(710, y.fb, 710, 440).ground(710, 440);
  ref(724, 396, tle ? 'RFBL' : 'RFB2', v('rfbl'));

  // ---- regulator capacitor
  s.wire([rx, y.vcc], [480, y.vcc]).capacitor(480, y.vcc, 480, 470).ground(480, 470);
  ref(494, 440, tle ? 'CIVCC' : 'CVCC', v('cvcc'));

  // ---- enable and sync
  if (tle) {
    s.port(110, y.en, 'EN', 'in').wire([110, y.en], [lx, y.en]);
    s.port(110, y.sync, 'SYNC', 'in').wire([110, y.sync], [lx, y.sync]);
  } else {
    // EN tied to VBAT; SYN open
    s.wire([lx, y.en], [160, y.en], [160, TOP]).dot(160, TOP);
    s.text(lx - 6, y.sync - 6, 'open', { cls: 'sch-val', anchor: 'end' });
  }

  // ---- frequency, soft start, compensation, ground (columns ordered so that no pin row crosses another column)
  s.wire([lx, y.freq], [40, y.freq]).resistor(40, y.freq, 40, 480).ground(40, 480);
  ref(54, 512, tle ? 'RFREQ' : 'RFS', v('rfreq'));
  s.wire([lx, y.ss], [110, y.ss]).capacitor(110, y.ss, 110, 480).ground(110, 480);
  ref(96, 446, tle ? 'CSST' : 'CSS', v('css'), 'end');
  s.wire([lx, y.comp], [180, y.comp]).dot(180, y.comp).resistor(180, y.comp, 180, 440).capacitor(180, 440, 180, 490).ground(180, 490);
  ref(166, 420, tle ? 'RCOMP' : 'Rz', v('rcomp'), 'end');
  ref(166, 470, tle ? 'CCOMP' : 'Cz', v('ccomp'), 'end');
  if (tle) {
    s.dot(220, y.comp).capacitor(220, y.comp, 220, 490).ground(220, 490);
    ref(196, 512, 'CCOMP2', '(opt.)');
  }
  s.wire([335, ic.y + ic.h + 12], [335, 480]).ground(335, 480);
  return s;
}

export function tle8386Boost({ id, part = 'TLE8386-2EL' }) {
  return boostSsop14({
    id, part, tle: true,
    title: `${part} boost converter application circuit`,
    names: { port: 'VIN', out: 'VBO', vin: 'IN', en: 'EN', sync: 'SYNC', freq: 'FREQ', ss: 'SST', gate: 'SWO', cs: 'SWCS', vcc: 'IVCC' },
    values: { cin: '100 µF', l: '100 µH', d: 'SS3H10', cout: '100 µF', rcs: '50 mΩ', rfbh: '11 kΩ', rfbl: '1 kΩ', cvcc: '100 µF', rfreq: '20 kΩ', css: '4.7 nF', rcomp: '10 kΩ', ccomp: '10 nF' },
    desc:
      `Boost converter around the ${part} controller, redrawn from Figure 8 of the datasheet with the values of its bill of material (Figure 9). ` +
      `VIN passes an optional input filter, CIN2 and LINPUT, to the IN pin, with CIN1 (100 µF) to ground. The 100 µH inductor LBOOST runs from that node to the drain of the external N-channel MOSFET Q1, and the Schottky diode DBOOST (SS3H10) feeds the output VBO, which has COUT (100 µF). ` +
      `SWO drives the gate of Q1. Its source goes to SWCS and the 50 mΩ sense resistor RCS, whose other end goes to SGND and ground. RFBH (11 kΩ) and RFBL (1 kΩ) divide VBO down to FB, which sets about 30 V. ` +
      `COMP has RCOMP (10 kΩ) in series with CCOMP (10 nF) to ground and an optional CCOMP2. RFREQ (20 kΩ) on FREQ sets about 300 kHz, CSST (4.7 nF) on SST sets the soft start, and CIVCC (100 µF) bypasses IVCC. EN and SYNC are inputs, and GND goes to ground.`,
  });
}

export function sy2a29303Boost({ id, part = 'SY2A29303' }) {
  return boostSsop14({
    id, part, tle: false,
    title: `${part} typical boost application`,
    names: { port: 'VBAT', out: 'VOUT', vin: 'VIN', en: 'EN', sync: 'SYN', freq: 'FS', ss: 'SS', gate: 'GATE', cs: 'ISEN', vcc: 'VCC' },
    desc:
      `Boost converter around the ${part} controller, redrawn from Figure 1 of the datasheet, with designators only. VBAT has CIN to ground and feeds the VIN pin, the EN pin and the inductor L1. ` +
      `L1 goes to the drain of the N-channel MOSFET Q1 and to the diode D1, which feeds VOUT with CO and the load RL. GATE drives Q1, with RGS from gate to source. The source goes to ISEN and the sense resistor RSEN, whose other end goes to SGND and ground. ` +
      `RFB1 and RFB2 divide VOUT down to FB. COMP has Rz in series with Cz to ground, FS has RFS to ground, SS has CSS to ground and VCC has CVCC to ground. SYN is left open, and GND goes to ground.`,
  });
}
