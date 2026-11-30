import { F0, type Frac } from './fractions';
import { Mat, Vec, MathStep, getVarName } from './types';
import {
  assertRect, assertSquare, buildVerification, cloneM, dotProductFrac, fmt,
  getTransposeFrac, initStep, linearExpr, mulMat, range, sub, toFracMatrix,
  toFracVector, vecStr
} from './conversion';
import { getDeterminantFrac } from './determinant';
import { getInverseFrac } from './inverse';
import { nullSpaceBasis, rrefEngine } from './elimination';

// ==========================================
// 8. Linear systems
// ==========================================
function solveSystem(A: Mat, B: Vec, jordan: boolean): MathStep[] {
  const mat = toFracMatrix(A);
  assertRect(mat, 'A');
  const vec = toFracVector(B);
  if (vec.length !== mat.length) throw new Error('Vector b must have one entry per equation (row of A).');
  const rows = mat.length;
  const cols = mat[0].length;
  const aug = vec.map(v => [v]);
  const steps: MathStep[] = [
    initStep(mat, aug, 'Augmented matrix [A | b]', `${rows} equation${rows > 1 ? 's' : ''} in ${cols} unknown${cols > 1 ? 's' : ''}. ${jordan ? 'Gauss-Jordan: reduce to RREF (leading 1s, zeros above and below).' : 'Gaussian elimination: reduce to row-echelon form (zeros below the pivots), then back-substitute.'}`, '[A | b]')
  ];
  const eng = rrefEngine(mat, aug, { record: true, jordan });
  steps.push(...eng.steps);
  const R = eng.mat;
  const G = eng.aug!;
  const rank = eng.pivotCols.length;

  // inconsistent?
  for (let r = 0; r < rows; r++) {
    if (R[r].every(v => v.isZero()) && !G[r][0].isZero()) {
      steps.push({
        title: 'Classification: NO solution',
        description: `Row ${r + 1} reads 0·x₁ + … + 0·xₙ = ${fmt(G[r][0])}, i.e. 0 = ${fmt(G[r][0])}, which is impossible.\nrank(A) = ${rank} but rank([A | b]) = ${rank + 1}, so the system is inconsistent (the equations contradict each other).`,
        operationBadge: `0 = ${fmt(G[r][0])} ✗`,
        fracMatrix: cloneM(R),
        augMatrix: cloneM(G),
        highlightRows: [r],
        systemClassification: 'inconsistent',
        resultText: 'No solution (inconsistent system)',
        status: 'error'
      });
      return steps;
    }
  }

  // infinitely many solutions
  if (rank < cols) {
    let RR = R;
    let GG = G;
    let pc = eng.pivotCols;
    let rowOf = eng.rowOfPivotCol;
    if (!jordan) {
      const fin = rrefEngine(R, G, { record: false, jordan: true });
      RR = fin.mat; GG = fin.aug!; pc = fin.pivotCols; rowOf = fin.rowOfPivotCol;
      steps.push({
        title: 'Free variables found: continue to RREF',
        description: `rank(A) = ${rank} < ${cols} unknowns, so the solution is not unique. Continue the reduction to RREF to read the general solution.`,
        fracMatrix: cloneM(RR),
        augMatrix: cloneM(GG),
        status: 'info'
      });
    }
    const free = range(cols).filter(c => !pc.includes(c));
    const param: string[] = [];
    for (let c = 0; c < cols; c++) {
      if (free.includes(c)) param.push(`${getVarName(c)} = t${sub(free.indexOf(c) + 1)}   (free)`);
      else {
        const r = rowOf[c];
        param.push(`${getVarName(c)} = ${linearExpr(GG[r][0], free.map((fc, k) => ({ coef: RR[r][fc].neg(), name: `t${sub(k + 1)}` })))}`);
      }
    }
    const xp: Frac[] = range(cols).map(c => (pc.includes(c) ? GG[rowOf[c]][0] : F0));
    const nb = nullSpaceBasis(RR, pc, rowOf, cols);
    steps.push({
      title: `Classification: INFINITELY many solutions (${free.length} free variable${free.length > 1 ? 's' : ''})`,
      description: `rank(A) = rank([A|b]) = ${rank} < ${cols} unknowns.\nFree variables: ${free.map(getVarName).join(', ')} (non-pivot columns). Solve each pivot variable in terms of them.\n\nVector form: x = xₚ + ${nb.map((_, k) => `t${sub(k + 1)}·n${sub(k + 1)}`).join(' + ')}\n${nb.map((b, k) => `n${sub(k + 1)} = ${vecStr(b)}`).join('\n')}\nxₚ (all free variables = 0) = ${vecStr(xp)}`,
      operationBadge: `Rank = ${rank} < ${cols}`,
      fracMatrix: cloneM(RR),
      augMatrix: cloneM(GG),
      fracVector: xp,
      vectorLabel: 'particular xₚ',
      parametricSolution: param,
      verification: buildVerification(mat, xp, vec),
      systemClassification: 'infinite',
      resultText: `Infinitely many solutions (${free.length} free variable${free.length > 1 ? 's' : ''})`,
      status: 'warning'
    });
    return steps;
  }

  // unique solution
  let sol: Frac[];
  if (jordan) {
    sol = range(cols).map(c => G[eng.rowOfPivotCol[c]][0]);
    steps.push({
      title: 'Classification: UNIQUE solution',
      description: `rank(A) = ${rank} = number of unknowns. The left block is the identity, so the right column is the solution.`,
      operationBadge: 'Unique solution ✓',
      fracMatrix: cloneM(R),
      augMatrix: cloneM(G),
      fracVector: sol,
      vectorLabel: 'x',
      verification: buildVerification(mat, sol, vec),
      systemClassification: 'unique',
      resultText: sol.map((v, i) => `${getVarName(i)} = ${fmt(v)}`).join(',   '),
      status: 'success'
    });
  } else {
    sol = range(cols).map(() => F0);
    const lines: string[] = [];
    for (let i = cols - 1; i >= 0; i--) {
      const r = eng.rowOfPivotCol[i];
      let sum = G[r][0];
      const known: string[] = [];
      for (let j = i + 1; j < cols; j++) {
        if (!R[r][j].isZero()) {
          sum = sum.sub(R[r][j].mul(sol[j]));
          known.push(`(${fmt(R[r][j])})(${fmt(sol[j])})`);
        }
      }
      sol[i] = sum.div(R[r][i]);
      lines.push(`${getVarName(i)} = (${fmt(G[r][0])}${known.length ? ' − ' + known.join(' − ') : ''}) / (${fmt(R[r][i])}) = ${fmt(sol[i])}`);
    }
    steps.push({
      title: 'Back-substitution (bottom row first)',
      description: `rank(A) = ${rank} = number of unknowns → unique solution.\nSolve the last equation first, then substitute upward:\n${lines.join('\n')}`,
      operationBadge: 'Unique solution ✓',
      fracMatrix: cloneM(R),
      augMatrix: cloneM(G),
      fracVector: sol,
      vectorLabel: 'x',
      verification: buildVerification(mat, sol, vec),
      systemClassification: 'unique',
      resultText: sol.map((v, i) => `${getVarName(i)} = ${fmt(v)}`).join(',   '),
      status: 'success'
    });
  }
  return steps;
}

