---
manufacturer: Texas Instruments
family: TPS7B84-Q1
part: TPS7B84-Q1
category: ldo
summary: 'Automotive 150 mA LDO for the battery rail: 3–40 V in, 1.2–18 V adjustable or fixed 3.3/5 V, ±0.75%, 18 µA quiescent, enable. AEC-Q100 grade 1, VSON-8 or SOT-223.'
abstract: 'A 150 mA low-dropout regulator built to sit on a car battery: it runs from 3 to 40 V (42 V absolute maximum), draws 18 µA typical with no load and 2.5 µA when disabled, and holds its output to ±0.75% over line, load and temperature (±1% in the SOT-223). The adjustable version sets 1.2 to 18 V with two resistors against a 0.65 V reference; fixed versions give 3.3 V or 5 V. Dropout is 225 mV maximum at 150 mA for outputs of 3.3 V and above. It has an active-high enable, a brick-wall current limit (180–260 mA), thermal shutdown, an output discharge when disabled, and fast line and load transient response for cold-crank conditions. Stable with 2.2 µF or more. AEC-Q100 grade 1, in a 3 × 3 mm VSON-8 with wettable flanks or a SOT-223.'
status: active
packages:
- VSON-8 (DRB)
- SOT-223 (TPS7B84-Q1)
specs:
  vin_min_v: 3
  vin_max_v: 40
  vout_min_v: 1.2
  vout_max_v: 18
  iout_max_a: 0.15
  iq_ua: 18
  topology: Low-dropout regulator (LDO), adjustable or fixed, with enable
  extra:
  - label: Output accuracy
    value: ±0.75% (VSON, −40 to 150 °C), ±1% (SOT-223); adjustable versions tested at unity gain
  - label: Dropout at 150 mA
    value: 155 mV typical, 225 mV maximum (VSON, VOUT ≥ 3.3 V); 160 / 230 mV (SOT-223); 175 / 245 mV (adjustable, VIN = 3 V)
  - label: Quiescent current
    value: 18 µA typical, 21 µA maximum at 25 °C; 26 µA maximum to 150 °C; 2.5 µA typical, 4 µA maximum disabled
  - label: Feedback voltage
    value: 0.645–0.655 V (0.65 V typical)
  - label: Qualification
    value: AEC-Q100 grade 1, junction −40 to 150 °C
features:
- AEC-Q100 grade 1, junction −40 to 150 °C
- Input 3–40 V (42 V absolute maximum)
- Adjustable 1.2–18 V, or fixed 3.3 V and 5 V
- 150 mA output
- ±0.75% accuracy (VSON)
- 225 mV maximum dropout at 150 mA
- 18 µA typical quiescent current, 4 µA maximum disabled
- ±2% output deviation during cold crank
- Stable with 2.2 µF or more
- VSON-8 (3 × 3 mm, wettable flanks) or SOT-223
spec_groups:
- title: Input and enable
  items:
  - label: Input voltage
    value: 3–40 V
  - label: UVLO rising / falling
    value: 2.6–2.82 V (2.7 typical) / 2.38–2.6 V (2.5 typical); 230 mV hysteresis
  - label: EN low / high
    value: 0.7 V maximum / 2 V minimum; 50 nA maximum at 13.5 V
  - label: EN voltage
    value: Up to VIN + 1 V or 40 V recommended; VIN + 2 V or 42 V absolute
  - label: EN toggle
    value: 5 kHz maximum, 100 µs minimum pulse
  - label: Quiescent current
    value: 18 µA typical, 21 µA maximum (25 °C), 26 µA maximum (−40 to 150 °C), no load; 35 µA maximum at 500 µA
  - label: Shutdown current
    value: 2.5 µA typical, 4 µA maximum
