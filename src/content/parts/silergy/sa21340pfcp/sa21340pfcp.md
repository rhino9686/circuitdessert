---
manufacturer: Silergy
family: SA21340PFCP
part: SA21340PFCP
category: ldo
summary: 'Automotive LDO, ±2% output: 300 mV dropout at 300 mA, 15 µA quiescent, enable, open-drain /RESET with a capacitor-set timeout, short-circuit hiccup, AEC-Q100 grade 1.'
abstract: 'A 300 mA linear regulator with a fixed 3.3 V output for automotive 12 V and 24 V systems. It takes 4 to 36 V in (40 V absolute maximum) and holds the output to ±2% over temperature (3.234 to 3.366 V; ±1% at 25 °C). Dropout is 300 mV typical (540 mV maximum) at 300 mA, and quiescent current is 15 µA typical, 22 µA maximum. It limits output current at 900 mA typical, and if the output falls below about 0.53 V it shuts down for about 16 ms and restarts with a soft start, repeating until the fault clears or the die reaches 170 °C. An active-high enable pin controls the output (shutdown current 5 µA maximum). The open-drain /RESET output goes high when OUT passes 90% of its set value and a capacitor on the TO pin has charged: CTO = 16 µA × timeout ÷ 1.8 V, or 1.6 µs with no capacitor. AEC-Q100 grade 1, in an 8-pin SO8E with exposed pad. It is the Silergy equivalent of TI''s TPS7B8433, which has no reset output. The datasheet is a revision 1.0 production release.'
status: unknown
packages:
- SO8E (SA21340PFCP)
specs:
  vin_min_v: 4
  vin_max_v: 36
  vout_min_v: 3.3
  vout_max_v: 3.3
  iout_max_a: 0.3
  iq_ua: 15
  topology: Low-dropout regulator (LDO), fixed 3.3 V, with enable and open-drain reset with programmable timeout
  extra:
  - label: Output accuracy
    value: ±2% over −40 to 125 °C (3.234–3.366 V); ±1% at 25 °C
  - label: Dropout voltage
    value: 300 mV typical, 540 mV maximum at 300 mA; 10 / 20 mV at 10 mA
  - label: Reset threshold
    value: 90% of VOUT rising (85–95%), 5% hysteresis
  - label: Reset timeout
    value: CTO = 16 µA × t ÷ 1.8 V; 1.6 µs with TO floating
  - label: Current limit
    value: 600 mA minimum, 900 mA typical, 1200 mA maximum (VOUT forced to 3 V)
features:
- Input range 4–36 V
- Fixed 3.3 V output, ±2%
- 300 mV typical dropout at the full 300 mA load
- 300 mA maximum load current
- 15 µA typical quiescent current, 5 µA maximum shutdown current
- Open-drain /RESET output with a capacitor-programmable timeout
- Enable input
- Over-current limit, output short-circuit protection (hiccup mode) and over-temperature protection
- Stable with tantalum or ceramic capacitors
- AEC-Q100 grade 1, RoHS and halogen free, SO8E
spec_groups:
- title: Input and enable
  items:
  - label: Input voltage
    value: 4–36 V; 40 V absolute maximum
  - label: UVLO threshold, VIN rising
    value: 2.9 V minimum, 3.3 V typical, 4 V maximum
  - label: UVLO hysteresis
    value: 200 mV typical
  - label: EN high / low
    value: 1.5 V minimum / 0.4 V maximum; do not leave floating
  - label: Quiescent current
    value: 15 µA typical, 22 µA maximum (IOUT = 0, VIN = VOUT + 1 V to 36 V)
  - label: Shutdown current
    value: 5 µA maximum (VEN = 0 V, VIN = 24 V)
- title: Output and regulation
  items:
  - label: Output voltage
    value: 3.234 / 3.3 / 3.366 V over −40 to 125 °C; 3.267 / 3.3 / 3.333 V at 25 °C (min / typ / max)
  - label: Line regulation
    value: 1 mV/V typical, 1.5 maximum (10 mA, 4–36 V)
  - label: Load regulation
    value: 0.25% typical, 0.5% maximum (VIN = 5 V, 10 mA to 0.3 A)
  - label: Dropout voltage
    value: 10 mV typical, 20 maximum at 10 mA; 300 mV typical, 540 maximum at 300 mA
  - label: Soft-start time
    value: 1 ms typical
  - label: PSRR
    value: 60 dB at 100 Hz, 35 dB at 100 kHz (COUT = 4.7 µF, 10 mA, 25 °C; by design)
  - label: Output capacitor
    value: 4.7 µF low-ESR ceramic recommended; larger (22 µF) for lower noise and better transient response
  - label: Input capacitor
    value: 10 µF low-ESR ceramic, X7R or better
