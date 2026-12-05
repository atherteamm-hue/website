import {
  getVarName, solveGaussJordanSteps, solveGaussianSteps, solveCramerSteps,
  solveInverseMethodSteps, getLeastSquaresSteps, getRREFSteps, getSubspaceSteps,
  getIndependenceSteps, getEigenSteps, getLUSteps, gramSchmidtSteps,
  getDeterminantSteps, getInverseSteps, getInverseGaussJordanSteps,
  getTransposeSteps, getCofactorSteps, getTraceSteps, getSymmetrySteps,
  getOperationSteps, linearTransformation, dotProductSteps, crossProductSteps,
  angleSteps, projectionSteps, type MathStep
} from '../../utils/matrix/index';
import { parseGrid, parseVec } from './helpers';

export function runOperation(
  operation: string, rawA: string[][], rawB: string[][], rawVecB: string[],
  rawU: string[], rawV: string[]
): MathStep[] {
    const A = parseGrid(rawA, 'A');
    switch (operation) {
      case 'gauss': return solveGaussJordanSteps(A, parseVec(rawVecB, 'b'));
      case 'gaussian': return solveGaussianSteps(A, parseVec(rawVecB, 'b'));
      case 'cramer': return solveCramerSteps(A, parseVec(rawVecB, 'b'));
      case 'inverse_method': return solveInverseMethodSteps(A, parseVec(rawVecB, 'b'));
      case 'lsq': return getLeastSquaresSteps(A, parseVec(rawVecB, 'b'));
      case 'rref': return getRREFSteps(A);
      case 'subspaces': return getSubspaceSteps(A);
      case 'indep': return getIndependenceSteps(A);
      case 'eigen': return getEigenSteps(A);
      case 'lu': return getLUSteps(A);
      case 'gram': return gramSchmidtSteps(A);
      case 'det': return getDeterminantSteps(A);
      case 'inv': return getInverseSteps(A);
      case 'inv_gj': return getInverseGaussJordanSteps(A);
      case 'trans': return getTransposeSteps(A);
      case 'cofactor': return getCofactorSteps(A);
      case 'trace': return getTraceSteps(A);
      case 'sym': return getSymmetrySteps(A);
      case 'add': case 'sub': case 'mul':
        return getOperationSteps(A, parseGrid(rawB, 'B'), operation as 'add' | 'sub' | 'mul');
      case 'linear_transform': return linearTransformation(A, parseVec(rawVecB, 'v'));
      case 'dot': return dotProductSteps(parseVec(rawU, 'U'), parseVec(rawV, 'V'));
      case 'cross': return crossProductSteps(parseVec(rawU, 'U'), parseVec(rawV, 'V'));
      case 'angle': return angleSteps(parseVec(rawU, 'U'), parseVec(rawV, 'V'));
      case 'proj': return projectionSteps(parseVec(rawU, 'U'), parseVec(rawV, 'V'));
      default: return [];
    }
}
