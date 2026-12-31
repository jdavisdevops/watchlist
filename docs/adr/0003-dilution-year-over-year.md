# 0003. Year-over-year dilution from fundamentalsTimeSeries

## Context

`getSharesHistoryYoYChange` in `app/api/ticker/[symbol]/route.ts` computes share dilution over one year. `incomeStatementHistory` is deprecated in yahoo-finance2; `fundamentalsTimeSeries` is the recommended replacement.

## Decision

- Read quarterly balance sheets with `type: "quarterly"` and `module: "balance-sheet"`, over about 18 months.
- Compare the latest reported `ordinarySharesNumber` with the one a year earlier, within 45 days. Both sides come from the same filing field, so companies with several share classes compare correctly (`lib/dilution.ts`).
- Skip the library's result validation. It rejects partial quarters that Yahoo returns for common tickers such as AAPL.
- Accept the result only if it is between -50% and +500%; otherwise return null.

## Consequences

Flags: above 20% is "High dilution", above 10% "Moderate dilution", below -5% "Share buybacks". Dilution is optional: any failure here is logged and shows no flag, and never fails the ticker. A stock split between the two filings can look like dilution.
