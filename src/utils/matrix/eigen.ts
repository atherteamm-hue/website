import { F0, F1, Frac, gcdBigInt, lcmBig, simplifySqrt } from './fractions';
import type { Mat, MathStep } from './types';
import {
  assertSquare, cloneM, fmt, fromColumns, getTraceFrac, getTransposeFrac, identity, matEquals,
  mulMat, polyStr, range, sub, sup, toFracMatrix, vecStr, zerosM
} from './conversion';
import { getDeterminantFrac } from './determinant';
import { getInverseFrac } from './inverse';
import { nullSpaceBasis, rrefEngine } from './elimination';

// ==========================================
// 4. Eigenvalues, eigenvectors, diagonalization
// ==========================================
export function charPolyCoeffs(A: Frac[][]): Frac[] {
  const n = A.length;
  const coef: Frac[] = range(n + 1).map(() => F0);
  coef[n] = F1;
  let M = identity(n);
  for (let k = 1; k <= n; k++) {
    const AM = mulMat(A, M);
    const c = getTraceFrac(AM).neg().div(new Frac(BigInt(k)));
    coef[n - k] = c;
    M = AM.map((row, i) => row.map((v, j) => (i === j ? v.add(c) : v)));
  }
  return coef; // det(λI − A) = Σ coef[i] λ^i
}

const polyEval = (c: Frac[], x: Frac): Frac => {
  let r = F0;
  for (let i = c.length - 1; i >= 0; i--) r = r.mul(x).add(c[i]);
  return r;
};

function polyDeflate(c: Frac[], root: Frac): Frac[] {
  const n = c.length - 1;
  const q: Frac[] = new Array(n);
  let carry = F0;
  for (let i = n; i >= 1; i--) {
    carry = c[i].add(carry.mul(root));
    q[i - 1] = carry;
  }
  return q;
}

function divisorsOf(n: bigint): bigint[] {
  if (n < 0n) n = -n;
  if (n === 0n) return [];
  if (n > 10n ** 12n) return [1n, n];
  const N = Number(n);
  const out: bigint[] = [];
  for (let i = 1; i * i <= N; i++) {
    if (N % i === 0) {
      out.push(BigInt(i));
      if (i * i !== N) out.push(BigInt(N / i));
    }
  }
  return out;
}

function findRationalRoots(coef: Frac[]): { roots: { value: Frac; mult: number }[]; remainder: Frac[] } {
  let p = [...coef];
  const roots: { value: Frac; mult: number }[] = [];
  const add = (r: Frac) => {
    const e = roots.find(x => x.value.equals(r));
    if (e) e.mult++;
    else roots.push({ value: r, mult: 1 });
  };
  while (p.length > 1) {
    if (p[0].isZero()) { add(F0); p = p.slice(1); continue; }
    let L = 1n;
    for (const x of p) L = lcmBig(L, x.d);
    const ints = p.map(x => x.n * (L / x.d));
    const a0 = ints[0] < 0n ? -ints[0] : ints[0];
    const an = ints[ints.length - 1] < 0n ? -ints[ints.length - 1] : ints[ints.length - 1];
    let found: Frac | null = null;
    outer: for (const q of divisorsOf(an)) {
      for (const s of divisorsOf(a0)) {
        for (const sg of [1n, -1n]) {
          const cand = new Frac(sg * s, q);
          if (polyEval(p, cand).isZero()) { found = cand; break outer; }
        }
      }
    }
    if (!found) break;
    add(found);
    p = polyDeflate(p, found);
  }
  roots.sort((x, y) => x.value.cmp(y.value));
  return { roots, remainder: p };
}

function quadraticRoots(p: Frac[]): { complex: boolean; r1: string; r2: string; approx: string; disc: string } {
  let L = 1n;
  for (const x of p) L = lcmBig(L, x.d);
  const [c, b, a] = p.map(x => x.n * (L / x.d));
  const D = b * b - 4n * a * c;
  const [out, inner] = simplifySqrt(D < 0n ? -D : D);
  let P = -b;
  let S = 2n * a;
  if (S < 0n) { P = -P; S = -S; }
  const g = gcdBigInt(gcdBigInt(P, out), S);
  P /= g;
  const Q = out / g;
  S /= g;
  const complex = D < 0n;
  const rad = (inner === 1n ? '' : `√${inner}`) + (complex ? 'i' : '');
  const radical = (Q === 1n && rad ? '' : `${Q}`) + rad;
  const build = (sg: '+' | '-') => {
    const num = P === 0n ? (sg === '+' ? radical : `-${radical}`) : `${P} ${sg} ${radical}`;
    if (S === 1n) return num;
    return P === 0n ? `${num}/${S}` : `(${num})/${S}`;
  };
  const re = -Number(b) / (2 * Number(a));
  const im = Math.sqrt(Math.abs(Number(D))) / (2 * Math.abs(Number(a)));
  const approx = complex
    ? `≈ ${re.toFixed(4)} ± ${im.toFixed(4)}i`
    : `≈ ${(re + im).toFixed(4)} , ${(re - im).toFixed(4)}`;
  return { complex, r1: build('+'), r2: build('-'), approx, disc: `${D}` };
}

