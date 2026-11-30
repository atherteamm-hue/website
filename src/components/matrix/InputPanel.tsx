import type { OpDef } from './catalog';
import { Cell } from './Cell';
import { GridInput } from './GridInput';

interface InputPanelProps {
  def: OpDef;
  operation: string;
  rawA: string[][];
  rawB: string[][];
  rawU: string[];
  rawV: string[];
  rawVecB: string[];
  aTitle: string;
  bTitle: string;
  onCellA: (r: number, c: number, v: string) => void;
  onCellB: (r: number, c: number, v: string) => void;
  onVecBCell: (r: number, v: string) => void;
  onUCell: (i: number, v: string) => void;
  onVCell: (i: number, v: string) => void;
  onSolve: () => void;
}

export function InputPanel({
  def, operation, rawA, rawB, rawU, rawV, rawVecB, aTitle, bTitle,
  onCellA, onCellB, onVecBCell, onUCell, onVCell, onSolve
}: InputPanelProps) {
  return (
          <div className="flex flex-wrap justify-center items-start gap-8 bg-white p-6 md:p-8 rounded-3xl border border-neutral-200 shadow-sm overflow-x-auto">
            {def.kind === 'vectors' ? (
              <div className="flex flex-col gap-4">
                {([['Vector U', rawU, onUCell, 'blue'], ['Vector V', rawV, onVCell, 'green']] as const).map(([name, val, setter, tone]) => (
                  <div key={name} className="flex items-center gap-3">
                    <span className={`font-black w-20 ${tone === 'blue' ? 'text-blue-700' : 'text-emerald-700'}`}>{name}</span>
                    <div className={`flex gap-2 border-l-[3px] border-r-[3px] ${tone === 'blue' ? 'border-blue-600' : 'border-emerald-600'} px-3 py-1`}>
                      {val.map((v, i) => <Cell key={i} value={v} tone={tone} onChange={nv => setter(i, nv)} onEnter={onSolve} />)}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <>
                <GridInput title={aTitle} grid={rawA} onCell={onCellA} onEnter={onSolve} />
                {def.kind === 'pair' && (
                  <>
                    <div className="self-center text-3xl font-black text-neutral-300">{operation === 'add' ? '+' : operation === 'sub' ? '−' : '×'}</div>
                    <GridInput title="Matrix B" grid={rawB} onCell={onCellB} onEnter={onSolve} />
                  </>
                )}
                {(def.kind === 'system' || def.kind === 'transform') && (
                  <>
                    <div className="self-center text-3xl font-black text-neutral-300">{def.kind === 'system' ? '|' : '·'}</div>
                    <GridInput
                      title={bTitle}
                      grid={rawVecB.map(v => [v])}
                      onCell={(r, _c, v) => onVecBCell(r, v)}
                      onEnter={onSolve}
                      tone="blue"
                      vars={def.kind === 'system'}
                    />
                  </>
                )}
              </>
            )}
            <p className="basis-full text-center text-xs text-neutral-400 font-medium">
              Type integers, decimals or fractions (e.g. -3, 0.25, 2/3). Press Enter in any cell to simulate. Red cells contain invalid input.
            </p>
          </div>
  );
}
