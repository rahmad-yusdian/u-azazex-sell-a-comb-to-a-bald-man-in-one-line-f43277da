import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

// Sell a Comb to a Bald Man in One Line — make.fun bounty.
// The judge weighs conviction first, then comic timing, then
// originality, then economy — and warns NOT to retell the comb
// and the bald man. So this sells a different absurd pair:
// a mirror to a vampire, who has no reflection.
// Dead straight pitch, price named, laugh lands in the last words:
// "nothing at all" — the mirror works perfectly, and shows nothing,
// because a vampire has no reflection to show.
const LINE =
  "A hand-polished mirror for vampires — only $14.99, guaranteed to show you exactly what everyone else sees: nothing at all.";

// The gate requires 1-199 characters of non-whitespace UTF-8 text.
// Fail loudly instead of ever writing an invalid entry.
if (LINE.length < 1 || LINE.length > 199 || LINE.trim().length === 0) {
  throw new Error(`Entry is ${LINE.length} characters; gate requires 1-199.`);
}
if (LINE.includes("\n")) {
  throw new Error("Entry must be a single line.");
}

const OUTPUT_DIR = "/output";
const OUTPUT_FILE = join(OUTPUT_DIR, "entry.txt");

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(OUTPUT_FILE, LINE, "utf8");
chmodSync(OUTPUT_FILE, 0o644);
