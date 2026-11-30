// Drawings for the third batch of TI parts. Each function redraws one figure; the figure is named in its comment and `desc`.
import { Sheet } from './lib.mjs';

function terminal(s, x, y, text, side = 'right') {
  const cx = side === 'right' ? x + 4 : x - 4;
  s.add(`<circle class="sch-w" cx="${cx}" cy="${y}" r="3.5"/>`);
  if (side === 'right') s.text(x + 14, y + 4, text, { cls: 'sch-net', anchor: 'start' });
  else s.text(x - 14, y + 4, text, { cls: 'sch-net', anchor: 'end' });
}

// DRV8870, Figure 7 ("Typical Connections", SLVSCY8B): a 3.3 V controller drives IN1 and IN2, VREF is tied to 3.3 V, a 0.2 Ω sense resistor
// goes from ISEN to ground, the motor sits between OUT1 and OUT2, and VM (6.5–45 V) has 0.1 µF and 47 µF to ground. GND and PPAD go to ground.
export function brushedDcTypical({ id, part = 'DRV8870', ipropi = false, vm = '6.5–45 V', fig = 'Figure 7' }) {
  const s = new Sheet(860, 400, {
    top: 40,
    id,
    title: `${part} typical connections`,
    desc: ipropi
      ? `Typical connections of the ${part} brushed DC motor driver, redrawn from ${fig} of the datasheet. A controller powered from 3.3 V drives the IN1 and IN2 inputs and reads the IPROPI pin, ` +
        `which has a resistor RIPROPI to ground. VREF is tied to 3.3 V. The GND pin and the thermal pad PPAD go to ground. ` +
        `The motor is connected between OUT1 and OUT2. VM is fed from a ${vm} supply with a 0.1 microfarad and a 47 microfarad capacitor to ground.`
      : `Typical connections of the ${part} brushed DC motor driver, redrawn from ${fig} of the datasheet. A controller powered from 3.3 V drives the IN1 and IN2 inputs. ` +
      `VREF is tied to 3.3 V. The GND pin and the thermal pad PPAD go to ground. A 0.2 ohm sense resistor goes from ISEN to ground. ` +
      `The motor is connected between OUT1 and OUT2. VM is fed from a 6.5 to 45 V supply with a 0.1 microfarad and a 47 microfarad capacitor to ground.`,
  });
  const ic = { x: 320, y: 70, w: 200, h: 230 };
  const lx = ic.x - 12, rx = ic.x + ic.w + 12;
  s.ic(ic.x, ic.y, ic.w, ic.h, {
    left: [{ name: ipropi ? 'IPROPI' : 'GND', y: 100 }, { name: 'IN2', y: 150 }, { name: 'IN1', y: 200 }, { name: 'VREF', y: 250 }],
    right: [{ name: 'OUT2', y: 100 }, { name: ipropi ? 'GND' : 'ISEN', y: 150 }, { name: 'OUT1', y: 200 }, { name: 'VM', y: 250 }],
    bottom: [{ name: 'PPAD', x: 420 }],
  }, { title: part });
  // controller block
  s.add(`<rect class="sch-ic" x="60" y="125" width="120" height="100" rx="4"/>`);
  s.text(120, 180, 'Controller', { cls: 'sch-ictitle', anchor: 'middle' });
  s.text(120, 112, '3.3 V', { cls: 'sch-net', anchor: 'middle' });
  s.wire([120, 118], [120, 125]);
  s.wire([180, 150], [lx, 150]).wire([180, 200], [lx, 200]);
  if (ipropi) {
    s.wire([lx, 100], [165, 100], [165, 125]).dot(250, 100);
    s.resistor(250, 100, 250, 60).groundUp(250, 60).label(250, 80, 'RIPROPI', '', 'right');
  } else s.wire([lx, 100], [270, 100]).ground(270, 100);
  s.wire([lx, 250], [250, 250], [250, 270]);
  s.text(250, 288, '3.3 V', { cls: 'sch-net', anchor: 'middle' });
  s.wire([420, ic.y + ic.h + 12], [420, 340]).ground(420, 340);
  // sense resistor
  if (ipropi) s.wire([rx, 150], [600, 150]).ground(600, 150);
  else s.wire([rx, 150], [580, 150]).resistor(580, 150, 650, 150).label(615, 150, 'RSENSE', '0.2 Ω', 'above').ground(650, 150);
  // motor between OUT1 and OUT2
  s.wire([rx, 100], [720, 100], [720, 130]);
  s.add(`<circle class="sch-w" cx="720" cy="150" r="20"/>`);
  s.text(720, 154, 'M', { cls: 'sch-ref', anchor: 'middle' });
  s.wire([720, 170], [720, 200], [rx, 200]);
  // VM supply and capacitors
  s.wire([rx, 250], [800, 250]).port(800, 250, 'VM', 'out');
  s.text(800, 275, vm, { cls: 'sch-net', anchor: 'start' });
  s.dot(600, 250).capacitor(600, 250, 600, 320).ground(600, 320).label(600, 290, '', '0.1 µF', 'left');
  s.dot(680, 250).capacitor(680, 250, 680, 320).ground(680, 320).label(680, 290, '', '47 µF', 'right');
  return s;
}