/** Durand–Kerner: numeric roots of a real polynomial (used only for leftover factors of degree ≥ 3). */
function numericRoots(c: number[]): { re: number; im: number }[] {
  const n = c.length - 1;
  const lead = c[n];
  const a = c.map(x => x / lead);
  const R = 1 + Math.max(...a.slice(0, n).map(Math.abs));
  const z = range(n).map(k => ({ re: R * Math.cos((2 * Math.PI * k) / n + 0.4), im: R * Math.sin((2 * Math.PI * k) / n + 0.4) }));
  const mul = (x: { re: number; im: number }, y: { re: number; im: number }) => ({ re: x.re * y.re - x.im * y.im, im: x.re * y.im + x.im * y.re });
  const div = (x: { re: number; im: number }, y: { re: number; im: number }) => {
    const d = y.re * y.re + y.im * y.im || 1e-300;
    return { re: (x.re * y.re + x.im * y.im) / d, im: (x.im * y.re - x.re * y.im) / d };
  };
  for (let it = 0; it < 500; it++) {
    for (let i = 0; i < n; i++) {
      let pv = { re: 0, im: 0 };
      for (let k = n; k >= 0; k--) {
        pv = mul(pv, z[i]);
        pv.re += a[k];
      }
      let den = { re: 1, im: 0 };
      for (let j = 0; j < n; j++) if (j !== i) den = mul(den, { re: z[i].re - z[j].re, im: z[i].im - z[j].im });
      const delta = div(pv, den);
      z[i] = { re: z[i].re - delta.re, im: z[i].im - delta.im };
    }
  }
  return z;
}

