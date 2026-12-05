import { getVarName } from '../../utils/matrix/index';
import { Cell } from './Cell';

export function GridInput({
  title, grid, onCell, onEnter, tone, vars
}: {
  title: string; grid: string[][]; onCell: (r: number, c: number, v: string) => void;
  onEnter: () => void; tone?: 'neutral' | 'blue' | 'green'; vars?: boolean;
}) {
  const border = tone === 'blue' ? 'border-blue-500' : tone === 'green' ? 'border-emerald-500' : 'border-neutral-900';
  return (
    <div className="flex flex-col items-center gap-2">
      <span className="font-bold text-neutral-500 text-xs bg-neutral-100 px-3 py-1 rounded-full">{title}</span>
      <div className={`flex flex-col gap-1.5 border-l-[3px] border-r-[3px] ${border} px-3 py-2`}>
        {grid.map((row, i) => (
          <div key={i} className="flex items-center gap-1.5">
            {vars && <span className="font-mono font-bold text-neutral-400 text-xs w-4">{getVarName(i)}</span>}
            {row.map((v, j) => <Cell key={j} value={v} tone={tone} onChange={nv => onCell(i, j, nv)} onEnter={onEnter} />)}
          </div>
        ))}
      </div>
    </div>
  );
}
