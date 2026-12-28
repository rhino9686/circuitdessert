---
manufacturer: Silergy
family: SA21340PDAD
part: SA21340PDAD
category: ldo
summary: 'Automotive LDO, ±2% output: 40 V absolute maximum input, 300 mV typical dropout at 300 mA, 15 µA quiescent, enable, short-circuit hiccup, over-temperature protection, AEC-Q100 grade 1.'
abstract: A 300 mA linear regulator with a fixed 3.3 V output for automotive 12 V and 24 V systems, in a DFN3×3-8 package with an exposed pad. It takes 4 to 36 V in (40 V absolute maximum) and holds the output to ±2% over temperature (3.234 to 3.366 V); the datasheet gives no tighter figure at 25 °C. Dropout is 300 mV typical (600 mV maximum) at 300 mA, and quiescent current is 15 µA typical, 22 µA maximum. An active-high enable pin controls the output (shutdown current 5 µA maximum). It limits output current at 900 mA typical, and if the output falls below about 0.53 V it shuts down for about 16 ms and restarts with a soft start, repeating until the fault clears or the die reaches 170 °C. It is AEC-Q100 grade 1. The datasheet is Rev1.0, the initial release of April 22, 2025.
status: active
packages:
- DFN3×3-8 (SA21340PDAD)
specs:
  vin_min_v: 4
  vin_max_v: 36
  vout_min_v: 3.3
  vout_max_v: 3.3
  iout_max_a: 0.3
  iq_ua: 15
  topology: Low-dropout regulator (LDO), fixed 3.3 V, with enable and short-circuit hiccup protection
  extra:
  - label: Output accuracy
    value: ±2% over −40 to 125 °C (3.234–3.366 V); no 25 °C figure is given
  - label: Dropout voltage
    value: 300 mV typical, 600 mV maximum at 300 mA; 150 / 300 mV at 150 mA; 1.5 / 3 mV at 1 mA
  - label: Quiescent current
    value: 15 µA typical, 22 µA maximum at no load
  - label: Current limit
    value: 600 mA minimum, 900 mA typical, 1200 mA maximum (output forced to 3 V)
  - label: Qualification
    value: AEC-Q100 grade 1
  - label: Absolute maximum
    value: IN and EN 40 V, OUT 8 V
features:
- Wide input voltage range, 4 V to 36 V
- Fixed 3.3 V output, ±2% over temperature
- Low dropout voltage, 300 mV typical at the full 300 mA load
- Ultra-low quiescent current and extremely low shutdown current
- Enable input
- Stable with tantalum or ceramic output capacitors, 1 µF to 68 µF
- Over-current limit, output short-circuit protection (hiccup mode) and over-temperature protection with automatic recovery
- AEC-Q100 grade 1
- DFN3×3-8 package with exposed pad, MSL 1, RoHS compliant and halogen free
spec_groups:
- title: Input and enable
  items:
  - label: Input voltage range
    value: 4–36 V; 40 V absolute maximum on IN and EN
  - label: UVLO threshold, VIN rising
    value: 2.9 V minimum, 3.3 V typical, 4 V maximum
  - label: UVLO hysteresis
    value: 200 mV typical
  - label: EN high / low
    value: 1.5 V minimum / 0.4 V maximum; do not leave floating
  - label: Shutdown current
    value: 5 µA maximum (VEN = 0 V, TJ −40 to 125 °C)
  - label: Quiescent current, no load
    value: 15 µA typical, 22 µA maximum
  - label: Quiescent current, 0.5 mA load
    value: 16 µA typical, 23 µA maximum; 18 µA typical at TJ = 25 °C