- title: Protection and reset
  items:
  - label: Current limit
    value: 600 mA minimum, 900 mA typical, 1200 mA maximum (VOUT forced to 3 V)
  - label: Short-circuit threshold
    value: 0.264 V minimum, 0.528 V typical, 0.99 V maximum (about 16% of 3.3 V)
  - label: Short-circuit off time
    value: 16 ms typical
  - label: Thermal shutdown
    value: 170 °C typical, 20 °C hysteresis (by design)
  - label: /RESET release threshold
    value: 85% minimum, 90% typical, 95% maximum of VOUT (OUT rising)
  - label: /RESET threshold hysteresis
    value: 5% of VOUT (OUT falling)
  - label: TO high-level threshold
    value: 1.4 V minimum, 1.8 V typical, 2.2 V maximum
  - label: TO charge current
    value: 8 µA minimum, 16 µA typical, 24 µA maximum
  - label: TO default rise time
    value: 1.6 µs typical (TO floating, OUT high)
  - label: /RESET output low
    value: 0.4 V maximum (no test condition given)
- title: Ratings, thermal and package
  items:
  - label: Absolute maximum, IN, EN, OUT, /RESET
    value: −0.3 to 40 V
  - label: Absolute maximum, TO
    value: −0.3 to 3.6 V; 0 to 3.3 V recommended
  - label: Temperature
    value: Junction −40 to 150 °C absolute maximum; ambient −40 to 125 °C recommended; storage −65 to 150 °C; lead 260 °C (10 s)
  - label: ESD
    value: HBM 2000 V, CDM 500 V
  - label: θJA / θJC
    value: 38.3 / 12.6 °C/W (JEDEC 51-3 single-layer board)
  - label: Power dissipation at 25 °C
    value: 2.6 W
  - label: Package
    value: SO8E (8 pins and exposed pad); body 4.80–5.00 × 3.80–4.00 mm, 5.80–6.20 mm over the leads, 1.30–1.70 mm high
  - label: Marking
    value: GMYxyz (x year code, y week code, z lot code)
  - label: Packing
    value: 12 mm tape, 8 mm pocket pitch, 13 inch reel, 2500 per reel
design_tables:
- title: Reset timeout by timeout capacitor (calculated)
  note: 'Calculated here from the datasheet''s formula, t = CTO × 1.8 V ÷ 16 µA for the typical column, with the worst cases from its ranges: the shortest timeout uses the lowest threshold and highest charge current (1.4 V, 24 µA) and the longest the highest threshold and lowest current (2.2 V, 8 µA). The spread is wide, about −48% to +145% of typical. TO is rated 3.6 V absolute maximum.'
  columns:
  - CTO
  - Typical
  - Shortest
  - Longest
  rows:
  - - 1 nF
    - 0.11 ms
    - 0.06 ms
    - 0.28 ms
  - - 4.7 nF
    - 0.53 ms
    - 0.27 ms
    - 1.29 ms
  - - 10 nF
    - 1.13 ms
    - 0.58 ms
    - 2.75 ms
  - - 47 nF
    - 5.29 ms
    - 2.74 ms
    - 13 ms
  - - 100 nF
    - 11 ms
    - 5.83 ms
    - 28 ms
  - - 470 nF
    - 53 ms
    - 27 ms
    - 129 ms
  - - 1 µF
    - 112 ms
    - 58 ms
    - 275 ms
- title: Timeout capacitor for a wanted timeout (calculated)
  note: From CTO = 16 µA × t ÷ 1.8 V. Round to a standard value and expect the spread of the first table.
  columns:
  - Wanted timeout
  - CTO
  rows:
  - - 10 ms
    - 89 nF
  - - 50 ms
    - 444 nF
  - - 100 ms
    - 889 nF
  - - 200 ms
    - 1778 nF
