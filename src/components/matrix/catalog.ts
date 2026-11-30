// Operation catalogue for the matrix simulator
// ------------------------------------------------------------------
// Operation catalogue
// ------------------------------------------------------------------
export type OpKind = 'matrix' | 'system' | 'pair' | 'transform' | 'vectors';

export interface OpDef {
  key: string;
  label: string;
  group: string;
  kind: OpKind;
  square?: boolean;
  aLabel?: string;
}

export const OPS: OpDef[] = [
  { key: 'gauss', label: 'Gauss-Jordan Elimination (RREF)', group: 'Solve systems [A | b]', kind: 'system' },
  { key: 'gaussian', label: 'Gaussian Elimination + Back-Substitution', group: 'Solve systems [A | b]', kind: 'system' },
  { key: 'cramer', label: "Cramer's Rule", group: 'Solve systems [A | b]', kind: 'system', square: true },
  { key: 'inverse_method', label: 'Inverse Method  x = A⁻¹b', group: 'Solve systems [A | b]', kind: 'system', square: true },
  { key: 'lsq', label: 'Least Squares  (AᵀA x = Aᵀb)', group: 'Solve systems [A | b]', kind: 'system' },

  { key: 'rref', label: 'RREF · Rank · Nullity', group: 'Matrix analysis', kind: 'matrix' },
  { key: 'subspaces', label: 'Bases: Column / Row / Null space', group: 'Matrix analysis', kind: 'matrix' },
  { key: 'indep', label: 'Linear independence of columns', group: 'Matrix analysis', kind: 'matrix', aLabel: 'Vectors (columns)' },
  { key: 'eigen', label: 'Eigenvalues · Eigenvectors · Diagonalization', group: 'Matrix analysis', kind: 'matrix', square: true },
  { key: 'lu', label: 'LU Decomposition (PA = LU)', group: 'Matrix analysis', kind: 'matrix', square: true },
  { key: 'gram', label: 'Gram-Schmidt Process', group: 'Matrix analysis', kind: 'matrix', aLabel: 'Vectors (rows)' },

  { key: 'det', label: 'Determinant |A| (cofactor expansion)', group: 'Matrix properties', kind: 'matrix', square: true },
  { key: 'inv', label: 'Inverse A⁻¹ (adjugate method)', group: 'Matrix properties', kind: 'matrix', square: true },
  { key: 'inv_gj', label: 'Inverse A⁻¹ (Gauss-Jordan [A | I])', group: 'Matrix properties', kind: 'matrix', square: true },
  { key: 'trans', label: 'Transpose Aᵀ', group: 'Matrix properties', kind: 'matrix' },
  { key: 'cofactor', label: 'Cofactor matrix', group: 'Matrix properties', kind: 'matrix', square: true },
  { key: 'trace', label: 'Trace(A)', group: 'Matrix properties', kind: 'matrix', square: true },
  { key: 'sym', label: 'Check symmetry', group: 'Matrix properties', kind: 'matrix', square: true },

  { key: 'add', label: 'Add  A + B', group: 'Matrix operations', kind: 'pair' },
  { key: 'sub', label: 'Subtract  A − B', group: 'Matrix operations', kind: 'pair' },
  { key: 'mul', label: 'Multiply  A × B', group: 'Matrix operations', kind: 'pair' },

  { key: 'linear_transform', label: 'Linear transformation T(v) = A·v', group: 'Transformations', kind: 'transform', aLabel: 'Transformation matrix T' },

  { key: 'dot', label: 'Dot product U • V', group: 'Vectors', kind: 'vectors' },
  { key: 'cross', label: 'Cross product U × V (3D)', group: 'Vectors', kind: 'vectors' },
  { key: 'angle', label: 'Angle between U and V', group: 'Vectors', kind: 'vectors' },
  { key: 'proj', label: 'Projection of U onto V', group: 'Vectors', kind: 'vectors' }
];

export const GROUPS = Array.from(new Set(OPS.map(o => o.group)));
export const opOf = (k: string): OpDef => OPS.find(o => o.key === k) ?? OPS[0];
