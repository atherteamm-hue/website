import React, { useState, useEffect, useMemo, useRef } from 'react';
import { createPortal } from 'react-dom';
import { AlertTriangle } from 'lucide-react';
import type { Frac, MathStep } from '../utils/matrix/index';
import { opOf } from './matrix/catalog';
import { HISTORY_KEY, resize1, resize2, type HistoryItem } from './matrix/helpers';
import { Header } from './matrix/Header';
import { HistoryPanel } from './matrix/HistoryPanel';
import { Controls } from './matrix/Controls';
import { InputPanel } from './matrix/InputPanel';
import { ResultPanel } from './matrix/ResultPanel';
import { runOperation } from './matrix/runOperation';
import { useLatexExport } from './matrix/useLatexExport';
import { usePdfExport } from './matrix/usePdfExport';

export function MatrixSimulatorModal({ onClose }: { onClose: () => void }) {
  const [operation, setOperation] = useState<string>('gauss');
  const def = opOf(operation);

  const [rows, setRows] = useState<number>(3);
  const [cols, setCols] = useState<number>(3);
  const [bCols, setBCols] = useState<number>(3);
  const [vecSize, setVecSize] = useState<number>(3);

  const [rawA, setRawA] = useState<string[][]>(() => resize2([], 3, 3));
  const [rawB, setRawB] = useState<string[][]>(() => resize2([], 3, 3));
  const [rawVecB, setRawVecB] = useState<string[]>(() => resize1([], 3));
  const [rawU, setRawU] = useState<string[]>(() => resize1([], 3));
  const [rawV, setRawV] = useState<string[]>(() => resize1([], 3));

  const [useFractions, setUseFractions] = useState<boolean>(true);
  const [viewMode, setViewMode] = useState<'all' | 'player'>('all');
  const [activeIdx, setActiveIdx] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [showHistory, setShowHistory] = useState<boolean>(false);
  const [isExporting, setIsExporting] = useState<boolean>(false);

  const [steps, setSteps] = useState<MathStep[]>([]);
  const [error, setError] = useState<string>('');
  const resultsRef = useRef<HTMLDivElement>(null);

  const [history, setHistory] = useState<HistoryItem[]>(() => {
    try { return JSON.parse(localStorage.getItem(HISTORY_KEY) || '[]'); } catch { return []; }
  });
  useEffect(() => {
    try { localStorage.setItem(HISTORY_KEY, JSON.stringify(history)); } catch { /* storage unavailable */ }
  }, [history]);
  // dimensions of the secondary inputs
  const bRowsN = operation === 'mul' ? cols : rows;
  const bColsN = operation === 'mul' ? bCols : cols;
  const vecBLen = def.kind === 'transform' ? cols : rows;

  useEffect(() => { setRawA(p => resize2(p, rows, cols)); }, [rows, cols]);
  useEffect(() => { setRawB(p => resize2(p, bRowsN, bColsN)); }, [bRowsN, bColsN]);
  useEffect(() => { setRawVecB(p => resize1(p, vecBLen)); }, [vecBLen]);
  useEffect(() => {
    setRawU(p => resize1(p, vecSize));
    setRawV(p => resize1(p, vecSize));
  }, [vecSize]);

  // lock page scroll + Esc to close
  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', onKey);
    return () => { document.body.style.overflow = prev; window.removeEventListener('keydown', onKey); };
  }, [onClose]);

  // step player: autoplay + arrow keys
  useEffect(() => {
    if (!isPlaying || steps.length === 0) return;
    const t = setInterval(() => {
      setActiveIdx(p => {
        if (p < steps.length - 1) return p + 1;
        setIsPlaying(false);
        return p;
      });
    }, 1600);
    return () => clearInterval(t);
  }, [isPlaying, steps.length]);

  useEffect(() => {
    if (viewMode !== 'player' || steps.length === 0) return;
    const onKey = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'SELECT') return;
      if (e.key === 'ArrowRight') { setIsPlaying(false); setActiveIdx(p => Math.min(steps.length - 1, p + 1)); }
      if (e.key === 'ArrowLeft') { setIsPlaying(false); setActiveIdx(p => Math.max(0, p - 1)); }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [viewMode, steps.length]);
  const resetUI = () => { setSteps([]); setError(''); setActiveIdx(0); setIsPlaying(false); };

  const fmt = (v: Frac) => v.toString(!useFractions);

  const { copied, copyLatex } = useLatexExport(steps, def.label, operation, setError);
  const handleExportPDF = usePdfExport(steps, operation, fmt, setError, setIsExporting);
  // ---------- handlers ----------
  const handleOperationChange = (key: string) => {
    const d = opOf(key);
    setOperation(key);
    if (d.square) setCols(rows);
    if (key === 'cross') setVecSize(3);
    resetUI();
  };

  const onRows = (n: number) => { setRows(n); if (def.square) setCols(n); resetUI(); };
  const onCols = (n: number) => { setCols(n); resetUI(); };

  const setCell = (setter: React.Dispatch<React.SetStateAction<string[][]>>) => (r: number, c: number, v: string) =>
    setter(prev => prev.map((row, i) => (i === r ? row.map((x, j) => (j === c ? v : x)) : row)));
  const setVecCell = (setter: React.Dispatch<React.SetStateAction<string[]>>) => (i: number, v: string) =>
    setter(prev => prev.map((x, k) => (k === i ? v : x)));

  const rnd = () => String(Math.floor(Math.random() * 15) - 7);
  const fillRandom = () => {
    setRawA(Array.from({ length: rows }, () => Array.from({ length: cols }, rnd)));
    setRawB(Array.from({ length: bRowsN }, () => Array.from({ length: bColsN }, rnd)));
    setRawVecB(Array.from({ length: vecBLen }, rnd));
    setRawU(Array.from({ length: vecSize }, rnd));
    setRawV(Array.from({ length: vecSize }, rnd));
    resetUI();
  };

  const clearAll = () => {
    setRawA(resize2([], rows, cols));
    setRawB(resize2([], bRowsN, bColsN));
    setRawVecB(resize1([], vecBLen));
    setRawU(resize1([], vecSize));
    setRawV(resize1([], vecSize));
    resetUI();
  };
  const handleSolve = () => {
    resetUI();
    try {
      if (def.square && def.kind !== 'vectors' && rows !== cols) {
        throw new Error(`"${def.label}" needs a square matrix (n × n). Yours is ${rows} × ${cols}.`);
      }
      const out = runOperation(operation, rawA, rawB, rawVecB, rawU, rawV);
      setSteps(out);
      const item: HistoryItem = {
        id: Date.now(), op: operation, rows, cols, bCols, vecSize,
        A: rawA, B: rawB, b: rawVecB, U: rawU, V: rawV
      };
      setHistory(h => {
        const key = JSON.stringify({ ...item, id: 0 });
        const rest = h.filter(x => JSON.stringify({ ...x, id: 0 }) !== key);
        return [item, ...rest].slice(0, 8);
      });
      setTimeout(() => resultsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 60);
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : 'Something went wrong.');
    }
  };

  const restore = (h: HistoryItem) => {
    setOperation(h.op); setRows(h.rows); setCols(h.cols); setBCols(h.bCols); setVecSize(h.vecSize);
    setRawA(h.A); setRawB(h.B); setRawVecB(h.b); setRawU(h.U); setRawV(h.V);
    resetUI();
    setShowHistory(false);
  };
  const finalResult = useMemo(() => [...steps].reverse().find(s => s.resultText)?.resultText ?? '', [steps]);
  const shown = viewMode === 'player' && steps.length > 0 ? [steps[Math.min(activeIdx, steps.length - 1)]] : steps;

  const aTitle = def.aLabel ?? (def.kind === 'system' ? 'Coefficients A' : 'Matrix A');
  const bTitle = def.kind === 'transform' ? 'Vector v' : 'Constants b';


  return createPortal(
    <div className="fixed inset-0 flex items-center justify-center p-3 bg-black/75 backdrop-blur-md" style={{ zIndex: 2147483647 }} onClick={onClose}>
      <div className="bg-neutral-50 w-full max-w-6xl max-h-[94vh] rounded-[32px] shadow-2xl border border-white flex flex-col overflow-hidden" onClick={e => e.stopPropagation()}>

        <Header
          useFractions={useFractions}
          showHistory={showHistory}
          historyCount={history.length}
          hasSteps={steps.length > 0}
          copied={copied}
          isExporting={isExporting}
          onToggleFractions={() => setUseFractions(v => !v)}
          onToggleHistory={() => setShowHistory(v => !v)}
          onCopyLatex={copyLatex}
          onExportPDF={handleExportPDF}
          onClose={onClose}
        />

        {/* Workspace */}
        <div className="flex-1 overflow-y-auto p-4 md:p-7 flex flex-col gap-5">

          {showHistory && (
            <HistoryPanel history={history} onRestore={restore} onClear={() => setHistory([])} />
          )}

          <Controls
            def={def}
            operation={operation}
            rows={rows}
            cols={cols}
            bCols={bCols}
            vecSize={vecSize}
            onVecSizeChange={e => { setVecSize(Number(e.target.value)); resetUI(); }}
            onRowsChange={e => onRows(Number(e.target.value))}
            onColsChange={e => onCols(Number(e.target.value))}
            onBColsChange={e => { setBCols(Number(e.target.value)); resetUI(); }}
            onOperationChange={e => handleOperationChange(e.target.value)}
            onFillRandom={fillRandom}
            onClearAll={clearAll}
            onSolve={handleSolve}
          />

          <InputPanel
            def={def}
            operation={operation}
            rawA={rawA}
            rawB={rawB}
            rawU={rawU}
            rawV={rawV}
            rawVecB={rawVecB}
            aTitle={aTitle}
            bTitle={bTitle}
            onCellA={setCell(setRawA)}
            onCellB={setCell(setRawB)}
            onVecBCell={(r, v) => setVecCell(setRawVecB)(r, v)}
            onUCell={(i, v) => setVecCell(setRawU)(i, v)}
            onVCell={(i, v) => setVecCell(setRawV)(i, v)}
            onSolve={handleSolve}
          />

          {error && (
            <div className="p-4 bg-red-50 text-red-700 font-bold rounded-2xl flex items-start gap-2 border border-red-200">
              <AlertTriangle size={18} className="shrink-0 mt-0.5" /> <span>{error}</span>
            </div>
          )}

          <ResultPanel
            resultsRef={resultsRef}
            finalResult={finalResult}
            steps={steps}
            shown={shown}
            fmt={fmt}
            viewMode={viewMode}
            activeIdx={activeIdx}
            isPlaying={isPlaying}
            onBackToEdit={() => {
              setSteps([]);
              setError('');
              setIsPlaying(false);
              document.querySelector('.overflow-y-auto')?.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onViewAll={() => { setViewMode('all'); setIsPlaying(false); }}
            onViewPlayer={() => setViewMode('player')}
            onPrev={() => { setIsPlaying(false); setActiveIdx(p => Math.max(0, p - 1)); }}
            onTogglePlay={() => { if (activeIdx >= steps.length - 1) setActiveIdx(0); setIsPlaying(p => !p); }}
            onNext={() => { setIsPlaying(false); setActiveIdx(p => Math.min(steps.length - 1, p + 1)); }}
          />
        </div>
      </div>
    </div>,
    document.body
  );
}
