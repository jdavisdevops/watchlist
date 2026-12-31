import assert from "node:assert/strict";
import { yearOverYearChange } from "../lib/dilution";

const row = (date: string, ordinarySharesNumber?: number) => ({ date: new Date(date), ordinarySharesNumber });

const quarters = [
  row("2025-06-30"),
  row("2026-09-30", 120),
  row("2025-09-30", 100),
  row("2025-12-31", 110),
];
assert.ok(Math.abs(yearOverYearChange(quarters)! - 0.2) < 1e-9);
assert.equal(yearOverYearChange([row("2026-09-30", 120), row("2026-06-30", 100)]), null);
assert.equal(yearOverYearChange([row("2025-09-30", 1), row("2026-09-30", 100)]), null);
assert.equal(yearOverYearChange([]), null);
const epoch = { date: Date.parse("2025-09-30") / 1000, ordinarySharesNumber: 100 };
assert.ok(Math.abs(yearOverYearChange([epoch, row("2026-09-30", 90)])! + 0.1) < 1e-9);

console.log("dilution: ok");
