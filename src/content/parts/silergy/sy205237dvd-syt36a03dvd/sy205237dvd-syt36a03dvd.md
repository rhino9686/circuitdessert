---
manufacturer: Silergy
family: SY205237DVD (SYT36A03DVD)
part: SY205237DVD (SYT36A03DVD)
category: tvs-diode
summary: 'Uni-directional TVS array for four high-speed lines: 3.3 V working voltage, 0.35 pF typ, IEC 61000-4-2 ±15 kV, 7 A surge (8/20 µs), DFN2.5×1.0-10. Also SYT36A03DVD.'
abstract: A four-line transient voltage suppressor for fast interfaces such as USB 2.0 and 3.x, USB Type-C, HDMI, DisplayPort, 10G Ethernet, PCI Express and SATA. It blocks up to 3.3 V, adds 0.35 pF typical to each line, is rated ±15 kV air and contact discharge and 7 A surge, and clamps to 9.5 V at 16 A on a 100 ns pulse. The datasheet is DS_SY205237DVD Rev.1.0 (September 13, 2024). Silergy's product page heads the part "SY205237DVD (SYT36A03DVD)", so this page covers both names.
status: active
packages:
- DFN2.5×1.0-10
specs:
  topology: Low-capacitance TVS array, four lines, uni-directional
  extra:
  - label: Working voltage (VRWM)
    value: 3.3 V max
  - label: Capacitance (1.65 V, 1 MHz)
    value: 0.35 pF typ, 0.5 pF max
  - label: ESD (IEC 61000-4-2)
    value: ±15 kV air and contact
  - label: Peak pulse current (8/20 µs)
    value: 7 A
  - label: Lines protected
    value: 4 (pins 1, 2, 4 and 5)
features:
- Four uni-directional protected lines
- 'Low capacitance: 0.35 pF typical'
- IEC 61000-4-2 ±15 kV air and contact
- IEC 61000-4-5 7 A (8/20 µs)
- Operating voltage 3.3 V and below
- Low clamping voltage
- Leakage 0.01 µA typical at 3.3 V
- DFN2.5×1.0-10 package
spec_groups:
- title: Absolute maximum ratings
  items:
  - label: Peak pulse current (8/20 µs)
    value: 7 A
  - label: ESD per IEC 61000-4-2, air and contact
    value: ±15 kV
  - label: Junction temperature
    value: -40 to 125 °C
  - label: Storage temperature
    value: -55 to 150 °C
- title: Electrical characteristics, TA = 25 °C, IO to GND
  items:
  - label: Reverse working voltage, VRWM
    value: 3.3 V max
  - label: Leakage current at 3.3 V
    value: 0.01 µA typical, 0.1 µA maximum
  - label: Reverse triggering voltage at 1 mA, Vt1
    value: 5.0 V minimum, 9 V maximum
  - label: Clamping voltage, 16 A, 10/100 ns pulse
    value: 9.5 V typical
  - label: Clamping voltage, 7 A, 8/20 µs
    value: 9.5 V typical, 11 V maximum
  - label: Dynamic resistance (8–16 A, 10/100 ns)
    value: 0.24 Ω typical
  - label: Capacitance (1.65 V, 1 MHz)
    value: 0.35 pF typical, 0.5 pF maximum
- title: Package, marking and ordering
  items:
  - label: Package
    value: DFN2.5×1.0-10, body 2.45–2.55 × 0.95–1.05 mm, 0.45–0.65 mm tall, 0.50 mm pitch
  - label: Top mark
    value: a4YWA (a4 device code, YWA date code)
  - label: Tape and reel
    value: 8 mm tape, 4 mm pocket pitch, 7-inch reel, 3000 pieces
design_tables:
- title: Plot readings (read by eye)
  note: Read from the plots on pages 4 and 5, IO to GND. Plot readings, not guaranteed values.
  columns:
  - Plot
  - Reading
  rows:
  - - Transmission-line pulse
    - triggers near 6 V, snaps back, about 16 A at about 9.8 V; reverse side about -16 A at about -4.3 V
  - - Capacitance, 0 to 5 V
    - about 0.35 to 0.37 pF
  - - Insertion loss
    - about -0.5 dB at 10 GHz
  - - Clamping, 8/20 µs
    - about 6.2 V at 1.2 A, rising to about 9 V at 7 A
  - - ESD, +8 kV and -8 kV contact
    - first spike about +47 V and -33 V
- title: HDMI 2.1 eye diagram, 12 Gb/s (page 5)
  note: Values printed on the two oscilloscope screens. Both screens show PASS.
  columns:
  - ''
  - Without the part
  - With the part
  rows:
  - - Jitter
    - 11.18 ps
    - 16.49 ps
  - - Eye width
    - 69.92 ps
    - 63.55 ps
  - - Eye height
    - 297 mV
    - 336.6 mV
  - - Amplitude
    - 605.6 mV
    - 601.3 mV
- title: Reactance of the line capacitance (calculated)
  note: Our arithmetic, 1 ÷ (2π × f × C), with the typical 0.35 pF. It ignores the pads and traces.
  columns:
  - Frequency
  - Reactance
  rows:
  - - 480 MHz
    - 947 Ω
  - - 2.5 GHz
    - 182 Ω
  - - 5 GHz
    - 91 Ω
  - - 6 GHz
    - 76 Ω
