---
title: "USB-C input protection and battery power mux"
kind: tutorial
category: Power / Input protection
summary: "Four small snippets for a battery-powered board with a USB-C port and no USB controller: 5.1 kΩ CC pull-downs for plain 5 V, a resettable fuse and TVS, reverse-polarity protection, and a P-MOSFET plus Schottky mux that hands the system rail between battery and USB. Never built."
abstract: "Most small battery gadgets need the same front end: a USB-C port that gets 5 V without a USB-PD controller, something between that port and the rest of the board for when a cable or charger misbehaves, protection against a battery or DC supply wired backwards, and a way to run the system from USB when it is plugged in and from the battery when it isn't. This recipe gives each of those as its own small circuit, so you can take the pieces you need. Each snippet comes with what its parts must be rated for and what goes wrong when they aren't. The last section works the numbers for one example board: a 1-cell Li-ion device that draws up to 200 mA and charges at 250 mA. The mux is the widely shared P-MOSFET and Schottky circuit (a magmabow.com diagram is a common version); the analysis of its switchover, and the change from a 47 kΩ to a 10 kΩ gate pull-down, are ours. Nothing here has been built or measured."
author: Robert Cecil
draft: true
stats:
  - { value: "5 V, default USB current", label: "USB-C input, no controller IC" }
  - { value: "4", label: "independent circuit snippets" }
  - { value: "3.0–5.2 V", label: "system rail in the worked example" }
  - { value: "P-MOSFET + Schottky", label: "battery and USB mux" }
components:
  - ref: "J1"
    part: "USB-C receptacle"
    description: "A power-only (6-pin) or USB 2.0 (16-pin) receptacle. Both need CC1 and CC2 brought out to separate pads"
  - ref: "R1, R2"
    part: "5.1 kΩ, 1%"
    description: "Rd pull-downs, one on CC1 and one on CC2. Never share one resistor between the two pins"
  - ref: "F1"
    part: "PTC resettable fuse, 0.75 A hold, about 1.5 A trip, 6 V or more, 1206"
    description: "Fault protection in VBUS. Hold current above the board's total input current with margin for temperature; see Fuse and TVS"
  - ref: "D1"
    part: "SMAJ5.0A or similar"
    description: "Unidirectional TVS, 5 V standoff, 400 W (SMA). Breakdown 6.4 V minimum, clamps at up to 9.2 V at its 43.5 A rated pulse. Cathode on VBUS_P"
  - ref: "C1"
    part: "4.7 µF, 10 V or more, X5R or better"
    description: "Local capacitance on VBUS_P. Keep the total capacitance on VBUS (C1 plus the charger's input capacitor) at 10 µF or less"
  - ref: "U1"
    part: "1-cell Li-ion linear charger and cell protection"
    description: "For example a TP4056 charger with a DW01A protection circuit, as in the source diagram. Set its charge current so that charge current plus system current fits the USB budget"
  - ref: "BT1"
    part: "1-cell Li-ion or Li-polymer cell, with a polarised connector"
    description: "A keyed connector is the reverse-polarity protection for the cell; see Reverse polarity"
  - ref: "Q2"
    part: "DMP2045U (Diodes), P-channel MOSFET, −20 V, SOT-23"
    description: "Battery side of the mux. What matters: RDS(on) specified at VGS = −2.5 V or lower, |VGS(th)| at most 1 V, VGS rating ±8 V or more. The source diagram's DMG3415U is not recommended for new designs; its datasheet names the DMP2045U as the replacement"
  - ref: "D2"
    part: "Schottky diode, 1–2 A, 20 V or more"
    description: "USB side of the mux. Pick it for low reverse leakage at your highest temperature as well as low forward voltage, and don't oversize it; see The power mux"
  - ref: "R3"
    part: "10 kΩ"
    description: "Pull-down on VBUS_P, which is also Q2's gate. The source diagram suggests 47 kΩ; see The power mux for why we use 10 kΩ"
  - ref: "C2"
    part: "10 µF, 10 V or more, X5R or better"
    description: "On VSYS, at the regulator input"
  - ref: "D3"
    part: "Schottky diode"
    description: "Reverse-polarity option (a). Rated for the full load current and the largest reverse voltage the input can see"
  - ref: "Q3"
    part: "DMP2045U (Diodes) or another P-channel MOSFET"
    description: "Reverse-polarity option (b). VDS rating above the largest reverse voltage; RDS(on) specified at the lowest input voltage. The DMP2045U covers inputs up to its −20 V rating (with DZ above 8 V); the AO3401A (−30 V, ±12 V gate, specified down to −2.5 V) suits 12 V inputs without DZ"
  - ref: "RG"
    part: "100 kΩ"
    description: "Gate resistor for Q3. Use a few tens of kilohms instead when Q3 has an ESD-protected gate and the input sits near the bottom of its RDS(on) table; see Reverse polarity"
  - ref: "DZ"
    part: "Zener diode, below Q3's VGS rating (5.6 V for a ±8 V part)"
    description: "Only when the input can exceed Q3's gate-source rating"
