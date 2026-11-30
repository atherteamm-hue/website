import type { Frac } from './fractions';

// ==========================================
// Types & helpers
// ==========================================
export type Mat = (number | string | Frac)[][];
export type Vec = (number | string | Frac)[];
export type StepStatus = 'info' | 'pivot' | 'swap' | 'eliminate' | 'success' | 'warning' | 'error';

export interface MathStep {
  title: string;
  description?: string;
  /** Several operations are separated by " ; " so the UI can show them as separate pills. */
  operationBadge?: string;
  fracMatrix?: Frac[][];
  matrixLabel?: string;
  /** Extra columns shown after a vertical bar: [A | b]. */
  augMatrix?: Frac[][];
  fracVector?: Frac[];
  vectorLabel?: string;
  extraMatrices?: { label: string; matrix: Frac[][] }[];
  highlightRows?: number[];
  highlightCols?: number[];
  pivotCell?: [number, number];
  status?: StepStatus;
  systemClassification?: 'unique' | 'infinite' | 'inconsistent';
  parametricSolution?: string[];
  verification?: { equations: string[]; passed: boolean };
  resultText?: string;
}

export function getVarName(index: number): string {
  const vars = ['X', 'Y', 'Z', 'W', 'V', 'U'];
  return vars[index] || `X${index + 1}`;
}