// ADS795x, Figure 63 ("Application Diagram for an Unbuffered MXO", SLAS605C): each source through RSOURCE with 150 pF to ground into a channel pin,
// MXO wired straight to AINP, a REF5025 driving REF (REFP) with 10 µF, and the GPIO and SPI lines to the host. Three channels drawn, as in the figure.
export function adcUnbufferedMux({ id, part = 'ADS7953' }) {
  const s = new Sheet(900, 500, {
    top: 50,
    id,
    title: `${part} unbuffered multiplexer application`,
    desc:
      `Application diagram for an unbuffered multiplexer output, redrawn from Figure 63 of the ADS795x datasheet. Each source drives a channel input (CH0, CH1 and so on up to CHn) ` +
      `through a series resistor RSOURCE, with a 150 picofarad capacitor from the channel pin to ground. The multiplexer output MXO is wired directly to the ADC input AINP. ` +
      `A REF5025 drives the REFP pin, with a 10 microfarad capacitor to ground. GPIO0 to GPIO3, SDO, SDI, SCLK and CS go to the host. Supplies and grounds are not drawn in the figure.`,
  });
  const ic = { x: 380, y: 85, w: 220, h: 335 };
  const lx = ic.x - 12, rx = ic.x + ic.w + 12;
  s.ic(ic.x, ic.y, ic.w, ic.h, {
    left: [{ name: 'CH0', y: 110 }, { name: 'CH1', y: 200 }, { name: 'CHn', y: 290 }, { name: 'REFP', y: 380 }],
    right: [{ name: 'GPIO0', y: 100 }, { name: 'GPIO1', y: 130 }, { name: 'GPIO2', y: 160 }, { name: 'GPIO3', y: 190 },
      { name: 'SDO', y: 260 }, { name: 'SDI', y: 290 }, { name: 'SCLK', y: 320 }, { name: 'CS', y: 350 }],
    top: [{ name: 'MXO', x: 440 }, { name: 'AINP', x: 520 }],
  }, { title: part });
  s.wire([440, ic.y - 12], [440, 55], [520, 55], [520, ic.y - 12]);
  [110, 200, 290].forEach((y, i) => {
    terminal(s, 110, y, ['source 0', 'source 1', 'source n'][i], 'left');
    s.wire([110, y], [170, y]).resistor(170, y, 240, y).label(205, y, 'RSOURCE', '', 'above');
    s.wire([240, y], [lx, y]).dot(300, y).capacitor(300, y, 300, y + 45).ground(300, y + 45).label(300, y + 24, '', '150 pF', 'right');
  });
  s.add(`<rect class="sch-ic" x="110" y="360" width="100" height="40" rx="4"/>`);
  s.text(160, 384, 'REF5025', { cls: 'sch-ictitle', anchor: 'middle' });
  s.wire([210, 380], [lx, 380]).dot(290, 380).capacitor(290, 380, 290, 440).ground(290, 440).label(290, 412, '', '10 µF', 'right');
  [100, 130, 160, 190, 260, 290, 320, 350].forEach((y) => s.wire([rx, y], [700, y]));
  s.text(712, 230, 'to the host', { cls: 'sch-net', anchor: 'start' });
  return s;
}

