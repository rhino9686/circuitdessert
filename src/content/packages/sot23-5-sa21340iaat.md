---
name: SOT-23-5 (SA21340IAAT)
aliases: []
summary: "Five-lead small-outline package, 0.95 mm pitch, 2.75–3.05 × 1.45–1.75 mm body. This is the SA21340IAAT datasheet's outline and recommended pads (1.00 × 0.60 mm), not every SOT-23-5."
pins: 5
pitch_mm: 0.95
dimensions:
- label: Pins
  value: "5: three on one long side, two on the other (the middle position has no lead)"
- label: Pitch
  value: "0.95 mm"
- label: Body length (along the pins)
  value: "2.75–3.05 mm"
- label: Body width (across the pins)
  value: "1.45–1.75 mm"
- label: Lead tip to lead tip
  value: "2.60–3.00 mm"
- label: Lead width
  value: "0.30–0.50 mm"
- label: Foot length
  value: "0.30–0.60 mm"
- label: Height
  value: "1.25 mm maximum"
- label: Standoff
  value: "0–0.15 mm"
- label: Lead angle
  value: "0–8°"
- label: Recommended pads
  value: "Five, each 1.00 × 0.60 mm, rows 2.40 mm apart centre to centre"
footprint: SOT-23-5_SA21340IAAT.kicad_mod
source:
  part: SA21340IAAT
  revision: "Rev. 1.0"
  page: 9
  datasheet: https://www.silergy.com/download/downloadFile?id=6281&type=product&ftype=note
checked_against: [SA21340IAAT, SQ52132, SQ95101C1AAT, SY2A58720 (SA52731)]
opened_in_kicad: true
draft: true
---

## Where this drawing comes from

The numbers on this page are from the Silergy SA21340IAAT datasheet (Rev. 1.0): the "SOT23-5 Package Outline Drawing" and the "Recommended PCB pad Layout (Reference only)" on PDF page 9. The site has two other SOT-23-5 pages, built from the Diodes AP2202 datasheet and the Silergy SY6340 datasheet. Manufacturers draw this package with different pads, so each drawing that was compared gets its own page and footprint. The SA21340IAAT, the SQ52132 and the SQ95101C1AAT are the parts compared with this one.

| | Diodes AP2202 | Silergy SA21340IAAT (this page) | Silergy SY6340 |
|---|---|---|---|
| Body length | 2.82–3.10 mm | 2.75–3.05 mm | 2.80–3.10 mm |
| Body width | 1.50–1.70 mm | 1.45–1.75 mm | 1.50–1.70 mm |
| Lead tip to lead tip | 2.65–3.00 mm | 2.60–3.00 mm | 2.70–3.00 mm |
| Height | 1.45 mm maximum | 1.25 mm maximum | 1.00–1.30 mm |
| Pitch | 0.95 mm | 0.95 mm | 0.95 mm |
| Pads (long × wide) | 1.00 × 0.70 mm | 1.00 × 0.60 mm | 0.80 × 0.55 mm |
| Rows, centre to centre | 2.60 mm | 2.40 mm | 2.40 mm |

The SQ52132 datasheet (DS_SQ52132 Rev. 1.0A, PDF page 9) draws the same package with the same recommended pads: five 1.00 × 0.60 mm pads on a 0.95 mm pitch, 1.90 mm between the two pads of the short row and rows 2.40 mm apart. Its outline reads 2.80–3.10 mm long, 1.50–1.70 mm wide, 2.60–3.00 mm lead tip to lead tip, 1.25 mm maximum height, standoff 0.01–0.15 mm. That is the same package as the SA21340IAAT's within its ranges, so the SQ52132 uses this page and footprint.

The outlines agree within their ranges. The pads do not: the SA21340IAAT's are the same length as the AP2202's but 0.10 mm narrower, with rows 0.20 mm closer together, so each pad reaches 0.10 mm less beyond the lead tip and 0.10 mm less under the body.

## How the footprint was made

The pads are the SA21340IAAT datasheet's recommended pad layout: five pads, each 1.00 mm long across the body and 0.60 mm wide, on a 0.95 mm pitch, with 1.90 mm between the two pads on the two-pad row. The printed dimensions are 1.00 (pad length), 0.60 (pad width), 0.95 (pitch), 1.90 and 2.40 between the rows. The 2.40 dimension's extension lines meet the pads at their centres, so we take it as centre to centre. We read the numbers on a 130 dpi render of the page and did not measure the PDF's vector paths.

Everything else is ours, not the datasheet's: the pad corner radius (25% of the shorter side), the 0.25 mm courtyard, the silkscreen over the two body ends with its extension on the pin 1 side, and the body outline on the fab layer, drawn at the midpoint of the datasheet's size ranges. The datasheet says nothing about solder mask or paste openings, so the footprint leaves them at KiCad's defaults. The layout is marked "reference only" by the datasheet; adjust the pads for your own assembly process.

## Orientation

The footprint uses KiCad's usual orientation: pin 1 at top left, pins 1 to 3 down the left side, pin 4 at bottom right and pin 5 at top right. The position in the middle of the right side has no lead and no pad. The datasheet draws the outline and the pad layout turned 90° from this, with the three-pad row along the bottom.

## Things to watch

- **Three datasheets compared.** The footprint follows the SA21340IAAT drawing; the SQ52132 and SQ95101x datasheets' drawings have the same pads. The SQ95101x drawing (Rev. 1.0, PDF page 18) gives five 1.00 × 0.60 mm pads, rows 2.40 mm apart, 0.95 mm pitch, and an outline 2.80–3.10 × 1.50–1.70 mm, 2.60–3.00 mm lead tip to lead tip, 1.25 mm maximum, standoff 0.01–0.15 mm, read on the rendered page. Other parts that name SOT-23-5 are not "compared" by this page: see the AP2202 and SY6340 pages for those drawings, and the SOT-23-5 (DBV) page for TI's.
- **SY2A58720 compared.** The SY2A58720 datasheet (Rev. 1.0A, PDF page 11, "SOT23-5 Package Outline & PCB Layout") draws the same package and the same recommended pads: five 1.00 × 0.60 mm pads on a 0.95 mm pitch, 1.90 mm between the two pads of the short row and rows 2.40 mm apart. Its outline reads 2.75–3.05 mm long, 1.45–1.75 mm wide, 2.60–3.00 mm lead tip to lead tip, leads 0.30–0.50 mm wide, feet 0.30–0.60 mm, standoff 0–0.15 mm, angle 0–8° and 1.25 mm maximum height, all read on the rendered page and the same as this page's numbers.
- **Pins 3 and 4 are no-connects on the SA21340IAAT,** but the package has pads for them, so the footprint does too. The SQ52132 uses them for IN+ and IN−.
- **The pad layout carries no tolerance.** The datasheet gives ranges for the body and leads but single values for the pads.
- **Pin numbers differ between parts.** The package fixes the positions, not the functions: use the symbol made for the part.
- **Opened in KiCad 10 on a test board (December 2026).** A user's motor-drive test board used this file unmodified with an SA21340IAAT: KiCad 10 loaded it without errors, and the user compared the pads with the datasheet's page-9 layout (1.00 × 0.60 mm pads, 0.95 and 1.90 mm pitch, rows 2.40 mm apart centre to centre) and found them the same. The file on the site is still in KiCad 7 format. It has not been printed at 1:1, and no board built with it has been reported yet.
