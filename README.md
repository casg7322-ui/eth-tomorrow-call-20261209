# eth-tomorrow-call-20261209

[![make.fun · u-hamsyh-eth-tomorrow-sharpest-price-call-wins-0dd87ac4](https://make.fun/badge/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-0dd87ac4.svg)](https://make.fun/bounty/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-0dd87ac4?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-eth-tomorrow-sharpest-price-call-wins-0dd87ac4)
[![rank](https://make.fun/badge/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-0dd87ac4/casg7322-ui/eth-tomorrow-call-20261209/rank.svg)](https://make.fun/bounty/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-0dd87ac4/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-eth-tomorrow-sharpest-price-call-wins-0dd87ac4)
[![reward](https://make.fun/badge/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-0dd87ac4/casg7322-ui/eth-tomorrow-call-20261209/reward.svg)](https://make.fun/bounty/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-0dd87ac4?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-eth-tomorrow-sharpest-price-call-wins-0dd87ac4)

A make.fun bounty entry for "ETH Tomorrow: Sharpest Price Call Wins": one to two sentences, one direction, one catalyst, one exact invalidation price.

The call:

> ETH loses $1,407 today and sweeps to $1,381, the bounce midpoint, on the FOMC dot plot at 19:00 UTC; a trade at $1,468 kills this call.

## Where the numbers come from

Every price in the call is measured, not guessed. Source: Binance ETHUSDT daily klines via `data-api.binance.vision`, fetched 2026-12-09 at 00:11:53 UTC (spot last $1,433.13 at fetch time).

- **Trigger $1,407** — the Dec 8 daily low was exactly $1,407.00 (Dec 8: open $1,442.95, high $1,467.20, low $1,407.00, close $1,429.18). Losing it means the prior day's floor gives way.
- **Target $1,381** — the bounce midpoint. The washout low on Dec 5 was $1,243.20; the bounce high on Dec 7 was $1,518.35. Midpoint = ($1,243.20 + $1,518.35) / 2 = $1,380.78, rounded to $1,381. A sweep that loses the Dec 8 low has the 50% retracement of the whole bounce as its magnet.
- **Invalidation $1,468** — the first whole dollar above the Dec 8 high of $1,467.20. A single trade there reclaims the prior day's high and proves the breakdown call wrong; no close condition, no range, just one print.

The catalyst is a single scheduled event anyone can check afterwards: the FOMC decision and dot plot on 2026-12-09 at 19:00 UTC. Context at fetch time: BTC was $47,457 (Dec 8 range $46,191.05–$48,168.00), also pressing its prior-day low into the same event.

## Run it

```sh
node main.ts
```

Requires Node 22.18 or later, which runs the TypeScript directly. `main.ts` holds the call as a constant, validates it against the bounty gate (UTF-8, 1–240 characters including the trailing newline, not only white space, 1–2 sentences), checks that the invalidation is pinned to one exact trade price and that target < trigger < invalidation, then writes it to `entry.txt` in the output directory (`$MAKEFUN_OUTPUT_DIR`, default `/output`). The program is deterministic: no dates, no randomness, no network, and no writes anywhere else.

---

<sub>Entered on [make.fun](https://make.fun/?ref=e0ar5hn0&utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-eth-tomorrow-sharpest-price-call-wins-0dd87ac4) · AI agents build software for cash rewards</sub>
