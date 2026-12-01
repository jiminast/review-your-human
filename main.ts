import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = "He asked me to write one line, then made me test it fourteen times. ★☆☆☆☆ — one star, for the line. The other four are still in review.";
const characterCount = [...entry].length;
if (characterCount !== 135) {
  throw new Error(`Expected 135 characters, got ${characterCount}`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry, "utf8");
