---
manufacturer: Texas Instruments
family: TPD1E0B04
part: TPD1E0B04
category: tvs-diode
summary: 'Bidirectional ESD diode for one fast line or antenna: ±3.6 V, 0.13 pF (0201) or 0.15 pF (0402), ±8 kV contact, 1.7 A surge.'
abstract: 'A single-channel, bidirectional ESD protection diode for USB Type-C SuperSpeed pairs and antenna feeds. It works to ±3.6 V, adds 0.13 pF in the 0201-sized DPL package or 0.15 pF in the 0402-sized DPY, clamps to 19 V at 16 A on a transmission-line pulse, and is rated ±8 kV contact and ±9 kV air discharge.'
status: active
packages:
- X2SON-2 (DPL)
- X1SON-2 (DPY)
specs:
  topology: Low-capacitance TVS, one line, bidirectional
  extra:
  - label: Working voltage (VRWM)
    value: ±3.6 V
  - label: Capacitance (0 V, 1 MHz)
    value: 0.13 pF typ (DPL), 0.15 pF typ (DPY)
  - label: ESD (IEC 61000-4-2)
    value: ±8 kV contact, ±9 kV air
  - label: Surge (8/20 µs)
    value: 1.7 A, 15 W
features:
- 'IEC 61000-4-2: ±8 kV contact, ±9 kV air gap'
- 'IEC 61000-4-4: 80 A (5/50 ns)'
- 'IEC 61000-4-5: 1.7 A (8/20 µs)'
- 0.13 pF typical (DPL), 0.15 pF typical (DPY)
- 10 nA maximum leakage at ±2.5 V
- Insertion loss below 3 dB past 30 GHz (DPL plot)
- 0201 and 0402 sized packages
spec_groups:
- title: Absolute maximum ratings
  items:
  - label: Electrical fast transient (5/50 ns)
    value: 80 A
  - label: Peak pulse power (8/20 µs)
    value: 15 W
  - label: Peak pulse current (8/20 µs)
    value: 1.7 A
  - label: Operating free-air temperature
    value: -40 to 125 °C
  - label: Storage temperature
    value: -65 to 155 °C
- title: ESD ratings
  items:
  - label: IEC 61000-4-2 contact
    value: ±8 kV
  - label: IEC 61000-4-2 air gap
    value: ±9 kV
  - label: Human body model
    value: ±2500 V
  - label: Charged device model
    value: ±1000 V
- title: Electrical characteristics
  items:
  - label: Reverse stand-off voltage (below 10 nA)
    value: -3.6 to 3.6 V
  - label: Breakdown voltage, either direction
    value: 6.7 V typical
  - label: Holding voltage at 1 mA, 25 °C
    value: 5 V minimum, 5.7 V typical, 6.5 V maximum
  - label: Clamp, 1 A / 5 A / 16 A transmission-line pulse
    value: 7.2 / 10.1 / 19 V typical, either direction
  - label: Leakage at ±2.5 V
    value: 10 nA maximum
  - label: Dynamic resistance
    value: 1 Ω typical
  - label: Line capacitance, DPL
    value: 0.13 pF typical, 0.15 pF maximum
  - label: Line capacitance, DPY
    value: 0.15 pF typical, 0.18 pF maximum
- title: Thermal
  items:
  - label: Junction to ambient, DPL / DPY
    value: 582 / 442.6 °C/W
  - label: Junction to board, DPL / DPY
    value: 394.4 / 162.5 °C/W
- title: Package, marking and ordering
  items:
  - label: DPL (X2SON, 0.6 × 0.3 mm)
    value: TPD1E0B04DPLR, DPLT; mark 8
  - label: DPY (X1SON, 1.0 × 0.6 mm)
    value: TPD1E0B04DPYR, DPYT; mark 5D
