import { RawFile, RawFiling, type Filing } from '../types/filing';
import { toISO } from '../utils/date';
export function parseFilings(input: unknown) {
  const file = RawFile.parse(input);
  const rejected: { row: number; reason: string }[] = [], seen = new Set<string>(), filings: Filing[] = [];
  file.filings.forEach((row, i) => {
    const r = RawFiling.safeParse(row);
    if (!r.success) return void rejected.push({ row: i + 1, reason: r.error.issues.slice(0, 2).map(x => `${x.path.join('.') || 'row'}: ${x.message}`).join('; ') });
    const date = toISO(r.data.filed);
    const key = JSON.stringify(Object.entries({ ...r.data, filed: date ?? r.data.filed }).sort());
    filings.push({ ...r.data, date, duplicate: seen.has(key), superseded: false });
    seen.add(key);
  });
  return { company: file.company, note: file.note, filings, rejected };
}
