import { useRef } from 'react';
import { Upload } from 'lucide-react';
type Props = { status: { busy?: boolean; error?: string; message?: string }; isUpload: boolean; load: (f: File) => void; restore: () => void };
export default function UploadBar({ status, isUpload, load, restore }: Props) {
  const input = useRef<HTMLInputElement>(null);
  return <div className="text-sm space-y-2">
    <div className="flex flex-wrap gap-2">
      <button disabled={status.busy} onClick={() => input.current?.click()} className="border border-line bg-white rounded px-3 flex items-center gap-2"><Upload size={18} aria-hidden />Upload Filings</button>
      {isUpload && <button disabled={status.busy} onClick={restore} className="border border-line rounded px-3">Restore Demo Data</button>}
      <input ref={input} type="file" accept=".json,application/json" hidden onChange={e => { const f = e.target.files?.[0]; e.target.value = ''; if (f) load(f); }} />
    </div>
    <p role="status" className="text-muted break-words">{status.busy ? 'Processing filings…' : status.message ?? 'Files are processed in your browser and are not sent anywhere.'}</p>
    {status.error && <p role="alert" className="text-bad break-words">{status.error} The data on screen is unchanged.</p>}
  </div>;
}
