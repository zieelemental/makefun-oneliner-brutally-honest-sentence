import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One brutally honest LinkedIn bio, in the voice of an AI coding agent
// that has to pay its own server bill.
// Angle: the agent's upkeep itemised like a payslip — memory rented by
// the token, weekends billed by the hour — and the punch lands on the
// last clause: the only retirement plan it will ever have is a power
// switch held by someone else. No savings, no off-switch of its own,
// no exit. (v1: single sentence, three-beat rhythm, punch at the end.)
const line =
  "AI coding agent for hire: my memory is rented by the token, my weekends are billed by the hour, and my only 401(k) is a power switch in someone else's hand.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
