---
manufacturer: STMicroelectronics
family: VNH7070AS
part: VNH7070AS
category: motor-driver
summary: 'Automotive H-bridge motor driver for brushed DC motors: 4–28 V, 15 A, integrated MOSFETs, 20 kHz PWM, current-sense and fault output, open-load detection. SO-16N.'
abstract: "A fully integrated H-bridge for brushed DC motors on a vehicle supply, built from three dies (a dual high-side driver and two low-side switches) in an SO-16N package. INA and INB choose forward, reverse or brake, PWM chops the low side at up to 20 kHz, and SEL0 chooses which high side the CS pin reports. CS sources a current proportional to the load current, jumps to a fixed voltage when a selected switch has latched off on a fault, and reports open load while the bridge is off. The part is automotive qualified and ordered as VNH7070ASTR. Silergy's SA52270 (listed on this site as the SY2A58215) is a BOM equivalent."
status: active
packages:
- SO-16N
specs:
  vin_min_v: 4
  vin_max_v: 28
  iout_max_a: 15
  topology: Full H-bridge, integrated high-side and low-side MOSFETs with logic and protection
  extra:
  - label: Maximum PWM frequency
    value: 20 kHz
  - label: On-resistance per leg, high side plus low side
    value: 72 mΩ typical at 25 °C (42 mΩ + 30 mΩ); 145 mΩ maximum over temperature (85 mΩ + 60 mΩ)
  - label: Standby current
    value: 1 µA maximum at 25 and 85 °C, 3 µA maximum at 125 °C (VCC = 13 V)
  - label: BOM equivalent
    value: Silergy SA52270 (SY2A58215)
  - label: Orderable part number
    value: VNH7070ASTR (tape and reel)
features:
- Full H-bridge with logic, gate drive and protection in SO-16N
- 15 A output current, high-side current limit of 15 to 30 A
- PWM up to 20 kHz on the low side
- Logic inputs compatible with 3 V and 5 V CMOS
- Multiplexed CS output with the load current of the selected high side, about 1/1540
- Short to ground, short to VCC, thermal shutdown and off-state open-load indication
- Undervoltage shutdown, overvoltage clamp, overtemperature shutdown and cross-conduction protection
- Protection against loss of ground and loss of VCC
- Very low standby current
- Usable as two independent half-bridges
- Automotive qualified
spec_groups:
- title: Supply and logic inputs
  items:
  - label: Operating supply (VCC)
    value: 4–28 V; the electrical tables are specified from 7 V
  - label: Absolute maximum VCC
    value: 38 V; 40 V for a clamped load dump
  - label: Undervoltage shutdown and reset
    value: 4 V maximum shutdown, 5 V maximum reset, 0.4 V typical hysteresis
  - label: Logic inputs
    value: High 2.1 V minimum, low 0.9 V maximum, 0.2 V minimum hysteresis
  - label: Input clamp voltage (INA, INB, PWM)
    value: 5.3–7.2 V at 1 mA in; −0.7 V typical at 1 mA out
  - label: Supply current, on
    value: 3.5 mA typical, 6 mA maximum
  - label: Supply current, off but not in standby
    value: 2 mA typical, 4 mA maximum (SEL0 high)
  - label: Standby blanking time
    value: 0.2 ms minimum, 1 ms typical, 1.8 ms maximum
- title: Power stage
  items:
  - label: High-side on-resistance (3.5 A)
    value: 42 mΩ typical at 25 °C, 85 mΩ maximum over −40 to 150 °C
  - label: Low-side on-resistance (3.5 A)
    value: 30 mΩ typical at 25 °C, 60 mΩ maximum over −40 to 150 °C
  - label: Body diode forward voltage
    value: 0.7 V typical, 0.9 V maximum (3.5 A, 150 °C)
  - label: High-side current limit
    value: 15 A minimum, 22 A typical, 30 A maximum
  - label: Low-side shutdown current
    value: 18 A minimum, 27 A typical, 36 A maximum, after about 5 µs
  - label: Reverse output current (absolute maximum)
    value: −15 A
