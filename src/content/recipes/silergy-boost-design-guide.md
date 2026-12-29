---
title: "Boost your knowledge: making step-up converter designs with Silergy parts"
kind: tutorial
category: Power / DC-DC Boost
summary: "How to design a boost converter, worked on two boards of our own: a 2S Li-ion pack making 12 V with an SY2A29117 and 24 V with an SY21225, and one AA NiMH cell making 2.8 V with an SY7070B. Duty cycle, inductor, current limit, capacitors, loop and heat. Never built."
abstract: "A boost converter makes a voltage higher than its input, which is what you need whenever a battery is lower than the rail you want to run. This guide walks through the design of one, from the duty cycle to the temperature rise, and then applies the same steps to two boards of our own. Board A takes a two-cell lithium-ion pack and makes two rails from it on one input: 12 V at 1.5 A from an SY2A29117 and 24 V at 1 A from an SY21225. Board B is a separate board, because its part works in a different range: an SY7070B that runs a 2.8 V sensor rail from a single AA NiMH cell, with a battery-life estimate. Every number is calculated, not measured."
author: Robert Cecil
draft: true
stats:
  - { value: "12 V, 1.5 A", label: "board A, from an SY2A29117" }
  - { value: "24 V, 1 A", label: "board A, from an SY21225" }
  - { value: "2.8 V", label: "board B, from an SY7070B on one AA NiMH cell" }
  - { value: "7.6 A", label: "board A input at full load from a 6.0 V pack" }
