import type { Filing } from '../types/filing';
import type { Anomaly, Year } from '../types/company';
const meta: Record<string, [Anomaly['kind'], string]> = {
  Duplicate: ['Data inconsistency', 'None on totals: the repeated record is not counted.'],
  Units: ['Reporting format', 'None after conversion to lakhs.'],
  Revision: ['Reporting format', 'The story, chart and KPIs use the revised figures.'],
  'Missing year': ['Missing record', 'The history has a gap; growth cannot be calculated across a missing accounts year.'],
  Chronology: ['Data inconsistency', 'The loan sequence cannot be stated with confidence.'],
  'Revenue swing': ['Suspicious trend', 'The year is shown as filed and marked for review.'],
  'Profit swing': ['Suspicious trend', 'The profit trend needs review before conclusions are drawn.'],
  Malformed: ['Data inconsistency', 'Affected values are unavailable.'],
};
export function detect(filings: Filing[], years: Year[], rejected: { row: number; reason: string }[]): Anomaly[] {
  const out: Anomaly[] = [];
  const add = (category: string, severity: Anomaly['severity'], title: string, description: string, why: string, logic: string, handling: string, ids: string[] = []) =>
    out.push({ id: `A${out.length + 1}`, category, kind: meta[category][0], impact: meta[category][1], severity, title, description, why, logic, handling, filings: ids });
  const ids = filings.map(f => f.id);
  new Set(ids.filter((v, i) => ids.indexOf(v) !== i)).forEach(id => {
    const same = filings.some(f => f.id === id && f.duplicate);
    add('Duplicate', same ? 'Medium' : 'High', `Repeated filing ID ${id}`, same ? 'The records match once dates are normalised.' : 'Records share an ID but differ.', 'Could double count figures.', 'ID and content comparison', same ? 'Counted once; both kept in register.' : 'Both kept for review.', [id]);
  });
  const units = [...new Set(filings.flatMap(f => f.unit ?? []))];
  if (units.length > 1) add('Units', 'Low', 'Mixed monetary units', `Accounts use ${units.join(', ')}.`, 'Raw values are not comparable.', 'More than one unit present', 'Converted to lakhs; originals kept.', filings.filter(f => f.unit).map(f => f.id));
  filings.filter(f => f.note === 'Revised').forEach(f => add('Revision', 'Medium', `Revised accounts for ${f.financial_year}`, 'A later revised filing exists.', 'Figures differ from the first filing.', 'Note equals Revised', 'Revised figures used; earlier kept.', filings.filter(x => x.form === 'Accounts' && x.financial_year === f.financial_year).map(x => x.id)));
  years.filter(y => !y.filingId).forEach(y => add('Missing year', 'High', `No accounts for ${y.fy}`, 'The year is absent from the data.', 'Trend is broken.', 'Gap in year sequence', 'Shown as Not reported.'));
  const noReturn = years.filter(y => !filings.some(f => f.form === 'Annual return' && f.financial_year === y.fy)).map(y => y.fy);
  if (noReturn.length) { add('Missing year', 'Low', 'Annual returns not in dataset', noReturn.join(', '), 'Shareholder history is incomplete.', 'Year with no annual return', 'No values assumed.'); out.at(-1)!.impact = 'Shareholder counts are unknown for these years; revenue and profit are unaffected.'; }
  filings.filter(f => f.form === 'Loan repaid' && !f.duplicate).forEach(r => {
    const loans = filings.filter(l => l.form === 'Loan registered' && l.lender === r.lender && l.amount_inr === r.amount_inr);
    if (r.date && !loans.some(l => l.date && l.date <= r.date!)) add('Chronology', 'High', 'Repayment has no earlier loan registration', `${r.id} is dated ${r.date}, before any matching registration.`, 'The loan status is unclear.', 'Same lender and amount, date order', 'Dates left unchanged; verify.', [r.id, ...loans.map(l => l.id)]);
  });
  years.forEach((y, i) => {
    const p = years[i - 1];
    if (y.growth != null && Math.abs(y.growth) > 75) add('Revenue swing', y.growth < 0 ? 'High' : 'Medium', `Revenue ${y.growth > 0 ? 'up' : 'down'} ${Math.abs(y.growth).toFixed(1)}% in ${y.fy}`, [p, y].map(v => { const s = filings.find(x => x.id === v.filingId && !x.duplicate)!; return `${s.id} reports revenue of ${s.revenue} ${s.unit}`; }).join('; ') + '. The source may be correct.', 'May distort the story.', 'Absolute growth above 75%', 'Flagged; value not changed.', [p.filingId!, y.filingId!]);
    if (y.profit != null && p?.profit != null && (Math.sign(y.profit) !== Math.sign(p.profit) || Math.abs((y.change ?? 0) / (p.profit || 1)) > 1)) add('Profit swing', 'Medium', `Large profit change in ${y.fy}`, `${p.profit} to ${y.profit} lakhs.`, 'May signal a real shift or an error.', 'Sign change or change above 100%', 'Flagged; value not changed.', [p.filingId!, y.filingId!]);
  });
  filings.forEach(f => { if (!f.date || (f.form === 'Accounts' && (f.revenue == null || f.profit == null || !['rupees','lakhs','crores'].includes(f.unit ?? '')))) add('Malformed', 'High', `Incomplete filing ${f.id}`, 'Date, unit or figure is missing or invalid.', 'Cannot be fully used.', 'Field validation', 'Shown as Not reported.', [f.id]); });
  const known = ['Incorporation', 'Accounts', 'Annual return', 'Share allotment', 'Loan registered', 'Loan repaid', 'Director left', 'Director joined'];
  filings.forEach(f => {
    if (!known.includes(f.form)) add('Malformed', 'Low', `Unknown filing type in ${f.id}`, f.form, 'Its meaning is not interpreted.', 'Form not in the known list', 'Kept in register and timeline.', [f.id]);
    if (f.form === 'Accounts' && !/^(19|20)\d{2}-\d{2}$/.test(f.financial_year ?? '')) add('Malformed', 'High', `Invalid financial year in ${f.id}`, `Value: ${f.financial_year ?? 'missing'}`, 'The accounts cannot be placed in a year.', 'Format YYYY-YY', 'Excluded from calculations; kept in register.', [f.id]);
  });
  if (rejected.length) add('Malformed', 'High', 'Unreadable rows', rejected.slice(0, 10).map(r => `Row ${r.row} (${r.reason})`).join('. ') + (rejected.length > 10 ? `. ${rejected.length - 10} more.` : ''), 'Data is excluded.', 'Schema validation', 'Skipped.');
  return out;
}
