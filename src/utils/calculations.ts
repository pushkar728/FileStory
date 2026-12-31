export const margin = (p: number | null, r: number | null) => (p == null || !r ? null : (p / r) * 100);
export const growth = (now: number | null, prev: number | null) => (now == null || prev == null || prev <= 0 ? null : ((now - prev) / prev) * 100);
export const pct = (v: number | null) => (v == null ? 'Not calculated' : `${v.toFixed(1)}%`);
