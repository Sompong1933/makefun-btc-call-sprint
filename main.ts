// Rapid BTC Call Sprint — make.fun entry.
// Writes the forecast (one sentence: direction + level + reason) to /output/entry.txt.
// Levels are verified 5 Dec 2026: intraday low $42,000; range broke under $48,000.
import { mkdirSync, writeFileSync } from "node:fs";

const FORECAST =
  "Bitcoin reclaims $48,000 by Monday's close: the $42,000 wick flushed levered longs, not holders, and $48,000 caps the bounce where the range broke.";

if (!FORECAST || FORECAST.length > 160) {
  throw new Error("forecast must be non-empty and at most 160 characters");
}
const priceMatch = FORECAST.match(/\$\d[\d,]*/);
if (!priceMatch) {
  throw new Error("forecast must contain one specific $ price");
}
console.log(`price call: ${priceMatch[0]}`);

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, FORECAST + "\n", "utf8");
console.log(`wrote ${FORECAST.length} chars to ${outDir}/entry.txt`);
