import type { Frac } from './fractions';
import type { Mat, MathStep } from './types';
import {
  assertRect, cloneM, fmt, fromColumns, initStep, sub, toFracMatrix, vecStr
} from './conversion';
import { nullSpaceBasis, rrefEngine } from './elimination';

// ==========================================
// 3. RREF, rank, subspaces, independence
// ==========================================
export function getRREFSteps(A: Mat): MathStep[] {
  const mat = toFracMatrix(A);
  assertRect(mat);
  const rows = mat.length;
  const cols = mat[0].length;
  const steps: MathStep[] = [initStep(mat, null, 'Starting matrix', `A ${rows}×${cols} matrix. Goal: Reduced Row Echelon Form (leading 1s, zeros above and below every pivot).`, 'Start')];
  const eng = rrefEngine(mat, null, { record: true, jordan: true });
  steps.push(...eng.steps);
  const rank = eng.pivotCols.length;
  steps.push({
    title: 'RREF reached',
    description: `Pivot columns: ${eng.pivotCols.map(c => c + 1).join(', ') || 'none'}\nRank(A) = number of pivots = ${rank}\nNullity(A) = columns − rank = ${cols} − ${rank} = ${cols - rank}\nRank-Nullity theorem: ${rank} + ${cols - rank} = ${cols} ✓`,
    operationBadge: `Rank = ${rank}, Nullity = ${cols - rank}`,
    fracMatrix: cloneM(eng.mat),
    highlightCols: eng.pivotCols,
    resultText: `Rank(A) = ${rank}   |   Nullity(A) = ${cols - rank}`,
    status: 'success'
  });
  return steps;
}

export const getRankFrac = (A: Frac[][]): number =>
  rrefEngine(A, null, { record: false, jordan: true }).pivotCols.length;

export const getNullityFrac = (A: Frac[][]): number => A[0].length - getRankFrac(A);

export function getSubspaceSteps(A: Mat): MathStep[] {
  const mat = toFracMatrix(A);
  assertRect(mat);
  const rows = mat.length;
  const cols = mat[0].length;
  const eng = rrefEngine(mat, null, { record: false, jordan: true });
  const rank = eng.pivotCols.length;
  const steps: MathStep[] = [];

  steps.push({
    title: 'Step 1: Reduce A to RREF',
    description: `Pivot columns: ${eng.pivotCols.map(c => c + 1).join(', ') || 'none'}. Rank = ${rank}.\nUse the Gauss-Jordan operation to see every row operation.`,
    fracMatrix: cloneM(eng.mat),
    highlightCols: eng.pivotCols,
    operationBadge: 'RREF(A)',
    status: 'info'
  });

  const colBasis = eng.pivotCols.map(c => mat.map(r => r[c]));
  steps.push({
    title: 'Step 2: Basis of the Column Space Col(A)',
    description: `Take the columns of the ORIGINAL matrix A that sit in the pivot positions (columns ${eng.pivotCols.map(c => c + 1).join(', ') || '—'}).\ndim Col(A) = ${rank}`,
    fracMatrix: colBasis.length ? fromColumns(colBasis) : undefined,
    matrixLabel: 'Basis vectors as columns',
    operationBadge: `dim = ${rank}`,
    status: 'success'
  });

  const rowBasis = eng.mat.filter(r => r.some(v => !v.isZero()));
  steps.push({
    title: 'Step 3: Basis of the Row Space Row(A)',
    description: `The non-zero rows of the RREF form a basis of the row space.\ndim Row(A) = ${rank} (always equal to dim Col(A)).`,
    fracMatrix: rowBasis.length ? rowBasis : undefined,
    matrixLabel: 'Basis vectors as rows',
    operationBadge: `dim = ${rank}`,
    status: 'success'
  });

  const nb = nullSpaceBasis(eng.mat, eng.pivotCols, eng.rowOfPivotCol, cols);
  steps.push({
    title: 'Step 4: Basis of the Null Space Null(A)',
    description: nb.length
      ? `Solve A·x = 0. Each free variable gives one basis vector (set it to 1, the other free variables to 0, solve for the pivot variables).\n${nb.map((v, i) => `n${sub(i + 1)} = ${vecStr(v)}`).join('\n')}`
      : 'There are no free variables, so Null(A) = {0}.',
    fracMatrix: nb.length ? fromColumns(nb) : undefined,
    matrixLabel: 'Basis vectors as columns',
    operationBadge: `dim = ${nb.length}`,
    status: 'success'
  });

  steps.push({
    title: 'Step 5: Rank-Nullity theorem',
    description: `rank(A) + nullity(A) = ${rank} + ${nb.length} = ${cols} = number of columns ✓\ndim Col(A) = dim Row(A) = ${rank}\nLeft null space has dimension ${rows} − ${rank} = ${rows - rank}.`,
    resultText: `Rank = ${rank}   |   Nullity = ${nb.length}`,
    status: 'success'
  });
  return steps;
}

export function getIndependenceSteps(A: Mat): MathStep[] {
  const mat = toFracMatrix(A);
  assertRect(mat);
  const cols = mat[0].length;
  const steps = getRREFSteps(A).slice(0, -1);
  const eng = rrefEngine(mat, null, { record: false, jordan: true });
  const rank = eng.pivotCols.length;
  if (rank === cols) {
    steps.push({
      title: 'Columns are linearly INDEPENDENT',
      description: `Every column has a pivot (rank = ${rank} = number of vectors), so A·x = 0 has only the trivial solution x = 0.`,
      fracMatrix: cloneM(eng.mat),
      highlightCols: eng.pivotCols,
      operationBadge: 'independent ✓',
      resultText: '✓ Linearly independent',
      status: 'success'
    });
  } else {
    const nb = nullSpaceBasis(eng.mat, eng.pivotCols, eng.rowOfPivotCol, cols);
    const rel = nb[0];
    const relation = rel.map((c, i) => (c.isZero() ? null : `(${fmt(c)})·v${sub(i + 1)}`)).filter(Boolean).join(' + ');
    steps.push({
      title: 'Columns are linearly DEPENDENT',
      description: `Only ${rank} pivots for ${cols} vectors, so there are free variables and A·x = 0 has non-trivial solutions.\nOne dependency relation:\n${relation} = 0\nPivot columns (${eng.pivotCols.map(c => c + 1).join(', ')}) form a maximal independent subset.`,
      fracMatrix: cloneM(eng.mat),
      highlightCols: eng.pivotCols,
      fracVector: rel,
      vectorLabel: 'coefficients',
      operationBadge: 'dependent ✗',
      resultText: '✗ Linearly dependent',
      status: 'warning'
    });
  }
  return steps;
}
