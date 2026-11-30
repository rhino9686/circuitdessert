---
manufacturer: Power Integrations
family: LNK562-564
part: LNK562DN
category: ac-dc-controller
summary: '700 V off-line flyback switcher, SO-8C: 136 mA current limit, 48 Ω RDS(ON), 66 kHz ON/OFF control, self-biased. 230 VAC and 85–265 VAC: 1.9 W adapter, 1.9 W open frame.'
abstract: 'A LinkSwitch-LP off-line switcher for replacing 50/60 Hz linear-transformer supplies up to 3 W: a 700 V power MOSFET, a 66 kHz oscillator with frequency jitter, ON/OFF control, a start-up and operating supply taken from the DRAIN pin, cycle-by-cycle current limit, hysteretic thermal shutdown and auto-restart in one 7-lead SO-8C. A feedback current into the FB pin above about 70 µA skips a cycle, so no loop compensation is needed, and the datasheet gives under 150 mW at 265 VAC with no load. The LNK562 has a 136 mA typical current limit and 48 Ω typical on-resistance, and the datasheet rates it for 1.9 W at 230 VAC and at 85–265 VAC, enclosed adapter or open frame. Clampless designs are allowed up to 2.5 W with a reflected voltage of 90 V or less, so the LNK562 can run without a clamp. The family datasheet covers the LNK562, LNK563 and LNK564 in DIP-8B (P), SMD-8B (G) and SO-8C (D); this page is for the SO-8C part, orderable as LNK562DN-TL (tape and reel, RoHS and halogen free).'
status: unknown
packages:
- SO-8C
specs:
  fsw_khz: '66'
  topology: Off-line flyback switcher, 700 V MOSFET, ON/OFF control, self-biased from the DRAIN pin
  extra:
  - label: Output power, 230 VAC ±15%
    value: 1.9 W adapter, 1.9 W open frame (Table 1)
  - label: Output power, 85–265 VAC
    value: 1.9 W adapter, 1.9 W open frame (Table 1)
  - label: Current limit
    value: 124 / 136 / 148 mA (min / typ / max, di/dt = 40 mA/µs, 25 °C)
  - label: On-resistance
    value: 48 Ω typical, 55 Ω maximum at 25 °C; 76 / 88 Ω at 100 °C (ID = 13 mA)
  - label: Oscillator
    value: 66 kHz average (61–71 kHz), 5% peak-to-peak jitter at 1 kHz
  - label: No-load consumption
    value: Under 150 mW at 265 VAC (front page); about 140 mW in the Figure 5 circuit
features:
- 700 V power MOSFET, ON/OFF control, no loop compensation
- Self-biased from the DRAIN pin; an optional bias-winding resistor on BYPASS cuts no-load consumption
- 66 kHz oscillator with 5% frequency jitter to cut EMI
- Auto-restart cuts delivered power by more than 85% in a short circuit or open loop
- Hysteretic thermal shutdown (142 °C, 75 °C hysteresis), automatic recovery
- Clampless flyback designs up to 2.5 W with a two-layer primary (2 W or less)
- Meets high-voltage creepage between DRAIN and all other pins, on the PCB and at the package
- Peak DRAIN current 200 mA (375 mA with VDS under 400 V)
spec_groups:
- title: Control functions
  items:
  - label: Oscillator frequency
    value: 61 / 66 / 71 kHz (min / typ / max, average, 25 °C, VFB = 1.69 V); 5% peak-to-peak jitter, 1 kHz modulation
  - label: Frequency at auto-restart
    value: 48% of fOSC at VFB = VFB(AR) (typical)
  - label: Maximum duty cycle
    value: 66% minimum, 70% typical (S2 open)
  - label: FEEDBACK turn-off threshold current
    value: 56 / 70 / 84 µA (min / typ / max, 25 °C)
  - label: FEEDBACK voltage at the threshold
    value: 1.60 / 1.69 / 1.78 V (0–125 °C)
  - label: DRAIN supply current
    value: 'Not switching (VFB ≥ 2 V): 160 µA typical, 220 maximum; switching (FEEDBACK open): 220 µA typical, 260 maximum'
  - label: BYPASS charge current
    value: −5.5 / −3.3 / −1.8 mA at VBP = 0 V; −3.8 / −2.3 / −1.0 mA at VBP = 4 V (25 °C)
  - label: BYPASS voltage / hysteresis
    value: 5.55 / 5.8 / 6.10 V; 0.8 / 0.95 / 1.2 V; 4.85 V undervoltage turn-off; 6.3 V shunt clamp
  - label: BYPASS pin supply current for an optocoupler
    value: 84 µA, printed in the Min column (Note E; only for an optocoupler between BYPASS and FEEDBACK)
