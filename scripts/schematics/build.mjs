// Regenerates the schematic drawings in src/assets/recipes/. Run with `npm run schematics`.
// The generated .svg files are committed, so the site build never needs to run this.
//
// One entry per recipe: the key is the file name the recipe's `schematic:` field names, and the value is
// one of the drawing functions in designs.mjs (or a new one you build from the kit in lib.mjs).
import { writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { chargerBoost, compactBuck, modePinBuck, usbPowerBank, vccBuck } from './designs.mjs';
import { pfcLlc } from './designs-sy23505.mjs';
import { hBridge } from './designs-sy2a58215.mjs';
import { mpq8633bApplication } from './designs-mpq8633b.mjs';
import { rs53319Application } from './designs-rs53319.mjs';
import { tps548b28Application } from './designs-tps548b28.mjs';
import { syncBuckSy26171 } from './designs-sy26171.mjs';
import { tle8386Boost, sy2a29303Boost } from './designs-boost-ssop14.mjs';
import { vnh7070asApplication } from './designs-vnh7070as.mjs';
import { ncv8871Boost } from './designs-ncv8871.mjs';
import { sy2a29302Boost } from './designs-sy2a29302.mjs';
import { ina183Server } from './designs-ina183.mjs';
import { sq95101Sot23 } from './designs-sq95101.mjs';
import { sy89456Buck } from './designs-sy89456.mjs';
import { tps61288Application } from './designs-tps61288.mjs';
import { tps552872Application } from './designs-tps552872.mjs';
import { sy20019Application } from './designs-sy20019.mjs';
import { drv883xApplication } from './designs-drv883x.mjs';
import { lm5017Application } from './designs-lm5017.mjs';
import { lmz21701Application } from './designs-lmz21701.mjs';
import { tpa313xd2Application } from './designs-tpa313xd2.mjs';
import { tas5805mApplication } from './designs-tas5805m.mjs';
import { boostConverter } from './designs-sy26533.mjs';
import { sy21314Application } from './designs-sy21314.mjs';
import { buckBoost } from './designs-sy2a29311.mjs';
import { inInHBridge } from './designs-sy67134.mjs';
import { sy67134TankDrive } from './designs-sy67134-tank-drive.mjs';
import { boostBasics, boostGuideBoardA, boostGuideBoardB } from './designs-boost-guide.mjs';
import { usbcSinkCc, inputFuseTvs, reversePolarity, usbBatteryMux } from './designs-usb-input-mux.mjs';
import { esp32s3BoardPower, esp32s3BoardModule } from './designs-esp32s3-test-board.mjs';
import { wroom1Peripherals } from './designs-esp32s3-wroom1.mjs';
import { syncBoostDisconnect } from './designs-sy2a29117.mjs';
import { sy21225Application } from './designs-sy21225.mjs';
import { adcApplication, esp32s3SpiWiringSa59401 } from './designs-sa59401.mjs';
import { sa8985xApplication, esp32s3SpiWiringSa8985x } from './designs-sa89853.mjs';
import { seriesRefApplication, seriesRefTrim } from './designs-sq82535.mjs';
import { shuntRefApplication } from './designs-sq82550.mjs';
import { ap431sShuntRegulator, ap431sHighCurrentShunt, ap431sCurrentSource, ap431sPrecision5V, ap431sPwmConverter } from './designs-ap431s.mjs';
import { lowIqBuckStb } from './designs-sy20011.mjs';
import { lowIqBuck65 } from './designs-sy20109.mjs';
import { nanoTimer as nanoTimerTpl5010 } from './designs-tpl5010.mjs';
import { highVoltageAsyncBuck } from './designs-sy21034.mjs';
import { buckTps54560 } from './designs-tps54560.mjs';
import { buckTps54561 } from './designs-tps54561.mjs';
import { powerMapTps6594 } from './designs-tps6594.mjs';
import { asyncBuckSq27693 } from './designs-sq27693.mjs';
import { asyncBuckSy21142 } from './designs-sy21142.mjs';
import { sy80091Application } from './designs-sy80091.mjs';
import { sa33756Application } from './designs-sa33756.mjs';
import { syncBuckSy26105 } from './designs-sy26105.mjs';
import { syncBuckSy26180, syncBuckSy26190 } from './designs-sy26180.mjs';
import { chargerSy20762e1 } from './designs-sy20762e1.mjs';
import { syncBuckLm5145 } from './designs-lm5145.mjs';
import { syncBuckSq33065 } from './designs-sq33065.mjs';
import { boostLedDriver } from './designs-sy22101a.mjs';
import { bypassBoostApplication, esp32s3I2cWiringSy87004a } from './designs-sy87004a.mjs';
import { bypassBoostFigure1 } from './designs-sy87004.mjs';
import { drv8847Application, esp32s3I2cWiringMotorDriver } from './designs-drv8847.mjs';
import { sy21621Application } from './designs-sy21621.mjs';
import { sy21602Application } from './designs-sy21602.mjs';
import { buckBoost1MHz } from './designs-sy20516a.mjs';
import { lowVoltageBoostFixed } from './designs-sy7070b.mjs';
import { ldoWithReset } from './designs-sy2a27352.mjs';
import { ldoFixedWithReset } from './designs-sy2a27352i.mjs';
import { ldoEnableSwitch } from './designs-sa21340pdad.mjs';
import { currentSenseAmp } from './designs-sy24642.mjs';
import { midSupplySenseAmp } from './designs-sa59131.mjs';
import { esp32s3I2cWiring } from './designs-sy7t6xx.mjs';
import { loadSwitchApplication } from './designs-sy6813c.mjs';
import { flybackSsr } from './designs-sy23565.mjs';
import { powerMux } from './designs-sy6862f.mjs';
import { gaNFlyback } from './designs-sy22837.mjs';
import { pushPullDriver } from './designs-pushpull.mjs';
import { ssrFlybackDip7 } from './designs-sq38576.mjs';
import { ssrFlyback24w } from './designs-sy50328.mjs';
import { srLowSide } from './designs-sy52542.mjs';
import { pdInterface } from './designs-sy23435.mjs';
import { supplyPoweredSenseAmp } from './designs-sq52104.mjs';
import { ldoAdjustablePg } from './designs-tps746.mjs';
import { buckTps62850 } from './designs-tps62850.mjs';
import { thermocoupleTwoChannel } from './designs-ads1118.mjs';
import { brushedDcTypical, adcUnbufferedMux, seriesRefBasic, shuntRegulator, loadSwitchBasic } from './designs-ti-batch3.mjs';
import { ldoResetTimeout } from './designs-sa21340pfcp.mjs';
import { dualMonitorYbj, tripleMonitorRgv } from './designs-ti-batch5.mjs';
import { sq52210Application } from './designs-sq52210.mjs';
import { tps3808Application } from './designs-tps3808.mjs';
import { tps3106Application } from './designs-tps3106.mjs';
import { buck5VLmr16006y } from './designs-lmr16006y.mjs';
import { buck5VRt6365 } from './designs-rt6365.mjs';
import { tps65218Application } from './designs-tps65218.mjs';
import { tps2421Application } from './designs-tps2421.mjs';
import { syncBuck1A } from './designs-sy21036.mjs';
import { asyncBuck55V } from './designs-sy21031.mjs';
import { tps62745Application } from './designs-tps62745.mjs';
import { adapter2w } from './designs-lnk362.mjs';
import { lowSideDriverTypical, srDriverPart, interleavedBoostDriver } from './designs-gatedrv.mjs';
import { buck5V } from './designs-sa24406.mjs';
import { buck5V as buck5VSa24506 } from './designs-sa24506.mjs';
import { buck5V as buck5VSa24404 } from './designs-sa24404.mjs';
import { asyncBuck60V } from './designs-sy26425tod.mjs';
import { tps82130Application } from './designs-tps82130.mjs';
import { sq76103c3Application } from './designs-sq76103c3.mjs';
import { sq76002Application } from './designs-sq76002.mjs';
import { lmz20502Application } from './designs-lmz20502.mjs';
import { sq76106c3Application } from './designs-sq76106c3.mjs';
import { tpsm8a29Application } from './designs-tpsm8a29.mjs';
import { buck5V as buck5VLm61460 } from './designs-lm61460.mjs';
import { buck5VLmr51603 } from './designs-lmr51603.mjs';
import { windowComparator as windowComparatorTlv7021, invertingHysteresis as invertingHysteresisTlv7012 } from './designs-tlv7012.mjs';
import { alsApplication, esp32s3I2cWiringAls } from './designs-sa88137.mjs';
import { monitorBusAtSupply } from './designs-ti-batch6.mjs';
import { linearReplace6v } from './designs-lnk562.mjs';
import { buck12v } from './designs-lnk3204.mjs';
import { powerMonitor1Ch, powerMonitor2Ch } from './designs-sq5220x.mjs';
import { powerMonitorAccum } from './designs-sy24657.mjs';
import { dimmingInterface } from './designs-sy5867z.mjs';
import { ssdPmicApplication } from './designs-sy70202k.mjs';
import { ssdPmicApplicationS, esp32s3I2cWiringS } from './designs-sy70202s.mjs';
import { ssdPmic70201 } from './designs-sy70201.mjs';
import { usbEsdApplication, pinConnections } from './designs-sy205229awc.mjs';
import { classDAmpTypical } from './designs-sy6045b.mjs';
import { sy60023Typical, tqfpTypical, esp32s3I2cWiringClassD } from './designs-silergy-digital-classd.mjs';
import { singleInductorBuckBoost } from './designs-tps63020.mjs';
import { inlineMotorSense, solenoidSense } from './designs-ina240.mjs';
import { bidirectionalSense as ina181Bidirectional } from './designs-ina181.mjs';
import { basicConnections as ina190Basic } from './designs-ina190.mjs';
import { tps62827Application } from './designs-tps6282x.mjs';
import { ina300Unidirectional } from './designs-ina300.mjs';
import { tps25944lApplication, sy28846bConnections } from './designs-efuse.mjs';
import { sy20834Application } from './designs-sy20834.mjs';
import { tps27s100bApplication } from './designs-tps27s100.mjs';
import { syncBuckSy26169 } from './designs-sy26169.mjs';
import { typicalApplication as tps62810Application } from './designs-tps6281x.mjs';
import { tps62816Application, sy2a23006Application } from './designs-tps62816.mjs';
import { temperatureSensor } from './designs-i2c-temperature.mjs';
import { testCircuit as ade9078TestCircuit } from './designs-ade9078.mjs';
import { meterBasics as meter71m6511Basics } from './designs-71m6511.mjs';
import { ldoNoiseReduction } from './designs-tps7a8101.mjs';
import { ldoThreePin, ldoEnablePg, ldoAdjustable, ldoLowNoise } from './designs-ldo-basic.mjs';
import { sy20728Application } from './designs-sy20728.mjs';
import { biasLdoApplication } from './designs-sy20733b.mjs';
import { ldoSwitchEnableApplication } from './designs-sy20725.mjs';
import { tps75533Typical } from './designs-tps75533.mjs';
import { buckSy8388b } from './designs-batch3.mjs';
import { ddrTps51200, ddrRt2568, ddrTps51206, ldoBypass, chargerBq25171, buckTps5139x, ldoUserSet } from './designs-batch2.mjs';
import { fuelGaugeHighSide } from './designs-bq27426.mjs';
import { pmicChargerBq25190 } from './designs-bq25190.mjs';
import { fuelGauge } from './designs-max17048.mjs';
import { adapter65w, openFrame30w } from './designs-topswitch-jx.mjs';
import { flybackTypical, lineSense as top252LineSense, figure42 } from './designs-top258yn.mjs';
import { dualPhaseCt } from './designs-sy7m212h.mjs';
import { essentialConnections as sy7m7xxjConnections } from './designs-sy7m7xxj.mjs';
import { ap2202Fixed, ap2202Adjustable } from './designs-ap2202.mjs';
import { sy6340Typical } from './designs-sy6340.mjs';
import { sy20704Application } from './designs-sy20704.mjs';
import { sq52912Application } from './designs-sq52912.mjs';
import { sy21664bTypical } from './designs-sy21664b.mjs';
import { sy28892zTypical } from './designs-sy28892z.mjs';
import { tps2553UsbSwitch } from './designs-tps2553.mjs';
import { sq27000sxcBuck } from './designs-sq27000sxc.mjs';
import { ucc27211Typical } from './designs-ucc27211.mjs';
import { voltageMonitor } from './designs-voltage-monitor.mjs';
import { ovpSwitch } from './designs-sy6884.mjs';
import { builtInInductorBuck } from './designs-sq76001.mjs';
import { sq76101Application } from './designs-sq76101.mjs';
import { sy6976Application } from './designs-sy6976.mjs';
import { boostBypass } from './designs-sy20489c.mjs';
import { smallLoadSwitch } from './designs-sy208xx.mjs';
import { fixedBuck } from './designs-sy20111.mjs';
import { modeSelectBuck } from './designs-sy20213b.mjs';
import { usbcSuperSpeed, usbcAllData, singleLine, fourLine } from './designs-silergy-tvs.mjs';
import { sy24108Application } from './designs-sy24108.mjs';
import { sy6982qApplication } from './designs-sy6982q.mjs';
import { tpd1e0b04Usbc, tpd1e0b04Antenna, tpd1e05u06Hdmi, esd752Can } from './designs-ti-tvs.mjs';
import { sy64912Application, esp32s3I2cWiringSy64912 } from './designs-sy64912.mjs';
import { tmp139Application, esp32s3I2cWiringTmp139 } from './designs-tmp139.mjs';
import { sy24640Application } from './designs-sy24640.mjs';
import { sq24810Application, tps259813Reverse } from './designs-sq24810.mjs';
import { ina301Unidirectional, ina301Bidirectional, sy24631Application } from './designs-ina301.mjs';
import { esp32s3I2cWiringTmp102 } from './designs-tmp102.mjs';
import { gaugeApplication, esp32s3I2cWiringGauge } from './designs-sy-gauge-1s.mjs';
import { sy20744bApplication, esp32s3I2cWiringSy20744b } from './designs-sy20744b.mjs';
import { tps22925Application } from './designs-tps22925.mjs';
import { tlp3483TestCircuit } from './designs-tlp3483.mjs';
import { sq93482Typical } from './designs-sq93482.mjs';
import { sy21052Buck } from './designs-sy21052.mjs';
import { drv8701Typical } from './designs-drv8701.mjs';
import { sa52106Typical } from './designs-sa52106.mjs';
import { sa52902Typical } from './designs-sa52902.mjs';
import { drv8906Application } from './designs-drv8906.mjs';
import { drv8706Application } from './designs-drv8706.mjs';
import { sy26147Application } from './designs-sy26147.mjs';
import { senseAmp5, tps56c215Application, drv8243Hw, sa52280Application } from './designs-newparts.mjs';
import { senseGaugeApp, senseGaugeWiring, tcpcApplication, tcpcWiring } from './designs-newparts2.mjs';
import { sy21643Application } from './designs-sy21643.mjs';
import { drv10983Application } from './designs-drv10983.mjs';

const out = (name) => fileURLToPath(new URL(`../../src/assets/recipes/${name}`, import.meta.url));

const OUT_5 = (n) => ({ cin1: '47 µF', cin2: '10 µF', couts: n, cbs: '0.1 µF', rh: '100 kΩ', rl: '22.1 kΩ', renh: '10 kΩ', renl: '1 MΩ' });

const designs = {
  'sy81152-schematic.svg': compactBuck({ id: 'sy81152', part: 'SY81152', vin: '4.5–18 V', vout: '3.3 V', ...OUT_5(['22 µF']), cff: '22 pF', l: '4.7 µH' }),
  'sy81153-schematic.svg': compactBuck({ id: 'sy81153', part: 'SY81153', vin: '4.5–18 V', vout: '3.3 V', ...OUT_5(['22 µF']), cff: '22 pF', l: '4.7 µH' }),
  'sy81153c-schematic.svg': compactBuck({ id: 'sy81153c', part: 'SY81153C', vin: '4–18 V', vout: '3.3 V', ...OUT_5(['22 µF', '22 µF']), cff: '220 pF', l: '2.2 µH' }),
  'sy81103c-schematic.svg': compactBuck({ id: 'sy81103c', part: 'SY81103C', vin: '4.5–18 V', vout: '3.3 V', ...OUT_5(['10 µF']), cff: '47 pF', l: '2.2 µH' }),
  'sy81154u-schematic.svg': compactBuck({ id: 'sy81154u', part: 'SY81154U', vin: '4.5–18 V', vout: '3.3 V', ...OUT_5(['22 µF', '22 µF']), cff: '220 pF', l: '2.2 µH' }),
  'sy20122e-schematic.svg': compactBuck({
    id: 'sy20122e', part: 'SY20122E', vin: '2.7–5.5 V', vout: '1.8 V', bs: false, pgOpen: true, enPort: 'ON/OFF',
    cin1: null, cin2: '22 µF', couts: ['22 µF', '22 µF'], cff: '22 pF', l: '2.2 µH', rh: '200 kΩ', rl: '100 kΩ',
  }),
  'sy20149-schematic.svg': compactBuck({
    id: 'sy20149', part: 'SY20149', vin: '2.7–5.5 V', vout: '1.8 V', bs: false, enPort: 'ON/OFF',
    cin1: null, cin2: '22 µF', couts: ['22 µF', '22 µF'], cff: '22 pF', l: '2.2 µH', rh: '200 kΩ', rl: '100 kΩ',
  }),
  'sy20031-schematic.svg': compactBuck({
    id: 'sy20031', part: 'SY20031', vin: '2.5–5.5 V', vout: '1.8 V', bs: false,
    cin1: '47 µF', cin2: '10 µF', couts: ['10 µF'], cff: '22 pF', l: '2.2 µH', rh: '100 kΩ', rl: '49.9 kΩ', renh: '10 kΩ', renl: '1 MΩ',
  }),
  'sa25901-schematic.svg': modePinBuck({
    id: 'sa25901', part: 'SA25901BAT', vin: '2.8–6.0 V', vout: '1.2 V',
    cin1: '47 µF', cin2: '10 µF', cout: '2 × 10 µF', cff: '22 pF', l: '1.0 µH', rtop: '51 kΩ', rbot: '51 kΩ', rpg: '10 kΩ',
  }),
  'sy80082x-schematic.svg': compactBuck({
    id: 'sy80082x', part: 'SY80082x', vin: '2.5–5.5 V', vout: '1.8 V', bs: false, rpg: '100 kΩ',
    cin1: '47 µF', cin2: '10 µF', couts: ['10 µF'], cff: '22 pF', l: '1.0 µH', rh: '30 kΩ', rl: '15 kΩ', renh: '10 kΩ', renl: '1 MΩ',
  }),
  'sy20718c-schematic.svg': chargerBoost({ id: 'sy20718c', part: 'SY20718C', vin: '4.5–5.35 V' }),
  'sy20757-schematic.svg': usbPowerBank({ id: 'sy20757', part: 'SY20757' }),
  'sy2a58215-schematic.svg': hBridge({ id: 'sy2a58215', part: 'SY2A58215' }),
  'sy26533-schematic.svg': boostConverter({ id: 'sy26533', part: 'SY26533' }),
  'sy21314-sy7304-schematic.svg': sy21314Application({ id: 'sy21314-sy7304', part: 'SY21314' }),
  'sy2a29311-schematic.svg': buckBoost({ id: 'sy2a29311', part: 'SY2A29311' }),
  'sy67134-schematic.svg': inInHBridge({ id: 'sy67134', part: 'SY67134', v: { vm: '24 V', cbulk: '100 µF 50 V', cvm: '100 nF 50 V', cref: '1 µF', vref: '2 V', rsense: '0.1 Ω' } }), // SY21634 datasheet Table 2
  'sy67134-tank-drive-schematic.svg': sy67134TankDrive({ id: 'sy67134-tank-drive', part: 'SY67134' }),
  'boost-guide-basics.svg': boostBasics({ id: 'boost-guide-basics' }),
  'boost-guide-board-a.svg': boostGuideBoardA({ id: 'boost-guide-board-a' }),
  'boost-guide-board-b.svg': boostGuideBoardB({ id: 'boost-guide-board-b' }),
  'usb-input-cc-sink.svg': usbcSinkCc({ id: 'usb-input-cc-sink' }),
  'usb-input-fuse-tvs.svg': inputFuseTvs({ id: 'usb-input-fuse-tvs' }),
  'usb-input-reverse-polarity.svg': reversePolarity({ id: 'usb-input-reverse-polarity' }),
  'usb-input-battery-mux.svg': usbBatteryMux({ id: 'usb-input-battery-mux' }),
  'esp32-s3-test-board-schematic.svg': esp32s3BoardModule({ id: 'esp32-s3-test-board' }),
  'esp32-s3-test-board-power-schematic.svg': esp32s3BoardPower({ id: 'esp32-s3-test-board-power' }),
  'sy2a29117-schematic.svg': syncBoostDisconnect({ id: 'sy2a29117', part: 'SY2A29117' }),
  'sy21225-schematic.svg': sy21225Application({ id: 'sy21225', part: 'SY21225' }),
  'sa59401-schematic.svg': adcApplication({ id: 'sa59401', part: 'SA59401' }),
  'sa59401-esp32s3-spi-wiring.svg': esp32s3SpiWiringSa59401({ id: 'sa59401-esp32s3-spi', part: 'SA59401' }),
  'sa89853-schematic.svg': sa8985xApplication({ id: 'sa89853', part: 'SA89853' }),
  'sa89853-esp32s3-spi-wiring.svg': esp32s3SpiWiringSa8985x({ id: 'sa89853-esp32s3-spi', part: 'SA89853' }),
  'sq82535-schematic.svg': seriesRefApplication({ id: 'sq82535', part: 'SQ82535' }),
  'sq82535-trim.svg': seriesRefTrim({ id: 'sq82535-trim', part: 'SQ82535' }),
  'sq82550-schematic.svg': shuntRefApplication({ id: 'sq82550', part: 'SQ82550' }),
  'sa89550-schematic.svg': shuntRefApplication({ id: 'sa89550', part: 'SA89550' }),
  'ap431s-shunt-schematic.svg': ap431sShuntRegulator({ id: 'ap431s-shunt', part: 'AP431S' }),
  'ap431s-high-current-schematic.svg': ap431sHighCurrentShunt({ id: 'ap431s-high-current', part: 'AP431S' }),
  'ap431s-current-source-schematic.svg': ap431sCurrentSource({ id: 'ap431s-current-source', part: 'AP431S' }),
  'ap431s-5v-1a-schematic.svg': ap431sPrecision5V({ id: 'ap431s-5v-1a', part: 'AP431S' }),
  'ap431s-pwm-schematic.svg': ap431sPwmConverter({ id: 'ap431s-pwm', part: 'AP431S' }),
  'sy20011-schematic.svg': lowIqBuckStb({ id: 'sy20011', part: 'SY20011' }),
  'sy20109-schematic.svg': lowIqBuck65({ id: 'sy20109' }),
  'sy20109b-schematic.svg': lowIqBuck65({ id: 'sy20109b', part: 'SY20109B', vin: '2.4–6.0 V' }),
  'sy21034-schematic.svg': highVoltageAsyncBuck({ id: 'sy21034', part: 'SY21034' }),
  'tps54560-schematic.svg': buckTps54560({ id: 'tps54560', part: 'TPS54560' }),
  'tps54561-schematic.svg': buckTps54561({ id: 'tps54561', part: 'TPS54561' }),
  'tps6594-q1-schematic.svg': powerMapTps6594({ id: 'tps6594-q1', part: 'TPS6594-Q1' }),
  'sy80091-schematic.svg': sy80091Application({ id: 'sy80091' }),
  'sa33756-schematic.svg': sa33756Application({ id: 'sa33756' }),
  'sy21142-schematic.svg': asyncBuckSy21142({ id: 'sy21142' }),
  'sq27693-schematic.svg': asyncBuckSq27693({ id: 'sq27693', part: 'SQ27693' }),
  'sy26105-schematic.svg': syncBuckSy26105({ id: 'sy26105', part: 'SY26105' }),
  'sy26180-schematic.svg': syncBuckSy26180({ id: 'sy26180', part: 'SY26180' }),
  'sy26190-schematic.svg': syncBuckSy26190({ id: 'sy26190', part: 'SY26190' }),
  'sy20762e1-schematic.svg': chargerSy20762e1({ id: 'sy20762e1', part: 'SY20762E1' }),
  'lm5145-schematic.svg': syncBuckLm5145({ id: 'lm5145', part: 'LM5145' }),
  'sq33065-schematic.svg': syncBuckSq33065({ id: 'sq33065', part: 'SQ33065' }),
  'sy22101a-schematic.svg': boostLedDriver({ id: 'sy22101a', part: 'SY22101A' }),
  'sy87004a-schematic.svg': bypassBoostApplication({ id: 'sy87004a', part: 'SY87004A' }),
  'sy87004a-esp32s3-i2c-wiring.svg': esp32s3I2cWiringSy87004a({ id: 'sy87004a-esp32s3-i2c', part: 'SY87004A' }),
  'sy87004-schematic.svg': bypassBoostFigure1({ id: 'sy87004', part: 'SY87004' }),
  'sy87004-esp32s3-i2c-wiring.svg': esp32s3I2cWiringSy87004a({ id: 'sy87004-esp32s3-i2c', part: 'SY87004' }),
  'drv8847-stepper-schematic.svg': drv8847Application({ id: 'drv8847-stepper', part: 'DRV8847', motor: 'stepper', fig: 'Figure 8-1' }),
  'drv8847-bdc-schematic.svg': drv8847Application({ id: 'drv8847-bdc', part: 'DRV8847', motor: 'bdc', fig: 'Figure 8-17' }),
  'drv8847-esp32s3-i2c-wiring.svg': esp32s3I2cWiringMotorDriver({ id: 'drv8847-esp32s3-i2c', part: 'DRV8847S', enPin: 'nSLEEP' }),
  'sy21602-schematic.svg': sy21602Application({ id: 'sy21602', part: 'SY21602' }),
  'sy21621-schematic.svg': sy21621Application({ id: 'sy21621', part: 'SY21621' }),
  'sy21621-esp32s3-i2c-wiring.svg': esp32s3I2cWiringMotorDriver({ id: 'sy21621-esp32s3-i2c', part: 'SY21621', enPin: 'EN' }),
  'sy20516a-schematic.svg': buckBoost1MHz({ id: 'sy20516a', part: 'SY20516A' }),
  'sy7070b-schematic.svg': lowVoltageBoostFixed({ id: 'sy7070b', part: 'SY7070B' }),
  'sy2a27352-schematic.svg': ldoWithReset({ id: 'sy2a27352', part: 'SY2A27352' }),
  'tps7a8101-q1-schematic.svg': ldoNoiseReduction({ id: 'tps7a8101-q1', part: 'TPS7A8101-Q1' }),
  'tps7b6950-q1-schematic.svg': ldoThreePin({
    id: 'tps7b6950-q1',
    part: 'TPS7B6950-Q1',
    pins: { in: 'IN', out: 'OUT', gnd: 'GND' },
    ports: { in: 'VI', out: 'VO' },
    cin: [{ ref: 'CIN', val: '10 µF' }],
    cout: [{ ref: 'COUT', val: '4.7 µF' }],
    desc:
      'Typical application circuit of the TPS7B6950-Q1 5 V LDO, redrawn from the datasheet. The input VI (the battery, Vbat in the datasheet) feeds the IN pin and has a 10 µF capacitor CIN to ground. ' +
      'The OUT pin is the output VO (Vreg in the datasheet), with a 4.7 µF capacitor COUT to ground. The GND pin goes to ground; the SOT-23 package has two GND pins, drawn once, as in the datasheet.',
  }),
  'sy20731b-schematic.svg': ldoThreePin({
    id: 'sy20731b',
    part: 'SY20731B',
    pins: { in: 'IN', out: 'OUT', gnd: 'GND' },
    ports: { in: 'VIN', out: 'VOUT' },
    cin: [{ ref: 'CIN', val: '4.7 µF' }],
    cout: [{ ref: 'COUT', val: '4.7 µF' }],
    desc:
      'Application schematic of the SY20731B fixed 3.3 V LDO, redrawn from page 6 of the datasheet with its BOM values. The input VIN, 1.6 to 5.5 V, feeds the IN pin and has a 4.7 microfarad ceramic capacitor CIN to ground. ' +
      'The OUT pin is the 3.3 V output VOUT with a 4.7 microfarad ceramic capacitor COUT to ground. The GND pin, joined to the tab, goes to ground.',
  }),
  'l5150bn-schematic.svg': ldoThreePin({
    id: 'l5150bn',
    part: 'L5150BN',
    pins: { in: 'VS', out: 'Vo', gnd: 'GND' },
    ports: { in: 'VBATT', out: 'Vo' },
    cin: [{ ref: 'C1', val: '≥ 100 µF' }, { ref: 'C2', val: '≥ 220 nF' }],
    cout: [{ ref: 'CO', val: '220 nF' }],
    desc:
      'Application schematic of the L5150BN 5 V LDO, redrawn from the datasheet. The battery VBATT feeds the VS pin through two parallel input capacitors to ground, C1 (100 µF or more, the backup for negative pulses) and C2 (220 nF or more, for line disturbances). ' +
      'The Vo pin is the 5 V output with a ceramic output capacitor CO (220 nF suggested, ESR of 100 mΩ or more) to ground. The GND pin goes to ground.',
  }),
  'tda3664-schematic.svg': ldoThreePin({
    id: 'tda3664',
    part: 'TDA3664',
    pins: { in: 'VP', out: 'REG', gnd: 'GND' },
    ports: { in: 'VP', out: 'VREG' },
    cin: [{ ref: 'C1', val: '1 µF', dashed: true }],
    cout: [{ ref: 'C2', val: '10 µF' }],
    desc:
      'Test circuit of the TDA3664 5 V regulator in the SO4 package, redrawn from the datasheet. The supply VP feeds pin 1 (VP). An optional 1 µF capacitor C1 from the supply to ground is drawn on a dashed connection. ' +
      'Pin 3 (REG) is the 5 V output VREG with a 10 µF capacitor C2 to ground. Pins 2 and 4 are both ground and are drawn once.',
  }),
  'tps74512-q1-schematic.svg': ldoEnablePg({ id: 'tps74512-q1', part: 'TPS74512-Q1' }),
  'tps75533-schematic.svg': tps75533Typical(),
  'tps7a92-schematic.svg': ldoLowNoise({ id: 'tps7a92', part: 'TPS7A92' }),
  'mic29302a-schematic.svg': ldoAdjustable({
    id: 'mic29302a', part: 'MIC29302A',
    pins: { in: 'IN', out: 'OUT', adj: 'ADJ', en: 'EN', gnd: 'GND' }, ports: { in: 'VIN', out: 'VOUT' }, en: 'tied',
    cin: { ref: 'CIN', val: '' }, cout: { ref: 'COUT', val: '10 µF' }, r1: { ref: 'R1', val: '191 Ω' }, r2: { ref: 'R2', val: '187 Ω' },
    desc: 'Typical application circuit of the MIC29302A adjustable 3 A LDO, redrawn from the front page of the datasheet for a 2.5 V output from 3.3 V. The input VIN feeds the IN pin and is also wired to the EN pin, so the regulator is always enabled. An input capacitor CIN, with no value given in the datasheet, goes to ground. The OUT pin is the output VOUT with a 10 µF output capacitor COUT to ground. The feedback divider is R1 (191 ohms) from VOUT to the ADJ pin and R2 (187 ohms) from ADJ to ground. The GND pin goes to ground.',
  }),
  'sc1565-schematic.svg': ldoAdjustable({
    id: 'sc1565', part: 'SC1565',
    pins: { in: 'VIN', out: 'VO', adj: 'ADJ', en: 'EN', gnd: 'GND' }, ports: { in: 'VIN', out: 'VO' }, en: 'EN',
    cin: { ref: 'C1', val: '4.7 µF' }, cout: { ref: 'C2', val: '2.2 µF' }, r1: { ref: 'R1', val: '' }, r2: { ref: 'R2', val: '' },
    desc: 'Typical application circuit of the SC1565 adjustable 1.5 A LDO in its five-lead TO-220 or TO-263 package, redrawn from the datasheet. The input VIN feeds the VIN pin with an input capacitor C1 to ground, and the enable pin EN is driven by a separate ENABLE signal. The VO pin is the output with an output capacitor C2 to ground. The feedback divider is R1 from VO to the ADJ pin and R2 from ADJ to ground, which set VO = 1.200 times (R1 + R2) divided by R2. The GND pin goes to ground. The datasheet figure has no component values; the capacitor values are the ones its text recommends.',
  }),
  'ncp133-schematic.svg': ldoAdjustable({
    id: 'ncp133', part: 'NCP133',
    pins: { in: 'IN', out: 'OUT', adj: 'ADJ', en: 'EN', bias: 'BIAS', gnd: 'GND' }, ports: { in: 'VIN', out: 'VOUT' }, en: 'EN', bias: 'VBIAS',
    cin: { ref: 'CIN', val: '1 µF' }, cout: { ref: 'COUT', val: '2.2 µF' }, cbias: { ref: 'CBIAS', val: '100 nF' }, r1: { ref: 'R1', val: '19.6 kΩ' }, r2: { ref: 'R2', val: '78.7 kΩ' },
    desc: 'Typical application circuit of the NCP133 adjustable version, redrawn from the datasheet with the resistor values of its Table 1 for a 1.0 V output. The input VIN feeds the IN pin with a 1 microfarad capacitor CIN to ground. A separate bias supply VBIAS feeds the BIAS pin with a 100 nanofarad capacitor CBIAS to ground, and the enable pin EN is driven by a separate signal. The OUT pin is the output VOUT with a 2.2 microfarad capacitor COUT to ground. The feedback divider is R1 (19.6 kilohms) from VOUT to ADJ and R2 (78.7 kilohms) from ADJ to ground. The GND pin goes to ground.',
  }),
  'rt9081a-schematic.svg': ldoAdjustable({
    id: 'rt9081a', part: 'RT9081A',
    pins: { in: 'VIN', out: 'VOUT', adj: 'ADJ', en: 'EN', bias: 'BIAS', gnd: 'GND' }, ports: { in: 'VIN', out: 'VOUT' }, en: 'EN', bias: 'VBIAS',
    cin: { ref: 'CIN', val: '1 µF' }, cout: { ref: 'COUT', val: '4.7 µF' }, cbias: { ref: 'CBIAS', val: '0.1 µF' }, r1: { ref: 'R1', val: '10 kΩ' }, r2: { ref: 'R2', val: '20 kΩ' },
    desc: 'Typical application circuit of the RT9081A adjustable version (Figure 2 of the datasheet), for a 1.2 V output at 500 mA from a 1.5 V input. The input VIN feeds the VIN pin with a 1 microfarad capacitor CIN to ground. A 3.3 V bias supply VBIAS feeds the BIAS pin with a 0.1 microfarad capacitor CBIAS to ground, and the enable pin EN is driven by a separate signal. The VOUT pin is the output with a 4.7 microfarad capacitor COUT to ground. The feedback divider is R1 (10 kilohms) from VOUT to ADJ and R2 (20 kilohms) from ADJ to ground. The GND pin and exposed pad go to ground.',
  }),
  'sc4215-schematic.svg': ldoAdjustable({
    id: 'sc4215', part: 'SC4215',
    pins: { in: 'VIN', out: 'VO', adj: 'ADJ', en: 'EN', gnd: 'GND' }, ports: { in: 'VIN', out: 'VO' }, en: 'EN',
    cin: { ref: 'C1', val: '≥ 4.7 µF' }, cout: { ref: 'C2', val: '≥ 10 µF' }, r1: { ref: 'R1', val: '' }, r2: { ref: 'R2', val: '' },
    desc: 'Typical application circuit of the SC4215 adjustable 2 A LDO, redrawn from the front page of the datasheet. The input VIN feeds the VIN pin with an input capacitor C1 to ground, and the enable pin EN is driven by a separate ENABLE signal. The VO pin is the output with an output capacitor C2 to ground. The feedback divider is R1 from VO to the ADJ pin and R2 from ADJ to ground, which set VO = 0.8 times (R1 + R2) divided by R2. The GND pin and exposed pad go to ground. The datasheet figure has no component values; the capacitors are the minimums its pin descriptions give.',
  }),
  'rt2515a-schematic.svg': ldoAdjustable({
    id: 'rt2515a', part: 'RT2515A',
    pins: { in: 'VIN', out: 'VOUT', adj: 'ADJ', en: 'EN', gnd: 'GND' }, ports: { in: 'VIN', out: 'VOUT' }, en: 'EN',
    cin: { ref: 'C1', val: '10 µF' }, cout: { ref: 'C2', val: '10 µF' }, r1: { ref: 'R1', val: '' }, r2: { ref: 'R2', val: '' },
    desc: 'Typical application circuit of the RT2515A adjustable 2 A LDO (Figure 1 of the datasheet). The input VIN feeds the VIN pin with a 10 microfarad capacitor C1 to ground, and the enable pin EN is driven by a separate Chip Enable signal. The VOUT pin is the output with a 10 microfarad capacitor C2 to ground. The feedback divider is R1 from VOUT to the ADJ pin and R2 from ADJ to ground, which set VOUT = 0.5 times (R1 + R2) divided by R2. The GND pin and exposed pad go to ground. The datasheet figure gives no resistor values.',
  }),
  'tps51200-schematic.svg': ddrTps51200({ id: 'tps51200', part: 'TPS51200' }),
  'rt2568-schematic.svg': ddrRt2568({ id: 'rt2568', part: 'RT2568' }),
  'tps51206-schematic.svg': ddrTps51206({ id: 'tps51206', part: 'TPS51206' }),
  'ncv57152-schematic.svg': ldoAdjustable({
    id: 'ncv57152', part: 'NCV57152', hopEn: true,
    pins: { in: 'VIN', out: 'VOUT', adj: 'ADJ', en: 'EN', gnd: 'GND' }, ports: { in: 'VIN', out: 'VOUT' }, en: 'EN',
    cin: { ref: 'CIN', val: '' }, cout: { ref: 'COUT', val: '47 µF' }, r1: { ref: 'R1', val: '' }, r2: { ref: 'R2', val: '' },
    desc: 'Adjustable-voltage application circuit of the NCP57152 and NCV57152 1.5 A LDO, redrawn from the datasheet\'s Figure 22. The input VIN feeds the VIN pin with an input capacitor CIN to ground, and the enable pin EN is driven by a separate signal. The VOUT pin is the output with a 47 microfarad ceramic output capacitor COUT to ground. The feedback divider is R1 from VOUT to the ADJ pin and R2 from ADJ to ground, which set VOUT = 1.24 times (1 + R1 / R2). The GND pin goes to ground. The datasheet figure gives no resistor values or CIN value.',
  }),
  'spx3819-schematic.svg': ldoBypass({ id: 'spx3819', part: 'SPX3819' }),
  'spx3819-adj-schematic.svg': ldoAdjustable({
    id: 'spx3819-adj', part: 'SPX3819', hopEn: true,
    pins: { in: 'VIN', out: 'VOUT', adj: 'ADJ', en: 'EN', gnd: 'GND' }, ports: { in: 'VIN', out: 'VOUT' }, en: 'EN',
    cin: { ref: 'CIN', val: '' }, cout: { ref: 'COUT', val: '' }, r1: { ref: 'R1', val: '' }, r2: { ref: 'R2', val: '' },
    desc: 'Adjustable-output application circuit of the SPX3819 500 mA LDO, redrawn from the datasheet\'s Figure 19. The input VIN feeds the VIN pin with an input capacitor CIN to ground, and the enable pin EN is driven by a separate signal. The VOUT pin is the output with an output capacitor COUT to ground. The feedback divider is R1 from VOUT to the ADJ pin and R2 from ADJ to ground, which set VOUT = 1.235 times (1 + R1 / R2). The GND pin goes to ground. The datasheet figure gives no component values.',
  }),
  'bq25171-q1-schematic.svg': chargerBq25171({ id: 'bq25171-q1', part: 'BQ25171-Q1' }),
  'tps5139x-schematic.svg': buckTps5139x({ id: 'tps5139x', part: 'TPS51393 and TPS51395' }),
  'tps7a7200-ep-schematic.svg': ldoUserSet({ id: 'tps7a7200-ep', part: 'TPS7A7200-EP' }),
  'sa21345g-schematic.svg': ldoThreePin({
    id: 'sa21345g',
    part: 'SA21345G',
    pins: { in: 'IN', out: 'OUT', gnd: 'GND' },
    ports: { in: 'VIN', out: 'VOUT' },
    cin: [{ ref: 'CIN', val: '10 µF' }],
    cout: [{ ref: 'COUT', val: '4.7 µF' }],
    desc:
      'Typical application circuit of the SA21345G 5 V LDO, redrawn from Figure 1 of the datasheet. The input VIN (4 V to 36 V) feeds the IN pin and has a 10 µF capacitor CIN to ground. ' +
      'The OUT pin is the 5 V output VOUT, with a 4.7 µF capacitor COUT to ground. The GND pin goes to ground. The SO8 package has five no-connect pins, which are not drawn.',
  }),
  'sa21340iaat-schematic.svg': ldoThreePin({
    id: 'sa21340iaat',
    part: 'SA21340I',
    pins: { in: 'IN', out: 'OUT', gnd: 'GND' },
    ports: { in: 'VIN', out: 'VOUT' },
    cin: [{ ref: 'C1', val: '1 µF' }],
    cout: [{ ref: 'C2', val: '4.7 µF' }],
    desc:
      'Typical application circuit of the SA21340I 3.3 V LDO, redrawn from Figure 1 of the datasheet. The input VIN (4 V to 36 V) feeds the IN pin and has a 1 microfarad capacitor C1 to ground. ' +
      'The OUT pin is the 3.3 V output VOUT, with a 4.7 microfarad capacitor C2 to ground. The GND pin goes to ground. The two no-connect pins of the SOT23-5 package are not drawn.',
  }),
  'ap2202-schematic.svg': ap2202Fixed({ id: 'ap2202' }),
  'ap2202-adj-schematic.svg': ap2202Adjustable({ id: 'ap2202-adj' }),
  'sy6340-schematic.svg': sy6340Typical({ id: 'sy6340' }),
  'sy20704-schematic.svg': sy20704Application({ id: 'sy20704' }),
  'sa21308a-schematic.svg': ldoAdjustable({
    id: 'sa21308a', part: 'SA21308A',
    pins: { in: 'IN', out: 'OUT', adj: 'FB', en: 'EN', gnd: 'GND' }, ports: { in: 'VIN', out: 'VOUT' }, en: 'tied',
    cin: { ref: 'CIN', val: '1 µF' }, cout: { ref: 'COUT', val: '2.2 µF' }, r1: { ref: 'RH', val: '100 kΩ' }, r2: { ref: 'RL', val: '20 kΩ' },
    desc: 'Typical application circuit of the SA21308A adjustable 500 mA LDO, redrawn from Figure 1 of the datasheet, which gives 3.3 V out. The input VIN feeds the IN pin with a 1 µF capacitor CIN to ground, and the EN pin is wired to the input so the regulator is always on. The OUT pin is the output VOUT with a 2.2 µF capacitor COUT to ground. The feedback divider is RH (100 kilohms) from VOUT to the FB pin and RL (20 kilohms) from FB to ground. The GND pin goes to ground. The datasheet figure also shows the optional 100 pF feedforward capacitor CFF across RH, the power-good pull-up RPG (100 kilohms) and an enable resistor REN (1 megohm) with a jumper; none of these is drawn here.',
  }),
  'sy20728-schematic.svg': sy20728Application({ id: 'sy20728', part: 'SY20728' }),
  'sq24333-schematic.svg': ldoAdjustable({
    id: 'sq24333', part: 'SQ24333',
    pins: { in: 'IN', out: 'OUT', adj: 'FB', en: 'EN', gnd: 'GND' }, ports: { in: 'VIN', out: 'VOUT' }, en: 'EN',
    cin: { ref: 'CIN', val: '' }, cout: { ref: 'COUT', val: '' }, r1: { ref: 'R1', val: '' }, r2: { ref: 'R2', val: '' },
    desc: 'Adjustable-output application circuit of the SQ24333 3 A LDO, redrawn from Figure 1 of the datasheet. The input VIN feeds the IN pin with an input capacitor CIN to ground, and the enable pin EN is driven by a separate signal. The OUT pin is the output VOUT with an output capacitor COUT to ground. The feedback divider is R1 from VOUT to the FB pin and R2 from FB to ground, which set VOUT = 1.24 times (1 + R1 / R2). The GND pin goes to ground. The datasheet figure gives no component values.',
  }),
  'sy20733b-schematic.svg': ldoAdjustable({
    id: 'sy20733b', part: 'SY20733B', hopEn: true,
    pins: { in: 'IN', out: 'OUT', adj: 'ADJ', en: 'EN', bias: 'Bias', gnd: 'GND' }, ports: { in: 'VIN', out: 'VOUT' }, en: 'EN', bias: 'VBIAS',
    cin: { ref: 'CIN', val: '1 µF' }, cout: { ref: 'COUT', val: '2.2 µF' }, cbias: { ref: 'CBIAS', val: '0.1 µF' }, r1: { ref: 'RH', val: '49.9 kΩ' }, r2: { ref: 'RL', val: '200 kΩ' },
    desc: 'Typical application circuit of the SY20733B 500 mA bias-rail LDO, redrawn from Figure 1 of the datasheet for a 1.0 V output from a 1.2 V input. The input VIN feeds the IN pin with a 1 µF capacitor CIN to ground. A separate bias supply VBIAS (above 2.4 V) feeds the Bias pin with a 0.1 µF capacitor CBIAS to ground, and the enable pin EN is driven by a separate signal. The OUT pin is the output VOUT with a 2.2 µF capacitor COUT to ground. The feedback divider is RH (49.9 kilohms) from VOUT to the ADJ pin and RL (200 kilohms) from ADJ to ground, which set VOUT = 0.8 times (1 + RH / RL). The GND pin goes to ground.',
  }),
  'sy20733b-application-schematic.svg': biasLdoApplication({
    id: 'sy20733b-app', part: 'SY20733B',
    desc: 'Application schematic of the SY20733B 500 mA bias-rail LDO for a 1.0 V output, redrawn from the datasheet\'s "Application Schematic (VOUT = 1.0V)" and its BOM. The input VIN, 1.2 to 5.5 V, feeds the IN pin with a 100 µF electrolytic capacitor C4 and a 1 µF capacitor C1 to ground. A switch K, drawn open, joins VIN to the EN pin, which has a 1 megohm resistor R3 to ground. The bias supply VBIAS, 2.4 to 5.5 V, feeds the Bias pin with a 0.1 µF capacitor C3 to ground. The OUT pin is the output VOUT, 1.0 V, with a 2.2 µF capacitor C2 to ground. The feedback divider is R1 (49.9 kilohms) from VOUT to the ADJ pin and R2 (200 kilohms) from ADJ to ground. The GND pin goes to ground.',
  }),
  'sy20725-schematic.svg': ldoAdjustable({
    id: 'sy20725', part: 'SY20725', shortCin: true,
    pins: { in: 'IN', out: 'OUT', adj: 'ADJ', en: 'EN', gnd: 'GND' }, ports: { in: 'VIN', out: 'VOUT' }, en: 'EN',
    cin: { ref: 'CIN', val: '' }, cout: { ref: 'COUT', val: '' }, r1: { ref: 'R1', val: '' }, r2: { ref: 'R2', val: '' },
    desc: 'Typical application circuit of the SY20725 40 V, 300 mA adjustable LDO, redrawn from Figure 1 of the datasheet. The input VIN feeds the IN pin with an input capacitor CIN to ground, and the enable pin EN is driven by a separate enable signal. The OUT pin is the output VOUT with an output capacitor COUT to ground. The feedback divider is R1 from VOUT to the ADJ pin and R2 from ADJ to ground, which set VOUT = 0.6 times (1 + R1 / R2). The GND pin goes to ground. The datasheet figure gives no component values.',
  }),
  'sy20725-application-schematic.svg': ldoSwitchEnableApplication({
    id: 'sy20725-app', part: 'SY20725AAC',
    desc: 'Application schematic of the SY20725 40 V, 300 mA LDO for a 5 V output, redrawn from the datasheet\'s "Application Schematic (VOUT = 5V)" and its BOM. The input VIN feeds the IN pin with a 2.2 µF capacitor C2 to ground. A switch K1, drawn open, joins VIN to the EN pin, which has a 1 megohm resistor R3 to ground. The OUT pin is the output VOUT with a 2.2 µF capacitor C3 to ground. The feedback divider is R1 (100 kilohms) from VOUT to the ADJ pin and R2 (13.7 kilohms) from ADJ to ground, with a 47 picofarad capacitor C4 across R1. The GND pin goes to ground.',
  }),
  'sy20737h-schematic.svg': ldoAdjustable({
    id: 'sy20737h', part: 'SY20737H',
    pins: { in: 'IN', out: 'OUT', adj: 'ADJ', en: 'EN', gnd: 'GND' }, ports: { in: 'VIN', out: 'VOUT' }, en: 'EN',
    cin: { ref: 'CIN', val: '' }, cout: { ref: 'COUT', val: '' }, r1: { ref: 'R1', val: '' }, r2: { ref: 'R2', val: '' },
    desc: 'Adjustable-output application circuit of the SY20737H (SQ24345H) 36 V, 500 mA LDO, redrawn from Figure 1 of the SQ24345H datasheet (Rev. 0.9). The input VIN feeds the IN pin with an input capacitor CIN to ground, and the enable pin EN is driven by a separate signal. The OUT pin is the output VOUT with an output capacitor COUT to ground. The feedback divider is R1 from VOUT to the ADJ pin and R2 from ADJ to ground, which set VOUT = 1.235 times (1 + R1 / R2). The GND pin goes to ground. The datasheet figure gives no component values.',
  }),
  'sq24302dac-schematic.svg': ldoAdjustable({
    id: 'sq24302dac', part: 'SQ24302DAC',
    pins: { in: 'IN', out: 'OUT', adj: 'ADJ', en: 'EN', gnd: 'GND' }, ports: { in: 'VIN', out: 'VOUT' }, en: 'EN',
    cin: { ref: 'C1', val: '10 µF' }, cout: { ref: 'C2', val: '22 µF' }, r1: { ref: 'R3', val: '' }, r2: { ref: 'R2', val: '' },
    desc: 'Adjustable-output application circuit of the SQ24302DAC 2 A low-input LDO, redrawn from Figure 1 of the datasheet. The input VIN feeds the IN pin with a 10 µF capacitor C1 to ground, and the enable pin EN is driven by a separate signal. The OUT pin is the output VOUT with a 22 µF capacitor C2 to ground. The feedback divider is R3 from VOUT to the ADJ pin and R2 from ADJ to ground, which set VOUT = 0.5 times (R3 + R2) / R2. The GND pin and exposed pad go to ground. The datasheet figure also shows a resistor R1 on the EN pin and a capacitor C3 across R3, which are not drawn, and gives no resistor values. The capacitor values are the ones the datasheet text recommends.',
  }),
  'sy6355-schematic.svg': ddrTps51200({
    id: 'sy6355', part: 'SY6355',
    desc:
      'Typical application circuit of the SY6355 DDR termination regulator, redrawn from Figure 1 of the datasheet. The VIN pin is fed from the 3.3 V rail with a 4.7 µF capacitor C6 to ground, and the same rail pulls up the open-drain PGOOD pin through a 100 kΩ resistor R3. ' +
      'The VDDQ rail reaches REFIN through R1 (10 kΩ), with R2 (10 kΩ) and C4 (1 nF) from REFIN to ground, and also feeds VLDOIN, which has two 10 µF capacitors C7 and C8 to ground. The enable pin EN is driven by the chip-enable signal; the figure also shows a 1 MΩ resistor R6 and a jumper K1 from the supply to EN, which are not drawn. ' +
      'VO is the termination output with three 10 µF capacitors C1 to C3 to ground, and VOSNS is wired to VO. REFOUT is the buffered reference output with a 0.1 µF capacitor C5 to ground. PGND and GND are tied to ground.',
  }),
  'sq24335-schematic.svg': ddrTps51200({
    id: 'sq24335', part: 'SQ24335',
    desc:
      'Typical application circuit of the SQ24335 DDR termination regulator, redrawn from Figure 1 of the datasheet. The VIN pin is fed from the 3.3 V rail with a 4.7 µF capacitor C6 to ground, and the same rail pulls up the open-drain PGOOD pin through a 100 kΩ resistor R3. ' +
      'The VDDQ rail reaches REFIN through R1 (10 kΩ), with R2 (10 kΩ) and C4 (1 nF) from REFIN to ground, and also feeds VLDOIN, which has two 10 µF capacitors C7 and C8 to ground. The enable pin EN is driven by the chip-enable signal; the figure also shows a 1 MΩ resistor R6 and a jumper K1 from the supply to EN, which are not drawn. ' +
      'VO is the termination output with three 10 µF capacitors C1 to C3 to ground, and VOSNS is wired to VO. REFOUT is the buffered reference output with a 0.1 µF capacitor C5 to ground. PGND and GND are tied to ground.',
  }),
  'sy8388b-schematic.svg': buckSy8388b({ id: 'sy8388b', part: 'SY8388B' }),
  'bq27426-schematic.svg': fuelGaugeHighSide({ id: 'bq27426', part: 'BQ27426' }),
  'bq25190-schematic.svg': pmicChargerBq25190({ id: 'bq25190', part: 'BQ25190' }),
  'max17048-schematic.svg': fuelGauge({ id: 'max17048', part: 'MAX17048', cells: 1 }),
  'max17049-schematic.svg': fuelGauge({ id: 'max17049', part: 'MAX17049', cells: 2 }),
  'top264-271-fig25-schematic.svg': adapter65w({ id: 'top264-271-fig25' }),
  'top264-271-fig26-schematic.svg': openFrame30w({ id: 'top264-271-fig26' }),
  'sy24642-schematic.svg': currentSenseAmp({ id: 'sy24642', part: 'SY24642' }),
  'sy24641-schematic.svg': currentSenseAmp({ id: 'sy24641', part: 'SY24641' }),
  'sy24657-schematic.svg': powerMonitorAccum({ id: 'sy24657', part: 'SY24657/B' }),
  'sa59131-schematic.svg': midSupplySenseAmp({ id: 'sa59131', part: 'SA59131' }),
  'sy7t6xx-esp32s3-i2c-wiring.svg': esp32s3I2cWiring({ id: 'sy7t6xx-esp32s3-i2c', part: 'SY7T6xx' }),
  'sy23505b-schematic.svg': pfcLlc({ id: 'sy23505b', part: 'SY23505B' }),
  'sy8113b-schematic.svg': compactBuck({
    id: 'sy8113b', part: 'SY8113B', vin: '4.5–18 V', vout: '3.3 V', enPort: 'EN',
    cin1: null, cin2: '10 µF', couts: ['47 µF'], cbs: '0.1 µF', cff: '22 pF', l: '4.7 µH', rh: '100 kΩ', rl: '22.1 kΩ',
  }),
  'sy6813c-schematic.svg': loadSwitchApplication({ id: 'sy6813c', part: 'SY6813C' }),
  'sy23565-schematic.svg': flybackSsr({ id: 'sy23565', part: 'SY23565' }),
  'sy81058c-schematic.svg': compactBuck({
    id: 'sy81058c', part: 'SY81058C', vin: '4.5–18 V', vout: '3.3 V',
    cin1: '47 µF', cin2: '10 µF', couts: ['10 µF'], cbs: '0.1 µF', cff: '47 pF', l: '2.2 µH', rh: '100 kΩ', rl: '22.1 kΩ', renh: '10 kΩ', renl: '1 MΩ',
  }),
  'sy6862f-schematic.svg': powerMux({ id: 'sy6862f', part: 'SY6862F' }),
  // Push-pull transformer drivers: the SY2A58720 (SA52731) datasheet's typical application, and the SN6501 datasheet's Figure 8-3 with its TPS76350 LDO.
  'sy2a58720-sa52731-schematic.svg': pushPullDriver({
    id: 'sy2a58720-sa52731',
    part: 'SY2A58720',
    title: 'SY2A58720 push-pull transformer driver with a rectified output',
    desc:
      'The SY2A58720 drives the primary of a centre-tapped transformer T1. The supply VIN goes to the primary centre tap and to the VCC pin, which is buffered by the capacitor C1 to ground. ' +
      'D2 (pin 3) and D1 (pin 1) go to the two ends of the primary, and the two GND pins (4 and 5) are grounded. The secondary ends feed the rectifier diodes CR1 and CR2, whose cathodes join at the output VOUT. ' +
      'The secondary centre tap is the isolated ground. The output capacitor CL and the load RL connect from VOUT to that ground.',
    vinLabel: 'VIN',
    c1: '1–10 µF',
    outCaps: [{ ref: 'CL', val: '' }],
    rl: true,
  }),
  'sn6501-schematic.svg': pushPullDriver({
    id: 'sn6501',
    part: 'SN6501',
    title: 'SN6501 push-pull transformer driver with a TPS76350 LDO on the output',
    desc:
      'The SN6501 drives the primary of a centre-tapped 1:2.2 transformer T1 from a 3.3 V supply. VIN goes to the primary centre tap and to the VCC pin, with a 10 µF capacitor C1 to ground. ' +
      'D2 (pin 3) and D1 (pin 1) go to the two ends of the primary, and the GND pins (4 and 5) are grounded. The secondary ends feed two MBR0520L Schottky diodes CR1 and CR2 whose cathodes join at VOUT, ' +
      'with a 4.7 µF capacitor C2 and a 0.1 µF capacitor C3 to the isolated ground at the secondary centre tap. VOUT feeds the IN pin of a TPS76350 LDO, whose EN pin is tied to IN, whose GND pin is on the isolated ground ' +
      'and whose OUT pin gives a regulated 5 V with a 10 µF capacitor C4.',
    vinLabel: 'VIN = 3.3 V',
    c1: '10 µF',
    ratio: '1:2.2',
    diode: 'MBR0520L',
    outCaps: [{ ref: 'C2', val: '4.7 µF' }, { ref: 'C3', val: '0.1 µF' }],
    ldo: { name: 'TPS76350', cout: '10 µF', outLabel: 'VOUT-REG = 5 V' },
    width: 1250,
  }),
  'sy22837-schematic.svg': gaNFlyback({ id: 'sy22837', part: 'SY22837' }),
  'sq38576a-schematic.svg': ssrFlybackDip7({ id: 'sq38576a', part: 'SQ38576A' }),
  'sq38576b-schematic.svg': ssrFlybackDip7({ id: 'sq38576b', part: 'SQ38576B' }),
  'sy50328-schematic.svg': ssrFlyback24w({ id: 'sy50328', part: 'SY50328/9' }),
  'sy52542-schematic.svg': srLowSide({ id: 'sy52542' }),
  'sy23435-schematic.svg': pdInterface({ id: 'sy23435' }),
  'sq52104e-schematic.svg': supplyPoweredSenseAmp({ id: 'sq52104e', part: 'SQ52104E', gain: '200 V/V' }),
  'sy70202k-schematic.svg': ssdPmicApplication({ id: 'sy70202k' }),
  'sy70202s-schematic.svg': ssdPmicApplicationS({ id: 'sy70202s' }),
  'sy70202s-esp32s3-i2c-wiring.svg': esp32s3I2cWiringS({ id: 'sy70202s-esp32s3-i2c', part: 'SY70202S' }),
  'sy70201-schematic.svg': ssdPmic70201({ id: 'sy70201' }),
  'sy205229awc-schematic.svg': usbEsdApplication({ id: 'sy205229awc', part: 'SY205229AWC' }),
  'sy205229awc-pin-connections.svg': pinConnections({ id: 'sy205229awc-pin-connections', part: 'SY205229AWC' }),
  'sy5867z-schematic.svg': dimmingInterface({ id: 'sy5867z' }),
  'sy6045b-schematic.svg': classDAmpTypical({ id: 'sy6045b' }),
  'sy60023-schematic.svg': sy60023Typical({ id: 'sy60023', part: 'SY60023 (SY6045C)' }),
  'sy24150-schematic.svg': tqfpTypical({ id: 'sy24150', part: 'SY24150', variant: '150' }),
  'sy24175d-schematic.svg': tqfpTypical({ id: 'sy24175d', part: 'SY24175D', variant: '175' }),
  'sy60023-esp32s3-i2c-wiring.svg': esp32s3I2cWiringClassD({ id: 'sy60023-esp32s3-i2c', part: 'SY60023', addrPins: ['ADDR_SEL_1', 'ADDR_SEL_2'] }),
  'sy24150-esp32s3-i2c-wiring.svg': esp32s3I2cWiringClassD({ id: 'sy24150-esp32s3-i2c', part: 'SY24150', pdn: true, addrPins: ['ADR/nFLT', 'ADR_2'], addrRes: ['ADR/nFLT'] }),
  'sy24175d-esp32s3-i2c-wiring.svg': esp32s3I2cWiringClassD({ id: 'sy24175d-esp32s3-i2c', part: 'SY24175D', pdn: true, addrPins: ['ADR/nFLT'], addrRes: ['ADR/nFLT'] }),
  'ade9078-schematic.svg': ade9078TestCircuit({ id: 'ade9078', part: 'ADE9078' }),
  '71m6511-schematic.svg': meter71m6511Basics({ id: '71m6511', part: '71M6511' }),
  'sq52201qdq-schematic.svg': powerMonitor1Ch({ id: 'sq52201qdq' }),
  'sq52212xfs-schematic.svg': powerMonitor2Ch({ id: 'sq52212xfs' }),
  'ina240-motor-schematic.svg': inlineMotorSense({ id: 'ina240-motor' }),
  'ina240-solenoid-schematic.svg': solenoidSense({ id: 'ina240-solenoid' }),
  'ina181-bidirectional-schematic.svg': ina181Bidirectional({ id: 'ina181-bidirectional' }),
  'ina190-basic-schematic.svg': ina190Basic({ id: 'ina190-basic' }),
  'tps62827-schematic.svg': tps62827Application({ id: 'tps62827' }),
  'ina300-schematic.svg': ina300Unidirectional({ id: 'ina300' }),
  'tps25944l-schematic.svg': tps25944lApplication({ id: 'tps25944l' }),
  'sy28846b-schematic.svg': sy28846bConnections({ id: 'sy28846b' }),
  'sy20834-schematic.svg': sy20834Application({ id: 'sy20834' }),
  'tps27s100b-schematic.svg': tps27s100bApplication({ id: 'tps27s100b' }),
  'sy26169-schematic.svg': syncBuckSy26169({ id: 'sy26169', part: 'SY26169' }),
  'sq52133e-schematic.svg': currentSenseAmp({ id: 'sq52133e', part: 'SQ52133E', v: { vcc: '1.8–5.5 V' } }),
  'sq52134c-schematic.svg': currentSenseAmp({ id: 'sq52134c', part: 'SQ52134C', v: { vcc: '1.8–5.5 V' } }),
  'sy24640-schematic.svg': sy24640Application({ id: 'sy24640' }),
  'sq24810-schematic.svg': sq24810Application({ id: 'sq24810' }),
  'tps259813l-schematic.svg': tps259813Reverse({ id: 'tps259813l' }),
  'sy24631-schematic.svg': sy24631Application({ id: 'sy24631' }),
  'ina301-schematic.svg': ina301Unidirectional({ id: 'ina301' }),
  'ina301-bidirectional.svg': ina301Bidirectional({ id: 'ina301-bidirectional' }),
  'tmp102-schematic.svg': temperatureSensor({
    id: 'tmp102',
    part: 'TMP102',
    addrName: 'ADD0',
    vccName: 'V+',
    supply: '1.4 V to 3.6 V',
    pullup: '5 kΩ',
    bypass: '0.01 µF',
    addrNote: 'ADD0 to GND: address 1001000',
    desc:
      'Typical connections of the six-pin TMP102 redrawn from Figure 7-1 of the TMP102 datasheet. The SDA, SCL and ALERT pins are open drain, and each has a 5 kilohm pull-up resistor to the supply rail, which is 1.4 V to 3.6 V. ' +
      'A 0.01 microfarad capacitor CBYPASS connects the V+ pin to ground. The GND pin and the ADD0 pin are connected to ground, which selects the two-wire address 1001000. SDA, SCL and ALERT go out to the two-wire host controller.',
    notes: [
      'Figure 7-1 draws 5 kΩ pull-ups and a 0.01 µF supply bypass capacitor, and gives no part numbers.',
      'It draws ADD0 tied to ground (address 1001000); the address table also allows V+, SDA or SCL.',
      'The text says a pull-up may be lower or higher than 5 kΩ but must not carry more than 3 mA.',
    ],
  }),
  'tmp102-esp32s3-i2c-wiring.svg': esp32s3I2cWiringTmp102({ id: 'tmp102-esp32s3-i2c' }),
  'tps62810-q1-schematic.svg': tps62810Application({ id: 'tps62810-q1' }),
  'tps62816-q1-schematic.svg': tps62816Application({ id: 'tps62816-q1' }),
  'sy2a23006-sa23006-schematic.svg': sy2a23006Application({ id: 'sy2a23006-sa23006' }),
  'tmp112-schematic.svg': temperatureSensor({
    id: 'tmp112',
    part: 'TMP112',
    addrName: 'ADD0',
    vccName: 'V+',
    supply: '1.4 V to 3.6 V',
    pullup: '5 kΩ',
    bypass: '0.01 µF',
    addrNote: 'ADD0 to GND: address 1001000',
    desc:
      'Typical connections of the six-pin TMP112 redrawn from Figure 8-1 of the TMP112 datasheet. The SDA, SCL and ALERT pins are open drain, and each has a 5 kilohm pull-up resistor to the supply rail, which is 1.4 V to 3.6 V. ' +
      'A 0.01 microfarad capacitor CBYPASS connects the V+ pin to ground. The GND pin and the ADD0 pin are connected to ground, which selects the two-wire address 1001000. SDA, SCL and ALERT go out to the host controller.',
    notes: [
      'Figure 8-1 draws 5 kΩ pull-ups and a 0.01 µF supply bypass capacitor, and gives no part numbers.',
      'It draws ADD0 tied to ground (address 1001000); the address table also allows V+, SDA or SCL.',
      'The layout text says to keep the SDA and ALERT pull-up current small, to avoid self-heating.',
    ],
  }),
  'sy24696-schematic.svg': temperatureSensor({
    id: 'sy24696',
    part: 'SY24696',
    addrName: 'ADDr',
    vccName: 'VCC',
    supply: '1.62 V to 3.6 V',
    pullup: '5 kΩ',
    bypass: '10 nF',
    addrNote: 'ADDr to GND: address 1001000',
    desc:
      'Application schematic of the SY24696 redrawn from Figure 1 of the datasheet. The SDA, SCL and ALERT pins are open drain, and each has a 5 kilohm pull-up resistor to the supply rail, which is 1.62 V to 3.6 V. ' +
      'A 10 nanofarad capacitor CBYPASS connects the VCC pin to ground. The GND pin and the ADDr pin are connected to ground, which selects the two-wire address 1001000. SDA, SCL and ALERT go out to the host controller.',
    notes: [
      'Figure 1 of the datasheet labels one pull-up 5 kΩ and the supply capacitor 10 nF; it gives no part numbers or ratings.',
      'The datasheet has no bill of materials; the SY24697 datasheet, for the same pinout, lists 2 kΩ and 100 nF.',
      'The drawing ties ADDr to ground; the address table also allows ADDr on VCC, SDA or SCL.',
    ],
  }),
  'sy24697-schematic.svg': temperatureSensor({
    id: 'sy24697',
    part: 'SY24697',
    addrName: 'ADDr',
    vccName: 'VCC',
    supply: '1.62 V to 3.6 V',
    pullup: '2 kΩ',
    bypass: '100 nF',
    addrNote: 'ADDr to GND: address 1001000',
    desc:
      'Application schematic of the SY24697 redrawn from the datasheet. The SDA, SCL and ALERT pins are open drain, and each has a 2 kilohm pull-up resistor to the supply rail, which is 1.62 V to 3.6 V. ' +
      'A 100 nanofarad capacitor CBYPASS connects the VCC pin to ground. The GND pin and the ADDr pin are connected to ground, which selects the two-wire address 1001000. SDA, SCL and ALERT go out to the host controller.',
    notes: [
      'The datasheet draws the pull-ups as RSDA, RSCL and RALERT, listed as R1 to R3: 2 kΩ, 0603, 1%.',
      'C1 is 100 nF, 50 V, 0603. Figure 1 of the datasheet shows 5 kΩ pull-ups and 10 nF instead.',
      'The drawing ties ADDr to ground; the address table also allows ADDr on VCC, SDA or SCL.',
    ],
  }),
  'tps63020-schematic.svg': singleInductorBuckBoost({ id: 'tps63020' }),
  'tps63020-2a-schematic.svg': singleInductorBuckBoost({ id: 'tps63020-2a', fast: true }),
  'top252-262-schematic.svg': flybackTypical({ id: 'top252-262' }),
  'top252-262-line-sense-schematic.svg': top252LineSense({ id: 'top252-262-line-sense' }),
  'top258yn-150w-schematic.svg': figure42({ id: 'top258yn-150w' }),
  'sy7m212h-sy7t231h-schematic.svg': dualPhaseCt({ id: 'sy7m212h-sy7t231h' }),
  'sy7m7xxj-schematic.svg': sy7m7xxjConnections({ id: 'sy7m7xxj' }),
  'sy21219-schematic.svg': vccBuck({
    id: 'sy21219', part: 'SY21219', vin: '4.5–30 V', vout: '5 V',
    cin1: '47 µF', cin2: '10 µF', cin3: '0.1 µF', couts: ['22 µF', '22 µF', '22 µF'], cbs: '0.1 µF', cvcc: '2.2 µF', cff: '220 pF', rff: '1 kΩ',
    l: '4.7 µH', rh: '100 kΩ', rl: '13.7 kΩ', renh: '10 kΩ', renl: '1 MΩ', rpg: '100 kΩ',
  }),
  'tps746-schematic.svg': ldoAdjustablePg({ id: 'tps746', part: 'TPS746' }),
  'tps628501-q1-schematic.svg': buckTps62850({ id: 'tps628501-q1', part: 'TPS62850x-Q1' }),
  'ads1118-schematic.svg': thermocoupleTwoChannel({ id: 'ads1118', part: 'ADS1118' }),
  'ina216-schematic.svg': supplyPoweredSenseAmp({
    id: 'ina216', part: 'INA216', gain: '25, 50, 100 or 200 V/V', rsense: '', rref: 'RSHUNT', cbypass: null, outNote: '',
    desc: 'Typical application of the INA216 current-shunt monitor, redrawn from Figure 18 of the datasheet. A shunt resistor RSHUNT sits in the high-side current path, between the supply (1.8 V to 5.5 V, which is also the common-mode voltage) and the load. ' +
      'The supply side of the shunt goes to the IN+ pin and the load side to the IN- pin. The part has no separate supply pin: IN+ also powers it. The GND pin is grounded, and the OUT pin gives the shunt voltage times the gain (25, 50, 100 or 200 V/V by version), referred to ground. The figure gives no component values and draws no bypass capacitor.',
  }),
  'ina230-schematic.svg': powerMonitor1Ch({ id: 'ina230', part: 'INA230', figs: 'Figure 8-1', cbypass: '0.1 µF' }),
  'drv8870-schematic.svg': brushedDcTypical({ id: 'drv8870', part: 'DRV8870' }),
  'drv8231a-schematic.svg': brushedDcTypical({ id: 'drv8231a', part: 'DRV8231A', ipropi: true, vm: '4.5–33 V', fig: 'Figure 8-1' }),
  'ads7953-schematic.svg': adcUnbufferedMux({ id: 'ads7953', part: 'ADS7953' }),
  'ref5025-schematic.svg': seriesRefBasic({ id: 'ref5025', part: 'REF5025' }),
  'lm4040-schematic.svg': shuntRegulator({ id: 'lm4040', part: 'LM4040' }),
  'tps7b84-q1-schematic.svg': ldoAdjustable({
    id: 'tps7b84-q1', part: 'TPS7B84-Q1',
    pins: { in: 'VI', out: 'VO', adj: 'ADJ', en: 'EN', gnd: 'GND' }, ports: { in: 'VI', out: 'VO' }, en: 'EN', shortCin: true,
    cin: { ref: 'CIN', val: '1 µF' }, cout: { ref: 'COUT', val: '10 µF' }, r1: { ref: 'R1', val: '' }, r2: { ref: 'R2', val: '' },
    desc: 'Typical application of the TPS7B84-Q1 adjustable version, redrawn from Figure 7-7 of the datasheet. The input VI feeds the VI pin (IN in the pin table) with an input capacitor CIN to ground, and the enable pin EN is driven by a separate signal. The VO pin (OUT) is the output with an output capacitor COUT to ground. The feedback divider is R1 from VO to the ADJ pin (FB in the pin table) and R2 from ADJ to ground, which set VO = 0.65 V times (1 + R1 / R2). The GND pin goes to ground. The figure has no values; the capacitor values are the ones the design example uses (1 microfarad in, 10 microfarads out). The figure also brings the ADJ node out to a terminal, which is not drawn here.',
  }),
  'sa21340pfcp-schematic.svg': ldoResetTimeout({ id: 'sa21340pfcp', part: 'SA21340PFCP' }),
  'sa21340pdad-schematic.svg': ldoEnableSwitch({ id: 'sa21340pdad', part: 'SA21340PDAD' }),
  'sy2a27352i-schematic.svg': ldoFixedWithReset({ id: 'sy2a27352i', part: 'SY2A27352I' }),
  'ina226-schematic.svg': powerMonitor1Ch({ id: 'ina226', part: 'INA226', figs: 'Figure 8-1', cbypass: '0.1 µF' }),
  'ina231-schematic.svg': powerMonitor1Ch({ id: 'ina231', part: 'INA231', figs: 'Figure 9-3', cbypass: '0.1 µF', busPin: 'BUS', busRange: '0–28 V', ncNote: 'NC (balls B2 and C2) are left floating, as the pin table says' }),
  'ina233-schematic.svg': powerMonitor1Ch({ id: 'ina233', part: 'INA233', figs: 'Figure 7-1', cbypass: '0.1 µF', busName: 'BUS', busDesc: "the bus supply (the figure labels it '5 - Bus Supply'; the design example uses 5 V)", vsText: 'VS = 2.7–5.5 V (3.3 V in the figure)' }),
  'tps22915c-schematic.svg': loadSwitchBasic({ id: 'tps22915c', part: 'TPS22915C' }),
  'lm4050-n-q1-schematic.svg': shuntRegulator({ id: 'lm4050-n-q1', part: 'LM4050-N-Q1', fig: 'Figure 8-1', cout: true }),
  'ina2227-schematic.svg': dualMonitorYbj({ id: 'ina2227', part: 'INA2227' }),
  'ina3221-schematic.svg': tripleMonitorRgv({ id: 'ina3221', part: 'INA3221' }),
  'sq52210-schematic.svg': sq52210Application({ id: 'sq52210', part: 'SQ52210' }),
  'lmr16006y-schematic.svg': buck5VLmr16006y({ id: 'lmr16006y' }),
  'rt6365-schematic.svg': buck5VRt6365({ id: 'rt6365' }),
  'tps65218d0-schematic.svg': tps65218Application({ id: 'tps65218d0' }),
  'tps2421-2-schematic.svg': tps2421Application({ id: 'tps2421-2' }),
  'tps3106k33-schematic.svg': tps3106Application({ id: 'tps3106k33' }),
  'tps3808g33-schematic.svg': tps3808Application({ id: 'tps3808g33', part: 'TPS3808G33-Q1' }),
  'tps3808g01-schematic.svg': tps3808Application({ id: 'tps3808g01', part: 'TPS3808G01-Q1', adjustable: true }),
  'sy21036-schematic.svg': syncBuck1A({ id: 'sy21036', part: 'SY21036' }),
  'sy21031-schematic.svg': asyncBuck55V({ id: 'sy21031', part: 'SY21031' }),
  'tps62745-schematic.svg': tps62745Application({ id: 'tps62745', part: 'TPS62745', variant: 'fixed-1v8' }),
  'tps62745-3v3-schematic.svg': tps62745Application({ id: 'tps62745-3v3', part: 'TPS62745', variant: 'fixed-3v3' }),
  'tps62745-2v-3v3-schematic.svg': tps62745Application({ id: 'tps62745-2v-3v3', part: 'TPS62745', variant: 'two-voltage' }),
  'ads1018-schematic.svg': thermocoupleTwoChannel({ id: 'ads1018', part: 'ADS1018' }),
  'lnk362dn-schematic.svg': adapter2w({ id: 'lnk362dn', part: 'LNK362' }),
  'lnk562dn-schematic.svg': linearReplace6v({ id: 'lnk562dn' }),
  'lnk3204-schematic.svg': buck12v({ id: 'lnk3204' }),
  'ucc27524a-schematic.svg': lowSideDriverTypical({ id: 'ucc27524a', part: 'UCC27524A' }),
  'sq33080-schematic.svg': srDriverPart({ id: 'sq33080', part: 'SQ33080' }),
  'ina199-schematic.svg': currentSenseAmp({ id: 'ina199', part: 'INA199', v: { vcc: '2.7–26 V', rsense: '', rref: 'RSHUNT', cbypass: '0.1 µF', csp: 'IN+', csn: 'IN−', vccp: 'V+' } }),
  'ucc27624-schematic.svg': interleavedBoostDriver({ id: 'ucc27624', part: 'UCC27624' }),
  'tl4050-schematic.svg': shuntRegulator({ id: 'tl4050', part: 'TL4050', fig: 'Figure 8-3' }),
  'sy24655-schematic.svg': monitorBusAtSupply({ id: 'sy24655', part: 'SY24655', supplyPort: 'IN+', loadPort: 'IN−', rshunt: '10 mΩ', rref: 'RSENSE', cbypass: '100 nF', pulls: ['1 kΩ', '1 kΩ', '10 kΩ'], busText: 'VBUS = 0–36 V', desc: `Application schematic of the SY24655 I2C power monitor, redrawn from the Application Schematic of the datasheet. A high-side shunt RSENSE (10 milliohms) lies between the IN+ and IN- terminals; the IN+ side goes to the IN+ pin and to the VBUS pin (0 to 36 V), and the IN- side to the IN- pin. `+`The VS pin takes 2.7 to 5.5 V and has a 100 nanofarad bypass capacitor CBYPASS to ground. SDA and SCL have 1 kilohm pull-ups RSDA and RSCL and the ALERT pin a 10 kilohm pull-up RALERT, all to VS. The A0 and A1 address pins are tied together and to the GND pin, which gives the I2C address 1000000.` }),
  'sa24406-schematic.svg': buck5V({ id: 'sa24406', part: 'SA24406' }),
  'sa24506-schematic.svg': buck5VSa24506({ id: 'sa24506', part: 'SA24506' }),
  'sa24404-schematic.svg': buck5VSa24404({ id: 'sa24404', part: 'SA24404' }),
  'sy26425tod-schematic.svg': asyncBuck60V({ id: 'sy26425tod', part: 'SY26425TOD' }),
  'tps82130-schematic.svg': tps82130Application({ id: 'tps82130', part: 'TPS82130' }),
  'sq76103c3-schematic.svg': sq76103c3Application({ id: 'sq76103c3' }),
  'sq76002c-schematic.svg': sq76002Application({ id: 'sq76002c' }),
  'lmz20502-schematic.svg': lmz20502Application({ id: 'lmz20502' }),
  'lmz20502-full-featured.svg': lmz20502Application({ id: 'lmz20502-full', full: true }),
  'sq76106c3-schematic.svg': sq76106c3Application({ id: 'sq76106c3' }),
  'tpsm8a29-schematic.svg': tpsm8a29Application({ id: 'tpsm8a29' }),
  'lm61460-schematic.svg': buck5VLm61460({ id: 'lm61460', part: 'LM61460' }),
  'lm61440-schematic.svg': buck5VLm61460({ id: 'lm61440', part: 'LM61440', l: '8.2 µH', lWords: '8.2 microhenry', cout: '3 × 22 µF', coutWords: 'three 22 microfarad capacitors' }),
  'lmr51603-q1-schematic.svg': buck5VLmr51603({ id: 'lmr51603-q1', part: 'LMR51603-Q1' }),
  'tlv7012-window-schematic.svg': windowComparatorTlv7021({ id: 'tlv7012-window', part: 'TLV7021' }),
  'tlv7012-hysteresis-schematic.svg': invertingHysteresisTlv7012({ id: 'tlv7012-hysteresis', part: 'TLV7012' }),
  'tpl5010-schematic.svg': nanoTimerTpl5010({ id: 'tpl5010' }),
  'sa88137-schematic.svg': alsApplication({
    id: 'sa88137',
    part: 'SA88137AS22-J00',
    vddRange: '2.5–3.6 V',
    seriesRes: '10 Ω',
    capVal: '0.1–1 µF',
    intName: 'INTn',
    pullVal: '10–100 kΩ',
    pullNote: '1.7–5.5 V',
    addrText: 'ADDR low: 0x44, high: 0x45. Never open.',
    desc:
      "Typical application of the SA88137AS22-J00 ambient light sensor, redrawn from the datasheet's Figure 1. The supply, 2.5 to 3.6 V, goes through a 10 ohm resistor R4 to the VDD pin, which has a 0.1 to 1 microfarad capacitor C1 to ground. " +
      'The INTn, SCL and SDA pins each have a pull-up resistor of 10 to 100 kilohms to VBUS, 1.7 to 5.5 V, and go to the host through net flags. The GND pin is grounded. The ADDR pin is tied to ground for the address 0x44, or to VDD for 0x45, and must not be left open.',
  }),
  'sa88137-esp32s3-i2c-wiring.svg': esp32s3I2cWiringAls({ id: 'sa88137-esp32s3-i2c', part: 'SA88137AS22-J00', intName: 'INTn', series: '10 Ω', capVal: '0.1 µF', addr: '0x44', pullup: '10 kΩ' }),
  'opt3001-q1-schematic.svg': alsApplication({
    id: 'opt3001-q1',
    part: 'OPT3001-Q1',
    vddRange: '1.6–3.6 V',
    capVal: '100 nF',
    intName: 'INT',
    pullVal: '10 kΩ',
    pullNote: 'VDD to 5.5 V',
    addrText: ['ADDR to GND: 0x44', 'to VDD 0x45, SDA 0x46, SCL 0x47'],
    desc:
      "Typical application of the OPT3001-Q1 ambient light sensor, redrawn from the datasheet's Figure 8-1. The supply, 1.6 to 3.6 V, goes to the VDD pin, which has a 100 nanofarad bypass capacitor C1 to ground (the value is from the datasheet's text; the figure shows none). " +
      'The INT, SCL and SDA pins each have a 10 kilohm pull-up resistor to a bus supply between VDD and 5.5 V, and go to the host through net flags. The GND pin is grounded. The ADDR pin is tied to ground, which selects the address 0x44; tied to VDD, SDA or SCL it selects 0x45, 0x46 or 0x47.',
  }),
  'opt4001-schematic.svg': alsApplication({
    id: 'opt4001',
    part: 'OPT4001',
    vddRange: '1.6–3.6 V',
    capVal: '100 nF',
    intName: 'INT',
    pullVal: '10 kΩ',
    pullNote: '1.6–5 V (VIO in the figure)',
    addrText: ['ADDR to GND: 0x44', 'to VDD 0x45, SDA 0x46 (SCL: see notes)', 'INT and ADDR: SOT-5X3 only'],
    desc:
      "Typical application of the OPT4001 ambient light sensor, redrawn from the datasheet's Figure 9-1. The supply, 1.6 to 3.6 volts, goes to the VDD pin, which has a 100 nanofarad bypass capacitor C1 to ground. " +
      'The INT, SCL and SDA pins each have a 10 kilohm pull-up resistor to a bus supply of 1.6 to 5 volts and go to the host through net flags; INT and ADDR exist only on the SOT-5X3 package, and the PicoStar package has only VDD, GND, SCL and SDA. The GND pin is grounded. The ADDR pin, drawn tied to ground here, is "short or open" in the datasheet figure: to ground it selects the address 0x44, to VDD 0x45 and to SDA 0x46.',
  }),
  // Figure 8-1 of the OPT4001-Q1 (SBOSA93E, page 37): the dashed "Short or Open" bracket joins the VDD rail and the VIO pull-up rail (VIO may be VDD or a separate supply), and ADDR is drawn grounded.
  'opt4001-q1-schematic.svg': alsApplication({
    id: 'opt4001-q1',
    part: 'OPT4001-Q1',
    vddRange: '1.6–3.6 V',
    capVal: '100 nF',
    intName: 'INT',
    pullVal: '10 kΩ',
    pullNote: '1.6–5 V (VIO in the figure)',
    addrText: ['ADDR to GND: 0x44', 'to VDD 0x45, SDA 0x46, SCL 0x47', 'INT and ADDR: USON-6 only'],
    desc:
      "Typical application of the OPT4001-Q1 ambient light sensor, redrawn from the datasheet's Figure 8-1. The supply, 1.6 to 3.6 volts, goes to the VDD pin, which has a 100 nanofarad bypass capacitor C1 to ground. " +
      'The INT, SCL and SDA pins each have a 10 kilohm pull-up resistor to a bus supply of 1.6 to 5 volts (VIO in the figure) and go to the host through net flags; a dashed link marked "short or open" joins the VDD supply and the VIO supply, so they may be one rail or two. INT and ADDR exist only on the USON-6 package, and the PicoStar package has only VDD, GND, SCL and SDA. The GND pin is grounded. The ADDR pin is drawn tied to ground, which selects the address 0x44; tied to VDD, SDA or SCL it selects 0x45, 0x46 or 0x47.',
  }).add('<line class="sch-w" x1="140" y1="140" x2="140" y2="60" stroke-dasharray="4 3"/>').add('<line class="sch-w" x1="140" y1="60" x2="480" y2="60" stroke-dasharray="4 3"/>').dot(140, 140).text(300, 52, 'Short or Open', { cls: 'sch-val', anchor: 'middle' }),
  'opt3001-q1-esp32s3-i2c-wiring.svg': esp32s3I2cWiringAls({ id: 'opt3001-q1-esp32s3-i2c', part: 'OPT3001-Q1', intName: 'INT', capVal: '100 nF', addr: '0x44', pullup: '10 kΩ' }),
  'sq52206-schematic.svg': monitorBusAtSupply({ id: 'sq52206', part: 'SQ52206', supplyPort: 'IN+', loadPort: 'IN−', rshunt: '10 mΩ', rref: 'RSENSE', cbypass: '100 nF', pulls: ['1 kΩ', '1 kΩ', '10 kΩ'], busText: 'VBUS = 0–120 V', desc: `Application schematic of the SQ52206 I2C power monitor, redrawn from Figure 10 of the datasheet. A high-side shunt RSENSE (10 milliohms) lies between the IN+ and IN- terminals; the IN+ side goes to the IN+ pin and to the VBUS pin, and the IN- side to the IN- pin. `+`The VS pin takes 2.7 to 5.5 V and has a 100 nanofarad bypass capacitor CBYPASS to ground. SDA and SCL have 1 kilohm pull-ups RSDA and RSCL and the ALERT pin a 10 kilohm pull-up RALERT, all to VS. The A0 and A1 address pins and the GND pin are tied to ground, which gives the I2C address 1000000.` }),
  'ina238-schematic.svg': monitorBusAtSupply({ id: 'ina238', part: 'INA238', supplyPort: 'BATT', loadPort: 'LOAD', rshunt: '', rref: 'RSHUNT', cbypass: '100 nF', pulls: ['10 kΩ', '10 kΩ', '10 kΩ'], busText: 'VBUS = 48 V', desc: `High-side sensing application of the INA238 power monitor, redrawn from Figure 7-2 of the datasheet. A shunt RSHUNT lies between a 48 V battery (the IN+ side) and the load, which the figure draws as a changeover to a load or a charger; the battery side of the shunt goes to the IN+ pin and to the VBUS pin and the load side to the IN- pin. `+`The VS pin takes 2.7 to 5.5 V and has a 100 nanofarad bypass capacitor to ground. SCL, SDA and ALERT have 10 kilohm pull-ups to VS (the figure draws three). The A0 and A1 address pins and the GND pin are tied to ground, which gives the I2C address 0x40. The figure's changeover switch is drawn as a single load connection, and the figure gives no value for the shunt.` }),
  'sy6370a-schematic.svg': voltageMonitor({ id: 'sy6370a', part: 'SY6370A' }),
  'sq24370f-schematic.svg': voltageMonitor({ id: 'sq24370f', part: 'SQ24370F', pullup: true }),
  'sy6884-schematic.svg': ovpSwitch({ id: 'sy6884' }),
  'sq76001-schematic.svg': builtInInductorBuck({ id: 'sq76001' }),
  'sq76101-schematic.svg': sq76101Application({ id: 'sq76101' }),
  'sy6976-schematic.svg': sy6976Application({ id: 'sy6976' }),
  'sy21664b-schematic.svg': sy21664bTypical({ id: 'sy21664b' }),
  'sy28892z-schematic.svg': sy28892zTypical({ id: 'sy28892z' }),
  'tps2553-schematic.svg': tps2553UsbSwitch({ id: 'tps2553' }),
  'sq27000sxc-schematic.svg': sq27000sxcBuck({ id: 'sq27000sxc' }),
  'ucc27211-schematic.svg': ucc27211Typical({ id: 'ucc27211' }),
  'sq52912-schematic.svg': sq52912Application({ id: 'sq52912' }),
  'sy20489c-schematic.svg': boostBypass({ id: 'sy20489c' }),
  'sy20814-schematic.svg': smallLoadSwitch({ id: 'sy20814', part: 'SY20814', ctrl: 'EN', vin: '1.05–1.95 V', cap: '1 µF', r1: '100 kΩ', source: 'the datasheet\'s schematic and parts list (page 6)' }),
  'sy20806a-schematic.svg': smallLoadSwitch({ id: 'sy20806a', part: 'SY20806A', ctrl: 'EN', vin: '1.05–5.5 V', cap: '1 µF', r1: '1 MΩ', source: 'the datasheet\'s application schematic (page 8)' }),
  'sy20815-schematic.svg': smallLoadSwitch({ id: 'sy20815', part: 'SY20815A/B', ctrl: 'ON', vin: '1.8–5.5 V', cap: '4.7 µF', source: 'the datasheets\' schematic diagrams' }),
  'sy20111-schematic.svg': fixedBuck({ id: 'sy20111' }),
  'sy80053b-schematic.svg': compactBuck({
    id: 'sy80053b', part: 'SY80053B', vin: '2.5–5.5 V', vout: '1.8 V', bs: false, rpg: '100 kΩ',
    cin1: '47 µF', cin2: '10 µF', couts: ['10 µF'], cff: '22 pF', l: '0.47 µH', rh: '100 kΩ', rl: '33.2 kΩ', renh: '10 kΩ', renl: '1 MΩ',
  }),
  'sy20213b-schematic.svg': modeSelectBuck({ id: 'sy20213b' }),
  'sq28003a-schematic.svg': compactBuck({
    id: 'sq28003a', part: 'SQ28003A', vin: '2.5–5.5 V', vout: '1.8 V', bs: false, rpg: '100 kΩ',
    cin1: '47 µF', cin2: '10 µF', couts: ['22 µF'], cff: '220 pF', l: '0.47 µH', rh: '100 kΩ', rl: '49.9 kΩ', renh: '10 kΩ', renl: '1 MΩ',
  }),
  'sy26023-schematic.svg': compactBuck({
    id: 'sy26023', part: 'SY26023', vin: '2.5–5.5 V', vout: '1.8 V', bs: false, rpg: '100 kΩ', enPort: 'EN',
    cin1: null, cin2: '4.7 µF', couts: ['22 µF'], cff: '120 pF', l: '0.47 µH', rh: '200 kΩ', rl: '100 kΩ',
  }),
  'sy26083-schematic.svg': compactBuck({
    id: 'sy26083', part: 'SY26083', vin: '2.5–5.5 V', vout: '1.8 V', bs: false, rpg: '100 kΩ',
    cin1: null, cin2: '10 µF', couts: ['10 µF', '10 µF'], cff: '220 pF', l: '0.47 µH', rh: '100 kΩ', rl: '49.9 kΩ', renh: '10 kΩ', renl: '1 MΩ',
  }),
  'sy26084-schematic.svg': compactBuck({
    id: 'sy26084', part: 'SY26084', vin: '2.5–5.5 V', vout: '1.8 V', bs: false, rpg: '100 kΩ', enPort: 'EN',
    cin1: null, cin2: '4.7 µF', couts: ['22 µF'], cff: '120 pF', l: '0.33 µH', rh: '200 kΩ', rl: '100 kΩ',
  }),
  'sy205280dxd-schematic.svg': usbcSuperSpeed({ id: 'sy205280dxd' }),
  'syt22u05dxd-schematic.svg': singleLine({ id: 'syt22u05dxd' }),
  'sy205221dwc-schematic.svg': singleLine({ id: 'sy205221dwc', part: 'SY205221DWC', page: 4 }),
  'sy205237dvd-schematic.svg': fourLine({ id: 'sy205237dvd' }),
  'sy205213dxd-schematic.svg': usbcAllData({ id: 'sy205213dxd' }),
  'sy24108-btl-schematic.svg': sy24108Application({ id: 'sy24108-btl' }),
  'sy24108-pbtl-schematic.svg': sy24108Application({ id: 'sy24108-pbtl', mono: true }),
  'sy6982q-schematic.svg': sy6982qApplication({ id: 'sy6982q' }),
  'tpd1e0b04-usbc-schematic.svg': tpd1e0b04Usbc({ id: 'tpd1e0b04-usbc' }),
  'tpd1e0b04-antenna-schematic.svg': tpd1e0b04Antenna({ id: 'tpd1e0b04-antenna' }),
  'tpd1e05u06-schematic.svg': tpd1e05u06Hdmi({ id: 'tpd1e05u06' }),
  'esd752-schematic.svg': esd752Can({ id: 'esd752' }),
  'sy64912-schematic.svg': sy64912Application({ id: 'sy64912' }),
  'sy64912-esp32s3-i2c-wiring.svg': esp32s3I2cWiringSy64912({ id: 'sy64912-wiring' }),
  'tmp139-schematic.svg': tmp139Application({ id: 'tmp139' }),
  'tmp139-esp32s3-i2c-wiring.svg': esp32s3I2cWiringTmp139({ id: 'tmp139-wiring' }),
  'sy24621-csp-schematic.svg': gaugeApplication({ id: 'sy24621-csp', part: 'SY24621', pkg: 'csp', figure: 1, ntc: '103-AT', clamp: 'VSS' }),
  'sy24621-dfn-schematic.svg': gaugeApplication({ id: 'sy24621-dfn', part: 'SY24621', pkg: 'dfn', figure: 2, ntc: '103-AT', clamp: 'VSS', gpio1Pullup: false }),
  'sy24621-esp32s3-i2c-wiring.svg': esp32s3I2cWiringGauge({ id: 'sy24621-w', part: 'SY24621' }),
  'sy62510-csp-schematic.svg': gaugeApplication({ id: 'sy62510-csp', part: 'SY62510', pkg: 'csp', figure: 1, ntc: 'NTC', clamp: 'PACK−' }),
  'sy62510-dfn-schematic.svg': gaugeApplication({ id: 'sy62510-dfn', part: 'SY62510', pkg: 'dfn', figure: 2, ntc: 'NTC', clamp: 'PACK−', gpio1Pullup: true }),
  'sy62510-esp32s3-i2c-wiring.svg': esp32s3I2cWiringGauge({ id: 'sy62510-w', part: 'SY62510' }),
  'sy20744b-schematic.svg': sy20744bApplication({ id: 'sy20744b' }),
  'sy20744b-esp32s3-i2c-wiring.svg': esp32s3I2cWiringSy20744b({ id: 'sy20744b-w' }),
  'mpq8633b-schematic.svg': mpq8633bApplication({ id: 'mpq8633b' }),
  'mpq8633a-schematic.svg': mpq8633bApplication({ id: 'mpq8633a', part: 'MPQ8633A', rating: '12 A' }),
  'rs53319l-schematic.svg': rs53319Application({ id: 'rs53319l', part: 'RS53319L' }),
  'tps548b28-schematic.svg': tps548b28Application({ id: 'tps548b28' }),
  'sy26171-schematic.svg': syncBuckSy26171({ id: 'sy26171', part: 'SY26171' }),
  'tle8386-2el-schematic.svg': tle8386Boost({ id: 'tle8386-2el' }),
  'sy2a29303-schematic.svg': sy2a29303Boost({ id: 'sy2a29303' }),
  'vnh7070as-schematic.svg': vnh7070asApplication({ id: 'vnh7070as' }),
  'ncv8871-schematic.svg': ncv8871Boost({ id: 'ncv8871' }),
  'tps61288-schematic.svg': tps61288Application({ id: 'tps61288' }),
  'tps552872-schematic.svg': tps552872Application({ id: 'tps552872' }),
  'sy20019-schematic.svg': sy20019Application({ id: 'sy20019' }),
  'drv883x-schematic.svg': drv883xApplication({ id: 'drv883x' }),
  'lm5017-schematic.svg': lm5017Application({ id: 'lm5017' }),
  'lmz21701-schematic.svg': lmz21701Application({ id: 'lmz21701' }),
  'tpa313xd2-schematic.svg': tpa313xd2Application({ id: 'tpa313xd2' }),
  'tas5805m-schematic.svg': tas5805mApplication({ id: 'tas5805m' }),
  'tps22925c-schematic.svg': tps22925Application({ id: 'tps22925c' }),
  'tlp3483-schematic.svg': tlp3483TestCircuit({ id: 'tlp3483' }),
  'sq93482-schematic.svg': sq93482Typical({ id: 'sq93482' }),
  'sy21052-schematic.svg': sy21052Buck({ id: 'sy21052' }),
  'drv8701-schematic.svg': drv8701Typical({ id: 'drv8701' }),
  'sa52106-schematic.svg': sa52106Typical({ id: 'sa52106' }),
  'sa52902-schematic.svg': sa52902Typical({ id: 'sa52902' }),
  'drv8906-q1-schematic.svg': drv8906Application({ id: 'drv8906-q1' }),
  'drv8706-q1-schematic.svg': drv8706Application({ id: 'drv8706-q1' }),
  'sy26147-schematic.svg': sy26147Application({ id: 'sy26147' }),
  'sq52132-schematic.svg': senseAmp5({ id: 'sq52132', part: 'SQ52132', vs: '2.7 V to 5.5 V', rsense: '10 mΩ', cbypass: '100 nF', gain: '100', note1: 'RSENSE 10 mΩ and CBYPASS 100 nF are the values of the datasheet application figure (Figure 4).' }),
  'ina281-schematic.svg': senseAmp5({ id: 'ina281', part: 'INA281A2', vs: '2.7 V to 20 V', vsNote: '5 V in the example', rsense: '50 mΩ', cbypass: '100 nF', gain: '50', note1: 'INA281A2 (gain 50, pinout A) with RSENSE 50 mΩ and a 5 V supply, the values of Table 7-3.', note2: 'Figure 7-2 draws the same circuit with no values; the 100 nF bypass capacitor is the datasheet’s layout recommendation.' }),
  'tps56c215-schematic.svg': tps56c215Application({ id: 'tps56c215' }),
  'drv8243-q1-schematic.svg': drv8243Hw({ id: 'drv8243-q1' }),
  'sa52280-schematic.svg': sa52280Application({ id: 'sa52280', variant: 'spi' }),
  'sa52280b-schematic.svg': sa52280Application({ id: 'sa52280b', variant: 'hw' }),
  'ltc2944-schematic.svg': senseGaugeApp({ id: 'ltc2944', part: 'LTC2944', plus: 'SENSE+', minus: 'SENSE−', alert: 'ALCC', rsense: '50 mΩ', range: '3.6 V to 60 V', figure: 'the Typical Application figure (page 1)', source: 'LTC2944 Typical Application, page 1: 3.3 V host, three 2 kΩ pull-ups, RSENSE 50 mΩ, 1 A load.' }),
  'ltc2944-esp32s3-i2c-wiring.svg': senseGaugeWiring({ id: 'ltc2944-esp32s3-i2c', part: 'LTC2944', plus: 'SENSE+', minus: 'SENSE−', alert: 'ALCC', supply: '3.6–60 V', rsense: '50 mΩ' }),
  'sa59202-schematic.svg': senseGaugeApp({ id: 'sa59202', part: 'SA59202', plus: 'CSP', minus: 'CSN', alert: 'ALRT', rsense: 'RSNS', range: '3.6 V to 25 V', figure: 'Figure 1', source: 'SA59202 Figure 1 (page 1): the datasheet gives no value for RSNS; the host runs at 3.3 V with three 2 kΩ pull-ups.' }),
  'sa59202-esp32s3-i2c-wiring.svg': senseGaugeWiring({ id: 'sa59202-esp32s3-i2c', part: 'SA59202', plus: 'CSP', minus: 'CSN', alert: 'ALRT', supply: '3.6–25 V', rsense: '50 mΩ' }),
  'sy69410b-schematic.svg': tcpcApplication({ id: 'sy69410b' }),
  'sy69410b-esp32s3-i2c-wiring.svg': tcpcWiring({ id: 'sy69410b-esp32s3-i2c' }),
  'sy21643-schematic.svg': sy21643Application({ id: 'sy21643' }),
  'drv10983-schematic.svg': drv10983Application({ id: 'drv10983' }),
  'sy2a29302-schematic.svg': sy2a29302Boost({ id: 'sy2a29302', part: 'SY2A29302' }),
  'ina183-schematic.svg': ina183Server({ id: 'ina183' }),
  'sq95101c1aat-schematic.svg': sq95101Sot23({ id: 'sq95101c1aat' }),
  'sy89456-schematic.svg': sy89456Buck({ id: 'sy89456' }),
  'esp32-s3-wroom-1-n8-schematic.svg': wroom1Peripherals({ id: 'esp32-s3-wroom-1-n8', part: 'ESP32-S3-WROOM-1-N8' }),
  'esp32-s3-wroom-1-n16-schematic.svg': wroom1Peripherals({ id: 'esp32-s3-wroom-1-n16', part: 'ESP32-S3-WROOM-1-N16' }),
  'esp32-s3-wroom-1-n16r8-schematic.svg': wroom1Peripherals({ id: 'esp32-s3-wroom-1-n16r8', part: 'ESP32-S3-WROOM-1-N16R8' }),
  'esp32-s3-wroom-1u-n8r8-schematic.svg': wroom1Peripherals({ id: 'esp32-s3-wroom-1u-n8r8', part: 'ESP32-S3-WROOM-1U-N8R8' }),
};

for (const [name, sheet] of Object.entries(designs)) {
  writeFileSync(out(name), sheet.toString() + '\n');
  console.log('wrote', name);
}
