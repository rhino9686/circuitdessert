---
manufacturer: Silergy
family: SY2A206207AMA (SAT01N24AMA)
part: SY2A206207AMA (SAT01N24AMA)
category: tvs-diode
summary: 'Bi-directional 24 V TVS for one automotive LIN-bus line: ±30 kV ESD, 4 A surge (8/20 µs), 12 pF typ, AEC-Q101, SOD-323. Also SAT01N24AMA.'
abstract: A low-capacitance transient voltage suppressor for one automotive LIN-bus line. It blocks up to 24 V in either polarity, starts to break down at 26.7 V or more at 1 mA, clamps to 45 V at 4 A (8/20 µs surge) and is rated ±30 kV air and contact discharge to IEC 61000-4-2. It adds 12 pF typical to the line and comes in a SOD-323 package. The datasheet is SY2A206207AMA Rev.0.9. Silergy's product page heads the part "SY2A206207AMA (SAT01N24AMA)", so this page covers both names; the parts list also spells the second name SAT01N24AMO, which we could not find on Silergy's site, and AMA is used here.
status: active
packages:
- SOD-323
specs:
  topology: Low-capacitance TVS, one line, bi-directional
  extra:
  - label: Working voltage (VRWM)
    value: 24 V max, either polarity
  - label: Breakdown voltage at 1 mA
    value: 26.7 V minimum, 35 V maximum
  - label: Clamping voltage, 4 A, 8/20 µs
    value: 45 V max
  - label: Capacitance (0 V, 1 MHz)
    value: 12 pF typ, 17 pF max
  - label: ESD (IEC 61000-4-2)
    value: ±30 kV air and contact
  - label: Peak pulse current (8/20 µs)
    value: 4 A, 180 W
  - label: Qualification
    value: AEC-Q101
features:
- IEC 61000-4-2 ±30 kV (air) and ±30 kV (contact)
- IEC 61000-4-5 4 A (8/20 µs)
- Protects one automotive LIN-bus line
- 'Low capacitance: 12 pF typical'
- 'Low leakage current: 0.01 µA typical at VRWM'
- Each I/O pin withstands over 1000 strikes of ±8 kV contact discharge
- AEC-Q101 qualified
- SOD-323 package, tape and reel
spec_groups:
- title: Absolute maximum ratings
  items:
  - label: ESD per IEC 61000-4-2, air and contact
    value: ±30 kV
  - label: Peak pulse power (8/20 µs)
    value: 180 W
  - label: Peak pulse current (8/20 µs)
    value: 4 A
  - label: Operating temperature
    value: -40 to +125 °C
  - label: Storage temperature
    value: -55 to +150 °C
- title: Electrical characteristics, T = 25 °C
  items:
  - label: Reverse working voltage, VRWM
    value: 24 V max
  - label: Leakage current at 24 V
    value: 0.01 µA typical, 0.1 µA maximum
  - label: Breakdown voltage at 1 mA
    value: 26.7 V minimum, 35 V maximum
  - label: Clamping voltage, 4 A, 8/20 µs
    value: 45 V maximum (guaranteed by design)
  - label: Capacitance (VR = 0 V, f = 1 MHz)
    value: 12 pF typical, 17 pF maximum (guaranteed by design)
- title: Package, marking and ordering
  items:
  - label: Package
    value: SOD-323
  - label: Top mark
    value: LWA (L device code, WA assembly date code)
  - label: Ordering
    value: SY2A206207AMA, SOD-323, 3000 per 7-inch reel
  - label: Tape and reel
    value: 8 mm tape, 4 mm pocket pitch, 7-inch reel, 3000 per reel, 400 mm trailer and 200 mm leader
design_tables:
- title: Plot readings (read by eye)
  note: Read from the plots on page 3. Plot readings, not guaranteed values.
  columns:
  - Plot
  - Reading
  rows:
  - - Voltage sweep, I/O to GND
    - conducts about 1 mA at roughly +29 to +30 V and at roughly -29 to -30 V (±1.2 mA axis)
  - - Capacitance against voltage, 0 to 24 V
    - about 12 pF at 0 V, falling to about 6.5 pF at 24 V
  - - Clamping voltage against peak pulse current
    - about 34.5 V at 1.1 A, rising to about 40 V at 4.2 A
  - - Pulse waveform
    - '8/20 µs: peak near 9 µs, about half of the peak near 20 µs'
  - - ESD, +8 kV and -8 kV contact
    - first spike roughly +80 V and -80 V, then about +30 V and -30 V after 20 ns, about +28 V and -25 V at 100 ns