- title: Output and regulation
  items:
  - label: Output voltage
    value: 3.3 V typical; accuracy −2% to +2% (3.234–3.366 V, our arithmetic)
  - label: Line regulation (5 mA, 4–36 V)
    value: 1 mV/V typical, 1.5 mV/V maximum
  - label: Load regulation (VIN 5 V, 5–300 mA)
    value: 27.5 mV/A typical, 55 mV/A maximum
  - label: Dropout, 1 mA
    value: 1.5 mV typical, 3 mV maximum
  - label: Dropout, 150 mA
    value: 150 mV typical, 300 mV maximum
  - label: Dropout, 300 mA
    value: 300 mV typical, 600 mV maximum
  - label: Soft-start time
    value: 1 ms typical
  - label: PSRR, 1 kHz
    value: 53 dB typical (COUT 4.7 µF, 150 mA; by design)
  - label: Output capacitor
    value: 1–68 µF with ESR 1 mΩ to 1 Ω; 4.7 µF low-ESR ceramic recommended, 22 µF or more for lower noise and better transients
  - label: Input capacitor
    value: At least 0.1 µF X7R or better close to IN; 10 µF low-ESR ceramic recommended
- title: Protection
  items:
  - label: Current limit (VOUT forced to 3 V)
    value: 600 mA minimum, 900 mA typical, 1200 mA maximum
  - label: Output short threshold
    value: 0.264 V minimum, 0.528 V typical, 0.99 V maximum (VOUT forced from 3.3 V to 0 V)
  - label: Output short off time
    value: 16 ms typical
  - label: Thermal shutdown
    value: 155 °C minimum, 170 °C typical, 185 °C maximum; 20 °C hysteresis
- title: Ratings, thermal and package
  items:
  - label: Absolute maximum
    value: IN and EN −0.3 to 40 V; OUT −0.3 to 8 V
  - label: Temperature
    value: Junction −40 to 150 °C; ambient −40 to 125 °C recommended; storage −65 to 150 °C; lead 260 °C (10 s)
  - label: ESD
    value: HBM ±2000 V, CDM ±500 V
  - label: Junction to ambient (θJA)
    value: 233.5 °C/W on a 1s0p board (JEDEC 51-3); 45.3 °C/W on a 2s2p board with thermal vias (JEDEC 51-5, 51-7)
  - label: Junction to case, top / bottom (θJC)
    value: 26.4 / 5.4 °C/W
  - label: Junction to board (θJB, ΨJB)
    value: 20.8 °C/W; 13.24 °C/W
  - label: Power dissipation at 25 °C ambient
    value: 0.53 W (1s0p), 2.75 W (2s2p)
  - label: Package
    value: DFN3×3-8 with exposed pad; body 2.90–3.10 × 2.90–3.10 mm, 0.80–0.90 mm high
  - label: Ordering
    value: SA21340PDAD, DFN3×3-8, top mark HLDxyz, 5000 per 13-inch reel (12 mm tape, 8 mm pocket pitch)
design_tables:
- title: Largest continuous load current from the power limit (calculated)
  note: Calculated here as (150 °C − TA) ÷ θJA ÷ (VIN − 3.3 V), with the datasheet's two θJA values, capped at the 300 mA rating and rounded to the nearest milliampere. The 150 °C junction limit is the one that reproduces the datasheet's own 0.53 W and 2.75 W at 25 °C ((150 − 25) ÷ 233.5 and ÷ 45.3). The ground-current term (15 µA at no load) is ignored. A real board differs from either test board. The last column is the dissipation at the full 300 mA.
  columns:
  - VIN
  - 25 °C, 1s0p (233.5 °C/W)
  - 25 °C, 2s2p (45.3 °C/W)
  - 85 °C, 1s0p
  - 85 °C, 2s2p
  - PD at 300 mA
  rows:
  - - 5 V
    - 300 mA
    - 300 mA
    - 164 mA
    - 300 mA
    - 0.51 W
  - - 6.3 V
    - 178 mA
    - 300 mA
    - 93 mA
    - 300 mA
    - 0.90 W
  - - 8 V
    - 114 mA
    - 300 mA
    - 59 mA
    - 300 mA
    - 1.41 W
  - - 12 V
    - 62 mA
    - 300 mA
    - 32 mA
    - 165 mA
    - 2.61 W
  - - 14 V
    - 50 mA
    - 258 mA
    - 26 mA
    - 134 mA
    - 3.21 W
  - - 24 V
    - 26 mA
    - 133 mA
    - 13 mA
    - 69 mA
    - 6.21 W
  - - 36 V
    - 16 mA
    - 84 mA
    - 9 mA
    - 44 mA
    - 9.81 W