- title: Circuit protection
  items:
  - label: Current limit
    value: 124 / 136 / 148 mA (di/dt = 40 mA/µs, 25 °C)
  - label: Power coefficient I²f
    value: 'LNK562: 1099 / 1221 / 1380 A²Hz (min / typ / max); LNK563: 1381 / 1535 / 1735; LNK564: 1665 / 1850 / 2091'
  - label: Leading-edge blanking
    value: 220 ns minimum, 265 ns typical (guaranteed by design)
  - label: Thermal shutdown
    value: 135 / 142 / 150 °C; hysteresis 75 °C (from characterization)
  - label: Auto-restart
    value: FEEDBACK threshold 0.8 V; 100 ms on-time; duty cycle 12% typical
- title: Output
  items:
  - label: On-state resistance
    value: 48 Ω typical, 55 Ω maximum at 25 °C; 76 Ω typical, 88 Ω maximum at 100 °C (ID = 13 mA)
  - label: OFF-state leakage
    value: 50 µA maximum (VBP = 6.2 V, VFB ≥ 2 V, VDS = 560 V, 25 °C)
  - label: Breakdown voltage
    value: 700 V minimum (25 °C)
  - label: DRAIN supply voltage
    value: 50 V minimum
  - label: Output enable delay / disable setup time
    value: 17 µs maximum / 0.5 µs typical
- title: Ratings, thermal and package
  items:
  - label: Absolute maximum, DRAIN
    value: 700 V (all voltages referenced to SOURCE, 25 °C)
  - label: Absolute maximum, peak DRAIN current
    value: 200 mA (375 mA while VDS is under 400 V); peak negative pulsed DRAIN current 100 mA for no more than 2 µs
  - label: Absolute maximum, FEEDBACK / BYPASS
    value: −0.3 to 9 V each; FEEDBACK current 100 mA
  - label: Temperature
    value: Operating junction −40 to 150 °C (normally limited by internal circuitry; specified −40 to 125 °C); storage −65 to 150 °C; lead 260 °C (1/16 in from the case, 5 s)
  - label: Thermal resistance, D package
    value: θJA 100 °C/W (0.36 in² of 2 oz copper) or 80 °C/W (1 in²); θJC 30 °C/W, measured at pin 8
  - label: Package
    value: 'SO-8C (D07C, JEDEC MS-012): 4.90 × 3.90 mm body, 1.35–1.75 mm high, 1.27 mm pitch, 7 leads'
  - label: Ordering
    value: 'LNK562DN-TL: D = SO-8C, N = RoHS compliant and halogen free, TL = tape and reel (2.5 k pieces for the D package)'
design_tables:
- title: Primary inductance for an output power (calculated)
  note: Our estimate from the standard discontinuous-mode flyback relation LP = 2 × PO ÷ (η × I²f), with the datasheet's assumed efficiency of 70% and the LNK562's I²f power coefficient (1221 A²Hz typical, 1099 minimum). This relation is not printed in the datasheet. Typical I²f gives the first inductance; the minimum I²f gives the second, larger one. The rows are 1.3 W and 1.9 W because Table 2 gives those as the LNK562's power on the EE16 and EE19 cores. The datasheet does not print the inductance of T1 in its example.
  columns:
  - Output power
  - Input power at 70%
  - LP (typical I²f)
  - LP (minimum I²f)
  rows:
  - - 0.5 W
    - 0.71 W
    - 1.17 mH
    - 1.30 mH
  - - 1 W
    - 1.43 W
    - 2.34 mH
    - 2.60 mH
  - - 1.3 W
    - 1.86 W
    - 3.04 mH
    - 3.38 mH
  - - 1.9 W
    - 2.71 W
    - 4.45 mH
    - 4.94 mH
