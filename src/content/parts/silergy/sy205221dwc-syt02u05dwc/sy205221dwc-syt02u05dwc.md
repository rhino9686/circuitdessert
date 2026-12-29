---
manufacturer: Silergy
family: SY205221DWC (SYT02U05DWC)
part: SY205221DWC (SYT02U05DWC)
category: tvs-diode
summary: 'Uni-directional TVS for one data line: 5.5 V working voltage, 0.5 pF typ, IEC 61000-4-2 ±20 kV air and contact, 4 A surge (8/20 µs), DFN1.0×0.6-2. Also SYT02U05DWC.'
abstract: A single-line transient voltage suppressor for data ports such as HDMI, DisplayPort, USB 2.0, SATA and PCI Express. It blocks up to 5.5 V, adds 0.5 pF typical to the line, is rated ±20 kV air and contact discharge, 4 A and 50 W surge, and clamps to 12.5 V at 4 A. It comes in a 1.0 × 0.6 mm package no more than 0.55 mm tall. The datasheet is DS_SY205221DWC Rev.1.0. Silergy's product page heads the part "SY205221DWC (SYT02U05DWC)", so this page covers both names.
status: active
packages:
- DFN1.0×0.6-2
specs:
  topology: Low-capacitance TVS, one line, uni-directional
  extra:
  - label: Working voltage (VRWM)
    value: 5.5 V max
  - label: Capacitance (0 V, 1 MHz)
    value: 0.5 pF typ, 0.8 pF max
  - label: ESD (IEC 61000-4-2)
    value: ±20 kV air and contact
  - label: Peak pulse current (8/20 µs)
    value: 4 A, 50 W
  - label: Package height
    value: 0.40–0.55 mm
features:
- Low clamping voltage
- 'Low capacitance: 0.5 pF typical'
- IEC 61000-4-2 ±20 kV air and contact
- IEC 61000-4-5 4 A (8/20 µs)
- Protects one data, control or power line
- 'Low leakage: 0.1 µA typical at VRWM'
- Each I/O pin withstands over 1000 strikes of ±8 kV contact discharge
- DFN1.0×0.6-2 package, 1.0 × 0.6 × 0.55 mm
spec_groups:
- title: Absolute maximum ratings
  items:
  - label: Peak pulse current (8/20 µs)
    value: 4 A
  - label: Peak pulse power (8/20 µs)
    value: 50 W
  - label: ESD per IEC 61000-4-2, air and contact
    value: ±20 kV
  - label: Operating temperature
    value: -55 to 125 °C
  - label: Storage temperature
    value: -55 to 150 °C
- title: Electrical characteristics, TA = 25 °C, I/O to GND
  items:
  - label: Reverse working voltage, VRWM
    value: 5.5 V max
  - label: Leakage current at 5.5 V
    value: 0.1 µA typical, 1.0 µA maximum
  - label: Breakdown voltage at 1 mA
    value: 6.0 V minimum, 8.0 V typical, 9.0 V maximum
  - label: Clamping voltage, 1 A, 8/20 µs
    value: 10 V maximum
  - label: Clamping voltage, 4 A, 8/20 µs
    value: 12.5 V maximum
  - label: Dynamic resistance
    value: 0.4 Ω typical
  - label: Capacitance (0 V, 1 MHz)
    value: 0.5 pF typical, 0.8 pF maximum
- title: Package, marking and ordering
  items:
  - label: Package
    value: DFN1.0×0.6-2, body 0.95–1.05 × 0.55–0.65 mm, 0.40–0.55 mm tall
  - label: Top mark
    value: TM (T device code, M date code)
  - label: Tape and reel
    value: 8 mm tape, 2 mm pocket pitch, 7-inch reel, 10000 pieces
design_tables:
- title: Plot readings (read by eye)
  note: Read from the plots on page 3, I/O to GND. Plot readings, not guaranteed values.
  columns:
  - Plot
  - Reading
  rows:
  - - Voltage sweep
    - conducts forward near -1 V; breaks down near 8 V (±0.1 A axis)
  - - Insertion loss
    - about 0 dB to 1 GHz, about -2 dB at 5 GHz, about -4 dB near 10 GHz
  - - Capacitance, 0 to 5 V
    - 0.5 pF at 0 V, falling to about 0.42–0.43 pF at 5 V
  - - Normalised capacitance, 0 to 5 V
    - 1.0 falling to about 0.85
  - - ESD, +8 kV and -8 kV contact
    - first spike about +37 V and -38 V