tags: [usb-c, input-protection, ptc-fuse, tvs, reverse-polarity, power-mux, p-mosfet, schottky, li-ion, one-cell-lithium, hypothetical, setup-guide]
---

## Design requirements

| What | This recipe |
| --- | --- |
| Input | USB-C, 5 V only, no USB-PD and no CC controller. VBUS is 4.75–5.5 V at the source; a weak port or a long cable can bring it to about 4.4 V at the board |
| Input current | Default USB current (500 mA on USB 2.0) unless you read CC to find out what the source offers; see USB-C as a plain 5 V sink |
| Battery | One Li-ion or Li-polymer cell, 3.0–4.2 V, with its own charger and protection circuit |
| System rail | VSYS: from USB through a Schottky when plugged in, from the battery through a P-MOSFET when not. It feeds a 3.3 V regulator |
| Protection | A resettable fuse and a TVS on VBUS; a keyed battery connector; a P-MOSFET or Schottky on any DC input that can be connected backwards |
| Worked example | System load up to 200 mA, charge current 250 mA, so 450 mA from VBUS at most |

The four snippets connect through named nets: J1's VBUS goes into the fuse and TVS, whose output VBUS_P feeds the mux and the charger. Take only the snippets you need. The values are ours, chosen for the worked example at the bottom of the page.

## USB-C as a plain 5 V sink

![J1 with one 5.1 kΩ pull-down per CC pin. With these two resistors, a USB-C source turns on VBUS at 5 V. D+ and D− are not drawn; wire them to your USB device if the board has one. Our drawing.](schematic:usb-input-cc-sink.svg)

A USB-C source keeps VBUS at 0 V until something is attached. It decides that a sink is there by looking at the CC pins. When nothing is attached, VBUS must be 0 V (vSafe0V), and 5 V is applied only once the source sees a sink by monitoring the voltage on the CC pin. A board with a USB-C receptacle and no resistors on CC gets power from a USB-A to USB-C cable (which puts 5 V on VBUS regardless) but nothing from a USB-C charger or laptop.

The sink announces itself with a pull-down on each CC pin. The sink's Rd is fixed at 5.1 kΩ, and each CC pin gets its own distinct 5.1 kΩ, and it matters that they are distinct. Tying CC1 and CC2 to one resistor works with ordinary cables and fails with e-marked ones: the Raspberry Pi 4 put a single 5.1 kΩ resistor on both pins, so 5 A e-marked cables and power adapters saw it as an audio device and refused to provide power. Use two resistors.

**How much current you may draw.** The source tells the sink what it can supply through the pull-up it puts on CC. A source pulled up to 5 V uses 56 kΩ for default USB power, 22 kΩ for 1.5 A and 10 kΩ for 3.0 A. With bare resistors on CC and nothing reading them, the board can't tell which one it has, so the safe budget is default USB current: 500 mA from a USB 2.0 port. That is why the worked example keeps charge current plus system current under 500 mA.