- title: Auto-restart cycle (calculated)
  note: 'The datasheet says the on-time is 100 ms (table), that the supply turns off for 800 ms and back on for 100 ms (Applications Example) and that the duty cycle is typically 12% (table and text). The two rows show that the 800 ms and the 12% do not agree: 100 ÷ (100 + 800) is 11.1%, and a duty of 12% implies an off-time of about 733 ms.'
  columns:
  - Source
  - On-time
  - Off-time
  - Period
  - Duty
  - Delivered power
  rows:
  - - 'From the text: 100 ms on, 800 ms off'
    - 100 ms
    - 800 ms
    - 900 ms
    - 11.1%
    - About 89% less
  - - 'From the table: duty 12% (typical)'
    - 100 ms
    - 733 ms
    - 833 ms
    - 12.0%
    - About 88% less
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
- title: Feedback divider of the Figure 5 circuit (calculated)
  note: Our arithmetic with the equations of Note A on page 11 and the divider values R1 and R2 of Figure 5. It covers only the spread of the FEEDBACK pin's own threshold voltage and current. The datasheet does not print T1's turns, so the output voltage that goes with this bias voltage is not calculated.
  columns:
  - Quantity
  - Value
  - Method
  rows:
  - - Divider ratio (R1 + R2) ÷ R2
    - '13.467'
    - R1 = 37.4 kΩ from the bias winding to FB (RU in Note A), R2 = 3 kΩ from FB to SOURCE (RL)
  - - Bias voltage at the FB turn-off point
    - 25.4 V
    - VFB(TYP) × 13.467 + IFB(TYP) × R1 = 22.76 V + 2.62 V
  - - Contribution of the VFB spread, x
    - +4.8%
    - Note A with VFB(MAX) = 1.78 V
  - - Contribution of the IFB spread, y
    - +2.1%
    - Note A with IFB(MAX) = 84 µA
  - - Composite
    - ±5.2%
    - Square root of x² + y², as Note A gives it; the transformer, diode and load spread are not included
datasheet: https://www.power.com/design-support/data-sheets/linkswitch-lp-data-sheet
datasheet_revision: 'Rev. L (12/21), 20 pages, as supplied (linkswitch-lp_family_datasheet.pdf); the live copy on power.com was not checked. Revision history: E 10/05 to L 12/21'
kicad_symbol: LNK562DN.kicad_sym
verified: false
draft: true
tags:
- linkswitch-lp
- lnk562dn
- off-line
- flyback
- ac-dc
- power-integrations
- integrated-mosfet
- so-8c
- ecosmart
- clampless
- linear-replacement
---

## How it works

The LNK562DN puts a 700 V power MOSFET and its controller in one package. It regulates with ON/OFF control instead of PWM: at the start of each switching cycle (66 kHz on average for the LNK562) the controller looks at the FEEDBACK pin, and if the current into it is below about 70 µA (56–84 µA) the MOSFET is turned on for that cycle, otherwise the cycle is skipped. The FEEDBACK input is a low-impedance source follower set at 1.69 V, and because it is sampled only at the start of a cycle, later changes within that cycle are ignored. There is no loop compensation to design.

**Constant-current region.** When the FB voltage falls below 1.69 V the oscillator frequency is reduced linearly, to 48% of its normal value at the 0.8 V auto-restart threshold. This limits the output current at output voltages below the rated regulation voltage VR (the output characteristic envelope of Figure 1b).

**Self-biased.** A 5.8 V regulator charges the 0.1 µF capacitor on the BYPASS pin from the DRAIN voltage whenever the MOSFET is off, so no start-up resistor is needed, and the device runs from the energy in that capacitor while the MOSFET is on. If BYPASS falls below 4.85 V the MOSFET is disabled, and the pin must recover to 5.8 V before switching restarts. A 6.3 V shunt clamps the pin when current is fed into it from outside, which lets a resistor from a bias winding power the device and lower the no-load consumption.

**EMI.** The oscillator is jittered by about 5% of the switching frequency at a 1 kHz modulation rate. Figure 4 marks two periods of the DRAIN waveform as 68 kHz and 64 kHz.

