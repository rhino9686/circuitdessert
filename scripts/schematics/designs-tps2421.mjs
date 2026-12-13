// TPS2421-1 / TPS2421-2 (TI, SLUS907K, June 2019): Figure 14, "Design Example Schematic", section 9.2. A 12 V bus feeds VIN; VOUT drives the load capacitance CLOAD;
// EN is tied to ground (enabled); ISET goes to ground through 80.6 kΩ (RRSET) and CT through 0.56 µF (CCT). FLT and PG are drawn as outputs to an optional system monitor.
// The datasheet draws bars over the active-low names EN, FLT and PG; this drawing kit has no overbar, so the names are plain.
import { Sheet } from './lib.mjs';

export function tps2421Application({ id, part = 'TPS2421-2' }) {
  const GY = 292;
  const s = new Sheet(940, 330, {
    top: 0,
    id,
    title: `${part} design example`,
    desc:
      `Figure 14 of the TPS2421 datasheet redrawn: a hot-swap switch on a 12 V bus. The 12 V bus feeds the VIN pin. The VOUT pin feeds the load, with the load capacitance CLOAD to ground. ` +
      `The EN pin and the GND pin are tied to ground, so the device is always enabled. The ISET pin goes to ground through an 80.6 kilohm resistor RRSET, which sets the fault current, ` +
      `and the CT pin goes to ground through a 0.56 microfarad capacitor CCT, which sets the fault time. The FLT and PG pins are open-drain outputs, drawn as optional connections to a system monitor.`,
  });
  const ic = { x: 270, y: 70, w: 230, h: 130 };
  const pVin = 108, pEn = 160, pVout = 108, pFlt = 148, pPg = 188;
  const xGnd = 330, xIset = 385, xCt = 440;
  s.ic(ic.x, ic.y, ic.w, ic.h, {
    left: [{ name: 'VIN', y: pVin }, { name: 'EN', y: pEn }],
    right: [{ name: 'VOUT', y: pVout }, { name: 'FLT', y: pFlt }, { name: 'PG', y: pPg }],
    bottom: [{ name: 'GND', x: xGnd }, { name: 'ISET', x: xIset }, { name: 'CT', x: xCt }],
  }, { title: part, subtitle: 'U1' });
  const L = ic.x - 12, R = ic.x + ic.w + 12, B = ic.y + ic.h + 12;

  // bus in
  s.port(54, pVin, 'VIN', 'in').text(10, pVin + 26, '12 V bus', { cls: 'sch-net', anchor: 'start' });
  s.wire([54, pVin], [L, pVin]);

  // EN tied to ground
  const xE = 200;
  s.wire([L, pEn], [xE, pEn], [xE, GY]).ground(xE, GY);
  // GND, ISET, CT
  s.wire([xGnd, B], [xGnd, GY]).ground(xGnd, GY);
  s.wire([xIset, B], [xIset, 214]).resistor(xIset, 214, xIset, GY).ground(xIset, GY).label(xIset, 252, 'RRSET', '80.6 kΩ', 'left');
  s.wire([xCt, B], [xCt, 214]).capacitor(xCt, 214, xCt, GY).ground(xCt, GY).label(xCt, 252, 'CCT', '0.56 µF', 'right');

  // output and load capacitance
  const xo = 840;
  s.wire([R, pVout], [880, pVout]).dot(xo, pVout);
  s.port(880, pVout, 'VOUT', 'out');
  s.capacitor(xo, pVout, xo, GY).ground(xo, GY).label(xo, 205, 'CLOAD', '', 'left');

  // FLT and PG: optional connections to a system monitor
  s.wire([R, pFlt], [R + 70, pFlt]).port(R + 70, pFlt, 'FLT', 'out');
  s.wire([R, pPg], [R + 70, pPg]).port(R + 70, pPg, 'PG', 'out');
  s.text(R + 70, pPg + 34, 'Optional: to system monitor', { cls: 'sch-net', anchor: 'start' });
  return s;
}
