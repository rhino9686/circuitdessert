// Application circuits for Silergy single-line TVS diodes in DFN0.6x0.3-2.
//
// usbcSuperSpeed: SY205280DXD (Rev.1.0), Figure 4 on page 6. One part from each of the eight SuperSpeed contacts of a USB Type-C
// receptacle to ground. The figure draws all 24 contacts; only the eight that carry a TVS are drawn here, in the same positions
// (A2, A3 and A10, A11 down the left side; B11, B10 and B3, B2 down the right side).
//
// singleLine: SYT22U05DXD (Rev.1.0), Figure 2 on page 5. Pin 1 on the line to be protected, pin 2 to ground, cathode on the line.
//
// usbcAllData: SY205213DXD (Rev.0.9), Figure 4 on page 5. Twelve parts: the eight SuperSpeed contacts and the four D+/D- contacts,
// each to ground. The contact numbers are added (the figure names the contacts but does not number them). The figure labels
// B7 and B6 "D-1" and "D+1"; they are drawn as Dn2 and Dp2, the names those contacts have in the USB Type-C pinout.
import { Sheet } from './lib.mjs';

/** Two Zener diodes back to back from (x, y) down to (x, y + 72), cathodes toward the middle. */
function biTvs(s, x, y) {
  s.diode(x, y, x, y + 36, { kind: 'zener' });
  s.diode(x, y + 72, x, y + 36, { kind: 'zener' });
}

export function usbcSuperSpeed({ id, part = 'SY205280DXD' }) {
  const s = new Sheet(720, 540, {
    id,
    top: 10,
    title: `${part} on the SuperSpeed lines of a USB Type-C receptacle`,
    desc:
      `Application circuit of the ${part} TVS, redrawn from Figure 4 on page 6 of the datasheet. Eight parts, D1 to D8, protect the eight SuperSpeed contacts ` +
      `of a USB Type-C receptacle. Each part connects one line to ground: A2 SSTXp1, A3 SSTXn1, A10 SSRXn2, A11 SSRXp2 on the A side and ` +
      `B11 SSRXp1, B10 SSRXn1, B3 SSTXn2, B2 SSTXp2 on the B side. The other receptacle contacts are not drawn.`,
  });
  const ys = [60, 170, 330, 440];
  const left = ['A2 SSTXp1', 'A3 SSTXn1', 'A10 SSRXn2', 'A11 SSRXp2'];
  const right = ['B11 SSRXp1', 'B10 SSRXn1', 'B3 SSTXn2', 'B2 SSTXp2'];
  const ic = { x: 240, y: 30, w: 240, h: 480 };
  s.ic(ic.x, ic.y, ic.w, ic.h, {
    left: left.map((name, i) => ({ name, y: ys[i] })),
    right: right.map((name, i) => ({ name, y: ys[i] })),
  }, { title: 'USB Type-C', subtitle: 'receptacle' });
  ys.forEach((y, i) => {
    for (const side of [-1, 1]) {
      const pinX = side < 0 ? ic.x - 12 : ic.x + ic.w + 12;
      const endX = side < 0 ? 40 : 680;
      const x = side < 0 ? 140 : 580;
      s.wire([endX, y], [pinX, y]).dot(x, y);
      biTvs(s, x, y);
      s.ground(x, y + 72);
      s.label(x, y + 36, `D${side < 0 ? i + 1 : i + 5}`, '', side < 0 ? 'left' : 'right');
    }
  });
  s.text(360, 530, `D1 to D8: ${part}`, { cls: 'sch-val', anchor: 'middle' });
  return s;
}

export function usbcAllData({ id, part = 'SY205213DXD' }) {
  const s = new Sheet(720, 760, {
    id,
    top: 10,
    title: `${part} on the data lines of a USB Type-C receptacle`,
    desc:
      `Application circuit of the ${part} TVS, redrawn from Figure 4 on page 5 of the datasheet. Twelve parts, D1 to D12, each connect one contact of a USB Type-C ` +
      `receptacle to ground: A2 SSTXp1, A3 SSTXn1, A6 Dp1, A7 Dn1, A10 SSRXn2, A11 SSRXp2 on the A side and ` +
      `B11 SSRXp1, B10 SSRXn1, B7 Dn2, B6 Dp2, B3 SSTXn2, B2 SSTXp2 on the B side. The other receptacle contacts are not drawn.`,
  });
  const ys = [60, 170, 280, 390, 500, 610];
  const left = ['A2 SSTXp1', 'A3 SSTXn1', 'A6 Dp1', 'A7 Dn1', 'A10 SSRXn2', 'A11 SSRXp2'];
  const right = ['B11 SSRXp1', 'B10 SSRXn1', 'B7 Dn2', 'B6 Dp2', 'B3 SSTXn2', 'B2 SSTXp2'];
  const ic = { x: 240, y: 30, w: 240, h: 660 };
  s.ic(ic.x, ic.y, ic.w, ic.h, {
    left: left.map((name, i) => ({ name, y: ys[i] })),
    right: right.map((name, i) => ({ name, y: ys[i] })),
  }, { title: 'USB Type-C', subtitle: 'receptacle' });
  ys.forEach((y, i) => {
    for (const side of [-1, 1]) {
      const pinX = side < 0 ? ic.x - 12 : ic.x + ic.w + 12;
      const endX = side < 0 ? 40 : 680;
      const x = side < 0 ? 140 : 580;
      s.wire([endX, y], [pinX, y]).dot(x, y);
      biTvs(s, x, y);
      s.ground(x, y + 72);
      s.label(x, y + 36, `D${side < 0 ? i + 1 : i + 7}`, '', side < 0 ? 'left' : 'right');
    }
  });
  s.text(360, 725, `D1 to D12: ${part}`, { cls: 'sch-val', anchor: 'middle' });
  return s;
}

export function singleLine({ id, part = 'SYT22U05DXD' }) {
  const s = new Sheet(520, 230, {
    id,
    top: 20,
    title: `${part} on one data line`,
    desc:
      `Application circuit of the ${part} TVS, redrawn from Figure 2 on page 5 of the datasheet. The line to be protected runs from the connector to the protected IC. ` +
      `Pin 1 of the TVS, the cathode, taps the line and pin 2 goes to ground. The connector and IC labels are added.`,
  });
  const y = 70, x = 260, bot = 170;
  s.wire([130, y], [390, y]);
  s.text(122, y + 4, 'Connector', { cls: 'sch-net', anchor: 'end' });
  s.text(398, y + 4, 'Protected IC', { cls: 'sch-net', anchor: 'start' });
  s.text(x, y - 16, 'Line to be protected', { cls: 'sch-net', anchor: 'middle' });
  s.dot(x, y);
  s.diode(x, bot, x, y, { kind: 'zener' }); // anode at pin 2 (ground), cathode at pin 1 (the line)
  s.ground(x, bot);
  s.label(x, 120, 'D1', part);
  s.text(x - 8, y + 18, '1', { cls: 'sch-pin', anchor: 'end' });
  s.text(x - 8, bot - 8, '2', { cls: 'sch-pin', anchor: 'end' });
  return s;
}
