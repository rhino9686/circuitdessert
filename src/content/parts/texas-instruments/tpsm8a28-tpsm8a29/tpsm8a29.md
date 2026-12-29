---
manufacturer: Texas Instruments
family: TPSM8A28 / TPSM8A29
part: TPSM8A29
category: buck-converter
summary: '15 A step-down power module with the inductor inside, 4–16 V in (2.7 V with bias), 0.6–5.5 V out, D-CAP3, 600/800/1000 kHz, remote sense, programmable limit, B3QFN-25 (RDG). TPSM8A28: 12 A.'
abstract: A family of two 16 V step-down power modules in a 6.5 × 7.5 × 4.0 mm B3QFN package with a 0.6 µH inductor, the input and boot capacitors and the VCC capacitor inside. The TPSM8A29, on this page, delivers 15 A from 4 V to 16 V with its internal LDO, or from 2.7 V with a 4.75 V to 5.3 V supply on VCC; the TPSM8A28 delivers 12 A from 3 V. The output is 0.6 V to 5.5 V, set by a divider to FB, with a differential remote sense through VSNS−. D-CAP3 control gives a fast load-step response with all-ceramic output capacitors. One resistor on MODE selects skip mode or forced continuous mode and 600, 800 or 1000 kHz; a resistor on TRIP sets the valley current limit; a capacitor on SS/REFIN lengthens the 1.5 ms soft start, and that pin can take an external reference for tracking. PGOOD is open drain. An over-current fault gives hiccup, and over-voltage latches off. The datasheet shows one circuit (Figure 8-1), a 12 V to 1 V design at 15 A.
status: active
packages:
- B3QFN-25 (RDG)
specs:
  vin_min_v: 4
  vin_max_v: 16
  vout_min_v: 0.6
  vout_max_v: 5.5
  iout_max_a: 15
  topology: Synchronous step-down module, D-CAP3, valley current limit, inductor inside; skip mode or FCCM at 600, 800 or 1000 kHz
  extra:
  - label: Orderable parts
    value: TPSM8A29RDGR (1000 per large reel; also the .A, G4 and G4.A variants) and TPSM8A28RDGR; Active, NIPDAU, MSL 3 at 250 °C, −40 to 125 °C, top mark TPSM8A29
  - label: Input with bias
    value: 2.7–16 V with 4.75–5.3 V on VCC; TPSM8A28 3–16 V with the internal LDO
  - label: Reference
    value: 0.6 V; 0.594 / 0.606 V over −40 to 125 °C
  - label: Inductor
    value: 0.6 µH built in (the equation uses 0.61 µH)
  - label: Current limit
    value: Valley, set by RTRIP; 14.8 / 18.4 / 21.7 A at 0 to 3.3 kΩ (TPSM8A29)
  - label: Quiescent / shutdown
    value: 680 µA typical, 850 µA maximum (not switching) / 9.5 µA typical, 20 µA maximum (VIN 12 V)
  - label: Equivalent
    value: Silergy SQ76106C3 (equivalent; not pin-to-pin, see the comparison below)
features:
- 'TPSM8A29: 4 V to 16 V, 15 A; TPSM8A28: 3 V to 16 V, 12 A'
- 2.7 V to 16 V input with an external 4.75 V to 5.3 V bias on VCC
- 0.6 V to 5.5 V output; 0.6 V reference ±1% from −40 to 125 °C
- Integrated MOSFETs, 0.6 µH inductor and basic passives
- D-CAP3 control; all-ceramic output capacitors
- FCCM or auto-skip; 600, 800 or 1000 kHz by one resistor
- Differential remote sense (VSNS−); external reference input (REFIN) for tracking
- Programmable current limit (TRIP) and soft start; prebiased start-up
- Hiccup on OC and UV, latch-off on OV; open-drain PGOOD
- 6.5 × 7.5 × 4.0 mm B3QFN (RDG) package
spec_groups:
- title: Input, output and reference
  items:
  - label: Input voltage
    value: TPSM8A29 4–16 V (internal LDO); TPSM8A28 3–16 V; both 2.7–16 V with VCC bias; 18 V absolute maximum
  - label: Output voltage
    value: 0.6–5.5 V
  - label: Reference VREF
    value: 600 mV at 25 °C; 594 / 606 mV over −40 to 125 °C; 597 / 603 mV over 0 to 70 °C
  - label: VCC
    value: Internal LDO 4.5 V (4.32 / 4.68 V), 105 mA typical limit; external bias 4.75–5.3 V
  - label: VCC UVLO
    value: Rising 2.80 / 2.87 / 2.94 V; falling 2.62 / 2.70 / 2.77 V
  - label: VIN UVLO
    value: Rising 2.1 / 2.4 / 2.7 V; falling 1.55 / 1.85 / 2.15 V
  - label: Quiescent / shutdown current
    value: 680 µA typical, 850 µA maximum / 9.5 µA typical, 20 µA maximum
  - label: FB input current
    value: 50 nA typical, 100 nA maximum
