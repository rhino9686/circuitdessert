---
name: HTQFP-48 (PHP)
aliases: [PHP0048L, HTQFP-48, PowerPAD HTQFP-48, HTQFP48]
summary: "TI 48-lead PowerPAD thin quad flat pack (PHP0048L), 7 × 7 mm body, 0.5 mm pitch, 1.2 mm maximum height. KiCad footprint from the land pattern in the TPS92664-Q1 datasheet."
pins: 49
pitch_mm: 0.5
dimensions:
- label: Pins
  value: "48 gull-wing leads, twelve on each side, plus the exposed thermal pad (49 on the drawings)"
- label: Pitch
  value: "0.5 mm"
- label: Body
  value: "6.8–7.2 mm square; 8.8–9.2 mm over the leads"
- label: Height
  value: "1.2 mm maximum; standoff 0.05–0.15 mm"
- label: Lead width
  value: "0.17–0.27 mm"
- label: Foot length
  value: "0.45–0.75 mm"
- label: Exposed pad on the package
  value: "4.23–5.00 mm square"
- label: Outline standard
  value: "JEDEC MS-026"
- label: Recommended pads
  value: "Forty-eight, each 1.6 × 0.3 mm, R0.05, rows 8.5 mm apart centre to centre; thermal pad 5.0 mm square solder-mask opening over 6.5 mm square metal"
- label: Stencil example
  value: "0.125 mm thick, thermal pad opening 5.00 mm square (4.23 to 5.59 mm for 0.175 to 0.1 mm stencils)"
footprint: HTQFP-48-1EP_7x7mm_P0.5mm_EP5x5mm_PHP0048L.kicad_mod
source:
  part: TPS92664-Q1
  revision: "SLUSF16"
  page: 9
  datasheet: https://www.ti.com/lit/ds/symlink/tps92664-q1.pdf
checked_against: [TPS92664-Q1]
opened_in_kicad: false
draft: true
---

## How the footprint was made

The numbers are from TI's PHP0048L drawing (4226599/A, May 2021) in the TPS92664-Q1 short-form datasheet (SLUSF16): the outline on PDF page 8, the example board layout on page 9 and the stencil on page 10.

The 48 signal pads are 1.6 mm long and 0.3 mm wide on a 0.5 mm pitch, with opposite rows 8.5 mm apart centre to centre, so each pad's centre is 4.25 mm from the middle. These were read from the drawing's vector paths as well as its printed dimensions: on page 9 the pad sides measure 0.30 mm wide and 1.5 mm straight plus two R0.05 ends, the pitch 0.50 mm and the row spacing 8.50 mm, and the pattern is centred on the body.

The thermal pad is the 5.0 mm square solder-mask opening in the layout drawing. The drawing also shows the metal under the mask, 6.5 mm square, and its note 10 says that size may vary with creepage requirements; the footprint does not use it. The drawings number the pad 49, which the footprint uses. The optional 0.2 mm vias, 1.1 mm apart, are not placed.

The rest is ours: the pad corner radius (25% of the shorter side, so R0.075 against TI's R0.05), the 0.25 mm courtyard, the silkscreen, and the body outline on the fab layer at the midpoint of the size ranges, with a pin 1 mark. Solder mask and paste are left at KiCad's defaults; the stencil table on page 10 is for the board maker.

## Orientation

Pin 1 is at the top of the left side in the top view, by the body's pin 1 mark; pins run anticlockwise, 1 to 12 down the left side, 13 to 24 along the bottom, 25 to 36 up the right side and 37 to 48 along the top.

## Other 48-lead 7 × 7 packages here

The site's TQFP7×7-48E (Silergy SY24150) and LQFP7×7-48E (Silergy SA33756) pages have the same pitch and body. They are different drawings: the TQFP7×7-48E has 0.9 mm pads and a 4.2 mm thermal pad, and the LQFP7×7-48E is up to 1.6 mm high with pads of our own. The SA33756 is listed as pin-to-pin with the TPS92664-Q1; if a board has to take either part, compare the two land patterns before choosing one.

## Things to watch

- **Solder the thermal pad.** Note 8 says the package is designed to be soldered to a thermal pad on the board.
- **The metal under the mask is creepage-dependent.** If the pad must be larger or smaller than 6.5 mm for the voltages in your design, keep the 5.0 mm opening and change the copper.
