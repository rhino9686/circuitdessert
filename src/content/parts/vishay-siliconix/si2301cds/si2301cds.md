---
manufacturer: Vishay Siliconix
family: Si2301CDS
part: Si2301CDS
category: fet
summary: "−20 V P-channel MOSFET in SOT-23: 112 / 142 mΩ max at VGS −4.5 / −2.5 V, ±8 V gate, ±100 nA gate leakage. A cheap JLCPCB Basic load switch for currents under about 1 A."
abstract: "A small P-channel enhancement-mode MOSFET from Vishay Siliconix, meant as a load switch, and a JLCPCB Basic part. It is rated −20 V with a ±8 V gate and specified at −4.5 V and −2.5 V of gate drive, with about twice the on-resistance of the DMP2045U or AO3401A, so it suits switching a sensor rail, a radio or an LED string of a few hundred milliamps rather than a main battery path. Its datasheet carries Vishay's SOT-23 outline and recommended minimum pads, which this site uses for its footprint. Many other makers sell parts called SI2301 or SI2301CDS with their own datasheets; this page covers Vishay's."
status: unknown
packages:
- SOT-23 (Si2301CDS)
specs:
  topology: P-channel enhancement-mode MOSFET
  extra:
  - label: Drain-source voltage
    value: −20 V
  - label: Gate-source voltage
    value: ±8 V
  - label: RDS(on) maximum
    value: 112 mΩ at VGS −4.5 V, 142 mΩ at −2.5 V (25 °C)
  - label: Gate threshold
    value: −0.4 to −1.0 V
  - label: Continuous drain current
    value: −2.3 A at TA 25 °C (1 inch² FR-4, t ≤ 5 s); −3.1 A at TC 25 °C
  - label: Gate leakage
    value: ±100 nA maximum at ±8 V
features:
- −20 V drain-source, ±8 V gate-source
- RDS(on) specified at VGS −4.5 V and −2.5 V
- Gate threshold −0.4 to −1.0 V
- Gate leakage ±100 nA maximum
- Low gate charge, 3.3 nC typical at −2.5 V
- SOT-23 (TO-236); halogen-free version Si2301CDS-T1-GE3
spec_groups:
- title: Ratings (25 °C)
  items:
  - label: Drain-source voltage VDS
    value: −20 V
  - label: Gate-source voltage VGS
    value: ±8 V
  - label: Continuous drain current (TJ 150 °C)
    value: −3.1 A at TC 25 °C, −2.5 A at TC 70 °C; −2.3 A at TA 25 °C and −1.8 A at TA 70 °C (1 inch² FR-4, t ≤ 5 s)
  - label: Pulsed drain current IDM
    value: −10 A
  - label: Continuous source-drain diode current IS
    value: −1.3 A at TC 25 °C; −0.72 A at TA 25 °C (1 inch² FR-4, t ≤ 5 s)
  - label: Power dissipation
    value: 1.6 W at TC 25 °C, 1.0 W at TC 70 °C; 0.86 W at TA 25 °C and 0.55 W at TA 70 °C (1 inch² FR-4, t ≤ 5 s)
  - label: Temperature
    value: −55 to 150 °C, junction and storage
- title: Thermal
  items:
  - label: Junction to ambient, t ≤ 5 s (1 inch² FR-4)
    value: 120 °C/W typical, 145 °C/W maximum
  - label: Junction to ambient, steady state
    value: 175 °C/W maximum
  - label: Junction to foot (drain), steady state
    value: 62 °C/W typical, 78 °C/W maximum
- title: Static characteristics (25 °C)
  items:
  - label: Breakdown voltage VDS
    value: −20 V minimum (ID −250 µA)
  - label: Gate threshold VGS(th)
    value: −0.4 V minimum, −1.0 V maximum (ID −250 µA)
  - label: Gate leakage IGSS
    value: ±100 nA maximum (VGS ±8 V)
  - label: Drain leakage IDSS
    value: −1 µA maximum at VDS −20 V; −10 µA at 55 °C
  - label: On-state drain current ID(on)
    value: −6 A minimum (VDS ≤ −5 V, VGS −4.5 V)
  - label: RDS(on), VGS −4.5 V, ID −2.8 A
    value: 90 mΩ typical, 112 mΩ maximum
  - label: RDS(on), VGS −2.5 V, ID −2.0 A
    value: 110 mΩ typical, 142 mΩ maximum
  - label: Body diode
    value: VSD −0.8 V typical, −1.2 V maximum at IS −0.7 A; −1.3 A continuous, −10 A pulsed
- title: Dynamic characteristics (guaranteed by design)
  items:
  - label: Ciss / Coss / Crss (typical)
    value: 405 / 75 / 55 pF (VDS −10 V, 1 MHz)
  - label: Total gate charge Qg
    value: 5.5 nC typical, 10 nC maximum at VGS −4.5 V; 3.3 nC typical, 6 nC maximum at −2.5 V (VDS −10 V, ID −3 A)
  - label: Qgs / Qgd (typical)
    value: 0.7 / 1.3 nC
  - label: Gate resistance Rg
    value: 6.0 Ω typical
  - label: Switching, VDD −10 V, RL 10 Ω, ID −1 A, VGEN −4.5 V, Rg 1 Ω
    value: "td(on) 11 / 20 ns, tr 35 / 60 ns, td(off) 30 / 50 ns, tf 10 / 20 ns (typical / maximum)"
  - label: Body diode reverse recovery
    value: trr 30 / 50 ns, Qrr 25 / 50 nC (typical / maximum; IF −3 A, 100 A/µs)