- title: Output
  items:
  - label: Accuracy, VSON
    value: ±0.5% at 25 °C, ±0.75% from −40 to 150 °C (VIN = VOUT + 0.5 V to 40 V, 100 µA to 150 mA)
  - label: Accuracy, SOT-223
    value: ±0.75% at 25 °C, ±1% from −40 to 150 °C
  - label: Line / load regulation
    value: 0.2% / 0.2% (0.3% adjustable below 3.3 V), maximum
  - label: Feedback voltage / current
    value: 0.645–0.655 V / ±10 nA
  - label: Dropout, VSON fixed
    value: 125 / 175 mV at 105 mA; 155 / 225 mV at 150 mA (typical / maximum)
  - label: Dropout, SOT-223
    value: 130 / 180 mV at 105 mA; 160 / 230 mV at 150 mA
  - label: Dropout, adjustable VSON
    value: 140 / 195 mV at 105 mA; 175 / 245 mV at 150 mA (VIN = 3 V)
  - label: Current limit
    value: 180 mA minimum, 220 mA typical, 260 mA maximum (brick wall)
  - label: Load transient
    value: −2% to +10% (45 to 105 mA), −10% (0 to 150 mA), 100 µs settling, COUT = 10 µF
  - label: PSRR / noise
    value: 55 dB at 1 kHz, 150 mA / 280 µVRMS (3.3 V, 10 Hz–100 kHz)
  - label: Output capacitor
    value: 2.2–220 µF (at least 1 µF effective), ESR 1 mΩ to 2 Ω
  - label: Thermal shutdown
    value: 175 °C typical, 20 °C hysteresis
- title: Ratings, thermal and packages
  items:
  - label: Absolute maximum, IN
    value: −0.3 to 42 V
  - label: Absolute maximum, OUT / FB
    value: VIN + 0.3 V or 20 V / 20 V
  - label: ESD
    value: HBM ±2000 V; CDM ±500 V (±750 V corner pins)
  - label: θJA
    value: 50.8 °C/W (VSON), 85.5 °C/W (SOT-223), JEDEC 2s2p; 212.7 / 168.8 °C/W on 1s0p
  - label: θJC(bot) / θJB
    value: 7.5 / 22.9 °C/W (VSON); 11 / 11.3 °C/W (SOT-223)
  - label: Orderables
    value: TPS7B8401QWDRBRQ1 (adjustable), TPS7B8433QWDRBRQ1 and QDCYRQ1 (3.3 V), TPS7B8450QWDRBRQ1 and QDCYRQ1 (5 V), TPS7B8480QWDRBRQ1
design_tables:
- title: Feedback resistors with R2 = 100 kΩ (calculated)
  note: Calculated here from VOUT = 0.65 V × (1 + R1 ÷ R2) with R1 rounded to E96. The divider draws 6.5 µA, more than the 1 µA (100 × IFB) the datasheet asks for.
  columns:
  - Target
  - R1
  - R2
  - Calculated output
  rows:
  - - 1.2 V
    - 84.5 kΩ
    - 100 kΩ
    - 1.199 V
  - - 1.8 V
    - 178 kΩ
    - 100 kΩ
    - 1.807 V
  - - 2.5 V
    - 287 kΩ
    - 100 kΩ
    - 2.516 V
  - - 3.3 V
    - 412 kΩ
    - 100 kΩ
    - 3.328 V
  - - 5 V
    - 665 kΩ
    - 100 kΩ
    - 4.973 V
  - - 8 V
    - 1.13 MΩ
    - 100 kΩ
    - 7.995 V
  - - 12 V
    - 1.74 MΩ
    - 100 kΩ
    - 11.960 V
- title: Heat from a 14 V battery to 3.3 V (calculated)
  note: 'Our arithmetic: PD = (14 V − 3.3 V) × IOUT, ground current ignored, with the JEDEC 2s2p θJA (50.8 °C/W VSON, 85.5 °C/W SOT-223) and the 150 °C junction limit.'
  columns:
  - Load
  - Dissipation
  - Rise, VSON
  - Max ambient, VSON
  - Rise, SOT-223
  - Max ambient, SOT-223
  rows:
  - - 10 mA
    - 0.107 W
    - 5 °C
    - 145 °C
    - 9 °C
    - 141 °C
  - - 50 mA
    - 0.535 W
    - 27 °C
    - 123 °C
    - 46 °C
    - 104 °C
  - - 100 mA
    - 1.070 W
    - 54 °C
    - 96 °C
    - 91 °C
    - 59 °C
  - - 150 mA
    - 1.605 W
    - 82 °C
    - 68 °C
    - 137 °C
    - 13 °C
