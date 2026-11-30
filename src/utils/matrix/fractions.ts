// Exact rational engine (BigInt) — extracted from matrixMath.ts
// ==========================================
// 0. Exact Rational Engine (BigInt)
// ==========================================
export const gcdBigInt = (a: bigint, b: bigint): bigint => {
  a = a < 0n ? -a : a;
  b = b < 0n ? -b : b;
  while (b !== 0n) {
    const t = b;
    b = a % b;
    a = t;
  }
  return a === 0n ? 1n : a;
};

export const lcmBig = (a: bigint, b: bigint): bigint => (a / gcdBigInt(a, b)) * b;

export const bigSqrt = (n: bigint): bigint => {
  if (n < 0n) throw new Error('Cannot compute the square root of a negative number.');
  if (n < 2n) return n;
  let x = n;
  let y = (x + 1n) / 2n;
  while (y < x) {
    x = y;
    y = (x + n / x) / 2n;
  }
  return x;
};

/** √m = out · √inner, with inner square-free (as far as trial division up to 1e5 allows). */
export function simplifySqrt(m: bigint): [bigint, bigint] {
  if (m < 0n) throw new Error('simplifySqrt expects a non-negative integer.');
  if (m === 0n) return [0n, 1n];
  const s = bigSqrt(m);
  if (s * s === m) return [s, 1n];
  let out = 1n;
  let inner = m;
  for (let p = 2n; p <= 100000n && p * p <= inner; p++) {
    const pp = p * p;
    while (inner % pp === 0n) {
      inner /= pp;
      out *= p;
    }
  }
  return [out, inner];
}

export class Frac {
  public readonly n: bigint;
  public readonly d: bigint;

  constructor(n: bigint | number, d: bigint | number = 1n) {
    let num = typeof n === 'number' ? BigInt(Math.trunc(n)) : n;
    let den = typeof d === 'number' ? BigInt(Math.trunc(d)) : d;
    if (den === 0n) throw new Error('Division by zero.');
    if (den < 0n) {
      num = -num;
      den = -den;
    }
    if (num === 0n) {
      this.n = 0n;
      this.d = 1n;
    } else {
      const g = gcdBigInt(num, den);
      this.n = num / g;
      this.d = den / g;
    }
  }

  static from(val: Frac | number | string): Frac {
    if (val instanceof Frac) return val;
    if (typeof val === 'number') {
      if (!Number.isFinite(val)) throw new Error('Numbers must be finite.');
      return Frac.parse(String(val));
    }
    return Frac.parse(val);
  }

  /** Strict parser: "3", "-2/5", "0.75", "1e-3", "1.5/4". Empty string = 0. Anything else throws. */
  static parse(raw: string): Frac {
    const s = (raw ?? '').replace(/\s+/g, '').replace(/[−–]/g, '-');
    if (s === '') return new Frac(0n);
    if (s.includes('/')) {
      const parts = s.split('/');
      if (parts.length !== 2) throw new Error(`Invalid fraction: "${raw}"`);
      const num = Frac.parseSigned(parts[0], raw);
      const den = Frac.parseSigned(parts[1], raw);
      if (den.isZero()) throw new Error(`Denominator cannot be zero in "${raw}".`);
      return num.div(den);
    }
    return Frac.parseSigned(s, raw);
  }

  private static parseSigned(s: string, raw: string): Frac {
    let neg = false;
    let t = s;
    if (t[0] === '-') {
      neg = true;
      t = t.slice(1);
    } else if (t[0] === '+') {
      t = t.slice(1);
    }
    const v = Frac.parseUnsigned(t, raw);
    return neg ? v.neg() : v;
  }

  private static parseDecimal(t: string): Frac {
    const [i = '', d = ''] = t.split('.');
    const digits = (i === '' ? '0' : i) + d;
    return new Frac(BigInt(digits), 10n ** BigInt(d.length));
  }

  private static parseUnsigned(t: string, raw: string): Frac {
    const sci = /^(\d+\.?\d*|\.\d+)[eE]([+-]?\d+)$/.exec(t);
    if (sci) {
      const base = Frac.parseDecimal(sci[1]);
      const e = parseInt(sci[2], 10);
      if (Math.abs(e) > 300) throw new Error(`Exponent too large in "${raw}".`);
      const p = new Frac(10n ** BigInt(Math.abs(e)));
      return e >= 0 ? base.mul(p) : base.div(p);
    }
    if (/^(\d+\.?\d*|\.\d+)$/.test(t)) return Frac.parseDecimal(t);
    throw new Error(`Invalid number: "${raw}"`);
  }

  add(o: Frac): Frac { return new Frac(this.n * o.d + o.n * this.d, this.d * o.d); }
  sub(o: Frac): Frac { return new Frac(this.n * o.d - o.n * this.d, this.d * o.d); }
  mul(o: Frac): Frac { return new Frac(this.n * o.n, this.d * o.d); }
  div(o: Frac): Frac {
    if (o.n === 0n) throw new Error('Division by zero.');
    return new Frac(this.n * o.d, this.d * o.n);
  }
  neg(): Frac { return new Frac(-this.n, this.d); }
  abs(): Frac { return new Frac(this.n < 0n ? -this.n : this.n, this.d); }

  isZero(): boolean { return this.n === 0n; }
  isOne(): boolean { return this.n === 1n && this.d === 1n; }
  isNegOne(): boolean { return this.n === -1n && this.d === 1n; }
  isNegative(): boolean { return this.n < 0n; }
  isInteger(): boolean { return this.d === 1n; }
  equals(o: Frac): boolean { return this.n === o.n && this.d === o.d; }
  cmp(o: Frac): number {
    const l = this.n * o.d;
    const r = o.n * this.d;
    return l < r ? -1 : l > r ? 1 : 0;
  }
  gt(o: Frac): boolean { return this.cmp(o) > 0; }
  lt(o: Frac): boolean { return this.cmp(o) < 0; }

  toNumber(): number {
    const a = Number(this.n);
    const b = Number(this.d);
    if (Number.isFinite(a) && Number.isFinite(b)) return a / b;
    return Number((this.n * 10n ** 20n) / this.d) / 1e20;
  }

  toString(asDecimal = false, decimals = 3): string {
    if (this.n === 0n) return '0';
    if (asDecimal) {
      const val = this.toNumber();
      if (Number.isInteger(val)) return val.toString();
      const r = Number(val.toFixed(decimals));
      // Fix: Display extremely small numbers precisely rather than rounding to '0'
      return r === 0 ? val.toPrecision(3) : r.toString();
    }
    return this.d === 1n ? `${this.n}` : `${this.n}/${this.d}`;
  }

  /** Wrapped in parentheses when needed inside products, e.g. (−2) or (1/3). */
  toFactorString(): string {
    const str = this.toString(false);
    return this.d !== 1n || this.n < 0n ? `(${str})` : str;
  }

  toLatex(): string {
    if (this.n === 0n) return '0';
    if (this.d === 1n) return `${this.n}`;
    const sign = this.n < 0n ? '-' : '';
    const absN = this.n < 0n ? -this.n : this.n;
    return `${sign}\\frac{${absN}}{${this.d}}`;
  }
}

export const F0 = new Frac(0n);
export const F1 = new Frac(1n);
