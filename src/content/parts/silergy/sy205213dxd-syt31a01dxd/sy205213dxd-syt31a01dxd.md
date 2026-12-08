---
manufacturer: Silergy
family: SY205213DXD (SYT31A01DXD)
part: SY205213DXD (SYT31A01DXD)
category: other
summary: 'Bi-directional TVS for one high-speed line: 0.17 pF typ, 1.5 V working voltage, 4.8 V clamp at 16 A (pulse), IEC 61000-4-2 ±15 kV, 6 A surge.'
abstract: 'A single-line, bi-directional transient voltage suppressor for fast data ports such as USB 3.x, DisplayPort and Thunderbolt. It adds 0.17 pF typical to the line, clamps to 4.8 V at 16 A on a 100 ns pulse and is rated ±15 kV air and contact discharge and 6 A surge. The working voltage is 1.5 V, so it is for low-swing high-speed pairs and not for supply rails or 3.3 V signals. One part goes from each line to ground in a 0.6 × 0.3 mm package no more than 0.34 mm tall. Silergy''s product page titles it "SY205213DXD (SYT31A01DXD)", so both names share this page.'
status: active
packages:
- DFN0.6×0.3-2
specs:
  topology: Ultra-low capacitance TVS, one line, bi-directional
  extra:
  - label: Working voltage (VRWM)
    value: 1.5 V max
  - label: Capacitance (0 V, 1 MHz)
    value: 0.17 pF typ
  - label: ESD (IEC 61000-4-2)
    value: ±15 kV air and contact
  - label: Peak pulse current (8/20 µs)
    value: 6 A
  - label: Package height
    value: 0.28–0.34 mm
  - label: Other name
    value: SYT31A01DXD, from the title of Silergy's product page
features:
- Operating voltage 1.5 V and below
- 'Low capacitance: 0.17 pF typical'
- IEC 61000-4-2 ±15 kV air and contact
- IEC 61000-4-5 6 A (8/20 µs)
- Protects one data line
- 'Low leakage: 0.01 µA typical at the working voltage'
- Low clamping voltage
- Over 1000 strikes of ±8 kV contact discharge on each I/O pin
- DFN0.6×0.3-2 package
spec_groups:
- title: Absolute maximum ratings
  items:
  - label: Peak pulse current (8/20 µs)
    value: 6 A
  - label: ESD per IEC 61000-4-2, air and contact
    value: ±15 kV
  - label: Operating temperature
    value: -40 to 125 °C
  - label: Storage temperature
    value: -55 to 150 °C
- title: Electrical characteristics, TA = 25 °C
  items:
  - label: Reverse working voltage, VRWM
    value: 1.5 V max
  - label: Leakage current at 1.5 V
    value: 0.01 µA typical, 0.1 µA maximum
  - label: Reverse triggering voltage at 1 mA
    value: 6 V minimum, 10 V maximum
  - label: Clamping voltage, 6 A, 8/20 µs
    value: 4 V typical
  - label: Clamping voltage, 16 A, 10/100 ns pulse
    value: 4.8 V typical
  - label: Dynamic resistance (8–16 A, 10/100 ns)
    value: 0.20 Ω typical
  - label: Capacitance (0 V, 1 MHz)
    value: 0.17 pF typical
- title: Package, marking and ordering
  items:
  - label: Package
    value: DFN0.6×0.3-2, body 0.590–0.640 × 0.290–0.340 mm, 0.280–0.340 mm tall
  - label: Ordering number
    value: SY205213DXD, RoHS compliant and halogen free
  - label: Top mark
    value: m
  - label: Tape and reel
    value: 8 mm tape, 2 mm pocket pitch, 7-inch reel, 10000 pieces
design_tables:
- title: Plot readings (read by eye)
  note: Read from the plots on page 3, measured from I/O to I/O. Plot readings, not guaranteed values.
  columns:
  - Plot
  - Reading
  rows:
  - ['Transmission-line pulse, positive', 'triggers near 7 V, snaps back to about 1.2 V near 0.5 A, 4.8 V at 16 A']
  - ['Transmission-line pulse, negative', 'triggers near -8 V, snaps back to about -1.3 V, -4.9 V at 16 A']
  - ['Insertion loss', 'about 0.1 dB at 5 GHz, 0.3 dB at 10 GHz']
  - ['Capacitance, 0 to 5 V', 'about 0.18 pF at 0 V, falling to 0.155 pF']
  - ['Clamping, 8/20 µs', 'about 3.0 V at 4 A, 4.1 V at 6 A, 5.8 V at 6.9 A']
  - ['ESD, +8 kV and -8 kV contact', 'first spike about +62 V and -58 V, then under about 15 V']
- title: Reactance of the line capacitance (calculated)
  note: Our arithmetic, 1 ÷ (2π × f × C), with the typical 0.17 pF. It ignores the pads and traces.
  columns:
  - Frequency
  - Reactance
  rows:
  - ['5 GHz', '187 Ω']
  - ['10 GHz', '94 Ω']
