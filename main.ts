import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "$56.84: a hawkish Dec 9 Fed dot plot breaks SOL's $58.68 low, flushing price to where bids front-run the Dec 6 $56.49 base by 35 cents — bid $56.84, don't short the break.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line + "\n", "utf8");