**Protection.** The current limit (136 mA typical) ends a cycle early when the drain current reaches it, and a leading-edge blanking time of 220–265 ns stops switch-on spikes from ending the cycle. Thermal shutdown acts at 142 °C typical and re-enables the MOSFET 75 °C lower. The auto-restart counter is reset whenever the FB pin is above 0.8 V; if FB stays below it for more than 100 ms (an output short circuit or an open loop), switching is disabled, and auto-restart then alternately enables and disables it at a typical duty cycle of 12% until the fault is removed. The front page puts the reduction in delivered power at more than 85%.

### Pins

From Figure 3 and the pin descriptions (page 2). The SO-8C has seven leads: pin 3 is absent, so the DRAIN lead is two pitches from pin 2.

| Pin | Name | Function |
| --- | --- | --- |
| 1 | BP | BYPASS: 0.1 µF to SOURCE for the internally generated 5.8 V supply |
| 2 | FB | FEEDBACK: switching is disabled when a current above 70 µA flows into this pin |
| 3 | — | No lead |
| 4 | D | DRAIN: power MOSFET drain; carries the start-up and operating current |
| 5, 6, 7, 8 | S | SOURCE: MOSFET source and the ground reference for BP and FB |

The DIP-8B and SMD-8B (P and G) packages have a different pinout: S on pins 1, 2, 7 and 8, BP on 3, FB on 4, D on 5 and pin 6 absent.

### Devices and packages

| Device | Package letter | fOSC (typ) | I²f (typ) | 230 VAC adapter / open frame | 85–265 VAC adapter / open frame |
| --- | --- | --- | --- | --- | --- |
| LNK562 | P, G, D | 66 kHz | 1221 A²Hz | 1.9 W / 1.9 W | 1.9 W / 1.9 W |
| LNK563 | P, G, D | 83 kHz | 1535 A²Hz | 2.5 W / 2.5 W | 2.5 W / 2.5 W |
| LNK564 | P, G, D | 100 kHz | 1850 A²Hz | 3 W / 3 W | 3 W / 3 W |

The current limit (124 / 136 / 148 mA) and the on-resistance are printed once for the family. Table 2 gives the power each device can handle on a given core, at a flux density of 1500 gauss (150 mT):

| Core | LNK562 | LNK563 | LNK564 |
| --- | --- | --- | --- |
| EE13 | 1.1 W | 1.4 W | 1.7 W |
| EE16 | 1.3 W | 1.7 W | 2 W |
| EE19 | 1.9 W | 2.5 W | 3 W |

The D suffix is the SO-8C, N the RoHS-compliant, halogen-free lead finish (a second finish code, G, is also RoHS compliant and halogen free and is marked not recommended for new designs) and TL tape and reel (2.5 k pieces for D; not available for P). The site's [LNK362DN](site:parts/power-integrations/lnk362dn/) and [LNK364DN](site:parts/power-integrations/lnk364dn/) pages are LinkSwitch-XT parts in the same SO-8C package, a different family with its own datasheet; they are not compared here.

## Example application

The datasheet's one complete circuit (Figure 5) is a 6 V, 330 mA constant-voltage, constant-current linear-replacement supply for 90 to 265 VAC, drawn with the LNK564PN (DIP-8B): a diode in each input lead, an optional fusible resistor, an inductor and one 10 µF bulk capacitor as the input filter, a clampless primary on an EE16 transformer, voltage feedback from a bias winding through a divider, and an ultra-fast output diode with a 220 µF capacitor. Figure 1(a) shows the same topology in block form. There is no circuit for the LNK562 or for the SO-8C part.

### Reference circuit

![6 V, 330 mA CV/CC linear-replacement supply redrawn from Figure 5 of the LNK562-564 datasheet: line J1 through D1, the optional fusible resistor RF1 and L1 to the bulk capacitor C1, neutral J2 through D2 to the return, T1 with its primary to the DRAIN of U1, C2 on BYPASS, the bias winding with D3, C3 and the divider R1 and R2 to FEEDBACK, and the secondary with D4, C5, the preload R3 and the optional zener VR1 to the output J3-2 and J3-1, with the optional Y capacitor C4 from the secondary return to the primary return. The figure draws the LNK564PN (DIP-8B) and labels U1's pins by name only; the SO-8C part has BP on pin 1, FB on pin 2, D on pin 4 and S on pins 5 to 8. The figure's second coil beside the primary is drawn with its top joined to pin 2 and its lower end open.](schematic:lnk562dn-schematic.svg)

