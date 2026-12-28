---
title: "Two-motor tank drive with two SY67134 H-bridges (draft)"
kind: tutorial
category: Power / Motor Driver
summary: "A drive stage for a two-motor robot: one SY67134 H-bridge per brushed motor, a 1S Li-ion cell boosted to 12 V by an SY2A29117, and a 3.3 V LDO with a divider for the 0.5 V reference that sets a 1.0 A stall limit. 20 kHz PWM. Our own design, never built."
abstract: "A common design for hobbyists and professionals alike is a 2-wheeled robot. This will either have tank treads or 2 wheels with a free joint. Either way it is steered by driving its left and right motors at different speeds, requiring two motors with H-bridge drivers. This setup guide builds that drive stage from two SY67134 motor drivers. We will build the motor circuits as well as a power source and voltage reference for the board."
author: Robert Cecil
draft: true
stats:
  - { value: "1S Li-ion", label: "battery, 3.0–4.2 V at the board" }
  - { value: "12 V", label: "motor rail, from an SY2A29117 boost" }
  - { value: "2 × 1.0 A", label: "stall limit, one per motor" }
  - { value: "9.6 A", label: "most the cell supplies: both motors stalled, 3.0 V cell" }
schematic: sy67134-tank-drive-schematic.svg
schematic_caption: "Two SY67134 drivers, one per motor, redrawn from the datasheet's typical application with the values chosen in this guide. VM (the 12 V motor rail) and VREF (the reference voltage) are net flags: every flag with the same name is one net, and the power section below draws what drives them. IN1L and IN2L (left driver) and IN1R and IN2R (right driver) come from the controller. Values are ours: the datasheet's figure has none, apart from the limits on RSENSE (under 100 mΩ) and on CVM (10 µF ceramic) and CREF (at least 0.1 µF) from its pin table."
components:
  - ref: "U1, U2"
    part: "SY67134"
    description: "H-bridge motor driver for one brushed DC motor, SO8E (ordering code SY67134FCC, now sold as SY21634FCC). U1 drives the left motor and U2 the right"
    maker: "Silergy"
  - ref: "U3"
    part: "SY2A29117VPA"
    description: "Synchronous boost with an output disconnect switch, QFN3×4-15. Makes the 12 V motor rail VM from the cell. Silergy's product page also lists it as SA22115VPA"
    maker: "Silergy"
  - ref: "U4"
    part: "SA21340IAAT"
    description: "3.3 V LDO, 4–36 V in, ±2%, SOT23-5. Runs from VM and feeds only the VREF divider"
    maker: "Silergy"
  - ref: "M1, M2"
    part: "Brushed DC gear motor, 12 V (assumed)"
    description: "One per side. The current figures in this guide assume 0.8 A running and a 4 Ω winding, which is our assumption; the datasheet names no motor"
  - part: "1S Li-ion battery with a protection circuit"
    description: "One cell, 4.2 V full. It has to supply 10 A continuously and must cut itself off when empty, because the boost keeps running down to 1.2 V (see The battery). A protected pack, or a cell plus a 1S protection board rated 15 A or more (ours)"
  - ref: "J1"
    part: "Polarised battery connector, 15 A or more"
    description: "Keyed, so the cell can't go in backwards. An XT30 is one choice (ours)"
  - ref: "F1"
    part: "Fuse, 15 A"
    description: "In the battery's positive lead, next to J1 (ours)"
  - ref: "L1"
    part: "2.2 µH, saturation current 18 A or more, DCR 10 mΩ or less"
    description: "Boost inductor. The saturation current sits above the highest peak limit RILIM allows (17.9 A); the DCR limit is the datasheet's"
  - ref: "CIN"
    part: "2 × 22 µF, 10 V, X5R or better"
    description: "Boost input, close to the inductor and PGND. The datasheet asks for 10 µF; we double it for the 10 A input"
  - ref: "CSVIN"
    part: "2.2 µF, X5R or better"
    description: "SVIN to SGND, close to the pins (the datasheet's application text)"
  - ref: "CBS"
    part: "100 nF, X7R"
    description: "Bootstrap capacitor from BS to LX, with no series resistor (datasheet)"
  - ref: "CVCC"
    part: "1 µF, X7R"
    description: "VCC to SGND (datasheet)"
  - ref: "CBD, COUT"
    part: "22 µF and 2 × 22 µF, 25 V, X5R or better"
    description: "Boost output: CBD on BD, COUT on OUT. The datasheet asks for more than 44 µF of 25 V parts for the two"
  - ref: "RFB1, RFB2"
    part: "200 kΩ and 18.2 kΩ, 1%"
    description: "Feedback divider for 11.99 V. RFB2 returns to FGND, so the divider draws nothing in shutdown"
  - ref: "RILIM"
    part: "80.6 kΩ, 1%"
    description: "Sets the boost's peak switch current limit to 14.9 A typical (11.9–17.9 A at the datasheet's ±20%)"
  - ref: "CSS"
    part: "22 nF"
    description: "Soft start, 3.7 ms typical"
  - ref: "RZ, CZ"
    part: "47 kΩ and 22 nF"
    description: "Loop compensation on COMP. Starting values (ours, see The 12 V boost)"
  - ref: "REN"
    part: "1 MΩ"
    description: "EN to SGND, so the boost stays off while the controller is unpowered (the datasheet's layout notes)"
  - ref: "D1"
    part: "SMBJ13A"
    description: "TVS diode from VM to ground: 13 V standoff, 14.4–15.9 V breakdown. Catches energy the motors return (ours)"
    maker: "Littelfuse"
  - ref: "CLDO1, CLDO2"
    part: "1 µF, 25 V, X7R and 4.7 µF"
    description: "LDO input and output (the LDO datasheet asks for 1 µF X7R in and 4.7 µF low-ESR ceramic out)"
  - ref: "RREF1, RREF2"
    part: "5.62 kΩ and 1 kΩ, 1%"
    description: "Divider from the LDO's 3.3 V to VREF: 0.4985 V"
  - ref: "CVM1, CVM2"
    part: "10 µF, X5R or better, 25 V"
    description: "VM decoupling to GND, one per driver, as close to the VM and GND pins as possible. The pin table asks for 10 µF ceramic; the 25 V rating is ours"
  - ref: "CBULK1, CBULK2"
    part: "100 µF electrolytic, 25 V"
    description: "Bulk capacitor on VM, one per driver. The datasheet asks for a sufficient one and gives no value; 100 µF is ours, and it must carry at least 0.5 A rms of ripple at 20 kHz (see Supply capacitors)"
  - ref: "CREF1, CREF2"
    part: "0.1 µF ceramic"
    description: "VREF decoupling to GND, one per driver, close to the VREF pin. The datasheet asks for at least 0.1 µF"
  - ref: "RSENSE1, RSENSE2"
    part: "50 mΩ, 1%, 0.25 W"
    description: "Current-sense resistor from ISEN to ground, one per driver. The datasheet allows at most 100 mΩ; the rating is ours (about 55 mW at the limit)"
  - part: "Controller, 3.3 V logic"
    description: "Four outputs to IN1L, IN2L, IN1R and IN2R, each able to produce 20 kHz PWM, and one to the boost's EN. It has its own supply and shares ground with this board"
