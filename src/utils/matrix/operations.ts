import type { Frac } from './fractions';
import type { Mat, MathStep } from './types';
import {
  assertRect, assertSquare, cloneM, fmt, getTraceFrac, getTransposeFrac,
  mulMat, sub, toFracMatrix
} from './conversion';

export function getTransposeSteps(A: Mat): MathStep[] {
  const mat = toFracMatrix(A);
  assertRect(mat);
  return [
    { title: 'Matrix A', fracMatrix: cloneM(mat), operationBadge: 'A', status: 'info' },
    {
      title: 'Transpose Aᵀ',
      description: 'Row i of A becomes column i of Aᵀ, i.e. (Aᵀ)ⱼᵢ = Aᵢⱼ.',
      operationBadge: 'Aᵀ',
      fracMatrix: getTransposeFrac(mat),
      status: 'success'
    }
  ];
}

export function getTraceSteps(A: Mat): MathStep[] {
  const mat = toFracMatrix(A);
  assertSquare(mat, 'Trace');
  const tr = getTraceFrac(mat);
  return [{
    title: 'Trace of A',
    description: `Trace = sum of the main-diagonal entries\nTr(A) = ${mat.map((r, i) => fmt(r[i])).join(' + ')} = ${fmt(tr)}\nTr(A) also equals the sum of the eigenvalues.`,
    operationBadge: `Tr(A) = ${fmt(tr)}`,
    fracMatrix: cloneM(mat),
    resultText: `Trace(A) = ${fmt(tr)}`,
    status: 'success'
  }];
}

export function getSymmetrySteps(A: Mat): MathStep[] {
  const mat = toFracMatrix(A);
  assertSquare(mat, 'Symmetry check');
  const t = getTransposeFrac(mat);
  const diffs: string[] = [];
  for (let i = 0; i < mat.length; i++) {
    for (let j = i + 1; j < mat.length; j++) {
      if (!mat[i][j].equals(mat[j][i])) diffs.push(`a${sub(i + 1)}${sub(j + 1)} = ${fmt(mat[i][j])} but a${sub(j + 1)}${sub(i + 1)} = ${fmt(mat[j][i])}`);
    }
  }
  const sym = diffs.length === 0;
  return [{
    title: 'Compare A with Aᵀ',
    description: sym ? 'A = Aᵀ: every aᵢⱼ equals aⱼᵢ. ✓' : `A ≠ Aᵀ:\n${diffs.slice(0, 6).join('\n')}`,
    operationBadge: sym ? 'A = Aᵀ ✓' : 'A ≠ Aᵀ ✗',
    fracMatrix: cloneM(mat),
    extraMatrices: [{ label: 'Aᵀ', matrix: t }],
    resultText: sym ? '✓ Matrix is SYMMETRIC' : '✗ Matrix is NOT symmetric',
    status: sym ? 'success' : 'warning'
  }];
}

export function operateMatricesFrac(A: Frac[][], B: Frac[][], op: 'add' | 'sub' | 'mul'): Frac[][] {
  if (op === 'add' || op === 'sub') {
    if (A.length !== B.length || A[0].length !== B[0].length) {
      throw new Error(`Dimensions must match for ${op === 'add' ? 'addition' : 'subtraction'}: A is ${A.length}×${A[0].length}, B is ${B.length}×${B[0].length}.`);
    }
    return A.map((row, i) => row.map((v, j) => (op === 'add' ? v.add(B[i][j]) : v.sub(B[i][j]))));
  }
  return mulMat(A, B);
}

export function getOperationSteps(A: Mat, B: Mat, op: 'add' | 'sub' | 'mul'): MathStep[] {
  const a = toFracMatrix(A);
  const b = toFracMatrix(B);
  const res = operateMatricesFrac(a, b, op);
  const sym = op === 'add' ? '+' : op === 'sub' ? '−' : '×';
  const lines: string[] = [];
  outer: for (let i = 0; i < res.length; i++) {
    for (let j = 0; j < res[0].length; j++) {
      if (lines.length >= 16) { lines.push('…'); break outer; }
      if (op === 'mul') {
        const t = a[i].map((v, k) => `(${fmt(v)})(${fmt(b[k][j])})`).join(' + ');
        lines.push(`c${i + 1}${j + 1} = ${t} = ${fmt(res[i][j])}`);
      } else {
        lines.push(`c${i + 1}${j + 1} = ${fmt(a[i][j])} ${sym} (${fmt(b[i][j])}) = ${fmt(res[i][j])}`);
      }
    }
  }
  return [
    {
      title: 'Inputs',
      description: op === 'mul' ? `A is ${a.length}×${a[0].length}, B is ${b.length}×${b[0].length} → A·B is ${res.length}×${res[0].length}.` : `Both matrices are ${a.length}×${a[0].length}; operate entry by entry.`,
      fracMatrix: a,
      matrixLabel: 'A',
      extraMatrices: [{ label: 'B', matrix: b }],
      operationBadge: `A ${sym} B`,
      status: 'info'
    },
    {
      title: `Result of A ${sym} B`,
      description: (op === 'mul' ? 'cᵢⱼ = (row i of A) • (column j of B)\n' : '') + lines.join('\n'),
      fracMatrix: res,
      matrixLabel: `A ${sym} B`,
      status: 'success'
    }
  ];
}
