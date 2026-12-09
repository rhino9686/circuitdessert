// SY20019 (SY8891): the datasheet's "Application Schematic (VOUT = 1.8 V)", redrawn with its BOM values.
import { Sheet } from './lib.mjs';

export function sy20019Application({ id }) {
  const GY = 260; // every ground terminal sits on this row
  const IN = 130, EN = 190; // pin rows
  const X = { cin1: 80, cin2: 160, sw: 232, rpg: 268, rh: 560, cff: 620, cout: 706 };
  const outEnd = 770;
  const s = new Sheet(outEnd + 56, 300, {
    id,
    title: 'SY20019 reference circuit',
    desc:
      'Application circuit of the SY20019 buck converter for a 1.8 V output. VIN (2.5 to 5.5 V) feeds the IN pin through a 100 µF electrolytic and a 10 µF ceramic capacitor. ' +
      'Switch K1 connects IN to EN, and REN (1 MΩ) pulls EN to ground. The open-drain PG output is pulled up to VIN through RPG (100 kΩ). ' +
      'LX drives a 2.2 µH inductor to the output, which has a 10 µF capacitor. RH (100 kΩ) and RL (49.9 kΩ) form the feedback divider to FB, with a 22 pF capacitor across RH.',
  });
  const ic = { x: 316, y: 100, w: 110, h: 120 };
  const pgX = 371;
  s.ic(ic.x, ic.y, ic.w, ic.h, {
    left: [{ name: 'IN', y: IN }, { name: 'EN', y: EN }],
    right: [{ name: 'LX', y: IN }, { name: 'FB', y: EN }],
    top: [{ name: 'PG', x: pgX }],
    bottom: [{ name: 'GND', x: pgX }],
  }, { title: 'SY20019' });
  s.wire([pgX, ic.y + ic.h + 12], [pgX, GY]).ground(pgX, GY);

  // input rail and capacitors
  s.port(54, IN, 'VIN', 'in').text(10, IN - 16, '2.5–5.5 V', { cls: 'sch-net', anchor: 'start' });
  s.wire([54, IN], [ic.x - 12, IN]);
  s.capacitor(X.cin1, IN, X.cin1, GY, { polarized: true }).ground(X.cin1, GY).dot(X.cin1, IN).label(X.cin1, 214, 'CIN1', '100 µF');
  s.capacitor(X.cin2, IN, X.cin2, GY).ground(X.cin2, GY).dot(X.cin2, IN).label(X.cin2, 214, 'CIN2', '10 µF');

  // enable switch K1 (IN to EN) and pull-down REN
  s.dot(X.sw, IN).wire([X.sw, IN], [X.sw, 146]);
  s.add(`<circle class="sch-w" cx="${X.sw}" cy="149" r="3"/><circle class="sch-w" cx="${X.sw}" cy="173" r="3"/>`);
  s.wire([X.sw - 1, 170], [X.sw - 13, 150]);
  s.label(X.sw, 163, 'K1', '');
  s.wire([X.sw, 176], [X.sw, EN], [ic.x - 12, EN]).dot(X.sw, EN);
  s.resistor(X.sw, EN, X.sw, GY).ground(X.sw, GY).label(X.sw, 226, 'REN', '1 MΩ');

  // power-good pull-up from the input rail
  s.dot(X.rpg, IN).wire([X.rpg, IN], [X.rpg, 60]).resistor(X.rpg, 60, pgX, 60).wire([pgX, 60], [pgX, ic.y - 12]).label((X.rpg + pgX) / 2, 60, 'RPG', '100 kΩ', 'above');

  // switch node, inductor, output rail
  s.wire([ic.x + ic.w + 12, IN], [456, IN]);
  s.inductor(456, IN, 536, IN).label(496, IN, 'L1', '2.2 µH', 'above');
  s.wire([536, IN], [outEnd, IN]);
  s.port(outEnd, IN, 'VOUT', 'out').text(outEnd + 46, IN - 16, '1.8 V', { cls: 'sch-net', anchor: 'end' });

  // feedback divider with feedforward capacitor
  s.dot(X.rh, IN).resistor(X.rh, IN, X.rh, EN).label(X.rh, 160, 'RH', '100 kΩ', 'left');
  s.wire([ic.x + ic.w + 12, EN], [X.cff, EN]).dot(X.rh, EN);
  s.resistor(X.rh, EN, X.rh, GY).ground(X.rh, GY).label(X.rh, 226, 'RL', '49.9 kΩ', 'left');
  s.dot(X.cff, IN).capacitor(X.cff, IN, X.cff, EN).label(X.cff, 160, 'CFF', '22 pF');

  // output capacitor
  s.dot(X.cout, IN).capacitor(X.cout, IN, X.cout, GY).ground(X.cout, GY).label(X.cout, 198, 'COUT', '10 µF');
  return s;
}
