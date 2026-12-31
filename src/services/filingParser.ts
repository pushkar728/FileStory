import { RawFile, RawFiling, type Filing } from '../types/filing';
import { toISO } from '../utils/date';
export function parseFilings(input: unknown) {
  const file = RawFile.parse(input);
  const rejected: number[] = [], seen = new Set<string>(), filings: Filing[] = [];
  file.filings.forEach((row, i) => {
    const r = RawFiling.safeParse(row);
    if (!r.success) return void rejected.push(i + 1);
    const date = toISO(r.data.filed);
    const key = JSON.stringify(Object.entries({ ...r.data, filed: date ?? r.data.filed }).sort());
    filings.push({ ...r.data, date, duplicate: seen.has(key), superseded: false });
    seen.add(key);
  });
  return { company: file.company, note: file.note, filings, rejected };
}
