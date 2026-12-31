import { format, isValid, parse, parseISO } from 'date-fns';
export function toISO(v?: string | null): string | null {
  if (!v) return null;
  const d = /^\d{4}-\d{2}-\d{2}$/.test(v) ? parseISO(v) : /^\d{2}\/\d{2}\/\d{4}$/.test(v) ? parse(v, 'dd/MM/yyyy', new Date()) : null;
  return d && isValid(d) ? format(d, 'yyyy-MM-dd') : null;
}
export const showDate = (iso: string | null) => (iso ? format(parseISO(iso), 'd MMM yyyy') : 'Not reported');
