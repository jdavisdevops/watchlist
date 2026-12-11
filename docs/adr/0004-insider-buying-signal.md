# 0004. Insider buying signal

## Context

`analyzeInsiderTransactions` and `getExecutiveWeight` in `app/api/ticker/[symbol]/route.ts`, and the insider flags in `pullRow`, turn Yahoo `insiderTransactions` into a buying signal.

## Decision

- Count only transactions from the last 90 days. A transaction is a buy on code `P` or buy/purchase/acquired/bought text, a sell on code `S` or sell/sale/disposed/sold text; others are skipped.
- A transaction's dollar value is Yahoo's `value`, else shares times a price found in its text. With neither, the transaction is skipped, never valued from today's price or the raw share count.
- Weight by role: CEO and CFO get 2x weight (most predictive per research); other officers, directors, presidents and VPs 1.5x; others 1x.
- A cluster is 3+ unique insiders buying within 60 days.
- Flag thresholds are tiered by market cap: small 50K under 100M cap (else 100K), medium 250K under 1B cap (else 500K), large 1M.

## Consequences

Flags read "Insider cluster buying", "Executive buying", "Net insider buying" or "Net insider selling" with the 90-day amount. A row with no counted transaction has no insider data.
