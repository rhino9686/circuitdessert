// Application circuits for three TI ESD protection diodes.
//
// tpd1e0b04Usbc: TPD1E0B04 (SLVSDG9C), Figure 7-1 on page 11. Eight single-channel parts on the SuperSpeed contacts of a USB Type-C
// receptacle and two TPD4E05U06 arrays on the sideband and USB 2.0 contacts. VBUS contacts are not drawn.
// tpd1e0b04Antenna: TPD1E0B04, Figure 7-5 on page 13. One part at the antenna feed, after the filtering network.
// tpd1e05u06Hdmi: TPD1E05U06 (SLVSBO7O), Figure 7-10 on page 15. One part from each of the eight TMDS lines to ground.
// esd752Can: ESD752 (SLVSJ54A), Figure 6-1 on page 9 (captioned for the ESD2CANxx24-Q1). Pin 1 on CANH, pin 2 on CANL, pin 3 to ground.
import { Sheet } from './lib.mjs';

/** Two Zener diodes back to back from (x, y) down to (x, y + len), cathodes toward the middle. */
function biTvs(s, x, y, len = 72) {
  s.diode(x, y, x, y + len / 2, { kind: 'zener' });
  s.diode(x, y + len, x, y + len / 2, { kind: 'zener' });
}

export function tpd1e0b04Usbc({ id, part = 'TPD1E0B04' }) {
  const s = new Sheet(760, 690, {
    id,
    top: 10,
    title: `${part} on a USB Type-C receptacle`,
    desc:
      `Application circuit of the ${part}, redrawn from Figure 7-1 on page 11 of the datasheet. Eight parts, D1 to D8, each connect one SuperSpeed contact to ground: ` +
      `SSRX1P, SSRX1N, SSTX1P, SSTX1N on one side and SSRX2N, SSRX2P, SSTX2N, SSTX2P on the other. Two TPD4E05U06 four-channel arrays protect SBU2, CC1, DPT and DMT, ` +
      `and DMB, DPB, SBU1 and CC2. The VBUS contacts are not drawn.`,
  });
  const ys = [60, 170, 280, 390];
  const low = [520, 545, 570, 595];
  const left = ['SSRX1P', 'SSRX1N', 'SSTX1P', 'SSTX1N'];
  const right = ['SSRX2N', 'SSRX2P', 'SSTX2N', 'SSTX2P'];
  const leftLow = ['SBU2', 'CC1', 'DPT', 'DMT'];
  const rightLow = ['DMB', 'DPB', 'SBU1', 'CC2'];
  const ic = { x: 270, y: 30, w: 220, h: 590 };
  s.ic(ic.x, ic.y, ic.w, ic.h, {
    left: [...left.map((name, i) => ({ name, y: ys[i] })), ...leftLow.map((name, i) => ({ name, y: low[i] }))],
    right: [...right.map((name, i) => ({ name, y: ys[i] })), ...rightLow.map((name, i) => ({ name, y: low[i] }))],
  }, { title: 'USB Type-C', subtitle: 'receptacle' });
  ys.forEach((y, i) => {
    for (const side of [-1, 1]) {
      const pinX = side < 0 ? ic.x - 12 : ic.x + ic.w + 12;
      const endX = side < 0 ? 30 : 730;
      const x = side < 0 ? 170 : 590;
      s.wire([endX, y], [pinX, y]).dot(x, y);
      biTvs(s, x, y);
      s.ground(x, y + 72);
      s.label(x, y + 36, `D${side < 0 ? i + 1 : i + 5}`, '', side < 0 ? 'left' : 'right');
    }
  });
  for (const side of [-1, 1]) {
    const boxX = side < 0 ? 100 : 580;
    const pinX = side < 0 ? ic.x - 12 : ic.x + ic.w + 12;
    const endX = side < 0 ? 30 : 730;
    low.forEach((y) => {
      s.wire([pinX, y], [side < 0 ? boxX + 80 : boxX, y]);
      s.wire([side < 0 ? boxX : boxX + 80, y], [endX, y]);
    });
    s.ic(boxX, 500, 80, 115, {}, { title: side < 0 ? 'U1' : 'U2' });
    s.wire([boxX + 40, 615], [boxX + 40, 628]);
    s.ground(boxX + 40, 628);
  }
  s.text(380, 672, `D1 to D8: ${part}. U1, U2: TPD4E05U06`, { cls: 'sch-val', anchor: 'middle' });
  return s;
}

export function tpd1e0b04Antenna({ id, part = 'TPD1E0B04' }) {
  const s = new Sheet(720, 230, {
    id,
    top: 10,
    title: `${part} at a Wi-Fi antenna feed`,
    desc:
      `Application circuit of the ${part}, redrawn from Figure 7-5 on page 13 of the datasheet. A Wi-Fi transceiver feeds a power amplifier, then a filtering network, then the antenna. ` +
      `One ${part} connects the feed between the filtering network and the antenna to ground.`,
  });
  const y = 90, x = 560, bot = 172;
  [['Wi-Fi', 'transceiver', 20], ['Power', 'amplifier', 180], ['Filtering', 'network', 340]].forEach(([a, b, bx]) => {
    s.ic(bx, y - 35, 120, 70, {}, { title: a, subtitle: b });
  });
  s.wire([140, y], [180, y]).wire([300, y], [340, y]).wire([460, y], [650, y], [650, 55]);
  s.wire([635, 30], [665, 30], [650, 55], [635, 30]);
  s.text(650, 20, 'Antenna', { cls: 'sch-net', anchor: 'middle' });
  s.dot(x, y);
  biTvs(s, x, y);
  s.ground(x, bot - 10);
  s.label(x, y + 36, 'D1', part);
  return s;
}

