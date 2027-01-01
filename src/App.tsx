import Dashboard from './pages/Dashboard';
import UploadBar from './components/UploadBar';
import { useCompanyData } from './hooks/useCompanyData';
export default function App() {
  const { data, version, ...upload } = useCompanyData();
  if ('error' in data) return <p role="alert" className="p-8">Could not read the filings: {data.error}</p>;
  return <Dashboard key={version} data={data} toolbar={<UploadBar {...upload} />} />;
}
