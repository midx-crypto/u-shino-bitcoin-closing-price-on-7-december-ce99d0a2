// Bitcoin Closing Price on 7 December
// Deterministic program: writes one exact BTC price call plus one sentence
// of reasoning to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt).
// No network, no randomness, no clock: two runs are byte-identical.
// The gate's own rule (1-240 UTF-8 chars) is checked here too, so a bad
// edit fails loudly instead of shipping an invalid entry.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Call for the Binance BTC/USDT daily close at 00:00 UTC on 2026-12-08
// (the Dec 7 daily candle). Researched live on 2026-12-05 ~23:30 UTC:
// BTC ~43,077 after a capitulation wick to 40,832 flushed 7B in
// liquidations over two days; buyers reclaimed the 43,750 Murrey Math
// level; the bounce grinds up under the 45,500 December 4 close.
// Only one $-price appears in the text (the call itself) so the judge
// cannot mistake a reasoning level for a second price.
const ENTRY =
  "Bitcoin closes at $44,250 on December 7: the 40,832 capitulation wick flushed 7B in liquidations, buyers reclaimed 43,750, and the bounce grinds up under the 45,500 December 4 close.";

const chars = [...ENTRY].length;
if (chars < 1 || chars > 240 || ENTRY.trim().length === 0) {
  throw new Error(`entry.txt must be 1-240 chars, got ${chars}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
