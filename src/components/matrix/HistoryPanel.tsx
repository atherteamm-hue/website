import { opOf } from './catalog';
import type { HistoryItem } from './helpers';

interface HistoryPanelProps {
  history: HistoryItem[];
  onRestore: (h: HistoryItem) => void;
  onClear: () => void;
}

export function HistoryPanel({ history, onRestore, onClear }: HistoryPanelProps) {
  return (
            <div className="bg-white border border-neutral-200 rounded-2xl p-4 flex flex-wrap gap-2 items-center">
              {history.length === 0 && <span className="text-sm text-neutral-500">No calculations yet. Press Simulate and it will appear here.</span>}
              {history.map(h => (
                <button key={h.id} onClick={() => onRestore(h)} className="px-3 py-1.5 bg-neutral-100 hover:bg-neutral-200 rounded-lg text-xs font-bold">
                  {opOf(h.op).label.split('(')[0].trim()} · {h.rows}×{h.cols}
                </button>
              ))}
              {history.length > 0 && (
                <button onClick={onClear} className="ml-auto text-xs font-bold text-red-500 hover:underline">Clear history</button>
              )}
            </div>
  );
}
