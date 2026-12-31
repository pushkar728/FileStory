import { z } from 'zod';
const n = z.number().nullish(), s = z.string().nullish();
export const RawFiling = z.looseObject({ id: z.string(), form: z.string(), filed: s, financial_year: s, unit: s, revenue: n, profit: n, note: s, name: s, lender: s, amount_inr: n, raised_inr: n, capital_inr: n, shares: n, shareholders: n, directors: z.array(z.string()).nullish() });
export const RawFile = z.object({ company: z.string(), note: s, filings: z.array(z.unknown()) });
export type Filing = z.infer<typeof RawFiling> & { date: string | null; duplicate: boolean; superseded: boolean };
