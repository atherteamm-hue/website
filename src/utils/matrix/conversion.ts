import { gcdBigInt, simplifySqrt, F0, F1, Frac } from './fractions';
import type { Mat, Vec, MathStep } from './types';

export const SUB = '₀₁₂₃₄₅₆₇₈₉';
export const SUP = '⁰¹²³⁴⁵⁶⁷⁸⁹';
export const sub = (n: number) => String(n).split('').map(d => SUB[+d]).join('');
export const sup = (n: number) => String(n).split('').map(d => SUP[+d]).join('');

export const toFracMatrix = (A: Mat): Frac[][] => A.map(row => row.map(v => Frac.from(v)));
export const toFracVector = (V: Vec): Frac[] => V.map(v => Frac.from(v));

export const cloneM = (M: Frac[][]): Frac[][] => M.map(r => [...r]);
export const range = (n: number): number[] => Array.from({ length: n }, (_, i) => i);
export const fmt = (f: Frac): string => f.toString();
export const vecStr = (v: Frac[]): string => `[${v.map(fmt).join(', ')}]ᵀ`;
export const identity = (n: number): Frac[][] => range(n).map(i => range(n).map(j => (i === j ? F1 : F0)));
export const zerosM = (r: number, c: number): Frac[][] => range(r).map(() => range(c).map(() => F0));
export const fromColumns = (cols: Frac[][]): Frac[][] =>
  cols.length === 0 ? [] : cols[0].map((_, i) => cols.map(c => c[i]));

export function assertRect(M: Frac[][], name = 'Matrix'): void {
  if (!M.length || !M[0].length) throw new Error(`${name} is empty.`);
  const c = M[0].length;
  if (M.some(r => r.length !== c)) throw new Error(`${name} has rows of different lengths.`);
}

export function assertSquare(M: Frac[][], what: string): void {
  assertRect(M);
  if (M.length !== M[0].length) {
    throw new Error(`${what} requires a square matrix (n × n). Yours is ${M.length} × ${M[0].length}.`);
  }
}

export const getTransposeFrac = (A: Frac[][]): Frac[][] => A[0].map((_, c) => A.map(row => row[c]));
export const getTraceFrac = (A: Frac[][]): Frac => A.reduce((s, row, i) => s.add(row[i]), F0);
export const dotProductFrac = (u: Frac[], v: Frac[]): Frac =>
  u.reduce((s, x, i) => s.add(x.mul(v[i] ?? F0)), F0);

export function mulMat(A: Frac[][], B: Frac[][]): Frac[][] {
  if (A[0].length !== B.length) {
    throw new Error(`Columns of A (${A[0].length}) must equal rows of B (${B.length}) for multiplication.`);
  }
  return A.map(rowA => B[0].map((_, j) => rowA.reduce((s, v, k) => s.add(v.mul(B[k][j])), F0)));
}

export const matEquals = (A: Frac[][], B: Frac[][]): boolean =>
  A.length === B.length && A.every((r, i) => r.length === B[i].length && r.every((v, j) => v.equals(B[i][j])));

/** "R2 ← R2 − 3·R1" */
export const rowOp = (k: number, p: number, f: Frac): string => {
  const sign = f.isNegative() ? '+' : '-';
  const a = f.abs();
  return `R${k + 1} ← R${k + 1} ${sign} ${a.isOne() ? '' : a.toFactorString() + '·'}R${p + 1}`;
};

/** c + Σ coef·name, printed nicely (e.g. "3 - 2·t₁ + t₂"). */
export function linearExpr(c: Frac, terms: { coef: Frac; name: string }[]): string {
  const parts: string[] = [];
  if (!c.isZero()) parts.push(c.toString());
  for (const { coef, name } of terms) {
    if (coef.isZero()) continue;
    const a = coef.abs();
    const body = (a.isOne() ? '' : a.isInteger() ? `${a.toString()}·` : `(${a.toString()})·`) + name;
    if (parts.length === 0) parts.push(coef.isNegative() ? `-${body}` : body);
    else parts.push(`${coef.isNegative() ? '-' : '+'} ${body}`);
  }
  return parts.length ? parts.join(' ') : '0';
}

export function polyStr(c: Frac[], v = 'λ'): string {
  const parts: string[] = [];
  for (let i = c.length - 1; i >= 0; i--) {
    const a = c[i];
    if (a.isZero()) continue;
    const abs = a.abs();
    let body: string;
    if (i === 0) body = abs.toString();
    else {
      const coef = abs.isOne() ? '' : abs.isInteger() ? abs.toString() : `(${abs.toString()})`;
      body = coef + (i === 1 ? v : `${v}${sup(i)}`);
    }
    if (parts.length === 0) parts.push(a.isNegative() ? `-${body}` : body);
    else parts.push(`${a.isNegative() ? '-' : '+'} ${body}`);
  }
  return parts.length ? parts.join(' ') : '0';
}

export function buildVerification(A: Frac[][], x: Frac[], B: Frac[]): { equations: string[]; passed: boolean } {
  const equations: string[] = [];
  let passed = true;
  for (let i = 0; i < A.length; i++) {
    let sum = F0;
    const terms: string[] = [];
    for (let j = 0; j < A[i].length; j++) {
      sum = sum.add(A[i][j].mul(x[j]));
      terms.push(`(${fmt(A[i][j])})·(${fmt(x[j])})`);
    }
    const ok = sum.equals(B[i]);
    if (!ok) passed = false;
    equations.push(`Eq${i + 1}: ${terms.join(' + ')} = ${fmt(sum)} ${ok ? '✓' : `≠ ${fmt(B[i])} ✗`}`);
  }
  return { equations, passed };
}

/** √x for a non-negative fraction, simplified: 2√3, √5/2, 3/2 ... */
export function sqrtExpr(x: Frac): string {
  const [out0, inner] = simplifySqrt(x.n * x.d);
  let out = out0;
  let d = x.d;
  if (inner === 1n) return new Frac(out, d).toString();
  const g = gcdBigInt(out, d);
  out /= g;
  d /= g;
  const num = (out === 1n ? '' : `${out}`) + `√${inner}`;
  return d === 1n ? num : `${num}/${d}`;
}

export const initStep = (
  mat: Frac[][], aug: Frac[][] | null, title: string, description: string, badge: string
): MathStep => ({
  title,
  description,
  operationBadge: badge,
  fracMatrix: cloneM(mat),
  augMatrix: aug ? cloneM(aug) : undefined,
  status: 'info'
});