// REF50xx, Figure 8-6 ("Basic Connections", SBOS410O): supply to VIN with CBYPASS (1–10 µF), CL from VOUT to ground, GND to ground; DNC, NC, TEMP and TRIM/NR open.
export function seriesRefBasic({ id, part = 'REF5025' }) {
  const s = new Sheet(720, 290, {
    top: 30,
    id,
    title: `${part} basic connections`,
    desc:
      `Basic connections of the ${part} series voltage reference, redrawn from Figure 8-6 of the REF50xx datasheet. The supply feeds VIN with a bypass capacitor CBYPASS of 1 to 10 microfarads to ground. ` +
      `GND goes to ground. VOUT is the reference output with a capacitor CL to ground: 1 to 50 microfarads for the REF50xxI and REF50xxAI, 1 to 100 microfarads for the REF50xxEI. ` +
      `The DNC, NC, TEMP and TRIM/NR pins are left open in the figure.`,
  });
  const ic = { x: 260, y: 60, w: 200, h: 190 };
  const lx = ic.x - 12, rx = ic.x + ic.w + 12;
  s.ic(ic.x, ic.y, ic.w, ic.h, {
    left: [{ name: 'DNC', y: 90 }, { name: 'VIN', y: 130 }, { name: 'TEMP', y: 180 }, { name: 'GND', y: 220 }],
    right: [{ name: 'DNC', y: 90 }, { name: 'NC', y: 130 }, { name: 'VOUT', y: 180 }, { name: 'TRIM/NR', y: 220 }],
  }, { title: part });
  terminal(s, 120, 130, '+VSUPPLY', 'left');
  s.wire([120, 130], [lx, 130]).dot(185, 130).capacitor(185, 130, 185, 200).ground(185, 200).label(185, 168, 'CBYPASS', '1–10 µF', 'right');
  s.wire([lx, 220], [210, 220]).ground(210, 220);
  s.wire([rx, 180], [640, 180]);
  terminal(s, 640, 180, 'VOUT');
  s.dot(560, 180).capacitor(560, 180, 560, 245).ground(560, 245).label(560, 212, 'CL', '1–50 µF', 'right');
  return s;
}

// LM4040, Figure 8-2 ("Shunt Regulator", SLOS456Q): VS through RS to the cathode, the load IL from the cathode node to ground, the anode to ground.
export function shuntRegulator({ id, part = 'LM4040', fig = 'Figure 8-2', cout = null }) {
  const s = new Sheet(cout ? 700 : 620, 300, {
    top: 30,
    id,
    title: `${part} shunt regulator`,
    desc:
      `Shunt regulator connection of the ${part}, redrawn from ${fig} of the datasheet. The supply VS feeds a series resistor RS, which carries the reference current IZ plus the load current IL. ` +
      `The far end of RS is the output VZ: it goes to the CATHODE pin and to the load${cout ? ', with an output capacitor COUT to ground' : ''}. The ANODE pin goes to ground. RS = (VS − VZ) ÷ (IL + IZ).`,
  });
  terminal(s, 60, 60, 'VS', 'left');
  s.wire([60, 60], [200, 60]).resistor(200, 60, 200, 140).label(200, 100, 'RS', '', 'right');
  const xT = cout ? 580 : 460;
  s.dot(200, 140).wire([200, 140], [xT, 140]);
  terminal(s, xT, 140, 'VZ');
  if (cout) s.dot(500, 140).capacitor(500, 140, 500, 220).ground(500, 220).label(500, 180, 'COUT', cout === true ? '' : cout, 'right');
  s.text(330, 130, 'IZ + IL →', { cls: 'sch-val', anchor: 'middle' });
  const ic = { x: 150, y: 170, w: 100, h: 60 };
  s.ic(ic.x, ic.y, ic.w, ic.h, { top: [{ name: 'CATHODE', x: 200 }], bottom: [{ name: 'ANODE', x: 200 }] }, { title: part });
  s.wire([200, 140], [200, ic.y - 12]);
  s.wire([200, ic.y + ic.h + 12], [200, 270]).ground(200, 270);
  s.dot(380, 140).wire([380, 140], [380, 180]);
  s.add(`<rect class="sch-ic" x="350" y="180" width="60" height="50" rx="3"/>`);
  s.text(380, 210, 'Load', { cls: 'sch-ref', anchor: 'middle' });
  s.wire([380, 230], [380, 270]).ground(380, 270);
  s.text(392, 168, 'IL', { cls: 'sch-val', anchor: 'start' });
  return s;
}