datasheet: https://www.silergy.com/productsview/SY205213DXD
datasheet_revision: Rev.0.9 (May 25, 2023)
kicad_symbol: SY205213DXD.kicad_sym
verified: true
draft: true
tags:
- tvs
- esd-protection
- data-line
- usb
- thunderbolt
- displayport
- low-capacitance
- bidirectional
- syt31a01dxd
---

## How it works

The SY205213DXD is a bi-directional TVS: it stays out of the way while the line is within its 1.5 V working voltage and conducts in either direction when a transient drives the line further. The datasheet's circuit diagram draws it as one TVS diode inside a bridge of four steering diodes, between I/O_1 and I/O_2. One part protects one line, connected from the line to ground.

## Pinout

| Pin | Name | Function |
| --- | --- | --- |
| 1 | IO1 | Line or ground |
| 2 | IO2 | Ground or line |

The datasheet has no pin table. The numbers are from its pinout figure and the names from its circuit diagram (I/O_1 and I/O_2); which name goes with which number, and the Function column, are ours. The package is marked with a bar at pin 1.

## Example application

The datasheet's Figure 4 puts one part, line to ground, on each of the eight SuperSpeed contacts and the four D+/D− contacts of a USB Type-C receptacle: twelve in all. **Read "Things to watch" before copying the D+/D− four.**

### Reference circuit

![Twelve SY205213DXD from the SuperSpeed and D+/D− contacts of a USB Type-C receptacle to ground, redrawn from Figure 4 of the datasheet. Contact numbers are added, and contacts without a protection part are not drawn.](schematic:sy205213dxd-schematic.svg)

| Ref | Part | Description | Maker |
| --- | --- | --- | --- |
| D1–D12 | SY205213DXD | Bi-directional TVS, DFN0.6×0.3-2 | Silergy |
| J1 | | USB Type-C receptacle | |

> **About the source.** This page is built from the SY205213DXD datasheet (Rev.0.9, May 25, 2023), which we were given as a PDF. The circuit is redrawn by us. `status` is active from Silergy's product page, which says "Production" and titles the part "SY205213DXD (SYT31A01DXD)". That title is our only evidence that the two names are one part: the datasheet does not mention SYT31A01DXD, and we have not seen a datasheet under that name. The datasheet download on the product page did not load, so we have not checked for a newer revision.

## Layout

The datasheet's guidelines (page 5):

- Place the part as close to the connector as possible.
- Use a large via to connect the part's pin to ground.
- Keep the path from the ground pin to the ground reference as short as possible.
- Avoid running critical signals near board edges.

The footprint is on the site's DFN0.6×0.3-2 package page. It was taken from the SY205280DXD datasheet, and this part's recommended layout (page 6) has the same numbers. The KiCad symbol is ours. Pin 1 is the end marked with the bar.

## What the datasheet shows

The transmission-line pulse curve, insertion loss, capacitance against voltage, clamping against peak current, ±8 kV contact discharge waveforms, and 20.6 Gb/s Thunderbolt 4 eye diagrams without and with the part.

## Equivalent parts

Silergy lists the SYT31A01DXD as a BOM equivalent of Texas Instruments' [TPD1E0B04](site:parts/texas-instruments/tpd1e0b04/) and TPD1E01B04. **It is not a drop-in for the TPD1E0B04 on a line that swings beyond ±1.5 V**: that part works to ±3.6 V. The TPD1E0B04 page compares the two, and their recommended pads differ. We have not read the TPD1E01B04 datasheet.

## Things to watch

- **D+/D− are above the rating at full speed.** The application text includes USB 2.0 D+/D−, but USB 2.0 full-speed and low-speed signalling swings to about 3.3 V (from the USB specification, not this datasheet), more than twice the 1.5 V working voltage. The 6 V minimum trigger suggests the part would not fire there, but the datasheet gives no leakage above 1.5 V. For D+/D−, use a part rated for 3.3 V or more.
- **Not for VBUS, CC, SBU or VCONN.** They run above 1.5 V (levels from the USB specifications), and Figure 4 puts no part on them.
- **It snaps back below the working voltage.** The pulse curve falls to about 1.2 V once triggered. A line that can supply the holding current could stay clamped; the datasheet gives no holding voltage or current.
- **The first ESD spike is far above the clamp.** The ±8 kV plots show about 60 V for a very short time, which is why short connections matter.
- **Typical values only.** Capacitance and clamping voltages have no maximum and are guaranteed by design, not tested.
- **The KiCad files are not yet opened in KiCad.** They were generated by script and checked against the datasheet's pinout figure and drawing.

## Datasheet notes

- **D+/D− and the 1.5 V rating.** The application text and Figure 4 protect USB 2.0 data lines with a part whose features say 1.5 V and below.
- **Type-C figure labels.** Figure 4 labels contacts B7 and B6 "D−1" and "D+1". In the USB Type-C pinout they are D−2 and D+2, and our drawing uses those names.
- **Insertion loss axis.** The labels are rounded to one decimal, so −0.1, −0.2 and −0.3 each appear twice. We read the 10 GHz point as about 0.3 dB.
- **Revision.** Rev.0.9 is marked as the initial release.