datasheet: https://www.ti.com/lit/ds/symlink/tps7b84-q1.pdf
datasheet_revision: SBVS361C (April 2020, revised November 2026)
kicad_symbol: TPS7B84-Q1.kicad_sym
verified: false
draft: true
tags:
- tps7b84-q1
- tps7b8433-q1
- tps7b8450-q1
- automotive
- aec-q100
- battery
- low-iq
---

## How it works

A PMOS low-dropout regulator with its reference at 0.65 V. On the adjustable version (TPS7B8401) two resistors set the output: VOUT = 0.65 V × (1 + R1 ÷ R2), R1 from OUT to FB; keep the divider current above 1 µA. The fixed versions (TPS7B8433 at 3.3 V, TPS7B8450 at 5 V) have the divider inside, and pin 2 of the VSON is then not connected.

**Enable.** EN is active high (above 2 V on, below 0.7 V off) and has no pull-up or pull-down: it must not float. Tie it to IN if you don't need it. When disabled, the output is actively discharged.

**Protection.** A brick-wall current limit (180–260 mA) and thermal shutdown at 175 °C; a short cycles between the two. UVLO at about 2.7 V rising, 2.5 V falling.

### Pins

From Table 4-1.

| VSON-8 (DRB) | SOT-223 (DCY) | Name | Function |
| --- | --- | --- | --- |
| 8 | 1 | IN | Input; 1 µF typical to GND, at least 500 nF for EMI |
| 7 | 2 | EN | Enable, active high; must not float |
| 1 | 3 | OUT | Output; 2.2–220 µF to GND |
| 2 | — | FB/NC | Feedback on the adjustable version; not connected on fixed versions |
| 3, 4, 6 | — | NC | No internal connection; connect to GND for heat |
| 5 | 4 (tab) | GND | Ground; connect to the thermal pad |
| Pad (9) | — | Thermal pad | Connect to GND |

### Versions

| Orderable | Output | Package |
| --- | --- | --- |
| TPS7B8401QWDRBRQ1 | Adjustable, 1.2–18 V | VSON-8 |
| TPS7B8433QWDRBRQ1, TPS7B8433QDCYRQ1 | 3.3 V | VSON-8, SOT-223 |
| TPS7B8450QWDRBRQ1, TPS7B8450QDCYRQ1 | 5 V | VSON-8, SOT-223 |
| TPS7B8480QWDRBRQ1 | Marked 7B8480; the datasheet's text does not list its voltage | VSON-8 |

The packaging addendum lists them all as Active, which is the source of the page's status.

## Example application

The datasheet's typical application (Figure 7-7) is the adjustable version with a capacitor on each side and a divider on ADJ. The design example (Table 7-1) is 6–40 V in, 5 V out at 100 mA, with a 1 µF input and a 10 µF ceramic output capacitor.

### Reference circuit

