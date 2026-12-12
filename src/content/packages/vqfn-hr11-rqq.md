---
name: VQFN-HR-11 (RQQ)
aliases:
- VQFN-HR (RQQ)
- VQFN-HR 11
- RQQ0011A
- VQFN-HR RQQ 11
summary: Eleven-pin 2.9–3.1 × 2.4–2.6 mm VQFN-HR with no exposed pad, 0.8–1.0 mm high, with irregular pads (four L-shaped). KiCad footprint from TI's RQQ0011A land pattern in the TPS61288 datasheet.
pins: 11
pitch_mm: 0.5
dimensions:
- label: Pins
  value: "11 around the edge, no exposed pad. Pins 1 to 3 down the left side, a pad in the middle (pin 4, SW), pins 5 to 7 up the right side and 8 to 11 back along the top. Pins 1, 3, 5 and 7 are L-shaped pads"
- label: Pitch
  value: "0.5 mm along the top row (pins 8 to 11)"
- label: Body
  value: "2.9–3.1 mm across (the long side, along the top row) × 2.4–2.6 mm"
- label: Height
  value: "0.8–1.0 mm, stand-off 0–0.05 mm"
- label: Recommended land pattern
  value: "3.4 × 2.9 mm overall, from the datasheet's example board layout. Pins 8 to 11 0.25 × 0.55 mm; pins 2 and 6 0.55 × 0.25 mm; pin 4 0.4 × 1.0 mm; pins 1 and 7 0.575 × 0.7 mm L-shapes; pins 3 and 5 1.25 × 1.45 mm L-shapes"
- label: Stencil
  value: "Example for a 0.1 mm stencil, with pins 3 and 5 at 89% paste coverage"
- label: Tape and reel
  value: "3000 on a 180 mm reel, 12 mm tape, pin 1 quadrant Q2; pocket A0 2.8, B0 3.3, K0 1.1 and pitch 4 mm"
footprint: VQFN-HR-11_2.5x3mm_RQQ0011A.kicad_mod
source:
  part: TPS61288
  revision: SLVSFP3C
  page: 28
  datasheet: https://www.ti.com/lit/ds/symlink/tps61288.pdf
checked_against:
- TPS61288 / TPS61288L
opened_in_kicad: true
draft: true
---

## How the footprint was made

The numbers are from TI's RQQ0011A drawings in the TPS61288 datasheet (SLVSFP3C): the package outline on PDF page 27, the example board layout on page 28 and the stencil on page 29. The outline prints the body (2.9 to 3.1 by 2.4 to 2.6 mm), the height of 0.8 to 1.0 mm and the stand-off. The board layout was read from a rendered page: the pad outlines were traced from the drawing and compared with every dimension it prints (0.575, 0.7, 0.225, 0.25, 0.55, 0.4, 1.25, 1.45, 0.375, 1.175, 1.425 and the 0.5 mm pitch). All eleven pads are listed one by one in the footprint, in the datasheet's orientation. The pad corner radii are not modelled except as KiCad's default rounding on the rectangular pads; the L-shaped pads have square corners.

The datasheet's notes say that non-solder-mask-defined pads are preferred, with the mask opening at most 0.05 mm larger than the metal all around (a solder-mask-defined pad needs at least 0.05 mm of mask over the metal), and its stencil example is 0.1 mm thick with pins 3 and 5 at 89% paste coverage. The footprint does not add a paste or mask layout beyond the default pad openings.

Everything else is ours, not the datasheet's: the 0.25 mm courtyard, the silkscreen marks and pin 1 marker, and the body outline on the fab layer at the midpoint of the printed ranges, centred on the land pattern.

## Orientation

Pin 1 is on the left side next to the top-left corner. Pins 1 to 3 run down the left side, pin 4 is a pad in the middle, pins 5 to 7 run up the right side and pins 8 to 11 run back along the top from right to left, as in the datasheet's top view (Figure 6-1). The land pattern page is drawn in that orientation; the outline's lower view is the package seen from below, so pin 1 is at the bottom left there.

## Things to watch

- **An example layout, not a standard drawing.** TI calls it an example board layout, and the land pattern is not a generic VQFN-HR one.
- **The pad shapes are irregular.** Pins 1, 3, 5 and 7 are L-shaped and pin 4 is a pad in the middle of the package, so the footprint cannot be made from a standard QFN generator.
- **Two SW pins.** Pins 4 and 9 are both SW. Pin 4 is the long middle pad and pin 9 is on the top row.
- **No exposed pad.** The datasheet's thermal text mentions a thermal pad, but the package and the drawings have none.
- **Not the same as the VQFN-HR-14 (RJR).** That is a different drawing with different pad shapes; see its package page.
- **Only the TPS61288 and TPS61288L have been compared.**
- **Paste on pins 3 and 5 is not reduced.** TI's stencil example (page 29) puts 89% paste on the two large L-shaped pads; the footprint's paste layer is the full pad. Reduce it for reflow if your assembler follows TI's example.
- **Opened in KiCad 10 on a test board (December 2026).** A user's 4-layer test board (the TPS61288 at 5 V to 16 V, beside an SY21225) used this file unmodified: it converted without error with `kicad-cli fp upgrade`, the board passed KiCad's DRC, and all eleven pads, the direction of the four L-shapes and the numbering were compared with the outlines in the page-28 drawing's vector artwork, with no differences (3.40 × 2.90 mm overall). The file on the site is still in KiCad 7 format. It has not been printed at 1:1, and no board built with it has been reported yet, so compare it with a real part before ordering.