datasheet: https://www.silergy.com/download/downloadFile?id=5725&type=product&ftype=note
datasheet_revision: Rev1.0 (Apr. 22, 2025), initial release
kicad_symbol: SA21340PDAD.kicad_sym
verified: true
draft: true
tags:
- sa21340pdad
- sa21340p
- ldo
- automotive
- aec-q100
- enable
- dfn3x3-8
- fixed-3v3
- high-voltage-ldo
---

## How it works

The SA21340PDAD is a high-input-voltage linear regulator with a fixed 3.3 V output and a 300 mA load rating. The block diagram (Figure 2) shows a main FET controlled by an error amplifier against an internal reference, with an under-voltage lockout, an on/off block for EN, soft-start control, an output current limit, short-circuit protection, an over-temperature block and an output discharge switch.

**Enable and start-up.** EN is active high (1.5 V or more on, 0.4 V or less off) and must not float. Once VIN is above the UVLO threshold and EN is high, a soft start of about 1 ms begins. The UVLO threshold is between 2.9 and 4 V (3.3 V typical) rising, with 200 mV of hysteresis.

**Short-circuit hiccup.** If OUT falls below about 16% of its set point (the datasheet's threshold is 0.528 V typical, 0.264 to 0.99 V over the part), the regulator shuts down for about 16 ms and then restarts with a full soft-start cycle. If the short is still there it repeats, until the over-temperature protection trips instead: it turns the output off at 170 °C and back on about 20 °C lower.

**Capacitors.** At least 0.1 µF X7R or better on IN, close to the pins, with a 10 µF low-ESR ceramic recommended for most applications; a 4.7 µF low-ESR ceramic on OUT for stability over temperature. The stable region is 1 to 68 µF with 1 mΩ to 1 Ω of ESR. The datasheet says larger output capacitors such as 22 µF reduce noise and improve transient response and PSRR, and that some ceramic dielectrics change a lot with temperature.

**Heat.** Dropout is small, but the drop from a 12 V or 24 V supply to 3.3 V is not, and the exposed pad is what carries the heat: the datasheet's θJA is 233.5 °C/W on a basic single-layer board and 45.3 °C/W on a four-layer board with thermal vias. See the calculated table.

### Pin Descriptions

From the pin table and top view (page 2).

| Pin | Name | Function |
| --- | --- | --- |
| 1 | OUT | Regulated output; 4.7 µF ceramic to ground |
| 2, 3, 4, 6 | NC | No connection; leave floating or connect to GND |
| 5 | GND | Ground; connect to the thermal pad |
| 7 | EN | Enable, active high; do not leave floating |
| 8 | IN | Input; at least 0.1 µF ceramic to ground |
| Pad | Exposed pad | Connect to the ground plane; the pin table gives it no number, and 9 is ours |

### Compared with the other SA21340 parts

| | SA21340PDAD | SA21340IAAT | SA21340PFCP |
| --- | --- | --- | --- |
| Package | DFN3×3-8 | SOT23-5 | SO8E |
| Output current | 300 mA | 150 mA | 300 mA |
| Enable pin | Yes (pin 7) | No | Yes |
| Reset output | No | No | Yes, programmable timeout |
| Dropout at full load | 300 mV typical, 600 mV maximum | 150 mV typical, 300 mV maximum | 300 mV typical, 540 mV maximum |
| Output accuracy | ±2% over temperature | ±2% over temperature | ±2% over temperature, ±1% at 25 °C |
| Thermal shutdown, typical | 170 °C | 150 °C | 170 °C |
| θJA | 233.5 / 45.3 °C/W (1s0p / 2s2p) | 210 °C/W | 38.3 °C/W |
| Top mark | HLDxyz | 2fxyz | GMYxyz |

The pinouts are not compatible. See the pages for the [SA21340IAAT](site:parts/silergy/sa21340iaat/), the [SA21340PFCP](site:parts/silergy/sa21340pfcp/) and the [SY2A27352I](site:parts/silergy/sy2a27352i-sa21340i/), which is the same function as the SA21340PFCP under another name.

## Example application

The datasheet gives the circuit twice: Figure 1 on the front page (CIN 10 µF, COUT 4.7 µF and REN 1 MΩ, with a switch from IN to EN) and the "Schematic" on page 14, which draws the same circuit with designators C1, C2, R1 and K1 and adds voltage ratings and a bill of materials. The drawing here uses the page 14 designators.

### Reference circuit

![Typical application redrawn from Figure 1 and page 14 of the SA21340PDAD datasheet: VIN of 4 V to 36 V in, 3.3 V out, with a 10 µF input capacitor C1, a switch K1 from VIN to EN and a 1 MΩ pull-down R1 on EN, and a 4.7 µF output capacitor C2. The four no-connect pins are not drawn. Figure 1 names these CIN, REN and COUT; the VIN and VOUT flags are ours.](schematic:sa21340pdad-schematic.svg)

| Ref | Part | Description | Maker |
| --- | --- | --- | --- |
| U1 | SA21340PDAD | 3.3 V, 300 mA automotive LDO, DFN3×3-8 | Silergy |
| C1 | GRM31CD71H106K | 10 µF, 50 V, X7T, 1206 | Murata |
| C2 | GRM31CR71H475K | 4.7 µF, 50 V, X7R, 1206 | Murata |
| R1 | Not given | 1 MΩ, 1%, 0603 (pulls EN to ground while K1 is open) | |
| K1 | ON / OFF switch | Connects VIN to EN; any logic signal above 1.5 V does the same | |

> **About the source.** Built from the SA21340PDAD datasheet, Rev1.0 (initial release, April 22, 2025), as attached by the user. The PDF footer on every page reads "Silergy Corp. Confidential-prepared for Buyer Use Only", so the file may not be the public datasheet; a text summary of the file that Silergy's product page links (dated August 8, 2025) gave the same title, revision and history, but it was not compared page by page. Pages 1, 2, 3, 4, 14 and 15 were compared with rendered images (cover and Figure 1, ordering, pinout, pin table and block diagram, the ratings and electrical tables, the schematic and BOM, the package outline); the rest was read from the text layer. The status "active" comes from the Silergy product page, which lists the lifecycle as "Production" and the part as AEC-Q100 grade 1 (read December 4, 2026).

### Worked example: 12 V in, 3.3 V at 300 mA

1. **Dissipation.** (12 V − 3.3 V) × 0.3 A is 2.61 W; the 15 µA of ground current adds under 0.2 mW (calculated).
2. **Four-layer board.** With θJA = 45.3 °C/W the junction sits 118 °C above ambient, so 150 °C is reached at about 32 °C ambient. That is 95% of the 2.75 W the datasheet gives at 25 °C, so the full 300 mA from 12 V only works on a board as good as the datasheet's four-layer one and in a cool enclosure (calculated).
3. **Basic board.** On the 233.5 °C/W single-layer board the same load would raise the junction about 609 °C, so there the part supplies about 62 mA at 25 °C ambient and about 32 mA at 85 °C (the calculated table).
4. **Headroom.** The 3.3 V output needs 3.3 V plus the dropout (up to 600 mV at 300 mA, so 3.9 V) at the input, but the UVLO threshold can be as high as 4 V rising.

## Layout

The datasheet says to place the input and output capacitors as close to the device as possible, keep all power traces short and wide, connect the exposed pad to a large ground copper area with multiple GND vias, and use a 2-layer or 4-layer board. Its layout drawing (Figure 3) puts C1 beside IN and C2 beside OUT with R1 and K1 on the EN side. The package outline page (15) gives the DFN3×3-8 drawing and a "Recommended PCB layout (Reference only)". Pin 1 is OUT. The KiCad symbol is ours, built from the pin table; its pins 2, 3, 4 and 6 are the four no-connects and EP is the exposed pad. The footprint has its own package page, DFN3×3-8 (SA21340PDAD), because its pad sizes and exposed pad differ from the other two DFN3×3-8 pages on this site.

## What the datasheet shows

The typical characteristics (quiescent, ground and shutdown current against input voltage, load and temperature; dropout and output voltage against load, line and temperature; current limit; PSRR; start-up and shutdown from EN and VIN at 45 mA and 300 mA; load and line transients; short-circuit protection at −40, 25 and 85 °C) are plots. No values were read from them.

## Things to watch

- **Power, not current, sets the limit.** See the calculated table: from 12 V the part can supply the full 300 mA only on the four-layer test board, and from 24 V or 36 V it supplies far less on any board.
- **The thermal numbers depend on the board.** The same part has θJA of 233.5 or 45.3 °C/W depending on copper and vias under the pad; the datasheet's 2.75 W needs the second.
- **EN must be driven.** The datasheet says not to leave it floating. The figure's switch and 1 MΩ pull-down give a jumper-selected enable; tie EN to IN if you do not need control.
- **UVLO against the operating range.** The rising threshold is 2.9 to 4 V and the operating range starts at 4 V, so a slowly rising supply may not start until close to 4 V.
- **Output tolerance is ±2% over temperature only.** No separate 25 °C figure is given; the SA21340PFCP's datasheet adds ±1% at 25 °C.
- **Dropout maximum is 600 mV at 300 mA.** The SA21340PFCP's is 540 mV.
- **Hiccup restart.** A short produces repeating 16 ms shutdowns with soft-start restarts, not a steady current limit.
- **OUT is rated 8 V.** A load that can back-feed OUT above that is outside the ratings.
- **C1's part is X7T.** The BOM's 10 µF/50 V X7T part loses capacitance with DC bias; check the effective value at your input voltage.
- **Four NC pins.** The pin table says to leave them floating or connect them to GND.
- **Preliminary document.** Rev1.0 is an initial release, and the limits are guaranteed by design, test or statistical correlation (Note 8).
- **The KiCad files are ours and not yet opened in KiCad.** The symbol and footprint were generated by script and checked against the pin table and the printed dimensions by an independent parse, but nobody has loaded them in KiCad. The pin types and the symbol layout are our choices, and the exposed pad's number, 9, is ours.
- **Related parts.** The [SA21340IAAT](site:parts/silergy/sa21340iaat/) is the 150 mA version without an enable pin in a SOT23-5, and the [SA21340PFCP](site:parts/silergy/sa21340pfcp/) and [SY2A27352I](site:parts/silergy/sy2a27352i-sa21340i/) add a programmable reset in an SO8E. The [TPS7B84-Q1](site:parts/texas-instruments/tps7b84-q1/) is TI's 3.3 V option in a SOT-223.

## Datasheet notes

- **Load regulation units.** The electrical table gives it in mV/A (27.5 typical, 55 maximum), while the SA21340IAAT and SA21340PFCP datasheets give 0.25% and 0.5%. At 3.3 V and a 295 mA step the mV/A figures are about 0.25% and 0.49% (calculated).
- **PSRR conditions.** 53 dB is given at 1 kHz with a 150 mA load; the siblings give 100 Hz and 100 kHz figures at 10 mA. The note says "guaranteed by design".
- **Ambient or junction.** The recommended range gives −40 to 125 °C ambient and −40 to 150 °C junction; the electrical table heading says TA from −40 to 125 °C with TA ≤ TJ ≤ 150 °C.
- **Features against the page.** The feature list says "extremely low shutdown current", and the table gives 5 µA maximum.
- **Revision history.** Only revision 1.0, the initial release of April 22, 2025, is listed.
- **What was compared.** The electrical and ratings tables were compared with pages 3 and 4 as rendered, and the numbers match; the performance plots and the tape-and-reel drawing were not read.
