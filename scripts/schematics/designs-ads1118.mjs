// ADS1118 16-bit ADC: Figure 50 of the datasheet (SBAS457F), "Two-Channel Thermocouple Measurement System".
// Each thermocouple has RPU (1 MΩ) to 3.3 V and RPD (1 MΩ) to ground for open-lead detection, 500 Ω series resistors,
// 0.1 µF common-mode capacitors to ground and a 1 µF differential capacitor (CDIFF in the text, unlabelled in the figure).
// The internal blocks of the figure (mux, PGA, ADC, reference, oscillator, temperature sensor) are not drawn.
import { Sheet } from './lib.mjs';

function rail(s, x, y, text) {
  s.add(`<line class="sch-w" x1="${x - 12}" y1="${y}" x2="${x + 12}" y2="${y}"/>`);
  s.text(x, y - 8, text, { cls: 'sch-net', anchor: 'middle' });
}

export function thermocoupleTwoChannel({ id, part = 'ADS1118' }) {
  const s = new Sheet(940, 560, {
    top: 50,
    id,
    title: `${part} two-channel thermocouple circuit`,
    desc:
      `Two-channel thermocouple measurement system for the ${part}, redrawn from Figure 50 of the datasheet. ` +
      `The first thermocouple connects to AIN0 and AIN1, the second to AIN2 and AIN3, through identical networks. ` +
      `On each thermocouple, the positive lead has a 1 megohm pull-up RPU to 3.3 V and the negative lead a 1 megohm pull-down RPD to ground. ` +
      `Each lead then passes through a 500 ohm series resistor (RDIFFA on the positive lead, RDIFFB on the negative lead) to its input pin. ` +
      `At the pins, a 0.1 microfarad capacitor CCMA goes from the positive input to ground, CCMB from the negative input to ground, and a 1 microfarad capacitor CDIFF connects across the two inputs. ` +
      `VDD is 3.3 V with a 0.1 microfarad bypass capacitor to ground, GND goes to ground, and SCLK, CS, DOUT/DRDY and DIN go to the SPI host.`,
  });
  const ic = { x: 560, y: 90, w: 190, h: 400 };
  const lx = ic.x - 12, rx = ic.x + ic.w + 12;
  const rows = [[150, 210, 'AIN0', 'AIN1'], [380, 440, 'AIN2', 'AIN3']];
  const vddX = 655, gx = 655;
  s.ic(ic.x, ic.y, ic.w, ic.h, {
    left: rows.flatMap(([p, m, a, b]) => [{ name: a, y: p }, { name: b, y: m }]),
    right: [{ name: 'SCLK', y: 230 }, { name: 'CS', y: 270 }, { name: 'DOUT/DRDY', y: 310 }, { name: 'DIN', y: 350 }],
    top: [{ name: 'VDD', x: vddX }],
    bottom: [{ name: 'GND', x: gx }],
  }, { title: part });

  rows.forEach(([yp, ym], i) => {
    const n = i + 1;
    // thermocouple: two leads meeting at the hot junction
    s.add(`<line class="sch-w" x1="40" y1="${(yp + ym) / 2}" x2="80" y2="${yp}"/>`);
    s.add(`<line class="sch-w" x1="40" y1="${(yp + ym) / 2}" x2="80" y2="${ym}"/>`);
    s.dot(40, (yp + ym) / 2);
    s.text(36, (yp + ym) / 2 + 4, `TC${n}`, { cls: 'sch-net', anchor: 'end' });
    s.wire([80, yp], [210, yp]).wire([290, yp], [lx, yp]).wire([80, ym], [210, ym]).wire([290, ym], [lx, ym]);
    // bias resistors
    const xb = 130;
    s.dot(xb, yp).resistor(xb, yp, xb, yp - 60);
    rail(s, xb, yp - 60, '3.3 V');
    s.label(xb, yp - 26, 'RPU', '1 MΩ', 'right');
    s.dot(xb, ym).resistor(xb, ym, xb, ym + 60).ground(xb, ym + 60);
    s.label(xb, ym + 34, 'RPD', '1 MΩ', 'right');
    // series resistors (drawn over the lead wires)
    s.resistor(210, yp, 290, yp);
    s.text(250, yp - 14, 'RDIFFA 500 Ω', { cls: 'sch-val', anchor: 'middle' });
    s.resistor(210, ym, 290, ym);
    s.text(250, ym + 26, 'RDIFFB 500 Ω', { cls: 'sch-val', anchor: 'middle' });
    // common-mode and differential capacitors
    const xc = 360, xd = 440;
    s.dot(xc, yp).capacitor(xc, yp, xc, yp - 50).groundUp(xc, yp - 50).label(xc, yp - 22, 'CCMA', '0.1 µF', 'right');
    s.dot(xc, ym).capacitor(xc, ym, xc, ym + 50).ground(xc, ym + 50).label(xc, ym + 28, 'CCMB', '0.1 µF', 'right');
    s.dot(xd, yp).dot(xd, ym).capacitor(xd, yp, xd, ym).label(xd, (yp + ym) / 2, 'CDIFF', '1 µF', 'right');
  });

  // supply and bypass
  const cx = 800;
  s.wire([vddX, ic.y - 12], [vddX, 50 + 10]).wire([vddX, 60], [cx, 60]).dot(vddX, 60);
  rail(s, vddX, 60, '');
  s.text(vddX - 16, 64, '3.3 V', { cls: 'sch-net', anchor: 'end' });
  s.capacitor(cx, 60, cx, 110).ground(cx, 110).label(cx, 88, 'CBYP', '0.1 µF', 'right');
  // ground pin
  s.wire([gx, ic.y + ic.h + 12], [gx, 520]).ground(gx, 520);
  // SPI lines
  [[230, 'SCLK'], [270, 'CS'], [310, 'DOUT'], [350, 'DIN']].forEach(([y, name]) => {
    s.wire([rx, y], [880, y]).port(880, y, name, 'out');
  });
  s.text(880, 214, 'to the SPI host', { cls: 'sch-net', anchor: 'end' });
  return s;
}