- title: Largest continuous output current by input voltage and ambient temperature (calculated)
  note: Our estimate from the datasheet's power equation, PD = (VIN − VOUT) × IOUT, and PD(MAX) = (TJ(MAX) − TA) ÷ θJA with θJA = 38.3 °C/W. TJ(MAX) is taken as 125 °C, the value that reproduces the datasheet's 2.6 W at 25 °C; with the 150 °C absolute maximum the limits would be higher. The ground-current term is ignored, and the current is capped at 300 mA. A real board differs. The last column is the dissipation at the full 300 mA.
  columns:
  - VIN
  - At 25 °C
  - At 85 °C
  - At 105 °C
  - At 125 °C
  - PD at 300 mA
  rows:
  - - 5 V
    - 300 mA
    - 300 mA
    - 300 mA
    - 0 mA
    - 0.51 W
  - - 6.3 V
    - 300 mA
    - 300 mA
    - 174 mA
    - 0 mA
    - 0.90 W
  - - 8 V
    - 300 mA
    - 222 mA
    - 111 mA
    - 0 mA
    - 1.41 W
  - - 12 V
    - 300 mA
    - 120 mA
    - 60 mA
    - 0 mA
    - 2.61 W
  - - 14 V
    - 244 mA
    - 98 mA
    - 49 mA
    - 0 mA
    - 3.21 W
  - - 24 V
    - 126 mA
    - 50 mA
    - 25 mA
    - 0 mA
    - 6.21 W
  - - 36 V
    - 80 mA
    - 32 mA
    - 16 mA
    - 0 mA
    - 9.81 W
- title: Reset thresholds at 3.3 V (calculated)
  note: The datasheet's percentages of the 3.3 V set point. The falling thresholds subtract the 5% hysteresis.
  columns:
  - Event
  - Min
  - Typical
  - Max
  - Min (V)
  - Typical (V)
  - Max (V)
  rows:
  - - Reset released, OUT rising
    - 85%
    - 90%
    - 95%
    - 2.805 V
    - 2.970 V
    - 3.135 V
  - - Reset asserted, OUT falling (threshold − 5% hysteresis)
    - 80%
    - 85%
    - 90%
    - 2.640 V
    - 2.805 V
    - 2.970 V
datasheet: https://www.silergy.com/productsview/SA21340PFCP
datasheet_revision: Rev1.0 (initial production release, October 25, 2024)
kicad_symbol: SA21340PFCP.kicad_sym
verified: true
draft: true
tags:
- sa21340pfcp
- sa21340p
- ldo
- automotive
- aec-q100
- reset
- enable
- so8e
- 3.3v
- tps7b8433
---

## How it works

The SA21340PFCP is a 300 mA low-dropout regulator with a fixed 3.3 V output, an enable pin and a supervisor-style reset output. A main FET is controlled by an error amplifier against an internal reference, with UVLO, over-current limit, short-circuit protection and over-temperature protection around it (Figure 2 of the datasheet).

**Enable and start-up.** EN is active high (1.5 V or more on, 0.4 V or less off) and must not float. A soft start takes about 1 ms. The input UVLO releases at 2.9 to 4 V rising with 200 mV of hysteresis.

**Reset.** /RESET is an open-drain output. It is low while OUT is below 90% of its set point (85 to 95%, with 5% hysteresis) and stays low for a timeout after the output recovers. The TO pin sets that timeout: once OUT passes the threshold, a 16 µA current charges a capacitor CTO on TO, and /RESET goes high when the TO voltage passes 1.8 V (1.4 to 2.2 V), so CTO = 16 µA × timeout ÷ 1.8 V. With nothing on TO an internal capacitance gives 1.6 µs. When OUT drops below the threshold the capacitor is discharged quickly and /RESET is pulled low. Leave /RESET floating or grounded if you don't use it. Use a pull-up resistor to a rail for the signal (the figure pulls it up to VOUT).

**Short-circuit protection.** If OUT falls below about 16% of its set point (0.264 to 0.99 V; 0.528 V typical), the part shuts down for about 16 ms and restarts with a full soft start, and repeats ("hiccup") until the fault clears or the die reaches 170 °C. Over-temperature protection turns the output off at 170 °C and back on about 20 °C lower. The current limit is 600 to 1200 mA (900 mA typical).

### Pin Descriptions

From the pin table and top view (page 2).

| Pin | Name | Function |
| --- | --- | --- |
| 1 | /RESET | Open-drain reset output, low below the reset threshold and for the timeout after |
| 2 | OUT | Regulated output; 4.7 µF ceramic to ground |
| 3 | NC | No connection |
| 4 | GND | Ground |
| 5 | NC | No connection |
| 6 | EN | Enable, active high; do not leave floating |
| 7 | IN | Input; at least 10 µF ceramic to ground |
| 8 | TO | Reset timeout programming; capacitor to ground |
| Pad | Exposed pad | Connect to the ground plane; the pin table gives it no number, and 9 is ours |