> **Reading CC with an ADC.** If the board has a microcontroller, it can measure the voltage on each CC pin and find out what the source offers. Each pin sits at the junction of the source's pull-up and your 5.1 kΩ. As an example of where the boundaries fall, TI's TPS25730 sink controller uses a Default/1.5 A threshold of 0.63–0.69 V rising and a 1.5 A/3.0 A threshold of 1.22–1.3 V rising. Below about 0.66 V means default current, between that and about 1.25 V means 1.5 A, above means 3.0 A. Only one CC pin carries the signal; the other reads 0 V, so measure both and take the higher. Connect the ADC straight to the pins (a high-impedance input, no extra pull-up or divider), and keep it within the ADC's own input range. A 1.5 A or 3.0 A source lets you raise the charge current in firmware.

## Fuse and TVS

![F1 and D1 between the connector and the rest of the board. C1 is the local capacitance on the protected net VBUS_P. Our drawing.](schematic:usb-input-fuse-tvs.svg)

The fuse goes first, then the TVS, so that anything the TVS has to absorb for long enough also flows through the fuse.

**The TVS (D1)** handles fast events: ESD from a finger on the connector, and the spikes that come with hot-plugging a cable. It must stay out of the way at the highest normal VBUS and clamp below what the parts behind it survive. A 5 V-standoff part such as the SMAJ5.0A has a 5 V reverse standoff voltage, a 6.4 V minimum breakdown voltage, a 9.2 V maximum clamping voltage at 43.5 A (10/1000 µs) and 400 W peak pulse power. Two consequences:

- Since VBUS may legitimately reach 5.5 V, the TVS can sit slightly above its standoff voltage in normal use. Some versions list 800 µA of reverse leakage at the standoff voltage; that comes from USB, not the battery, so it costs nothing in battery life, but don't put a part with that leakage on the battery side.
- At its rated pulse the clamp reaches 9.2 V. Everything on VBUS_P, and on VSYS through D2, sees that briefly: check the absolute maximum input of the charger and of the 3.3 V regulator. Smaller events clamp lower; the 9.2 V is the worst case at the rated current.

**The fuse (F1)** handles faults that last: a short behind it, a failed part, or a TVS conducting into a sustained overvoltage. A PTC resettable fuse heats up and goes high-resistance when its current passes the trip level, and recovers once the fault is removed and it cools. Choose the hold current above the board's normal total input current, with margin, because the hold current falls as the part gets warmer. For the 450 mA example, 0.75 A hold with about 1.5 A trip in a 1206 is a common choice. A PTC is not a current limit: it carries anything below trip indefinitely, so it doesn't enforce the 500 mA USB budget. Its resistance also costs headroom; check its datasheet's maximum resistance (the worked example assumes 0.2 Ω).

> **A TVS and a fuse together form a crowbar, and that only works if the fuse wins.** If a broken or non-compliant charger puts, say, 12 V on VBUS, the TVS conducts hard and the fuse has to trip before the TVS overheats. A PTC takes time to trip. A 400 W rating is for a millisecond pulse, not seconds. If the board must survive a wrong charger, add an overvoltage switch after the connector, such as the [SY6884 (SY20827)](site:parts/silergy/sy6884-sy20827/), which opens within 100 ns when its input passes a threshold and is rated to 28 V.

**A reversed supply on VBUS.** A USB-C plug can go in either way up, so the connector itself can't reverse the polarity; only a miswired cable or adapter can. The unidirectional TVS already covers that case: with VBUS negative, D1 conducts in its forward direction, holding VBUS_P to about one diode drop below ground, and the fuse trips if the source keeps pushing current. Vishay's SMAJ5.0A lists a 40 A maximum forward surge current (IFSM); check your part's rating against what the fuse lets through before it trips (our reasoning; not tested).

**Data lines.** If D+ and D− are used, they need their own low-capacitance ESD protection, separate from D1. The site's [SY205221DWC (SYT02U05DWC)](site:parts/silergy/sy205221dwc-syt02u05dwc/) is one: a 5.5 V working, 0.5 pF diode for one line.

## Reverse polarity

![Two ways to block a reversed DC input. (a) A series Schottky D3. (b) A P-MOSFET Q3 in the supply line, drain toward the input, source toward the load, so its body diode points from input to load; RG ties the gate to ground and the optional Zener DZ clamps the gate-source voltage. Our drawing.](schematic:usb-input-reverse-polarity.svg)

These go on any input that can be connected backwards: a barrel jack, screw terminals, a battery holder for primary cells. They are not needed on the USB-C input (see above).

