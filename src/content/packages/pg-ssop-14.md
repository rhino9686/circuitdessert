---
name: PG-SSOP-14
aliases:
- PG-SSOP14
- PG-SSOP-14-1
- PG-SSOP-14-2
- PG-SSOP-14-3
summary: "Infineon fourteen-lead SSOP, 0.65 mm pitch, 4.9 × 3.9 mm body with a 3.0 × 2.65 mm exposed die pad, 1.7 mm maximum height. Outline from the TLE8386-2EL datasheet. No footprint yet."
pins: 14
pitch_mm: 0.65
dimensions:
- label: Pins
  value: "14 gull-wing leads, seven on each long side, plus an exposed die pad on the bottom"
- label: Pitch
  value: "0.65 mm"
- label: Body length (along the leads)
  value: "4.9 ± 0.1 mm, not counting up to 0.15 mm of mould protrusion per side"
- label: Body width
  value: "3.9 ± 0.1 mm, not counting up to 0.15 mm of mould protrusion per side"
- label: Lead tip to lead tip
  value: "6.0 ± 0.2 mm"
- label: Lead width
  value: "0.25 ± 0.05 mm (not counting dambar protrusion)"
- label: Lead foot length
  value: "0.64 ± 0.25 mm"
- label: Lead thickness
  value: "0.19 +0.06 mm"
- label: Height
  value: "1.7 mm maximum; stand-off 0–0.1 mm; body about 1.45 mm"
- label: Exposed die pad
  value: "3.0 ± 0.2 mm along the leads × 2.65 ± 0.2 mm"
- label: Outline drawing
  value: "PG-SSOP-14-1,-2,-3-PO V02"
source:
  part: TLE8386-2EL
  revision: "Rev. 1.01"
  page: 31
  datasheet: https://www.infineon.com/cms/en/product/power/dc-dc-converter/dc-dc-converter-automotive/tle8386-2el/
checked_against: [TLE8386-2EL]
opened_in_kicad: false
draft: true
---

## No footprint yet

The dimensions above are the package outline on PDF page 31 of the TLE8386-2EL datasheet (Rev. 1.01, Figure 11). The datasheet gives no land pattern and points to Infineon's package pages for one, so this page offers no footprint, and the TLE8386-2EL symbol has an empty Footprint field.

## Orientation

In the top view pin 1 is at the lower left, marked by the index dot, and the pins run 1 to 7 along the bottom edge and 8 to 14 back along the top, so pin 14 is above pin 1. The bottom view shows the exposed die pad in the middle of the package.

## Things to watch

- **The exposed pad must be soldered.** The TLE8386-2EL pin table says to connect it to GND; its thermal figures (RthJA 47 K/W on a 2s2p board) assume it is.
- **Not the same drawing as the Silergy SSOP14E.** The [SY2A29303 (SA22301)](site:parts/silergy/sy2a29303-sa22301/), which has the same pinout as the TLE8386-2EL, comes in an SSOP14E with a 4.80–5.00 × 3.80–4.00 mm body, a 2.80–3.20 × 2.45–2.85 mm exposed pad and 1.68 mm maximum height. The two outlines overlap within their tolerances, but no land pattern has been compared, so they have separate pages (our comparison).
- **The dimensions are nominal with tolerances, not min/max columns.** They are quoted as printed.
