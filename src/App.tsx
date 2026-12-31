import Dashboard from './pages/Dashboard';
import { useCompanyData } from './hooks/useCompanyData';
export default function App() {
  const r = useCompanyData();
  if ('error' in r) return <p role="alert" className="p-8">Could not read the filings: {r.error}</p>;
  return <Dashboard data={r} />;
}
