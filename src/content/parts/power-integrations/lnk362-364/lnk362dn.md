---
manufacturer: Power Integrations
family: LNK362-364
part: LNK362DN
category: ac-dc-controller
summary: '700 V off-line flyback switcher, SO-8C: 140 mA current limit, 48 Ω RDS(ON), 132 kHz ON/OFF control, no bias winding. 230 VAC: 2.8 W adapter, 2.8 W open frame.'
abstract: 'A LinkSwitch-XT off-line switcher: a 700 V power MOSFET, a 132 kHz oscillator with frequency jitter, ON/OFF control, a start-up and operating supply taken from the DRAIN pin (no bias winding), cycle-by-cycle current limit, thermal shutdown and auto-restart in one 7-lead SO-8C. A feedback current into the FB pin above 49 µA skips a cycle, so no loop compensation is needed, and light-load consumption is low (under 300 mW at 265 VAC without a bias winding, under 50 mW with one). The LNK362 has a 140 mA typical current limit and 48 Ω typical on-resistance, and the datasheet rates it for 2.8 W as an enclosed adapter and 2.8 W open frame at 230 VAC (85–265 VAC: 2.6 W and 2.6 W). It is the one device of the family that allows a clampless design, for output power up to 2.5 W with a VOR of 90 V or less. The family datasheet is for the LNK362, LNK363 and LNK364 in DIP-8B (P), SMD-8B (G) and SO-8C (D); this page is for the SO-8C part, orderable as LNK362DN-TL (tape and reel, RoHS and halogen free).'
status: unknown
packages:
- SO-8C
specs:
  fsw_khz: '132'
  topology: Off-line flyback switcher, 700 V MOSFET, ON/OFF control, self-biased from the DRAIN pin
  extra:
  - label: Output power, 230 VAC ±15%
    value: 2.8 W adapter, 2.8 W open frame (Table 1)
  - label: Output power, 85–265 VAC
    value: 2.6 W adapter, 2.6 W open frame (Table 1)
  - label: Current limit
    value: 130 / 140 / 150 mA (min / typ / max, di/dt = 30 mA/µs, 25 °C)
  - label: On-resistance
    value: 48 Ω typical, 55 Ω maximum at 25 °C; 76 / 88 Ω at 100 °C (ID = 14 mA)
  - label: Oscillator
    value: 132 kHz average (124–140 kHz), 9 kHz peak-to-peak jitter
  - label: No-load consumption
    value: Under 300 mW at 265 VAC without a bias winding; under 50 mW with one
features:
- 700 V power MOSFET, ON/OFF control, no loop compensation
- 'Self-biased from the DRAIN pin: no bias winding needed'
- 132 kHz oscillator with 9 kHz peak-to-peak frequency jitter to cut EMI
- Fully integrated auto-restart for short-circuit and open-loop faults (95% less delivered power)
- Accurate hysteretic thermal shutdown (142 °C, 75 °C hysteresis), automatic recovery
- Meets high-voltage creepage between DRAIN and all other pins, on the PCB and at the package
- Clampless flyback designs with the LNK362
spec_groups:
- title: Control functions
  items:
  - label: Oscillator frequency
    value: 124 / 132 / 140 kHz (min / typ / max, 25 °C); 9 kHz peak-to-peak jitter, 1.5 kHz modulation
  - label: Maximum duty cycle
    value: 60% minimum
  - label: FEEDBACK turn-off threshold current
    value: 30 / 49 / 68 µA (min / typ / max, 25 °C)
  - label: FEEDBACK voltage at the threshold
    value: 1.55 / 1.65 / 1.75 V (0–125 °C)
  - label: DRAIN supply current
    value: 'Not switching: 200 µA typical, 250 maximum; switching: 250 µA typical, 300 maximum'
  - label: BYPASS charge current
    value: −5.5 / −3.5 / −1.8 mA at VBP = 0 V; −3.8 / −2.3 / −1.0 mA at VBP = 4 V (25 °C)
  - label: BYPASS voltage / hysteresis
    value: 5.55 / 5.8 / 6.10 V; 0.8 / 1.0 / 1.2 V; 4.8 V undervoltage turn-off; 6.3 V shunt clamp
  - label: BYPASS pin supply current for an optocoupler
    value: 68 µA (Note D; only for an optocoupler between BYPASS and FEEDBACK)