- title: Package and ordering
  items:
  - label: Pins
    value: 1 G, 2 S, 3 D (from the datasheet's top view)
  - label: Top mark
    value: N1
  - label: Ordering
    value: Si2301CDS-T1-E3 (lead-free), Si2301CDS-T1-GE3 (lead-free and halogen-free)
design_tables:
- title: Si2301CDS against the site's other P-channel SOT-23 FETs (our comparison)
  note: From the three datasheets, maximum values at 25 °C. Continuous current is rated under different conditions in each (Vishay's TA figure is for 5 s), so it is left out.
  columns:
  - Item
  - Si2301CDS
  - DMP2045U
  - AO3401A
  rows:
  - - VDS / VGS rating
    - −20 V / ±8 V
    - −20 V / ±8 V
    - −30 V / ±12 V
  - - RDS(on) at −4.5 V
    - 112 mΩ
    - 45 mΩ
    - 60 mΩ
  - - RDS(on) at −2.5 V
    - 142 mΩ
    - 58 mΩ
    - 85 mΩ
  - - RDS(on) at −1.8 V
    - Not specified
    - 90 mΩ
    - Not specified
  - - VGS(th)
    - −0.4 to −1.0 V
    - −0.3 to −1.0 V
    - −0.5 to −1.3 V
  - - Gate leakage
    - ±100 nA
    - ±10 µA (ESD diode)
    - ±100 nA
  - - Qg at −4.5 V (typical)
    - 5.5 nC
    - 6.8 nC
    - 7 nC
  - - Steady-state RθJA (maximum)
    - 175 °C/W
    - 154 °C/W (minimum pads)
    - 125 °C/W (1 inch² copper)
datasheet: https://www.vishay.com/en/product/68741
datasheet_revision: "68741 Rev. C (25-Oct-10)"
lcsc: C10487
kicad_symbol: Si2301CDS.kicad_sym
verified: true
draft: true
tags:
- mosfet
- p-channel
- load-switch
- jlcpcb-basic
---

## Pinout

From the datasheet's top view (page 1), which numbers the pins: G and S on one side, D alone on the other.

| Pin | Name | Function |
| --- | --- | --- |
| 1 | G | Gate. Pull it below the source to turn the FET on; RDS(on) is specified at −2.5 and −4.5 V. |
| 2 | S | Source. To the supply in a high-side load switch. |
| 3 | D | Drain. To the load. The body diode conducts from drain to source. |

## Design notes

**Where it fits.** The table above compares it with the DMP2045U and AO3401A (our comparison). Its maximum on-resistance is about twice theirs at the same gate drive, so it is the part for small loads, where the cost and the JLCPCB Basic listing matter more than the last few millivolts: at 300 mA and 142 mΩ (−2.5 V drive) it drops 43 mV and dissipates 13 mW. At 1 A and −4.5 V it drops 112 mV and dissipates 0.11 W, which on the 175 °C/W steady-state figure is about 20 °C of rise; beyond that, use the DMP2045U or AO3401A.

**As a high-side load switch.** Source to the supply, drain to the load, gate pulled up to the source by a resistor (100 kΩ, for example) and pulled down by an open-drain output or an N-channel FET such as the [AO3400A](site:parts/alpha-omega-semiconductor/ao3400a/) to switch on. Leakage at ±100 nA means even a megohm pull-up loses only 0.1 V. On a 3.3 V rail the gate sees −3.3 V, between the two specified rows. A supply above 8 V needs the gate swing limited, for example with a divider instead of a pull-down to ground.

**Gate charge.** At 3.3 nC typical for −2.5 V of drive, a 100 kΩ pull-up turns it off in well under a millisecond; add capacitance from gate to source if the load needs a slower turn-on to limit inrush.

**Other parts called SI2301.** LCSC and JLCPCB list parts named SI2301, SI2301CDS and SI2301CDS-T1-GE3 from other makers (MSKSEMI, ElecSuper, KUU and Fuxinsemi, among others) with their own datasheets, and their figures differ from Vishay's. This page covers Vishay's part, LCSC C10487. Check the maker when ordering.

## Datasheet notes

- Checked against 68741 Rev. C (25-Oct-10), all eight pages rendered: the summary, ratings and thermal tables (page 1), the specifications table (page 2), Vishay's SOT-23 package drawing (page 6) and AN826's recommended minimum pads (page 7) were read from the rendered pages; the graph pages (3 to 5) were looked at but no values were read from them; page 8 is Vishay's legal notice.
- The TA current, diode current and power ratings are for a 1 inch² FR-4 board and t ≤ 5 s (notes b and c); the steady-state junction-to-ambient maximum is 175 °C/W (note d).
- The dynamic characteristics are guaranteed by design, not tested in production.
- The datasheet's symbol shows no gate protection diode and the gate leakage is ±100 nA; the datasheet does not say either way whether the gate has ESD protection.
- The datasheet has no application circuit; it lists the application as a load switch.
- The datasheet link is Vishay's product page, where the current PDF is offered; the copy checked here was supplied, and the direct PDF address was not confirmed.
- **Status unknown:** Vishay's product page for the Si2301CDS (looked at December 29, 2026) shows no lifecycle status. Its quality tab lists three orderable versions, -T1-BE3, -T1-E3 and -T1-GE3; the datasheet lists the last two.
