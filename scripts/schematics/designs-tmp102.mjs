// Our own wiring drawing for the TI TMP102 page: the temperature sensor on an ESP32-S3 dev board's I2C bus, 3.3 V on both sides, so no level translator.
// Not a datasheet circuit. The sensor's pins are the DRL package's: SCL 1, GND 2, ALERT 3, ADD0 4, V+ 5, SDA 6. ADD0 is tied to ground, which selects 0x48.
import { Sheet } from './lib.mjs';

export function esp32s3I2cWiringTmp102({ id, pullup = '10 kΩ', cap = '0.01 µF' }) {
  const s = new Sheet(680, 470, {
    top: 20,
    id,
    title: 'TMP102 wired to an ESP32-S3 over I2C',
    desc:
      `Wiring for reading a TMP102 temperature sensor from an ESP32-S3 dev board. The board's 3V3 pin feeds the sensor's V+ pin, with a ${cap} capacitor C1 from V+ to ground. ` +
      `ESP32-S3 GPIO9 (SCL) goes to the SCL pin, GPIO8 (SDA) to the SDA pin and GPIO4 to the ALERT pin, each with a ${pullup} pull-up to 3.3 V, RPU1 to RPU3. ` +
      'The ADD0 pin is tied to ground, which selects the address 0x48. The grounds of the board and the sensor are joined.',
  });
  const rail = 70; // 3.3 V rail
  const ySCL = 160, ySDA = 190, yALERT = 220;

  // ---- ESP32-S3 dev board (right-hand pins only)
  const mcu = { x: 10, y: 100, w: 120, h: 340 };
  s.ic(mcu.x, mcu.y, mcu.w, mcu.h, {
    right: [{ name: 'GPIO9 (SCL)', y: ySCL }, { name: 'GPIO8 (SDA)', y: ySDA }, { name: 'GPIO4', y: yALERT }, { name: 'GND', y: 350 }],
    top: [{ name: '3V3', x: 70 }],
  }, { title: 'ESP32-S3', subtitle: 'dev board, 3.3 V' });
  s.text(10, rail - 8, '3.3 V', { cls: 'sch-net', anchor: 'start' });
  s.wire([70, mcu.y - 12], [70, rail]);

  // ---- the sensor
  const ic = { x: 440, y: 100, w: 150, h: 270 };
  s.ic(ic.x, ic.y, ic.w, ic.h, {
    left: [{ name: 'SCL', y: ySCL }, { name: 'SDA', y: ySDA }, { name: 'ALERT', y: yALERT }, { name: 'ADD0', y: 310 }],
    top: [{ name: 'V+', x: 515 }],
    bottom: [{ name: 'GND', x: 515 }],
  }, { title: 'TMP102', subtitle: 'U1' });

  // ---- 3.3 V rail to the pull-ups and to V+
  const xScl = 200, xSda = 285, xAl = 370;
  s.wire([70, rail], [570, rail]);
  s.dot(515, rail).wire([515, rail], [515, ic.y - 12]);
  s.capacitor(570, rail, 570, 150).ground(570, 150).label(580, 112, 'C1', cap, 'right');

  // ---- SCL, SDA and ALERT, each with a pull-up to 3.3 V (wires hop over the pull-ups that cross them)
  s.hwire(ySCL, 142, 428, [xSda, xAl]);
  s.dot(xScl, ySCL).resistor(xScl, ySCL, xScl, rail).dot(xScl, rail).label(xScl, 112, 'RPU1', pullup, 'right');
  s.hwire(ySDA, 142, 428, [xAl]);
  s.dot(xSda, ySDA).resistor(xSda, ySDA, xSda, rail).dot(xSda, rail).label(xSda, 112, 'RPU2', pullup, 'right');
  s.wire([142, yALERT], [428, yALERT]);
  s.dot(xAl, yALERT).resistor(xAl, yALERT, xAl, rail).dot(xAl, rail).label(xAl, 112, 'RPU3', pullup, 'right');

  // ---- ADD0 strapped low
  s.wire([428, 310], [390, 310]).ground(390, 310);
  s.text(382, 342, 'address 0x48', { cls: 'sch-val', anchor: 'end' });

  // ---- common ground: board GND to the sensor's GND
  s.wire([142, 350], [200, 350], [200, 420], [515, 420], [515, ic.y + ic.h + 12]);
  s.dot(515, 420).ground(515, 420);
  s.text(206, 413, 'join the grounds', { cls: 'sch-val', anchor: 'start' });

  s.text(150, 462, 'ALERT is not read by the sketch; the wire to GPIO4 is for your own use.', { cls: 'sch-val', anchor: 'start' });
  return s;
}
