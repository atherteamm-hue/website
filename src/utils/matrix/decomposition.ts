import { F1, type Frac } from './fractions';
import type { Mat, MathStep } from './types';
import {
  assertRect, assertSquare, cloneM, dotProductFrac, fmt, identity, matEquals,
  mulMat, range, rowOp, sqrtExpr, sub, toFracMatrix, vecStr, zerosM
} from './conversion';
import { getDeterminantFrac } from './determinant';

// ==========================================
// 5. LU decomposition (PA = LU)
// ==========================================
export function getLUSteps(A: Mat): MathStep[] {
  const mat = toFracMatrix(A);
  assertSquare(mat, 'LU decomposition');
  const n = mat.length;
  const U = cloneM(mat);
  const L = identity(n);
  const perm = range(n);
  let swaps = 0;
  const steps: MathStep[] = [{
    title: 'Setup: PA = LU',
    description: 'Run Gaussian elimination. U is the echelon form; the multipliers used are stored in L below its diagonal (L has 1s on the diagonal). If a zero pivot appears, rows are swapped (recorded in P).',
    operationBadge: 'PA = LU',
    fracMatrix: cloneM(U),
    matrixLabel: 'U (start = A)',
    extraMatrices: [{ label: 'L (start = I)', matrix: cloneM(L) }],
    status: 'info'
  }];

  for (let i = 0; i < n; i++) {
    if (U[i][i].isZero()) {
      let p = -1;
      for (let r = i + 1; r < n; r++) if (!U[r][i].isZero()) { p = r; break; }
      if (p === -1) {
        steps.push({ title: `No pivot in column ${i + 1}`, description: 'The column is zero from the diagonal down, so A is singular (|A| = 0). Continue with the next column.', fracMatrix: cloneM(U), highlightCols: [i], status: 'warning' });
        continue;
      }
      [U[i], U[p]] = [U[p], U[i]];
      [perm[i], perm[p]] = [perm[p], perm[i]];
      for (let j = 0; j < i; j++) [L[i][j], L[p][j]] = [L[p][j], L[i][j]];
      swaps++;
      steps.push({
        title: `Swap R${i + 1} ↔ R${p + 1}`,
        description: `The pivot at (${i + 1}, ${i + 1}) is 0, so a row swap is required. This is why we get PA = LU instead of A = LU.`,
        operationBadge: `R${i + 1} ↔ R${p + 1}`,
        fracMatrix: cloneM(U),
        highlightRows: [i, p],
        pivotCell: [i, i],
        extraMatrices: [{ label: 'L so far', matrix: cloneM(L) }],
        status: 'swap'
      });
    }
    const ops: string[] = [];
    const affected: number[] = [];
    for (let k = i + 1; k < n; k++) {
      if (U[k][i].isZero()) continue;
      const f = U[k][i].div(U[i][i]);
      L[k][i] = f;
      for (let j = i; j < n; j++) U[k][j] = U[k][j].sub(f.mul(U[i][j]));
      ops.push(`l${sub(k + 1)}${sub(i + 1)} = ${fmt(f)}  (${rowOp(k, i, f)})`);
      affected.push(k);
    }
    if (ops.length) {
      steps.push({
        title: `Eliminate below pivot (${i + 1}, ${i + 1})`,
        description: 'The multiplier l = (entry to eliminate) ÷ pivot is saved in L at the position of the zero it creates.',
        operationBadge: ops.join(' ; '),
        fracMatrix: cloneM(U),
        matrixLabel: 'U',
        extraMatrices: [{ label: 'L so far', matrix: cloneM(L) }],
        highlightRows: affected,
        pivotCell: [i, i],
        status: 'eliminate'
      });
    }
  }

  const P = zerosM(n, n);
  perm.forEach((src, i) => { P[i][src] = F1; });
  const PA = P.map((_, i) => mat[perm[i]]);
  const LU = mulMat(L, U);
  const ok = matEquals(PA, LU);
  steps.push({
    title: 'Result',
    description: `L is unit lower-triangular, U is upper-triangular${swaps ? `, and P records ${swaps} row swap${swaps > 1 ? 's' : ''}` : ' (no row swaps were needed, so P = I and A = LU)'}.\nCheck: ${swaps ? 'P·A' : 'A'} = L·U ${ok ? '✓' : '✗'}\n|A| = ${swaps % 2 ? '−' : ''}(product of the diagonal of U) = ${fmt(getDeterminantFrac(mat))}`,
    operationBadge: 'PA = LU',
    fracMatrix: L,
    matrixLabel: 'L',
    extraMatrices: [{ label: 'U', matrix: U }, ...(swaps ? [{ label: 'P', matrix: P }] : []), { label: swaps ? 'P·A' : 'A', matrix: PA }, { label: 'L·U', matrix: LU }],
    verification: { equations: [`${swaps ? 'PA' : 'A'} = LU ${ok ? '✓' : '✗'}`], passed: ok },
    resultText: 'LU decomposition found',
    status: ok ? 'success' : 'error'
  });
  return steps;
}

