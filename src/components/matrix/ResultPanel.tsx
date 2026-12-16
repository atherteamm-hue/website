import type { RefObject } from 'react';
import { ArrowLeft, ChevronLeft, ChevronRight, Layers, Pause, Play } from 'lucide-react';
import type { Frac, MathStep } from '../../utils/matrix/index';
import { StepCard } from './StepCard';

interface ResultPanelProps {
  resultsRef: RefObject<HTMLDivElement | null>;
  finalResult: string;
  steps: MathStep[];
  shown: MathStep[];
  fmt: (f: Frac) => string;
  viewMode: 'all' | 'player';
  activeIdx: number;
  isPlaying: boolean;
  onBackToEdit: () => void;
  onViewAll: () => void;
  onViewPlayer: () => void;
  onPrev: () => void;
  onTogglePlay: () => void;
  onNext: () => void;
}

export function ResultPanel({
  resultsRef, finalResult, steps, shown, fmt, viewMode, activeIdx, isPlaying,
  onBackToEdit, onViewAll, onViewPlayer, onPrev, onTogglePlay, onNext
}: ResultPanelProps) {
  return (
          <div ref={resultsRef} className="flex flex-col gap-5 scroll-mt-4">
            {finalResult && (
              <div className="p-5 bg-emerald-50 text-emerald-900 font-black text-lg md:text-xl text-center rounded-3xl border border-emerald-200 break-words">
                {finalResult}
              </div>
            )}

            {steps.length > 0 && (
              <div className="flex flex-wrap justify-between items-center gap-3 bg-white p-4 rounded-2xl border border-neutral-200 shadow-sm">
                <div className="flex flex-wrap gap-2">
                  <button 
                    onClick={onBackToEdit} 
                    className="px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 bg-red-50 text-red-600 hover:bg-red-100 border border-red-100 transition-colors"
                  >
                    <ArrowLeft size={14} /> Back to Edit
                  </button>

                  <button onClick={onViewAll} className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-1 ${viewMode === 'all' ? 'bg-black text-white' : 'bg-neutral-100'}`}>
                    <Layers size={14} /> Full solution ({steps.length})
                  </button>
                  <button onClick={onViewPlayer} className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-1 ${viewMode === 'player' ? 'bg-blue-600 text-white' : 'bg-neutral-100'}`}>
                    <Play size={14} /> Step player
                  </button>
                </div>
                {viewMode === 'player' && (
                  <div className="flex items-center gap-2">
                    <button onClick={onPrev} disabled={activeIdx === 0} aria-label="Previous step" className="p-2 bg-neutral-100 rounded-xl disabled:opacity-40"><ChevronLeft size={18} /></button>
                    <button onClick={onTogglePlay} className="px-3 py-2 bg-black text-white text-xs font-bold rounded-xl flex items-center gap-1">
                      {isPlaying ? <><Pause size={13} /> Pause</> : <><Play size={13} /> Play</>}
                    </button>
                    <button onClick={onNext} disabled={activeIdx >= steps.length - 1} aria-label="Next step" className="p-2 bg-neutral-100 rounded-xl disabled:opacity-40"><ChevronRight size={18} /></button>
                    <span className="text-xs font-bold text-neutral-500 w-14 text-center">{Math.min(activeIdx, steps.length - 1) + 1} / {steps.length}</span>
                  </div>
                )}
                {viewMode === 'player' && (
                  <div className="basis-full h-1.5 bg-neutral-100 rounded-full overflow-hidden">
                    <div className="h-full bg-blue-600 transition-all" style={{ width: `${((Math.min(activeIdx, steps.length - 1) + 1) / steps.length) * 100}%` }} />
                  </div>
                )}
              </div>
            )}

            {shown.map((step, i) => {
              const n = viewMode === 'player' ? Math.min(activeIdx, steps.length - 1) + 1 : i + 1;
              return <StepCard key={`${viewMode}-${n}`} step={step} label={`Step ${n}`} fmt={fmt} />;
            })}
          </div>
  );
}
