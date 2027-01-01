import type { Filing } from '../types/filing';
import type { Year } from '../types/company';
import { money, toLakhs, type Unit } from '../utils/currency';
import { showDate } from '../utils/date';
export function story(company: string, filings: Filing[], years: Year[], u: Unit, flagged: Set<string>) {
  const live = filings.filter(f => !f.duplicate), inc = live.find(f => f.form === 'Incorporation');
  const have = years.filter(y => y.revenue != null), first = have[0], last = have.at(-1), profit = years.find(y => (y.profit ?? 0) > 0);
  const losses = years.filter(y => (y.profit ?? 0) < 0).map(y => y.fy);
  const summary = [
    inc ? `${company} was incorporated on ${showDate(inc.date)}.` : `No incorporation filing for ${company} is in the data.`,
    first && last ? `Reported revenue was ${money(first.revenue, u)} in ${first.fy} and ${money(last.revenue, u)} in ${last.fy}.` : 'No revenue is reported.',
    profit ? `A profit was first reported for ${profit.fy}.` : '',
    losses.length ? `Losses were reported for ${losses.join(' and ')}.` : '',
    'Gaps and unusual values are listed under data quality; no causes are inferred.'].filter(Boolean).join(' ');
  const yearly = years.map((y, i) => {
    if (y.revenue == null) return `${y.fy}: accounts not reported.`;
    const p = years[i - 1], dir = y.growth == null ? '' : `, ${y.growth < 0 ? 'down' : 'up'} ${Math.abs(y.growth).toFixed(1)}%`;
    const turn = p?.profit != null && p.profit < 0 && (y.profit ?? 0) > 0 ? ' It moved from loss to profit.' : '';
    return `${y.fy}: reported revenue ${money(y.revenue, u)}${dir}; profit ${money(y.profit, u)}.${turn}${live.some(f => f.id === y.filingId && f.note === 'Revised') ? ` Revised filing ${y.filingId} used.` : ''}${flagged.has(y.fy) ? ' Revenue change flagged for review.' : ''}`;
  });
  const events = live.filter(f => !['Accounts', 'Annual return'].includes(f.form)).map(f => ({ f, text:
    f.form === 'Incorporation' ? `Directors: ${f.directors?.join(', ') ?? 'not reported'}; capital ${money(toLakhs(f.capital_inr, 'rupees'), u)}` :
    f.form === 'Share allotment' ? `${f.shares?.toLocaleString('en-IN') ?? 'Unreported number of'} shares, raised ${money(toLakhs(f.raised_inr, 'rupees'), u)}` :
    f.lender ? `${f.lender}, ${money(toLakhs(f.amount_inr, 'rupees'), u)}` : f.name ?? 'See filing' })).sort((a, b) => (a.f.date ?? '').localeCompare(b.f.date ?? ''));
  const holders = live.filter(f => f.shareholders != null).map(f => `${f.shareholders} (${f.financial_year})`).slice(-10).join(', ');
  return { summary, yearly, events, holders };
}