schematic: boost-guide-board-a.svg
schematic_caption: "Board A, our own design. Top: the 2S Li-ion pack on J1 and fuse F1 make the VBAT net, with CBULK and CIN1; the SY2A29117 (U1) boosts it to 12 V. Bottom: the SY21225 (U2) on the same VBAT net boosts it to 24 V. Flags with the same name are one net. EN1, EN2 and PG go to a controller that is not drawn; VLOGIC is that controller's logic supply. Each converter follows its datasheet's typical application with the values chosen in this guide. Board B is drawn further down the page."
components:
  - { ref: "U1 (board A)", part: "SY2A29117 (SA22115)", description: "Synchronous boost with output disconnect, QFN3×4-15 (SY2A29117VPA). Makes the 12 V rail", maker: "Silergy" }
  - { ref: "U2 (board A)", part: "SY21225 (SY7315)", description: "Synchronous boost with output disconnect, QFN4×4-18 (SY21225RDC). Makes the 24 V rail", maker: "Silergy" }
  - { ref: "J1, F1 (board A)", part: "2S Li-ion pack connector, 12 A fuse", description: "Pack with its own protection board, 6.0–8.4 V (ours). The fuse rating is ours: 7.6 A at full load divided by 0.75" }
  - { ref: "CBULK (board A)", part: "220 µF, 16 V electrolytic", description: "Bulk capacitor on VBAT, for the pack's lead inductance (ours)" }
  - { ref: "CIN1, CIN2 (board A)", part: "22 µF, 25 V, X5R or better", description: "Input ceramic for each converter, at its VIN and PGND pins" }
  - { ref: "L1 (board A)", part: "4.7 µH, saturation above 8 A, DCR below 10 mΩ", description: "12 V inductor. 8 A is the top of the peak current limit set by RILIM" }
  - { ref: "CBS1, CBS2 (board A)", part: "100 nF ceramic", description: "Bootstrap capacitors, BS to LX, with no series resistor" }
  - { ref: "CSVIN1, CSVIN2 (board A)", part: "2.2 µF ceramic", description: "SVIN decoupling for each converter" }
  - { ref: "CVCC (board A)", part: "1 µF ceramic", description: "SY2A29117 VCC regulator capacitor" }
  - { ref: "CBD1, COUT1 (board A)", part: "2 × 22 µF, 25 V, X5R, 1206 each", description: "SY2A29117 boost output (BD) and output (OUT). 88 µF nominal, about 40 µF at 12 V (our estimate)" }
  - { ref: "R1, R2 (board A)", part: "200 kΩ and 18.2 kΩ, 1%", description: "12 V feedback divider. R2 returns to FGND, so the divider draws nothing in shutdown" }
  - { ref: "RILIM (board A)", part: "180 kΩ, 1%", description: "SY2A29117 peak current limit, 6.67 A typical" }
  - { ref: "CSS (board A)", part: "10 nF", description: "SY2A29117 soft start, about 1.7 ms" }
  - { ref: "RZ1, CZ1 (board A)", part: "47 kΩ and 6.8 nF", description: "SY2A29117 compensation (ours, from the datasheet's procedure)" }
  - { ref: "REN1, REN2 (board A)", part: "1 MΩ", description: "EN pull-downs, so the converters stay off while the controller's pins float" }
  - { ref: "L2 (board A)", part: "6.8 µH, saturation above 9 A, DCR below 10 mΩ", description: "24 V inductor. 9 A covers the current at the top of the output current limit from a 6.0 V pack (ours)" }
  - { ref: "RSVIN (board A)", part: "10 Ω", description: "SY21225 SVIN filter resistor, from VBAT" }
  - { ref: "CBD2, COUT2 (board A)", part: "2 × 10 µF, 50 V, X7R, 1210 each", description: "SY21225 boost output (BD) and output (OUT). 50 V instead of the datasheet's 25 V, for a 24 V output (ours)" }
  - { ref: "R3, R4 (board A)", part: "230 kΩ and 10 kΩ, 1%", description: "24 V feedback divider (the datasheet's 24 V values)" }
  - { ref: "RFS (board A)", part: "240 kΩ, 1%", description: "SY21225 switching frequency, about 474 kHz" }
  - { ref: "RLIM, CLIM (board A)", part: "20 kΩ, 1% and 10 pF", description: "SY21225 output current limit, 1.5 A typical (1.125–1.875 A)" }
  - { ref: "RZ2, CZ2 (board A)", part: "56 kΩ and 8.2 nF", description: "SY21225 compensation (ours, from the datasheet's procedure)" }
  - { ref: "RPG (board A)", part: "100 kΩ", description: "PG pull-up to the controller's logic supply" }
  - { ref: "U1 (board B)", part: "SY7070B", description: "Synchronous boost, fixed 2.8 V output, SOT23-5 (SY7070BAAT)", maker: "Silergy" }
  - { ref: "BT1 (board B)", part: "AA NiMH cell and holder", description: "1.0–1.4 V. A low-self-discharge type, for a long-life node (ours)" }
  - { ref: "L (board B)", part: "4.7 µH, saturation above 0.5 A", description: "The value the datasheet strongly recommends; the saturation margin is ours" }
  - { ref: "CIN (board B)", part: "10 µF, X5R or better", description: "Input capacitor" }
  - { ref: "COUT (board B)", part: "22 µF, 6.3 V, X5R or better", description: "Output capacitor, more than the 10 µF minimum, for the radio bursts (ours)" }
tags: [boost, step-up, tutorial, design-guide, silergy, sy2a29117, sa22115, sy21225, sy7315, sy7070b, li-ion, 2s, nimh, load-disconnect]
---

## About this guide

> **About this guide.** This is our own guide, and both boards are our own designs. Neither has been built. Each converter follows its datasheet's typical application, but the operating points, component values and every number below are ours, calculated from the datasheets' equations with ideal parts unless we say otherwise. Where we assume something the datasheet doesn't give (an efficiency, a capacitor's DC-bias loss, a load profile), we say so. The part pages hold what the datasheets themselves say, and each one works through its own datasheet example: [SY2A29117 (SA22115)](site:parts/silergy/sy2a29117-sa22115/), [SY21225 (SY7315)](site:parts/silergy/sy21225-sy7315/) and [SY7070B](site:parts/silergy/sy7070b/).

