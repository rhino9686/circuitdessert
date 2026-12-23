---
name: LQFP7×7-48E
aliases:
- LQFP7x7-48E
- LQFP-48 7x7 SA33756
summary: Silergy 48-lead low-profile quad flat pack, 7 × 7 mm, 0.50 mm pitch, 5 mm exposed pad. The datasheet has no land pattern, so the footprint pads are ours.
pins: 49
pitch_mm: 0.5
dimensions:
- label: Pins
  value: 48 gull-wing leads, twelve on each side, plus the exposed pad
- label: Pitch
  value: 0.50 mm
- label: Body
  value: 6.90–7.10 mm square; 8.90–9.10 mm over the leads
- label: Height
  value: 1.60 mm maximum; standoff 0.05–0.15 mm
- label: Lead width
  value: 0.18–0.27 mm
- label: Lead foot length
  value: 0.50–0.70 mm
- label: Exposed pad
  value: 5.00 mm square (reference size, no tolerance)
- label: Pads in our footprint (ours)
  value: Forty-eight, 1.50 × 0.30 mm, centres 4.15 mm from the middle, plus a 5.00 mm square pad numbered 49
footprint: LQFP-48-1EP_7x7mm_P0.5mm_EP5x5mm_SA33756.kicad_mod
source:
  part: SA33756
  revision: Rev. 1.0
  page: 32
  datasheet: https://www.silergy.com/productsview/SA33756GCF
checked_against:
- SA33756
opened_in_kicad: false
draft: true
---

## How the footprint was made

**The pad sizes are ours, not Silergy's.** The SA33756 datasheet (Rev. 1.0, page 32) gives the package outline but no recommended land pattern.

Our rule: the outer pad edge is the largest span over the leads (9.10 mm) plus 0.35 mm on each side, 9.80 mm. The inner edge is the smallest span (8.90 mm) less two of the longest lead feet (0.70 mm) and 0.35 mm on each side, 6.80 mm. Width is 0.30 mm. The exposed-pad land is the 5.00 mm reference size, leaving 0.90 mm to the inner pad ends.

The corner radius, courtyard, silkscreen and fab outline are ours too. The exposed pad has one paste opening and no thermal vias.

## Orientation

Pin 1 is at the top left of the top view and pins count counter-clockwise. The outline drawing on page 32 shows its dot at the bottom left, so it is turned a quarter turn from the pinout on page 2.

## Things to watch

- **Check the pads against your assembler's rules** before ordering boards.
- **Reduce the paste on the exposed pad** and add vias under it.
- **The exposed pad is larger than on the TQFP7×7-48E** page's footprint (4.2 mm). Do not swap them.
- **The reel table calls the package TQFP7x7-48E**, while the outline is 1.60 mm maximum, which we take as LQFP.
- **The footprint has not been opened in KiCad.**