export function tpd1e05u06Hdmi({ id, part = 'TPD1E05U06' }) {
  const s = new Sheet(720, 640, {
    id,
    top: 10,
    title: `${part} on the eight TMDS lines of an HDMI port`,
    desc:
      `Application circuit of the ${part}, redrawn from Figure 7-10 on page 15 of the datasheet. Eight parts, D1 to D8, each connect one TMDS line between the HDMI controller and the connector ` +
      `to ground, pin 1 on the line and pin 2 to ground: D0+, D0-, D1+, D1-, D2+, D2-, CLK+ and CLK-.`,
  });
  const names = ['D0+', 'D0-', 'D1+', 'D1-', 'D2+', 'D2-', 'CLK+', 'CLK-'];
  const ys = names.map((_, i) => 55 + i * 70);
  s.ic(30, 25, 150, 560, { right: names.map((name, i) => ({ name, y: ys[i] })) }, { title: 'HDMI', subtitle: 'controller' });
  s.ic(540, 25, 150, 560, { left: names.map((name, i) => ({ name, y: ys[i] })) }, { title: 'HDMI', subtitle: 'connector' });
  const x = 360;
  ys.forEach((y, i) => {
    s.wire([192, y], [528, y]).dot(x, y);
    s.diode(x, y + 38, x, y, { kind: 'zener' });
    s.ground(x, y + 38);
    s.label(x, y + 22, `D${i + 1}`, '', 'right');
  });
  s.text(360, 625, `D1 to D8: ${part}`, { cls: 'sch-val', anchor: 'middle' });
  return s;
}

export function esd752Can({ id, part = 'ESD752' }) {
  const s = new Sheet(720, 420, {
    id,
    top: 10,
    title: `${part} on a CAN bus`,
    desc:
      `Application circuit of the ${part}, redrawn from Figure 6-1 on page 9 of the datasheet. A CAN transceiver drives CANH and CANL to the bus. Two resistors in series between the lines, each half the termination ` +
      `resistance, have their midpoint taken to ground through capacitor CG. The ${part} has pin 1 on CANH, pin 2 on CANL and pin 3 to ground, with a bidirectional diode from each line to pin 3.`,
  });
  const h = 70, l = 210, mid = 140;
  s.ic(90, 40, 130, 200, { left: [{ name: 'TXD', y: 110 }, { name: 'RXD', y: 170 }], right: [{ name: 'CANH', y: h }, { name: 'CANL', y: l }] }, { title: 'CAN', subtitle: 'transceiver' });
  s.wire([30, 110], [78, 110]).wire([30, 170], [78, 170]);
  s.text(30, 100, 'from MCU', { cls: 'sch-net' });
  s.text(30, 190, 'to MCU', { cls: 'sch-net' });
  // lines to the bus; CANL hops over the drop to pin 1
  s.wire([232, h], [640, h]);
  s.hwire(l, 232, 640, [540]);
  s.text(646, h + 4, 'CANH', { cls: 'sch-net' });
  s.text(646, l + 4, 'CANL', { cls: 'sch-net' });
  // split termination and CG
  const rx = 330;
  s.resistor(rx, h, rx, mid).resistor(rx, mid, rx, l).dot(rx, h).dot(rx, mid).dot(rx, l);
  s.label(rx, (h + mid) / 2, 'R1', 'RT/2');
  s.label(rx, (mid + l) / 2, 'R2', 'RT/2');
  s.wire([rx, mid], [280, mid], [280, l - 5]);
  s.add(`<path class="sch-w" d="M280 ${l - 5} A5 5 0 0 1 280 ${l + 5}"/>`);
  s.wire([280, l + 5], [280, 270]);
  s.capacitor(280, 270, 280, 310);
  s.ground(280, 310);
  s.label(280, 290, 'CG', '', 'left');
  // the dual diode
  s.wire([540, h], [540, 270]).wire([470, l], [470, 270]).dot(540, h).dot(470, l);
  s.add('<rect class="sch-ic" x="440" y="270" width="130" height="86" rx="3"/>');
  biTvs(s, 470, 270);
  biTvs(s, 540, 270);
  s.wire([470, 342], [540, 342]).dot(505, 342);
  s.wire([505, 342], [505, 375]);
  s.ground(505, 375);
  s.text(463, 264, '2', { cls: 'sch-pin', anchor: 'end' });
  s.text(533, 264, '1', { cls: 'sch-pin', anchor: 'end' });
  s.text(498, 368, '3', { cls: 'sch-pin', anchor: 'end' });
  s.label(570, 313, 'D1', part);
  return s;
}