The guide has three parts. First, how a boost converter works and the order in which to choose its parts. Second, how to pick between the three Silergy parts used here. Third, two boards that put the steps to work:

- **Board A** runs from a two-cell lithium-ion pack (6.0–8.4 V) and makes two rails on one input: 12 V at 1.5 A from an SY2A29117 and 24 V at 1 A from an SY21225. The two parts overlap from 4.5 V to 16 V at the input, so one pack can feed both.
- **Board B** is a separate board. The SY7070B works from 0.7 to 5 V and only ever makes 2.8 V, so it can't share an input with the other two: from a 6 V pack it would have nothing to boost, and its datasheet doesn't say what it does with the input above the output. Here it runs a small sensor node from one AA NiMH cell.

## How a boost converter works

![The basic boost power stage: inductor, low-side switch, rectifier and output capacitor. Our drawing.](schematic:boost-guide-basics.svg)

The inductor sits between the input and a switch node, SW. While the switch Q is on, SW is at ground, the full input voltage sits across the inductor and its current ramps up: the inductor is storing energy. When Q turns off, the inductor keeps its current flowing, so SW flies up until the diode D conducts into the output. The inductor then has VOUT − VIN across it in the other direction and gives its energy to the output capacitor and the load. The output capacitor carries the load on its own while Q is on, since no current reaches the output then.

A **synchronous** boost replaces D with a second switch, which loses much less than a diode at high current. All three parts here are synchronous. The second switch still has a body diode from SW to the output, though, so a plain boost always connects the input to the output through the inductor and that diode, even when it is "off". It can't cut the load off, and a short on the output pulls current straight from the battery. The SY2A29117 and SY21225 add a third switch (the **disconnect switch**) between the boost output, BD, and the load, OUT, to fix this. The SY7070B does the opposite: when disabled, it connects the battery straight to its output through a bypass switch.

These are the equations for continuous conduction, which is how all three run at the loads in this guide:

| Quantity | Equation | What it tells you |
| --- | --- | --- |
| Duty cycle | D = 1 − VIN ÷ VOUT (ideal), D ≈ 1 − η × VIN ÷ VOUT (with losses) | The fraction of each cycle Q is on. A big step-up means a duty cycle near 1, which runs into the part's minimum off-time |
| Input current | IIN = VOUT × IOUT ÷ (η × VIN) | The average inductor current. It is largest at the lowest input |
| Inductor ripple | ΔIL = VIN × D ÷ (L × fSW) | Peak to peak. It is largest when VIN is half of VOUT |
| Peak inductor current | IPK = IIN + ΔIL ÷ 2 | What the switch current limit and the inductor's saturation current must stay above |
| Load at a peak current limit | IOUT,MAX = (ILIM − ΔIL ÷ 2) × η × VIN ÷ VOUT | The switch limit is on the input side, so the load it allows falls with the input voltage |
| Output ripple (capacitive) | ΔVOUT = IOUT × D ÷ (fSW × COUT) | The output capacitor carries the whole load during the on-time |
| Output capacitor RMS current | ICOUT,RMS ≈ IOUT × √(D ÷ (1 − D)) | The output capacitors see pulsed current, much more than the load current at high duty |
| Right-half-plane zero | fRHPZ = (1 − D)² × VOUT ÷ (2π × L × IOUT) | A boost's control loop has a delay built in. Keep the crossover well below this frequency |

## The design procedure

The same order works for every boost, and it is the order the board sections below follow:

