import { useState } from 'react';
import type { Filing } from '../types/filing';
import { money, toLakhs } from '../utils/currency';
import { showDate } from '../utils/date';
export default function Register({ filings }: { filings: Filing[] }) {
  const [q, setQ] = useState(''), [form, setForm] = useState(''), [asc, setAsc] = useState(false), [limit, setLimit] = useState(50);
  const rows = filings.filter(f => (!form || f.form === form) && `${f.id} ${f.form} ${f.financial_year ?? ''} ${f.name ?? ''} ${f.lender ?? ''}`.toLowerCase().includes(q.toLowerCase()))
    .sort((a, b) => (a.date ?? '').localeCompare(b.date ?? '') * (asc ? 1 : -1));
  return <section id="register" className="card"><h2 className="text-xl">Filing register</h2>
    <div className="flex flex-wrap gap-2 my-3">
      <input aria-label="Search filings" placeholder="Search filings" value={q} onChange={e => setQ(e.target.value)} className="border border-line rounded px-3 py-2" />
      <select aria-label="Filter by type" value={form} onChange={e => setForm(e.target.value)} className="border border-line rounded px-3"><option value="">All types</option>{[...new Set(filings.map(f => f.form))].map(f => <option key={f}>{f}</option>)}</select>
      <button onClick={() => setAsc(!asc)} className="border border-line rounded px-3">{asc ? 'Oldest first' : 'Newest first'}</button>
    </div>
    <div className="overflow-x-auto" tabIndex={0} role="region" aria-label="Filing register table"><table className="w-full text-sm text-left whitespace-nowrap"><thead className="bg-low"><tr>{['ID','Type','Filed','Year','Revenue as filed','Revenue (lakhs)','Profit (lakhs)','Status'].map(h => <th scope="col" key={h} className="p-2">{h}</th>)}</tr></thead>
      <tbody>{rows.slice(0, limit).map((f, i) => <tr key={f.id + i} className="border-t border-line">{[f.id, f.form, showDate(f.date), f.financial_year ?? '—', f.revenue == null ? '—' : `${f.revenue} ${f.unit}`, f.form === 'Accounts' ? money(toLakhs(f.revenue, f.unit)) : '—', f.form === 'Accounts' ? money(toLakhs(f.profit, f.unit)) : '—', f.duplicate ? 'Duplicate, excluded' : f.superseded ? 'Superseded' : 'Processed'].map((c, j) => <td key={j} className="p-2">{c}</td>)}</tr>)}</tbody></table></div>
    {rows.length > limit && <button onClick={() => setLimit(limit + 50)} className="border border-line rounded px-3 mt-3">Show 50 more ({rows.length - limit} left)</button>}
    {!rows.length && <p className="p-4 text-muted">No filings match. Clear the search or filter.</p>}</section>;
}
