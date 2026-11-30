// src/utils/matrixMath.ts
// Thin barrel: the exact rational linear-algebra engine lives in ./matrix/*.

export {
  gcdBigInt, bigSqrt, simplifySqrt, Frac, F0, F1
} from './matrix/fractions';
export type { Mat, Vec, StepStatus, MathStep } from './matrix/types';
export { getVarName } from './matrix/types';
export {
  toFracMatrix, toFracVector, getTransposeFrac, getTraceFrac, dotProductFrac
} from './matrix/conversion';
export { nullSpaceBasis } from './matrix/elimination';
export {
  getDeterminantFrac, getDeterminantSteps
} from './matrix/determinant';
export {
  getCofactorMatrixFrac, getInverseFrac, getCofactorSteps,
  getInverseSteps, getInverseGaussJordanSteps
} from './matrix/inverse';
export {
  getTransposeSteps, getTraceSteps, getSymmetrySteps,
  operateMatricesFrac, getOperationSteps
} from './matrix/operations';
export {
  getRREFSteps, getRankFrac, getNullityFrac, getSubspaceSteps, getIndependenceSteps
} from './matrix/rank';
export { getLUSteps, gramSchmidtSteps } from './matrix/decomposition';
export { charPolyCoeffs, getEigenSteps, getEigenvalues2x2 } from './matrix/eigen';
export {
  dotProductSteps, crossProductSteps, angleSteps, projectionSteps, linearTransformation
} from './matrix/vectors';
export {
  solveGaussJordanSteps, solveGaussianSteps, solveCramerSteps,
  solveInverseMethodSteps, getLeastSquaresSteps
} from './matrix/systems';
export { escapeLatex, formatMatrixLatex, stepsToLatexDocument } from './matrix/latex';
