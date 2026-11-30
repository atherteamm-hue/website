import { F0, type Frac } from './fractions';
import type { Mat, Vec, MathStep } from './types';
import {
  assertRect, dotProductFrac, fmt, sqrtExpr, sub, toFracMatrix, toFracVector, vecStr
} from './conversion';
import { getDeterminantFrac } from './determinant';

// ==========================================
// 7. Vectors
// ==========================================
function twoVectors(U: Vec, V: Vec): [Frac[], Frac[]] {
  const u = toFracVector(U);
  const v = toFracVector(V);
  if (u.length !== v.length) throw new Error('U and V must have the same dimension.');
  return [u, v];
}

export function dotProductSteps(U: Vec, V: Vec): MathStep[] {
  const [u, v] = twoVectors(U, V);
  const d = dotProductFrac(u, v);
  const kind = d.isZero() ? 'U and V are orthogonal (perpendicular).' : d.isNegative() ? 'Negative: the angle between them is obtuse (> 90°).' : 'Positive: the angle between them is acute (< 90°).';
  return [{
    title: 'Dot product U • V',
    description: `U • V = u₁v₁ + u₂v₂ + …\n= ${u.map((x, i) => `(${fmt(x)})(${fmt(v[i])})`).join(' + ')}\n= ${fmt(d)}\n${kind}`,
    operationBadge: `U•V = ${fmt(d)}`,
    resultText: `U • V = ${fmt(d)}`,
    status: 'success'
  }];
}

export function crossProductSteps(U: Vec, V: Vec): MathStep[] {
  const [u, v] = twoVectors(U, V);
  if (u.length !== 3) throw new Error('The cross product is only defined for 3D vectors.');
  const cx = u[1].mul(v[2]).sub(u[2].mul(v[1]));
  const cy = u[2].mul(v[0]).sub(u[0].mul(v[2]));
  const cz = u[0].mul(v[1]).sub(u[1].mul(v[0]));
  const res = [cx, cy, cz];
  const d1 = dotProductFrac(res, u);
  const d2 = dotProductFrac(res, v);
  const ok = d1.isZero() && d2.isZero();
  const area2 = dotProductFrac(res, res);
  return [
    {
      title: 'Step 1: Symbolic determinant',
      description: 'U × V = det [ i  j  k ; u₁ u₂ u₃ ; v₁ v₂ v₃ ], expanded along the first row.',
      operationBadge: 'U × V',
      fracMatrix: [u, v],
      matrixLabel: 'rows: U, V',
      status: 'info'
    },
    {
      title: 'Step 2: Expand each component',
      description: `i: u₂v₃ − u₃v₂ = (${fmt(u[1])})(${fmt(v[2])}) − (${fmt(u[2])})(${fmt(v[1])}) = ${fmt(cx)}\nj: u₃v₁ − u₁v₃ = (${fmt(u[2])})(${fmt(v[0])}) − (${fmt(u[0])})(${fmt(v[2])}) = ${fmt(cy)}   (the j term carries a minus sign in the expansion)\nk: u₁v₂ − u₂v₁ = (${fmt(u[0])})(${fmt(v[1])}) − (${fmt(u[1])})(${fmt(v[0])}) = ${fmt(cz)}`,
      operationBadge: `[${res.map(fmt).join(', ')}]`,
      fracVector: res,
      vectorLabel: 'U × V',
      status: 'eliminate'
    },
    {
      title: 'Step 3: Verify and interpret',
      description: `(U×V)•U = ${fmt(d1)} ${d1.isZero() ? '✓' : '✗'}\n(U×V)•V = ${fmt(d2)} ${d2.isZero() ? '✓' : '✗'}\n‖U×V‖ = ${sqrtExpr(area2)} = area of the parallelogram spanned by U and V.${area2.isZero() ? '\n⚠ U × V = 0: the vectors are parallel (linearly dependent).' : ''}`,
      verification: { equations: [`(U×V)•U = ${fmt(d1)} ${d1.isZero() ? '✓' : '✗'}`, `(U×V)•V = ${fmt(d2)} ${d2.isZero() ? '✓' : '✗'}`], passed: ok },
      resultText: `U × V = ${vecStr(res)}`,
      status: 'success'
    }
  ];
}

