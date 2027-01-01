import { useMemo, useState } from 'react';
import { ZodError } from 'zod';
import raw from '../data/filings.json';
import { parseFilings } from '../services/filingParser';
import { normalize } from '../services/financialNormalizer';
import { detect } from '../services/anomalyDetector';
export function loadCompany(input: unknown) {
  try {
    if (typeof input === 'string') { try { input = JSON.parse(input); } catch { return { error: 'The file is not valid JSON.' }; } }
    const p = parseFilings(input), years = normalize(p.filings);
    return { ...p, years, anomalies: detect(p.filings, years, p.rejected) };
  } catch (e) {
    if (e instanceof ZodError) return { error: `The file does not match the filings format. Expected "company" (text) and "filings" (array). Problem at: ${e.issues.map(i => i.path.join('.') || 'top level').join(', ')}.` };
    return { error: e instanceof Error ? e.message : 'Unknown error' };
  }
}
export type Company = Exclude<ReturnType<typeof loadCompany>, { error: string }>;
type Upload = { error: string } | { data: Company; counts: { accepted: number; rejected: number; duplicates: number } };
export function readUpload(text: string): Upload {
  const r = loadCompany(text.replace(/^\uFEFF/, ''));
  if (r.error !== undefined) return { error: r.error };
  if (!r.filings.length && r.rejected.length) return { error: `All ${r.rejected.length} records were rejected. First problem: ${r.rejected[0].reason}.` };
  const duplicates = r.filings.filter(f => f.duplicate).length;
  return { data: r, counts: { accepted: r.filings.length - duplicates, rejected: r.rejected.length, duplicates } };
}
export function useCompanyData() {
  const demo = useMemo(() => loadCompany(raw), []);
  const [upload, setUpload] = useState<{ data: Company; version: number } | null>(null);
  const [status, setStatus] = useState<{ busy?: boolean; error?: string; message?: string }>({});
  async function load(file: File) {
    if (file.size > 10 * 1024 * 1024) return setStatus({ error: 'The file is larger than 10 MB.' });
    setStatus({ busy: true });
    try {
      const text = await file.text();
      await new Promise(done => setTimeout(done, 50));
      const r = readUpload(text);
      if ('error' in r) return setStatus({ error: r.error });
      setUpload(v => ({ data: r.data, version: (v?.version ?? 0) + 1 }));
      const c = r.counts;
      setStatus({ message: `${file.name}: ${c.accepted} accepted, ${c.rejected} rejected, ${c.duplicates} duplicates.` });
    } catch { setStatus({ error: 'The file could not be processed.' }); }
  }
  const restore = () => { setUpload(null); setStatus({ message: 'Demo data restored.' }); };
  return { data: upload?.data ?? demo, version: upload?.version ?? 0, isUpload: !!upload, status, load, restore };
}
