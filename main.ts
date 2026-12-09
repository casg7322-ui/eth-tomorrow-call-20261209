// ETH Tomorrow: Sharpest Price Call Wins — make.fun entry program.
// Writes one 1-2 sentence ETH price call to entry.txt in the output
// directory ($MAKEFUN_OUTPUT_DIR, default /output). Deterministic:
// no dates, no randomness, no network, no writes anywhere else.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const CALL =
  "ETH loses $1,402 today and sweeps to $1,381, the bounce midpoint, on the FOMC dot plot at 19:00 UTC; a trade at $1,440 kills this call.";

function validate(call: string): void {
  const text = call + "\n";
  const chars = [...text].length;
  if (chars < 1 || chars > 240) {
    throw new Error(`entry.txt must be 1-240 characters, got ${chars}`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry.txt must not be only white space");
  }
  if (call.includes("\n")) {
    throw new Error("call must be a single line");
  }
  const sentences = call.split(/[.!?]+/).filter((s) => s.trim().length > 0);
  if (sentences.length < 1 || sentences.length > 2) {
    throw new Error(`call must be 1-2 sentences, got ${sentences.length}`);
  }
  // One specific, checkable catalyst with its exact time: the FOMC dot
  // plot at 19:00 UTC. A vague "Fed decision" or a catalyst with no clock
  // time cannot be verified against the tape afterwards.
  if (!call.includes("FOMC dot plot at 19:00 UTC")) {
    throw new Error("call must name the catalyst as 'FOMC dot plot at 19:00 UTC'");
  }
  // One committed direction, no hedging: the call must state the bearish
  // trigger and sweep outright, and must not soften itself with modal
  // hedges that would let it claim either outcome.
  if (!/ETH loses \$[\d,]+ today and sweeps to \$[\d,]+/.test(call)) {
    throw new Error("call must commit: 'ETH loses $<trigger> today and sweeps to $<target>'");
  }
  if (/\b(maybe|might|could|possibly|perhaps|either)\b/i.test(call)) {
    throw new Error("call must not hedge with modal words");
  }
  // The invalidation must be pinned to one exact trade price, stated as a
  // clause that kills the call — no range, no approximation, no condition
  // that cannot be checked after the fact.
  const kill = call.match(/a trade at \$([\d,]+) kills this call/);
  if (!kill) {
    throw new Error("call must pin invalidation as 'a trade at $<price> kills this call'");
  }
  // No conditional escape hatch anywhere else in the call: an invalidation
  // phrased as "above $X", "below $X", or tied to a close is a condition,
  // not one exact trade price.
  if (/\b(above|below)\s*\$/i.test(call) || /\bcloses?\b/i.test(call)) {
    throw new Error("invalidation must be one exact trade price, not a range or close condition");
  }
  // Directional consistency: a bearish sweep call needs its target below
  // the trigger it loses, and its invalidation above that trigger, so the
  // stated level genuinely proves the call wrong if reached.
  const prices = [...call.matchAll(/\$([\d,]+)/g)].map((m) =>
    Number(m[1].replace(/,/g, "")),
  );
  const [trigger, target] = prices;
  const invalidation = Number(kill[1].replace(/,/g, ""));
  if (!(target < trigger && trigger < invalidation)) {
    throw new Error(
      `inconsistent levels: target ${target}, trigger ${trigger}, invalidation ${invalidation}`,
    );
  }
}

validate(CALL);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), CALL + "\n", "utf8");
console.log(`wrote entry.txt (${[...CALL].length + 1} chars incl. newline)`);
