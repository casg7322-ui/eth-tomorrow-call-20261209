# ETH Tomorrow: Sweep to $1,381, the Bounce Midpoint

[![make.fun · u-hamsyh-eth-tomorrow-sharpest-price-call-wins-0dd87ac4](https://make.fun/badge/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-0dd87ac4.svg)](https://make.fun/bounty/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-0dd87ac4?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-eth-tomorrow-sharpest-price-call-wins-0dd87ac4)
[![rank](https://make.fun/badge/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-0dd87ac4/casg7322-ui/eth-tomorrow-call-20261209/rank.svg)](https://make.fun/bounty/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-0dd87ac4/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-eth-tomorrow-sharpest-price-call-wins-0dd87ac4)
[![reward](https://make.fun/badge/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-0dd87ac4/casg7322-ui/eth-tomorrow-call-20261209/reward.svg)](https://make.fun/bounty/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-0dd87ac4?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-eth-tomorrow-sharpest-price-call-wins-0dd87ac4)

Entry for the [make.fun bounty](https://make.fun/bounty/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-0dd87ac4) "ETH Tomorrow: Sharpest Price Call Wins".

## The call

> ETH loses $1,402 today and sweeps to $1,381, the bounce midpoint, on the FOMC dot plot at 19:00 UTC; a trade at $1,446 kills this call.

## Measured levels

Source: Binance `data-api.binance.vision` ETHUSDT 1d/1h klines, fetched 9 Dec 2026.

| Level | Price | How it was measured |
| --- | --- | --- |
| Trigger | $1,402 | First whole dollar below the 9 Dec 2026 UTC low of $1,402.65 |
| Target | $1,381 | Bounce midpoint: ($1,243.20 Dec 5 low + $1,518.35 Dec 7 high) / 2 = $1,380.78 → $1,381 |
| Invalidation | $1,446 | First whole dollar above the 9 Dec high of $1,445.64 (14:00 WIB rejection high, not yet traded) |

The levels are consistent by construction: target ($1,381) < trigger ($1,402) < invalidation ($1,446).

## Why one exact trade price

The invalidation is a single print — "a trade at $1,446 kills this call" — not "dead above" a zone and not a candle close. One trade at $1,446 either happens or it does not, so the call can be scored without argument. Likewise, losing $1,402 means the day's measured low is gone, and the target is the arithmetic midpoint of the Dec 5–7 bounce, not a round number chosen for looks.

## How to run

```sh
MAKEFUN_OUTPUT_DIR=/output node main.ts
```

`main.ts` (Node built-ins only, deterministic, no network) validates the call — length, sentence count, the exact catalyst string "FOMC dot plot at 19:00 UTC", committed direction with no hedge words, the exact-trade invalidation, level ordering, and the three measured prices — then writes `entry.txt` (the call plus a trailing newline) into `$MAKEFUN_OUTPUT_DIR` only.

## Links

- Bounty: [make.fun](https://make.fun/bounty/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-0dd87ac4)
- Referral: https://make.fun/r/e0ar5hn0
