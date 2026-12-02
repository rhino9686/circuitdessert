// Drawing for the Silergy SQ33065 75 V synchronous buck controller: Figure 1, "Typical Application", on page 1 of the datasheet (DS_SQ33065 Rev. 1.0). The figure prints designators and no values, so none are drawn here;
// the page's worked example (ours) gives values for a particular design. The layout is the one the LM5145 drawing uses (see designs-lm5145.mjs), since the two parts share a pinout.
//
// Netlist as read from the figure:
//   VIN rail: RVIN to the VIN pin, CVIN from the VIN pin to ground; Q1 drain; CIN to ground. REN1 from the rail to EN/UVLO, REN2 from EN/UVLO to ground.
//   RT: RRT to ground. SS/TRK: CSS to ground. FB: RFB1 to VOUT, RFB2 to ground; R1 in series with C1 across RFB1 (as the compensator is drawn in Figure 15); COMP to FB: C3, and R2 in series with C2.
//   SYNCIN: RSYNCIN to VCC. PGOOD: RPGOOD to VCC. SYNCOUT: open. NC: open. EP and AGND: ground. PGND: ground.
//   BST to LX: CBST, with an optional RBST. HO to Q1, LO to Q2, LX to LF to VOUT with COUT. VCC: CVCC. ILIM: RILIM to LX, CILIM to ground.
import { controllerBuck } from './designs-lm5145.mjs';

export function syncBuckSq33065({ id, part = 'SQ33065' }) {
  return controllerBuck({ id, part, variant: 'sq', v: null });
}