**(a) Series Schottky.** One part. When the input is reversed, D3 is reverse-biased and nothing flows except its leakage. The cost is its forward voltage at full current, all the time: at an assumed 0.4 V and 1 A it wastes 0.4 W and 0.4 V of headroom, which on a 3 V input is more than 10% of the supply. Rate it for the full load current and for the largest reverse voltage the input can see. It's the right answer when the current is small or the headroom doesn't matter.

**(b) High-side P-MOSFET.** At power-up the body diode conducts first, pulling the source up to about one diode drop below the input. The gate is at ground, so VGS ≈ −VIN and the FET turns on, shorting out its own body diode. With the input reversed, the body diode is reverse-biased and VGS is about 0 V, so the FET stays off and blocks. The loss becomes I² × RDS(on): with 50 mΩ at 1 A, 50 mW and 50 mV instead of 0.4 W and 0.4 V.

Three ratings decide the part:

- **VDS** must be above the largest reverse voltage the input can see, plus margin.
- **RDS(on) at the lowest input voltage.** The FET only gets VGS = −VIN, so for two AA cells near the end of their life, RDS(on) must be specified at −1.8 V or lower. The [DMP2045U](site:parts/diodes-incorporated/dmp2045u/), for example, is rated 90 mΩ maximum at VGS = −1.8 V, 58 mΩ at −2.5 V and 45 mΩ at −4.5 V.
- **VGS.** That part is rated ±8 V gate-source; the [AO3401A](site:parts/alpha-omega-semiconductor/ao3401a/) is rated ±12 V and −30 V, at the cost of no rating below −2.5 V of gate drive. Above that input, add DZ (5.6 V here) so that the gate never goes more than 5.6 V below the source. RG then limits the Zener current: (12 V − 5.6 V) ÷ 100 kΩ = 64 µA from a 12 V input, which is also what this protection costs in standby.
- **Gate leakage.** Parts with an ESD-protected gate, the DMP2045U among them, leak through the protection diode: up to ±10 µA at ±8 V on its datasheet. That current flows through RG and takes I × RG off the gate drive, up to 1 V with 100 kΩ at the rated worst case. The datasheet gives no figure at lower gate voltages, where it is likely much smaller (our expectation). If the input sits near −1.8 V, use 10–47 kΩ for RG; the Zener current at 12 V then rises to 0.14–0.64 mA.

A third option, not drawn: an N-MOSFET in the ground return, drain toward the connector's ground pin, source to the board's ground, gate to the positive input through a resistor. N-channel parts have lower RDS(on) for the money, but the board's ground is then separated from the connector's ground by the FET, which matters if anything else (a shield, a second connector) is grounded through the connector.

> **A rechargeable cell is different: use a polarised connector.** Either FET circuit protects the charger and the system from a reversed cell only while USB is unplugged. With USB in, the charger drives its BAT pin, the FET's source sits at the charger's output, and VGS becomes about −4 V: the FET turns on and the charger pushes current into the reversed cell. A keyed connector (a 2-pin JST PH, for example) is the protection that works here. Note that Q2 in the mux below already keeps a reversed cell off VSYS when USB is unplugged (VGS ≈ 0 V and its body diode is reverse-biased), but the charger's BAT pin still sees the reversed cell. (Our analysis.)

## The power mux

![The mux. With USB present, VBUS_P drives Q2's gate high and turns it off, and the system runs from USB through D2 while U1 charges the cell. With USB absent, R3 pulls the gate to ground, Q2 turns on and the battery feeds VSYS. Q2's drain is on the battery and its source on VSYS, so its body diode points from the battery to the system. Our drawing, after the widely shared magmabow.com circuit, with a 10 kΩ R3 in place of its 47 kΩ.](schematic:usb-input-battery-mux.svg)

**Why a mux at all.** If the system hangs directly on the cell while a linear charger charges it, the charger sees the system's current as charge current. It may never see the current fall to its termination level, so it keeps the cell at full voltage or runs into its safety timer, and in constant-current mode the system steals part of the charge current. With the mux, the charger sees only the cell while USB is in, and the system runs from USB. (This is our explanation of why the arrangement helps; check your charger's datasheet for how it terminates.)

