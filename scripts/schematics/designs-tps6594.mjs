// Drawing for the Texas Instruments TPS6594-Q1 PMIC: the example power map of Figure 9-1 (datasheet SLVSEA7B, December 2019 revised February 2022, PDF page 364).
// The figure is a block diagram of rails, not a circuit: it has no inductors, capacitors or part values, so none are drawn here. Rail voltages and loads are the figure's; the
// BUCK1 + BUCK2 multiphase pairing and the LDO2, LDO3 and LDO4 assignments are from the design text (sections 9.2.1.1 and 9.2.1.2). Not drawn: the input-protection FET between the 3.3 V supply and
// VCCA (driven from OVPGDRV), VIO_IN, the I2C and nRSTOUT links to the processor, and the external load switch (enabled by a GPIO) that makes the 3.3 V VDDSHVx rail.
import { Sheet } from './lib.mjs';

export function powerMapTps6594({ id, part = 'TPS6594-Q1' }) {
  const s = new Sheet(900, 520, {
    top: 0,
    id,
    title: `${part} example power map`,
    desc:
      `The ${part} example power map redrawn. A 3.3 volt supply feeds VCCA. BUCK1 and BUCK2 each give 0.8 volts and are joined in a two-phase output for the VDD CORE rail, BUCK3 gives 0.85 volts for the MCU rail, ` +
      `BUCK4 gives 0.8 volts with adaptive voltage scaling for the CPU rail, and BUCK5 gives 1.1 volts for the VDD DDR rail and the 1.1 volt LPDDR4 supply. LDO1 gives 1.8 volts for the LPDDR4 1.8 volt supply, ` +
      `LDO2 gives 1.8 volts for the 1.8 volt PHYs, LDO3 gives 0.8 volts for the 0.8 volt PLLs and DLLs and LDO4 gives 1.8 volts for the VDDA rail. ` +
      `No inductors or capacitors are drawn because the datasheet figure does not show them.`,
  });
  const ic = { x: 200, y: 30, w: 230, h: 460 };
  const R = ic.x + ic.w + 12, L = ic.x - 12;
  const right = [
    { name: 'BUCK1', y: 60 }, { name: 'BUCK2', y: 100 }, { name: 'BUCK3', y: 150 }, { name: 'BUCK4', y: 200 }, { name: 'BUCK5', y: 250 },
    { name: 'LDO1', y: 320 }, { name: 'LDO2', y: 360 }, { name: 'LDO3', y: 400 }, { name: 'LDO4', y: 440 },
  ];
  s.ic(ic.x, ic.y, ic.w, ic.h, { left: [{ name: 'VCCA', y: 60 }], right }, { title: part, subtitle: 'U1' });

  s.port(60, 60, 'VIN', 'in').text(14, 86, '3.3 V', { cls: 'sch-net', anchor: 'start' });
  s.wire([60, 60], [L, 60]);

  const xp = 720;
  const rail = (y, name, note, full) => {
    s.wire([R, y], [xp, y]);
    s.port(xp, y, name, 'out');
    s.text(xp + 62, y + 4, full, { cls: 'sch-net', anchor: 'start' });
    s.text(R + 14, y - 8, note, { cls: 'sch-net', anchor: 'start' });
  };
  // BUCK1 and BUCK2 are joined for the 5 A VDD CORE rail
  const xj = 580;
  s.wire([R, 60], [xj, 60], [xj, 100], [R, 100]);
  s.wire([xj, 80], [xp, 80]).dot(xj, 80);
  s.port(xp, 80, 'CORE', 'out').text(xp + 62, 84, 'VDD CORE', { cls: 'sch-net', anchor: 'start' });
  s.text(R + 14, 52, '0.8 V', { cls: 'sch-net', anchor: 'start' });
  s.text(R + 14, 92, '0.8 V', { cls: 'sch-net', anchor: 'start' });
  s.text(xj + 14, 70, 'two phases', { cls: 'sch-net', anchor: 'start' });
  rail(150, 'MCU', '0.85 V', 'MCU rail');
  rail(200, 'CPU', '0.8 V', 'CPU (AVS) rail');
  // BUCK5 feeds the VDD DDR rail and the LPDDR4 1.1 V supply
  s.wire([R, 250], [xp, 250]).dot(660, 250);
  s.wire([660, 250], [660, 285], [xp, 285]);
  s.port(xp, 250, 'DDR', 'out').text(xp + 62, 254, 'VDD DDR', { cls: 'sch-net', anchor: 'start' });
  s.port(xp, 285, 'LP1V1', 'out').text(xp + 62, 289, 'LPDDR4 1.1 V', { cls: 'sch-net', anchor: 'start' });
  s.text(R + 14, 242, '1.1 V', { cls: 'sch-net', anchor: 'start' });
  rail(320, 'LP1V8', '1.8 V', 'LPDDR4 1.8 V');
  rail(360, 'PHY', '1.8 V', '1.8 V PHYs');
  rail(400, 'PLL', '0.8 V', '0.8 V PLLs and DLLs');
  rail(440, 'VDDA', '1.8 V', 'VDDA');
  return s;
}