export const solveGaussJordanSteps = (A: Mat, B: Vec): MathStep[] => solveSystem(A, B, true);
export const solveGaussianSteps = (A: Mat, B: Vec): MathStep[] => solveSystem(A, B, false);

export function solveCramerSteps(A: Mat, B: Vec): MathStep[] {
  const mat = toFracMatrix(A);
  assertSquare(mat, "Cramer's rule");
  const vec = toFracVector(B);
  if (vec.length !== mat.length) throw new Error('Vector b must have one entry per equation.');
  const detA = getDeterminantFrac(mat);
  const steps: MathStep[] = [{
    title: 'Step 1: |A|',
    description: `Cramer's rule: xᵢ = |Aᵢ| / |A|, where Aᵢ is A with column i replaced by b.\n|A| = ${fmt(detA)}. ${detA.isZero() ? '⚠ |A| = 0, so Cramer\'s rule cannot be used (the system has no solution or infinitely many).' : '|A| ≠ 0, so the solution is unique.'}`,
    operationBadge: `|A| = ${fmt(detA)}`,
    fracMatrix: cloneM(mat),
    status: detA.isZero() ? 'error' : 'info'
  }];
  if (detA.isZero()) {
    steps[0].resultText = "|A| = 0: Cramer's rule does not apply. Use Gauss-Jordan to classify the system.";
    return steps;
  }
  const sol: Frac[] = [];
  mat.forEach((_, i) => {
    const Ai = mat.map((row, r) => row.map((v, c) => (c === i ? vec[r] : v)));
    const dAi = getDeterminantFrac(Ai);
    const xi = dAi.div(detA);
    sol.push(xi);
    steps.push({
      title: `Step ${i + 2}: ${getVarName(i)} = |A${sub(i + 1)}| / |A|`,
      description: `Replace column ${i + 1} of A by b.\n|A${sub(i + 1)}| = ${fmt(dAi)}\n${getVarName(i)} = ${fmt(dAi)} / ${fmt(detA)} = ${fmt(xi)}`,
      operationBadge: `${getVarName(i)} = ${fmt(xi)}`,
      fracMatrix: Ai,
      matrixLabel: `A${sub(i + 1)}`,
      highlightCols: [i],
      status: 'eliminate'
    });
  });
  steps.push({
    title: 'Solution and verification',
    description: 'All unknowns computed. Substitute back into every original equation:',
    fracVector: sol,
    vectorLabel: 'x',
    verification: buildVerification(mat, sol, vec),
    systemClassification: 'unique',
    resultText: sol.map((v, i) => `${getVarName(i)} = ${fmt(v)}`).join(',   '),
    status: 'success'
  });
  return steps;
}