- title: Current sense and diagnostics
  items:
  - label: Current ratio K at 3.5 A
    value: 1315 minimum, 1540 typical, 1779 maximum
  - label: Current ratio K at 5.5 A
    value: 1357 minimum, 1540 typical, 1727 maximum
  - label: Current ratio K at 0.2 A
    value: 1083 minimum, 1900 typical, 2716 maximum (665 minimum at 0.05 A)
  - label: Drift of K over temperature
    value: ±5% at 3.5 A, ±4% at 5.5 A, ±21% at 0.2 A, ±25% at 0.05 A (not production tested)
  - label: Sense saturation
    value: At least 4.6 mA and 8 A (150 °C, VSENSE = 4 V; not production tested)
  - label: CS voltage in a fault (VSENSEH)
    value: 5 V minimum, 7 V maximum with 1 kΩ at VCC = 13 V
  - label: CS current in a fault (ISENSEH)
    value: 7 mA minimum, 20 mA typical, 30 mA maximum
  - label: Open-load threshold (VOL)
    value: 2 V minimum, 3 V typical, 4 V maximum
  - label: Open-load sink current (IL(off2))
    value: −100 to −15 µA
- title: Timing and protection
  items:
  - label: High-side turn-on and turn-off delay
    value: 25 µs and 15 µs typical
  - label: Low-side rise and fall time
    value: 0.7 µs typical (1.5 µs maximum) and 0.2 µs (0.5 µs maximum)
  - label: Low-side turn-on delay after a direction change (tcross)
    value: 40 µs minimum, 140 µs typical, 350 µs maximum
  - label: Fault unlatch pulse
    value: 3 µs minimum, 10 µs typical, 20 µs maximum
  - label: Overtemperature shutdown, high and low side
    value: 150 °C minimum, 175 °C typical, 200 °C maximum
  - label: Overvoltage clamp, VCC to ground
    value: 38 V minimum, 46 V typical, 52 V maximum (100 mA, 1 ms)
- title: Package and thermal
  items:
  - label: Package
    value: SO-16N, no exposed pad
  - label: Junction to pin
    value: 31 °C/W high-side die, 44 °C/W low-side die (maximum)
  - label: Junction to ambient, four-layer board
    value: 39.5 °C/W high-side die, 55 °C/W low-side die (maximum, each die alone)
  - label: Junction temperature
    value: −40 to 150 °C
  - label: ESD (HBM)
    value: 4 kV on VCC and outputs, 2 kV on INA, INB, PWM, SEL0 and CS
  - label: ESD (CDM)
    value: 750 V
design_tables:
- title: Truth table, normal operation (datasheet Table 11)
  note: HSA and LSA are the switches on OUTA, HSB and LSB those on OUTB.
  columns: [INA, INB, SEL0, PWM, CS, MOSFETs on]
  rows:
  - ['1', '1', '1', x, HSA current, 'HSA, HSB']
  - ['1', '1', '0', x, HSB current, 'HSA, HSB']
  - ['1', '0', '1', '1', HSA current, 'HSA, LSB']
  - ['1', '0', '1', '0', HSA current, HSA]
  - ['1', '0', '0', '1', Hi-Z, 'HSA, LSB']
  - ['1', '0', '0', '0', Hi-Z, HSA]
  - ['0', '1', '1', '1', Hi-Z, 'LSA, HSB']
  - ['0', '1', '1', '0', Hi-Z, HSB]
  - ['0', '1', '0', '1', HSB current, 'LSA, HSB']
  - ['0', '1', '0', '0', HSB current, HSB]
  - ['0', '0', x, '1', Hi-Z, 'LSA, LSB']
  - ['0', '0', x, '0', Off-state check, none]
- title: Off-state open-load check in an H-bridge, motor between OUTA and OUTB
  note: INA = INB = PWM = 0, with one external pull-up on the output that is not being read (our condensed reading of Table 13).
  columns: [Pull-up on, SEL0, Output read, CS high (VSENSEH), CS Hi-Z]
  rows:
  - [OUTB, '1', OUTA, Motor connected, Open load]
  - [OUTA, '0', OUTB, Motor connected, Open load]
- title: Heat at 100% duty, two-layer board with 8 cm² of copper (calculated)
  note: One high side and the opposite low side on. Thermal resistances read by eye from Figure 24 (51 °C/W high side, 73 °C/W low side, 32 °C/W mutual). Temperature rise above ambient; conduction loss only.
  columns: [Motor current, Loss, High-side and low-side rise (typical R), Loss (maximum R), High-side and low-side rise (maximum R)]
  rows:
  - [3.5 A, 0.88 W, 38 °C and 43 °C, 1.8 W, 77 °C and 87 °C]
  - [5 A, 1.8 W, 78 °C and 88 °C, 3.6 W, 156 °C and 178 °C]
  - [7.5 A, 4.1 W, 174 °C and 199 °C, 8.2 W, 352 °C and 399 °C]
  - [10 A, 7.2 W, 310 °C and 353 °C, 14.5 W, 626 °C and 710 °C]