// ==========================================
// 6. Gram-Schmidt
// ==========================================
export function gramSchmidtSteps(vectors: Mat): MathStep[] {
  const V = toFracMatrix(vectors);
  assertRect(V);
  const steps: MathStep[] = [{
    title: 'Input vectors (rows)',
    description: 'Gram–Schmidt turns v₁, v₂, … into mutually orthogonal vectors u₁, u₂, … spanning the same space:\nuₖ = vₖ − Σ ((vₖ•uⱼ)/(uⱼ•uⱼ))·uⱼ',
    operationBadge: '{v₁, v₂, …}',
    fracMatrix: cloneM(V),
    status: 'info'
  }];

  const u: Frac[][] = [];
  const names: number[] = [];
  V.forEach((vi, i) => {
    let ui = [...vi];
    const lines: string[] = [];
    u.forEach((uj, j) => {
      const dUV = dotProductFrac(vi, uj);
      const dUU = dotProductFrac(uj, uj);
      const f = dUV.div(dUU);
      ui = ui.map((x, idx) => x.sub(f.mul(uj[idx])));
      lines.push(`coefficient with u${sub(names[j])}: (v${sub(i + 1)}•u${sub(names[j])}) / (u${sub(names[j])}•u${sub(names[j])}) = ${fmt(dUV)} / ${fmt(dUU)} = ${fmt(f)}`);
    });
    if (ui.every(x => x.isZero())) {
      steps.push({
        title: `v${sub(i + 1)} is linearly dependent`,
        description: `${lines.join('\n')}\nAfter subtracting its projections, v${sub(i + 1)} becomes the zero vector, so it lies in the span of the previous vectors. It is discarded.`,
        operationBadge: `u${sub(i + 1)} = 0 → discard`,
        fracVector: ui,
        status: 'error'
      });
      return;
    }
    u.push(ui);
    names.push(i + 1);
    const nrm = dotProductFrac(ui, ui);
    steps.push({
      title: `Orthogonal vector u${sub(i + 1)}`,
      description: `${lines.length ? lines.join('\n') + '\n' : 'First vector: u₁ = v₁.\n'}u${sub(i + 1)} = ${vecStr(ui)}\n‖u${sub(i + 1)}‖² = ${fmt(nrm)} → ‖u${sub(i + 1)}‖ = ${sqrtExpr(nrm)}\nUnit vector e${sub(i + 1)} = u${sub(i + 1)} / ${sqrtExpr(nrm)}`,
      operationBadge: `u${sub(i + 1)} ⊥ previous`,
      fracVector: [...ui],
      vectorLabel: `u${sub(i + 1)}`,
      status: 'eliminate'
    });
  });

  const checks: string[] = [];
  let ok = true;
  for (let i = 0; i < u.length; i++) {
    for (let j = i + 1; j < u.length; j++) {
      const d = dotProductFrac(u[i], u[j]);
      if (!d.isZero()) ok = false;
      checks.push(`u${sub(names[i])} • u${sub(names[j])} = ${fmt(d)} ${d.isZero() ? '✓' : '✗'}`);
    }
  }
  steps.push({
    title: 'Orthogonal basis',
    description: `${u.length} orthogonal vector${u.length === 1 ? '' : 's'} (rows). Divide each by its length to get an orthonormal basis.`,
    operationBadge: 'orthogonal basis',
    fracMatrix: u.length ? u : undefined,
    verification: checks.length ? { equations: checks, passed: ok } : undefined,
    resultText: `Orthogonal basis of ${u.length} vector${u.length === 1 ? '' : 's'}`,
    status: 'success'
  });
  return steps;
}
