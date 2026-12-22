---
name: SSOP14E
aliases:
- SSOP-14E
- SSOP14-EP
summary: "Silergy fourteen-lead SSOP, 0.65 mm pitch, 4.80–5.00 × 3.80–4.00 mm body with an exposed pad, 1.68 mm maximum height. Outline from the SY2A29303 datasheet. No footprint yet."
pins: 14
pitch_mm: 0.65
dimensions:
- label: Pins
  value: "14 gull-wing leads, seven on each long side, plus an exposed pad on the bottom"
- label: Pitch
  value: "0.65 mm"
- label: Body length (along the leads)
  value: "4.80–5.00 mm"
- label: Body width
  value: "3.80–4.00 mm"
- label: Lead tip to lead tip
  value: "5.80–6.20 mm"
- label: Lead width
  value: "0.20–0.30 mm"
- label: Lead foot length
  value: "0.40–0.90 mm"
- label: Height
  value: "1.68 mm maximum; stand-off 0–0.10 mm"
- label: Exposed pad
  value: "2.80–3.20 mm along the leads × 2.45–2.85 mm (dashed in the top view)"
- label: Tape and reel
  value: "2500 on a 13-inch reel, 12 mm tape, 8 mm pocket pitch"
source:
  part: SY2A29303
  revision: "Rev. 0.9A"
  page: 8
  datasheet: https://www.silergy.com/download/downloadFile?id=5347&type=product&ftype=note
checked_against: [SY2A29303 (SA22301)]
opened_in_kicad: false
draft: true
---

## No footprint yet

The dimensions above are the "SSOP14E Package Outline Drawing" on PDF page 8 of the SY2A29303 datasheet (Rev. 0.9A). The datasheet gives no recommended land pattern, so this page offers no footprint, and the SY2A29303 symbol has an empty Footprint field.

## Orientation

In the top view pin 1 is at the lower left, marked by the dot, with pins 1 to 7 along the bottom edge and 8 to 14 back along the top. The exposed pad is drawn dashed under the body.

## Things to watch

- **The exposed pad goes to the ground plane.** The SY2A29303 pin table asks for it to be connected for thermal performance; its θJA of 30 °C/W is on an 8.5 × 8.5 cm board with thermal vias to the bottom ground plane.
- **Not the same drawing as Infineon's PG-SSOP-14.** The [TLE8386-2EL](site:parts/infineon/tle8386-2el/) comes in a PG-SSOP-14 with a 4.9 × 3.9 mm body, a 3.0 × 2.65 mm die pad and 1.7 mm maximum height. The two overlap within their tolerances, but no land pattern has been compared, so they have separate pages (our comparison).
- **The drawing is a picture.** The numbers are as printed; nothing was measured from it.
