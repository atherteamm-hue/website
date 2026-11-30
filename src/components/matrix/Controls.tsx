import type { ChangeEventHandler } from 'react';
import { Play, RefreshCw, Trash2 } from 'lucide-react';
import { GROUPS, OPS, type OpDef } from './catalog';

interface ControlsProps {
  def: OpDef;
  operation: string;
  rows: number;
  cols: number;
  bCols: number;
  vecSize: number;
  onVecSizeChange: ChangeEventHandler<HTMLInputElement>;
  onRowsChange: ChangeEventHandler<HTMLInputElement>;
  onColsChange: ChangeEventHandler<HTMLInputElement>;
  onBColsChange: ChangeEventHandler<HTMLInputElement>;
  onOperationChange: ChangeEventHandler<HTMLSelectElement>;
  onFillRandom: () => void;
  onClearAll: () => void;
  onSolve: () => void;
}

export function Controls({
  def, operation, rows, cols, bCols, vecSize,
  onVecSizeChange, onRowsChange, onColsChange, onBColsChange,
  onOperationChange, onFillRandom, onClearAll, onSolve
}: ControlsProps) {
  return (
          <div className="flex flex-col lg:flex-row justify-between items-center gap-4 bg-white p-4 md:p-5 rounded-3xl shadow-sm border border-neutral-200">
            <div className="flex flex-wrap gap-4 items-center bg-neutral-100 px-4 py-2 rounded-2xl border border-neutral-200">
              {def.kind === 'vectors' ? (
                <label className="flex gap-2 items-center text-xs font-bold">
                  <span className="text-neutral-500">Dimension</span>
                  <input type="range" min={2} max={5} value={vecSize} disabled={operation === 'cross'} onChange={onVecSizeChange} className="w-20 accent-black" />
                  <span className="bg-white px-2 py-1 rounded">{vecSize}D</span>
                </label>
              ) : (
                <>
                  <label className="flex gap-2 items-center text-xs font-bold">
                    <span className="text-neutral-500">{def.square ? 'Size n' : 'Rows'}</span>
                    <input type="range" min={2} max={6} value={rows} onChange={onRowsChange} className="w-20 accent-black" />
                    <span className="bg-white px-2 py-1 rounded">{def.square ? `${rows}×${rows}` : rows}</span>
                  </label>
                  {!def.square && (
                    <label className="flex gap-2 items-center text-xs font-bold">
                      <span className="text-neutral-500">Cols</span>
                      <input type="range" min={2} max={6} value={cols} onChange={onColsChange} className="w-20 accent-black" />
                      <span className="bg-white px-2 py-1 rounded">{cols}</span>
                    </label>
                  )}
                  {operation === 'mul' && (
                    <label className="flex gap-2 items-center text-xs font-bold">
                      <span className="text-neutral-500">B cols</span>
                      <input type="range" min={2} max={6} value={bCols} onChange={onBColsChange} className="w-20 accent-black" />
                      <span className="bg-white px-2 py-1 rounded">{bCols}</span>
                    </label>
                  )}
                </>
              )}
            </div>

            <div className="flex flex-wrap gap-2 items-center justify-center">
              <select
                value={operation}
                onChange={onOperationChange}
                aria-label="Operation"
                className="px-4 py-2.5 rounded-xl font-bold text-sm bg-white border border-neutral-300 outline-none max-w-[20rem]"
              >
                {GROUPS.map(g => (
                  <optgroup key={g} label={g}>
                    {OPS.filter(o => o.group === g).map(o => <option key={o.key} value={o.key}>{o.label}</option>)}
                  </optgroup>
                ))}
              </select>
              <button onClick={onFillRandom} title="Random values" className="p-2.5 bg-white border border-neutral-300 rounded-xl hover:bg-neutral-100"><RefreshCw size={18} /></button>
              <button onClick={onClearAll} title="Clear" className="p-2.5 bg-white border border-neutral-300 text-red-500 rounded-xl hover:bg-red-50"><Trash2 size={18} /></button>
              <button onClick={onSolve} className="px-6 py-2.5 bg-black text-white font-black text-sm rounded-xl flex items-center gap-2 hover:bg-neutral-800">
                <Play size={16} /> SIMULATE
              </button>
            </div>
          </div>
  );
}
