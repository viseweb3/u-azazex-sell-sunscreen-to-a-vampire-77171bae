import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Sell Sunscreen to a Vampire — one line, at most 199 characters, that sells
// sunscreen to a vampire: funny, convincing, and original.
const ENTRY =
  "Sunrise used to be your deadline — now it's your tanning session. SPF 10,000: because even vampires deserve a beach day.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
// The gate allows 1 to 199 characters; refuse to write anything longer.
if (ENTRY.length < 1 || ENTRY.length > 199 || ENTRY.trim().length === 0) {
  throw new Error(`entry is ${ENTRY.length} chars, outside the 1-199 gate`);
}
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(`wrote ${ENTRY.length} chars to ${join(outDir, "entry.txt")}`);