- title: Reactance of the line capacitance (calculated)
  note: Our arithmetic, 1 ÷ (2π × f × C), with the typical 0.5 pF. It ignores the pads and traces.
  columns:
  - Frequency
  - Reactance
  rows:
  - - 480 MHz
    - 663 Ω
  - - 2.5 GHz
    - 127 Ω
  - - 5 GHz
    - 64 Ω
datasheet: https://www.silergy.com/productsview/SY205221DWC
datasheet_revision: Rev.1.0 (footer © 2023)
kicad_symbol: SY205221DWC.kicad_sym
verified: true
draft: true
tags:
- tvs
- esd-protection
- data-line
- usb
- hdmi
- displayport
- low-capacitance
- unidirectional
- syt02u05dwc
---

## How it works

The SY205221DWC is a uni-directional TVS. It sits from one data line to ground, blocks up to 5.5 V in normal use, breaks down above that for positive transients and conducts forward for negative ones. The datasheet's circuit diagram draws a steering diode in series with a Zener on one side and a second diode in parallel with that pair, between I/O and GND.

## Pinout

| Pin | Name | Function |
| --- | --- | --- |
| 1 | IO | The protected line |
| 2 | GND | Ground |

Pin 1 is the left pin of the top view, the end with the bar. The datasheet has no pin table; the pin functions come from the application text and Figure 2 (page 4).

## Example application

The datasheet's Figure 2: one part from the line to be protected to ground.

### Reference circuit

![One SY205221DWC from a data line to ground, redrawn from Figure 2 of the datasheet. The connector and IC labels are added.](schematic:sy205221dwc-schematic.svg)

| Ref | Part | Description | Maker |
| --- | --- | --- | --- |
| D1 | SY205221DWC | Uni-directional TVS, DFN1.0×0.6-2 | Silergy |

> **About the source.** This page is built from the SY205221DWC datasheet (Rev.1.0, 9 pages, footer "© 2023 Silergy Corp." and "Silergy Corp. Confidential"), which we were given as a PDF. We read all nine pages as rendered images, including the plots on page 3, the package drawing on page 5, the reflow profile and the tape and reel page; the revision history on page 8 gives 0.9 (04/01/2014, initial release) and 1.0 (04/01/2015, production release). The render loses the µ in some units, so those values come from the text layer. Silergy's product page (fetched once; we read a summary of it, not the page itself) is headed "SY205221DWC (SYT02U05DWC)", gives the status as Production and the package as DFN1.0×0.6-2, and lists no operating temperature. The alias SYT02U05DWC comes from that heading and from the person who gave us the datasheet.

## Layout

The datasheet's guidelines (page 4):

- Place the part as close to the connector as possible, near the line it protects.
- Use a large via from the ground pin to ground, and keep the distance to the ground reference short.
- Avoid running signals near board edges.
- Keep every connection to the pins short, to limit inductance.

The footprint is on the site's DFN1.0×0.6-2 package page, from this datasheet's recommended layout (page 5). Pin 1 is the end marked with the bar. The KiCad symbol is ours, built from the application text.

## What the datasheet shows

The voltage sweep, insertion loss to 10 GHz, capacitance against voltage (also normalised), and ±8 kV contact discharge waveforms.

## Equivalent parts

Silergy lists the SYT02U05DWC as a BOM equivalent for the [TPD1E05U06](site:parts/texas-instruments/tpd1e05u06/) and TPD4E05U06; this is the SY205221DWC under its other name. The TPD1E05U06 page compares the two in a table. Both are one-line, uni-directional parts; the TI part comes in X1SON and SOD-523, and this one only in DFN1.0×0.6-2.

## Things to watch

- **Direction matters.** Pin 1 goes to the line and pin 2 to ground; reversed, it clamps a positive signal at one diode drop.
- **5.5 V is the ceiling.** A 5 V rail that can reach 5.25 V is under it, but breakdown can start at 6.0 V.
- **Surge is small.** 4 A and 50 W (8/20 µs); at 4 A the clamp can reach 12.5 V.
- **The first ESD spike is far above the clamp.** The ±8 kV plots show about 37 V and -38 V for a very short time, which is why short connections matter.
- **The KiCad files are not yet opened in KiCad.** They were generated by script and checked against the datasheet's drawing and application text.

## Datasheet notes

- **Second name.** SYT02U05DWC (Silergy's product page is headed "SY205221DWC (SYT02U05DWC)")
- **Dates.** The footer says © 2023 while the revision history dates are 2014 and 2015.
- **Package name.** The description says "DFN1.0×0.6-2L"; the ordering table and package drawing say "DFN1.0×0.6-2".
- **Operating temperature.** It is listed under the heading "Absolute Maximum Rating", as -55 to +125 °C.
