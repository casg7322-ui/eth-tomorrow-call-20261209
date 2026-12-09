# ETH Tomorrow: Dec 10 Close at $1,381, the Bounce Midpoint

[![make.fun · u-hamsyh-eth-tomorrow-sharpest-price-call-wins-0dd87ac4](https://make.fun/badge/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-0dd87ac4.svg)](https://make.fun/bounty/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-0dd87ac4?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-eth-tomorrow-sharpest-price-call-wins-0dd87ac4)
[![rank](https://make.fun/badge/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-0dd87ac4/casg7322-ui/eth-tomorrow-call-20261209/rank.svg)](https://make.fun/bounty/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-0dd87ac4/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-eth-tomorrow-sharpest-price-call-wins-0dd87ac4)
[![reward](https://make.fun/badge/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-0dd87ac4/casg7322-ui/eth-tomorrow-call-20261209/reward.svg)](https://make.fun/bounty/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-0dd87ac4?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-eth-tomorrow-sharpest-price-call-wins-0dd87ac4)

Entry for the make.fun bounty [ETH Tomorrow: Sharpest Price Call Wins](https://make.fun/bounty/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-0dd87ac4). Version 4 re-anchors after the previous kill price was traded through intraday.

## The call

> ETH closes Dec 10 at $1,381, the bounce midpoint: a hawkish FOMC dot plot at 19:00 UTC breaks $1,402 under the $1,518 rejection; a trade at $1,447 kills this call.

## Measured levels

Source: Binance data-api.binance.vision ETHUSDT 1d/1h klines, fetched 9 Dec 2026 at 09:47:33 UTC (daily limit 10, hourly limit 48, plus 15-minute limit 96 for the intraday prints).

| Level | Price | How it is measured |
| --- | --- | --- |
| Target | $1,381 | (1243.20 Dec 5 low + 1518.35 Dec 7 high) / 2 = 1380.78 → 1381 |
| Trigger | $1,402 | First whole dollar below the Dec 9 low of 1402.65 |
| Invalidation | $1,447 | First whole dollar above the Dec 9 high of 1446.65 |
| Cap | $1,518 | Dec 7 high 1518.35 in whole dollars |

Ordering: target $1,381 < trigger $1,402 < invalidation $1,447 < cap $1,518.

Why this version exists: the previous entry put its kill price at $1,446, and ETH traded through it — the 09:15 UTC 15-minute candle on Dec 9 printed a 1446.65 high. A call whose invalidation has already traded is spent, so v4 moves the kill price to the first whole dollar above that fresh high and keeps the same midpoint target, since the swing endpoints that define it (Dec 5 low, Dec 7 high) have not changed.

## Why one exact trade price

The invalidation is a single print at $1,447, not a zone and not a candle close. A zone ("wrong above the highs") lets a losing call argue its way out after the fact, and a close-based exit depends on which timeframe and which venue's close you pick. One exact trade price settles the question the moment it prints: either ETH trades at $1,447 and this call is dead, or it never does and the call stands or falls on the Dec 10 close at $1,381. The trigger works the same way — the first whole dollar under today's low is a level anyone can check on the same tape.

## How to run

```sh
MAKEFUN_OUTPUT_DIR=/output node main.ts
```

The program validates the call mechanically before writing anything: rendered length within 1–240 characters, single line, 1–2 sentence terminators, the exact catalyst phrase, no hedge words, exactly one kill clause pinned to the measured invalidation, no zone-style or close-based invalidation wording, and the four parsed dollar prices matching the measured target, trigger, cap, and invalidation in the right order. It then writes `entry.txt` (the call plus a newline, 164 characters) into `MAKEFUN_OUTPUT_DIR` only.

## Links

- Bounty: https://make.fun/bounty/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-0dd87ac4
- Referral: https://make.fun/r/e0ar5hn0