- title: Switching, timing and control
  items:
  - label: Switching frequency
    value: 'FCCM: RMODE 0 Ω 490 / 620 / 750 kHz; 30.1 kΩ 720 / 800 / 880 kHz; 60.4 kΩ 840 / 1000 / 1250 kHz (VIN 12 V, VOUT 1.2 V)'
  - label: Minimum on / off time
    value: 70 / 85 ns (typical / maximum) / 220 ns
  - label: EN thresholds
    value: Rising 1.17 / 1.22 / 1.27 V; falling 0.97 / 1.02 / 1.07 V; internal pull-down 6.5 MΩ
  - label: Soft start
    value: 1 / 1.5 ms (SS open); source 36 µA, sink 12 µA
  - label: Output discharge
    value: 70 Ω
  - label: PGOOD
    value: Rising low to high 89 / 92.5 / 95%; falling 77 / 80 / 83%; high on the high side 113 / 116 / 119%; sink 25 mA, 400 mV at 5.5 mA; delay 1.0 / 1.4 ms rise, 0.5 / 5 µs fall
- title: Protection and thermal
  items:
  - label: Current limit, valley (TPSM8A29)
    value: 'RTRIP 0 to 3.3 kΩ: 14.8 / 18.4 / 21.7 A; 4.02 kΩ: 12.0 / 14.2 / 16.3 A; 4.99 kΩ: 9.9 / 12.0 / 14.1 A; 10 kΩ: 3.9 / 6.0 / 8.1 A'
  - label: Negative limit
    value: −12 / −10 / −8 A
  - label: UVP / OVP
    value: 80% with 68 µs wait, then hiccup of about 14 ms (or latch, by option) / 113 / 116 / 119%
  - label: Thermal shutdown
    value: 165 °C, 30 °C hysteresis, non-latching
  - label: Thermal resistance (25-pin RDG)
    value: RθJA 21.6, RθJC(top) 7.5, RθJB 13.0 °C/W
  - label: ESD
    value: HBM ±2000 V, CDM ±500 V
design_tables:
- title: 'MODE pin: mode and frequency (datasheet Table 7-1)'
  note: Open at power-on gives 600 kHz skip mode. The pin is read during the power-on delay; no capacitor on MODE.
  columns:
  - MODE pin
  - Mode
  - Frequency (kHz)
  rows:
  - - Short to VCC
    - Skip
    - '600'
  - - 243 kΩ ± 10% to AGND
    - Skip
    - '800'
  - - 121 kΩ to AGND
    - Skip
    - '1000'
  - - 60.4 kΩ to AGND
    - FCCM
    - '1000'
  - - 30.1 kΩ to AGND
    - FCCM
    - '800'
  - - Short to AGND
    - FCCM
    - '600'
- title: Current limit against RTRIP (datasheet)
  note: Measured values; the datasheet also gives KOCL of 60000 A·Ω for its equation.
  columns:
  - RTRIP
  - Valley limit (min / typ / max)
  - Valid for
  rows:
  - - 0 to 3.3 kΩ
    - 14.8 / 18.4 / 21.7 A
    - TPSM8A29 only
  - - 4.02 kΩ
    - 12.0 / 14.2 / 16.3 A
    - both
  - - 4.99 kΩ
    - 9.9 / 12.0 / 14.1 A
    - both
  - - 10 kΩ
    - 3.9 / 6.0 / 8.1 A
    - both