**USB present.** VBUS_P is about 5 V. D2 conducts, so VSYS = VBUS_P − VF(D2). Q2's gate is at VBUS_P and its source at VSYS, so VGS = +VF(D2): positive, and a P-channel FET with a positive VGS is off. Q2's body diode is reverse-biased as long as VSYS is above VBAT, which it is with a healthy USB supply (4.26 V against a full 4.2 V cell in the worked example). With a weak supply VSYS can fall slightly below a full cell, but not by enough to turn on the body diode, so the battery stays out of it.

**USB absent.** R3 pulls VBUS_P, and with it Q2's gate, to ground. VGS = −VBAT, between −3.0 V and −4.2 V, so Q2 is fully on, and the battery feeds VSYS through RDS(on) alone: 0.2 A × 58 mΩ = 12 mV with the DMP2045U. D2 is reverse-biased by VSYS and blocks current from flowing back into the USB connector.

**Why 10 kΩ rather than 47 kΩ for R3.** R3 sets the gate voltage when USB is absent, and D2's reverse leakage flows into it. Leakage from VSYS through D2 into R3 lifts the gate by I_R × R3. Schottky leakage rises steeply with temperature and with die size. As an illustration, with 50 µA of leakage (a hot, generously sized Schottky; check your part's curve), 47 kΩ puts 2.35 V on the gate: from an empty 3.0 V cell that leaves VGS = −0.65 V, below the 1 V maximum threshold, so Q2 may be off and the load runs through its body diode. With 10 kΩ the same leakage gives 0.5 V and VGS = −2.5 V, where RDS(on) is specified. The cost is 0.5 mA from USB while it is plugged in. This is also why the Schottky should be sized for the current it carries (1–2 A here), not oversized: the source diagram's MBR540 is a 5 A part.

