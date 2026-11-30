import { Calculator, History as HistoryIcon, Check, Copy, FileText, X } from 'lucide-react';

interface HeaderProps {
  useFractions: boolean;
  showHistory: boolean;
  historyCount: number;
  hasSteps: boolean;
  copied: boolean;
  isExporting: boolean;
  onToggleFractions: () => void;
  onToggleHistory: () => void;
  onCopyLatex: () => void;
  onExportPDF: () => void;
  onClose: () => void;
}

export function Header({
  useFractions, showHistory, historyCount, hasSteps, copied, isExporting,
  onToggleFractions, onToggleHistory, onCopyLatex, onExportPDF, onClose
}: HeaderProps) {
  return (
        <div className="shrink-0 flex flex-wrap justify-between items-center gap-3 px-5 py-4 bg-white shadow-sm z-30">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-black text-white rounded-2xl"><Calculator size={22} /></div>
            <div>
              <h2 className="text-xl font-black uppercase tracking-tight">Athar Matrix Studio</h2>
              <p className="text-xs font-semibold text-neutral-500">Exact rational engine · every step explained</p>
            </div>
          </div>
          <div className="flex flex-wrap gap-2 items-center">
            <button onClick={onToggleFractions} className={`px-4 py-2 rounded-xl text-xs font-bold border ${useFractions ? 'bg-black text-white border-black' : 'bg-white border-neutral-300'}`}>
              {useFractions ? 'Fractions (1/3)' : 'Decimals (0.333)'}
            </button>
            <button onClick={onToggleHistory} className="px-3 py-2 bg-white border border-neutral-300 rounded-xl text-xs font-bold flex gap-1 items-center">
              <HistoryIcon size={15} /> History ({historyCount})
            </button>
            {hasSteps && (
              <>
                <button onClick={onCopyLatex} className="px-3 py-2 bg-white border border-neutral-300 rounded-xl text-xs font-bold flex gap-1 items-center">
                  {copied ? <Check size={15} className="text-emerald-600" /> : <Copy size={15} />} LaTeX
                </button>
                <button onClick={onExportPDF} disabled={isExporting} className={`px-3 py-2 ${isExporting ? 'bg-blue-400' : 'bg-blue-600'} text-white rounded-xl text-xs font-bold flex gap-1 items-center`}>
                  <FileText size={15} /> {isExporting ? 'Generating PDF...' : 'Export PDF'}
                </button>
              </>
            )}
            <button onClick={onClose} aria-label="Close" className="p-2 bg-neutral-100 hover:bg-red-100 text-neutral-500 hover:text-red-600 rounded-full transition-colors"><X size={20} /></button>
          </div>
        </div>
  );
}