tags: [motor-driver, h-bridge, brushed-dc, tracked-robot, differential-drive, current-chopping, boost, one-cell-lithium, silergy, so8e, hypothetical, setup-guide]
---

## Design requirements

| What | The design |
| --- | --- |
| Motors | Two brushed DC gear motors, one per side. Assumed: 12 V, 0.8 A running, 4 Ω winding, which would draw about 2.7 A at stall without a limit (12 V ÷ (4 Ω + 0.5 Ω)). These current figures are our assumption |
| Battery | One Li-ion cell with its own protection circuit: 4.2 V full, designed down to 3.0 V at the board |
| Motor rail (VM) | 12 V from an SY2A29117 boost, shared by both drivers. The drivers take 5–32 V |
| Stall limit | 1.0 A per motor, typical (0.95–1.05 A with the driver's current-gain tolerance) |
| Reference | 0.5 V on both VREF pins, from a 3.3 V LDO and a divider |
| PWM | 20 kHz, on one logic input of each driver |
| Control logic | 3.3 V controller with its own supply: four PWM outputs and the boost's enable |
| Heat | At most 0.55 W per driver at the limit, and about 1.3 W of switch loss in the boost with both motors stalled on a 3.0 V cell |

> **About this guide.** This is a hypothetical design of our own. It is not a Silergy reference design, nothing in it was built or measured, and the motor is assumed. The power tree is modelled loosely on the [Moduleo](https://rhino9686.github.io/Moduleo/) tank robot, which boosts its battery to 12 V for two brushed motors (with a TPS61288; we use the SY2A29117). The figures come from the [SY67134](site:parts/silergy/sy67134-sy21634/), [SY2A29117](site:parts/silergy/sy2a29117/) and [SA21340IAAT](site:parts/silergy/sa21340iaat/) part pages. The SY67134 page is built from Silergy's datasheet for its current name, DS_SY21634 Rev 1.0 (2020), whose numbers match the Rev 0.9 note (2019) this guide was first written from. Everything else we calculated or chose is marked "ours".

## How it works

A two-motor robot turns by driving its sides at different speeds, or by running one forward and the other in reverse. That takes two independent H-bridges, so the motor circuit is two copies of the same channel. Each SY67134 holds the four N-channel switches of one H-bridge, a charge pump for the high-side gate drive, logic and protection. The motor sits between OUT1 and OUT2. The two channels share the motor rail and the reference voltage, and nothing else.

The power comes from one Li-ion cell. The SY2A29117 boosts it to 12 V for the motors, and a small 3.3 V regulator on that 12 V rail feeds a divider that sets the reference for both current limits. The controller has its own supply and only shares ground, the four logic lines and the boost's enable with this board.

![Power section: the 1S cell through a fuse into the SY2A29117 boost, which makes the 12 V motor rail VM, and the SA21340I LDO and divider that make VREF from VM. VM and VREF continue on the motor sheet above. Values and reference designators are ours.](schematic:sy67134-tank-drive-power-schematic.svg)

**Driving a channel** takes two logic inputs. The datasheet's truth table:

| IN1 | IN2 | OUT1 | OUT2 | Motor |
| --- | --- | --- | --- | --- |
| 0 | 0 | Z | Z | Coast |
| 0 | 1 | L | H | Reverse |
| 1 | 0 | H | L | Forward |
| 1 | 1 | L | L | Brake |

Either input can carry PWM up to 100 kHz. Speed control comes down to what the bridge does in the off part of each cycle: coast or brake. Here are the options that follow from the truth table (our reading; the datasheet shows the waveforms but doesn't compare them). **In the brake options the motor is driven while the PWM input is low**, so the duty you write is the inverse of the speed.

| Command | IN1 | IN2 | Motor is driven when | Off part of the cycle |
| --- | --- | --- | --- | --- |
| Forward, speed s, coast | PWM, duty s | Low | IN1 is high | Coast |
| Forward, speed s, brake | High | PWM, duty 1 − s | IN2 is low | Brake |
| Reverse, speed s, coast | Low | PWM, duty s | IN2 is high | Coast |
| Reverse, speed s, brake | PWM, duty 1 − s | High | IN1 is low | Brake |
| Hold (stop and resist turning) | High | High | Not driven | Brake |
| Free-wheel, or sleep | Low | Low | Not driven | Coast, standby after 1 ms |

Braking between pulses keeps the motor current circulating through the two low-side switches, while coasting sends it back into VM and lets it decay faster. Coasting is simpler to code because the duty equals the speed. We use brake: it keeps the returned current off the boosted rail (see The 12 V boost), at the price of an inverted duty in the firmware.

**The current limit.** Each driver measures its own motor current across a resistor from ISEN to ground. When the voltage on ISEN reaches VREF ÷ 10, the bridge decays for a fixed 24 µs and then drives again, so the current is held near **ICHOP = VREF ÷ (10 × RSENSE)**. Here that holds each motor near 1.0 A however hard it is stalled.

**Protection.** Overcurrent in the switches (3.65 A minimum, 4.5 A typical) turns all four off, and the part retries after 3 ms. Undervoltage lockout resets the logic when VM falls below the threshold, and thermal shutdown acts at about 165 °C. All three recover on their own. In normal use the chopping limit is the one that matters.

## The battery

A 1S cell keeps the robot simple to charge and pack, but everything the motors use comes out of 3–4.2 V. That means big currents on the battery side. We assume 88% boost efficiency (ours; the datasheet's graphs stop at 8 V out, where they show about 93% from 3.3 V):

| Load on the 12 V rail | Power | From a 4.2 V cell | From 3.6 V | From 3.0 V |
| --- | --- | --- | --- | --- |
| Both motors running (2 × 0.8 A) | 19.2 W | 5.2 A | 6.1 A | 7.3 A |
| Both stalled, typical limit (2 × 1.0 A) | 24.0 W | 6.5 A | 7.6 A | 9.1 A |
| Both stalled, highest limit (2 × 1.05 A) | 25.2 W | 6.8 A | 8.0 A | 9.6 A |

So pick the battery for about 10 A continuous:

- **A cell or pack rated for 10 A continuous or more.** A high-drain 18650 or 21700, or a 1S LiPo pack with enough C rating for its capacity. As a rough guide, a 3000 mAh cell drives both motors for about 30 minutes at the assumed running current (ours).
- **It must protect itself.** Once the SY2A29117 has started, it keeps running from inputs as low as 1.2 V, so it will happily drain a cell far past empty. Use a protected pack, or add a 1S protection board rated 15 A or more, so the cell disconnects at its own cut-off voltage.
- **Count the wiring.** The 3.0 V design point is at the board. At 9.6 A, every 50 mΩ of cell resistance, wire, fuse and connector costs about 0.5 V, so a tired cell reaches it sooner than its open-circuit voltage suggests. Use 18 AWG wire or heavier, and keep the leads short (ours).
- **Fuse and polarity.** F1 (15 A) sits in the positive lead right at J1. A keyed connector such as an XT30 handles reverse polarity; a series MOSFET would cost close to a watt at 10 A with only 3 V of gate drive.

Charging is left to an external charger.

## The 12 V boost

The SY2A29117 is a synchronous boost with a third switch on its output. That disconnect switch opens when the part is off, so VM really goes to 0 V, which a plain boost can't do: there the body diode always passes the battery through. It also limits the output to 3.3 A typical (3 A minimum), comfortably above the 2.1 A both stalled motors can draw, so a short on VM is capped too.

**Output voltage.** VOUT = 1 V × (1 + RFB1 ÷ RFB2). RFB1 = 200 kΩ (the datasheet's example) and RFB2 = 18.2 kΩ give 11.99 V, 11.81–12.17 V over the reference's tolerance.

**Inductor and peak limit.** At 3.0 V in and 12 V out the duty cycle is 0.75. The datasheet's 40% ripple rule gives 1.7 µH at 2.1 A out; we use 2.2 µH. The peak current limit has to sit above the highest inductor current, with its ±20% tolerance:

| Case (12 V out, 2.2 µH) | Input current | Ripple | Peak at 400 kHz | Peak at 320 kHz (lowest frequency) |
| --- | --- | --- | --- | --- |
| Running, 3.0 V | 7.3 A | 2.6 A p-p | 8.6 A | 8.9 A |
| Both stalled at the highest limit, 3.6 V | 8.0 A | 2.9 A p-p | 9.4 A | 9.8 A |
| Both stalled at the highest limit, 3.0 V | 9.6 A | 2.6 A p-p | 10.8 A | 11.2 A |

RILIM = 80.6 kΩ sets 14.9 A typical, the top of the range, which is 11.9 A at −20%. That clears the worst case by about 0.7 A. The inductor's saturation current has to clear the limit's +20% end, 17.9 A, so choose 18 A or more, with a DCR of 10 mΩ or less as the datasheet asks.

**Capacitors.** The input capacitors carry the inductor's ripple, 0.7–0.9 A rms across the cell's range, so we use two 22 µF parts where the datasheet asks for 10 µF. The output gets 22 µF on BD and 2 × 22 µF on OUT, all 25 V, which meets the datasheet's "more than 44 µF". The drivers' own 2 × 110 µF sit on the same rail.

**Soft start.** CSS = 22 nF gives 3.7 ms typical (2.4–7.3 ms with the charging current's tolerance). Charging all the capacitors on VM to 12 V in that time takes about 0.9 A, well under the output limit.

**Loop compensation.** The datasheet's procedure, run at 3.0 V in and 2.1 A out, puts the crossover at 5.2 kHz, a fifth of the right-half-plane zero (25.9 kHz). With the boost's 66 µF of ceramics alone, that asks for RZ = 64 kΩ and CZ = 5.9 nF. But ceramics lose capacitance at 12 V, and the drivers' 220 µF of electrolytics are on the rail as well, so the real crossover moves around a lot. We start lower, at **RZ = 47 kΩ and CZ = 22 nF**. That gives about 3.8 kHz with the ceramics alone and about 0.9 kHz with all the capacitors, which is stable either way. Check it with a load step on the bench.

**Enable.** EN turns the boost on above 0.9 V and off below 0.4 V, so a 3.3 V GPIO drives it directly. REN (1 MΩ) holds it off while the controller is unpowered, as the datasheet's layout notes ask when SVIN sits straight on a battery. Off, the board draws 2.2 µA typical from the cell. BAT goes to ground, which disables the backup-battery monitor and keeps the boost running.

**Energy the motors send back.** A boost only moves energy one way. When a motor brakes hard, reverses or coasts down, its current flows back into VM, the boost can't pass it to the cell, and the capacitors on VM charge up. That matters more here than with a battery on VM, because the boost's LX pin is rated only 18 V and LX swings up to the rail every cycle. Three things keep VM down:

- **Brake-style PWM.** The off part of each cycle brakes through the low-side switches, so the motor current never returns to VM in normal driving.
- **Stop before you reverse.** Have the firmware go through hold (both inputs high) for a moment before reversing a side that is moving fast. We'd start with 100 ms and shorten it on the bench.
- **D1, an SMBJ13A across VM.** Its 13 V standoff sits above the boost's 12.17 V maximum, and its breakdown starts at 14.4–15.9 V. At its rated 27.9 A pulse it clamps at 21.5 V, but at the 2 A or so a motor sends back, a straight line through those figures gives about 16.3 V (ours), under the 18 V LX rating. The boost's own overvoltage protection (15.5–18 V on OUT) stops it switching but doesn't absorb anything.

Measure VM during a full-speed reversal on the real robot (see the bring-up checklist).

## Set the current limit

The limit is set by two parts: RSENSE and the reference voltage on VREF.

**RSENSE = 50 mΩ.** The datasheet allows at most 100 mΩ and uses 50 mΩ in its own current-limit example. At the trip, ISEN sees only VREF ÷ 10 = 50 mV, far below the 0.3 V it is recommended to stay under. The resistor dissipates ICHOP² × RSENSE: 50 mW at 1.0 A and 55 mW at the highest limit, so a 0.25 W part has plenty of room.

**VREF = 0.5 V.** The datasheet gives the formula and a current gain of 9.5 to 10.5, so each limit can be 5% either side of typical before the tolerances of VREF and RSENSE:

| VREF | ISEN at the trip | Limit, typical gain (10) | Lowest (gain 10.5) | Highest (gain 9.5) |
| --- | --- | --- | --- | --- |
| 0.4 V | 40 mV | 0.80 A | 0.76 A | 0.84 A |
| **0.5 V** | **50 mV** | **1.00 A** | **0.95 A** | **1.05 A** |
| 0.6 V | 60 mV | 1.20 A | 1.14 A | 1.26 A |

Why 1.0 A: it is 1.25 times the assumed 0.8 A running current, which leaves some room for slopes and turns, and it keeps both stalled motors to about 9.6 A from an empty cell. At 1.2 A that would be about 11.5 A, too close to the boost's 11.9 A minimum peak limit once ripple is added. Pick your own limit from the motor's real running and stall currents, and rerun the battery table with it.

**Making the reference.** U4, an [SA21340IAAT](site:parts/silergy/sa21340iaat/), makes 3.3 V (±2%) from VM, and RREF1 and RREF2 divide it down. A user's test build used the same LDO with 4.53 kΩ over 1 kΩ for 0.6 V; for 0.5 V we use 5.62 kΩ over 1 kΩ:

| What | Value |
| --- | --- |
| VREF | 3.3 V × 1 ÷ 6.62 = 0.4985 V |
| Limit, typical | 0.4985 V ÷ (10 × 50 mΩ) = 1.00 A |
| Limit, worst case | 0.91–1.10 A (LDO ±2%, 1% divider resistors, gain 9.5–10.5, 1% RSENSE) |
| Source resistance | 5.62 kΩ ∥ 1 kΩ = 849 Ω |
| Divider current | 3.3 V ÷ 6.62 kΩ = 0.50 mA |
| LDO dissipation at 12 V in | about 4 mW, plus its 22 µA maximum quiescent current |

A few things follow from this:

- **Every millivolt on VREF moves the limit by 2 mA** (1 mV ÷ (10 × 50 mΩ)). The LDO's ±2% is ±10 mV, so ±20 mA, small next to the driver's own ±5% gain spread.
- **VREF input current isn't on the part page.** A few microamps into 849 Ω would move VREF by a few millivolts, under 1% of the limit. If in doubt, give each driver its own divider.
- **Each VREF pin has its own CREF** of at least 0.1 µF, close to the pin. With 849 Ω behind the two, VREF settles in about a millisecond.
- **Power-up is safe.** VREF trails VM by the LDO's soft start, and a low VREF only lowers the limit. The overcurrent protection (3.65 A minimum) doesn't depend on VREF, and the inputs' pull-downs keep both bridges coasting until the controller drives them.
- **The 3.3 V is not for the controller.** Running from 12 V, the LDO has room for only tens of milliamps more on its 210 °C/W package, and anything on that node shifts VREF. Leave it for the divider.

## Supply capacitors

The pin table asks for a 10 µF ceramic capacitor (CVM) from VM to GND and a sufficient electrolytic one (CBULK), with no value for the electrolytic. Each driver gets both, close to its own pins, so neither driver shares a capacitor that sits far away.

The bulk capacitor supplies the motor's current pulses. As a worst case, assume the boost gives nothing during the on part of a pulse at 50% duty and 20 kHz (25 µs). VM then falls by I × 25 µs ÷ C. With the ceramic in parallel and ignoring ESR (calculated):

| Bulk capacitance on VM (CBULK + CVM) | At 0.8 A | At 1.0 A | At 1.05 A |
| --- | --- | --- | --- |
| 57 µF (47 + 10) | 351 mV | 437 mV | 460 mV |
| 110 µF (100 + 10) | 182 mV | 227 mV | 239 mV |
| 230 µF (220 + 10) | 87 mV | 108 mV | 114 mV |

That's a bound, not a prediction: the boost does supply current during the pulse. With 100 µF at each driver the worst case is under a quarter of a volt.

**Ripple current.** With brake-style PWM, a driver's supply current is the motor current while it drives and nearly zero while it brakes, so the ripple is I × √(D × (1 − D)): 0.5 A rms per driver at 1.0 A and 50% duty, the worst duty. Coast-style PWM can nearly double that. At 20 kHz most of it goes through the electrolytic, because a 10 µF ceramic derated at 12 V is over 1 Ω there. So choose CBULK by its ripple-current rating at 20 kHz first and its capacitance second. A small surface-mount can may be rated below 0.5 A; a larger can, two in parallel, or a hybrid polymer part fixes that. Offsetting the two channels' PWM (see below) halves what the boost and the shared wiring see, not what each driver's own capacitors carry.

## Wire and drive the logic

The controller needs five pins: two per driver, plus the boost's EN. Because the brake commands put the PWM on IN2 for forward and on IN1 for reverse, **both inputs of each driver must be able to produce PWM**. Wire them as two timer channel pairs.

- **Levels.** A 3.3 V output is above the 1.5 V high threshold and the low state is below 0.5 V. The inputs have internal pull-downs (20–100 µA at 3.3 V), so an unconnected input reads low. The pin range is 0–5 V, 6 V absolute maximum.
- **Ground.** The controller has its own supply. Join the grounds at one point near the drivers, not through the boost's power ground. If the controller also runs off the same cell, give it its own wires from J1 so the boost's 10 A doesn't flow in its ground (ours).
- **Power-up.** Raise EN, then wait about 10 ms before the first motor command: up to 250 µs of enable delay, up to 7.3 ms of soft start, then up to 200 µs for each driver's charge pump (ours, from the datasheet figures).
- **Frequency: 20 kHz.** The part accepts up to 100 kHz, and 20 kHz is above hearing. The datasheet's 3 mA maximum supply current is stated for PWM below 30 kHz, so 20 kHz is inside the specified range. The period is 50 µs.
- **Offset the two channels.** Start the left and right PWM half a period apart (25 µs), so the two current pulses on VM don't line up.
- **Standby.** If both inputs of a driver stay low for more than 1 ms, it enters standby and draws under 15 µA. With the brake commands this only happens on a free-wheel command. For real idle, drop EN: the whole board then draws about 2 µA from the cell instead of about 4 mA with the boost running.
- **Duty floor.** The datasheet gives no minimum input pulse width, and the dead time is 500 ns at most (by design, not tested). We'd start with a floor of 5% (2.5 µs) and measure; below it, command a stop.
- **Steering.** Mix a throttle t and a turn r as left = t + r and right = t − r, limited to −1 to +1. A pivot turn is when one side is reversed. Remember to go through hold before a fast reversal (see The 12 V boost).

## Heat

**The drivers.** Each channel's heat comes from the motor current through one high-side and one low-side switch, which the datasheet gives only as a combined 500 mΩ maximum at 25 °C. The table uses I² × 500 mΩ and the 62 °C/W of the datasheet's two-layer board. It leaves out switching loss and the charge pump, and on-resistance rises with temperature, so treat it as a floor.

| Case | Current | Loss | Rise | Junction at 25 °C | At 60 °C | At 85 °C | Highest ambient for 125 °C |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Running | 0.80 A | 0.32 W | 20 °C | 45 °C | 80 °C | 105 °C | 105 °C |
| At the limit, lowest gain | 0.95 A | 0.45 W | 28 °C | 53 °C | 88 °C | 113 °C | 97 °C |
| At the limit, typical | 1.00 A | 0.50 W | 31 °C | 56 °C | 91 °C | 116 °C | 94 °C |
| At the limit, highest gain | 1.05 A | 0.55 W | 34 °C | 59 °C | 94 °C | 119 °C | 91 °C |

At 1.0 A a stalled motor stays under the 125 °C junction limit up to about 91 °C ambient.

**The boost.** Its switches are 10, 20 and 30 mΩ typical (no maximums given). Conduction loss in the package, against the datasheet's 32 °C/W, which is for Silergy's four-layer board:

| Case | Main + rectifier + disconnect | Rise |
| --- | --- | --- |
| Running, 3.6 V | 0.56 W | 18 °C |
| Both stalled at the highest limit, 3.6 V | 0.96 W | 31 °C |
| Both stalled at the highest limit, 3.0 V | 1.27 W | 41 °C |

The total loss at 88% efficiency is 2.6–3.4 W, but most of what isn't in that table goes into the inductor, the capacitors and the copper. On a two-layer board expect a higher rise than the table, so give the boost's PGND as much copper as you can.

## Bring-up checklist

Everything below is a plan, not a record: this design has not been built. The expected values are calculated.

1. **Bench supply instead of the cell.** Motors off, 3.6 V with a 1 A current limit on J1. With EN low the supply should read a few microamps.
2. **Rails.** Raise EN. VM should come up to 11.8–12.2 V within about 8 ms and VREF to about 0.5 V, and the supply should settle at about 4 mA.
3. **Truth table.** With no motor connected, drive each combination and check the outputs with a meter: forward (IN1 high, IN2 low) gives OUT1 high and OUT2 low, reverse the opposite, both high gives both low. Both low leaves the outputs floating.
4. **Motor spins the right way.** Connect the motors and raise the supply limit to 10 A, or move to the protected cell. Run each motor at 10%, 50% and 100% in both directions. If a side runs backwards, swap its OUT1 and OUT2 wires or invert it in firmware.
5. **Limit.** Hold a shaft stalled for a second or two. The bridge should chop: ISEN peaks around 50 mV on a scope (0.95–1.05 A).
6. **Low cell.** Set the bench supply to 3.0 V and stall both motors. VM should stay at 12 V and the supply should read about 9–10 A.
7. **Returned energy.** Run both motors at full speed and reverse them together, first with the hold step in the firmware and then without. Watch VM at the boost's OUT pin with a scope: it must stay under 16 V.
8. **Loop.** Step the load (start a motor) and watch VM: it should settle without ringing.
9. **PWM offset.** Look at the VM ripple with the two channels in phase and half a period apart.

## Layout

- **The boost first.** It moves 10 A on the battery side. Keep the loop from CBD through BD and PGND as small as you can, keep the LX copper small, and keep RFB1, RFB2 and the FB trace away from LX (Silergy's layout rules). Put CIN and the inductor tight against the part, and give PGND as much copper as the board allows, ideally a plane.
- **Battery leads.** Wide copper from J1 through F1 to CIN, and back to PGND. 10 A in 1 oz copper needs a pour, not a trace.
- **Keep the boost away from the drivers' sense and reference.** Its switching node and ground currents shouldn't run under RSENSE, VREF or the logic lines.
- **Ground the drivers' exposed pads** with as much copper as the board allows on both layers and vias under the pad. The 62 °C/W figure is for a two-layer board.
- **CVM at the pins.** The 10 µF ceramic right at VM and GND of each driver, with the bulk capacitor next to it.
- **CREF at the VREF pin,** at least 0.1 µF to ground.
- **RSENSE close to pin 7, returning straight to the driver's ground.** Any copper between pin 7 and the driver's ground adds to RSENSE: 5 mΩ on a 50 mΩ resistor moves the limit by 10%. A 3.3 mm ISEN trace 0.6 mm wide in 1 oz copper is about 2.7 mΩ, and the ground return adds perhaps 0.5–1 mΩ, which together move the limit about 6–7% (calculated). Put RSENSE within 1–2 mm of pin 7, widen the copper right after the pad, and take its low side straight to the exposed-pad vias.
- **D1 at the boost's output,** between OUT and PGND, so it clamps where the 18 V LX limit is.
- **Keep the two drivers apart,** and keep the VREF and logic traces away from OUT1, OUT2 and the motor wires. Keep motor wires short, with the connector near its driver.
- **Order the logic header IN2, IN1 for each driver.** That matches pins 2 and 3, so the traces run straight in.
- **Plan one crossing on a two-layer board.** With both drivers on one side, the VM feed and the second driver's IN and VREF lines have to cross once, so give them a via pair (from a user's test layout).

## Things to watch

- **Hypothetical.** Nothing here was built or measured, and no real motor was characterised. The 0.8 A running current and 4 Ω winding are our assumption; pick the limit from the real motor's numbers.
- **The cell has to protect itself.** The boost runs down to 1.2 V once started. Without a protection circuit it will over-discharge the cell.
- **10 A on the battery side.** Cell rating, connector, fuse, wire and copper all have to carry it. A weak cell sags under load and reaches the 3.0 V design point early.
- **VM must stay under about 16 V.** The boost's LX pin is rated 18 V. Brake-style PWM, a hold step before reversing and D1 keep it there; measure it.
- **Start-up needs 2.7 V.** The boost won't start from a cell below that, even though it keeps running lower.
- **Brake commands use the inverse of the speed.** In the brake options the motor is driven while the PWM input is low, so 80% duty means 20% speed. Test the zero and full-speed ends first.
- **No minimum pulse width in the datasheet.** The 5% floor is our guess.
- **The chopping limit is for stalls, not shorts.** A short on a driver's outputs is for its overcurrent protection (3.65 A minimum, then a 3 ms retry), and a short on VM for the boost's 3 A output limit.
- **The VREF input current isn't on the part page.** Check the datasheet before sharing one divider between two drivers.
- **The 25 V capacitors assume VM stays under the TVS clamp.** If you move to a higher rail or a different TVS, rerate everything on VM.
- **The boost's on-resistances are typical only,** so the heat figures are typical too.
- **Two names for one part.** Silergy now sells the SY67134 as SY21634FCC. Its datasheet, DS_SY21634 Rev 1.0 (2020), gives the same numbers as the Rev 0.9 note (2019) and adds an example at 24 V with a 100 µF 50 V electrolytic, a 2 V reference and a 0.1 Ω sense resistor (2 A).

## Documents and related parts

- [SY67134 part page](site:parts/silergy/sy67134-sy21634/): specifications, truth table, chopping-current and heat tables, and the datasheet's own typical application
- [SY2A29117 part page](site:parts/silergy/sy2a29117/): the boost, with its current limits, inductor and compensation equations, and worked examples at 8 V out
- [SA21340IAAT part page](site:parts/silergy/sa21340iaat/): the 3.3 V LDO behind the reference
- [SY67134 / SY21634FCC product page](https://www.silergy.com/productsview/SY21634FCC): Silergy's page for the part. Downloading the datasheet needs a MySilergy sign-in
- [TPS61288 part page](site:parts/texas-instruments/tps61288-tps61288l/): the boost the Moduleo robot uses for the same job
- [Moduleo](https://rhino9686.github.io/Moduleo/): the tank robot this power tree is loosely modelled on
- [SY2A58215 part page](site:parts/silergy/sy2a58215/): a 15 A automotive Silergy H-bridge driver for brushed motors, for comparison