export function getEigenSteps(A: Mat): MathStep[] {
  const mat = toFracMatrix(A);
  assertSquare(mat, 'Eigenvalues / eigenvectors');
  const n = mat.length;
  const steps: MathStep[] = [];

  steps.push({
    title: 'Goal',
    description: 'Find all λ and non-zero v with A·v = λ·v. This is equivalent to (A − λI)·v = 0 having a non-trivial solution, i.e. det(A − λI) = 0.',
    operationBadge: 'A·v = λ·v',
    fracMatrix: cloneM(mat),
    status: 'info'
  });

  const coef = charPolyCoeffs(mat);
  const tr = getTraceFrac(mat);
  const det = getDeterminantFrac(mat);
  steps.push({
    title: 'Step 1: Characteristic polynomial',
    description: `p(λ) = det(λI − A) = ${polyStr(coef)}\n(Computed exactly with the Faddeev–LeVerrier method; it has the same roots as det(A − λI).)\nChecks: sum of eigenvalues = Tr(A) = ${fmt(tr)}, product of eigenvalues = |A| = ${fmt(det)}.`,
    operationBadge: `p(λ) = ${polyStr(coef)}`,
    status: 'info'
  });

  const { roots, remainder } = findRationalRoots(coef);
  const rationalFactors = roots.map(r => `(λ ${r.value.isNegative() ? '+' : '−'} ${r.value.abs().toString()})${r.mult > 1 ? sup(r.mult) : ''}`.replace('λ − 0', 'λ').replace('λ + 0', 'λ'));
  const rem = remainder.length > 1 ? `(${polyStr(remainder)})` : '';
  steps.push({
    title: 'Step 2: Solve p(λ) = 0',
    description: `Rational-root theorem: any rational root is ± (divisor of the constant term) / (divisor of the leading coefficient).\np(λ) = ${[...rationalFactors, rem].filter(Boolean).join(' ') || '1'}\n${roots.length ? roots.map(r => `λ = ${fmt(r.value)}  (algebraic multiplicity ${r.mult})`).join('\n') : 'No rational eigenvalues.'}`,
    operationBadge: roots.length ? roots.map(r => `λ = ${fmt(r.value)}${r.mult > 1 ? ` (×${r.mult})` : ''}`).join(' ; ') : 'no rational roots',
    status: roots.length ? 'success' : 'warning'
  });

  let nonRational = false;
  if (remainder.length === 3) {
    nonRational = true;
    const q = quadraticRoots(remainder);
    steps.push({
      title: q.complex ? 'Complex eigenvalues (quadratic factor)' : 'Irrational eigenvalues (quadratic factor)',
      description: `Remaining factor: ${polyStr(remainder)}\nDiscriminant Δ = b² − 4ac = ${q.disc} ${q.complex ? '< 0 → complex conjugate pair' : '> 0, not a perfect square → irrational pair'}\nλ = ${q.r1}\nλ = ${q.r2}\n${q.approx}`,
      operationBadge: `λ = ${q.r1} ; λ = ${q.r2}`,
      status: 'warning'
    });
  } else if (remainder.length > 3) {
    nonRational = true;
    const nr = numericRoots(remainder.map(x => x.toNumber()));
    const txt = nr.map(z => (Math.abs(z.im) < 1e-7 ? z.re.toFixed(5) : `${z.re.toFixed(5)} ${z.im < 0 ? '-' : '+'} ${Math.abs(z.im).toFixed(5)}i`)).join('\n');
    steps.push({
      title: `Remaining factor of degree ${remainder.length - 1} has no rational roots`,
      description: `${polyStr(remainder)}\nNumerical approximations of its roots:\n${txt}`,
      operationBadge: 'numeric roots',
      status: 'warning'
    });
  }

  // eigenspaces for rational eigenvalues
  const basisAll: Frac[][] = [];
  const lambdas: Frac[] = [];
  let defective = false;
  for (const r of roots) {
    const lam = r.value;
    const M = mat.map((row, i) => row.map((v, j) => (i === j ? v.sub(lam) : v)));
    const eng = rrefEngine(M, null, { record: true, jordan: true });
    steps.push({
      title: `Eigenvectors for λ = ${fmt(lam)}: form A − λI`,
      description: `Subtract ${fmt(lam)} from every diagonal entry, then solve (A − λI)·v = 0 by row reduction.`,
      operationBadge: `A − (${fmt(lam)})·I`,
      fracMatrix: cloneM(M),
      status: 'info'
    });
    steps.push(...eng.steps.map(s => ({ ...s, title: `[λ = ${fmt(lam)}] ${s.title}` })));
    const basis = nullSpaceBasis(eng.mat, eng.pivotCols, eng.rowOfPivotCol, n);
    const geo = basis.length;
    const bad = geo < r.mult;
    if (bad) defective = true;
    basis.forEach(b => { basisAll.push(b); lambdas.push(lam); });
    steps.push({
      title: `Eigenspace E(${fmt(lam)})`,
      description: `${basis.map((b, i) => `v${sub(i + 1)} = ${vecStr(b)}`).join('\n')}\nGeometric multiplicity = ${geo}, algebraic multiplicity = ${r.mult}.${bad ? '\n⚠ Geometric < algebraic: this eigenvalue is defective, so A cannot be diagonalized.' : ''}\nAny non-zero combination of these vectors is an eigenvector for λ = ${fmt(lam)}.`,
      operationBadge: `dim E = ${geo}`,
      fracMatrix: fromColumns(basis),
      matrixLabel: 'Eigenvectors as columns',
      status: bad ? 'warning' : 'success'
    });
  }

  // diagonalization
  if (!nonRational && !defective && basisAll.length === n) {
    const P = fromColumns(basisAll);
    const D = zerosM(n, n);
    lambdas.forEach((l, i) => { D[i][i] = l; });
    const AP = mulMat(mat, P);
    const PD = mulMat(P, D);
    const ok = matEquals(AP, PD);
    const sym = matEquals(mat, getTransposeFrac(mat));
    const extra: { label: string; matrix: Frac[][] }[] = [{ label: 'D (eigenvalues)', matrix: D }];
    if (!getDeterminantFrac(P).isZero()) extra.push({ label: 'P⁻¹', matrix: getInverseFrac(P) });
    steps.push({
      title: 'Diagonalization A = P·D·P⁻¹',
      description: `A has ${n} linearly independent eigenvectors, so it is diagonalizable.\nP = eigenvectors as columns, D = diagonal matrix of the matching eigenvalues.\nCheck: A·P = P·D ${ok ? '✓' : '✗'}${sym ? '\nA is symmetric, so by the Spectral Theorem it is even orthogonally diagonalizable (eigenvectors of different eigenvalues are orthogonal).' : ''}`,
      operationBadge: 'A = P·D·P⁻¹',
      fracMatrix: P,
      matrixLabel: 'P',
      extraMatrices: extra,
      verification: { equations: [`A·P = P·D ${ok ? '✓' : '✗'}`], passed: ok },
      resultText: 'A is diagonalizable',
      status: 'success'
    });
  } else {
    const reason = nonRational
      ? 'A has irrational or complex eigenvalues, so it is not diagonalizable over the rationals (it may be over ℝ or ℂ).'
      : defective
        ? 'at least one eigenvalue has geometric multiplicity smaller than its algebraic multiplicity (defective).'
        : 'there are fewer than n independent eigenvectors.';
    steps.push({
      title: 'Diagonalizable?',
      description: `Not diagonalizable over ℚ: ${reason}`,
      resultText: 'Not diagonalizable over ℚ',
      status: 'warning'
    });
  }
  return steps;
}

export const getEigenvalues2x2 = getEigenSteps; // backwards-compatible alias
