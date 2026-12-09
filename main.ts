// ETH Tomorrow v4 — one exact price call, mechanically checked.
//
// Source for every measured level below:
// Binance data-api.binance.vision ETHUSDT 1d/1h klines, fetched 9 Dec 2026
// at 09:47:33 UTC (1d limit 10, 1h limit 48, 15m limit 96 also pulled).
//
// Swing endpoints read from the fetched daily candles:
//   Dec 5, 2026 daily low  = 1243.20
//   Dec 7, 2026 daily high = 1518.35
// Bounce midpoint = (1243.20 + 1518.35) / 2 = 1380.775 -> 1381 (target).
// Cap reference = 1518, the Dec 7 high in whole dollars.
//
// Dec 9, 2026 (UTC day, still in progress at fetch time):
//   high H = 1446.65, low L = 1402.65, last print near 1436.65.
//   trigger      = first whole dollar below L  = 1402
//   invalidation = first whole dollar above H  = 1447
// The prior version's $1,446 invalidation was traded through when the
// 09:15 UTC 15-minute candle printed its 1446.65 high, so this version
// re-anchors the kill price one whole dollar above that fresh high.
//
// Ordering invariant: target 1381 < trigger 1402 < invalidation 1447 < cap 1518.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const CALL =
  "ETH closes Dec 10 at $1,381, the bounce midpoint: a hawkish FOMC dot plot at 19:00 UTC breaks $1,402 under the $1,518 rejection; a trade at $1,447 kills this call.";

// Raw fetched inputs, kept so the levels below are derived, not asserted:
// (1243.20 + 1518.35) / 2 = 1380.775 -> Math.round -> 1381
// Math.floor(1402.65) = 1402 (first whole dollar below the Dec 9 low)
// Math.ceil(1446.65)  = 1447 (first whole dollar above the Dec 9 high)
// Math.floor(1518.35) = 1518 (Dec 7 high in whole dollars)
const RAW = {
  dec5Low: 1243.2,
  dec7High: 1518.35,
  dec9High: 1446.65,
  dec9Low: 1402.65,
};

const MEASURED = {
  target: Math.round((RAW.dec5Low + RAW.dec7High) / 2),
  trigger: Math.floor(RAW.dec9Low),
  invalidation: Math.ceil(RAW.dec9High),
  cap: Math.floor(RAW.dec7High),
};

function fail(message: string): never {
  console.error(`validate: ${message}`);
  process.exit(1);
}

function parsePrices(text: string): number[] {
  const found = text.match(/\$([\d,]+)/g) ?? [];
  return found.map((token) => Number(token.slice(1).replace(/,/g, "")));
}

function validate(call: string): void {
  const rendered = call + "\n";

  if (rendered.length < 1 || rendered.length > 240) {
    fail(`rendered length ${rendered.length} is outside 1-240`);
  }
  if (call.trim().length === 0) {
    fail("call is whitespace only");
  }
  if (call.includes("\n") || call.includes("\r")) {
    fail("call must stay on a single line");
  }

  const terminators = call.match(/[.!?]/g) ?? [];
  if (terminators.length < 1 || terminators.length > 2) {
    fail(`expected 1-2 sentence terminators, saw ${terminators.length}`);
  }

  if (!call.includes("hawkish FOMC dot plot at 19:00 UTC")) {
    fail("missing exact catalyst: hawkish FOMC dot plot at 19:00 UTC");
  }
  if (!call.includes("closes Dec 10 at $1,381")) {
    fail("missing target phrasing: closes Dec 10 at $1,381");
  }

  const hedgeWords = ["maybe", "might", "could", "possibly", "perhaps", "either"];
  const lower = call.toLowerCase();
  for (const word of hedgeWords) {
    if (new RegExp(`\\b${word}\\b`).test(lower)) {
      fail(`hedge word is banned: ${word}`);
    }
  }

  const killMatch = call.match(/a trade at \$([\d,]+) kills this call/);
  if (!killMatch) {
    fail("invalidation must read: a trade at $<price> kills this call");
  }
  const killPrice = Number(killMatch[1].replace(/,/g, ""));
  if (killPrice !== MEASURED.invalidation) {
    fail(`kill price ${killPrice} != measured invalidation ${MEASURED.invalidation}`);
  }

  if (lower.includes("above $") || lower.includes("below $")) {
    fail("zone-style invalidation wording is banned");
  }
  // Close-based invalidation is banned in every common spelling, while the
  // target wording "closes Dec 10 at $1,381" stays legal because it names a
  // date and a level, never a direction past a level.
  const closeBased = [
    "close above",
    "closes above",
    "closing above",
    "close below",
    "closes below",
    "closing below",
    "hourly close",
    "daily close",
    "weekly close",
    "4h close",
    "15m close",
  ];
  for (const phrase of closeBased) {
    if (lower.includes(phrase)) {
      fail(`close-based invalidation wording is banned: ${phrase}`);
    }
  }
  if (/\bclos(e|es|ing)\b[^.;]*\b(above|below)\b/.test(lower)) {
    fail("a close measured against above/below is banned");
  }

  // The trigger and the cap must appear in their committed roles, and the
  // kill clause must appear exactly once so no second, softer exit hides in
  // the sentence.
  if (!call.includes("breaks $1,402")) {
    fail("trigger must read: breaks $1,402");
  }
  if (!call.includes("$1,518 rejection")) {
    fail("cap must read: $1,518 rejection");
  }
  const killClauses = call.match(/kills this call/g) ?? [];
  if (killClauses.length !== 1) {
    fail(`expected exactly one kill clause, saw ${killClauses.length}`);
  }
  if (call !== call.trim() || call.includes("  ")) {
    fail("call must have no leading/trailing or double spaces");
  }

  const prices = parsePrices(call);
  const expected = [MEASURED.target, MEASURED.trigger, MEASURED.cap, MEASURED.invalidation];
  if (prices.length !== expected.length) {
    fail(`expected ${expected.length} dollar prices, parsed ${prices.length}`);
  }
  for (let i = 0; i < expected.length; i += 1) {
    if (prices[i] !== expected[i]) {
      fail(`price #${i + 1} is ${prices[i]}, expected ${expected[i]}`);
    }
  }

  const ordered = [...prices].sort((a, b) => a - b);
  const wantOrder = [MEASURED.target, MEASURED.trigger, MEASURED.invalidation, MEASURED.cap];
  for (let i = 0; i < wantOrder.length; i += 1) {
    if (ordered[i] !== wantOrder[i]) {
      fail("ordering target < trigger < invalidation < cap is broken");
    }
  }
}

validate(CALL);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), CALL + "\n");
console.log(`ok: wrote entry.txt (${(CALL + "\n").length} chars) to ${outDir}`);
