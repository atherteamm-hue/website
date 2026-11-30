import { F0, F1, type Frac } from './fractions';
import { MathStep, getVarName } from './types';
import { cloneM, fmt, range, rowOp } from './conversion';

// ==========================================
// 1. Core elimination engine (shared by RREF, systems, rank, inverse, eigen, ...)
// ==========================================
export interface EngineResult {
  mat: Frac[][];
  aug: Frac[][] | null;
  pivotCols: number[];
  rowOfPivotCol: Record<number, number>;
  steps: MathStep[];
}

export function rrefEngine(
  A: Frac[][],
  aug: Frac[][] | null,
  o: { record: boolean; jordan: boolean }
): EngineResult {
  const mat = cloneM(A);
  const ag = aug ? cloneM(aug) : null;
  const rows = mat.length;
  const cols = mat[0].length;
  const steps: MathStep[] = [];
  const push = (s: MathStep) => {
    if (o.record) steps.push({ ...s, fracMatrix: cloneM(mat), augMatrix: ag ? cloneM(ag) : undefined });
  };
  const pivotCols: number[] = [];
  const rowOfPivotCol: Record<number, number> = {};
  let pr = 0;

  for (let col = 0; col < cols && pr < rows; col++) {
    // 1) choose a pivot: prefer ±1 (no fractions), otherwise the first non-zero entry
    let sel = -1;
    if (mat[pr][col].isOne() || mat[pr][col].isNegOne()) sel = pr;
    if (sel === -1) {
      for (let r = pr + 1; r < rows; r++) {
        if (mat[r][col].isOne() || mat[r][col].isNegOne()) { sel = r; break; }
      }
    }
    if (sel === -1) {
      for (let r = pr; r < rows; r++) {
        if (!mat[r][col].isZero()) { sel = r; break; }
      }
    }

    if (sel === -1) {
      push({
        title: `No pivot in column ${col + 1}`,
        description: `Every entry of column ${col + 1} from row ${pr + 1} downward is 0, so this column has no pivot. It corresponds to a free variable (${getVarName(col)}). Move on to the next column.`,
        operationBadge: `col ${col + 1}: no pivot`,
        highlightCols: [col],
        status: 'info'
      });
      continue;
    }

    // 2) swap if needed
    if (sel !== pr) {
      const wasZero = mat[pr][col].isZero();
      [mat[sel], mat[pr]] = [mat[pr], mat[sel]];
      if (ag) [ag[sel], ag[pr]] = [ag[pr], ag[sel]];
      const unit = mat[pr][col].isOne() || mat[pr][col].isNegOne();
      const why = wasZero
        ? `The entry at (${pr + 1}, ${col + 1}) is 0, so a row with a non-zero entry must be brought up to serve as the pivot.`
        : `Row ${pr + 1} was swapped with a row that has ±1 in column ${col + 1}, which gives a pivot without introducing fractions.`;
      push({
        title: `Swap R${pr + 1} ↔ R${sel + 1}`,
        description: `${why}${wasZero && unit ? ' The new pivot is ±1, which is the easiest to work with.' : ''}`,
        operationBadge: `R${pr + 1} ↔ R${sel + 1}`,
        highlightRows: [pr, sel],
        pivotCell: [pr, col],
        status: 'swap'
      });
    }

    // 3) normalise (Gauss-Jordan only)
    const pv = mat[pr][col];
    if (o.jordan && !pv.isOne()) {
      for (let j = 0; j < cols; j++) mat[pr][j] = mat[pr][j].div(pv);
      if (ag) for (let j = 0; j < ag[pr].length; j++) ag[pr][j] = ag[pr][j].div(pv);
      push({
        title: `Scale R${pr + 1} to get a leading 1`,
        description: `The pivot at (${pr + 1}, ${col + 1}) is ${fmt(pv)}. Divide the whole row (including the right-hand side) by ${fmt(pv)} so the pivot becomes 1.`,
        operationBadge: `R${pr + 1} ← R${pr + 1} ÷ ${pv.toFactorString()}`,
        highlightRows: [pr],
        pivotCell: [pr, col],
        status: 'pivot'
      });
    }

    // 4) eliminate
    const piv = mat[pr][col];
    const ops: string[] = [];
    const affected: number[] = [];
    for (let k = o.jordan ? 0 : pr + 1; k < rows; k++) {
      if (k === pr || mat[k][col].isZero()) continue;
      const f = mat[k][col].div(piv);
      for (let j = 0; j < cols; j++) mat[k][j] = mat[k][j].sub(f.mul(mat[pr][j]));
      if (ag) for (let j = 0; j < ag[k].length; j++) ag[k][j] = ag[k][j].sub(f.mul(ag[pr][j]));
      ops.push(rowOp(k, pr, f));
      affected.push(k);
    }
    if (ops.length > 0) {
      push({
        title: `Eliminate column ${col + 1}`,
        description: `Use the pivot ${fmt(piv)} in R${pr + 1} to create zeros ${o.jordan ? 'above and below' : 'below'} it in column ${col + 1}. Each operation subtracts (entry ÷ pivot) times the pivot row.`,
        operationBadge: ops.join(' ; '),
        highlightRows: affected,
        pivotCell: [pr, col],
        status: 'eliminate'
      });
    }

    pivotCols.push(col);
    rowOfPivotCol[col] = pr;
    pr++;
  }
  return { mat, aug: ag, pivotCols, rowOfPivotCol, steps };
}

export function nullSpaceBasis(
  rref: Frac[][], pivotCols: number[], rowOf: Record<number, number>, cols: number
): Frac[][] {
  const free = range(cols).filter(c => !pivotCols.includes(c));
  return free.map(f => {
    const v: Frac[] = range(cols).map(() => F0);
    v[f] = F1;
    for (const pc of pivotCols) v[pc] = rref[rowOf[pc]][f].neg();
    return v;
  });
}