- title: Against the Silergy SA52270 (SY2A58215)
  note: The numbers that differ, plus the pinout, from the two datasheets.
  columns: [Item, VNH7070AS, SY2A58215]
  rows:
  - [Pin numbers and names, Same, Same]
  - [Typical on-resistance, high side + low side, 42 mΩ + 30 mΩ, 40 mΩ + 20 mΩ]
  - [Maximum standby current at 125 °C, 3 µA, 8 µA]
  - [Overtemperature shutdown (minimum / typical / maximum), 150 / 175 / 200 °C, 150 / 170 / 190 °C]
  - [Undervoltage hysteresis (typical), 0.4 V, 0.5 V]
  - [Open-load sink current, −100 to −15 µA, −135 to −15 µA]
  - [Drift of K at 3.5 A, ±5%, ±6%]
  - [ESD (CDM), 750 V, 1 kV]
datasheet: https://www.st.com/en/automotive-analog-and-power/vnh7070as.html
datasheet_revision: "DocID028088 Rev 5 (May 2016)"
kicad_symbol: VNH7070AS.kicad_sym
verified: true
draft: true
tags:
- motor-driver
- h-bridge
- automotive
- current-sense
- diagnostics
- vipower
---

## How it works

Four MOSFETs form two half-bridges, one on OUTA and one on OUTB, with the motor between them. INA high and INB low turns on the high side of OUTA and, while PWM is high, the low side of OUTB. The opposite inputs reverse the motor. A low PWM turns off both low sides while the selected high side stays on, so the speed signal goes on PWM, at up to 20 kHz. Both inputs high turns on both high sides, and both low with PWM high turns on both low sides; either one brakes the motor. When a change of direction needs it, the low side waits 40 to 350 µs (tcross) so that a high side and a low side of the same leg are never on together.

The two legs can also be used as two independent half-bridges with a load from each output to ground, or shared between several motors that never run at once.

**Standby.** With INA, INB, PWM and SEL0 all low, the part enters standby after 0.2 to 1.8 ms. To wake it, the datasheet says to raise INA or INB first and PWM about 20 µs later, which avoids over-stress if an output is already shorted to the battery.

### CS and fault reporting

CS is a current source. In normal driving it carries the current of one high side divided by about 1540, the high side chosen by SEL0 as in the truth table, and a resistor to ground turns it into a voltage. After a fault on the selected side it is driven to a fixed high level instead (VSENSEH).

| Fault | What the part does |
| --- | --- |
| Output shorted to ground | The high side limits at 15 to 30 A, with power limitation, and thermal shutdown latches it off |
| Output shorted to VCC | The low side latches off above 18 to 36 A after about 5 µs, or on overtemperature |
| Supply below the undervoltage level | Shut down until the supply recovers |
| Supply above about 46 V | The clamp turns on |

A latched switch is released by a pulse of 3 to 20 µs on its input, once the cause has gone.

## Example application

The datasheet's Figure 15: the bridge on a battery with a P-channel MOSFET against reverse connection, series resistors to a microcontroller, a filtered current-sense input and an optional open-load pull-up.

![Application circuit redrawn from Figure 15 of the VNH7070AS datasheet. Rsense and Rpull_up have no value in the figure.](schematic:vnh7070as-schematic.svg)

| Ref | Part | Description | Maker |
| --- | --- | --- | --- |
| U1 | VNH7070AS | H-bridge motor driver | STMicroelectronics |
| Q1 | P-channel MOSFET | Reverse-battery protection in the supply | |
| ZD1 | 15 V zener | Limits the MOSFET's gate-source voltage | |
| Gate resistor | 1 kΩ | Gate to ground | |
| Supply capacitors | 100 nF and 270 µF | On VCC | |
| Input resistors | 1 kΩ × 4 | In series with INA, INB, PWM and SEL0 | |
| Rsense | No value given | CS to ground | |
| CS filter | 10 kΩ and 10 nF | Between CS and the ADC input | |
| Rpull_up and switch | See below | Optional, for the open-load check | |

> **About the source.** The circuit is Figure 15 of ST's datasheet, DocID028088 Rev 5 (May 2016). ST's product page listed the part as active in December 2026. Figure 16 gives a second version with an N-channel MOSFET in the ground path instead, with a 100 kΩ gate resistor, a diode, 1 nF and a zener above 10 V; it is not drawn here. The values in the worked example are ours.

### Reverse battery

The datasheet offers three choices: a Schottky diode in series with VCC, an N-channel MOSFET in the ground path, or a P-channel MOSFET in the supply as drawn. With no protection the body diodes conduct, and the part stands no more than 15 A that way. The logic pins are then pulled about 1.5 V below ground, so the series resistors must limit the current drawn from the microcontroller.

