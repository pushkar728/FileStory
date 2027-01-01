import { Bar, CartesianGrid, Cell, ComposedChart, Line, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import type { Year } from '../types/company';
import { money, type Unit } from '../utils/currency';
export default function Chart({ years, flagged, u }: { years: Year[]; flagged: Set<string>; u: Unit }) {
  return <ResponsiveContainer width="100%" height={300}><ComposedChart data={years}><CartesianGrid vertical={false} stroke="#E2E0D8" /><XAxis dataKey="fy" fontSize={12} /><YAxis width={70} fontSize={12} tickFormatter={(v: number) => money(v, u)} /><Tooltip formatter={v => money(Number(v), u)} /><Bar dataKey="revenue" name="Revenue" fill="#0F1B33">{years.map(y => <Cell key={y.fy} fill={flagged.has(y.fy) ? '#B45309' : '#0F1B33'} />)}</Bar><Line dataKey="profit" name="Profit" stroke="#047857" strokeWidth={2} /></ComposedChart></ResponsiveContainer>;
}
