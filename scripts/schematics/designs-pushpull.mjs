// Push-pull transformer driver in a SOT-23-5 (SY2A58720, SN6501): the driver's D1 and D2 pins on the ends of a centre-tapped primary, the supply on the centre tap and the VCC pin,
// two rectifier diodes on a centre-tapped secondary, and the output capacitor(s). Pin positions are the SOT-23-5 package's: 1 D1, 2 VCC, 3 D2, 4 and 5 GND.
// With `ldo` set the drawing continues past VOUT into a 5-pin LDO (IN 1, GND 2, EN 3, NC 4, OUT 5), as in the SN6501 datasheet's Figure 8-3.
import { Sheet, refMarkup } from './lib.mjs';

export function pushPullDriver({ id, part, title, desc, vinLabel = 'VIN', c1, ratio = null, diode = '', outCaps = [], rl = false, ldo = null, width = 880 }) {
  const s = new Sheet(width, 330, { top: 20, id, title, desc });
  const ref = (x, y, r, anchor = 'middle') => s.text(x, y, refMarkup(r), { cls: 'sch-ref', anchor, raw: true });

  // ---- the driver
  const ic = { x: 150, y: 100, w: 150, h: 170 };
  const xR = ic.x + ic.w + 12; // end of the right-hand pin stubs
  const yD2 = 130, yVCC = 185, yD1 = 240;
  s.ic(ic.x, ic.y, ic.w, ic.h, {
    left: [{ name: 'GND', y: yD2 }, { name: 'GND', y: yD1 }],
    right: [{ name: 'D2', y: yD2 }, { name: 'VCC', y: yVCC }, { name: 'D1', y: yD1 }],
  }, { title: part, subtitle: 'U1' });
  const pn = (x, y, t, anchor) => s.text(x, y - 4, t, { cls: 'sch-val', anchor });
  pn(144, yD2, '4', 'end'); pn(144, yD1, '5', 'end');
  pn(xR - 6, yD2, '3', 'start'); pn(xR - 6, yVCC, '2', 'start'); pn(xR - 6, yD1, '1', 'start');
  s.wire([138, yD2], [110, yD2], [110, yD1], [138, yD1]).dot(110, yD1).ground(110, yD1);

  // ---- supply: VIN to the centre tap and the VCC pin, with the bulk capacitor
  const xN = 350, rail = 40, xT = 440;
  s.port(170, rail, vinLabel, 'in', vinLabel.length > 4 ? 90 : 46).wire([170, rail], [xN, rail]);
  s.wire([xN, rail], [xN, yVCC]).dot(xN, rail).dot(xN, yVCC);
  s.wire([xR, yVCC], [xN, yVCC], [xT, yVCC]).dot(xT, yVCC);
  s.wire([xN, rail], [400, rail]).dot(400, rail).capacitor(400, rail, 400, 72).ground(400, 72);
  s.label(400, 56, 'C1', c1, 'right');

  // ---- D2 and D1 to the ends of the primary (D2's wire hops over the VIN wire)
  s.hwire(yD2, xR, xT, [xN]);
  s.wire([xR, yD1], [xT, yD1]);

  // ---- transformer: two primary halves, two secondary halves, the core between them
  const xS = xT + 51;
  s.inductor(xT, yD2, xT, yVCC).inductor(xT, yVCC, xT, yD1);
  s.wire([xT + 22, yD2 - 5], [xT + 22, yD1 + 5]).wire([xT + 29, yD2 - 5], [xT + 29, yD1 + 5]);
  s.inductor(xS, yD2, xS, yVCC, { flip: true }).inductor(xS, yVCC, xS, yD1, { flip: true });
  for (const y of [yD2 + 4, yVCC + 4]) { s.dot(xT + 14, y); s.dot(xS - 14, y); }
  ref(xT + 25, yD2 - 14, 'T1');
  if (ratio) s.text(xT + 25, yD1 + 22, ratio, { cls: 'sch-val', anchor: 'middle' });

  // ---- rectifiers and the output bus
  const xA = 520, xK = 600, xBus = 640, yG = 270;
  s.wire([xS, yD2], [xA, yD2]).diode(xA, yD2, xK, yD2).wire([xK, yD2], [xBus, yD2]);
  s.wire([xS, yD1], [xA, yD1]).diode(xA, yD1, xK, yD1).wire([xK, yD1], [xBus, yD1], [xBus, yD2]);
  s.dot(xBus, yD2);
  ref(560, yD2 - 18, 'CR1');
  ref(560, yD1 + 28, 'CR2');
  if (diode) { s.text(560, yD2 - 30, diode, { cls: 'sch-val', anchor: 'middle' }); }

  // ---- secondary centre tap to the isolated ground (hops over the cathode bus)
  const xG = 680;
  s.hwire(yVCC, xS, xG, [xBus]);
  s.wire([xG, yVCC], [xG, yG]);
  s.dot(xS, yVCC);

  // ---- output capacitors, then the load or the LDO
  let x = 720;
  const busEnd = ldo ? 858 : rl ? 810 : 780;
  s.wire([xBus, yD2], [busEnd, yD2]);
  s.wire([xG, yG], [ldo ? 1030 : rl ? 810 : 780, yG]);
  outCaps.forEach((c, i) => {
    const cx = x + i * 60;
    s.dot(cx, yD2).capacitor(cx, yD2, cx, yG).dot(cx, yG);
    s.label(cx, 205, c.ref, c.val, 'right');
  });
  s.text(xBus + 12, yD2 - 8, 'VOUT', { cls: 'sch-net', anchor: 'start' });
  s.ground(xG, yG);
  s.text(xG - 20, yG + 40, 'isolated ground', { cls: 'sch-val', anchor: 'start' });
  if (rl) {
    s.dot(810, yD2).resistor(810, yD2, 810, yG);
    ref(826, 205, 'RL', 'start');
  }

  if (ldo) {
    const L = { x: 870, y: 100, w: 110, h: 110 };
    s.ic(L.x, L.y, L.w, L.h, { left: [{ name: 'IN', y: yD2 }, { name: 'EN', y: 170 }], right: [{ name: 'OUT', y: yD2 }, { name: 'NC', y: 170 }], bottom: [{ name: 'GND', x: L.x + 55 }] }, { title: ldo.name, subtitle: 'U2' });
    pn(L.x - 6, yD2, '1', 'end'); pn(L.x - 6, 170, '3', 'end'); pn(L.x + L.w + 6, yD2, '5', 'start'); pn(L.x + L.w + 6, 170, '4', 'start'); s.text(L.x + 63, L.y + L.h + 24, '2', { cls: 'sch-val', anchor: 'start' });
    s.wire([L.x - 12, 170], [840, 170], [840, yD2]).dot(840, yD2);
    s.wire([L.x + 55, L.y + L.h + 12], [L.x + 55, yG]).dot(L.x + 55, yG);
    const xO = 1030;
    s.wire([L.x + L.w + 12, yD2], [1090, yD2]).dot(xO, yD2).capacitor(xO, yD2, xO, yG).dot(xO, yG);
    s.label(xO, 205, 'C4', ldo.cout, 'right');
    s.text(1096, yD2 + 4, ldo.outLabel, { cls: 'sch-net', anchor: 'start' });
  }
  return s;
}