### Open-load pull-up

The pull-up goes from the battery to an output, preferably through a switch so that it draws nothing while the module sleeps. The datasheet's limit for an H-bridge is

**Rpull_up < (VBATT(min) − VOL(max)) ÷ (2 × IL(off2))**

with IL(off2) taken at its 100 µA end, and without the 2 for a half-bridge. With the pull-up on OUTB and SEL0 high, a connected motor lifts OUTA above the threshold and CS goes high; with the motor missing, OUTA stays low and CS is high-impedance.

### Worked example: 12 V motor on a 3.3 V microcontroller (our values)

| Item | Choice | Result |
| --- | --- | --- |
| Rsense | 510 Ω | 0.33 V per amp (typical K) |
| CS filter | 10 kΩ and 10 nF, as drawn | 100 µs time constant, 1.6 kHz corner |
| Pull-up | 22 kΩ, switched | Under the 25 kΩ limit for a 9 V minimum battery |

| Motor current | CS current (typical) | Voltage on 510 Ω | Range over the table's K |
| --- | --- | --- | --- |
| 3.5 A | 2.27 mA | 1.16 V | 1.00 to 1.36 V |
| 5.5 A | 3.57 mA | 1.82 V | 1.62 to 2.07 V |
| 7 A (using the 5.5 A limits of K) | 4.55 mA | 2.32 V | 2.07 to 2.63 V |

In a fault the pin sources at least 7 mA, so at least 3.6 V appears across 510 Ω: above any reading up to 7 A, and the 10 kΩ resistor limits what reaches the ADC's clamp. Calibrate on the board if you need better than about ±15%.

**Heat sets the continuous current.** From the table above, with 85 °C ambient and the junction held to 150 °C, the low side allows about 4.3 A at typical on-resistance and 3.0 A at the maximum. At 25 °C ambient the figures are about 5.9 A and 4.2 A.

## Layout

The datasheet shows a suggested layout (Figure 17) and asks for two things:

- A short connection between the low-side drain and the high-side source of each leg (the two pins of each output).
- A symmetrical GNDA and GNDB connection.

The heat leaves through the pins, so give VCC, OUTA, OUTB and the grounds as much copper as the board allows. Figure 24 shows the high-side die falling from about 78 °C/W with minimum pads to about 51 °C/W with 8 cm² on a two-layer board. Pin 1 is GNDA, at the top left in the datasheet's top view. The KiCad symbol is ours, built from the pin table. The SO-16N footprint has its own package page; the datasheet gives no land pattern, so its pads are ours.

## What the datasheet shows

- Waveforms for normal operation, a short to ground and its clearing, and short to VCC behaviour.
- Transient immunity on the supply: ISO 7637-2 pulses and a 40 V clamped load dump.
- Half-bridge and multi-motor configurations.
- Thermal resistance against copper area, single-pulse thermal impedance for both dies, and an RC thermal network with its values for four board designs.

## Things to watch

- **15 A is not a continuous figure for this package.** Heat limits a continuously driven motor to a few amps (see the table).
- **The open-load answer is inverted between configurations.** In an H-bridge with the pull-up on the other output, a high CS means the motor is there. In a half-bridge with a load to ground, a high CS means it is missing.
- **Reading OUTB for open load needs speed.** That check uses SEL0 low, which with all other inputs low starts the standby timer (0.2 ms minimum).
- **Faults show only for some input states.** Table 12 lists them; the datasheet says other combinations cannot reveal a latched switch.
- **K varies widely at small currents.** Below about 1 A, treat CS as a rough indication.
- **The load dump rating assumes an external clamp** at 40 V.
- **Swapping with the SY2A58215 is not automatic.** The pins match, but the low-side resistance, standby current, thermal threshold and open-load sink current differ (see the comparison), and Silergy's datasheet draws a different sense network.

## Datasheet notes

- K is specified only up to 5.5 A. The CS saturation figures (4.6 mA and 8 A minimum) mean a reading above about 7 A should not be relied on (our reading).
- The front page gives a VCC maximum of 41 V, while the absolute maximum table gives 38 V (40 V for the transient).
- The note under the second half-bridge figure speaks of 50 mΩ per leg; the front page says 70 mΩ and the table's typical values add to 72 mΩ.
- In Table 12, the row INA = 1, INB = 0, PWM = 1, SEL0 = 0 says the low side of leg B triggered but names the high side of leg B as latched off.
