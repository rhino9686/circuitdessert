---
name: MicroSiP-8 (SIL, LMZ20502)
aliases:
- LMZ20502 SIL
- uSIP-8 SIL
- µSIP 8 SIL
- uSiP (SIL)
summary: "Eight-pin 3.5 × 3.5 × 1.75 mm TI µSIP module package of the LMZ20502, with an exposed pad. No footprint yet: the datasheet has no outline or land pattern."
pins: 8
dimensions:
- label: Pins
  value: 8 pins (1 to 4 down the left, 5 to 8 up the right in the datasheet's top view) plus an exposed ground pad (the datasheet's EP; our number 9)
- label: Body
  value: 3.5 mm × 3.5 mm nominal
- label: Height
  value: 1.75 mm
- label: Tape pocket
  value: 3.75 mm × 3.75 mm × 2.2 mm (A0, B0, K0), pitch 8 mm, 12 mm carrier tape, quadrant Q2
- label: Pick-up area
  value: 2 mm × 2.5 mm, nozzle under 1.3 mm (the datasheet adds 0.05 mm)
- label: Reels
  value: 3000 on a 330 mm reel (LMZ20502SILR), 250 on a 178 mm reel (LMZ20502SILT)
- label: Moisture level
  value: MSL 3 at 260 °C; lead finish NIAU
source:
  part: LMZ20502
  revision: SNVS852D
  page: 29
  datasheet: https://www.ti.com/lit/ds/symlink/lmz20502.pdf
checked_against: []
opened_in_kicad: false
draft: true
---

## No footprint yet

The LMZ20502 datasheet (SNVS852D) gives the package name, the body size and the tape and reel data, but no package outline and no land pattern, so there are no pad sizes to draw a footprint from. The packaging addendum lists the part as "uSiP (SIL) | 8" and gives the top mark "0502 7543 EC".

## Not the same as the other 3.5 × 3.5 mm µSIP page

The MicroSiP-8 (SIL) page is the SIL0008E package of the LMZ21701, which has two exposed pads and a pin order of its own. The LMZ20502's pin table (PG, EN, MODE, FB, VOUT, GND, NC, VIN, one exposed pad) is different, and nothing in either datasheet says the two land patterns are the same. **Do not use that footprint for the LMZ20502** without checking TI's drawing for this part.

## Things to watch

- **The land pattern was not available here.** The datasheet does not have it; look for it on TI's product page for the part.
- **Pin 7 is NC and must stay floating,** so the footprint matters: it must not tie pin 7 to a ground pad.
- **The KiCad symbol has no footprint attached.**
