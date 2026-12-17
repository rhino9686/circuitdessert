// Schematics for the SQ52132, INA281, TPS56C215, DRV8243-Q1 and SA52280 pages.
import { Sheet } from './lib.mjs';

/**
 * Five-pin current-sense amplifier (IN+, IN-, VS, OUT, GND) with a high-side sense resistor, drawn from the SQ52132 application figure (Figure 4)
 * and the INA281 solenoid example (Figure 7-2, with the values of Table 7-3). Both datasheets draw an amplifier symbol; this draws a box.
 */
export function senseAmp5({ id, part, vs, vsNote, rsense, cbypass, gain, note1, note2 }) {
  const s = new Sheet(780, 420, {
    top: 20,
    id,
    title: `${part} reference circuit`,
    desc:
      `Application circuit of the ${part} current-sense amplifier, redrawn from its datasheet. A bus voltage feeds a ${rsense} sense resistor RSENSE in series with a load that returns to ground. ` +
      `The bus side of RSENSE goes to the IN+ pin and the load side to the IN- pin. The VS pin takes ${vs} with a ${cbypass} bypass capacitor CBYPASS to ground, and GND is grounded. ` +
      `The OUT pin is the output, which goes to an analog-to-digital converter: with no sensed current it is near ground, and it rises by ${gain} times the voltage across RSENSE.`,
  });
  const ic = { x: 330, y: 140, w: 170, h: 150 };
  const lx = ic.x - 12, rx = ic.x + ic.w + 12;
  const yINN = 180, yINP = 250, yVS = 180, yOUT = 250, xGND = 415;
  s.ic(ic.x, ic.y, ic.w, ic.h, {
    left: [{ name: 'IN−', y: yINN }, { name: 'IN+', y: yINP }],
    right: [{ name: 'VS', y: yVS }, { name: 'OUT', y: yOUT }],
    bottom: [{ name: 'GND', x: xGND }],
  }, { title: part, subtitle: 'U1' });
  s.add('<circle class="sch-w" cx="60" cy="70" r="3"/>');
  s.text(60, 40, 'Bus voltage', { cls: 'sch-net', anchor: 'middle' });
  s.wire([63, 70], [120, 70]).dot(120, 70);
  s.resistor(120, 70, 230, 70).label(175, 70, 'RSENSE', rsense, 'above');
  s.dot(230, 70).wire([230, 70], [270, 70]);
  s.add('<rect class="sch-ic" x="270" y="46" width="80" height="48" rx="3"/>');
  s.text(310, 75, 'Load', { cls: 'sch-ictitle', anchor: 'middle' });
  s.wire([350, 70], [380, 70]).ground(380, 70);
  s.wire([120, 70], [120, yINP], [lx, yINP]);
  s.wire([230, 70], [230, yINN], [lx, yINN]);
  const cx = 570;
  s.wire([rx, yVS], [650, yVS]).port(650, yVS, 'VS', 'out');
  s.text(650, yVS - 14, vsNote ?? vs, { cls: 'sch-net', anchor: 'middle' });
  s.dot(cx, yVS).capacitor(cx, yVS, cx, 214).ground(cx, 214).label(cx, 200, 'CBYPASS', cbypass, 'right');
  s.wire([rx, yOUT], [650, yOUT]).port(650, yOUT, 'OUT', 'out');
  s.text(650, yOUT - 14, 'to the ADC', { cls: 'sch-net', anchor: 'middle' });
  s.wire([xGND, ic.y + ic.h + 12], [xGND, 340]).ground(xGND, 340);
  s.text(60, 392, note1, { cls: 'sch-net', anchor: 'start' });
  if (note2) s.text(60, 408, note2, { cls: 'sch-net', anchor: 'start' });
  return s;
}