### Compared with its neighbours

| | SA21340PFCP | SA21340IAAT | TPS7B84-Q1 (3.3 V) |
| --- | --- | --- | --- |
| Output current | 300 mA | 150 mA | 150 mA |
| Reset output | Yes, programmable timeout | No | No |
| Enable pin | Yes | No | Yes |
| Package | SO8E | SOT23-5 | VSON-8 (DRB) or SOT-223 (DCY) |
| Dropout at full load | 300 mV typical, 540 max | 150 mV typical | 160 mV typical, 230 max (SOT-223) |

The pinouts are not compatible. The TPS7B84-Q1's VSON-8 has OUT on pin 1, EN on pin 7 and IN on pin 8, and its SOT-223 has IN, EN, OUT on pins 1 to 3; the SA21340PFCP has /RESET on pin 1, OUT on 2, EN on 6, IN on 7 and TO on 8. See the sibling pages for the [SA21340IAAT](site:parts/silergy/sa21340iaat/) and the [TPS7B84-Q1](site:parts/texas-instruments/tps7b84-q1/).

## Example application

The datasheet's typical application (Figure 1) is VIN with CIN on IN, an EN signal, CTO from TO to ground, R/RESET as the /RESET pull-up to VOUT, and COUT on OUT. The figure has no values and the datasheet has no bill of materials.

### Reference circuit

![Typical application redrawn from Figure 1 of the SA21340PFCP datasheet: VIN with CIN on IN, EN driven by a separate signal, CTO from TO to ground, R/RESET as the pull-up from the /RESET pin to VOUT, COUT on OUT, GND grounded. The figure gives no values; the 10 µF and 4.7 µF are the capacitors the pin table recommends, and R/RESET and CTO have none. The figure draws no separate /RESET terminal.](schematic:sa21340pfcp-schematic.svg)

| Ref | Part | Description | Maker |
| --- | --- | --- | --- |
| U1 | SA21340PFCP | 3.3 V, 300 mA LDO with reset, SO8E | Silergy |
| CIN | Not given | At least 10 µF low-ESR ceramic (pin table), X7R or better | |
| COUT | Not given | 4.7 µF low-ESR ceramic (pin table); 22 µF for lower noise and better transients | |
| CTO | Not given | Sets the reset timeout, see the first calculated table | |
| R/RESET | Not given | Pull-up for the open-drain reset output | |

> **About the source.** Built from the SA21340PFCP datasheet, DS_SA21340PFCP Rev1.0, as attached by the user, read against the rendered pages. The PDF footer on every page reads "Silergy Corp. Confidential-prepared for Buyer Use Only", so the file may not be the public datasheet. The datasheet link on this page is the product-page address, which was not fetched, and the status is `unknown` because no lifecycle source was checked. This part is the Silergy equivalent of TI's TPS7B8433; see the [TPS7B84-Q1](site:parts/texas-instruments/tps7b84-q1/) page. The TPS7B84-Q1 datasheet has no reset or power-good pin, so a swap leaves pins 1 and 8 unused.

### Worked example: 12 V in, 3.3 V at 200 mA, 100 ms reset

1. **Dissipation.** PD = (12 V − 3.3 V) × 0.2 A = 1.74 W (the 15 µA ground current adds under 0.2 mW). With θJA = 38.3 °C/W the junction sits 66.6 °C above ambient (calculated).
2. **Ambient limit.** At 85 °C ambient that is a 152 °C junction, above both the 125 °C that gives the datasheet's 2.6 W and the 150 °C absolute maximum, so the load has to come down: the third calculated table gives 120 mA at 85 °C from 12 V.
3. **Timeout capacitor.** CTO = 16 µA × 100 ms ÷ 1.8 V = 0.89 µF, so 1 µF (calculated), which gives about 112 ms typical, 58 to 275 ms over the part's spread. The 100 ms is a typical, not a guarantee.
4. **Headroom.** The 3.3 V output needs 3.3 V plus the dropout (up to 540 mV at 300 mA, so 3.84 V) at the input, but the UVLO threshold can be as high as 4 V rising.

## Layout

