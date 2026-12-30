---
manufacturer: Texas Instruments
family: TPS3808Gxx-Q1
part: TPS3808Gxx-Q1
category: supervisor
summary: "Automotive voltage supervisor: 0.5% typical threshold, 2.4 µA, reset delay 1.25 ms to 10 s, manual reset, open-drain RESET. Adjustable from 0.405 V (G01) or fixed at 1.12 to 4.65 V."
abstract: "A family of eight AEC-Q100 qualified supervisory circuits that watch one voltage and hold an open-drain, active-low RESET output low until it has stayed above a threshold for a programmable time. The G01 is adjustable: a divider on SENSE sets the threshold from a 0.405 V reference, so it can watch any rail down to about 0.4 V. The G12, G125, G15, G18, G30, G33 and G50 have the divider inside and trip at 1.12, 1.16, 1.4, 1.67, 2.79, 3.07 and 4.65 V, for rails of 1.2, 1.25, 1.5, 1.8, 3, 3.3 and 5 V. The reset delay is 20 ms with CT open, 300 ms with CT tied to VDD through a resistor, or from 1.25 ms to 10 s with a capacitor on CT. A manual reset input MR, active low with an internal 90 kΩ pull-up, forces RESET low and can chain several supervisors. The threshold is accurate to 0.5% typical (±1.5% or ±2% over temperature depending on version), the supply current is 2.4 µA typical, and the supply range is 1.8 to 6.5 V. SOT-23-6 for every version, WSON-6 for the G01 only; −40 to 125 °C."
status: active
packages:
- SOT-23-6 (DBV)
- WSON-6 (DRV)
specs:
  vin_min_v: 1.8
  vin_max_v: 6.5
  iq_ua: 2.4
  topology: Supervisory circuit with programmable reset delay, manual reset and open-drain active-low RESET
  extra:
  - label: Versions
    value: TPS3808G01-Q1 (adjustable, 0.405 V) and the fixed G12, G125, G15, G18, G30, G33 and G50 (thresholds 1.12, 1.16, 1.4, 1.67, 2.79, 3.07 and 4.65 V); one datasheet covers all eight
  - label: Threshold accuracy
    value: G01 ±1% typical, ±2% maximum; fixed versions ±0.5% typical, ±1.5% maximum (VIT up to 3.3 V) or ±1% typical, ±2% maximum (above 3.3 V), over −40 to 125 °C
  - label: Hysteresis
    value: 1.5% of VIT typical, 3% maximum (G01); 1% typical, 2% maximum for the fixed versions over −40 to 85 °C
  - label: Reset delay
    value: 20 ms typical with CT open, 300 ms typical with CT tied to VDD, 1.25 ms to 10 s with a capacitor; ±40% spread in the table
  - label: Output
    value: Open-drain RESET, active low; VOL 0.4 V maximum at 1 mA; pull-up of 10 kΩ to 1 MΩ and up to 7 V; leakage 300 nA maximum
  - label: Manual reset
    value: MR active low, 0.3 × VDD low and 0.7 × VDD high; internal pull-up to VDD of 90 kΩ typical (70 kΩ minimum), so it can be left open
  - label: Qualification
    value: AEC-Q100 (the datasheet's feature list); ESD HBM ±2000 V
  - label: Ordering
    value: Nine orderables, all active, 3000 per reel; DBV in MSL 1 and DRV in MSL 2 (10 Nov 2025 addendum)
features:
- AEC-Q100 qualified, −40 to 125 °C
- 1.8–6.5 V supply; 2.4 µA typical, 5 µA maximum
- Threshold accuracy 0.5% typical; adjustable (G01) down to 0.405 V or fixed 1.12–4.65 V
- Reset delay set by one capacitor, 1.25 ms to 10 s; 20 ms or 300 ms without one
- Manual reset input MR with internal pull-up; MR and RESET can be chained between supervisors
- Open-drain active-low RESET, valid down to 0.8 V supply
- Hysteresis on SENSE; input leakage ±25 nA (G01)
- SOT-23-6 (all versions) and WSON-6 (G01 only)
spec_groups:
- title: Supply and output
  items:
  - label: Supply voltage VDD
    value: 1.8–6.5 V (absolute maximum −0.3 to 7 V)
  - label: Supply current
    value: 2.4 µA typical, 5 µA maximum at 3.3 V; 2.7 µA typical, 6 µA maximum at 6.5 V (RESET not asserted, MR, RESET and CT open)
  - label: Output low VOL
    value: 0.3 V maximum at 0.4 mA (VDD 1.3 to 1.8 V); 0.4 V maximum at 1 mA (VDD 1.8 to 6.5 V)
  - label: Power-up reset voltage
    value: "0.8 V maximum: the lowest supply at which RESET becomes active (VOL 0.2 V maximum at 15 µA, supply rising at 15 µs/V or slower)"
  - label: RESET leakage
    value: 300 nA maximum with RESET at 6.5 V and not asserted
  - label: RESET and the other pins
    value: RESET, MR and SENSE −0.3 to 7 V; RESET sink current 5 mA maximum; CT −0.3 V to VDD + 0.3 V
- title: Threshold and SENSE
  items:
  - label: G01 threshold
    value: 0.405 V nominal; −2% / ±1% / +2% (minimum / typical / maximum); VIT = (1 + R1 ÷ R2) × 0.405
  - label: Fixed versions, up to 3.3 V
    value: −1.5% / ±0.5% / +1.5% over −40 to 125 °C; ±1.25% maximum over −40 to 85 °C
  - label: Fixed versions, above 3.3 V (G50)
    value: −2% / ±1% / +2% over −40 to 125 °C; ±1.5% maximum over −40 to 85 °C (typical ±0.5%)
  - label: Hysteresis
    value: G01 1.5% typical, 3% maximum; −40 to 85 °C 1% typical, 2% maximum; a third row with no condition printed gives 1% typical, 2.5% maximum
  - label: SENSE input current
    value: G01 ±25 nA; fixed versions 1.7 µA typical at 6.5 V (internal divider)
  - label: Response
    value: SENSE to RESET 20 µs typical (VIH 1.05 × VIT, VIL 0.95 × VIT); minimum SENSE pulse width 20 µs
  - label: Pin capacitance
    value: 5 pF on CT and on the other pins
- title: Delay and manual reset
  items:
  - label: Delay, CT open
    value: 12 / 20 / 28 ms (minimum / typical / maximum)
  - label: Delay, CT tied to VDD
    value: 180 / 300 / 420 ms
  - label: Delay, CT = 100 pF
    value: 0.75 / 1.25 / 1.75 ms
  - label: Delay, CT = 180 nF
    value: 0.7 / 1.2 / 1.7 s
  - label: Delay equation
    value: Delay (s) = CT (nF) ÷ 175 + 0.5 ms; a 220 nA source charges CT to 1.23 V; CT must be 100 pF or more to be recognised
  - label: MR logic levels
    value: VIL 0 to 0.3 × VDD, VIH 0.7 × VDD to VDD
  - label: MR to RESET
    value: 150 ns typical; minimum MR pulse 0.001 µs as printed
  - label: MR pull-up
    value: 70 kΩ minimum, 90 kΩ typical, to VDD
- title: Ratings, thermal and package
  items:
  - label: Temperature
    value: Operating junction −40 to 125 °C; junction maximum 150 °C; storage −65 to 150 °C
  - label: ESD
    value: HBM ±2000 V on all; CDM ±500 V (±1000 V on the G125 in DBV); machine model ±50 V on the G125 DBV and G01 DRV
  - label: Thermal, DBV / DRV
    value: θJA 180.9 / 178.1, θJC(top) 117.8 / 95.6, θJB 27.8 / 135, ψJT 18.9 / 6.3, ψJB 27.3 / 136.6 °C/W; θJC(bottom) 7.3 °C/W on the DRV
  - label: Package
    value: SOT-23-6 (DBV0006A), body 2.75–3.05 × 1.45–1.75 mm, 1.45 mm maximum height, 0.95 mm pitch; WSON-6 (DRV0006A), body 1.9–2.1 mm square, 0.7–0.8 mm high, 0.65 mm pitch, exposed pad 1.0 × 1.6 mm
  - label: Tape and reel
    value: 3000 per reel; SOT-23 on a 179 mm reel (3.2 × 3.2 × 1.4 mm pockets, 8 mm tape), WSON on a 180 mm reel (2.3 × 2.3 × 1.15 mm)
design_tables:
- title: Orderables (calculated thresholds)
  note: Part numbers, nominal rails and typical thresholds are from the datasheet's device comparison table and the 10 November 2025 addendum; the VIT range column is calculated here from the accuracy rows (±1.5% up to 3.3 V, ±2% above, G01 ±2%).
  columns:
  - Orderable
  - Monitors
  - Threshold VIT, typical
  - VIT over −40 to 125 °C (calculated)
  - Package
  - Top marking
  rows:
  - - TPS3808G01QDBVRQ1
    - Set by R1 and R2
    - 0.405 V
    - 0.397–0.413 V (−2% to +2%)
    - SOT-23-6 (DBV)
    - BAZ
  - - TPS3808G01QDRVRQ1
    - Set by R1 and R2
    - 0.405 V
    - 0.397–0.413 V (−2% to +2%)
    - WSON-6 (DRV)
    - PSJQ
  - - TPS3808G12QDBVRQ1
    - 1.2 V
    - 1.12 V
    - 1.103–1.137 V (±1.5%)
    - SOT-23-6 (DBV)
    - CEM
  - - TPS3808G125QDBVRQ1
    - 1.25 V
    - 1.16 V
    - 1.143–1.177 V (±1.5%)
    - SOT-23-6 (DBV)
    - EQ125 or QWZ
  - - TPS3808G15QDBVRQ1
    - 1.5 V
    - 1.4 V
    - 1.379–1.421 V (±1.5%)
    - SOT-23-6 (DBV)
    - OFV
  - - TPS3808G18QDBVRQ1
    - 1.8 V
    - 1.67 V
    - 1.645–1.695 V (±1.5%)
    - SOT-23-6 (DBV)
    - OBZ
  - - TPS3808G30QDBVRQ1
    - 3 V
    - 2.79 V
    - 2.748–2.832 V (±1.5%)
    - SOT-23-6 (DBV)
    - AVP
  - - TPS3808G33QDBVRQ1
    - 3.3 V
    - 3.07 V
    - 3.024–3.116 V (±1.5%)
    - SOT-23-6 (DBV)
    - AVQ
  - - TPS3808G50QDBVRQ1
    - 5 V
    - 4.65 V
    - 4.557–4.743 V (±2%)
    - SOT-23-6 (DBV)
    - CEL
- title: Threshold window and rail tolerance (calculated)
  note: "Calculated here from the typical threshold and the accuracy rows: ±1.5% for thresholds up to 3.3 V and ±2% for the G50 over −40 to 125 °C, ±1.25% and ±1.5% over −40 to 85 °C. \"Never trips\" is how far the rail may sag below nominal before the highest possible threshold is reached; \"always trips\" is the drop at which even the lowest threshold has been passed. Release is VIT plus 1% typical hysteresis, and with the highest threshold plus 2%. The 2% is the −40 to 85 °C row; another row prints 2.5% with no condition."
  columns:
  - Version
  - Rail
  - VIT typical
  - VIT, −40 to 125 °C
  - VIT, −40 to 85 °C
  - Rail droop that never trips
  - Rail drop that always trips
  - Release, typical
  - Release, highest
  rows:
  - - G12
    - 1.2 V
    - 1.12 V
    - 1.103–1.137 V
    - 1.106–1.134 V
    - 5.3%
    - 8.1%
    - 1.131 V
    - 1.160 V
  - - G125
    - 1.25 V
    - 1.16 V
    - 1.143–1.177 V
    - 1.145–1.174 V
    - 5.8%
    - 8.6%
    - 1.172 V
    - 1.201 V
  - - G15
    - 1.5 V
    - 1.4 V
    - 1.379–1.421 V
    - 1.383–1.417 V
    - 5.3%
    - 8.1%
    - 1.414 V
    - 1.449 V
  - - G18
    - 1.8 V
    - 1.67 V
    - 1.645–1.695 V
    - 1.649–1.691 V
    - 5.8%
    - 8.6%
    - 1.687 V
    - 1.729 V
  - - G30
    - 3 V
    - 2.79 V
    - 2.748–2.832 V
    - 2.755–2.825 V
    - 5.6%
    - 8.4%
    - 2.818 V
    - 2.888 V
  - - G33
    - 3.3 V
    - 3.07 V
    - 3.024–3.116 V
    - 3.032–3.108 V
    - 5.6%
    - 8.4%
    - 3.101 V
    - 3.178 V
  - - G50
    - 5 V
    - 4.65 V
    - 4.557–4.743 V
    - 4.580–4.720 V
    - 5.1%
    - 8.9%
    - 4.697 V
    - 4.838 V
- title: Reset delay against CT (calculated)
  note: "Calculated here from Equation 1: delay = CT ÷ 175 nF/s + 0.5 ms. The last column applies the ±40% spread of the electrical table (0.75 to 1.75 ms around 1.25 ms; 0.7 to 1.7 s around 1.2 s) to the equation's value, which is our estimate. The equation gives 1.07 ms at 100 pF and 1.03 s at 180 nF, about 14% below the table's typicals (see Datasheet notes)."
  columns:
  - CT
  - Delay (Equation 1)
  - With the table's ±40% spread
  rows:
  - - 100 pF
    - 1.07 ms
    - 643 µs–1.5 ms
  - - 1 nF
    - 6.21 ms
    - 3.73 ms–8.7 ms
  - - 10 nF
    - 57.6 ms
    - 34.6 ms–80.7 ms
  - - 47 nF
    - 269 ms
    - 161 ms–377 ms
  - - 100 nF
    - 572 ms
    - 343 ms–801 ms
  - - 180 nF
    - 1.03 s
    - 617 ms–1.44 s
  - - 1 µF
    - 5.71 s
    - 3.43 s–8 s
  - - 1.75 µF
    - 10 s
    - 6 s–14 s
- title: CT for a target delay (calculated)
  note: Calculated here by solving Equation 1 for CT and taking the nearest E12 value; the last column is the delay that value gives.
  columns:
  - Target delay
  - CT from Equation 1
  - Nearest E12
  - Delay with it
  rows:
  - - 10 ms
    - 1.66 nF
    - 1.8 nF
    - 10.8 ms
  - - 100 ms
    - 17.4 nF
    - 18 nF
    - 103 ms
  - - 200 ms
    - 34.9 nF
    - 33 nF
    - 189 ms
  - - 500 ms
    - 87.4 nF
    - 82 nF
    - 469 ms
  - - 1 s
    - 175 nF
    - 180 nF
    - 1.03 s
  - - 10 s
    - 1.75 µF
    - 1.8 µF
    - 10.3 s
- title: TPS3808G01 divider for R2 = 100 kΩ (calculated)
  note: "Calculated here: R1 = R2 × (VIT ÷ 0.405 − 1), rounded to the nearest E96 value. The divider current is VIT ÷ (R1 + R2). The shift is ±25 nA (the SENSE leakage) × R1, referred to VIT. The last column combines the reference limits (−2% to +2%), 1% resistors and that leakage, our worst case; the percentages are against the actual VIT."
  columns:
  - Wanted VIT
  - R1 (R2 = 100 kΩ)
  - Actual VIT
  - Divider current
  - Shift from ±25 nA at SENSE
  - Window with 1% resistors and the reference
  rows:
  - - 0.9 V
    - 121 kΩ
    - 0.895 V
    - 4.05 µA
    - ±3.0 mV
    - 0.865–0.926 V (−3.4% / +3.5%)
  - - 1.2 V
    - 196 kΩ
    - 1.199 V
    - 4.05 µA
    - ±4.9 mV
    - 1.154–1.244 V (−3.7% / +3.8%)
  - - 1.8 V
    - 348 kΩ
    - 1.814 V
    - 4.05 µA
    - ±8.7 mV
    - 1.742–1.889 V (−4.0% / +4.1%)
  - - 2.5 V
    - 523 kΩ
    - 2.523 V
    - 4.05 µA
    - ±13.1 mV
    - 2.418–2.630 V (−4.2% / +4.3%)
  - - 3 V
    - 634 kΩ
    - 2.973 V
    - 4.05 µA
    - ±15.8 mV
    - 2.847–3.101 V (−4.2% / +4.3%)
  - - 4.5 V
    - 1.02 MΩ
    - 4.536 V
    - 4.05 µA
    - ±25.5 mV
    - 4.339–4.738 V (−4.3% / +4.4%)
- title: RESET pull-up resistor (calculated)
  note: "Calculated here: sink current = supply ÷ resistor when RESET is low (the abs. maximum is 5 mA; VOL is specified at 0.4 mA and 1 mA); the droop is the 300 nA maximum leakage × the resistor, which pulls the high level down; the 10–90% rise is 2.2 × R × 50 pF, the table's test load. The datasheet says 10 kΩ to 1 MΩ."
  columns:
  - Pull-up
  - Sink current at 3.3 V
  - Sink current at 5 V
  - High-level droop from 300 nA leakage
  - 10–90% rise into 50 pF
  rows:
  - - 10 kΩ
    - 0.33 mA
    - 0.5 mA
    - 3 mV
    - 1.1 µs
  - - 22 kΩ
    - 0.15 mA
    - 0.227 mA
    - 6.6 mV
    - 2.42 µs
  - - 50 kΩ
    - 66 µA
    - 0.1 mA
    - 15 mV
    - 5.5 µs
  - - 100 kΩ
    - 33 µA
    - 50 µA
    - 30 mV
    - 11 µs
  - - 470 kΩ
    - 7.02 µA
    - 10.6 µA
    - 0.14 V
    - 51.7 µs
  - - 1 MΩ
    - 3.3 µA
    - 5 µA
    - 0.30 V
    - 110 µs
- title: Transient immunity at SENSE (read by eye)
  note: "Read by eye from Figure 9 on a 300 dpi render: the longest dip below VIT that does not cause a reset, against the overdrive below VIT as a percentage of VIT. Values are traced from the curve, not printed in the datasheet. The electrical table gives 20 µs for the minimum SENSE pulse (see Datasheet notes)."
  columns:
  - SENSE overdrive
  - Transient the part ignores
  rows:
  - - 1%
    - 24 µs
  - - 2%
    - 17.5 µs
  - - 3%
    - 13.4 µs
  - - 5%
    - 9.9 µs
  - - 10%
    - 6 µs
  - - 20%
    - 3.5 µs
  - - 30%
    - 2.6 µs
  - - 40%
    - 2 µs
  - - 49%
    - 1.6 µs
datasheet: https://www.ti.com/lit/gpn/tps3808-q1
datasheet_revision: SBVS085J (June 2017); package option addendum of 10 Nov 2025
kicad_symbol: TPS3808Gxx-Q1.kicad_sym
verified: false
draft: true
tags:
- tps3808gxx-q1
- tps3808g01-q1
- tps3808g12-q1
- tps3808g125-q1
- tps3808g15-q1
- tps3808g18-q1
- tps3808g30-q1
- tps3808g33-q1
- tps3808g50-q1
- voltage-monitor
- supervisor
- reset
- open-drain
- adjustable-threshold
- automotive
- aec-q100
- sot-23
- wson
---

## How it works

The TPS3808Gxx-Q1 watches one voltage and drives a reset line. A comparator compares the voltage at SENSE with an internal 0.405 V reference (the G01) or, on the fixed versions, with the reference after an internal divider. While SENSE is below the threshold VIT, or while MR is held low, the open-drain RESET output is pulled low. When SENSE is above VIT and MR is high, a delay starts and RESET is released when it ends. The delay is the time a 220 nA current source takes to charge the capacitor on CT to 1.23 V. The comparator has hysteresis, so the voltage must rise a little above VIT before the delay starts.

| MR | SENSE above VIT | RESET |
| --- | --- | --- |
| Low | No | Low |
| Low | Yes | Low |
| High | No | Low |
| High | Yes | High (released) after the delay |

**One datasheet, eight devices.** The family is the adjustable TPS3808G01-Q1 and seven fixed-threshold versions. The fixed ones have the divider inside, so SENSE connects directly to the rail; the threshold is set per device (the Orderables table) and is roughly 93% of the nominal rail. The G01 has the same comparator with the 0.405 V threshold on SENSE itself, so the threshold is (1 + R1 ÷ R2) × 0.405 V from an external divider. Every version has the same pins, the same CT, MR and RESET behaviour, and the same supply range of 1.8 to 6.5 V. This page covers all of them; the Value field of the symbol is set to the one in use.

**Threshold accuracy.** The datasheet gives −1.5% / ±0.5% / +1.5% for thresholds up to 3.3 V and −2% / ±1% / +2% for the G50 and the G01, all over −40 to 125 °C, with tighter limits over −40 to 85 °C (the threshold window table works these out in volts and as how far a rail may sag).

**Reset delay.** Leave CT open for 20 ms typical, tie it to VDD through 40 kΩ to 200 kΩ for 300 ms typical, or fit a capacitor of at least 100 pF to ground for 1.25 ms to 10 s. The datasheet's Equation 1 is CT (nF) = [delay (s) − 0.5 ms] × 175, so the delay is CT ÷ 175 nF/s plus 0.5 ms. The electrical table's spread is wide, about ±40% (the delay tables show the equation and the table side by side). The capacitor should be a low-leakage type such as a ceramic, and stray capacitance on the pin changes the delay.

**Manual reset.** MR is active low (a logic low is 0.3 × VDD or less) and is tied to VDD inside through about 90 kΩ, so it can be left open. Pulling it low asserts RESET; after MR rises and SENSE is above VIT the full delay runs before RESET is released. Figure 11 chains two supervisors with it: RESET of one drives MR of the next, so the second device holds the DSP in reset until both rails are good. If the signal driving MR does not go all the way to VDD, current flows through the internal pull-up; Figure 12 shows a logic-level FET to avoid it.

**SENSE.** The datasheet suggests 1 nF to 10 nF from SENSE to ground on every version, to reduce sensitivity to transients and layout parasitics. It also gives a transient-immunity plot (Figure 9, tabulated below): a dip of 5% below VIT has to last about 10 µs before it resets, and a 1% dip about 24 µs (read by eye). The fixed versions draw 1.7 µA typical at SENSE = 6.5 V through their internal divider, about 3.8 MΩ (calculated here, 6.5 V ÷ 1.7 µA); the G01 draws at most ±25 nA.

**RESET.** The output is open drain and needs a pull-up resistor of 10 kΩ to 1 MΩ. The pull-up may go to a rail above VDD (the pin is rated −0.3 to 7 V, and 5 mA maximum into it). RESET is guaranteed low from a supply of 0.8 V upward (the power-up reset voltage), so a processor sees a defined reset while the supply rises.

### Pin Descriptions

From the pin table and pinouts (section 6, page 3). SOT-23 pin 1 is RESET; WSON pin 1 is VDD.

| SOT-23-6 (DBV) | WSON-6 (DRV) | Name | Function |
| --- | --- | --- | --- |
| 1 | 6 | RESET | Open-drain, active-low reset output; asserted when SENSE is below VIT or MR is low, released after the delay |
| 2 | 5 | GND | Ground |
| 3 | 4 | MR | Manual reset input, active low; internal pull-up to VDD (90 kΩ typical), so it can be left open |
| 4 | 3 | CT | Reset delay programming: open for 20 ms, to VDD through 40–200 kΩ for 300 ms, or a capacitor to ground for 1.25 ms to 10 s |
| 5 | 2 | SENSE | Monitored voltage; the fixed versions have an internal divider, the G01 compares with 0.405 V |
| 6 | 1 | VDD | Supply, 1.8–6.5 V; a 0.1 µF capacitor close to the pin |
| — | 7 | Thermal pad | WSON only (the G01 in the DRV package). The pin table lists it as "Pad" without a number and the package drawing numbers it 7; the datasheet says to connect it to the ground plane |

## Example application

Section 9.2 gives two typical circuits, both on a 3.3 V rail with a 50 kΩ pull-up on RESET and a capacitor on CT. In Figure 14 a TPS3808G33-Q1 takes VDD and SENSE from the rail, so it resets the processor whenever the rail falls below 3.07 V; MR is left open. Figure 15 is the G01 on the same rail: a divider R1 and R2 sets the threshold and a 1 nF capacitor decouples SENSE. The figures give no values for CT, R1 or R2; the tables on this page work them out. The datasheet draws MR and RESET with overbars and MR as a short open stub; here the names are plain and the stub is labelled.

### Fixed version on its own rail

![TPS3808G33-Q1 typical application redrawn from Figure 14 of the datasheet: a 3.3 V rail feeds VDD and, directly, SENSE; a capacitor CT from CT to ground sets the reset delay; MR is drawn open; a 50 kΩ pull-up joins the open-drain RESET to the rail and RESET drives the processor's reset input. MR and RESET are active low and are drawn with a bar over each name, as in the datasheet. The figure gives no value for CT.](schematic:tps3808g33-schematic.svg)

### Adjustable version (TPS3808G01-Q1)

![TPS3808G01-Q1 typical application redrawn from Figure 15 of the datasheet: the 3.3 V rail feeds VDD and a divider R1 (rail to SENSE) and R2 (SENSE to ground) with a 1 nF capacitor from SENSE to ground; CT has a capacitor to ground; MR is drawn open; a 50 kΩ pull-up joins the open-drain RESET to the rail and RESET drives the processor. The threshold is (1 + R1 ÷ R2) × 0.405 V. The figure gives no values for R1, R2 or CT.](schematic:tps3808g01-schematic.svg)

| Ref | Part | Description | Maker |
| --- | --- | --- | --- |
| U1 | TPS3808G33QDBVRQ1 or TPS3808G01QDBVRQ1 | Supervisor, SOT-23-6 (the G01 also in WSON-6) | Texas Instruments |
| RPU | 50 kΩ | Pull-up from RESET to the rail | Not given |
| CT | Not given (100 pF or more) | Reset delay capacitor to ground | Not given |
| R1, R2 | Not given | Threshold divider, G01 only | Not given |
| C1 | 1 nF | SENSE decoupling, G01 only (the datasheet suggests 1 nF to 10 nF on all versions) | Not given |
| CVDD | 0.1 µF (from the power supply section; not drawn in the figures) | Supply decoupling, close to VDD | Not given |

> **About the source.** Built from the attached TPS3808Gxx-Q1 datasheet, SBVS085J (January 2007, revised June 2017; 27 pages) with a package option addendum dated 10 November 2025. The electrical and timing tables, the pin table, Figures 10 to 15 and the SOT-23 and WSON package pages (21 to 26) were checked on rendered pages; the plots (Figures 2 to 5, 9 and 16) were read by eye. The datasheet link on this page is the TI address that returned this revision in a web search; it was not opened as a PDF here, and TI may serve a newer revision at it.

### Choosing the reset delay

Equation 1 is Delay = CT ÷ 175 nF/s + 0.5 ms. A 100 nF capacitor gives about 0.57 s, 1 µF about 5.7 s, and 10 s needs about 1.75 µF (the delay tables). The charging figures give a slightly different constant: 1.23 V ÷ 220 nA is 5.59 ms per nF, about 2% under the 5.71 ms from the equation. The electrical table's typicals are 1.25 ms at 100 pF and 1.2 s at 180 nF, about 14% above what the equation gives (see Datasheet notes), and every value carries a ±40% spread, so choose CT for the minimum delay the processor needs, not the typical.

### Setting the G01 threshold

With R2 = 100 kΩ the divider current at the threshold is always 0.405 V ÷ 100 kΩ = 4.05 µA, because the node sits at 0.405 V there (the divider table). The 25 nA of SENSE leakage flows through R1, so it shifts the threshold by up to 25 nA × R1: about 16 mV with the 634 kΩ of a 3 V threshold. Larger resistors save current and cost accuracy. The worst-case column adds the reference's ±2%, 1% resistors and that leakage, our estimate; it comes to about ±4% overall for a 3 V threshold.

### Worked example: a 3.3 V ±5% rail on a G33

The G33's typical threshold is 3.07 V, 7% below 3.3 V, and the highest threshold over temperature is 3.116 V (+1.5%). A rail 5% low is 3.135 V, above that, so a G33 on a 3.3 V ±5% rail should not trip over temperature; the rail may sag 5.6% before it can. It has certainly tripped by 3.024 V, 8.4% below 3.3 V. Release is 1% above VIT typically, 3.101 V, and at most about 3.178 V. These are limits from the electrical table worked out here (the window table has every version). The 50 kΩ pull-up in Figure 14 draws 66 µA at 3.3 V when RESET is low, droops the high level by 15 mV at the 300 nA leakage limit, and with the table's 50 pF load rises in about 5.5 µs (the pull-up table).

## Similar parts from Silergy

The Silergy [SY6370A](site:parts/silergy/sy6370a-sy20867a/) and [SQ24370F](site:parts/silergy/sq24370f-sy28637f/) do the same job on a 0.5 V reference: a divider on SENSE, a capacitor on CT, and an output that is released once the monitored voltage has been good for the delay. The datasheets were compared here; none is a drop-in replacement for another.

| | TPS3808G01-Q1 | SQ24370F | SY6370A |
| --- | --- | --- | --- |
| Threshold | 0.405 V, ±2% maximum over temperature | 0.5 V, 0.495–0.505 V | 0.5 V |
| Output | Open drain, active low (RESET); pull-up needed; pin rated to 7 V | Open drain (OUT); pull-up needed; rated 18 V | Push-pull |
| Enable-type input | MR, active low, internal pull-up, can float; the full delay runs after it is released | EN, active high, no pull-down described; asserting it releases OUT after 200 ns | EN; the CT delay runs after it asserts |
| Delay | CT ÷ 175 nF/s + 0.5 ms; 20 ms open; 300 ms to VDD | [CT (µF) × 4] s + 40 µs; 40 µs open; 190 ms with 47 nF | The same as the SQ24370F |
| Supply | 1.8–6.5 V; 2.4 µA typical | 1.7–6.5 V; 9 µA typical | 1.7–6.5 V |
| Package | SOT-23-6 and WSON-6 | DFN1.45×1-6 | DFN1.45×1-6 |
| Qualification | AEC-Q100 in the features | Not mentioned on the page | Not mentioned on the page |

Both makers' devices drive their output high when the monitored voltage is good and low when it is not, so a reset input sees the same levels, and pulling MR or EN low pulls the output low. The differences that matter: the threshold (0.405 V against 0.5 V, so R1 changes), the delay constant (47 nF gives about 0.27 s here against 190 ms), that the TPS3808 waits the full delay after MR is released where the SQ24370F does not after EN, and that the TPS3808's output pin takes 7 V against 18 V. The packages and pinouts differ too.

## Layout

From section 11 and Figure 18:

- **Decoupling.** A 0.1 µF capacitor close to the VDD pin.
- **VDD trace.** It has to carry about 6 µA without much voltage drop (the datasheet's text layer prints "6 A"; see Datasheet notes).
- **Figure 18** is a SOT-23 layout: pin 1 (RESET) at the top left, the pull-up between the pin 1 and pin 6 pads, and SENSE tied to VDD, as for a fixed version on its own rail.

The pad patterns are on the SOT-23-6 (DBV) and WSON-6 (DRV) package pages. The KiCad symbol is ours, built from the pin table: one symbol name, `TPS3808Gxx-Q1`, with one version for each package. VDD is on top, SENSE, MR and CT on the left, RESET on the right and GND below; on the WSON symbol the thermal pad is pin 7, passive.

## What the datasheet shows

Plots read by eye on rendered pages (the datasheet does not tabulate them):

- **Reset delay against temperature (Figure 2).** About +6.5% at −40 °C, zero near 25 to 30 °C, about −0.4% near 70 °C and about +1.3% at 125 °C.
- **Threshold against temperature (Figure 3).** About −0.12% at −40 °C to +0.12% at 125 °C.
- **Output low voltage (Figures 4 and 5).** At 1.8 V supply about 0.5 V at 2.5 mA; at 3.3 V about 0.46 V at 5 mA; at 6.5 V about 0.29 V at 5 mA. That is roughly 90 Ω at 3.3 V and 60 Ω at 6.5 V, so the pull-up current should stay well under the 5 mA absolute maximum.
- **Supply current (Figure 16).** About 2.7 µA at 3.3 V and 25 °C, rising slightly with VDD; the electrical table gives 2.4 µA typical at 3.3 V.
- **Transient immunity (Figure 9).** In the transient immunity table. Figure 17 (reset time-out against CT) was not read.

## Things to watch

- **The 1.2 V, 1.25 V and 1.5 V versions need a supply of at least 1.8 V.** The recommended VDD range starts at 1.8 V. In Figure 11 the G12's SENSE is on the 1.2 V rail and its VDD appears to be on the 3.3 V rail; powering the G12 from the rail it monitors is outside the recommended range.
- **RESET needs a pull-up.** Nothing drives it high. Without one the processor's reset pin floats whenever the rail is good.
- **The delay is wide and the equation is low.** The table has ±40%, and Equation 1 comes out about 14% under the table's typicals. Check the delay on the board, or design for the minimum.
- **The delay runs after every release.** Letting go of MR, or the rail recovering, always costs the full delay.
- **The reset releases above where it asserts.** It asserts at VIT and releases about 1% higher (1.5% on the G01); a rail that stops just above VIT can sit with RESET low.
- **The G01's divider adds its own error.** The reference is ±2% over temperature, and the resistors and the 25 nA of leakage add to it (the divider table).
- **The WSON pad.** Its number is only in the drawing (7). The footprint here follows the drawing; ground it.
- **The KiCad symbol and footprints are ours and not yet opened in KiCad.** They were generated by script and the pin numbers checked against the pin table by an independent parse, but nobody has loaded them in KiCad. The pin types and layout are our choices.

## Datasheet notes

- **The text layer drops the µ.** "0.1-F" for 0.1 µF and "6 A" for 6 µA in the layout guidelines, and Figure 9's axis label reads "ms" where the rendered axis is in µs. The rendered pages were used for this page.
- **Equation 1 and the table disagree by about 14%.** The equation gives 1.07 ms at 100 pF and 1.03 s at 180 nF; the table's typicals are 1.25 ms and 1.2 s. Both are inside the ±40% spread.
- **The minimum pulse is 20 µs in the table and about 10 µs in the plot.** The table gives 20 µs for SENSE (VIH 1.05 × VIT, VIL 0.95 × VIT); Figure 9 at 5% overdrive reads about 10 µs. The table gives 0.001 µs for MR.
- **A hysteresis row has no condition.** The third VHYS row (1% typical, 2.5% maximum) has an empty test-conditions cell; this page prints it as it stands.
- **Figure 6 labels the reference 0.4 V** while the threshold is 0.405 V.
- **Section 9.1 mentions thresholds "from 0.82 V to 3.3 V or from 4.4 V to 5 V"**, while this Q1 device comparison starts at 1.12 V.
- **SENSE is recommended 0 to VDD** although the absolute maximum is 7 V.
- **The thermal pad is "Pad" in the pin table** with no number, and is drawn as 7 in the package outline; the WSON pinout does not show the number.
- **The DBV drawing has typos** ("Refernce JEDEC MO-178", "ARROUND"), and the front page gives the SOT-23 body as 2.90 × 1.60 mm where the outline gives 2.75 to 3.05 × 1.45 to 1.75 mm.
- **The page footer reads "Copyright © 2026"** while the revision is June 2017 with a November 2025 addendum.
