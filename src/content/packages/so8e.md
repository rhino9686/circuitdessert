---
name: SO8E
aliases: []
summary: "Eight-lead small-outline package with an exposed pad, 1.27 mm pitch, 4.8–5.0 × 3.8–4.0 mm body. KiCad footprint from the pin-compatible DRV8870's DDA0008B drawing."
pins: 8
pitch_mm: 1.27
dimensions:
- label: Pins
  value: "8, four on each long side, plus an exposed pad (pad 9)"
- label: Pitch
  value: "1.27 mm"
- label: Body length (along the pins)
  value: "4.80–5.00 mm"
- label: Body width (across the pins)
  value: "3.80–4.00 mm"
- label: Lead tip to lead tip
  value: "5.80–6.20 mm"
- label: Lead width
  value: "0.31–0.51 mm"
- label: Foot length
  value: "0.40–1.27 mm"
- label: Height
  value: "1.70 mm maximum"
- label: Standoff
  value: "0.00–0.15 mm"
- label: Foot angle
  value: "0–8°"
- label: Exposed pad on the package
  value: "2.11–2.71 mm across × 2.80–3.40 mm along"
- label: Recommended pads
  value: "Eight, each 1.55 × 0.60 mm, rows 5.40 mm apart centre to centre"
- label: Recommended exposed pad
  value: "2.71 × 3.40 mm (solder mask opening and 100% paste aperture for a 0.125 mm stencil)"
footprint: SO8E.kicad_mod
source:
  part: DRV8870
  revision: "Rev. B"
  page: 26
  datasheet: https://www.ti.com/lit/ds/symlink/drv8870.pdf
checked_against: [UCC27624, TPS54560, UCC27211, LM5017, TPS2421-2]
assumed_for: []
opened_in_kicad: true
draft: true
---

## Where this drawing comes from

The numbers on this page are from the package drawing of the Texas Instruments DRV8870, which TI calls DDA0008B, "PowerPAD SOIC, 1.7 mm max height" (outline on page 25 of the Rev. B datasheet PDF, example board layout and stencil on pages 26 and 27, JEDEC MS-012). The page was first made for the Silergy SY67134, which is pin-compatible with the DRV8870, at a time when the SY67134's own SO8E drawing couldn't be read; it was listed here as "Assumed". In December 2026 that drawing was read from the SY21634 datasheet (the SY67134's current name, Rev 1.0, page 11): its land pattern has a smaller exposed pad (3.40 × 2.55 mm) and matches the Silergy drawing on the SO8E (SQ27693) page, so the SY67134 now uses that footprint and is no longer listed here.

## How the footprint was made

The pads are the DDA0008B "Example Board Layout": eight pads, each 1.55 mm long across the body and 0.60 mm wide, on a 1.27 mm pitch, with the two rows 5.40 mm apart centre to centre, and an exposed pad (pad 9) of 2.71 × 3.40 mm in the middle. We read the numbers from the drawing and checked them by measuring the pad outlines in a 200 dpi render of the page. The pad length, width, pitch and row spacing agreed with the printed values to within 1%, and the exposed pad to within the thickness of the drawn line.

Everything else is ours, not the datasheet's: the corner radius of pads 1 to 8 (25% of the shorter side; the drawing shows R0.05 on its pad corners, which we use only for pad 9), the 0.25 mm courtyard, the silkscreen over the two body ends with its extension on the pin 1 side, and the body outline on the fab layer at the midpoint of the size ranges. Solder mask and paste are left at KiCad's defaults, which for pad 9 means the paste covers the whole pad.

## Orientation

The footprint uses KiCad's usual orientation: pin 1 at top left, pins 1 to 4 down the left side and 5 to 8 up the right side. The datasheet's drawings are in the same orientation. The exposed pad is pad 9, the number the drawing gives it.

## Things to watch

- **TI's own DDA0008B drawings agree.** The LM5017 datasheet's DDA0008B (SNVS783K, drawing dated 09/2025, outline on PDF page 35, example board layout on page 36, stencil on page 37) was compared with this page, number by number from the drawing pages' text layer: the same body, lead and exposed-pad ranges, the same eight 1.55 × 0.60 mm pads on rows 5.40 mm apart, the same 2.71 × 3.40 mm exposed pad, numbered 9, and the same stencil table. It sits in the page's `checked_against` list.
- **The TPS2421-x datasheet draws the same DDA0008B.** SLUS907K (drawing 4214849/B 09/2025, outline on PDF page 32, example board layout on page 33, stencil on page 34) was compared with this page from its text layer: the same body, lead and exposed-pad ranges (2.11–2.71 mm across × 2.80–3.40 mm along), the same eight 1.55 × 0.60 mm pads on rows 5.40 mm apart, the same 2.71 × 3.40 mm exposed pad numbered 9, and the 2.71 × 3.40 mm opening for a 0.125 mm stencil. The same datasheet also prints an older DDA0008J drawing (4221637/B 03/2016, PDF pages 29 to 31) with a smaller exposed pad (package pad 2.0–2.6 mm across × 2.5–3.1 mm along, example pad 2.6 × 3.1 mm); the datasheet does not say which version a given part is made in. The 2.71 × 3.40 mm pad here is larger than that example pad; the J drawing was not compared further.
- **The SY67134 moved to Silergy's own land pattern.** Its SY21634 datasheet (Rev 1.0, page 11) draws the same eight signal pads and a 3.40 × 2.55 mm exposed pad (package pad 2.80–3.30 × 1.95–2.45 mm), so it now links the footprint of the SO8E (SQ27693) page. This footprint's 2.71 mm wide exposed pad would still fit it: 0.16 mm wider than Silergy's, with 0.57 mm left to the signal pads (a user's test board used it that way and passed DRC).
- **Opened in KiCad 10 on a test board (December 2026).** A user's two-motor test board with two SY67134s used this file unmodified: KiCad 10 loaded it and the board passed a full DRC. The file on the site is still in KiCad 7 format. It has not been printed at 1:1, and no board built with it has been reported yet.
- **The other parts listed below are not compared either.** They name the same package, but their drawings have not been compared with this page.
- **The exposed pad is at the large end of the range.** The package's own pad is printed as 2.11–2.71 × 2.80–3.40 mm, and the footprint pad is 2.71 × 3.40 mm, the drawing's recommended size.
- **The footprint has no thermal vias.** The drawing shows optional 0.2 mm vias on a 1.3 mm grid under the pad and recommends filled, plugged or tented vias under the paste. Add them for your board if you need them.
- **Other stencil thicknesses.** The 2.71 × 3.40 mm paste aperture is for a 0.125 mm stencil. TI's table gives 3.03 × 3.80 mm for 0.100 mm, 2.47 × 3.10 mm for 0.150 mm and 2.29 × 2.87 mm for 0.175 mm.
- **Copper beyond the pad is up to you.** The drawing shows 2.95 × 4.90 mm of metal under a smaller mask opening and notes that the size may vary with creepage requirements. The footprint has only the 2.71 × 3.40 mm pad.