| Ref | Part | Description | Maker |
| --- | --- | --- | --- |
| U1 | LNK564PN (the part on this page is the LNK562DN) | LinkSwitch-LP off-line switcher | Power Integrations |
| T1 | EE16 | Transformer: primary pins 2 and 1, secondary pins 7 and 6, bias winding pins 4 and 5 | Not given |
| D1 | 1N4937 | Input diode in the line lead; an 800 V diode if D2 is left out | Not given |
| D2 | 1N4005 | Input diode in the neutral lead; may be left out where lower EMI margin or surge withstand is acceptable | Not given |
| D3 | 1N4005 | Bias-winding rectifier (a slow diode, which Clampless designs require) | Not given |
| D4 | UF4002 | Ultra-fast output rectifier | Not given |
| VR1* | 1N5240B | 10 V zener, optional: limits the output voltage under open-loop conditions | Not given |
| RF1* | Not given | 8.2 Ω, 2.5 W, optional fusible resistor (an alternative to using L1 as the fuse) | |
| R1 / R2 | Not given | 37.4 kΩ / 3 kΩ: the bias-winding divider that feeds FEEDBACK | |
| R3 | Not given | 2 kΩ preload across the output (the text calls it optional; the figure does not mark it) | |
| C1 | Not given | 10 µF, 400 V, bulk capacitor | |
| C2 | Not given | 0.1 µF, 50 V, on BYPASS | |
| C3 | Not given | 330 nF, 50 V, filters the bias winding voltage | |
| C4* | Not given | 100 pF, 250 VAC, optional Y capacitor | |
| C5 | Not given | 220 µF, 25 V, output capacitor | |
| L1 | Not given | 3300 µH | |

*Optional components, as the figure marks them: RF1, C4 and VR1. The text also treats D2 and R3 as optional.

> **About the source.** The drawing is Figure 5 (PI-4106-061715), on page 4 of the LNK562-564 datasheet, Rev. L (12/21), as attached by the user, read on 300 dpi and higher renders of the page. Values and designators are the figure's; it gives no manufacturers except Power Integrations, so the table says "Not given". The figure draws the LNK564PN (DIP-8B) and the datasheet has no SO-8C or LNK562 version of the circuit: on the SO-8C part BP is pin 1, FB pin 2, D pin 4 and S pins 5 to 8. The figure draws T1's primary as two coils side by side, both tops tied to pin 2, with the second coil's lower end unconnected and a phasing dot on each lower end; the drawing here does the same. The rest of the page was read from the text layer and from rendered pages of the pin figure, the electrical tables and the SO-8C drawing; the application-considerations text and the layout figures were read from the text layer only, so the page stays unverified. The power.com product page for the LNK562D gives no lifecycle status, so the status is unknown.

### How the circuit works (datasheet text)

- **Input.** C1 and L1 form the very low cost input filter; the frequency jitter removes the need for a pi filter, so one bulk capacitor is enough. A sleeve on L1 may let it serve as the fuse as well (the Filterfuse input), or the fusible resistor RF1 can be used instead. D2 can be removed from the neutral lead if less EMI margin or surge withstand is acceptable, but then D1 must be an 800 V diode.
- **Feedback.** R1 and R2 set the output voltage by dividing the bias winding voltage during the switch-OFF time; D3 and the ceramic capacitor C3 rectify and filter it. Beyond the constant-power threshold the FB voltage falls with the output voltage and the oscillator frequency is reduced linearly, to typically 50% of its starting value. When FB drops below 0.8 V (1 V to 1.5 V at the output) the supply turns off for 800 ms and back on for 100 ms, and repeats until the threshold is exceeded again, which cuts the average output current in a short circuit.
- **No-load consumption.** Raising C3 to 0.47 µF or more lowers it further; the circuit measures about 140 mW at 265 VAC with R3 as a preload, and raising "R4" to 2.2 kΩ or more adds margin (the figure has no R4; see Datasheet notes).
- **Clampless primary.** The tight current-limit trim and the transformer construction keep the peak drain voltage typically under 550 V at 265 VAC, with margin to the 700 V minimum BVDSS.
- **Output.** D4 is an ultra-fast diode chosen for the V/I characteristic; because of auto-restart the average short-circuit output current is well under 1 A, so a low-cost rectifier suffices, and the output circuit is designed for a continuous short circuit. R3 limits the output voltage at no load, and VR1 is an optional clamp for open-loop operation, to stay well under the 9 V maximum specification.