1. **Set the operating points.** The lowest input at full load is the worst case for current, duty cycle and loop stability. The highest input matters for ripple when it is near half the output, and for the minimum on-time.
2. **Check the part's range.** Input range, output range (often only bounded by an overvoltage threshold or a pin rating), the duty cycle allowed by the minimum off-time, and the minimum on-time at the highest input.
3. **Set the output voltage** with the feedback divider, and work out the spread that the reference's tolerance gives.
4. **Choose the frequency**, if the part lets you: higher means a smaller inductor and more switching loss.
5. **Choose the inductor.** The datasheets used here aim for a ripple of about 40% of the input current, L = VIN × D ÷ (fSW × 0.4 × IIN), and say that being off that by a fair amount doesn't matter much. Then work out the peak current.
6. **Check the current limit** against the peak at the worst corner, using the limit's minimum, not its typical value. Choose the inductor's saturation current above the limit's maximum, so that the limit protects the inductor rather than the other way round.
7. **Choose the output capacitors** for ripple and RMS current, after allowing for the DC-bias loss of ceramic capacitors, which is large for small cases at a high fraction of their rating.
8. **Choose the input capacitors.** A boost's input current is continuous, so the input capacitor only carries the inductor ripple, ΔIL ÷ (2√3) RMS.
9. **Compensate the loop**, if the part has a COMP pin: crossover at the lower of fRHPZ ÷ 5 and fSW ÷ 10, from the lowest input.
10. **Check the heat**: conduction loss in each switch from its on-resistance and the RMS current, and the total loss from the efficiency, against the package's thermal resistance.

## Choosing between the three parts

| | SY7070B | SY2A29117 (SA22115) | SY21225 (SY7315) |
| --- | --- | --- | --- |
| Input | 0.7–5.0 V; starts at 0.75 V typical | 2.7 V to start, then down to 1.2 V; up to 16 V | 4.5–30 V on SVIN |
| Output | Fixed 2.8 V (±3%) | Set by a divider, 1 V reference; the OUT overvoltage trip is 15.5 V minimum and LX is rated to 18 V | Set by a divider, 1 V reference; the BD overvoltage trip is 31 V minimum and the pins are rated to 33 V |
| Switch current limit | 300 mA minimum, 350 mA typical | 3–15 A, set by RILIM (±20% at 120 kΩ) | 15 A minimum |
| Load current limit | None | 3 A minimum in the disconnect switch | 1–4 A ±25%, set by RLIM |
| Frequency | Varies with the input, about 700 kHz with 4.7 µH | 400 kHz (320–480 kHz) | 200 kHz to 1 MHz, set by RFS |
| Switches | 0.5 Ω and 0.7 Ω | 10, 20 and 30 mΩ | 16, 18 and 18 mΩ |
| When disabled | The bypass switch connects the input to the output | Output disconnected, 2.2 µA | Output disconnected, 5 µA maximum |
| Extras | No external parts but L and two capacitors | Battery monitor input for backup supplies; AEC-Q100 Grade 1 | Power good; programmable output current limit |
| Package and θJA | SOT23-5, 161 °C/W | QFN3×4-15, 32 °C/W | QFN4×4-18, 30 °C/W |

In short: the SY7070B is for one or two primary or NiMH cells and loads of tens of milliamps. The SY2A29117 covers outputs up to about 15 V at a few amps, including from a battery that sags well below its starting voltage. The SY21225 covers the same kind of power at outputs up to about 28 V, with a frequency and a load limit you can choose. The site has other Silergy boosts too: the [SY20489C (SY7069C)](site:parts/silergy/sy20489c-sy7069c/) and the I2C-programmed [SY87004A](site:parts/silergy/sy87004a/) for one lithium cell with bypass, the [SY26533](site:parts/silergy/sy26533/) and [SY21314 (SY7304)](site:parts/silergy/sy21314-sy7304/), both with an external Schottky diode and outputs up to 33 V (a 450 mA minimum switch limit for the SY26533, 4 A for the SY21314), and the [SY2A29302 (SA22300)](site:parts/silergy/sy2a29302-sa22300/) and [SY2A29303 (SA22301)](site:parts/silergy/sy2a29303-sa22301/) controllers with an external MOSFET.

## Board A: a 2S Li-ion pack to 12 V and 24 V