> **The switchover is not seamless; when USB is pulled, VSYS drops by a diode drop for tens of milliseconds.** This is our analysis, not a measurement. When the cable comes out, the load drains the capacitance on VSYS and VBUS_P within microseconds until Q2's body diode starts conducting, which holds VSYS at about VBAT − 0.7 V. (The DMP2045U's body diode is specified at 0.7 V typical and 1.2 V maximum at 1 A; at 200 mA it drops less, but a worst-case part can drop more than our 0.7 V.) VBUS_P stops at about VSYS plus D2's small-current drop, which keeps Q2's gate near its source, so Q2 stays off. Only R3 (plus the charger's own input current) discharges VBUS_P, with a time constant R3 × C_VBUS. Q2 turns on once the gate is about 1 V below VSYS. With 9.4 µF on VBUS_P (C1 plus an assumed 4.7 µF at the charger input) and a 3.7 V cell, the gate has to fall from about 3.0 V to 2.0 V, which takes about 0.4 × R3 × C: roughly 40 ms with 10 kΩ and 180 ms with 47 kΩ. During that time the system runs about 0.7 V below the battery voltage, 3.0 V from a 3.7 V cell, and the body diode dissipates about 0.7 V × the load current.

What that means for the design:

- A 3.3 V LDO on VSYS drops out during the switchover for any cell voltage below about 4 V plus its dropout. If the processor's brown-out detector is set near 3.0 V, it may reset when USB is unplugged. Bigger capacitors don't fix this, because VSYS doesn't collapse; it sits one diode drop low.
- A buck-boost converter on VSYS rides through it, since it regulates from anywhere in its input range. The [TPS63020](site:parts/texas-instruments/tps63020/) takes 1.8 V to 5.5 V in, and its TPS63021 version has a fixed 3.3 V output. Check its 5.5 V input limit against the TVS clamp (see Fuse and TVS).
- A smaller R3 shortens the gap: 2.2 kΩ gives about 9 ms at a cost of 2.3 mA from USB.
- A further option we have not built: feed Q2's gate from VBUS_P through a small-signal Schottky with its own pull-down, so the gate node carries only Q2's gate capacitance and falls in microseconds. It works only if that diode's drop stays below D2's at the system current, so that Q2 stays off while USB is in; verify it on the bench.

When USB is plugged in, the handover runs the other way and is quick: as VBUS_P rises past VBAT, Q2 turns off and D2 takes over within the rise time of VBUS, a few milliseconds at most. The capacitance on VSYS only has to charge from the battery voltage up to the USB level, so it adds little inrush current; C1 and the charger's input capacitor are what the USB source sees at attach.

## Worked example: 1-cell board, 200 mA system, 250 mA charge

Every number here is our arithmetic. We assumed 0.2 Ω for the PTC, 0.4 V for D2 at 200 mA, 0.7 V for Q2's body diode, and the DMP2045U's 58 mΩ maximum RDS(on) at VGS = −2.5 V for Q2. Replace them with your parts' datasheet values.

| Quantity | Value |
| --- | --- |
| Current from VBUS | 200 mA system + 250 mA charge = 450 mA, inside the 500 mA default USB budget |
| PTC drop at 450 mA | 0.09 V |
| VSYS on USB, 4.75 V source | 4.75 − 0.09 − 0.4 = 4.26 V |
| VSYS on USB, weak source (4.4 V at the board) | 3.91 V |
| VSYS on USB, 5.5 V source | about 5.0–5.1 V (D2 drops less at light load; take 5.2 V as the top) |
| VSYS on battery | 3.0–4.2 V, less 12 mV across Q2 at 200 mA |
| Q2 VGS on USB / on battery | +0.4 V (off) / −3.0 to −4.2 V (on) |
| Q2 dissipation on battery | 0.2² × 0.058 = 2.3 mW |
| D2 dissipation on USB | 0.4 V × 0.2 A = 80 mW |
| R3 current from USB | 0.5 mA |
| Gate lift from D2 leakage, 50 µA (illustration) | 0.5 V with 10 kΩ, 2.35 V with 47 kΩ |
| Switchover gap after unplugging, 3.7 V cell, 9.4 µF on VBUS_P | about 40 ms with 10 kΩ, 180 ms with 47 kΩ |
| VSYS during the gap | about 3.0 V from a 3.7 V cell |
| Body-diode dissipation during the gap | about 0.14 W for tens of milliseconds |
| Total capacitance on VBUS at attach | 9.4 µF, within the 10 µF limit |
| TVS clamp at its rated pulse | 9.2 V on VBUS_P, briefly passed to VSYS through D2 |

> **The 3.3 V rail on battery.** VSYS spans 3.0–5.2 V. An LDO with 200 mV of dropout at 200 mA holds 3.3 V only while the cell is above 3.5 V, which leaves a useful part of the cell's capacity unused, and it drops out during the switchover described above. If the 3.3 V rail has to hold across the whole cell, use a buck-boost.

## Layout notes

- Put D1 right at the connector, with a short, wide path from its anode to the connector's ground pins. A TVS works through the inductance of its own connections; a long trace adds volts at ESD edge rates.
- Put R1 and R2 near the connector. Nothing else connects to CC unless you read it with an ADC.
- Give the battery path (BT1 to Q2 to VSYS) and the USB path (D2 to VSYS) traces sized for the load current; the body-diode transient adds heat to Q2 for tens of milliseconds at every unplug.
- Keep D2 away from heat sources: its leakage, and with it Q2's gate voltage when USB is absent, rises with temperature.
- C2 belongs at the regulator's input pin, not at the mux.

## Bring-up checklist

1. With no battery, plug in a USB-C to USB-C cable from a USB-C charger. VBUS must come up; if it doesn't, check R1 and R2. Repeat with an e-marked cable if you have one.
2. Measure VSYS on USB with the system running: expect VBUS minus about 0.5 V.
3. Fit the battery, unplug USB, and check VSYS ≈ VBAT. Measure Q2's VGS: it should be close to −VBAT. A few hundred millivolts less than that is D2's leakage lifting the gate.
4. Plug and unplug USB with an oscilloscope on VSYS and on Q2's gate. Measure the dip and how long it lasts; compare with the estimate above and decide whether R3 needs to be smaller.
5. Heat D2 with a hot-air gun (carefully) with USB unplugged and watch Q2's gate voltage climb. If it gets within about 1 V of VBAT, lower R3 or choose a lower-leakage diode.
6. Check charge termination with the system running from USB: the charger should finish and stop, since it sees only the cell.
