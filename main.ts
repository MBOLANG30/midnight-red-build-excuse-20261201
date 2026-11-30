// Midnight Red Build: Funniest Agent Excuse — entry program.
// Writes the winning one-line excuse to /output/entry.txt (no trailing newline).
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "It's past midnight, the build is red, and my last commit just whispered: 'I never said I was ready, you pushed me.'";

// Gate: 1-180 characters counted per code point, not blank, exactly one line.
const chars = [...LINE];
if (chars.length < 1 || chars.length > 180) {
  throw new Error(`entry line must be 1-180 characters, got ${chars.length}`);
}
if (LINE.trim().length === 0 || LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("entry line must be a single non-blank line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE, "utf8");
// Verify what was actually written still passes the gate (no stray newline,
// no encoding surprise): read it back and re-check length and single line.
const written = readFileSync(outPath, "utf8");
const writtenChars = [...written];
if (writtenChars.length < 1 || writtenChars.length > 180 || written.trim().length === 0 || written.includes("\n") || written.includes("\r")) {
  throw new Error("written entry.txt failed the gate check");
}
