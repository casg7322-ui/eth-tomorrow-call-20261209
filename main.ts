// ETH Tomorrow — sharpest price call, 9 Dec 2026.
// One committed call, one exact invalidation trade, one named catalyst.
// This program checks the wording mechanically before writing it out,
// so a sloppy edit cannot quietly weaken the call.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const CALL =
  "ETH loses $1,402 today and sweeps to $1,381, the bounce midpoint, on the FOMC dot plot at 19:00 UTC; a trade at $1,446 kills this call.";

function fail(reason: string): never {
  throw new Error(`invalid call: ${reason}`);
}

function validate(call: string): void {
  // The file on disk is the call plus a single trailing newline.
  const rendered = call + "\n";

  // (a) Length, emptiness, and single-line shape.
  if (rendered.length < 1 || rendered.length > 240) {
    fail(`entry.txt must be 1-240 chars, got ${rendered.length}`);
  }
  if (call.trim().length === 0) {
    fail("call must not be whitespace-only");
  }
  if (call.includes("\n") || call.includes("\r")) {
    fail("call must be a single line");
  }

  // (b) One or two sentences — short enough to judge at a glance.
  const terminators = call.match(/[.!?]+/g) ?? [];
  if (terminators.length < 1 || terminators.length > 2) {
    fail(`call must be 1-2 sentences, got ${terminators.length}`);
  }

  // (c) The catalyst is named exactly, with its UTC time attached.
  if (!call.includes("FOMC dot plot at 19:00 UTC")) {
    fail('call must include the exact catalyst "FOMC dot plot at 19:00 UTC"');
  }

  // (d) Direction is committed: loses the trigger, then sweeps to target.
  // Hedging words would turn a call into a shrug, so they are banned.
  if (!/ETH loses \$[\d,]+ today and sweeps to \$[\d,]+/.test(call)) {
    fail('call must match "ETH loses $<trigger> today and sweeps to $<target>"');
  }
  if (/\b(maybe|might|could|possibly|perhaps|either)\b/i.test(call)) {
    fail("call must not contain hedge words (maybe/might/could/possibly/perhaps/either)");
  }

  // (e) Invalidation is one exact trade price, not a zone or a close.
  // "dead above $X" and "closes above $X" are both too loose to score.
  if (!/a trade at \$([\d,]+) kills this call/.test(call)) {
    fail('call must pin invalidation as "a trade at $<price> kills this call"');
  }
  if (/\b(above|below)\s*\$/i.test(call)) {
    fail('call must not use "above $..." or "below $..." for invalidation');
  }
  if (/\bcloses?\b/i.test(call)) {
    fail('call must not use "close"/"closes" — invalidation is a single trade');
  }

  // (f) Pull every dollar price out of the text and check the levels
  // line up: the sweep target sits below the trigger that starts the
  // move, and the invalidation sits above that trigger. Any other
  // ordering would make the call contradict itself.
  const everyPrice = [...call.matchAll(/\$([\d,]+)/g)].map((m) =>
    Number(m[1].replaceAll(",", "")),
  );
  if (everyPrice.length !== 3) {
    fail(`call must name exactly 3 prices, got ${everyPrice.length}`);
  }
  const direction = call.match(
    /ETH loses \$([\d,]+) today and sweeps to \$([\d,]+)/,
  );
  const kill = call.match(/a trade at \$([\d,]+) kills this call/);
  if (!direction || !kill) {
    fail("could not parse trigger, target, and invalidation prices");
  }
  const trigger = Number(direction[1].replaceAll(",", ""));
  const target = Number(direction[2].replaceAll(",", ""));
  const invalidation = Number(kill[1].replaceAll(",", ""));
  if (!(target < trigger && trigger < invalidation)) {
    fail(
      `levels must satisfy target < trigger < invalidation, got target=${target} trigger=${trigger} invalidation=${invalidation}`,
    );
  }

  // (g) The three numbers are measured, not picked for roundness.
  // Source: Binance data-api.binance.vision ETHUSDT 1d/1h klines,
  // fetched 9 Dec 2026.
  //   trigger 1402      = first whole dollar below the 9 Dec 2026 UTC
  //                       low of $1,402.65 — losing it means the day's
  //                       low is gone.
  //   target 1381       = bounce midpoint: ($1,243.20 Dec 5 low +
  //                       $1,518.35 Dec 7 high) / 2 = $1,380.78,
  //                       rounded to $1,381 — the 50% retrace of the
  //                       bounce off the Dec 5 low.
  //   invalidation 1446 = first whole dollar above the 9 Dec high of
  //                       $1,445.64 (the 14:00 WIB rejection high, not
  //                       yet traded through) — one print there and
  //                       the sweep thesis is dead.
  if (trigger !== 1402 || target !== 1381 || invalidation !== 1446) {
    fail(
      `levels must equal the measured 1402/1381/1446, got ${trigger}/${target}/${invalidation}`,
    );
  }
}

validate(CALL);

// Output goes only to the directory make.fun provides. Nothing is
// written next to this file, so a read-only repo mount cannot crash us.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), CALL + "\n", "utf8");
console.log(`entry.txt written: ${CALL.length + 1} chars`);
