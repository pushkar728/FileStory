import { useMemo } from 'react';
import raw from '../data/filings.json';
import { parseFilings } from '../services/filingParser';
import { normalize } from '../services/financialNormalizer';
import { detect } from '../services/anomalyDetector';
export function loadCompany(input: unknown) {
  try {
    if (typeof input === 'string') { try { input = JSON.parse(input); } catch { return { error: 'The file is not valid JSON.' }; } }
    const p = parseFilings(input), years = normalize(p.filings);
    return { ...p, years, anomalies: detect(p.filings, years, p.rejected) };
  } catch (e) { return { error: e instanceof Error ? e.message : 'Unknown error' }; }
}
export type Company = Exclude<ReturnType<typeof loadCompany>, { error: string }>;
export const useCompanyData = () => useMemo(() => loadCompany(raw), []);
