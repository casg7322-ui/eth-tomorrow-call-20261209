// ETH Tomorrow v5 — one exact price call, mechanically checked.
//
// Source for every measured level below:
// Binance data-api.binance.vision ETHUSDT 1d/1h klines, fetched 9 Dec 2026
// at 19:47:06 UTC (1d limit 10, 1h limit 12), after the FOMC decision.
//
// Swing endpoints read from the fetched daily candles:
//   Dec 9, 2026 daily low  = 1402.65
//   Dec 9, 2026 daily high = 1541.74
//   Dec 7, 2026 daily high = 1518.35
// Dec 9 midpoint = (1402.65 + 1541.74) / 2 = 1472.195 -> 1472 (target).
// Cap = 1518, the Dec 7 high in whole dollars.
// Invalidation = 1542, the first whole dollar above the Dec 9 high.
//
// FOMC hour (19:00 UTC, 9 Dec): high 1513.39, low 1464.02 — the hour held
// under the $1,518 cap and pierced the midpoint, which is what the call
// projects into the Dec 10 close. Last print at fetch time: 1481.55.
//
// Why v4 is spent: v4 put its kill price at $1,447, and ETH traded through
// it — price reached $1,541.74 on Dec 9. A call whose invalidation has
// already traded cannot stand, so v5 re-anchors on the completed Dec 9
// range and names the realized catalyst: the Fed raised the target range
// 25bp to 4.00%-4.25% (12-0) and the December SEP put the 2027 median dot
// at 4.6%, up from 4.1% in September — a hawkish outcome.
//
// Ordering invariant: target 1472 < cap 1518 < invalidation 1542.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const CALL =
  "ETH closes Dec 10 at $1,472, the Dec 9 midpoint: the hawkish 2027 median dot at 4.6% holds ETH under the $1,518 rejection; a trade at $1,542 kills this call.";

// Raw fetched inputs, kept so the levels below are derived, not asserted:
// (1402.65 + 1541.74) / 2 = 1472.195 -> Math.round -> 1472
// Math.floor(1518.35) = 1518 (Dec 7 high in whole dollars)
// Math.ceil(1541.74)  = 1542 (first whole dollar above the Dec 9 high)
const RAW = {
  dec9Low: 1402.65,
  dec9High: 1541.74,
  dec7High: 1518.35,
};

const MEASURED = {
  target: Math.round((RAW.dec9Low + RAW.dec9High) / 2),
  cap: Math.floor(RAW.dec7High),
  invalidation: Math.ceil(RAW.dec9High),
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

  // Exactly one sentence terminator. Decimal points between digits (the
  // "4.6%" dot) are not sentence endings, so they are removed before
  // counting; what remains must be the single final period.
  const withoutDecimals = call.replace(/(\d)\.(\d)/g, "$1$2");
  const terminators = withoutDecimals.match(/[.!?]/g) ?? [];
  if (terminators.length !== 1) {
    fail(`expected exactly one sentence terminator, saw ${terminators.length}`);
  }

  if (!call.includes("closes Dec 10 at $1,472")) {
    fail("missing target phrasing: closes Dec 10 at $1,472");
  }
  if (!call.includes("2027 median dot at 4.6%")) {
    fail("missing exact catalyst: 2027 median dot at 4.6%");
  }
  if (!call.includes("$1,518 rejection")) {
    fail("cap must read: $1,518 rejection");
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
  const killClauses = call.match(/kills this call/g) ?? [];
  if (killClauses.length !== 1) {
    fail(`expected exactly one kill clause, saw ${killClauses.length}`);
  }

  if (lower.includes("above $") || lower.includes("below $")) {
    fail("zone-style invalidation wording is banned");
  }
  // Close-based invalidation is banned in every common spelling, while the
  // target wording "closes Dec 10 at $1,472" stays legal because it names a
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

  if (call !== call.trim() || call.includes("  ")) {
    fail("call must have no leading/trailing or double spaces");
  }

  const prices = parsePrices(call);
  const expected = [MEASURED.target, MEASURED.cap, MEASURED.invalidation];
  if (prices.length !== expected.length) {
    fail(`expected ${expected.length} dollar prices, parsed ${prices.length}`);
  }
  for (let i = 0; i < expected.length; i += 1) {
    if (prices[i] !== expected[i]) {
      fail(`price #${i + 1} is ${prices[i]}, expected ${expected[i]}`);
    }
  }

  // The ordering invariant is checked on the sorted prices as well as in
  // sentence order, so a future edit cannot keep the right three numbers
  // while quietly breaking target < cap < invalidation.
  const ordered = [...prices].sort((a, b) => a - b);
  for (let i = 0; i < expected.length; i += 1) {
    if (ordered[i] !== expected[i]) {
      fail("ordering target < cap < invalidation is broken");
    }
  }
  if (!(MEASURED.target < MEASURED.cap && MEASURED.cap < MEASURED.invalidation)) {
    fail("measured levels violate target < cap < invalidation");
  }
}

validate(CALL);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), CALL + "\n");
console.log(`ok: wrote entry.txt (${(CALL + "\n").length} chars) to ${outDir}`);