export function angleSteps(U: Vec, V: Vec): MathStep[] {
  const [u, v] = twoVectors(U, V);
  const nu = dotProductFrac(u, u);
  const nv = dotProductFrac(v, v);
  if (nu.isZero() || nv.isZero()) throw new Error('Cannot compute an angle with a zero vector.');
  const d = dotProductFrac(u, v);
  const prod = nu.mul(nv);
  const cos = Math.max(-1, Math.min(1, d.toNumber() / Math.sqrt(prod.toNumber())));
  const deg = (Math.acos(cos) * 180) / Math.PI;
  const parallel = d.mul(d).equals(prod);
  return [
    {
      title: 'Step 1: Dot product and lengths',
      description: `U•V = ${fmt(d)}\n‖U‖² = ${fmt(nu)} → ‖U‖ = ${sqrtExpr(nu)}\n‖V‖² = ${fmt(nv)} → ‖V‖ = ${sqrtExpr(nv)}`,
      operationBadge: `U•V = ${fmt(d)}`,
      status: 'info'
    },
    {
      title: 'Step 2: cos θ = (U•V) / (‖U‖·‖V‖)',
      description: `cos θ = ${fmt(d)} / √(${fmt(prod)}) = ${fmt(d)} / (${sqrtExpr(prod)})\ncos θ ≈ ${cos.toFixed(6)}\nθ = arccos(cos θ) ≈ ${deg.toFixed(4)}°${d.isZero() ? '\nθ = 90°: the vectors are orthogonal.' : ''}${parallel ? `\n⚠ |cos θ| = 1: the vectors are ${d.isNegative() ? 'anti-parallel (opposite direction)' : 'parallel (same direction)'}.` : ''}`,
      operationBadge: `θ ≈ ${deg.toFixed(2)}°`,
      resultText: `θ ≈ ${deg.toFixed(2)}°   (cos θ ≈ ${cos.toFixed(4)})`,
      status: 'success'
    }
  ];
}

export function projectionSteps(U: Vec, V: Vec): MathStep[] {
  const [u, v] = twoVectors(U, V);
  const vv = dotProductFrac(v, v);
  if (vv.isZero()) throw new Error('Cannot project onto the zero vector.');
  const uv = dotProductFrac(u, v);
  const k = uv.div(vv);
  const proj = v.map(x => x.mul(k));
  const perp = u.map((x, i) => x.sub(proj[i]));
  const chk = dotProductFrac(perp, v);
  return [
    {
      title: 'Step 1: Scalar factor',
      description: `proj_V(U) = ((U•V) / (V•V)) · V\nU•V = ${fmt(uv)}\nV•V = ‖V‖² = ${fmt(vv)}\nfactor = ${fmt(uv)} / ${fmt(vv)} = ${fmt(k)}`,
      operationBadge: `factor = ${fmt(k)}`,
      status: 'info'
    },
    {
      title: 'Step 2: Projection vector',
      description: `proj_V(U) = (${fmt(k)}) · ${vecStr(v)} = ${vecStr(proj)}\nScalar projection (signed length along V) = (U•V)/‖V‖ = ${fmt(uv)} / (${sqrtExpr(vv)})`,
      operationBadge: `proj = ${vecStr(proj)}`,
      fracVector: proj,
      vectorLabel: 'proj_V(U)',
      status: 'success'
    },
    {
      title: 'Step 3: Orthogonal component',
      description: `U − proj_V(U) = ${vecStr(perp)}\nCheck: (U − proj)•V = ${fmt(chk)} ${chk.isZero() ? '✓' : '✗'}`,
      fracVector: perp,
      vectorLabel: 'U − proj',
      verification: { equations: [`(U − proj)•V = ${fmt(chk)} ${chk.isZero() ? '✓' : '✗'}`], passed: chk.isZero() },
      resultText: `proj_V(U) = ${vecStr(proj)}`,
      status: 'success'
    }
  ];
}

export function linearTransformation(A: Mat, v: Vec): MathStep[] {
  const a = toFracMatrix(A);
  const x = toFracVector(v);
  assertRect(a);
  if (a[0].length !== x.length) throw new Error(`Matrix columns (${a[0].length}) must equal the vector dimension (${x.length}).`);
  const res = a.map(row => row.reduce((s, val, i) => s.add(val.mul(x[i])), F0));
  const lines = a.map((row, r) => `Row ${r + 1}: ${row.map((val, c) => `(${fmt(val)})(${fmt(x[c])})`).join(' + ')} = ${fmt(res[r])}`);
  const steps: MathStep[] = [
    {
      title: 'T(v) = A · v',
      description: `Each output entry is (row of A) • v.\n${lines.join('\n')}`,
      operationBadge: 'T(v) = A·v',
      fracMatrix: a,
      matrixLabel: 'A',
      fracVector: res,
      vectorLabel: 'T(v)',
      resultText: `T(v) = ${vecStr(res)}`,
      status: 'success'
    },
    {
      title: 'Meaning of the columns',
      description: `Column j of A is the image of the standard basis vector eⱼ:\n${a[0].map((_, j) => `T(e${sub(j + 1)}) = ${vecStr(a.map(r => r[j]))}`).join('\n')}\nThe output is the combination ${x.map((c, j) => `(${fmt(c)})·T(e${sub(j + 1)})`).join(' + ')}.`,
      status: 'info'
    }
  ];
  if (a.length === a[0].length) {
    const det = getDeterminantFrac(a);
    steps.push({
      title: 'Geometric facts',
      description: `|A| = ${fmt(det)}: areas/volumes are scaled by |${fmt(det)}|${det.isNegative() ? ' and orientation is flipped (reflection)' : ''}.${det.isZero() ? '\n⚠ |A| = 0: the transformation collapses space onto a lower dimension (not invertible).' : ''}`,
      status: det.isZero() ? 'warning' : 'info'
    });
  }
  return steps;
}
