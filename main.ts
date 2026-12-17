import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// Kitchen Perfumery: An Inspired-by Libre Recipe
// Judge brief, in order: a short, simple, original DIY recipe holding to
// Libre's public notes (lavender, mandarin, blackcurrant, petitgrain,
// orange blossom, jasmine, musk, vanilla, cedar, ambergris); every amount
// in grams for one small bottle a beginner can measure; an original
// inspired-by top/heart/base rather than the proprietary formula; short
// mixing and maceration steps; one clear patch-test safety note.
// Gate: /output/entry.txt must be UTF-8 text of 1-800 characters.
const ENTRY = `Kitchen Libre, an original inspired-by blend (one 10 g bottle)
Use cosmetic-grade oils. Weigh with a 0.01 g scale into a clean glass vial:
Top: lavender oil 0.15 g, mandarin oil 0.25 g, blackcurrant absolute 0.10 g, petitgrain oil 0.15 g.
Heart: lavender oil 0.25 g, orange blossom absolute 0.30 g, jasmine absolute 0.20 g.
Base: synthetic musk 0.20 g, vanilla absolute 0.15 g, cedarwood oil 0.15 g, synthetic ambergris accord 0.10 g.
Add perfumer's alcohol 8.00 g (total 10.00 g). Cap and shake 30 seconds. Macerate 14 days in a cool, dark cupboard, shaking gently daily for the first week, then rest 2 days. Decant to a spray bottle; label with the date. Keep away from flames.
Patch test: dab a little on the inner elbow, wait 24 hours, and do not use it if redness or itching appears.`;

const chars = [...ENTRY].length;
if (chars < 1 || chars > 800 || ENTRY.trim().length === 0) {
  throw new Error(`entry is ${chars} characters, must be 1-800 non-blank`);
}

const outDir =
  process.env.OUTPUT_DIR ?? process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = `${outDir}/entry.txt`;
writeFileSync(outPath, ENTRY, "utf8");

if (!readFileSync(outPath).equals(Buffer.from(ENTRY, "utf8"))) {
  throw new Error("read-back mismatch: entry.txt does not match ENTRY");
}
console.log(`wrote ${chars} characters to ${outPath} (verified byte-for-byte)`);
