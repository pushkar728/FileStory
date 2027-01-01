import { lazy, Suspense, useEffect, useState, type ReactNode } from 'react';
import { Download, FileCheck2 } from 'lucide-react';
import type { Company } from '../hooks/useCompanyData';
import Register from '../components/Register';
import { story } from '../services/storyGenerator';
import { money, type Unit } from '../utils/currency';
import { pct } from '../utils/calculations';
import { showDate } from '../utils/date';
const Chart = lazy(() => import('../components/Chart').catch(() => ({ default: () => <p className="h-[300px]">The chart could not load. Reload the page.</p> })));
const nav = [['story','Company story'],['financials','Financial performance'],['timeline','Filing timeline'],['quality','Data quality'],['register','Filing register'],['method','Methodology']];
const tone = { High: 'text-bad', Medium: 'text-warn', Low: 'text-accent' };
export default function Dashboard({ data, toolbar }: { data: Company; toolbar: ReactNode }) {
  const [u, setU] = useState<Unit>('lakhs'), [shown, setShown] = useState(50);
  useEffect(() => { document.getElementById(location.hash.slice(1))?.scrollIntoView(); }, []);
  const flagged = new Set(data.years.filter(y => data.anomalies.some(a => a.category === 'Revenue swing' && a.filings[1] === y.filingId)).map(y => y.fy));
  const s = story(data.company, data.filings, data.years, u, flagged);
  const last = [...data.years].reverse().find(y => y.revenue != null);
  const rank = { High: 0, Medium: 1, Low: 2 };
  const isTrend = (a: Company['anomalies'][number]) => a.kind === 'Suspicious trend' && a.severity !== 'High';
  const main = data.anomalies.filter(a => !isTrend(a)).sort((a, b) => rank[a.severity] - rank[b.severity]);
  const trends = data.anomalies.filter(isTrend);
  const card = (a: Company['anomalies'][number]) => <article key={a.id} className="card text-sm"><p className={`font-semibold ${tone[a.severity]}`}>{a.severity} severity, {a.kind.toLowerCase()}</p><h3 className="text-base">{a.title}</h3><p>{a.description}</p><p className="mt-2"><b>Why it matters:</b> {a.why}</p><p><b>Impact on story:</b> {a.impact}</p><p><b>Detection:</b> {a.logic}</p><p><b>Handling:</b> {a.handling}</p><p className="text-muted">Filing IDs: {a.filings.slice(0, 20).join(', ') + (a.filings.length > 20 ? ` and ${a.filings.length - 20} more` : '') || 'none, because no filing exists'}</p></article>;
  const download = () => {
    const text = [`# ${data.company}`, data.note ?? '', s.summary, '## By year', ...s.yearly, '## Data quality', ...data.anomalies.map(a => `- ${a.severity}: ${a.title}. ${a.handling}`)].join('\n\n');
    const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([text])); a.download = 'company-story.md'; a.click(); URL.revokeObjectURL(a.href);
  };
  const kpis = [['Latest reported revenue', money(last?.revenue ?? null, u)], ['Latest reported profit', money(last?.profit ?? null, u)], ['Profit margin (calculated)', pct(last?.margin ?? null)], ['Revenue growth (calculated)', pct(last?.growth ?? null)]];
  return <div className="lg:flex min-h-screen">
    <aside className="bg-white border-b lg:border-r border-line lg:w-64 lg:h-screen sticky top-0 p-4 z-10">
      <p className="flex gap-2 items-center font-head font-bold"><FileCheck2 aria-hidden />Filesure</p>
      <nav aria-label="Sections" className="flex lg:flex-col gap-1 mt-3 overflow-x-auto">{nav.map(([id, t]) => <a key={id} href={`#${id}`} className="rounded px-3 py-2 whitespace-nowrap text-sm hover:bg-low">{t}</a>)}</nav></aside>
    <main className="flex-1 min-w-0 max-w-5xl mx-auto p-4 lg:p-8 space-y-6">
      <header className="flex flex-wrap justify-between gap-3"><div><h1 className="text-3xl">{data.company}</h1><p className="text-muted text-sm">{data.note} {data.filings.length} rows, {new Set(data.filings.map(f => f.id)).size} unique IDs.</p></div>
        <div className="flex gap-2 items-start"><button onClick={() => setU(u === 'lakhs' ? 'crores' : 'lakhs')} className="border border-line rounded px-3 py-2">Show in {u === 'lakhs' ? 'crores' : 'lakhs'}</button><button onClick={download} className="bg-primary text-white rounded px-3 py-2 flex gap-2"><Download size={18} aria-hidden />Export report</button></div></header>
      {toolbar}
      {!data.filings.length ? <section className="card text-center"><h2 className="text-xl">No filings to show</h2><p className="text-muted">This file has an empty filings list. Upload another file or restore the demo data.</p></section> : <>
      <section id="story" className="card"><h2 className="text-xl mb-2">The company’s story</h2><p className="leading-relaxed">{s.summary}</p><ul className="mt-3 space-y-1 text-sm text-muted">{s.yearly.map(t => <li key={t}>{t}</li>)}</ul>{s.holders && <p className="text-sm mt-2">Shareholders: {s.holders}</p>}</section>
      <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-4">{kpis.map(([k, v]) => <div key={k} className="card"><p className="text-sm text-muted">{k}</p><p className="text-2xl font-head font-bold">{v}</p><p className="text-xs text-muted">{last ? `FY ${last.fy}` : ''}{k.startsWith('Revenue growth') && last && flagged.has(last.fy) && <b className="block text-warn">Flagged for review</b>}</p></div>)}</div>
      <section id="financials" className="card"><h2 className="text-xl">Financial performance</h2><p className="text-sm text-muted mb-3">Bars: revenue. Line: profit. Amber bars: flagged revenue change. Gaps mean not reported.</p>
        {data.years.length ? <Suspense fallback={<p className="h-[300px]">Loading chart…</p>}><Chart years={data.years} flagged={flagged} u={u} /></Suspense> : <p>No accounts to chart.</p>}
        <div className="overflow-x-auto mt-4" tabIndex={0} role="region" aria-label="Yearly figures"><table className="w-full text-sm whitespace-nowrap text-left"><thead className="bg-low"><tr>{['Year', 'Revenue', 'Profit', 'Margin', 'Revenue growth', 'Profit change'].map(h => <th scope="col" key={h} className="p-2">{h}</th>)}</tr></thead>
          <tbody>{data.years.map(y => <tr key={y.fy} className="border-t border-line">{[y.fy, money(y.revenue, u), money(y.profit, u), pct(y.margin), pct(y.growth), y.change == null ? 'Not calculated' : money(y.change, u)].map((c, i) => <td key={i} className="p-2">{c}</td>)}</tr>)}</tbody></table></div></section>
      <section id="timeline" className="card"><h2 className="text-xl mb-3">Company timeline</h2>{!s.events.length && <p className="text-muted">No events to show.</p>}<ol className="border-l border-line">{s.events.slice(0, shown).map(({ f, text }, i) => <li key={`${f.id}-${i}`} className="pl-4 pb-4"><p className="text-xs text-muted">{showDate(f.date)}, {f.id}</p><h3>{f.form}</h3><p className="text-sm">{text}</p></li>)}</ol>{s.events.length > shown && <button onClick={() => setShown(shown + 50)} className="border border-line rounded px-3">Show more events ({s.events.length - shown} left)</button>}</section>
      <section id="quality"><h2 className="text-xl mb-3">What needs attention?</h2><div className="grid md:grid-cols-2 gap-4">{main.slice(0, shown).map(card)}</div>
        {trends.length > 0 && <details className="mt-4"><summary className="card cursor-pointer font-semibold">Trends to review ({trends.length})</summary><div className="grid md:grid-cols-2 gap-4 mt-4">{trends.slice(0, shown).map(card)}</div></details>}{Math.max(main.length, trends.length) > shown && <button onClick={() => setShown(shown + 50)} className="border border-line rounded px-3 mt-3">Show more alerts</button>}</section>
      <Register filings={data.filings} />
      <section id="method" className="card text-sm"><h2 className="text-xl mb-2">How we handled the filings</h2><p>Amounts are converted to INR lakhs. Exact duplicates count once. Revised accounts take priority. Missing values are never zero. Suspicious values are flagged, not corrected.</p></section>
      </>}
    </main></div>;
}