### Worked checks (ours)

1. **Output power.** 6 V × 0.33 A is 1.98 W, which at the datasheet's 70% efficiency is about 2.83 W at the input.
2. **What the LNK562 can supply.** Table 1 rates it at 1.9 W, and Table 2 gives 1.3 W on an EE16 core and 1.9 W on an EE19. At 6 V that is about 0.22 A and 0.32 A. The 2 W circuit of Figure 5 therefore needs the LNK564, which Table 2 rates at 2 W on an EE16; the same topology with the LNK562 would be a lower-power design or a larger core.
3. **Inductance.** For the LNK562 the first calculated table gives about 3.04 mH (typical I²f) to 3.38 mH (minimum I²f) at 1.3 W and about 4.45 mH to 4.94 mH at 1.9 W (our estimate; the datasheet does not print T1's inductance).
4. **Feedback.** R1 and R2 put the bias winding at about 25.4 V when the FB pin reaches its turn-off point (typical VFB and IFB), and the FB pin's own spread (Note A) adds about ±5.2% to the regulated voltage (fifth calculated table). The datasheet does not print T1's turns, so the output voltage is not calculated.
5. **Clampless rules.** At 2 W or less the datasheet asks for a two-layer primary with 25–50 pF of winding capacitance and no clamp; the figure draws two coils for the primary but does not say how it is wound. Between 2 and 2.5 W a bias winding with a standard-recovery diode (1N4003 to 1N4007) must act as a clamp, and above 2.5 W an RCD or Zener clamp is needed.
6. **Drain voltage.** At 265 VAC the DC bus peaks near 375 V; with a reflected voltage of 90 V that leaves 185 V under the 650 V design limit (third calculated table).
7. **Thermal.** The D package is 100 °C/W on 0.36 in² of copper and 80 °C/W on 1 in²; at 50 °C ambient, (125 − 50) ÷ 100 = 0.75 W or (125 − 50) ÷ 80 = 0.94 W of dissipation is available before the junction reaches 125 °C (fourth calculated table).

## Layout

The datasheet's layout rules (Figure 6 for the P and G packages and Figure 7 for the D package; both assume a high-voltage DC input stage): a single-point ground from the input filter capacitor to the copper under the SOURCE pins; the 0.1 µF BYPASS capacitor as close as possible to the BYPASS and SOURCE pins; the primary loop (input filter capacitor, transformer primary and LinkSwitch-LP) as small as possible; any clamp (an RCD clamp, or a Zener of about 200 V with a diode across the primary) close to the transformer and the DRAIN pin; the Y capacitor from the positive terminal of the input filter capacitor straight to the common terminal of the transformer secondary, which routes surge currents away from the device; as much copper as possible on the SOURCE pins, which are the heat sink, and on the output diode's cathode, with a small loop through the secondary winding, the diode and the output capacitor and a larger copper area on the quiet cathode than on the anode.

The footprint is the site's SO-8C page (2.00 × 0.60 mm reference pads, 4.90 mm between the row centre lines, seven pads), linked to this part: that page's numbers were compared with the SO-8C drawing (D07C, page 17) of this datasheet and nothing differs. The symbol `LNK562DN` has pins 1 BP, 2 FB, 4 D and 5 to 8 S from Figure 3, with no pin 3 and no exposed pad; the pin types and the layout are ours. Pin 1 is the top-left pad in KiCad's orientation (the datasheet draws it at the bottom left).

## What the datasheet shows

Section "Typical Performance Characteristics" (Figures 12 to 18) has normalised curves for breakdown voltage, frequency, current limit and FEEDBACK pin voltage against temperature, the BYPASS pin start-up waveform, DRAIN current against DRAIN voltage at 25 °C and 100 °C, and COSS against DRAIN voltage. The test circuit (Figure 8), the duty-cycle measurement (Figure 9), the output enable timing (Figure 10) and the peak negative pulsed DRAIN current waveform (Figure 11) are on page 12. No values were read from the plots for this page.

## Things to watch

- **Pin 3 is missing on the SO-8C,** and the pin numbers differ from the P and G packages; Figures 5 and 6 draw the DIP.
- **The datasheet's circuit is not an LNK562 design.** It uses the LNK564 at 2 W; the LNK562 is rated 1.9 W in Table 1 and 1.3 W on an EE16 core in Table 2.
- **Clampless limits.** Clampless designs are for 2.5 W or less with a reflected voltage of 90 V or less. At 2 W or less a two-layer primary with 25–50 pF is required; from 2 to 2.5 W a bias winding with a 1N4003 to 1N4007 diode must clamp; above 2.5 W use an RCD or Zener clamp. The LNK562's 1.9 W falls in the first case.
- **Keep the peak drain voltage at or below 650 V** at the highest line and overload, to leave 50 V under the 700 V BVDSS; the Quick Design Checklist asks for this to be checked on the bench.
- **Use a slow diode on the bias winding,** a 1N400x type, for the best regulation; the datasheet calls it a requirement in Clampless designs.
- **Audible noise.** Cycle skipping can excite the transformer: keep the peak flux density under 1500 gauss (150 mT), dip-varnish the transformer and do not vacuum-impregnate it. Z5U-type ceramic capacitors in a clamp can also make noise; try another dielectric or a film capacitor.
- **Copper is the heat sink.** Solder the SOURCE pins to a large copper area; the datasheet recommends a SOURCE pin temperature of 100 °C or less at low line and maximum power.
- **Table 1's conditions.** The power table assumes a minimum DC input of 90 V at 85 VAC (240 V at 230 VAC), a 6 V output with a Schottky diode, 70% efficiency, voltage-only output, discontinuous operation, a suitable core and SOURCE pins at 100 °C or less.
- **The BYPASS supply current is for an optocoupler only.** The 84 µA of Note E is not for other circuitry.
- **The KiCad files are ours and not yet opened in KiCad.** The symbol was generated by script and checked against Figure 3 and the footprint's pad numbers by an independent parse. The pin types and the symbol layout are our choices.

## Datasheet notes

- **Auto-restart.** The text says switching is disabled for 800 ms after a 100 ms on-time, which is a duty of 11.1%, while the table and the text give 12% typical (second calculated table).
- **Frequency at auto-restart.** The functional description and the table give 48% of the oscillator frequency; the Applications Example says "typically 50%".
- **Jitter.** The text and the table give 5% of the switching frequency; Figure 4 marks 64 kHz and 68 kHz, a 4 kHz spread that is about 6% of 66 kHz (our reading of the figure).
- **R4 and R3.** The Applications Example suggests raising R4 to 2.2 kΩ or more for no-load margin; Figure 5 has no R4, and R3 (2 kΩ) is the preload. The text calls R3 optional, but the figure marks only RF1, C4 and VR1 with an asterisk.
- **Y capacitor.** Figure 5 draws C4 from the secondary return to the primary return (the SOURCE rail), while the layout text places the Y capacitor from the positive terminal of the input filter capacitor to the secondary common.
- **No-load consumption.** The front page says under 150 mW at 265 VAC; the example circuit is about 140 mW at that input.
- **Adapter conditions.** Table 1's note 2 gives the adapter rating at 50 °C ambient; Key Application Considerations item 8 uses 60 °C inside the enclosure for adapter designs and 50 °C ambient for open frame.
- **Clampless power.** Table 1 rates the LNK564 at 3 W, but clampless designs are limited to 2.5 W and the example is 2 W.
- **Table entries.** The 84 µA of IBPSC is printed in the Min column, and the maximum duty cycle is given as a minimum and a typical value only (66% and 70%).
- **Package letters.** Table 1's footnote lists "P: DIP-8B, G: SMD-8B, D: SO-8C", while the ordering section names G "Plastic Surface Mount DIP" and D "Plastic SO-8"; the letter G also appears as a lead-finish code.
- **Absolute maximum notes.** The text layer reads note 3 (the peak negative pulsed DRAIN current) as "2 ms"; the rendered page says 2 µs.
- **Package diagram.** Pin 1 is at the bottom left of the SO-8C top view and the figure's solder-pad dimensions are labelled "Reference".
