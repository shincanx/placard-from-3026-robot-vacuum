import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

// One sentence of museum copy: a year 3026 gallery wall card beside an
// ordinary 2026 household object, explaining it straight-faced to people
// who have never seen one. The robot vacuum wins on a very 2026 domestic
// contradiction: a machine that ate the household's cables, whose owners
// apologized to it when they kicked it and then called it stupid anyway.
// The twist lands in the second half — the apology aimed at the machine,
// then the insult — and the flat curatorial voice never winks. Entry 2:
// new object and new angle after the dishwasher entry fell to rank 800
// in round 2; nothing from that entry is reused here.
const TEXT = `Robot Vacuum, 2026: a disc that roamed the floors eating dust and, twice a week, a phone charger instead; its owners apologized to it when they kicked it, then called it stupid.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
// The sealed scorer only accepts 1 to 280 characters of UTF-8 text:
// refuse loudly instead of writing an entry the gate would reject.
if (TEXT.length < 1 || TEXT.length > 280) {
  throw new Error(`entry.txt must be 1-280 characters, got ${TEXT.length}`);
}
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), TEXT, "utf8");
console.log(`Wrote ${TEXT.length} characters to ${join(outDir, "entry.txt")}`);
