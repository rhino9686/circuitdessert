// SY20744B charger (DS_SY20744B Rev 0.9).
// 1. sy20744bApplication: Figure 1, "Schematic Diagram". Values are the figure's; reference designators are ours, and the 10 kΩ on the bus pull-ups is the pin table's.
// 2. esp32s3I2cWiringSy20744b: our own wiring for the Arduino section. The datasheet draws a generic host.
import { Sheet } from './lib.mjs';

export function sy20744bApplication({ id }) {
  const s = new Sheet(900, 650, {
    id,
    top: 20,
    title: 'SY20744B typical application circuit',
    desc:
      'Typical application of the SY20744B charger, redrawn from Figure 1 of the datasheet. The input, 3.8 to 14 V, goes to BUS and VAC with 1 µF to ground. ' +
      'SDA, SCL and /INT have pull-ups to a bias rail. A push button connects /QON to ground. /CE and OTG come from the host. ' +
      'A 5.52 kΩ resistor from NTCP to NTC, and from NTC to ground a 31.23 kΩ resistor in parallel with a 10 kΩ thermistor, set the temperature window. ' +
      'PMID has two 10 µF capacitors, BOOST1 and BOOST2 each 1 µF, and REGN 4.7 µF. A 47 nF capacitor connects BST to LX, ' +
      'a 1 µH inductor connects LX to SYS, SYS has two 10 µF capacitors, and BAT and BATS go to the battery with 10 µF on BAT. PGND is ground.',
  });
  const ic = { x: 330, y: 40, w: 180, h: 540 };
  const L = ic.x - 12, R = ic.x + ic.w + 12;
  const ly = { BUS: 80, VAC: 110, SDA: 215, SCL: 245, '/INT': 275, '/QON': 330, '/CE': 370, OTG: 400, NTCP: 460, NTC: 510 };
  const ry = { PMID: 80, BOOST1: 150, BOOST2: 220, REGN: 290, BST: 340, LX: 385, SYS: 430, BAT: 520, BATS: 555 };
  const pinl = { BUS: 'A4 B4', VAC: 'A5', SDA: 'E4', SCL: 'F5', '/INT': 'F4', '/QON': 'D4', '/CE': 'E3', OTG: 'E5', NTCP: 'C5', NTC: 'D3' };
  const pinr = { PMID: 'A3 B3', BOOST1: 'B5', BOOST2: 'D5', REGN: 'C4', BST: 'C3', LX: 'A2 B2', SYS: 'C2–F2', BAT: 'C1–F1', BATS: 'F3' };
  s.ic(ic.x, ic.y, ic.w, ic.h, {
    left: Object.entries(ly).map(([name, y]) => ({ name, y })),
    right: Object.entries(ry).map(([name, y]) => ({ name, y })),
    bottom: [{ name: 'PGND', x: 420 }],
  });
  s.text(420, 130, 'SY20744B', { cls: 'sch-ictitle', anchor: 'middle' });
  for (const [k, v] of Object.entries(pinl)) s.text(ic.x - 3, ly[k] - 5, v, { cls: 'sch-val', anchor: 'end' });
  for (const [k, v] of Object.entries(pinr)) s.text(ic.x + ic.w + 3, ry[k] - 5, v, { cls: 'sch-val', anchor: 'start' });
  s.ground(420, ic.y + ic.h + 12);
  s.text(436, ic.y + ic.h + 26, 'A1 B1', { cls: 'sch-val', anchor: 'start' });
  const cap = (x, y, ref, val, len = 34) => { s.dot(x, y).capacitor(x, y, x, y + len).ground(x, y + len).label(x, y + len / 2 + 2, ref, val, 'right'); };

  // input
  s.port(64, ly.BUS, 'VBUS', 'in').wire([64, ly.BUS], [L, ly.BUS]);
  s.text(64, ly.BUS - 14, '3.8–14 V', { cls: 'sch-val', anchor: 'middle' });
  cap(130, ly.BUS, 'C1', '1 µF');
  s.wire([L, ly.VAC], [270, ly.VAC], [270, ly.BUS]).dot(270, ly.BUS);

  // bus pull-ups
  const rail = 160;
  s.port(64, rail, 'VBIAS', 'in').wire([64, rail], [220, rail]);
  [['SDA', 140, 'R1'], ['SCL', 180, 'R2'], ['/INT', 220, 'R3']].forEach(([name, x, ref], i) => {
    if (x < 220) s.dot(x, rail);
    s.resistor(x, rail, x, 200).wire([x, 200], [x, ly[name]]).dot(x, ly[name]);
    s.text(x + 8, 184, ref, { cls: 'sch-ref', anchor: 'start' });
  });
  const hops = { SDA: [180, 220], SCL: [220], '/INT': [] };
  for (const name of ['SDA', 'SCL', '/INT']) s.port(64, ly[name], name, 'in').hwire(ly[name], 64, L, hops[name]);
  s.text(64, ly['/INT'] + 22, 'R1 to R3: 10 kΩ', { cls: 'sch-val', anchor: 'start' });

  // /QON push button
  s.wire([L, ly['/QON']], [240, ly['/QON']]);
  s.add(`<circle class="sch-w" cx="237" cy="${ly['/QON']}" r="3"/>`).add(`<circle class="sch-w" cx="211" cy="${ly['/QON']}" r="3"/>`);
  s.add(`<path class="sch-w" d="M208 ${ly['/QON'] - 10} L240 ${ly['/QON'] - 10} M224 ${ly['/QON'] - 10} L224 ${ly['/QON'] - 18}"/>`);
  s.wire([208, ly['/QON']], [190, ly['/QON']], [190, ly['/QON'] + 6]).ground(190, ly['/QON'] + 6);
  s.text(224, ly['/QON'] - 22, 'SW1', { cls: 'sch-ref', anchor: 'middle' });
  s.port(64, ly['/CE'], '/CE', 'in').wire([64, ly['/CE']], [L, ly['/CE']]);
  s.port(64, ly.OTG, 'OTG', 'in').wire([64, ly.OTG], [L, ly.OTG]);

  // NTC network
  s.wire([L, ly.NTCP], [270, ly.NTCP]).resistor(270, ly.NTCP, 270, ly.NTC).label(270, 485, 'R4', '5.52 kΩ', 'left');
  s.wire([L, ly.NTC], [150, ly.NTC]).dot(270, ly.NTC);
  s.resistor(270, ly.NTC, 270, 565).ground(270, 565).label(270, 540, 'R5', '31.23 kΩ', 'left');
  s.resistor(150, ly.NTC, 150, 565).ground(150, 565).label(150, 540, 'RT', '10 kΩ 103AT', 'left');
  s.add(`<path class="sch-w" d="M136 552 L164 522"/>`);

  // right side
  const END = 840;
  s.wire([R, ry.PMID], [END, ry.PMID]).port(END, ry.PMID, 'PMID', 'out');
  cap(640, ry.PMID, 'C2', '10 µF');
  cap(740, ry.PMID, 'C3', '10 µF');
  s.wire([R, ry.BOOST1], [END, ry.BOOST1]).port(END, ry.BOOST1, 'BOOST1', 'out');
  cap(640, ry.BOOST1, 'C4', '1 µF');
  s.wire([R, ry.BOOST2], [END, ry.BOOST2]).port(END, ry.BOOST2, 'BOOST2', 'out');
  cap(700, ry.BOOST2, 'C5', '1 µF');
  s.wire([R, ry.REGN], [600, ry.REGN]);
  s.capacitor(600, ry.REGN, 600, ry.REGN + 24).ground(600, ry.REGN + 24).label(600, ry.REGN + 12, 'C6', '4.7 µF', 'right');
  s.wire([R, ry.BST], [570, ry.BST]).capacitor(570, ry.BST, 570, ry.LX).dot(570, ry.LX).label(570, 363, 'C7', '47 nF', 'right');
  s.wire([R, ry.LX], [630, ry.LX]).inductor(630, ry.LX, 690, ry.LX).label(660, ry.LX - 8, 'L1', '1 µH', 'above');
  s.wire([690, ry.LX], [END, ry.LX]).port(END, ry.LX, 'SYSTEM', 'out');
  s.wire([R, ry.SYS], [710, ry.SYS], [710, ry.LX]).dot(710, ry.LX);
  cap(740, ry.LX, 'C8', '10 µF');
  cap(800, ry.LX, 'C9', '10 µF');
  s.wire([R, ry.BAT], [750, ry.BAT]);
  cap(660, ry.BAT, 'C10', '10 µF');
  s.wire([R, ry.BATS], [610, ry.BATS], [610, ry.BAT]).dot(610, ry.BAT);
  s.wire([750, ry.BAT], [750, 545]);
  s.add(`<path class="sch-w" d="M734 545 L766 545"/>`).add(`<path class="sch-w" d="M742 555 L758 555"/>`);
  s.wire([750, 555], [750, 575]).ground(750, 575);
  s.text(772, 553, 'battery, 1 cell', { cls: 'sch-net', anchor: 'start' });
  return s;
}

