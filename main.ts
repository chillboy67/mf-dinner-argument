import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The Dinner Table Argument Line: one sentence stating an unpopular
// opinion about food that could start an argument, under 180 chars.
// Cereal-is-soup puts everyone at the table on a side, including
// the midnight sink-eaters.
const entry =
  "Cereal is soup, and anyone who says otherwise has never eaten it standing over the sink at midnight like the rest of us.";

// No trailing newline: the gate counts every character, and the
// opinion has to fit in one line with nothing extra attached.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
console.log(`Wrote entry (${entry.length} chars) to ${join(outDir, "entry.txt")}`);
