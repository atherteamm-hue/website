import type { Frac } from '../../utils/matrix/index';

export type Tone = 'neutral' | 'blue';

export function MatrixView({
  m, aug, hRows = [], hCols = [], pivot, fmt, label, tone = 'neutral'
}: {
  m: Frac[][]; aug?: Frac[][]; hRows?: number[]; hCols?: number[]; pivot?: [number, number];
  fmt: (f: Frac) => string; label?: string; tone?: Tone;
}) {
  const border = tone === 'blue' ? 'border-blue-500' : 'border-neutral-900';
  return (
    <div className="flex flex-col items-center gap-1">
      {label && <span className="text-[11px] font-bold text-neutral-500">{label}</span>}
      <div className={`flex flex-col border-l-2 border-r-2 ${border} px-2 py-1`}>
        {m.map((row, i) => (
          <div key={i} className={`flex items-center rounded ${hRows.includes(i) ? 'bg-amber-100' : ''}`}>
            {row.map((val, j) => {
              const isPivot = pivot?.[0] === i && pivot?.[1] === j;
              return (
                <span
                  key={j}
                  className={`min-w-[3rem] px-1.5 py-1 text-center font-mono text-sm font-bold rounded ${
                    isPivot ? 'bg-black text-white' : hCols.includes(j) ? 'bg-sky-100 text-sky-900' : tone === 'blue' ? 'text-blue-700' : 'text-neutral-800'
                  }`}
                >
                  {fmt(val)}
                </span>
              );
            })}
            {aug && aug[i] && (
              <>
                <span className="w-px self-stretch bg-neutral-400 mx-1" />
                {aug[i].map((val, j) => (
                  <span key={`a${j}`} className="min-w-[3rem] px-1.5 py-1 text-center font-mono text-sm font-bold text-blue-700">{fmt(val)}</span>
                ))}
              </>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
