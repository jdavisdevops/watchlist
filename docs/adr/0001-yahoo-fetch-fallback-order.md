# 0001. Yahoo Finance fetch fallback order

## Context

`pullRow` in `app/api/ticker/[symbol]/route.ts` builds one ticker row from yahoo-finance2. No single call returns every field, and newly IPO'd stocks often miss fields in one module that another module has.

## Decision

Fetch in this order, merging each result without overwriting a field that already has a value (`mergeExtractedData`, which prefers the longer text for descriptions):

1. PRIMARY: one `quoteSummary` with a comprehensive module combination optimized for IPO stocks: `price`, `quoteType`, `summaryDetail`, `summaryProfile`, `defaultKeyStatistics`, `financialData`, `calendarEvents` (important for IPO dates) and `assetProfile` (additional company info).
2. SECONDARY: `quote()` for real-time data.
3. `summaryDetail` alone if 52-week high and average volume are still missing.
4. TERTIARY: single modules only for missing critical fields: float, sector, market cap, institutional ownership.
5. QUATERNARY: an alternative combination (`price`, `summaryDetail`, `quoteType`, `defaultKeyStatistics`) if market cap or shares outstanding are still missing.
6. LAST RESORT: `search()` to verify the ticker exists when nothing else returned data.

Throw `All data retrieval methods failed` only when no step returned anything. A missing IPO date is fetched once more from `calendarEvents`. A step that fails with a not-found error (`lib/yahooErrors.ts`) is skipped; any other error, such as a rate limit, propagates out of `pullRow`.

## Consequences

One ticker can cost up to about ten Yahoo calls. The `dataSources` list records which steps succeeded and feeds the data-quality grade (ADR 0002).
