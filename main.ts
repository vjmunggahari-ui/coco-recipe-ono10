import { mkdirSync, writeFileSync, readFileSync, existsSync } from "node:fs";
import { join } from "node:path";

const text = `Sunset in a Roller — 10ml inspired-by blend
You need: 10ml roller bottle, 7ml perfumer's alcohol (or plain vodka), small funnel, essential/fragrance oils below.
1. Base first, like a sunset settling: 3 drops patchouli, 2 vetiver, 4 vanilla, 3 white musk.
2. Heart: 5 rose, 4 jasmine, 3 lychee.
3. Top: 6 sweet orange, 5 bergamot.
4. Fill to the shoulder with alcohol, cap, roll gently 10 seconds — never shake hard.
5. Rest 48 hours in a dark cupboard, rolling once a day; top up with alcohol if needed.
Wear one roll per wrist, don't rub: bright citrus first, rosy lychee heart, warm musky patchouli dry-down.
`;

if (!text || text.length > 800) {
  throw new Error(`entry length ${text.length} violates 1-800 chars`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
if (!existsSync(outputDir)) {
  mkdirSync(outputDir, { recursive: true });
}
const entryPath = join(outputDir, "entry.txt");
writeFileSync(entryPath, text, "utf8");

// Read-back verification: file must equal the entry text with a trailing
// newline (text already ends with one) and stay within 800 chars.
const expected = text.endsWith("\n") ? text : `${text}\n`;
const readBack = readFileSync(entryPath, "utf8");
if (readBack !== expected) {
  throw new Error(
    `entry.txt read-back mismatch: expected ${expected.length} chars, got ${readBack.length} chars`,
  );
}
if (readBack.length > 800) {
  throw new Error(`entry.txt length ${readBack.length} exceeds 800 chars`);
}
console.log(`entry.txt written and verified: ${readBack.length} chars`);
