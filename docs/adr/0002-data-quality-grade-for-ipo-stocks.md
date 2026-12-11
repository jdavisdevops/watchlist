# 0002. Data-quality grade is lenient for IPO stocks

## Context

`assessDataQuality` in `app/api/ticker/[symbol]/route.ts` grades each row `complete`, `partial`, `minimal` or `unavailable`. Newly IPO'd stocks may not have shares outstanding or float immediately.

## Decision

A stock is treated as an IPO when it has an IPO date. Key fields are market cap (required), shares outstanding (required only for non-IPO stocks), sector and float (both optional).

- IPO stocks with comprehensive data and a market cap: `complete` at 60% field coverage with all required fields, `partial` at 40%, otherwise `partial` with a "limited data" message. With only price data: `minimal`.
- Established stocks use stricter criteria: `complete` at 75%, `partial` at 50%.
- Price data without comprehensive data is `partial` or lower.

## Consequences

The card shows IPO-specific messages explaining that fields may appear over time, instead of flagging a new listing as broken.
