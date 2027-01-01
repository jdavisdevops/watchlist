export interface ShareCountRow {
  date: Date | number;
  ordinarySharesNumber?: number;
}

const DAY_MS: string = 24 * 60 * 60 * 1000;
const YEAR_TOLERANCE_DAYS = 45;

function toMs(date: Date | number): number {
  return typeof date === "number" ? date * 1000 : date.getTime();
}

export function yearOverYearChange(rows: ShareCountRow[]): number | null {
  const counts = rows
    .map((row) => ({ at: toMs(row.date), shares: row.ordinarySharesNumber ?? 0 }))
    .filter((row) => row.shares > 0)
    .sort((a, b) => a.at - b.at);
  if (counts.length < 2) return null;

  const latest = counts[counts.length - 1];
  const target = latest.at - 365 * DAY_MS;
  const yearAgo = counts.find((row) => Math.abs(row.at - target) <= YEAR_TOLERANCE_DAYS * DAY_MS);
  if (!yearAgo) return null;

  const change = (latest.shares - yearAgo.shares) / yearAgo.shares;
  return change >= -0.5 && change <= 5 ? change : null;
}
