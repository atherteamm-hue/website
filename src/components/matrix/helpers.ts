import { Frac } from '../../utils/matrix/index';

// ------------------------------------------------------------------
// Small helpers
// ------------------------------------------------------------------
export const resize2 = (prev: string[][], r: number, c: number): string[][] =>
  Array.from({ length: r }, (_, i) => Array.from({ length: c }, (__, j) => prev[i]?.[j] ?? '0'));
export const resize1 = (prev: string[], n: number): string[] => Array.from({ length: n }, (_, i) => prev[i] ?? '0');

export const isValidEntry = (s: string): boolean => {
  try { Frac.parse(s); return true; } catch { return false; }
};

export const parseGrid = (g: string[][], name: string): Frac[][] =>
  g.map((row, i) => row.map((v, j) => {
    try { return Frac.parse(v); } catch {
      throw new Error(`Invalid entry in ${name} (row ${i + 1}, column ${j + 1}): "${v}". Use integers, decimals or fractions such as 1/3.`);
    }
  }));

export const parseVec = (g: string[], name: string): Frac[] =>
  g.map((v, i) => {
    try { return Frac.parse(v); } catch {
      throw new Error(`Invalid entry in ${name} (position ${i + 1}): "${v}". Use integers, decimals or fractions such as 1/3.`);
    }
  });

export interface HistoryItem {
  id: number;
  op: string;
  rows: number;
  cols: number;
  bCols: number;
  vecSize: number;
  A: string[][];
  B: string[][];
  b: string[];
  U: string[];
  V: string[];
}

export const HISTORY_KEY = 'athar_matrix_history_v1';