- title: RTRIP for a target limit, 12 V to 1 V at 600 kHz (calculated)
  note: RTRIP = KOCL ÷ (IOCLIM − ½ × (VIN − VO) × VO ÷ (VIN × L × fSW)), with KOCL 60000 A·Ω and L 0.6 µH, from the datasheet's Equation 5. The datasheet's own table at 4.02 kΩ gives 14.2 A typical against 14.9 A for KOCL ÷ RTRIP alone, so check the result on a board. The TPSM8A28 accepts RTRIP of 4.02 kΩ or more; the TPSM8A29, 0 Ω to 14.7 kΩ.
  columns:
  - Target limit
  - RTRIP exact
  - Nearest E96
  - Ripple, peak to peak
  rows:
  - - 12 A
    - 5.59 kΩ
    - 5.62 kΩ
    - 2.55 A
  - - 14 A
    - 4.71 kΩ
    - 4.75 kΩ
    - 2.55 A
  - - 16 A
    - 4.07 kΩ
    - 4.12 kΩ
    - 2.55 A
  - - 18 A
    - 3.59 kΩ
    - 3.57 kΩ
    - 2.55 A
- title: Feedback divider with R2 = 10 kΩ (calculated)
  note: R1 = (VOUT − 0.6 V) ÷ 0.6 V × R2, the datasheet's Equation 7. R2 of 1 kΩ to 20 kΩ; 10 kΩ recommended. Figure 8-1 uses R1 6.65 kΩ for 1 V out.
  columns:
  - VOUT
  - R1, exact
  - R1, E96
  - Resulting VOUT
  rows:
  - - 1 V
    - 6.67 kΩ
    - 6.65 kΩ
    - 0.999 V
  - - 1.2 V
    - 10 kΩ
    - 10 kΩ
    - 1.200 V
  - - 1.8 V
    - 20 kΩ
    - 20 kΩ
    - 1.800 V
  - - 2.5 V
    - 31.7 kΩ
    - 31.6 kΩ
    - 2.496 V
  - - 3.3 V
    - 45 kΩ
    - 45.3 kΩ
    - 3.318 V
  - - 5 V
    - 73.3 kΩ
    - 73.2 kΩ
    - 4.992 V
- title: Enable divider in the datasheet circuit (calculated)
  note: The datasheet says "about 3.7 V"; the divider gives the figures here from the EN thresholds.
  columns:
  - Item
  - Value
  rows:
  - - REN_T / REN_B
    - 20 kΩ / 10 kΩ
  - - Start-up input
    - '3.66 V typical (1.17 to 1.27 V on EN: 3.51 to 3.81 V)'
  - - Stop input
    - 3.06 V typical
datasheet: https://www.ti.com/lit/ds/symlink/tpsm8a29.pdf
datasheet_revision: SLVSFQ9A (August 2021, revised November 2021); packaging addendum dated 18 September 2026
kicad_symbol: TPSM8A29.kicad_sym
verified: false
draft: true
tags:
- tpsm8a29
- tpsm8a28
- tpsm8a29rdgr
- module
- buck
- 15a
- 16v
- inductor-inside
- dcap3
- remote-sense
- b3qfn
- sq76106c3
---

## How it works

The TPSM8A28 and TPSM8A29 are buck modules with the inductor, input capacitors, boot capacitor and VCC capacitor inside. The TPSM8A29 takes 4 V to 16 V and delivers 15 A (the TPSM8A28, 3 V to 16 V and 12 A), and with 4.75 V to 5.3 V on VCC both run from 2.7 V. The output is 0.6 V to 5.5 V, VOUT = 0.6 V × (1 + R1 ÷ R2), with the divider tied to VSNS− so that the sense is differential. D-CAP3 control has no external compensation.

**Mode and frequency.** One resistor from MODE to AGND, or a short to VCC or AGND, selects skip mode or FCCM and 600, 800 or 1000 kHz (Table 7-1 below). The pin is read during the power-on delay.

**Current limit.** RTRIP on TRIP sets a cycle-by-cycle valley limit. When the output falls below 80%, the converter shuts down after 68 µs and retries after about 14 ms (hiccup); over-voltage latches off.

**Soft start and tracking.** The soft start is at least 1.5 ms, fixed internally. A capacitor from SS/REFIN to VSNS− lengthens it, and an external voltage on SS/REFIN is used as the reference for tracking. The datasheet advises against a capacitor from SS/REFIN to AGND.

**Enable.** EN floating disables the converter. The datasheet says not to tie it to VIN directly (its maximum is 5.5 V), so its circuit uses a divider.