- title: Circuit protection
  items:
  - label: Current limit
    value: 130 / 140 / 150 mA (di/dt = 30 mA/µs)
  - label: Power coefficient I²f
    value: 2199 (min) and 2587 (typ) A²Hz
  - label: Leading-edge blanking
    value: 300 ns minimum, 375 ns typical
  - label: Current-limit delay
    value: 125 ns typical (guaranteed by design)
  - label: Thermal shutdown
    value: 135 / 142 / 150 °C; hysteresis 75 °C (from characterization)
  - label: Auto-restart
    value: 40 ms on-time, switching disabled for about 800 ms; duty cycle 5% typical
- title: Output
  items:
  - label: On-state resistance
    value: 48 Ω typical, 55 Ω maximum at 25 °C; 76 Ω typical, 88 Ω maximum at 100 °C (ID = 14 mA)
  - label: OFF-state leakage
    value: 50 µA maximum (VBP = 6.2 V, VDS = 560 V, 125 °C)
  - label: Breakdown voltage
    value: 700 V minimum (25 °C)
  - label: DRAIN supply voltage
    value: 50 V minimum
  - label: Output enable delay / disable setup time
    value: 10 µs maximum / 0.5 µs typical
- title: Ratings, thermal and package
  items:
  - label: Absolute maximum, DRAIN
    value: −0.3 to 700 V
  - label: Absolute maximum, peak DRAIN current
    value: 200 mA (375 mA while VDS is under 400 V)
  - label: Absolute maximum, FEEDBACK / BYPASS
    value: −0.3 to 9 V each; FEEDBACK current 100 mA
  - label: Temperature
    value: Operating junction −40 to 150 °C (specified −40 to 125 °C); storage −65 to 150 °C; lead 260 °C
  - label: Thermal resistance, D package
    value: θJA 100 °C/W (0.36 in² of copper) or 80 °C/W (1 in²); θJC 30 °C/W, measured at pin 8
  - label: Package
    value: 'SO-8C (D07C, JEDEC MS-012): 4.90 × 3.90 mm body, 1.35–1.75 mm high, 1.27 mm pitch, 7 leads'
  - label: Ordering
    value: 'LNK362DN-TL: D = SO-8C, N = RoHS compliant and halogen free, TL = tape and reel (2500 pieces minimum for the D package)'
design_tables:
- title: Primary inductance for an output power (calculated)
  note: Our estimate from the standard discontinuous-mode flyback relation LP = 2 × PO ÷ (η × I²f), with the datasheet's assumed efficiency of 70% and its I²f power coefficient. This relation is not printed in the datasheet. Typical I²f gives the first inductance; the minimum I²f gives the second, larger one. The datasheet does not print the inductance of T1 in its example.
  columns:
  - Output power
  - Input power at 70%
  - LP (typical I²f)
  - LP (minimum I²f)
  rows:
  - - 0.5 W
    - 0.71 W
    - 0.55 mH
    - 0.65 mH
  - - 1 W
    - 1.43 W
    - 1.10 mH
    - 1.30 mH
  - - 2 W
    - 2.86 W
    - 2.21 mH
    - 2.60 mH
  - - 2.5 W
    - 3.57 W
    - 2.76 mH
    - 3.25 mH
- title: Auto-restart cycle (calculated)
  note: 'From the datasheet: switching is disabled for about 800 ms after the on-time. The duty is on-time ÷ period.'
  columns:
  - Device
  - On-time
  - Off-time
  - Period
  - Duty
  - Delivered power
  rows:
  - - LNK362 (tAR 40 ms)
    - 40 ms
    - 800 ms
    - 840 ms
    - 4.8%
    - About 95% less
  - - LNK364 (tAR 45 ms)
    - 45 ms
    - 800 ms
    - 845 ms
    - 5.3%
    - About 95% less
- title: Drain voltage budget by input voltage (calculated)
  note: 'Our arithmetic: peak DC bus = VAC × √2 (no allowance for ripple or the 230 VAC ±15% tolerance), plus a reflected voltage VOR of 90 V, which is the clampless limit. The datasheet asks for a peak drain voltage of 650 V or less, 50 V below the 700 V BVDSS, so the last two columns are the room left for the leakage spike.'
  columns:
  - Input
  - Peak DC bus
  - Bus + 90 V
  - Room to 650 V
  - Room to 700 V
  rows:
  - - 85 VAC
    - 120 V
    - 210 V
    - 440 V
    - 490 V
  - - 115 VAC
    - 163 V
    - 253 V
    - 397 V
    - 447 V
  - - 230 VAC
    - 325 V
    - 415 V
    - 235 V
    - 285 V
  - - 265 VAC
    - 375 V
    - 465 V
    - 185 V
    - 235 V