design_tables:
- title: Reactance of the line capacitance (calculated)
  note: Our arithmetic, 1 ÷ (2π × f × C), with the typical values. It ignores pads and traces.
  columns:
  - Frequency
  - DPL (0.13 pF)
  - DPY (0.15 pF)
  rows:
  - ['2.4 GHz', '510 Ω', '442 Ω']
  - ['5 GHz', '245 Ω', '212 Ω']
  - ['10 GHz', '122 Ω', '106 Ω']
- title: Insertion loss (read by eye from Figure 7-4)
  note: Plot readings, not guaranteed values. The DPY curve stops at 20 GHz.
  columns:
  - Frequency
  - DPL
  - DPY
  rows:
  - ['10 GHz', 'about 0.5 dB', 'about 0.6 dB']
  - ['20 GHz', 'about 1.2 dB', 'about 1.3 dB']
  - ['30 GHz', 'about 2.7 dB', 'not plotted']
- title: Power into 50 Ω against the working voltage (calculated)
  note: Our arithmetic for a matched line and a sine wave, peak = √(2 × P × 50 Ω).
  columns:
  - Power
  - Peak voltage
  - Against ±3.6 V
  rows:
  - ['50 mW (17 dBm)', '2.24 V', 'inside']
  - ['100 mW (20 dBm)', '3.16 V', 'inside']
  - ['130 mW (21.1 dBm)', '3.6 V', 'at the limit']
  - ['200 mW (23 dBm)', '4.47 V', 'above']
datasheet: https://www.ti.com/lit/ds/symlink/tpd1e0b04.pdf
datasheet_revision: SLVSDG9C (March 2016, revised June 2025)
kicad_symbol: TPD1E0B04.kicad_sym
verified: true
draft: true
tags:
- tvs
- esd-protection
- usb
- thunderbolt
- antenna
- low-capacitance
- bidirectional
---

## How it works

The TPD1E0B04 is a bidirectional TVS between its two pins: one goes to the line and the other to ground. Below ±3.6 V it is close to an open circuit with 0.13 to 0.15 pF across it. A transient takes it past its breakdown voltage (6.7 V typical), after which it falls back toward the holding voltage (5.7 V typical) and conducts the current to ground. It works the same way in both directions.

## Pinout

| Pin | Name | Function |
| --- | --- | --- |
| 1 | IO | The protected line, with pin 2 to ground; or ground |
| 2 | IO | The protected line, with pin 1 to ground; or ground |

## Example application

The datasheet gives two: the SuperSpeed pairs of a USB Type-C port, and a 5 GHz Wi-Fi antenna.

### USB Type-C port

![Eight TPD1E0B04 on the SuperSpeed contacts of a USB Type-C receptacle and two TPD4E05U06 arrays on the other signal contacts, redrawn from Figure 7-1 of the datasheet.](schematic:tpd1e0b04-usbc-schematic.svg)

| Ref | Part | Description | Maker |
| --- | --- | --- | --- |
| D1 to D8 | TPD1E0B04 | One per SuperSpeed contact | Texas Instruments |
| U1, U2 | TPD4E05U06 | Four-channel array for SBU, CC and D+/D− | Texas Instruments |

The datasheet's design requirements are 0 to 3.6 V and up to 10 GHz on the SuperSpeed lines, and 0 to 5 V and up to 480 MHz on the CC, SBU and D+/D− lines. The second group needs the [TPD1E05U06](site:parts/texas-instruments/tpd1e05u06/) family's 5.5 V working voltage, which this part does not have. Nothing here protects VBUS.

### Wi-Fi antenna

![One TPD1E0B04 from the antenna feed to ground after the filtering network, redrawn from Figure 7-5 of the datasheet.](schematic:tpd1e0b04-antenna-schematic.svg)

| Ref | Part | Description | Maker |
| --- | --- | --- | --- |
| D1 | TPD1E0B04 | Antenna feed to ground | Texas Instruments |

