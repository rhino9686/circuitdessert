---
name: VQFN-HR-21 (RWW)
aliases:
- VQFN-HR (RWW)
- RWW0021A
- VQFN-HR RWW 21
summary: TI 21-pin VQFN-HR (HotRod), 2.9–3.1 × 3.9–4.1 mm, 1.0 mm high, no exposed pad, with a comb-shaped PGND pad and three long pads. KiCad footprint from the TPS548B28 datasheet's land pattern.
pins: 21
pitch_mm: 0.4
dimensions:
- label: Pins
  value: "21: nine down the left side, eight PGND pins (11–18) joined on the right, pin 19 at the top right, and three long pads (10, 20, 21). No exposed pad"
- label: Pitch
  value: "0.40 mm on the side pins; 0.50 mm between pins 1 and 2 and between pins 8 and 9"
- label: Body
  value: "2.9–3.1 mm across × 3.9–4.1 mm"
- label: Height
  value: "1.0 mm maximum; stand-off 0.00–0.05 mm"
- label: Terminal width
  value: "0.15–0.25 mm (side pins); 0.25–0.35 mm (pins 1, 9, 11 and 19, and the long pads)"
- label: Side terminal length
  value: "0.4–0.6 mm"
- label: Long terminals
  value: "0.25–0.35 mm × 1.6–1.8 mm; the PGND pad is 3.05–3.25 mm long"
- label: Recommended land pattern
  value: "3.4 × 4.4 mm overall, from the datasheet's example board layout. Side pads 0.7 × 0.2 mm (0.7 × 0.3 mm for pins 1, 9 and 19), pad columns 2.7 mm apart centre to centre; long pads 0.3 × 1.9 mm; the PGND comb has a 0.35 mm spine with 0.7 mm wide fingers"
- label: Tape and reel
  value: "3000 on a 330 mm reel, 12 mm tape, pin 1 quadrant Q1; pocket A0 3.3, B0 4.3, K0 1.1 and pitch 8 mm"
footprint: VQFN-HR-21_3x4mm_RWW0021A.kicad_mod
source:
  part: TPS548B28
  revision: SNVSBC5A
  page: 46
  datasheet: https://www.ti.com/lit/ds/symlink/tps548b28.pdf
checked_against:
- TPS548B28
opened_in_kicad: false
draft: true
---

## How the footprint was made

The numbers are from TI's RWW0021A drawings in the TPS548B28 datasheet (SNVSBC5A): the package outline on PDF page 45, the example board layout on page 46 and the stencil on page 47. The board layout is vector art. The blue pad outlines were isolated by colour on a 600 dpi render, scaled with the printed 0.4 mm pitch, and every printed dimension was checked against them: 18× 0.7, 14× 0.2, 4× 0.3, the 0.3 mm long pads and their 1.9 mm length, the 0.35 mm spine of the comb, 2.7 mm between the pad columns, 3.4 mm between pins 1 and 9 and 2.4 mm between pins 2 and 8. The trace agrees with all of them to within the 0.013 mm stroke width of the drawing, and the generated footprint was checked against the trace by an independent parse. The pads have the drawing's R0.05 corners.

The PGND pins 11 to 18 are one comb-shaped piece of copper: a 0.35 mm spine with fingers out to the pad edge at each pin, and pin 11 a 0.3 mm block at the bottom. The footprint draws it as pad 11, with pads 12 to 18 numbered inside it. Those inner pads have copper and mask but no paste of their own, so the paste comes from the comb once.

The drawing is titled "solder mask defined". Its notes show both a non-solder-mask-defined pad (preferred) and a solder-mask-defined one with 0.05 mm of clearance or overlap all round. The footprint uses KiCad's default mask opening.

Everything else is ours, not the datasheet's: the 0.25 mm courtyard, the silkscreen marks and pin 1 dot, and the body outline on the fab layer at the midpoint of the printed ranges, centred on the land pattern (the drawing centres the package on the same lines).

## Orientation

Seen from above, pin 1 (BOOT on the TPS548B28) is on the left side at the top. Pins 1 to 9 run down the left side, pin 10 (VIN) comes up from the bottom edge, pins 11 to 18 (PGND) run up the right side, pin 19 (VCC) is at the top right, and pins 21 and 20 (VIN and SW) come down from the top edge, 21 to the left of 20. The outline's lower view is the package seen from below, so pin 1 is at the bottom left there.

## Things to watch

- **Not the same as the other 3 × 4 mm 21-pin footprints.** The MPS [MPQ8633B](site:parts/monolithic-power-systems/mpq8633b/) (QFN3×4-21) and the Silergy [SY26171 (SQ29071)](site:parts/silergy/sy26171-sq29071/) (QFN3×4-21 (SY26180)) have the same pin positions, but their land patterns are 3.60 × 4.60 mm and 3.70 × 4.70 mm, and the Silergy ground pad is a solid rectangle. This one is 3.4 × 4.4 mm (our comparison of the three drawings).
- **Not the same as the VQFN-HR-21 (RYQ).** That is TI's 3 × 5 mm drawing for the TPS552872, with five long pads in the middle.
- **Check the paste on the large pads.** The comb and the long pads are open in the paste layer at full size, which is KiCad's default. TI's stencil example on page 47 (0.1 mm thick, 89% printed coverage) splits them into smaller openings; follow it if your assembler does.
- **The two VIN pads are not connected inside the footprint.** Pins 10 and 21 are on opposite edges, so the board has to join them with copper or vias. The layout section of the datasheet puts a 1 µF 0402 capacitor at each and two more on the bottom layer for currents above 13 A.
- **Only the TPS548B28 has been compared.** The datasheet calls the 15 A TPS548A28 pin compatible; its drawing has not been checked here.
- **Not yet opened in KiCad.** The file was generated by script and checked against the drawing by an independent parse, but nobody has loaded it in KiCad or printed it at scale.