The schematic at the top of the page is board A. The pack is two lithium-ion cells in series, taken here as 6.0 V empty, 7.4 V nominal and 8.4 V full (3.0–4.2 V per cell, our assumption; use your cells' own figures). Both outputs are below what either part allows, and both stay boost conversions at the top of the pack (8.4 V is below 12 V). The calculations use an efficiency of 92% for the 12 V converter and 93% for the 24 V one. These are our assumptions, in line with the efficiency the part pages read from the datasheets' graphs at similar power; the datasheets have no curve for these exact points.

### The 12 V converter (SY2A29117)

- **Output voltage.** VOUT = 1 V × (1 + R1 ÷ R2). With the datasheet's R1 = 200 kΩ, R2 = 200 kΩ ÷ 11 = 18.18 kΩ, so 18.2 kΩ, which gives 11.99 V nominal and 11.81–12.17 V over the reference's range (0.985–1.015 V), before resistor tolerance.
- **Frequency.** Fixed at 400 kHz, 320–480 kHz. The ripple below uses 400 kHz and also gives the 320 kHz case where it matters.
- **Inductor.** The 40% rule gives 5.8 µH at 6.0 V and 6.8 µH at 8.4 V. We use 4.7 µH, a common size with low DCR, which runs 49–58% ripple. The datasheet says the part is not very sensitive to the ripple.
- **Current limit.** RILIM = 180 kΩ gives 1200 ÷ 180 = 6.67 A typical. The datasheet gives the tolerance only at 120 kΩ (±20%); if it holds here, the limit is 5.33–8.0 A. The peak at 6.0 V in and 1.5 A out is 4.06 A, or 4.26 A at 320 kHz, so there is about 1.1 A of margin to the minimum. At the minimum limit the converter could deliver about 2.0 A from 6.0 V before the peak limit cuts in, and the disconnect switch's own 3 A minimum output limit is above that. Choose L1 with a saturation current above 8 A.
- **Output capacitors.** The datasheet asks for more than 44 µF of 25 V X5R across BD and OUT. Board A has two 22 µF 1206 capacitors on each, 88 µF nominal. We assume they keep about 40 µF at 12 V; check your capacitors' DC-bias curves. That gives 51 mV of capacitive ripple at 6.0 V in, before ESR. The RMS current in the output capacitors is 1.6 A at 6.0 V, shared between four parts.
- **Soft start.** tSS (ms) = CSS (nF) ÷ 6, so 10 nF gives about 1.7 ms (1.1–3.3 ms over the charging current's spread).
- **Compensation.** At 6.0 V in, fRHPZ is 57 kHz, so the crossover goes at 11.5 kHz (a fifth of that, below fSW ÷ 10). The datasheet's procedure with gm = 120 µS, Ri = 75 mΩ and 40 µF gives RZ = 47 kΩ and CZ = 6.8 nF (a zero at about 500 Hz). If the capacitors keep more than 40 µF, the crossover falls, which is the safe direction. At 8.4 V in the same network crosses at about 16 kHz, against an fRHPZ of 112 kHz.
- **BAT and EN.** BAT goes to ground, which keeps the boost active; the battery-monitor standby isn't used on this board. EN comes from the controller, with a 1 MΩ pull-down, as the datasheet's layout notes ask when SVIN connects straight to a battery.

| Pack voltage | 6.0 V | 7.4 V | 8.4 V |
| --- | --- | --- | --- |
| Duty cycle, with losses | 0.54 | 0.43 | 0.36 |
| Input current | 3.26 A | 2.64 A | 2.33 A |
| Ripple, 4.7 µH at 400 kHz | 1.60 A (49%) | 1.51 A (57%) | 1.34 A (58%) |
| Peak inductor current | 4.06 A | 3.40 A | 3.00 A |
| Conduction loss (main + rectifier + disconnect) | 0.06 + 0.10 + 0.07 = 0.23 W | 0.18 W | 0.16 W |
| Output ripple, 40 µF effective | 51 mV | 41 mV | 33 mV |

The total loss at 92% is 1.57 W (18 W ÷ 0.92 − 18 W). If all of it were in the package, that is 50 °C of rise at the datasheet's 32 °C/W; the conduction loss alone is 7 °C. The real figure lies in between, since the inductor and capacitors take part of the loss. The on-resistances are typical values; the datasheet gives no maximums.

### The 24 V converter (SY21225)

- **Output voltage.** The datasheet's own 24 V divider, R3 = 230 kΩ and R4 = 10 kΩ, gives exactly 24 V, and 23.64–24.36 V over the reference's range. It draws 0.1 mA while the converter runs; in shutdown the disconnect switch takes OUT, and the divider with it, down to 0 V.
- **Frequency.** fSW (kHz) = 1.4×10⁶ ÷ RFS (Ω)^0.645. RFS = 240 kΩ gives about 474 kHz (the datasheet gives no tolerance). The 120 ns typical minimum off-time then allows a duty cycle of about 94%, against the 0.77 needed at 6.0 V. The minimum on-time (100 ns) is far below the 1.37 µs on-time at 8.4 V.
- **Inductor.** The 40% rule gives 5.5 µH at 6.0 V, but 9.4 µH at 8.4 V, where the ripple is larger. We use 6.8 µH: 1.40–1.69 A of ripple and a 5.0 A peak at 6.0 V in.
- **Current limits.** The main switch limit is 15 A minimum, far above anything here, so the limit that matters is the output current limit. RLIM = 20 kΩ gives 30 ÷ 20 = 1.5 A typical, 1.125–1.875 A at ±25%, so 1 A always gets through. That limit acts by clamping COMP, so in overload the inductor current stops at about 8.8 A from a 6.0 V pack (1.875 A out, plus half the ripple; our arithmetic). Choose L2 with a saturation current above 9 A: the 15 A switch limit would not stop a smaller inductor from saturating. The optional 10 pF CLIM across RLIM filters the limit signal.
- **Output capacitors.** The datasheet's recommendation keeps 25 V capacitors even for 24 V out, which leaves almost no margin and loses most of the capacitance to DC bias. Board A uses 50 V X7R 1210 parts, two 10 µF on BD and two on OUT. We assume about 20 µF of the 40 µF is left at 24 V. That gives 81 mV of capacitive ripple at 6.0 V in, 0.34% of the output. The output capacitors' RMS current is 1.8 A at 6.0 V.
- **Compensation.** At 6.0 V in, fRHPZ is 30 kHz, so the crossover goes at 6.1 kHz. With gm = 100 µS, Ri = 75 mΩ and 20 µF the procedure gives RZ = 59 kΩ; we use 56 kΩ (crossover about 5.8 kHz) and CZ = 8.2 nF. No CP: with ceramic output capacitors the ESR zero is far above the crossover.
- **SVIN, EN and PG.** SVIN takes its supply through 10 Ω with 2.2 µF, as in the datasheet's typical design. EN comes from the controller with a 1 MΩ pull-down. PG is open drain and low while the output is below 90% of its target; board A pulls it up to the controller's own logic supply, not to VBAT, since VBAT goes up to 8.4 V.

| Pack voltage | 6.0 V | 7.4 V | 8.4 V |
| --- | --- | --- | --- |
| Duty cycle, with losses | 0.77 | 0.71 | 0.67 |
| Input current | 4.30 A | 3.49 A | 3.07 A |
| Ripple, 6.8 µH at 474 kHz | 1.40 A (32%) | 1.59 A (46%) | 1.69 A (55%) |
| Peak inductor current | 5.00 A | 4.28 A | 3.92 A |
| Conduction loss (main + rectifier + disconnect) | 0.23 + 0.08 + 0.02 = 0.33 W | 0.22 W | 0.18 W |
| Output ripple, 20 µF effective | 81 mV | 75 mV | 71 mV |

The total loss at 93% is 1.81 W (24 W ÷ 0.93 − 24 W): at most 54 °C of rise at 30 °C/W, and 10 °C from conduction alone.

### Two converters on one input

- **Input current.** At full load on both rails the pack supplies 7.6 A at 6.0 V and 6.1 A at 7.4 V, about 45 W in all. The pack and its protection board must be rated for that, and the wiring and connector J1 too. F1 is 12 A: 7.6 A divided by 0.75, the usual derating for a fuse, rounded up to a standard value (our choice).
- **Input capacitors.** Each converter has its own 22 µF ceramic at its VIN and PGND pins, which carries that converter's ripple (0.40–0.49 A RMS here). The shared 220 µF electrolytic at the pack connector damps the ringing between the pack's lead inductance and the ceramics.
- **Start-up.** Both parts keep the output disconnected until they are enabled, so plugging in the pack charges only the input capacitors, not 128 µF of output capacitance. The SY2A29117 limits its current to about 1.5 A while its output is below the input. Starting the two rails a few milliseconds apart from the controller keeps the two soft starts from stacking up on the pack (our suggestion).
- **Frequencies.** The two converters run at about 400 kHz and 474 kHz. Neither has a sync input, so they are not locked together. Keep the two switch nodes apart on the board, each with its own tight input loop.
- **Shutdown current.** With both EN pins low the board draws 2.2 µA typical (10 µA maximum) from the SY2A29117 and up to 5 µA from the SY21225, plus whatever the pack's protection board takes. Neither output divider draws current then, because both outputs are disconnected.

## Board B: one AA NiMH cell to 2.8 V

![Board B, our own design: an SY7070B running a 2.8 V rail from one AA NiMH cell. EN is tied to VIN, so the converter is always on. Values are the datasheet's 4.7 µH and 10 µF input capacitor, with a larger output capacitor of our choice.](schematic:boost-guide-board-b.svg)

A small sensor node: a microcontroller and a radio that sleep most of the time and wake once a minute. For the calculations we take 8 µA asleep and 15 mA for 100 ms when awake, with radio peaks up to 25 mA (our load profile). An AA NiMH cell runs at about 1.2 V for most of its discharge and from about 1.4 V when freshly charged down to 1.0 V when empty (our assumption).

**Why one cell.** Two NiMH cells start at about 2.8 V when charged, which is the output voltage, and two fresh alkaline cells are above it. The datasheet doesn't say what the SY7070B does with the input above its output while enabled. One cell keeps it boosting all the time.

**Why EN goes to VIN.** If EN goes low, the SY7070B turns its bypass switch on and the output becomes the cell voltage, 1.0–1.4 V. That would brown out the microcontroller, not turn it off. So the converter has to stay on, and its own idle current (5.5 µA typical from VOUT, 0.5 µA from IN) is part of the budget. EN tied to VIN meets the datasheet's threshold of 0.75 × VIN below 1.6 V and, once running, is far below the EN maximum of VOUT + 0.3 V. The datasheet only draws EN going to an enable signal, so tying it to VIN to keep the part always on is our reading, as on the part page.

**Inductor and frequency.** The datasheet strongly recommends 4.7 µH, and its frequency equation, f = VIN × (VOUT − VIN) ÷ (VOUT × L × 200 mA), gives about 730 kHz at 1.2 V. We read the 200 mA as the peak-to-peak ripple, as the part page does, so the peak is the input current plus 100 mA.

**Capacitors.** 10 µF on the input, as in the datasheet. On the output, 22 µF of 6.3 V X5R instead of the minimum 10 µF, to hold the rail up through the radio bursts (our choice).

| Cell voltage | 1.0 V | 1.2 V | 1.4 V |
| --- | --- | --- | --- |
| Switching frequency (equation) | 684 kHz | 729 kHz | 745 kHz |
| Input current at 15 mA out (efficiency 87 / 89 / 90%, read between the datasheet's 0.9 V and 1.5 V curves) | 48 mA | 39 mA | 33 mA |
| Peak inductor current at 15 mA out | 148 mA | 139 mA | 133 mA |
| Most load at the 300 mA minimum limit (85 / 86 / 87%) | 61 mA | 74 mA | 87 mA |

A 25 mA radio peak at 1.0 V needs about 80 mA from the cell and peaks at about 180 mA, under the 300 mA minimum limit. So the load profile fits all the way down to an empty cell.

**Battery life.** At 1.2 V, taking 85% for converting the sleep current (our assumption: the datasheet's curves stop at 0.1 mA, where they read 79–87%):

| Part of the budget | From the cell |
| --- | --- |
| Asleep: 8 µA load plus the 5.5 µA idle current at 2.8 V, and 0.5 µA on IN | 37.6 µA, 99.8% of the time |
| Awake: 15 mA load at 89% | 39.3 mA, 0.17% of the time (65.5 µA on average) |
| Average | 103 µA |
| Of which the converter's own idle current | About 15% |
| Life from a 2000 mAh cell, before self-discharge | About 19,400 hours, 2.2 years |

A cell's self-discharge shortens that, and for an ordinary NiMH cell it can be the biggest drain at this load. That is why the BOM asks for a low-self-discharge type; check your cell's datasheet for its figure.

## Layout

These come from the three datasheets' layout rules, which the part pages give in full.

- **Keep the high-current loops small.** In a boost the pulsed current flows in the output loop: from the switch node through the rectifier into the BD (or VOUT) capacitor and back through PGND. Put CBD1, CBD2 and the SY7070B's COUT right at their pins.
- **Input capacitor at the IN or VIN pin**, with its own short return, for each converter.
- **Keep the LX copper small** and the feedback resistors and FB traces away from it.
- **Ground.** As much copper as possible on GND and PGND, ideally a plane. The two QFN parts on board A have no exposed pad; their heat goes out through the pins, so the copper around PGND matters.
- **SVIN and VCC capacitors** right at their pins, returned to SGND.
- **Bootstrap capacitors** straight from BS to LX, with no series resistor (both datasheets say so).
- **On board A**, put the two converters side by side with their switch nodes facing away from each other, and run the pack current to each one's input capacitor on its own trace or pour.

## Things to watch

- **None of this has been built.** The efficiencies, the capacitors' DC-bias losses and the load profile are our assumptions. Measure the rails, the inductor currents and the temperatures on a real board before relying on any number here.
- **Use the minimum of every current limit.** The SY2A29117's limit tolerance is given only at 120 kΩ, and the SY7070B's limit has no maximum. Both inductors on board A are chosen for the top of their limits.
- **The SY2A29117's output tops out at about 15 V.** Its OUT overvoltage trip can be as low as 15.5 V, so don't push it to 15 V without margin. The SY21225 is the part for 24 V.
- **The SY7070B's output can't be switched off.** EN low connects the battery to the load. If the load must really be off, add a load switch after it.
- **Reverse polarity.** Neither board protects against a pack or cell inserted backwards. On board A a reverse-protection MOSFET is the usual fix. On board B a series diode would cost a quarter of a 1.2 V cell, so use a holder that can only take the cell one way.
- **Check the pack's own limits.** A 2S pack's protection board sets the current it will deliver and the voltage at which it cuts off; board A's numbers assume 6.0 V at the bottom.
- **The KiCad symbols for the three parts are ours and not yet opened in KiCad**, as their part pages say.

## Related parts and recipes

- [SY2A29117 (SA22115) part page](site:parts/silergy/sy2a29117-sa22115/): the datasheet's typical application, worked at 3.3 V and 1.8 V to 8 V, and the battery monitor
- [SY21225 (SY7315) part page](site:parts/silergy/sy21225-sy7315/): the datasheet's 12 V, 3 A design, worked at 5 V and 4.5 V in
- [SY7070B part page](site:parts/silergy/sy7070b/): the datasheet's typical circuit, worked for one alkaline cell at 50 mA
- [Two-motor tank drive with two SY67134 H-bridges](site:recipes/sy67134-tank-drive/): another design of ours that uses the SY2A29117, boosting one Li-ion cell to 12 V