The datasheet's requirements are 5.170 to 5.835 GHz and a signal range of −3.16 to +3.16 V, for 200 mW into 50 Ω. **Our check does not agree.** 3.16 V is the RMS voltage of 200 mW into 50 Ω; the peak is 4.47 V, above the ±3.6 V working voltage. It is below the typical 6.7 V breakdown, so the diode should not trigger, but the datasheet gives no leakage, capacitance or distortion figure up there. By peak voltage, ±3.6 V allows about 130 mW on a matched line, and less on a mismatched antenna, where reflections raise the voltage toward double. Measure harmonics on the finished board.

> **About the source.** This page is built from the TPD1E0B04 datasheet (SLVSDG9C, June 2025). Both circuits are redrawn by us. `status` is active from the datasheet's own packaging addendum (dated 29 November 2026), which lists the orderables as Active.

## Layout

The datasheet's guidelines:

- Place the part as close to the connector as possible.
- Keep unprotected traces away from the protected traces between the diode and the connector, so a strike does not couple across.
- Route the protected traces straight, with rounded corners.

The footprints are on the site's X2SON-2 (DPL) and X1SON-2 (DPY) package pages, from TI's land patterns in this datasheet. The KiCad symbol is ours, built from the pin table, with one version per package. Pin 1 is the end with the chamfered contact (DPL) or the bar (DPY) in the datasheet's pin figures; either pin may be the grounded one.

## What the datasheet shows

Transmission-line pulse curves in both directions, ±8 kV discharge waveforms, the 8/20 µs surge response, capacitance against bias and frequency, leakage against temperature, the DC current-voltage curve, insertion loss and 10 Gbit/s eye diagrams with and without the part.

## Equivalent parts

Silergy lists the SYT31A01DXD and SYT51A05DXD as BOM equivalents for this part and the TPD1E01B04, without saying which goes with which. The SYT31A01DXD is the [SY205213DXD (SYT31A01DXD)](site:parts/silergy/sy205213dxd-syt31a01dxd/).

| | TPD1E0B04 | SY205213DXD (SYT31A01DXD) |
| --- | --- | --- |
| Direction | Bidirectional | Bidirectional |
| Working voltage | **±3.6 V** | **1.5 V** |
| Capacitance, typical | 0.13 pF (DPL) | 0.17 pF |
| ESD | ±8 kV contact | ±15 kV contact |
| Surge (8/20 µs) | 1.7 A | 6 A |
| Clamping, 16 A pulse | 19 V | 4.8 V |
| Package | 0.6 × 0.3 mm or 1.0 × 0.6 mm | DFN0.6×0.3-2 only |

The Silergy figures are from its datasheet (Rev.0.9). **It is not a drop-in for a line that swings beyond ±1.5 V**, including the 3.6 V range of the antenna example above. The pads differ too: 0.25 × 0.30 mm at 0.40 mm centres on the site's DFN0.6×0.3-2 page, against 0.28 × 0.25 mm at 0.44 mm centres for the DPL. We found no specifications for the SYT51A05DXD.

## Things to watch

- **Level 4 is the contact figure.** The air-gap rating is ±9 kV, below the 15 kV air level of IEC 61000-4-2 level 4.
- **±3.6 V is the ceiling.** It does not suit 5 V lines, VBUS or a 5 V-tolerant sideband.
- **Clamping at strike currents.** 19 V at 16 A is what the protected pin sees on the pulse curve, plus the drop in any inductance in the ground path.
- **A small package moves heat poorly.** 582 °C/W in DPL; the surge ratings are for single pulses.
- **The KiCad files are not yet opened in KiCad.** They were generated by script from the pin table and drawings.

## Datasheet notes

- **Wi-Fi signal range.** See above: ±3.16 V is the RMS value presented as the range.
- **Transient standard.** The absolute maximum table labels the 80 A electrical fast transient "IEC 61000-4-5 (5/50 ns)"; the features give it as IEC 61000-4-4.
- **Two Thunderbolt generations.** The front page speaks of Thunderbolt 4; the design example is written for Thunderbolt 3 at 20 Gbit/s.
