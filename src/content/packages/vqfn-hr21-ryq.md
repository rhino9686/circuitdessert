---
name: VQFN-HR-21 (RYQ)
aliases:
- VQFN-HR (RYQ)
- VQFN-HR 21
- RYQ0021A
- VQFN-HR RYQ 21
summary: Twenty-one-pin 4.9–5.1 × 2.9–3.1 mm VQFN-HR, 1.0 mm high, no exposed pad, five long pads in the middle. KiCad footprint from TI's RYQ0021A land pattern in the TPS552872 datasheet.
pins: 21
pitch_mm: 0.5
dimensions:
- label: Pins
  value: "21 around the edge and in the middle, no exposed pad. Pins 1 to 4 down the left side, 5 and 6 along the bottom, five long pads in the middle (7 to 11), 12 and 13 along the bottom, 14 to 17 up the right side and 18 to 21 along the top from right to left"
- label: Pitch
  value: "0.5 mm (side pads, and between the long pads except 8 to 10, which are 1.08 apart with pin 9 between them)"
- label: Body
  value: "4.9–5.1 mm across (the long side, along the top and bottom rows) × 2.9–3.1 mm"
- label: Height
  value: "1.0 mm maximum; stand-off 0.00–0.05 mm"
- label: Recommended land pattern
  value: "5.4 × 3.4 mm overall, from the datasheet's example board layout. Left and right pads 0.6 × 0.25 mm, 4.8 mm apart centre to centre; pins 6, 12, 19 and 20 are 0.25 × 0.6 mm, pins 5, 13, 18 and 21 are 0.25 × 0.65 mm; the long pads 7, 8, 10 and 11 are 0.25 × 3.4 mm; pin 9 is 0.25 × 3.4 mm with a 0.33 mm wide, 2.35 mm long section in the middle"
- label: Stencil
  value: "Example for a 0.125 mm stencil: 88% solder coverage on pins 7, 8, 10 and 11 and 64% on pin 9"
- label: Tape and reel
  value: "3000 on a 330 mm reel, 12 mm tape, pin 1 quadrant Q2; pocket A0 3.2, B0 5.25, K0 1.2 and pitch 8 mm"
footprint: VQFN-HR-21_3x5mm_RYQ0021A.kicad_mod
source:
  part: TPS552872
  revision: SLVSHG1
  page: 38
  datasheet: https://www.ti.com/lit/ds/symlink/tps552872.pdf
checked_against:
- TPS552872
opened_in_kicad: false
draft: true
---

## How the footprint was made

The numbers are from TI's RYQ0021A drawings in the TPS552872 datasheet (SLVSHG1): the package outline on PDF page 37, the example board layout on page 38 and the stencil on page 39. The outline prints the body (4.9 to 5.1 by 2.9 to 3.1 mm), the height of 1.0 mm maximum and the stand-off of 0 to 0.05 mm. The board layout was read from a 300 dpi render of the vector page: the blue pad outlines were isolated by colour, each of the 21 pads was measured against the printed 0.5 mm pitch, and the result was compared with every dimension the drawing prints (0.25, 0.6, 0.65, 3.4, 0.54, 4.08, 4.8, 0.33 and 2.35 mm). The footprint's 21 pads agree with the trace to 0.013 mm, which is the stroke width of the drawing's lines. All 21 pads are listed one by one in the footprint, in the datasheet's orientation. Pin 9 is a custom polygon (a 0.25 mm strip with a wider middle section). The drawing's corner radius, R0.05, is applied to the pads by capping KiCad's rounding at 0.05 mm.

The datasheet's notes say that non-solder-mask-defined pads are preferred (the mask opening up to 0.07 mm larger than the metal all around; a solder-mask-defined pad needs at least 0.07 mm of mask over the metal). Its stencil example is 0.125 mm thick with 88% paste coverage on pins 7, 8, 10 and 11 and 64% on pin 9. The footprint does not add a paste or mask layout beyond the default pad openings.

Everything else is ours, not the datasheet's: the 0.25 mm courtyard, the silkscreen marks and pin 1 dot, and the body outline on the fab layer at the midpoint of the printed ranges, centred on the land pattern.

## Orientation

Pin 1 is the top pad of the left column. Pins 1 to 4 run down the left side, pins 5 to 13 run along the bottom from left to right (7 to 11 are the long pads), pins 14 to 17 run up the right side and pins 18 to 21 run back along the top from right to left. This is the transparent top view of Figure 5-1 and the orientation of the land pattern page. The outline's lower view is the package seen from below, so pin 1 is at the bottom left there.

## Things to watch

- **An example layout, not a standard drawing.** TI calls it an example board layout, and the land pattern is not a generic VQFN-HR one.
- **The pad shapes are irregular.** Five pads run the full 3.4 mm height of the pattern and pin 9 is wider in the middle, so the footprint cannot be made from a standard QFN generator.
- **No exposed pad.** The outline's note 3 and the layout's note 4 say the thermal pad must be soldered, but the drawings show no separate pad; the heat leaves through the long VIN, SW1, PGND, SW2 and VOUT pads (pins 7 to 11).
- **The long pads are close together.** Pins 8, 9 and 10 sit 0.54 mm apart centre to centre, and the gap between the 0.25 mm strips of pins 8 and 9 is 0.29 mm, narrowing to 0.25 mm where pin 9 widens to 0.33 mm. Check your fabricator's minimum spacing and mask web before ordering.
- **Not the same as the other VQFN-HR pages.** The VQFN-HR-11 (RQQ) and VQFN-HR-14 (RJR) are different drawings with different pad shapes; see their package pages.
- **Only the TPS552872 has been compared.**
- **Paste on pin 9 is not reduced.** TI's stencil example puts 64% paste on pin 9 and 88% on pins 7, 8, 10 and 11; the footprint's paste layer is the full pad. Reduce it for reflow if your assembler follows TI's example.
- **Not opened in KiCad.** The file was generated by script and checked by an independent parse of the generated file against the traced drawing and the pin table; it has not been loaded in KiCad or printed at 1:1.