### Versions and part numbers

| Item | TPSM8A28 | TPSM8A29 |
| --- | --- | --- |
| Output current | 12 A | 15 A |
| Input with the internal LDO | 3–16 V | 4–16 V |
| Input with a VCC bias of 4.75–5.3 V | 2.7–16 V | 2.7–16 V |
| RTRIP range | 4.02–14.7 kΩ | 0–14.7 kΩ |
| Orderable | TPSM8A28RDGR | TPSM8A29RDGR (and .A, G4, G4.A) |
| Top mark | TPSM8A28 | TPSM8A29 |

The TPSM8A28 is not covered by this page beyond this table; its electrical limits differ.

### Pin Descriptions

| Pin | Name | Function |
| --- | --- | --- |
| 1, 20, 21, 22, 24, 25 | PGND | Power ground of the internal low-side MOSFET |
| 2 | SW | Switching terminal; no external connection; do not connect |
| 3 | VCC | Internal 4.5 V LDO output. Float, or connect an external 4.75–5.3 V supply to save LDO losses. A 1 µF capacitor is built in |
| 4, 5, 16, 17, 23 | VIN | Power input for the MOSFETs and the internal LDO; place the input capacitors close to VIN and PGND |
| 6 | BOOT | High-side gate driver supply; the boot capacitor is built in; do not connect |
| 7 | MODE | Skip or FCCM and frequency, by a resistor to AGND (Table 7-1); ±1% recommended |
| 8, 14 | AGND | Analog ground; reference for the control circuits (use 8; 14 is tied internally) |
| 9 | TRIP | Current-limit setting: resistor to AGND; ±1% highly recommended |
| 10, 11 | VOUT | Inductor output; connect to the output capacitors |
| 12 | FB | Feedback; divider from VOUT to VSNS− sets the output voltage |
| 13 | VSNS− | Remote-sense return, and the ground of the internal reference; short to AGND for single-ended sensing |
| 15 | SS/REFIN | Soft-start capacitor to VSNS−; also the reference input for tracking (1.5 ms minimum soft start is fixed) |
| 18 | EN | Enable; floating before start-up disables the converter; maximum 5.5 V; do not connect directly to VIN |
| 19 | PGOOD | Open-drain power good; goes low after a 2 µs delay when FB leaves its limits |

## Example application

The datasheet's Figure 8-1 design example: 12 V (9.6 to 14.4 V) to 1.0 V at 15 A, 600 kHz in FCCM, 1.5 ms soft start.

![Application schematic redrawn from Figure 8-1 of the TPSM8A29 datasheet: VIN with 2 × 22 µF, EN from a 20 kΩ and 10 kΩ divider, MODE to AGND, RTRIP 4.02 kΩ, PGOOD with 30.1 kΩ to VCC, R1 6.65 kΩ with Cff and R2 10.0 kΩ on FB, VSNS− to ground through 0 Ω, 8 × 47 µF at the output, a net tie between AGND and PGND; SS/REFIN, BOOT and SW not connected.](schematic:tpsm8a29-schematic.svg)

| Ref | Part | Description | Maker |
| --- | --- | --- | --- |
| U1 | TPSM8A29RDGR | 15 A step-down power module | Texas Instruments |
| CIN | 22 µF | 2 pieces, ceramic | |
| COUT | 47 µF | 8 pieces, ceramic (about 357 µF effective, per the datasheet) | |
| REN_T | 20 kΩ | EN divider, top | |
| REN_B | 10 kΩ | EN divider, bottom | |
| RTRIP | 4.02 kΩ | Current limit | |
| RPGOOD | 30.1 kΩ | PGOOD to VCC (as drawn) | |
| R1 | 6.65 kΩ | Feedback, top | |
| R2 | 10.0 kΩ | Feedback, bottom | |
| Cff | no value given | Optional feed-forward across R1 | |
| NT1 | net tie | Joins AGND and PGND | |

> **About the source.** Built from TI's TPSM8A28/TPSM8A29 datasheet, SLVSFQ9A (revised November 2021), as supplied by the user. The pin table, the MODE table, the design example and Figure 8-1 were read as text and on rendered pages; the electrical tables were read as text only, so the page is not marked verified. The packaging addendum (18 September 2026) lists the orderables as Active. The datasheet gives no maker part numbers for this circuit, so the table has values only; the Cff value is not given.