datasheet: https://www.silergy.com/productsview/SY2A206207AMA
datasheet_revision: Rev.0.9 (footer © 2019)
kicad_symbol: SY2A206207AMA.kicad_sym
verified: true
draft: true
tags:
- tvs
- esd-protection
- lin-bus
- automotive
- aec-q101
- bidirectional
- sod-323
- sat01n24ama
---

## How it works

The SY2A206207AMA is a bi-directional TVS, drawn in the datasheet as two diodes with a Zener between them, from pin 1 (I/O_1) to pin 2 (I/O_2). It leaks only 0.1 µA at most below 24 V in either direction, begins to conduct hard between 26.7 V and 35 V (measured at 1 mA), and then clamps surges, reaching 45 V at the rated 4 A. Because it is symmetric, the line can swing above or below the other pin.

## Pinout

| Pin | Name | Function |
| --- | --- | --- |
| 1 | I/O_1 | One terminal of the TVS |
| 2 | I/O_2 | The other terminal |

The electrical tables say "Between I/O and GND", which is how it is used: one pin on the LIN line and the other to ground (our reading, since the part has no separate ground pin). The datasheet has no application figure; the only circuit is the diagram on page 1.

## Example application

The datasheet has no application circuit, only the circuit diagram of the part itself, so this page has no schematic.

> **About the source.** This page is built from the SY2A206207AMA datasheet (Rev.0.9, 6 pages, footer "© 2019 Silergy Corp." and "Confidential- Prepared for Customer Use Only"), which we were given as a PDF. We read all six pages as rendered images, including the plots on page 3, the package drawing on page 4, the tape and reel page and the notice on page 6. Silergy's product page (fetched once; we read a summary of it, not the page itself) is headed "SY2A206207AMA (SAT01N24AMA)", gives the status as Production, and lists a datasheet dated 12 April 2023, which may be a newer revision than the Rev.0.9 we read. The alias SAT01N24AMA comes from that heading and from the person who gave us the datasheet. The parts list spells the alias SAT01N24AMO; we did not find that spelling on Silergy's site, so this page uses AMA.

## Layout

The datasheet gives no layout guidelines and no land pattern. The package outline is on the site's SOD-323 package page, which has no footprint for that reason. The KiCad symbol is ours, built from the circuit diagram and the pin configuration.

## What the datasheet shows

The voltage sweep, capacitance against voltage, the 8/20 µs pulse waveform, clamping voltage against peak pulse current, and ±8 kV contact discharge waveforms (page 3).

## Equivalent parts

The SY2A206207AMA is listed as a BOM equivalent of the TI ESD1LIN24 and the Nexperia PESD1LIN; neither has a page on this site yet, and we have not compared their datasheets with this one, so check capacitance and clamping voltage before swapping.

## Things to watch

- **24 V is the ceiling.** Keep the highest steady voltage on the line, including any jump-start or load-dump level your system allows, under VRWM; breakdown can start at 26.7 V.
- **The surge rating is small.** 4 A and 180 W (8/20 µs); 4 A × 45 V is 180 W, so the power rating is the clamping voltage at the rated current (our arithmetic).
- **The 12 pF adds to the line.** It is typical at 0 V and the plot shows it falling with bias; the maximum is 17 pF.
- **The clamp is far below the first ESD spike.** The ±8 kV plots show spikes of roughly 80 V for a very short time before the clamp settles near 30 V, so keep the connections to the part short.
- **The device has no footprint on this site.** The datasheet gives no land pattern.
- **Not yet opened in KiCad.** The symbol was generated by script from the pin configuration.

## Datasheet notes

- **Second name.** SAT01N24AMA (Silergy's product page is headed "SY2A206207AMA (SAT01N24AMA)")
- The description says one device protects one LIN-bus line and also that it offers the flexibility to protect two data lines; the features say one line.
- The features call it protection for "high-speed data lines"; the title and applications say LIN bus.
- The electrical tables say "Between I/O and GND", while the part has two I/O pins and no ground pin.
- The package dimension table gives A as 0.80–0.90 mm and A1 as 0.90–1.00 mm, so A1 is the larger and the table does not say which is the body height.
- The datasheet is Rev.0.9, marked confidential and prepared for customer use only.
- The clamping voltage and the capacitance carry a note that reads "Guaranteed by design and no subject to production test" (sic).
