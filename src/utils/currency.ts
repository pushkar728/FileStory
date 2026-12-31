const factor: Record<string, number> = { rupees: 1 / 100000, lakhs: 1, crores: 100 };
export const toLakhs = (v: number | null | undefined, unit?: string | null) => v == null || !unit || !(unit in factor) ? null : +(v * factor[unit]).toFixed(4);
export type Unit = 'lakhs' | 'crores';
export const money = (l: number | null, u: Unit = 'lakhs') => l == null ? 'Not reported' : `${l < 0 ? '-' : ''}₹${Math.abs(u === 'crores' ? l / 100 : l).toLocaleString('en-IN', { maximumFractionDigits: u === 'crores' ? 4 : 2 })} ${u === 'crores' ? 'Cr' : 'L'}`;
