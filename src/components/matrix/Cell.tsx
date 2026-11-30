import { isValidEntry } from './helpers';

export function Cell({
  value, onChange, onEnter, tone = 'neutral'
}: { value: string; onChange: (v: string) => void; onEnter: () => void; tone?: 'neutral' | 'blue' | 'green' }) {
  const valid = isValidEntry(value);
  const base = tone === 'blue' ? 'bg-blue-50 border-blue-200 focus:border-blue-600' : tone === 'green' ? 'bg-emerald-50 border-emerald-200 focus:border-emerald-600' : 'bg-neutral-50 border-neutral-300 focus:border-black';
  return (
    <input
      value={value}
      inputMode="text"
      spellCheck={false}
      autoComplete="off"
      onFocus={e => e.currentTarget.select()}
      onChange={e => onChange(e.target.value)}
      onKeyDown={e => { if (e.key === 'Enter') onEnter(); }}
      aria-invalid={!valid}
      className={`w-16 h-12 text-center font-mono font-bold rounded-xl border outline-none transition-colors ${valid ? base : 'bg-red-50 border-red-400 text-red-700'}`}
    />
  );
}
