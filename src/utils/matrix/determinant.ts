import { F0, F1, type Frac } from './fractions';
import type { Mat, MathStep } from './types';
import { assertSquare, cloneM, fmt, sub, toFracMatrix } from './conversion';

// ==========================================
// 2. Determinant, transpose, trace, symmetry, cofactors, inverse
// ==========================================
export function getDeterminantFrac(M: Frac[][]): Frac {
  assertSquare(M, 'Determinant');
  const a = cloneM(M);
  const n = a.length;
  let det = F1;
  for (let c = 0; c < n; c++) {
    let p = -1;
    for (let r = c; r < n; r++) if (!a[r][c].isZero()) { p = r; break; }
    if (p === -1) return F0;
    if (p !== c) { [a[p], a[c]] = [a[c], a[p]]; det = det.neg(); }
    det = det.mul(a[c][c]);
    for (let r = c + 1; r < n; r++) {
      if (a[r][c].isZero()) continue;
      const f = a[r][c].div(a[c][c]);
      for (let j = c; j < n; j++) a[r][j] = a[r][j].sub(f.mul(a[c][j]));
    }
  }
  return det;
}

export const minorOf = (M: Frac[][], i: number, j: number): Frac[][] =>
  M.filter((_, r) => r !== i).map(row => row.filter((_, c) => c !== j));

export function getDeterminantSteps(A: Mat): MathStep[] {
  const mat = toFracMatrix(A);
  assertSquare(mat, 'Determinant');
  const n = mat.length;
  const steps: MathStep[] = [
    { title: 'Matrix A', description: `Compute |A| for a ${n}×${n} matrix.`, operationBadge: 'det(A)', fracMatrix: cloneM(mat), status: 'info' }
  ];

  if (n === 1) {
    steps.push({ title: '1×1 determinant', description: `|A| = a₁₁ = ${fmt(mat[0][0])}`, resultText: `|A| = ${fmt(mat[0][0])}`, status: 'success' });
    return steps;
  }
  if (n === 2) {
    const ad = mat[0][0].mul(mat[1][1]);
    const bc = mat[0][1].mul(mat[1][0]);
    const det = ad.sub(bc);
    steps.push({
      title: '2×2 formula: ad − bc',
      description: `|A| = a₁₁·a₂₂ − a₁₂·a₂₁\n|A| = (${fmt(mat[0][0])})(${fmt(mat[1][1])}) − (${fmt(mat[0][1])})(${fmt(mat[1][0])}) = ${fmt(ad)} − (${fmt(bc)}) = ${fmt(det)}`,
      operationBadge: `ad − bc = ${fmt(det)}`,
      resultText: `|A| = ${fmt(det)}`,
      status: det.isZero() ? 'warning' : 'success'
    });
    return steps;
  }

  // choose the row/column with the most zeros
  let best = { isRow: true, idx: 0, zeros: -1 };
  for (let i = 0; i < n; i++) {
    const zr = mat[i].filter(x => x.isZero()).length;
    if (zr > best.zeros) best = { isRow: true, idx: i, zeros: zr };
    const zc = mat.map(r => r[i]).filter(x => x.isZero()).length;
    if (zc > best.zeros) best = { isRow: false, idx: i, zeros: zc };
  }
  steps.push({
    title: `Choose ${best.isRow ? 'row' : 'column'} ${best.idx + 1} for cofactor expansion`,
    description: `${best.isRow ? 'Row' : 'Column'} ${best.idx + 1} has the most zeros (${best.zeros}). Every zero entry kills its whole term, so fewer minors have to be computed.\nFormula: |A| = Σ aᵢⱼ · (−1)^(i+j) · Mᵢⱼ`,
    operationBadge: `expand ${best.isRow ? 'R' : 'C'}${best.idx + 1}`,
    fracMatrix: cloneM(mat),
    highlightRows: best.isRow ? [best.idx] : undefined,
    highlightCols: best.isRow ? undefined : [best.idx],
    status: 'info'
  });

  const terms: string[] = [];
  let total = F0;
  for (let k = 0; k < n; k++) {
    const r = best.isRow ? best.idx : k;
    const c = best.isRow ? k : best.idx;
    const elem = mat[r][c];
    if (elem.isZero()) continue;
    const positive = (r + c) % 2 === 0;
    const minor = minorOf(mat, r, c);
    const mDet = getDeterminantFrac(minor);
    const term = (positive ? F1 : F1.neg()).mul(elem).mul(mDet);
    total = total.add(term);
    terms.push(`${positive ? '+' : '-'} (${fmt(elem)})(${fmt(mDet)})`);
    steps.push({
      title: `Term a${sub(r + 1)}${sub(c + 1)} = ${fmt(elem)}`,
      description: `Sign = (−1)^(${r + 1}+${c + 1}) = ${positive ? '+1' : '−1'}\nMinor M${sub(r + 1)}${sub(c + 1)} = delete row ${r + 1} and column ${c + 1}, then |M| = ${fmt(mDet)}\nTerm = (${positive ? '+' : '−'}1)·(${fmt(elem)})·(${fmt(mDet)}) = ${fmt(term)}`,
      operationBadge: `${fmt(term)}`,
      fracMatrix: minor,
      matrixLabel: `Minor M${sub(r + 1)}${sub(c + 1)}`,
      status: 'eliminate'
    });
  }

  const check = getDeterminantFrac(mat);
  steps.push({
    title: 'Add the terms',
    description: `|A| = ${terms.length ? terms.join(' ') : '0'} = ${fmt(total)}\nCross-check with row reduction: ${fmt(check)} ${check.equals(total) ? '✓' : '✗'}\n${total.isZero() ? '⚠ |A| = 0: the matrix is singular (no inverse, rank < n, columns are linearly dependent).' : '✓ |A| ≠ 0: the matrix is invertible (rank = n, columns are linearly independent).'}`,
    operationBadge: `|A| = ${fmt(total)}`,
    resultText: `|A| = ${fmt(total)}`,
    status: total.isZero() ? 'warning' : 'success'
  });
  return steps;
}
