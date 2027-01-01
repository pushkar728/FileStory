import type { Filing } from '../types/filing';
import type { Year } from '../types/company';
import { toLakhs } from '../utils/currency';
import { growth, margin } from '../utils/calculations';
export function normalize(filings: Filing[]): Year[] {
  const accounts = filings.filter(f => f.form === 'Accounts' && !f.duplicate && /^(19|20)\d{2}-\d{2}$/.test(f.financial_year ?? ''));
  if (!accounts.length) return [];
  const starts = accounts.map(f => +f.financial_year!.slice(0, 4));
  const years: Year[] = [];
  for (let y = Math.min(...starts); y <= Math.max(...starts); y++) {
    const fy = `${y}-${String((y + 1) % 100).padStart(2, '0')}`;
    const set = accounts.filter(f => f.financial_year === fy).sort((a, b) => (a.date ?? '').localeCompare(b.date ?? ''));
    const main = [...set].reverse().find(f => f.note === 'Revised') ?? set.at(-1);
    set.forEach(f => { f.superseded = f !== main; });
    const revenue = toLakhs(main?.revenue, main?.unit), profit = toLakhs(main?.profit, main?.unit), prev = years.at(-1);
    years.push({ fy, revenue, profit, filingId: main?.id ?? null, margin: margin(profit, revenue), growth: growth(revenue, prev?.revenue ?? null), change: profit == null || prev?.profit == null ? null : profit - prev.profit });
  }
  return years;
}
