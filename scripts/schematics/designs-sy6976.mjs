// Drawing for the Silergy SY6976 PMU (single-cell battery charger with power path, boost OTG, LED flash driver and USB charging protocols): Figure 1 ("Application Circuit", page 2) of DS_SY6976 Rev. 1.0B.
// The figure draws the pins by name (BUS, PMID, PGND and GND, LX, BST, SYS, BAT, BATN, BATP, BATID and so on), not by ball, so the drawing does the same; the 42 balls are 32 names (BUS, PMID, LX and PGND are two balls each, BAT and SYS four).
// The figure has no values. The capacitor values here are the pin table's (BUS 1 µF, PMID at least 10 µF, BST 47 nF, REGN 4.7 µF, BAT 10 µF, SYS 20 µF) and the design procedure's typical 1 µH inductor; the 10 kΩ pull-ups and 100 Ω sense resistors are the pin table's too.
// The thermistor dividers on TSBUS and TSBAT/CID are drawn as two resistors each (the figure does not say which is the thermistor) and carry no values.
import { Sheet } from './lib.mjs';

/** A net flag like Sheet.port() but 66 units wide, for names that don't fit its 46-unit tag (/PD_INT, /BUS_GD). dir 'in' puts the tag on the left of (x, y). */
function wideFlag(s, x, y, name, dir) {
  const left = dir === 'in';
  const x0 = left ? x - 66 : x + 66;
  const xa = left ? x - 8 : x + 8;
  s.add(`<path class="sch-flag" d="M${x} ${y} L${xa} ${y - 8} L${x0} ${y - 8} L${x0} ${y + 8} L${xa} ${y + 8} Z"/>`);
  s.text(left ? x - 37 : x + 37, y + 4, name, { cls: 'sch-net', anchor: 'middle' });
}

