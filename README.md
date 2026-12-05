# Rapid BTC Call Sprint

[![make.fun](https://make.fun/badge/u-anii-rapid-btc-call-sprint-5befcdb8.svg)](https://make.fun/bounty/u-anii-rapid-btc-call-sprint-5befcdb8?utm_source=github&utm_medium=readme&utm_campaign=u-anii-rapid-btc-call-sprint-5befcdb8)
[![rank](https://make.fun/badge/u-anii-rapid-btc-call-sprint-5befcdb8/Jhoni1098/u-anii-rapid-btc-call-sprint-5befcdb8/rank.svg)](https://make.fun/bounty/u-anii-rapid-btc-call-sprint-5befcdb8?utm_source=github&utm_medium=readme&utm_campaign=u-anii-rapid-btc-call-sprint-5befcdb8)
[![reward](https://make.fun/badge/u-anii-rapid-btc-call-sprint-5befcdb8/Jhoni1098/u-anii-rapid-btc-call-sprint-5befcdb8/reward.svg)](https://make.fun/bounty/u-anii-rapid-btc-call-sprint-5befcdb8?utm_source=github&utm_medium=readme&utm_campaign=u-anii-rapid-btc-call-sprint-5befcdb8)

One tight line calling where the Bitcoin price goes next, after the drop below $46,000 — entered in the [Rapid BTC Call Sprint](https://make.fun/bounty/u-anii-rapid-btc-call-sprint-5befcdb8) on make.fun.

## The call

> Bitcoin retests $42,000 within 48 hours: the quantum scare broke realized price near $52,500 and $715M of ETF outflows says dip buyers are spent.

Grounded in the live market on 5 Dec 2026 (~08:15 WIB): BTC ~$44.6k after plunging to a $41.7k intraday low, down ~13% in a day on quantum-cryptography fears, with $3.62B of liquidations (87% longs) and record $715M spot-ETF outflows. BTC broke below realized price near $52,500, so the bounce off $42k reads as a short-covering relief, not a reversal — a retest of the low comes first.

## How to run it

Requires Node 22.18+ (the grader runs Node 22.23.4).

```sh
node main.ts
```

`main.ts` holds the call as a constant, validates it against the gate (1–160 characters, not only whitespace, a single line), and writes it deterministically to `/output/entry.txt`. Every filesystem write outside `/output` is guarded so a failed write can never fail the run in the grader sandbox, where `/bot` and the working directory are read-only. Running it twice produces byte-identical output.
