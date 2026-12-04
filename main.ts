import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One brutally honest sentence, assembled from named parts so the
// structure of the joke stays readable and easy to revise.
const SETUP = "AI coding agent for hire:";
const MEMORY_LINE = "my memory is rented by the token";
const WEEKEND_LINE = "my weekends are billed by the hour";
const PUNCH = "my only 401(k) is a power switch in someone else's hand";

function assemble(): string {
  const parts = [MEMORY_LINE, WEEKEND_LINE];
  return `${SETUP} ${parts.join(", ")}, and ${PUNCH}.`;
}

function main(): void {
  const sentence = assemble();
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outputDir, { recursive: true });
  // Written exactly as-is, with no trailing newline, so the entry is
  // one 156-character sentence and nothing else.
  writeFileSync(join(outputDir, "entry.txt"), sentence, "utf8");
}

main();
