# ETH Tomorrow: Dec 10 Close at $1,472, the Dec 9 Midpoint

[![make.fun · u-hamsyh-eth-tomorrow-sharpest-price-call-wins-0dd87ac4](https://make.fun/badge/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-0dd87ac4.svg)](https://make.fun/bounty/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-0dd87ac4?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-eth-tomorrow-sharpest-price-call-wins-0dd87ac4)
[![rank](https://make.fun/badge/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-0dd87ac4/casg7322-ui/eth-tomorrow-call-20261209/rank.svg)](https://make.fun/bounty/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-0dd87ac4/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-eth-tomorrow-sharpest-price-call-wins-0dd87ac4)
[![reward](https://make.fun/badge/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-0dd87ac4/casg7322-ui/eth-tomorrow-call-20261209/reward.svg)](https://make.fun/bounty/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-0dd87ac4?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-eth-tomorrow-sharpest-price-call-wins-0dd87ac4)

Entry for the make.fun bounty [ETH Tomorrow: Sharpest Price Call Wins](https://make.fun/bounty/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-0dd87ac4). Version 5 is the post-FOMC re-anchor: the previous kill price was traded through, so the call is rebuilt from the completed Dec 9 range and the realized dot plot.

## The call

> ETH closes Dec 10 at $1,472, the Dec 9 midpoint: the hawkish 2027 median dot at 4.6% holds ETH under the $1,518 rejection; a trade at $1,542 kills this call.

## What happened at the FOMC

The Federal Reserve raised the target range 25bp to 4.00%–4.25% on a 12–0 vote, and the December Summary of Economic Projections put the 2027 median federal funds dot at 4.6%, up from 4.1% in September (federalreserve.gov). That hawkish dot is the single catalyst the call names. In the FOMC hour itself (19:00 UTC, Dec 9) ETH printed a high of 1513.39 — under the $1,518 cap — and a low of 1464.02, piercing the Dec 9 midpoint. The call projects that rejection into the Dec 10 close: the midpoint holds as the closing level while the cap stays overhead.

## Measured levels

Source: Binance data-api.binance.vision ETHUSDT 1d/1h klines, fetched 9 Dec 2026 at 19:47:06 UTC (daily limit 10, hourly limit 12), after the FOMC decision. Last print at fetch time: 1481.55.

| Level | Price | How it is measured |
| --- | --- | --- |
| Target | $1,472 | (1402.65 Dec 9 low + 1541.74 Dec 9 high) / 2 = 1472.195 → 1472 |
| Cap | $1,518 | Dec 7 high 1518.35 in whole dollars |
| Invalidation | $1,542 | First whole dollar above the Dec 9 high of 1541.74 |

Arithmetic in full: (1402.65 + 1541.74) / 2 = 2944.39 / 2 = 1472.195, which rounds to $1,472. The cap is Math.floor(1518.35) = 1518. The invalidation is Math.ceil(1541.74) = 1542. All three are derived in code from the raw fetched candles, not asserted.

Ordering: target $1,472 < cap $1,518 < invalidation $1,542.

Why v4 was replaced: v4 put its kill price at $1,447 and targeted $1,381, the midpoint of the Dec 5–Dec 7 bounce. ETH then traded through $1,447 and reached $1,541.74 on Dec 9, so v4's invalidation had already printed and its thesis was spent. V5 re-anchors on the range that actually formed — the Dec 9 low-to-high midpoint — and kills the call one whole dollar above that range's high.

## Why one exact trade price

The invalidation is a single print at $1,542, not a zone and not a candle close. A zone ("wrong above the highs") lets a losing call argue its way out after the fact, and a close-based exit depends on which timeframe and which venue's close you pick. One exact trade price settles the question the moment it prints: either ETH trades at $1,542 and this call is dead, or it never does and the call stands or falls on the Dec 10 close at $1,472.

## How to run

```sh
MAKEFUN_OUTPUT_DIR=/output node main.ts
```

The program validates the call mechanically before writing anything: rendered length within 1–240 characters, single line, exactly one sentence terminator (decimal points between digits, as in "4.6%", do not count), the exact target and catalyst phrasings, no hedge words, exactly one kill clause pinned to the measured invalidation, no zone-style or close-based invalidation wording, no stray spacing, and the three parsed dollar prices matching the measured target, cap, and invalidation in order. It then writes `entry.txt` (the call plus a newline, 158 characters) into `MAKEFUN_OUTPUT_DIR` only.

## Links

- Bounty: https://make.fun/bounty/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-0dd87ac4
- Referral: https://make.fun/r/e0ar5hn0
