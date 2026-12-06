import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One line predicting Bitcoin in 2027: the revolution becomes boring.
const ENTRY =
  "By 2027 Bitcoin will be so boring that pension funds will hold it, baristas will yawn at it, and the only people still calling it a revolution will be selling courses about it.";

if (ENTRY.length < 1 || ENTRY.length > 200) {
  throw new Error(`entry must be 1-200 characters, got ${ENTRY.length}`);
}
if (ENTRY.trim().length === 0) {
  throw new Error("entry must not be blank");
}
if (ENTRY !== ENTRY.trim()) {
  throw new Error("entry must not have leading or trailing whitespace");
}
if (/\r|\n/.test(ENTRY)) {
  throw new Error("entry must be a single line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(`wrote ${ENTRY.length} characters`);