datasheet: https://www.silergy.com/productsview/SY205237DVD
datasheet_revision: Rev.1.0 (September 13, 2024)
kicad_symbol: SY205237DVD.kicad_sym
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
- array
- syt36a03dvd
---

## How it works

The SY205237DVD is an array of four uni-directional TVS channels in one package. Each channel has a steering diode to a top rail and another to a bottom rail, and a single Zener diode between the rails holds the clamp. The datasheet's circuit diagram draws it that way, with the rails joined to ground at pins 3 and 8. A positive transient on a line is steered into the Zener and clamped; a negative one conducts forward through the lower diode. The pulse curve snaps back: once triggered it holds the line lower than the voltage that started it.

## Pinout

| Pin | Name | Function |
| --- | --- | --- |
| 1 | IO1 | Protected line 1 |
| 2 | IO2 | Protected line 2 |
| 3 | GND | Ground (the same pad as pin 8) |
| 4 | IO3 | Protected line 3 |
| 5 | IO4 | Protected line 4 |
| 6, 7, 9, 10 | NC | No internal connection |
| 8 | GND | Ground (the same pad as pin 3) |

The pins run 1 to 5 along the bottom row of the top view, left to right, and 6 to 10 back along the top row, so each NC pin sits opposite an IO pin (10 above 1, 9 above 2, 7 above 4, 6 above 5). Pin 1 is the bottom-left pin.

## Example application

The datasheet's Figure 2 (page 6): four data lines from a connector to the protected IC, each tapped by one IO pin, with the ground pins to ground.

### Reference circuit

![One SY205237DVD tapping four data lines through IO1 to IO4, with pins 3 and 8 to ground, redrawn from Figure 2 of the datasheet. The connector, IC and line labels are added.](schematic:sy205237dvd-schematic.svg)

| Ref | Part | Description | Maker |
| --- | --- | --- | --- |
| D1 | SY205237DVD | Uni-directional four-line TVS array, DFN2.5×1.0-10 | Silergy |

The datasheet's figure also runs each trace over the NC pad opposite its IO pin (1 to 10, 2 to 9, 4 to 7, 5 to 6), so the line passes through the package footprint rather than ending at the IO pad. That is the same copper, so the drawing above shows one tap per line.

> **About the source.** This page is built from the SY205237DVD datasheet (Rev.1.0, September 13, 2024, 10 pages, footer "Silergy Corp. Confidential"), which we were given as a PDF. We read all ten pages as rendered images, including the plots on pages 4 and 5, the package drawing on page 7 and the tape and reel page. The eye-diagram numbers were read again at a higher resolution. The render loses the µ in some units, so those values come from the text layer. Silergy's product page (fetched once; we read a summary of it, not the page itself) is headed "SY205237DVD (SYT36A03DVD)", gives the status as Production and the package as DFN2.5×1.0-10, and lists no operating temperature. The alias SYT36A03DVD comes from that heading and from the person who gave us the datasheet.

## Layout

The datasheet's guidelines (page 6):

- Keep the path from the ground pins to the board ground as short as possible, and use wide ground vias.
- Place the part as close to the connector as possible.
- Avoid running critical signals near board edges.

The footprint is on the site's DFN2.5×1.0-10 package page. Pins 3 and 8 are one pad in the recommended layout. The KiCad symbol is ours, built from the pin table, with both ground pins on the symbol.

## What the datasheet shows

The transmission-line pulse curve in both directions, capacitance against voltage, insertion loss to 10 GHz, clamping against peak current, ±8 kV contact discharge waveforms, and HDMI 2.1 eye diagrams at 12 Gb/s with and without the part.

## Equivalent parts

Silergy lists the SYT36A03DVD as a BOM equivalent for the [TPD1E05U06](site:parts/texas-instruments/tpd1e05u06/) and TPD4E05U06 family; this is the SY205237DVD under its other name. It differs in two ways worth checking. Its working voltage is 3.3 V against the TPD1E05U06's 5.5 V, so it is not a drop-in for a 5 V line. And it is a four-line array, so each line needs its own IO pin, while the TPD1E05U06 protects one line.

## Things to watch

- **3.3 V is the ceiling.** Fine for 3.3 V signalling and the low-voltage pairs of USB, HDMI and DisplayPort; a 5 V line is above the working voltage, and breakdown can start at 5.0 V.
- **Pins 3 and 8 are one pad.** Tie the pad to ground with wide vias; the datasheet says to keep that path short.
- **Check what the NC pads should carry.** The pin table says NC, but Figure 2 runs each line across the pad opposite its IO pin. The datasheet does not say what to do if the line does not pass through.
- **The first ESD spike is far above the clamp.** The ±8 kV plots show about +47 V and -33 V for a very short time, which is why short connections matter.
- **The eye diagram is not unchanged.** With the part the 12 Gb/s eye has more jitter (16.49 ps against 11.18 ps) and is narrower (63.55 ps against 69.92 ps), although both screens print PASS.
- **The KiCad files are not yet opened in KiCad.** They were generated by script and checked against the datasheet's pin table and drawing.

## Datasheet notes

- **Second name.** SYT36A03DVD (Silergy's product page is headed "SY205237DVD (SYT36A03DVD)")
- **Pinout and Figure 2.** The pin table calls pins 6, 7, 9 and 10 NC, while Figure 2 routes each line through the matching NC pad.
- **Figure 1 label.** The reverse triggering voltage is Vt1 in the table and is printed "Vtl" in places on the figure.
- **Temperature.** Only junction and storage limits are given; the datasheet has no operating ambient range.
