import { CheckCircle2 } from 'lucide-react';
import type { Frac, MathStep } from '../../utils/matrix/index';
import { MatrixView } from './MatrixView';

const statusStyle: Record<string, { bar: string; pill: string }> = {
  info: { bar: 'border-l-neutral-300', pill: 'bg-neutral-100 text-neutral-700 border-neutral-300' },
  pivot: { bar: 'border-l-blue-500', pill: 'bg-blue-100 text-blue-800 border-blue-300' },
  swap: { bar: 'border-l-amber-500', pill: 'bg-amber-100 text-amber-800 border-amber-300' },
  eliminate: { bar: 'border-l-purple-500', pill: 'bg-purple-100 text-purple-800 border-purple-300' },
  success: { bar: 'border-l-emerald-500', pill: 'bg-emerald-100 text-emerald-800 border-emerald-300' },
  warning: { bar: 'border-l-orange-500', pill: 'bg-orange-100 text-orange-800 border-orange-300' },
  error: { bar: 'border-l-red-500', pill: 'bg-red-100 text-red-800 border-red-300' }
};

export function StepCard({ step, label, fmt }: { step: MathStep; label: string; fmt: (f: Frac) => string }) {
  const st = statusStyle[step.status ?? 'info'];
  const badges = step.operationBadge ? step.operationBadge.split(' ; ') : [];
  const hasViz = !!(step.fracMatrix || step.fracVector || step.extraMatrices?.length);
  return (
    <div className={`bg-white rounded-3xl border border-neutral-200 border-l-[6px] ${st.bar} shadow-sm p-5 md:p-6 flex flex-col xl:flex-row gap-5`}>
      <div className="flex-1 min-w-0">
        <div className="flex flex-wrap items-center gap-2 mb-3">
          <span className="px-3 py-1 bg-neutral-900 text-white text-xs font-black rounded-full">{label}</span>
          {badges.map((b, i) => (
            <code key={i} className={`px-3 py-1 rounded-full text-xs font-mono font-bold border ${st.pill}`}>{b}</code>
          ))}
        </div>
        <h4 className="text-lg font-black text-neutral-900 mb-2 leading-snug">{step.title}</h4>
        {step.description && (
          <p className="text-sm text-neutral-600 font-medium whitespace-pre-line leading-relaxed">{step.description}</p>
        )}

        {step.parametricSolution && (
          <div className="mt-4 p-4 bg-orange-50 border border-orange-200 rounded-2xl">
            <div className="text-xs font-black text-orange-800 mb-2">General solution (t₁, t₂ … ∈ ℝ)</div>
            {step.parametricSolution.map((eq, i) => (
              <div key={i} className="font-mono text-sm font-bold text-orange-900">{eq}</div>
            ))}
          </div>
        )}

        {step.verification && (
          <div className={`mt-4 p-4 rounded-2xl border ${step.verification.passed ? 'bg-emerald-50 border-emerald-200' : 'bg-red-50 border-red-200'}`}>
            <div className={`flex items-center gap-2 text-xs font-black mb-2 ${step.verification.passed ? 'text-emerald-800' : 'text-red-800'}`}>
              <CheckCircle2 size={15} /> Verification
            </div>
            {step.verification.equations.map((eq, i) => (
              <div key={i} className="font-mono text-xs md:text-sm font-bold text-neutral-800 break-words">{eq}</div>
            ))}
          </div>
        )}

        {step.resultText && step.status !== 'info' && (
          <div className="mt-4 inline-block px-4 py-2 bg-neutral-900 text-white rounded-xl font-mono text-sm font-bold break-words max-w-full">
            {step.resultText}
          </div>
        )}
      </div>

      {hasViz && (
        <div className="flex flex-wrap items-center justify-center gap-5 bg-neutral-50 border border-neutral-200 rounded-2xl p-4 overflow-x-auto xl:max-w-[55%] self-start">
          {step.fracMatrix && (
            <MatrixView
              m={step.fracMatrix} aug={step.augMatrix} fmt={fmt} label={step.matrixLabel}
              hRows={step.highlightRows} hCols={step.highlightCols} pivot={step.pivotCell}
            />
          )}
          {step.fracVector && (
            <MatrixView m={step.fracVector.map(v => [v])} fmt={fmt} tone="blue" label={step.vectorLabel} />
          )}
          {step.extraMatrices?.map((e, i) => (
            <MatrixView key={i} m={e.matrix} fmt={fmt} label={e.label} />
          ))}
        </div>
      )}
    </div>
  );
}
