---
manufacturer: Silergy
family: SYT22U05DXD
part: SYT22U05DXD
category: tvs-diode
summary: 'Uni-directional TVS for one data line: 5 V working voltage, 0.5 pF typ, IEC 61000-4-2 ±15 kV air and contact, 6 A surge (8/20 µs), DFN0.6×0.3-2.'
abstract: 'A single-line transient voltage suppressor for data ports such as USB, HDMI, DisplayPort, SATA and PCI Express. It blocks up to 5 V, adds 0.5 pF typical to the line, is rated ±15 kV air and contact discharge and 6 A surge, and clamps to 8.5 V at 16 A on a 100 ns pulse. It comes in a 0.6 × 0.3 mm package no more than 0.35 mm tall.'
status: unknown
packages:
- DFN0.6×0.3-2
specs:
  topology: Low-capacitance TVS, one line, uni-directional
  extra:
  - label: Working voltage (VRWM)
    value: 5.0 V max
  - label: Capacitance (2.5 V, 1 MHz)
    value: 0.5 pF typ, 0.8 pF max
  - label: ESD (IEC 61000-4-2)
    value: ±15 kV air and contact
  - label: Peak pulse current (8/20 µs)
    value: 6 A
  - label: Package height
    value: 0.27–0.35 mm
features:
- Operating voltage 5 V and below
- 'Low capacitance: 0.5 pF typical'
- IEC 61000-4-2 ±15 kV air and contact
- IEC 61000-4-5 6 A (8/20 µs)
- Protects one data line
- 'Low leakage: 0.01 µA typical at 5 V'
- Low clamping voltage
- DFN0.6×0.3-2 package
spec_groups:
- title: Absolute maximum ratings
  items:
  - label: Peak pulse current (8/20 µs)
    value: 6 A
  - label: Peak pulse power (8/20 µs)
    value: 42 W
  - label: ESD per IEC 61000-4-2, air and contact
    value: ±15 kV
  - label: Junction temperature
    value: -40 to 125 °C
  - label: Storage temperature
    value: -55 to 150 °C
- title: Electrical characteristics, TA = 25 °C
  items:
  - label: Reverse working voltage, VRWM
    value: 5.0 V max
  - label: Leakage current at 5 V
    value: 0.01 µA typical, 0.1 µA maximum
  - label: Breakdown voltage at 1 mA
    value: 5.1 V minimum, 9 V maximum
  - label: Clamping voltage, 6 A, 8/20 µs
    value: 7 V typical, 10 V maximum
  - label: Clamping voltage, 16 A, 10/100 ns pulse
    value: 8.5 V typical
  - label: Dynamic resistance (8–16 A, 10/100 ns)
    value: 0.18 Ω typical
  - label: Capacitance (2.5 V, 1 MHz)
    value: 0.5 pF typical, 0.8 pF maximum
- title: Package, marking and ordering
  items:
  - label: Package
    value: DFN0.6×0.3-2, body 0.55–0.65 × 0.25–0.37 mm, 0.27–0.35 mm tall
  - label: Top mark
    value: AW
  - label: Tape and reel
    value: 8 mm tape, 2 mm pocket pitch, 7-inch reel, 10000 pieces
design_tables:
- title: Plot readings (read by eye)
  note: Read from the plots on page 4, IO to GND. Plot readings, not guaranteed values.
  columns:
  - Plot
  - Reading
  rows:
  - ['Transmission-line pulse', 'triggers near 8.2 V, falls back to about 5.9 V near 1 A, then about 7 V at 8 A and 8.5 V at 16 A']
  - ['Insertion loss', 'about 2 dB at 10 GHz']
  - ['Capacitance, 0 to 5 V', 'about 0.48 to 0.5 pF']
  - ['Clamping, 8/20 µs', 'about 5.5 V at 1.4 A, 6 V at 3 A, 7.3 V at 6 A']
  - ['ESD, +8 kV and -8 kV contact', 'first spike about +51 V and -54 V']
- title: Reactance of the line capacitance (calculated)
  note: Our arithmetic, 1 ÷ (2π × f × C), with the typical 0.5 pF. It ignores the pads and traces.
  columns:
  - Frequency
  - Reactance
  rows:
  - ['480 MHz', '663 Ω']
  - ['2.5 GHz', '127 Ω']
  - ['5 GHz', '64 Ω']
datasheet: https://www.silergy.com/list/ESD+Protection
datasheet_revision: Rev.1.0 (February 28, 2025)
kicad_symbol: SYT22U05DXD.kicad_sym
verified: true
draft: true
tags:
- tvs
- esd-protection
- data-line
- usb
- hdmi
- low-capacitance
- unidirectional
---

## How it works

The SYT22U05DXD is a uni-directional TVS. It sits from one data line to ground, blocks up to 5 V in normal use, breaks down above that for positive transients and conducts forward for negative ones. Its pulse curve snaps back: once triggered it holds the line lower than the voltage that started it.

## Pinout

| Pin | Name | Function |
| --- | --- | --- |
| 1 | IO | The protected line |
| 2 | GND | Ground |

The package is marked with a bar at pin 1.

## Example application

The datasheet's Figure 2: one part from the line to be protected to ground.

### Reference circuit

![One SYT22U05DXD from a data line to ground, redrawn from Figure 2 of the datasheet. The connector and IC labels are added.](schematic:syt22u05dxd-schematic.svg)

| Ref | Part | Description | Maker |
| --- | --- | --- | --- |
| D1 | SYT22U05DXD | Uni-directional TVS, DFN0.6×0.3-2 | Silergy |

> **About the source.** This page is built from the SYT22U05DXD datasheet (Rev.1.0, February 28, 2025), which we were given as a PDF. The circuit is redrawn by us. We found no product page for the part, so the datasheet link goes to Silergy's ESD protection list and `status` is unknown.

## Layout

The datasheet's guidelines (page 5):

- Place the part as close to the connector as possible, near the line it protects.
- Use a large via from the ground pin to ground, and keep the return path short.
- Avoid running signals near board edges.
- Keep every connection to the pins short, to limit inductance.

The footprint is on the site's DFN0.6×0.3-2 package page. It was taken from the SY205280DXD datasheet, and this part's recommended layout (page 6) has the same numbers. Pin 1 is the end marked with the bar. The KiCad symbol is ours, built from the pin table.

## What the datasheet shows

The transmission-line pulse curve, insertion loss to 10 GHz, capacitance against voltage, clamping against peak current and ±8 kV contact discharge waveforms.

## Things to watch

- **Direction matters.** Pin 1 goes to the line and pin 2 to ground; reversed, it clamps a positive signal at one diode drop.
- **5 V is the ceiling.** Fine for data lines; a 5 V supply rail that can reach 5.25 V is above the working voltage, and breakdown can start at 5.1 V.
- **Power at the maximum clamp.** 10 V × 6 A is 60 W, above the 42 W rating; 42 W matches the typical 7 V.
- **The first ESD spike is far above the clamp.** The ±8 kV plots show about 50 V for a very short time, which is why short connections matter.
- **The KiCad files are not yet opened in KiCad.** They were generated by script and checked against the datasheet's pin table and drawing.

## Datasheet notes

- **Leakage.** The feature list calls 0.01 µA a maximum; the table gives 0.01 µA typical and 0.1 µA maximum.