/** TPS56C215 "Figure 7-1. Application Schematic" (SLVSD05H page 21): 4.5-17 V in, 1.2 V out at 12 A, 1.2 MHz, DCM. */
export function tps56c215Application({ id }) {
  const GY = 360;
  const s = new Sheet(980, 400, {
    id,
    title: 'TPS56C215 reference circuit',
    desc:
      'Application schematic of the TPS56C215 synchronous buck converter for a 1.2 V, 12 A output, redrawn from Figure 7-1 of the datasheet. ' +
      'VIN, 4.5 to 17 V, feeds the two VIN pins, with two 0.1 µF and four 22 µF capacitors to ground. EN is an input. ' +
      'VREG5, the internal 4.7 V regulator output, has a 4.7 µF capacitor C8 to ground, a 10 kΩ pull-up R1 to PGOOD, and the MODE divider: R2, 52.3 kΩ, from VREG5 to MODE and R3, 49.9 kΩ, from MODE to ground, which selects discontinuous mode at 1.2 MHz. ' +
      'SS has a 0.047 µF capacitor C7 to ground. A 0.1 µF capacitor C9 connects BOOT to SW. SW drives a 470 nH inductor to the 1.2 V output, which has four 47 µF capacitors. ' +
      'R4 (10 kΩ) from the output and R5 (10 kΩ) to ground form the feedback divider to FB, with a 56 pF capacitor C10 across R4. The PGND and AGND pins are grounded.',
  });
  const ic = { x: 380, y: 110, w: 160, h: 190 };
  const Lx = ic.x - 12, Rx = ic.x + ic.w + 12, bot = ic.y + ic.h + 12;
  const pin = { IN: 135, PG: 170, V5: 200, MODE: 255, SS: 275 };
  const pinSW = 135, pinFB = 215;
  s.ic(ic.x, ic.y, ic.w, ic.h, {
    left: [{ name: 'VIN', y: pin.IN }, { name: 'PGOOD', y: pin.PG }, { name: 'VREG5', y: pin.V5 }, { name: 'MODE', y: pin.MODE }],
    right: [{ name: 'SW', y: pinSW }, { name: 'EN', y: 175 }, { name: 'FB', y: pinFB }, { name: 'SS', y: pin.SS }],
    top: [{ name: 'BOOT', x: 430 }],
    bottom: [{ name: 'PGND', x: 420 }, { name: 'AGND', x: 500 }],
  }, { title: 'TPS56C215', subtitle: 'U1' });
  s.wire([420, bot], [420, GY]).ground(420, GY);
  s.wire([500, bot], [500, GY]).ground(500, GY);
  s.port(54, pin.IN, 'VIN', 'in').text(10, pin.IN + 26, '4.5–17 V', { cls: 'sch-net', anchor: 'start' });
  s.wire([54, pin.IN], [Lx, pin.IN]);
  s.dot(85, pin.IN).capacitor(85, pin.IN, 85, GY).ground(85, GY).label(85, 290, 'C3–C6', '22 µF × 4');
  s.dot(140, pin.IN).capacitor(140, pin.IN, 140, GY).ground(140, GY).label(140, 230, 'C1, C2', '0.1 µF × 2');
  const vx = 205;
  s.wire([Lx, pin.V5], [vx, pin.V5]).dot(vx, pin.V5);
  s.capacitor(vx, pin.V5, vx, GY).ground(vx, GY).label(vx, 330, 'C8', '4.7 µF', 'right');
  s.wire([vx, pin.V5], [vx, pin.PG]);
  s.resistor(vx, pin.PG, Lx, pin.PG);
  s.text((vx + Lx) / 2, 191, 'R1  10 kΩ', { cls: 'sch-val', anchor: 'middle' });
  s.dot(vx, pin.PG);
  const mx = 310;
  s.dot(mx, pin.V5).resistor(mx, pin.V5, mx, pin.MODE).label(mx, 222, 'R2', '52.3 kΩ', 'left');
  s.wire([mx, pin.MODE], [Lx, pin.MODE]).dot(mx, pin.MODE);
  s.resistor(mx, pin.MODE, mx, GY).ground(mx, GY).label(mx, 305, 'R3', '49.9 kΩ', 'left');
  s.wire([Rx, 175], [572, 175]).port(572, 175, 'EN', 'out');
  s.wire([Rx, pin.SS], [580, pin.SS]).capacitor(580, pin.SS, 580, GY).ground(580, GY).label(580, 315, 'C7', '0.047 µF');
  const lxX = 600;
  s.wire([430, ic.y - 12], [430, 60]).capacitor(430, 60, lxX, 60).wire([lxX, 60], [lxX, pinSW]);
  s.label(515, 60, 'C9', '0.1 µF', 'above');
  s.wire([Rx, pinSW], [lxX, pinSW]).dot(lxX, pinSW);
  s.inductor(lxX, pinSW, 680, pinSW).label(640, pinSW, 'LOUT', '470 nH', 'above');
  const X = { rh: 730, ff: 790, cout: 880 };
  s.wire([680, pinSW], [920, pinSW]);
  s.port(920, pinSW, 'VOUT', 'out').text(966, pinSW + 26, '1.2 V, 12 A', { cls: 'sch-net', anchor: 'end' });
  s.dot(X.rh, pinSW).resistor(X.rh, pinSW, X.rh, pinFB).label(X.rh, 165, 'R4', '10 kΩ', 'left');
  s.wire([Rx, pinFB], [X.ff, pinFB]).dot(X.rh, pinFB);
  s.resistor(X.rh, pinFB, X.rh, GY).ground(X.rh, GY).label(X.rh, 290, 'R5', '10 kΩ', 'left');
  s.dot(X.ff, pinSW).capacitor(X.ff, pinSW, X.ff, pinFB).label(X.ff, 165, 'C10', '56 pF');
  s.dot(X.ff, pinFB);
  s.dot(X.cout, pinSW).capacitor(X.cout, pinSW, X.cout, GY).ground(X.cout, GY).label(X.cout, 230, 'C11–C14', '47 µF × 4');
  return s;
}