export function sy6976Application({ id, part = 'SY6976' }) {
  const s = new Sheet(900, 720, {
    top: 6,
    id,
    title: `${part} application circuit`,
    desc:
      `Application circuit of the ${part} single-cell battery charger PMU, redrawn from Figure 1 of the datasheet. ` +
      `The USB connector's VBUS goes to the BUS pin, with a 1 µF capacitor CBUS to ground, and to VAC; DP, DM, CC1 and CC2 go to the connector; OVPG drives the gate of an optional external FET in the VBUS line. ` +
      `PMID has a capacitor CPMID of at least 10 µF to ground, and PGND and GND are grounded. ` +
      `LX goes through a 1 µH inductor to the system node SYSTEM, which the SYS pin also connects to, with a 20 µF capacitor CSYS to ground; a 47 nF capacitor CBST joins LX to BST. ` +
      `BAT goes to the battery positive terminal with a 10 µF capacitor CBAT to ground; BATP and BATN sense the battery through 100 Ω resistors, and BATID goes to the pack's ID resistor. ` +
      `The host's SDA, SCL, /INT and /PD_INT lines and the open-drain /BUS_GD have pull-up resistors to a logic rail VBIAS, and EDL goes to the host. ` +
      `REGN has a 4.7 µF capacitor to ground and feeds two resistor dividers to ground that bias the TSBUS and TSBAT/CID thermistor inputs. ` +
      `PFLASH is tied to PMID and PTORCH to SYS; LED1 and LED2 drive two LEDs to ground; /QON goes to ground through a push button; VCONN has a capacitor CVCONN to ground.`,
  });
  const ic = { x: 380, y: 36, w: 200, h: 640 };
  const lx = ic.x - 12, rx = ic.x + ic.w + 12;
  const L = { BUS: 60, OVPG: 86, VAC: 112, DP: 138, DM: 164, CC1: 190, CC2: 216, SDA: 300, SCL: 326, '/INT': 352, '/PD_INT': 378, '/BUS_GD': 404, EDL: 430, REGN: 470, TSBUS: 530, 'TSBAT/CID': 590 };
  const R = { PMID: 60, PGND: 86, GND: 112, LX: 160, BST: 190, SYS: 230, BAT: 300, BATN: 360, BATP: 400, BATID: 440, PFLASH: 500, PTORCH: 526, LED1: 552, LED2: 578, '/QON': 604, VCONN: 630 };
  s.ic(ic.x, ic.y, ic.w, ic.h, {
    left: Object.entries(L).map(([name, y]) => ({ name, y })),
    right: Object.entries(R).map(([name, y]) => ({ name, y })),
  }, { title: part, subtitle: 'WLCSP-42' });

  // ---- left: USB connector, bus capacitor, optional FET gate drive
  s.text(70, 28, 'USB connector', { cls: 'sch-net', anchor: 'middle' });
  s.port(70, L.BUS, 'VBUS', 'in').wire([70, L.BUS], [lx, L.BUS]);
  s.dot(130, L.BUS).wire([130, L.BUS], [130, L.VAC], [lx, L.VAC]);
  s.dot(300, L.BUS).capacitor(300, L.BUS, 300, 36).groundUp(300, 36).label(300, 48, 'CBUS', '1 µF');
  s.port(200, L.OVPG, 'OVPG', 'in').wire([200, L.OVPG], [lx, L.OVPG]).text(212, L.OVPG + 13, 'optional FET gate', { cls: 'sch-val', anchor: 'start' });
  for (const nm of ['DP', 'DM', 'CC1', 'CC2']) s.port(70, L[nm], nm, 'in').wire([70, L[nm]], [lx, L[nm]]);

  // ---- left: host bus, pull-ups to VBIAS
  const host = ['SDA', 'SCL', '/INT', '/PD_INT', '/BUS_GD'];
  const xr = [130, 160, 190, 220, 250];
  const yRail = 244;
  host.forEach((nm, k) => {
    const hops = xr.slice(k + 1);
    wideFlag(s, 80, L[nm], nm, 'in');
    s.hwire(L[nm], 80, lx, hops);
  });
  wideFlag(s, 100, yRail, 'VBIAS', 'in');
  s.wire([100, yRail], [xr[xr.length - 1], yRail]);
  host.forEach((nm, k) => {
    s.dot(xr[k], yRail).dot(xr[k], L[nm]).resistor(xr[k], yRail, xr[k], 284).wire([xr[k], 284], [xr[k], L[nm]]);
  });
  s.text(112, yRail - 12, 'host pull-ups, 10 kΩ per the pin table', { cls: 'sch-val', anchor: 'start' });
  wideFlag(s, 80, L.EDL, 'EDL', 'in');
  s.wire([80, L.EDL], [lx, L.EDL]);

  // ---- left: REGN, its capacitor and the two thermistor dividers
  s.wire([lx, L.REGN], [170, L.REGN]).dot(310, L.REGN).dot(250, L.REGN);
  s.capacitor(310, L.REGN, 310, 496).ground(310, 496).label(310, 483, 'CREGN', '4.7 µF');
  s.wire([lx, L.TSBUS], [250, L.TSBUS]).dot(250, L.TSBUS);
  s.resistor(250, L.REGN, 250, L.TSBUS).resistor(250, L.TSBUS, 250, 560).ground(250, 560);
  s.wire([lx, L['TSBAT/CID']], [170, L['TSBAT/CID']]).dot(170, L['TSBAT/CID']);
  s.resistor(170, L.REGN, 170, 540).wire([170, 540], [170, L['TSBAT/CID']]);
  s.resistor(170, L['TSBAT/CID'], 170, 650).ground(170, 650);
  s.text(60, L.TSBUS - 14, 'TSBUS divider', { cls: 'sch-val', anchor: 'start' });
  s.text(60, L['TSBAT/CID'] - 14, 'TSBAT/CID divider', { cls: 'sch-val', anchor: 'start' });

  // ---- right: PMID, grounds
  s.wire([rx, R.PMID], [700, R.PMID]).capacitor(700, R.PMID, 700, 92).ground(700, 92).label(700, 76, 'CPMID', '≥ 10 µF');
  s.wire([rx, R.PGND], [650, R.PGND]).wire([rx, R.GND], [650, R.GND]).wire([650, R.PGND], [650, R.GND]).dot(650, R.PGND).ground(650, R.GND);

  // ---- right: switching node, inductor, bootstrap and system
  s.wire([rx, R.LX], [640, R.LX]).wire([rx, R.BST], [640, R.BST]);
  s.dot(640, R.LX).dot(640, R.BST).capacitor(640, R.LX, 640, R.BST).label(640, 177, 'CBST', '47 nF');
  s.inductor(640, R.LX, 760, R.LX).label(700, R.LX, 'L', '1 µH', 'above');
  s.dot(760, R.LX).wire([760, R.LX], [830, R.LX]);
  wideFlag(s, 830, R.LX, 'SYSTEM', 'out');
  s.wire([760, R.LX], [760, R.SYS]).wire([rx, R.SYS], [760, R.SYS]).dot(760, R.SYS);
  s.dot(800, R.LX).capacitor(800, R.LX, 800, 200).ground(800, 200).label(800, 186, 'CSYS', '20 µF');

  // ---- right: battery, its sense lines and the ID resistor
  s.wire([rx, R.BAT], [790, R.BAT]).dot(650, R.BAT).dot(730, R.BAT).dot(790, R.BAT);
  s.capacitor(650, R.BAT, 650, 330).ground(650, 330).label(650, 318, 'CBAT', '10 µF');
  s.wire([730, R.BAT], [730, 326]).wire([716, 326], [744, 326]).wire([722, 334], [738, 334]).wire([730, 334], [730, R.BATN]);
  s.text(752, 334, 'battery', { cls: 'sch-val', anchor: 'start' });
  s.wire([rx, R.BATN], [626, R.BATN]).resistor(626, R.BATN, 666, R.BATN).wire([666, R.BATN], [730, R.BATN]).dot(730, R.BATN).ground(730, R.BATN);
  s.text(646, R.BATN + 20, '100 Ω', { cls: 'sch-val', anchor: 'middle' });
  s.wire([rx, R.BATP], [626, R.BATP]).resistor(626, R.BATP, 666, R.BATP).wire([666, R.BATP], [790, R.BATP]).wire([790, R.BATP], [790, R.BAT]);
  s.text(646, R.BATP + 20, '100 Ω', { cls: 'sch-val', anchor: 'middle' });
  s.wire([rx, R.BATID], [850, R.BATID]).resistor(850, R.BATID, 850, 490).ground(850, 490).text(836, 466, 'pack ID', { cls: 'sch-val', anchor: 'end' });

  // ---- right: LED flash driver, /QON key, VCONN
  s.wire([rx, R.PFLASH], [680, R.PFLASH]).port(680, R.PFLASH, 'PMID', 'out');
  s.wire([rx, R.PTORCH], [680, R.PTORCH]).port(680, R.PTORCH, 'SYS', 'out');
  s.wire([rx, R.LED1], [860, R.LED1]).dot(860, R.LED1).diode(860, R.LED1, 860, 612, { kind: 'led', side: 1 }).ground(860, 612);
  s.wire([rx, R.LED2], [800, R.LED2]).dot(800, R.LED2).diode(800, R.LED2, 800, 650, { kind: 'led', side: 1 }).ground(800, 650);
  s.wire([rx, R['/QON']], [700, R['/QON']]).wire([700, R['/QON']], [700, 618]).wire([700, 618], [710, 632]).wire([700, 640], [700, 650]).ground(700, 650);
  s.wire([rx, R.VCONN], [640, R.VCONN]).capacitor(640, R.VCONN, 640, 665).ground(640, 665).label(640, 652, 'CVCONN', '');
  return s;
}
