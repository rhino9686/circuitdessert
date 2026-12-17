// Silergy SY26147 (also listed as SQ29047WZQ) 17 V, 12 A synchronous buck: the "Application Schematic (VOUT=1.2V)" on page 19 of the datasheet (DS_SY26147 Rev.0.9), with the values from its BOM list.
// MODE is set by RMODE_H (120 kOhm, to VCC) over RMODE_L (20 kOhm, to ground): MODE 4 of Table 1, FCCM, 800 kHz, the higher valley limit ILMT,BOT1. PG has a 10 kOhm pull-up to VCC. EN is an ON/OFF switch, as in the figure.
// The feedforward network is RFF (1 kOhm) in series with CFF (100 pF) from VOUT to FB, across RH, as the figure draws it. The figure's CIN1 is "22 uF x 2" and COUT "47 uF x 4", drawn here as one capacitor each with the count in the value.
// The figure draws GND and AGND tied together at the IC; the six PGND pins (GND in the figure) and both VIN pins are drawn as one pin each.
import { Sheet } from './lib.mjs';

/** Figure "Application Schematic (VOUT=1.2V)" of the SY26147 datasheet. */
export function sy26147Application({ id }) {
  const GY = 360; // ground row
  const s = new Sheet(980, 400, {
    id,
    title: 'SY26147 reference circuit',
    desc:
      'Application schematic of the SY26147 synchronous buck converter for a 1.2 V output, redrawn from page 19 of the datasheet with the values from its BOM list. ' +
      'VIN, 4.5 to 17 V, feeds the IN pins, with two 22 µF ceramic capacitors CIN1 and two 0.1 µF capacitors CIN2 to ground. EN goes to an ON/OFF switch. ' +
      'VCC, the internal 3.3 V regulator output, has a 1 µF capacitor CVCC to ground, a 10 kΩ pull-up RPG to the PG pin, and the MODE divider: RMODE_H, 120 kΩ, from VCC to MODE and RMODE_L, 20 kΩ, from MODE to ground, which selects forced continuous mode at 800 kHz. ' +
      'SS has a 47 nF capacitor CSS to ground. A 0.1 µF capacitor CBS connects BS to LX. LX drives a 0.33 µH inductor to the 1.2 V output, which has four 47 µF capacitors COUT. ' +
      'RH (10 kΩ) from the output and RL (10 kΩ) to ground form the feedback divider to FB, with a feedforward network of RFF (1 kΩ) in series with CFF (100 pF) across RH. GND and AGND are grounded.',
  });
  const ic = { x: 380, y: 110, w: 160, h: 190 };
  const Lx = ic.x - 12, Rx = ic.x + ic.w + 12, bot = ic.y + ic.h + 12;
  const pin = { IN: 135, PG: 170, VCC: 200, MODE: 255, SS: 275 };
  const pinLX = 135, pinFB = 215;
  s.ic(ic.x, ic.y, ic.w, ic.h, {
    left: [{ name: 'IN', y: pin.IN }, { name: 'PG', y: pin.PG }, { name: 'VCC', y: pin.VCC }, { name: 'MODE', y: pin.MODE }],
    right: [{ name: 'LX', y: pinLX }, { name: 'EN', y: 175 }, { name: 'FB', y: pinFB }, { name: 'SS', y: pin.SS }],
    top: [{ name: 'BS', x: 430 }],
    bottom: [{ name: 'PGND', x: 420 }, { name: 'AGND', x: 500 }],
  }, { title: 'SY26147' });
  s.wire([420, bot], [420, GY]).ground(420, GY);
  s.wire([500, bot], [500, GY]).ground(500, GY);

  // input: VIN port, CIN1 (2 x 22 uF) and CIN2 (2 x 0.1 uF)
  s.port(54, pin.IN, 'VIN', 'in').text(10, pin.IN + 26, '4.5–17 V', { cls: 'sch-net', anchor: 'start' });
  s.wire([54, pin.IN], [Lx, pin.IN]);
  s.dot(85, pin.IN).capacitor(85, pin.IN, 85, GY).ground(85, GY).label(85, 290, 'CIN1', '22 µF × 2');
  s.dot(140, pin.IN).capacitor(140, pin.IN, 140, GY).ground(140, GY).label(140, 230, 'CIN2', '0.1 µF × 2');

  // VCC node: CVCC, RPG to PG, RMODE_H to MODE, RMODE_L to ground
  const vx = 205;
  s.wire([Lx, pin.VCC], [vx, pin.VCC]).dot(vx, pin.VCC);
  s.capacitor(vx, pin.VCC, vx, GY).ground(vx, GY).label(vx, 330, 'CVCC', '1 µF', 'right');
  s.wire([vx, pin.VCC], [vx, pin.PG]);
  s.resistor(vx, pin.PG, Lx, pin.PG);
  s.text((vx + Lx) / 2, 191, 'RPG  10 kΩ', { cls: 'sch-val', anchor: 'middle' });
  s.dot(vx, pin.PG);
  const mx = 310;
  s.dot(mx, pin.VCC).resistor(mx, pin.VCC, mx, pin.MODE).label(mx, 222, 'RMODE_H', '120 kΩ', 'left');
  s.wire([mx, pin.MODE], [Lx, pin.MODE]).dot(mx, pin.MODE);
  s.resistor(mx, pin.MODE, mx, GY).ground(mx, GY).label(mx, 305, 'RMODE_L', '20 kΩ', 'left');

  // EN to an ON/OFF switch, SS to CSS
  s.wire([Rx, 175], [600, 175]);
  s.add(`<circle class="sch-w" cx="603" cy="175" r="2.5"/>`).wire([605, 176], [622, 166]);
  s.text(628, 168, 'ON/OFF', { cls: 'sch-net' });
  s.wire([Rx, pin.SS], [580, pin.SS]).capacitor(580, pin.SS, 580, GY).ground(580, GY).label(580, 315, 'CSS', '47 nF');

  // bootstrap: BS, CBS to the LX node
  const lxX = 600;
  s.wire([430, ic.y - 12], [430, 60]).capacitor(430, 60, lxX, 60).wire([lxX, 60], [lxX, pinLX]);
  s.label(515, 60, 'CBS', '0.1 µF', 'above');
  s.wire([Rx, pinLX], [lxX, pinLX]).dot(lxX, pinLX);
  s.inductor(lxX, pinLX, 680, pinLX).label(640, pinLX, 'L', '0.33 µH', 'above');

  // output, feedback divider with RFF + CFF, COUT
  const X = { rh: 730, ff: 790, cout: 880 };
  s.wire([680, pinLX], [920, pinLX]);
  s.port(920, pinLX, 'VOUT', 'out').text(966, pinLX + 26, '1.2 V', { cls: 'sch-net', anchor: 'end' });
  s.dot(X.rh, pinLX).resistor(X.rh, pinLX, X.rh, pinFB).label(X.rh, 165, 'RH', '10 kΩ', 'left');
  s.wire([Rx, pinFB], [X.ff, pinFB]).dot(X.rh, pinFB);
  s.resistor(X.rh, pinFB, X.rh, GY).ground(X.rh, GY).label(X.rh, 290, 'RL', '10 kΩ', 'left');
  s.dot(X.ff, pinLX).capacitor(X.ff, pinLX, X.ff, 170).label(X.ff, 155, 'CFF', '100 pF');
  s.resistor(X.ff, 170, X.ff, pinFB).label(X.ff, 198, 'RFF', '1 kΩ');
  s.dot(X.cout, pinLX).capacitor(X.cout, pinLX, X.cout, GY).ground(X.cout, GY).label(X.cout, 230, 'COUT', '47 µF × 4');
  return s;
}