/** Shared layout of the two H-bridge drawings: left control pins with optional series resistors, config pins with resistors, VM/VIN cap bank on top, motor and sense/fault parts on the right. */
function bridge(s, { part, supplyPin, supplyPort, supplyText, caps, ctl, series, cfg, cfgStyle, sensePin, senseRef, senseVal, senseNote, faultPull, noteLine }) {
  const ic = { x: 340, y: 70, w: 190, h: 440 };
  const lx = ic.x - 12, rx = ic.x + ic.w + 12;
  const left = [...ctl, ...cfg].map(([name, y]) => ({ name, y }));
  s.ic(ic.x, ic.y, ic.w, ic.h, {
    left,
    right: [{ name: 'OUT1', y: 130 }, { name: 'OUT2', y: 250 }, { name: sensePin, y: 340 }, { name: 'nFAULT', y: 450 }],
    top: [{ name: supplyPin, x: 435 }],
    bottom: [{ name: 'GND', x: 435 }],
  }, { title: part, subtitle: 'U1' });
  for (const [k, y] of ctl) {
    const r = series?.[k];
    if (r) {
      s.wire([lx, y], [250, y]).resistor(250, y, 190, y).label(220, y + 52, r[0], r[1], 'above');
      s.wire([190, y], [140, y]).port(140, y, k, 'in');
    } else s.wire([100, y], [lx, y]).port(100, y, k, 'in', k.length > 5 ? 62 : 46);
  }
  for (const [k, y, ref, val, dir] of cfg.map(([name, y, ref, val, dir]) => [name, y, ref, val, dir])) {
    s.wire([lx, y], [250, y]).resistor(250, y, 190, y).label(220, y + 52, ref, '', 'above');
    if (cfgStyle === 'ground') s.wire([190, y], [150, y], [150, y + 4]).ground(150, y + 4);
    else s.wire([190, y], [140, y]).port(140, y, k, dir ?? 'in');
  }
  if (noteLine) s.text(10, 585, noteLine, { cls: 'sch-net', anchor: 'start' });
  // supply: top rail with the capacitor bank
  s.wire([435, ic.y - 12], [435, 40], [1000, 40]).port(1000, 40, supplyPort, 'out').text(1050, 24, supplyText, { cls: 'sch-net', anchor: 'end' });
  for (const [x, ref, val] of caps) s.dot(x, 40).capacitor(x, 40, x, 100).ground(x, 100).label(x, 70, ref, val, 'right');
  s.wire([435, ic.y + ic.h + 12], [435, 540]).ground(435, 540);
  // motor between OUT1 and OUT2
  s.wire([rx, 130], [720, 130], [720, 170]);
  s.wire([rx, 250], [720, 250], [720, 210]);
  s.add('<circle class="sch-ic" cx="720" cy="190" r="20"/>');
  s.text(720, 195, 'M', { cls: 'sch-ictitle', anchor: 'middle' });
  s.text(752, 194, 'brushed motor', { cls: 'sch-net', anchor: 'start' });
  // current-sense output resistor to ground, read by the ADC
  s.wire([rx, 340], [720, 340]).dot(660, 340).resistor(660, 340, 660, 400).label(660, 370, senseRef, senseVal, 'right');
  s.ground(660, 400);
  s.port(720, 340, 'ADC', 'out');
  s.text(720, 326, senseNote, { cls: 'sch-net', anchor: 'start' });
  // nFAULT open-drain output with its pull-up
  s.wire([rx, 450], [720, 450]).port(720, 450, 'nFAULT', 'out', 56);
  s.dot(580, 450).resistor(580, 450, 580, 410).label(580, 430, faultPull[0], faultPull[1], 'right');
  s.wire([580, 410], [580, 390]).port(580, 390, faultPull[2], 'out');
}

