// Fortune in One Breath — make.fun entry (u-carbon-forge-fortune-in-one-breath-c5dd8626).
// One fortune-cookie line for a person living in 2026, written to entry.txt.
// Gate (competition.yaml): UTF-8 text, 1 to 80 characters, not only whitespace.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const FORTUNE =
  "You cannot download a quiet mind, but you can close the tab and find one.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const target = join(outDir, "entry.txt");
writeFileSync(target, FORTUNE, "utf8");

const back = readFileSync(target, "utf8");
if (back !== FORTUNE) throw new Error("entry.txt does not match the fortune");
if (back.length < 1 || back.length > 80) {
  throw new Error(`gate: length ${back.length} is outside 1-80`);
}
if (back.trim().length === 0) throw new Error("gate: entry is only whitespace");
console.log(
  `wrote ${target} (${back.length} chars, ${Buffer.byteLength(back, "utf8")} bytes)`,
);
