// Schematics for the "USB-C input protection and battery power mux" recipe: our own snippets, not datasheet figures.
// usbcSinkCc: a USB-C receptacle as a plain 5 V sink (one 5.1 kΩ Rd per CC pin, no controller).
// inputFuseTvs: a resettable fuse and a unidirectional TVS on VBUS.
// reversePolarity: two ways to block a reversed DC input, a series Schottky and a high-side P-MOSFET.
// usbBatteryMux: the P-MOSFET plus Schottky mux that hands the system rail from a 1-cell battery to USB and back.
import { Sheet } from './lib.mjs';

/** Resettable fuse (PTC): a small box with a line through it and a diagonal, horizontal between x1 and x2. */
function ptc(s, x1, x2, y) {
  const c = (x1 + x2) / 2;
  s.wire([x1, y], [c - 15, y]).wire([c + 15, y], [x2, y]);
  s.add(`<rect class="sch-w" x="${c - 15}" y="${y - 6}" width="30" height="12" fill="none"/>`);
  s.wire([c - 15, y], [c + 15, y]);
  s.wire([c - 13, y + 10], [c + 11, y - 10], [c + 16, y - 10]);
}

/** Schottky diode, anode at terminal 1: a plain diode whose cathode bar gets the two hooks of the Schottky symbol. */
function schottky(s, x1, y1, x2, y2) {
  s.diode(x1, y1, x2, y2);
  const vert = x1 === x2;
  const len = Math.abs(vert ? y2 - y1 : x2 - x1);
  const dir = Math.sign(vert ? y2 - y1 : x2 - x1) || 1;
  const P = (u, v) => (vert ? [x1 + v, y1 + u * dir] : [x1 + u * dir, y1 + v]);
  const k = len / 2 + 8;
  s.wire(P(k, -8), P(k + 4, -8), P(k + 4, -12));
  s.wire(P(k, 8), P(k - 4, 8), P(k - 4, 12));
}

/**
 * P-channel MOSFET drawn along a row: drain terminal at (xd, y), source terminal at (xs, y). The gate lead leaves below
 * (gate: 'down') or above ('up') and ends 22 units from the row, halfway between the terminals; the function returns that point.
 * The body is tied to the source and the arrow points out of the channel (P-channel).
 */
function pmosRow(s, xd, xs, y, { gate = 'down' } = {}) {
  const L = xs - xd;
  const dir = Math.sign(L) || 1;
  const g = gate === 'down' ? 1 : -1;
  const len = Math.abs(L);
  const k = 1.5; // drawn half again as large as nmosV, so it reads at row scale
  const c = len / 2;
  // v: away from the row toward the gate, u: along the row measured from the centre (scaled)
  const P = (v, u) => [xd + (c + u * k) * dir, y + v * k * g];
  const f = ([x, yy]) => `${x} ${yy}`;
  s.wire([xd, y], P(0, -12), P(8, -12));
  s.wire([xs, y], P(0, 12), P(8, 12));
  s.wire(P(0, 12), P(0, 0), P(8, 0)); // body tied to the source
  s.add(`<path class="sch-w" d="M${f(P(2, 0))} L${f(P(7, -3))} L${f(P(7, 3))} Z"/>`);
  s.wire(P(8, -14), P(8, -9)).wire(P(8, -4), P(8, 4)).wire(P(8, 9), P(8, 14));
  s.wire(P(13, -14), P(13, 14)).wire(P(13, 0), P(22, 0));
  return P(22, 0);
}

/** Battery or cell, vertical, + at the top (ty) and − at the bottom (by): a long and a short plate. */
function cell(s, x, ty, by) {
  const m = (ty + by) / 2;
  s.wire([x, ty], [x, m - 5]).wire([x, m + 5], [x, by]);
  s.wire([x - 16, m - 5], [x + 16, m - 5]).wire([x - 8, m + 5], [x + 8, m + 5]);
  s.text(x - 20, m - 8, '+', { cls: 'sch-ref', anchor: 'end' });
}