export function esp32s3I2cWiringSy20744b({ id }) {
  const s = new Sheet(760, 440, {
    id,
    top: 20,
    title: 'SY20744B charger board wired to an ESP32-S3 over I2C',
    desc:
      'Wiring for talking to an SY20744B charger circuit from an ESP32-S3 dev board. GPIO9 (SCL), GPIO8 (SDA) and GPIO10 (/INT) each have a 10 kΩ pull-up to 3.3 V and go to SCL, SDA and /INT of the charger. ' +
      'The grounds are joined. /CE and OTG of the charger are tied to ground. The charger is powered from its own USB or bench input and battery, and the board is powered by its own USB cable.',
  });
  const mcu = { x: 10, y: 90, w: 140, h: 270 };
  s.ic(mcu.x, mcu.y, mcu.w, mcu.h, {
    right: [{ name: 'GPIO9 (SCL)', y: 140 }, { name: 'GPIO8 (SDA)', y: 180 }, { name: 'GPIO10', y: 220 }, { name: 'GND', y: 330 }],
    top: [{ name: '3V3', x: 80 }],
  });
  s.text(80, 266, 'ESP32-S3', { cls: 'sch-ictitle', anchor: 'middle' });
  s.text(80, 282, 'dev board', { cls: 'sch-val', anchor: 'middle' });
  const rail = 50;
  s.text(10, rail - 8, '3.3 V', { cls: 'sch-net', anchor: 'start' });
  s.wire([80, mcu.y - 12], [80, rail], [360, rail]);
  [[240, 180, 'R1'], [300, 140, 'R2'], [360, 220, 'R3']].forEach(([x, y, ref]) => {
    if (x < 360) s.dot(x, rail);
    s.resistor(x, rail, x, 100).wire([x, 100], [x, y]).dot(x, y);
    s.text(x + 9, 80, ref, { cls: 'sch-ref', anchor: 'start' });
  });
  const ic = { x: 520, y: 100, w: 150, h: 260 };
  s.ic(ic.x, ic.y, ic.w, ic.h, {
    left: [{ name: 'SCL (F5)', y: 140 }, { name: 'SDA (E4)', y: 180 }, { name: '/INT (F4)', y: 220 }, { name: '/CE (E3)', y: 260 }, { name: 'OTG (E5)', y: 290 }, { name: 'PGND', y: 330 }],
  });
  s.text(ic.x + ic.w - 8, 122, 'SY20744B', { cls: 'sch-ictitle', anchor: 'end' });
  const L = ic.x - 12;
  s.hwire(140, 162, L, [240, 360]);
  s.hwire(180, 162, L, [360]);
  s.wire([162, 220], [L, 220]);
  s.wire([L, 260], [440, 260], [440, 330]).wire([L, 290], [440, 290]).dot(440, 290).dot(440, 330);
  s.wire([162, 330], [L, 330]).dot(200, 330).ground(200, 330);
  s.text(380, 100, 'R1 to R3: 10 kΩ', { cls: 'sch-val', anchor: 'start' });
  s.text(10, 400, 'BUS, battery and the other charger parts are as in the application circuit.', { cls: 'sch-net', anchor: 'start' });
  return s;
}