- title: Dissipation allowed by ambient temperature (calculated)
  note: 'Our estimate: (125 °C − TA) ÷ θJA with the datasheet''s D-package junction-to-ambient resistances (100 °C/W on 0.36 in², 80 °C/W on 1 in² of 2 oz copper). 125 °C is the top of the specified junction range. The datasheet itself bases its power table on a SOURCE pin at or below 100 °C.'
  columns:
  - Ambient
  - On 0.36 in² (100 °C/W)
  - On 1 in² (80 °C/W)
  rows:
  - - 25 °C
    - 1.00 W
    - 1.25 W
  - - 50 °C
    - 0.75 W
    - 0.94 W
  - - 70 °C
    - 0.55 W
    - 0.69 W
  - - 85 °C
    - 0.40 W
    - 0.50 W
datasheet: https://www.power.com/design-support/data-sheets/linkswitch-xt-data-sheet
datasheet_revision: 'Rev. I (12/21), 18 pages, as supplied; the live copy on power.com was not checked. Revision history: B 11/05 to I 12/21'
kicad_symbol: LNK362DN.kicad_sym
verified: false
draft: true
tags:
- linkswitch-xt
- lnk362dn
- off-line
- flyback
- ac-dc
- power-integrations
- integrated-mosfet
- so-8c
- ecosmart
- clampless
---

## How it works

The LNK362DN puts a 700 V power MOSFET and its controller in one package. Unlike a PWM controller it uses ON/OFF control: at the start of each 132 kHz clock cycle the controller looks at the FEEDBACK pin, and if the current into it is under about 49 µA it turns the MOSFET on for that cycle, otherwise it skips the cycle. At full load nearly every cycle is enabled, and at light load most are skipped, which lowers the effective frequency and gives high light-load efficiency. The FEEDBACK input is a source follower at 1.65 V, and the sampling at the start of the cycle means later changes in that cycle are ignored. There is no loop compensation to design.

**Self-biased.** A 5.8 V regulator charges the 0.1 µF capacitor on the BYPASS pin from the DRAIN voltage whenever the MOSFET is off, so no bias winding or start-up resistor is needed. If BYPASS falls below 4.8 V the MOSFET is disabled and the pin must recover to 5.8 V before switching restarts; a 6.3 V shunt clamps the pin when an external bias supply feeds it through a resistor (the current into BYPASS must stay under 1 mA). A bias winding cuts the no-load consumption from under 300 mW to under 50 mW.

**EMI.** The oscillator is jittered by about 9 kHz peak to peak (127.5 to 136.5 kHz in Figure 4) at a 1.5 kHz rate.

**Protection.** Current limit with leading-edge blanking ends each cycle early when the drain current reaches the limit. Thermal shutdown acts at 142 °C and re-enables 75 °C lower. If the FB pin is not pulled high for about 40 ms (output overload, short circuit or an open feedback loop), auto-restart disables switching for about 800 ms, then tries again, which cuts the delivered power by about 95%.

### Pins

From Figure 3 and the pin descriptions (page 2). The SO-8C has seven leads: pin 3 is absent, which keeps the DRAIN lead apart from the rest.

| Pin | Name | Function |
| --- | --- | --- |
| 1 | BP | BYPASS: 0.1 µF to SOURCE for the internal 5.8 V supply; an external bias current must stay under 1 mA |
| 2 | FB | FEEDBACK: switching is disabled when the current into this pin exceeds 49 µA |
| 3 | — | No lead |
| 4 | D | DRAIN: power MOSFET drain; start-up and operating current |
| 5, 6, 7, 8 | S | SOURCE: MOSFET source and the ground reference for BP and FB |

The DIP-8B and SMD-8B (P and G) packages have a different pinout: S on pins 1, 2, 7 and 8, BP on 3, FB on 4, D on 5 and pin 6 absent.

### Devices and packages

| Device | Package letter | Current limit (typ) | I²f (typ) | 230 VAC adapter / open frame | 85–265 VAC adapter / open frame |
| --- | --- | --- | --- | --- | --- |
| LNK362 | P, G, D | 140 mA | 2587 A²Hz | 2.8 W / 2.8 W | 2.6 W / 2.6 W |
| LNK363 | P, G, D | 210 mA | 5821 A²Hz | 5 W / 7.5 W | 3.7 W / 4.7 W |
| LNK364 | P, G, D | 250 mA | 8250 A²Hz | 5.5 W / 9 W | 4 W / 6 W |