// DRV8231A, Figure 8-1 ("Typical Connections", SLVSFZ8A): a 3.3 V controller drives IN1 and IN2 and reads IPROPI, RIPROPI goes from IPROPI to ground,
// VREF is tied to 3.3 V, the motor sits between OUT1 and OUT2, VM (4.5-33 V) has 0.1 µF and 47 µF to ground. GND and PPAD go to ground.
export function brushedDcMirror({ id, part = 'DRV8231A' }) {
  const s = new Sheet(880, 410, {
    top: 40,
    id,
    title: `${part} typical connections`,
    desc:
      `Typical connections of the ${part} brushed DC motor driver with current sense, redrawn from Figure 8-1 of the datasheet. A controller powered from 3.3 V drives the IN1 and IN2 inputs and reads the IPROPI pin. ` +
      `A sense resistor RIPROPI goes from IPROPI to ground. VREF is tied to 3.3 V. The GND pin and the thermal pad PPAD go to ground. ` +
      `The motor is connected between OUT1 and OUT2. VM is fed from a 4.5 to 33 V supply with a 0.1 microfarad and a 47 microfarad capacitor to ground. The figure gives no value for RIPROPI; its design example uses 1.5 kilohms.`,
  });
  const ic = { x: 340, y: 70, w: 200, h: 240 };
  const lx = ic.x - 12, rx = ic.x + ic.w + 12;
  s.ic(ic.x, ic.y, ic.w, ic.h, {
    left: [{ name: 'IPROPI', y: 90 }, { name: 'IN2', y: 175 }, { name: 'IN1', y: 225 }, { name: 'VREF', y: 275 }],
    right: [{ name: 'OUT2', y: 100 }, { name: 'GND', y: 150 }, { name: 'OUT1', y: 200 }, { name: 'VM', y: 260 }],
    bottom: [{ name: 'PPAD', x: 440 }],
  }, { title: part });
  s.add(`<rect class="sch-ic" x="50" y="75" width="120" height="180" rx="4"/>`);
  s.text(110, 170, 'Controller', { cls: 'sch-ictitle', anchor: 'middle' });
  s.text(110, 62, '3.3 V', { cls: 'sch-net', anchor: 'middle' });
  s.wire([110, 68], [110, 75]);
  s.wire([170, 175], [lx, 175]).wire([170, 225], [lx, 225]);
  // IPROPI back to the controller, with RIPROPI to ground
  s.wire([lx, 90], [170, 90]);
  s.dot(250, 90).resistor(250, 90, 250, 140).label(250, 115, 'RIPROPI', '', 'right').ground(250, 140);
  s.wire([lx, 275], [270, 275], [270, 295]);
  s.text(270, 313, '3.3 V', { cls: 'sch-net', anchor: 'middle' });
  s.wire([440, ic.y + ic.h + 12], [440, 360]).ground(440, 360);
  s.wire([rx, 150], [600, 150]).ground(600, 150);
  s.wire([rx, 100], [740, 100], [740, 130]);
  s.add(`<circle class="sch-w" cx="740" cy="150" r="20"/>`);
  s.text(740, 154, 'M', { cls: 'sch-ref', anchor: 'middle' });
  s.wire([740, 170], [740, 200], [rx, 200]);
  s.wire([rx, 260], [820, 260]).port(820, 260, 'VM', 'out');
  s.text(820, 285, '4.5–33 V', { cls: 'sch-net', anchor: 'start' });
  s.dot(620, 260).capacitor(620, 260, 620, 330).ground(620, 330).label(620, 300, '', '0.1 µF', 'left');
  s.dot(700, 260).capacitor(700, 260, 700, 330).ground(700, 330).label(700, 300, '', '47 µF', 'right');
  return s;
}

// TPS22914/15, Figure 9-1 ("Typical Application Schematic", SLVSCO0F): VIN with CIN to ground on the VIN pin, VOUT with CL to ground, ON driven by a control signal, GND grounded.
export function loadSwitchBasic({ id, part = 'TPS22915C' }) {
  const s = new Sheet(780, 380, {
    top: 40,
    id,
    title: `${part} typical application circuit`,
    desc:
      `Typical application of the ${part} load switch, redrawn from Figure 9-1 of the datasheet. The supply VIN feeds the VIN pin with an input capacitor CIN to ground. ` +
      `The ON pin is driven by a control signal (a GPIO). The VOUT pin is the switched output with an output capacitor CL to ground. The GND pin goes to ground. ` +
      `The figure gives no values; the datasheet recommends a 1 microfarad CIN and a CL of at most one tenth of CIN.`,
  });
  const ic = { x: 300, y: 90, w: 170, h: 170 };
  const lx = ic.x - 12, rx = ic.x + ic.w + 12;
  s.ic(ic.x, ic.y, ic.w, ic.h, { left: [{ name: 'VIN', y: 130 }, { name: 'ON', y: 220 }], right: [{ name: 'VOUT', y: 130 }], bottom: [{ name: 'GND', x: 385 }] }, { title: part });
  s.port(60, 130, 'VIN', 'in').wire([60, 130], [lx, 130]);
  s.dot(170, 130).capacitor(170, 130, 170, 190).ground(170, 190).label(170, 160, 'CIN', '', 'left');
  s.port(60, 220, 'ON', 'in').wire([60, 220], [lx, 220]);
  s.wire([rx, 130], [680, 130]).port(680, 130, 'VOUT', 'out');
  s.dot(590, 130).capacitor(590, 130, 590, 230).ground(590, 230).label(590, 180, 'CL', '', 'right');
  s.wire([385, ic.y + ic.h + 12], [385, 320]).ground(385, 320);
  return s;
}
