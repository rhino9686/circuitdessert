---
name: ESP32-S3-WROOM-1
aliases:
- ESP32-S3-WROOM-1 module
summary: "Espressif's 18 × 25.5 mm ESP32-S3 module with a PCB antenna: 40 castellated edge pads at 1.27 mm pitch plus a ground pad (pin 41), with a 6 mm antenna area at one end."
pins: 41
pitch_mm: 1.27
dimensions:
- label: Pads
  value: "41: pins 1 to 14 down the left side, 15 to 26 along the bottom, 27 to 40 up the right side (antenna end at the top), and pin 41, the ground pad underneath"
- label: Pitch
  value: "1.27 mm"
- label: Body
  value: "18 ± 0.2 mm × 25.5 ± 0.2 mm"
- label: Height
  value: "3.1 ± 0.15 mm; module board 0.8 mm"
- label: Antenna area
  value: "The top 6 mm of the module, beyond the shield (15.8 × 17.6 mm)"
- label: Contacts on the module
  value: "40 half-holes, 0.55 mm across, with contacts 0.85 mm wide and 0.9 mm long; a 3 × 3 grid of 0.9 mm ground squares underneath"
- label: Recommended pads
  value: "40 edge pads 1.5 × 0.9 mm, reaching 0.5 mm outside the body on the left, right and bottom; pin 41 a 3 × 3 grid of 0.9 mm squares at 1.4 mm pitch (3.7 mm across), its centre 7.5 mm from the body's left edge and 10.29 mm above its bottom edge"
- label: Land pattern extent
  value: "19.0 mm × 26.0 mm, counting the antenna end of the body"
footprint: ESP32-S3-WROOM-1.kicad_mod
source:
  part: ESP32-S3-WROOM-1
  revision: "v1.8"
  page: 45
  datasheet: https://documentation.espressif.com/esp32-s3-wroom-1_wroom-1u_datasheet_en.pdf
checked_against: [ESP32-S3-WROOM-1-N8, ESP32-S3-WROOM-1-N16, ESP32-S3-WROOM-1-N16R8]
opened_in_kicad: false
draft: true
---

## How the footprint was made

The pads come from Figure 11-1, "ESP32-S3-WROOM-1 Recommended PCB Land Pattern" (PDF page 45), in the ESP32-S3-WROOM-1 and WROOM-1U datasheet v1.8 (2 March 2026). The body outline comes from Figure 10-1, "ESP32-S3-WROOM-1 Physical Dimensions" (page 42).

Figure 11-1 is a vector drawing. We read each pad's corners from the PDF's own paths, not from a raster, and checked them against every number the figure prints:

- the 18 mm width and 25.5 mm length of the body;
- 40 pads 1.5 mm long and 0.9 mm wide, at a 1.27 mm pitch;
- 0.5 mm from the body's edge to the outer end of each pad, on the left, right and bottom;
- 17.5 mm between the centre lines of the two side columns;
- 16.51 mm between the centres of the first and last side pads, and 1.5 mm from the centre of the last one to the bottom edge of the body;
- 2.015 mm from each side of the body to the centre of the first and last bottom pad;
- 7.49 mm from the top of the body to the centre of pin 1, and 6 mm for the antenna area;
- for pin 41, a 3 × 3 grid of 0.9 mm squares with 0.5 mm gaps, 3.7 mm across. Its centre is 7.5 mm from the body's left edge and 10.29 mm above its bottom edge.

Every pad in the footprint is within 0.01 mm of the drawing's geometry. The footprint was also checked the other way, pad by pad, against the figure.

Pin 41 is nine separate square pads, all numbered 41, as the figure draws it. KiCad treats pads with the same number as one pin, so the symbol's single EPAD pin connects to all nine.

The figure also draws twelve small circles, labelled "Via for thermal pad", in the gaps between the nine squares: 0.25 mm across as drawn, with no size or drill given. **They are not in the footprint.** Add ground vias there yourself, sized for your board house.

The antenna area is drawn on the Dwgs.User layer as a rectangle with a note. It is not a KiCad keep-out zone, so the design rule check will not stop copper there.

Everything else is ours, not the datasheet's:

- the footprint origin at the centre of the module body;
- the 0.5 mm courtyard, which also covers the antenna end;
- a 0.1 mm corner radius on the pads (the drawing shows square corners);
- the silkscreen dot to the left of pin 1;
- the body outline on the fab layer, with a chamfer at the top-left corner of the body.

The datasheet gives no solder-mask or paste information, so mask and paste are KiCad's defaults. Espressif's design guidelines advise paste on the nine squares of pin 41 and vias in the gaps between them, which is what the footprint's separate squares allow.

## Orientation

The footprint is drawn as seen from above, with the antenna end at the top. Pins number counter-clockwise: 1 to 14 down the left side, 15 to 26 along the bottom from left to right, and 27 to 40 up the right side. This matches both Figure 11-1 and the pin layout in Figure 3-1, "Pin Layout (Top View)". Pin 1 is the top pad of the left column, just below the antenna area.

## The WROOM-1U is a different footprint

The [ESP32-S3-WROOM-1U](site:parts/espressif/esp32-s3-wroom-1u-n8r8/) has the same copper, and the two land-pattern figures match pad for pad. The WROOM-1U body is 19.2 mm long instead of 25.5 mm, though, and pin 1 is 1.19 mm from its top edge instead of 7.49 mm. It has its own package page, ESP32-S3-WROOM-1U. A board laid out with this footprint takes a WROOM-1U too, with the courtyard and fab outline 6.3 mm longer than the module.

## Things to watch

- **The antenna area needs clear space.** The datasheet's land pattern marks the top 6 mm as the antenna area. Espressif's ESP32-S3 hardware design guidelines want the antenna past the board edge, or a keep-out region on every layer, and this footprint enforces neither. See the part pages' Layout sections.
- **Pin 41 is optional, but helps.** The datasheet says soldering the ground pad is not required, but it helps the module shed heat. Too much paste on it can lift the module and weaken the edge joints.
- **No thermal vias.** Add them in the gaps between the nine squares, as above.
- **One reflow only.** The datasheet allows the module a single reflow, with SAC305 at a peak of 235 to 250 °C.
- **Not yet opened in KiCad.** The file was generated by script and checked against the datasheet's drawing, but nobody has loaded it in KiCad or printed it at scale.
