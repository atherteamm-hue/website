import { F1, type Frac } from './fractions';
import type { Mat, MathStep } from './types';
import {
  assertSquare, cloneM, fmt, getTransposeFrac, identity, initStep,
  matEquals, mulMat, sub, toFracMatrix
} from './conversion';
import { getDeterminantFrac, minorOf } from './determinant';
import { rrefEngine } from './elimination';

export function getCofactorMatrixFrac(A: Frac[][]): Frac[][] {
  assertSquare(A, 'Cofactor matrix');
  if (A.length === 1) return [[F1]];
  return A.map((row, i) =>
    row.map((_, j) => {
      const d = getDeterminantFrac(minorOf(A, i, j));
      return (i + j) % 2 === 0 ? d : d.neg();
    })
  );
}

export function getInverseFrac(A: Frac[][]): Frac[][] {
  const det = getDeterminantFrac(A);
  if (det.isZero()) throw new Error('Matrix is singular (|A| = 0): no inverse exists.');
  if (A.length === 1) return [[F1.div(A[0][0])]];
  return getTransposeFrac(getCofactorMatrixFrac(A)).map(row => row.map(v => v.div(det)));
}

export function getCofactorSteps(A: Mat): MathStep[] {
  const mat = toFracMatrix(A);
  assertSquare(mat, 'Cofactor matrix');
  const cof = getCofactorMatrixFrac(mat);
  return [
    { title: 'Matrix A', fracMatrix: cloneM(mat), operationBadge: 'A', status: 'info' },
    {
      title: 'Cofactor matrix C',
      description: 'Cᵢⱼ = (−1)^(i+j) · Mᵢⱼ, where Mᵢⱼ is the determinant after deleting row i and column j.\nSign pattern: + − + − … (checkerboard starting with + in the top-left).',
      operationBadge: 'C = [Cᵢⱼ]',
      fracMatrix: cof,
      status: 'success'
    }
  ];
}

export function getInverseSteps(A: Mat): MathStep[] {
  const mat = toFracMatrix(A);
  assertSquare(mat, 'Inverse');
  const det = getDeterminantFrac(mat);
  const steps: MathStep[] = [{
    title: 'Step 1: Check invertibility',
    description: `|A| = ${fmt(det)}. ${det.isZero() ? '⚠ |A| = 0, so A is singular and has NO inverse.' : '|A| ≠ 0, so A⁻¹ exists.'}`,
    operationBadge: `|A| = ${fmt(det)}`,
    fracMatrix: cloneM(mat),
    status: det.isZero() ? 'error' : 'info',
    resultText: det.isZero() ? 'A is singular: no inverse' : undefined
  }];
  if (det.isZero()) return steps;

  const cof = getCofactorMatrixFrac(mat);
  steps.push({
    title: 'Step 2: Cofactor matrix C',
    description: 'Cᵢⱼ = (−1)^(i+j) · Mᵢⱼ for every entry.',
    operationBadge: 'C = [Cᵢⱼ]',
    fracMatrix: cof,
    status: 'eliminate'
  });
  const adj = getTransposeFrac(cof);
  steps.push({
    title: 'Step 3: Adjugate adj(A) = Cᵀ',
    description: 'Transpose the cofactor matrix (swap rows and columns).',
    operationBadge: 'adj(A) = Cᵀ',
    fracMatrix: adj,
    status: 'swap'
  });
  const inv = getInverseFrac(mat);
  const prod = mulMat(mat, inv);
  const ok = matEquals(prod, identity(mat.length));
  steps.push({
    title: 'Step 4: A⁻¹ = (1/|A|) · adj(A)',
    description: `Multiply every entry of adj(A) by 1/(${fmt(det)}).\nCheck: A·A⁻¹ = I ${ok ? '✓' : '✗'}`,
    operationBadge: `A⁻¹ = (1/${fmt(det)})·adj(A)`,
    fracMatrix: inv,
    matrixLabel: 'A⁻¹',
    extraMatrices: [{ label: 'A · A⁻¹', matrix: prod }],
    verification: { equations: [`A·A⁻¹ = I ${ok ? '✓' : '✗'}`], passed: ok },
    status: 'success'
  });
  return steps;
}

export function getInverseGaussJordanSteps(A: Mat): MathStep[] {
  const mat = toFracMatrix(A);
  assertSquare(mat, 'Inverse');
  const n = mat.length;
  const id = identity(n);
  const steps: MathStep[] = [
    initStep(mat, id, 'Form [A | I]', 'Write the identity matrix next to A. Row operations that turn A into I will turn I into A⁻¹.', '[A | I]')
  ];
  const eng = rrefEngine(mat, id, { record: true, jordan: true });
  steps.push(...eng.steps);
  if (eng.pivotCols.length < n) {
    steps.push({
      title: 'A is singular',
      description: `Only ${eng.pivotCols.length} pivots were found (need ${n}). A cannot be reduced to I, so A⁻¹ does not exist.`,
      fracMatrix: cloneM(eng.mat),
      augMatrix: eng.aug ? cloneM(eng.aug) : undefined,
      status: 'error',
      resultText: 'A is singular: no inverse'
    });
    return steps;
  }
  const inv = eng.aug!;
  const ok = matEquals(mulMat(mat, inv), identity(n));
  steps.push({
    title: 'Read A⁻¹ from the right block',
    description: `The left block is now I, so the right block is A⁻¹.\nCheck: A·A⁻¹ = I ${ok ? '✓' : '✗'}`,
    fracMatrix: inv,
    matrixLabel: 'A⁻¹',
    verification: { equations: [`A·A⁻¹ = I ${ok ? '✓' : '✗'}`], passed: ok },
    status: 'success'
  });
  return steps;
}