export function usbcSinkCc({ id }) {
  const s = new Sheet(560, 300, {
    id,
    top: 20,
    title: 'USB-C receptacle as a 5 V sink: one 5.1 kΩ pull-down per CC pin',
    desc:
      'A USB-C receptacle J1. CC1 goes to ground through a 5.1 kΩ resistor R1 and CC2 goes to ground through its own 5.1 kΩ resistor R2. ' +
      'VBUS leaves on the net VBUS. Ground and shield go to ground. D+ and D− are not used by this snippet.',
  });
  const jx = 60, jw = 110;
  s.ic(jx, 60, jw, 190, {
    right: [{ name: 'VBUS', y: 90 }, { name: 'CC1', y: 150 }, { name: 'CC2', y: 200 }],
    bottom: [{ name: 'GND', x: 115 }],
  });
  s.text(jx, 52, 'J1  USB-C receptacle', { cls: 'sch-ref' });
  s.ground(115, 262);
  s.text(140, 282, 'GND and shield', { cls: 'sch-val' });
  const jr = jx + jw + 12;
  s.wire([jr, 90], [420, 90]).port(420, 90, 'VBUS', 'out', 56);
  for (const [y, ref] of [[150, 'R1'], [200, 'R2']]) {
    s.resistor(jr, y, 272, y).ground(272, y);
    s.text(227, y - 11, ref, { cls: 'sch-ref', anchor: 'middle' });
  }
  s.text(300, 180, '5.1 kΩ each, one per pin', { cls: 'sch-val' });
  s.text(300, 196, 'never one resistor for both', { cls: 'sch-val' });
  return s;
}

export function inputFuseTvs({ id }) {
  const s = new Sheet(560, 220, {
    id,
    top: 30,
    title: 'Resettable fuse and TVS on VBUS',
    desc:
      'The net VBUS from the connector runs through a resettable fuse F1 to the net VBUS_P. ' +
      'A unidirectional TVS diode D1 sits from VBUS_P to ground, cathode on VBUS_P. A 4.7 µF ceramic capacitor C1 sits from VBUS_P to ground.',
  });
  s.port(90, 90, 'VBUS', 'in', 56);
  ptc(s, 90, 190, 90);
  s.label(140, 90, 'F1', 'PTC', 'above');
  s.wire([190, 90], [440, 90]);
  s.dot(250, 90).diode(250, 160, 250, 90, { kind: 'zener' }).ground(250, 160).label(250, 128, 'D1', 'TVS, 5 V', 'right');
  s.dot(360, 90).capacitor(360, 90, 360, 160).ground(360, 160).label(360, 132, 'C1', '4.7 µF', 'right');
  s.port(440, 90, 'VBUS_P', 'out', 66);
  return s;
}

export function reversePolarity({ id }) {
  const s = new Sheet(780, 260, {
    id,
    top: 0,
    title: 'Reverse-polarity protection: a series Schottky (a) or a high-side P-MOSFET (b)',
    desc:
      '(a) The input VIN from a DC connector or battery holder runs through a Schottky diode D3, anode on VIN, to the protected net VIN_P. ' +
      '(b) The input VIN goes to the drain of a P-channel MOSFET Q3 whose source is the protected net VIN_P. ' +
      'The gate goes to ground through a 100 kΩ resistor RG, and an optional Zener diode DZ runs from the gate (anode) to the source (cathode) to keep the gate-source voltage within its rating. ' +
      'The ground return is a plain wire in both versions.',
  });
  // (a)
  s.text(20, 36, '(a) Series Schottky', { cls: 'sch-ref' });
  s.port(80, 90, 'VIN', 'in');
  s.wire([80, 90], [110, 90]);
  schottky(s, 110, 90, 190, 90);
  s.label(150, 90, 'D3', 'Schottky', 'above');
  s.wire([190, 90], [230, 90]).port(230, 90, 'VIN_P', 'out', 58);
  s.text(20, 160, 'One part, but it drops its forward', { cls: 'sch-val' });
  s.text(20, 176, 'voltage at full load, all the time.', { cls: 'sch-val' });
  // (b)
  s.text(370, 36, '(b) High-side P-MOSFET', { cls: 'sch-ref' });
  s.port(430, 90, 'VIN', 'in');
  s.wire([430, 90], [470, 90]);
  const [gx, gy] = pmosRow(s, 470, 530, 90, { gate: 'down' });
  s.text(500, 66, 'Q3  P-MOSFET', { cls: 'sch-ref', anchor: 'middle' });
  s.text(462, 82, 'D', { cls: 'sch-pin', anchor: 'end' }).text(538, 82, 'S', { cls: 'sch-pin' });
  s.wire([gx, gy], [gx, 160]).dot(gx, 160);
  s.resistor(gx, 160, gx, 215).ground(gx, 215).label(gx, 192, 'RG', '100 kΩ', 'left');
  s.wire([530, 90], [680, 90]).dot(590, 90);
  s.wire([gx, 160], [590, 160]);
  s.diode(590, 160, 590, 90, { kind: 'zener' });
  s.label(590, 128, 'DZ', 'optional', 'right');
  s.port(680, 90, 'VIN_P', 'out', 58);
  return s;
}