/** DRV8243-Q1 HW variant as a full bridge driving a brushed motor, with the external parts of Table 7-1. The datasheet's Figures 9-4 and 9-5 are block drawings with no values; the values come from Table 7-1. */
export function drv8243Hw({ id }) {
  const s = new Sheet(1060, 600, {
    id,
    title: 'DRV8243-Q1 HW variant, full-bridge connections',
    desc:
      'Connections of the DRV8243-Q1 hardware (H) variant driving one brushed DC motor as a full bridge, drawn from the typical application of the datasheet and its external components table. ' +
      'The motor supply feeds the VM pin through a 0.1 µF ceramic capacitor CVM1 and a bulk capacitor CVM2 of 10 µF or more to ground. The motor is connected between OUT1 and OUT2. ' +
      'The controller drives nSLEEP, DRVOFF, EN/IN1 and PH/IN2. IPROPI has a resistor RIPROPI of 500 to 5000 ohms to ground, read by an ADC. nFAULT has a pull-up RnFAULT of 1 to 10 kΩ to the controller supply. ' +
      'The MODE, SR, DIAG and ITRIP pins each have a resistor to ground, or are left open or shorted to ground, to choose a level. GND is grounded.',
  });
  bridge(s, {
    part: 'DRV8243H-Q1', supplyPin: 'VM', supplyPort: 'VM', supplyText: '4.5–35 V',
    caps: [[560, 'CVM1', '0.1 µF'], [700, 'CVM2', '≥ 10 µF']],
    ctl: [['nSLEEP', 100], ['DRVOFF', 150], ['EN/IN1', 200], ['PH/IN2', 250]],
    cfg: [['MODE', 320, 'RMODE'], ['SR', 370, 'RSR'], ['DIAG', 420, 'RDIAG'], ['ITRIP', 470, 'RITRIP']],
    cfgStyle: 'ground', sensePin: 'IPROPI', senseRef: 'RIPROPI', senseVal: '0.5–5 kΩ', senseNote: 'analog current output',
    faultPull: ['RnFAULT', '1–10 kΩ', 'VCC'],
    noteLine: 'MODE, SR, DIAG and ITRIP each take open, a resistor to GND, or GND, to choose the level (see the configuration tables of the datasheet).',
  });
  return s;
}

/** SA52280 / SA52280B typical application (Figure 30 and BOM list of DS_SA52280/B Rev.1.0). */
export function sa52280Application({ id, variant }) {
  const spi = variant === 'spi';
  const part = spi ? 'SA52280' : 'SA52280B';
  const s = new Sheet(1060, 600, {
    id,
    title: `${part} reference circuit`,
    desc:
      `Application circuit of the ${part} H-bridge driver (${spi ? 'SPI version' : 'hardware version'}), redrawn from Figure 30 and the BOM list of its datasheet. ` +
      'The battery feeds the VIN pin, bypassed by a 100 µF bulk capacitor C11, four 10 µF capacitors C16, C17, C19 and C22, two 100 nF capacitors C14 and C15 and two 100 pF capacitors C12 and C13, all to ground. ' +
      'The motor is connected between OUT1 and OUT2. EN and OUTOFF come from the controller; IN1 and IN2 each have a 200 Ω series resistor R4 and R6. nFAULT has a 10 kΩ pull-up R1 and ISEN a 2 kΩ resistor R2 to ground. ' +
      (spi
        ? 'CSB, SCLK, MOSI and MISO each have a 200 Ω series resistor R3, R5, R7 and R8.'
        : 'CONF, SR, ILMT and MODE each have a resistor to ground, or are left open or shorted, to choose a level, as the datasheet’s resistor ladders do.') +
      ' GND is grounded.',
  });
  bridge(s, {
    part, supplyPin: 'VIN', supplyPort: 'VBAT', supplyText: '4.45–36 V',
    caps: [[560, 'C11', '100 µF'], [680, 'C16, C17, C19, C22', '10 µF × 4'], [810, 'C14, C15', '100 nF × 2'], [920, 'C12, C13', '100 pF × 2']],
    ctl: [['EN', 100], ['OUTOFF', 150], ['IN1', 200], ['IN2', 250]],
    series: { IN1: ['R4', '200 Ω'], IN2: ['R6', '200 Ω'] },
    cfg: spi
      ? [['CSB', 320, 'R3', '', 'in'], ['SCLK', 370, 'R5', '', 'in'], ['MOSI', 420, 'R7', '', 'in'], ['MISO', 470, 'R8', '', 'out']]
      : [['CONF', 320, 'RCONF'], ['SR', 370, 'RSR'], ['ILMT', 420, 'RILMT'], ['MODE', 470, 'RMODE']],
    cfgStyle: spi ? 'port' : 'ground', sensePin: 'ISEN', senseRef: 'R2', senseVal: '2 kΩ', senseNote: 'analog current output',
    faultPull: ['R1', '10 kΩ', 'VPU'],
    noteLine: spi
      ? 'R3, R5, R7 and R8 are 200 Ω, 0603. The hardware version has resistor ladders on these four pins instead.'
      : 'Each pin takes open, 0 Ω, or 8.2, 22, 47 or 100 kΩ to GND to choose the level (BOM list). The SPI version has series resistors on these pins instead.',
  });
  return s;
}