![Typical application redrawn from Figure 7-7 of the TPS7B84-Q1 datasheet: CIN on VI, EN driven separately, COUT on VO, R1 from VO to ADJ and R2 from ADJ to ground. The figure has no values; the capacitor values are the design example's. The figure also brings the ADJ node out to a terminal, which is not drawn.](schematic:tps7b84-q1-schematic.svg)

| Ref | Part | Description | Maker |
| --- | --- | --- | --- |
| U1 | TPS7B8401QWDRBRQ1 | Adjustable 150 mA automotive LDO | Texas Instruments |
| CIN | Not given | 1 µF (design example), rated above the maximum input | |
| COUT | Not given | 10 µF X5R or X7R ceramic (design example) | |
| R1, R2 | Not given | Feedback divider (first calculated table) | |

> **About the source.** Built from the TPS7B84-Q1 datasheet, SBVS361C (April 2020, revised November 2026). Figure 7-7 and the land patterns were checked on rendered pages; the electrical tables were read from the text layer, so the page stays unverified. Silergy's cross-reference list (24 November 2026) gives the SA21340P (fixed 3.3 V with power good) as a BOM-to-BOM replacement for the TPS7B8433. That part is not on this site; the site's [SA21340IAAT](site:parts/silergy/sa21340iaat/) is a related 36 V, 3.3 V LDO in a SOT-23-5.

### Worked example: 3.3 V from a 14 V battery

1. **Version.** The TPS7B8433 needs no divider.
2. **Headroom.** Dropout at 150 mA is 225 mV maximum (VSON), so it regulates down to about 3.53 V input, well into cold crank.
3. **Heat.** At 100 mA, (14 − 3.3) × 0.1 = 1.07 W. On the JEDEC board that is 54 °C of rise in the VSON and 91 °C in the SOT-223, so the SOT-223 reaches 150 °C at about 59 °C ambient (second calculated table). At 150 mA the SOT-223 is out of budget at any warm ambient; the VSON holds to about 68 °C.
4. **Standby.** 18 µA typical from the battery while the load sleeps, 2.5 µA with EN low.

## Layout

Put the input and output capacitors on the same side as the regulator and close to it, with their ground returns tied together at the GND pin on a wide copper area; TI advises against vias and long traces to the capacitors. For PSRR and noise, use separate ground planes for IN and OUT joined only at GND. Solder the VSON's pad to a ground plane with thermal vias; on the SOT-223 the tab is GND. Pin 1 of the VSON is OUT (top left); pin 1 of the SOT-223 is IN. The KiCad symbol file holds TPS7B84-Q1_VSON-8 (DRB) and TPS7B84-Q1_SOT-223 (TPS7B84-Q1), linked to footprints built from TI's DRB0008J and DCY0004A land patterns.

## What the datasheet shows

Figures 7-2 to 7-5 plot θJA and ψJB against copper area for both packages, and Figure 7-6 the allowable dissipation against ambient. No values were read from the plots for this page.

## Things to watch

- **The SOT-223 is less accurate.** ±1% against ±0.75% for the VSON, and its dropout is 5 mV higher.
- **Heat sets the current on a 12 V battery.** See the second calculated table.
- **EN must not float.** It has no internal pull.
- **No reverse-current protection.** Current flows back through the body diode if OUT is held above IN; the datasheet asks for external protection.
- **Overshoot out of dropout.** After a cold crank, the output can overshoot as the input recovers.
- **The KiCad files are ours and not yet opened in KiCad.** The symbols and footprints were generated by script and checked against Table 4-1 and the drawings by an independent parse. The SOT-223 footprint uses TI's own pads, which differ from the site's other SOT-223 page.
- **Silergy equivalent.** Silergy's cross-reference list (24 November 2026) pairs the TPS7B8433 with the [SA21340PFCP](site:parts/silergy/sa21340pfcp/), a 300 mA SO8E part with a reset output. The pinouts differ, and the TPS7B84-Q1 has no reset pin.

## Datasheet notes

- **Accuracy.** The features give ±0.75%; the SOT-223 row of the electrical table is ±1%.
- **Dropout.** The features give 225 mV maximum at 150 mA; the SOT-223 row is 230 mV and the adjustable row 245 mV.
- **Pin name.** Figure 7-7 calls the feedback pin ADJ; the pin table calls it FB/NC.
- **Missing CFF values.** Section 7.1.3 says recommended CFF values are in the Recommended Operating Conditions table, which has none.
- **Output capacitance.** The Recommended Operating Conditions allow up to 220 µF; section 7.2.2.2 says 200 µF.
- **Enable voltage.** Recommended up to VIN + 1 V, absolute maximum VIN + 2 V.
- **Typos.** "accordancewith" (ESD footnote), "disscussed" (section 7.1.6.2).