export function usbBatteryMux({ id }) {
  const s = new Sheet(760, 380, {
    id,
    top: 30,
    title: 'USB and battery power mux: a P-MOSFET and a Schottky diode',
    desc:
      'The protected USB net VBUS_P feeds three things: the input of a single-cell charger and protection block U1, a 10 kΩ pull-down R3 to ground, and the gate of a P-channel MOSFET Q2. ' +
      'VBUS_P also feeds the anode of a Schottky diode D2 whose cathode is the system rail VSYS. ' +
      'The charger output is the battery net VBAT, with the cell BT1 from VBAT to ground. Q2 has its drain on VBAT and its source on VSYS, so its body diode points from the battery to the system. ' +
      'VSYS has a 10 µF capacitor C2 to ground and goes on to the 3.3 V regulator or buck-boost converter.',
  });
  s.port(90, 90, 'VBUS_P', 'in', 66);
  s.wire([90, 90], [480, 90]);
  // charger tap
  s.dot(130, 90).wire([130, 90], [130, 188]);
  s.ic(70, 200, 120, 100, { top: [{ name: 'IN', x: 130 }], right: [{ name: 'BAT', y: 240 }], bottom: [{ name: 'GND', x: 130 }] });
  s.text(130, 236, 'U1', { cls: 'sch-ictitle', anchor: 'middle' });
  s.text(130, 254, 'charger and', { cls: 'sch-val', anchor: 'middle' });
  s.text(130, 269, 'protection', { cls: 'sch-val', anchor: 'middle' });
  s.ground(130, 312);
  // pull-down
  s.dot(240, 90).resistor(240, 90, 240, 150).ground(240, 150).label(240, 126, 'R3', '10 kΩ', 'right');
  // VBAT node and cell
  s.wire([202, 240], [300, 240]).dot(250, 240);
  s.text(250, 232, 'VBAT', { cls: 'sch-net', anchor: 'middle' });
  s.wire([250, 240], [250, 275]);
  cell(s, 250, 275, 335);
  s.ground(250, 335);
  s.text(266, 298, 'BT1', { cls: 'sch-ref' }).text(266, 311, '1-cell Li-ion', { cls: 'sch-val' });
  // Q2, gate up to VBUS_P
  const [gx, gy] = pmosRow(s, 300, 380, 240, { gate: 'up' });
  s.wire([gx, gy], [gx, 90]).dot(gx, 90);
  s.text(292, 258, 'D', { cls: 'sch-pin', anchor: 'end' }).text(388, 258, 'S', { cls: 'sch-pin' });
  s.text(340, 290, 'Q2  P-MOSFET', { cls: 'sch-ref', anchor: 'middle' });
  // D2 Schottky from VBUS_P down to VSYS
  schottky(s, 480, 90, 480, 240);
  s.label(480, 160, 'D2', 'Schottky', 'right');
  s.wire([380, 240], [660, 240]).dot(480, 240);
  s.dot(570, 240).capacitor(570, 240, 570, 300).ground(570, 300).label(570, 282, 'C2', '10 µF', 'right');
  s.port(660, 240, 'VSYS', 'out', 52);
  s.text(660, 274, 'to the 3.3 V LDO', { cls: 'sch-val' });
  s.text(660, 290, 'or buck-boost', { cls: 'sch-val' });
  return s;
}
