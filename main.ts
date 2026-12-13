import { mkdirSync, writeFileSync, existsSync } from "node:fs";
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
writeFileSync(join(outputDir, "entry.txt"), text, "utf8");
console.log(`entry.txt written: ${text.length} chars`);