The D suffix is the SO-8C, N the RoHS-compliant, halogen-free lead finish, and TL tape and reel (2500 pieces minimum for D). The site has the [LNK364DN](site:parts/power-integrations/lnk364dn/) page for the other SO-8C device it covers.

## Example application

The datasheet's one complete circuit (Figure 5) is a 2 W, 6.2 V, 322 mA universal-input adapter with the LNK362: a four-diode bridge, a pi filter, a clampless primary, an EE16 transformer with two unconnected shield windings, a 1N4934 output diode and a 330 µF capacitor, and feedback through a 5.1 V zener, a resistor and an optocoupler that connects FEEDBACK to BYPASS. Figure 1 shows the same two topologies in block form: a clampless flyback with the LNK362 and a flyback with a clamp for the LNK363 and LNK364.

### Reference circuit

![2 W universal-input adapter redrawn from Figure 5 of the LNK362-364 datasheet: J1 through RF1 and J2 to a bridge D1–D4, a pi filter C1, L1 with R1, C2 and L2 in the return, T1 with its primary to the DRAIN of U1, CY1 from the bus side of the primary to the secondary return, D5 and C4 to the 6.2 V output J3 and J4, and feedback through VR1, R2, R3 and the LED of U2 whose phototransistor joins FEEDBACK to BYPASS, with C3 on BYPASS. The figure draws the LNK362P (DIP-8B); the pin numbers differ on the SO-8C part. The transformer's pin 5 stub is not drawn and its two NC windings are drawn open.](schematic:lnk362dn-schematic.svg)

| Ref | Part | Description | Maker |
| --- | --- | --- | --- |
| U1 | LNK362P (the part on this page is the LNK362DN) | LinkSwitch-XT off-line switcher | Power Integrations |
| U2 | PC817A | Optocoupler | Not given |
| T1 | EE16 | Transformer; two windings NC | Not given |
| D1–D4 | 1N4005 | Bridge rectifier diodes | Not given |
| D5 | 1N4934 | Output rectifier | Not given |
| VR1 | BZX79-B5V1 | 5.1 V, 2% zener | Not given |
| RF1 | Not given | 8.2 Ω, 2.5 W, flameproof fusible wire-wound | |
| R1 / R2 / R3 | Not given | 3.9 k / 390 Ω / 1 k, 1/8 W | |
| C1, C2 | Not given | 3.3 µF, 400 V | |
| C3 | Not given | 100 nF, 50 V, on BYPASS | |
| C4 | Not given | 330 µF, 16 V, low ESR | |
| CY1 | Not given | 100 pF, 250 VAC (Y capacitor) | |
| L1, L2 | Not given | 1 mH | |

> **About the source.** The drawing is Figure 5 (PI-4162-110205), on page 4 of the LNK362-364 datasheet, Rev. I (12/21), read on a 200 dpi render of the page. Values and designators are the figure's; it gives no manufacturers except Power Integrations, so the table says "Not given". The figure draws the LNK362P (DIP-8B) and the datasheet has no SO-8C version of the circuit: on the SO-8C part BP is pin 1, FB pin 2, D pin 4 and S pins 5 to 8. The rest of the page was read from the text layer and from rendered pages of the control, protection and output tables, so it stays unverified; the lifecycle status was not checked.

### Worked example: the 2 W adapter (ours)

1. **Output power.** 6.2 V × 322 mA = 2.0 W, within the LNK362's clampless limit of 2.5 W. The datasheet's rules for 2 W or less are a two-layer primary winding with 25–50 pF of winding capacitance and no clamp; between 2 and 2.5 W a bias winding with a standard recovery diode acts as the clamp.
2. **Input power.** At the datasheet's 70% efficiency, about 2.86 W.
3. **Inductance.** The first calculated table gives about 2.2 mH with the typical I²f and 2.6 mH with the minimum at 2 W (our estimate; the datasheet does not print T1's inductance).
4. **Drain voltage.** At 265 VAC the DC bus peaks near 375 V; with a 90 V reflected voltage that leaves 185 V under the 650 V design limit for the leakage spike (third calculated table). That is why the clampless design depends on the low, tight-tolerance current limit and the 25–50 pF winding capacitance.
5. **Feedback.** Output voltage is set by VR1 (5.1 V) plus the drop across R2 and the LED of U2; R3 gives the zener about 1 mA, and the LED current feeds the FEEDBACK pin until the 49 µA threshold disables cycles.
6. **Touch current.** CY1 is only 100 pF so the line-frequency current is under 10 µA, as the datasheet requires for adapters.

## Layout

The datasheet's layout rules for the D package (Figure 7) are the same as for the P package (Figure 6): a single-point ground from the input filter capacitor to the copper under the SOURCE pins; the 0.1 µF BYPASS capacitor right at the BP and S pins; the Y capacitor from the positive terminal of the input filter capacitor straight to the secondary return; a small primary loop; the clamp close to the transformer and the DRAIN pin; the optocoupler close to the device but away from the drain and clamp traces; and as much copper as possible on the SOURCE pins, which are the heat sink, and on the output diode cathode. The SO-8C footprint has its own package page, SO-8C, from the datasheet's reference solder pads (2.00 × 0.60 mm pads, 4.90 mm between the row centre lines); it has seven pads, and pin 1 is the top-left pad in KiCad's orientation (the datasheet draws it at the bottom left).

## What the datasheet shows

Section "Typical Performance Characteristics" (Figures 11 to 17) has normalised curves for breakdown voltage, frequency and current limit against temperature, current limit against di/dt, the BYPASS start-up waveform, the output characteristic and COSS against drain voltage, with Figures 16 and 17 scaled for the three devices (LNK362 0.5, LNK363 0.8, LNK364 1.0). No values were read from the plots for this page.

## Things to watch

- **Pin 3 is missing on the SO-8C,** and the pin numbers differ from the P and G packages; Figures 5 and 6 draw the DIP.
- **Clampless is for the LNK362 only,** up to 2.5 W and VOR of 90 V or less. Above that, or with the LNK363 and LNK364, an RCD or Zener clamp is needed.
- **Keep the peak drain voltage at or below 650 V** at the highest line and overload, to leave 50 V under the 700 V BVDSS.
- **Audible noise.** Cycle skipping can excite the transformer: keep the peak flux density under 1500 gauss (150 mT), dip-varnish the transformer and do not vacuum-impregnate it.
- **Copper is the heat sink.** Solder the SOURCE pins to a large copper area; the datasheet recommends a SOURCE pin temperature of 105 °C or less at low line and full power.
- **Bias current.** Feeding BYPASS from a bias winding through a resistor must keep the current into the pin under 1 mA.
- **Output power in Table 1 assumes a clamp,** a 90 V minimum DC bus at 85 VAC (240 V at 230 VAC) and 70% efficiency.
- **The KiCad files are ours and not yet opened in KiCad.** The symbol and the SO-8C footprint were generated by script and checked against Figure 3 and the SO-8C drawing by an independent parse. The pin types and the symbol layout are our choices.

## Datasheet notes

- **Package letters.** Table 1's footnote lists "P: DIP-8B, G: SMD-8B, D: SO-8C", while the ordering section names G "Plastic Surface Mount DIP" and D "Plastic SO-8"; the letter G also appears as a lead-finish code ("RoHS Compliant and Halogen Free, Not Recommended for New Designs").
- **Auto-restart time.** The text says switching is disabled "for 800 ms" after "approximately 40 ms"; the table gives the on-time as 40 ms for the LNK362 and 45 ms for the LNK363 and LNK364.
- **Clampless power.** Table 1 rates the LNK362 at 2.8 W (230 VAC) and 2.6 W (85–265 VAC), and its Note 6 assumes a primary clamp, while the clampless guidance limits the LNK362 to 2.5 W.
- **Thermal limits.** Table 1's Note 7 keeps the SOURCE pin at or below 100 °C; the design checklist recommends 105 °C or less at low line and maximum power.
- **Shield windings.** The text describes "PI's E-Shield windings" in T1; Figure 5 draws two windings labelled NC and a mid-point on the primary numbered 5.
- **Figure 6.** The recommended board layout is drawn for the P package; the D package has Figure 7.
- **Maximum duty cycle** is given only as a minimum (60%), and the BYPASS supply current (68 µA) with only Note D.
- **Package diagram.** Pin 1 is at the bottom left of the SO-8C top view and the figure's solder-pad dimensions are labelled "Reference".