export function solveInverseMethodSteps(A: Mat, B: Vec): MathStep[] {
  const mat = toFracMatrix(A);
  assertSquare(mat, 'The inverse method');
  const vec = toFracVector(B);
  if (vec.length !== mat.length) throw new Error('Vector b must have one entry per equation.');
  const det = getDeterminantFrac(mat);
  if (det.isZero()) {
    return [{
      title: 'A is singular',
      description: '|A| = 0, so A⁻¹ does not exist and x = A⁻¹b cannot be used. Use Gauss-Jordan to see whether there are no solutions or infinitely many.',
      fracMatrix: cloneM(mat),
      resultText: '|A| = 0: the inverse method does not apply.',
      status: 'error'
    }];
  }
  const inv = getInverseFrac(mat);
  const sol = inv.map(row => row.reduce((s, v, i) => s.add(v.mul(vec[i])), F0));
  return [
    {
      title: 'Step 1: Compute A⁻¹',
      description: `|A| = ${fmt(det)} ≠ 0, so A⁻¹ = (1/|A|)·adj(A) exists. (Use the "Inverse" operation to see the cofactor steps.)`,
      operationBadge: `|A| = ${fmt(det)}`,
      fracMatrix: inv,
      matrixLabel: 'A⁻¹',
      status: 'pivot'
    },
    {
      title: 'Step 2: x = A⁻¹ · b',
      description: `From A·x = b, multiply both sides by A⁻¹ on the left.\n${inv.map((row, r) => `${getVarName(r)} = ${row.map((v, c) => `(${fmt(v)})(${fmt(vec[c])})`).join(' + ')} = ${fmt(sol[r])}`).join('\n')}`,
      fracVector: sol,
      vectorLabel: 'x',
      verification: buildVerification(mat, sol, vec),
      systemClassification: 'unique',
      resultText: sol.map((v, i) => `${getVarName(i)} = ${fmt(v)}`).join(',   '),
      status: 'success'
    }
  ];
}

export function getLeastSquaresSteps(A: Mat, B: Vec): MathStep[] {
  const a = toFracMatrix(A);
  assertRect(a);
  const b = toFracVector(B);
  if (b.length !== a.length) throw new Error('Vector b must have one entry per row of A.');
  const At = getTransposeFrac(a);
  const AtA = mulMat(At, a);
  const Atb = At.map(row => row.reduce((s, v, i) => s.add(v.mul(b[i])), F0));
  const steps: MathStep[] = [
    {
      title: 'Least squares: minimise ‖A·x − b‖²',
      description: 'When A·x = b has no exact solution, the best approximation x̂ satisfies the normal equations AᵀA·x̂ = Aᵀb.',
      operationBadge: 'AᵀA x̂ = Aᵀb',
      fracMatrix: cloneM(a),
      augMatrix: b.map(v => [v]),
      status: 'info'
    },
    {
      title: 'Form AᵀA and Aᵀb',
      description: `AᵀA is ${AtA.length}×${AtA.length} (always symmetric); Aᵀb has ${Atb.length} entries.`,
      fracMatrix: AtA,
      matrixLabel: 'AᵀA',
      fracVector: Atb,
      vectorLabel: 'Aᵀb',
      status: 'pivot'
    }
  ];
  const inner = solveSystem(AtA, Atb, true).map(s => ({ ...s, title: `[Normal equations] ${s.title}` }));
  steps.push(...inner);
  const last = inner[inner.length - 1];
  if (last.systemClassification === 'unique' && last.fracVector) {
    const x = last.fracVector;
    const Ax = a.map(row => row.reduce((s, v, i) => s.add(v.mul(x[i])), F0));
    const resid = b.map((v, i) => v.sub(Ax[i]));
    const ss = dotProductFrac(resid, resid);
    steps.push({
      title: 'Residual',
      description: `A·x̂ = ${vecStr(Ax)}\nr = b − A·x̂ = ${vecStr(resid)}\n‖r‖² = ${fmt(ss)}${ss.isZero() ? ' → exact solution (b is in the column space).' : ''}\nCheck: Aᵀr = 0 (the residual is orthogonal to the column space) ${getTransposeFrac(a).every(row => dotProductFrac(row, resid).isZero()) ? '✓' : '✗'}`,
      fracVector: resid,
      vectorLabel: 'r = b − Ax̂',
      resultText: `x̂ = ${vecStr(x)}   (‖r‖² = ${fmt(ss)})`,
      status: 'success'
    });
  }
  return steps;
}
