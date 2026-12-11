# 0003. Year-over-year dilution from fundamentalsTimeSeries

## Context

`getSharesHistoryYoYChange` in `app/api/ticker/[symbol]/route.ts` computes share dilution over one year. `incomeStatementHistory` is deprecated in yahoo-finance2; `fundamentalsTimeSeries` is the recommended replacement.

## Decision

- Use `fundamentalsTimeSeries` over the last year.
- Try quarterly data first (more granular), comparing with the value four quarters ago; fall back to annual data, comparing with the value one year ago.
- Read `sharesOutstanding`, falling back to `commonStock`.
- Accept the result only if it is between -50% and +500%; otherwise return null.

## Consequences

Flags: above 20% is "High dilution", above 10% "Moderate dilution", below -5% "Share buybacks". Out-of-range values and API failures show no dilution flag.
