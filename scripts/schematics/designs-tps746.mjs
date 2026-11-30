// TPS746 adjustable 1 A LDO with power good, redrawn from Figure 50 ("TPS746 Typical Application") of the datasheet
// (SBVS337A). The figure prints no values; the capacitor values here come from the datasheet's design procedure
// (8.3.2: 2.2 µF in and out), and the divider and pull-up are left without values, as in the figure.
import { Sheet } from './lib.mjs';

export function ldoAdjustablePg({ id, part = 'TPS746', cin = '2.2 µF', cout = '2.2 µF' }) {
  const s = new Sheet(820, 380, {
    top: 60,
    id,
    title: `${part} typical application circuit`,
    desc:
      `Typical application of the ${part} adjustable LDO with power good, redrawn from Figure 50 of the datasheet. ` +
      `VIN feeds the IN pin, with an input capacitor CIN (${cin}) to ground. The enable pin EN is driven by a separate signal VEN. ` +
      `The OUT pin is the output VOUT, with an output capacitor COUT (${cout}) to ground. R1 runs from VOUT to the FB pin and R2 from FB to ground; ` +
      `they set VOUT = 0.55 V times (1 + R1 / R2). The open-drain PG pin has a pull-up resistor RPG to VOUT and is brought out as VPG. The GND pin goes to ground. ` +
      `The figure gives no resistor values.`,
  });
  const ic = { x: 250, y: 100, w: 150, h: 200 };
  const lx = ic.x - 12, rx = ic.x + ic.w + 12;
  const yIN = 140, yEN = 270; // left pins
  const yOUT = 140, yFB = 190, yPG = 270; // right pins
  const gx = 325, GY = 350;
  s.ic(ic.x, ic.y, ic.w, ic.h, {
    left: [{ name: 'IN', y: yIN }, { name: 'EN', y: yEN }],
    right: [{ name: 'OUT', y: yOUT }, { name: 'FB', y: yFB }, { name: 'PG', y: yPG }],
    bottom: [{ name: 'GND', x: gx }],
  }, { title: part });

  // input
  const cinX = 140;
  s.port(50, yIN, 'VIN', 'in').wire([50, yIN], [lx, yIN]);
  s.dot(cinX, yIN).capacitor(cinX, yIN, cinX, 220).ground(cinX, 220).label(cinX, 180, 'CIN', cin, 'left');
  s.port(50, yEN, 'VEN', 'in').wire([50, yEN], [lx, yEN]);

  // output rail, divider, PG pull-up and COUT
  const r1X = 490, rpgX = 590, coutX = 680, portX = 760;
  s.wire([rx, yOUT], [portX, yOUT]).port(portX, yOUT, 'VOUT', 'out');
  s.dot(r1X, yOUT).resistor(r1X, yOUT, r1X, yFB).label(r1X, 165, 'R1', '', 'right');
  s.wire([rx, yFB], [r1X, yFB]).dot(r1X, yFB);
  s.resistor(r1X, yFB, r1X, 235).ground(r1X, 235).label(r1X, 212, 'R2', '', 'right');
  s.dot(rpgX, yOUT).resistor(rpgX, yOUT, rpgX, yPG).label(rpgX, 205, 'RPG', '', 'right');
  s.dot(coutX, yOUT).capacitor(coutX, yOUT, coutX, 220).ground(coutX, 220).label(coutX, 180, 'COUT', cout, 'right');
  s.wire([rx, yPG], [portX, yPG]).dot(rpgX, yPG).port(portX, yPG, 'VPG', 'out');

  // ground pin
  s.wire([gx, ic.y + ic.h + 12], [gx, GY - 30]).ground(gx, GY - 30);
  return s;
}