### Worked example: the datasheet's 12 V to 1 V at 15 A

The design example's own figures, with our checks; nothing was measured.

| Quantity | Value |
| --- | --- |
| Output voltage | 0.6 V × (1 + 6.65 ÷ 10) = 0.999 V |
| Duty cycle / on-time at 600 kHz | 8.3% / about 139 ns (70 ns minimum) |
| Input capacitor RMS current | 4.588 A (datasheet), against 15 A × √(0.083 × 0.917) = 4.1 A by our formula |
| Output capacitance | 8 × 47 µF, about 357 µF effective; the minimum for stability is 105.5 µF, and the maximum below 1172.7 µF (datasheet) |
| Current limit | RTRIP 4.02 kΩ gives about 16.2 A by Equation 5 (our calculation), 14.2 A typical valley in the table |
| EN start-up | about 3.7 V on VIN: the datasheet; 3.66 V by our calculation from 1.22 V |

## Similar part from Silergy

The [SQ76106C3](site:parts/silergy/sq76106c3/) is also a 15 A module for up to 16 V with the inductor inside. It is an equivalent in function, **not a pin-to-pin one**: a different package, different pins, and different resistor values for the same modes.

| Item | TPSM8A29 (SLVSFQ9A) | SQ76106C3 (Rev. 1.0A) |
| --- | --- | --- |
| Input | 4–16 V with the LDO; 2.7–16 V with bias | 4.5–16 V |
| Output | 0.6–5.5 V | 0.6–6.5 V |
| Package | B3QFN-25 (RDG), 6.5 × 7.5 × 4.0 mm | MLGA7.1×7.1-29, 7.1 × 7.1 × 4.25 mm |
| MODE: FCCM 800 kHz | 30.1 kΩ | 34.8 kΩ |
| MODE: FCCM 1000 kHz | 60.4 kΩ | 80.7 kΩ |
| Current limit pin | TRIP | CS |
| Soft-start pin | SS/REFIN to VSNS− | SS to ground |
| Remote sense | VSNS− (differential) | RGND |

The SQ76106C3 page has the full comparison.

## Layout

The datasheet asks for at least 13 PGND vias near pins 1, 20, 21, 22, 24 and 25, a single-point connection of pin 8 (AGND) to the PGND plane, input capacitors on both sides near pins 5 and 16, the FB divider near the device, and the remote-sense pair as 12 mil traces with Kelvin connections across at least 0.1 µF.

Pin 1 is at the top left of the land pattern: pins 1 to 10 run down the left column, 11 to 20 up the right, and 21 to 25 down the middle. The footprint is the B3QFN-25 (RDG) page, made from the datasheet's example board layout (PDF page 45) and checked against its printed dimensions. The pad numbers are the datasheet's. The two large centre pads each serve two terminals (21 and 22, 24 and 25); the first number of each pair is the pad and the second is stacked on it.

## What the datasheet shows

The pin table, absolute maximum, ESD, recommended operating, thermal and electrical tables, the detailed description (control, remote sense, soft start, REFIN, mode and frequency, enable, protection), the application information with a design example (Figure 8-1), the typical-performance plots, power-supply and layout recommendations, and the mechanical pages.

Not in the datasheet: a maker part list for the circuit, the Cff value, or the TPSM8A28 as an example circuit.

## Things to watch

- **This page is for the TPSM8A29.** The TPSM8A28 has the same pins and package but 12 A and 3 V in.
- **Do not connect SW (pin 2) or BOOT (pin 6).**
- **EN must not be tied to VIN directly,** and floating disables the converter.
- **Pin 13 (VSNS−)** must be tied to AGND for single-ended sensing; do not leave it open.
- **Merged pads.** The second number of each stacked pair (22, 25) is ours.
- **Not verified on rendered pages.** The electrical tables were read as text only.
- **Not yet opened in KiCad.** The symbol and footprint files were generated by script.

## Datasheet notes

- **EN pull-down.** The text gives 6 MΩ; the table gives 6.5 MΩ.
- **Inductance.** The text uses 0.6 µH and 0.61 µH.
- **Cff.** Figure 8-1 shows an optional Cff without a value.
- **Current-limit equation.** KOCL ÷ RTRIP alone gives 14.9 A at 4.02 kΩ, and the table gives 14.2 A typical.