Keep the power traces short and wide and use a 2- or 4-layer board for heat spreading; at least six vias are suggested around each power pin (IN and OUT) to spread current between layers. Place the input and output capacitors close to the IC, with a small loop between CIN and IN and GND. The exposed pad goes to the ground plane. Figure 3 shows a suggested layout with R1 on EN, R2 on /RESET, C1 and C2 on the input and output and C3 on TO. Pin 1 is /RESET, at the top left of the top view. The footprint has its own package page, SO8E (SA21340PFCP), because the datasheet's exposed pad (3.81 × 2.29 mm) differs from the SO8E page built from TI's DDA0008B (about 2.71 × 3.40 mm); the pads are the same.

## What the datasheet shows

The typical characteristics on pages 5 to 7 are read by eye: the quiescent current is flat at about 14 to 16 µA from 4 to 36 V (Figure on page 5); dropout rises roughly linearly to about 190 mV (−40 °C), 270 mV (25 °C) and 370 mV (125 °C) at 300 mA; the output stays within about 3.25 to 3.31 V across input voltage and load at the three temperatures; and the PSRR at 10 mA is about 60 dB at low frequency, about 28 dB near 10 kHz and up to about 45 dB near 500 kHz (VIN = 5 V, no CIN). The scope captures show start-up from EN with the TO voltage ramping before /RESET releases, the load and line transients (10 to 300 mA, 5 to 18 V), and the short-circuit hiccup at 36 V.

## Things to watch

- **The reset timeout spreads widely.** The charge current (8 to 24 µA) and threshold (1.4 to 2.2 V) put the real timeout at about half to two and a half times the calculated one.
- **No capacitor, no delay.** With TO floating, /RESET rises 1.6 µs after the output passes its threshold, which is too short for most processors.
- **TO is a 3.3 V pin.** Its recommended range is 0 to 3.3 V (3.6 V absolute maximum); do not tie it to VIN.
- **EN must be driven.** The datasheet says not to leave it floating; tie it to VIN if you do not need control.
- **Power dissipation is the limit.** At 12 V in, 300 mA needs about 2.6 W, which is the whole rating at 25 °C; from 24 V it is hopeless without a pre-regulator. See the third calculated table.
- **/RESET low level is 0.4 V maximum with no stated current.** Check the sink capability before driving a low-impedance input.
- **Not a pin-compatible TPS7B84-Q1 replacement.** The pinouts differ (see the comparison table).
- **Same function under another name.** The [SY2A27352I](site:parts/silergy/sy2a27352i-sa21340i/) application note describes a part with the same pinout, package and electrical table (its ordering name is SY2A27352IFCP, also listed as SA21340IFCP); its thermal shutdown is 150 °C and its top mark EAExyz. The [SA21340PDAD](site:parts/silergy/sa21340pdad/) is the 300 mA version without a reset output, in a DFN3×3-8.
- **No KiCad files opened.** The symbol and the SO8E (SA21340PFCP) footprint were generated by script and checked against the pin table and page 10 by an independent parse; the pin types and the layout are ours, and the exposed pad's number, 9, is ours.

## Datasheet notes

- **Timeout formula.** It uses the typical 16 µA and 1.8 V; the table's ranges (8 to 24 µA, 1.4 to 2.2 V) make the result uncertain by about −48% to +145%.
- **Missing threshold.** The /RESET text refers to a falling TO threshold, VTF, that the electrical table does not list, and the table prints "/REST" for the rising threshold (VTR).
- **No conditions for /RESET low.** The 0.4 V maximum output-low row has no symbol and no sink current.
- **Short-circuit threshold.** The text says 16% of the set point; the table gives 0.264 to 0.99 V, which is 8% to 30% of 3.3 V (0.528 V is 16%).
- **Thermal figures.** The table gives θJA = 38.3 °C/W and the text 38.2 °C/W. The 2.6 W power dissipation at 25 °C corresponds to a 125 °C junction, while the absolute maximum junction temperature is 150 °C.
- **UVLO against minimum input.** The UVLO rising threshold goes up to 4 V, which is the minimum operating input voltage.
- **Pin 1 decoupling text.** The pin table asks for a 4.7 µF output capacitor and at least 10 µF on the input; the text says a 10 µF ceramic is "recommended for most applications" and 4.7 µF for stable operation over temperature.
- **Revision history.** It dates revision 1.0 to October 25, 2024 and revision 0.9 to October 25, 2023, while the page footers say © 2025.
- **TI equivalent.** This part is the Silergy equivalent of the TPS7B8433, which has no reset or power-good pin; see the [TPS7B84-Q1](site:parts/texas-instruments/tps7b84-q1/) page.
