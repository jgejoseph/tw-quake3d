/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
const yi = { ROTATE: 0, DOLLY: 1, PAN: 2 }, xi = { ROTATE: 0, PAN: 1, DOLLY_PAN: 2, DOLLY_ROTATE: 3 }, zl = 0, Oa = 1, Hl = 2, tl = 1, Vl = 2, hn = 3, Dn = 0, Ie = 1, Oe = 2, Cn = 0, Ti = 1, Ba = 2, za = 3, Ha = 4, Gl = 5, kn = 100, kl = 101, Wl = 102, Xl = 103, Yl = 104, ql = 200, jl = 201, Kl = 202, Zl = 203, Is = 204, Us = 205, $l = 206, Jl = 207, Ql = 208, tc = 209, ec = 210, nc = 211, ic = 212, rc = 213, sc = 214, Ns = 0, Fs = 1, Os = 2, wi = 3, Bs = 4, zs = 5, Hs = 6, Vs = 7, el = 0, ac = 1, oc = 2, Pn = 0, lc = 1, cc = 2, hc = 3, uc = 4, dc = 5, fc = 6, pc = 7, nl = 300, Ri = 301, Ci = 302, Gs = 303, ks = 304, Wr = 306, Ws = 1e3, Xn = 1001, Xs = 1002, Qe = 1003, mc = 1004, nr = 1005, $e = 1006, Zr = 1007, Yn = 1008, mn = 1009, il = 1010, rl = 1011, $i = 1012, ya = 1013, qn = 1014, dn = 1015, Ji = 1016, Ta = 1017, ba = 1018, Pi = 1020, sl = 35902, al = 1021, ol = 1022, Je = 1023, ll = 1024, cl = 1025, bi = 1026, Li = 1027, hl = 1028, Aa = 1029, ul = 1030, wa = 1031, Ra = 1033, Ir = 33776, Ur = 33777, Nr = 33778, Fr = 33779, Ys = 35840, qs = 35841, js = 35842, Ks = 35843, Zs = 36196, $s = 37492, Js = 37496, Qs = 37808, ta = 37809, ea = 37810, na = 37811, ia = 37812, ra = 37813, sa = 37814, aa = 37815, oa = 37816, la = 37817, ca = 37818, ha = 37819, ua = 37820, da = 37821, Or = 36492, fa = 36494, pa = 36495, dl = 36283, ma = 36284, _a = 36285, ga = 36286, _c = 3200, gc = 3201, fl = 0, vc = 1, Rn = "", Le = "srgb", Ii = "srgb-linear", Xr = "linear", ee = "srgb", ei = 7680, Va = 519, xc = 512, Mc = 513, Sc = 514, pl = 515, Ec = 516, yc = 517, Tc = 518, bc = 519, va = 35044, Ga = "300 es", fn = 2e3, zr = 2001;
class Zn {
  addEventListener(t, e) {
    this._listeners === void 0 && (this._listeners = {});
    const n = this._listeners;
    n[t] === void 0 && (n[t] = []), n[t].indexOf(e) === -1 && n[t].push(e);
  }
  hasEventListener(t, e) {
    if (this._listeners === void 0) return !1;
    const n = this._listeners;
    return n[t] !== void 0 && n[t].indexOf(e) !== -1;
  }
  removeEventListener(t, e) {
    if (this._listeners === void 0) return;
    const r = this._listeners[t];
    if (r !== void 0) {
      const s = r.indexOf(e);
      s !== -1 && r.splice(s, 1);
    }
  }
  dispatchEvent(t) {
    if (this._listeners === void 0) return;
    const n = this._listeners[t.type];
    if (n !== void 0) {
      t.target = this;
      const r = n.slice(0);
      for (let s = 0, o = r.length; s < o; s++)
        r[s].call(this, t);
      t.target = null;
    }
  }
}
const Se = ["00", "01", "02", "03", "04", "05", "06", "07", "08", "09", "0a", "0b", "0c", "0d", "0e", "0f", "10", "11", "12", "13", "14", "15", "16", "17", "18", "19", "1a", "1b", "1c", "1d", "1e", "1f", "20", "21", "22", "23", "24", "25", "26", "27", "28", "29", "2a", "2b", "2c", "2d", "2e", "2f", "30", "31", "32", "33", "34", "35", "36", "37", "38", "39", "3a", "3b", "3c", "3d", "3e", "3f", "40", "41", "42", "43", "44", "45", "46", "47", "48", "49", "4a", "4b", "4c", "4d", "4e", "4f", "50", "51", "52", "53", "54", "55", "56", "57", "58", "59", "5a", "5b", "5c", "5d", "5e", "5f", "60", "61", "62", "63", "64", "65", "66", "67", "68", "69", "6a", "6b", "6c", "6d", "6e", "6f", "70", "71", "72", "73", "74", "75", "76", "77", "78", "79", "7a", "7b", "7c", "7d", "7e", "7f", "80", "81", "82", "83", "84", "85", "86", "87", "88", "89", "8a", "8b", "8c", "8d", "8e", "8f", "90", "91", "92", "93", "94", "95", "96", "97", "98", "99", "9a", "9b", "9c", "9d", "9e", "9f", "a0", "a1", "a2", "a3", "a4", "a5", "a6", "a7", "a8", "a9", "aa", "ab", "ac", "ad", "ae", "af", "b0", "b1", "b2", "b3", "b4", "b5", "b6", "b7", "b8", "b9", "ba", "bb", "bc", "bd", "be", "bf", "c0", "c1", "c2", "c3", "c4", "c5", "c6", "c7", "c8", "c9", "ca", "cb", "cc", "cd", "ce", "cf", "d0", "d1", "d2", "d3", "d4", "d5", "d6", "d7", "d8", "d9", "da", "db", "dc", "dd", "de", "df", "e0", "e1", "e2", "e3", "e4", "e5", "e6", "e7", "e8", "e9", "ea", "eb", "ec", "ed", "ee", "ef", "f0", "f1", "f2", "f3", "f4", "f5", "f6", "f7", "f8", "f9", "fa", "fb", "fc", "fd", "fe", "ff"], Ki = Math.PI / 180, xa = 180 / Math.PI;
function Ln() {
  const i = Math.random() * 4294967295 | 0, t = Math.random() * 4294967295 | 0, e = Math.random() * 4294967295 | 0, n = Math.random() * 4294967295 | 0;
  return (Se[i & 255] + Se[i >> 8 & 255] + Se[i >> 16 & 255] + Se[i >> 24 & 255] + "-" + Se[t & 255] + Se[t >> 8 & 255] + "-" + Se[t >> 16 & 15 | 64] + Se[t >> 24 & 255] + "-" + Se[e & 63 | 128] + Se[e >> 8 & 255] + "-" + Se[e >> 16 & 255] + Se[e >> 24 & 255] + Se[n & 255] + Se[n >> 8 & 255] + Se[n >> 16 & 255] + Se[n >> 24 & 255]).toLowerCase();
}
function be(i, t, e) {
  return Math.max(t, Math.min(e, i));
}
function Ac(i, t) {
  return (i % t + t) % t;
}
function $r(i, t, e) {
  return (1 - e) * i + e * t;
}
function en(i, t) {
  switch (t.constructor) {
    case Float32Array:
      return i;
    case Uint32Array:
      return i / 4294967295;
    case Uint16Array:
      return i / 65535;
    case Uint8Array:
      return i / 255;
    case Int32Array:
      return Math.max(i / 2147483647, -1);
    case Int16Array:
      return Math.max(i / 32767, -1);
    case Int8Array:
      return Math.max(i / 127, -1);
    default:
      throw new Error("Invalid component type.");
  }
}
function ne(i, t) {
  switch (t.constructor) {
    case Float32Array:
      return i;
    case Uint32Array:
      return Math.round(i * 4294967295);
    case Uint16Array:
      return Math.round(i * 65535);
    case Uint8Array:
      return Math.round(i * 255);
    case Int32Array:
      return Math.round(i * 2147483647);
    case Int16Array:
      return Math.round(i * 32767);
    case Int8Array:
      return Math.round(i * 127);
    default:
      throw new Error("Invalid component type.");
  }
}
const wc = {
  DEG2RAD: Ki
};
class Rt {
  constructor(t = 0, e = 0) {
    Rt.prototype.isVector2 = !0, this.x = t, this.y = e;
  }
  get width() {
    return this.x;
  }
  set width(t) {
    this.x = t;
  }
  get height() {
    return this.y;
  }
  set height(t) {
    this.y = t;
  }
  set(t, e) {
    return this.x = t, this.y = e, this;
  }
  setScalar(t) {
    return this.x = t, this.y = t, this;
  }
  setX(t) {
    return this.x = t, this;
  }
  setY(t) {
    return this.y = t, this;
  }
  setComponent(t, e) {
    switch (t) {
      case 0:
        this.x = e;
        break;
      case 1:
        this.y = e;
        break;
      default:
        throw new Error("index is out of range: " + t);
    }
    return this;
  }
  getComponent(t) {
    switch (t) {
      case 0:
        return this.x;
      case 1:
        return this.y;
      default:
        throw new Error("index is out of range: " + t);
    }
  }
  clone() {
    return new this.constructor(this.x, this.y);
  }
  copy(t) {
    return this.x = t.x, this.y = t.y, this;
  }
  add(t) {
    return this.x += t.x, this.y += t.y, this;
  }
  addScalar(t) {
    return this.x += t, this.y += t, this;
  }
  addVectors(t, e) {
    return this.x = t.x + e.x, this.y = t.y + e.y, this;
  }
  addScaledVector(t, e) {
    return this.x += t.x * e, this.y += t.y * e, this;
  }
  sub(t) {
    return this.x -= t.x, this.y -= t.y, this;
  }
  subScalar(t) {
    return this.x -= t, this.y -= t, this;
  }
  subVectors(t, e) {
    return this.x = t.x - e.x, this.y = t.y - e.y, this;
  }
  multiply(t) {
    return this.x *= t.x, this.y *= t.y, this;
  }
  multiplyScalar(t) {
    return this.x *= t, this.y *= t, this;
  }
  divide(t) {
    return this.x /= t.x, this.y /= t.y, this;
  }
  divideScalar(t) {
    return this.multiplyScalar(1 / t);
  }
  applyMatrix3(t) {
    const e = this.x, n = this.y, r = t.elements;
    return this.x = r[0] * e + r[3] * n + r[6], this.y = r[1] * e + r[4] * n + r[7], this;
  }
  min(t) {
    return this.x = Math.min(this.x, t.x), this.y = Math.min(this.y, t.y), this;
  }
  max(t) {
    return this.x = Math.max(this.x, t.x), this.y = Math.max(this.y, t.y), this;
  }
  clamp(t, e) {
    return this.x = Math.max(t.x, Math.min(e.x, this.x)), this.y = Math.max(t.y, Math.min(e.y, this.y)), this;
  }
  clampScalar(t, e) {
    return this.x = Math.max(t, Math.min(e, this.x)), this.y = Math.max(t, Math.min(e, this.y)), this;
  }
  clampLength(t, e) {
    const n = this.length();
    return this.divideScalar(n || 1).multiplyScalar(Math.max(t, Math.min(e, n)));
  }
  floor() {
    return this.x = Math.floor(this.x), this.y = Math.floor(this.y), this;
  }
  ceil() {
    return this.x = Math.ceil(this.x), this.y = Math.ceil(this.y), this;
  }
  round() {
    return this.x = Math.round(this.x), this.y = Math.round(this.y), this;
  }
  roundToZero() {
    return this.x = Math.trunc(this.x), this.y = Math.trunc(this.y), this;
  }
  negate() {
    return this.x = -this.x, this.y = -this.y, this;
  }
  dot(t) {
    return this.x * t.x + this.y * t.y;
  }
  cross(t) {
    return this.x * t.y - this.y * t.x;
  }
  lengthSq() {
    return this.x * this.x + this.y * this.y;
  }
  length() {
    return Math.sqrt(this.x * this.x + this.y * this.y);
  }
  manhattanLength() {
    return Math.abs(this.x) + Math.abs(this.y);
  }
  normalize() {
    return this.divideScalar(this.length() || 1);
  }
  angle() {
    return Math.atan2(-this.y, -this.x) + Math.PI;
  }
  angleTo(t) {
    const e = Math.sqrt(this.lengthSq() * t.lengthSq());
    if (e === 0) return Math.PI / 2;
    const n = this.dot(t) / e;
    return Math.acos(be(n, -1, 1));
  }
  distanceTo(t) {
    return Math.sqrt(this.distanceToSquared(t));
  }
  distanceToSquared(t) {
    const e = this.x - t.x, n = this.y - t.y;
    return e * e + n * n;
  }
  manhattanDistanceTo(t) {
    return Math.abs(this.x - t.x) + Math.abs(this.y - t.y);
  }
  setLength(t) {
    return this.normalize().multiplyScalar(t);
  }
  lerp(t, e) {
    return this.x += (t.x - this.x) * e, this.y += (t.y - this.y) * e, this;
  }
  lerpVectors(t, e, n) {
    return this.x = t.x + (e.x - t.x) * n, this.y = t.y + (e.y - t.y) * n, this;
  }
  equals(t) {
    return t.x === this.x && t.y === this.y;
  }
  fromArray(t, e = 0) {
    return this.x = t[e], this.y = t[e + 1], this;
  }
  toArray(t = [], e = 0) {
    return t[e] = this.x, t[e + 1] = this.y, t;
  }
  fromBufferAttribute(t, e) {
    return this.x = t.getX(e), this.y = t.getY(e), this;
  }
  rotateAround(t, e) {
    const n = Math.cos(e), r = Math.sin(e), s = this.x - t.x, o = this.y - t.y;
    return this.x = s * n - o * r + t.x, this.y = s * r + o * n + t.y, this;
  }
  random() {
    return this.x = Math.random(), this.y = Math.random(), this;
  }
  *[Symbol.iterator]() {
    yield this.x, yield this.y;
  }
}
class zt {
  constructor(t, e, n, r, s, o, a, l, h) {
    zt.prototype.isMatrix3 = !0, this.elements = [
      1,
      0,
      0,
      0,
      1,
      0,
      0,
      0,
      1
    ], t !== void 0 && this.set(t, e, n, r, s, o, a, l, h);
  }
  set(t, e, n, r, s, o, a, l, h) {
    const u = this.elements;
    return u[0] = t, u[1] = r, u[2] = a, u[3] = e, u[4] = s, u[5] = l, u[6] = n, u[7] = o, u[8] = h, this;
  }
  identity() {
    return this.set(
      1,
      0,
      0,
      0,
      1,
      0,
      0,
      0,
      1
    ), this;
  }
  copy(t) {
    const e = this.elements, n = t.elements;
    return e[0] = n[0], e[1] = n[1], e[2] = n[2], e[3] = n[3], e[4] = n[4], e[5] = n[5], e[6] = n[6], e[7] = n[7], e[8] = n[8], this;
  }
  extractBasis(t, e, n) {
    return t.setFromMatrix3Column(this, 0), e.setFromMatrix3Column(this, 1), n.setFromMatrix3Column(this, 2), this;
  }
  setFromMatrix4(t) {
    const e = t.elements;
    return this.set(
      e[0],
      e[4],
      e[8],
      e[1],
      e[5],
      e[9],
      e[2],
      e[6],
      e[10]
    ), this;
  }
  multiply(t) {
    return this.multiplyMatrices(this, t);
  }
  premultiply(t) {
    return this.multiplyMatrices(t, this);
  }
  multiplyMatrices(t, e) {
    const n = t.elements, r = e.elements, s = this.elements, o = n[0], a = n[3], l = n[6], h = n[1], u = n[4], f = n[7], d = n[2], m = n[5], _ = n[8], v = r[0], p = r[3], c = r[6], A = r[1], b = r[4], E = r[7], B = r[2], L = r[5], w = r[8];
    return s[0] = o * v + a * A + l * B, s[3] = o * p + a * b + l * L, s[6] = o * c + a * E + l * w, s[1] = h * v + u * A + f * B, s[4] = h * p + u * b + f * L, s[7] = h * c + u * E + f * w, s[2] = d * v + m * A + _ * B, s[5] = d * p + m * b + _ * L, s[8] = d * c + m * E + _ * w, this;
  }
  multiplyScalar(t) {
    const e = this.elements;
    return e[0] *= t, e[3] *= t, e[6] *= t, e[1] *= t, e[4] *= t, e[7] *= t, e[2] *= t, e[5] *= t, e[8] *= t, this;
  }
  determinant() {
    const t = this.elements, e = t[0], n = t[1], r = t[2], s = t[3], o = t[4], a = t[5], l = t[6], h = t[7], u = t[8];
    return e * o * u - e * a * h - n * s * u + n * a * l + r * s * h - r * o * l;
  }
  invert() {
    const t = this.elements, e = t[0], n = t[1], r = t[2], s = t[3], o = t[4], a = t[5], l = t[6], h = t[7], u = t[8], f = u * o - a * h, d = a * l - u * s, m = h * s - o * l, _ = e * f + n * d + r * m;
    if (_ === 0) return this.set(0, 0, 0, 0, 0, 0, 0, 0, 0);
    const v = 1 / _;
    return t[0] = f * v, t[1] = (r * h - u * n) * v, t[2] = (a * n - r * o) * v, t[3] = d * v, t[4] = (u * e - r * l) * v, t[5] = (r * s - a * e) * v, t[6] = m * v, t[7] = (n * l - h * e) * v, t[8] = (o * e - n * s) * v, this;
  }
  transpose() {
    let t;
    const e = this.elements;
    return t = e[1], e[1] = e[3], e[3] = t, t = e[2], e[2] = e[6], e[6] = t, t = e[5], e[5] = e[7], e[7] = t, this;
  }
  getNormalMatrix(t) {
    return this.setFromMatrix4(t).invert().transpose();
  }
  transposeIntoArray(t) {
    const e = this.elements;
    return t[0] = e[0], t[1] = e[3], t[2] = e[6], t[3] = e[1], t[4] = e[4], t[5] = e[7], t[6] = e[2], t[7] = e[5], t[8] = e[8], this;
  }
  setUvTransform(t, e, n, r, s, o, a) {
    const l = Math.cos(s), h = Math.sin(s);
    return this.set(
      n * l,
      n * h,
      -n * (l * o + h * a) + o + t,
      -r * h,
      r * l,
      -r * (-h * o + l * a) + a + e,
      0,
      0,
      1
    ), this;
  }
  //
  scale(t, e) {
    return this.premultiply(Jr.makeScale(t, e)), this;
  }
  rotate(t) {
    return this.premultiply(Jr.makeRotation(-t)), this;
  }
  translate(t, e) {
    return this.premultiply(Jr.makeTranslation(t, e)), this;
  }
  // for 2D Transforms
  makeTranslation(t, e) {
    return t.isVector2 ? this.set(
      1,
      0,
      t.x,
      0,
      1,
      t.y,
      0,
      0,
      1
    ) : this.set(
      1,
      0,
      t,
      0,
      1,
      e,
      0,
      0,
      1
    ), this;
  }
  makeRotation(t) {
    const e = Math.cos(t), n = Math.sin(t);
    return this.set(
      e,
      -n,
      0,
      n,
      e,
      0,
      0,
      0,
      1
    ), this;
  }
  makeScale(t, e) {
    return this.set(
      t,
      0,
      0,
      0,
      e,
      0,
      0,
      0,
      1
    ), this;
  }
  //
  equals(t) {
    const e = this.elements, n = t.elements;
    for (let r = 0; r < 9; r++)
      if (e[r] !== n[r]) return !1;
    return !0;
  }
  fromArray(t, e = 0) {
    for (let n = 0; n < 9; n++)
      this.elements[n] = t[n + e];
    return this;
  }
  toArray(t = [], e = 0) {
    const n = this.elements;
    return t[e] = n[0], t[e + 1] = n[1], t[e + 2] = n[2], t[e + 3] = n[3], t[e + 4] = n[4], t[e + 5] = n[5], t[e + 6] = n[6], t[e + 7] = n[7], t[e + 8] = n[8], t;
  }
  clone() {
    return new this.constructor().fromArray(this.elements);
  }
}
const Jr = /* @__PURE__ */ new zt();
function ml(i) {
  for (let t = i.length - 1; t >= 0; --t)
    if (i[t] >= 65535) return !0;
  return !1;
}
function Hr(i) {
  return document.createElementNS("http://www.w3.org/1999/xhtml", i);
}
function Rc() {
  const i = Hr("canvas");
  return i.style.display = "block", i;
}
const ka = {};
function Yi(i) {
  i in ka || (ka[i] = !0, console.warn(i));
}
function Cc(i, t, e) {
  return new Promise(function(n, r) {
    function s() {
      switch (i.clientWaitSync(t, i.SYNC_FLUSH_COMMANDS_BIT, 0)) {
        case i.WAIT_FAILED:
          r();
          break;
        case i.TIMEOUT_EXPIRED:
          setTimeout(s, e);
          break;
        default:
          n();
      }
    }
    setTimeout(s, e);
  });
}
function Pc(i) {
  const t = i.elements;
  t[2] = 0.5 * t[2] + 0.5 * t[3], t[6] = 0.5 * t[6] + 0.5 * t[7], t[10] = 0.5 * t[10] + 0.5 * t[11], t[14] = 0.5 * t[14] + 0.5 * t[15];
}
function Lc(i) {
  const t = i.elements;
  t[11] === -1 ? (t[10] = -t[10] - 1, t[14] = -t[14]) : (t[10] = -t[10], t[14] = -t[14] + 1);
}
const Zt = {
  enabled: !0,
  workingColorSpace: Ii,
  /**
   * Implementations of supported color spaces.
   *
   * Required:
   *	- primaries: chromaticity coordinates [ rx ry gx gy bx by ]
   *	- whitePoint: reference white [ x y ]
   *	- transfer: transfer function (pre-defined)
   *	- toXYZ: Matrix3 RGB to XYZ transform
   *	- fromXYZ: Matrix3 XYZ to RGB transform
   *	- luminanceCoefficients: RGB luminance coefficients
   *
   * Optional:
   *  - outputColorSpaceConfig: { drawingBufferColorSpace: ColorSpace }
   *  - workingColorSpaceConfig: { unpackColorSpace: ColorSpace }
   *
   * Reference:
   * - https://www.russellcottrell.com/photo/matrixCalculator.htm
   */
  spaces: {},
  convert: function(i, t, e) {
    return this.enabled === !1 || t === e || !t || !e || (this.spaces[t].transfer === ee && (i.r = pn(i.r), i.g = pn(i.g), i.b = pn(i.b)), this.spaces[t].primaries !== this.spaces[e].primaries && (i.applyMatrix3(this.spaces[t].toXYZ), i.applyMatrix3(this.spaces[e].fromXYZ)), this.spaces[e].transfer === ee && (i.r = Ai(i.r), i.g = Ai(i.g), i.b = Ai(i.b))), i;
  },
  fromWorkingColorSpace: function(i, t) {
    return this.convert(i, this.workingColorSpace, t);
  },
  toWorkingColorSpace: function(i, t) {
    return this.convert(i, t, this.workingColorSpace);
  },
  getPrimaries: function(i) {
    return this.spaces[i].primaries;
  },
  getTransfer: function(i) {
    return i === Rn ? Xr : this.spaces[i].transfer;
  },
  getLuminanceCoefficients: function(i, t = this.workingColorSpace) {
    return i.fromArray(this.spaces[t].luminanceCoefficients);
  },
  define: function(i) {
    Object.assign(this.spaces, i);
  },
  // Internal APIs
  _getMatrix: function(i, t, e) {
    return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ);
  },
  _getDrawingBufferColorSpace: function(i) {
    return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace;
  },
  _getUnpackColorSpace: function(i = this.workingColorSpace) {
    return this.spaces[i].workingColorSpaceConfig.unpackColorSpace;
  }
};
function pn(i) {
  return i < 0.04045 ? i * 0.0773993808 : Math.pow(i * 0.9478672986 + 0.0521327014, 2.4);
}
function Ai(i) {
  return i < 31308e-7 ? i * 12.92 : 1.055 * Math.pow(i, 0.41666) - 0.055;
}
const Wa = [0.64, 0.33, 0.3, 0.6, 0.15, 0.06], Xa = [0.2126, 0.7152, 0.0722], Ya = [0.3127, 0.329], qa = /* @__PURE__ */ new zt().set(
  0.4123908,
  0.3575843,
  0.1804808,
  0.212639,
  0.7151687,
  0.0721923,
  0.0193308,
  0.1191948,
  0.9505322
), ja = /* @__PURE__ */ new zt().set(
  3.2409699,
  -1.5373832,
  -0.4986108,
  -0.9692436,
  1.8759675,
  0.0415551,
  0.0556301,
  -0.203977,
  1.0569715
);
Zt.define({
  [Ii]: {
    primaries: Wa,
    whitePoint: Ya,
    transfer: Xr,
    toXYZ: qa,
    fromXYZ: ja,
    luminanceCoefficients: Xa,
    workingColorSpaceConfig: { unpackColorSpace: Le },
    outputColorSpaceConfig: { drawingBufferColorSpace: Le }
  },
  [Le]: {
    primaries: Wa,
    whitePoint: Ya,
    transfer: ee,
    toXYZ: qa,
    fromXYZ: ja,
    luminanceCoefficients: Xa,
    outputColorSpaceConfig: { drawingBufferColorSpace: Le }
  }
});
let ni;
class Dc {
  static getDataURL(t) {
    if (/^data:/i.test(t.src) || typeof HTMLCanvasElement > "u")
      return t.src;
    let e;
    if (t instanceof HTMLCanvasElement)
      e = t;
    else {
      ni === void 0 && (ni = Hr("canvas")), ni.width = t.width, ni.height = t.height;
      const n = ni.getContext("2d");
      t instanceof ImageData ? n.putImageData(t, 0, 0) : n.drawImage(t, 0, 0, t.width, t.height), e = ni;
    }
    return e.width > 2048 || e.height > 2048 ? (console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons", t), e.toDataURL("image/jpeg", 0.6)) : e.toDataURL("image/png");
  }
  static sRGBToLinear(t) {
    if (typeof HTMLImageElement < "u" && t instanceof HTMLImageElement || typeof HTMLCanvasElement < "u" && t instanceof HTMLCanvasElement || typeof ImageBitmap < "u" && t instanceof ImageBitmap) {
      const e = Hr("canvas");
      e.width = t.width, e.height = t.height;
      const n = e.getContext("2d");
      n.drawImage(t, 0, 0, t.width, t.height);
      const r = n.getImageData(0, 0, t.width, t.height), s = r.data;
      for (let o = 0; o < s.length; o++)
        s[o] = pn(s[o] / 255) * 255;
      return n.putImageData(r, 0, 0), e;
    } else if (t.data) {
      const e = t.data.slice(0);
      for (let n = 0; n < e.length; n++)
        e instanceof Uint8Array || e instanceof Uint8ClampedArray ? e[n] = Math.floor(pn(e[n] / 255) * 255) : e[n] = pn(e[n]);
      return {
        data: e,
        width: t.width,
        height: t.height
      };
    } else
      return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."), t;
  }
}
let Ic = 0;
class _l {
  constructor(t = null) {
    this.isSource = !0, Object.defineProperty(this, "id", { value: Ic++ }), this.uuid = Ln(), this.data = t, this.dataReady = !0, this.version = 0;
  }
  set needsUpdate(t) {
    t === !0 && this.version++;
  }
  toJSON(t) {
    const e = t === void 0 || typeof t == "string";
    if (!e && t.images[this.uuid] !== void 0)
      return t.images[this.uuid];
    const n = {
      uuid: this.uuid,
      url: ""
    }, r = this.data;
    if (r !== null) {
      let s;
      if (Array.isArray(r)) {
        s = [];
        for (let o = 0, a = r.length; o < a; o++)
          r[o].isDataTexture ? s.push(Qr(r[o].image)) : s.push(Qr(r[o]));
      } else
        s = Qr(r);
      n.url = s;
    }
    return e || (t.images[this.uuid] = n), n;
  }
}
function Qr(i) {
  return typeof HTMLImageElement < "u" && i instanceof HTMLImageElement || typeof HTMLCanvasElement < "u" && i instanceof HTMLCanvasElement || typeof ImageBitmap < "u" && i instanceof ImageBitmap ? Dc.getDataURL(i) : i.data ? {
    data: Array.from(i.data),
    width: i.width,
    height: i.height,
    type: i.data.constructor.name
  } : (console.warn("THREE.Texture: Unable to serialize Texture."), {});
}
let Uc = 0;
class we extends Zn {
  constructor(t = we.DEFAULT_IMAGE, e = we.DEFAULT_MAPPING, n = Xn, r = Xn, s = $e, o = Yn, a = Je, l = mn, h = we.DEFAULT_ANISOTROPY, u = Rn) {
    super(), this.isTexture = !0, Object.defineProperty(this, "id", { value: Uc++ }), this.uuid = Ln(), this.name = "", this.source = new _l(t), this.mipmaps = [], this.mapping = e, this.channel = 0, this.wrapS = n, this.wrapT = r, this.magFilter = s, this.minFilter = o, this.anisotropy = h, this.format = a, this.internalFormat = null, this.type = l, this.offset = new Rt(0, 0), this.repeat = new Rt(1, 1), this.center = new Rt(0, 0), this.rotation = 0, this.matrixAutoUpdate = !0, this.matrix = new zt(), this.generateMipmaps = !0, this.premultiplyAlpha = !1, this.flipY = !0, this.unpackAlignment = 4, this.colorSpace = u, this.userData = {}, this.version = 0, this.onUpdate = null, this.isRenderTargetTexture = !1, this.pmremVersion = 0;
  }
  get image() {
    return this.source.data;
  }
  set image(t = null) {
    this.source.data = t;
  }
  updateMatrix() {
    this.matrix.setUvTransform(this.offset.x, this.offset.y, this.repeat.x, this.repeat.y, this.rotation, this.center.x, this.center.y);
  }
  clone() {
    return new this.constructor().copy(this);
  }
  copy(t) {
    return this.name = t.name, this.source = t.source, this.mipmaps = t.mipmaps.slice(0), this.mapping = t.mapping, this.channel = t.channel, this.wrapS = t.wrapS, this.wrapT = t.wrapT, this.magFilter = t.magFilter, this.minFilter = t.minFilter, this.anisotropy = t.anisotropy, this.format = t.format, this.internalFormat = t.internalFormat, this.type = t.type, this.offset.copy(t.offset), this.repeat.copy(t.repeat), this.center.copy(t.center), this.rotation = t.rotation, this.matrixAutoUpdate = t.matrixAutoUpdate, this.matrix.copy(t.matrix), this.generateMipmaps = t.generateMipmaps, this.premultiplyAlpha = t.premultiplyAlpha, this.flipY = t.flipY, this.unpackAlignment = t.unpackAlignment, this.colorSpace = t.colorSpace, this.userData = JSON.parse(JSON.stringify(t.userData)), this.needsUpdate = !0, this;
  }
  toJSON(t) {
    const e = t === void 0 || typeof t == "string";
    if (!e && t.textures[this.uuid] !== void 0)
      return t.textures[this.uuid];
    const n = {
      metadata: {
        version: 4.6,
        type: "Texture",
        generator: "Texture.toJSON"
      },
      uuid: this.uuid,
      name: this.name,
      image: this.source.toJSON(t).uuid,
      mapping: this.mapping,
      channel: this.channel,
      repeat: [this.repeat.x, this.repeat.y],
      offset: [this.offset.x, this.offset.y],
      center: [this.center.x, this.center.y],
      rotation: this.rotation,
      wrap: [this.wrapS, this.wrapT],
      format: this.format,
      internalFormat: this.internalFormat,
      type: this.type,
      colorSpace: this.colorSpace,
      minFilter: this.minFilter,
      magFilter: this.magFilter,
      anisotropy: this.anisotropy,
      flipY: this.flipY,
      generateMipmaps: this.generateMipmaps,
      premultiplyAlpha: this.premultiplyAlpha,
      unpackAlignment: this.unpackAlignment
    };
    return Object.keys(this.userData).length > 0 && (n.userData = this.userData), e || (t.textures[this.uuid] = n), n;
  }
  dispose() {
    this.dispatchEvent({ type: "dispose" });
  }
  transformUv(t) {
    if (this.mapping !== nl) return t;
    if (t.applyMatrix3(this.matrix), t.x < 0 || t.x > 1)
      switch (this.wrapS) {
        case Ws:
          t.x = t.x - Math.floor(t.x);
          break;
        case Xn:
          t.x = t.x < 0 ? 0 : 1;
          break;
        case Xs:
          Math.abs(Math.floor(t.x) % 2) === 1 ? t.x = Math.ceil(t.x) - t.x : t.x = t.x - Math.floor(t.x);
          break;
      }
    if (t.y < 0 || t.y > 1)
      switch (this.wrapT) {
        case Ws:
          t.y = t.y - Math.floor(t.y);
          break;
        case Xn:
          t.y = t.y < 0 ? 0 : 1;
          break;
        case Xs:
          Math.abs(Math.floor(t.y) % 2) === 1 ? t.y = Math.ceil(t.y) - t.y : t.y = t.y - Math.floor(t.y);
          break;
      }
    return this.flipY && (t.y = 1 - t.y), t;
  }
  set needsUpdate(t) {
    t === !0 && (this.version++, this.source.needsUpdate = !0);
  }
  set needsPMREMUpdate(t) {
    t === !0 && this.pmremVersion++;
  }
}
we.DEFAULT_IMAGE = null;
we.DEFAULT_MAPPING = nl;
we.DEFAULT_ANISOTROPY = 1;
class ce {
  constructor(t = 0, e = 0, n = 0, r = 1) {
    ce.prototype.isVector4 = !0, this.x = t, this.y = e, this.z = n, this.w = r;
  }
  get width() {
    return this.z;
  }
  set width(t) {
    this.z = t;
  }
  get height() {
    return this.w;
  }
  set height(t) {
    this.w = t;
  }
  set(t, e, n, r) {
    return this.x = t, this.y = e, this.z = n, this.w = r, this;
  }
  setScalar(t) {
    return this.x = t, this.y = t, this.z = t, this.w = t, this;
  }
  setX(t) {
    return this.x = t, this;
  }
  setY(t) {
    return this.y = t, this;
  }
  setZ(t) {
    return this.z = t, this;
  }
  setW(t) {
    return this.w = t, this;
  }
  setComponent(t, e) {
    switch (t) {
      case 0:
        this.x = e;
        break;
      case 1:
        this.y = e;
        break;
      case 2:
        this.z = e;
        break;
      case 3:
        this.w = e;
        break;
      default:
        throw new Error("index is out of range: " + t);
    }
    return this;
  }
  getComponent(t) {
    switch (t) {
      case 0:
        return this.x;
      case 1:
        return this.y;
      case 2:
        return this.z;
      case 3:
        return this.w;
      default:
        throw new Error("index is out of range: " + t);
    }
  }
  clone() {
    return new this.constructor(this.x, this.y, this.z, this.w);
  }
  copy(t) {
    return this.x = t.x, this.y = t.y, this.z = t.z, this.w = t.w !== void 0 ? t.w : 1, this;
  }
  add(t) {
    return this.x += t.x, this.y += t.y, this.z += t.z, this.w += t.w, this;
  }
  addScalar(t) {
    return this.x += t, this.y += t, this.z += t, this.w += t, this;
  }
  addVectors(t, e) {
    return this.x = t.x + e.x, this.y = t.y + e.y, this.z = t.z + e.z, this.w = t.w + e.w, this;
  }
  addScaledVector(t, e) {
    return this.x += t.x * e, this.y += t.y * e, this.z += t.z * e, this.w += t.w * e, this;
  }
  sub(t) {
    return this.x -= t.x, this.y -= t.y, this.z -= t.z, this.w -= t.w, this;
  }
  subScalar(t) {
    return this.x -= t, this.y -= t, this.z -= t, this.w -= t, this;
  }
  subVectors(t, e) {
    return this.x = t.x - e.x, this.y = t.y - e.y, this.z = t.z - e.z, this.w = t.w - e.w, this;
  }
  multiply(t) {
    return this.x *= t.x, this.y *= t.y, this.z *= t.z, this.w *= t.w, this;
  }
  multiplyScalar(t) {
    return this.x *= t, this.y *= t, this.z *= t, this.w *= t, this;
  }
  applyMatrix4(t) {
    const e = this.x, n = this.y, r = this.z, s = this.w, o = t.elements;
    return this.x = o[0] * e + o[4] * n + o[8] * r + o[12] * s, this.y = o[1] * e + o[5] * n + o[9] * r + o[13] * s, this.z = o[2] * e + o[6] * n + o[10] * r + o[14] * s, this.w = o[3] * e + o[7] * n + o[11] * r + o[15] * s, this;
  }
  divide(t) {
    return this.x /= t.x, this.y /= t.y, this.z /= t.z, this.w /= t.w, this;
  }
  divideScalar(t) {
    return this.multiplyScalar(1 / t);
  }
  setAxisAngleFromQuaternion(t) {
    this.w = 2 * Math.acos(t.w);
    const e = Math.sqrt(1 - t.w * t.w);
    return e < 1e-4 ? (this.x = 1, this.y = 0, this.z = 0) : (this.x = t.x / e, this.y = t.y / e, this.z = t.z / e), this;
  }
  setAxisAngleFromRotationMatrix(t) {
    let e, n, r, s;
    const l = t.elements, h = l[0], u = l[4], f = l[8], d = l[1], m = l[5], _ = l[9], v = l[2], p = l[6], c = l[10];
    if (Math.abs(u - d) < 0.01 && Math.abs(f - v) < 0.01 && Math.abs(_ - p) < 0.01) {
      if (Math.abs(u + d) < 0.1 && Math.abs(f + v) < 0.1 && Math.abs(_ + p) < 0.1 && Math.abs(h + m + c - 3) < 0.1)
        return this.set(1, 0, 0, 0), this;
      e = Math.PI;
      const b = (h + 1) / 2, E = (m + 1) / 2, B = (c + 1) / 2, L = (u + d) / 4, w = (f + v) / 4, I = (_ + p) / 4;
      return b > E && b > B ? b < 0.01 ? (n = 0, r = 0.707106781, s = 0.707106781) : (n = Math.sqrt(b), r = L / n, s = w / n) : E > B ? E < 0.01 ? (n = 0.707106781, r = 0, s = 0.707106781) : (r = Math.sqrt(E), n = L / r, s = I / r) : B < 0.01 ? (n = 0.707106781, r = 0.707106781, s = 0) : (s = Math.sqrt(B), n = w / s, r = I / s), this.set(n, r, s, e), this;
    }
    let A = Math.sqrt((p - _) * (p - _) + (f - v) * (f - v) + (d - u) * (d - u));
    return Math.abs(A) < 1e-3 && (A = 1), this.x = (p - _) / A, this.y = (f - v) / A, this.z = (d - u) / A, this.w = Math.acos((h + m + c - 1) / 2), this;
  }
  setFromMatrixPosition(t) {
    const e = t.elements;
    return this.x = e[12], this.y = e[13], this.z = e[14], this.w = e[15], this;
  }
  min(t) {
    return this.x = Math.min(this.x, t.x), this.y = Math.min(this.y, t.y), this.z = Math.min(this.z, t.z), this.w = Math.min(this.w, t.w), this;
  }
  max(t) {
    return this.x = Math.max(this.x, t.x), this.y = Math.max(this.y, t.y), this.z = Math.max(this.z, t.z), this.w = Math.max(this.w, t.w), this;
  }
  clamp(t, e) {
    return this.x = Math.max(t.x, Math.min(e.x, this.x)), this.y = Math.max(t.y, Math.min(e.y, this.y)), this.z = Math.max(t.z, Math.min(e.z, this.z)), this.w = Math.max(t.w, Math.min(e.w, this.w)), this;
  }
  clampScalar(t, e) {
    return this.x = Math.max(t, Math.min(e, this.x)), this.y = Math.max(t, Math.min(e, this.y)), this.z = Math.max(t, Math.min(e, this.z)), this.w = Math.max(t, Math.min(e, this.w)), this;
  }
  clampLength(t, e) {
    const n = this.length();
    return this.divideScalar(n || 1).multiplyScalar(Math.max(t, Math.min(e, n)));
  }
  floor() {
    return this.x = Math.floor(this.x), this.y = Math.floor(this.y), this.z = Math.floor(this.z), this.w = Math.floor(this.w), this;
  }
  ceil() {
    return this.x = Math.ceil(this.x), this.y = Math.ceil(this.y), this.z = Math.ceil(this.z), this.w = Math.ceil(this.w), this;
  }
  round() {
    return this.x = Math.round(this.x), this.y = Math.round(this.y), this.z = Math.round(this.z), this.w = Math.round(this.w), this;
  }
  roundToZero() {
    return this.x = Math.trunc(this.x), this.y = Math.trunc(this.y), this.z = Math.trunc(this.z), this.w = Math.trunc(this.w), this;
  }
  negate() {
    return this.x = -this.x, this.y = -this.y, this.z = -this.z, this.w = -this.w, this;
  }
  dot(t) {
    return this.x * t.x + this.y * t.y + this.z * t.z + this.w * t.w;
  }
  lengthSq() {
    return this.x * this.x + this.y * this.y + this.z * this.z + this.w * this.w;
  }
  length() {
    return Math.sqrt(this.x * this.x + this.y * this.y + this.z * this.z + this.w * this.w);
  }
  manhattanLength() {
    return Math.abs(this.x) + Math.abs(this.y) + Math.abs(this.z) + Math.abs(this.w);
  }
  normalize() {
    return this.divideScalar(this.length() || 1);
  }
  setLength(t) {
    return this.normalize().multiplyScalar(t);
  }
  lerp(t, e) {
    return this.x += (t.x - this.x) * e, this.y += (t.y - this.y) * e, this.z += (t.z - this.z) * e, this.w += (t.w - this.w) * e, this;
  }
  lerpVectors(t, e, n) {
    return this.x = t.x + (e.x - t.x) * n, this.y = t.y + (e.y - t.y) * n, this.z = t.z + (e.z - t.z) * n, this.w = t.w + (e.w - t.w) * n, this;
  }
  equals(t) {
    return t.x === this.x && t.y === this.y && t.z === this.z && t.w === this.w;
  }
  fromArray(t, e = 0) {
    return this.x = t[e], this.y = t[e + 1], this.z = t[e + 2], this.w = t[e + 3], this;
  }
  toArray(t = [], e = 0) {
    return t[e] = this.x, t[e + 1] = this.y, t[e + 2] = this.z, t[e + 3] = this.w, t;
  }
  fromBufferAttribute(t, e) {
    return this.x = t.getX(e), this.y = t.getY(e), this.z = t.getZ(e), this.w = t.getW(e), this;
  }
  random() {
    return this.x = Math.random(), this.y = Math.random(), this.z = Math.random(), this.w = Math.random(), this;
  }
  *[Symbol.iterator]() {
    yield this.x, yield this.y, yield this.z, yield this.w;
  }
}
class Nc extends Zn {
  constructor(t = 1, e = 1, n = {}) {
    super(), this.isRenderTarget = !0, this.width = t, this.height = e, this.depth = 1, this.scissor = new ce(0, 0, t, e), this.scissorTest = !1, this.viewport = new ce(0, 0, t, e);
    const r = { width: t, height: e, depth: 1 };
    n = Object.assign({
      generateMipmaps: !1,
      internalFormat: null,
      minFilter: $e,
      depthBuffer: !0,
      stencilBuffer: !1,
      resolveDepthBuffer: !0,
      resolveStencilBuffer: !0,
      depthTexture: null,
      samples: 0,
      count: 1
    }, n);
    const s = new we(r, n.mapping, n.wrapS, n.wrapT, n.magFilter, n.minFilter, n.format, n.type, n.anisotropy, n.colorSpace);
    s.flipY = !1, s.generateMipmaps = n.generateMipmaps, s.internalFormat = n.internalFormat, this.textures = [];
    const o = n.count;
    for (let a = 0; a < o; a++)
      this.textures[a] = s.clone(), this.textures[a].isRenderTargetTexture = !0;
    this.depthBuffer = n.depthBuffer, this.stencilBuffer = n.stencilBuffer, this.resolveDepthBuffer = n.resolveDepthBuffer, this.resolveStencilBuffer = n.resolveStencilBuffer, this.depthTexture = n.depthTexture, this.samples = n.samples;
  }
  get texture() {
    return this.textures[0];
  }
  set texture(t) {
    this.textures[0] = t;
  }
  setSize(t, e, n = 1) {
    if (this.width !== t || this.height !== e || this.depth !== n) {
      this.width = t, this.height = e, this.depth = n;
      for (let r = 0, s = this.textures.length; r < s; r++)
        this.textures[r].image.width = t, this.textures[r].image.height = e, this.textures[r].image.depth = n;
      this.dispose();
    }
    this.viewport.set(0, 0, t, e), this.scissor.set(0, 0, t, e);
  }
  clone() {
    return new this.constructor().copy(this);
  }
  copy(t) {
    this.width = t.width, this.height = t.height, this.depth = t.depth, this.scissor.copy(t.scissor), this.scissorTest = t.scissorTest, this.viewport.copy(t.viewport), this.textures.length = 0;
    for (let n = 0, r = t.textures.length; n < r; n++)
      this.textures[n] = t.textures[n].clone(), this.textures[n].isRenderTargetTexture = !0;
    const e = Object.assign({}, t.texture.image);
    return this.texture.source = new _l(e), this.depthBuffer = t.depthBuffer, this.stencilBuffer = t.stencilBuffer, this.resolveDepthBuffer = t.resolveDepthBuffer, this.resolveStencilBuffer = t.resolveStencilBuffer, t.depthTexture !== null && (this.depthTexture = t.depthTexture.clone()), this.samples = t.samples, this;
  }
  dispose() {
    this.dispatchEvent({ type: "dispose" });
  }
}
class jn extends Nc {
  constructor(t = 1, e = 1, n = {}) {
    super(t, e, n), this.isWebGLRenderTarget = !0;
  }
}
class gl extends we {
  constructor(t = null, e = 1, n = 1, r = 1) {
    super(null), this.isDataArrayTexture = !0, this.image = { data: t, width: e, height: n, depth: r }, this.magFilter = Qe, this.minFilter = Qe, this.wrapR = Xn, this.generateMipmaps = !1, this.flipY = !1, this.unpackAlignment = 1, this.layerUpdates = /* @__PURE__ */ new Set();
  }
  addLayerUpdate(t) {
    this.layerUpdates.add(t);
  }
  clearLayerUpdates() {
    this.layerUpdates.clear();
  }
}
class Fc extends we {
  constructor(t = null, e = 1, n = 1, r = 1) {
    super(null), this.isData3DTexture = !0, this.image = { data: t, width: e, height: n, depth: r }, this.magFilter = Qe, this.minFilter = Qe, this.wrapR = Xn, this.generateMipmaps = !1, this.flipY = !1, this.unpackAlignment = 1;
  }
}
class Kn {
  constructor(t = 0, e = 0, n = 0, r = 1) {
    this.isQuaternion = !0, this._x = t, this._y = e, this._z = n, this._w = r;
  }
  static slerpFlat(t, e, n, r, s, o, a) {
    let l = n[r + 0], h = n[r + 1], u = n[r + 2], f = n[r + 3];
    const d = s[o + 0], m = s[o + 1], _ = s[o + 2], v = s[o + 3];
    if (a === 0) {
      t[e + 0] = l, t[e + 1] = h, t[e + 2] = u, t[e + 3] = f;
      return;
    }
    if (a === 1) {
      t[e + 0] = d, t[e + 1] = m, t[e + 2] = _, t[e + 3] = v;
      return;
    }
    if (f !== v || l !== d || h !== m || u !== _) {
      let p = 1 - a;
      const c = l * d + h * m + u * _ + f * v, A = c >= 0 ? 1 : -1, b = 1 - c * c;
      if (b > Number.EPSILON) {
        const B = Math.sqrt(b), L = Math.atan2(B, c * A);
        p = Math.sin(p * L) / B, a = Math.sin(a * L) / B;
      }
      const E = a * A;
      if (l = l * p + d * E, h = h * p + m * E, u = u * p + _ * E, f = f * p + v * E, p === 1 - a) {
        const B = 1 / Math.sqrt(l * l + h * h + u * u + f * f);
        l *= B, h *= B, u *= B, f *= B;
      }
    }
    t[e] = l, t[e + 1] = h, t[e + 2] = u, t[e + 3] = f;
  }
  static multiplyQuaternionsFlat(t, e, n, r, s, o) {
    const a = n[r], l = n[r + 1], h = n[r + 2], u = n[r + 3], f = s[o], d = s[o + 1], m = s[o + 2], _ = s[o + 3];
    return t[e] = a * _ + u * f + l * m - h * d, t[e + 1] = l * _ + u * d + h * f - a * m, t[e + 2] = h * _ + u * m + a * d - l * f, t[e + 3] = u * _ - a * f - l * d - h * m, t;
  }
  get x() {
    return this._x;
  }
  set x(t) {
    this._x = t, this._onChangeCallback();
  }
  get y() {
    return this._y;
  }
  set y(t) {
    this._y = t, this._onChangeCallback();
  }
  get z() {
    return this._z;
  }
  set z(t) {
    this._z = t, this._onChangeCallback();
  }
  get w() {
    return this._w;
  }
  set w(t) {
    this._w = t, this._onChangeCallback();
  }
  set(t, e, n, r) {
    return this._x = t, this._y = e, this._z = n, this._w = r, this._onChangeCallback(), this;
  }
  clone() {
    return new this.constructor(this._x, this._y, this._z, this._w);
  }
  copy(t) {
    return this._x = t.x, this._y = t.y, this._z = t.z, this._w = t.w, this._onChangeCallback(), this;
  }
  setFromEuler(t, e = !0) {
    const n = t._x, r = t._y, s = t._z, o = t._order, a = Math.cos, l = Math.sin, h = a(n / 2), u = a(r / 2), f = a(s / 2), d = l(n / 2), m = l(r / 2), _ = l(s / 2);
    switch (o) {
      case "XYZ":
        this._x = d * u * f + h * m * _, this._y = h * m * f - d * u * _, this._z = h * u * _ + d * m * f, this._w = h * u * f - d * m * _;
        break;
      case "YXZ":
        this._x = d * u * f + h * m * _, this._y = h * m * f - d * u * _, this._z = h * u * _ - d * m * f, this._w = h * u * f + d * m * _;
        break;
      case "ZXY":
        this._x = d * u * f - h * m * _, this._y = h * m * f + d * u * _, this._z = h * u * _ + d * m * f, this._w = h * u * f - d * m * _;
        break;
      case "ZYX":
        this._x = d * u * f - h * m * _, this._y = h * m * f + d * u * _, this._z = h * u * _ - d * m * f, this._w = h * u * f + d * m * _;
        break;
      case "YZX":
        this._x = d * u * f + h * m * _, this._y = h * m * f + d * u * _, this._z = h * u * _ - d * m * f, this._w = h * u * f - d * m * _;
        break;
      case "XZY":
        this._x = d * u * f - h * m * _, this._y = h * m * f - d * u * _, this._z = h * u * _ + d * m * f, this._w = h * u * f + d * m * _;
        break;
      default:
        console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: " + o);
    }
    return e === !0 && this._onChangeCallback(), this;
  }
  setFromAxisAngle(t, e) {
    const n = e / 2, r = Math.sin(n);
    return this._x = t.x * r, this._y = t.y * r, this._z = t.z * r, this._w = Math.cos(n), this._onChangeCallback(), this;
  }
  setFromRotationMatrix(t) {
    const e = t.elements, n = e[0], r = e[4], s = e[8], o = e[1], a = e[5], l = e[9], h = e[2], u = e[6], f = e[10], d = n + a + f;
    if (d > 0) {
      const m = 0.5 / Math.sqrt(d + 1);
      this._w = 0.25 / m, this._x = (u - l) * m, this._y = (s - h) * m, this._z = (o - r) * m;
    } else if (n > a && n > f) {
      const m = 2 * Math.sqrt(1 + n - a - f);
      this._w = (u - l) / m, this._x = 0.25 * m, this._y = (r + o) / m, this._z = (s + h) / m;
    } else if (a > f) {
      const m = 2 * Math.sqrt(1 + a - n - f);
      this._w = (s - h) / m, this._x = (r + o) / m, this._y = 0.25 * m, this._z = (l + u) / m;
    } else {
      const m = 2 * Math.sqrt(1 + f - n - a);
      this._w = (o - r) / m, this._x = (s + h) / m, this._y = (l + u) / m, this._z = 0.25 * m;
    }
    return this._onChangeCallback(), this;
  }
  setFromUnitVectors(t, e) {
    let n = t.dot(e) + 1;
    return n < Number.EPSILON ? (n = 0, Math.abs(t.x) > Math.abs(t.z) ? (this._x = -t.y, this._y = t.x, this._z = 0, this._w = n) : (this._x = 0, this._y = -t.z, this._z = t.y, this._w = n)) : (this._x = t.y * e.z - t.z * e.y, this._y = t.z * e.x - t.x * e.z, this._z = t.x * e.y - t.y * e.x, this._w = n), this.normalize();
  }
  angleTo(t) {
    return 2 * Math.acos(Math.abs(be(this.dot(t), -1, 1)));
  }
  rotateTowards(t, e) {
    const n = this.angleTo(t);
    if (n === 0) return this;
    const r = Math.min(1, e / n);
    return this.slerp(t, r), this;
  }
  identity() {
    return this.set(0, 0, 0, 1);
  }
  invert() {
    return this.conjugate();
  }
  conjugate() {
    return this._x *= -1, this._y *= -1, this._z *= -1, this._onChangeCallback(), this;
  }
  dot(t) {
    return this._x * t._x + this._y * t._y + this._z * t._z + this._w * t._w;
  }
  lengthSq() {
    return this._x * this._x + this._y * this._y + this._z * this._z + this._w * this._w;
  }
  length() {
    return Math.sqrt(this._x * this._x + this._y * this._y + this._z * this._z + this._w * this._w);
  }
  normalize() {
    let t = this.length();
    return t === 0 ? (this._x = 0, this._y = 0, this._z = 0, this._w = 1) : (t = 1 / t, this._x = this._x * t, this._y = this._y * t, this._z = this._z * t, this._w = this._w * t), this._onChangeCallback(), this;
  }
  multiply(t) {
    return this.multiplyQuaternions(this, t);
  }
  premultiply(t) {
    return this.multiplyQuaternions(t, this);
  }
  multiplyQuaternions(t, e) {
    const n = t._x, r = t._y, s = t._z, o = t._w, a = e._x, l = e._y, h = e._z, u = e._w;
    return this._x = n * u + o * a + r * h - s * l, this._y = r * u + o * l + s * a - n * h, this._z = s * u + o * h + n * l - r * a, this._w = o * u - n * a - r * l - s * h, this._onChangeCallback(), this;
  }
  slerp(t, e) {
    if (e === 0) return this;
    if (e === 1) return this.copy(t);
    const n = this._x, r = this._y, s = this._z, o = this._w;
    let a = o * t._w + n * t._x + r * t._y + s * t._z;
    if (a < 0 ? (this._w = -t._w, this._x = -t._x, this._y = -t._y, this._z = -t._z, a = -a) : this.copy(t), a >= 1)
      return this._w = o, this._x = n, this._y = r, this._z = s, this;
    const l = 1 - a * a;
    if (l <= Number.EPSILON) {
      const m = 1 - e;
      return this._w = m * o + e * this._w, this._x = m * n + e * this._x, this._y = m * r + e * this._y, this._z = m * s + e * this._z, this.normalize(), this;
    }
    const h = Math.sqrt(l), u = Math.atan2(h, a), f = Math.sin((1 - e) * u) / h, d = Math.sin(e * u) / h;
    return this._w = o * f + this._w * d, this._x = n * f + this._x * d, this._y = r * f + this._y * d, this._z = s * f + this._z * d, this._onChangeCallback(), this;
  }
  slerpQuaternions(t, e, n) {
    return this.copy(t).slerp(e, n);
  }
  random() {
    const t = 2 * Math.PI * Math.random(), e = 2 * Math.PI * Math.random(), n = Math.random(), r = Math.sqrt(1 - n), s = Math.sqrt(n);
    return this.set(
      r * Math.sin(t),
      r * Math.cos(t),
      s * Math.sin(e),
      s * Math.cos(e)
    );
  }
  equals(t) {
    return t._x === this._x && t._y === this._y && t._z === this._z && t._w === this._w;
  }
  fromArray(t, e = 0) {
    return this._x = t[e], this._y = t[e + 1], this._z = t[e + 2], this._w = t[e + 3], this._onChangeCallback(), this;
  }
  toArray(t = [], e = 0) {
    return t[e] = this._x, t[e + 1] = this._y, t[e + 2] = this._z, t[e + 3] = this._w, t;
  }
  fromBufferAttribute(t, e) {
    return this._x = t.getX(e), this._y = t.getY(e), this._z = t.getZ(e), this._w = t.getW(e), this._onChangeCallback(), this;
  }
  toJSON() {
    return this.toArray();
  }
  _onChange(t) {
    return this._onChangeCallback = t, this;
  }
  _onChangeCallback() {
  }
  *[Symbol.iterator]() {
    yield this._x, yield this._y, yield this._z, yield this._w;
  }
}
class U {
  constructor(t = 0, e = 0, n = 0) {
    U.prototype.isVector3 = !0, this.x = t, this.y = e, this.z = n;
  }
  set(t, e, n) {
    return n === void 0 && (n = this.z), this.x = t, this.y = e, this.z = n, this;
  }
  setScalar(t) {
    return this.x = t, this.y = t, this.z = t, this;
  }
  setX(t) {
    return this.x = t, this;
  }
  setY(t) {
    return this.y = t, this;
  }
  setZ(t) {
    return this.z = t, this;
  }
  setComponent(t, e) {
    switch (t) {
      case 0:
        this.x = e;
        break;
      case 1:
        this.y = e;
        break;
      case 2:
        this.z = e;
        break;
      default:
        throw new Error("index is out of range: " + t);
    }
    return this;
  }
  getComponent(t) {
    switch (t) {
      case 0:
        return this.x;
      case 1:
        return this.y;
      case 2:
        return this.z;
      default:
        throw new Error("index is out of range: " + t);
    }
  }
  clone() {
    return new this.constructor(this.x, this.y, this.z);
  }
  copy(t) {
    return this.x = t.x, this.y = t.y, this.z = t.z, this;
  }
  add(t) {
    return this.x += t.x, this.y += t.y, this.z += t.z, this;
  }
  addScalar(t) {
    return this.x += t, this.y += t, this.z += t, this;
  }
  addVectors(t, e) {
    return this.x = t.x + e.x, this.y = t.y + e.y, this.z = t.z + e.z, this;
  }
  addScaledVector(t, e) {
    return this.x += t.x * e, this.y += t.y * e, this.z += t.z * e, this;
  }
  sub(t) {
    return this.x -= t.x, this.y -= t.y, this.z -= t.z, this;
  }
  subScalar(t) {
    return this.x -= t, this.y -= t, this.z -= t, this;
  }
  subVectors(t, e) {
    return this.x = t.x - e.x, this.y = t.y - e.y, this.z = t.z - e.z, this;
  }
  multiply(t) {
    return this.x *= t.x, this.y *= t.y, this.z *= t.z, this;
  }
  multiplyScalar(t) {
    return this.x *= t, this.y *= t, this.z *= t, this;
  }
  multiplyVectors(t, e) {
    return this.x = t.x * e.x, this.y = t.y * e.y, this.z = t.z * e.z, this;
  }
  applyEuler(t) {
    return this.applyQuaternion(Ka.setFromEuler(t));
  }
  applyAxisAngle(t, e) {
    return this.applyQuaternion(Ka.setFromAxisAngle(t, e));
  }
  applyMatrix3(t) {
    const e = this.x, n = this.y, r = this.z, s = t.elements;
    return this.x = s[0] * e + s[3] * n + s[6] * r, this.y = s[1] * e + s[4] * n + s[7] * r, this.z = s[2] * e + s[5] * n + s[8] * r, this;
  }
  applyNormalMatrix(t) {
    return this.applyMatrix3(t).normalize();
  }
  applyMatrix4(t) {
    const e = this.x, n = this.y, r = this.z, s = t.elements, o = 1 / (s[3] * e + s[7] * n + s[11] * r + s[15]);
    return this.x = (s[0] * e + s[4] * n + s[8] * r + s[12]) * o, this.y = (s[1] * e + s[5] * n + s[9] * r + s[13]) * o, this.z = (s[2] * e + s[6] * n + s[10] * r + s[14]) * o, this;
  }
  applyQuaternion(t) {
    const e = this.x, n = this.y, r = this.z, s = t.x, o = t.y, a = t.z, l = t.w, h = 2 * (o * r - a * n), u = 2 * (a * e - s * r), f = 2 * (s * n - o * e);
    return this.x = e + l * h + o * f - a * u, this.y = n + l * u + a * h - s * f, this.z = r + l * f + s * u - o * h, this;
  }
  project(t) {
    return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix);
  }
  unproject(t) {
    return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld);
  }
  transformDirection(t) {
    const e = this.x, n = this.y, r = this.z, s = t.elements;
    return this.x = s[0] * e + s[4] * n + s[8] * r, this.y = s[1] * e + s[5] * n + s[9] * r, this.z = s[2] * e + s[6] * n + s[10] * r, this.normalize();
  }
  divide(t) {
    return this.x /= t.x, this.y /= t.y, this.z /= t.z, this;
  }
  divideScalar(t) {
    return this.multiplyScalar(1 / t);
  }
  min(t) {
    return this.x = Math.min(this.x, t.x), this.y = Math.min(this.y, t.y), this.z = Math.min(this.z, t.z), this;
  }
  max(t) {
    return this.x = Math.max(this.x, t.x), this.y = Math.max(this.y, t.y), this.z = Math.max(this.z, t.z), this;
  }
  clamp(t, e) {
    return this.x = Math.max(t.x, Math.min(e.x, this.x)), this.y = Math.max(t.y, Math.min(e.y, this.y)), this.z = Math.max(t.z, Math.min(e.z, this.z)), this;
  }
  clampScalar(t, e) {
    return this.x = Math.max(t, Math.min(e, this.x)), this.y = Math.max(t, Math.min(e, this.y)), this.z = Math.max(t, Math.min(e, this.z)), this;
  }
  clampLength(t, e) {
    const n = this.length();
    return this.divideScalar(n || 1).multiplyScalar(Math.max(t, Math.min(e, n)));
  }
  floor() {
    return this.x = Math.floor(this.x), this.y = Math.floor(this.y), this.z = Math.floor(this.z), this;
  }
  ceil() {
    return this.x = Math.ceil(this.x), this.y = Math.ceil(this.y), this.z = Math.ceil(this.z), this;
  }
  round() {
    return this.x = Math.round(this.x), this.y = Math.round(this.y), this.z = Math.round(this.z), this;
  }
  roundToZero() {
    return this.x = Math.trunc(this.x), this.y = Math.trunc(this.y), this.z = Math.trunc(this.z), this;
  }
  negate() {
    return this.x = -this.x, this.y = -this.y, this.z = -this.z, this;
  }
  dot(t) {
    return this.x * t.x + this.y * t.y + this.z * t.z;
  }
  // TODO lengthSquared?
  lengthSq() {
    return this.x * this.x + this.y * this.y + this.z * this.z;
  }
  length() {
    return Math.sqrt(this.x * this.x + this.y * this.y + this.z * this.z);
  }
  manhattanLength() {
    return Math.abs(this.x) + Math.abs(this.y) + Math.abs(this.z);
  }
  normalize() {
    return this.divideScalar(this.length() || 1);
  }
  setLength(t) {
    return this.normalize().multiplyScalar(t);
  }
  lerp(t, e) {
    return this.x += (t.x - this.x) * e, this.y += (t.y - this.y) * e, this.z += (t.z - this.z) * e, this;
  }
  lerpVectors(t, e, n) {
    return this.x = t.x + (e.x - t.x) * n, this.y = t.y + (e.y - t.y) * n, this.z = t.z + (e.z - t.z) * n, this;
  }
  cross(t) {
    return this.crossVectors(this, t);
  }
  crossVectors(t, e) {
    const n = t.x, r = t.y, s = t.z, o = e.x, a = e.y, l = e.z;
    return this.x = r * l - s * a, this.y = s * o - n * l, this.z = n * a - r * o, this;
  }
  projectOnVector(t) {
    const e = t.lengthSq();
    if (e === 0) return this.set(0, 0, 0);
    const n = t.dot(this) / e;
    return this.copy(t).multiplyScalar(n);
  }
  projectOnPlane(t) {
    return ts.copy(this).projectOnVector(t), this.sub(ts);
  }
  reflect(t) {
    return this.sub(ts.copy(t).multiplyScalar(2 * this.dot(t)));
  }
  angleTo(t) {
    const e = Math.sqrt(this.lengthSq() * t.lengthSq());
    if (e === 0) return Math.PI / 2;
    const n = this.dot(t) / e;
    return Math.acos(be(n, -1, 1));
  }
  distanceTo(t) {
    return Math.sqrt(this.distanceToSquared(t));
  }
  distanceToSquared(t) {
    const e = this.x - t.x, n = this.y - t.y, r = this.z - t.z;
    return e * e + n * n + r * r;
  }
  manhattanDistanceTo(t) {
    return Math.abs(this.x - t.x) + Math.abs(this.y - t.y) + Math.abs(this.z - t.z);
  }
  setFromSpherical(t) {
    return this.setFromSphericalCoords(t.radius, t.phi, t.theta);
  }
  setFromSphericalCoords(t, e, n) {
    const r = Math.sin(e) * t;
    return this.x = r * Math.sin(n), this.y = Math.cos(e) * t, this.z = r * Math.cos(n), this;
  }
  setFromCylindrical(t) {
    return this.setFromCylindricalCoords(t.radius, t.theta, t.y);
  }
  setFromCylindricalCoords(t, e, n) {
    return this.x = t * Math.sin(e), this.y = n, this.z = t * Math.cos(e), this;
  }
  setFromMatrixPosition(t) {
    const e = t.elements;
    return this.x = e[12], this.y = e[13], this.z = e[14], this;
  }
  setFromMatrixScale(t) {
    const e = this.setFromMatrixColumn(t, 0).length(), n = this.setFromMatrixColumn(t, 1).length(), r = this.setFromMatrixColumn(t, 2).length();
    return this.x = e, this.y = n, this.z = r, this;
  }
  setFromMatrixColumn(t, e) {
    return this.fromArray(t.elements, e * 4);
  }
  setFromMatrix3Column(t, e) {
    return this.fromArray(t.elements, e * 3);
  }
  setFromEuler(t) {
    return this.x = t._x, this.y = t._y, this.z = t._z, this;
  }
  setFromColor(t) {
    return this.x = t.r, this.y = t.g, this.z = t.b, this;
  }
  equals(t) {
    return t.x === this.x && t.y === this.y && t.z === this.z;
  }
  fromArray(t, e = 0) {
    return this.x = t[e], this.y = t[e + 1], this.z = t[e + 2], this;
  }
  toArray(t = [], e = 0) {
    return t[e] = this.x, t[e + 1] = this.y, t[e + 2] = this.z, t;
  }
  fromBufferAttribute(t, e) {
    return this.x = t.getX(e), this.y = t.getY(e), this.z = t.getZ(e), this;
  }
  random() {
    return this.x = Math.random(), this.y = Math.random(), this.z = Math.random(), this;
  }
  randomDirection() {
    const t = Math.random() * Math.PI * 2, e = Math.random() * 2 - 1, n = Math.sqrt(1 - e * e);
    return this.x = n * Math.cos(t), this.y = e, this.z = n * Math.sin(t), this;
  }
  *[Symbol.iterator]() {
    yield this.x, yield this.y, yield this.z;
  }
}
const ts = /* @__PURE__ */ new U(), Ka = /* @__PURE__ */ new Kn();
class Qi {
  constructor(t = new U(1 / 0, 1 / 0, 1 / 0), e = new U(-1 / 0, -1 / 0, -1 / 0)) {
    this.isBox3 = !0, this.min = t, this.max = e;
  }
  set(t, e) {
    return this.min.copy(t), this.max.copy(e), this;
  }
  setFromArray(t) {
    this.makeEmpty();
    for (let e = 0, n = t.length; e < n; e += 3)
      this.expandByPoint(Ye.fromArray(t, e));
    return this;
  }
  setFromBufferAttribute(t) {
    this.makeEmpty();
    for (let e = 0, n = t.count; e < n; e++)
      this.expandByPoint(Ye.fromBufferAttribute(t, e));
    return this;
  }
  setFromPoints(t) {
    this.makeEmpty();
    for (let e = 0, n = t.length; e < n; e++)
      this.expandByPoint(t[e]);
    return this;
  }
  setFromCenterAndSize(t, e) {
    const n = Ye.copy(e).multiplyScalar(0.5);
    return this.min.copy(t).sub(n), this.max.copy(t).add(n), this;
  }
  setFromObject(t, e = !1) {
    return this.makeEmpty(), this.expandByObject(t, e);
  }
  clone() {
    return new this.constructor().copy(this);
  }
  copy(t) {
    return this.min.copy(t.min), this.max.copy(t.max), this;
  }
  makeEmpty() {
    return this.min.x = this.min.y = this.min.z = 1 / 0, this.max.x = this.max.y = this.max.z = -1 / 0, this;
  }
  isEmpty() {
    return this.max.x < this.min.x || this.max.y < this.min.y || this.max.z < this.min.z;
  }
  getCenter(t) {
    return this.isEmpty() ? t.set(0, 0, 0) : t.addVectors(this.min, this.max).multiplyScalar(0.5);
  }
  getSize(t) {
    return this.isEmpty() ? t.set(0, 0, 0) : t.subVectors(this.max, this.min);
  }
  expandByPoint(t) {
    return this.min.min(t), this.max.max(t), this;
  }
  expandByVector(t) {
    return this.min.sub(t), this.max.add(t), this;
  }
  expandByScalar(t) {
    return this.min.addScalar(-t), this.max.addScalar(t), this;
  }
  expandByObject(t, e = !1) {
    t.updateWorldMatrix(!1, !1);
    const n = t.geometry;
    if (n !== void 0) {
      const s = n.getAttribute("position");
      if (e === !0 && s !== void 0 && t.isInstancedMesh !== !0)
        for (let o = 0, a = s.count; o < a; o++)
          t.isMesh === !0 ? t.getVertexPosition(o, Ye) : Ye.fromBufferAttribute(s, o), Ye.applyMatrix4(t.matrixWorld), this.expandByPoint(Ye);
      else
        t.boundingBox !== void 0 ? (t.boundingBox === null && t.computeBoundingBox(), ir.copy(t.boundingBox)) : (n.boundingBox === null && n.computeBoundingBox(), ir.copy(n.boundingBox)), ir.applyMatrix4(t.matrixWorld), this.union(ir);
    }
    const r = t.children;
    for (let s = 0, o = r.length; s < o; s++)
      this.expandByObject(r[s], e);
    return this;
  }
  containsPoint(t) {
    return t.x >= this.min.x && t.x <= this.max.x && t.y >= this.min.y && t.y <= this.max.y && t.z >= this.min.z && t.z <= this.max.z;
  }
  containsBox(t) {
    return this.min.x <= t.min.x && t.max.x <= this.max.x && this.min.y <= t.min.y && t.max.y <= this.max.y && this.min.z <= t.min.z && t.max.z <= this.max.z;
  }
  getParameter(t, e) {
    return e.set(
      (t.x - this.min.x) / (this.max.x - this.min.x),
      (t.y - this.min.y) / (this.max.y - this.min.y),
      (t.z - this.min.z) / (this.max.z - this.min.z)
    );
  }
  intersectsBox(t) {
    return t.max.x >= this.min.x && t.min.x <= this.max.x && t.max.y >= this.min.y && t.min.y <= this.max.y && t.max.z >= this.min.z && t.min.z <= this.max.z;
  }
  intersectsSphere(t) {
    return this.clampPoint(t.center, Ye), Ye.distanceToSquared(t.center) <= t.radius * t.radius;
  }
  intersectsPlane(t) {
    let e, n;
    return t.normal.x > 0 ? (e = t.normal.x * this.min.x, n = t.normal.x * this.max.x) : (e = t.normal.x * this.max.x, n = t.normal.x * this.min.x), t.normal.y > 0 ? (e += t.normal.y * this.min.y, n += t.normal.y * this.max.y) : (e += t.normal.y * this.max.y, n += t.normal.y * this.min.y), t.normal.z > 0 ? (e += t.normal.z * this.min.z, n += t.normal.z * this.max.z) : (e += t.normal.z * this.max.z, n += t.normal.z * this.min.z), e <= -t.constant && n >= -t.constant;
  }
  intersectsTriangle(t) {
    if (this.isEmpty())
      return !1;
    this.getCenter(Bi), rr.subVectors(this.max, Bi), ii.subVectors(t.a, Bi), ri.subVectors(t.b, Bi), si.subVectors(t.c, Bi), Mn.subVectors(ri, ii), Sn.subVectors(si, ri), Fn.subVectors(ii, si);
    let e = [
      0,
      -Mn.z,
      Mn.y,
      0,
      -Sn.z,
      Sn.y,
      0,
      -Fn.z,
      Fn.y,
      Mn.z,
      0,
      -Mn.x,
      Sn.z,
      0,
      -Sn.x,
      Fn.z,
      0,
      -Fn.x,
      -Mn.y,
      Mn.x,
      0,
      -Sn.y,
      Sn.x,
      0,
      -Fn.y,
      Fn.x,
      0
    ];
    return !es(e, ii, ri, si, rr) || (e = [1, 0, 0, 0, 1, 0, 0, 0, 1], !es(e, ii, ri, si, rr)) ? !1 : (sr.crossVectors(Mn, Sn), e = [sr.x, sr.y, sr.z], es(e, ii, ri, si, rr));
  }
  clampPoint(t, e) {
    return e.copy(t).clamp(this.min, this.max);
  }
  distanceToPoint(t) {
    return this.clampPoint(t, Ye).distanceTo(t);
  }
  getBoundingSphere(t) {
    return this.isEmpty() ? t.makeEmpty() : (this.getCenter(t.center), t.radius = this.getSize(Ye).length() * 0.5), t;
  }
  intersect(t) {
    return this.min.max(t.min), this.max.min(t.max), this.isEmpty() && this.makeEmpty(), this;
  }
  union(t) {
    return this.min.min(t.min), this.max.max(t.max), this;
  }
  applyMatrix4(t) {
    return this.isEmpty() ? this : (sn[0].set(this.min.x, this.min.y, this.min.z).applyMatrix4(t), sn[1].set(this.min.x, this.min.y, this.max.z).applyMatrix4(t), sn[2].set(this.min.x, this.max.y, this.min.z).applyMatrix4(t), sn[3].set(this.min.x, this.max.y, this.max.z).applyMatrix4(t), sn[4].set(this.max.x, this.min.y, this.min.z).applyMatrix4(t), sn[5].set(this.max.x, this.min.y, this.max.z).applyMatrix4(t), sn[6].set(this.max.x, this.max.y, this.min.z).applyMatrix4(t), sn[7].set(this.max.x, this.max.y, this.max.z).applyMatrix4(t), this.setFromPoints(sn), this);
  }
  translate(t) {
    return this.min.add(t), this.max.add(t), this;
  }
  equals(t) {
    return t.min.equals(this.min) && t.max.equals(this.max);
  }
}
const sn = [
  /* @__PURE__ */ new U(),
  /* @__PURE__ */ new U(),
  /* @__PURE__ */ new U(),
  /* @__PURE__ */ new U(),
  /* @__PURE__ */ new U(),
  /* @__PURE__ */ new U(),
  /* @__PURE__ */ new U(),
  /* @__PURE__ */ new U()
], Ye = /* @__PURE__ */ new U(), ir = /* @__PURE__ */ new Qi(), ii = /* @__PURE__ */ new U(), ri = /* @__PURE__ */ new U(), si = /* @__PURE__ */ new U(), Mn = /* @__PURE__ */ new U(), Sn = /* @__PURE__ */ new U(), Fn = /* @__PURE__ */ new U(), Bi = /* @__PURE__ */ new U(), rr = /* @__PURE__ */ new U(), sr = /* @__PURE__ */ new U(), On = /* @__PURE__ */ new U();
function es(i, t, e, n, r) {
  for (let s = 0, o = i.length - 3; s <= o; s += 3) {
    On.fromArray(i, s);
    const a = r.x * Math.abs(On.x) + r.y * Math.abs(On.y) + r.z * Math.abs(On.z), l = t.dot(On), h = e.dot(On), u = n.dot(On);
    if (Math.max(-Math.max(l, h, u), Math.min(l, h, u)) > a)
      return !1;
  }
  return !0;
}
const Oc = /* @__PURE__ */ new Qi(), zi = /* @__PURE__ */ new U(), ns = /* @__PURE__ */ new U();
class Yr {
  constructor(t = new U(), e = -1) {
    this.isSphere = !0, this.center = t, this.radius = e;
  }
  set(t, e) {
    return this.center.copy(t), this.radius = e, this;
  }
  setFromPoints(t, e) {
    const n = this.center;
    e !== void 0 ? n.copy(e) : Oc.setFromPoints(t).getCenter(n);
    let r = 0;
    for (let s = 0, o = t.length; s < o; s++)
      r = Math.max(r, n.distanceToSquared(t[s]));
    return this.radius = Math.sqrt(r), this;
  }
  copy(t) {
    return this.center.copy(t.center), this.radius = t.radius, this;
  }
  isEmpty() {
    return this.radius < 0;
  }
  makeEmpty() {
    return this.center.set(0, 0, 0), this.radius = -1, this;
  }
  containsPoint(t) {
    return t.distanceToSquared(this.center) <= this.radius * this.radius;
  }
  distanceToPoint(t) {
    return t.distanceTo(this.center) - this.radius;
  }
  intersectsSphere(t) {
    const e = this.radius + t.radius;
    return t.center.distanceToSquared(this.center) <= e * e;
  }
  intersectsBox(t) {
    return t.intersectsSphere(this);
  }
  intersectsPlane(t) {
    return Math.abs(t.distanceToPoint(this.center)) <= this.radius;
  }
  clampPoint(t, e) {
    const n = this.center.distanceToSquared(t);
    return e.copy(t), n > this.radius * this.radius && (e.sub(this.center).normalize(), e.multiplyScalar(this.radius).add(this.center)), e;
  }
  getBoundingBox(t) {
    return this.isEmpty() ? (t.makeEmpty(), t) : (t.set(this.center, this.center), t.expandByScalar(this.radius), t);
  }
  applyMatrix4(t) {
    return this.center.applyMatrix4(t), this.radius = this.radius * t.getMaxScaleOnAxis(), this;
  }
  translate(t) {
    return this.center.add(t), this;
  }
  expandByPoint(t) {
    if (this.isEmpty())
      return this.center.copy(t), this.radius = 0, this;
    zi.subVectors(t, this.center);
    const e = zi.lengthSq();
    if (e > this.radius * this.radius) {
      const n = Math.sqrt(e), r = (n - this.radius) * 0.5;
      this.center.addScaledVector(zi, r / n), this.radius += r;
    }
    return this;
  }
  union(t) {
    return t.isEmpty() ? this : this.isEmpty() ? (this.copy(t), this) : (this.center.equals(t.center) === !0 ? this.radius = Math.max(this.radius, t.radius) : (ns.subVectors(t.center, this.center).setLength(t.radius), this.expandByPoint(zi.copy(t.center).add(ns)), this.expandByPoint(zi.copy(t.center).sub(ns))), this);
  }
  equals(t) {
    return t.center.equals(this.center) && t.radius === this.radius;
  }
  clone() {
    return new this.constructor().copy(this);
  }
}
const an = /* @__PURE__ */ new U(), is = /* @__PURE__ */ new U(), ar = /* @__PURE__ */ new U(), En = /* @__PURE__ */ new U(), rs = /* @__PURE__ */ new U(), or = /* @__PURE__ */ new U(), ss = /* @__PURE__ */ new U();
class qr {
  constructor(t = new U(), e = new U(0, 0, -1)) {
    this.origin = t, this.direction = e;
  }
  set(t, e) {
    return this.origin.copy(t), this.direction.copy(e), this;
  }
  copy(t) {
    return this.origin.copy(t.origin), this.direction.copy(t.direction), this;
  }
  at(t, e) {
    return e.copy(this.origin).addScaledVector(this.direction, t);
  }
  lookAt(t) {
    return this.direction.copy(t).sub(this.origin).normalize(), this;
  }
  recast(t) {
    return this.origin.copy(this.at(t, an)), this;
  }
  closestPointToPoint(t, e) {
    e.subVectors(t, this.origin);
    const n = e.dot(this.direction);
    return n < 0 ? e.copy(this.origin) : e.copy(this.origin).addScaledVector(this.direction, n);
  }
  distanceToPoint(t) {
    return Math.sqrt(this.distanceSqToPoint(t));
  }
  distanceSqToPoint(t) {
    const e = an.subVectors(t, this.origin).dot(this.direction);
    return e < 0 ? this.origin.distanceToSquared(t) : (an.copy(this.origin).addScaledVector(this.direction, e), an.distanceToSquared(t));
  }
  distanceSqToSegment(t, e, n, r) {
    is.copy(t).add(e).multiplyScalar(0.5), ar.copy(e).sub(t).normalize(), En.copy(this.origin).sub(is);
    const s = t.distanceTo(e) * 0.5, o = -this.direction.dot(ar), a = En.dot(this.direction), l = -En.dot(ar), h = En.lengthSq(), u = Math.abs(1 - o * o);
    let f, d, m, _;
    if (u > 0)
      if (f = o * l - a, d = o * a - l, _ = s * u, f >= 0)
        if (d >= -_)
          if (d <= _) {
            const v = 1 / u;
            f *= v, d *= v, m = f * (f + o * d + 2 * a) + d * (o * f + d + 2 * l) + h;
          } else
            d = s, f = Math.max(0, -(o * d + a)), m = -f * f + d * (d + 2 * l) + h;
        else
          d = -s, f = Math.max(0, -(o * d + a)), m = -f * f + d * (d + 2 * l) + h;
      else
        d <= -_ ? (f = Math.max(0, -(-o * s + a)), d = f > 0 ? -s : Math.min(Math.max(-s, -l), s), m = -f * f + d * (d + 2 * l) + h) : d <= _ ? (f = 0, d = Math.min(Math.max(-s, -l), s), m = d * (d + 2 * l) + h) : (f = Math.max(0, -(o * s + a)), d = f > 0 ? s : Math.min(Math.max(-s, -l), s), m = -f * f + d * (d + 2 * l) + h);
    else
      d = o > 0 ? -s : s, f = Math.max(0, -(o * d + a)), m = -f * f + d * (d + 2 * l) + h;
    return n && n.copy(this.origin).addScaledVector(this.direction, f), r && r.copy(is).addScaledVector(ar, d), m;
  }
  intersectSphere(t, e) {
    an.subVectors(t.center, this.origin);
    const n = an.dot(this.direction), r = an.dot(an) - n * n, s = t.radius * t.radius;
    if (r > s) return null;
    const o = Math.sqrt(s - r), a = n - o, l = n + o;
    return l < 0 ? null : a < 0 ? this.at(l, e) : this.at(a, e);
  }
  intersectsSphere(t) {
    return this.distanceSqToPoint(t.center) <= t.radius * t.radius;
  }
  distanceToPlane(t) {
    const e = t.normal.dot(this.direction);
    if (e === 0)
      return t.distanceToPoint(this.origin) === 0 ? 0 : null;
    const n = -(this.origin.dot(t.normal) + t.constant) / e;
    return n >= 0 ? n : null;
  }
  intersectPlane(t, e) {
    const n = this.distanceToPlane(t);
    return n === null ? null : this.at(n, e);
  }
  intersectsPlane(t) {
    const e = t.distanceToPoint(this.origin);
    return e === 0 || t.normal.dot(this.direction) * e < 0;
  }
  intersectBox(t, e) {
    let n, r, s, o, a, l;
    const h = 1 / this.direction.x, u = 1 / this.direction.y, f = 1 / this.direction.z, d = this.origin;
    return h >= 0 ? (n = (t.min.x - d.x) * h, r = (t.max.x - d.x) * h) : (n = (t.max.x - d.x) * h, r = (t.min.x - d.x) * h), u >= 0 ? (s = (t.min.y - d.y) * u, o = (t.max.y - d.y) * u) : (s = (t.max.y - d.y) * u, o = (t.min.y - d.y) * u), n > o || s > r || ((s > n || isNaN(n)) && (n = s), (o < r || isNaN(r)) && (r = o), f >= 0 ? (a = (t.min.z - d.z) * f, l = (t.max.z - d.z) * f) : (a = (t.max.z - d.z) * f, l = (t.min.z - d.z) * f), n > l || a > r) || ((a > n || n !== n) && (n = a), (l < r || r !== r) && (r = l), r < 0) ? null : this.at(n >= 0 ? n : r, e);
  }
  intersectsBox(t) {
    return this.intersectBox(t, an) !== null;
  }
  intersectTriangle(t, e, n, r, s) {
    rs.subVectors(e, t), or.subVectors(n, t), ss.crossVectors(rs, or);
    let o = this.direction.dot(ss), a;
    if (o > 0) {
      if (r) return null;
      a = 1;
    } else if (o < 0)
      a = -1, o = -o;
    else
      return null;
    En.subVectors(this.origin, t);
    const l = a * this.direction.dot(or.crossVectors(En, or));
    if (l < 0)
      return null;
    const h = a * this.direction.dot(rs.cross(En));
    if (h < 0 || l + h > o)
      return null;
    const u = -a * En.dot(ss);
    return u < 0 ? null : this.at(u / o, s);
  }
  applyMatrix4(t) {
    return this.origin.applyMatrix4(t), this.direction.transformDirection(t), this;
  }
  equals(t) {
    return t.origin.equals(this.origin) && t.direction.equals(this.direction);
  }
  clone() {
    return new this.constructor().copy(this);
  }
}
class se {
  constructor(t, e, n, r, s, o, a, l, h, u, f, d, m, _, v, p) {
    se.prototype.isMatrix4 = !0, this.elements = [
      1,
      0,
      0,
      0,
      0,
      1,
      0,
      0,
      0,
      0,
      1,
      0,
      0,
      0,
      0,
      1
    ], t !== void 0 && this.set(t, e, n, r, s, o, a, l, h, u, f, d, m, _, v, p);
  }
  set(t, e, n, r, s, o, a, l, h, u, f, d, m, _, v, p) {
    const c = this.elements;
    return c[0] = t, c[4] = e, c[8] = n, c[12] = r, c[1] = s, c[5] = o, c[9] = a, c[13] = l, c[2] = h, c[6] = u, c[10] = f, c[14] = d, c[3] = m, c[7] = _, c[11] = v, c[15] = p, this;
  }
  identity() {
    return this.set(
      1,
      0,
      0,
      0,
      0,
      1,
      0,
      0,
      0,
      0,
      1,
      0,
      0,
      0,
      0,
      1
    ), this;
  }
  clone() {
    return new se().fromArray(this.elements);
  }
  copy(t) {
    const e = this.elements, n = t.elements;
    return e[0] = n[0], e[1] = n[1], e[2] = n[2], e[3] = n[3], e[4] = n[4], e[5] = n[5], e[6] = n[6], e[7] = n[7], e[8] = n[8], e[9] = n[9], e[10] = n[10], e[11] = n[11], e[12] = n[12], e[13] = n[13], e[14] = n[14], e[15] = n[15], this;
  }
  copyPosition(t) {
    const e = this.elements, n = t.elements;
    return e[12] = n[12], e[13] = n[13], e[14] = n[14], this;
  }
  setFromMatrix3(t) {
    const e = t.elements;
    return this.set(
      e[0],
      e[3],
      e[6],
      0,
      e[1],
      e[4],
      e[7],
      0,
      e[2],
      e[5],
      e[8],
      0,
      0,
      0,
      0,
      1
    ), this;
  }
  extractBasis(t, e, n) {
    return t.setFromMatrixColumn(this, 0), e.setFromMatrixColumn(this, 1), n.setFromMatrixColumn(this, 2), this;
  }
  makeBasis(t, e, n) {
    return this.set(
      t.x,
      e.x,
      n.x,
      0,
      t.y,
      e.y,
      n.y,
      0,
      t.z,
      e.z,
      n.z,
      0,
      0,
      0,
      0,
      1
    ), this;
  }
  extractRotation(t) {
    const e = this.elements, n = t.elements, r = 1 / ai.setFromMatrixColumn(t, 0).length(), s = 1 / ai.setFromMatrixColumn(t, 1).length(), o = 1 / ai.setFromMatrixColumn(t, 2).length();
    return e[0] = n[0] * r, e[1] = n[1] * r, e[2] = n[2] * r, e[3] = 0, e[4] = n[4] * s, e[5] = n[5] * s, e[6] = n[6] * s, e[7] = 0, e[8] = n[8] * o, e[9] = n[9] * o, e[10] = n[10] * o, e[11] = 0, e[12] = 0, e[13] = 0, e[14] = 0, e[15] = 1, this;
  }
  makeRotationFromEuler(t) {
    const e = this.elements, n = t.x, r = t.y, s = t.z, o = Math.cos(n), a = Math.sin(n), l = Math.cos(r), h = Math.sin(r), u = Math.cos(s), f = Math.sin(s);
    if (t.order === "XYZ") {
      const d = o * u, m = o * f, _ = a * u, v = a * f;
      e[0] = l * u, e[4] = -l * f, e[8] = h, e[1] = m + _ * h, e[5] = d - v * h, e[9] = -a * l, e[2] = v - d * h, e[6] = _ + m * h, e[10] = o * l;
    } else if (t.order === "YXZ") {
      const d = l * u, m = l * f, _ = h * u, v = h * f;
      e[0] = d + v * a, e[4] = _ * a - m, e[8] = o * h, e[1] = o * f, e[5] = o * u, e[9] = -a, e[2] = m * a - _, e[6] = v + d * a, e[10] = o * l;
    } else if (t.order === "ZXY") {
      const d = l * u, m = l * f, _ = h * u, v = h * f;
      e[0] = d - v * a, e[4] = -o * f, e[8] = _ + m * a, e[1] = m + _ * a, e[5] = o * u, e[9] = v - d * a, e[2] = -o * h, e[6] = a, e[10] = o * l;
    } else if (t.order === "ZYX") {
      const d = o * u, m = o * f, _ = a * u, v = a * f;
      e[0] = l * u, e[4] = _ * h - m, e[8] = d * h + v, e[1] = l * f, e[5] = v * h + d, e[9] = m * h - _, e[2] = -h, e[6] = a * l, e[10] = o * l;
    } else if (t.order === "YZX") {
      const d = o * l, m = o * h, _ = a * l, v = a * h;
      e[0] = l * u, e[4] = v - d * f, e[8] = _ * f + m, e[1] = f, e[5] = o * u, e[9] = -a * u, e[2] = -h * u, e[6] = m * f + _, e[10] = d - v * f;
    } else if (t.order === "XZY") {
      const d = o * l, m = o * h, _ = a * l, v = a * h;
      e[0] = l * u, e[4] = -f, e[8] = h * u, e[1] = d * f + v, e[5] = o * u, e[9] = m * f - _, e[2] = _ * f - m, e[6] = a * u, e[10] = v * f + d;
    }
    return e[3] = 0, e[7] = 0, e[11] = 0, e[12] = 0, e[13] = 0, e[14] = 0, e[15] = 1, this;
  }
  makeRotationFromQuaternion(t) {
    return this.compose(Bc, t, zc);
  }
  lookAt(t, e, n) {
    const r = this.elements;
    return Ne.subVectors(t, e), Ne.lengthSq() === 0 && (Ne.z = 1), Ne.normalize(), yn.crossVectors(n, Ne), yn.lengthSq() === 0 && (Math.abs(n.z) === 1 ? Ne.x += 1e-4 : Ne.z += 1e-4, Ne.normalize(), yn.crossVectors(n, Ne)), yn.normalize(), lr.crossVectors(Ne, yn), r[0] = yn.x, r[4] = lr.x, r[8] = Ne.x, r[1] = yn.y, r[5] = lr.y, r[9] = Ne.y, r[2] = yn.z, r[6] = lr.z, r[10] = Ne.z, this;
  }
  multiply(t) {
    return this.multiplyMatrices(this, t);
  }
  premultiply(t) {
    return this.multiplyMatrices(t, this);
  }
  multiplyMatrices(t, e) {
    const n = t.elements, r = e.elements, s = this.elements, o = n[0], a = n[4], l = n[8], h = n[12], u = n[1], f = n[5], d = n[9], m = n[13], _ = n[2], v = n[6], p = n[10], c = n[14], A = n[3], b = n[7], E = n[11], B = n[15], L = r[0], w = r[4], I = r[8], S = r[12], M = r[1], C = r[5], X = r[9], z = r[13], K = r[2], Z = r[6], k = r[10], $ = r[14], H = r[3], st = r[7], ft = r[11], St = r[15];
    return s[0] = o * L + a * M + l * K + h * H, s[4] = o * w + a * C + l * Z + h * st, s[8] = o * I + a * X + l * k + h * ft, s[12] = o * S + a * z + l * $ + h * St, s[1] = u * L + f * M + d * K + m * H, s[5] = u * w + f * C + d * Z + m * st, s[9] = u * I + f * X + d * k + m * ft, s[13] = u * S + f * z + d * $ + m * St, s[2] = _ * L + v * M + p * K + c * H, s[6] = _ * w + v * C + p * Z + c * st, s[10] = _ * I + v * X + p * k + c * ft, s[14] = _ * S + v * z + p * $ + c * St, s[3] = A * L + b * M + E * K + B * H, s[7] = A * w + b * C + E * Z + B * st, s[11] = A * I + b * X + E * k + B * ft, s[15] = A * S + b * z + E * $ + B * St, this;
  }
  multiplyScalar(t) {
    const e = this.elements;
    return e[0] *= t, e[4] *= t, e[8] *= t, e[12] *= t, e[1] *= t, e[5] *= t, e[9] *= t, e[13] *= t, e[2] *= t, e[6] *= t, e[10] *= t, e[14] *= t, e[3] *= t, e[7] *= t, e[11] *= t, e[15] *= t, this;
  }
  determinant() {
    const t = this.elements, e = t[0], n = t[4], r = t[8], s = t[12], o = t[1], a = t[5], l = t[9], h = t[13], u = t[2], f = t[6], d = t[10], m = t[14], _ = t[3], v = t[7], p = t[11], c = t[15];
    return _ * (+s * l * f - r * h * f - s * a * d + n * h * d + r * a * m - n * l * m) + v * (+e * l * m - e * h * d + s * o * d - r * o * m + r * h * u - s * l * u) + p * (+e * h * f - e * a * m - s * o * f + n * o * m + s * a * u - n * h * u) + c * (-r * a * u - e * l * f + e * a * d + r * o * f - n * o * d + n * l * u);
  }
  transpose() {
    const t = this.elements;
    let e;
    return e = t[1], t[1] = t[4], t[4] = e, e = t[2], t[2] = t[8], t[8] = e, e = t[6], t[6] = t[9], t[9] = e, e = t[3], t[3] = t[12], t[12] = e, e = t[7], t[7] = t[13], t[13] = e, e = t[11], t[11] = t[14], t[14] = e, this;
  }
  setPosition(t, e, n) {
    const r = this.elements;
    return t.isVector3 ? (r[12] = t.x, r[13] = t.y, r[14] = t.z) : (r[12] = t, r[13] = e, r[14] = n), this;
  }
  invert() {
    const t = this.elements, e = t[0], n = t[1], r = t[2], s = t[3], o = t[4], a = t[5], l = t[6], h = t[7], u = t[8], f = t[9], d = t[10], m = t[11], _ = t[12], v = t[13], p = t[14], c = t[15], A = f * p * h - v * d * h + v * l * m - a * p * m - f * l * c + a * d * c, b = _ * d * h - u * p * h - _ * l * m + o * p * m + u * l * c - o * d * c, E = u * v * h - _ * f * h + _ * a * m - o * v * m - u * a * c + o * f * c, B = _ * f * l - u * v * l - _ * a * d + o * v * d + u * a * p - o * f * p, L = e * A + n * b + r * E + s * B;
    if (L === 0) return this.set(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0);
    const w = 1 / L;
    return t[0] = A * w, t[1] = (v * d * s - f * p * s - v * r * m + n * p * m + f * r * c - n * d * c) * w, t[2] = (a * p * s - v * l * s + v * r * h - n * p * h - a * r * c + n * l * c) * w, t[3] = (f * l * s - a * d * s - f * r * h + n * d * h + a * r * m - n * l * m) * w, t[4] = b * w, t[5] = (u * p * s - _ * d * s + _ * r * m - e * p * m - u * r * c + e * d * c) * w, t[6] = (_ * l * s - o * p * s - _ * r * h + e * p * h + o * r * c - e * l * c) * w, t[7] = (o * d * s - u * l * s + u * r * h - e * d * h - o * r * m + e * l * m) * w, t[8] = E * w, t[9] = (_ * f * s - u * v * s - _ * n * m + e * v * m + u * n * c - e * f * c) * w, t[10] = (o * v * s - _ * a * s + _ * n * h - e * v * h - o * n * c + e * a * c) * w, t[11] = (u * a * s - o * f * s - u * n * h + e * f * h + o * n * m - e * a * m) * w, t[12] = B * w, t[13] = (u * v * r - _ * f * r + _ * n * d - e * v * d - u * n * p + e * f * p) * w, t[14] = (_ * a * r - o * v * r - _ * n * l + e * v * l + o * n * p - e * a * p) * w, t[15] = (o * f * r - u * a * r + u * n * l - e * f * l - o * n * d + e * a * d) * w, this;
  }
  scale(t) {
    const e = this.elements, n = t.x, r = t.y, s = t.z;
    return e[0] *= n, e[4] *= r, e[8] *= s, e[1] *= n, e[5] *= r, e[9] *= s, e[2] *= n, e[6] *= r, e[10] *= s, e[3] *= n, e[7] *= r, e[11] *= s, this;
  }
  getMaxScaleOnAxis() {
    const t = this.elements, e = t[0] * t[0] + t[1] * t[1] + t[2] * t[2], n = t[4] * t[4] + t[5] * t[5] + t[6] * t[6], r = t[8] * t[8] + t[9] * t[9] + t[10] * t[10];
    return Math.sqrt(Math.max(e, n, r));
  }
  makeTranslation(t, e, n) {
    return t.isVector3 ? this.set(
      1,
      0,
      0,
      t.x,
      0,
      1,
      0,
      t.y,
      0,
      0,
      1,
      t.z,
      0,
      0,
      0,
      1
    ) : this.set(
      1,
      0,
      0,
      t,
      0,
      1,
      0,
      e,
      0,
      0,
      1,
      n,
      0,
      0,
      0,
      1
    ), this;
  }
  makeRotationX(t) {
    const e = Math.cos(t), n = Math.sin(t);
    return this.set(
      1,
      0,
      0,
      0,
      0,
      e,
      -n,
      0,
      0,
      n,
      e,
      0,
      0,
      0,
      0,
      1
    ), this;
  }
  makeRotationY(t) {
    const e = Math.cos(t), n = Math.sin(t);
    return this.set(
      e,
      0,
      n,
      0,
      0,
      1,
      0,
      0,
      -n,
      0,
      e,
      0,
      0,
      0,
      0,
      1
    ), this;
  }
  makeRotationZ(t) {
    const e = Math.cos(t), n = Math.sin(t);
    return this.set(
      e,
      -n,
      0,
      0,
      n,
      e,
      0,
      0,
      0,
      0,
      1,
      0,
      0,
      0,
      0,
      1
    ), this;
  }
  makeRotationAxis(t, e) {
    const n = Math.cos(e), r = Math.sin(e), s = 1 - n, o = t.x, a = t.y, l = t.z, h = s * o, u = s * a;
    return this.set(
      h * o + n,
      h * a - r * l,
      h * l + r * a,
      0,
      h * a + r * l,
      u * a + n,
      u * l - r * o,
      0,
      h * l - r * a,
      u * l + r * o,
      s * l * l + n,
      0,
      0,
      0,
      0,
      1
    ), this;
  }
  makeScale(t, e, n) {
    return this.set(
      t,
      0,
      0,
      0,
      0,
      e,
      0,
      0,
      0,
      0,
      n,
      0,
      0,
      0,
      0,
      1
    ), this;
  }
  makeShear(t, e, n, r, s, o) {
    return this.set(
      1,
      n,
      s,
      0,
      t,
      1,
      o,
      0,
      e,
      r,
      1,
      0,
      0,
      0,
      0,
      1
    ), this;
  }
  compose(t, e, n) {
    const r = this.elements, s = e._x, o = e._y, a = e._z, l = e._w, h = s + s, u = o + o, f = a + a, d = s * h, m = s * u, _ = s * f, v = o * u, p = o * f, c = a * f, A = l * h, b = l * u, E = l * f, B = n.x, L = n.y, w = n.z;
    return r[0] = (1 - (v + c)) * B, r[1] = (m + E) * B, r[2] = (_ - b) * B, r[3] = 0, r[4] = (m - E) * L, r[5] = (1 - (d + c)) * L, r[6] = (p + A) * L, r[7] = 0, r[8] = (_ + b) * w, r[9] = (p - A) * w, r[10] = (1 - (d + v)) * w, r[11] = 0, r[12] = t.x, r[13] = t.y, r[14] = t.z, r[15] = 1, this;
  }
  decompose(t, e, n) {
    const r = this.elements;
    let s = ai.set(r[0], r[1], r[2]).length();
    const o = ai.set(r[4], r[5], r[6]).length(), a = ai.set(r[8], r[9], r[10]).length();
    this.determinant() < 0 && (s = -s), t.x = r[12], t.y = r[13], t.z = r[14], qe.copy(this);
    const h = 1 / s, u = 1 / o, f = 1 / a;
    return qe.elements[0] *= h, qe.elements[1] *= h, qe.elements[2] *= h, qe.elements[4] *= u, qe.elements[5] *= u, qe.elements[6] *= u, qe.elements[8] *= f, qe.elements[9] *= f, qe.elements[10] *= f, e.setFromRotationMatrix(qe), n.x = s, n.y = o, n.z = a, this;
  }
  makePerspective(t, e, n, r, s, o, a = fn) {
    const l = this.elements, h = 2 * s / (e - t), u = 2 * s / (n - r), f = (e + t) / (e - t), d = (n + r) / (n - r);
    let m, _;
    if (a === fn)
      m = -(o + s) / (o - s), _ = -2 * o * s / (o - s);
    else if (a === zr)
      m = -o / (o - s), _ = -o * s / (o - s);
    else
      throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: " + a);
    return l[0] = h, l[4] = 0, l[8] = f, l[12] = 0, l[1] = 0, l[5] = u, l[9] = d, l[13] = 0, l[2] = 0, l[6] = 0, l[10] = m, l[14] = _, l[3] = 0, l[7] = 0, l[11] = -1, l[15] = 0, this;
  }
  makeOrthographic(t, e, n, r, s, o, a = fn) {
    const l = this.elements, h = 1 / (e - t), u = 1 / (n - r), f = 1 / (o - s), d = (e + t) * h, m = (n + r) * u;
    let _, v;
    if (a === fn)
      _ = (o + s) * f, v = -2 * f;
    else if (a === zr)
      _ = s * f, v = -1 * f;
    else
      throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: " + a);
    return l[0] = 2 * h, l[4] = 0, l[8] = 0, l[12] = -d, l[1] = 0, l[5] = 2 * u, l[9] = 0, l[13] = -m, l[2] = 0, l[6] = 0, l[10] = v, l[14] = -_, l[3] = 0, l[7] = 0, l[11] = 0, l[15] = 1, this;
  }
  equals(t) {
    const e = this.elements, n = t.elements;
    for (let r = 0; r < 16; r++)
      if (e[r] !== n[r]) return !1;
    return !0;
  }
  fromArray(t, e = 0) {
    for (let n = 0; n < 16; n++)
      this.elements[n] = t[n + e];
    return this;
  }
  toArray(t = [], e = 0) {
    const n = this.elements;
    return t[e] = n[0], t[e + 1] = n[1], t[e + 2] = n[2], t[e + 3] = n[3], t[e + 4] = n[4], t[e + 5] = n[5], t[e + 6] = n[6], t[e + 7] = n[7], t[e + 8] = n[8], t[e + 9] = n[9], t[e + 10] = n[10], t[e + 11] = n[11], t[e + 12] = n[12], t[e + 13] = n[13], t[e + 14] = n[14], t[e + 15] = n[15], t;
  }
}
const ai = /* @__PURE__ */ new U(), qe = /* @__PURE__ */ new se(), Bc = /* @__PURE__ */ new U(0, 0, 0), zc = /* @__PURE__ */ new U(1, 1, 1), yn = /* @__PURE__ */ new U(), lr = /* @__PURE__ */ new U(), Ne = /* @__PURE__ */ new U(), Za = /* @__PURE__ */ new se(), $a = /* @__PURE__ */ new Kn();
class nn {
  constructor(t = 0, e = 0, n = 0, r = nn.DEFAULT_ORDER) {
    this.isEuler = !0, this._x = t, this._y = e, this._z = n, this._order = r;
  }
  get x() {
    return this._x;
  }
  set x(t) {
    this._x = t, this._onChangeCallback();
  }
  get y() {
    return this._y;
  }
  set y(t) {
    this._y = t, this._onChangeCallback();
  }
  get z() {
    return this._z;
  }
  set z(t) {
    this._z = t, this._onChangeCallback();
  }
  get order() {
    return this._order;
  }
  set order(t) {
    this._order = t, this._onChangeCallback();
  }
  set(t, e, n, r = this._order) {
    return this._x = t, this._y = e, this._z = n, this._order = r, this._onChangeCallback(), this;
  }
  clone() {
    return new this.constructor(this._x, this._y, this._z, this._order);
  }
  copy(t) {
    return this._x = t._x, this._y = t._y, this._z = t._z, this._order = t._order, this._onChangeCallback(), this;
  }
  setFromRotationMatrix(t, e = this._order, n = !0) {
    const r = t.elements, s = r[0], o = r[4], a = r[8], l = r[1], h = r[5], u = r[9], f = r[2], d = r[6], m = r[10];
    switch (e) {
      case "XYZ":
        this._y = Math.asin(be(a, -1, 1)), Math.abs(a) < 0.9999999 ? (this._x = Math.atan2(-u, m), this._z = Math.atan2(-o, s)) : (this._x = Math.atan2(d, h), this._z = 0);
        break;
      case "YXZ":
        this._x = Math.asin(-be(u, -1, 1)), Math.abs(u) < 0.9999999 ? (this._y = Math.atan2(a, m), this._z = Math.atan2(l, h)) : (this._y = Math.atan2(-f, s), this._z = 0);
        break;
      case "ZXY":
        this._x = Math.asin(be(d, -1, 1)), Math.abs(d) < 0.9999999 ? (this._y = Math.atan2(-f, m), this._z = Math.atan2(-o, h)) : (this._y = 0, this._z = Math.atan2(l, s));
        break;
      case "ZYX":
        this._y = Math.asin(-be(f, -1, 1)), Math.abs(f) < 0.9999999 ? (this._x = Math.atan2(d, m), this._z = Math.atan2(l, s)) : (this._x = 0, this._z = Math.atan2(-o, h));
        break;
      case "YZX":
        this._z = Math.asin(be(l, -1, 1)), Math.abs(l) < 0.9999999 ? (this._x = Math.atan2(-u, h), this._y = Math.atan2(-f, s)) : (this._x = 0, this._y = Math.atan2(a, m));
        break;
      case "XZY":
        this._z = Math.asin(-be(o, -1, 1)), Math.abs(o) < 0.9999999 ? (this._x = Math.atan2(d, h), this._y = Math.atan2(a, s)) : (this._x = Math.atan2(-u, m), this._y = 0);
        break;
      default:
        console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: " + e);
    }
    return this._order = e, n === !0 && this._onChangeCallback(), this;
  }
  setFromQuaternion(t, e, n) {
    return Za.makeRotationFromQuaternion(t), this.setFromRotationMatrix(Za, e, n);
  }
  setFromVector3(t, e = this._order) {
    return this.set(t.x, t.y, t.z, e);
  }
  reorder(t) {
    return $a.setFromEuler(this), this.setFromQuaternion($a, t);
  }
  equals(t) {
    return t._x === this._x && t._y === this._y && t._z === this._z && t._order === this._order;
  }
  fromArray(t) {
    return this._x = t[0], this._y = t[1], this._z = t[2], t[3] !== void 0 && (this._order = t[3]), this._onChangeCallback(), this;
  }
  toArray(t = [], e = 0) {
    return t[e] = this._x, t[e + 1] = this._y, t[e + 2] = this._z, t[e + 3] = this._order, t;
  }
  _onChange(t) {
    return this._onChangeCallback = t, this;
  }
  _onChangeCallback() {
  }
  *[Symbol.iterator]() {
    yield this._x, yield this._y, yield this._z, yield this._order;
  }
}
nn.DEFAULT_ORDER = "XYZ";
class Ca {
  constructor() {
    this.mask = 1;
  }
  set(t) {
    this.mask = (1 << t | 0) >>> 0;
  }
  enable(t) {
    this.mask |= 1 << t | 0;
  }
  enableAll() {
    this.mask = -1;
  }
  toggle(t) {
    this.mask ^= 1 << t | 0;
  }
  disable(t) {
    this.mask &= ~(1 << t | 0);
  }
  disableAll() {
    this.mask = 0;
  }
  test(t) {
    return (this.mask & t.mask) !== 0;
  }
  isEnabled(t) {
    return (this.mask & (1 << t | 0)) !== 0;
  }
}
let Hc = 0;
const Ja = /* @__PURE__ */ new U(), oi = /* @__PURE__ */ new Kn(), on = /* @__PURE__ */ new se(), cr = /* @__PURE__ */ new U(), Hi = /* @__PURE__ */ new U(), Vc = /* @__PURE__ */ new U(), Gc = /* @__PURE__ */ new Kn(), Qa = /* @__PURE__ */ new U(1, 0, 0), to = /* @__PURE__ */ new U(0, 1, 0), eo = /* @__PURE__ */ new U(0, 0, 1), no = { type: "added" }, kc = { type: "removed" }, li = { type: "childadded", child: null }, as = { type: "childremoved", child: null };
class pe extends Zn {
  constructor() {
    super(), this.isObject3D = !0, Object.defineProperty(this, "id", { value: Hc++ }), this.uuid = Ln(), this.name = "", this.type = "Object3D", this.parent = null, this.children = [], this.up = pe.DEFAULT_UP.clone();
    const t = new U(), e = new nn(), n = new Kn(), r = new U(1, 1, 1);
    function s() {
      n.setFromEuler(e, !1);
    }
    function o() {
      e.setFromQuaternion(n, void 0, !1);
    }
    e._onChange(s), n._onChange(o), Object.defineProperties(this, {
      position: {
        configurable: !0,
        enumerable: !0,
        value: t
      },
      rotation: {
        configurable: !0,
        enumerable: !0,
        value: e
      },
      quaternion: {
        configurable: !0,
        enumerable: !0,
        value: n
      },
      scale: {
        configurable: !0,
        enumerable: !0,
        value: r
      },
      modelViewMatrix: {
        value: new se()
      },
      normalMatrix: {
        value: new zt()
      }
    }), this.matrix = new se(), this.matrixWorld = new se(), this.matrixAutoUpdate = pe.DEFAULT_MATRIX_AUTO_UPDATE, this.matrixWorldAutoUpdate = pe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE, this.matrixWorldNeedsUpdate = !1, this.layers = new Ca(), this.visible = !0, this.castShadow = !1, this.receiveShadow = !1, this.frustumCulled = !0, this.renderOrder = 0, this.animations = [], this.userData = {};
  }
  onBeforeShadow() {
  }
  onAfterShadow() {
  }
  onBeforeRender() {
  }
  onAfterRender() {
  }
  applyMatrix4(t) {
    this.matrixAutoUpdate && this.updateMatrix(), this.matrix.premultiply(t), this.matrix.decompose(this.position, this.quaternion, this.scale);
  }
  applyQuaternion(t) {
    return this.quaternion.premultiply(t), this;
  }
  setRotationFromAxisAngle(t, e) {
    this.quaternion.setFromAxisAngle(t, e);
  }
  setRotationFromEuler(t) {
    this.quaternion.setFromEuler(t, !0);
  }
  setRotationFromMatrix(t) {
    this.quaternion.setFromRotationMatrix(t);
  }
  setRotationFromQuaternion(t) {
    this.quaternion.copy(t);
  }
  rotateOnAxis(t, e) {
    return oi.setFromAxisAngle(t, e), this.quaternion.multiply(oi), this;
  }
  rotateOnWorldAxis(t, e) {
    return oi.setFromAxisAngle(t, e), this.quaternion.premultiply(oi), this;
  }
  rotateX(t) {
    return this.rotateOnAxis(Qa, t);
  }
  rotateY(t) {
    return this.rotateOnAxis(to, t);
  }
  rotateZ(t) {
    return this.rotateOnAxis(eo, t);
  }
  translateOnAxis(t, e) {
    return Ja.copy(t).applyQuaternion(this.quaternion), this.position.add(Ja.multiplyScalar(e)), this;
  }
  translateX(t) {
    return this.translateOnAxis(Qa, t);
  }
  translateY(t) {
    return this.translateOnAxis(to, t);
  }
  translateZ(t) {
    return this.translateOnAxis(eo, t);
  }
  localToWorld(t) {
    return this.updateWorldMatrix(!0, !1), t.applyMatrix4(this.matrixWorld);
  }
  worldToLocal(t) {
    return this.updateWorldMatrix(!0, !1), t.applyMatrix4(on.copy(this.matrixWorld).invert());
  }
  lookAt(t, e, n) {
    t.isVector3 ? cr.copy(t) : cr.set(t, e, n);
    const r = this.parent;
    this.updateWorldMatrix(!0, !1), Hi.setFromMatrixPosition(this.matrixWorld), this.isCamera || this.isLight ? on.lookAt(Hi, cr, this.up) : on.lookAt(cr, Hi, this.up), this.quaternion.setFromRotationMatrix(on), r && (on.extractRotation(r.matrixWorld), oi.setFromRotationMatrix(on), this.quaternion.premultiply(oi.invert()));
  }
  add(t) {
    if (arguments.length > 1) {
      for (let e = 0; e < arguments.length; e++)
        this.add(arguments[e]);
      return this;
    }
    return t === this ? (console.error("THREE.Object3D.add: object can't be added as a child of itself.", t), this) : (t && t.isObject3D ? (t.removeFromParent(), t.parent = this, this.children.push(t), t.dispatchEvent(no), li.child = t, this.dispatchEvent(li), li.child = null) : console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.", t), this);
  }
  remove(t) {
    if (arguments.length > 1) {
      for (let n = 0; n < arguments.length; n++)
        this.remove(arguments[n]);
      return this;
    }
    const e = this.children.indexOf(t);
    return e !== -1 && (t.parent = null, this.children.splice(e, 1), t.dispatchEvent(kc), as.child = t, this.dispatchEvent(as), as.child = null), this;
  }
  removeFromParent() {
    const t = this.parent;
    return t !== null && t.remove(this), this;
  }
  clear() {
    return this.remove(...this.children);
  }
  attach(t) {
    return this.updateWorldMatrix(!0, !1), on.copy(this.matrixWorld).invert(), t.parent !== null && (t.parent.updateWorldMatrix(!0, !1), on.multiply(t.parent.matrixWorld)), t.applyMatrix4(on), t.removeFromParent(), t.parent = this, this.children.push(t), t.updateWorldMatrix(!1, !0), t.dispatchEvent(no), li.child = t, this.dispatchEvent(li), li.child = null, this;
  }
  getObjectById(t) {
    return this.getObjectByProperty("id", t);
  }
  getObjectByName(t) {
    return this.getObjectByProperty("name", t);
  }
  getObjectByProperty(t, e) {
    if (this[t] === e) return this;
    for (let n = 0, r = this.children.length; n < r; n++) {
      const o = this.children[n].getObjectByProperty(t, e);
      if (o !== void 0)
        return o;
    }
  }
  getObjectsByProperty(t, e, n = []) {
    this[t] === e && n.push(this);
    const r = this.children;
    for (let s = 0, o = r.length; s < o; s++)
      r[s].getObjectsByProperty(t, e, n);
    return n;
  }
  getWorldPosition(t) {
    return this.updateWorldMatrix(!0, !1), t.setFromMatrixPosition(this.matrixWorld);
  }
  getWorldQuaternion(t) {
    return this.updateWorldMatrix(!0, !1), this.matrixWorld.decompose(Hi, t, Vc), t;
  }
  getWorldScale(t) {
    return this.updateWorldMatrix(!0, !1), this.matrixWorld.decompose(Hi, Gc, t), t;
  }
  getWorldDirection(t) {
    this.updateWorldMatrix(!0, !1);
    const e = this.matrixWorld.elements;
    return t.set(e[8], e[9], e[10]).normalize();
  }
  raycast() {
  }
  traverse(t) {
    t(this);
    const e = this.children;
    for (let n = 0, r = e.length; n < r; n++)
      e[n].traverse(t);
  }
  traverseVisible(t) {
    if (this.visible === !1) return;
    t(this);
    const e = this.children;
    for (let n = 0, r = e.length; n < r; n++)
      e[n].traverseVisible(t);
  }
  traverseAncestors(t) {
    const e = this.parent;
    e !== null && (t(e), e.traverseAncestors(t));
  }
  updateMatrix() {
    this.matrix.compose(this.position, this.quaternion, this.scale), this.matrixWorldNeedsUpdate = !0;
  }
  updateMatrixWorld(t) {
    this.matrixAutoUpdate && this.updateMatrix(), (this.matrixWorldNeedsUpdate || t) && (this.matrixWorldAutoUpdate === !0 && (this.parent === null ? this.matrixWorld.copy(this.matrix) : this.matrixWorld.multiplyMatrices(this.parent.matrixWorld, this.matrix)), this.matrixWorldNeedsUpdate = !1, t = !0);
    const e = this.children;
    for (let n = 0, r = e.length; n < r; n++)
      e[n].updateMatrixWorld(t);
  }
  updateWorldMatrix(t, e) {
    const n = this.parent;
    if (t === !0 && n !== null && n.updateWorldMatrix(!0, !1), this.matrixAutoUpdate && this.updateMatrix(), this.matrixWorldAutoUpdate === !0 && (this.parent === null ? this.matrixWorld.copy(this.matrix) : this.matrixWorld.multiplyMatrices(this.parent.matrixWorld, this.matrix)), e === !0) {
      const r = this.children;
      for (let s = 0, o = r.length; s < o; s++)
        r[s].updateWorldMatrix(!1, !0);
    }
  }
  toJSON(t) {
    const e = t === void 0 || typeof t == "string", n = {};
    e && (t = {
      geometries: {},
      materials: {},
      textures: {},
      images: {},
      shapes: {},
      skeletons: {},
      animations: {},
      nodes: {}
    }, n.metadata = {
      version: 4.6,
      type: "Object",
      generator: "Object3D.toJSON"
    });
    const r = {};
    r.uuid = this.uuid, r.type = this.type, this.name !== "" && (r.name = this.name), this.castShadow === !0 && (r.castShadow = !0), this.receiveShadow === !0 && (r.receiveShadow = !0), this.visible === !1 && (r.visible = !1), this.frustumCulled === !1 && (r.frustumCulled = !1), this.renderOrder !== 0 && (r.renderOrder = this.renderOrder), Object.keys(this.userData).length > 0 && (r.userData = this.userData), r.layers = this.layers.mask, r.matrix = this.matrix.toArray(), r.up = this.up.toArray(), this.matrixAutoUpdate === !1 && (r.matrixAutoUpdate = !1), this.isInstancedMesh && (r.type = "InstancedMesh", r.count = this.count, r.instanceMatrix = this.instanceMatrix.toJSON(), this.instanceColor !== null && (r.instanceColor = this.instanceColor.toJSON())), this.isBatchedMesh && (r.type = "BatchedMesh", r.perObjectFrustumCulled = this.perObjectFrustumCulled, r.sortObjects = this.sortObjects, r.drawRanges = this._drawRanges, r.reservedRanges = this._reservedRanges, r.visibility = this._visibility, r.active = this._active, r.bounds = this._bounds.map((a) => ({
      boxInitialized: a.boxInitialized,
      boxMin: a.box.min.toArray(),
      boxMax: a.box.max.toArray(),
      sphereInitialized: a.sphereInitialized,
      sphereRadius: a.sphere.radius,
      sphereCenter: a.sphere.center.toArray()
    })), r.maxInstanceCount = this._maxInstanceCount, r.maxVertexCount = this._maxVertexCount, r.maxIndexCount = this._maxIndexCount, r.geometryInitialized = this._geometryInitialized, r.geometryCount = this._geometryCount, r.matricesTexture = this._matricesTexture.toJSON(t), this._colorsTexture !== null && (r.colorsTexture = this._colorsTexture.toJSON(t)), this.boundingSphere !== null && (r.boundingSphere = {
      center: r.boundingSphere.center.toArray(),
      radius: r.boundingSphere.radius
    }), this.boundingBox !== null && (r.boundingBox = {
      min: r.boundingBox.min.toArray(),
      max: r.boundingBox.max.toArray()
    }));
    function s(a, l) {
      return a[l.uuid] === void 0 && (a[l.uuid] = l.toJSON(t)), l.uuid;
    }
    if (this.isScene)
      this.background && (this.background.isColor ? r.background = this.background.toJSON() : this.background.isTexture && (r.background = this.background.toJSON(t).uuid)), this.environment && this.environment.isTexture && this.environment.isRenderTargetTexture !== !0 && (r.environment = this.environment.toJSON(t).uuid);
    else if (this.isMesh || this.isLine || this.isPoints) {
      r.geometry = s(t.geometries, this.geometry);
      const a = this.geometry.parameters;
      if (a !== void 0 && a.shapes !== void 0) {
        const l = a.shapes;
        if (Array.isArray(l))
          for (let h = 0, u = l.length; h < u; h++) {
            const f = l[h];
            s(t.shapes, f);
          }
        else
          s(t.shapes, l);
      }
    }
    if (this.isSkinnedMesh && (r.bindMode = this.bindMode, r.bindMatrix = this.bindMatrix.toArray(), this.skeleton !== void 0 && (s(t.skeletons, this.skeleton), r.skeleton = this.skeleton.uuid)), this.material !== void 0)
      if (Array.isArray(this.material)) {
        const a = [];
        for (let l = 0, h = this.material.length; l < h; l++)
          a.push(s(t.materials, this.material[l]));
        r.material = a;
      } else
        r.material = s(t.materials, this.material);
    if (this.children.length > 0) {
      r.children = [];
      for (let a = 0; a < this.children.length; a++)
        r.children.push(this.children[a].toJSON(t).object);
    }
    if (this.animations.length > 0) {
      r.animations = [];
      for (let a = 0; a < this.animations.length; a++) {
        const l = this.animations[a];
        r.animations.push(s(t.animations, l));
      }
    }
    if (e) {
      const a = o(t.geometries), l = o(t.materials), h = o(t.textures), u = o(t.images), f = o(t.shapes), d = o(t.skeletons), m = o(t.animations), _ = o(t.nodes);
      a.length > 0 && (n.geometries = a), l.length > 0 && (n.materials = l), h.length > 0 && (n.textures = h), u.length > 0 && (n.images = u), f.length > 0 && (n.shapes = f), d.length > 0 && (n.skeletons = d), m.length > 0 && (n.animations = m), _.length > 0 && (n.nodes = _);
    }
    return n.object = r, n;
    function o(a) {
      const l = [];
      for (const h in a) {
        const u = a[h];
        delete u.metadata, l.push(u);
      }
      return l;
    }
  }
  clone(t) {
    return new this.constructor().copy(this, t);
  }
  copy(t, e = !0) {
    if (this.name = t.name, this.up.copy(t.up), this.position.copy(t.position), this.rotation.order = t.rotation.order, this.quaternion.copy(t.quaternion), this.scale.copy(t.scale), this.matrix.copy(t.matrix), this.matrixWorld.copy(t.matrixWorld), this.matrixAutoUpdate = t.matrixAutoUpdate, this.matrixWorldAutoUpdate = t.matrixWorldAutoUpdate, this.matrixWorldNeedsUpdate = t.matrixWorldNeedsUpdate, this.layers.mask = t.layers.mask, this.visible = t.visible, this.castShadow = t.castShadow, this.receiveShadow = t.receiveShadow, this.frustumCulled = t.frustumCulled, this.renderOrder = t.renderOrder, this.animations = t.animations.slice(), this.userData = JSON.parse(JSON.stringify(t.userData)), e === !0)
      for (let n = 0; n < t.children.length; n++) {
        const r = t.children[n];
        this.add(r.clone());
      }
    return this;
  }
}
pe.DEFAULT_UP = /* @__PURE__ */ new U(0, 1, 0);
pe.DEFAULT_MATRIX_AUTO_UPDATE = !0;
pe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE = !0;
const je = /* @__PURE__ */ new U(), ln = /* @__PURE__ */ new U(), os = /* @__PURE__ */ new U(), cn = /* @__PURE__ */ new U(), ci = /* @__PURE__ */ new U(), hi = /* @__PURE__ */ new U(), io = /* @__PURE__ */ new U(), ls = /* @__PURE__ */ new U(), cs = /* @__PURE__ */ new U(), hs = /* @__PURE__ */ new U(), us = /* @__PURE__ */ new ce(), ds = /* @__PURE__ */ new ce(), fs = /* @__PURE__ */ new ce();
class Be {
  constructor(t = new U(), e = new U(), n = new U()) {
    this.a = t, this.b = e, this.c = n;
  }
  static getNormal(t, e, n, r) {
    r.subVectors(n, e), je.subVectors(t, e), r.cross(je);
    const s = r.lengthSq();
    return s > 0 ? r.multiplyScalar(1 / Math.sqrt(s)) : r.set(0, 0, 0);
  }
  // static/instance method to calculate barycentric coordinates
  // based on: http://www.blackpawn.com/texts/pointinpoly/default.html
  static getBarycoord(t, e, n, r, s) {
    je.subVectors(r, e), ln.subVectors(n, e), os.subVectors(t, e);
    const o = je.dot(je), a = je.dot(ln), l = je.dot(os), h = ln.dot(ln), u = ln.dot(os), f = o * h - a * a;
    if (f === 0)
      return s.set(0, 0, 0), null;
    const d = 1 / f, m = (h * l - a * u) * d, _ = (o * u - a * l) * d;
    return s.set(1 - m - _, _, m);
  }
  static containsPoint(t, e, n, r) {
    return this.getBarycoord(t, e, n, r, cn) === null ? !1 : cn.x >= 0 && cn.y >= 0 && cn.x + cn.y <= 1;
  }
  static getInterpolation(t, e, n, r, s, o, a, l) {
    return this.getBarycoord(t, e, n, r, cn) === null ? (l.x = 0, l.y = 0, "z" in l && (l.z = 0), "w" in l && (l.w = 0), null) : (l.setScalar(0), l.addScaledVector(s, cn.x), l.addScaledVector(o, cn.y), l.addScaledVector(a, cn.z), l);
  }
  static getInterpolatedAttribute(t, e, n, r, s, o) {
    return us.setScalar(0), ds.setScalar(0), fs.setScalar(0), us.fromBufferAttribute(t, e), ds.fromBufferAttribute(t, n), fs.fromBufferAttribute(t, r), o.setScalar(0), o.addScaledVector(us, s.x), o.addScaledVector(ds, s.y), o.addScaledVector(fs, s.z), o;
  }
  static isFrontFacing(t, e, n, r) {
    return je.subVectors(n, e), ln.subVectors(t, e), je.cross(ln).dot(r) < 0;
  }
  set(t, e, n) {
    return this.a.copy(t), this.b.copy(e), this.c.copy(n), this;
  }
  setFromPointsAndIndices(t, e, n, r) {
    return this.a.copy(t[e]), this.b.copy(t[n]), this.c.copy(t[r]), this;
  }
  setFromAttributeAndIndices(t, e, n, r) {
    return this.a.fromBufferAttribute(t, e), this.b.fromBufferAttribute(t, n), this.c.fromBufferAttribute(t, r), this;
  }
  clone() {
    return new this.constructor().copy(this);
  }
  copy(t) {
    return this.a.copy(t.a), this.b.copy(t.b), this.c.copy(t.c), this;
  }
  getArea() {
    return je.subVectors(this.c, this.b), ln.subVectors(this.a, this.b), je.cross(ln).length() * 0.5;
  }
  getMidpoint(t) {
    return t.addVectors(this.a, this.b).add(this.c).multiplyScalar(1 / 3);
  }
  getNormal(t) {
    return Be.getNormal(this.a, this.b, this.c, t);
  }
  getPlane(t) {
    return t.setFromCoplanarPoints(this.a, this.b, this.c);
  }
  getBarycoord(t, e) {
    return Be.getBarycoord(t, this.a, this.b, this.c, e);
  }
  getInterpolation(t, e, n, r, s) {
    return Be.getInterpolation(t, this.a, this.b, this.c, e, n, r, s);
  }
  containsPoint(t) {
    return Be.containsPoint(t, this.a, this.b, this.c);
  }
  isFrontFacing(t) {
    return Be.isFrontFacing(this.a, this.b, this.c, t);
  }
  intersectsBox(t) {
    return t.intersectsTriangle(this);
  }
  closestPointToPoint(t, e) {
    const n = this.a, r = this.b, s = this.c;
    let o, a;
    ci.subVectors(r, n), hi.subVectors(s, n), ls.subVectors(t, n);
    const l = ci.dot(ls), h = hi.dot(ls);
    if (l <= 0 && h <= 0)
      return e.copy(n);
    cs.subVectors(t, r);
    const u = ci.dot(cs), f = hi.dot(cs);
    if (u >= 0 && f <= u)
      return e.copy(r);
    const d = l * f - u * h;
    if (d <= 0 && l >= 0 && u <= 0)
      return o = l / (l - u), e.copy(n).addScaledVector(ci, o);
    hs.subVectors(t, s);
    const m = ci.dot(hs), _ = hi.dot(hs);
    if (_ >= 0 && m <= _)
      return e.copy(s);
    const v = m * h - l * _;
    if (v <= 0 && h >= 0 && _ <= 0)
      return a = h / (h - _), e.copy(n).addScaledVector(hi, a);
    const p = u * _ - m * f;
    if (p <= 0 && f - u >= 0 && m - _ >= 0)
      return io.subVectors(s, r), a = (f - u) / (f - u + (m - _)), e.copy(r).addScaledVector(io, a);
    const c = 1 / (p + v + d);
    return o = v * c, a = d * c, e.copy(n).addScaledVector(ci, o).addScaledVector(hi, a);
  }
  equals(t) {
    return t.a.equals(this.a) && t.b.equals(this.b) && t.c.equals(this.c);
  }
}
const vl = {
  aliceblue: 15792383,
  antiquewhite: 16444375,
  aqua: 65535,
  aquamarine: 8388564,
  azure: 15794175,
  beige: 16119260,
  bisque: 16770244,
  black: 0,
  blanchedalmond: 16772045,
  blue: 255,
  blueviolet: 9055202,
  brown: 10824234,
  burlywood: 14596231,
  cadetblue: 6266528,
  chartreuse: 8388352,
  chocolate: 13789470,
  coral: 16744272,
  cornflowerblue: 6591981,
  cornsilk: 16775388,
  crimson: 14423100,
  cyan: 65535,
  darkblue: 139,
  darkcyan: 35723,
  darkgoldenrod: 12092939,
  darkgray: 11119017,
  darkgreen: 25600,
  darkgrey: 11119017,
  darkkhaki: 12433259,
  darkmagenta: 9109643,
  darkolivegreen: 5597999,
  darkorange: 16747520,
  darkorchid: 10040012,
  darkred: 9109504,
  darksalmon: 15308410,
  darkseagreen: 9419919,
  darkslateblue: 4734347,
  darkslategray: 3100495,
  darkslategrey: 3100495,
  darkturquoise: 52945,
  darkviolet: 9699539,
  deeppink: 16716947,
  deepskyblue: 49151,
  dimgray: 6908265,
  dimgrey: 6908265,
  dodgerblue: 2003199,
  firebrick: 11674146,
  floralwhite: 16775920,
  forestgreen: 2263842,
  fuchsia: 16711935,
  gainsboro: 14474460,
  ghostwhite: 16316671,
  gold: 16766720,
  goldenrod: 14329120,
  gray: 8421504,
  green: 32768,
  greenyellow: 11403055,
  grey: 8421504,
  honeydew: 15794160,
  hotpink: 16738740,
  indianred: 13458524,
  indigo: 4915330,
  ivory: 16777200,
  khaki: 15787660,
  lavender: 15132410,
  lavenderblush: 16773365,
  lawngreen: 8190976,
  lemonchiffon: 16775885,
  lightblue: 11393254,
  lightcoral: 15761536,
  lightcyan: 14745599,
  lightgoldenrodyellow: 16448210,
  lightgray: 13882323,
  lightgreen: 9498256,
  lightgrey: 13882323,
  lightpink: 16758465,
  lightsalmon: 16752762,
  lightseagreen: 2142890,
  lightskyblue: 8900346,
  lightslategray: 7833753,
  lightslategrey: 7833753,
  lightsteelblue: 11584734,
  lightyellow: 16777184,
  lime: 65280,
  limegreen: 3329330,
  linen: 16445670,
  magenta: 16711935,
  maroon: 8388608,
  mediumaquamarine: 6737322,
  mediumblue: 205,
  mediumorchid: 12211667,
  mediumpurple: 9662683,
  mediumseagreen: 3978097,
  mediumslateblue: 8087790,
  mediumspringgreen: 64154,
  mediumturquoise: 4772300,
  mediumvioletred: 13047173,
  midnightblue: 1644912,
  mintcream: 16121850,
  mistyrose: 16770273,
  moccasin: 16770229,
  navajowhite: 16768685,
  navy: 128,
  oldlace: 16643558,
  olive: 8421376,
  olivedrab: 7048739,
  orange: 16753920,
  orangered: 16729344,
  orchid: 14315734,
  palegoldenrod: 15657130,
  palegreen: 10025880,
  paleturquoise: 11529966,
  palevioletred: 14381203,
  papayawhip: 16773077,
  peachpuff: 16767673,
  peru: 13468991,
  pink: 16761035,
  plum: 14524637,
  powderblue: 11591910,
  purple: 8388736,
  rebeccapurple: 6697881,
  red: 16711680,
  rosybrown: 12357519,
  royalblue: 4286945,
  saddlebrown: 9127187,
  salmon: 16416882,
  sandybrown: 16032864,
  seagreen: 3050327,
  seashell: 16774638,
  sienna: 10506797,
  silver: 12632256,
  skyblue: 8900331,
  slateblue: 6970061,
  slategray: 7372944,
  slategrey: 7372944,
  snow: 16775930,
  springgreen: 65407,
  steelblue: 4620980,
  tan: 13808780,
  teal: 32896,
  thistle: 14204888,
  tomato: 16737095,
  turquoise: 4251856,
  violet: 15631086,
  wheat: 16113331,
  white: 16777215,
  whitesmoke: 16119285,
  yellow: 16776960,
  yellowgreen: 10145074
}, Tn = { h: 0, s: 0, l: 0 }, hr = { h: 0, s: 0, l: 0 };
function ps(i, t, e) {
  return e < 0 && (e += 1), e > 1 && (e -= 1), e < 1 / 6 ? i + (t - i) * 6 * e : e < 1 / 2 ? t : e < 2 / 3 ? i + (t - i) * 6 * (2 / 3 - e) : i;
}
class Kt {
  constructor(t, e, n) {
    return this.isColor = !0, this.r = 1, this.g = 1, this.b = 1, this.set(t, e, n);
  }
  set(t, e, n) {
    if (e === void 0 && n === void 0) {
      const r = t;
      r && r.isColor ? this.copy(r) : typeof r == "number" ? this.setHex(r) : typeof r == "string" && this.setStyle(r);
    } else
      this.setRGB(t, e, n);
    return this;
  }
  setScalar(t) {
    return this.r = t, this.g = t, this.b = t, this;
  }
  setHex(t, e = Le) {
    return t = Math.floor(t), this.r = (t >> 16 & 255) / 255, this.g = (t >> 8 & 255) / 255, this.b = (t & 255) / 255, Zt.toWorkingColorSpace(this, e), this;
  }
  setRGB(t, e, n, r = Zt.workingColorSpace) {
    return this.r = t, this.g = e, this.b = n, Zt.toWorkingColorSpace(this, r), this;
  }
  setHSL(t, e, n, r = Zt.workingColorSpace) {
    if (t = Ac(t, 1), e = be(e, 0, 1), n = be(n, 0, 1), e === 0)
      this.r = this.g = this.b = n;
    else {
      const s = n <= 0.5 ? n * (1 + e) : n + e - n * e, o = 2 * n - s;
      this.r = ps(o, s, t + 1 / 3), this.g = ps(o, s, t), this.b = ps(o, s, t - 1 / 3);
    }
    return Zt.toWorkingColorSpace(this, r), this;
  }
  setStyle(t, e = Le) {
    function n(s) {
      s !== void 0 && parseFloat(s) < 1 && console.warn("THREE.Color: Alpha component of " + t + " will be ignored.");
    }
    let r;
    if (r = /^(\w+)\(([^\)]*)\)/.exec(t)) {
      let s;
      const o = r[1], a = r[2];
      switch (o) {
        case "rgb":
        case "rgba":
          if (s = /^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))
            return n(s[4]), this.setRGB(
              Math.min(255, parseInt(s[1], 10)) / 255,
              Math.min(255, parseInt(s[2], 10)) / 255,
              Math.min(255, parseInt(s[3], 10)) / 255,
              e
            );
          if (s = /^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))
            return n(s[4]), this.setRGB(
              Math.min(100, parseInt(s[1], 10)) / 100,
              Math.min(100, parseInt(s[2], 10)) / 100,
              Math.min(100, parseInt(s[3], 10)) / 100,
              e
            );
          break;
        case "hsl":
        case "hsla":
          if (s = /^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))
            return n(s[4]), this.setHSL(
              parseFloat(s[1]) / 360,
              parseFloat(s[2]) / 100,
              parseFloat(s[3]) / 100,
              e
            );
          break;
        default:
          console.warn("THREE.Color: Unknown color model " + t);
      }
    } else if (r = /^\#([A-Fa-f\d]+)$/.exec(t)) {
      const s = r[1], o = s.length;
      if (o === 3)
        return this.setRGB(
          parseInt(s.charAt(0), 16) / 15,
          parseInt(s.charAt(1), 16) / 15,
          parseInt(s.charAt(2), 16) / 15,
          e
        );
      if (o === 6)
        return this.setHex(parseInt(s, 16), e);
      console.warn("THREE.Color: Invalid hex color " + t);
    } else if (t && t.length > 0)
      return this.setColorName(t, e);
    return this;
  }
  setColorName(t, e = Le) {
    const n = vl[t.toLowerCase()];
    return n !== void 0 ? this.setHex(n, e) : console.warn("THREE.Color: Unknown color " + t), this;
  }
  clone() {
    return new this.constructor(this.r, this.g, this.b);
  }
  copy(t) {
    return this.r = t.r, this.g = t.g, this.b = t.b, this;
  }
  copySRGBToLinear(t) {
    return this.r = pn(t.r), this.g = pn(t.g), this.b = pn(t.b), this;
  }
  copyLinearToSRGB(t) {
    return this.r = Ai(t.r), this.g = Ai(t.g), this.b = Ai(t.b), this;
  }
  convertSRGBToLinear() {
    return this.copySRGBToLinear(this), this;
  }
  convertLinearToSRGB() {
    return this.copyLinearToSRGB(this), this;
  }
  getHex(t = Le) {
    return Zt.fromWorkingColorSpace(Ee.copy(this), t), Math.round(be(Ee.r * 255, 0, 255)) * 65536 + Math.round(be(Ee.g * 255, 0, 255)) * 256 + Math.round(be(Ee.b * 255, 0, 255));
  }
  getHexString(t = Le) {
    return ("000000" + this.getHex(t).toString(16)).slice(-6);
  }
  getHSL(t, e = Zt.workingColorSpace) {
    Zt.fromWorkingColorSpace(Ee.copy(this), e);
    const n = Ee.r, r = Ee.g, s = Ee.b, o = Math.max(n, r, s), a = Math.min(n, r, s);
    let l, h;
    const u = (a + o) / 2;
    if (a === o)
      l = 0, h = 0;
    else {
      const f = o - a;
      switch (h = u <= 0.5 ? f / (o + a) : f / (2 - o - a), o) {
        case n:
          l = (r - s) / f + (r < s ? 6 : 0);
          break;
        case r:
          l = (s - n) / f + 2;
          break;
        case s:
          l = (n - r) / f + 4;
          break;
      }
      l /= 6;
    }
    return t.h = l, t.s = h, t.l = u, t;
  }
  getRGB(t, e = Zt.workingColorSpace) {
    return Zt.fromWorkingColorSpace(Ee.copy(this), e), t.r = Ee.r, t.g = Ee.g, t.b = Ee.b, t;
  }
  getStyle(t = Le) {
    Zt.fromWorkingColorSpace(Ee.copy(this), t);
    const e = Ee.r, n = Ee.g, r = Ee.b;
    return t !== Le ? `color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})` : `rgb(${Math.round(e * 255)},${Math.round(n * 255)},${Math.round(r * 255)})`;
  }
  offsetHSL(t, e, n) {
    return this.getHSL(Tn), this.setHSL(Tn.h + t, Tn.s + e, Tn.l + n);
  }
  add(t) {
    return this.r += t.r, this.g += t.g, this.b += t.b, this;
  }
  addColors(t, e) {
    return this.r = t.r + e.r, this.g = t.g + e.g, this.b = t.b + e.b, this;
  }
  addScalar(t) {
    return this.r += t, this.g += t, this.b += t, this;
  }
  sub(t) {
    return this.r = Math.max(0, this.r - t.r), this.g = Math.max(0, this.g - t.g), this.b = Math.max(0, this.b - t.b), this;
  }
  multiply(t) {
    return this.r *= t.r, this.g *= t.g, this.b *= t.b, this;
  }
  multiplyScalar(t) {
    return this.r *= t, this.g *= t, this.b *= t, this;
  }
  lerp(t, e) {
    return this.r += (t.r - this.r) * e, this.g += (t.g - this.g) * e, this.b += (t.b - this.b) * e, this;
  }
  lerpColors(t, e, n) {
    return this.r = t.r + (e.r - t.r) * n, this.g = t.g + (e.g - t.g) * n, this.b = t.b + (e.b - t.b) * n, this;
  }
  lerpHSL(t, e) {
    this.getHSL(Tn), t.getHSL(hr);
    const n = $r(Tn.h, hr.h, e), r = $r(Tn.s, hr.s, e), s = $r(Tn.l, hr.l, e);
    return this.setHSL(n, r, s), this;
  }
  setFromVector3(t) {
    return this.r = t.x, this.g = t.y, this.b = t.z, this;
  }
  applyMatrix3(t) {
    const e = this.r, n = this.g, r = this.b, s = t.elements;
    return this.r = s[0] * e + s[3] * n + s[6] * r, this.g = s[1] * e + s[4] * n + s[7] * r, this.b = s[2] * e + s[5] * n + s[8] * r, this;
  }
  equals(t) {
    return t.r === this.r && t.g === this.g && t.b === this.b;
  }
  fromArray(t, e = 0) {
    return this.r = t[e], this.g = t[e + 1], this.b = t[e + 2], this;
  }
  toArray(t = [], e = 0) {
    return t[e] = this.r, t[e + 1] = this.g, t[e + 2] = this.b, t;
  }
  fromBufferAttribute(t, e) {
    return this.r = t.getX(e), this.g = t.getY(e), this.b = t.getZ(e), this;
  }
  toJSON() {
    return this.getHex();
  }
  *[Symbol.iterator]() {
    yield this.r, yield this.g, yield this.b;
  }
}
const Ee = /* @__PURE__ */ new Kt();
Kt.NAMES = vl;
let Wc = 0;
class $n extends Zn {
  static get type() {
    return "Material";
  }
  get type() {
    return this.constructor.type;
  }
  set type(t) {
  }
  constructor() {
    super(), this.isMaterial = !0, Object.defineProperty(this, "id", { value: Wc++ }), this.uuid = Ln(), this.name = "", this.blending = Ti, this.side = Dn, this.vertexColors = !1, this.opacity = 1, this.transparent = !1, this.alphaHash = !1, this.blendSrc = Is, this.blendDst = Us, this.blendEquation = kn, this.blendSrcAlpha = null, this.blendDstAlpha = null, this.blendEquationAlpha = null, this.blendColor = new Kt(0, 0, 0), this.blendAlpha = 0, this.depthFunc = wi, this.depthTest = !0, this.depthWrite = !0, this.stencilWriteMask = 255, this.stencilFunc = Va, this.stencilRef = 0, this.stencilFuncMask = 255, this.stencilFail = ei, this.stencilZFail = ei, this.stencilZPass = ei, this.stencilWrite = !1, this.clippingPlanes = null, this.clipIntersection = !1, this.clipShadows = !1, this.shadowSide = null, this.colorWrite = !0, this.precision = null, this.polygonOffset = !1, this.polygonOffsetFactor = 0, this.polygonOffsetUnits = 0, this.dithering = !1, this.alphaToCoverage = !1, this.premultipliedAlpha = !1, this.forceSinglePass = !1, this.visible = !0, this.toneMapped = !0, this.userData = {}, this.version = 0, this._alphaTest = 0;
  }
  get alphaTest() {
    return this._alphaTest;
  }
  set alphaTest(t) {
    this._alphaTest > 0 != t > 0 && this.version++, this._alphaTest = t;
  }
  // onBeforeRender and onBeforeCompile only supported in WebGLRenderer
  onBeforeRender() {
  }
  onBeforeCompile() {
  }
  customProgramCacheKey() {
    return this.onBeforeCompile.toString();
  }
  setValues(t) {
    if (t !== void 0)
      for (const e in t) {
        const n = t[e];
        if (n === void 0) {
          console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);
          continue;
        }
        const r = this[e];
        if (r === void 0) {
          console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);
          continue;
        }
        r && r.isColor ? r.set(n) : r && r.isVector3 && n && n.isVector3 ? r.copy(n) : this[e] = n;
      }
  }
  toJSON(t) {
    const e = t === void 0 || typeof t == "string";
    e && (t = {
      textures: {},
      images: {}
    });
    const n = {
      metadata: {
        version: 4.6,
        type: "Material",
        generator: "Material.toJSON"
      }
    };
    n.uuid = this.uuid, n.type = this.type, this.name !== "" && (n.name = this.name), this.color && this.color.isColor && (n.color = this.color.getHex()), this.roughness !== void 0 && (n.roughness = this.roughness), this.metalness !== void 0 && (n.metalness = this.metalness), this.sheen !== void 0 && (n.sheen = this.sheen), this.sheenColor && this.sheenColor.isColor && (n.sheenColor = this.sheenColor.getHex()), this.sheenRoughness !== void 0 && (n.sheenRoughness = this.sheenRoughness), this.emissive && this.emissive.isColor && (n.emissive = this.emissive.getHex()), this.emissiveIntensity !== void 0 && this.emissiveIntensity !== 1 && (n.emissiveIntensity = this.emissiveIntensity), this.specular && this.specular.isColor && (n.specular = this.specular.getHex()), this.specularIntensity !== void 0 && (n.specularIntensity = this.specularIntensity), this.specularColor && this.specularColor.isColor && (n.specularColor = this.specularColor.getHex()), this.shininess !== void 0 && (n.shininess = this.shininess), this.clearcoat !== void 0 && (n.clearcoat = this.clearcoat), this.clearcoatRoughness !== void 0 && (n.clearcoatRoughness = this.clearcoatRoughness), this.clearcoatMap && this.clearcoatMap.isTexture && (n.clearcoatMap = this.clearcoatMap.toJSON(t).uuid), this.clearcoatRoughnessMap && this.clearcoatRoughnessMap.isTexture && (n.clearcoatRoughnessMap = this.clearcoatRoughnessMap.toJSON(t).uuid), this.clearcoatNormalMap && this.clearcoatNormalMap.isTexture && (n.clearcoatNormalMap = this.clearcoatNormalMap.toJSON(t).uuid, n.clearcoatNormalScale = this.clearcoatNormalScale.toArray()), this.dispersion !== void 0 && (n.dispersion = this.dispersion), this.iridescence !== void 0 && (n.iridescence = this.iridescence), this.iridescenceIOR !== void 0 && (n.iridescenceIOR = this.iridescenceIOR), this.iridescenceThicknessRange !== void 0 && (n.iridescenceThicknessRange = this.iridescenceThicknessRange), this.iridescenceMap && this.iridescenceMap.isTexture && (n.iridescenceMap = this.iridescenceMap.toJSON(t).uuid), this.iridescenceThicknessMap && this.iridescenceThicknessMap.isTexture && (n.iridescenceThicknessMap = this.iridescenceThicknessMap.toJSON(t).uuid), this.anisotropy !== void 0 && (n.anisotropy = this.anisotropy), this.anisotropyRotation !== void 0 && (n.anisotropyRotation = this.anisotropyRotation), this.anisotropyMap && this.anisotropyMap.isTexture && (n.anisotropyMap = this.anisotropyMap.toJSON(t).uuid), this.map && this.map.isTexture && (n.map = this.map.toJSON(t).uuid), this.matcap && this.matcap.isTexture && (n.matcap = this.matcap.toJSON(t).uuid), this.alphaMap && this.alphaMap.isTexture && (n.alphaMap = this.alphaMap.toJSON(t).uuid), this.lightMap && this.lightMap.isTexture && (n.lightMap = this.lightMap.toJSON(t).uuid, n.lightMapIntensity = this.lightMapIntensity), this.aoMap && this.aoMap.isTexture && (n.aoMap = this.aoMap.toJSON(t).uuid, n.aoMapIntensity = this.aoMapIntensity), this.bumpMap && this.bumpMap.isTexture && (n.bumpMap = this.bumpMap.toJSON(t).uuid, n.bumpScale = this.bumpScale), this.normalMap && this.normalMap.isTexture && (n.normalMap = this.normalMap.toJSON(t).uuid, n.normalMapType = this.normalMapType, n.normalScale = this.normalScale.toArray()), this.displacementMap && this.displacementMap.isTexture && (n.displacementMap = this.displacementMap.toJSON(t).uuid, n.displacementScale = this.displacementScale, n.displacementBias = this.displacementBias), this.roughnessMap && this.roughnessMap.isTexture && (n.roughnessMap = this.roughnessMap.toJSON(t).uuid), this.metalnessMap && this.metalnessMap.isTexture && (n.metalnessMap = this.metalnessMap.toJSON(t).uuid), this.emissiveMap && this.emissiveMap.isTexture && (n.emissiveMap = this.emissiveMap.toJSON(t).uuid), this.specularMap && this.specularMap.isTexture && (n.specularMap = this.specularMap.toJSON(t).uuid), this.specularIntensityMap && this.specularIntensityMap.isTexture && (n.specularIntensityMap = this.specularIntensityMap.toJSON(t).uuid), this.specularColorMap && this.specularColorMap.isTexture && (n.specularColorMap = this.specularColorMap.toJSON(t).uuid), this.envMap && this.envMap.isTexture && (n.envMap = this.envMap.toJSON(t).uuid, this.combine !== void 0 && (n.combine = this.combine)), this.envMapRotation !== void 0 && (n.envMapRotation = this.envMapRotation.toArray()), this.envMapIntensity !== void 0 && (n.envMapIntensity = this.envMapIntensity), this.reflectivity !== void 0 && (n.reflectivity = this.reflectivity), this.refractionRatio !== void 0 && (n.refractionRatio = this.refractionRatio), this.gradientMap && this.gradientMap.isTexture && (n.gradientMap = this.gradientMap.toJSON(t).uuid), this.transmission !== void 0 && (n.transmission = this.transmission), this.transmissionMap && this.transmissionMap.isTexture && (n.transmissionMap = this.transmissionMap.toJSON(t).uuid), this.thickness !== void 0 && (n.thickness = this.thickness), this.thicknessMap && this.thicknessMap.isTexture && (n.thicknessMap = this.thicknessMap.toJSON(t).uuid), this.attenuationDistance !== void 0 && this.attenuationDistance !== 1 / 0 && (n.attenuationDistance = this.attenuationDistance), this.attenuationColor !== void 0 && (n.attenuationColor = this.attenuationColor.getHex()), this.size !== void 0 && (n.size = this.size), this.shadowSide !== null && (n.shadowSide = this.shadowSide), this.sizeAttenuation !== void 0 && (n.sizeAttenuation = this.sizeAttenuation), this.blending !== Ti && (n.blending = this.blending), this.side !== Dn && (n.side = this.side), this.vertexColors === !0 && (n.vertexColors = !0), this.opacity < 1 && (n.opacity = this.opacity), this.transparent === !0 && (n.transparent = !0), this.blendSrc !== Is && (n.blendSrc = this.blendSrc), this.blendDst !== Us && (n.blendDst = this.blendDst), this.blendEquation !== kn && (n.blendEquation = this.blendEquation), this.blendSrcAlpha !== null && (n.blendSrcAlpha = this.blendSrcAlpha), this.blendDstAlpha !== null && (n.blendDstAlpha = this.blendDstAlpha), this.blendEquationAlpha !== null && (n.blendEquationAlpha = this.blendEquationAlpha), this.blendColor && this.blendColor.isColor && (n.blendColor = this.blendColor.getHex()), this.blendAlpha !== 0 && (n.blendAlpha = this.blendAlpha), this.depthFunc !== wi && (n.depthFunc = this.depthFunc), this.depthTest === !1 && (n.depthTest = this.depthTest), this.depthWrite === !1 && (n.depthWrite = this.depthWrite), this.colorWrite === !1 && (n.colorWrite = this.colorWrite), this.stencilWriteMask !== 255 && (n.stencilWriteMask = this.stencilWriteMask), this.stencilFunc !== Va && (n.stencilFunc = this.stencilFunc), this.stencilRef !== 0 && (n.stencilRef = this.stencilRef), this.stencilFuncMask !== 255 && (n.stencilFuncMask = this.stencilFuncMask), this.stencilFail !== ei && (n.stencilFail = this.stencilFail), this.stencilZFail !== ei && (n.stencilZFail = this.stencilZFail), this.stencilZPass !== ei && (n.stencilZPass = this.stencilZPass), this.stencilWrite === !0 && (n.stencilWrite = this.stencilWrite), this.rotation !== void 0 && this.rotation !== 0 && (n.rotation = this.rotation), this.polygonOffset === !0 && (n.polygonOffset = !0), this.polygonOffsetFactor !== 0 && (n.polygonOffsetFactor = this.polygonOffsetFactor), this.polygonOffsetUnits !== 0 && (n.polygonOffsetUnits = this.polygonOffsetUnits), this.linewidth !== void 0 && this.linewidth !== 1 && (n.linewidth = this.linewidth), this.dashSize !== void 0 && (n.dashSize = this.dashSize), this.gapSize !== void 0 && (n.gapSize = this.gapSize), this.scale !== void 0 && (n.scale = this.scale), this.dithering === !0 && (n.dithering = !0), this.alphaTest > 0 && (n.alphaTest = this.alphaTest), this.alphaHash === !0 && (n.alphaHash = !0), this.alphaToCoverage === !0 && (n.alphaToCoverage = !0), this.premultipliedAlpha === !0 && (n.premultipliedAlpha = !0), this.forceSinglePass === !0 && (n.forceSinglePass = !0), this.wireframe === !0 && (n.wireframe = !0), this.wireframeLinewidth > 1 && (n.wireframeLinewidth = this.wireframeLinewidth), this.wireframeLinecap !== "round" && (n.wireframeLinecap = this.wireframeLinecap), this.wireframeLinejoin !== "round" && (n.wireframeLinejoin = this.wireframeLinejoin), this.flatShading === !0 && (n.flatShading = !0), this.visible === !1 && (n.visible = !1), this.toneMapped === !1 && (n.toneMapped = !1), this.fog === !1 && (n.fog = !1), Object.keys(this.userData).length > 0 && (n.userData = this.userData);
    function r(s) {
      const o = [];
      for (const a in s) {
        const l = s[a];
        delete l.metadata, o.push(l);
      }
      return o;
    }
    if (e) {
      const s = r(t.textures), o = r(t.images);
      s.length > 0 && (n.textures = s), o.length > 0 && (n.images = o);
    }
    return n;
  }
  clone() {
    return new this.constructor().copy(this);
  }
  copy(t) {
    this.name = t.name, this.blending = t.blending, this.side = t.side, this.vertexColors = t.vertexColors, this.opacity = t.opacity, this.transparent = t.transparent, this.blendSrc = t.blendSrc, this.blendDst = t.blendDst, this.blendEquation = t.blendEquation, this.blendSrcAlpha = t.blendSrcAlpha, this.blendDstAlpha = t.blendDstAlpha, this.blendEquationAlpha = t.blendEquationAlpha, this.blendColor.copy(t.blendColor), this.blendAlpha = t.blendAlpha, this.depthFunc = t.depthFunc, this.depthTest = t.depthTest, this.depthWrite = t.depthWrite, this.stencilWriteMask = t.stencilWriteMask, this.stencilFunc = t.stencilFunc, this.stencilRef = t.stencilRef, this.stencilFuncMask = t.stencilFuncMask, this.stencilFail = t.stencilFail, this.stencilZFail = t.stencilZFail, this.stencilZPass = t.stencilZPass, this.stencilWrite = t.stencilWrite;
    const e = t.clippingPlanes;
    let n = null;
    if (e !== null) {
      const r = e.length;
      n = new Array(r);
      for (let s = 0; s !== r; ++s)
        n[s] = e[s].clone();
    }
    return this.clippingPlanes = n, this.clipIntersection = t.clipIntersection, this.clipShadows = t.clipShadows, this.shadowSide = t.shadowSide, this.colorWrite = t.colorWrite, this.precision = t.precision, this.polygonOffset = t.polygonOffset, this.polygonOffsetFactor = t.polygonOffsetFactor, this.polygonOffsetUnits = t.polygonOffsetUnits, this.dithering = t.dithering, this.alphaTest = t.alphaTest, this.alphaHash = t.alphaHash, this.alphaToCoverage = t.alphaToCoverage, this.premultipliedAlpha = t.premultipliedAlpha, this.forceSinglePass = t.forceSinglePass, this.visible = t.visible, this.toneMapped = t.toneMapped, this.userData = JSON.parse(JSON.stringify(t.userData)), this;
  }
  dispose() {
    this.dispatchEvent({ type: "dispose" });
  }
  set needsUpdate(t) {
    t === !0 && this.version++;
  }
  onBuild() {
    console.warn("Material: onBuild() has been removed.");
  }
}
class Zi extends $n {
  static get type() {
    return "MeshBasicMaterial";
  }
  constructor(t) {
    super(), this.isMeshBasicMaterial = !0, this.color = new Kt(16777215), this.map = null, this.lightMap = null, this.lightMapIntensity = 1, this.aoMap = null, this.aoMapIntensity = 1, this.specularMap = null, this.alphaMap = null, this.envMap = null, this.envMapRotation = new nn(), this.combine = el, this.reflectivity = 1, this.refractionRatio = 0.98, this.wireframe = !1, this.wireframeLinewidth = 1, this.wireframeLinecap = "round", this.wireframeLinejoin = "round", this.fog = !0, this.setValues(t);
  }
  copy(t) {
    return super.copy(t), this.color.copy(t.color), this.map = t.map, this.lightMap = t.lightMap, this.lightMapIntensity = t.lightMapIntensity, this.aoMap = t.aoMap, this.aoMapIntensity = t.aoMapIntensity, this.specularMap = t.specularMap, this.alphaMap = t.alphaMap, this.envMap = t.envMap, this.envMapRotation.copy(t.envMapRotation), this.combine = t.combine, this.reflectivity = t.reflectivity, this.refractionRatio = t.refractionRatio, this.wireframe = t.wireframe, this.wireframeLinewidth = t.wireframeLinewidth, this.wireframeLinecap = t.wireframeLinecap, this.wireframeLinejoin = t.wireframeLinejoin, this.fog = t.fog, this;
  }
}
const he = /* @__PURE__ */ new U(), ur = /* @__PURE__ */ new Rt();
class Ae {
  constructor(t, e, n = !1) {
    if (Array.isArray(t))
      throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");
    this.isBufferAttribute = !0, this.name = "", this.array = t, this.itemSize = e, this.count = t !== void 0 ? t.length / e : 0, this.normalized = n, this.usage = va, this.updateRanges = [], this.gpuType = dn, this.version = 0;
  }
  onUploadCallback() {
  }
  set needsUpdate(t) {
    t === !0 && this.version++;
  }
  setUsage(t) {
    return this.usage = t, this;
  }
  addUpdateRange(t, e) {
    this.updateRanges.push({ start: t, count: e });
  }
  clearUpdateRanges() {
    this.updateRanges.length = 0;
  }
  copy(t) {
    return this.name = t.name, this.array = new t.array.constructor(t.array), this.itemSize = t.itemSize, this.count = t.count, this.normalized = t.normalized, this.usage = t.usage, this.gpuType = t.gpuType, this;
  }
  copyAt(t, e, n) {
    t *= this.itemSize, n *= e.itemSize;
    for (let r = 0, s = this.itemSize; r < s; r++)
      this.array[t + r] = e.array[n + r];
    return this;
  }
  copyArray(t) {
    return this.array.set(t), this;
  }
  applyMatrix3(t) {
    if (this.itemSize === 2)
      for (let e = 0, n = this.count; e < n; e++)
        ur.fromBufferAttribute(this, e), ur.applyMatrix3(t), this.setXY(e, ur.x, ur.y);
    else if (this.itemSize === 3)
      for (let e = 0, n = this.count; e < n; e++)
        he.fromBufferAttribute(this, e), he.applyMatrix3(t), this.setXYZ(e, he.x, he.y, he.z);
    return this;
  }
  applyMatrix4(t) {
    for (let e = 0, n = this.count; e < n; e++)
      he.fromBufferAttribute(this, e), he.applyMatrix4(t), this.setXYZ(e, he.x, he.y, he.z);
    return this;
  }
  applyNormalMatrix(t) {
    for (let e = 0, n = this.count; e < n; e++)
      he.fromBufferAttribute(this, e), he.applyNormalMatrix(t), this.setXYZ(e, he.x, he.y, he.z);
    return this;
  }
  transformDirection(t) {
    for (let e = 0, n = this.count; e < n; e++)
      he.fromBufferAttribute(this, e), he.transformDirection(t), this.setXYZ(e, he.x, he.y, he.z);
    return this;
  }
  set(t, e = 0) {
    return this.array.set(t, e), this;
  }
  getComponent(t, e) {
    let n = this.array[t * this.itemSize + e];
    return this.normalized && (n = en(n, this.array)), n;
  }
  setComponent(t, e, n) {
    return this.normalized && (n = ne(n, this.array)), this.array[t * this.itemSize + e] = n, this;
  }
  getX(t) {
    let e = this.array[t * this.itemSize];
    return this.normalized && (e = en(e, this.array)), e;
  }
  setX(t, e) {
    return this.normalized && (e = ne(e, this.array)), this.array[t * this.itemSize] = e, this;
  }
  getY(t) {
    let e = this.array[t * this.itemSize + 1];
    return this.normalized && (e = en(e, this.array)), e;
  }
  setY(t, e) {
    return this.normalized && (e = ne(e, this.array)), this.array[t * this.itemSize + 1] = e, this;
  }
  getZ(t) {
    let e = this.array[t * this.itemSize + 2];
    return this.normalized && (e = en(e, this.array)), e;
  }
  setZ(t, e) {
    return this.normalized && (e = ne(e, this.array)), this.array[t * this.itemSize + 2] = e, this;
  }
  getW(t) {
    let e = this.array[t * this.itemSize + 3];
    return this.normalized && (e = en(e, this.array)), e;
  }
  setW(t, e) {
    return this.normalized && (e = ne(e, this.array)), this.array[t * this.itemSize + 3] = e, this;
  }
  setXY(t, e, n) {
    return t *= this.itemSize, this.normalized && (e = ne(e, this.array), n = ne(n, this.array)), this.array[t + 0] = e, this.array[t + 1] = n, this;
  }
  setXYZ(t, e, n, r) {
    return t *= this.itemSize, this.normalized && (e = ne(e, this.array), n = ne(n, this.array), r = ne(r, this.array)), this.array[t + 0] = e, this.array[t + 1] = n, this.array[t + 2] = r, this;
  }
  setXYZW(t, e, n, r, s) {
    return t *= this.itemSize, this.normalized && (e = ne(e, this.array), n = ne(n, this.array), r = ne(r, this.array), s = ne(s, this.array)), this.array[t + 0] = e, this.array[t + 1] = n, this.array[t + 2] = r, this.array[t + 3] = s, this;
  }
  onUpload(t) {
    return this.onUploadCallback = t, this;
  }
  clone() {
    return new this.constructor(this.array, this.itemSize).copy(this);
  }
  toJSON() {
    const t = {
      itemSize: this.itemSize,
      type: this.array.constructor.name,
      array: Array.from(this.array),
      normalized: this.normalized
    };
    return this.name !== "" && (t.name = this.name), this.usage !== va && (t.usage = this.usage), t;
  }
}
class xl extends Ae {
  constructor(t, e, n) {
    super(new Uint16Array(t), e, n);
  }
}
class Ml extends Ae {
  constructor(t, e, n) {
    super(new Uint32Array(t), e, n);
  }
}
class Re extends Ae {
  constructor(t, e, n) {
    super(new Float32Array(t), e, n);
  }
}
let Xc = 0;
const He = /* @__PURE__ */ new se(), ms = /* @__PURE__ */ new pe(), ui = /* @__PURE__ */ new U(), Fe = /* @__PURE__ */ new Qi(), Vi = /* @__PURE__ */ new Qi(), ve = /* @__PURE__ */ new U();
class xe extends Zn {
  constructor() {
    super(), this.isBufferGeometry = !0, Object.defineProperty(this, "id", { value: Xc++ }), this.uuid = Ln(), this.name = "", this.type = "BufferGeometry", this.index = null, this.indirect = null, this.attributes = {}, this.morphAttributes = {}, this.morphTargetsRelative = !1, this.groups = [], this.boundingBox = null, this.boundingSphere = null, this.drawRange = { start: 0, count: 1 / 0 }, this.userData = {};
  }
  getIndex() {
    return this.index;
  }
  setIndex(t) {
    return Array.isArray(t) ? this.index = new (ml(t) ? Ml : xl)(t, 1) : this.index = t, this;
  }
  setIndirect(t) {
    return this.indirect = t, this;
  }
  getIndirect() {
    return this.indirect;
  }
  getAttribute(t) {
    return this.attributes[t];
  }
  setAttribute(t, e) {
    return this.attributes[t] = e, this;
  }
  deleteAttribute(t) {
    return delete this.attributes[t], this;
  }
  hasAttribute(t) {
    return this.attributes[t] !== void 0;
  }
  addGroup(t, e, n = 0) {
    this.groups.push({
      start: t,
      count: e,
      materialIndex: n
    });
  }
  clearGroups() {
    this.groups = [];
  }
  setDrawRange(t, e) {
    this.drawRange.start = t, this.drawRange.count = e;
  }
  applyMatrix4(t) {
    const e = this.attributes.position;
    e !== void 0 && (e.applyMatrix4(t), e.needsUpdate = !0);
    const n = this.attributes.normal;
    if (n !== void 0) {
      const s = new zt().getNormalMatrix(t);
      n.applyNormalMatrix(s), n.needsUpdate = !0;
    }
    const r = this.attributes.tangent;
    return r !== void 0 && (r.transformDirection(t), r.needsUpdate = !0), this.boundingBox !== null && this.computeBoundingBox(), this.boundingSphere !== null && this.computeBoundingSphere(), this;
  }
  applyQuaternion(t) {
    return He.makeRotationFromQuaternion(t), this.applyMatrix4(He), this;
  }
  rotateX(t) {
    return He.makeRotationX(t), this.applyMatrix4(He), this;
  }
  rotateY(t) {
    return He.makeRotationY(t), this.applyMatrix4(He), this;
  }
  rotateZ(t) {
    return He.makeRotationZ(t), this.applyMatrix4(He), this;
  }
  translate(t, e, n) {
    return He.makeTranslation(t, e, n), this.applyMatrix4(He), this;
  }
  scale(t, e, n) {
    return He.makeScale(t, e, n), this.applyMatrix4(He), this;
  }
  lookAt(t) {
    return ms.lookAt(t), ms.updateMatrix(), this.applyMatrix4(ms.matrix), this;
  }
  center() {
    return this.computeBoundingBox(), this.boundingBox.getCenter(ui).negate(), this.translate(ui.x, ui.y, ui.z), this;
  }
  setFromPoints(t) {
    const e = this.getAttribute("position");
    if (e === void 0) {
      const n = [];
      for (let r = 0, s = t.length; r < s; r++) {
        const o = t[r];
        n.push(o.x, o.y, o.z || 0);
      }
      this.setAttribute("position", new Re(n, 3));
    } else {
      for (let n = 0, r = e.count; n < r; n++) {
        const s = t[n];
        e.setXYZ(n, s.x, s.y, s.z || 0);
      }
      t.length > e.count && console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."), e.needsUpdate = !0;
    }
    return this;
  }
  computeBoundingBox() {
    this.boundingBox === null && (this.boundingBox = new Qi());
    const t = this.attributes.position, e = this.morphAttributes.position;
    if (t && t.isGLBufferAttribute) {
      console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.", this), this.boundingBox.set(
        new U(-1 / 0, -1 / 0, -1 / 0),
        new U(1 / 0, 1 / 0, 1 / 0)
      );
      return;
    }
    if (t !== void 0) {
      if (this.boundingBox.setFromBufferAttribute(t), e)
        for (let n = 0, r = e.length; n < r; n++) {
          const s = e[n];
          Fe.setFromBufferAttribute(s), this.morphTargetsRelative ? (ve.addVectors(this.boundingBox.min, Fe.min), this.boundingBox.expandByPoint(ve), ve.addVectors(this.boundingBox.max, Fe.max), this.boundingBox.expandByPoint(ve)) : (this.boundingBox.expandByPoint(Fe.min), this.boundingBox.expandByPoint(Fe.max));
        }
    } else
      this.boundingBox.makeEmpty();
    (isNaN(this.boundingBox.min.x) || isNaN(this.boundingBox.min.y) || isNaN(this.boundingBox.min.z)) && console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.', this);
  }
  computeBoundingSphere() {
    this.boundingSphere === null && (this.boundingSphere = new Yr());
    const t = this.attributes.position, e = this.morphAttributes.position;
    if (t && t.isGLBufferAttribute) {
      console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.", this), this.boundingSphere.set(new U(), 1 / 0);
      return;
    }
    if (t) {
      const n = this.boundingSphere.center;
      if (Fe.setFromBufferAttribute(t), e)
        for (let s = 0, o = e.length; s < o; s++) {
          const a = e[s];
          Vi.setFromBufferAttribute(a), this.morphTargetsRelative ? (ve.addVectors(Fe.min, Vi.min), Fe.expandByPoint(ve), ve.addVectors(Fe.max, Vi.max), Fe.expandByPoint(ve)) : (Fe.expandByPoint(Vi.min), Fe.expandByPoint(Vi.max));
        }
      Fe.getCenter(n);
      let r = 0;
      for (let s = 0, o = t.count; s < o; s++)
        ve.fromBufferAttribute(t, s), r = Math.max(r, n.distanceToSquared(ve));
      if (e)
        for (let s = 0, o = e.length; s < o; s++) {
          const a = e[s], l = this.morphTargetsRelative;
          for (let h = 0, u = a.count; h < u; h++)
            ve.fromBufferAttribute(a, h), l && (ui.fromBufferAttribute(t, h), ve.add(ui)), r = Math.max(r, n.distanceToSquared(ve));
        }
      this.boundingSphere.radius = Math.sqrt(r), isNaN(this.boundingSphere.radius) && console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.', this);
    }
  }
  computeTangents() {
    const t = this.index, e = this.attributes;
    if (t === null || e.position === void 0 || e.normal === void 0 || e.uv === void 0) {
      console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");
      return;
    }
    const n = e.position, r = e.normal, s = e.uv;
    this.hasAttribute("tangent") === !1 && this.setAttribute("tangent", new Ae(new Float32Array(4 * n.count), 4));
    const o = this.getAttribute("tangent"), a = [], l = [];
    for (let I = 0; I < n.count; I++)
      a[I] = new U(), l[I] = new U();
    const h = new U(), u = new U(), f = new U(), d = new Rt(), m = new Rt(), _ = new Rt(), v = new U(), p = new U();
    function c(I, S, M) {
      h.fromBufferAttribute(n, I), u.fromBufferAttribute(n, S), f.fromBufferAttribute(n, M), d.fromBufferAttribute(s, I), m.fromBufferAttribute(s, S), _.fromBufferAttribute(s, M), u.sub(h), f.sub(h), m.sub(d), _.sub(d);
      const C = 1 / (m.x * _.y - _.x * m.y);
      isFinite(C) && (v.copy(u).multiplyScalar(_.y).addScaledVector(f, -m.y).multiplyScalar(C), p.copy(f).multiplyScalar(m.x).addScaledVector(u, -_.x).multiplyScalar(C), a[I].add(v), a[S].add(v), a[M].add(v), l[I].add(p), l[S].add(p), l[M].add(p));
    }
    let A = this.groups;
    A.length === 0 && (A = [{
      start: 0,
      count: t.count
    }]);
    for (let I = 0, S = A.length; I < S; ++I) {
      const M = A[I], C = M.start, X = M.count;
      for (let z = C, K = C + X; z < K; z += 3)
        c(
          t.getX(z + 0),
          t.getX(z + 1),
          t.getX(z + 2)
        );
    }
    const b = new U(), E = new U(), B = new U(), L = new U();
    function w(I) {
      B.fromBufferAttribute(r, I), L.copy(B);
      const S = a[I];
      b.copy(S), b.sub(B.multiplyScalar(B.dot(S))).normalize(), E.crossVectors(L, S);
      const C = E.dot(l[I]) < 0 ? -1 : 1;
      o.setXYZW(I, b.x, b.y, b.z, C);
    }
    for (let I = 0, S = A.length; I < S; ++I) {
      const M = A[I], C = M.start, X = M.count;
      for (let z = C, K = C + X; z < K; z += 3)
        w(t.getX(z + 0)), w(t.getX(z + 1)), w(t.getX(z + 2));
    }
  }
  computeVertexNormals() {
    const t = this.index, e = this.getAttribute("position");
    if (e !== void 0) {
      let n = this.getAttribute("normal");
      if (n === void 0)
        n = new Ae(new Float32Array(e.count * 3), 3), this.setAttribute("normal", n);
      else
        for (let d = 0, m = n.count; d < m; d++)
          n.setXYZ(d, 0, 0, 0);
      const r = new U(), s = new U(), o = new U(), a = new U(), l = new U(), h = new U(), u = new U(), f = new U();
      if (t)
        for (let d = 0, m = t.count; d < m; d += 3) {
          const _ = t.getX(d + 0), v = t.getX(d + 1), p = t.getX(d + 2);
          r.fromBufferAttribute(e, _), s.fromBufferAttribute(e, v), o.fromBufferAttribute(e, p), u.subVectors(o, s), f.subVectors(r, s), u.cross(f), a.fromBufferAttribute(n, _), l.fromBufferAttribute(n, v), h.fromBufferAttribute(n, p), a.add(u), l.add(u), h.add(u), n.setXYZ(_, a.x, a.y, a.z), n.setXYZ(v, l.x, l.y, l.z), n.setXYZ(p, h.x, h.y, h.z);
        }
      else
        for (let d = 0, m = e.count; d < m; d += 3)
          r.fromBufferAttribute(e, d + 0), s.fromBufferAttribute(e, d + 1), o.fromBufferAttribute(e, d + 2), u.subVectors(o, s), f.subVectors(r, s), u.cross(f), n.setXYZ(d + 0, u.x, u.y, u.z), n.setXYZ(d + 1, u.x, u.y, u.z), n.setXYZ(d + 2, u.x, u.y, u.z);
      this.normalizeNormals(), n.needsUpdate = !0;
    }
  }
  normalizeNormals() {
    const t = this.attributes.normal;
    for (let e = 0, n = t.count; e < n; e++)
      ve.fromBufferAttribute(t, e), ve.normalize(), t.setXYZ(e, ve.x, ve.y, ve.z);
  }
  toNonIndexed() {
    function t(a, l) {
      const h = a.array, u = a.itemSize, f = a.normalized, d = new h.constructor(l.length * u);
      let m = 0, _ = 0;
      for (let v = 0, p = l.length; v < p; v++) {
        a.isInterleavedBufferAttribute ? m = l[v] * a.data.stride + a.offset : m = l[v] * u;
        for (let c = 0; c < u; c++)
          d[_++] = h[m++];
      }
      return new Ae(d, u, f);
    }
    if (this.index === null)
      return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."), this;
    const e = new xe(), n = this.index.array, r = this.attributes;
    for (const a in r) {
      const l = r[a], h = t(l, n);
      e.setAttribute(a, h);
    }
    const s = this.morphAttributes;
    for (const a in s) {
      const l = [], h = s[a];
      for (let u = 0, f = h.length; u < f; u++) {
        const d = h[u], m = t(d, n);
        l.push(m);
      }
      e.morphAttributes[a] = l;
    }
    e.morphTargetsRelative = this.morphTargetsRelative;
    const o = this.groups;
    for (let a = 0, l = o.length; a < l; a++) {
      const h = o[a];
      e.addGroup(h.start, h.count, h.materialIndex);
    }
    return e;
  }
  toJSON() {
    const t = {
      metadata: {
        version: 4.6,
        type: "BufferGeometry",
        generator: "BufferGeometry.toJSON"
      }
    };
    if (t.uuid = this.uuid, t.type = this.type, this.name !== "" && (t.name = this.name), Object.keys(this.userData).length > 0 && (t.userData = this.userData), this.parameters !== void 0) {
      const l = this.parameters;
      for (const h in l)
        l[h] !== void 0 && (t[h] = l[h]);
      return t;
    }
    t.data = { attributes: {} };
    const e = this.index;
    e !== null && (t.data.index = {
      type: e.array.constructor.name,
      array: Array.prototype.slice.call(e.array)
    });
    const n = this.attributes;
    for (const l in n) {
      const h = n[l];
      t.data.attributes[l] = h.toJSON(t.data);
    }
    const r = {};
    let s = !1;
    for (const l in this.morphAttributes) {
      const h = this.morphAttributes[l], u = [];
      for (let f = 0, d = h.length; f < d; f++) {
        const m = h[f];
        u.push(m.toJSON(t.data));
      }
      u.length > 0 && (r[l] = u, s = !0);
    }
    s && (t.data.morphAttributes = r, t.data.morphTargetsRelative = this.morphTargetsRelative);
    const o = this.groups;
    o.length > 0 && (t.data.groups = JSON.parse(JSON.stringify(o)));
    const a = this.boundingSphere;
    return a !== null && (t.data.boundingSphere = {
      center: a.center.toArray(),
      radius: a.radius
    }), t;
  }
  clone() {
    return new this.constructor().copy(this);
  }
  copy(t) {
    this.index = null, this.attributes = {}, this.morphAttributes = {}, this.groups = [], this.boundingBox = null, this.boundingSphere = null;
    const e = {};
    this.name = t.name;
    const n = t.index;
    n !== null && this.setIndex(n.clone(e));
    const r = t.attributes;
    for (const h in r) {
      const u = r[h];
      this.setAttribute(h, u.clone(e));
    }
    const s = t.morphAttributes;
    for (const h in s) {
      const u = [], f = s[h];
      for (let d = 0, m = f.length; d < m; d++)
        u.push(f[d].clone(e));
      this.morphAttributes[h] = u;
    }
    this.morphTargetsRelative = t.morphTargetsRelative;
    const o = t.groups;
    for (let h = 0, u = o.length; h < u; h++) {
      const f = o[h];
      this.addGroup(f.start, f.count, f.materialIndex);
    }
    const a = t.boundingBox;
    a !== null && (this.boundingBox = a.clone());
    const l = t.boundingSphere;
    return l !== null && (this.boundingSphere = l.clone()), this.drawRange.start = t.drawRange.start, this.drawRange.count = t.drawRange.count, this.userData = t.userData, this;
  }
  dispose() {
    this.dispatchEvent({ type: "dispose" });
  }
}
const ro = /* @__PURE__ */ new se(), Bn = /* @__PURE__ */ new qr(), dr = /* @__PURE__ */ new Yr(), so = /* @__PURE__ */ new U(), fr = /* @__PURE__ */ new U(), pr = /* @__PURE__ */ new U(), mr = /* @__PURE__ */ new U(), _s = /* @__PURE__ */ new U(), _r = /* @__PURE__ */ new U(), ao = /* @__PURE__ */ new U(), gr = /* @__PURE__ */ new U();
class De extends pe {
  constructor(t = new xe(), e = new Zi()) {
    super(), this.isMesh = !0, this.type = "Mesh", this.geometry = t, this.material = e, this.updateMorphTargets();
  }
  copy(t, e) {
    return super.copy(t, e), t.morphTargetInfluences !== void 0 && (this.morphTargetInfluences = t.morphTargetInfluences.slice()), t.morphTargetDictionary !== void 0 && (this.morphTargetDictionary = Object.assign({}, t.morphTargetDictionary)), this.material = Array.isArray(t.material) ? t.material.slice() : t.material, this.geometry = t.geometry, this;
  }
  updateMorphTargets() {
    const e = this.geometry.morphAttributes, n = Object.keys(e);
    if (n.length > 0) {
      const r = e[n[0]];
      if (r !== void 0) {
        this.morphTargetInfluences = [], this.morphTargetDictionary = {};
        for (let s = 0, o = r.length; s < o; s++) {
          const a = r[s].name || String(s);
          this.morphTargetInfluences.push(0), this.morphTargetDictionary[a] = s;
        }
      }
    }
  }
  getVertexPosition(t, e) {
    const n = this.geometry, r = n.attributes.position, s = n.morphAttributes.position, o = n.morphTargetsRelative;
    e.fromBufferAttribute(r, t);
    const a = this.morphTargetInfluences;
    if (s && a) {
      _r.set(0, 0, 0);
      for (let l = 0, h = s.length; l < h; l++) {
        const u = a[l], f = s[l];
        u !== 0 && (_s.fromBufferAttribute(f, t), o ? _r.addScaledVector(_s, u) : _r.addScaledVector(_s.sub(e), u));
      }
      e.add(_r);
    }
    return e;
  }
  raycast(t, e) {
    const n = this.geometry, r = this.material, s = this.matrixWorld;
    r !== void 0 && (n.boundingSphere === null && n.computeBoundingSphere(), dr.copy(n.boundingSphere), dr.applyMatrix4(s), Bn.copy(t.ray).recast(t.near), !(dr.containsPoint(Bn.origin) === !1 && (Bn.intersectSphere(dr, so) === null || Bn.origin.distanceToSquared(so) > (t.far - t.near) ** 2)) && (ro.copy(s).invert(), Bn.copy(t.ray).applyMatrix4(ro), !(n.boundingBox !== null && Bn.intersectsBox(n.boundingBox) === !1) && this._computeIntersections(t, e, Bn)));
  }
  _computeIntersections(t, e, n) {
    let r;
    const s = this.geometry, o = this.material, a = s.index, l = s.attributes.position, h = s.attributes.uv, u = s.attributes.uv1, f = s.attributes.normal, d = s.groups, m = s.drawRange;
    if (a !== null)
      if (Array.isArray(o))
        for (let _ = 0, v = d.length; _ < v; _++) {
          const p = d[_], c = o[p.materialIndex], A = Math.max(p.start, m.start), b = Math.min(a.count, Math.min(p.start + p.count, m.start + m.count));
          for (let E = A, B = b; E < B; E += 3) {
            const L = a.getX(E), w = a.getX(E + 1), I = a.getX(E + 2);
            r = vr(this, c, t, n, h, u, f, L, w, I), r && (r.faceIndex = Math.floor(E / 3), r.face.materialIndex = p.materialIndex, e.push(r));
          }
        }
      else {
        const _ = Math.max(0, m.start), v = Math.min(a.count, m.start + m.count);
        for (let p = _, c = v; p < c; p += 3) {
          const A = a.getX(p), b = a.getX(p + 1), E = a.getX(p + 2);
          r = vr(this, o, t, n, h, u, f, A, b, E), r && (r.faceIndex = Math.floor(p / 3), e.push(r));
        }
      }
    else if (l !== void 0)
      if (Array.isArray(o))
        for (let _ = 0, v = d.length; _ < v; _++) {
          const p = d[_], c = o[p.materialIndex], A = Math.max(p.start, m.start), b = Math.min(l.count, Math.min(p.start + p.count, m.start + m.count));
          for (let E = A, B = b; E < B; E += 3) {
            const L = E, w = E + 1, I = E + 2;
            r = vr(this, c, t, n, h, u, f, L, w, I), r && (r.faceIndex = Math.floor(E / 3), r.face.materialIndex = p.materialIndex, e.push(r));
          }
        }
      else {
        const _ = Math.max(0, m.start), v = Math.min(l.count, m.start + m.count);
        for (let p = _, c = v; p < c; p += 3) {
          const A = p, b = p + 1, E = p + 2;
          r = vr(this, o, t, n, h, u, f, A, b, E), r && (r.faceIndex = Math.floor(p / 3), e.push(r));
        }
      }
  }
}
function Yc(i, t, e, n, r, s, o, a) {
  let l;
  if (t.side === Ie ? l = n.intersectTriangle(o, s, r, !0, a) : l = n.intersectTriangle(r, s, o, t.side === Dn, a), l === null) return null;
  gr.copy(a), gr.applyMatrix4(i.matrixWorld);
  const h = e.ray.origin.distanceTo(gr);
  return h < e.near || h > e.far ? null : {
    distance: h,
    point: gr.clone(),
    object: i
  };
}
function vr(i, t, e, n, r, s, o, a, l, h) {
  i.getVertexPosition(a, fr), i.getVertexPosition(l, pr), i.getVertexPosition(h, mr);
  const u = Yc(i, t, e, n, fr, pr, mr, ao);
  if (u) {
    const f = new U();
    Be.getBarycoord(ao, fr, pr, mr, f), r && (u.uv = Be.getInterpolatedAttribute(r, a, l, h, f, new Rt())), s && (u.uv1 = Be.getInterpolatedAttribute(s, a, l, h, f, new Rt())), o && (u.normal = Be.getInterpolatedAttribute(o, a, l, h, f, new U()), u.normal.dot(n.direction) > 0 && u.normal.multiplyScalar(-1));
    const d = {
      a,
      b: l,
      c: h,
      normal: new U(),
      materialIndex: 0
    };
    Be.getNormal(fr, pr, mr, d.normal), u.face = d, u.barycoord = f;
  }
  return u;
}
class Ui extends xe {
  constructor(t = 1, e = 1, n = 1, r = 1, s = 1, o = 1) {
    super(), this.type = "BoxGeometry", this.parameters = {
      width: t,
      height: e,
      depth: n,
      widthSegments: r,
      heightSegments: s,
      depthSegments: o
    };
    const a = this;
    r = Math.floor(r), s = Math.floor(s), o = Math.floor(o);
    const l = [], h = [], u = [], f = [];
    let d = 0, m = 0;
    _("z", "y", "x", -1, -1, n, e, t, o, s, 0), _("z", "y", "x", 1, -1, n, e, -t, o, s, 1), _("x", "z", "y", 1, 1, t, n, e, r, o, 2), _("x", "z", "y", 1, -1, t, n, -e, r, o, 3), _("x", "y", "z", 1, -1, t, e, n, r, s, 4), _("x", "y", "z", -1, -1, t, e, -n, r, s, 5), this.setIndex(l), this.setAttribute("position", new Re(h, 3)), this.setAttribute("normal", new Re(u, 3)), this.setAttribute("uv", new Re(f, 2));
    function _(v, p, c, A, b, E, B, L, w, I, S) {
      const M = E / w, C = B / I, X = E / 2, z = B / 2, K = L / 2, Z = w + 1, k = I + 1;
      let $ = 0, H = 0;
      const st = new U();
      for (let ft = 0; ft < k; ft++) {
        const St = ft * C - z;
        for (let Tt = 0; Tt < Z; Tt++) {
          const Pt = Tt * M - X;
          st[v] = Pt * A, st[p] = St * b, st[c] = K, h.push(st.x, st.y, st.z), st[v] = 0, st[p] = 0, st[c] = L > 0 ? 1 : -1, u.push(st.x, st.y, st.z), f.push(Tt / w), f.push(1 - ft / I), $ += 1;
        }
      }
      for (let ft = 0; ft < I; ft++)
        for (let St = 0; St < w; St++) {
          const Tt = d + St + Z * ft, Pt = d + St + Z * (ft + 1), V = d + (St + 1) + Z * (ft + 1), et = d + (St + 1) + Z * ft;
          l.push(Tt, Pt, et), l.push(Pt, V, et), H += 6;
        }
      a.addGroup(m, H, S), m += H, d += $;
    }
  }
  copy(t) {
    return super.copy(t), this.parameters = Object.assign({}, t.parameters), this;
  }
  static fromJSON(t) {
    return new Ui(t.width, t.height, t.depth, t.widthSegments, t.heightSegments, t.depthSegments);
  }
}
function Di(i) {
  const t = {};
  for (const e in i) {
    t[e] = {};
    for (const n in i[e]) {
      const r = i[e][n];
      r && (r.isColor || r.isMatrix3 || r.isMatrix4 || r.isVector2 || r.isVector3 || r.isVector4 || r.isTexture || r.isQuaternion) ? r.isRenderTargetTexture ? (console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."), t[e][n] = null) : t[e][n] = r.clone() : Array.isArray(r) ? t[e][n] = r.slice() : t[e][n] = r;
    }
  }
  return t;
}
function Te(i) {
  const t = {};
  for (let e = 0; e < i.length; e++) {
    const n = Di(i[e]);
    for (const r in n)
      t[r] = n[r];
  }
  return t;
}
function qc(i) {
  const t = [];
  for (let e = 0; e < i.length; e++)
    t.push(i[e].clone());
  return t;
}
function Sl(i) {
  const t = i.getRenderTarget();
  return t === null ? i.outputColorSpace : t.isXRRenderTarget === !0 ? t.texture.colorSpace : Zt.workingColorSpace;
}
const jc = { clone: Di, merge: Te };
var Kc = `void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`, Zc = `void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;
class _n extends $n {
  static get type() {
    return "ShaderMaterial";
  }
  constructor(t) {
    super(), this.isShaderMaterial = !0, this.defines = {}, this.uniforms = {}, this.uniformsGroups = [], this.vertexShader = Kc, this.fragmentShader = Zc, this.linewidth = 1, this.wireframe = !1, this.wireframeLinewidth = 1, this.fog = !1, this.lights = !1, this.clipping = !1, this.forceSinglePass = !0, this.extensions = {
      clipCullDistance: !1,
      // set to use vertex shader clipping
      multiDraw: !1
      // set to use vertex shader multi_draw / enable gl_DrawID
    }, this.defaultAttributeValues = {
      color: [1, 1, 1],
      uv: [0, 0],
      uv1: [0, 0]
    }, this.index0AttributeName = void 0, this.uniformsNeedUpdate = !1, this.glslVersion = null, t !== void 0 && this.setValues(t);
  }
  copy(t) {
    return super.copy(t), this.fragmentShader = t.fragmentShader, this.vertexShader = t.vertexShader, this.uniforms = Di(t.uniforms), this.uniformsGroups = qc(t.uniformsGroups), this.defines = Object.assign({}, t.defines), this.wireframe = t.wireframe, this.wireframeLinewidth = t.wireframeLinewidth, this.fog = t.fog, this.lights = t.lights, this.clipping = t.clipping, this.extensions = Object.assign({}, t.extensions), this.glslVersion = t.glslVersion, this;
  }
  toJSON(t) {
    const e = super.toJSON(t);
    e.glslVersion = this.glslVersion, e.uniforms = {};
    for (const r in this.uniforms) {
      const o = this.uniforms[r].value;
      o && o.isTexture ? e.uniforms[r] = {
        type: "t",
        value: o.toJSON(t).uuid
      } : o && o.isColor ? e.uniforms[r] = {
        type: "c",
        value: o.getHex()
      } : o && o.isVector2 ? e.uniforms[r] = {
        type: "v2",
        value: o.toArray()
      } : o && o.isVector3 ? e.uniforms[r] = {
        type: "v3",
        value: o.toArray()
      } : o && o.isVector4 ? e.uniforms[r] = {
        type: "v4",
        value: o.toArray()
      } : o && o.isMatrix3 ? e.uniforms[r] = {
        type: "m3",
        value: o.toArray()
      } : o && o.isMatrix4 ? e.uniforms[r] = {
        type: "m4",
        value: o.toArray()
      } : e.uniforms[r] = {
        value: o
      };
    }
    Object.keys(this.defines).length > 0 && (e.defines = this.defines), e.vertexShader = this.vertexShader, e.fragmentShader = this.fragmentShader, e.lights = this.lights, e.clipping = this.clipping;
    const n = {};
    for (const r in this.extensions)
      this.extensions[r] === !0 && (n[r] = !0);
    return Object.keys(n).length > 0 && (e.extensions = n), e;
  }
}
class El extends pe {
  constructor() {
    super(), this.isCamera = !0, this.type = "Camera", this.matrixWorldInverse = new se(), this.projectionMatrix = new se(), this.projectionMatrixInverse = new se(), this.coordinateSystem = fn;
  }
  copy(t, e) {
    return super.copy(t, e), this.matrixWorldInverse.copy(t.matrixWorldInverse), this.projectionMatrix.copy(t.projectionMatrix), this.projectionMatrixInverse.copy(t.projectionMatrixInverse), this.coordinateSystem = t.coordinateSystem, this;
  }
  getWorldDirection(t) {
    return super.getWorldDirection(t).negate();
  }
  updateMatrixWorld(t) {
    super.updateMatrixWorld(t), this.matrixWorldInverse.copy(this.matrixWorld).invert();
  }
  updateWorldMatrix(t, e) {
    super.updateWorldMatrix(t, e), this.matrixWorldInverse.copy(this.matrixWorld).invert();
  }
  clone() {
    return new this.constructor().copy(this);
  }
}
const bn = /* @__PURE__ */ new U(), oo = /* @__PURE__ */ new Rt(), lo = /* @__PURE__ */ new Rt();
class Ve extends El {
  constructor(t = 50, e = 1, n = 0.1, r = 2e3) {
    super(), this.isPerspectiveCamera = !0, this.type = "PerspectiveCamera", this.fov = t, this.zoom = 1, this.near = n, this.far = r, this.focus = 10, this.aspect = e, this.view = null, this.filmGauge = 35, this.filmOffset = 0, this.updateProjectionMatrix();
  }
  copy(t, e) {
    return super.copy(t, e), this.fov = t.fov, this.zoom = t.zoom, this.near = t.near, this.far = t.far, this.focus = t.focus, this.aspect = t.aspect, this.view = t.view === null ? null : Object.assign({}, t.view), this.filmGauge = t.filmGauge, this.filmOffset = t.filmOffset, this;
  }
  /**
   * Sets the FOV by focal length in respect to the current .filmGauge.
   *
   * The default film gauge is 35, so that the focal length can be specified for
   * a 35mm (full frame) camera.
   *
   * Values for focal length and film gauge must have the same unit.
   */
  setFocalLength(t) {
    const e = 0.5 * this.getFilmHeight() / t;
    this.fov = xa * 2 * Math.atan(e), this.updateProjectionMatrix();
  }
  /**
   * Calculates the focal length from the current .fov and .filmGauge.
   */
  getFocalLength() {
    const t = Math.tan(Ki * 0.5 * this.fov);
    return 0.5 * this.getFilmHeight() / t;
  }
  getEffectiveFOV() {
    return xa * 2 * Math.atan(
      Math.tan(Ki * 0.5 * this.fov) / this.zoom
    );
  }
  getFilmWidth() {
    return this.filmGauge * Math.min(this.aspect, 1);
  }
  getFilmHeight() {
    return this.filmGauge / Math.max(this.aspect, 1);
  }
  /**
   * Computes the 2D bounds of the camera's viewable rectangle at a given distance along the viewing direction.
   * Sets minTarget and maxTarget to the coordinates of the lower-left and upper-right corners of the view rectangle.
   */
  getViewBounds(t, e, n) {
    bn.set(-1, -1, 0.5).applyMatrix4(this.projectionMatrixInverse), e.set(bn.x, bn.y).multiplyScalar(-t / bn.z), bn.set(1, 1, 0.5).applyMatrix4(this.projectionMatrixInverse), n.set(bn.x, bn.y).multiplyScalar(-t / bn.z);
  }
  /**
   * Computes the width and height of the camera's viewable rectangle at a given distance along the viewing direction.
   * Copies the result into the target Vector2, where x is width and y is height.
   */
  getViewSize(t, e) {
    return this.getViewBounds(t, oo, lo), e.subVectors(lo, oo);
  }
  /**
   * Sets an offset in a larger frustum. This is useful for multi-window or
   * multi-monitor/multi-machine setups.
   *
   * For example, if you have 3x2 monitors and each monitor is 1920x1080 and
   * the monitors are in grid like this
   *
   *   +---+---+---+
   *   | A | B | C |
   *   +---+---+---+
   *   | D | E | F |
   *   +---+---+---+
   *
   * then for each monitor you would call it like this
   *
   *   const w = 1920;
   *   const h = 1080;
   *   const fullWidth = w * 3;
   *   const fullHeight = h * 2;
   *
   *   --A--
   *   camera.setViewOffset( fullWidth, fullHeight, w * 0, h * 0, w, h );
   *   --B--
   *   camera.setViewOffset( fullWidth, fullHeight, w * 1, h * 0, w, h );
   *   --C--
   *   camera.setViewOffset( fullWidth, fullHeight, w * 2, h * 0, w, h );
   *   --D--
   *   camera.setViewOffset( fullWidth, fullHeight, w * 0, h * 1, w, h );
   *   --E--
   *   camera.setViewOffset( fullWidth, fullHeight, w * 1, h * 1, w, h );
   *   --F--
   *   camera.setViewOffset( fullWidth, fullHeight, w * 2, h * 1, w, h );
   *
   *   Note there is no reason monitors have to be the same size or in a grid.
   */
  setViewOffset(t, e, n, r, s, o) {
    this.aspect = t / e, this.view === null && (this.view = {
      enabled: !0,
      fullWidth: 1,
      fullHeight: 1,
      offsetX: 0,
      offsetY: 0,
      width: 1,
      height: 1
    }), this.view.enabled = !0, this.view.fullWidth = t, this.view.fullHeight = e, this.view.offsetX = n, this.view.offsetY = r, this.view.width = s, this.view.height = o, this.updateProjectionMatrix();
  }
  clearViewOffset() {
    this.view !== null && (this.view.enabled = !1), this.updateProjectionMatrix();
  }
  updateProjectionMatrix() {
    const t = this.near;
    let e = t * Math.tan(Ki * 0.5 * this.fov) / this.zoom, n = 2 * e, r = this.aspect * n, s = -0.5 * r;
    const o = this.view;
    if (this.view !== null && this.view.enabled) {
      const l = o.fullWidth, h = o.fullHeight;
      s += o.offsetX * r / l, e -= o.offsetY * n / h, r *= o.width / l, n *= o.height / h;
    }
    const a = this.filmOffset;
    a !== 0 && (s += t * a / this.getFilmWidth()), this.projectionMatrix.makePerspective(s, s + r, e, e - n, t, this.far, this.coordinateSystem), this.projectionMatrixInverse.copy(this.projectionMatrix).invert();
  }
  toJSON(t) {
    const e = super.toJSON(t);
    return e.object.fov = this.fov, e.object.zoom = this.zoom, e.object.near = this.near, e.object.far = this.far, e.object.focus = this.focus, e.object.aspect = this.aspect, this.view !== null && (e.object.view = Object.assign({}, this.view)), e.object.filmGauge = this.filmGauge, e.object.filmOffset = this.filmOffset, e;
  }
}
const di = -90, fi = 1;
class $c extends pe {
  constructor(t, e, n) {
    super(), this.type = "CubeCamera", this.renderTarget = n, this.coordinateSystem = null, this.activeMipmapLevel = 0;
    const r = new Ve(di, fi, t, e);
    r.layers = this.layers, this.add(r);
    const s = new Ve(di, fi, t, e);
    s.layers = this.layers, this.add(s);
    const o = new Ve(di, fi, t, e);
    o.layers = this.layers, this.add(o);
    const a = new Ve(di, fi, t, e);
    a.layers = this.layers, this.add(a);
    const l = new Ve(di, fi, t, e);
    l.layers = this.layers, this.add(l);
    const h = new Ve(di, fi, t, e);
    h.layers = this.layers, this.add(h);
  }
  updateCoordinateSystem() {
    const t = this.coordinateSystem, e = this.children.concat(), [n, r, s, o, a, l] = e;
    for (const h of e) this.remove(h);
    if (t === fn)
      n.up.set(0, 1, 0), n.lookAt(1, 0, 0), r.up.set(0, 1, 0), r.lookAt(-1, 0, 0), s.up.set(0, 0, -1), s.lookAt(0, 1, 0), o.up.set(0, 0, 1), o.lookAt(0, -1, 0), a.up.set(0, 1, 0), a.lookAt(0, 0, 1), l.up.set(0, 1, 0), l.lookAt(0, 0, -1);
    else if (t === zr)
      n.up.set(0, -1, 0), n.lookAt(-1, 0, 0), r.up.set(0, -1, 0), r.lookAt(1, 0, 0), s.up.set(0, 0, 1), s.lookAt(0, 1, 0), o.up.set(0, 0, -1), o.lookAt(0, -1, 0), a.up.set(0, -1, 0), a.lookAt(0, 0, 1), l.up.set(0, -1, 0), l.lookAt(0, 0, -1);
    else
      throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: " + t);
    for (const h of e)
      this.add(h), h.updateMatrixWorld();
  }
  update(t, e) {
    this.parent === null && this.updateMatrixWorld();
    const { renderTarget: n, activeMipmapLevel: r } = this;
    this.coordinateSystem !== t.coordinateSystem && (this.coordinateSystem = t.coordinateSystem, this.updateCoordinateSystem());
    const [s, o, a, l, h, u] = this.children, f = t.getRenderTarget(), d = t.getActiveCubeFace(), m = t.getActiveMipmapLevel(), _ = t.xr.enabled;
    t.xr.enabled = !1;
    const v = n.texture.generateMipmaps;
    n.texture.generateMipmaps = !1, t.setRenderTarget(n, 0, r), t.render(e, s), t.setRenderTarget(n, 1, r), t.render(e, o), t.setRenderTarget(n, 2, r), t.render(e, a), t.setRenderTarget(n, 3, r), t.render(e, l), t.setRenderTarget(n, 4, r), t.render(e, h), n.texture.generateMipmaps = v, t.setRenderTarget(n, 5, r), t.render(e, u), t.setRenderTarget(f, d, m), t.xr.enabled = _, n.texture.needsPMREMUpdate = !0;
  }
}
class yl extends we {
  constructor(t, e, n, r, s, o, a, l, h, u) {
    t = t !== void 0 ? t : [], e = e !== void 0 ? e : Ri, super(t, e, n, r, s, o, a, l, h, u), this.isCubeTexture = !0, this.flipY = !1;
  }
  get images() {
    return this.image;
  }
  set images(t) {
    this.image = t;
  }
}
class Jc extends jn {
  constructor(t = 1, e = {}) {
    super(t, t, e), this.isWebGLCubeRenderTarget = !0;
    const n = { width: t, height: t, depth: 1 }, r = [n, n, n, n, n, n];
    this.texture = new yl(r, e.mapping, e.wrapS, e.wrapT, e.magFilter, e.minFilter, e.format, e.type, e.anisotropy, e.colorSpace), this.texture.isRenderTargetTexture = !0, this.texture.generateMipmaps = e.generateMipmaps !== void 0 ? e.generateMipmaps : !1, this.texture.minFilter = e.minFilter !== void 0 ? e.minFilter : $e;
  }
  fromEquirectangularTexture(t, e) {
    this.texture.type = e.type, this.texture.colorSpace = e.colorSpace, this.texture.generateMipmaps = e.generateMipmaps, this.texture.minFilter = e.minFilter, this.texture.magFilter = e.magFilter;
    const n = {
      uniforms: {
        tEquirect: { value: null }
      },
      vertexShader: (
        /* glsl */
        `

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`
      ),
      fragmentShader: (
        /* glsl */
        `

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`
      )
    }, r = new Ui(5, 5, 5), s = new _n({
      name: "CubemapFromEquirect",
      uniforms: Di(n.uniforms),
      vertexShader: n.vertexShader,
      fragmentShader: n.fragmentShader,
      side: Ie,
      blending: Cn
    });
    s.uniforms.tEquirect.value = e;
    const o = new De(r, s), a = e.minFilter;
    return e.minFilter === Yn && (e.minFilter = $e), new $c(1, 10, this).update(t, o), e.minFilter = a, o.geometry.dispose(), o.material.dispose(), this;
  }
  clear(t, e, n, r) {
    const s = t.getRenderTarget();
    for (let o = 0; o < 6; o++)
      t.setRenderTarget(this, o), t.clear(e, n, r);
    t.setRenderTarget(s);
  }
}
const gs = /* @__PURE__ */ new U(), Qc = /* @__PURE__ */ new U(), th = /* @__PURE__ */ new zt();
class wn {
  constructor(t = new U(1, 0, 0), e = 0) {
    this.isPlane = !0, this.normal = t, this.constant = e;
  }
  set(t, e) {
    return this.normal.copy(t), this.constant = e, this;
  }
  setComponents(t, e, n, r) {
    return this.normal.set(t, e, n), this.constant = r, this;
  }
  setFromNormalAndCoplanarPoint(t, e) {
    return this.normal.copy(t), this.constant = -e.dot(this.normal), this;
  }
  setFromCoplanarPoints(t, e, n) {
    const r = gs.subVectors(n, e).cross(Qc.subVectors(t, e)).normalize();
    return this.setFromNormalAndCoplanarPoint(r, t), this;
  }
  copy(t) {
    return this.normal.copy(t.normal), this.constant = t.constant, this;
  }
  normalize() {
    const t = 1 / this.normal.length();
    return this.normal.multiplyScalar(t), this.constant *= t, this;
  }
  negate() {
    return this.constant *= -1, this.normal.negate(), this;
  }
  distanceToPoint(t) {
    return this.normal.dot(t) + this.constant;
  }
  distanceToSphere(t) {
    return this.distanceToPoint(t.center) - t.radius;
  }
  projectPoint(t, e) {
    return e.copy(t).addScaledVector(this.normal, -this.distanceToPoint(t));
  }
  intersectLine(t, e) {
    const n = t.delta(gs), r = this.normal.dot(n);
    if (r === 0)
      return this.distanceToPoint(t.start) === 0 ? e.copy(t.start) : null;
    const s = -(t.start.dot(this.normal) + this.constant) / r;
    return s < 0 || s > 1 ? null : e.copy(t.start).addScaledVector(n, s);
  }
  intersectsLine(t) {
    const e = this.distanceToPoint(t.start), n = this.distanceToPoint(t.end);
    return e < 0 && n > 0 || n < 0 && e > 0;
  }
  intersectsBox(t) {
    return t.intersectsPlane(this);
  }
  intersectsSphere(t) {
    return t.intersectsPlane(this);
  }
  coplanarPoint(t) {
    return t.copy(this.normal).multiplyScalar(-this.constant);
  }
  applyMatrix4(t, e) {
    const n = e || th.getNormalMatrix(t), r = this.coplanarPoint(gs).applyMatrix4(t), s = this.normal.applyMatrix3(n).normalize();
    return this.constant = -r.dot(s), this;
  }
  translate(t) {
    return this.constant -= t.dot(this.normal), this;
  }
  equals(t) {
    return t.normal.equals(this.normal) && t.constant === this.constant;
  }
  clone() {
    return new this.constructor().copy(this);
  }
}
const zn = /* @__PURE__ */ new Yr(), xr = /* @__PURE__ */ new U();
class Pa {
  constructor(t = new wn(), e = new wn(), n = new wn(), r = new wn(), s = new wn(), o = new wn()) {
    this.planes = [t, e, n, r, s, o];
  }
  set(t, e, n, r, s, o) {
    const a = this.planes;
    return a[0].copy(t), a[1].copy(e), a[2].copy(n), a[3].copy(r), a[4].copy(s), a[5].copy(o), this;
  }
  copy(t) {
    const e = this.planes;
    for (let n = 0; n < 6; n++)
      e[n].copy(t.planes[n]);
    return this;
  }
  setFromProjectionMatrix(t, e = fn) {
    const n = this.planes, r = t.elements, s = r[0], o = r[1], a = r[2], l = r[3], h = r[4], u = r[5], f = r[6], d = r[7], m = r[8], _ = r[9], v = r[10], p = r[11], c = r[12], A = r[13], b = r[14], E = r[15];
    if (n[0].setComponents(l - s, d - h, p - m, E - c).normalize(), n[1].setComponents(l + s, d + h, p + m, E + c).normalize(), n[2].setComponents(l + o, d + u, p + _, E + A).normalize(), n[3].setComponents(l - o, d - u, p - _, E - A).normalize(), n[4].setComponents(l - a, d - f, p - v, E - b).normalize(), e === fn)
      n[5].setComponents(l + a, d + f, p + v, E + b).normalize();
    else if (e === zr)
      n[5].setComponents(a, f, v, b).normalize();
    else
      throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: " + e);
    return this;
  }
  intersectsObject(t) {
    if (t.boundingSphere !== void 0)
      t.boundingSphere === null && t.computeBoundingSphere(), zn.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);
    else {
      const e = t.geometry;
      e.boundingSphere === null && e.computeBoundingSphere(), zn.copy(e.boundingSphere).applyMatrix4(t.matrixWorld);
    }
    return this.intersectsSphere(zn);
  }
  intersectsSprite(t) {
    return zn.center.set(0, 0, 0), zn.radius = 0.7071067811865476, zn.applyMatrix4(t.matrixWorld), this.intersectsSphere(zn);
  }
  intersectsSphere(t) {
    const e = this.planes, n = t.center, r = -t.radius;
    for (let s = 0; s < 6; s++)
      if (e[s].distanceToPoint(n) < r)
        return !1;
    return !0;
  }
  intersectsBox(t) {
    const e = this.planes;
    for (let n = 0; n < 6; n++) {
      const r = e[n];
      if (xr.x = r.normal.x > 0 ? t.max.x : t.min.x, xr.y = r.normal.y > 0 ? t.max.y : t.min.y, xr.z = r.normal.z > 0 ? t.max.z : t.min.z, r.distanceToPoint(xr) < 0)
        return !1;
    }
    return !0;
  }
  containsPoint(t) {
    const e = this.planes;
    for (let n = 0; n < 6; n++)
      if (e[n].distanceToPoint(t) < 0)
        return !1;
    return !0;
  }
  clone() {
    return new this.constructor().copy(this);
  }
}
function Tl() {
  let i = null, t = !1, e = null, n = null;
  function r(s, o) {
    e(s, o), n = i.requestAnimationFrame(r);
  }
  return {
    start: function() {
      t !== !0 && e !== null && (n = i.requestAnimationFrame(r), t = !0);
    },
    stop: function() {
      i.cancelAnimationFrame(n), t = !1;
    },
    setAnimationLoop: function(s) {
      e = s;
    },
    setContext: function(s) {
      i = s;
    }
  };
}
function eh(i) {
  const t = /* @__PURE__ */ new WeakMap();
  function e(a, l) {
    const h = a.array, u = a.usage, f = h.byteLength, d = i.createBuffer();
    i.bindBuffer(l, d), i.bufferData(l, h, u), a.onUploadCallback();
    let m;
    if (h instanceof Float32Array)
      m = i.FLOAT;
    else if (h instanceof Uint16Array)
      a.isFloat16BufferAttribute ? m = i.HALF_FLOAT : m = i.UNSIGNED_SHORT;
    else if (h instanceof Int16Array)
      m = i.SHORT;
    else if (h instanceof Uint32Array)
      m = i.UNSIGNED_INT;
    else if (h instanceof Int32Array)
      m = i.INT;
    else if (h instanceof Int8Array)
      m = i.BYTE;
    else if (h instanceof Uint8Array)
      m = i.UNSIGNED_BYTE;
    else if (h instanceof Uint8ClampedArray)
      m = i.UNSIGNED_BYTE;
    else
      throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: " + h);
    return {
      buffer: d,
      type: m,
      bytesPerElement: h.BYTES_PER_ELEMENT,
      version: a.version,
      size: f
    };
  }
  function n(a, l, h) {
    const u = l.array, f = l.updateRanges;
    if (i.bindBuffer(h, a), f.length === 0)
      i.bufferSubData(h, 0, u);
    else {
      f.sort((m, _) => m.start - _.start);
      let d = 0;
      for (let m = 1; m < f.length; m++) {
        const _ = f[d], v = f[m];
        v.start <= _.start + _.count + 1 ? _.count = Math.max(
          _.count,
          v.start + v.count - _.start
        ) : (++d, f[d] = v);
      }
      f.length = d + 1;
      for (let m = 0, _ = f.length; m < _; m++) {
        const v = f[m];
        i.bufferSubData(
          h,
          v.start * u.BYTES_PER_ELEMENT,
          u,
          v.start,
          v.count
        );
      }
      l.clearUpdateRanges();
    }
    l.onUploadCallback();
  }
  function r(a) {
    return a.isInterleavedBufferAttribute && (a = a.data), t.get(a);
  }
  function s(a) {
    a.isInterleavedBufferAttribute && (a = a.data);
    const l = t.get(a);
    l && (i.deleteBuffer(l.buffer), t.delete(a));
  }
  function o(a, l) {
    if (a.isInterleavedBufferAttribute && (a = a.data), a.isGLBufferAttribute) {
      const u = t.get(a);
      (!u || u.version < a.version) && t.set(a, {
        buffer: a.buffer,
        type: a.type,
        bytesPerElement: a.elementSize,
        version: a.version
      });
      return;
    }
    const h = t.get(a);
    if (h === void 0)
      t.set(a, e(a, l));
    else if (h.version < a.version) {
      if (h.size !== a.array.byteLength)
        throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");
      n(h.buffer, a, l), h.version = a.version;
    }
  }
  return {
    get: r,
    remove: s,
    update: o
  };
}
class tr extends xe {
  constructor(t = 1, e = 1, n = 1, r = 1) {
    super(), this.type = "PlaneGeometry", this.parameters = {
      width: t,
      height: e,
      widthSegments: n,
      heightSegments: r
    };
    const s = t / 2, o = e / 2, a = Math.floor(n), l = Math.floor(r), h = a + 1, u = l + 1, f = t / a, d = e / l, m = [], _ = [], v = [], p = [];
    for (let c = 0; c < u; c++) {
      const A = c * d - o;
      for (let b = 0; b < h; b++) {
        const E = b * f - s;
        _.push(E, -A, 0), v.push(0, 0, 1), p.push(b / a), p.push(1 - c / l);
      }
    }
    for (let c = 0; c < l; c++)
      for (let A = 0; A < a; A++) {
        const b = A + h * c, E = A + h * (c + 1), B = A + 1 + h * (c + 1), L = A + 1 + h * c;
        m.push(b, E, L), m.push(E, B, L);
      }
    this.setIndex(m), this.setAttribute("position", new Re(_, 3)), this.setAttribute("normal", new Re(v, 3)), this.setAttribute("uv", new Re(p, 2));
  }
  copy(t) {
    return super.copy(t), this.parameters = Object.assign({}, t.parameters), this;
  }
  static fromJSON(t) {
    return new tr(t.width, t.height, t.widthSegments, t.heightSegments);
  }
}
var nh = `#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`, ih = `#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`, rh = `#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`, sh = `#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`, ah = `#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`, oh = `#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`, lh = `#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`, ch = `#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`, hh = `#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`, uh = `#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`, dh = `vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`, fh = `vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`, ph = `float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`, mh = `#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`, _h = `#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`, gh = `#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`, vh = `#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`, xh = `#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`, Mh = `#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`, Sh = `#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`, Eh = `#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`, yh = `#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`, Th = `#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`, bh = `#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`, Ah = `#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`, wh = `vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`, Rh = `#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`, Ch = `#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`, Ph = `#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`, Lh = `#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`, Dh = "gl_FragColor = linearToOutputTexel( gl_FragColor );", Ih = `vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`, Uh = `#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`, Nh = `#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`, Fh = `#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`, Oh = `#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`, Bh = `#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`, zh = `#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`, Hh = `#ifdef USE_FOG
	varying float vFogDepth;
#endif`, Vh = `#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`, Gh = `#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`, kh = `#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`, Wh = `#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`, Xh = `LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`, Yh = `varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`, qh = `uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`, jh = `#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`, Kh = `ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`, Zh = `varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`, $h = `BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`, Jh = `varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`, Qh = `PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`, tu = `struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`, eu = `
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`, nu = `#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`, iu = `#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`, ru = `#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`, su = `#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`, au = `#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`, ou = `#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`, lu = `#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`, cu = `#ifdef USE_MAP
	uniform sampler2D map;
#endif`, hu = `#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`, uu = `#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`, du = `float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`, fu = `#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`, pu = `#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`, mu = `#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`, _u = `#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`, gu = `#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`, vu = `#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`, xu = `float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`, Mu = `#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`, Su = `#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`, Eu = `#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`, yu = `#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`, Tu = `#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`, bu = `#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`, Au = `#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`, wu = `#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`, Ru = `#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`, Cu = `#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`, Pu = `vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`, Lu = `#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`, Du = `vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`, Iu = `#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`, Uu = `#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`, Nu = `float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`, Fu = `#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`, Ou = `#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`, Bu = `#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`, zu = `#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`, Hu = `float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`, Vu = `#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`, Gu = `#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`, ku = `#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`, Wu = `#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`, Xu = `float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`, Yu = `#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`, qu = `#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`, ju = `#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`, Ku = `#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`, Zu = `#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
		
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
		
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		
		#else
		
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`, $u = `#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`, Ju = `#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`, Qu = `#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`, td = `#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;
const ed = `varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`, nd = `uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`, id = `varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`, rd = `#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`, sd = `varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`, ad = `uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`, od = `#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`, ld = `#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`, cd = `#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`, hd = `#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`, ud = `varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`, dd = `uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`, fd = `uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`, pd = `uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`, md = `#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`, _d = `uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`, gd = `#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`, vd = `#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`, xd = `#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`, Md = `#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`, Sd = `#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`, Ed = `#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`, yd = `#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`, Td = `#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`, bd = `#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`, Ad = `#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`, wd = `#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`, Rd = `#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`, Cd = `uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`, Pd = `uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`, Ld = `#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`, Dd = `uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`, Id = `uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`, Ud = `uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`, Vt = {
  alphahash_fragment: nh,
  alphahash_pars_fragment: ih,
  alphamap_fragment: rh,
  alphamap_pars_fragment: sh,
  alphatest_fragment: ah,
  alphatest_pars_fragment: oh,
  aomap_fragment: lh,
  aomap_pars_fragment: ch,
  batching_pars_vertex: hh,
  batching_vertex: uh,
  begin_vertex: dh,
  beginnormal_vertex: fh,
  bsdfs: ph,
  iridescence_fragment: mh,
  bumpmap_pars_fragment: _h,
  clipping_planes_fragment: gh,
  clipping_planes_pars_fragment: vh,
  clipping_planes_pars_vertex: xh,
  clipping_planes_vertex: Mh,
  color_fragment: Sh,
  color_pars_fragment: Eh,
  color_pars_vertex: yh,
  color_vertex: Th,
  common: bh,
  cube_uv_reflection_fragment: Ah,
  defaultnormal_vertex: wh,
  displacementmap_pars_vertex: Rh,
  displacementmap_vertex: Ch,
  emissivemap_fragment: Ph,
  emissivemap_pars_fragment: Lh,
  colorspace_fragment: Dh,
  colorspace_pars_fragment: Ih,
  envmap_fragment: Uh,
  envmap_common_pars_fragment: Nh,
  envmap_pars_fragment: Fh,
  envmap_pars_vertex: Oh,
  envmap_physical_pars_fragment: jh,
  envmap_vertex: Bh,
  fog_vertex: zh,
  fog_pars_vertex: Hh,
  fog_fragment: Vh,
  fog_pars_fragment: Gh,
  gradientmap_pars_fragment: kh,
  lightmap_pars_fragment: Wh,
  lights_lambert_fragment: Xh,
  lights_lambert_pars_fragment: Yh,
  lights_pars_begin: qh,
  lights_toon_fragment: Kh,
  lights_toon_pars_fragment: Zh,
  lights_phong_fragment: $h,
  lights_phong_pars_fragment: Jh,
  lights_physical_fragment: Qh,
  lights_physical_pars_fragment: tu,
  lights_fragment_begin: eu,
  lights_fragment_maps: nu,
  lights_fragment_end: iu,
  logdepthbuf_fragment: ru,
  logdepthbuf_pars_fragment: su,
  logdepthbuf_pars_vertex: au,
  logdepthbuf_vertex: ou,
  map_fragment: lu,
  map_pars_fragment: cu,
  map_particle_fragment: hu,
  map_particle_pars_fragment: uu,
  metalnessmap_fragment: du,
  metalnessmap_pars_fragment: fu,
  morphinstance_vertex: pu,
  morphcolor_vertex: mu,
  morphnormal_vertex: _u,
  morphtarget_pars_vertex: gu,
  morphtarget_vertex: vu,
  normal_fragment_begin: xu,
  normal_fragment_maps: Mu,
  normal_pars_fragment: Su,
  normal_pars_vertex: Eu,
  normal_vertex: yu,
  normalmap_pars_fragment: Tu,
  clearcoat_normal_fragment_begin: bu,
  clearcoat_normal_fragment_maps: Au,
  clearcoat_pars_fragment: wu,
  iridescence_pars_fragment: Ru,
  opaque_fragment: Cu,
  packing: Pu,
  premultiplied_alpha_fragment: Lu,
  project_vertex: Du,
  dithering_fragment: Iu,
  dithering_pars_fragment: Uu,
  roughnessmap_fragment: Nu,
  roughnessmap_pars_fragment: Fu,
  shadowmap_pars_fragment: Ou,
  shadowmap_pars_vertex: Bu,
  shadowmap_vertex: zu,
  shadowmask_pars_fragment: Hu,
  skinbase_vertex: Vu,
  skinning_pars_vertex: Gu,
  skinning_vertex: ku,
  skinnormal_vertex: Wu,
  specularmap_fragment: Xu,
  specularmap_pars_fragment: Yu,
  tonemapping_fragment: qu,
  tonemapping_pars_fragment: ju,
  transmission_fragment: Ku,
  transmission_pars_fragment: Zu,
  uv_pars_fragment: $u,
  uv_pars_vertex: Ju,
  uv_vertex: Qu,
  worldpos_vertex: td,
  background_vert: ed,
  background_frag: nd,
  backgroundCube_vert: id,
  backgroundCube_frag: rd,
  cube_vert: sd,
  cube_frag: ad,
  depth_vert: od,
  depth_frag: ld,
  distanceRGBA_vert: cd,
  distanceRGBA_frag: hd,
  equirect_vert: ud,
  equirect_frag: dd,
  linedashed_vert: fd,
  linedashed_frag: pd,
  meshbasic_vert: md,
  meshbasic_frag: _d,
  meshlambert_vert: gd,
  meshlambert_frag: vd,
  meshmatcap_vert: xd,
  meshmatcap_frag: Md,
  meshnormal_vert: Sd,
  meshnormal_frag: Ed,
  meshphong_vert: yd,
  meshphong_frag: Td,
  meshphysical_vert: bd,
  meshphysical_frag: Ad,
  meshtoon_vert: wd,
  meshtoon_frag: Rd,
  points_vert: Cd,
  points_frag: Pd,
  shadow_vert: Ld,
  shadow_frag: Dd,
  sprite_vert: Id,
  sprite_frag: Ud
}, lt = {
  common: {
    diffuse: { value: /* @__PURE__ */ new Kt(16777215) },
    opacity: { value: 1 },
    map: { value: null },
    mapTransform: { value: /* @__PURE__ */ new zt() },
    alphaMap: { value: null },
    alphaMapTransform: { value: /* @__PURE__ */ new zt() },
    alphaTest: { value: 0 }
  },
  specularmap: {
    specularMap: { value: null },
    specularMapTransform: { value: /* @__PURE__ */ new zt() }
  },
  envmap: {
    envMap: { value: null },
    envMapRotation: { value: /* @__PURE__ */ new zt() },
    flipEnvMap: { value: -1 },
    reflectivity: { value: 1 },
    // basic, lambert, phong
    ior: { value: 1.5 },
    // physical
    refractionRatio: { value: 0.98 }
    // basic, lambert, phong
  },
  aomap: {
    aoMap: { value: null },
    aoMapIntensity: { value: 1 },
    aoMapTransform: { value: /* @__PURE__ */ new zt() }
  },
  lightmap: {
    lightMap: { value: null },
    lightMapIntensity: { value: 1 },
    lightMapTransform: { value: /* @__PURE__ */ new zt() }
  },
  bumpmap: {
    bumpMap: { value: null },
    bumpMapTransform: { value: /* @__PURE__ */ new zt() },
    bumpScale: { value: 1 }
  },
  normalmap: {
    normalMap: { value: null },
    normalMapTransform: { value: /* @__PURE__ */ new zt() },
    normalScale: { value: /* @__PURE__ */ new Rt(1, 1) }
  },
  displacementmap: {
    displacementMap: { value: null },
    displacementMapTransform: { value: /* @__PURE__ */ new zt() },
    displacementScale: { value: 1 },
    displacementBias: { value: 0 }
  },
  emissivemap: {
    emissiveMap: { value: null },
    emissiveMapTransform: { value: /* @__PURE__ */ new zt() }
  },
  metalnessmap: {
    metalnessMap: { value: null },
    metalnessMapTransform: { value: /* @__PURE__ */ new zt() }
  },
  roughnessmap: {
    roughnessMap: { value: null },
    roughnessMapTransform: { value: /* @__PURE__ */ new zt() }
  },
  gradientmap: {
    gradientMap: { value: null }
  },
  fog: {
    fogDensity: { value: 25e-5 },
    fogNear: { value: 1 },
    fogFar: { value: 2e3 },
    fogColor: { value: /* @__PURE__ */ new Kt(16777215) }
  },
  lights: {
    ambientLightColor: { value: [] },
    lightProbe: { value: [] },
    directionalLights: { value: [], properties: {
      direction: {},
      color: {}
    } },
    directionalLightShadows: { value: [], properties: {
      shadowIntensity: 1,
      shadowBias: {},
      shadowNormalBias: {},
      shadowRadius: {},
      shadowMapSize: {}
    } },
    directionalShadowMap: { value: [] },
    directionalShadowMatrix: { value: [] },
    spotLights: { value: [], properties: {
      color: {},
      position: {},
      direction: {},
      distance: {},
      coneCos: {},
      penumbraCos: {},
      decay: {}
    } },
    spotLightShadows: { value: [], properties: {
      shadowIntensity: 1,
      shadowBias: {},
      shadowNormalBias: {},
      shadowRadius: {},
      shadowMapSize: {}
    } },
    spotLightMap: { value: [] },
    spotShadowMap: { value: [] },
    spotLightMatrix: { value: [] },
    pointLights: { value: [], properties: {
      color: {},
      position: {},
      decay: {},
      distance: {}
    } },
    pointLightShadows: { value: [], properties: {
      shadowIntensity: 1,
      shadowBias: {},
      shadowNormalBias: {},
      shadowRadius: {},
      shadowMapSize: {},
      shadowCameraNear: {},
      shadowCameraFar: {}
    } },
    pointShadowMap: { value: [] },
    pointShadowMatrix: { value: [] },
    hemisphereLights: { value: [], properties: {
      direction: {},
      skyColor: {},
      groundColor: {}
    } },
    // TODO (abelnation): RectAreaLight BRDF data needs to be moved from example to main src
    rectAreaLights: { value: [], properties: {
      color: {},
      position: {},
      width: {},
      height: {}
    } },
    ltc_1: { value: null },
    ltc_2: { value: null }
  },
  points: {
    diffuse: { value: /* @__PURE__ */ new Kt(16777215) },
    opacity: { value: 1 },
    size: { value: 1 },
    scale: { value: 1 },
    map: { value: null },
    alphaMap: { value: null },
    alphaMapTransform: { value: /* @__PURE__ */ new zt() },
    alphaTest: { value: 0 },
    uvTransform: { value: /* @__PURE__ */ new zt() }
  },
  sprite: {
    diffuse: { value: /* @__PURE__ */ new Kt(16777215) },
    opacity: { value: 1 },
    center: { value: /* @__PURE__ */ new Rt(0.5, 0.5) },
    rotation: { value: 0 },
    map: { value: null },
    mapTransform: { value: /* @__PURE__ */ new zt() },
    alphaMap: { value: null },
    alphaMapTransform: { value: /* @__PURE__ */ new zt() },
    alphaTest: { value: 0 }
  }
}, tn = {
  basic: {
    uniforms: /* @__PURE__ */ Te([
      lt.common,
      lt.specularmap,
      lt.envmap,
      lt.aomap,
      lt.lightmap,
      lt.fog
    ]),
    vertexShader: Vt.meshbasic_vert,
    fragmentShader: Vt.meshbasic_frag
  },
  lambert: {
    uniforms: /* @__PURE__ */ Te([
      lt.common,
      lt.specularmap,
      lt.envmap,
      lt.aomap,
      lt.lightmap,
      lt.emissivemap,
      lt.bumpmap,
      lt.normalmap,
      lt.displacementmap,
      lt.fog,
      lt.lights,
      {
        emissive: { value: /* @__PURE__ */ new Kt(0) }
      }
    ]),
    vertexShader: Vt.meshlambert_vert,
    fragmentShader: Vt.meshlambert_frag
  },
  phong: {
    uniforms: /* @__PURE__ */ Te([
      lt.common,
      lt.specularmap,
      lt.envmap,
      lt.aomap,
      lt.lightmap,
      lt.emissivemap,
      lt.bumpmap,
      lt.normalmap,
      lt.displacementmap,
      lt.fog,
      lt.lights,
      {
        emissive: { value: /* @__PURE__ */ new Kt(0) },
        specular: { value: /* @__PURE__ */ new Kt(1118481) },
        shininess: { value: 30 }
      }
    ]),
    vertexShader: Vt.meshphong_vert,
    fragmentShader: Vt.meshphong_frag
  },
  standard: {
    uniforms: /* @__PURE__ */ Te([
      lt.common,
      lt.envmap,
      lt.aomap,
      lt.lightmap,
      lt.emissivemap,
      lt.bumpmap,
      lt.normalmap,
      lt.displacementmap,
      lt.roughnessmap,
      lt.metalnessmap,
      lt.fog,
      lt.lights,
      {
        emissive: { value: /* @__PURE__ */ new Kt(0) },
        roughness: { value: 1 },
        metalness: { value: 0 },
        envMapIntensity: { value: 1 }
      }
    ]),
    vertexShader: Vt.meshphysical_vert,
    fragmentShader: Vt.meshphysical_frag
  },
  toon: {
    uniforms: /* @__PURE__ */ Te([
      lt.common,
      lt.aomap,
      lt.lightmap,
      lt.emissivemap,
      lt.bumpmap,
      lt.normalmap,
      lt.displacementmap,
      lt.gradientmap,
      lt.fog,
      lt.lights,
      {
        emissive: { value: /* @__PURE__ */ new Kt(0) }
      }
    ]),
    vertexShader: Vt.meshtoon_vert,
    fragmentShader: Vt.meshtoon_frag
  },
  matcap: {
    uniforms: /* @__PURE__ */ Te([
      lt.common,
      lt.bumpmap,
      lt.normalmap,
      lt.displacementmap,
      lt.fog,
      {
        matcap: { value: null }
      }
    ]),
    vertexShader: Vt.meshmatcap_vert,
    fragmentShader: Vt.meshmatcap_frag
  },
  points: {
    uniforms: /* @__PURE__ */ Te([
      lt.points,
      lt.fog
    ]),
    vertexShader: Vt.points_vert,
    fragmentShader: Vt.points_frag
  },
  dashed: {
    uniforms: /* @__PURE__ */ Te([
      lt.common,
      lt.fog,
      {
        scale: { value: 1 },
        dashSize: { value: 1 },
        totalSize: { value: 2 }
      }
    ]),
    vertexShader: Vt.linedashed_vert,
    fragmentShader: Vt.linedashed_frag
  },
  depth: {
    uniforms: /* @__PURE__ */ Te([
      lt.common,
      lt.displacementmap
    ]),
    vertexShader: Vt.depth_vert,
    fragmentShader: Vt.depth_frag
  },
  normal: {
    uniforms: /* @__PURE__ */ Te([
      lt.common,
      lt.bumpmap,
      lt.normalmap,
      lt.displacementmap,
      {
        opacity: { value: 1 }
      }
    ]),
    vertexShader: Vt.meshnormal_vert,
    fragmentShader: Vt.meshnormal_frag
  },
  sprite: {
    uniforms: /* @__PURE__ */ Te([
      lt.sprite,
      lt.fog
    ]),
    vertexShader: Vt.sprite_vert,
    fragmentShader: Vt.sprite_frag
  },
  background: {
    uniforms: {
      uvTransform: { value: /* @__PURE__ */ new zt() },
      t2D: { value: null },
      backgroundIntensity: { value: 1 }
    },
    vertexShader: Vt.background_vert,
    fragmentShader: Vt.background_frag
  },
  backgroundCube: {
    uniforms: {
      envMap: { value: null },
      flipEnvMap: { value: -1 },
      backgroundBlurriness: { value: 0 },
      backgroundIntensity: { value: 1 },
      backgroundRotation: { value: /* @__PURE__ */ new zt() }
    },
    vertexShader: Vt.backgroundCube_vert,
    fragmentShader: Vt.backgroundCube_frag
  },
  cube: {
    uniforms: {
      tCube: { value: null },
      tFlip: { value: -1 },
      opacity: { value: 1 }
    },
    vertexShader: Vt.cube_vert,
    fragmentShader: Vt.cube_frag
  },
  equirect: {
    uniforms: {
      tEquirect: { value: null }
    },
    vertexShader: Vt.equirect_vert,
    fragmentShader: Vt.equirect_frag
  },
  distanceRGBA: {
    uniforms: /* @__PURE__ */ Te([
      lt.common,
      lt.displacementmap,
      {
        referencePosition: { value: /* @__PURE__ */ new U() },
        nearDistance: { value: 1 },
        farDistance: { value: 1e3 }
      }
    ]),
    vertexShader: Vt.distanceRGBA_vert,
    fragmentShader: Vt.distanceRGBA_frag
  },
  shadow: {
    uniforms: /* @__PURE__ */ Te([
      lt.lights,
      lt.fog,
      {
        color: { value: /* @__PURE__ */ new Kt(0) },
        opacity: { value: 1 }
      }
    ]),
    vertexShader: Vt.shadow_vert,
    fragmentShader: Vt.shadow_frag
  }
};
tn.physical = {
  uniforms: /* @__PURE__ */ Te([
    tn.standard.uniforms,
    {
      clearcoat: { value: 0 },
      clearcoatMap: { value: null },
      clearcoatMapTransform: { value: /* @__PURE__ */ new zt() },
      clearcoatNormalMap: { value: null },
      clearcoatNormalMapTransform: { value: /* @__PURE__ */ new zt() },
      clearcoatNormalScale: { value: /* @__PURE__ */ new Rt(1, 1) },
      clearcoatRoughness: { value: 0 },
      clearcoatRoughnessMap: { value: null },
      clearcoatRoughnessMapTransform: { value: /* @__PURE__ */ new zt() },
      dispersion: { value: 0 },
      iridescence: { value: 0 },
      iridescenceMap: { value: null },
      iridescenceMapTransform: { value: /* @__PURE__ */ new zt() },
      iridescenceIOR: { value: 1.3 },
      iridescenceThicknessMinimum: { value: 100 },
      iridescenceThicknessMaximum: { value: 400 },
      iridescenceThicknessMap: { value: null },
      iridescenceThicknessMapTransform: { value: /* @__PURE__ */ new zt() },
      sheen: { value: 0 },
      sheenColor: { value: /* @__PURE__ */ new Kt(0) },
      sheenColorMap: { value: null },
      sheenColorMapTransform: { value: /* @__PURE__ */ new zt() },
      sheenRoughness: { value: 1 },
      sheenRoughnessMap: { value: null },
      sheenRoughnessMapTransform: { value: /* @__PURE__ */ new zt() },
      transmission: { value: 0 },
      transmissionMap: { value: null },
      transmissionMapTransform: { value: /* @__PURE__ */ new zt() },
      transmissionSamplerSize: { value: /* @__PURE__ */ new Rt() },
      transmissionSamplerMap: { value: null },
      thickness: { value: 0 },
      thicknessMap: { value: null },
      thicknessMapTransform: { value: /* @__PURE__ */ new zt() },
      attenuationDistance: { value: 0 },
      attenuationColor: { value: /* @__PURE__ */ new Kt(0) },
      specularColor: { value: /* @__PURE__ */ new Kt(1, 1, 1) },
      specularColorMap: { value: null },
      specularColorMapTransform: { value: /* @__PURE__ */ new zt() },
      specularIntensity: { value: 1 },
      specularIntensityMap: { value: null },
      specularIntensityMapTransform: { value: /* @__PURE__ */ new zt() },
      anisotropyVector: { value: /* @__PURE__ */ new Rt() },
      anisotropyMap: { value: null },
      anisotropyMapTransform: { value: /* @__PURE__ */ new zt() }
    }
  ]),
  vertexShader: Vt.meshphysical_vert,
  fragmentShader: Vt.meshphysical_frag
};
const Mr = { r: 0, b: 0, g: 0 }, Hn = /* @__PURE__ */ new nn(), Nd = /* @__PURE__ */ new se();
function Fd(i, t, e, n, r, s, o) {
  const a = new Kt(0);
  let l = s === !0 ? 0 : 1, h, u, f = null, d = 0, m = null;
  function _(A) {
    let b = A.isScene === !0 ? A.background : null;
    return b && b.isTexture && (b = (A.backgroundBlurriness > 0 ? e : t).get(b)), b;
  }
  function v(A) {
    let b = !1;
    const E = _(A);
    E === null ? c(a, l) : E && E.isColor && (c(E, 1), b = !0);
    const B = i.xr.getEnvironmentBlendMode();
    B === "additive" ? n.buffers.color.setClear(0, 0, 0, 1, o) : B === "alpha-blend" && n.buffers.color.setClear(0, 0, 0, 0, o), (i.autoClear || b) && (n.buffers.depth.setTest(!0), n.buffers.depth.setMask(!0), n.buffers.color.setMask(!0), i.clear(i.autoClearColor, i.autoClearDepth, i.autoClearStencil));
  }
  function p(A, b) {
    const E = _(b);
    E && (E.isCubeTexture || E.mapping === Wr) ? (u === void 0 && (u = new De(
      new Ui(1, 1, 1),
      new _n({
        name: "BackgroundCubeMaterial",
        uniforms: Di(tn.backgroundCube.uniforms),
        vertexShader: tn.backgroundCube.vertexShader,
        fragmentShader: tn.backgroundCube.fragmentShader,
        side: Ie,
        depthTest: !1,
        depthWrite: !1,
        fog: !1
      })
    ), u.geometry.deleteAttribute("normal"), u.geometry.deleteAttribute("uv"), u.onBeforeRender = function(B, L, w) {
      this.matrixWorld.copyPosition(w.matrixWorld);
    }, Object.defineProperty(u.material, "envMap", {
      get: function() {
        return this.uniforms.envMap.value;
      }
    }), r.update(u)), Hn.copy(b.backgroundRotation), Hn.x *= -1, Hn.y *= -1, Hn.z *= -1, E.isCubeTexture && E.isRenderTargetTexture === !1 && (Hn.y *= -1, Hn.z *= -1), u.material.uniforms.envMap.value = E, u.material.uniforms.flipEnvMap.value = E.isCubeTexture && E.isRenderTargetTexture === !1 ? -1 : 1, u.material.uniforms.backgroundBlurriness.value = b.backgroundBlurriness, u.material.uniforms.backgroundIntensity.value = b.backgroundIntensity, u.material.uniforms.backgroundRotation.value.setFromMatrix4(Nd.makeRotationFromEuler(Hn)), u.material.toneMapped = Zt.getTransfer(E.colorSpace) !== ee, (f !== E || d !== E.version || m !== i.toneMapping) && (u.material.needsUpdate = !0, f = E, d = E.version, m = i.toneMapping), u.layers.enableAll(), A.unshift(u, u.geometry, u.material, 0, 0, null)) : E && E.isTexture && (h === void 0 && (h = new De(
      new tr(2, 2),
      new _n({
        name: "BackgroundMaterial",
        uniforms: Di(tn.background.uniforms),
        vertexShader: tn.background.vertexShader,
        fragmentShader: tn.background.fragmentShader,
        side: Dn,
        depthTest: !1,
        depthWrite: !1,
        fog: !1
      })
    ), h.geometry.deleteAttribute("normal"), Object.defineProperty(h.material, "map", {
      get: function() {
        return this.uniforms.t2D.value;
      }
    }), r.update(h)), h.material.uniforms.t2D.value = E, h.material.uniforms.backgroundIntensity.value = b.backgroundIntensity, h.material.toneMapped = Zt.getTransfer(E.colorSpace) !== ee, E.matrixAutoUpdate === !0 && E.updateMatrix(), h.material.uniforms.uvTransform.value.copy(E.matrix), (f !== E || d !== E.version || m !== i.toneMapping) && (h.material.needsUpdate = !0, f = E, d = E.version, m = i.toneMapping), h.layers.enableAll(), A.unshift(h, h.geometry, h.material, 0, 0, null));
  }
  function c(A, b) {
    A.getRGB(Mr, Sl(i)), n.buffers.color.setClear(Mr.r, Mr.g, Mr.b, b, o);
  }
  return {
    getClearColor: function() {
      return a;
    },
    setClearColor: function(A, b = 1) {
      a.set(A), l = b, c(a, l);
    },
    getClearAlpha: function() {
      return l;
    },
    setClearAlpha: function(A) {
      l = A, c(a, l);
    },
    render: v,
    addToRenderList: p
  };
}
function Od(i, t) {
  const e = i.getParameter(i.MAX_VERTEX_ATTRIBS), n = {}, r = d(null);
  let s = r, o = !1;
  function a(M, C, X, z, K) {
    let Z = !1;
    const k = f(z, X, C);
    s !== k && (s = k, h(s.object)), Z = m(M, z, X, K), Z && _(M, z, X, K), K !== null && t.update(K, i.ELEMENT_ARRAY_BUFFER), (Z || o) && (o = !1, E(M, C, X, z), K !== null && i.bindBuffer(i.ELEMENT_ARRAY_BUFFER, t.get(K).buffer));
  }
  function l() {
    return i.createVertexArray();
  }
  function h(M) {
    return i.bindVertexArray(M);
  }
  function u(M) {
    return i.deleteVertexArray(M);
  }
  function f(M, C, X) {
    const z = X.wireframe === !0;
    let K = n[M.id];
    K === void 0 && (K = {}, n[M.id] = K);
    let Z = K[C.id];
    Z === void 0 && (Z = {}, K[C.id] = Z);
    let k = Z[z];
    return k === void 0 && (k = d(l()), Z[z] = k), k;
  }
  function d(M) {
    const C = [], X = [], z = [];
    for (let K = 0; K < e; K++)
      C[K] = 0, X[K] = 0, z[K] = 0;
    return {
      // for backward compatibility on non-VAO support browser
      geometry: null,
      program: null,
      wireframe: !1,
      newAttributes: C,
      enabledAttributes: X,
      attributeDivisors: z,
      object: M,
      attributes: {},
      index: null
    };
  }
  function m(M, C, X, z) {
    const K = s.attributes, Z = C.attributes;
    let k = 0;
    const $ = X.getAttributes();
    for (const H in $)
      if ($[H].location >= 0) {
        const ft = K[H];
        let St = Z[H];
        if (St === void 0 && (H === "instanceMatrix" && M.instanceMatrix && (St = M.instanceMatrix), H === "instanceColor" && M.instanceColor && (St = M.instanceColor)), ft === void 0 || ft.attribute !== St || St && ft.data !== St.data) return !0;
        k++;
      }
    return s.attributesNum !== k || s.index !== z;
  }
  function _(M, C, X, z) {
    const K = {}, Z = C.attributes;
    let k = 0;
    const $ = X.getAttributes();
    for (const H in $)
      if ($[H].location >= 0) {
        let ft = Z[H];
        ft === void 0 && (H === "instanceMatrix" && M.instanceMatrix && (ft = M.instanceMatrix), H === "instanceColor" && M.instanceColor && (ft = M.instanceColor));
        const St = {};
        St.attribute = ft, ft && ft.data && (St.data = ft.data), K[H] = St, k++;
      }
    s.attributes = K, s.attributesNum = k, s.index = z;
  }
  function v() {
    const M = s.newAttributes;
    for (let C = 0, X = M.length; C < X; C++)
      M[C] = 0;
  }
  function p(M) {
    c(M, 0);
  }
  function c(M, C) {
    const X = s.newAttributes, z = s.enabledAttributes, K = s.attributeDivisors;
    X[M] = 1, z[M] === 0 && (i.enableVertexAttribArray(M), z[M] = 1), K[M] !== C && (i.vertexAttribDivisor(M, C), K[M] = C);
  }
  function A() {
    const M = s.newAttributes, C = s.enabledAttributes;
    for (let X = 0, z = C.length; X < z; X++)
      C[X] !== M[X] && (i.disableVertexAttribArray(X), C[X] = 0);
  }
  function b(M, C, X, z, K, Z, k) {
    k === !0 ? i.vertexAttribIPointer(M, C, X, K, Z) : i.vertexAttribPointer(M, C, X, z, K, Z);
  }
  function E(M, C, X, z) {
    v();
    const K = z.attributes, Z = X.getAttributes(), k = C.defaultAttributeValues;
    for (const $ in Z) {
      const H = Z[$];
      if (H.location >= 0) {
        let st = K[$];
        if (st === void 0 && ($ === "instanceMatrix" && M.instanceMatrix && (st = M.instanceMatrix), $ === "instanceColor" && M.instanceColor && (st = M.instanceColor)), st !== void 0) {
          const ft = st.normalized, St = st.itemSize, Tt = t.get(st);
          if (Tt === void 0) continue;
          const Pt = Tt.buffer, V = Tt.type, et = Tt.bytesPerElement, Mt = V === i.INT || V === i.UNSIGNED_INT || st.gpuType === ya;
          if (st.isInterleavedBufferAttribute) {
            const ct = st.data, vt = ct.stride, Dt = st.offset;
            if (ct.isInstancedInterleavedBuffer) {
              for (let Ft = 0; Ft < H.locationSize; Ft++)
                c(H.location + Ft, ct.meshPerAttribute);
              M.isInstancedMesh !== !0 && z._maxInstanceCount === void 0 && (z._maxInstanceCount = ct.meshPerAttribute * ct.count);
            } else
              for (let Ft = 0; Ft < H.locationSize; Ft++)
                p(H.location + Ft);
            i.bindBuffer(i.ARRAY_BUFFER, Pt);
            for (let Ft = 0; Ft < H.locationSize; Ft++)
              b(
                H.location + Ft,
                St / H.locationSize,
                V,
                ft,
                vt * et,
                (Dt + St / H.locationSize * Ft) * et,
                Mt
              );
          } else {
            if (st.isInstancedBufferAttribute) {
              for (let ct = 0; ct < H.locationSize; ct++)
                c(H.location + ct, st.meshPerAttribute);
              M.isInstancedMesh !== !0 && z._maxInstanceCount === void 0 && (z._maxInstanceCount = st.meshPerAttribute * st.count);
            } else
              for (let ct = 0; ct < H.locationSize; ct++)
                p(H.location + ct);
            i.bindBuffer(i.ARRAY_BUFFER, Pt);
            for (let ct = 0; ct < H.locationSize; ct++)
              b(
                H.location + ct,
                St / H.locationSize,
                V,
                ft,
                St * et,
                St / H.locationSize * ct * et,
                Mt
              );
          }
        } else if (k !== void 0) {
          const ft = k[$];
          if (ft !== void 0)
            switch (ft.length) {
              case 2:
                i.vertexAttrib2fv(H.location, ft);
                break;
              case 3:
                i.vertexAttrib3fv(H.location, ft);
                break;
              case 4:
                i.vertexAttrib4fv(H.location, ft);
                break;
              default:
                i.vertexAttrib1fv(H.location, ft);
            }
        }
      }
    }
    A();
  }
  function B() {
    I();
    for (const M in n) {
      const C = n[M];
      for (const X in C) {
        const z = C[X];
        for (const K in z)
          u(z[K].object), delete z[K];
        delete C[X];
      }
      delete n[M];
    }
  }
  function L(M) {
    if (n[M.id] === void 0) return;
    const C = n[M.id];
    for (const X in C) {
      const z = C[X];
      for (const K in z)
        u(z[K].object), delete z[K];
      delete C[X];
    }
    delete n[M.id];
  }
  function w(M) {
    for (const C in n) {
      const X = n[C];
      if (X[M.id] === void 0) continue;
      const z = X[M.id];
      for (const K in z)
        u(z[K].object), delete z[K];
      delete X[M.id];
    }
  }
  function I() {
    S(), o = !0, s !== r && (s = r, h(s.object));
  }
  function S() {
    r.geometry = null, r.program = null, r.wireframe = !1;
  }
  return {
    setup: a,
    reset: I,
    resetDefaultState: S,
    dispose: B,
    releaseStatesOfGeometry: L,
    releaseStatesOfProgram: w,
    initAttributes: v,
    enableAttribute: p,
    disableUnusedAttributes: A
  };
}
function Bd(i, t, e) {
  let n;
  function r(h) {
    n = h;
  }
  function s(h, u) {
    i.drawArrays(n, h, u), e.update(u, n, 1);
  }
  function o(h, u, f) {
    f !== 0 && (i.drawArraysInstanced(n, h, u, f), e.update(u, n, f));
  }
  function a(h, u, f) {
    if (f === 0) return;
    t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n, h, 0, u, 0, f);
    let m = 0;
    for (let _ = 0; _ < f; _++)
      m += u[_];
    e.update(m, n, 1);
  }
  function l(h, u, f, d) {
    if (f === 0) return;
    const m = t.get("WEBGL_multi_draw");
    if (m === null)
      for (let _ = 0; _ < h.length; _++)
        o(h[_], u[_], d[_]);
    else {
      m.multiDrawArraysInstancedWEBGL(n, h, 0, u, 0, d, 0, f);
      let _ = 0;
      for (let v = 0; v < f; v++)
        _ += u[v] * d[v];
      e.update(_, n, 1);
    }
  }
  this.setMode = r, this.render = s, this.renderInstances = o, this.renderMultiDraw = a, this.renderMultiDrawInstances = l;
}
function zd(i, t, e, n) {
  let r;
  function s() {
    if (r !== void 0) return r;
    if (t.has("EXT_texture_filter_anisotropic") === !0) {
      const w = t.get("EXT_texture_filter_anisotropic");
      r = i.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT);
    } else
      r = 0;
    return r;
  }
  function o(w) {
    return !(w !== Je && n.convert(w) !== i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT));
  }
  function a(w) {
    const I = w === Ji && (t.has("EXT_color_buffer_half_float") || t.has("EXT_color_buffer_float"));
    return !(w !== mn && n.convert(w) !== i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE) && // Edge and Chrome Mac < 52 (#9513)
    w !== dn && !I);
  }
  function l(w) {
    if (w === "highp") {
      if (i.getShaderPrecisionFormat(i.VERTEX_SHADER, i.HIGH_FLOAT).precision > 0 && i.getShaderPrecisionFormat(i.FRAGMENT_SHADER, i.HIGH_FLOAT).precision > 0)
        return "highp";
      w = "mediump";
    }
    return w === "mediump" && i.getShaderPrecisionFormat(i.VERTEX_SHADER, i.MEDIUM_FLOAT).precision > 0 && i.getShaderPrecisionFormat(i.FRAGMENT_SHADER, i.MEDIUM_FLOAT).precision > 0 ? "mediump" : "lowp";
  }
  let h = e.precision !== void 0 ? e.precision : "highp";
  const u = l(h);
  u !== h && (console.warn("THREE.WebGLRenderer:", h, "not supported, using", u, "instead."), h = u);
  const f = e.logarithmicDepthBuffer === !0, d = e.reverseDepthBuffer === !0 && t.has("EXT_clip_control"), m = i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS), _ = i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS), v = i.getParameter(i.MAX_TEXTURE_SIZE), p = i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE), c = i.getParameter(i.MAX_VERTEX_ATTRIBS), A = i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS), b = i.getParameter(i.MAX_VARYING_VECTORS), E = i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS), B = _ > 0, L = i.getParameter(i.MAX_SAMPLES);
  return {
    isWebGL2: !0,
    // keeping this for backwards compatibility
    getMaxAnisotropy: s,
    getMaxPrecision: l,
    textureFormatReadable: o,
    textureTypeReadable: a,
    precision: h,
    logarithmicDepthBuffer: f,
    reverseDepthBuffer: d,
    maxTextures: m,
    maxVertexTextures: _,
    maxTextureSize: v,
    maxCubemapSize: p,
    maxAttributes: c,
    maxVertexUniforms: A,
    maxVaryings: b,
    maxFragmentUniforms: E,
    vertexTextures: B,
    maxSamples: L
  };
}
function Hd(i) {
  const t = this;
  let e = null, n = 0, r = !1, s = !1;
  const o = new wn(), a = new zt(), l = { value: null, needsUpdate: !1 };
  this.uniform = l, this.numPlanes = 0, this.numIntersection = 0, this.init = function(f, d) {
    const m = f.length !== 0 || d || // enable state of previous frame - the clipping code has to
    // run another frame in order to reset the state:
    n !== 0 || r;
    return r = d, n = f.length, m;
  }, this.beginShadows = function() {
    s = !0, u(null);
  }, this.endShadows = function() {
    s = !1;
  }, this.setGlobalState = function(f, d) {
    e = u(f, d, 0);
  }, this.setState = function(f, d, m) {
    const _ = f.clippingPlanes, v = f.clipIntersection, p = f.clipShadows, c = i.get(f);
    if (!r || _ === null || _.length === 0 || s && !p)
      s ? u(null) : h();
    else {
      const A = s ? 0 : n, b = A * 4;
      let E = c.clippingState || null;
      l.value = E, E = u(_, d, b, m);
      for (let B = 0; B !== b; ++B)
        E[B] = e[B];
      c.clippingState = E, this.numIntersection = v ? this.numPlanes : 0, this.numPlanes += A;
    }
  };
  function h() {
    l.value !== e && (l.value = e, l.needsUpdate = n > 0), t.numPlanes = n, t.numIntersection = 0;
  }
  function u(f, d, m, _) {
    const v = f !== null ? f.length : 0;
    let p = null;
    if (v !== 0) {
      if (p = l.value, _ !== !0 || p === null) {
        const c = m + v * 4, A = d.matrixWorldInverse;
        a.getNormalMatrix(A), (p === null || p.length < c) && (p = new Float32Array(c));
        for (let b = 0, E = m; b !== v; ++b, E += 4)
          o.copy(f[b]).applyMatrix4(A, a), o.normal.toArray(p, E), p[E + 3] = o.constant;
      }
      l.value = p, l.needsUpdate = !0;
    }
    return t.numPlanes = v, t.numIntersection = 0, p;
  }
}
function Vd(i) {
  let t = /* @__PURE__ */ new WeakMap();
  function e(o, a) {
    return a === Gs ? o.mapping = Ri : a === ks && (o.mapping = Ci), o;
  }
  function n(o) {
    if (o && o.isTexture) {
      const a = o.mapping;
      if (a === Gs || a === ks)
        if (t.has(o)) {
          const l = t.get(o).texture;
          return e(l, o.mapping);
        } else {
          const l = o.image;
          if (l && l.height > 0) {
            const h = new Jc(l.height);
            return h.fromEquirectangularTexture(i, o), t.set(o, h), o.addEventListener("dispose", r), e(h.texture, o.mapping);
          } else
            return null;
        }
    }
    return o;
  }
  function r(o) {
    const a = o.target;
    a.removeEventListener("dispose", r);
    const l = t.get(a);
    l !== void 0 && (t.delete(a), l.dispose());
  }
  function s() {
    t = /* @__PURE__ */ new WeakMap();
  }
  return {
    get: n,
    dispose: s
  };
}
class bl extends El {
  constructor(t = -1, e = 1, n = 1, r = -1, s = 0.1, o = 2e3) {
    super(), this.isOrthographicCamera = !0, this.type = "OrthographicCamera", this.zoom = 1, this.view = null, this.left = t, this.right = e, this.top = n, this.bottom = r, this.near = s, this.far = o, this.updateProjectionMatrix();
  }
  copy(t, e) {
    return super.copy(t, e), this.left = t.left, this.right = t.right, this.top = t.top, this.bottom = t.bottom, this.near = t.near, this.far = t.far, this.zoom = t.zoom, this.view = t.view === null ? null : Object.assign({}, t.view), this;
  }
  setViewOffset(t, e, n, r, s, o) {
    this.view === null && (this.view = {
      enabled: !0,
      fullWidth: 1,
      fullHeight: 1,
      offsetX: 0,
      offsetY: 0,
      width: 1,
      height: 1
    }), this.view.enabled = !0, this.view.fullWidth = t, this.view.fullHeight = e, this.view.offsetX = n, this.view.offsetY = r, this.view.width = s, this.view.height = o, this.updateProjectionMatrix();
  }
  clearViewOffset() {
    this.view !== null && (this.view.enabled = !1), this.updateProjectionMatrix();
  }
  updateProjectionMatrix() {
    const t = (this.right - this.left) / (2 * this.zoom), e = (this.top - this.bottom) / (2 * this.zoom), n = (this.right + this.left) / 2, r = (this.top + this.bottom) / 2;
    let s = n - t, o = n + t, a = r + e, l = r - e;
    if (this.view !== null && this.view.enabled) {
      const h = (this.right - this.left) / this.view.fullWidth / this.zoom, u = (this.top - this.bottom) / this.view.fullHeight / this.zoom;
      s += h * this.view.offsetX, o = s + h * this.view.width, a -= u * this.view.offsetY, l = a - u * this.view.height;
    }
    this.projectionMatrix.makeOrthographic(s, o, a, l, this.near, this.far, this.coordinateSystem), this.projectionMatrixInverse.copy(this.projectionMatrix).invert();
  }
  toJSON(t) {
    const e = super.toJSON(t);
    return e.object.zoom = this.zoom, e.object.left = this.left, e.object.right = this.right, e.object.top = this.top, e.object.bottom = this.bottom, e.object.near = this.near, e.object.far = this.far, this.view !== null && (e.object.view = Object.assign({}, this.view)), e;
  }
}
const Mi = 4, co = [0.125, 0.215, 0.35, 0.446, 0.526, 0.582], Wn = 20, vs = /* @__PURE__ */ new bl(), ho = /* @__PURE__ */ new Kt();
let xs = null, Ms = 0, Ss = 0, Es = !1;
const Gn = (1 + Math.sqrt(5)) / 2, pi = 1 / Gn, uo = [
  /* @__PURE__ */ new U(-Gn, pi, 0),
  /* @__PURE__ */ new U(Gn, pi, 0),
  /* @__PURE__ */ new U(-pi, 0, Gn),
  /* @__PURE__ */ new U(pi, 0, Gn),
  /* @__PURE__ */ new U(0, Gn, -pi),
  /* @__PURE__ */ new U(0, Gn, pi),
  /* @__PURE__ */ new U(-1, 1, -1),
  /* @__PURE__ */ new U(1, 1, -1),
  /* @__PURE__ */ new U(-1, 1, 1),
  /* @__PURE__ */ new U(1, 1, 1)
];
class fo {
  constructor(t) {
    this._renderer = t, this._pingPongRenderTarget = null, this._lodMax = 0, this._cubeSize = 0, this._lodPlanes = [], this._sizeLods = [], this._sigmas = [], this._blurMaterial = null, this._cubemapMaterial = null, this._equirectMaterial = null, this._compileMaterial(this._blurMaterial);
  }
  /**
   * Generates a PMREM from a supplied Scene, which can be faster than using an
   * image if networking bandwidth is low. Optional sigma specifies a blur radius
   * in radians to be applied to the scene before PMREM generation. Optional near
   * and far planes ensure the scene is rendered in its entirety (the cubeCamera
   * is placed at the origin).
   */
  fromScene(t, e = 0, n = 0.1, r = 100) {
    xs = this._renderer.getRenderTarget(), Ms = this._renderer.getActiveCubeFace(), Ss = this._renderer.getActiveMipmapLevel(), Es = this._renderer.xr.enabled, this._renderer.xr.enabled = !1, this._setSize(256);
    const s = this._allocateTargets();
    return s.depthBuffer = !0, this._sceneToCubeUV(t, n, r, s), e > 0 && this._blur(s, 0, 0, e), this._applyPMREM(s), this._cleanup(s), s;
  }
  /**
   * Generates a PMREM from an equirectangular texture, which can be either LDR
   * or HDR. The ideal input image size is 1k (1024 x 512),
   * as this matches best with the 256 x 256 cubemap output.
   * The smallest supported equirectangular image size is 64 x 32.
   */
  fromEquirectangular(t, e = null) {
    return this._fromTexture(t, e);
  }
  /**
   * Generates a PMREM from an cubemap texture, which can be either LDR
   * or HDR. The ideal input cube size is 256 x 256,
   * as this matches best with the 256 x 256 cubemap output.
   * The smallest supported cube size is 16 x 16.
   */
  fromCubemap(t, e = null) {
    return this._fromTexture(t, e);
  }
  /**
   * Pre-compiles the cubemap shader. You can get faster start-up by invoking this method during
   * your texture's network fetch for increased concurrency.
   */
  compileCubemapShader() {
    this._cubemapMaterial === null && (this._cubemapMaterial = _o(), this._compileMaterial(this._cubemapMaterial));
  }
  /**
   * Pre-compiles the equirectangular shader. You can get faster start-up by invoking this method during
   * your texture's network fetch for increased concurrency.
   */
  compileEquirectangularShader() {
    this._equirectMaterial === null && (this._equirectMaterial = mo(), this._compileMaterial(this._equirectMaterial));
  }
  /**
   * Disposes of the PMREMGenerator's internal memory. Note that PMREMGenerator is a static class,
   * so you should not need more than one PMREMGenerator object. If you do, calling dispose() on
   * one of them will cause any others to also become unusable.
   */
  dispose() {
    this._dispose(), this._cubemapMaterial !== null && this._cubemapMaterial.dispose(), this._equirectMaterial !== null && this._equirectMaterial.dispose();
  }
  // private interface
  _setSize(t) {
    this._lodMax = Math.floor(Math.log2(t)), this._cubeSize = Math.pow(2, this._lodMax);
  }
  _dispose() {
    this._blurMaterial !== null && this._blurMaterial.dispose(), this._pingPongRenderTarget !== null && this._pingPongRenderTarget.dispose();
    for (let t = 0; t < this._lodPlanes.length; t++)
      this._lodPlanes[t].dispose();
  }
  _cleanup(t) {
    this._renderer.setRenderTarget(xs, Ms, Ss), this._renderer.xr.enabled = Es, t.scissorTest = !1, Sr(t, 0, 0, t.width, t.height);
  }
  _fromTexture(t, e) {
    t.mapping === Ri || t.mapping === Ci ? this._setSize(t.image.length === 0 ? 16 : t.image[0].width || t.image[0].image.width) : this._setSize(t.image.width / 4), xs = this._renderer.getRenderTarget(), Ms = this._renderer.getActiveCubeFace(), Ss = this._renderer.getActiveMipmapLevel(), Es = this._renderer.xr.enabled, this._renderer.xr.enabled = !1;
    const n = e || this._allocateTargets();
    return this._textureToCubeUV(t, n), this._applyPMREM(n), this._cleanup(n), n;
  }
  _allocateTargets() {
    const t = 3 * Math.max(this._cubeSize, 112), e = 4 * this._cubeSize, n = {
      magFilter: $e,
      minFilter: $e,
      generateMipmaps: !1,
      type: Ji,
      format: Je,
      colorSpace: Ii,
      depthBuffer: !1
    }, r = po(t, e, n);
    if (this._pingPongRenderTarget === null || this._pingPongRenderTarget.width !== t || this._pingPongRenderTarget.height !== e) {
      this._pingPongRenderTarget !== null && this._dispose(), this._pingPongRenderTarget = po(t, e, n);
      const { _lodMax: s } = this;
      ({ sizeLods: this._sizeLods, lodPlanes: this._lodPlanes, sigmas: this._sigmas } = Gd(s)), this._blurMaterial = kd(s, t, e);
    }
    return r;
  }
  _compileMaterial(t) {
    const e = new De(this._lodPlanes[0], t);
    this._renderer.compile(e, vs);
  }
  _sceneToCubeUV(t, e, n, r) {
    const a = new Ve(90, 1, e, n), l = [1, -1, 1, 1, 1, 1], h = [1, 1, 1, -1, -1, -1], u = this._renderer, f = u.autoClear, d = u.toneMapping;
    u.getClearColor(ho), u.toneMapping = Pn, u.autoClear = !1;
    const m = new Zi({
      name: "PMREM.Background",
      side: Ie,
      depthWrite: !1,
      depthTest: !1
    }), _ = new De(new Ui(), m);
    let v = !1;
    const p = t.background;
    p ? p.isColor && (m.color.copy(p), t.background = null, v = !0) : (m.color.copy(ho), v = !0);
    for (let c = 0; c < 6; c++) {
      const A = c % 3;
      A === 0 ? (a.up.set(0, l[c], 0), a.lookAt(h[c], 0, 0)) : A === 1 ? (a.up.set(0, 0, l[c]), a.lookAt(0, h[c], 0)) : (a.up.set(0, l[c], 0), a.lookAt(0, 0, h[c]));
      const b = this._cubeSize;
      Sr(r, A * b, c > 2 ? b : 0, b, b), u.setRenderTarget(r), v && u.render(_, a), u.render(t, a);
    }
    _.geometry.dispose(), _.material.dispose(), u.toneMapping = d, u.autoClear = f, t.background = p;
  }
  _textureToCubeUV(t, e) {
    const n = this._renderer, r = t.mapping === Ri || t.mapping === Ci;
    r ? (this._cubemapMaterial === null && (this._cubemapMaterial = _o()), this._cubemapMaterial.uniforms.flipEnvMap.value = t.isRenderTargetTexture === !1 ? -1 : 1) : this._equirectMaterial === null && (this._equirectMaterial = mo());
    const s = r ? this._cubemapMaterial : this._equirectMaterial, o = new De(this._lodPlanes[0], s), a = s.uniforms;
    a.envMap.value = t;
    const l = this._cubeSize;
    Sr(e, 0, 0, 3 * l, 2 * l), n.setRenderTarget(e), n.render(o, vs);
  }
  _applyPMREM(t) {
    const e = this._renderer, n = e.autoClear;
    e.autoClear = !1;
    const r = this._lodPlanes.length;
    for (let s = 1; s < r; s++) {
      const o = Math.sqrt(this._sigmas[s] * this._sigmas[s] - this._sigmas[s - 1] * this._sigmas[s - 1]), a = uo[(r - s - 1) % uo.length];
      this._blur(t, s - 1, s, o, a);
    }
    e.autoClear = n;
  }
  /**
   * This is a two-pass Gaussian blur for a cubemap. Normally this is done
   * vertically and horizontally, but this breaks down on a cube. Here we apply
   * the blur latitudinally (around the poles), and then longitudinally (towards
   * the poles) to approximate the orthogonally-separable blur. It is least
   * accurate at the poles, but still does a decent job.
   */
  _blur(t, e, n, r, s) {
    const o = this._pingPongRenderTarget;
    this._halfBlur(
      t,
      o,
      e,
      n,
      r,
      "latitudinal",
      s
    ), this._halfBlur(
      o,
      t,
      n,
      n,
      r,
      "longitudinal",
      s
    );
  }
  _halfBlur(t, e, n, r, s, o, a) {
    const l = this._renderer, h = this._blurMaterial;
    o !== "latitudinal" && o !== "longitudinal" && console.error(
      "blur direction must be either latitudinal or longitudinal!"
    );
    const u = 3, f = new De(this._lodPlanes[r], h), d = h.uniforms, m = this._sizeLods[n] - 1, _ = isFinite(s) ? Math.PI / (2 * m) : 2 * Math.PI / (2 * Wn - 1), v = s / _, p = isFinite(s) ? 1 + Math.floor(u * v) : Wn;
    p > Wn && console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${Wn}`);
    const c = [];
    let A = 0;
    for (let w = 0; w < Wn; ++w) {
      const I = w / v, S = Math.exp(-I * I / 2);
      c.push(S), w === 0 ? A += S : w < p && (A += 2 * S);
    }
    for (let w = 0; w < c.length; w++)
      c[w] = c[w] / A;
    d.envMap.value = t.texture, d.samples.value = p, d.weights.value = c, d.latitudinal.value = o === "latitudinal", a && (d.poleAxis.value = a);
    const { _lodMax: b } = this;
    d.dTheta.value = _, d.mipInt.value = b - n;
    const E = this._sizeLods[r], B = 3 * E * (r > b - Mi ? r - b + Mi : 0), L = 4 * (this._cubeSize - E);
    Sr(e, B, L, 3 * E, 2 * E), l.setRenderTarget(e), l.render(f, vs);
  }
}
function Gd(i) {
  const t = [], e = [], n = [];
  let r = i;
  const s = i - Mi + 1 + co.length;
  for (let o = 0; o < s; o++) {
    const a = Math.pow(2, r);
    e.push(a);
    let l = 1 / a;
    o > i - Mi ? l = co[o - i + Mi - 1] : o === 0 && (l = 0), n.push(l);
    const h = 1 / (a - 2), u = -h, f = 1 + h, d = [u, u, f, u, f, f, u, u, f, f, u, f], m = 6, _ = 6, v = 3, p = 2, c = 1, A = new Float32Array(v * _ * m), b = new Float32Array(p * _ * m), E = new Float32Array(c * _ * m);
    for (let L = 0; L < m; L++) {
      const w = L % 3 * 2 / 3 - 1, I = L > 2 ? 0 : -1, S = [
        w,
        I,
        0,
        w + 2 / 3,
        I,
        0,
        w + 2 / 3,
        I + 1,
        0,
        w,
        I,
        0,
        w + 2 / 3,
        I + 1,
        0,
        w,
        I + 1,
        0
      ];
      A.set(S, v * _ * L), b.set(d, p * _ * L);
      const M = [L, L, L, L, L, L];
      E.set(M, c * _ * L);
    }
    const B = new xe();
    B.setAttribute("position", new Ae(A, v)), B.setAttribute("uv", new Ae(b, p)), B.setAttribute("faceIndex", new Ae(E, c)), t.push(B), r > Mi && r--;
  }
  return { lodPlanes: t, sizeLods: e, sigmas: n };
}
function po(i, t, e) {
  const n = new jn(i, t, e);
  return n.texture.mapping = Wr, n.texture.name = "PMREM.cubeUv", n.scissorTest = !0, n;
}
function Sr(i, t, e, n, r) {
  i.viewport.set(t, e, n, r), i.scissor.set(t, e, n, r);
}
function kd(i, t, e) {
  const n = new Float32Array(Wn), r = new U(0, 1, 0);
  return new _n({
    name: "SphericalGaussianBlur",
    defines: {
      n: Wn,
      CUBEUV_TEXEL_WIDTH: 1 / t,
      CUBEUV_TEXEL_HEIGHT: 1 / e,
      CUBEUV_MAX_MIP: `${i}.0`
    },
    uniforms: {
      envMap: { value: null },
      samples: { value: 1 },
      weights: { value: n },
      latitudinal: { value: !1 },
      dTheta: { value: 0 },
      mipInt: { value: 0 },
      poleAxis: { value: r }
    },
    vertexShader: La(),
    fragmentShader: (
      /* glsl */
      `

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`
    ),
    blending: Cn,
    depthTest: !1,
    depthWrite: !1
  });
}
function mo() {
  return new _n({
    name: "EquirectangularToCubeUV",
    uniforms: {
      envMap: { value: null }
    },
    vertexShader: La(),
    fragmentShader: (
      /* glsl */
      `

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`
    ),
    blending: Cn,
    depthTest: !1,
    depthWrite: !1
  });
}
function _o() {
  return new _n({
    name: "CubemapToCubeUV",
    uniforms: {
      envMap: { value: null },
      flipEnvMap: { value: -1 }
    },
    vertexShader: La(),
    fragmentShader: (
      /* glsl */
      `

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`
    ),
    blending: Cn,
    depthTest: !1,
    depthWrite: !1
  });
}
function La() {
  return (
    /* glsl */
    `

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`
  );
}
function Wd(i) {
  let t = /* @__PURE__ */ new WeakMap(), e = null;
  function n(a) {
    if (a && a.isTexture) {
      const l = a.mapping, h = l === Gs || l === ks, u = l === Ri || l === Ci;
      if (h || u) {
        let f = t.get(a);
        const d = f !== void 0 ? f.texture.pmremVersion : 0;
        if (a.isRenderTargetTexture && a.pmremVersion !== d)
          return e === null && (e = new fo(i)), f = h ? e.fromEquirectangular(a, f) : e.fromCubemap(a, f), f.texture.pmremVersion = a.pmremVersion, t.set(a, f), f.texture;
        if (f !== void 0)
          return f.texture;
        {
          const m = a.image;
          return h && m && m.height > 0 || u && m && r(m) ? (e === null && (e = new fo(i)), f = h ? e.fromEquirectangular(a) : e.fromCubemap(a), f.texture.pmremVersion = a.pmremVersion, t.set(a, f), a.addEventListener("dispose", s), f.texture) : null;
        }
      }
    }
    return a;
  }
  function r(a) {
    let l = 0;
    const h = 6;
    for (let u = 0; u < h; u++)
      a[u] !== void 0 && l++;
    return l === h;
  }
  function s(a) {
    const l = a.target;
    l.removeEventListener("dispose", s);
    const h = t.get(l);
    h !== void 0 && (t.delete(l), h.dispose());
  }
  function o() {
    t = /* @__PURE__ */ new WeakMap(), e !== null && (e.dispose(), e = null);
  }
  return {
    get: n,
    dispose: o
  };
}
function Xd(i) {
  const t = {};
  function e(n) {
    if (t[n] !== void 0)
      return t[n];
    let r;
    switch (n) {
      case "WEBGL_depth_texture":
        r = i.getExtension("WEBGL_depth_texture") || i.getExtension("MOZ_WEBGL_depth_texture") || i.getExtension("WEBKIT_WEBGL_depth_texture");
        break;
      case "EXT_texture_filter_anisotropic":
        r = i.getExtension("EXT_texture_filter_anisotropic") || i.getExtension("MOZ_EXT_texture_filter_anisotropic") || i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");
        break;
      case "WEBGL_compressed_texture_s3tc":
        r = i.getExtension("WEBGL_compressed_texture_s3tc") || i.getExtension("MOZ_WEBGL_compressed_texture_s3tc") || i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");
        break;
      case "WEBGL_compressed_texture_pvrtc":
        r = i.getExtension("WEBGL_compressed_texture_pvrtc") || i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");
        break;
      default:
        r = i.getExtension(n);
    }
    return t[n] = r, r;
  }
  return {
    has: function(n) {
      return e(n) !== null;
    },
    init: function() {
      e("EXT_color_buffer_float"), e("WEBGL_clip_cull_distance"), e("OES_texture_float_linear"), e("EXT_color_buffer_half_float"), e("WEBGL_multisampled_render_to_texture"), e("WEBGL_render_shared_exponent");
    },
    get: function(n) {
      const r = e(n);
      return r === null && Yi("THREE.WebGLRenderer: " + n + " extension not supported."), r;
    }
  };
}
function Yd(i, t, e, n) {
  const r = {}, s = /* @__PURE__ */ new WeakMap();
  function o(f) {
    const d = f.target;
    d.index !== null && t.remove(d.index);
    for (const _ in d.attributes)
      t.remove(d.attributes[_]);
    for (const _ in d.morphAttributes) {
      const v = d.morphAttributes[_];
      for (let p = 0, c = v.length; p < c; p++)
        t.remove(v[p]);
    }
    d.removeEventListener("dispose", o), delete r[d.id];
    const m = s.get(d);
    m && (t.remove(m), s.delete(d)), n.releaseStatesOfGeometry(d), d.isInstancedBufferGeometry === !0 && delete d._maxInstanceCount, e.memory.geometries--;
  }
  function a(f, d) {
    return r[d.id] === !0 || (d.addEventListener("dispose", o), r[d.id] = !0, e.memory.geometries++), d;
  }
  function l(f) {
    const d = f.attributes;
    for (const _ in d)
      t.update(d[_], i.ARRAY_BUFFER);
    const m = f.morphAttributes;
    for (const _ in m) {
      const v = m[_];
      for (let p = 0, c = v.length; p < c; p++)
        t.update(v[p], i.ARRAY_BUFFER);
    }
  }
  function h(f) {
    const d = [], m = f.index, _ = f.attributes.position;
    let v = 0;
    if (m !== null) {
      const A = m.array;
      v = m.version;
      for (let b = 0, E = A.length; b < E; b += 3) {
        const B = A[b + 0], L = A[b + 1], w = A[b + 2];
        d.push(B, L, L, w, w, B);
      }
    } else if (_ !== void 0) {
      const A = _.array;
      v = _.version;
      for (let b = 0, E = A.length / 3 - 1; b < E; b += 3) {
        const B = b + 0, L = b + 1, w = b + 2;
        d.push(B, L, L, w, w, B);
      }
    } else
      return;
    const p = new (ml(d) ? Ml : xl)(d, 1);
    p.version = v;
    const c = s.get(f);
    c && t.remove(c), s.set(f, p);
  }
  function u(f) {
    const d = s.get(f);
    if (d) {
      const m = f.index;
      m !== null && d.version < m.version && h(f);
    } else
      h(f);
    return s.get(f);
  }
  return {
    get: a,
    update: l,
    getWireframeAttribute: u
  };
}
function qd(i, t, e) {
  let n;
  function r(d) {
    n = d;
  }
  let s, o;
  function a(d) {
    s = d.type, o = d.bytesPerElement;
  }
  function l(d, m) {
    i.drawElements(n, m, s, d * o), e.update(m, n, 1);
  }
  function h(d, m, _) {
    _ !== 0 && (i.drawElementsInstanced(n, m, s, d * o, _), e.update(m, n, _));
  }
  function u(d, m, _) {
    if (_ === 0) return;
    t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n, m, 0, s, d, 0, _);
    let p = 0;
    for (let c = 0; c < _; c++)
      p += m[c];
    e.update(p, n, 1);
  }
  function f(d, m, _, v) {
    if (_ === 0) return;
    const p = t.get("WEBGL_multi_draw");
    if (p === null)
      for (let c = 0; c < d.length; c++)
        h(d[c] / o, m[c], v[c]);
    else {
      p.multiDrawElementsInstancedWEBGL(n, m, 0, s, d, 0, v, 0, _);
      let c = 0;
      for (let A = 0; A < _; A++)
        c += m[A] * v[A];
      e.update(c, n, 1);
    }
  }
  this.setMode = r, this.setIndex = a, this.render = l, this.renderInstances = h, this.renderMultiDraw = u, this.renderMultiDrawInstances = f;
}
function jd(i) {
  const t = {
    geometries: 0,
    textures: 0
  }, e = {
    frame: 0,
    calls: 0,
    triangles: 0,
    points: 0,
    lines: 0
  };
  function n(s, o, a) {
    switch (e.calls++, o) {
      case i.TRIANGLES:
        e.triangles += a * (s / 3);
        break;
      case i.LINES:
        e.lines += a * (s / 2);
        break;
      case i.LINE_STRIP:
        e.lines += a * (s - 1);
        break;
      case i.LINE_LOOP:
        e.lines += a * s;
        break;
      case i.POINTS:
        e.points += a * s;
        break;
      default:
        console.error("THREE.WebGLInfo: Unknown draw mode:", o);
        break;
    }
  }
  function r() {
    e.calls = 0, e.triangles = 0, e.points = 0, e.lines = 0;
  }
  return {
    memory: t,
    render: e,
    programs: null,
    autoReset: !0,
    reset: r,
    update: n
  };
}
function Kd(i, t, e) {
  const n = /* @__PURE__ */ new WeakMap(), r = new ce();
  function s(o, a, l) {
    const h = o.morphTargetInfluences, u = a.morphAttributes.position || a.morphAttributes.normal || a.morphAttributes.color, f = u !== void 0 ? u.length : 0;
    let d = n.get(a);
    if (d === void 0 || d.count !== f) {
      let M = function() {
        I.dispose(), n.delete(a), a.removeEventListener("dispose", M);
      };
      var m = M;
      d !== void 0 && d.texture.dispose();
      const _ = a.morphAttributes.position !== void 0, v = a.morphAttributes.normal !== void 0, p = a.morphAttributes.color !== void 0, c = a.morphAttributes.position || [], A = a.morphAttributes.normal || [], b = a.morphAttributes.color || [];
      let E = 0;
      _ === !0 && (E = 1), v === !0 && (E = 2), p === !0 && (E = 3);
      let B = a.attributes.position.count * E, L = 1;
      B > t.maxTextureSize && (L = Math.ceil(B / t.maxTextureSize), B = t.maxTextureSize);
      const w = new Float32Array(B * L * 4 * f), I = new gl(w, B, L, f);
      I.type = dn, I.needsUpdate = !0;
      const S = E * 4;
      for (let C = 0; C < f; C++) {
        const X = c[C], z = A[C], K = b[C], Z = B * L * 4 * C;
        for (let k = 0; k < X.count; k++) {
          const $ = k * S;
          _ === !0 && (r.fromBufferAttribute(X, k), w[Z + $ + 0] = r.x, w[Z + $ + 1] = r.y, w[Z + $ + 2] = r.z, w[Z + $ + 3] = 0), v === !0 && (r.fromBufferAttribute(z, k), w[Z + $ + 4] = r.x, w[Z + $ + 5] = r.y, w[Z + $ + 6] = r.z, w[Z + $ + 7] = 0), p === !0 && (r.fromBufferAttribute(K, k), w[Z + $ + 8] = r.x, w[Z + $ + 9] = r.y, w[Z + $ + 10] = r.z, w[Z + $ + 11] = K.itemSize === 4 ? r.w : 1);
        }
      }
      d = {
        count: f,
        texture: I,
        size: new Rt(B, L)
      }, n.set(a, d), a.addEventListener("dispose", M);
    }
    if (o.isInstancedMesh === !0 && o.morphTexture !== null)
      l.getUniforms().setValue(i, "morphTexture", o.morphTexture, e);
    else {
      let _ = 0;
      for (let p = 0; p < h.length; p++)
        _ += h[p];
      const v = a.morphTargetsRelative ? 1 : 1 - _;
      l.getUniforms().setValue(i, "morphTargetBaseInfluence", v), l.getUniforms().setValue(i, "morphTargetInfluences", h);
    }
    l.getUniforms().setValue(i, "morphTargetsTexture", d.texture, e), l.getUniforms().setValue(i, "morphTargetsTextureSize", d.size);
  }
  return {
    update: s
  };
}
function Zd(i, t, e, n) {
  let r = /* @__PURE__ */ new WeakMap();
  function s(l) {
    const h = n.render.frame, u = l.geometry, f = t.get(l, u);
    if (r.get(f) !== h && (t.update(f), r.set(f, h)), l.isInstancedMesh && (l.hasEventListener("dispose", a) === !1 && l.addEventListener("dispose", a), r.get(l) !== h && (e.update(l.instanceMatrix, i.ARRAY_BUFFER), l.instanceColor !== null && e.update(l.instanceColor, i.ARRAY_BUFFER), r.set(l, h))), l.isSkinnedMesh) {
      const d = l.skeleton;
      r.get(d) !== h && (d.update(), r.set(d, h));
    }
    return f;
  }
  function o() {
    r = /* @__PURE__ */ new WeakMap();
  }
  function a(l) {
    const h = l.target;
    h.removeEventListener("dispose", a), e.remove(h.instanceMatrix), h.instanceColor !== null && e.remove(h.instanceColor);
  }
  return {
    update: s,
    dispose: o
  };
}
class Al extends we {
  constructor(t, e, n, r, s, o, a, l, h, u = bi) {
    if (u !== bi && u !== Li)
      throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");
    n === void 0 && u === bi && (n = qn), n === void 0 && u === Li && (n = Pi), super(null, r, s, o, a, l, u, n, h), this.isDepthTexture = !0, this.image = { width: t, height: e }, this.magFilter = a !== void 0 ? a : Qe, this.minFilter = l !== void 0 ? l : Qe, this.flipY = !1, this.generateMipmaps = !1, this.compareFunction = null;
  }
  copy(t) {
    return super.copy(t), this.compareFunction = t.compareFunction, this;
  }
  toJSON(t) {
    const e = super.toJSON(t);
    return this.compareFunction !== null && (e.compareFunction = this.compareFunction), e;
  }
}
const wl = /* @__PURE__ */ new we(), go = /* @__PURE__ */ new Al(1, 1), Rl = /* @__PURE__ */ new gl(), Cl = /* @__PURE__ */ new Fc(), Pl = /* @__PURE__ */ new yl(), vo = [], xo = [], Mo = new Float32Array(16), So = new Float32Array(9), Eo = new Float32Array(4);
function Ni(i, t, e) {
  const n = i[0];
  if (n <= 0 || n > 0) return i;
  const r = t * e;
  let s = vo[r];
  if (s === void 0 && (s = new Float32Array(r), vo[r] = s), t !== 0) {
    n.toArray(s, 0);
    for (let o = 1, a = 0; o !== t; ++o)
      a += e, i[o].toArray(s, a);
  }
  return s;
}
function me(i, t) {
  if (i.length !== t.length) return !1;
  for (let e = 0, n = i.length; e < n; e++)
    if (i[e] !== t[e]) return !1;
  return !0;
}
function _e(i, t) {
  for (let e = 0, n = t.length; e < n; e++)
    i[e] = t[e];
}
function jr(i, t) {
  let e = xo[t];
  e === void 0 && (e = new Int32Array(t), xo[t] = e);
  for (let n = 0; n !== t; ++n)
    e[n] = i.allocateTextureUnit();
  return e;
}
function $d(i, t) {
  const e = this.cache;
  e[0] !== t && (i.uniform1f(this.addr, t), e[0] = t);
}
function Jd(i, t) {
  const e = this.cache;
  if (t.x !== void 0)
    (e[0] !== t.x || e[1] !== t.y) && (i.uniform2f(this.addr, t.x, t.y), e[0] = t.x, e[1] = t.y);
  else {
    if (me(e, t)) return;
    i.uniform2fv(this.addr, t), _e(e, t);
  }
}
function Qd(i, t) {
  const e = this.cache;
  if (t.x !== void 0)
    (e[0] !== t.x || e[1] !== t.y || e[2] !== t.z) && (i.uniform3f(this.addr, t.x, t.y, t.z), e[0] = t.x, e[1] = t.y, e[2] = t.z);
  else if (t.r !== void 0)
    (e[0] !== t.r || e[1] !== t.g || e[2] !== t.b) && (i.uniform3f(this.addr, t.r, t.g, t.b), e[0] = t.r, e[1] = t.g, e[2] = t.b);
  else {
    if (me(e, t)) return;
    i.uniform3fv(this.addr, t), _e(e, t);
  }
}
function tf(i, t) {
  const e = this.cache;
  if (t.x !== void 0)
    (e[0] !== t.x || e[1] !== t.y || e[2] !== t.z || e[3] !== t.w) && (i.uniform4f(this.addr, t.x, t.y, t.z, t.w), e[0] = t.x, e[1] = t.y, e[2] = t.z, e[3] = t.w);
  else {
    if (me(e, t)) return;
    i.uniform4fv(this.addr, t), _e(e, t);
  }
}
function ef(i, t) {
  const e = this.cache, n = t.elements;
  if (n === void 0) {
    if (me(e, t)) return;
    i.uniformMatrix2fv(this.addr, !1, t), _e(e, t);
  } else {
    if (me(e, n)) return;
    Eo.set(n), i.uniformMatrix2fv(this.addr, !1, Eo), _e(e, n);
  }
}
function nf(i, t) {
  const e = this.cache, n = t.elements;
  if (n === void 0) {
    if (me(e, t)) return;
    i.uniformMatrix3fv(this.addr, !1, t), _e(e, t);
  } else {
    if (me(e, n)) return;
    So.set(n), i.uniformMatrix3fv(this.addr, !1, So), _e(e, n);
  }
}
function rf(i, t) {
  const e = this.cache, n = t.elements;
  if (n === void 0) {
    if (me(e, t)) return;
    i.uniformMatrix4fv(this.addr, !1, t), _e(e, t);
  } else {
    if (me(e, n)) return;
    Mo.set(n), i.uniformMatrix4fv(this.addr, !1, Mo), _e(e, n);
  }
}
function sf(i, t) {
  const e = this.cache;
  e[0] !== t && (i.uniform1i(this.addr, t), e[0] = t);
}
function af(i, t) {
  const e = this.cache;
  if (t.x !== void 0)
    (e[0] !== t.x || e[1] !== t.y) && (i.uniform2i(this.addr, t.x, t.y), e[0] = t.x, e[1] = t.y);
  else {
    if (me(e, t)) return;
    i.uniform2iv(this.addr, t), _e(e, t);
  }
}
function of(i, t) {
  const e = this.cache;
  if (t.x !== void 0)
    (e[0] !== t.x || e[1] !== t.y || e[2] !== t.z) && (i.uniform3i(this.addr, t.x, t.y, t.z), e[0] = t.x, e[1] = t.y, e[2] = t.z);
  else {
    if (me(e, t)) return;
    i.uniform3iv(this.addr, t), _e(e, t);
  }
}
function lf(i, t) {
  const e = this.cache;
  if (t.x !== void 0)
    (e[0] !== t.x || e[1] !== t.y || e[2] !== t.z || e[3] !== t.w) && (i.uniform4i(this.addr, t.x, t.y, t.z, t.w), e[0] = t.x, e[1] = t.y, e[2] = t.z, e[3] = t.w);
  else {
    if (me(e, t)) return;
    i.uniform4iv(this.addr, t), _e(e, t);
  }
}
function cf(i, t) {
  const e = this.cache;
  e[0] !== t && (i.uniform1ui(this.addr, t), e[0] = t);
}
function hf(i, t) {
  const e = this.cache;
  if (t.x !== void 0)
    (e[0] !== t.x || e[1] !== t.y) && (i.uniform2ui(this.addr, t.x, t.y), e[0] = t.x, e[1] = t.y);
  else {
    if (me(e, t)) return;
    i.uniform2uiv(this.addr, t), _e(e, t);
  }
}
function uf(i, t) {
  const e = this.cache;
  if (t.x !== void 0)
    (e[0] !== t.x || e[1] !== t.y || e[2] !== t.z) && (i.uniform3ui(this.addr, t.x, t.y, t.z), e[0] = t.x, e[1] = t.y, e[2] = t.z);
  else {
    if (me(e, t)) return;
    i.uniform3uiv(this.addr, t), _e(e, t);
  }
}
function df(i, t) {
  const e = this.cache;
  if (t.x !== void 0)
    (e[0] !== t.x || e[1] !== t.y || e[2] !== t.z || e[3] !== t.w) && (i.uniform4ui(this.addr, t.x, t.y, t.z, t.w), e[0] = t.x, e[1] = t.y, e[2] = t.z, e[3] = t.w);
  else {
    if (me(e, t)) return;
    i.uniform4uiv(this.addr, t), _e(e, t);
  }
}
function ff(i, t, e) {
  const n = this.cache, r = e.allocateTextureUnit();
  n[0] !== r && (i.uniform1i(this.addr, r), n[0] = r);
  let s;
  this.type === i.SAMPLER_2D_SHADOW ? (go.compareFunction = pl, s = go) : s = wl, e.setTexture2D(t || s, r);
}
function pf(i, t, e) {
  const n = this.cache, r = e.allocateTextureUnit();
  n[0] !== r && (i.uniform1i(this.addr, r), n[0] = r), e.setTexture3D(t || Cl, r);
}
function mf(i, t, e) {
  const n = this.cache, r = e.allocateTextureUnit();
  n[0] !== r && (i.uniform1i(this.addr, r), n[0] = r), e.setTextureCube(t || Pl, r);
}
function _f(i, t, e) {
  const n = this.cache, r = e.allocateTextureUnit();
  n[0] !== r && (i.uniform1i(this.addr, r), n[0] = r), e.setTexture2DArray(t || Rl, r);
}
function gf(i) {
  switch (i) {
    case 5126:
      return $d;
    // FLOAT
    case 35664:
      return Jd;
    // _VEC2
    case 35665:
      return Qd;
    // _VEC3
    case 35666:
      return tf;
    // _VEC4
    case 35674:
      return ef;
    // _MAT2
    case 35675:
      return nf;
    // _MAT3
    case 35676:
      return rf;
    // _MAT4
    case 5124:
    case 35670:
      return sf;
    // INT, BOOL
    case 35667:
    case 35671:
      return af;
    // _VEC2
    case 35668:
    case 35672:
      return of;
    // _VEC3
    case 35669:
    case 35673:
      return lf;
    // _VEC4
    case 5125:
      return cf;
    // UINT
    case 36294:
      return hf;
    // _VEC2
    case 36295:
      return uf;
    // _VEC3
    case 36296:
      return df;
    // _VEC4
    case 35678:
    // SAMPLER_2D
    case 36198:
    // SAMPLER_EXTERNAL_OES
    case 36298:
    // INT_SAMPLER_2D
    case 36306:
    // UNSIGNED_INT_SAMPLER_2D
    case 35682:
      return ff;
    case 35679:
    // SAMPLER_3D
    case 36299:
    // INT_SAMPLER_3D
    case 36307:
      return pf;
    case 35680:
    // SAMPLER_CUBE
    case 36300:
    // INT_SAMPLER_CUBE
    case 36308:
    // UNSIGNED_INT_SAMPLER_CUBE
    case 36293:
      return mf;
    case 36289:
    // SAMPLER_2D_ARRAY
    case 36303:
    // INT_SAMPLER_2D_ARRAY
    case 36311:
    // UNSIGNED_INT_SAMPLER_2D_ARRAY
    case 36292:
      return _f;
  }
}
function vf(i, t) {
  i.uniform1fv(this.addr, t);
}
function xf(i, t) {
  const e = Ni(t, this.size, 2);
  i.uniform2fv(this.addr, e);
}
function Mf(i, t) {
  const e = Ni(t, this.size, 3);
  i.uniform3fv(this.addr, e);
}
function Sf(i, t) {
  const e = Ni(t, this.size, 4);
  i.uniform4fv(this.addr, e);
}
function Ef(i, t) {
  const e = Ni(t, this.size, 4);
  i.uniformMatrix2fv(this.addr, !1, e);
}
function yf(i, t) {
  const e = Ni(t, this.size, 9);
  i.uniformMatrix3fv(this.addr, !1, e);
}
function Tf(i, t) {
  const e = Ni(t, this.size, 16);
  i.uniformMatrix4fv(this.addr, !1, e);
}
function bf(i, t) {
  i.uniform1iv(this.addr, t);
}
function Af(i, t) {
  i.uniform2iv(this.addr, t);
}
function wf(i, t) {
  i.uniform3iv(this.addr, t);
}
function Rf(i, t) {
  i.uniform4iv(this.addr, t);
}
function Cf(i, t) {
  i.uniform1uiv(this.addr, t);
}
function Pf(i, t) {
  i.uniform2uiv(this.addr, t);
}
function Lf(i, t) {
  i.uniform3uiv(this.addr, t);
}
function Df(i, t) {
  i.uniform4uiv(this.addr, t);
}
function If(i, t, e) {
  const n = this.cache, r = t.length, s = jr(e, r);
  me(n, s) || (i.uniform1iv(this.addr, s), _e(n, s));
  for (let o = 0; o !== r; ++o)
    e.setTexture2D(t[o] || wl, s[o]);
}
function Uf(i, t, e) {
  const n = this.cache, r = t.length, s = jr(e, r);
  me(n, s) || (i.uniform1iv(this.addr, s), _e(n, s));
  for (let o = 0; o !== r; ++o)
    e.setTexture3D(t[o] || Cl, s[o]);
}
function Nf(i, t, e) {
  const n = this.cache, r = t.length, s = jr(e, r);
  me(n, s) || (i.uniform1iv(this.addr, s), _e(n, s));
  for (let o = 0; o !== r; ++o)
    e.setTextureCube(t[o] || Pl, s[o]);
}
function Ff(i, t, e) {
  const n = this.cache, r = t.length, s = jr(e, r);
  me(n, s) || (i.uniform1iv(this.addr, s), _e(n, s));
  for (let o = 0; o !== r; ++o)
    e.setTexture2DArray(t[o] || Rl, s[o]);
}
function Of(i) {
  switch (i) {
    case 5126:
      return vf;
    // FLOAT
    case 35664:
      return xf;
    // _VEC2
    case 35665:
      return Mf;
    // _VEC3
    case 35666:
      return Sf;
    // _VEC4
    case 35674:
      return Ef;
    // _MAT2
    case 35675:
      return yf;
    // _MAT3
    case 35676:
      return Tf;
    // _MAT4
    case 5124:
    case 35670:
      return bf;
    // INT, BOOL
    case 35667:
    case 35671:
      return Af;
    // _VEC2
    case 35668:
    case 35672:
      return wf;
    // _VEC3
    case 35669:
    case 35673:
      return Rf;
    // _VEC4
    case 5125:
      return Cf;
    // UINT
    case 36294:
      return Pf;
    // _VEC2
    case 36295:
      return Lf;
    // _VEC3
    case 36296:
      return Df;
    // _VEC4
    case 35678:
    // SAMPLER_2D
    case 36198:
    // SAMPLER_EXTERNAL_OES
    case 36298:
    // INT_SAMPLER_2D
    case 36306:
    // UNSIGNED_INT_SAMPLER_2D
    case 35682:
      return If;
    case 35679:
    // SAMPLER_3D
    case 36299:
    // INT_SAMPLER_3D
    case 36307:
      return Uf;
    case 35680:
    // SAMPLER_CUBE
    case 36300:
    // INT_SAMPLER_CUBE
    case 36308:
    // UNSIGNED_INT_SAMPLER_CUBE
    case 36293:
      return Nf;
    case 36289:
    // SAMPLER_2D_ARRAY
    case 36303:
    // INT_SAMPLER_2D_ARRAY
    case 36311:
    // UNSIGNED_INT_SAMPLER_2D_ARRAY
    case 36292:
      return Ff;
  }
}
class Bf {
  constructor(t, e, n) {
    this.id = t, this.addr = n, this.cache = [], this.type = e.type, this.setValue = gf(e.type);
  }
}
class zf {
  constructor(t, e, n) {
    this.id = t, this.addr = n, this.cache = [], this.type = e.type, this.size = e.size, this.setValue = Of(e.type);
  }
}
class Hf {
  constructor(t) {
    this.id = t, this.seq = [], this.map = {};
  }
  setValue(t, e, n) {
    const r = this.seq;
    for (let s = 0, o = r.length; s !== o; ++s) {
      const a = r[s];
      a.setValue(t, e[a.id], n);
    }
  }
}
const ys = /(\w+)(\])?(\[|\.)?/g;
function yo(i, t) {
  i.seq.push(t), i.map[t.id] = t;
}
function Vf(i, t, e) {
  const n = i.name, r = n.length;
  for (ys.lastIndex = 0; ; ) {
    const s = ys.exec(n), o = ys.lastIndex;
    let a = s[1];
    const l = s[2] === "]", h = s[3];
    if (l && (a = a | 0), h === void 0 || h === "[" && o + 2 === r) {
      yo(e, h === void 0 ? new Bf(a, i, t) : new zf(a, i, t));
      break;
    } else {
      let f = e.map[a];
      f === void 0 && (f = new Hf(a), yo(e, f)), e = f;
    }
  }
}
class Br {
  constructor(t, e) {
    this.seq = [], this.map = {};
    const n = t.getProgramParameter(e, t.ACTIVE_UNIFORMS);
    for (let r = 0; r < n; ++r) {
      const s = t.getActiveUniform(e, r), o = t.getUniformLocation(e, s.name);
      Vf(s, o, this);
    }
  }
  setValue(t, e, n, r) {
    const s = this.map[e];
    s !== void 0 && s.setValue(t, n, r);
  }
  setOptional(t, e, n) {
    const r = e[n];
    r !== void 0 && this.setValue(t, n, r);
  }
  static upload(t, e, n, r) {
    for (let s = 0, o = e.length; s !== o; ++s) {
      const a = e[s], l = n[a.id];
      l.needsUpdate !== !1 && a.setValue(t, l.value, r);
    }
  }
  static seqWithValue(t, e) {
    const n = [];
    for (let r = 0, s = t.length; r !== s; ++r) {
      const o = t[r];
      o.id in e && n.push(o);
    }
    return n;
  }
}
function To(i, t, e) {
  const n = i.createShader(t);
  return i.shaderSource(n, e), i.compileShader(n), n;
}
const Gf = 37297;
let kf = 0;
function Wf(i, t) {
  const e = i.split(`
`), n = [], r = Math.max(t - 6, 0), s = Math.min(t + 6, e.length);
  for (let o = r; o < s; o++) {
    const a = o + 1;
    n.push(`${a === t ? ">" : " "} ${a}: ${e[o]}`);
  }
  return n.join(`
`);
}
const bo = /* @__PURE__ */ new zt();
function Xf(i) {
  Zt._getMatrix(bo, Zt.workingColorSpace, i);
  const t = `mat3( ${bo.elements.map((e) => e.toFixed(4))} )`;
  switch (Zt.getTransfer(i)) {
    case Xr:
      return [t, "LinearTransferOETF"];
    case ee:
      return [t, "sRGBTransferOETF"];
    default:
      return console.warn("THREE.WebGLProgram: Unsupported color space: ", i), [t, "LinearTransferOETF"];
  }
}
function Ao(i, t, e) {
  const n = i.getShaderParameter(t, i.COMPILE_STATUS), r = i.getShaderInfoLog(t).trim();
  if (n && r === "") return "";
  const s = /ERROR: 0:(\d+)/.exec(r);
  if (s) {
    const o = parseInt(s[1]);
    return e.toUpperCase() + `

` + r + `

` + Wf(i.getShaderSource(t), o);
  } else
    return r;
}
function Yf(i, t) {
  const e = Xf(t);
  return [
    `vec4 ${i}( vec4 value ) {`,
    `	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,
    "}"
  ].join(`
`);
}
function qf(i, t) {
  let e;
  switch (t) {
    case lc:
      e = "Linear";
      break;
    case cc:
      e = "Reinhard";
      break;
    case hc:
      e = "Cineon";
      break;
    case uc:
      e = "ACESFilmic";
      break;
    case fc:
      e = "AgX";
      break;
    case pc:
      e = "Neutral";
      break;
    case dc:
      e = "Custom";
      break;
    default:
      console.warn("THREE.WebGLProgram: Unsupported toneMapping:", t), e = "Linear";
  }
  return "vec3 " + i + "( vec3 color ) { return " + e + "ToneMapping( color ); }";
}
const Er = /* @__PURE__ */ new U();
function jf() {
  Zt.getLuminanceCoefficients(Er);
  const i = Er.x.toFixed(4), t = Er.y.toFixed(4), e = Er.z.toFixed(4);
  return [
    "float luminance( const in vec3 rgb ) {",
    `	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,
    "	return dot( weights, rgb );",
    "}"
  ].join(`
`);
}
function Kf(i) {
  return [
    i.extensionClipCullDistance ? "#extension GL_ANGLE_clip_cull_distance : require" : "",
    i.extensionMultiDraw ? "#extension GL_ANGLE_multi_draw : require" : ""
  ].filter(qi).join(`
`);
}
function Zf(i) {
  const t = [];
  for (const e in i) {
    const n = i[e];
    n !== !1 && t.push("#define " + e + " " + n);
  }
  return t.join(`
`);
}
function $f(i, t) {
  const e = {}, n = i.getProgramParameter(t, i.ACTIVE_ATTRIBUTES);
  for (let r = 0; r < n; r++) {
    const s = i.getActiveAttrib(t, r), o = s.name;
    let a = 1;
    s.type === i.FLOAT_MAT2 && (a = 2), s.type === i.FLOAT_MAT3 && (a = 3), s.type === i.FLOAT_MAT4 && (a = 4), e[o] = {
      type: s.type,
      location: i.getAttribLocation(t, o),
      locationSize: a
    };
  }
  return e;
}
function qi(i) {
  return i !== "";
}
function wo(i, t) {
  const e = t.numSpotLightShadows + t.numSpotLightMaps - t.numSpotLightShadowsWithMaps;
  return i.replace(/NUM_DIR_LIGHTS/g, t.numDirLights).replace(/NUM_SPOT_LIGHTS/g, t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g, t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g, e).replace(/NUM_RECT_AREA_LIGHTS/g, t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g, t.numPointLights).replace(/NUM_HEMI_LIGHTS/g, t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g, t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g, t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g, t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g, t.numPointLightShadows);
}
function Ro(i, t) {
  return i.replace(/NUM_CLIPPING_PLANES/g, t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g, t.numClippingPlanes - t.numClipIntersection);
}
const Jf = /^[ \t]*#include +<([\w\d./]+)>/gm;
function Ma(i) {
  return i.replace(Jf, tp);
}
const Qf = /* @__PURE__ */ new Map();
function tp(i, t) {
  let e = Vt[t];
  if (e === void 0) {
    const n = Qf.get(t);
    if (n !== void 0)
      e = Vt[n], console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.', t, n);
    else
      throw new Error("Can not resolve #include <" + t + ">");
  }
  return Ma(e);
}
const ep = /#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;
function Co(i) {
  return i.replace(ep, np);
}
function np(i, t, e, n) {
  let r = "";
  for (let s = parseInt(t); s < parseInt(e); s++)
    r += n.replace(/\[\s*i\s*\]/g, "[ " + s + " ]").replace(/UNROLLED_LOOP_INDEX/g, s);
  return r;
}
function Po(i) {
  let t = `precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;
  return i.precision === "highp" ? t += `
#define HIGH_PRECISION` : i.precision === "mediump" ? t += `
#define MEDIUM_PRECISION` : i.precision === "lowp" && (t += `
#define LOW_PRECISION`), t;
}
function ip(i) {
  let t = "SHADOWMAP_TYPE_BASIC";
  return i.shadowMapType === tl ? t = "SHADOWMAP_TYPE_PCF" : i.shadowMapType === Vl ? t = "SHADOWMAP_TYPE_PCF_SOFT" : i.shadowMapType === hn && (t = "SHADOWMAP_TYPE_VSM"), t;
}
function rp(i) {
  let t = "ENVMAP_TYPE_CUBE";
  if (i.envMap)
    switch (i.envMapMode) {
      case Ri:
      case Ci:
        t = "ENVMAP_TYPE_CUBE";
        break;
      case Wr:
        t = "ENVMAP_TYPE_CUBE_UV";
        break;
    }
  return t;
}
function sp(i) {
  let t = "ENVMAP_MODE_REFLECTION";
  if (i.envMap)
    switch (i.envMapMode) {
      case Ci:
        t = "ENVMAP_MODE_REFRACTION";
        break;
    }
  return t;
}
function ap(i) {
  let t = "ENVMAP_BLENDING_NONE";
  if (i.envMap)
    switch (i.combine) {
      case el:
        t = "ENVMAP_BLENDING_MULTIPLY";
        break;
      case ac:
        t = "ENVMAP_BLENDING_MIX";
        break;
      case oc:
        t = "ENVMAP_BLENDING_ADD";
        break;
    }
  return t;
}
function op(i) {
  const t = i.envMapCubeUVHeight;
  if (t === null) return null;
  const e = Math.log2(t) - 2, n = 1 / t;
  return { texelWidth: 1 / (3 * Math.max(Math.pow(2, e), 112)), texelHeight: n, maxMip: e };
}
function lp(i, t, e, n) {
  const r = i.getContext(), s = e.defines;
  let o = e.vertexShader, a = e.fragmentShader;
  const l = ip(e), h = rp(e), u = sp(e), f = ap(e), d = op(e), m = Kf(e), _ = Zf(s), v = r.createProgram();
  let p, c, A = e.glslVersion ? "#version " + e.glslVersion + `
` : "";
  e.isRawShaderMaterial ? (p = [
    "#define SHADER_TYPE " + e.shaderType,
    "#define SHADER_NAME " + e.shaderName,
    _
  ].filter(qi).join(`
`), p.length > 0 && (p += `
`), c = [
    "#define SHADER_TYPE " + e.shaderType,
    "#define SHADER_NAME " + e.shaderName,
    _
  ].filter(qi).join(`
`), c.length > 0 && (c += `
`)) : (p = [
    Po(e),
    "#define SHADER_TYPE " + e.shaderType,
    "#define SHADER_NAME " + e.shaderName,
    _,
    e.extensionClipCullDistance ? "#define USE_CLIP_DISTANCE" : "",
    e.batching ? "#define USE_BATCHING" : "",
    e.batchingColor ? "#define USE_BATCHING_COLOR" : "",
    e.instancing ? "#define USE_INSTANCING" : "",
    e.instancingColor ? "#define USE_INSTANCING_COLOR" : "",
    e.instancingMorph ? "#define USE_INSTANCING_MORPH" : "",
    e.useFog && e.fog ? "#define USE_FOG" : "",
    e.useFog && e.fogExp2 ? "#define FOG_EXP2" : "",
    e.map ? "#define USE_MAP" : "",
    e.envMap ? "#define USE_ENVMAP" : "",
    e.envMap ? "#define " + u : "",
    e.lightMap ? "#define USE_LIGHTMAP" : "",
    e.aoMap ? "#define USE_AOMAP" : "",
    e.bumpMap ? "#define USE_BUMPMAP" : "",
    e.normalMap ? "#define USE_NORMALMAP" : "",
    e.normalMapObjectSpace ? "#define USE_NORMALMAP_OBJECTSPACE" : "",
    e.normalMapTangentSpace ? "#define USE_NORMALMAP_TANGENTSPACE" : "",
    e.displacementMap ? "#define USE_DISPLACEMENTMAP" : "",
    e.emissiveMap ? "#define USE_EMISSIVEMAP" : "",
    e.anisotropy ? "#define USE_ANISOTROPY" : "",
    e.anisotropyMap ? "#define USE_ANISOTROPYMAP" : "",
    e.clearcoatMap ? "#define USE_CLEARCOATMAP" : "",
    e.clearcoatRoughnessMap ? "#define USE_CLEARCOAT_ROUGHNESSMAP" : "",
    e.clearcoatNormalMap ? "#define USE_CLEARCOAT_NORMALMAP" : "",
    e.iridescenceMap ? "#define USE_IRIDESCENCEMAP" : "",
    e.iridescenceThicknessMap ? "#define USE_IRIDESCENCE_THICKNESSMAP" : "",
    e.specularMap ? "#define USE_SPECULARMAP" : "",
    e.specularColorMap ? "#define USE_SPECULAR_COLORMAP" : "",
    e.specularIntensityMap ? "#define USE_SPECULAR_INTENSITYMAP" : "",
    e.roughnessMap ? "#define USE_ROUGHNESSMAP" : "",
    e.metalnessMap ? "#define USE_METALNESSMAP" : "",
    e.alphaMap ? "#define USE_ALPHAMAP" : "",
    e.alphaHash ? "#define USE_ALPHAHASH" : "",
    e.transmission ? "#define USE_TRANSMISSION" : "",
    e.transmissionMap ? "#define USE_TRANSMISSIONMAP" : "",
    e.thicknessMap ? "#define USE_THICKNESSMAP" : "",
    e.sheenColorMap ? "#define USE_SHEEN_COLORMAP" : "",
    e.sheenRoughnessMap ? "#define USE_SHEEN_ROUGHNESSMAP" : "",
    //
    e.mapUv ? "#define MAP_UV " + e.mapUv : "",
    e.alphaMapUv ? "#define ALPHAMAP_UV " + e.alphaMapUv : "",
    e.lightMapUv ? "#define LIGHTMAP_UV " + e.lightMapUv : "",
    e.aoMapUv ? "#define AOMAP_UV " + e.aoMapUv : "",
    e.emissiveMapUv ? "#define EMISSIVEMAP_UV " + e.emissiveMapUv : "",
    e.bumpMapUv ? "#define BUMPMAP_UV " + e.bumpMapUv : "",
    e.normalMapUv ? "#define NORMALMAP_UV " + e.normalMapUv : "",
    e.displacementMapUv ? "#define DISPLACEMENTMAP_UV " + e.displacementMapUv : "",
    e.metalnessMapUv ? "#define METALNESSMAP_UV " + e.metalnessMapUv : "",
    e.roughnessMapUv ? "#define ROUGHNESSMAP_UV " + e.roughnessMapUv : "",
    e.anisotropyMapUv ? "#define ANISOTROPYMAP_UV " + e.anisotropyMapUv : "",
    e.clearcoatMapUv ? "#define CLEARCOATMAP_UV " + e.clearcoatMapUv : "",
    e.clearcoatNormalMapUv ? "#define CLEARCOAT_NORMALMAP_UV " + e.clearcoatNormalMapUv : "",
    e.clearcoatRoughnessMapUv ? "#define CLEARCOAT_ROUGHNESSMAP_UV " + e.clearcoatRoughnessMapUv : "",
    e.iridescenceMapUv ? "#define IRIDESCENCEMAP_UV " + e.iridescenceMapUv : "",
    e.iridescenceThicknessMapUv ? "#define IRIDESCENCE_THICKNESSMAP_UV " + e.iridescenceThicknessMapUv : "",
    e.sheenColorMapUv ? "#define SHEEN_COLORMAP_UV " + e.sheenColorMapUv : "",
    e.sheenRoughnessMapUv ? "#define SHEEN_ROUGHNESSMAP_UV " + e.sheenRoughnessMapUv : "",
    e.specularMapUv ? "#define SPECULARMAP_UV " + e.specularMapUv : "",
    e.specularColorMapUv ? "#define SPECULAR_COLORMAP_UV " + e.specularColorMapUv : "",
    e.specularIntensityMapUv ? "#define SPECULAR_INTENSITYMAP_UV " + e.specularIntensityMapUv : "",
    e.transmissionMapUv ? "#define TRANSMISSIONMAP_UV " + e.transmissionMapUv : "",
    e.thicknessMapUv ? "#define THICKNESSMAP_UV " + e.thicknessMapUv : "",
    //
    e.vertexTangents && e.flatShading === !1 ? "#define USE_TANGENT" : "",
    e.vertexColors ? "#define USE_COLOR" : "",
    e.vertexAlphas ? "#define USE_COLOR_ALPHA" : "",
    e.vertexUv1s ? "#define USE_UV1" : "",
    e.vertexUv2s ? "#define USE_UV2" : "",
    e.vertexUv3s ? "#define USE_UV3" : "",
    e.pointsUvs ? "#define USE_POINTS_UV" : "",
    e.flatShading ? "#define FLAT_SHADED" : "",
    e.skinning ? "#define USE_SKINNING" : "",
    e.morphTargets ? "#define USE_MORPHTARGETS" : "",
    e.morphNormals && e.flatShading === !1 ? "#define USE_MORPHNORMALS" : "",
    e.morphColors ? "#define USE_MORPHCOLORS" : "",
    e.morphTargetsCount > 0 ? "#define MORPHTARGETS_TEXTURE_STRIDE " + e.morphTextureStride : "",
    e.morphTargetsCount > 0 ? "#define MORPHTARGETS_COUNT " + e.morphTargetsCount : "",
    e.doubleSided ? "#define DOUBLE_SIDED" : "",
    e.flipSided ? "#define FLIP_SIDED" : "",
    e.shadowMapEnabled ? "#define USE_SHADOWMAP" : "",
    e.shadowMapEnabled ? "#define " + l : "",
    e.sizeAttenuation ? "#define USE_SIZEATTENUATION" : "",
    e.numLightProbes > 0 ? "#define USE_LIGHT_PROBES" : "",
    e.logarithmicDepthBuffer ? "#define USE_LOGDEPTHBUF" : "",
    e.reverseDepthBuffer ? "#define USE_REVERSEDEPTHBUF" : "",
    "uniform mat4 modelMatrix;",
    "uniform mat4 modelViewMatrix;",
    "uniform mat4 projectionMatrix;",
    "uniform mat4 viewMatrix;",
    "uniform mat3 normalMatrix;",
    "uniform vec3 cameraPosition;",
    "uniform bool isOrthographic;",
    "#ifdef USE_INSTANCING",
    "	attribute mat4 instanceMatrix;",
    "#endif",
    "#ifdef USE_INSTANCING_COLOR",
    "	attribute vec3 instanceColor;",
    "#endif",
    "#ifdef USE_INSTANCING_MORPH",
    "	uniform sampler2D morphTexture;",
    "#endif",
    "attribute vec3 position;",
    "attribute vec3 normal;",
    "attribute vec2 uv;",
    "#ifdef USE_UV1",
    "	attribute vec2 uv1;",
    "#endif",
    "#ifdef USE_UV2",
    "	attribute vec2 uv2;",
    "#endif",
    "#ifdef USE_UV3",
    "	attribute vec2 uv3;",
    "#endif",
    "#ifdef USE_TANGENT",
    "	attribute vec4 tangent;",
    "#endif",
    "#if defined( USE_COLOR_ALPHA )",
    "	attribute vec4 color;",
    "#elif defined( USE_COLOR )",
    "	attribute vec3 color;",
    "#endif",
    "#ifdef USE_SKINNING",
    "	attribute vec4 skinIndex;",
    "	attribute vec4 skinWeight;",
    "#endif",
    `
`
  ].filter(qi).join(`
`), c = [
    Po(e),
    "#define SHADER_TYPE " + e.shaderType,
    "#define SHADER_NAME " + e.shaderName,
    _,
    e.useFog && e.fog ? "#define USE_FOG" : "",
    e.useFog && e.fogExp2 ? "#define FOG_EXP2" : "",
    e.alphaToCoverage ? "#define ALPHA_TO_COVERAGE" : "",
    e.map ? "#define USE_MAP" : "",
    e.matcap ? "#define USE_MATCAP" : "",
    e.envMap ? "#define USE_ENVMAP" : "",
    e.envMap ? "#define " + h : "",
    e.envMap ? "#define " + u : "",
    e.envMap ? "#define " + f : "",
    d ? "#define CUBEUV_TEXEL_WIDTH " + d.texelWidth : "",
    d ? "#define CUBEUV_TEXEL_HEIGHT " + d.texelHeight : "",
    d ? "#define CUBEUV_MAX_MIP " + d.maxMip + ".0" : "",
    e.lightMap ? "#define USE_LIGHTMAP" : "",
    e.aoMap ? "#define USE_AOMAP" : "",
    e.bumpMap ? "#define USE_BUMPMAP" : "",
    e.normalMap ? "#define USE_NORMALMAP" : "",
    e.normalMapObjectSpace ? "#define USE_NORMALMAP_OBJECTSPACE" : "",
    e.normalMapTangentSpace ? "#define USE_NORMALMAP_TANGENTSPACE" : "",
    e.emissiveMap ? "#define USE_EMISSIVEMAP" : "",
    e.anisotropy ? "#define USE_ANISOTROPY" : "",
    e.anisotropyMap ? "#define USE_ANISOTROPYMAP" : "",
    e.clearcoat ? "#define USE_CLEARCOAT" : "",
    e.clearcoatMap ? "#define USE_CLEARCOATMAP" : "",
    e.clearcoatRoughnessMap ? "#define USE_CLEARCOAT_ROUGHNESSMAP" : "",
    e.clearcoatNormalMap ? "#define USE_CLEARCOAT_NORMALMAP" : "",
    e.dispersion ? "#define USE_DISPERSION" : "",
    e.iridescence ? "#define USE_IRIDESCENCE" : "",
    e.iridescenceMap ? "#define USE_IRIDESCENCEMAP" : "",
    e.iridescenceThicknessMap ? "#define USE_IRIDESCENCE_THICKNESSMAP" : "",
    e.specularMap ? "#define USE_SPECULARMAP" : "",
    e.specularColorMap ? "#define USE_SPECULAR_COLORMAP" : "",
    e.specularIntensityMap ? "#define USE_SPECULAR_INTENSITYMAP" : "",
    e.roughnessMap ? "#define USE_ROUGHNESSMAP" : "",
    e.metalnessMap ? "#define USE_METALNESSMAP" : "",
    e.alphaMap ? "#define USE_ALPHAMAP" : "",
    e.alphaTest ? "#define USE_ALPHATEST" : "",
    e.alphaHash ? "#define USE_ALPHAHASH" : "",
    e.sheen ? "#define USE_SHEEN" : "",
    e.sheenColorMap ? "#define USE_SHEEN_COLORMAP" : "",
    e.sheenRoughnessMap ? "#define USE_SHEEN_ROUGHNESSMAP" : "",
    e.transmission ? "#define USE_TRANSMISSION" : "",
    e.transmissionMap ? "#define USE_TRANSMISSIONMAP" : "",
    e.thicknessMap ? "#define USE_THICKNESSMAP" : "",
    e.vertexTangents && e.flatShading === !1 ? "#define USE_TANGENT" : "",
    e.vertexColors || e.instancingColor || e.batchingColor ? "#define USE_COLOR" : "",
    e.vertexAlphas ? "#define USE_COLOR_ALPHA" : "",
    e.vertexUv1s ? "#define USE_UV1" : "",
    e.vertexUv2s ? "#define USE_UV2" : "",
    e.vertexUv3s ? "#define USE_UV3" : "",
    e.pointsUvs ? "#define USE_POINTS_UV" : "",
    e.gradientMap ? "#define USE_GRADIENTMAP" : "",
    e.flatShading ? "#define FLAT_SHADED" : "",
    e.doubleSided ? "#define DOUBLE_SIDED" : "",
    e.flipSided ? "#define FLIP_SIDED" : "",
    e.shadowMapEnabled ? "#define USE_SHADOWMAP" : "",
    e.shadowMapEnabled ? "#define " + l : "",
    e.premultipliedAlpha ? "#define PREMULTIPLIED_ALPHA" : "",
    e.numLightProbes > 0 ? "#define USE_LIGHT_PROBES" : "",
    e.decodeVideoTexture ? "#define DECODE_VIDEO_TEXTURE" : "",
    e.decodeVideoTextureEmissive ? "#define DECODE_VIDEO_TEXTURE_EMISSIVE" : "",
    e.logarithmicDepthBuffer ? "#define USE_LOGDEPTHBUF" : "",
    e.reverseDepthBuffer ? "#define USE_REVERSEDEPTHBUF" : "",
    "uniform mat4 viewMatrix;",
    "uniform vec3 cameraPosition;",
    "uniform bool isOrthographic;",
    e.toneMapping !== Pn ? "#define TONE_MAPPING" : "",
    e.toneMapping !== Pn ? Vt.tonemapping_pars_fragment : "",
    // this code is required here because it is used by the toneMapping() function defined below
    e.toneMapping !== Pn ? qf("toneMapping", e.toneMapping) : "",
    e.dithering ? "#define DITHERING" : "",
    e.opaque ? "#define OPAQUE" : "",
    Vt.colorspace_pars_fragment,
    // this code is required here because it is used by the various encoding/decoding function defined below
    Yf("linearToOutputTexel", e.outputColorSpace),
    jf(),
    e.useDepthPacking ? "#define DEPTH_PACKING " + e.depthPacking : "",
    `
`
  ].filter(qi).join(`
`)), o = Ma(o), o = wo(o, e), o = Ro(o, e), a = Ma(a), a = wo(a, e), a = Ro(a, e), o = Co(o), a = Co(a), e.isRawShaderMaterial !== !0 && (A = `#version 300 es
`, p = [
    m,
    "#define attribute in",
    "#define varying out",
    "#define texture2D texture"
  ].join(`
`) + `
` + p, c = [
    "#define varying in",
    e.glslVersion === Ga ? "" : "layout(location = 0) out highp vec4 pc_fragColor;",
    e.glslVersion === Ga ? "" : "#define gl_FragColor pc_fragColor",
    "#define gl_FragDepthEXT gl_FragDepth",
    "#define texture2D texture",
    "#define textureCube texture",
    "#define texture2DProj textureProj",
    "#define texture2DLodEXT textureLod",
    "#define texture2DProjLodEXT textureProjLod",
    "#define textureCubeLodEXT textureLod",
    "#define texture2DGradEXT textureGrad",
    "#define texture2DProjGradEXT textureProjGrad",
    "#define textureCubeGradEXT textureGrad"
  ].join(`
`) + `
` + c);
  const b = A + p + o, E = A + c + a, B = To(r, r.VERTEX_SHADER, b), L = To(r, r.FRAGMENT_SHADER, E);
  r.attachShader(v, B), r.attachShader(v, L), e.index0AttributeName !== void 0 ? r.bindAttribLocation(v, 0, e.index0AttributeName) : e.morphTargets === !0 && r.bindAttribLocation(v, 0, "position"), r.linkProgram(v);
  function w(C) {
    if (i.debug.checkShaderErrors) {
      const X = r.getProgramInfoLog(v).trim(), z = r.getShaderInfoLog(B).trim(), K = r.getShaderInfoLog(L).trim();
      let Z = !0, k = !0;
      if (r.getProgramParameter(v, r.LINK_STATUS) === !1)
        if (Z = !1, typeof i.debug.onShaderError == "function")
          i.debug.onShaderError(r, v, B, L);
        else {
          const $ = Ao(r, B, "vertex"), H = Ao(r, L, "fragment");
          console.error(
            "THREE.WebGLProgram: Shader Error " + r.getError() + " - VALIDATE_STATUS " + r.getProgramParameter(v, r.VALIDATE_STATUS) + `

Material Name: ` + C.name + `
Material Type: ` + C.type + `

Program Info Log: ` + X + `
` + $ + `
` + H
          );
        }
      else X !== "" ? console.warn("THREE.WebGLProgram: Program Info Log:", X) : (z === "" || K === "") && (k = !1);
      k && (C.diagnostics = {
        runnable: Z,
        programLog: X,
        vertexShader: {
          log: z,
          prefix: p
        },
        fragmentShader: {
          log: K,
          prefix: c
        }
      });
    }
    r.deleteShader(B), r.deleteShader(L), I = new Br(r, v), S = $f(r, v);
  }
  let I;
  this.getUniforms = function() {
    return I === void 0 && w(this), I;
  };
  let S;
  this.getAttributes = function() {
    return S === void 0 && w(this), S;
  };
  let M = e.rendererExtensionParallelShaderCompile === !1;
  return this.isReady = function() {
    return M === !1 && (M = r.getProgramParameter(v, Gf)), M;
  }, this.destroy = function() {
    n.releaseStatesOfProgram(this), r.deleteProgram(v), this.program = void 0;
  }, this.type = e.shaderType, this.name = e.shaderName, this.id = kf++, this.cacheKey = t, this.usedTimes = 1, this.program = v, this.vertexShader = B, this.fragmentShader = L, this;
}
let cp = 0;
class hp {
  constructor() {
    this.shaderCache = /* @__PURE__ */ new Map(), this.materialCache = /* @__PURE__ */ new Map();
  }
  update(t) {
    const e = t.vertexShader, n = t.fragmentShader, r = this._getShaderStage(e), s = this._getShaderStage(n), o = this._getShaderCacheForMaterial(t);
    return o.has(r) === !1 && (o.add(r), r.usedTimes++), o.has(s) === !1 && (o.add(s), s.usedTimes++), this;
  }
  remove(t) {
    const e = this.materialCache.get(t);
    for (const n of e)
      n.usedTimes--, n.usedTimes === 0 && this.shaderCache.delete(n.code);
    return this.materialCache.delete(t), this;
  }
  getVertexShaderID(t) {
    return this._getShaderStage(t.vertexShader).id;
  }
  getFragmentShaderID(t) {
    return this._getShaderStage(t.fragmentShader).id;
  }
  dispose() {
    this.shaderCache.clear(), this.materialCache.clear();
  }
  _getShaderCacheForMaterial(t) {
    const e = this.materialCache;
    let n = e.get(t);
    return n === void 0 && (n = /* @__PURE__ */ new Set(), e.set(t, n)), n;
  }
  _getShaderStage(t) {
    const e = this.shaderCache;
    let n = e.get(t);
    return n === void 0 && (n = new up(t), e.set(t, n)), n;
  }
}
class up {
  constructor(t) {
    this.id = cp++, this.code = t, this.usedTimes = 0;
  }
}
function dp(i, t, e, n, r, s, o) {
  const a = new Ca(), l = new hp(), h = /* @__PURE__ */ new Set(), u = [], f = r.logarithmicDepthBuffer, d = r.vertexTextures;
  let m = r.precision;
  const _ = {
    MeshDepthMaterial: "depth",
    MeshDistanceMaterial: "distanceRGBA",
    MeshNormalMaterial: "normal",
    MeshBasicMaterial: "basic",
    MeshLambertMaterial: "lambert",
    MeshPhongMaterial: "phong",
    MeshToonMaterial: "toon",
    MeshStandardMaterial: "physical",
    MeshPhysicalMaterial: "physical",
    MeshMatcapMaterial: "matcap",
    LineBasicMaterial: "basic",
    LineDashedMaterial: "dashed",
    PointsMaterial: "points",
    ShadowMaterial: "shadow",
    SpriteMaterial: "sprite"
  };
  function v(S) {
    return h.add(S), S === 0 ? "uv" : `uv${S}`;
  }
  function p(S, M, C, X, z) {
    const K = X.fog, Z = z.geometry, k = S.isMeshStandardMaterial ? X.environment : null, $ = (S.isMeshStandardMaterial ? e : t).get(S.envMap || k), H = $ && $.mapping === Wr ? $.image.height : null, st = _[S.type];
    S.precision !== null && (m = r.getMaxPrecision(S.precision), m !== S.precision && console.warn("THREE.WebGLProgram.getParameters:", S.precision, "not supported, using", m, "instead."));
    const ft = Z.morphAttributes.position || Z.morphAttributes.normal || Z.morphAttributes.color, St = ft !== void 0 ? ft.length : 0;
    let Tt = 0;
    Z.morphAttributes.position !== void 0 && (Tt = 1), Z.morphAttributes.normal !== void 0 && (Tt = 2), Z.morphAttributes.color !== void 0 && (Tt = 3);
    let Pt, V, et, Mt;
    if (st) {
      const Yt = tn[st];
      Pt = Yt.vertexShader, V = Yt.fragmentShader;
    } else
      Pt = S.vertexShader, V = S.fragmentShader, l.update(S), et = l.getVertexShaderID(S), Mt = l.getFragmentShaderID(S);
    const ct = i.getRenderTarget(), vt = i.state.buffers.depth.getReversed(), Dt = z.isInstancedMesh === !0, Ft = z.isBatchedMesh === !0, re = !!S.map, qt = !!S.matcap, ae = !!$, N = !!S.aoMap, ue = !!S.lightMap, Bt = !!S.bumpMap, kt = !!S.normalMap, At = !!S.displacementMap, $t = !!S.emissiveMap, yt = !!S.metalnessMap, T = !!S.roughnessMap, g = S.anisotropy > 0, O = S.clearcoat > 0, j = S.dispersion > 0, J = S.iridescence > 0, Y = S.sheen > 0, Et = S.transmission > 0, ht = g && !!S.anisotropyMap, dt = O && !!S.clearcoatMap, jt = O && !!S.clearcoatNormalMap, tt = O && !!S.clearcoatRoughnessMap, pt = J && !!S.iridescenceMap, wt = J && !!S.iridescenceThicknessMap, Lt = Y && !!S.sheenColorMap, _t = Y && !!S.sheenRoughnessMap, Nt = !!S.specularMap, It = !!S.specularColorMap, te = !!S.specularIntensityMap, D = Et && !!S.transmissionMap, it = Et && !!S.thicknessMap, G = !!S.gradientMap, q = !!S.alphaMap, ot = S.alphaTest > 0, nt = !!S.alphaHash, Ut = !!S.extensions;
    let Wt = Pn;
    S.toneMapped && (ct === null || ct.isXRRenderTarget === !0) && (Wt = i.toneMapping);
    const Jt = {
      shaderID: st,
      shaderType: S.type,
      shaderName: S.name,
      vertexShader: Pt,
      fragmentShader: V,
      defines: S.defines,
      customVertexShaderID: et,
      customFragmentShaderID: Mt,
      isRawShaderMaterial: S.isRawShaderMaterial === !0,
      glslVersion: S.glslVersion,
      precision: m,
      batching: Ft,
      batchingColor: Ft && z._colorsTexture !== null,
      instancing: Dt,
      instancingColor: Dt && z.instanceColor !== null,
      instancingMorph: Dt && z.morphTexture !== null,
      supportsVertexTextures: d,
      outputColorSpace: ct === null ? i.outputColorSpace : ct.isXRRenderTarget === !0 ? ct.texture.colorSpace : Ii,
      alphaToCoverage: !!S.alphaToCoverage,
      map: re,
      matcap: qt,
      envMap: ae,
      envMapMode: ae && $.mapping,
      envMapCubeUVHeight: H,
      aoMap: N,
      lightMap: ue,
      bumpMap: Bt,
      normalMap: kt,
      displacementMap: d && At,
      emissiveMap: $t,
      normalMapObjectSpace: kt && S.normalMapType === vc,
      normalMapTangentSpace: kt && S.normalMapType === fl,
      metalnessMap: yt,
      roughnessMap: T,
      anisotropy: g,
      anisotropyMap: ht,
      clearcoat: O,
      clearcoatMap: dt,
      clearcoatNormalMap: jt,
      clearcoatRoughnessMap: tt,
      dispersion: j,
      iridescence: J,
      iridescenceMap: pt,
      iridescenceThicknessMap: wt,
      sheen: Y,
      sheenColorMap: Lt,
      sheenRoughnessMap: _t,
      specularMap: Nt,
      specularColorMap: It,
      specularIntensityMap: te,
      transmission: Et,
      transmissionMap: D,
      thicknessMap: it,
      gradientMap: G,
      opaque: S.transparent === !1 && S.blending === Ti && S.alphaToCoverage === !1,
      alphaMap: q,
      alphaTest: ot,
      alphaHash: nt,
      combine: S.combine,
      //
      mapUv: re && v(S.map.channel),
      aoMapUv: N && v(S.aoMap.channel),
      lightMapUv: ue && v(S.lightMap.channel),
      bumpMapUv: Bt && v(S.bumpMap.channel),
      normalMapUv: kt && v(S.normalMap.channel),
      displacementMapUv: At && v(S.displacementMap.channel),
      emissiveMapUv: $t && v(S.emissiveMap.channel),
      metalnessMapUv: yt && v(S.metalnessMap.channel),
      roughnessMapUv: T && v(S.roughnessMap.channel),
      anisotropyMapUv: ht && v(S.anisotropyMap.channel),
      clearcoatMapUv: dt && v(S.clearcoatMap.channel),
      clearcoatNormalMapUv: jt && v(S.clearcoatNormalMap.channel),
      clearcoatRoughnessMapUv: tt && v(S.clearcoatRoughnessMap.channel),
      iridescenceMapUv: pt && v(S.iridescenceMap.channel),
      iridescenceThicknessMapUv: wt && v(S.iridescenceThicknessMap.channel),
      sheenColorMapUv: Lt && v(S.sheenColorMap.channel),
      sheenRoughnessMapUv: _t && v(S.sheenRoughnessMap.channel),
      specularMapUv: Nt && v(S.specularMap.channel),
      specularColorMapUv: It && v(S.specularColorMap.channel),
      specularIntensityMapUv: te && v(S.specularIntensityMap.channel),
      transmissionMapUv: D && v(S.transmissionMap.channel),
      thicknessMapUv: it && v(S.thicknessMap.channel),
      alphaMapUv: q && v(S.alphaMap.channel),
      //
      vertexTangents: !!Z.attributes.tangent && (kt || g),
      vertexColors: S.vertexColors,
      vertexAlphas: S.vertexColors === !0 && !!Z.attributes.color && Z.attributes.color.itemSize === 4,
      pointsUvs: z.isPoints === !0 && !!Z.attributes.uv && (re || q),
      fog: !!K,
      useFog: S.fog === !0,
      fogExp2: !!K && K.isFogExp2,
      flatShading: S.flatShading === !0,
      sizeAttenuation: S.sizeAttenuation === !0,
      logarithmicDepthBuffer: f,
      reverseDepthBuffer: vt,
      skinning: z.isSkinnedMesh === !0,
      morphTargets: Z.morphAttributes.position !== void 0,
      morphNormals: Z.morphAttributes.normal !== void 0,
      morphColors: Z.morphAttributes.color !== void 0,
      morphTargetsCount: St,
      morphTextureStride: Tt,
      numDirLights: M.directional.length,
      numPointLights: M.point.length,
      numSpotLights: M.spot.length,
      numSpotLightMaps: M.spotLightMap.length,
      numRectAreaLights: M.rectArea.length,
      numHemiLights: M.hemi.length,
      numDirLightShadows: M.directionalShadowMap.length,
      numPointLightShadows: M.pointShadowMap.length,
      numSpotLightShadows: M.spotShadowMap.length,
      numSpotLightShadowsWithMaps: M.numSpotLightShadowsWithMaps,
      numLightProbes: M.numLightProbes,
      numClippingPlanes: o.numPlanes,
      numClipIntersection: o.numIntersection,
      dithering: S.dithering,
      shadowMapEnabled: i.shadowMap.enabled && C.length > 0,
      shadowMapType: i.shadowMap.type,
      toneMapping: Wt,
      decodeVideoTexture: re && S.map.isVideoTexture === !0 && Zt.getTransfer(S.map.colorSpace) === ee,
      decodeVideoTextureEmissive: $t && S.emissiveMap.isVideoTexture === !0 && Zt.getTransfer(S.emissiveMap.colorSpace) === ee,
      premultipliedAlpha: S.premultipliedAlpha,
      doubleSided: S.side === Oe,
      flipSided: S.side === Ie,
      useDepthPacking: S.depthPacking >= 0,
      depthPacking: S.depthPacking || 0,
      index0AttributeName: S.index0AttributeName,
      extensionClipCullDistance: Ut && S.extensions.clipCullDistance === !0 && n.has("WEBGL_clip_cull_distance"),
      extensionMultiDraw: (Ut && S.extensions.multiDraw === !0 || Ft) && n.has("WEBGL_multi_draw"),
      rendererExtensionParallelShaderCompile: n.has("KHR_parallel_shader_compile"),
      customProgramCacheKey: S.customProgramCacheKey()
    };
    return Jt.vertexUv1s = h.has(1), Jt.vertexUv2s = h.has(2), Jt.vertexUv3s = h.has(3), h.clear(), Jt;
  }
  function c(S) {
    const M = [];
    if (S.shaderID ? M.push(S.shaderID) : (M.push(S.customVertexShaderID), M.push(S.customFragmentShaderID)), S.defines !== void 0)
      for (const C in S.defines)
        M.push(C), M.push(S.defines[C]);
    return S.isRawShaderMaterial === !1 && (A(M, S), b(M, S), M.push(i.outputColorSpace)), M.push(S.customProgramCacheKey), M.join();
  }
  function A(S, M) {
    S.push(M.precision), S.push(M.outputColorSpace), S.push(M.envMapMode), S.push(M.envMapCubeUVHeight), S.push(M.mapUv), S.push(M.alphaMapUv), S.push(M.lightMapUv), S.push(M.aoMapUv), S.push(M.bumpMapUv), S.push(M.normalMapUv), S.push(M.displacementMapUv), S.push(M.emissiveMapUv), S.push(M.metalnessMapUv), S.push(M.roughnessMapUv), S.push(M.anisotropyMapUv), S.push(M.clearcoatMapUv), S.push(M.clearcoatNormalMapUv), S.push(M.clearcoatRoughnessMapUv), S.push(M.iridescenceMapUv), S.push(M.iridescenceThicknessMapUv), S.push(M.sheenColorMapUv), S.push(M.sheenRoughnessMapUv), S.push(M.specularMapUv), S.push(M.specularColorMapUv), S.push(M.specularIntensityMapUv), S.push(M.transmissionMapUv), S.push(M.thicknessMapUv), S.push(M.combine), S.push(M.fogExp2), S.push(M.sizeAttenuation), S.push(M.morphTargetsCount), S.push(M.morphAttributeCount), S.push(M.numDirLights), S.push(M.numPointLights), S.push(M.numSpotLights), S.push(M.numSpotLightMaps), S.push(M.numHemiLights), S.push(M.numRectAreaLights), S.push(M.numDirLightShadows), S.push(M.numPointLightShadows), S.push(M.numSpotLightShadows), S.push(M.numSpotLightShadowsWithMaps), S.push(M.numLightProbes), S.push(M.shadowMapType), S.push(M.toneMapping), S.push(M.numClippingPlanes), S.push(M.numClipIntersection), S.push(M.depthPacking);
  }
  function b(S, M) {
    a.disableAll(), M.supportsVertexTextures && a.enable(0), M.instancing && a.enable(1), M.instancingColor && a.enable(2), M.instancingMorph && a.enable(3), M.matcap && a.enable(4), M.envMap && a.enable(5), M.normalMapObjectSpace && a.enable(6), M.normalMapTangentSpace && a.enable(7), M.clearcoat && a.enable(8), M.iridescence && a.enable(9), M.alphaTest && a.enable(10), M.vertexColors && a.enable(11), M.vertexAlphas && a.enable(12), M.vertexUv1s && a.enable(13), M.vertexUv2s && a.enable(14), M.vertexUv3s && a.enable(15), M.vertexTangents && a.enable(16), M.anisotropy && a.enable(17), M.alphaHash && a.enable(18), M.batching && a.enable(19), M.dispersion && a.enable(20), M.batchingColor && a.enable(21), S.push(a.mask), a.disableAll(), M.fog && a.enable(0), M.useFog && a.enable(1), M.flatShading && a.enable(2), M.logarithmicDepthBuffer && a.enable(3), M.reverseDepthBuffer && a.enable(4), M.skinning && a.enable(5), M.morphTargets && a.enable(6), M.morphNormals && a.enable(7), M.morphColors && a.enable(8), M.premultipliedAlpha && a.enable(9), M.shadowMapEnabled && a.enable(10), M.doubleSided && a.enable(11), M.flipSided && a.enable(12), M.useDepthPacking && a.enable(13), M.dithering && a.enable(14), M.transmission && a.enable(15), M.sheen && a.enable(16), M.opaque && a.enable(17), M.pointsUvs && a.enable(18), M.decodeVideoTexture && a.enable(19), M.decodeVideoTextureEmissive && a.enable(20), M.alphaToCoverage && a.enable(21), S.push(a.mask);
  }
  function E(S) {
    const M = _[S.type];
    let C;
    if (M) {
      const X = tn[M];
      C = jc.clone(X.uniforms);
    } else
      C = S.uniforms;
    return C;
  }
  function B(S, M) {
    let C;
    for (let X = 0, z = u.length; X < z; X++) {
      const K = u[X];
      if (K.cacheKey === M) {
        C = K, ++C.usedTimes;
        break;
      }
    }
    return C === void 0 && (C = new lp(i, M, S, s), u.push(C)), C;
  }
  function L(S) {
    if (--S.usedTimes === 0) {
      const M = u.indexOf(S);
      u[M] = u[u.length - 1], u.pop(), S.destroy();
    }
  }
  function w(S) {
    l.remove(S);
  }
  function I() {
    l.dispose();
  }
  return {
    getParameters: p,
    getProgramCacheKey: c,
    getUniforms: E,
    acquireProgram: B,
    releaseProgram: L,
    releaseShaderCache: w,
    // Exposed for resource monitoring & error feedback via renderer.info:
    programs: u,
    dispose: I
  };
}
function fp() {
  let i = /* @__PURE__ */ new WeakMap();
  function t(o) {
    return i.has(o);
  }
  function e(o) {
    let a = i.get(o);
    return a === void 0 && (a = {}, i.set(o, a)), a;
  }
  function n(o) {
    i.delete(o);
  }
  function r(o, a, l) {
    i.get(o)[a] = l;
  }
  function s() {
    i = /* @__PURE__ */ new WeakMap();
  }
  return {
    has: t,
    get: e,
    remove: n,
    update: r,
    dispose: s
  };
}
function pp(i, t) {
  return i.groupOrder !== t.groupOrder ? i.groupOrder - t.groupOrder : i.renderOrder !== t.renderOrder ? i.renderOrder - t.renderOrder : i.material.id !== t.material.id ? i.material.id - t.material.id : i.z !== t.z ? i.z - t.z : i.id - t.id;
}
function Lo(i, t) {
  return i.groupOrder !== t.groupOrder ? i.groupOrder - t.groupOrder : i.renderOrder !== t.renderOrder ? i.renderOrder - t.renderOrder : i.z !== t.z ? t.z - i.z : i.id - t.id;
}
function Do() {
  const i = [];
  let t = 0;
  const e = [], n = [], r = [];
  function s() {
    t = 0, e.length = 0, n.length = 0, r.length = 0;
  }
  function o(f, d, m, _, v, p) {
    let c = i[t];
    return c === void 0 ? (c = {
      id: f.id,
      object: f,
      geometry: d,
      material: m,
      groupOrder: _,
      renderOrder: f.renderOrder,
      z: v,
      group: p
    }, i[t] = c) : (c.id = f.id, c.object = f, c.geometry = d, c.material = m, c.groupOrder = _, c.renderOrder = f.renderOrder, c.z = v, c.group = p), t++, c;
  }
  function a(f, d, m, _, v, p) {
    const c = o(f, d, m, _, v, p);
    m.transmission > 0 ? n.push(c) : m.transparent === !0 ? r.push(c) : e.push(c);
  }
  function l(f, d, m, _, v, p) {
    const c = o(f, d, m, _, v, p);
    m.transmission > 0 ? n.unshift(c) : m.transparent === !0 ? r.unshift(c) : e.unshift(c);
  }
  function h(f, d) {
    e.length > 1 && e.sort(f || pp), n.length > 1 && n.sort(d || Lo), r.length > 1 && r.sort(d || Lo);
  }
  function u() {
    for (let f = t, d = i.length; f < d; f++) {
      const m = i[f];
      if (m.id === null) break;
      m.id = null, m.object = null, m.geometry = null, m.material = null, m.group = null;
    }
  }
  return {
    opaque: e,
    transmissive: n,
    transparent: r,
    init: s,
    push: a,
    unshift: l,
    finish: u,
    sort: h
  };
}
function mp() {
  let i = /* @__PURE__ */ new WeakMap();
  function t(n, r) {
    const s = i.get(n);
    let o;
    return s === void 0 ? (o = new Do(), i.set(n, [o])) : r >= s.length ? (o = new Do(), s.push(o)) : o = s[r], o;
  }
  function e() {
    i = /* @__PURE__ */ new WeakMap();
  }
  return {
    get: t,
    dispose: e
  };
}
function _p() {
  const i = {};
  return {
    get: function(t) {
      if (i[t.id] !== void 0)
        return i[t.id];
      let e;
      switch (t.type) {
        case "DirectionalLight":
          e = {
            direction: new U(),
            color: new Kt()
          };
          break;
        case "SpotLight":
          e = {
            position: new U(),
            direction: new U(),
            color: new Kt(),
            distance: 0,
            coneCos: 0,
            penumbraCos: 0,
            decay: 0
          };
          break;
        case "PointLight":
          e = {
            position: new U(),
            color: new Kt(),
            distance: 0,
            decay: 0
          };
          break;
        case "HemisphereLight":
          e = {
            direction: new U(),
            skyColor: new Kt(),
            groundColor: new Kt()
          };
          break;
        case "RectAreaLight":
          e = {
            color: new Kt(),
            position: new U(),
            halfWidth: new U(),
            halfHeight: new U()
          };
          break;
      }
      return i[t.id] = e, e;
    }
  };
}
function gp() {
  const i = {};
  return {
    get: function(t) {
      if (i[t.id] !== void 0)
        return i[t.id];
      let e;
      switch (t.type) {
        case "DirectionalLight":
          e = {
            shadowIntensity: 1,
            shadowBias: 0,
            shadowNormalBias: 0,
            shadowRadius: 1,
            shadowMapSize: new Rt()
          };
          break;
        case "SpotLight":
          e = {
            shadowIntensity: 1,
            shadowBias: 0,
            shadowNormalBias: 0,
            shadowRadius: 1,
            shadowMapSize: new Rt()
          };
          break;
        case "PointLight":
          e = {
            shadowIntensity: 1,
            shadowBias: 0,
            shadowNormalBias: 0,
            shadowRadius: 1,
            shadowMapSize: new Rt(),
            shadowCameraNear: 1,
            shadowCameraFar: 1e3
          };
          break;
      }
      return i[t.id] = e, e;
    }
  };
}
let vp = 0;
function xp(i, t) {
  return (t.castShadow ? 2 : 0) - (i.castShadow ? 2 : 0) + (t.map ? 1 : 0) - (i.map ? 1 : 0);
}
function Mp(i) {
  const t = new _p(), e = gp(), n = {
    version: 0,
    hash: {
      directionalLength: -1,
      pointLength: -1,
      spotLength: -1,
      rectAreaLength: -1,
      hemiLength: -1,
      numDirectionalShadows: -1,
      numPointShadows: -1,
      numSpotShadows: -1,
      numSpotMaps: -1,
      numLightProbes: -1
    },
    ambient: [0, 0, 0],
    probe: [],
    directional: [],
    directionalShadow: [],
    directionalShadowMap: [],
    directionalShadowMatrix: [],
    spot: [],
    spotLightMap: [],
    spotShadow: [],
    spotShadowMap: [],
    spotLightMatrix: [],
    rectArea: [],
    rectAreaLTC1: null,
    rectAreaLTC2: null,
    point: [],
    pointShadow: [],
    pointShadowMap: [],
    pointShadowMatrix: [],
    hemi: [],
    numSpotLightShadowsWithMaps: 0,
    numLightProbes: 0
  };
  for (let h = 0; h < 9; h++) n.probe.push(new U());
  const r = new U(), s = new se(), o = new se();
  function a(h) {
    let u = 0, f = 0, d = 0;
    for (let S = 0; S < 9; S++) n.probe[S].set(0, 0, 0);
    let m = 0, _ = 0, v = 0, p = 0, c = 0, A = 0, b = 0, E = 0, B = 0, L = 0, w = 0;
    h.sort(xp);
    for (let S = 0, M = h.length; S < M; S++) {
      const C = h[S], X = C.color, z = C.intensity, K = C.distance, Z = C.shadow && C.shadow.map ? C.shadow.map.texture : null;
      if (C.isAmbientLight)
        u += X.r * z, f += X.g * z, d += X.b * z;
      else if (C.isLightProbe) {
        for (let k = 0; k < 9; k++)
          n.probe[k].addScaledVector(C.sh.coefficients[k], z);
        w++;
      } else if (C.isDirectionalLight) {
        const k = t.get(C);
        if (k.color.copy(C.color).multiplyScalar(C.intensity), C.castShadow) {
          const $ = C.shadow, H = e.get(C);
          H.shadowIntensity = $.intensity, H.shadowBias = $.bias, H.shadowNormalBias = $.normalBias, H.shadowRadius = $.radius, H.shadowMapSize = $.mapSize, n.directionalShadow[m] = H, n.directionalShadowMap[m] = Z, n.directionalShadowMatrix[m] = C.shadow.matrix, A++;
        }
        n.directional[m] = k, m++;
      } else if (C.isSpotLight) {
        const k = t.get(C);
        k.position.setFromMatrixPosition(C.matrixWorld), k.color.copy(X).multiplyScalar(z), k.distance = K, k.coneCos = Math.cos(C.angle), k.penumbraCos = Math.cos(C.angle * (1 - C.penumbra)), k.decay = C.decay, n.spot[v] = k;
        const $ = C.shadow;
        if (C.map && (n.spotLightMap[B] = C.map, B++, $.updateMatrices(C), C.castShadow && L++), n.spotLightMatrix[v] = $.matrix, C.castShadow) {
          const H = e.get(C);
          H.shadowIntensity = $.intensity, H.shadowBias = $.bias, H.shadowNormalBias = $.normalBias, H.shadowRadius = $.radius, H.shadowMapSize = $.mapSize, n.spotShadow[v] = H, n.spotShadowMap[v] = Z, E++;
        }
        v++;
      } else if (C.isRectAreaLight) {
        const k = t.get(C);
        k.color.copy(X).multiplyScalar(z), k.halfWidth.set(C.width * 0.5, 0, 0), k.halfHeight.set(0, C.height * 0.5, 0), n.rectArea[p] = k, p++;
      } else if (C.isPointLight) {
        const k = t.get(C);
        if (k.color.copy(C.color).multiplyScalar(C.intensity), k.distance = C.distance, k.decay = C.decay, C.castShadow) {
          const $ = C.shadow, H = e.get(C);
          H.shadowIntensity = $.intensity, H.shadowBias = $.bias, H.shadowNormalBias = $.normalBias, H.shadowRadius = $.radius, H.shadowMapSize = $.mapSize, H.shadowCameraNear = $.camera.near, H.shadowCameraFar = $.camera.far, n.pointShadow[_] = H, n.pointShadowMap[_] = Z, n.pointShadowMatrix[_] = C.shadow.matrix, b++;
        }
        n.point[_] = k, _++;
      } else if (C.isHemisphereLight) {
        const k = t.get(C);
        k.skyColor.copy(C.color).multiplyScalar(z), k.groundColor.copy(C.groundColor).multiplyScalar(z), n.hemi[c] = k, c++;
      }
    }
    p > 0 && (i.has("OES_texture_float_linear") === !0 ? (n.rectAreaLTC1 = lt.LTC_FLOAT_1, n.rectAreaLTC2 = lt.LTC_FLOAT_2) : (n.rectAreaLTC1 = lt.LTC_HALF_1, n.rectAreaLTC2 = lt.LTC_HALF_2)), n.ambient[0] = u, n.ambient[1] = f, n.ambient[2] = d;
    const I = n.hash;
    (I.directionalLength !== m || I.pointLength !== _ || I.spotLength !== v || I.rectAreaLength !== p || I.hemiLength !== c || I.numDirectionalShadows !== A || I.numPointShadows !== b || I.numSpotShadows !== E || I.numSpotMaps !== B || I.numLightProbes !== w) && (n.directional.length = m, n.spot.length = v, n.rectArea.length = p, n.point.length = _, n.hemi.length = c, n.directionalShadow.length = A, n.directionalShadowMap.length = A, n.pointShadow.length = b, n.pointShadowMap.length = b, n.spotShadow.length = E, n.spotShadowMap.length = E, n.directionalShadowMatrix.length = A, n.pointShadowMatrix.length = b, n.spotLightMatrix.length = E + B - L, n.spotLightMap.length = B, n.numSpotLightShadowsWithMaps = L, n.numLightProbes = w, I.directionalLength = m, I.pointLength = _, I.spotLength = v, I.rectAreaLength = p, I.hemiLength = c, I.numDirectionalShadows = A, I.numPointShadows = b, I.numSpotShadows = E, I.numSpotMaps = B, I.numLightProbes = w, n.version = vp++);
  }
  function l(h, u) {
    let f = 0, d = 0, m = 0, _ = 0, v = 0;
    const p = u.matrixWorldInverse;
    for (let c = 0, A = h.length; c < A; c++) {
      const b = h[c];
      if (b.isDirectionalLight) {
        const E = n.directional[f];
        E.direction.setFromMatrixPosition(b.matrixWorld), r.setFromMatrixPosition(b.target.matrixWorld), E.direction.sub(r), E.direction.transformDirection(p), f++;
      } else if (b.isSpotLight) {
        const E = n.spot[m];
        E.position.setFromMatrixPosition(b.matrixWorld), E.position.applyMatrix4(p), E.direction.setFromMatrixPosition(b.matrixWorld), r.setFromMatrixPosition(b.target.matrixWorld), E.direction.sub(r), E.direction.transformDirection(p), m++;
      } else if (b.isRectAreaLight) {
        const E = n.rectArea[_];
        E.position.setFromMatrixPosition(b.matrixWorld), E.position.applyMatrix4(p), o.identity(), s.copy(b.matrixWorld), s.premultiply(p), o.extractRotation(s), E.halfWidth.set(b.width * 0.5, 0, 0), E.halfHeight.set(0, b.height * 0.5, 0), E.halfWidth.applyMatrix4(o), E.halfHeight.applyMatrix4(o), _++;
      } else if (b.isPointLight) {
        const E = n.point[d];
        E.position.setFromMatrixPosition(b.matrixWorld), E.position.applyMatrix4(p), d++;
      } else if (b.isHemisphereLight) {
        const E = n.hemi[v];
        E.direction.setFromMatrixPosition(b.matrixWorld), E.direction.transformDirection(p), v++;
      }
    }
  }
  return {
    setup: a,
    setupView: l,
    state: n
  };
}
function Io(i) {
  const t = new Mp(i), e = [], n = [];
  function r(u) {
    h.camera = u, e.length = 0, n.length = 0;
  }
  function s(u) {
    e.push(u);
  }
  function o(u) {
    n.push(u);
  }
  function a() {
    t.setup(e);
  }
  function l(u) {
    t.setupView(e, u);
  }
  const h = {
    lightsArray: e,
    shadowsArray: n,
    camera: null,
    lights: t,
    transmissionRenderTarget: {}
  };
  return {
    init: r,
    state: h,
    setupLights: a,
    setupLightsView: l,
    pushLight: s,
    pushShadow: o
  };
}
function Sp(i) {
  let t = /* @__PURE__ */ new WeakMap();
  function e(r, s = 0) {
    const o = t.get(r);
    let a;
    return o === void 0 ? (a = new Io(i), t.set(r, [a])) : s >= o.length ? (a = new Io(i), o.push(a)) : a = o[s], a;
  }
  function n() {
    t = /* @__PURE__ */ new WeakMap();
  }
  return {
    get: e,
    dispose: n
  };
}
class Ep extends $n {
  static get type() {
    return "MeshDepthMaterial";
  }
  constructor(t) {
    super(), this.isMeshDepthMaterial = !0, this.depthPacking = _c, this.map = null, this.alphaMap = null, this.displacementMap = null, this.displacementScale = 1, this.displacementBias = 0, this.wireframe = !1, this.wireframeLinewidth = 1, this.setValues(t);
  }
  copy(t) {
    return super.copy(t), this.depthPacking = t.depthPacking, this.map = t.map, this.alphaMap = t.alphaMap, this.displacementMap = t.displacementMap, this.displacementScale = t.displacementScale, this.displacementBias = t.displacementBias, this.wireframe = t.wireframe, this.wireframeLinewidth = t.wireframeLinewidth, this;
  }
}
class yp extends $n {
  static get type() {
    return "MeshDistanceMaterial";
  }
  constructor(t) {
    super(), this.isMeshDistanceMaterial = !0, this.map = null, this.alphaMap = null, this.displacementMap = null, this.displacementScale = 1, this.displacementBias = 0, this.setValues(t);
  }
  copy(t) {
    return super.copy(t), this.map = t.map, this.alphaMap = t.alphaMap, this.displacementMap = t.displacementMap, this.displacementScale = t.displacementScale, this.displacementBias = t.displacementBias, this;
  }
}
const Tp = `void main() {
	gl_Position = vec4( position, 1.0 );
}`, bp = `uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;
function Ap(i, t, e) {
  let n = new Pa();
  const r = new Rt(), s = new Rt(), o = new ce(), a = new Ep({ depthPacking: gc }), l = new yp(), h = {}, u = e.maxTextureSize, f = { [Dn]: Ie, [Ie]: Dn, [Oe]: Oe }, d = new _n({
    defines: {
      VSM_SAMPLES: 8
    },
    uniforms: {
      shadow_pass: { value: null },
      resolution: { value: new Rt() },
      radius: { value: 4 }
    },
    vertexShader: Tp,
    fragmentShader: bp
  }), m = d.clone();
  m.defines.HORIZONTAL_PASS = 1;
  const _ = new xe();
  _.setAttribute(
    "position",
    new Ae(
      new Float32Array([-1, -1, 0.5, 3, -1, 0.5, -1, 3, 0.5]),
      3
    )
  );
  const v = new De(_, d), p = this;
  this.enabled = !1, this.autoUpdate = !0, this.needsUpdate = !1, this.type = tl;
  let c = this.type;
  this.render = function(L, w, I) {
    if (p.enabled === !1 || p.autoUpdate === !1 && p.needsUpdate === !1 || L.length === 0) return;
    const S = i.getRenderTarget(), M = i.getActiveCubeFace(), C = i.getActiveMipmapLevel(), X = i.state;
    X.setBlending(Cn), X.buffers.color.setClear(1, 1, 1, 1), X.buffers.depth.setTest(!0), X.setScissorTest(!1);
    const z = c !== hn && this.type === hn, K = c === hn && this.type !== hn;
    for (let Z = 0, k = L.length; Z < k; Z++) {
      const $ = L[Z], H = $.shadow;
      if (H === void 0) {
        console.warn("THREE.WebGLShadowMap:", $, "has no shadow.");
        continue;
      }
      if (H.autoUpdate === !1 && H.needsUpdate === !1) continue;
      r.copy(H.mapSize);
      const st = H.getFrameExtents();
      if (r.multiply(st), s.copy(H.mapSize), (r.x > u || r.y > u) && (r.x > u && (s.x = Math.floor(u / st.x), r.x = s.x * st.x, H.mapSize.x = s.x), r.y > u && (s.y = Math.floor(u / st.y), r.y = s.y * st.y, H.mapSize.y = s.y)), H.map === null || z === !0 || K === !0) {
        const St = this.type !== hn ? { minFilter: Qe, magFilter: Qe } : {};
        H.map !== null && H.map.dispose(), H.map = new jn(r.x, r.y, St), H.map.texture.name = $.name + ".shadowMap", H.camera.updateProjectionMatrix();
      }
      i.setRenderTarget(H.map), i.clear();
      const ft = H.getViewportCount();
      for (let St = 0; St < ft; St++) {
        const Tt = H.getViewport(St);
        o.set(
          s.x * Tt.x,
          s.y * Tt.y,
          s.x * Tt.z,
          s.y * Tt.w
        ), X.viewport(o), H.updateMatrices($, St), n = H.getFrustum(), E(w, I, H.camera, $, this.type);
      }
      H.isPointLightShadow !== !0 && this.type === hn && A(H, I), H.needsUpdate = !1;
    }
    c = this.type, p.needsUpdate = !1, i.setRenderTarget(S, M, C);
  };
  function A(L, w) {
    const I = t.update(v);
    d.defines.VSM_SAMPLES !== L.blurSamples && (d.defines.VSM_SAMPLES = L.blurSamples, m.defines.VSM_SAMPLES = L.blurSamples, d.needsUpdate = !0, m.needsUpdate = !0), L.mapPass === null && (L.mapPass = new jn(r.x, r.y)), d.uniforms.shadow_pass.value = L.map.texture, d.uniforms.resolution.value = L.mapSize, d.uniforms.radius.value = L.radius, i.setRenderTarget(L.mapPass), i.clear(), i.renderBufferDirect(w, null, I, d, v, null), m.uniforms.shadow_pass.value = L.mapPass.texture, m.uniforms.resolution.value = L.mapSize, m.uniforms.radius.value = L.radius, i.setRenderTarget(L.map), i.clear(), i.renderBufferDirect(w, null, I, m, v, null);
  }
  function b(L, w, I, S) {
    let M = null;
    const C = I.isPointLight === !0 ? L.customDistanceMaterial : L.customDepthMaterial;
    if (C !== void 0)
      M = C;
    else if (M = I.isPointLight === !0 ? l : a, i.localClippingEnabled && w.clipShadows === !0 && Array.isArray(w.clippingPlanes) && w.clippingPlanes.length !== 0 || w.displacementMap && w.displacementScale !== 0 || w.alphaMap && w.alphaTest > 0 || w.map && w.alphaTest > 0) {
      const X = M.uuid, z = w.uuid;
      let K = h[X];
      K === void 0 && (K = {}, h[X] = K);
      let Z = K[z];
      Z === void 0 && (Z = M.clone(), K[z] = Z, w.addEventListener("dispose", B)), M = Z;
    }
    if (M.visible = w.visible, M.wireframe = w.wireframe, S === hn ? M.side = w.shadowSide !== null ? w.shadowSide : w.side : M.side = w.shadowSide !== null ? w.shadowSide : f[w.side], M.alphaMap = w.alphaMap, M.alphaTest = w.alphaTest, M.map = w.map, M.clipShadows = w.clipShadows, M.clippingPlanes = w.clippingPlanes, M.clipIntersection = w.clipIntersection, M.displacementMap = w.displacementMap, M.displacementScale = w.displacementScale, M.displacementBias = w.displacementBias, M.wireframeLinewidth = w.wireframeLinewidth, M.linewidth = w.linewidth, I.isPointLight === !0 && M.isMeshDistanceMaterial === !0) {
      const X = i.properties.get(M);
      X.light = I;
    }
    return M;
  }
  function E(L, w, I, S, M) {
    if (L.visible === !1) return;
    if (L.layers.test(w.layers) && (L.isMesh || L.isLine || L.isPoints) && (L.castShadow || L.receiveShadow && M === hn) && (!L.frustumCulled || n.intersectsObject(L))) {
      L.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse, L.matrixWorld);
      const z = t.update(L), K = L.material;
      if (Array.isArray(K)) {
        const Z = z.groups;
        for (let k = 0, $ = Z.length; k < $; k++) {
          const H = Z[k], st = K[H.materialIndex];
          if (st && st.visible) {
            const ft = b(L, st, S, M);
            L.onBeforeShadow(i, L, w, I, z, ft, H), i.renderBufferDirect(I, null, z, ft, L, H), L.onAfterShadow(i, L, w, I, z, ft, H);
          }
        }
      } else if (K.visible) {
        const Z = b(L, K, S, M);
        L.onBeforeShadow(i, L, w, I, z, Z, null), i.renderBufferDirect(I, null, z, Z, L, null), L.onAfterShadow(i, L, w, I, z, Z, null);
      }
    }
    const X = L.children;
    for (let z = 0, K = X.length; z < K; z++)
      E(X[z], w, I, S, M);
  }
  function B(L) {
    L.target.removeEventListener("dispose", B);
    for (const I in h) {
      const S = h[I], M = L.target.uuid;
      M in S && (S[M].dispose(), delete S[M]);
    }
  }
}
const wp = {
  [Ns]: Fs,
  [Os]: Hs,
  [Bs]: Vs,
  [wi]: zs,
  [Fs]: Ns,
  [Hs]: Os,
  [Vs]: Bs,
  [zs]: wi
};
function Rp(i, t) {
  function e() {
    let D = !1;
    const it = new ce();
    let G = null;
    const q = new ce(0, 0, 0, 0);
    return {
      setMask: function(ot) {
        G !== ot && !D && (i.colorMask(ot, ot, ot, ot), G = ot);
      },
      setLocked: function(ot) {
        D = ot;
      },
      setClear: function(ot, nt, Ut, Wt, Jt) {
        Jt === !0 && (ot *= Wt, nt *= Wt, Ut *= Wt), it.set(ot, nt, Ut, Wt), q.equals(it) === !1 && (i.clearColor(ot, nt, Ut, Wt), q.copy(it));
      },
      reset: function() {
        D = !1, G = null, q.set(-1, 0, 0, 0);
      }
    };
  }
  function n() {
    let D = !1, it = !1, G = null, q = null, ot = null;
    return {
      setReversed: function(nt) {
        if (it !== nt) {
          const Ut = t.get("EXT_clip_control");
          it ? Ut.clipControlEXT(Ut.LOWER_LEFT_EXT, Ut.ZERO_TO_ONE_EXT) : Ut.clipControlEXT(Ut.LOWER_LEFT_EXT, Ut.NEGATIVE_ONE_TO_ONE_EXT);
          const Wt = ot;
          ot = null, this.setClear(Wt);
        }
        it = nt;
      },
      getReversed: function() {
        return it;
      },
      setTest: function(nt) {
        nt ? ct(i.DEPTH_TEST) : vt(i.DEPTH_TEST);
      },
      setMask: function(nt) {
        G !== nt && !D && (i.depthMask(nt), G = nt);
      },
      setFunc: function(nt) {
        if (it && (nt = wp[nt]), q !== nt) {
          switch (nt) {
            case Ns:
              i.depthFunc(i.NEVER);
              break;
            case Fs:
              i.depthFunc(i.ALWAYS);
              break;
            case Os:
              i.depthFunc(i.LESS);
              break;
            case wi:
              i.depthFunc(i.LEQUAL);
              break;
            case Bs:
              i.depthFunc(i.EQUAL);
              break;
            case zs:
              i.depthFunc(i.GEQUAL);
              break;
            case Hs:
              i.depthFunc(i.GREATER);
              break;
            case Vs:
              i.depthFunc(i.NOTEQUAL);
              break;
            default:
              i.depthFunc(i.LEQUAL);
          }
          q = nt;
        }
      },
      setLocked: function(nt) {
        D = nt;
      },
      setClear: function(nt) {
        ot !== nt && (it && (nt = 1 - nt), i.clearDepth(nt), ot = nt);
      },
      reset: function() {
        D = !1, G = null, q = null, ot = null, it = !1;
      }
    };
  }
  function r() {
    let D = !1, it = null, G = null, q = null, ot = null, nt = null, Ut = null, Wt = null, Jt = null;
    return {
      setTest: function(Yt) {
        D || (Yt ? ct(i.STENCIL_TEST) : vt(i.STENCIL_TEST));
      },
      setMask: function(Yt) {
        it !== Yt && !D && (i.stencilMask(Yt), it = Yt);
      },
      setFunc: function(Yt, oe, ze) {
        (G !== Yt || q !== oe || ot !== ze) && (i.stencilFunc(Yt, oe, ze), G = Yt, q = oe, ot = ze);
      },
      setOp: function(Yt, oe, ze) {
        (nt !== Yt || Ut !== oe || Wt !== ze) && (i.stencilOp(Yt, oe, ze), nt = Yt, Ut = oe, Wt = ze);
      },
      setLocked: function(Yt) {
        D = Yt;
      },
      setClear: function(Yt) {
        Jt !== Yt && (i.clearStencil(Yt), Jt = Yt);
      },
      reset: function() {
        D = !1, it = null, G = null, q = null, ot = null, nt = null, Ut = null, Wt = null, Jt = null;
      }
    };
  }
  const s = new e(), o = new n(), a = new r(), l = /* @__PURE__ */ new WeakMap(), h = /* @__PURE__ */ new WeakMap();
  let u = {}, f = {}, d = /* @__PURE__ */ new WeakMap(), m = [], _ = null, v = !1, p = null, c = null, A = null, b = null, E = null, B = null, L = null, w = new Kt(0, 0, 0), I = 0, S = !1, M = null, C = null, X = null, z = null, K = null;
  const Z = i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);
  let k = !1, $ = 0;
  const H = i.getParameter(i.VERSION);
  H.indexOf("WebGL") !== -1 ? ($ = parseFloat(/^WebGL (\d)/.exec(H)[1]), k = $ >= 1) : H.indexOf("OpenGL ES") !== -1 && ($ = parseFloat(/^OpenGL ES (\d)/.exec(H)[1]), k = $ >= 2);
  let st = null, ft = {};
  const St = i.getParameter(i.SCISSOR_BOX), Tt = i.getParameter(i.VIEWPORT), Pt = new ce().fromArray(St), V = new ce().fromArray(Tt);
  function et(D, it, G, q) {
    const ot = new Uint8Array(4), nt = i.createTexture();
    i.bindTexture(D, nt), i.texParameteri(D, i.TEXTURE_MIN_FILTER, i.NEAREST), i.texParameteri(D, i.TEXTURE_MAG_FILTER, i.NEAREST);
    for (let Ut = 0; Ut < G; Ut++)
      D === i.TEXTURE_3D || D === i.TEXTURE_2D_ARRAY ? i.texImage3D(it, 0, i.RGBA, 1, 1, q, 0, i.RGBA, i.UNSIGNED_BYTE, ot) : i.texImage2D(it + Ut, 0, i.RGBA, 1, 1, 0, i.RGBA, i.UNSIGNED_BYTE, ot);
    return nt;
  }
  const Mt = {};
  Mt[i.TEXTURE_2D] = et(i.TEXTURE_2D, i.TEXTURE_2D, 1), Mt[i.TEXTURE_CUBE_MAP] = et(i.TEXTURE_CUBE_MAP, i.TEXTURE_CUBE_MAP_POSITIVE_X, 6), Mt[i.TEXTURE_2D_ARRAY] = et(i.TEXTURE_2D_ARRAY, i.TEXTURE_2D_ARRAY, 1, 1), Mt[i.TEXTURE_3D] = et(i.TEXTURE_3D, i.TEXTURE_3D, 1, 1), s.setClear(0, 0, 0, 1), o.setClear(1), a.setClear(0), ct(i.DEPTH_TEST), o.setFunc(wi), Bt(!1), kt(Oa), ct(i.CULL_FACE), N(Cn);
  function ct(D) {
    u[D] !== !0 && (i.enable(D), u[D] = !0);
  }
  function vt(D) {
    u[D] !== !1 && (i.disable(D), u[D] = !1);
  }
  function Dt(D, it) {
    return f[D] !== it ? (i.bindFramebuffer(D, it), f[D] = it, D === i.DRAW_FRAMEBUFFER && (f[i.FRAMEBUFFER] = it), D === i.FRAMEBUFFER && (f[i.DRAW_FRAMEBUFFER] = it), !0) : !1;
  }
  function Ft(D, it) {
    let G = m, q = !1;
    if (D) {
      G = d.get(it), G === void 0 && (G = [], d.set(it, G));
      const ot = D.textures;
      if (G.length !== ot.length || G[0] !== i.COLOR_ATTACHMENT0) {
        for (let nt = 0, Ut = ot.length; nt < Ut; nt++)
          G[nt] = i.COLOR_ATTACHMENT0 + nt;
        G.length = ot.length, q = !0;
      }
    } else
      G[0] !== i.BACK && (G[0] = i.BACK, q = !0);
    q && i.drawBuffers(G);
  }
  function re(D) {
    return _ !== D ? (i.useProgram(D), _ = D, !0) : !1;
  }
  const qt = {
    [kn]: i.FUNC_ADD,
    [kl]: i.FUNC_SUBTRACT,
    [Wl]: i.FUNC_REVERSE_SUBTRACT
  };
  qt[Xl] = i.MIN, qt[Yl] = i.MAX;
  const ae = {
    [ql]: i.ZERO,
    [jl]: i.ONE,
    [Kl]: i.SRC_COLOR,
    [Is]: i.SRC_ALPHA,
    [ec]: i.SRC_ALPHA_SATURATE,
    [Ql]: i.DST_COLOR,
    [$l]: i.DST_ALPHA,
    [Zl]: i.ONE_MINUS_SRC_COLOR,
    [Us]: i.ONE_MINUS_SRC_ALPHA,
    [tc]: i.ONE_MINUS_DST_COLOR,
    [Jl]: i.ONE_MINUS_DST_ALPHA,
    [nc]: i.CONSTANT_COLOR,
    [ic]: i.ONE_MINUS_CONSTANT_COLOR,
    [rc]: i.CONSTANT_ALPHA,
    [sc]: i.ONE_MINUS_CONSTANT_ALPHA
  };
  function N(D, it, G, q, ot, nt, Ut, Wt, Jt, Yt) {
    if (D === Cn) {
      v === !0 && (vt(i.BLEND), v = !1);
      return;
    }
    if (v === !1 && (ct(i.BLEND), v = !0), D !== Gl) {
      if (D !== p || Yt !== S) {
        if ((c !== kn || E !== kn) && (i.blendEquation(i.FUNC_ADD), c = kn, E = kn), Yt)
          switch (D) {
            case Ti:
              i.blendFuncSeparate(i.ONE, i.ONE_MINUS_SRC_ALPHA, i.ONE, i.ONE_MINUS_SRC_ALPHA);
              break;
            case Ba:
              i.blendFunc(i.ONE, i.ONE);
              break;
            case za:
              i.blendFuncSeparate(i.ZERO, i.ONE_MINUS_SRC_COLOR, i.ZERO, i.ONE);
              break;
            case Ha:
              i.blendFuncSeparate(i.ZERO, i.SRC_COLOR, i.ZERO, i.SRC_ALPHA);
              break;
            default:
              console.error("THREE.WebGLState: Invalid blending: ", D);
              break;
          }
        else
          switch (D) {
            case Ti:
              i.blendFuncSeparate(i.SRC_ALPHA, i.ONE_MINUS_SRC_ALPHA, i.ONE, i.ONE_MINUS_SRC_ALPHA);
              break;
            case Ba:
              i.blendFunc(i.SRC_ALPHA, i.ONE);
              break;
            case za:
              i.blendFuncSeparate(i.ZERO, i.ONE_MINUS_SRC_COLOR, i.ZERO, i.ONE);
              break;
            case Ha:
              i.blendFunc(i.ZERO, i.SRC_COLOR);
              break;
            default:
              console.error("THREE.WebGLState: Invalid blending: ", D);
              break;
          }
        A = null, b = null, B = null, L = null, w.set(0, 0, 0), I = 0, p = D, S = Yt;
      }
      return;
    }
    ot = ot || it, nt = nt || G, Ut = Ut || q, (it !== c || ot !== E) && (i.blendEquationSeparate(qt[it], qt[ot]), c = it, E = ot), (G !== A || q !== b || nt !== B || Ut !== L) && (i.blendFuncSeparate(ae[G], ae[q], ae[nt], ae[Ut]), A = G, b = q, B = nt, L = Ut), (Wt.equals(w) === !1 || Jt !== I) && (i.blendColor(Wt.r, Wt.g, Wt.b, Jt), w.copy(Wt), I = Jt), p = D, S = !1;
  }
  function ue(D, it) {
    D.side === Oe ? vt(i.CULL_FACE) : ct(i.CULL_FACE);
    let G = D.side === Ie;
    it && (G = !G), Bt(G), D.blending === Ti && D.transparent === !1 ? N(Cn) : N(D.blending, D.blendEquation, D.blendSrc, D.blendDst, D.blendEquationAlpha, D.blendSrcAlpha, D.blendDstAlpha, D.blendColor, D.blendAlpha, D.premultipliedAlpha), o.setFunc(D.depthFunc), o.setTest(D.depthTest), o.setMask(D.depthWrite), s.setMask(D.colorWrite);
    const q = D.stencilWrite;
    a.setTest(q), q && (a.setMask(D.stencilWriteMask), a.setFunc(D.stencilFunc, D.stencilRef, D.stencilFuncMask), a.setOp(D.stencilFail, D.stencilZFail, D.stencilZPass)), $t(D.polygonOffset, D.polygonOffsetFactor, D.polygonOffsetUnits), D.alphaToCoverage === !0 ? ct(i.SAMPLE_ALPHA_TO_COVERAGE) : vt(i.SAMPLE_ALPHA_TO_COVERAGE);
  }
  function Bt(D) {
    M !== D && (D ? i.frontFace(i.CW) : i.frontFace(i.CCW), M = D);
  }
  function kt(D) {
    D !== zl ? (ct(i.CULL_FACE), D !== C && (D === Oa ? i.cullFace(i.BACK) : D === Hl ? i.cullFace(i.FRONT) : i.cullFace(i.FRONT_AND_BACK))) : vt(i.CULL_FACE), C = D;
  }
  function At(D) {
    D !== X && (k && i.lineWidth(D), X = D);
  }
  function $t(D, it, G) {
    D ? (ct(i.POLYGON_OFFSET_FILL), (z !== it || K !== G) && (i.polygonOffset(it, G), z = it, K = G)) : vt(i.POLYGON_OFFSET_FILL);
  }
  function yt(D) {
    D ? ct(i.SCISSOR_TEST) : vt(i.SCISSOR_TEST);
  }
  function T(D) {
    D === void 0 && (D = i.TEXTURE0 + Z - 1), st !== D && (i.activeTexture(D), st = D);
  }
  function g(D, it, G) {
    G === void 0 && (st === null ? G = i.TEXTURE0 + Z - 1 : G = st);
    let q = ft[G];
    q === void 0 && (q = { type: void 0, texture: void 0 }, ft[G] = q), (q.type !== D || q.texture !== it) && (st !== G && (i.activeTexture(G), st = G), i.bindTexture(D, it || Mt[D]), q.type = D, q.texture = it);
  }
  function O() {
    const D = ft[st];
    D !== void 0 && D.type !== void 0 && (i.bindTexture(D.type, null), D.type = void 0, D.texture = void 0);
  }
  function j() {
    try {
      i.compressedTexImage2D.apply(i, arguments);
    } catch (D) {
      console.error("THREE.WebGLState:", D);
    }
  }
  function J() {
    try {
      i.compressedTexImage3D.apply(i, arguments);
    } catch (D) {
      console.error("THREE.WebGLState:", D);
    }
  }
  function Y() {
    try {
      i.texSubImage2D.apply(i, arguments);
    } catch (D) {
      console.error("THREE.WebGLState:", D);
    }
  }
  function Et() {
    try {
      i.texSubImage3D.apply(i, arguments);
    } catch (D) {
      console.error("THREE.WebGLState:", D);
    }
  }
  function ht() {
    try {
      i.compressedTexSubImage2D.apply(i, arguments);
    } catch (D) {
      console.error("THREE.WebGLState:", D);
    }
  }
  function dt() {
    try {
      i.compressedTexSubImage3D.apply(i, arguments);
    } catch (D) {
      console.error("THREE.WebGLState:", D);
    }
  }
  function jt() {
    try {
      i.texStorage2D.apply(i, arguments);
    } catch (D) {
      console.error("THREE.WebGLState:", D);
    }
  }
  function tt() {
    try {
      i.texStorage3D.apply(i, arguments);
    } catch (D) {
      console.error("THREE.WebGLState:", D);
    }
  }
  function pt() {
    try {
      i.texImage2D.apply(i, arguments);
    } catch (D) {
      console.error("THREE.WebGLState:", D);
    }
  }
  function wt() {
    try {
      i.texImage3D.apply(i, arguments);
    } catch (D) {
      console.error("THREE.WebGLState:", D);
    }
  }
  function Lt(D) {
    Pt.equals(D) === !1 && (i.scissor(D.x, D.y, D.z, D.w), Pt.copy(D));
  }
  function _t(D) {
    V.equals(D) === !1 && (i.viewport(D.x, D.y, D.z, D.w), V.copy(D));
  }
  function Nt(D, it) {
    let G = h.get(it);
    G === void 0 && (G = /* @__PURE__ */ new WeakMap(), h.set(it, G));
    let q = G.get(D);
    q === void 0 && (q = i.getUniformBlockIndex(it, D.name), G.set(D, q));
  }
  function It(D, it) {
    const q = h.get(it).get(D);
    l.get(it) !== q && (i.uniformBlockBinding(it, q, D.__bindingPointIndex), l.set(it, q));
  }
  function te() {
    i.disable(i.BLEND), i.disable(i.CULL_FACE), i.disable(i.DEPTH_TEST), i.disable(i.POLYGON_OFFSET_FILL), i.disable(i.SCISSOR_TEST), i.disable(i.STENCIL_TEST), i.disable(i.SAMPLE_ALPHA_TO_COVERAGE), i.blendEquation(i.FUNC_ADD), i.blendFunc(i.ONE, i.ZERO), i.blendFuncSeparate(i.ONE, i.ZERO, i.ONE, i.ZERO), i.blendColor(0, 0, 0, 0), i.colorMask(!0, !0, !0, !0), i.clearColor(0, 0, 0, 0), i.depthMask(!0), i.depthFunc(i.LESS), o.setReversed(!1), i.clearDepth(1), i.stencilMask(4294967295), i.stencilFunc(i.ALWAYS, 0, 4294967295), i.stencilOp(i.KEEP, i.KEEP, i.KEEP), i.clearStencil(0), i.cullFace(i.BACK), i.frontFace(i.CCW), i.polygonOffset(0, 0), i.activeTexture(i.TEXTURE0), i.bindFramebuffer(i.FRAMEBUFFER, null), i.bindFramebuffer(i.DRAW_FRAMEBUFFER, null), i.bindFramebuffer(i.READ_FRAMEBUFFER, null), i.useProgram(null), i.lineWidth(1), i.scissor(0, 0, i.canvas.width, i.canvas.height), i.viewport(0, 0, i.canvas.width, i.canvas.height), u = {}, st = null, ft = {}, f = {}, d = /* @__PURE__ */ new WeakMap(), m = [], _ = null, v = !1, p = null, c = null, A = null, b = null, E = null, B = null, L = null, w = new Kt(0, 0, 0), I = 0, S = !1, M = null, C = null, X = null, z = null, K = null, Pt.set(0, 0, i.canvas.width, i.canvas.height), V.set(0, 0, i.canvas.width, i.canvas.height), s.reset(), o.reset(), a.reset();
  }
  return {
    buffers: {
      color: s,
      depth: o,
      stencil: a
    },
    enable: ct,
    disable: vt,
    bindFramebuffer: Dt,
    drawBuffers: Ft,
    useProgram: re,
    setBlending: N,
    setMaterial: ue,
    setFlipSided: Bt,
    setCullFace: kt,
    setLineWidth: At,
    setPolygonOffset: $t,
    setScissorTest: yt,
    activeTexture: T,
    bindTexture: g,
    unbindTexture: O,
    compressedTexImage2D: j,
    compressedTexImage3D: J,
    texImage2D: pt,
    texImage3D: wt,
    updateUBOMapping: Nt,
    uniformBlockBinding: It,
    texStorage2D: jt,
    texStorage3D: tt,
    texSubImage2D: Y,
    texSubImage3D: Et,
    compressedTexSubImage2D: ht,
    compressedTexSubImage3D: dt,
    scissor: Lt,
    viewport: _t,
    reset: te
  };
}
function Uo(i, t, e, n) {
  const r = Cp(n);
  switch (e) {
    // https://registry.khronos.org/OpenGL-Refpages/es3.0/html/glTexImage2D.xhtml
    case al:
      return i * t;
    case ll:
      return i * t;
    case cl:
      return i * t * 2;
    case hl:
      return i * t / r.components * r.byteLength;
    case Aa:
      return i * t / r.components * r.byteLength;
    case ul:
      return i * t * 2 / r.components * r.byteLength;
    case wa:
      return i * t * 2 / r.components * r.byteLength;
    case ol:
      return i * t * 3 / r.components * r.byteLength;
    case Je:
      return i * t * 4 / r.components * r.byteLength;
    case Ra:
      return i * t * 4 / r.components * r.byteLength;
    // https://registry.khronos.org/webgl/extensions/WEBGL_compressed_texture_s3tc_srgb/
    case Ir:
    case Ur:
      return Math.floor((i + 3) / 4) * Math.floor((t + 3) / 4) * 8;
    case Nr:
    case Fr:
      return Math.floor((i + 3) / 4) * Math.floor((t + 3) / 4) * 16;
    // https://registry.khronos.org/webgl/extensions/WEBGL_compressed_texture_pvrtc/
    case qs:
    case Ks:
      return Math.max(i, 16) * Math.max(t, 8) / 4;
    case Ys:
    case js:
      return Math.max(i, 8) * Math.max(t, 8) / 2;
    // https://registry.khronos.org/webgl/extensions/WEBGL_compressed_texture_etc/
    case Zs:
    case $s:
      return Math.floor((i + 3) / 4) * Math.floor((t + 3) / 4) * 8;
    case Js:
      return Math.floor((i + 3) / 4) * Math.floor((t + 3) / 4) * 16;
    // https://registry.khronos.org/webgl/extensions/WEBGL_compressed_texture_astc/
    case Qs:
      return Math.floor((i + 3) / 4) * Math.floor((t + 3) / 4) * 16;
    case ta:
      return Math.floor((i + 4) / 5) * Math.floor((t + 3) / 4) * 16;
    case ea:
      return Math.floor((i + 4) / 5) * Math.floor((t + 4) / 5) * 16;
    case na:
      return Math.floor((i + 5) / 6) * Math.floor((t + 4) / 5) * 16;
    case ia:
      return Math.floor((i + 5) / 6) * Math.floor((t + 5) / 6) * 16;
    case ra:
      return Math.floor((i + 7) / 8) * Math.floor((t + 4) / 5) * 16;
    case sa:
      return Math.floor((i + 7) / 8) * Math.floor((t + 5) / 6) * 16;
    case aa:
      return Math.floor((i + 7) / 8) * Math.floor((t + 7) / 8) * 16;
    case oa:
      return Math.floor((i + 9) / 10) * Math.floor((t + 4) / 5) * 16;
    case la:
      return Math.floor((i + 9) / 10) * Math.floor((t + 5) / 6) * 16;
    case ca:
      return Math.floor((i + 9) / 10) * Math.floor((t + 7) / 8) * 16;
    case ha:
      return Math.floor((i + 9) / 10) * Math.floor((t + 9) / 10) * 16;
    case ua:
      return Math.floor((i + 11) / 12) * Math.floor((t + 9) / 10) * 16;
    case da:
      return Math.floor((i + 11) / 12) * Math.floor((t + 11) / 12) * 16;
    // https://registry.khronos.org/webgl/extensions/EXT_texture_compression_bptc/
    case Or:
    case fa:
    case pa:
      return Math.ceil(i / 4) * Math.ceil(t / 4) * 16;
    // https://registry.khronos.org/webgl/extensions/EXT_texture_compression_rgtc/
    case dl:
    case ma:
      return Math.ceil(i / 4) * Math.ceil(t / 4) * 8;
    case _a:
    case ga:
      return Math.ceil(i / 4) * Math.ceil(t / 4) * 16;
  }
  throw new Error(
    `Unable to determine texture byte length for ${e} format.`
  );
}
function Cp(i) {
  switch (i) {
    case mn:
    case il:
      return { byteLength: 1, components: 1 };
    case $i:
    case rl:
    case Ji:
      return { byteLength: 2, components: 1 };
    case Ta:
    case ba:
      return { byteLength: 2, components: 4 };
    case qn:
    case ya:
    case dn:
      return { byteLength: 4, components: 1 };
    case sl:
      return { byteLength: 4, components: 3 };
  }
  throw new Error(`Unknown texture type ${i}.`);
}
function Pp(i, t, e, n, r, s, o) {
  const a = t.has("WEBGL_multisampled_render_to_texture") ? t.get("WEBGL_multisampled_render_to_texture") : null, l = typeof navigator > "u" ? !1 : /OculusBrowser/g.test(navigator.userAgent), h = new Rt(), u = /* @__PURE__ */ new WeakMap();
  let f;
  const d = /* @__PURE__ */ new WeakMap();
  let m = !1;
  try {
    m = typeof OffscreenCanvas < "u" && new OffscreenCanvas(1, 1).getContext("2d") !== null;
  } catch {
  }
  function _(T, g) {
    return m ? (
      // eslint-disable-next-line compat/compat
      new OffscreenCanvas(T, g)
    ) : Hr("canvas");
  }
  function v(T, g, O) {
    let j = 1;
    const J = yt(T);
    if ((J.width > O || J.height > O) && (j = O / Math.max(J.width, J.height)), j < 1)
      if (typeof HTMLImageElement < "u" && T instanceof HTMLImageElement || typeof HTMLCanvasElement < "u" && T instanceof HTMLCanvasElement || typeof ImageBitmap < "u" && T instanceof ImageBitmap || typeof VideoFrame < "u" && T instanceof VideoFrame) {
        const Y = Math.floor(j * J.width), Et = Math.floor(j * J.height);
        f === void 0 && (f = _(Y, Et));
        const ht = g ? _(Y, Et) : f;
        return ht.width = Y, ht.height = Et, ht.getContext("2d").drawImage(T, 0, 0, Y, Et), console.warn("THREE.WebGLRenderer: Texture has been resized from (" + J.width + "x" + J.height + ") to (" + Y + "x" + Et + ")."), ht;
      } else
        return "data" in T && console.warn("THREE.WebGLRenderer: Image in DataTexture is too big (" + J.width + "x" + J.height + ")."), T;
    return T;
  }
  function p(T) {
    return T.generateMipmaps;
  }
  function c(T) {
    i.generateMipmap(T);
  }
  function A(T) {
    return T.isWebGLCubeRenderTarget ? i.TEXTURE_CUBE_MAP : T.isWebGL3DRenderTarget ? i.TEXTURE_3D : T.isWebGLArrayRenderTarget || T.isCompressedArrayTexture ? i.TEXTURE_2D_ARRAY : i.TEXTURE_2D;
  }
  function b(T, g, O, j, J = !1) {
    if (T !== null) {
      if (i[T] !== void 0) return i[T];
      console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '" + T + "'");
    }
    let Y = g;
    if (g === i.RED && (O === i.FLOAT && (Y = i.R32F), O === i.HALF_FLOAT && (Y = i.R16F), O === i.UNSIGNED_BYTE && (Y = i.R8)), g === i.RED_INTEGER && (O === i.UNSIGNED_BYTE && (Y = i.R8UI), O === i.UNSIGNED_SHORT && (Y = i.R16UI), O === i.UNSIGNED_INT && (Y = i.R32UI), O === i.BYTE && (Y = i.R8I), O === i.SHORT && (Y = i.R16I), O === i.INT && (Y = i.R32I)), g === i.RG && (O === i.FLOAT && (Y = i.RG32F), O === i.HALF_FLOAT && (Y = i.RG16F), O === i.UNSIGNED_BYTE && (Y = i.RG8)), g === i.RG_INTEGER && (O === i.UNSIGNED_BYTE && (Y = i.RG8UI), O === i.UNSIGNED_SHORT && (Y = i.RG16UI), O === i.UNSIGNED_INT && (Y = i.RG32UI), O === i.BYTE && (Y = i.RG8I), O === i.SHORT && (Y = i.RG16I), O === i.INT && (Y = i.RG32I)), g === i.RGB_INTEGER && (O === i.UNSIGNED_BYTE && (Y = i.RGB8UI), O === i.UNSIGNED_SHORT && (Y = i.RGB16UI), O === i.UNSIGNED_INT && (Y = i.RGB32UI), O === i.BYTE && (Y = i.RGB8I), O === i.SHORT && (Y = i.RGB16I), O === i.INT && (Y = i.RGB32I)), g === i.RGBA_INTEGER && (O === i.UNSIGNED_BYTE && (Y = i.RGBA8UI), O === i.UNSIGNED_SHORT && (Y = i.RGBA16UI), O === i.UNSIGNED_INT && (Y = i.RGBA32UI), O === i.BYTE && (Y = i.RGBA8I), O === i.SHORT && (Y = i.RGBA16I), O === i.INT && (Y = i.RGBA32I)), g === i.RGB && O === i.UNSIGNED_INT_5_9_9_9_REV && (Y = i.RGB9_E5), g === i.RGBA) {
      const Et = J ? Xr : Zt.getTransfer(j);
      O === i.FLOAT && (Y = i.RGBA32F), O === i.HALF_FLOAT && (Y = i.RGBA16F), O === i.UNSIGNED_BYTE && (Y = Et === ee ? i.SRGB8_ALPHA8 : i.RGBA8), O === i.UNSIGNED_SHORT_4_4_4_4 && (Y = i.RGBA4), O === i.UNSIGNED_SHORT_5_5_5_1 && (Y = i.RGB5_A1);
    }
    return (Y === i.R16F || Y === i.R32F || Y === i.RG16F || Y === i.RG32F || Y === i.RGBA16F || Y === i.RGBA32F) && t.get("EXT_color_buffer_float"), Y;
  }
  function E(T, g) {
    let O;
    return T ? g === null || g === qn || g === Pi ? O = i.DEPTH24_STENCIL8 : g === dn ? O = i.DEPTH32F_STENCIL8 : g === $i && (O = i.DEPTH24_STENCIL8, console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")) : g === null || g === qn || g === Pi ? O = i.DEPTH_COMPONENT24 : g === dn ? O = i.DEPTH_COMPONENT32F : g === $i && (O = i.DEPTH_COMPONENT16), O;
  }
  function B(T, g) {
    return p(T) === !0 || T.isFramebufferTexture && T.minFilter !== Qe && T.minFilter !== $e ? Math.log2(Math.max(g.width, g.height)) + 1 : T.mipmaps !== void 0 && T.mipmaps.length > 0 ? T.mipmaps.length : T.isCompressedTexture && Array.isArray(T.image) ? g.mipmaps.length : 1;
  }
  function L(T) {
    const g = T.target;
    g.removeEventListener("dispose", L), I(g), g.isVideoTexture && u.delete(g);
  }
  function w(T) {
    const g = T.target;
    g.removeEventListener("dispose", w), M(g);
  }
  function I(T) {
    const g = n.get(T);
    if (g.__webglInit === void 0) return;
    const O = T.source, j = d.get(O);
    if (j) {
      const J = j[g.__cacheKey];
      J.usedTimes--, J.usedTimes === 0 && S(T), Object.keys(j).length === 0 && d.delete(O);
    }
    n.remove(T);
  }
  function S(T) {
    const g = n.get(T);
    i.deleteTexture(g.__webglTexture);
    const O = T.source, j = d.get(O);
    delete j[g.__cacheKey], o.memory.textures--;
  }
  function M(T) {
    const g = n.get(T);
    if (T.depthTexture && (T.depthTexture.dispose(), n.remove(T.depthTexture)), T.isWebGLCubeRenderTarget)
      for (let j = 0; j < 6; j++) {
        if (Array.isArray(g.__webglFramebuffer[j]))
          for (let J = 0; J < g.__webglFramebuffer[j].length; J++) i.deleteFramebuffer(g.__webglFramebuffer[j][J]);
        else
          i.deleteFramebuffer(g.__webglFramebuffer[j]);
        g.__webglDepthbuffer && i.deleteRenderbuffer(g.__webglDepthbuffer[j]);
      }
    else {
      if (Array.isArray(g.__webglFramebuffer))
        for (let j = 0; j < g.__webglFramebuffer.length; j++) i.deleteFramebuffer(g.__webglFramebuffer[j]);
      else
        i.deleteFramebuffer(g.__webglFramebuffer);
      if (g.__webglDepthbuffer && i.deleteRenderbuffer(g.__webglDepthbuffer), g.__webglMultisampledFramebuffer && i.deleteFramebuffer(g.__webglMultisampledFramebuffer), g.__webglColorRenderbuffer)
        for (let j = 0; j < g.__webglColorRenderbuffer.length; j++)
          g.__webglColorRenderbuffer[j] && i.deleteRenderbuffer(g.__webglColorRenderbuffer[j]);
      g.__webglDepthRenderbuffer && i.deleteRenderbuffer(g.__webglDepthRenderbuffer);
    }
    const O = T.textures;
    for (let j = 0, J = O.length; j < J; j++) {
      const Y = n.get(O[j]);
      Y.__webglTexture && (i.deleteTexture(Y.__webglTexture), o.memory.textures--), n.remove(O[j]);
    }
    n.remove(T);
  }
  let C = 0;
  function X() {
    C = 0;
  }
  function z() {
    const T = C;
    return T >= r.maxTextures && console.warn("THREE.WebGLTextures: Trying to use " + T + " texture units while this GPU supports only " + r.maxTextures), C += 1, T;
  }
  function K(T) {
    const g = [];
    return g.push(T.wrapS), g.push(T.wrapT), g.push(T.wrapR || 0), g.push(T.magFilter), g.push(T.minFilter), g.push(T.anisotropy), g.push(T.internalFormat), g.push(T.format), g.push(T.type), g.push(T.generateMipmaps), g.push(T.premultiplyAlpha), g.push(T.flipY), g.push(T.unpackAlignment), g.push(T.colorSpace), g.join();
  }
  function Z(T, g) {
    const O = n.get(T);
    if (T.isVideoTexture && At(T), T.isRenderTargetTexture === !1 && T.version > 0 && O.__version !== T.version) {
      const j = T.image;
      if (j === null)
        console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");
      else if (j.complete === !1)
        console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");
      else {
        V(O, T, g);
        return;
      }
    }
    e.bindTexture(i.TEXTURE_2D, O.__webglTexture, i.TEXTURE0 + g);
  }
  function k(T, g) {
    const O = n.get(T);
    if (T.version > 0 && O.__version !== T.version) {
      V(O, T, g);
      return;
    }
    e.bindTexture(i.TEXTURE_2D_ARRAY, O.__webglTexture, i.TEXTURE0 + g);
  }
  function $(T, g) {
    const O = n.get(T);
    if (T.version > 0 && O.__version !== T.version) {
      V(O, T, g);
      return;
    }
    e.bindTexture(i.TEXTURE_3D, O.__webglTexture, i.TEXTURE0 + g);
  }
  function H(T, g) {
    const O = n.get(T);
    if (T.version > 0 && O.__version !== T.version) {
      et(O, T, g);
      return;
    }
    e.bindTexture(i.TEXTURE_CUBE_MAP, O.__webglTexture, i.TEXTURE0 + g);
  }
  const st = {
    [Ws]: i.REPEAT,
    [Xn]: i.CLAMP_TO_EDGE,
    [Xs]: i.MIRRORED_REPEAT
  }, ft = {
    [Qe]: i.NEAREST,
    [mc]: i.NEAREST_MIPMAP_NEAREST,
    [nr]: i.NEAREST_MIPMAP_LINEAR,
    [$e]: i.LINEAR,
    [Zr]: i.LINEAR_MIPMAP_NEAREST,
    [Yn]: i.LINEAR_MIPMAP_LINEAR
  }, St = {
    [xc]: i.NEVER,
    [bc]: i.ALWAYS,
    [Mc]: i.LESS,
    [pl]: i.LEQUAL,
    [Sc]: i.EQUAL,
    [Tc]: i.GEQUAL,
    [Ec]: i.GREATER,
    [yc]: i.NOTEQUAL
  };
  function Tt(T, g) {
    if (g.type === dn && t.has("OES_texture_float_linear") === !1 && (g.magFilter === $e || g.magFilter === Zr || g.magFilter === nr || g.magFilter === Yn || g.minFilter === $e || g.minFilter === Zr || g.minFilter === nr || g.minFilter === Yn) && console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."), i.texParameteri(T, i.TEXTURE_WRAP_S, st[g.wrapS]), i.texParameteri(T, i.TEXTURE_WRAP_T, st[g.wrapT]), (T === i.TEXTURE_3D || T === i.TEXTURE_2D_ARRAY) && i.texParameteri(T, i.TEXTURE_WRAP_R, st[g.wrapR]), i.texParameteri(T, i.TEXTURE_MAG_FILTER, ft[g.magFilter]), i.texParameteri(T, i.TEXTURE_MIN_FILTER, ft[g.minFilter]), g.compareFunction && (i.texParameteri(T, i.TEXTURE_COMPARE_MODE, i.COMPARE_REF_TO_TEXTURE), i.texParameteri(T, i.TEXTURE_COMPARE_FUNC, St[g.compareFunction])), t.has("EXT_texture_filter_anisotropic") === !0) {
      if (g.magFilter === Qe || g.minFilter !== nr && g.minFilter !== Yn || g.type === dn && t.has("OES_texture_float_linear") === !1) return;
      if (g.anisotropy > 1 || n.get(g).__currentAnisotropy) {
        const O = t.get("EXT_texture_filter_anisotropic");
        i.texParameterf(T, O.TEXTURE_MAX_ANISOTROPY_EXT, Math.min(g.anisotropy, r.getMaxAnisotropy())), n.get(g).__currentAnisotropy = g.anisotropy;
      }
    }
  }
  function Pt(T, g) {
    let O = !1;
    T.__webglInit === void 0 && (T.__webglInit = !0, g.addEventListener("dispose", L));
    const j = g.source;
    let J = d.get(j);
    J === void 0 && (J = {}, d.set(j, J));
    const Y = K(g);
    if (Y !== T.__cacheKey) {
      J[Y] === void 0 && (J[Y] = {
        texture: i.createTexture(),
        usedTimes: 0
      }, o.memory.textures++, O = !0), J[Y].usedTimes++;
      const Et = J[T.__cacheKey];
      Et !== void 0 && (J[T.__cacheKey].usedTimes--, Et.usedTimes === 0 && S(g)), T.__cacheKey = Y, T.__webglTexture = J[Y].texture;
    }
    return O;
  }
  function V(T, g, O) {
    let j = i.TEXTURE_2D;
    (g.isDataArrayTexture || g.isCompressedArrayTexture) && (j = i.TEXTURE_2D_ARRAY), g.isData3DTexture && (j = i.TEXTURE_3D);
    const J = Pt(T, g), Y = g.source;
    e.bindTexture(j, T.__webglTexture, i.TEXTURE0 + O);
    const Et = n.get(Y);
    if (Y.version !== Et.__version || J === !0) {
      e.activeTexture(i.TEXTURE0 + O);
      const ht = Zt.getPrimaries(Zt.workingColorSpace), dt = g.colorSpace === Rn ? null : Zt.getPrimaries(g.colorSpace), jt = g.colorSpace === Rn || ht === dt ? i.NONE : i.BROWSER_DEFAULT_WEBGL;
      i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL, g.flipY), i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL, g.premultiplyAlpha), i.pixelStorei(i.UNPACK_ALIGNMENT, g.unpackAlignment), i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL, jt);
      let tt = v(g.image, !1, r.maxTextureSize);
      tt = $t(g, tt);
      const pt = s.convert(g.format, g.colorSpace), wt = s.convert(g.type);
      let Lt = b(g.internalFormat, pt, wt, g.colorSpace, g.isVideoTexture);
      Tt(j, g);
      let _t;
      const Nt = g.mipmaps, It = g.isVideoTexture !== !0, te = Et.__version === void 0 || J === !0, D = Y.dataReady, it = B(g, tt);
      if (g.isDepthTexture)
        Lt = E(g.format === Li, g.type), te && (It ? e.texStorage2D(i.TEXTURE_2D, 1, Lt, tt.width, tt.height) : e.texImage2D(i.TEXTURE_2D, 0, Lt, tt.width, tt.height, 0, pt, wt, null));
      else if (g.isDataTexture)
        if (Nt.length > 0) {
          It && te && e.texStorage2D(i.TEXTURE_2D, it, Lt, Nt[0].width, Nt[0].height);
          for (let G = 0, q = Nt.length; G < q; G++)
            _t = Nt[G], It ? D && e.texSubImage2D(i.TEXTURE_2D, G, 0, 0, _t.width, _t.height, pt, wt, _t.data) : e.texImage2D(i.TEXTURE_2D, G, Lt, _t.width, _t.height, 0, pt, wt, _t.data);
          g.generateMipmaps = !1;
        } else
          It ? (te && e.texStorage2D(i.TEXTURE_2D, it, Lt, tt.width, tt.height), D && e.texSubImage2D(i.TEXTURE_2D, 0, 0, 0, tt.width, tt.height, pt, wt, tt.data)) : e.texImage2D(i.TEXTURE_2D, 0, Lt, tt.width, tt.height, 0, pt, wt, tt.data);
      else if (g.isCompressedTexture)
        if (g.isCompressedArrayTexture) {
          It && te && e.texStorage3D(i.TEXTURE_2D_ARRAY, it, Lt, Nt[0].width, Nt[0].height, tt.depth);
          for (let G = 0, q = Nt.length; G < q; G++)
            if (_t = Nt[G], g.format !== Je)
              if (pt !== null)
                if (It) {
                  if (D)
                    if (g.layerUpdates.size > 0) {
                      const ot = Uo(_t.width, _t.height, g.format, g.type);
                      for (const nt of g.layerUpdates) {
                        const Ut = _t.data.subarray(
                          nt * ot / _t.data.BYTES_PER_ELEMENT,
                          (nt + 1) * ot / _t.data.BYTES_PER_ELEMENT
                        );
                        e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY, G, 0, 0, nt, _t.width, _t.height, 1, pt, Ut);
                      }
                      g.clearLayerUpdates();
                    } else
                      e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY, G, 0, 0, 0, _t.width, _t.height, tt.depth, pt, _t.data);
                } else
                  e.compressedTexImage3D(i.TEXTURE_2D_ARRAY, G, Lt, _t.width, _t.height, tt.depth, 0, _t.data, 0, 0);
              else
                console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");
            else
              It ? D && e.texSubImage3D(i.TEXTURE_2D_ARRAY, G, 0, 0, 0, _t.width, _t.height, tt.depth, pt, wt, _t.data) : e.texImage3D(i.TEXTURE_2D_ARRAY, G, Lt, _t.width, _t.height, tt.depth, 0, pt, wt, _t.data);
        } else {
          It && te && e.texStorage2D(i.TEXTURE_2D, it, Lt, Nt[0].width, Nt[0].height);
          for (let G = 0, q = Nt.length; G < q; G++)
            _t = Nt[G], g.format !== Je ? pt !== null ? It ? D && e.compressedTexSubImage2D(i.TEXTURE_2D, G, 0, 0, _t.width, _t.height, pt, _t.data) : e.compressedTexImage2D(i.TEXTURE_2D, G, Lt, _t.width, _t.height, 0, _t.data) : console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()") : It ? D && e.texSubImage2D(i.TEXTURE_2D, G, 0, 0, _t.width, _t.height, pt, wt, _t.data) : e.texImage2D(i.TEXTURE_2D, G, Lt, _t.width, _t.height, 0, pt, wt, _t.data);
        }
      else if (g.isDataArrayTexture)
        if (It) {
          if (te && e.texStorage3D(i.TEXTURE_2D_ARRAY, it, Lt, tt.width, tt.height, tt.depth), D)
            if (g.layerUpdates.size > 0) {
              const G = Uo(tt.width, tt.height, g.format, g.type);
              for (const q of g.layerUpdates) {
                const ot = tt.data.subarray(
                  q * G / tt.data.BYTES_PER_ELEMENT,
                  (q + 1) * G / tt.data.BYTES_PER_ELEMENT
                );
                e.texSubImage3D(i.TEXTURE_2D_ARRAY, 0, 0, 0, q, tt.width, tt.height, 1, pt, wt, ot);
              }
              g.clearLayerUpdates();
            } else
              e.texSubImage3D(i.TEXTURE_2D_ARRAY, 0, 0, 0, 0, tt.width, tt.height, tt.depth, pt, wt, tt.data);
        } else
          e.texImage3D(i.TEXTURE_2D_ARRAY, 0, Lt, tt.width, tt.height, tt.depth, 0, pt, wt, tt.data);
      else if (g.isData3DTexture)
        It ? (te && e.texStorage3D(i.TEXTURE_3D, it, Lt, tt.width, tt.height, tt.depth), D && e.texSubImage3D(i.TEXTURE_3D, 0, 0, 0, 0, tt.width, tt.height, tt.depth, pt, wt, tt.data)) : e.texImage3D(i.TEXTURE_3D, 0, Lt, tt.width, tt.height, tt.depth, 0, pt, wt, tt.data);
      else if (g.isFramebufferTexture) {
        if (te)
          if (It)
            e.texStorage2D(i.TEXTURE_2D, it, Lt, tt.width, tt.height);
          else {
            let G = tt.width, q = tt.height;
            for (let ot = 0; ot < it; ot++)
              e.texImage2D(i.TEXTURE_2D, ot, Lt, G, q, 0, pt, wt, null), G >>= 1, q >>= 1;
          }
      } else if (Nt.length > 0) {
        if (It && te) {
          const G = yt(Nt[0]);
          e.texStorage2D(i.TEXTURE_2D, it, Lt, G.width, G.height);
        }
        for (let G = 0, q = Nt.length; G < q; G++)
          _t = Nt[G], It ? D && e.texSubImage2D(i.TEXTURE_2D, G, 0, 0, pt, wt, _t) : e.texImage2D(i.TEXTURE_2D, G, Lt, pt, wt, _t);
        g.generateMipmaps = !1;
      } else if (It) {
        if (te) {
          const G = yt(tt);
          e.texStorage2D(i.TEXTURE_2D, it, Lt, G.width, G.height);
        }
        D && e.texSubImage2D(i.TEXTURE_2D, 0, 0, 0, pt, wt, tt);
      } else
        e.texImage2D(i.TEXTURE_2D, 0, Lt, pt, wt, tt);
      p(g) && c(j), Et.__version = Y.version, g.onUpdate && g.onUpdate(g);
    }
    T.__version = g.version;
  }
  function et(T, g, O) {
    if (g.image.length !== 6) return;
    const j = Pt(T, g), J = g.source;
    e.bindTexture(i.TEXTURE_CUBE_MAP, T.__webglTexture, i.TEXTURE0 + O);
    const Y = n.get(J);
    if (J.version !== Y.__version || j === !0) {
      e.activeTexture(i.TEXTURE0 + O);
      const Et = Zt.getPrimaries(Zt.workingColorSpace), ht = g.colorSpace === Rn ? null : Zt.getPrimaries(g.colorSpace), dt = g.colorSpace === Rn || Et === ht ? i.NONE : i.BROWSER_DEFAULT_WEBGL;
      i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL, g.flipY), i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL, g.premultiplyAlpha), i.pixelStorei(i.UNPACK_ALIGNMENT, g.unpackAlignment), i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL, dt);
      const jt = g.isCompressedTexture || g.image[0].isCompressedTexture, tt = g.image[0] && g.image[0].isDataTexture, pt = [];
      for (let q = 0; q < 6; q++)
        !jt && !tt ? pt[q] = v(g.image[q], !0, r.maxCubemapSize) : pt[q] = tt ? g.image[q].image : g.image[q], pt[q] = $t(g, pt[q]);
      const wt = pt[0], Lt = s.convert(g.format, g.colorSpace), _t = s.convert(g.type), Nt = b(g.internalFormat, Lt, _t, g.colorSpace), It = g.isVideoTexture !== !0, te = Y.__version === void 0 || j === !0, D = J.dataReady;
      let it = B(g, wt);
      Tt(i.TEXTURE_CUBE_MAP, g);
      let G;
      if (jt) {
        It && te && e.texStorage2D(i.TEXTURE_CUBE_MAP, it, Nt, wt.width, wt.height);
        for (let q = 0; q < 6; q++) {
          G = pt[q].mipmaps;
          for (let ot = 0; ot < G.length; ot++) {
            const nt = G[ot];
            g.format !== Je ? Lt !== null ? It ? D && e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + q, ot, 0, 0, nt.width, nt.height, Lt, nt.data) : e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + q, ot, Nt, nt.width, nt.height, 0, nt.data) : console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()") : It ? D && e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + q, ot, 0, 0, nt.width, nt.height, Lt, _t, nt.data) : e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + q, ot, Nt, nt.width, nt.height, 0, Lt, _t, nt.data);
          }
        }
      } else {
        if (G = g.mipmaps, It && te) {
          G.length > 0 && it++;
          const q = yt(pt[0]);
          e.texStorage2D(i.TEXTURE_CUBE_MAP, it, Nt, q.width, q.height);
        }
        for (let q = 0; q < 6; q++)
          if (tt) {
            It ? D && e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + q, 0, 0, 0, pt[q].width, pt[q].height, Lt, _t, pt[q].data) : e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + q, 0, Nt, pt[q].width, pt[q].height, 0, Lt, _t, pt[q].data);
            for (let ot = 0; ot < G.length; ot++) {
              const Ut = G[ot].image[q].image;
              It ? D && e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + q, ot + 1, 0, 0, Ut.width, Ut.height, Lt, _t, Ut.data) : e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + q, ot + 1, Nt, Ut.width, Ut.height, 0, Lt, _t, Ut.data);
            }
          } else {
            It ? D && e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + q, 0, 0, 0, Lt, _t, pt[q]) : e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + q, 0, Nt, Lt, _t, pt[q]);
            for (let ot = 0; ot < G.length; ot++) {
              const nt = G[ot];
              It ? D && e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + q, ot + 1, 0, 0, Lt, _t, nt.image[q]) : e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + q, ot + 1, Nt, Lt, _t, nt.image[q]);
            }
          }
      }
      p(g) && c(i.TEXTURE_CUBE_MAP), Y.__version = J.version, g.onUpdate && g.onUpdate(g);
    }
    T.__version = g.version;
  }
  function Mt(T, g, O, j, J, Y) {
    const Et = s.convert(O.format, O.colorSpace), ht = s.convert(O.type), dt = b(O.internalFormat, Et, ht, O.colorSpace), jt = n.get(g), tt = n.get(O);
    if (tt.__renderTarget = g, !jt.__hasExternalTextures) {
      const pt = Math.max(1, g.width >> Y), wt = Math.max(1, g.height >> Y);
      J === i.TEXTURE_3D || J === i.TEXTURE_2D_ARRAY ? e.texImage3D(J, Y, dt, pt, wt, g.depth, 0, Et, ht, null) : e.texImage2D(J, Y, dt, pt, wt, 0, Et, ht, null);
    }
    e.bindFramebuffer(i.FRAMEBUFFER, T), kt(g) ? a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER, j, J, tt.__webglTexture, 0, Bt(g)) : (J === i.TEXTURE_2D || J >= i.TEXTURE_CUBE_MAP_POSITIVE_X && J <= i.TEXTURE_CUBE_MAP_NEGATIVE_Z) && i.framebufferTexture2D(i.FRAMEBUFFER, j, J, tt.__webglTexture, Y), e.bindFramebuffer(i.FRAMEBUFFER, null);
  }
  function ct(T, g, O) {
    if (i.bindRenderbuffer(i.RENDERBUFFER, T), g.depthBuffer) {
      const j = g.depthTexture, J = j && j.isDepthTexture ? j.type : null, Y = E(g.stencilBuffer, J), Et = g.stencilBuffer ? i.DEPTH_STENCIL_ATTACHMENT : i.DEPTH_ATTACHMENT, ht = Bt(g);
      kt(g) ? a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER, ht, Y, g.width, g.height) : O ? i.renderbufferStorageMultisample(i.RENDERBUFFER, ht, Y, g.width, g.height) : i.renderbufferStorage(i.RENDERBUFFER, Y, g.width, g.height), i.framebufferRenderbuffer(i.FRAMEBUFFER, Et, i.RENDERBUFFER, T);
    } else {
      const j = g.textures;
      for (let J = 0; J < j.length; J++) {
        const Y = j[J], Et = s.convert(Y.format, Y.colorSpace), ht = s.convert(Y.type), dt = b(Y.internalFormat, Et, ht, Y.colorSpace), jt = Bt(g);
        O && kt(g) === !1 ? i.renderbufferStorageMultisample(i.RENDERBUFFER, jt, dt, g.width, g.height) : kt(g) ? a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER, jt, dt, g.width, g.height) : i.renderbufferStorage(i.RENDERBUFFER, dt, g.width, g.height);
      }
    }
    i.bindRenderbuffer(i.RENDERBUFFER, null);
  }
  function vt(T, g) {
    if (g && g.isWebGLCubeRenderTarget) throw new Error("Depth Texture with cube render targets is not supported");
    if (e.bindFramebuffer(i.FRAMEBUFFER, T), !(g.depthTexture && g.depthTexture.isDepthTexture))
      throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");
    const j = n.get(g.depthTexture);
    j.__renderTarget = g, (!j.__webglTexture || g.depthTexture.image.width !== g.width || g.depthTexture.image.height !== g.height) && (g.depthTexture.image.width = g.width, g.depthTexture.image.height = g.height, g.depthTexture.needsUpdate = !0), Z(g.depthTexture, 0);
    const J = j.__webglTexture, Y = Bt(g);
    if (g.depthTexture.format === bi)
      kt(g) ? a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER, i.DEPTH_ATTACHMENT, i.TEXTURE_2D, J, 0, Y) : i.framebufferTexture2D(i.FRAMEBUFFER, i.DEPTH_ATTACHMENT, i.TEXTURE_2D, J, 0);
    else if (g.depthTexture.format === Li)
      kt(g) ? a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER, i.DEPTH_STENCIL_ATTACHMENT, i.TEXTURE_2D, J, 0, Y) : i.framebufferTexture2D(i.FRAMEBUFFER, i.DEPTH_STENCIL_ATTACHMENT, i.TEXTURE_2D, J, 0);
    else
      throw new Error("Unknown depthTexture format");
  }
  function Dt(T) {
    const g = n.get(T), O = T.isWebGLCubeRenderTarget === !0;
    if (g.__boundDepthTexture !== T.depthTexture) {
      const j = T.depthTexture;
      if (g.__depthDisposeCallback && g.__depthDisposeCallback(), j) {
        const J = () => {
          delete g.__boundDepthTexture, delete g.__depthDisposeCallback, j.removeEventListener("dispose", J);
        };
        j.addEventListener("dispose", J), g.__depthDisposeCallback = J;
      }
      g.__boundDepthTexture = j;
    }
    if (T.depthTexture && !g.__autoAllocateDepthBuffer) {
      if (O) throw new Error("target.depthTexture not supported in Cube render targets");
      vt(g.__webglFramebuffer, T);
    } else if (O) {
      g.__webglDepthbuffer = [];
      for (let j = 0; j < 6; j++)
        if (e.bindFramebuffer(i.FRAMEBUFFER, g.__webglFramebuffer[j]), g.__webglDepthbuffer[j] === void 0)
          g.__webglDepthbuffer[j] = i.createRenderbuffer(), ct(g.__webglDepthbuffer[j], T, !1);
        else {
          const J = T.stencilBuffer ? i.DEPTH_STENCIL_ATTACHMENT : i.DEPTH_ATTACHMENT, Y = g.__webglDepthbuffer[j];
          i.bindRenderbuffer(i.RENDERBUFFER, Y), i.framebufferRenderbuffer(i.FRAMEBUFFER, J, i.RENDERBUFFER, Y);
        }
    } else if (e.bindFramebuffer(i.FRAMEBUFFER, g.__webglFramebuffer), g.__webglDepthbuffer === void 0)
      g.__webglDepthbuffer = i.createRenderbuffer(), ct(g.__webglDepthbuffer, T, !1);
    else {
      const j = T.stencilBuffer ? i.DEPTH_STENCIL_ATTACHMENT : i.DEPTH_ATTACHMENT, J = g.__webglDepthbuffer;
      i.bindRenderbuffer(i.RENDERBUFFER, J), i.framebufferRenderbuffer(i.FRAMEBUFFER, j, i.RENDERBUFFER, J);
    }
    e.bindFramebuffer(i.FRAMEBUFFER, null);
  }
  function Ft(T, g, O) {
    const j = n.get(T);
    g !== void 0 && Mt(j.__webglFramebuffer, T, T.texture, i.COLOR_ATTACHMENT0, i.TEXTURE_2D, 0), O !== void 0 && Dt(T);
  }
  function re(T) {
    const g = T.texture, O = n.get(T), j = n.get(g);
    T.addEventListener("dispose", w);
    const J = T.textures, Y = T.isWebGLCubeRenderTarget === !0, Et = J.length > 1;
    if (Et || (j.__webglTexture === void 0 && (j.__webglTexture = i.createTexture()), j.__version = g.version, o.memory.textures++), Y) {
      O.__webglFramebuffer = [];
      for (let ht = 0; ht < 6; ht++)
        if (g.mipmaps && g.mipmaps.length > 0) {
          O.__webglFramebuffer[ht] = [];
          for (let dt = 0; dt < g.mipmaps.length; dt++)
            O.__webglFramebuffer[ht][dt] = i.createFramebuffer();
        } else
          O.__webglFramebuffer[ht] = i.createFramebuffer();
    } else {
      if (g.mipmaps && g.mipmaps.length > 0) {
        O.__webglFramebuffer = [];
        for (let ht = 0; ht < g.mipmaps.length; ht++)
          O.__webglFramebuffer[ht] = i.createFramebuffer();
      } else
        O.__webglFramebuffer = i.createFramebuffer();
      if (Et)
        for (let ht = 0, dt = J.length; ht < dt; ht++) {
          const jt = n.get(J[ht]);
          jt.__webglTexture === void 0 && (jt.__webglTexture = i.createTexture(), o.memory.textures++);
        }
      if (T.samples > 0 && kt(T) === !1) {
        O.__webglMultisampledFramebuffer = i.createFramebuffer(), O.__webglColorRenderbuffer = [], e.bindFramebuffer(i.FRAMEBUFFER, O.__webglMultisampledFramebuffer);
        for (let ht = 0; ht < J.length; ht++) {
          const dt = J[ht];
          O.__webglColorRenderbuffer[ht] = i.createRenderbuffer(), i.bindRenderbuffer(i.RENDERBUFFER, O.__webglColorRenderbuffer[ht]);
          const jt = s.convert(dt.format, dt.colorSpace), tt = s.convert(dt.type), pt = b(dt.internalFormat, jt, tt, dt.colorSpace, T.isXRRenderTarget === !0), wt = Bt(T);
          i.renderbufferStorageMultisample(i.RENDERBUFFER, wt, pt, T.width, T.height), i.framebufferRenderbuffer(i.FRAMEBUFFER, i.COLOR_ATTACHMENT0 + ht, i.RENDERBUFFER, O.__webglColorRenderbuffer[ht]);
        }
        i.bindRenderbuffer(i.RENDERBUFFER, null), T.depthBuffer && (O.__webglDepthRenderbuffer = i.createRenderbuffer(), ct(O.__webglDepthRenderbuffer, T, !0)), e.bindFramebuffer(i.FRAMEBUFFER, null);
      }
    }
    if (Y) {
      e.bindTexture(i.TEXTURE_CUBE_MAP, j.__webglTexture), Tt(i.TEXTURE_CUBE_MAP, g);
      for (let ht = 0; ht < 6; ht++)
        if (g.mipmaps && g.mipmaps.length > 0)
          for (let dt = 0; dt < g.mipmaps.length; dt++)
            Mt(O.__webglFramebuffer[ht][dt], T, g, i.COLOR_ATTACHMENT0, i.TEXTURE_CUBE_MAP_POSITIVE_X + ht, dt);
        else
          Mt(O.__webglFramebuffer[ht], T, g, i.COLOR_ATTACHMENT0, i.TEXTURE_CUBE_MAP_POSITIVE_X + ht, 0);
      p(g) && c(i.TEXTURE_CUBE_MAP), e.unbindTexture();
    } else if (Et) {
      for (let ht = 0, dt = J.length; ht < dt; ht++) {
        const jt = J[ht], tt = n.get(jt);
        e.bindTexture(i.TEXTURE_2D, tt.__webglTexture), Tt(i.TEXTURE_2D, jt), Mt(O.__webglFramebuffer, T, jt, i.COLOR_ATTACHMENT0 + ht, i.TEXTURE_2D, 0), p(jt) && c(i.TEXTURE_2D);
      }
      e.unbindTexture();
    } else {
      let ht = i.TEXTURE_2D;
      if ((T.isWebGL3DRenderTarget || T.isWebGLArrayRenderTarget) && (ht = T.isWebGL3DRenderTarget ? i.TEXTURE_3D : i.TEXTURE_2D_ARRAY), e.bindTexture(ht, j.__webglTexture), Tt(ht, g), g.mipmaps && g.mipmaps.length > 0)
        for (let dt = 0; dt < g.mipmaps.length; dt++)
          Mt(O.__webglFramebuffer[dt], T, g, i.COLOR_ATTACHMENT0, ht, dt);
      else
        Mt(O.__webglFramebuffer, T, g, i.COLOR_ATTACHMENT0, ht, 0);
      p(g) && c(ht), e.unbindTexture();
    }
    T.depthBuffer && Dt(T);
  }
  function qt(T) {
    const g = T.textures;
    for (let O = 0, j = g.length; O < j; O++) {
      const J = g[O];
      if (p(J)) {
        const Y = A(T), Et = n.get(J).__webglTexture;
        e.bindTexture(Y, Et), c(Y), e.unbindTexture();
      }
    }
  }
  const ae = [], N = [];
  function ue(T) {
    if (T.samples > 0) {
      if (kt(T) === !1) {
        const g = T.textures, O = T.width, j = T.height;
        let J = i.COLOR_BUFFER_BIT;
        const Y = T.stencilBuffer ? i.DEPTH_STENCIL_ATTACHMENT : i.DEPTH_ATTACHMENT, Et = n.get(T), ht = g.length > 1;
        if (ht)
          for (let dt = 0; dt < g.length; dt++)
            e.bindFramebuffer(i.FRAMEBUFFER, Et.__webglMultisampledFramebuffer), i.framebufferRenderbuffer(i.FRAMEBUFFER, i.COLOR_ATTACHMENT0 + dt, i.RENDERBUFFER, null), e.bindFramebuffer(i.FRAMEBUFFER, Et.__webglFramebuffer), i.framebufferTexture2D(i.DRAW_FRAMEBUFFER, i.COLOR_ATTACHMENT0 + dt, i.TEXTURE_2D, null, 0);
        e.bindFramebuffer(i.READ_FRAMEBUFFER, Et.__webglMultisampledFramebuffer), e.bindFramebuffer(i.DRAW_FRAMEBUFFER, Et.__webglFramebuffer);
        for (let dt = 0; dt < g.length; dt++) {
          if (T.resolveDepthBuffer && (T.depthBuffer && (J |= i.DEPTH_BUFFER_BIT), T.stencilBuffer && T.resolveStencilBuffer && (J |= i.STENCIL_BUFFER_BIT)), ht) {
            i.framebufferRenderbuffer(i.READ_FRAMEBUFFER, i.COLOR_ATTACHMENT0, i.RENDERBUFFER, Et.__webglColorRenderbuffer[dt]);
            const jt = n.get(g[dt]).__webglTexture;
            i.framebufferTexture2D(i.DRAW_FRAMEBUFFER, i.COLOR_ATTACHMENT0, i.TEXTURE_2D, jt, 0);
          }
          i.blitFramebuffer(0, 0, O, j, 0, 0, O, j, J, i.NEAREST), l === !0 && (ae.length = 0, N.length = 0, ae.push(i.COLOR_ATTACHMENT0 + dt), T.depthBuffer && T.resolveDepthBuffer === !1 && (ae.push(Y), N.push(Y), i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER, N)), i.invalidateFramebuffer(i.READ_FRAMEBUFFER, ae));
        }
        if (e.bindFramebuffer(i.READ_FRAMEBUFFER, null), e.bindFramebuffer(i.DRAW_FRAMEBUFFER, null), ht)
          for (let dt = 0; dt < g.length; dt++) {
            e.bindFramebuffer(i.FRAMEBUFFER, Et.__webglMultisampledFramebuffer), i.framebufferRenderbuffer(i.FRAMEBUFFER, i.COLOR_ATTACHMENT0 + dt, i.RENDERBUFFER, Et.__webglColorRenderbuffer[dt]);
            const jt = n.get(g[dt]).__webglTexture;
            e.bindFramebuffer(i.FRAMEBUFFER, Et.__webglFramebuffer), i.framebufferTexture2D(i.DRAW_FRAMEBUFFER, i.COLOR_ATTACHMENT0 + dt, i.TEXTURE_2D, jt, 0);
          }
        e.bindFramebuffer(i.DRAW_FRAMEBUFFER, Et.__webglMultisampledFramebuffer);
      } else if (T.depthBuffer && T.resolveDepthBuffer === !1 && l) {
        const g = T.stencilBuffer ? i.DEPTH_STENCIL_ATTACHMENT : i.DEPTH_ATTACHMENT;
        i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER, [g]);
      }
    }
  }
  function Bt(T) {
    return Math.min(r.maxSamples, T.samples);
  }
  function kt(T) {
    const g = n.get(T);
    return T.samples > 0 && t.has("WEBGL_multisampled_render_to_texture") === !0 && g.__useRenderToTexture !== !1;
  }
  function At(T) {
    const g = o.render.frame;
    u.get(T) !== g && (u.set(T, g), T.update());
  }
  function $t(T, g) {
    const O = T.colorSpace, j = T.format, J = T.type;
    return T.isCompressedTexture === !0 || T.isVideoTexture === !0 || O !== Ii && O !== Rn && (Zt.getTransfer(O) === ee ? (j !== Je || J !== mn) && console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.") : console.error("THREE.WebGLTextures: Unsupported texture color space:", O)), g;
  }
  function yt(T) {
    return typeof HTMLImageElement < "u" && T instanceof HTMLImageElement ? (h.width = T.naturalWidth || T.width, h.height = T.naturalHeight || T.height) : typeof VideoFrame < "u" && T instanceof VideoFrame ? (h.width = T.displayWidth, h.height = T.displayHeight) : (h.width = T.width, h.height = T.height), h;
  }
  this.allocateTextureUnit = z, this.resetTextureUnits = X, this.setTexture2D = Z, this.setTexture2DArray = k, this.setTexture3D = $, this.setTextureCube = H, this.rebindTextures = Ft, this.setupRenderTarget = re, this.updateRenderTargetMipmap = qt, this.updateMultisampleRenderTarget = ue, this.setupDepthRenderbuffer = Dt, this.setupFrameBufferTexture = Mt, this.useMultisampledRTT = kt;
}
function Lp(i, t) {
  function e(n, r = Rn) {
    let s;
    const o = Zt.getTransfer(r);
    if (n === mn) return i.UNSIGNED_BYTE;
    if (n === Ta) return i.UNSIGNED_SHORT_4_4_4_4;
    if (n === ba) return i.UNSIGNED_SHORT_5_5_5_1;
    if (n === sl) return i.UNSIGNED_INT_5_9_9_9_REV;
    if (n === il) return i.BYTE;
    if (n === rl) return i.SHORT;
    if (n === $i) return i.UNSIGNED_SHORT;
    if (n === ya) return i.INT;
    if (n === qn) return i.UNSIGNED_INT;
    if (n === dn) return i.FLOAT;
    if (n === Ji) return i.HALF_FLOAT;
    if (n === al) return i.ALPHA;
    if (n === ol) return i.RGB;
    if (n === Je) return i.RGBA;
    if (n === ll) return i.LUMINANCE;
    if (n === cl) return i.LUMINANCE_ALPHA;
    if (n === bi) return i.DEPTH_COMPONENT;
    if (n === Li) return i.DEPTH_STENCIL;
    if (n === hl) return i.RED;
    if (n === Aa) return i.RED_INTEGER;
    if (n === ul) return i.RG;
    if (n === wa) return i.RG_INTEGER;
    if (n === Ra) return i.RGBA_INTEGER;
    if (n === Ir || n === Ur || n === Nr || n === Fr)
      if (o === ee)
        if (s = t.get("WEBGL_compressed_texture_s3tc_srgb"), s !== null) {
          if (n === Ir) return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;
          if (n === Ur) return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;
          if (n === Nr) return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;
          if (n === Fr) return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT;
        } else
          return null;
      else if (s = t.get("WEBGL_compressed_texture_s3tc"), s !== null) {
        if (n === Ir) return s.COMPRESSED_RGB_S3TC_DXT1_EXT;
        if (n === Ur) return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;
        if (n === Nr) return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;
        if (n === Fr) return s.COMPRESSED_RGBA_S3TC_DXT5_EXT;
      } else
        return null;
    if (n === Ys || n === qs || n === js || n === Ks)
      if (s = t.get("WEBGL_compressed_texture_pvrtc"), s !== null) {
        if (n === Ys) return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;
        if (n === qs) return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;
        if (n === js) return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;
        if (n === Ks) return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG;
      } else
        return null;
    if (n === Zs || n === $s || n === Js)
      if (s = t.get("WEBGL_compressed_texture_etc"), s !== null) {
        if (n === Zs || n === $s) return o === ee ? s.COMPRESSED_SRGB8_ETC2 : s.COMPRESSED_RGB8_ETC2;
        if (n === Js) return o === ee ? s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC : s.COMPRESSED_RGBA8_ETC2_EAC;
      } else
        return null;
    if (n === Qs || n === ta || n === ea || n === na || n === ia || n === ra || n === sa || n === aa || n === oa || n === la || n === ca || n === ha || n === ua || n === da)
      if (s = t.get("WEBGL_compressed_texture_astc"), s !== null) {
        if (n === Qs) return o === ee ? s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR : s.COMPRESSED_RGBA_ASTC_4x4_KHR;
        if (n === ta) return o === ee ? s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR : s.COMPRESSED_RGBA_ASTC_5x4_KHR;
        if (n === ea) return o === ee ? s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR : s.COMPRESSED_RGBA_ASTC_5x5_KHR;
        if (n === na) return o === ee ? s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR : s.COMPRESSED_RGBA_ASTC_6x5_KHR;
        if (n === ia) return o === ee ? s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR : s.COMPRESSED_RGBA_ASTC_6x6_KHR;
        if (n === ra) return o === ee ? s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR : s.COMPRESSED_RGBA_ASTC_8x5_KHR;
        if (n === sa) return o === ee ? s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR : s.COMPRESSED_RGBA_ASTC_8x6_KHR;
        if (n === aa) return o === ee ? s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR : s.COMPRESSED_RGBA_ASTC_8x8_KHR;
        if (n === oa) return o === ee ? s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR : s.COMPRESSED_RGBA_ASTC_10x5_KHR;
        if (n === la) return o === ee ? s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR : s.COMPRESSED_RGBA_ASTC_10x6_KHR;
        if (n === ca) return o === ee ? s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR : s.COMPRESSED_RGBA_ASTC_10x8_KHR;
        if (n === ha) return o === ee ? s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR : s.COMPRESSED_RGBA_ASTC_10x10_KHR;
        if (n === ua) return o === ee ? s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR : s.COMPRESSED_RGBA_ASTC_12x10_KHR;
        if (n === da) return o === ee ? s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR : s.COMPRESSED_RGBA_ASTC_12x12_KHR;
      } else
        return null;
    if (n === Or || n === fa || n === pa)
      if (s = t.get("EXT_texture_compression_bptc"), s !== null) {
        if (n === Or) return o === ee ? s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT : s.COMPRESSED_RGBA_BPTC_UNORM_EXT;
        if (n === fa) return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;
        if (n === pa) return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT;
      } else
        return null;
    if (n === dl || n === ma || n === _a || n === ga)
      if (s = t.get("EXT_texture_compression_rgtc"), s !== null) {
        if (n === Or) return s.COMPRESSED_RED_RGTC1_EXT;
        if (n === ma) return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;
        if (n === _a) return s.COMPRESSED_RED_GREEN_RGTC2_EXT;
        if (n === ga) return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT;
      } else
        return null;
    return n === Pi ? i.UNSIGNED_INT_24_8 : i[n] !== void 0 ? i[n] : null;
  }
  return { convert: e };
}
class Dp extends Ve {
  constructor(t = []) {
    super(), this.isArrayCamera = !0, this.cameras = t;
  }
}
class Si extends pe {
  constructor() {
    super(), this.isGroup = !0, this.type = "Group";
  }
}
const Ip = { type: "move" };
class Ts {
  constructor() {
    this._targetRay = null, this._grip = null, this._hand = null;
  }
  getHandSpace() {
    return this._hand === null && (this._hand = new Si(), this._hand.matrixAutoUpdate = !1, this._hand.visible = !1, this._hand.joints = {}, this._hand.inputState = { pinching: !1 }), this._hand;
  }
  getTargetRaySpace() {
    return this._targetRay === null && (this._targetRay = new Si(), this._targetRay.matrixAutoUpdate = !1, this._targetRay.visible = !1, this._targetRay.hasLinearVelocity = !1, this._targetRay.linearVelocity = new U(), this._targetRay.hasAngularVelocity = !1, this._targetRay.angularVelocity = new U()), this._targetRay;
  }
  getGripSpace() {
    return this._grip === null && (this._grip = new Si(), this._grip.matrixAutoUpdate = !1, this._grip.visible = !1, this._grip.hasLinearVelocity = !1, this._grip.linearVelocity = new U(), this._grip.hasAngularVelocity = !1, this._grip.angularVelocity = new U()), this._grip;
  }
  dispatchEvent(t) {
    return this._targetRay !== null && this._targetRay.dispatchEvent(t), this._grip !== null && this._grip.dispatchEvent(t), this._hand !== null && this._hand.dispatchEvent(t), this;
  }
  connect(t) {
    if (t && t.hand) {
      const e = this._hand;
      if (e)
        for (const n of t.hand.values())
          this._getHandJoint(e, n);
    }
    return this.dispatchEvent({ type: "connected", data: t }), this;
  }
  disconnect(t) {
    return this.dispatchEvent({ type: "disconnected", data: t }), this._targetRay !== null && (this._targetRay.visible = !1), this._grip !== null && (this._grip.visible = !1), this._hand !== null && (this._hand.visible = !1), this;
  }
  update(t, e, n) {
    let r = null, s = null, o = null;
    const a = this._targetRay, l = this._grip, h = this._hand;
    if (t && e.session.visibilityState !== "visible-blurred") {
      if (h && t.hand) {
        o = !0;
        for (const v of t.hand.values()) {
          const p = e.getJointPose(v, n), c = this._getHandJoint(h, v);
          p !== null && (c.matrix.fromArray(p.transform.matrix), c.matrix.decompose(c.position, c.rotation, c.scale), c.matrixWorldNeedsUpdate = !0, c.jointRadius = p.radius), c.visible = p !== null;
        }
        const u = h.joints["index-finger-tip"], f = h.joints["thumb-tip"], d = u.position.distanceTo(f.position), m = 0.02, _ = 5e-3;
        h.inputState.pinching && d > m + _ ? (h.inputState.pinching = !1, this.dispatchEvent({
          type: "pinchend",
          handedness: t.handedness,
          target: this
        })) : !h.inputState.pinching && d <= m - _ && (h.inputState.pinching = !0, this.dispatchEvent({
          type: "pinchstart",
          handedness: t.handedness,
          target: this
        }));
      } else
        l !== null && t.gripSpace && (s = e.getPose(t.gripSpace, n), s !== null && (l.matrix.fromArray(s.transform.matrix), l.matrix.decompose(l.position, l.rotation, l.scale), l.matrixWorldNeedsUpdate = !0, s.linearVelocity ? (l.hasLinearVelocity = !0, l.linearVelocity.copy(s.linearVelocity)) : l.hasLinearVelocity = !1, s.angularVelocity ? (l.hasAngularVelocity = !0, l.angularVelocity.copy(s.angularVelocity)) : l.hasAngularVelocity = !1));
      a !== null && (r = e.getPose(t.targetRaySpace, n), r === null && s !== null && (r = s), r !== null && (a.matrix.fromArray(r.transform.matrix), a.matrix.decompose(a.position, a.rotation, a.scale), a.matrixWorldNeedsUpdate = !0, r.linearVelocity ? (a.hasLinearVelocity = !0, a.linearVelocity.copy(r.linearVelocity)) : a.hasLinearVelocity = !1, r.angularVelocity ? (a.hasAngularVelocity = !0, a.angularVelocity.copy(r.angularVelocity)) : a.hasAngularVelocity = !1, this.dispatchEvent(Ip)));
    }
    return a !== null && (a.visible = r !== null), l !== null && (l.visible = s !== null), h !== null && (h.visible = o !== null), this;
  }
  // private method
  _getHandJoint(t, e) {
    if (t.joints[e.jointName] === void 0) {
      const n = new Si();
      n.matrixAutoUpdate = !1, n.visible = !1, t.joints[e.jointName] = n, t.add(n);
    }
    return t.joints[e.jointName];
  }
}
const Up = `
void main() {

	gl_Position = vec4( position, 1.0 );

}`, Np = `
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;
class Fp {
  constructor() {
    this.texture = null, this.mesh = null, this.depthNear = 0, this.depthFar = 0;
  }
  init(t, e, n) {
    if (this.texture === null) {
      const r = new we(), s = t.properties.get(r);
      s.__webglTexture = e.texture, (e.depthNear != n.depthNear || e.depthFar != n.depthFar) && (this.depthNear = e.depthNear, this.depthFar = e.depthFar), this.texture = r;
    }
  }
  getMesh(t) {
    if (this.texture !== null && this.mesh === null) {
      const e = t.cameras[0].viewport, n = new _n({
        vertexShader: Up,
        fragmentShader: Np,
        uniforms: {
          depthColor: { value: this.texture },
          depthWidth: { value: e.z },
          depthHeight: { value: e.w }
        }
      });
      this.mesh = new De(new tr(20, 20), n);
    }
    return this.mesh;
  }
  reset() {
    this.texture = null, this.mesh = null;
  }
  getDepthTexture() {
    return this.texture;
  }
}
class Op extends Zn {
  constructor(t, e) {
    super();
    const n = this;
    let r = null, s = 1, o = null, a = "local-floor", l = 1, h = null, u = null, f = null, d = null, m = null, _ = null;
    const v = new Fp(), p = e.getContextAttributes();
    let c = null, A = null;
    const b = [], E = [], B = new Rt();
    let L = null;
    const w = new Ve();
    w.viewport = new ce();
    const I = new Ve();
    I.viewport = new ce();
    const S = [w, I], M = new Dp();
    let C = null, X = null;
    this.cameraAutoUpdate = !0, this.enabled = !1, this.isPresenting = !1, this.getController = function(V) {
      let et = b[V];
      return et === void 0 && (et = new Ts(), b[V] = et), et.getTargetRaySpace();
    }, this.getControllerGrip = function(V) {
      let et = b[V];
      return et === void 0 && (et = new Ts(), b[V] = et), et.getGripSpace();
    }, this.getHand = function(V) {
      let et = b[V];
      return et === void 0 && (et = new Ts(), b[V] = et), et.getHandSpace();
    };
    function z(V) {
      const et = E.indexOf(V.inputSource);
      if (et === -1)
        return;
      const Mt = b[et];
      Mt !== void 0 && (Mt.update(V.inputSource, V.frame, h || o), Mt.dispatchEvent({ type: V.type, data: V.inputSource }));
    }
    function K() {
      r.removeEventListener("select", z), r.removeEventListener("selectstart", z), r.removeEventListener("selectend", z), r.removeEventListener("squeeze", z), r.removeEventListener("squeezestart", z), r.removeEventListener("squeezeend", z), r.removeEventListener("end", K), r.removeEventListener("inputsourceschange", Z);
      for (let V = 0; V < b.length; V++) {
        const et = E[V];
        et !== null && (E[V] = null, b[V].disconnect(et));
      }
      C = null, X = null, v.reset(), t.setRenderTarget(c), m = null, d = null, f = null, r = null, A = null, Pt.stop(), n.isPresenting = !1, t.setPixelRatio(L), t.setSize(B.width, B.height, !1), n.dispatchEvent({ type: "sessionend" });
    }
    this.setFramebufferScaleFactor = function(V) {
      s = V, n.isPresenting === !0 && console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.");
    }, this.setReferenceSpaceType = function(V) {
      a = V, n.isPresenting === !0 && console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.");
    }, this.getReferenceSpace = function() {
      return h || o;
    }, this.setReferenceSpace = function(V) {
      h = V;
    }, this.getBaseLayer = function() {
      return d !== null ? d : m;
    }, this.getBinding = function() {
      return f;
    }, this.getFrame = function() {
      return _;
    }, this.getSession = function() {
      return r;
    }, this.setSession = async function(V) {
      if (r = V, r !== null) {
        if (c = t.getRenderTarget(), r.addEventListener("select", z), r.addEventListener("selectstart", z), r.addEventListener("selectend", z), r.addEventListener("squeeze", z), r.addEventListener("squeezestart", z), r.addEventListener("squeezeend", z), r.addEventListener("end", K), r.addEventListener("inputsourceschange", Z), p.xrCompatible !== !0 && await e.makeXRCompatible(), L = t.getPixelRatio(), t.getSize(B), r.renderState.layers === void 0) {
          const et = {
            antialias: p.antialias,
            alpha: !0,
            depth: p.depth,
            stencil: p.stencil,
            framebufferScaleFactor: s
          };
          m = new XRWebGLLayer(r, e, et), r.updateRenderState({ baseLayer: m }), t.setPixelRatio(1), t.setSize(m.framebufferWidth, m.framebufferHeight, !1), A = new jn(
            m.framebufferWidth,
            m.framebufferHeight,
            {
              format: Je,
              type: mn,
              colorSpace: t.outputColorSpace,
              stencilBuffer: p.stencil
            }
          );
        } else {
          let et = null, Mt = null, ct = null;
          p.depth && (ct = p.stencil ? e.DEPTH24_STENCIL8 : e.DEPTH_COMPONENT24, et = p.stencil ? Li : bi, Mt = p.stencil ? Pi : qn);
          const vt = {
            colorFormat: e.RGBA8,
            depthFormat: ct,
            scaleFactor: s
          };
          f = new XRWebGLBinding(r, e), d = f.createProjectionLayer(vt), r.updateRenderState({ layers: [d] }), t.setPixelRatio(1), t.setSize(d.textureWidth, d.textureHeight, !1), A = new jn(
            d.textureWidth,
            d.textureHeight,
            {
              format: Je,
              type: mn,
              depthTexture: new Al(d.textureWidth, d.textureHeight, Mt, void 0, void 0, void 0, void 0, void 0, void 0, et),
              stencilBuffer: p.stencil,
              colorSpace: t.outputColorSpace,
              samples: p.antialias ? 4 : 0,
              resolveDepthBuffer: d.ignoreDepthValues === !1
            }
          );
        }
        A.isXRRenderTarget = !0, this.setFoveation(l), h = null, o = await r.requestReferenceSpace(a), Pt.setContext(r), Pt.start(), n.isPresenting = !0, n.dispatchEvent({ type: "sessionstart" });
      }
    }, this.getEnvironmentBlendMode = function() {
      if (r !== null)
        return r.environmentBlendMode;
    }, this.getDepthTexture = function() {
      return v.getDepthTexture();
    };
    function Z(V) {
      for (let et = 0; et < V.removed.length; et++) {
        const Mt = V.removed[et], ct = E.indexOf(Mt);
        ct >= 0 && (E[ct] = null, b[ct].disconnect(Mt));
      }
      for (let et = 0; et < V.added.length; et++) {
        const Mt = V.added[et];
        let ct = E.indexOf(Mt);
        if (ct === -1) {
          for (let Dt = 0; Dt < b.length; Dt++)
            if (Dt >= E.length) {
              E.push(Mt), ct = Dt;
              break;
            } else if (E[Dt] === null) {
              E[Dt] = Mt, ct = Dt;
              break;
            }
          if (ct === -1) break;
        }
        const vt = b[ct];
        vt && vt.connect(Mt);
      }
    }
    const k = new U(), $ = new U();
    function H(V, et, Mt) {
      k.setFromMatrixPosition(et.matrixWorld), $.setFromMatrixPosition(Mt.matrixWorld);
      const ct = k.distanceTo($), vt = et.projectionMatrix.elements, Dt = Mt.projectionMatrix.elements, Ft = vt[14] / (vt[10] - 1), re = vt[14] / (vt[10] + 1), qt = (vt[9] + 1) / vt[5], ae = (vt[9] - 1) / vt[5], N = (vt[8] - 1) / vt[0], ue = (Dt[8] + 1) / Dt[0], Bt = Ft * N, kt = Ft * ue, At = ct / (-N + ue), $t = At * -N;
      if (et.matrixWorld.decompose(V.position, V.quaternion, V.scale), V.translateX($t), V.translateZ(At), V.matrixWorld.compose(V.position, V.quaternion, V.scale), V.matrixWorldInverse.copy(V.matrixWorld).invert(), vt[10] === -1)
        V.projectionMatrix.copy(et.projectionMatrix), V.projectionMatrixInverse.copy(et.projectionMatrixInverse);
      else {
        const yt = Ft + At, T = re + At, g = Bt - $t, O = kt + (ct - $t), j = qt * re / T * yt, J = ae * re / T * yt;
        V.projectionMatrix.makePerspective(g, O, j, J, yt, T), V.projectionMatrixInverse.copy(V.projectionMatrix).invert();
      }
    }
    function st(V, et) {
      et === null ? V.matrixWorld.copy(V.matrix) : V.matrixWorld.multiplyMatrices(et.matrixWorld, V.matrix), V.matrixWorldInverse.copy(V.matrixWorld).invert();
    }
    this.updateCamera = function(V) {
      if (r === null) return;
      let et = V.near, Mt = V.far;
      v.texture !== null && (v.depthNear > 0 && (et = v.depthNear), v.depthFar > 0 && (Mt = v.depthFar)), M.near = I.near = w.near = et, M.far = I.far = w.far = Mt, (C !== M.near || X !== M.far) && (r.updateRenderState({
        depthNear: M.near,
        depthFar: M.far
      }), C = M.near, X = M.far), w.layers.mask = V.layers.mask | 2, I.layers.mask = V.layers.mask | 4, M.layers.mask = w.layers.mask | I.layers.mask;
      const ct = V.parent, vt = M.cameras;
      st(M, ct);
      for (let Dt = 0; Dt < vt.length; Dt++)
        st(vt[Dt], ct);
      vt.length === 2 ? H(M, w, I) : M.projectionMatrix.copy(w.projectionMatrix), ft(V, M, ct);
    };
    function ft(V, et, Mt) {
      Mt === null ? V.matrix.copy(et.matrixWorld) : (V.matrix.copy(Mt.matrixWorld), V.matrix.invert(), V.matrix.multiply(et.matrixWorld)), V.matrix.decompose(V.position, V.quaternion, V.scale), V.updateMatrixWorld(!0), V.projectionMatrix.copy(et.projectionMatrix), V.projectionMatrixInverse.copy(et.projectionMatrixInverse), V.isPerspectiveCamera && (V.fov = xa * 2 * Math.atan(1 / V.projectionMatrix.elements[5]), V.zoom = 1);
    }
    this.getCamera = function() {
      return M;
    }, this.getFoveation = function() {
      if (!(d === null && m === null))
        return l;
    }, this.setFoveation = function(V) {
      l = V, d !== null && (d.fixedFoveation = V), m !== null && m.fixedFoveation !== void 0 && (m.fixedFoveation = V);
    }, this.hasDepthSensing = function() {
      return v.texture !== null;
    }, this.getDepthSensingMesh = function() {
      return v.getMesh(M);
    };
    let St = null;
    function Tt(V, et) {
      if (u = et.getViewerPose(h || o), _ = et, u !== null) {
        const Mt = u.views;
        m !== null && (t.setRenderTargetFramebuffer(A, m.framebuffer), t.setRenderTarget(A));
        let ct = !1;
        Mt.length !== M.cameras.length && (M.cameras.length = 0, ct = !0);
        for (let Dt = 0; Dt < Mt.length; Dt++) {
          const Ft = Mt[Dt];
          let re = null;
          if (m !== null)
            re = m.getViewport(Ft);
          else {
            const ae = f.getViewSubImage(d, Ft);
            re = ae.viewport, Dt === 0 && (t.setRenderTargetTextures(
              A,
              ae.colorTexture,
              d.ignoreDepthValues ? void 0 : ae.depthStencilTexture
            ), t.setRenderTarget(A));
          }
          let qt = S[Dt];
          qt === void 0 && (qt = new Ve(), qt.layers.enable(Dt), qt.viewport = new ce(), S[Dt] = qt), qt.matrix.fromArray(Ft.transform.matrix), qt.matrix.decompose(qt.position, qt.quaternion, qt.scale), qt.projectionMatrix.fromArray(Ft.projectionMatrix), qt.projectionMatrixInverse.copy(qt.projectionMatrix).invert(), qt.viewport.set(re.x, re.y, re.width, re.height), Dt === 0 && (M.matrix.copy(qt.matrix), M.matrix.decompose(M.position, M.quaternion, M.scale)), ct === !0 && M.cameras.push(qt);
        }
        const vt = r.enabledFeatures;
        if (vt && vt.includes("depth-sensing")) {
          const Dt = f.getDepthInformation(Mt[0]);
          Dt && Dt.isValid && Dt.texture && v.init(t, Dt, r.renderState);
        }
      }
      for (let Mt = 0; Mt < b.length; Mt++) {
        const ct = E[Mt], vt = b[Mt];
        ct !== null && vt !== void 0 && vt.update(ct, et, h || o);
      }
      St && St(V, et), et.detectedPlanes && n.dispatchEvent({ type: "planesdetected", data: et }), _ = null;
    }
    const Pt = new Tl();
    Pt.setAnimationLoop(Tt), this.setAnimationLoop = function(V) {
      St = V;
    }, this.dispose = function() {
    };
  }
}
const Vn = /* @__PURE__ */ new nn(), Bp = /* @__PURE__ */ new se();
function zp(i, t) {
  function e(p, c) {
    p.matrixAutoUpdate === !0 && p.updateMatrix(), c.value.copy(p.matrix);
  }
  function n(p, c) {
    c.color.getRGB(p.fogColor.value, Sl(i)), c.isFog ? (p.fogNear.value = c.near, p.fogFar.value = c.far) : c.isFogExp2 && (p.fogDensity.value = c.density);
  }
  function r(p, c, A, b, E) {
    c.isMeshBasicMaterial || c.isMeshLambertMaterial ? s(p, c) : c.isMeshToonMaterial ? (s(p, c), f(p, c)) : c.isMeshPhongMaterial ? (s(p, c), u(p, c)) : c.isMeshStandardMaterial ? (s(p, c), d(p, c), c.isMeshPhysicalMaterial && m(p, c, E)) : c.isMeshMatcapMaterial ? (s(p, c), _(p, c)) : c.isMeshDepthMaterial ? s(p, c) : c.isMeshDistanceMaterial ? (s(p, c), v(p, c)) : c.isMeshNormalMaterial ? s(p, c) : c.isLineBasicMaterial ? (o(p, c), c.isLineDashedMaterial && a(p, c)) : c.isPointsMaterial ? l(p, c, A, b) : c.isSpriteMaterial ? h(p, c) : c.isShadowMaterial ? (p.color.value.copy(c.color), p.opacity.value = c.opacity) : c.isShaderMaterial && (c.uniformsNeedUpdate = !1);
  }
  function s(p, c) {
    p.opacity.value = c.opacity, c.color && p.diffuse.value.copy(c.color), c.emissive && p.emissive.value.copy(c.emissive).multiplyScalar(c.emissiveIntensity), c.map && (p.map.value = c.map, e(c.map, p.mapTransform)), c.alphaMap && (p.alphaMap.value = c.alphaMap, e(c.alphaMap, p.alphaMapTransform)), c.bumpMap && (p.bumpMap.value = c.bumpMap, e(c.bumpMap, p.bumpMapTransform), p.bumpScale.value = c.bumpScale, c.side === Ie && (p.bumpScale.value *= -1)), c.normalMap && (p.normalMap.value = c.normalMap, e(c.normalMap, p.normalMapTransform), p.normalScale.value.copy(c.normalScale), c.side === Ie && p.normalScale.value.negate()), c.displacementMap && (p.displacementMap.value = c.displacementMap, e(c.displacementMap, p.displacementMapTransform), p.displacementScale.value = c.displacementScale, p.displacementBias.value = c.displacementBias), c.emissiveMap && (p.emissiveMap.value = c.emissiveMap, e(c.emissiveMap, p.emissiveMapTransform)), c.specularMap && (p.specularMap.value = c.specularMap, e(c.specularMap, p.specularMapTransform)), c.alphaTest > 0 && (p.alphaTest.value = c.alphaTest);
    const A = t.get(c), b = A.envMap, E = A.envMapRotation;
    b && (p.envMap.value = b, Vn.copy(E), Vn.x *= -1, Vn.y *= -1, Vn.z *= -1, b.isCubeTexture && b.isRenderTargetTexture === !1 && (Vn.y *= -1, Vn.z *= -1), p.envMapRotation.value.setFromMatrix4(Bp.makeRotationFromEuler(Vn)), p.flipEnvMap.value = b.isCubeTexture && b.isRenderTargetTexture === !1 ? -1 : 1, p.reflectivity.value = c.reflectivity, p.ior.value = c.ior, p.refractionRatio.value = c.refractionRatio), c.lightMap && (p.lightMap.value = c.lightMap, p.lightMapIntensity.value = c.lightMapIntensity, e(c.lightMap, p.lightMapTransform)), c.aoMap && (p.aoMap.value = c.aoMap, p.aoMapIntensity.value = c.aoMapIntensity, e(c.aoMap, p.aoMapTransform));
  }
  function o(p, c) {
    p.diffuse.value.copy(c.color), p.opacity.value = c.opacity, c.map && (p.map.value = c.map, e(c.map, p.mapTransform));
  }
  function a(p, c) {
    p.dashSize.value = c.dashSize, p.totalSize.value = c.dashSize + c.gapSize, p.scale.value = c.scale;
  }
  function l(p, c, A, b) {
    p.diffuse.value.copy(c.color), p.opacity.value = c.opacity, p.size.value = c.size * A, p.scale.value = b * 0.5, c.map && (p.map.value = c.map, e(c.map, p.uvTransform)), c.alphaMap && (p.alphaMap.value = c.alphaMap, e(c.alphaMap, p.alphaMapTransform)), c.alphaTest > 0 && (p.alphaTest.value = c.alphaTest);
  }
  function h(p, c) {
    p.diffuse.value.copy(c.color), p.opacity.value = c.opacity, p.rotation.value = c.rotation, c.map && (p.map.value = c.map, e(c.map, p.mapTransform)), c.alphaMap && (p.alphaMap.value = c.alphaMap, e(c.alphaMap, p.alphaMapTransform)), c.alphaTest > 0 && (p.alphaTest.value = c.alphaTest);
  }
  function u(p, c) {
    p.specular.value.copy(c.specular), p.shininess.value = Math.max(c.shininess, 1e-4);
  }
  function f(p, c) {
    c.gradientMap && (p.gradientMap.value = c.gradientMap);
  }
  function d(p, c) {
    p.metalness.value = c.metalness, c.metalnessMap && (p.metalnessMap.value = c.metalnessMap, e(c.metalnessMap, p.metalnessMapTransform)), p.roughness.value = c.roughness, c.roughnessMap && (p.roughnessMap.value = c.roughnessMap, e(c.roughnessMap, p.roughnessMapTransform)), c.envMap && (p.envMapIntensity.value = c.envMapIntensity);
  }
  function m(p, c, A) {
    p.ior.value = c.ior, c.sheen > 0 && (p.sheenColor.value.copy(c.sheenColor).multiplyScalar(c.sheen), p.sheenRoughness.value = c.sheenRoughness, c.sheenColorMap && (p.sheenColorMap.value = c.sheenColorMap, e(c.sheenColorMap, p.sheenColorMapTransform)), c.sheenRoughnessMap && (p.sheenRoughnessMap.value = c.sheenRoughnessMap, e(c.sheenRoughnessMap, p.sheenRoughnessMapTransform))), c.clearcoat > 0 && (p.clearcoat.value = c.clearcoat, p.clearcoatRoughness.value = c.clearcoatRoughness, c.clearcoatMap && (p.clearcoatMap.value = c.clearcoatMap, e(c.clearcoatMap, p.clearcoatMapTransform)), c.clearcoatRoughnessMap && (p.clearcoatRoughnessMap.value = c.clearcoatRoughnessMap, e(c.clearcoatRoughnessMap, p.clearcoatRoughnessMapTransform)), c.clearcoatNormalMap && (p.clearcoatNormalMap.value = c.clearcoatNormalMap, e(c.clearcoatNormalMap, p.clearcoatNormalMapTransform), p.clearcoatNormalScale.value.copy(c.clearcoatNormalScale), c.side === Ie && p.clearcoatNormalScale.value.negate())), c.dispersion > 0 && (p.dispersion.value = c.dispersion), c.iridescence > 0 && (p.iridescence.value = c.iridescence, p.iridescenceIOR.value = c.iridescenceIOR, p.iridescenceThicknessMinimum.value = c.iridescenceThicknessRange[0], p.iridescenceThicknessMaximum.value = c.iridescenceThicknessRange[1], c.iridescenceMap && (p.iridescenceMap.value = c.iridescenceMap, e(c.iridescenceMap, p.iridescenceMapTransform)), c.iridescenceThicknessMap && (p.iridescenceThicknessMap.value = c.iridescenceThicknessMap, e(c.iridescenceThicknessMap, p.iridescenceThicknessMapTransform))), c.transmission > 0 && (p.transmission.value = c.transmission, p.transmissionSamplerMap.value = A.texture, p.transmissionSamplerSize.value.set(A.width, A.height), c.transmissionMap && (p.transmissionMap.value = c.transmissionMap, e(c.transmissionMap, p.transmissionMapTransform)), p.thickness.value = c.thickness, c.thicknessMap && (p.thicknessMap.value = c.thicknessMap, e(c.thicknessMap, p.thicknessMapTransform)), p.attenuationDistance.value = c.attenuationDistance, p.attenuationColor.value.copy(c.attenuationColor)), c.anisotropy > 0 && (p.anisotropyVector.value.set(c.anisotropy * Math.cos(c.anisotropyRotation), c.anisotropy * Math.sin(c.anisotropyRotation)), c.anisotropyMap && (p.anisotropyMap.value = c.anisotropyMap, e(c.anisotropyMap, p.anisotropyMapTransform))), p.specularIntensity.value = c.specularIntensity, p.specularColor.value.copy(c.specularColor), c.specularColorMap && (p.specularColorMap.value = c.specularColorMap, e(c.specularColorMap, p.specularColorMapTransform)), c.specularIntensityMap && (p.specularIntensityMap.value = c.specularIntensityMap, e(c.specularIntensityMap, p.specularIntensityMapTransform));
  }
  function _(p, c) {
    c.matcap && (p.matcap.value = c.matcap);
  }
  function v(p, c) {
    const A = t.get(c).light;
    p.referencePosition.value.setFromMatrixPosition(A.matrixWorld), p.nearDistance.value = A.shadow.camera.near, p.farDistance.value = A.shadow.camera.far;
  }
  return {
    refreshFogUniforms: n,
    refreshMaterialUniforms: r
  };
}
function Hp(i, t, e, n) {
  let r = {}, s = {}, o = [];
  const a = i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);
  function l(A, b) {
    const E = b.program;
    n.uniformBlockBinding(A, E);
  }
  function h(A, b) {
    let E = r[A.id];
    E === void 0 && (_(A), E = u(A), r[A.id] = E, A.addEventListener("dispose", p));
    const B = b.program;
    n.updateUBOMapping(A, B);
    const L = t.render.frame;
    s[A.id] !== L && (d(A), s[A.id] = L);
  }
  function u(A) {
    const b = f();
    A.__bindingPointIndex = b;
    const E = i.createBuffer(), B = A.__size, L = A.usage;
    return i.bindBuffer(i.UNIFORM_BUFFER, E), i.bufferData(i.UNIFORM_BUFFER, B, L), i.bindBuffer(i.UNIFORM_BUFFER, null), i.bindBufferBase(i.UNIFORM_BUFFER, b, E), E;
  }
  function f() {
    for (let A = 0; A < a; A++)
      if (o.indexOf(A) === -1)
        return o.push(A), A;
    return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."), 0;
  }
  function d(A) {
    const b = r[A.id], E = A.uniforms, B = A.__cache;
    i.bindBuffer(i.UNIFORM_BUFFER, b);
    for (let L = 0, w = E.length; L < w; L++) {
      const I = Array.isArray(E[L]) ? E[L] : [E[L]];
      for (let S = 0, M = I.length; S < M; S++) {
        const C = I[S];
        if (m(C, L, S, B) === !0) {
          const X = C.__offset, z = Array.isArray(C.value) ? C.value : [C.value];
          let K = 0;
          for (let Z = 0; Z < z.length; Z++) {
            const k = z[Z], $ = v(k);
            typeof k == "number" || typeof k == "boolean" ? (C.__data[0] = k, i.bufferSubData(i.UNIFORM_BUFFER, X + K, C.__data)) : k.isMatrix3 ? (C.__data[0] = k.elements[0], C.__data[1] = k.elements[1], C.__data[2] = k.elements[2], C.__data[3] = 0, C.__data[4] = k.elements[3], C.__data[5] = k.elements[4], C.__data[6] = k.elements[5], C.__data[7] = 0, C.__data[8] = k.elements[6], C.__data[9] = k.elements[7], C.__data[10] = k.elements[8], C.__data[11] = 0) : (k.toArray(C.__data, K), K += $.storage / Float32Array.BYTES_PER_ELEMENT);
          }
          i.bufferSubData(i.UNIFORM_BUFFER, X, C.__data);
        }
      }
    }
    i.bindBuffer(i.UNIFORM_BUFFER, null);
  }
  function m(A, b, E, B) {
    const L = A.value, w = b + "_" + E;
    if (B[w] === void 0)
      return typeof L == "number" || typeof L == "boolean" ? B[w] = L : B[w] = L.clone(), !0;
    {
      const I = B[w];
      if (typeof L == "number" || typeof L == "boolean") {
        if (I !== L)
          return B[w] = L, !0;
      } else if (I.equals(L) === !1)
        return I.copy(L), !0;
    }
    return !1;
  }
  function _(A) {
    const b = A.uniforms;
    let E = 0;
    const B = 16;
    for (let w = 0, I = b.length; w < I; w++) {
      const S = Array.isArray(b[w]) ? b[w] : [b[w]];
      for (let M = 0, C = S.length; M < C; M++) {
        const X = S[M], z = Array.isArray(X.value) ? X.value : [X.value];
        for (let K = 0, Z = z.length; K < Z; K++) {
          const k = z[K], $ = v(k), H = E % B, st = H % $.boundary, ft = H + st;
          E += st, ft !== 0 && B - ft < $.storage && (E += B - ft), X.__data = new Float32Array($.storage / Float32Array.BYTES_PER_ELEMENT), X.__offset = E, E += $.storage;
        }
      }
    }
    const L = E % B;
    return L > 0 && (E += B - L), A.__size = E, A.__cache = {}, this;
  }
  function v(A) {
    const b = {
      boundary: 0,
      // bytes
      storage: 0
      // bytes
    };
    return typeof A == "number" || typeof A == "boolean" ? (b.boundary = 4, b.storage = 4) : A.isVector2 ? (b.boundary = 8, b.storage = 8) : A.isVector3 || A.isColor ? (b.boundary = 16, b.storage = 12) : A.isVector4 ? (b.boundary = 16, b.storage = 16) : A.isMatrix3 ? (b.boundary = 48, b.storage = 48) : A.isMatrix4 ? (b.boundary = 64, b.storage = 64) : A.isTexture ? console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group.") : console.warn("THREE.WebGLRenderer: Unsupported uniform value type.", A), b;
  }
  function p(A) {
    const b = A.target;
    b.removeEventListener("dispose", p);
    const E = o.indexOf(b.__bindingPointIndex);
    o.splice(E, 1), i.deleteBuffer(r[b.id]), delete r[b.id], delete s[b.id];
  }
  function c() {
    for (const A in r)
      i.deleteBuffer(r[A]);
    o = [], r = {}, s = {};
  }
  return {
    bind: l,
    update: h,
    dispose: c
  };
}
class Vp {
  constructor(t = {}) {
    const {
      canvas: e = Rc(),
      context: n = null,
      depth: r = !0,
      stencil: s = !1,
      alpha: o = !1,
      antialias: a = !1,
      premultipliedAlpha: l = !0,
      preserveDrawingBuffer: h = !1,
      powerPreference: u = "default",
      failIfMajorPerformanceCaveat: f = !1,
      reverseDepthBuffer: d = !1
    } = t;
    this.isWebGLRenderer = !0;
    let m;
    if (n !== null) {
      if (typeof WebGLRenderingContext < "u" && n instanceof WebGLRenderingContext)
        throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");
      m = n.getContextAttributes().alpha;
    } else
      m = o;
    const _ = new Uint32Array(4), v = new Int32Array(4);
    let p = null, c = null;
    const A = [], b = [];
    this.domElement = e, this.debug = {
      /**
       * Enables error checking and reporting when shader programs are being compiled
       * @type {boolean}
       */
      checkShaderErrors: !0,
      /**
       * Callback for custom error reporting.
       * @type {?Function}
       */
      onShaderError: null
    }, this.autoClear = !0, this.autoClearColor = !0, this.autoClearDepth = !0, this.autoClearStencil = !0, this.sortObjects = !0, this.clippingPlanes = [], this.localClippingEnabled = !1, this._outputColorSpace = Le, this.toneMapping = Pn, this.toneMappingExposure = 1;
    const E = this;
    let B = !1, L = 0, w = 0, I = null, S = -1, M = null;
    const C = new ce(), X = new ce();
    let z = null;
    const K = new Kt(0);
    let Z = 0, k = e.width, $ = e.height, H = 1, st = null, ft = null;
    const St = new ce(0, 0, k, $), Tt = new ce(0, 0, k, $);
    let Pt = !1;
    const V = new Pa();
    let et = !1, Mt = !1;
    const ct = new se(), vt = new se(), Dt = new U(), Ft = new ce(), re = { background: null, fog: null, environment: null, overrideMaterial: null, isScene: !0 };
    let qt = !1;
    function ae() {
      return I === null ? H : 1;
    }
    let N = n;
    function ue(x, F) {
      return e.getContext(x, F);
    }
    try {
      const x = {
        alpha: !0,
        depth: r,
        stencil: s,
        antialias: a,
        premultipliedAlpha: l,
        preserveDrawingBuffer: h,
        powerPreference: u,
        failIfMajorPerformanceCaveat: f
      };
      if ("setAttribute" in e && e.setAttribute("data-engine", "three.js r170"), e.addEventListener("webglcontextlost", q, !1), e.addEventListener("webglcontextrestored", ot, !1), e.addEventListener("webglcontextcreationerror", nt, !1), N === null) {
        const F = "webgl2";
        if (N = ue(F, x), N === null)
          throw ue(F) ? new Error("Error creating WebGL context with your selected attributes.") : new Error("Error creating WebGL context.");
      }
    } catch (x) {
      throw console.error("THREE.WebGLRenderer: " + x.message), x;
    }
    let Bt, kt, At, $t, yt, T, g, O, j, J, Y, Et, ht, dt, jt, tt, pt, wt, Lt, _t, Nt, It, te, D;
    function it() {
      Bt = new Xd(N), Bt.init(), It = new Lp(N, Bt), kt = new zd(N, Bt, t, It), At = new Rp(N, Bt), kt.reverseDepthBuffer && d && At.buffers.depth.setReversed(!0), $t = new jd(N), yt = new fp(), T = new Pp(N, Bt, At, yt, kt, It, $t), g = new Vd(E), O = new Wd(E), j = new eh(N), te = new Od(N, j), J = new Yd(N, j, $t, te), Y = new Zd(N, J, j, $t), Lt = new Kd(N, kt, T), tt = new Hd(yt), Et = new dp(E, g, O, Bt, kt, te, tt), ht = new zp(E, yt), dt = new mp(), jt = new Sp(Bt), wt = new Fd(E, g, O, At, Y, m, l), pt = new Ap(E, Y, kt), D = new Hp(N, $t, kt, At), _t = new Bd(N, Bt, $t), Nt = new qd(N, Bt, $t), $t.programs = Et.programs, E.capabilities = kt, E.extensions = Bt, E.properties = yt, E.renderLists = dt, E.shadowMap = pt, E.state = At, E.info = $t;
    }
    it();
    const G = new Op(E, N);
    this.xr = G, this.getContext = function() {
      return N;
    }, this.getContextAttributes = function() {
      return N.getContextAttributes();
    }, this.forceContextLoss = function() {
      const x = Bt.get("WEBGL_lose_context");
      x && x.loseContext();
    }, this.forceContextRestore = function() {
      const x = Bt.get("WEBGL_lose_context");
      x && x.restoreContext();
    }, this.getPixelRatio = function() {
      return H;
    }, this.setPixelRatio = function(x) {
      x !== void 0 && (H = x, this.setSize(k, $, !1));
    }, this.getSize = function(x) {
      return x.set(k, $);
    }, this.setSize = function(x, F, y = !0) {
      if (G.isPresenting) {
        console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");
        return;
      }
      k = x, $ = F, e.width = Math.floor(x * H), e.height = Math.floor(F * H), y === !0 && (e.style.width = x + "px", e.style.height = F + "px"), this.setViewport(0, 0, x, F);
    }, this.getDrawingBufferSize = function(x) {
      return x.set(k * H, $ * H).floor();
    }, this.setDrawingBufferSize = function(x, F, y) {
      k = x, $ = F, H = y, e.width = Math.floor(x * y), e.height = Math.floor(F * y), this.setViewport(0, 0, x, F);
    }, this.getCurrentViewport = function(x) {
      return x.copy(C);
    }, this.getViewport = function(x) {
      return x.copy(St);
    }, this.setViewport = function(x, F, y, P) {
      x.isVector4 ? St.set(x.x, x.y, x.z, x.w) : St.set(x, F, y, P), At.viewport(C.copy(St).multiplyScalar(H).round());
    }, this.getScissor = function(x) {
      return x.copy(Tt);
    }, this.setScissor = function(x, F, y, P) {
      x.isVector4 ? Tt.set(x.x, x.y, x.z, x.w) : Tt.set(x, F, y, P), At.scissor(X.copy(Tt).multiplyScalar(H).round());
    }, this.getScissorTest = function() {
      return Pt;
    }, this.setScissorTest = function(x) {
      At.setScissorTest(Pt = x);
    }, this.setOpaqueSort = function(x) {
      st = x;
    }, this.setTransparentSort = function(x) {
      ft = x;
    }, this.getClearColor = function(x) {
      return x.copy(wt.getClearColor());
    }, this.setClearColor = function() {
      wt.setClearColor.apply(wt, arguments);
    }, this.getClearAlpha = function() {
      return wt.getClearAlpha();
    }, this.setClearAlpha = function() {
      wt.setClearAlpha.apply(wt, arguments);
    }, this.clear = function(x = !0, F = !0, y = !0) {
      let P = 0;
      if (x) {
        let R = !1;
        if (I !== null) {
          const W = I.texture.format;
          R = W === Ra || W === wa || W === Aa;
        }
        if (R) {
          const W = I.texture.type, Q = W === mn || W === qn || W === $i || W === Pi || W === Ta || W === ba, rt = wt.getClearColor(), at = wt.getClearAlpha(), gt = rt.r, xt = rt.g, ut = rt.b;
          Q ? (_[0] = gt, _[1] = xt, _[2] = ut, _[3] = at, N.clearBufferuiv(N.COLOR, 0, _)) : (v[0] = gt, v[1] = xt, v[2] = ut, v[3] = at, N.clearBufferiv(N.COLOR, 0, v));
        } else
          P |= N.COLOR_BUFFER_BIT;
      }
      F && (P |= N.DEPTH_BUFFER_BIT), y && (P |= N.STENCIL_BUFFER_BIT, this.state.buffers.stencil.setMask(4294967295)), N.clear(P);
    }, this.clearColor = function() {
      this.clear(!0, !1, !1);
    }, this.clearDepth = function() {
      this.clear(!1, !0, !1);
    }, this.clearStencil = function() {
      this.clear(!1, !1, !0);
    }, this.dispose = function() {
      e.removeEventListener("webglcontextlost", q, !1), e.removeEventListener("webglcontextrestored", ot, !1), e.removeEventListener("webglcontextcreationerror", nt, !1), dt.dispose(), jt.dispose(), yt.dispose(), g.dispose(), O.dispose(), Y.dispose(), te.dispose(), D.dispose(), Et.dispose(), G.dispose(), G.removeEventListener("sessionstart", Jn), G.removeEventListener("sessionend", In), Ge.stop();
    };
    function q(x) {
      x.preventDefault(), console.log("THREE.WebGLRenderer: Context Lost."), B = !0;
    }
    function ot() {
      console.log("THREE.WebGLRenderer: Context Restored."), B = !1;
      const x = $t.autoReset, F = pt.enabled, y = pt.autoUpdate, P = pt.needsUpdate, R = pt.type;
      it(), $t.autoReset = x, pt.enabled = F, pt.autoUpdate = y, pt.needsUpdate = P, pt.type = R;
    }
    function nt(x) {
      console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ", x.statusMessage);
    }
    function Ut(x) {
      const F = x.target;
      F.removeEventListener("dispose", Ut), Wt(F);
    }
    function Wt(x) {
      Jt(x), yt.remove(x);
    }
    function Jt(x) {
      const F = yt.get(x).programs;
      F !== void 0 && (F.forEach(function(y) {
        Et.releaseProgram(y);
      }), x.isShaderMaterial && Et.releaseShaderCache(x));
    }
    this.renderBufferDirect = function(x, F, y, P, R, W) {
      F === null && (F = re);
      const Q = R.isMesh && R.matrixWorld.determinant() < 0, rt = Oi(x, F, y, P, R);
      At.setMaterial(P, Q);
      let at = y.index, gt = 1;
      if (P.wireframe === !0) {
        if (at = J.getWireframeAttribute(y), at === void 0) return;
        gt = 2;
      }
      const xt = y.drawRange, ut = y.attributes.position;
      let Ct = xt.start * gt, Xt = (xt.start + xt.count) * gt;
      W !== null && (Ct = Math.max(Ct, W.start * gt), Xt = Math.min(Xt, (W.start + W.count) * gt)), at !== null ? (Ct = Math.max(Ct, 0), Xt = Math.min(Xt, at.count)) : ut != null && (Ct = Math.max(Ct, 0), Xt = Math.min(Xt, ut.count));
      const Ht = Xt - Ct;
      if (Ht < 0 || Ht === 1 / 0) return;
      te.setup(R, P, rt, y, at);
      let Ot, bt = _t;
      if (at !== null && (Ot = j.get(at), bt = Nt, bt.setIndex(Ot)), R.isMesh)
        P.wireframe === !0 ? (At.setLineWidth(P.wireframeLinewidth * ae()), bt.setMode(N.LINES)) : bt.setMode(N.TRIANGLES);
      else if (R.isLine) {
        let mt = P.linewidth;
        mt === void 0 && (mt = 1), At.setLineWidth(mt * ae()), R.isLineSegments ? bt.setMode(N.LINES) : R.isLineLoop ? bt.setMode(N.LINE_LOOP) : bt.setMode(N.LINE_STRIP);
      } else R.isPoints ? bt.setMode(N.POINTS) : R.isSprite && bt.setMode(N.TRIANGLES);
      if (R.isBatchedMesh)
        if (R._multiDrawInstances !== null)
          bt.renderMultiDrawInstances(R._multiDrawStarts, R._multiDrawCounts, R._multiDrawCount, R._multiDrawInstances);
        else if (Bt.get("WEBGL_multi_draw"))
          bt.renderMultiDraw(R._multiDrawStarts, R._multiDrawCounts, R._multiDrawCount);
        else {
          const mt = R._multiDrawStarts, de = R._multiDrawCounts, Gt = R._multiDrawCount, le = at ? j.get(at).bytesPerElement : 1, Xe = yt.get(P).currentProgram.getUniforms();
          for (let ge = 0; ge < Gt; ge++)
            Xe.setValue(N, "_gl_DrawID", ge), bt.render(mt[ge] / le, de[ge]);
        }
      else if (R.isInstancedMesh)
        bt.renderInstances(Ct, Ht, R.count);
      else if (y.isInstancedBufferGeometry) {
        const mt = y._maxInstanceCount !== void 0 ? y._maxInstanceCount : 1 / 0, de = Math.min(y.instanceCount, mt);
        bt.renderInstances(Ct, Ht, de);
      } else
        bt.render(Ct, Ht);
    };
    function Yt(x, F, y) {
      x.transparent === !0 && x.side === Oe && x.forceSinglePass === !1 ? (x.side = Ie, x.needsUpdate = !0, Ue(x, F, y), x.side = Dn, x.needsUpdate = !0, Ue(x, F, y), x.side = Oe) : Ue(x, F, y);
    }
    this.compile = function(x, F, y = null) {
      y === null && (y = x), c = jt.get(y), c.init(F), b.push(c), y.traverseVisible(function(R) {
        R.isLight && R.layers.test(F.layers) && (c.pushLight(R), R.castShadow && c.pushShadow(R));
      }), x !== y && x.traverseVisible(function(R) {
        R.isLight && R.layers.test(F.layers) && (c.pushLight(R), R.castShadow && c.pushShadow(R));
      }), c.setupLights();
      const P = /* @__PURE__ */ new Set();
      return x.traverse(function(R) {
        if (!(R.isMesh || R.isPoints || R.isLine || R.isSprite))
          return;
        const W = R.material;
        if (W)
          if (Array.isArray(W))
            for (let Q = 0; Q < W.length; Q++) {
              const rt = W[Q];
              Yt(rt, y, R), P.add(rt);
            }
          else
            Yt(W, y, R), P.add(W);
      }), b.pop(), c = null, P;
    }, this.compileAsync = function(x, F, y = null) {
      const P = this.compile(x, F, y);
      return new Promise((R) => {
        function W() {
          if (P.forEach(function(Q) {
            yt.get(Q).currentProgram.isReady() && P.delete(Q);
          }), P.size === 0) {
            R(x);
            return;
          }
          setTimeout(W, 10);
        }
        Bt.get("KHR_parallel_shader_compile") !== null ? W() : setTimeout(W, 10);
      });
    };
    let oe = null;
    function ze(x) {
      oe && oe(x);
    }
    function Jn() {
      Ge.stop();
    }
    function In() {
      Ge.start();
    }
    const Ge = new Tl();
    Ge.setAnimationLoop(ze), typeof self < "u" && Ge.setContext(self), this.setAnimationLoop = function(x) {
      oe = x, G.setAnimationLoop(x), x === null ? Ge.stop() : Ge.start();
    }, G.addEventListener("sessionstart", Jn), G.addEventListener("sessionend", In), this.render = function(x, F) {
      if (F !== void 0 && F.isCamera !== !0) {
        console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");
        return;
      }
      if (B === !0) return;
      if (x.matrixWorldAutoUpdate === !0 && x.updateMatrixWorld(), F.parent === null && F.matrixWorldAutoUpdate === !0 && F.updateMatrixWorld(), G.enabled === !0 && G.isPresenting === !0 && (G.cameraAutoUpdate === !0 && G.updateCamera(F), F = G.getCamera()), x.isScene === !0 && x.onBeforeRender(E, x, F, I), c = jt.get(x, b.length), c.init(F), b.push(c), vt.multiplyMatrices(F.projectionMatrix, F.matrixWorldInverse), V.setFromProjectionMatrix(vt), Mt = this.localClippingEnabled, et = tt.init(this.clippingPlanes, Mt), p = dt.get(x, A.length), p.init(), A.push(p), G.enabled === !0 && G.isPresenting === !0) {
        const W = E.xr.getDepthSensingMesh();
        W !== null && ke(W, F, -1 / 0, E.sortObjects);
      }
      ke(x, F, 0, E.sortObjects), p.finish(), E.sortObjects === !0 && p.sort(st, ft), qt = G.enabled === !1 || G.isPresenting === !1 || G.hasDepthSensing() === !1, qt && wt.addToRenderList(p, x), this.info.render.frame++, et === !0 && tt.beginShadows();
      const y = c.state.shadowsArray;
      pt.render(y, x, F), et === !0 && tt.endShadows(), this.info.autoReset === !0 && this.info.reset();
      const P = p.opaque, R = p.transmissive;
      if (c.setupLights(), F.isArrayCamera) {
        const W = F.cameras;
        if (R.length > 0)
          for (let Q = 0, rt = W.length; Q < rt; Q++) {
            const at = W[Q];
            Qn(P, R, x, at);
          }
        qt && wt.render(x);
        for (let Q = 0, rt = W.length; Q < rt; Q++) {
          const at = W[Q];
          Fi(p, x, at, at.viewport);
        }
      } else
        R.length > 0 && Qn(P, R, x, F), qt && wt.render(x), Fi(p, x, F);
      I !== null && (T.updateMultisampleRenderTarget(I), T.updateRenderTargetMipmap(I)), x.isScene === !0 && x.onAfterRender(E, x, F), te.resetDefaultState(), S = -1, M = null, b.pop(), b.length > 0 ? (c = b[b.length - 1], et === !0 && tt.setGlobalState(E.clippingPlanes, c.state.camera)) : c = null, A.pop(), A.length > 0 ? p = A[A.length - 1] : p = null;
    };
    function ke(x, F, y, P) {
      if (x.visible === !1) return;
      if (x.layers.test(F.layers)) {
        if (x.isGroup)
          y = x.renderOrder;
        else if (x.isLOD)
          x.autoUpdate === !0 && x.update(F);
        else if (x.isLight)
          c.pushLight(x), x.castShadow && c.pushShadow(x);
        else if (x.isSprite) {
          if (!x.frustumCulled || V.intersectsSprite(x)) {
            P && Ft.setFromMatrixPosition(x.matrixWorld).applyMatrix4(vt);
            const Q = Y.update(x), rt = x.material;
            rt.visible && p.push(x, Q, rt, y, Ft.z, null);
          }
        } else if ((x.isMesh || x.isLine || x.isPoints) && (!x.frustumCulled || V.intersectsObject(x))) {
          const Q = Y.update(x), rt = x.material;
          if (P && (x.boundingSphere !== void 0 ? (x.boundingSphere === null && x.computeBoundingSphere(), Ft.copy(x.boundingSphere.center)) : (Q.boundingSphere === null && Q.computeBoundingSphere(), Ft.copy(Q.boundingSphere.center)), Ft.applyMatrix4(x.matrixWorld).applyMatrix4(vt)), Array.isArray(rt)) {
            const at = Q.groups;
            for (let gt = 0, xt = at.length; gt < xt; gt++) {
              const ut = at[gt], Ct = rt[ut.materialIndex];
              Ct && Ct.visible && p.push(x, Q, Ct, y, Ft.z, ut);
            }
          } else rt.visible && p.push(x, Q, rt, y, Ft.z, null);
        }
      }
      const W = x.children;
      for (let Q = 0, rt = W.length; Q < rt; Q++)
        ke(W[Q], F, y, P);
    }
    function Fi(x, F, y, P) {
      const R = x.opaque, W = x.transmissive, Q = x.transparent;
      c.setupLightsView(y), et === !0 && tt.setGlobalState(E.clippingPlanes, y), P && At.viewport(C.copy(P)), R.length > 0 && gn(R, F, y), W.length > 0 && gn(W, F, y), Q.length > 0 && gn(Q, F, y), At.buffers.depth.setTest(!0), At.buffers.depth.setMask(!0), At.buffers.color.setMask(!0), At.setPolygonOffset(!1);
    }
    function Qn(x, F, y, P) {
      if ((y.isScene === !0 ? y.overrideMaterial : null) !== null)
        return;
      c.state.transmissionRenderTarget[P.id] === void 0 && (c.state.transmissionRenderTarget[P.id] = new jn(1, 1, {
        generateMipmaps: !0,
        type: Bt.has("EXT_color_buffer_half_float") || Bt.has("EXT_color_buffer_float") ? Ji : mn,
        minFilter: Yn,
        samples: 4,
        stencilBuffer: s,
        resolveDepthBuffer: !1,
        resolveStencilBuffer: !1,
        colorSpace: Zt.workingColorSpace
      }));
      const W = c.state.transmissionRenderTarget[P.id], Q = P.viewport || C;
      W.setSize(Q.z, Q.w);
      const rt = E.getRenderTarget();
      E.setRenderTarget(W), E.getClearColor(K), Z = E.getClearAlpha(), Z < 1 && E.setClearColor(16777215, 0.5), E.clear(), qt && wt.render(y);
      const at = E.toneMapping;
      E.toneMapping = Pn;
      const gt = P.viewport;
      if (P.viewport !== void 0 && (P.viewport = void 0), c.setupLightsView(P), et === !0 && tt.setGlobalState(E.clippingPlanes, P), gn(x, y, P), T.updateMultisampleRenderTarget(W), T.updateRenderTargetMipmap(W), Bt.has("WEBGL_multisampled_render_to_texture") === !1) {
        let xt = !1;
        for (let ut = 0, Ct = F.length; ut < Ct; ut++) {
          const Xt = F[ut], Ht = Xt.object, Ot = Xt.geometry, bt = Xt.material, mt = Xt.group;
          if (bt.side === Oe && Ht.layers.test(P.layers)) {
            const de = bt.side;
            bt.side = Ie, bt.needsUpdate = !0, Un(Ht, y, P, Ot, bt, mt), bt.side = de, bt.needsUpdate = !0, xt = !0;
          }
        }
        xt === !0 && (T.updateMultisampleRenderTarget(W), T.updateRenderTargetMipmap(W));
      }
      E.setRenderTarget(rt), E.setClearColor(K, Z), gt !== void 0 && (P.viewport = gt), E.toneMapping = at;
    }
    function gn(x, F, y) {
      const P = F.isScene === !0 ? F.overrideMaterial : null;
      for (let R = 0, W = x.length; R < W; R++) {
        const Q = x[R], rt = Q.object, at = Q.geometry, gt = P === null ? Q.material : P, xt = Q.group;
        rt.layers.test(y.layers) && Un(rt, F, y, at, gt, xt);
      }
    }
    function Un(x, F, y, P, R, W) {
      x.onBeforeRender(E, F, y, P, R, W), x.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse, x.matrixWorld), x.normalMatrix.getNormalMatrix(x.modelViewMatrix), R.onBeforeRender(E, F, y, P, x, W), R.transparent === !0 && R.side === Oe && R.forceSinglePass === !1 ? (R.side = Ie, R.needsUpdate = !0, E.renderBufferDirect(y, F, P, R, x, W), R.side = Dn, R.needsUpdate = !0, E.renderBufferDirect(y, F, P, R, x, W), R.side = Oe) : E.renderBufferDirect(y, F, P, R, x, W), x.onAfterRender(E, F, y, P, R, W);
    }
    function Ue(x, F, y) {
      F.isScene !== !0 && (F = re);
      const P = yt.get(x), R = c.state.lights, W = c.state.shadowsArray, Q = R.state.version, rt = Et.getParameters(x, R.state, W, F, y), at = Et.getProgramCacheKey(rt);
      let gt = P.programs;
      P.environment = x.isMeshStandardMaterial ? F.environment : null, P.fog = F.fog, P.envMap = (x.isMeshStandardMaterial ? O : g).get(x.envMap || P.environment), P.envMapRotation = P.environment !== null && x.envMap === null ? F.environmentRotation : x.envMapRotation, gt === void 0 && (x.addEventListener("dispose", Ut), gt = /* @__PURE__ */ new Map(), P.programs = gt);
      let xt = gt.get(at);
      if (xt !== void 0) {
        if (P.currentProgram === xt && P.lightsStateVersion === Q)
          return ti(x, rt), xt;
      } else
        rt.uniforms = Et.getUniforms(x), x.onBeforeCompile(rt, E), xt = Et.acquireProgram(rt, at), gt.set(at, xt), P.uniforms = rt.uniforms;
      const ut = P.uniforms;
      return (!x.isShaderMaterial && !x.isRawShaderMaterial || x.clipping === !0) && (ut.clippingPlanes = tt.uniform), ti(x, rt), P.needsLights = er(x), P.lightsStateVersion = Q, P.needsLights && (ut.ambientLightColor.value = R.state.ambient, ut.lightProbe.value = R.state.probe, ut.directionalLights.value = R.state.directional, ut.directionalLightShadows.value = R.state.directionalShadow, ut.spotLights.value = R.state.spot, ut.spotLightShadows.value = R.state.spotShadow, ut.rectAreaLights.value = R.state.rectArea, ut.ltc_1.value = R.state.rectAreaLTC1, ut.ltc_2.value = R.state.rectAreaLTC2, ut.pointLights.value = R.state.point, ut.pointLightShadows.value = R.state.pointShadow, ut.hemisphereLights.value = R.state.hemi, ut.directionalShadowMap.value = R.state.directionalShadowMap, ut.directionalShadowMatrix.value = R.state.directionalShadowMatrix, ut.spotShadowMap.value = R.state.spotShadowMap, ut.spotLightMatrix.value = R.state.spotLightMatrix, ut.spotLightMap.value = R.state.spotLightMap, ut.pointShadowMap.value = R.state.pointShadowMap, ut.pointShadowMatrix.value = R.state.pointShadowMatrix), P.currentProgram = xt, P.uniformsList = null, xt;
    }
    function We(x) {
      if (x.uniformsList === null) {
        const F = x.currentProgram.getUniforms();
        x.uniformsList = Br.seqWithValue(F.seq, x.uniforms);
      }
      return x.uniformsList;
    }
    function ti(x, F) {
      const y = yt.get(x);
      y.outputColorSpace = F.outputColorSpace, y.batching = F.batching, y.batchingColor = F.batchingColor, y.instancing = F.instancing, y.instancingColor = F.instancingColor, y.instancingMorph = F.instancingMorph, y.skinning = F.skinning, y.morphTargets = F.morphTargets, y.morphNormals = F.morphNormals, y.morphColors = F.morphColors, y.morphTargetsCount = F.morphTargetsCount, y.numClippingPlanes = F.numClippingPlanes, y.numIntersection = F.numClipIntersection, y.vertexAlphas = F.vertexAlphas, y.vertexTangents = F.vertexTangents, y.toneMapping = F.toneMapping;
    }
    function Oi(x, F, y, P, R) {
      F.isScene !== !0 && (F = re), T.resetTextureUnits();
      const W = F.fog, Q = P.isMeshStandardMaterial ? F.environment : null, rt = I === null ? E.outputColorSpace : I.isXRRenderTarget === !0 ? I.texture.colorSpace : Ii, at = (P.isMeshStandardMaterial ? O : g).get(P.envMap || Q), gt = P.vertexColors === !0 && !!y.attributes.color && y.attributes.color.itemSize === 4, xt = !!y.attributes.tangent && (!!P.normalMap || P.anisotropy > 0), ut = !!y.morphAttributes.position, Ct = !!y.morphAttributes.normal, Xt = !!y.morphAttributes.color;
      let Ht = Pn;
      P.toneMapped && (I === null || I.isXRRenderTarget === !0) && (Ht = E.toneMapping);
      const Ot = y.morphAttributes.position || y.morphAttributes.normal || y.morphAttributes.color, bt = Ot !== void 0 ? Ot.length : 0, mt = yt.get(P), de = c.state.lights;
      if (et === !0 && (Mt === !0 || x !== M)) {
        const Me = x === M && P.id === S;
        tt.setState(P, x, Me);
      }
      let Gt = !1;
      P.version === mt.__version ? (mt.needsLights && mt.lightsStateVersion !== de.state.version || mt.outputColorSpace !== rt || R.isBatchedMesh && mt.batching === !1 || !R.isBatchedMesh && mt.batching === !0 || R.isBatchedMesh && mt.batchingColor === !0 && R.colorTexture === null || R.isBatchedMesh && mt.batchingColor === !1 && R.colorTexture !== null || R.isInstancedMesh && mt.instancing === !1 || !R.isInstancedMesh && mt.instancing === !0 || R.isSkinnedMesh && mt.skinning === !1 || !R.isSkinnedMesh && mt.skinning === !0 || R.isInstancedMesh && mt.instancingColor === !0 && R.instanceColor === null || R.isInstancedMesh && mt.instancingColor === !1 && R.instanceColor !== null || R.isInstancedMesh && mt.instancingMorph === !0 && R.morphTexture === null || R.isInstancedMesh && mt.instancingMorph === !1 && R.morphTexture !== null || mt.envMap !== at || P.fog === !0 && mt.fog !== W || mt.numClippingPlanes !== void 0 && (mt.numClippingPlanes !== tt.numPlanes || mt.numIntersection !== tt.numIntersection) || mt.vertexAlphas !== gt || mt.vertexTangents !== xt || mt.morphTargets !== ut || mt.morphNormals !== Ct || mt.morphColors !== Xt || mt.toneMapping !== Ht || mt.morphTargetsCount !== bt) && (Gt = !0) : (Gt = !0, mt.__version = P.version);
      let le = mt.currentProgram;
      Gt === !0 && (le = Ue(P, F, R));
      let Xe = !1, ge = !1, Nn = !1;
      const Qt = le.getUniforms(), Ce = mt.uniforms;
      if (At.useProgram(le.program) && (Xe = !0, ge = !0, Nn = !0), P.id !== S && (S = P.id, ge = !0), Xe || M !== x) {
        At.buffers.depth.getReversed() ? (ct.copy(x.projectionMatrix), Pc(ct), Lc(ct), Qt.setValue(N, "projectionMatrix", ct)) : Qt.setValue(N, "projectionMatrix", x.projectionMatrix), Qt.setValue(N, "viewMatrix", x.matrixWorldInverse);
        const vn = Qt.map.cameraPosition;
        vn !== void 0 && vn.setValue(N, Dt.setFromMatrixPosition(x.matrixWorld)), kt.logarithmicDepthBuffer && Qt.setValue(
          N,
          "logDepthBufFC",
          2 / (Math.log(x.far + 1) / Math.LN2)
        ), (P.isMeshPhongMaterial || P.isMeshToonMaterial || P.isMeshLambertMaterial || P.isMeshBasicMaterial || P.isMeshStandardMaterial || P.isShaderMaterial) && Qt.setValue(N, "isOrthographic", x.isOrthographicCamera === !0), M !== x && (M = x, ge = !0, Nn = !0);
      }
      if (R.isSkinnedMesh) {
        Qt.setOptional(N, R, "bindMatrix"), Qt.setOptional(N, R, "bindMatrixInverse");
        const Me = R.skeleton;
        Me && (Me.boneTexture === null && Me.computeBoneTexture(), Qt.setValue(N, "boneTexture", Me.boneTexture, T));
      }
      R.isBatchedMesh && (Qt.setOptional(N, R, "batchingTexture"), Qt.setValue(N, "batchingTexture", R._matricesTexture, T), Qt.setOptional(N, R, "batchingIdTexture"), Qt.setValue(N, "batchingIdTexture", R._indirectTexture, T), Qt.setOptional(N, R, "batchingColorTexture"), R._colorsTexture !== null && Qt.setValue(N, "batchingColorTexture", R._colorsTexture, T));
      const rn = y.morphAttributes;
      if ((rn.position !== void 0 || rn.normal !== void 0 || rn.color !== void 0) && Lt.update(R, y, le), (ge || mt.receiveShadow !== R.receiveShadow) && (mt.receiveShadow = R.receiveShadow, Qt.setValue(N, "receiveShadow", R.receiveShadow)), P.isMeshGouraudMaterial && P.envMap !== null && (Ce.envMap.value = at, Ce.flipEnvMap.value = at.isCubeTexture && at.isRenderTargetTexture === !1 ? -1 : 1), P.isMeshStandardMaterial && P.envMap === null && F.environment !== null && (Ce.envMapIntensity.value = F.environmentIntensity), ge && (Qt.setValue(N, "toneMappingExposure", E.toneMappingExposure), mt.needsLights && Kr(Ce, Nn), W && P.fog === !0 && ht.refreshFogUniforms(Ce, W), ht.refreshMaterialUniforms(Ce, P, H, $, c.state.transmissionRenderTarget[x.id]), Br.upload(N, We(mt), Ce, T)), P.isShaderMaterial && P.uniformsNeedUpdate === !0 && (Br.upload(N, We(mt), Ce, T), P.uniformsNeedUpdate = !1), P.isSpriteMaterial && Qt.setValue(N, "center", R.center), Qt.setValue(N, "modelViewMatrix", R.modelViewMatrix), Qt.setValue(N, "normalMatrix", R.normalMatrix), Qt.setValue(N, "modelMatrix", R.matrixWorld), P.isShaderMaterial || P.isRawShaderMaterial) {
        const Me = P.uniformsGroups;
        for (let vn = 0, xn = Me.length; vn < xn; vn++) {
          const Fa = Me[vn];
          D.update(Fa, le), D.bind(Fa, le);
        }
      }
      return le;
    }
    function Kr(x, F) {
      x.ambientLightColor.needsUpdate = F, x.lightProbe.needsUpdate = F, x.directionalLights.needsUpdate = F, x.directionalLightShadows.needsUpdate = F, x.pointLights.needsUpdate = F, x.pointLightShadows.needsUpdate = F, x.spotLights.needsUpdate = F, x.spotLightShadows.needsUpdate = F, x.rectAreaLights.needsUpdate = F, x.hemisphereLights.needsUpdate = F;
    }
    function er(x) {
      return x.isMeshLambertMaterial || x.isMeshToonMaterial || x.isMeshPhongMaterial || x.isMeshStandardMaterial || x.isShadowMaterial || x.isShaderMaterial && x.lights === !0;
    }
    this.getActiveCubeFace = function() {
      return L;
    }, this.getActiveMipmapLevel = function() {
      return w;
    }, this.getRenderTarget = function() {
      return I;
    }, this.setRenderTargetTextures = function(x, F, y) {
      yt.get(x.texture).__webglTexture = F, yt.get(x.depthTexture).__webglTexture = y;
      const P = yt.get(x);
      P.__hasExternalTextures = !0, P.__autoAllocateDepthBuffer = y === void 0, P.__autoAllocateDepthBuffer || Bt.has("WEBGL_multisampled_render_to_texture") === !0 && (console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"), P.__useRenderToTexture = !1);
    }, this.setRenderTargetFramebuffer = function(x, F) {
      const y = yt.get(x);
      y.__webglFramebuffer = F, y.__useDefaultFramebuffer = F === void 0;
    }, this.setRenderTarget = function(x, F = 0, y = 0) {
      I = x, L = F, w = y;
      let P = !0, R = null, W = !1, Q = !1;
      if (x) {
        const at = yt.get(x);
        if (at.__useDefaultFramebuffer !== void 0)
          At.bindFramebuffer(N.FRAMEBUFFER, null), P = !1;
        else if (at.__webglFramebuffer === void 0)
          T.setupRenderTarget(x);
        else if (at.__hasExternalTextures)
          T.rebindTextures(x, yt.get(x.texture).__webglTexture, yt.get(x.depthTexture).__webglTexture);
        else if (x.depthBuffer) {
          const ut = x.depthTexture;
          if (at.__boundDepthTexture !== ut) {
            if (ut !== null && yt.has(ut) && (x.width !== ut.image.width || x.height !== ut.image.height))
              throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");
            T.setupDepthRenderbuffer(x);
          }
        }
        const gt = x.texture;
        (gt.isData3DTexture || gt.isDataArrayTexture || gt.isCompressedArrayTexture) && (Q = !0);
        const xt = yt.get(x).__webglFramebuffer;
        x.isWebGLCubeRenderTarget ? (Array.isArray(xt[F]) ? R = xt[F][y] : R = xt[F], W = !0) : x.samples > 0 && T.useMultisampledRTT(x) === !1 ? R = yt.get(x).__webglMultisampledFramebuffer : Array.isArray(xt) ? R = xt[y] : R = xt, C.copy(x.viewport), X.copy(x.scissor), z = x.scissorTest;
      } else
        C.copy(St).multiplyScalar(H).floor(), X.copy(Tt).multiplyScalar(H).floor(), z = Pt;
      if (At.bindFramebuffer(N.FRAMEBUFFER, R) && P && At.drawBuffers(x, R), At.viewport(C), At.scissor(X), At.setScissorTest(z), W) {
        const at = yt.get(x.texture);
        N.framebufferTexture2D(N.FRAMEBUFFER, N.COLOR_ATTACHMENT0, N.TEXTURE_CUBE_MAP_POSITIVE_X + F, at.__webglTexture, y);
      } else if (Q) {
        const at = yt.get(x.texture), gt = F || 0;
        N.framebufferTextureLayer(N.FRAMEBUFFER, N.COLOR_ATTACHMENT0, at.__webglTexture, y || 0, gt);
      }
      S = -1;
    }, this.readRenderTargetPixels = function(x, F, y, P, R, W, Q) {
      if (!(x && x.isWebGLRenderTarget)) {
        console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");
        return;
      }
      let rt = yt.get(x).__webglFramebuffer;
      if (x.isWebGLCubeRenderTarget && Q !== void 0 && (rt = rt[Q]), rt) {
        At.bindFramebuffer(N.FRAMEBUFFER, rt);
        try {
          const at = x.texture, gt = at.format, xt = at.type;
          if (!kt.textureFormatReadable(gt)) {
            console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");
            return;
          }
          if (!kt.textureTypeReadable(xt)) {
            console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");
            return;
          }
          F >= 0 && F <= x.width - P && y >= 0 && y <= x.height - R && N.readPixels(F, y, P, R, It.convert(gt), It.convert(xt), W);
        } finally {
          const at = I !== null ? yt.get(I).__webglFramebuffer : null;
          At.bindFramebuffer(N.FRAMEBUFFER, at);
        }
      }
    }, this.readRenderTargetPixelsAsync = async function(x, F, y, P, R, W, Q) {
      if (!(x && x.isWebGLRenderTarget))
        throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");
      let rt = yt.get(x).__webglFramebuffer;
      if (x.isWebGLCubeRenderTarget && Q !== void 0 && (rt = rt[Q]), rt) {
        const at = x.texture, gt = at.format, xt = at.type;
        if (!kt.textureFormatReadable(gt))
          throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");
        if (!kt.textureTypeReadable(xt))
          throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");
        if (F >= 0 && F <= x.width - P && y >= 0 && y <= x.height - R) {
          At.bindFramebuffer(N.FRAMEBUFFER, rt);
          const ut = N.createBuffer();
          N.bindBuffer(N.PIXEL_PACK_BUFFER, ut), N.bufferData(N.PIXEL_PACK_BUFFER, W.byteLength, N.STREAM_READ), N.readPixels(F, y, P, R, It.convert(gt), It.convert(xt), 0);
          const Ct = I !== null ? yt.get(I).__webglFramebuffer : null;
          At.bindFramebuffer(N.FRAMEBUFFER, Ct);
          const Xt = N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE, 0);
          return N.flush(), await Cc(N, Xt, 4), N.bindBuffer(N.PIXEL_PACK_BUFFER, ut), N.getBufferSubData(N.PIXEL_PACK_BUFFER, 0, W), N.deleteBuffer(ut), N.deleteSync(Xt), W;
        } else
          throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.");
      }
    }, this.copyFramebufferToTexture = function(x, F = null, y = 0) {
      x.isTexture !== !0 && (Yi("WebGLRenderer: copyFramebufferToTexture function signature has changed."), F = arguments[0] || null, x = arguments[1]);
      const P = Math.pow(2, -y), R = Math.floor(x.image.width * P), W = Math.floor(x.image.height * P), Q = F !== null ? F.x : 0, rt = F !== null ? F.y : 0;
      T.setTexture2D(x, 0), N.copyTexSubImage2D(N.TEXTURE_2D, y, 0, 0, Q, rt, R, W), At.unbindTexture();
    }, this.copyTextureToTexture = function(x, F, y = null, P = null, R = 0) {
      x.isTexture !== !0 && (Yi("WebGLRenderer: copyTextureToTexture function signature has changed."), P = arguments[0] || null, x = arguments[1], F = arguments[2], R = arguments[3] || 0, y = null);
      let W, Q, rt, at, gt, xt, ut, Ct, Xt;
      const Ht = x.isCompressedTexture ? x.mipmaps[R] : x.image;
      y !== null ? (W = y.max.x - y.min.x, Q = y.max.y - y.min.y, rt = y.isBox3 ? y.max.z - y.min.z : 1, at = y.min.x, gt = y.min.y, xt = y.isBox3 ? y.min.z : 0) : (W = Ht.width, Q = Ht.height, rt = Ht.depth || 1, at = 0, gt = 0, xt = 0), P !== null ? (ut = P.x, Ct = P.y, Xt = P.z) : (ut = 0, Ct = 0, Xt = 0);
      const Ot = It.convert(F.format), bt = It.convert(F.type);
      let mt;
      F.isData3DTexture ? (T.setTexture3D(F, 0), mt = N.TEXTURE_3D) : F.isDataArrayTexture || F.isCompressedArrayTexture ? (T.setTexture2DArray(F, 0), mt = N.TEXTURE_2D_ARRAY) : (T.setTexture2D(F, 0), mt = N.TEXTURE_2D), N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL, F.flipY), N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL, F.premultiplyAlpha), N.pixelStorei(N.UNPACK_ALIGNMENT, F.unpackAlignment);
      const de = N.getParameter(N.UNPACK_ROW_LENGTH), Gt = N.getParameter(N.UNPACK_IMAGE_HEIGHT), le = N.getParameter(N.UNPACK_SKIP_PIXELS), Xe = N.getParameter(N.UNPACK_SKIP_ROWS), ge = N.getParameter(N.UNPACK_SKIP_IMAGES);
      N.pixelStorei(N.UNPACK_ROW_LENGTH, Ht.width), N.pixelStorei(N.UNPACK_IMAGE_HEIGHT, Ht.height), N.pixelStorei(N.UNPACK_SKIP_PIXELS, at), N.pixelStorei(N.UNPACK_SKIP_ROWS, gt), N.pixelStorei(N.UNPACK_SKIP_IMAGES, xt);
      const Nn = x.isDataArrayTexture || x.isData3DTexture, Qt = F.isDataArrayTexture || F.isData3DTexture;
      if (x.isRenderTargetTexture || x.isDepthTexture) {
        const Ce = yt.get(x), rn = yt.get(F), Me = yt.get(Ce.__renderTarget), vn = yt.get(rn.__renderTarget);
        At.bindFramebuffer(N.READ_FRAMEBUFFER, Me.__webglFramebuffer), At.bindFramebuffer(N.DRAW_FRAMEBUFFER, vn.__webglFramebuffer);
        for (let xn = 0; xn < rt; xn++)
          Nn && N.framebufferTextureLayer(N.READ_FRAMEBUFFER, N.COLOR_ATTACHMENT0, yt.get(x).__webglTexture, R, xt + xn), x.isDepthTexture ? (Qt && N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER, N.COLOR_ATTACHMENT0, yt.get(F).__webglTexture, R, Xt + xn), N.blitFramebuffer(at, gt, W, Q, ut, Ct, W, Q, N.DEPTH_BUFFER_BIT, N.NEAREST)) : Qt ? N.copyTexSubImage3D(mt, R, ut, Ct, Xt + xn, at, gt, W, Q) : N.copyTexSubImage2D(mt, R, ut, Ct, Xt + xn, at, gt, W, Q);
        At.bindFramebuffer(N.READ_FRAMEBUFFER, null), At.bindFramebuffer(N.DRAW_FRAMEBUFFER, null);
      } else
        Qt ? x.isDataTexture || x.isData3DTexture ? N.texSubImage3D(mt, R, ut, Ct, Xt, W, Q, rt, Ot, bt, Ht.data) : F.isCompressedArrayTexture ? N.compressedTexSubImage3D(mt, R, ut, Ct, Xt, W, Q, rt, Ot, Ht.data) : N.texSubImage3D(mt, R, ut, Ct, Xt, W, Q, rt, Ot, bt, Ht) : x.isDataTexture ? N.texSubImage2D(N.TEXTURE_2D, R, ut, Ct, W, Q, Ot, bt, Ht.data) : x.isCompressedTexture ? N.compressedTexSubImage2D(N.TEXTURE_2D, R, ut, Ct, Ht.width, Ht.height, Ot, Ht.data) : N.texSubImage2D(N.TEXTURE_2D, R, ut, Ct, W, Q, Ot, bt, Ht);
      N.pixelStorei(N.UNPACK_ROW_LENGTH, de), N.pixelStorei(N.UNPACK_IMAGE_HEIGHT, Gt), N.pixelStorei(N.UNPACK_SKIP_PIXELS, le), N.pixelStorei(N.UNPACK_SKIP_ROWS, Xe), N.pixelStorei(N.UNPACK_SKIP_IMAGES, ge), R === 0 && F.generateMipmaps && N.generateMipmap(mt), At.unbindTexture();
    }, this.copyTextureToTexture3D = function(x, F, y = null, P = null, R = 0) {
      return x.isTexture !== !0 && (Yi("WebGLRenderer: copyTextureToTexture3D function signature has changed."), y = arguments[0] || null, P = arguments[1] || null, x = arguments[2], F = arguments[3], R = arguments[4] || 0), Yi('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'), this.copyTextureToTexture(x, F, y, P, R);
    }, this.initRenderTarget = function(x) {
      yt.get(x).__webglFramebuffer === void 0 && T.setupRenderTarget(x);
    }, this.initTexture = function(x) {
      x.isCubeTexture ? T.setTextureCube(x, 0) : x.isData3DTexture ? T.setTexture3D(x, 0) : x.isDataArrayTexture || x.isCompressedArrayTexture ? T.setTexture2DArray(x, 0) : T.setTexture2D(x, 0), At.unbindTexture();
    }, this.resetState = function() {
      L = 0, w = 0, I = null, At.reset(), te.reset();
    }, typeof __THREE_DEVTOOLS__ < "u" && __THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe", { detail: this }));
  }
  get coordinateSystem() {
    return fn;
  }
  get outputColorSpace() {
    return this._outputColorSpace;
  }
  set outputColorSpace(t) {
    this._outputColorSpace = t;
    const e = this.getContext();
    e.drawingBufferColorspace = Zt._getDrawingBufferColorSpace(t), e.unpackColorSpace = Zt._getUnpackColorSpace();
  }
}
class Gp extends pe {
  constructor() {
    super(), this.isScene = !0, this.type = "Scene", this.background = null, this.environment = null, this.fog = null, this.backgroundBlurriness = 0, this.backgroundIntensity = 1, this.backgroundRotation = new nn(), this.environmentIntensity = 1, this.environmentRotation = new nn(), this.overrideMaterial = null, typeof __THREE_DEVTOOLS__ < "u" && __THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe", { detail: this }));
  }
  copy(t, e) {
    return super.copy(t, e), t.background !== null && (this.background = t.background.clone()), t.environment !== null && (this.environment = t.environment.clone()), t.fog !== null && (this.fog = t.fog.clone()), this.backgroundBlurriness = t.backgroundBlurriness, this.backgroundIntensity = t.backgroundIntensity, this.backgroundRotation.copy(t.backgroundRotation), this.environmentIntensity = t.environmentIntensity, this.environmentRotation.copy(t.environmentRotation), t.overrideMaterial !== null && (this.overrideMaterial = t.overrideMaterial.clone()), this.matrixAutoUpdate = t.matrixAutoUpdate, this;
  }
  toJSON(t) {
    const e = super.toJSON(t);
    return this.fog !== null && (e.object.fog = this.fog.toJSON()), this.backgroundBlurriness > 0 && (e.object.backgroundBlurriness = this.backgroundBlurriness), this.backgroundIntensity !== 1 && (e.object.backgroundIntensity = this.backgroundIntensity), e.object.backgroundRotation = this.backgroundRotation.toArray(), this.environmentIntensity !== 1 && (e.object.environmentIntensity = this.environmentIntensity), e.object.environmentRotation = this.environmentRotation.toArray(), e;
  }
}
class kp {
  constructor(t, e) {
    this.isInterleavedBuffer = !0, this.array = t, this.stride = e, this.count = t !== void 0 ? t.length / e : 0, this.usage = va, this.updateRanges = [], this.version = 0, this.uuid = Ln();
  }
  onUploadCallback() {
  }
  set needsUpdate(t) {
    t === !0 && this.version++;
  }
  setUsage(t) {
    return this.usage = t, this;
  }
  addUpdateRange(t, e) {
    this.updateRanges.push({ start: t, count: e });
  }
  clearUpdateRanges() {
    this.updateRanges.length = 0;
  }
  copy(t) {
    return this.array = new t.array.constructor(t.array), this.count = t.count, this.stride = t.stride, this.usage = t.usage, this;
  }
  copyAt(t, e, n) {
    t *= this.stride, n *= e.stride;
    for (let r = 0, s = this.stride; r < s; r++)
      this.array[t + r] = e.array[n + r];
    return this;
  }
  set(t, e = 0) {
    return this.array.set(t, e), this;
  }
  clone(t) {
    t.arrayBuffers === void 0 && (t.arrayBuffers = {}), this.array.buffer._uuid === void 0 && (this.array.buffer._uuid = Ln()), t.arrayBuffers[this.array.buffer._uuid] === void 0 && (t.arrayBuffers[this.array.buffer._uuid] = this.array.slice(0).buffer);
    const e = new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]), n = new this.constructor(e, this.stride);
    return n.setUsage(this.usage), n;
  }
  onUpload(t) {
    return this.onUploadCallback = t, this;
  }
  toJSON(t) {
    return t.arrayBuffers === void 0 && (t.arrayBuffers = {}), this.array.buffer._uuid === void 0 && (this.array.buffer._uuid = Ln()), t.arrayBuffers[this.array.buffer._uuid] === void 0 && (t.arrayBuffers[this.array.buffer._uuid] = Array.from(new Uint32Array(this.array.buffer))), {
      uuid: this.uuid,
      buffer: this.array.buffer._uuid,
      type: this.array.constructor.name,
      stride: this.stride
    };
  }
}
const ye = /* @__PURE__ */ new U();
class Vr {
  constructor(t, e, n, r = !1) {
    this.isInterleavedBufferAttribute = !0, this.name = "", this.data = t, this.itemSize = e, this.offset = n, this.normalized = r;
  }
  get count() {
    return this.data.count;
  }
  get array() {
    return this.data.array;
  }
  set needsUpdate(t) {
    this.data.needsUpdate = t;
  }
  applyMatrix4(t) {
    for (let e = 0, n = this.data.count; e < n; e++)
      ye.fromBufferAttribute(this, e), ye.applyMatrix4(t), this.setXYZ(e, ye.x, ye.y, ye.z);
    return this;
  }
  applyNormalMatrix(t) {
    for (let e = 0, n = this.count; e < n; e++)
      ye.fromBufferAttribute(this, e), ye.applyNormalMatrix(t), this.setXYZ(e, ye.x, ye.y, ye.z);
    return this;
  }
  transformDirection(t) {
    for (let e = 0, n = this.count; e < n; e++)
      ye.fromBufferAttribute(this, e), ye.transformDirection(t), this.setXYZ(e, ye.x, ye.y, ye.z);
    return this;
  }
  getComponent(t, e) {
    let n = this.array[t * this.data.stride + this.offset + e];
    return this.normalized && (n = en(n, this.array)), n;
  }
  setComponent(t, e, n) {
    return this.normalized && (n = ne(n, this.array)), this.data.array[t * this.data.stride + this.offset + e] = n, this;
  }
  setX(t, e) {
    return this.normalized && (e = ne(e, this.array)), this.data.array[t * this.data.stride + this.offset] = e, this;
  }
  setY(t, e) {
    return this.normalized && (e = ne(e, this.array)), this.data.array[t * this.data.stride + this.offset + 1] = e, this;
  }
  setZ(t, e) {
    return this.normalized && (e = ne(e, this.array)), this.data.array[t * this.data.stride + this.offset + 2] = e, this;
  }
  setW(t, e) {
    return this.normalized && (e = ne(e, this.array)), this.data.array[t * this.data.stride + this.offset + 3] = e, this;
  }
  getX(t) {
    let e = this.data.array[t * this.data.stride + this.offset];
    return this.normalized && (e = en(e, this.array)), e;
  }
  getY(t) {
    let e = this.data.array[t * this.data.stride + this.offset + 1];
    return this.normalized && (e = en(e, this.array)), e;
  }
  getZ(t) {
    let e = this.data.array[t * this.data.stride + this.offset + 2];
    return this.normalized && (e = en(e, this.array)), e;
  }
  getW(t) {
    let e = this.data.array[t * this.data.stride + this.offset + 3];
    return this.normalized && (e = en(e, this.array)), e;
  }
  setXY(t, e, n) {
    return t = t * this.data.stride + this.offset, this.normalized && (e = ne(e, this.array), n = ne(n, this.array)), this.data.array[t + 0] = e, this.data.array[t + 1] = n, this;
  }
  setXYZ(t, e, n, r) {
    return t = t * this.data.stride + this.offset, this.normalized && (e = ne(e, this.array), n = ne(n, this.array), r = ne(r, this.array)), this.data.array[t + 0] = e, this.data.array[t + 1] = n, this.data.array[t + 2] = r, this;
  }
  setXYZW(t, e, n, r, s) {
    return t = t * this.data.stride + this.offset, this.normalized && (e = ne(e, this.array), n = ne(n, this.array), r = ne(r, this.array), s = ne(s, this.array)), this.data.array[t + 0] = e, this.data.array[t + 1] = n, this.data.array[t + 2] = r, this.data.array[t + 3] = s, this;
  }
  clone(t) {
    if (t === void 0) {
      console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");
      const e = [];
      for (let n = 0; n < this.count; n++) {
        const r = n * this.data.stride + this.offset;
        for (let s = 0; s < this.itemSize; s++)
          e.push(this.data.array[r + s]);
      }
      return new Ae(new this.array.constructor(e), this.itemSize, this.normalized);
    } else
      return t.interleavedBuffers === void 0 && (t.interleavedBuffers = {}), t.interleavedBuffers[this.data.uuid] === void 0 && (t.interleavedBuffers[this.data.uuid] = this.data.clone(t)), new Vr(t.interleavedBuffers[this.data.uuid], this.itemSize, this.offset, this.normalized);
  }
  toJSON(t) {
    if (t === void 0) {
      console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");
      const e = [];
      for (let n = 0; n < this.count; n++) {
        const r = n * this.data.stride + this.offset;
        for (let s = 0; s < this.itemSize; s++)
          e.push(this.data.array[r + s]);
      }
      return {
        itemSize: this.itemSize,
        type: this.array.constructor.name,
        array: e,
        normalized: this.normalized
      };
    } else
      return t.interleavedBuffers === void 0 && (t.interleavedBuffers = {}), t.interleavedBuffers[this.data.uuid] === void 0 && (t.interleavedBuffers[this.data.uuid] = this.data.toJSON(t)), {
        isInterleavedBufferAttribute: !0,
        itemSize: this.itemSize,
        data: this.data.uuid,
        offset: this.offset,
        normalized: this.normalized
      };
  }
}
class Ll extends $n {
  static get type() {
    return "SpriteMaterial";
  }
  constructor(t) {
    super(), this.isSpriteMaterial = !0, this.color = new Kt(16777215), this.map = null, this.alphaMap = null, this.rotation = 0, this.sizeAttenuation = !0, this.transparent = !0, this.fog = !0, this.setValues(t);
  }
  copy(t) {
    return super.copy(t), this.color.copy(t.color), this.map = t.map, this.alphaMap = t.alphaMap, this.rotation = t.rotation, this.sizeAttenuation = t.sizeAttenuation, this.fog = t.fog, this;
  }
}
let mi;
const Gi = /* @__PURE__ */ new U(), _i = /* @__PURE__ */ new U(), gi = /* @__PURE__ */ new U(), vi = /* @__PURE__ */ new Rt(), ki = /* @__PURE__ */ new Rt(), Dl = /* @__PURE__ */ new se(), yr = /* @__PURE__ */ new U(), Wi = /* @__PURE__ */ new U(), Tr = /* @__PURE__ */ new U(), No = /* @__PURE__ */ new Rt(), bs = /* @__PURE__ */ new Rt(), Fo = /* @__PURE__ */ new Rt();
class Wp extends pe {
  constructor(t = new Ll()) {
    if (super(), this.isSprite = !0, this.type = "Sprite", mi === void 0) {
      mi = new xe();
      const e = new Float32Array([
        -0.5,
        -0.5,
        0,
        0,
        0,
        0.5,
        -0.5,
        0,
        1,
        0,
        0.5,
        0.5,
        0,
        1,
        1,
        -0.5,
        0.5,
        0,
        0,
        1
      ]), n = new kp(e, 5);
      mi.setIndex([0, 1, 2, 0, 2, 3]), mi.setAttribute("position", new Vr(n, 3, 0, !1)), mi.setAttribute("uv", new Vr(n, 2, 3, !1));
    }
    this.geometry = mi, this.material = t, this.center = new Rt(0.5, 0.5);
  }
  raycast(t, e) {
    t.camera === null && console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'), _i.setFromMatrixScale(this.matrixWorld), Dl.copy(t.camera.matrixWorld), this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse, this.matrixWorld), gi.setFromMatrixPosition(this.modelViewMatrix), t.camera.isPerspectiveCamera && this.material.sizeAttenuation === !1 && _i.multiplyScalar(-gi.z);
    const n = this.material.rotation;
    let r, s;
    n !== 0 && (s = Math.cos(n), r = Math.sin(n));
    const o = this.center;
    br(yr.set(-0.5, -0.5, 0), gi, o, _i, r, s), br(Wi.set(0.5, -0.5, 0), gi, o, _i, r, s), br(Tr.set(0.5, 0.5, 0), gi, o, _i, r, s), No.set(0, 0), bs.set(1, 0), Fo.set(1, 1);
    let a = t.ray.intersectTriangle(yr, Wi, Tr, !1, Gi);
    if (a === null && (br(Wi.set(-0.5, 0.5, 0), gi, o, _i, r, s), bs.set(0, 1), a = t.ray.intersectTriangle(yr, Tr, Wi, !1, Gi), a === null))
      return;
    const l = t.ray.origin.distanceTo(Gi);
    l < t.near || l > t.far || e.push({
      distance: l,
      point: Gi.clone(),
      uv: Be.getInterpolation(Gi, yr, Wi, Tr, No, bs, Fo, new Rt()),
      face: null,
      object: this
    });
  }
  copy(t, e) {
    return super.copy(t, e), t.center !== void 0 && this.center.copy(t.center), this.material = t.material, this;
  }
}
function br(i, t, e, n, r, s) {
  vi.subVectors(i, e).addScalar(0.5).multiply(n), r !== void 0 ? (ki.x = s * vi.x - r * vi.y, ki.y = r * vi.x + s * vi.y) : ki.copy(vi), i.copy(t), i.x += ki.x, i.y += ki.y, i.applyMatrix4(Dl);
}
class Ei extends $n {
  static get type() {
    return "LineBasicMaterial";
  }
  constructor(t) {
    super(), this.isLineBasicMaterial = !0, this.color = new Kt(16777215), this.map = null, this.linewidth = 1, this.linecap = "round", this.linejoin = "round", this.fog = !0, this.setValues(t);
  }
  copy(t) {
    return super.copy(t), this.color.copy(t.color), this.map = t.map, this.linewidth = t.linewidth, this.linecap = t.linecap, this.linejoin = t.linejoin, this.fog = t.fog, this;
  }
}
const Gr = /* @__PURE__ */ new U(), kr = /* @__PURE__ */ new U(), Oo = /* @__PURE__ */ new se(), Xi = /* @__PURE__ */ new qr(), Ar = /* @__PURE__ */ new Yr(), As = /* @__PURE__ */ new U(), Bo = /* @__PURE__ */ new U();
class ji extends pe {
  constructor(t = new xe(), e = new Ei()) {
    super(), this.isLine = !0, this.type = "Line", this.geometry = t, this.material = e, this.updateMorphTargets();
  }
  copy(t, e) {
    return super.copy(t, e), this.material = Array.isArray(t.material) ? t.material.slice() : t.material, this.geometry = t.geometry, this;
  }
  computeLineDistances() {
    const t = this.geometry;
    if (t.index === null) {
      const e = t.attributes.position, n = [0];
      for (let r = 1, s = e.count; r < s; r++)
        Gr.fromBufferAttribute(e, r - 1), kr.fromBufferAttribute(e, r), n[r] = n[r - 1], n[r] += Gr.distanceTo(kr);
      t.setAttribute("lineDistance", new Re(n, 1));
    } else
      console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");
    return this;
  }
  raycast(t, e) {
    const n = this.geometry, r = this.matrixWorld, s = t.params.Line.threshold, o = n.drawRange;
    if (n.boundingSphere === null && n.computeBoundingSphere(), Ar.copy(n.boundingSphere), Ar.applyMatrix4(r), Ar.radius += s, t.ray.intersectsSphere(Ar) === !1) return;
    Oo.copy(r).invert(), Xi.copy(t.ray).applyMatrix4(Oo);
    const a = s / ((this.scale.x + this.scale.y + this.scale.z) / 3), l = a * a, h = this.isLineSegments ? 2 : 1, u = n.index, d = n.attributes.position;
    if (u !== null) {
      const m = Math.max(0, o.start), _ = Math.min(u.count, o.start + o.count);
      for (let v = m, p = _ - 1; v < p; v += h) {
        const c = u.getX(v), A = u.getX(v + 1), b = wr(this, t, Xi, l, c, A);
        b && e.push(b);
      }
      if (this.isLineLoop) {
        const v = u.getX(_ - 1), p = u.getX(m), c = wr(this, t, Xi, l, v, p);
        c && e.push(c);
      }
    } else {
      const m = Math.max(0, o.start), _ = Math.min(d.count, o.start + o.count);
      for (let v = m, p = _ - 1; v < p; v += h) {
        const c = wr(this, t, Xi, l, v, v + 1);
        c && e.push(c);
      }
      if (this.isLineLoop) {
        const v = wr(this, t, Xi, l, _ - 1, m);
        v && e.push(v);
      }
    }
  }
  updateMorphTargets() {
    const e = this.geometry.morphAttributes, n = Object.keys(e);
    if (n.length > 0) {
      const r = e[n[0]];
      if (r !== void 0) {
        this.morphTargetInfluences = [], this.morphTargetDictionary = {};
        for (let s = 0, o = r.length; s < o; s++) {
          const a = r[s].name || String(s);
          this.morphTargetInfluences.push(0), this.morphTargetDictionary[a] = s;
        }
      }
    }
  }
}
function wr(i, t, e, n, r, s) {
  const o = i.geometry.attributes.position;
  if (Gr.fromBufferAttribute(o, r), kr.fromBufferAttribute(o, s), e.distanceSqToSegment(Gr, kr, As, Bo) > n) return;
  As.applyMatrix4(i.matrixWorld);
  const l = t.ray.origin.distanceTo(As);
  if (!(l < t.near || l > t.far))
    return {
      distance: l,
      // What do we want? intersection point on the ray or on the segment??
      // point: raycaster.ray.at( distance ),
      point: Bo.clone().applyMatrix4(i.matrixWorld),
      index: r,
      face: null,
      faceIndex: null,
      barycoord: null,
      object: i
    };
}
const zo = /* @__PURE__ */ new U(), Ho = /* @__PURE__ */ new U();
class Xp extends ji {
  constructor(t, e) {
    super(t, e), this.isLineSegments = !0, this.type = "LineSegments";
  }
  computeLineDistances() {
    const t = this.geometry;
    if (t.index === null) {
      const e = t.attributes.position, n = [];
      for (let r = 0, s = e.count; r < s; r += 2)
        zo.fromBufferAttribute(e, r), Ho.fromBufferAttribute(e, r + 1), n[r] = r === 0 ? 0 : n[r - 1], n[r + 1] = n[r] + zo.distanceTo(Ho);
      t.setAttribute("lineDistance", new Re(n, 1));
    } else
      console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");
    return this;
  }
}
class Yp extends we {
  constructor(t, e, n, r, s, o, a, l, h) {
    super(t, e, n, r, s, o, a, l, h), this.isCanvasTexture = !0, this.needsUpdate = !0;
  }
}
const Rr = /* @__PURE__ */ new U(), Cr = /* @__PURE__ */ new U(), ws = /* @__PURE__ */ new U(), Pr = /* @__PURE__ */ new Be();
class qp extends xe {
  constructor(t = null, e = 1) {
    if (super(), this.type = "EdgesGeometry", this.parameters = {
      geometry: t,
      thresholdAngle: e
    }, t !== null) {
      const r = Math.pow(10, 4), s = Math.cos(Ki * e), o = t.getIndex(), a = t.getAttribute("position"), l = o ? o.count : a.count, h = [0, 0, 0], u = ["a", "b", "c"], f = new Array(3), d = {}, m = [];
      for (let _ = 0; _ < l; _ += 3) {
        o ? (h[0] = o.getX(_), h[1] = o.getX(_ + 1), h[2] = o.getX(_ + 2)) : (h[0] = _, h[1] = _ + 1, h[2] = _ + 2);
        const { a: v, b: p, c } = Pr;
        if (v.fromBufferAttribute(a, h[0]), p.fromBufferAttribute(a, h[1]), c.fromBufferAttribute(a, h[2]), Pr.getNormal(ws), f[0] = `${Math.round(v.x * r)},${Math.round(v.y * r)},${Math.round(v.z * r)}`, f[1] = `${Math.round(p.x * r)},${Math.round(p.y * r)},${Math.round(p.z * r)}`, f[2] = `${Math.round(c.x * r)},${Math.round(c.y * r)},${Math.round(c.z * r)}`, !(f[0] === f[1] || f[1] === f[2] || f[2] === f[0]))
          for (let A = 0; A < 3; A++) {
            const b = (A + 1) % 3, E = f[A], B = f[b], L = Pr[u[A]], w = Pr[u[b]], I = `${E}_${B}`, S = `${B}_${E}`;
            S in d && d[S] ? (ws.dot(d[S].normal) <= s && (m.push(L.x, L.y, L.z), m.push(w.x, w.y, w.z)), d[S] = null) : I in d || (d[I] = {
              index0: h[A],
              index1: h[b],
              normal: ws.clone()
            });
          }
      }
      for (const _ in d)
        if (d[_]) {
          const { index0: v, index1: p } = d[_];
          Rr.fromBufferAttribute(a, v), Cr.fromBufferAttribute(a, p), m.push(Rr.x, Rr.y, Rr.z), m.push(Cr.x, Cr.y, Cr.z);
        }
      this.setAttribute("position", new Re(m, 3));
    }
  }
  copy(t) {
    return super.copy(t), this.parameters = Object.assign({}, t.parameters), this;
  }
}
class Da extends xe {
  constructor(t = 1, e = 32, n = 16, r = 0, s = Math.PI * 2, o = 0, a = Math.PI) {
    super(), this.type = "SphereGeometry", this.parameters = {
      radius: t,
      widthSegments: e,
      heightSegments: n,
      phiStart: r,
      phiLength: s,
      thetaStart: o,
      thetaLength: a
    }, e = Math.max(3, Math.floor(e)), n = Math.max(2, Math.floor(n));
    const l = Math.min(o + a, Math.PI);
    let h = 0;
    const u = [], f = new U(), d = new U(), m = [], _ = [], v = [], p = [];
    for (let c = 0; c <= n; c++) {
      const A = [], b = c / n;
      let E = 0;
      c === 0 && o === 0 ? E = 0.5 / e : c === n && l === Math.PI && (E = -0.5 / e);
      for (let B = 0; B <= e; B++) {
        const L = B / e;
        f.x = -t * Math.cos(r + L * s) * Math.sin(o + b * a), f.y = t * Math.cos(o + b * a), f.z = t * Math.sin(r + L * s) * Math.sin(o + b * a), _.push(f.x, f.y, f.z), d.copy(f).normalize(), v.push(d.x, d.y, d.z), p.push(L + E, 1 - b), A.push(h++);
      }
      u.push(A);
    }
    for (let c = 0; c < n; c++)
      for (let A = 0; A < e; A++) {
        const b = u[c][A + 1], E = u[c][A], B = u[c + 1][A], L = u[c + 1][A + 1];
        (c !== 0 || o > 0) && m.push(b, E, L), (c !== n - 1 || l < Math.PI) && m.push(E, B, L);
      }
    this.setIndex(m), this.setAttribute("position", new Re(_, 3)), this.setAttribute("normal", new Re(v, 3)), this.setAttribute("uv", new Re(p, 2));
  }
  copy(t) {
    return super.copy(t), this.parameters = Object.assign({}, t.parameters), this;
  }
  static fromJSON(t) {
    return new Da(t.radius, t.widthSegments, t.heightSegments, t.phiStart, t.phiLength, t.thetaStart, t.thetaLength);
  }
}
class jp extends $n {
  static get type() {
    return "MeshStandardMaterial";
  }
  constructor(t) {
    super(), this.isMeshStandardMaterial = !0, this.defines = { STANDARD: "" }, this.color = new Kt(16777215), this.roughness = 1, this.metalness = 0, this.map = null, this.lightMap = null, this.lightMapIntensity = 1, this.aoMap = null, this.aoMapIntensity = 1, this.emissive = new Kt(0), this.emissiveIntensity = 1, this.emissiveMap = null, this.bumpMap = null, this.bumpScale = 1, this.normalMap = null, this.normalMapType = fl, this.normalScale = new Rt(1, 1), this.displacementMap = null, this.displacementScale = 1, this.displacementBias = 0, this.roughnessMap = null, this.metalnessMap = null, this.alphaMap = null, this.envMap = null, this.envMapRotation = new nn(), this.envMapIntensity = 1, this.wireframe = !1, this.wireframeLinewidth = 1, this.wireframeLinecap = "round", this.wireframeLinejoin = "round", this.flatShading = !1, this.fog = !0, this.setValues(t);
  }
  copy(t) {
    return super.copy(t), this.defines = { STANDARD: "" }, this.color.copy(t.color), this.roughness = t.roughness, this.metalness = t.metalness, this.map = t.map, this.lightMap = t.lightMap, this.lightMapIntensity = t.lightMapIntensity, this.aoMap = t.aoMap, this.aoMapIntensity = t.aoMapIntensity, this.emissive.copy(t.emissive), this.emissiveMap = t.emissiveMap, this.emissiveIntensity = t.emissiveIntensity, this.bumpMap = t.bumpMap, this.bumpScale = t.bumpScale, this.normalMap = t.normalMap, this.normalMapType = t.normalMapType, this.normalScale.copy(t.normalScale), this.displacementMap = t.displacementMap, this.displacementScale = t.displacementScale, this.displacementBias = t.displacementBias, this.roughnessMap = t.roughnessMap, this.metalnessMap = t.metalnessMap, this.alphaMap = t.alphaMap, this.envMap = t.envMap, this.envMapRotation.copy(t.envMapRotation), this.envMapIntensity = t.envMapIntensity, this.wireframe = t.wireframe, this.wireframeLinewidth = t.wireframeLinewidth, this.wireframeLinecap = t.wireframeLinecap, this.wireframeLinejoin = t.wireframeLinejoin, this.flatShading = t.flatShading, this.fog = t.fog, this;
  }
}
class Vo extends Ei {
  static get type() {
    return "LineDashedMaterial";
  }
  constructor(t) {
    super(), this.isLineDashedMaterial = !0, this.scale = 1, this.dashSize = 3, this.gapSize = 1, this.setValues(t);
  }
  copy(t) {
    return super.copy(t), this.scale = t.scale, this.dashSize = t.dashSize, this.gapSize = t.gapSize, this;
  }
}
class Il extends pe {
  constructor(t, e = 1) {
    super(), this.isLight = !0, this.type = "Light", this.color = new Kt(t), this.intensity = e;
  }
  dispose() {
  }
  copy(t, e) {
    return super.copy(t, e), this.color.copy(t.color), this.intensity = t.intensity, this;
  }
  toJSON(t) {
    const e = super.toJSON(t);
    return e.object.color = this.color.getHex(), e.object.intensity = this.intensity, this.groundColor !== void 0 && (e.object.groundColor = this.groundColor.getHex()), this.distance !== void 0 && (e.object.distance = this.distance), this.angle !== void 0 && (e.object.angle = this.angle), this.decay !== void 0 && (e.object.decay = this.decay), this.penumbra !== void 0 && (e.object.penumbra = this.penumbra), this.shadow !== void 0 && (e.object.shadow = this.shadow.toJSON()), this.target !== void 0 && (e.object.target = this.target.uuid), e;
  }
}
class Kp extends Il {
  constructor(t, e, n) {
    super(t, n), this.isHemisphereLight = !0, this.type = "HemisphereLight", this.position.copy(pe.DEFAULT_UP), this.updateMatrix(), this.groundColor = new Kt(e);
  }
  copy(t, e) {
    return super.copy(t, e), this.groundColor.copy(t.groundColor), this;
  }
}
const Rs = /* @__PURE__ */ new se(), Go = /* @__PURE__ */ new U(), ko = /* @__PURE__ */ new U();
class Zp {
  constructor(t) {
    this.camera = t, this.intensity = 1, this.bias = 0, this.normalBias = 0, this.radius = 1, this.blurSamples = 8, this.mapSize = new Rt(512, 512), this.map = null, this.mapPass = null, this.matrix = new se(), this.autoUpdate = !0, this.needsUpdate = !1, this._frustum = new Pa(), this._frameExtents = new Rt(1, 1), this._viewportCount = 1, this._viewports = [
      new ce(0, 0, 1, 1)
    ];
  }
  getViewportCount() {
    return this._viewportCount;
  }
  getFrustum() {
    return this._frustum;
  }
  updateMatrices(t) {
    const e = this.camera, n = this.matrix;
    Go.setFromMatrixPosition(t.matrixWorld), e.position.copy(Go), ko.setFromMatrixPosition(t.target.matrixWorld), e.lookAt(ko), e.updateMatrixWorld(), Rs.multiplyMatrices(e.projectionMatrix, e.matrixWorldInverse), this._frustum.setFromProjectionMatrix(Rs), n.set(
      0.5,
      0,
      0,
      0.5,
      0,
      0.5,
      0,
      0.5,
      0,
      0,
      0.5,
      0.5,
      0,
      0,
      0,
      1
    ), n.multiply(Rs);
  }
  getViewport(t) {
    return this._viewports[t];
  }
  getFrameExtents() {
    return this._frameExtents;
  }
  dispose() {
    this.map && this.map.dispose(), this.mapPass && this.mapPass.dispose();
  }
  copy(t) {
    return this.camera = t.camera.clone(), this.intensity = t.intensity, this.bias = t.bias, this.radius = t.radius, this.mapSize.copy(t.mapSize), this;
  }
  clone() {
    return new this.constructor().copy(this);
  }
  toJSON() {
    const t = {};
    return this.intensity !== 1 && (t.intensity = this.intensity), this.bias !== 0 && (t.bias = this.bias), this.normalBias !== 0 && (t.normalBias = this.normalBias), this.radius !== 1 && (t.radius = this.radius), (this.mapSize.x !== 512 || this.mapSize.y !== 512) && (t.mapSize = this.mapSize.toArray()), t.camera = this.camera.toJSON(!1).object, delete t.camera.matrix, t;
  }
}
class $p extends Zp {
  constructor() {
    super(new bl(-5, 5, 5, -5, 0.5, 500)), this.isDirectionalLightShadow = !0;
  }
}
class Jp extends Il {
  constructor(t, e) {
    super(t, e), this.isDirectionalLight = !0, this.type = "DirectionalLight", this.position.copy(pe.DEFAULT_UP), this.updateMatrix(), this.target = new pe(), this.shadow = new $p();
  }
  dispose() {
    this.shadow.dispose();
  }
  copy(t) {
    return super.copy(t), this.target = t.target.clone(), this.shadow = t.shadow.clone(), this;
  }
}
const Wo = /* @__PURE__ */ new se();
class Qp {
  constructor(t, e, n = 0, r = 1 / 0) {
    this.ray = new qr(t, e), this.near = n, this.far = r, this.camera = null, this.layers = new Ca(), this.params = {
      Mesh: {},
      Line: { threshold: 1 },
      LOD: {},
      Points: { threshold: 1 },
      Sprite: {}
    };
  }
  set(t, e) {
    this.ray.set(t, e);
  }
  setFromCamera(t, e) {
    e.isPerspectiveCamera ? (this.ray.origin.setFromMatrixPosition(e.matrixWorld), this.ray.direction.set(t.x, t.y, 0.5).unproject(e).sub(this.ray.origin).normalize(), this.camera = e) : e.isOrthographicCamera ? (this.ray.origin.set(t.x, t.y, (e.near + e.far) / (e.near - e.far)).unproject(e), this.ray.direction.set(0, 0, -1).transformDirection(e.matrixWorld), this.camera = e) : console.error("THREE.Raycaster: Unsupported camera type: " + e.type);
  }
  setFromXRController(t) {
    return Wo.identity().extractRotation(t.matrixWorld), this.ray.origin.setFromMatrixPosition(t.matrixWorld), this.ray.direction.set(0, 0, -1).applyMatrix4(Wo), this;
  }
  intersectObject(t, e = !0, n = []) {
    return Sa(t, this, n, e), n.sort(Xo), n;
  }
  intersectObjects(t, e = !0, n = []) {
    for (let r = 0, s = t.length; r < s; r++)
      Sa(t[r], this, n, e);
    return n.sort(Xo), n;
  }
}
function Xo(i, t) {
  return i.distance - t.distance;
}
function Sa(i, t, e, n) {
  let r = !0;
  if (i.layers.test(t.layers) && i.raycast(t, e) === !1 && (r = !1), r === !0 && n === !0) {
    const s = i.children;
    for (let o = 0, a = s.length; o < a; o++)
      Sa(s[o], t, e, !0);
  }
}
class Yo {
  constructor(t = 1, e = 0, n = 0) {
    return this.radius = t, this.phi = e, this.theta = n, this;
  }
  set(t, e, n) {
    return this.radius = t, this.phi = e, this.theta = n, this;
  }
  copy(t) {
    return this.radius = t.radius, this.phi = t.phi, this.theta = t.theta, this;
  }
  // restrict phi to be between EPS and PI-EPS
  makeSafe() {
    return this.phi = Math.max(1e-6, Math.min(Math.PI - 1e-6, this.phi)), this;
  }
  setFromVector3(t) {
    return this.setFromCartesianCoords(t.x, t.y, t.z);
  }
  setFromCartesianCoords(t, e, n) {
    return this.radius = Math.sqrt(t * t + e * e + n * n), this.radius === 0 ? (this.theta = 0, this.phi = 0) : (this.theta = Math.atan2(t, n), this.phi = Math.acos(be(e / this.radius, -1, 1))), this;
  }
  clone() {
    return new this.constructor().copy(this);
  }
}
class tm extends Zn {
  constructor(t, e = null) {
    super(), this.object = t, this.domElement = e, this.enabled = !0, this.state = -1, this.keys = {}, this.mouseButtons = { LEFT: null, MIDDLE: null, RIGHT: null }, this.touches = { ONE: null, TWO: null };
  }
  connect() {
  }
  disconnect() {
  }
  dispose() {
  }
  update() {
  }
}
typeof __THREE_DEVTOOLS__ < "u" && __THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register", { detail: {
  revision: "170"
} }));
typeof window < "u" && (window.__THREE__ ? console.warn("WARNING: Multiple instances of Three.js being imported.") : window.__THREE__ = "170");
const qo = { type: "change" }, Ia = { type: "start" }, Ul = { type: "end" }, Lr = new qr(), jo = new wn(), em = Math.cos(70 * wc.DEG2RAD), fe = new U(), Pe = 2 * Math.PI, ie = {
  NONE: -1,
  ROTATE: 0,
  DOLLY: 1,
  PAN: 2,
  TOUCH_ROTATE: 3,
  TOUCH_PAN: 4,
  TOUCH_DOLLY_PAN: 5,
  TOUCH_DOLLY_ROTATE: 6
}, Cs = 1e-6;
class nm extends tm {
  constructor(t, e = null) {
    super(t, e), this.state = ie.NONE, this.enabled = !0, this.target = new U(), this.cursor = new U(), this.minDistance = 0, this.maxDistance = 1 / 0, this.minZoom = 0, this.maxZoom = 1 / 0, this.minTargetRadius = 0, this.maxTargetRadius = 1 / 0, this.minPolarAngle = 0, this.maxPolarAngle = Math.PI, this.minAzimuthAngle = -1 / 0, this.maxAzimuthAngle = 1 / 0, this.enableDamping = !1, this.dampingFactor = 0.05, this.enableZoom = !0, this.zoomSpeed = 1, this.enableRotate = !0, this.rotateSpeed = 1, this.enablePan = !0, this.panSpeed = 1, this.screenSpacePanning = !0, this.keyPanSpeed = 7, this.zoomToCursor = !1, this.autoRotate = !1, this.autoRotateSpeed = 2, this.keys = { LEFT: "ArrowLeft", UP: "ArrowUp", RIGHT: "ArrowRight", BOTTOM: "ArrowDown" }, this.mouseButtons = { LEFT: yi.ROTATE, MIDDLE: yi.DOLLY, RIGHT: yi.PAN }, this.touches = { ONE: xi.ROTATE, TWO: xi.DOLLY_PAN }, this.target0 = this.target.clone(), this.position0 = this.object.position.clone(), this.zoom0 = this.object.zoom, this._domElementKeyEvents = null, this._lastPosition = new U(), this._lastQuaternion = new Kn(), this._lastTargetPosition = new U(), this._quat = new Kn().setFromUnitVectors(t.up, new U(0, 1, 0)), this._quatInverse = this._quat.clone().invert(), this._spherical = new Yo(), this._sphericalDelta = new Yo(), this._scale = 1, this._panOffset = new U(), this._rotateStart = new Rt(), this._rotateEnd = new Rt(), this._rotateDelta = new Rt(), this._panStart = new Rt(), this._panEnd = new Rt(), this._panDelta = new Rt(), this._dollyStart = new Rt(), this._dollyEnd = new Rt(), this._dollyDelta = new Rt(), this._dollyDirection = new U(), this._mouse = new Rt(), this._performCursorZoom = !1, this._pointers = [], this._pointerPositions = {}, this._controlActive = !1, this._onPointerMove = rm.bind(this), this._onPointerDown = im.bind(this), this._onPointerUp = sm.bind(this), this._onContextMenu = dm.bind(this), this._onMouseWheel = lm.bind(this), this._onKeyDown = cm.bind(this), this._onTouchStart = hm.bind(this), this._onTouchMove = um.bind(this), this._onMouseDown = am.bind(this), this._onMouseMove = om.bind(this), this._interceptControlDown = fm.bind(this), this._interceptControlUp = pm.bind(this), this.domElement !== null && this.connect(), this.update();
  }
  connect() {
    this.domElement.addEventListener("pointerdown", this._onPointerDown), this.domElement.addEventListener("pointercancel", this._onPointerUp), this.domElement.addEventListener("contextmenu", this._onContextMenu), this.domElement.addEventListener("wheel", this._onMouseWheel, { passive: !1 }), this.domElement.getRootNode().addEventListener("keydown", this._interceptControlDown, { passive: !0, capture: !0 }), this.domElement.style.touchAction = "none";
  }
  disconnect() {
    this.domElement.removeEventListener("pointerdown", this._onPointerDown), this.domElement.removeEventListener("pointermove", this._onPointerMove), this.domElement.removeEventListener("pointerup", this._onPointerUp), this.domElement.removeEventListener("pointercancel", this._onPointerUp), this.domElement.removeEventListener("wheel", this._onMouseWheel), this.domElement.removeEventListener("contextmenu", this._onContextMenu), this.stopListenToKeyEvents(), this.domElement.getRootNode().removeEventListener("keydown", this._interceptControlDown, { capture: !0 }), this.domElement.style.touchAction = "auto";
  }
  dispose() {
    this.disconnect();
  }
  getPolarAngle() {
    return this._spherical.phi;
  }
  getAzimuthalAngle() {
    return this._spherical.theta;
  }
  getDistance() {
    return this.object.position.distanceTo(this.target);
  }
  listenToKeyEvents(t) {
    t.addEventListener("keydown", this._onKeyDown), this._domElementKeyEvents = t;
  }
  stopListenToKeyEvents() {
    this._domElementKeyEvents !== null && (this._domElementKeyEvents.removeEventListener("keydown", this._onKeyDown), this._domElementKeyEvents = null);
  }
  saveState() {
    this.target0.copy(this.target), this.position0.copy(this.object.position), this.zoom0 = this.object.zoom;
  }
  reset() {
    this.target.copy(this.target0), this.object.position.copy(this.position0), this.object.zoom = this.zoom0, this.object.updateProjectionMatrix(), this.dispatchEvent(qo), this.update(), this.state = ie.NONE;
  }
  update(t = null) {
    const e = this.object.position;
    fe.copy(e).sub(this.target), fe.applyQuaternion(this._quat), this._spherical.setFromVector3(fe), this.autoRotate && this.state === ie.NONE && this._rotateLeft(this._getAutoRotationAngle(t)), this.enableDamping ? (this._spherical.theta += this._sphericalDelta.theta * this.dampingFactor, this._spherical.phi += this._sphericalDelta.phi * this.dampingFactor) : (this._spherical.theta += this._sphericalDelta.theta, this._spherical.phi += this._sphericalDelta.phi);
    let n = this.minAzimuthAngle, r = this.maxAzimuthAngle;
    isFinite(n) && isFinite(r) && (n < -Math.PI ? n += Pe : n > Math.PI && (n -= Pe), r < -Math.PI ? r += Pe : r > Math.PI && (r -= Pe), n <= r ? this._spherical.theta = Math.max(n, Math.min(r, this._spherical.theta)) : this._spherical.theta = this._spherical.theta > (n + r) / 2 ? Math.max(n, this._spherical.theta) : Math.min(r, this._spherical.theta)), this._spherical.phi = Math.max(this.minPolarAngle, Math.min(this.maxPolarAngle, this._spherical.phi)), this._spherical.makeSafe(), this.enableDamping === !0 ? this.target.addScaledVector(this._panOffset, this.dampingFactor) : this.target.add(this._panOffset), this.target.sub(this.cursor), this.target.clampLength(this.minTargetRadius, this.maxTargetRadius), this.target.add(this.cursor);
    let s = !1;
    if (this.zoomToCursor && this._performCursorZoom || this.object.isOrthographicCamera)
      this._spherical.radius = this._clampDistance(this._spherical.radius);
    else {
      const o = this._spherical.radius;
      this._spherical.radius = this._clampDistance(this._spherical.radius * this._scale), s = o != this._spherical.radius;
    }
    if (fe.setFromSpherical(this._spherical), fe.applyQuaternion(this._quatInverse), e.copy(this.target).add(fe), this.object.lookAt(this.target), this.enableDamping === !0 ? (this._sphericalDelta.theta *= 1 - this.dampingFactor, this._sphericalDelta.phi *= 1 - this.dampingFactor, this._panOffset.multiplyScalar(1 - this.dampingFactor)) : (this._sphericalDelta.set(0, 0, 0), this._panOffset.set(0, 0, 0)), this.zoomToCursor && this._performCursorZoom) {
      let o = null;
      if (this.object.isPerspectiveCamera) {
        const a = fe.length();
        o = this._clampDistance(a * this._scale);
        const l = a - o;
        this.object.position.addScaledVector(this._dollyDirection, l), this.object.updateMatrixWorld(), s = !!l;
      } else if (this.object.isOrthographicCamera) {
        const a = new U(this._mouse.x, this._mouse.y, 0);
        a.unproject(this.object);
        const l = this.object.zoom;
        this.object.zoom = Math.max(this.minZoom, Math.min(this.maxZoom, this.object.zoom / this._scale)), this.object.updateProjectionMatrix(), s = l !== this.object.zoom;
        const h = new U(this._mouse.x, this._mouse.y, 0);
        h.unproject(this.object), this.object.position.sub(h).add(a), this.object.updateMatrixWorld(), o = fe.length();
      } else
        console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."), this.zoomToCursor = !1;
      o !== null && (this.screenSpacePanning ? this.target.set(0, 0, -1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position) : (Lr.origin.copy(this.object.position), Lr.direction.set(0, 0, -1).transformDirection(this.object.matrix), Math.abs(this.object.up.dot(Lr.direction)) < em ? this.object.lookAt(this.target) : (jo.setFromNormalAndCoplanarPoint(this.object.up, this.target), Lr.intersectPlane(jo, this.target))));
    } else if (this.object.isOrthographicCamera) {
      const o = this.object.zoom;
      this.object.zoom = Math.max(this.minZoom, Math.min(this.maxZoom, this.object.zoom / this._scale)), o !== this.object.zoom && (this.object.updateProjectionMatrix(), s = !0);
    }
    return this._scale = 1, this._performCursorZoom = !1, s || this._lastPosition.distanceToSquared(this.object.position) > Cs || 8 * (1 - this._lastQuaternion.dot(this.object.quaternion)) > Cs || this._lastTargetPosition.distanceToSquared(this.target) > Cs ? (this.dispatchEvent(qo), this._lastPosition.copy(this.object.position), this._lastQuaternion.copy(this.object.quaternion), this._lastTargetPosition.copy(this.target), !0) : !1;
  }
  _getAutoRotationAngle(t) {
    return t !== null ? Pe / 60 * this.autoRotateSpeed * t : Pe / 60 / 60 * this.autoRotateSpeed;
  }
  _getZoomScale(t) {
    const e = Math.abs(t * 0.01);
    return Math.pow(0.95, this.zoomSpeed * e);
  }
  _rotateLeft(t) {
    this._sphericalDelta.theta -= t;
  }
  _rotateUp(t) {
    this._sphericalDelta.phi -= t;
  }
  _panLeft(t, e) {
    fe.setFromMatrixColumn(e, 0), fe.multiplyScalar(-t), this._panOffset.add(fe);
  }
  _panUp(t, e) {
    this.screenSpacePanning === !0 ? fe.setFromMatrixColumn(e, 1) : (fe.setFromMatrixColumn(e, 0), fe.crossVectors(this.object.up, fe)), fe.multiplyScalar(t), this._panOffset.add(fe);
  }
  // deltaX and deltaY are in pixels; right and down are positive
  _pan(t, e) {
    const n = this.domElement;
    if (this.object.isPerspectiveCamera) {
      const r = this.object.position;
      fe.copy(r).sub(this.target);
      let s = fe.length();
      s *= Math.tan(this.object.fov / 2 * Math.PI / 180), this._panLeft(2 * t * s / n.clientHeight, this.object.matrix), this._panUp(2 * e * s / n.clientHeight, this.object.matrix);
    } else this.object.isOrthographicCamera ? (this._panLeft(t * (this.object.right - this.object.left) / this.object.zoom / n.clientWidth, this.object.matrix), this._panUp(e * (this.object.top - this.object.bottom) / this.object.zoom / n.clientHeight, this.object.matrix)) : (console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."), this.enablePan = !1);
  }
  _dollyOut(t) {
    this.object.isPerspectiveCamera || this.object.isOrthographicCamera ? this._scale /= t : (console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."), this.enableZoom = !1);
  }
  _dollyIn(t) {
    this.object.isPerspectiveCamera || this.object.isOrthographicCamera ? this._scale *= t : (console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."), this.enableZoom = !1);
  }
  _updateZoomParameters(t, e) {
    if (!this.zoomToCursor)
      return;
    this._performCursorZoom = !0;
    const n = this.domElement.getBoundingClientRect(), r = t - n.left, s = e - n.top, o = n.width, a = n.height;
    this._mouse.x = r / o * 2 - 1, this._mouse.y = -(s / a) * 2 + 1, this._dollyDirection.set(this._mouse.x, this._mouse.y, 1).unproject(this.object).sub(this.object.position).normalize();
  }
  _clampDistance(t) {
    return Math.max(this.minDistance, Math.min(this.maxDistance, t));
  }
  //
  // event callbacks - update the object state
  //
  _handleMouseDownRotate(t) {
    this._rotateStart.set(t.clientX, t.clientY);
  }
  _handleMouseDownDolly(t) {
    this._updateZoomParameters(t.clientX, t.clientX), this._dollyStart.set(t.clientX, t.clientY);
  }
  _handleMouseDownPan(t) {
    this._panStart.set(t.clientX, t.clientY);
  }
  _handleMouseMoveRotate(t) {
    this._rotateEnd.set(t.clientX, t.clientY), this._rotateDelta.subVectors(this._rotateEnd, this._rotateStart).multiplyScalar(this.rotateSpeed);
    const e = this.domElement;
    this._rotateLeft(Pe * this._rotateDelta.x / e.clientHeight), this._rotateUp(Pe * this._rotateDelta.y / e.clientHeight), this._rotateStart.copy(this._rotateEnd), this.update();
  }
  _handleMouseMoveDolly(t) {
    this._dollyEnd.set(t.clientX, t.clientY), this._dollyDelta.subVectors(this._dollyEnd, this._dollyStart), this._dollyDelta.y > 0 ? this._dollyOut(this._getZoomScale(this._dollyDelta.y)) : this._dollyDelta.y < 0 && this._dollyIn(this._getZoomScale(this._dollyDelta.y)), this._dollyStart.copy(this._dollyEnd), this.update();
  }
  _handleMouseMovePan(t) {
    this._panEnd.set(t.clientX, t.clientY), this._panDelta.subVectors(this._panEnd, this._panStart).multiplyScalar(this.panSpeed), this._pan(this._panDelta.x, this._panDelta.y), this._panStart.copy(this._panEnd), this.update();
  }
  _handleMouseWheel(t) {
    this._updateZoomParameters(t.clientX, t.clientY), t.deltaY < 0 ? this._dollyIn(this._getZoomScale(t.deltaY)) : t.deltaY > 0 && this._dollyOut(this._getZoomScale(t.deltaY)), this.update();
  }
  _handleKeyDown(t) {
    let e = !1;
    switch (t.code) {
      case this.keys.UP:
        t.ctrlKey || t.metaKey || t.shiftKey ? this._rotateUp(Pe * this.rotateSpeed / this.domElement.clientHeight) : this._pan(0, this.keyPanSpeed), e = !0;
        break;
      case this.keys.BOTTOM:
        t.ctrlKey || t.metaKey || t.shiftKey ? this._rotateUp(-Pe * this.rotateSpeed / this.domElement.clientHeight) : this._pan(0, -this.keyPanSpeed), e = !0;
        break;
      case this.keys.LEFT:
        t.ctrlKey || t.metaKey || t.shiftKey ? this._rotateLeft(Pe * this.rotateSpeed / this.domElement.clientHeight) : this._pan(this.keyPanSpeed, 0), e = !0;
        break;
      case this.keys.RIGHT:
        t.ctrlKey || t.metaKey || t.shiftKey ? this._rotateLeft(-Pe * this.rotateSpeed / this.domElement.clientHeight) : this._pan(-this.keyPanSpeed, 0), e = !0;
        break;
    }
    e && (t.preventDefault(), this.update());
  }
  _handleTouchStartRotate(t) {
    if (this._pointers.length === 1)
      this._rotateStart.set(t.pageX, t.pageY);
    else {
      const e = this._getSecondPointerPosition(t), n = 0.5 * (t.pageX + e.x), r = 0.5 * (t.pageY + e.y);
      this._rotateStart.set(n, r);
    }
  }
  _handleTouchStartPan(t) {
    if (this._pointers.length === 1)
      this._panStart.set(t.pageX, t.pageY);
    else {
      const e = this._getSecondPointerPosition(t), n = 0.5 * (t.pageX + e.x), r = 0.5 * (t.pageY + e.y);
      this._panStart.set(n, r);
    }
  }
  _handleTouchStartDolly(t) {
    const e = this._getSecondPointerPosition(t), n = t.pageX - e.x, r = t.pageY - e.y, s = Math.sqrt(n * n + r * r);
    this._dollyStart.set(0, s);
  }
  _handleTouchStartDollyPan(t) {
    this.enableZoom && this._handleTouchStartDolly(t), this.enablePan && this._handleTouchStartPan(t);
  }
  _handleTouchStartDollyRotate(t) {
    this.enableZoom && this._handleTouchStartDolly(t), this.enableRotate && this._handleTouchStartRotate(t);
  }
  _handleTouchMoveRotate(t) {
    if (this._pointers.length == 1)
      this._rotateEnd.set(t.pageX, t.pageY);
    else {
      const n = this._getSecondPointerPosition(t), r = 0.5 * (t.pageX + n.x), s = 0.5 * (t.pageY + n.y);
      this._rotateEnd.set(r, s);
    }
    this._rotateDelta.subVectors(this._rotateEnd, this._rotateStart).multiplyScalar(this.rotateSpeed);
    const e = this.domElement;
    this._rotateLeft(Pe * this._rotateDelta.x / e.clientHeight), this._rotateUp(Pe * this._rotateDelta.y / e.clientHeight), this._rotateStart.copy(this._rotateEnd);
  }
  _handleTouchMovePan(t) {
    if (this._pointers.length === 1)
      this._panEnd.set(t.pageX, t.pageY);
    else {
      const e = this._getSecondPointerPosition(t), n = 0.5 * (t.pageX + e.x), r = 0.5 * (t.pageY + e.y);
      this._panEnd.set(n, r);
    }
    this._panDelta.subVectors(this._panEnd, this._panStart).multiplyScalar(this.panSpeed), this._pan(this._panDelta.x, this._panDelta.y), this._panStart.copy(this._panEnd);
  }
  _handleTouchMoveDolly(t) {
    const e = this._getSecondPointerPosition(t), n = t.pageX - e.x, r = t.pageY - e.y, s = Math.sqrt(n * n + r * r);
    this._dollyEnd.set(0, s), this._dollyDelta.set(0, Math.pow(this._dollyEnd.y / this._dollyStart.y, this.zoomSpeed)), this._dollyOut(this._dollyDelta.y), this._dollyStart.copy(this._dollyEnd);
    const o = (t.pageX + e.x) * 0.5, a = (t.pageY + e.y) * 0.5;
    this._updateZoomParameters(o, a);
  }
  _handleTouchMoveDollyPan(t) {
    this.enableZoom && this._handleTouchMoveDolly(t), this.enablePan && this._handleTouchMovePan(t);
  }
  _handleTouchMoveDollyRotate(t) {
    this.enableZoom && this._handleTouchMoveDolly(t), this.enableRotate && this._handleTouchMoveRotate(t);
  }
  // pointers
  _addPointer(t) {
    this._pointers.push(t.pointerId);
  }
  _removePointer(t) {
    delete this._pointerPositions[t.pointerId];
    for (let e = 0; e < this._pointers.length; e++)
      if (this._pointers[e] == t.pointerId) {
        this._pointers.splice(e, 1);
        return;
      }
  }
  _isTrackingPointer(t) {
    for (let e = 0; e < this._pointers.length; e++)
      if (this._pointers[e] == t.pointerId) return !0;
    return !1;
  }
  _trackPointer(t) {
    let e = this._pointerPositions[t.pointerId];
    e === void 0 && (e = new Rt(), this._pointerPositions[t.pointerId] = e), e.set(t.pageX, t.pageY);
  }
  _getSecondPointerPosition(t) {
    const e = t.pointerId === this._pointers[0] ? this._pointers[1] : this._pointers[0];
    return this._pointerPositions[e];
  }
  //
  _customWheelEvent(t) {
    const e = t.deltaMode, n = {
      clientX: t.clientX,
      clientY: t.clientY,
      deltaY: t.deltaY
    };
    switch (e) {
      case 1:
        n.deltaY *= 16;
        break;
      case 2:
        n.deltaY *= 100;
        break;
    }
    return t.ctrlKey && !this._controlActive && (n.deltaY *= 10), n;
  }
}
function im(i) {
  this.enabled !== !1 && (this._pointers.length === 0 && (this.domElement.setPointerCapture(i.pointerId), this.domElement.addEventListener("pointermove", this._onPointerMove), this.domElement.addEventListener("pointerup", this._onPointerUp)), !this._isTrackingPointer(i) && (this._addPointer(i), i.pointerType === "touch" ? this._onTouchStart(i) : this._onMouseDown(i)));
}
function rm(i) {
  this.enabled !== !1 && (i.pointerType === "touch" ? this._onTouchMove(i) : this._onMouseMove(i));
}
function sm(i) {
  switch (this._removePointer(i), this._pointers.length) {
    case 0:
      this.domElement.releasePointerCapture(i.pointerId), this.domElement.removeEventListener("pointermove", this._onPointerMove), this.domElement.removeEventListener("pointerup", this._onPointerUp), this.dispatchEvent(Ul), this.state = ie.NONE;
      break;
    case 1:
      const t = this._pointers[0], e = this._pointerPositions[t];
      this._onTouchStart({ pointerId: t, pageX: e.x, pageY: e.y });
      break;
  }
}
function am(i) {
  let t;
  switch (i.button) {
    case 0:
      t = this.mouseButtons.LEFT;
      break;
    case 1:
      t = this.mouseButtons.MIDDLE;
      break;
    case 2:
      t = this.mouseButtons.RIGHT;
      break;
    default:
      t = -1;
  }
  switch (t) {
    case yi.DOLLY:
      if (this.enableZoom === !1) return;
      this._handleMouseDownDolly(i), this.state = ie.DOLLY;
      break;
    case yi.ROTATE:
      if (i.ctrlKey || i.metaKey || i.shiftKey) {
        if (this.enablePan === !1) return;
        this._handleMouseDownPan(i), this.state = ie.PAN;
      } else {
        if (this.enableRotate === !1) return;
        this._handleMouseDownRotate(i), this.state = ie.ROTATE;
      }
      break;
    case yi.PAN:
      if (i.ctrlKey || i.metaKey || i.shiftKey) {
        if (this.enableRotate === !1) return;
        this._handleMouseDownRotate(i), this.state = ie.ROTATE;
      } else {
        if (this.enablePan === !1) return;
        this._handleMouseDownPan(i), this.state = ie.PAN;
      }
      break;
    default:
      this.state = ie.NONE;
  }
  this.state !== ie.NONE && this.dispatchEvent(Ia);
}
function om(i) {
  switch (this.state) {
    case ie.ROTATE:
      if (this.enableRotate === !1) return;
      this._handleMouseMoveRotate(i);
      break;
    case ie.DOLLY:
      if (this.enableZoom === !1) return;
      this._handleMouseMoveDolly(i);
      break;
    case ie.PAN:
      if (this.enablePan === !1) return;
      this._handleMouseMovePan(i);
      break;
  }
}
function lm(i) {
  this.enabled === !1 || this.enableZoom === !1 || this.state !== ie.NONE || (i.preventDefault(), this.dispatchEvent(Ia), this._handleMouseWheel(this._customWheelEvent(i)), this.dispatchEvent(Ul));
}
function cm(i) {
  this.enabled === !1 || this.enablePan === !1 || this._handleKeyDown(i);
}
function hm(i) {
  switch (this._trackPointer(i), this._pointers.length) {
    case 1:
      switch (this.touches.ONE) {
        case xi.ROTATE:
          if (this.enableRotate === !1) return;
          this._handleTouchStartRotate(i), this.state = ie.TOUCH_ROTATE;
          break;
        case xi.PAN:
          if (this.enablePan === !1) return;
          this._handleTouchStartPan(i), this.state = ie.TOUCH_PAN;
          break;
        default:
          this.state = ie.NONE;
      }
      break;
    case 2:
      switch (this.touches.TWO) {
        case xi.DOLLY_PAN:
          if (this.enableZoom === !1 && this.enablePan === !1) return;
          this._handleTouchStartDollyPan(i), this.state = ie.TOUCH_DOLLY_PAN;
          break;
        case xi.DOLLY_ROTATE:
          if (this.enableZoom === !1 && this.enableRotate === !1) return;
          this._handleTouchStartDollyRotate(i), this.state = ie.TOUCH_DOLLY_ROTATE;
          break;
        default:
          this.state = ie.NONE;
      }
      break;
    default:
      this.state = ie.NONE;
  }
  this.state !== ie.NONE && this.dispatchEvent(Ia);
}
function um(i) {
  switch (this._trackPointer(i), this.state) {
    case ie.TOUCH_ROTATE:
      if (this.enableRotate === !1) return;
      this._handleTouchMoveRotate(i), this.update();
      break;
    case ie.TOUCH_PAN:
      if (this.enablePan === !1) return;
      this._handleTouchMovePan(i), this.update();
      break;
    case ie.TOUCH_DOLLY_PAN:
      if (this.enableZoom === !1 && this.enablePan === !1) return;
      this._handleTouchMoveDollyPan(i), this.update();
      break;
    case ie.TOUCH_DOLLY_ROTATE:
      if (this.enableZoom === !1 && this.enableRotate === !1) return;
      this._handleTouchMoveDollyRotate(i), this.update();
      break;
    default:
      this.state = ie.NONE;
  }
}
function dm(i) {
  this.enabled !== !1 && i.preventDefault();
}
function fm(i) {
  i.key === "Control" && (this._controlActive = !0, this.domElement.getRootNode().addEventListener("keyup", this._interceptControlUp, { passive: !0, capture: !0 }));
}
function pm(i) {
  i.key === "Control" && (this._controlActive = !1, this.domElement.getRootNode().removeEventListener("keyup", this._interceptControlUp, { passive: !0, capture: !0 }));
}
const Nl = 121, Ua = 23.5, Na = 111.32, Fl = Na * Math.cos(Ua * Math.PI / 180), un = -6838, mm = 3624, Ko = {
  a: { lon: 119.35, lat: 24.15 },
  b: { lon: 122.95, lat: 23.85 }
};
function Ke(i) {
  return (i - Nl) * Fl;
}
function Ze(i) {
  return -(i - Ua) * Na || 0;
}
function _m(i) {
  return Nl + i / Fl;
}
function gm(i) {
  return Ua - i / Na;
}
function An(i) {
  return i / 1e3;
}
function Zo(i) {
  const t = Math.max(0, Math.min(1e3, Number(i) || 0));
  return t <= 400 ? -0.5 * t || 0 : t <= 650 ? -200 - 1800 * ((t - 400) / 250) : t <= 950 ? -2e3 - 4e3 * ((t - 650) / 300) : -6e3 - (Math.abs(un) - 6e3) * ((t - 950) / 50);
}
function $o(i) {
  const t = Math.max(un, Math.min(0, Number(i) || 0));
  return t >= -200 ? -t / 0.5 : t >= -2e3 ? 400 + (-t - 200) / 1800 * 250 : t >= -6e3 ? 650 + (-t - 2e3) / 4e3 * 300 : 950 + (-t - 6e3) / (Math.abs(un) - 6e3) * 50;
}
function Ol(i) {
  const t = Math.round(i);
  return t === 0 ? "0 m" : `${t.toLocaleString("en-US")} m`;
}
function Ps(i) {
  const t = Math.round(Number(i) || 0);
  return t === 0 ? "0 m" : t > 0 ? `+${t.toLocaleString("en-US")} m` : `${t.toLocaleString("en-US")} m`;
}
const vm = 2;
function xm(i) {
  return (Number(i) || 0) < vm;
}
const Ls = [
  {
    id: "present",
    min: -15,
    max: 1,
    rangeLabel: "0 m",
    title: "現今海平面",
    desc: "海平面維持現狀。台灣西側的台灣海峽水深大多不到百公尺，東岸外海卻在短短數十公里內急降數千公尺。"
  },
  {
    id: "strait",
    min: -115,
    max: -15,
    rangeLabel: "-60 m ～ -100 m",
    title: "台灣海峽幾乎見底",
    desc: "只要抽乾不到 100 公尺，平均水深約 60 公尺的台灣海峽大半就已露出乾暖沙質海床，與歐亞大陸連成一片；東岸外海此時依然是一片深藍。"
  },
  {
    id: "shelf",
    min: -400,
    max: -115,
    rangeLabel: "約 -200 m",
    title: "大陸棚邊緣現形",
    desc: "下降到約 -200 公尺，西側與北側平緩的淺海大陸棚幾乎全面裸露；東岸則貼近海岸線便直接切入陡峭的大陸坡。"
  },
  {
    id: "slope",
    min: -3200,
    max: -400,
    rangeLabel: "-1,000 m ～ -3,000 m",
    title: "東岸大陸坡陡降",
    desc: "花蓮、台東外海展現極為陡峭的海底坡度，短距離內從海平面急墜數千公尺，與西側平緩淺海形成鮮明對比。"
  },
  {
    id: "basin",
    min: -5500,
    max: -3200,
    rangeLabel: "-4,000 m ～ -5,000 m",
    title: "深海盆地逐步露出",
    desc: "花東海盆、沖繩海槽深部與菲律賓海深海平原現形，藍色海水已大幅退縮至東側最深處。"
  },
  {
    id: "trench",
    min: -1e4,
    max: -5500,
    rangeLabel: "-5,500 m ～ -6,838 m",
    title: "深海海溝全貌",
    desc: "東側琉球海溝與西南側馬尼拉海溝最深處完全顯露（本資料集最深約 -6,838 公尺），呈現板塊隱沒造成的深邃海溝。"
  }
];
function Jo(i) {
  const t = Number(i) || 0;
  for (const e of Ls)
    if (t <= e.max && t > e.min) return e;
  return Ls[Ls.length - 1];
}
function Bl(i, t, e, n) {
  const { rows: r, cols: s, lat_first: o, lat_last: a, lon_first: l, lon_last: h } = t, u = Math.max(0, Math.min(s - 1, (e - l) / (h - l) * (s - 1))), f = Math.max(0, Math.min(r - 1, (n - o) / (a - o) * (r - 1))), d = Math.floor(u), m = Math.floor(f), _ = Math.min(s - 1, d + 1), v = Math.min(r - 1, m + 1), p = u - d, c = f - m, A = i[m * s + d], b = i[m * s + _], E = i[v * s + d], B = i[v * s + _], L = A + (b - A) * p, w = E + (B - E) * p;
  return L + (w - L) * c;
}
function Mm(i, t, e, n, r = 200) {
  const s = Math.max(2, Math.floor(r)), o = Ke(e.lon), a = Ze(e.lat), l = Ke(n.lon), h = Ze(n.lat), u = Math.hypot(l - o, h - a), f = [];
  let d = 1 / 0, m = -1 / 0;
  for (let _ = 0; _ <= s; _++) {
    const v = _ / s, p = e.lon + (n.lon - e.lon) * v, c = e.lat + (n.lat - e.lat) * v, A = Bl(i, t, p, c);
    A < d && (d = A), A > m && (m = A), f.push({
      t: v,
      distKm: u * v,
      lon: p,
      lat: c,
      elevM: A
    });
  }
  return {
    a: { lon: e.lon, lat: e.lat },
    b: { lon: n.lon, lat: n.lat },
    totalKm: u,
    minElev: d,
    maxElev: m,
    points: f
  };
}
const Ea = [
  [121.7, 24.36],
  [121.62, 23.98],
  [121.48, 23.66],
  [121.32, 23.33],
  [121.17, 22.95],
  [121.1, 22.72],
  [120.92, 22.25],
  [120.68, 21.88],
  [120.452, 21.632]
];
function Sm(i) {
  const t = Ea;
  if (i >= t[0][1]) return t[0][0];
  if (i <= t[t.length - 1][1]) return t[t.length - 1][0];
  for (let e = 0; e < t.length - 1; e++) {
    const [n, r] = t[e], [s, o] = t[e + 1];
    if (i <= r && i >= o) {
      const a = (r - i) / Math.max(1e-6, r - o);
      return n + (s - n) * a;
    }
  }
  return 121.3;
}
const Dr = {
  overview: {
    label: "全島俯瞰",
    pos: [-95, 510, 470],
    target: [-32, -1.5, 5],
    fov: 42
  },
  "east-slope": {
    label: "低空斜看東岸陡坡",
    // Low SE offshore camera off Hualien/Taitung (pitch ~15-16 deg) looking obliquely along the east coast plunge
    pos: [128, 17, 72],
    target: [28, -2.5, -52],
    fov: 30
  },
  "ew-profile": {
    label: "東西向 1:1 剖面視角",
    // Low angle nearly due south -> north to compare flat Taiwan Strait vs Central Range vs East Coast drop
    pos: [-8, 15, 295],
    target: [-8, -1.8, -15],
    fov: 23
  }
};
function Em(i) {
  return i > 2200 ? "#b8ad96" : i > 1e3 ? "#7c7a4c" : i > 200 ? "#466e40" : i > 0 ? "#547c4b" : i > -50 ? "#dfd1b4" : i > -120 ? "#ccb68f" : i > -250 ? "#b89468" : i > -1e3 ? "#9e6d4b" : i > -2500 ? "#7d5243" : i > -4500 ? "#5a4858" : "#3c354c";
}
function Qo(i, t, e, n = 36) {
  const r = document.createElement("canvas"), s = r.getContext("2d"), o = 26;
  s.font = `600 ${o}px "PingFang TC", "Noto Sans TC", "Microsoft JhengHei", system-ui, sans-serif`;
  const a = s.measureText(i), l = 7, h = 16, u = 16, f = 10, d = 10, m = Math.ceil(h + l * 2 + d + a.width + u), _ = o + f * 2;
  r.width = m, r.height = _, s.font = `600 ${o}px "PingFang TC", "Noto Sans TC", "Microsoft JhengHei", system-ui, sans-serif`, s.fillStyle = "rgba(14, 19, 26, 0.72)", s.strokeStyle = e, s.lineWidth = 2;
  const v = _ / 2;
  s.beginPath(), s.moveTo(v, 1.5), s.lineTo(m - v, 1.5), s.arc(m - v, _ / 2, v - 1.5, -Math.PI / 2, Math.PI / 2), s.lineTo(v, _ - 1.5), s.arc(v, _ / 2, v - 1.5, Math.PI / 2, -Math.PI / 2), s.closePath(), s.fill(), s.stroke(), s.fillStyle = t, s.beginPath(), s.arc(h + l, _ / 2, l, 0, Math.PI * 2), s.fill(), s.fillStyle = "#eef3fa", s.textAlign = "left", s.textBaseline = "middle", s.fillText(i, h + l * 2 + d, _ / 2 + 1);
  const p = new Yp(r);
  p.minFilter = $e, p.colorSpace = Le;
  const c = new Ll({
    map: p,
    transparent: !0,
    depthTest: !1,
    depthWrite: !1
  }), A = new Wp(c), b = m / _;
  return A.scale.set(n * b * 0.28, n * 0.28, 1), A.renderOrder = 12, A;
}
const ym = (
  /* glsl */
  `
attribute float aElev;
attribute float aPlate;
varying float vElev;
varying float vPlate;
varying vec3 vNormalW;
varying vec3 vPosW;

void main() {
  vElev = aElev;
  vPlate = aPlate;
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vPosW = wp.xyz;
  vNormalW = normalize(mat3(modelMatrix) * normal);
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`
), Tm = (
  /* glsl */
  `
precision highp float;

uniform float uSeaLevel;
uniform float uShowPlates;
uniform vec3 uLightDir;

varying float vElev;
varying float vPlate;
varying vec3 vNormalW;
varying vec3 vPosW;

vec3 landColor(float z) {
  vec3 c0 = vec3(0.31, 0.47, 0.29); // 0m coastal green
  vec3 c1 = vec3(0.25, 0.41, 0.24); // 400m foothill
  vec3 c2 = vec3(0.49, 0.47, 0.30); // 1500m montane
  vec3 c3 = vec3(0.72, 0.67, 0.57); // 2800m ridge
  vec3 c4 = vec3(0.86, 0.84, 0.79); // 3600m summit
  if (z < 400.0) return mix(c0, c1, clamp(z / 400.0, 0.0, 1.0));
  if (z < 1500.0) return mix(c1, c2, clamp((z - 400.0) / 1100.0, 0.0, 1.0));
  if (z < 2800.0) return mix(c2, c3, clamp((z - 1500.0) / 1300.0, 0.0, 1.0));
  return mix(c3, c4, clamp((z - 2800.0) / 900.0, 0.0, 1.0));
}

// Exact non-linear Geological Relief palette for exposed seafloor (100% matte, ZERO blue/cyan, NO pure black)
vec3 bathyColor(float z) {
  float d = max(0.0, -z);
  vec3 s0 = vec3(0.875, 0.820, 0.706); // #dfd1b4  0 -> -50m dry warm pale sand
  vec3 s1 = vec3(0.800, 0.714, 0.561); // #ccb68f  -50 -> -120m warm wheat sand (Taiwan Strait)
  vec3 s2 = vec3(0.722, 0.580, 0.408); // #b89468  -120 -> -250m light ochre (shelf edge)
  vec3 s3 = vec3(0.620, 0.427, 0.294); // #9e6d4b  -250 -> -1000m warm terracotta (upper east slope)
  vec3 s4 = vec3(0.490, 0.322, 0.263); // #7d5243  -1000 -> -2500m burnt sienna brown (mid/lower slope)
  vec3 s5 = vec3(0.353, 0.282, 0.345); // #5a4858  -2500 -> -4500m muted purple-grey rock
  vec3 s6 = vec3(0.235, 0.208, 0.298); // #3c354c  -4500 -> -6838m deep basaltic purple-slate (trenches)

  if (d < 50.0) return mix(s0, s1, d / 50.0);
  if (d < 120.0) return mix(s1, s2, (d - 50.0) / 70.0);
  if (d < 250.0) return mix(s2, s3, (d - 120.0) / 130.0);
  if (d < 1000.0) return mix(s3, s4, (d - 250.0) / 750.0);
  if (d < 2500.0) return mix(s4, s5, (d - 1000.0) / 1500.0);
  if (d < 4500.0) return mix(s5, s6, (d - 2500.0) / 2000.0);
  return s6;
}

float contourMask(float elev, float interval, float fw, float widthScale) {
  float v = elev / interval;
  float dist = abs(fract(v + 0.5) - 0.5) * interval;
  return 1.0 - smoothstep(fw * 0.35 * widthScale, fw * 1.10 * widthScale, dist);
}

void main() {
  // Low-angle WNW side lighting (elev ~25 deg, az ~300 deg) for crisp 1:1 hillshade relief
  // Attenuate on ultra-flat shallow shelf (0..-120m) so int16 steps stay silky smooth
  float slopeBoost = (vElev <= 0.0 && vElev > -130.0)
    ? mix(0.85, 3.0, clamp((-vElev - 80.0) / 50.0, 0.0, 1.0))
    : 3.3;
  vec3 n = normalize(vec3(vNormalW.x * slopeBoost, vNormalW.y, vNormalW.z * slopeBoost));
  float diff = max(dot(n, normalize(uLightDir)), 0.0);
  // Soft hemisphere fill light
  float hemi = 0.5 + 0.5 * vNormalW.y;
  float shade = 0.34 + 0.58 * diff + 0.14 * hemi;

  vec3 col;
  float fw = max(fwidth(vElev), 3.5);

  if (vElev > 0.0) {
    // Matte land elevation
    col = landColor(vElev) * shade;
    float lc = contourMask(vElev, 500.0, fw, 0.85) * 0.09;
    col = mix(col, vec3(0.11, 0.12, 0.10), lc);
  } else if (vElev >= uSeaLevel) {
    // Completely matte exposed seafloor with Geological Relief palette
    col = bathyColor(vElev) * shade;

    // Fine, understated isobaths:
    // Shallow (-50m / -100m): dark warm line rgba(65,48,32,0.18)
    if (vElev > -220.0) {
      float sh = contourMask(vElev, 50.0, fw, 0.75) * 0.18;
      col = mix(col, vec3(0.255, 0.188, 0.125), sh);
    }
    // Minor (every 500m): rgba(255,248,235,0.12) 0.6px
    if (vElev <= -220.0) {
      float minorIso = contourMask(vElev, 500.0, fw, 0.65) * 0.12;
      col = mix(col, vec3(1.0, 0.973, 0.922), minorIso);
    }
    // Major (every 1,000m): rgba(255,248,235,0.30) 1px
    if (vElev <= -800.0) {
      float majorIso = contourMask(vElev, 1000.0, fw, 1.0) * 0.30;
      col = mix(col, vec3(1.0, 0.973, 0.922), majorIso);
    }

    // Present-day 0 m coastline anchor: ultra-thin pale gold #d9b46c (opacity 0.75)
    float coast = 1.0 - smoothstep(fw * 0.35, fw * 1.15, abs(vElev));
    col = mix(col, vec3(0.851, 0.706, 0.424), coast * 0.75);

    // Dynamic receding waterline foam edge: #8fd3ec (opacity 0.65, width ~1-1.5px)
    float aboveWater = vElev - uSeaLevel;
    float foamBand = max(fw * 1.35, 9.0);
    if (aboveWater < foamBand) {
      float rim = 1.0 - smoothstep(0.0, foamBand, aboveWater);
      col = mix(col, vec3(0.561, 0.827, 0.925), rim * 0.65);
    }
  } else {
    // Remaining seawater underneath the ocean surface plane:
    // Deep ocean body #103b63; within 30m of current waterline translucent #1d5d8c
    float waterDepth = uSeaLevel - vElev;
    vec3 shallowWater = vec3(0.114, 0.365, 0.549); // #1d5d8c
    vec3 deepWater    = vec3(0.063, 0.231, 0.388); // #103b63
    col = mix(shallowWater, deepWater, clamp(waterDepth / 30.0, 0.0, 1.0));
    col *= (0.86 + 0.16 * diff);
  }

  // Ultra-subtle plate wash (opacity 0.09) so the geological depth map stays 100% the hero
  if (uShowPlates > 0.5) {
    if (vPlate > 0.5 && vPlate < 1.5) {
      // Philippine Sea Plate (#d96b38 @ 0.09) - strictly east of Longitudinal Valley
      col = mix(col, vec3(0.851, 0.420, 0.220), 0.09);
    } else if (vPlate >= 1.5) {
      // Eurasian Plate (#4a90d9 @ 0.09)
      col = mix(col, vec3(0.290, 0.565, 0.851), 0.09);
    }
  }

  gl_FragColor = vec4(col, 1.0);
}
`
);
function Ds(i, t, e, n) {
  if (!i || !t) return;
  const r = Math.min(window.devicePixelRatio || 1, 2), s = i.clientWidth || 520, o = i.clientHeight || 195;
  i.width = Math.round(s * r), i.height = Math.round(o * r);
  const a = i.getContext("2d");
  a.setTransform(r, 0, 0, r, 0, 0);
  const l = 54, h = 16, u = 16, f = 26, d = Math.max(10, s - l - h), m = Math.max(10, o - u - f), _ = 4e3, v = -7e3, p = (w) => l + w / Math.max(1e-6, t.totalKm) * d, c = (w) => u + (_ - w) / (_ - v) * m;
  a.fillStyle = "#0c111b", a.fillRect(0, 0, s, o), a.font = '10.5px -apple-system, BlinkMacSystemFont, "Noto Sans TC", sans-serif', a.textAlign = "right", a.textBaseline = "middle";
  for (const w of [4e3, 2e3, 0, -2e3, -4e3, -6e3]) {
    const I = c(w);
    a.strokeStyle = w === 0 ? "rgba(217, 180, 108, 0.55)" : "rgba(148, 163, 184, 0.16)", a.lineWidth = w === 0 ? 1.2 : 1, a.setLineDash(w === 0 ? [5, 4] : []), a.beginPath(), a.moveTo(l, I), a.lineTo(l + d, I), a.stroke(), a.setLineDash([]), a.fillStyle = w === 0 ? "#d9b46c" : "#8fa0b8", a.fillText(w === 0 ? "0 m" : `${w / 1e3} km`, l - 6, I);
  }
  const A = t.points, b = c(e);
  a.save(), a.beginPath();
  let E = !1;
  for (let w = 0; w < A.length; w++) {
    const I = A[w], S = p(I.distKm), M = c(Math.min(I.elevM, e));
    w === 0 && a.moveTo(S, b), a.lineTo(S, M), I.elevM < e && (E = !0);
  }
  if (a.lineTo(p(t.totalKm), b), a.closePath(), E) {
    const w = a.createLinearGradient(0, b, 0, c(v));
    w.addColorStop(0, "rgba(29, 93, 140, 0.78)"), w.addColorStop(0.25, "rgba(16, 59, 99, 0.78)"), w.addColorStop(1, "rgba(12, 42, 74, 0.85)"), a.fillStyle = w, a.fill();
  }
  a.restore();
  const B = u + m;
  for (let w = 0; w < A.length - 1; w++) {
    const I = A[w], S = A[w + 1], M = p(I.distKm), C = p(S.distKm), X = c(I.elevM), z = c(S.elevM), K = (I.elevM + S.elevM) * 0.5;
    a.fillStyle = Em(K), a.beginPath(), a.moveTo(M, X), a.lineTo(C + 0.5, z), a.lineTo(C + 0.5, B), a.lineTo(M, B), a.closePath(), a.fill();
  }
  a.beginPath();
  for (let w = 0; w < A.length; w++) {
    const I = p(A[w].distKm), S = c(A[w].elevM);
    w === 0 ? a.moveTo(I, S) : a.lineTo(I, S);
  }
  a.strokeStyle = "#f2ece1", a.lineWidth = 1.6, a.stroke(), a.beginPath(), a.moveTo(l, b), a.lineTo(l + d, b), a.strokeStyle = "#8fd3ec", a.lineWidth = 1.8, a.stroke(), a.fillStyle = "#8fd3ec", a.textAlign = "right", a.textBaseline = "bottom", a.fillText(`目前海平面 ${Ol(e)}`, l + d - 4, Math.max(u + 12, b - 3));
  const L = xm(t.totalKm);
  if (a.fillStyle = "#9fb0c7", a.textBaseline = "top", L) {
    a.textAlign = "center", a.fillText("A ≈ B（兩點過近，請拉出較長切線）", l + d / 2, B + 6), a.save(), a.fillStyle = "rgba(15, 20, 31, 0.82)";
    const w = Math.min(260, d - 16), I = 30, S = l + (d - w) / 2, M = u + (m - I) / 2;
    a.fillRect(S, M, w, I), a.strokeStyle = "rgba(240, 184, 73, 0.65)", a.lineWidth = 1, a.strokeRect(S, M, w, I), a.fillStyle = "#ffe3b0", a.textAlign = "center", a.textBaseline = "middle", a.fillText("兩點過近，請在地圖上拉出較長切線", l + d / 2, M + I / 2), a.restore();
  } else
    for (let I = 0; I <= 4; I++) {
      const S = t.totalKm * I / 4, M = p(S);
      a.textAlign = I === 0 ? "left" : I === 4 ? "right" : "center";
      const C = I === 0 ? "A · 0 km" : I === 4 ? `B · ${Math.round(S)} km` : `${Math.round(S)} km`;
      a.fillText(C, M, B + 6);
    }
  n && (L ? n.textContent = `兩點過近（${t.totalKm.toFixed(1)} km），請拉出較長切線 · 該點高程 ${Ps(t.maxElev)}` : n.textContent = `全長 ${Math.round(t.totalKm)} km · 最高 ${Ps(t.maxElev)} · 最深 ${Ps(t.minElev)}`);
}
async function bm() {
  const i = document.getElementById("viewport"), t = document.getElementById("loading"), e = document.getElementById("depthValue"), n = document.getElementById("seaSlider"), r = document.getElementById("btnPlay"), s = document.getElementById("btnPause"), o = document.getElementById("btnReset"), a = document.getElementById("milestoneRange"), l = document.getElementById("milestoneTitle"), h = document.getElementById("milestoneDesc"), u = document.getElementById("plateToggle"), f = document.getElementById("plateLegend"), d = Array.from(document.querySelectorAll("[data-view]")), m = document.getElementById("panel"), _ = document.getElementById("mobilePanelToggle"), v = document.getElementById("btnDrawProfile"), p = document.getElementById("btnExampleProfile"), c = document.getElementById("btnClearProfile"), A = document.getElementById("drawHint"), b = document.getElementById("profileCard"), E = document.getElementById("profileCanvas"), B = document.getElementById("profileMeta"), L = document.getElementById("btnCloseProfile"), w = document.getElementById("drawBanner"), I = document.getElementById("btnExitDraw");
  _ && m && _.addEventListener("click", () => {
    const y = m.classList.toggle("expanded");
    _.setAttribute("aria-expanded", String(y)), _.textContent = y ? "收合面板 ▾" : "展開視角與說明 ▴";
  });
  const [S, M, C, X] = await Promise.all([
    fetch("./data/terrain_meta.json").then((y) => {
      if (!y.ok) throw new Error("無法載入 terrain_meta.json");
      return y.json();
    }),
    fetch("./data/terrain_int16.bin").then((y) => {
      if (!y.ok) throw new Error("無法載入 terrain_int16.bin");
      return y.arrayBuffer();
    }),
    fetch("./data/plates.json").then((y) => {
      if (!y.ok) throw new Error("無法載入 plates.json");
      return y.json();
    }),
    fetch("./data/plates_grid.bin").then((y) => {
      if (!y.ok) throw new Error("無法載入 plates_grid.bin");
      return y.arrayBuffer();
    })
  ]), z = new Int16Array(M), K = new Uint8Array(X), { rows: Z, cols: k, lat_first: $, lat_last: H, lon_first: st, lon_last: ft } = S;
  function St(y, P) {
    return Bl(z, S, y, P);
  }
  const Tt = new Gp();
  Tt.background = new Kt(724759);
  const Pt = new Ve(
    Dr.overview.fov,
    i.clientWidth / Math.max(1, i.clientHeight),
    0.5,
    4e3
  );
  Pt.position.set(...Dr.overview.pos);
  const V = new Vp({
    antialias: !0,
    powerPreference: "high-performance"
  });
  V.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2)), V.setSize(i.clientWidth, i.clientHeight), V.outputColorSpace = Le, i.appendChild(V.domElement);
  const et = new Kp(13624575, 1451576, 0.75);
  Tt.add(et);
  const Mt = new U(-0.785, 0.423, -0.453).normalize(), ct = new Jp(15660799, 1.05);
  ct.position.copy(Mt).multiplyScalar(600), Tt.add(ct);
  const vt = new nm(Pt, V.domElement);
  vt.enableDamping = !0, vt.dampingFactor = 0.08, vt.minDistance = 25, vt.maxDistance = 1400, vt.maxPolarAngle = Math.PI * 0.495, vt.target.set(...Dr.overview.target), vt.update();
  const Dt = Z * k, Ft = new Float32Array(Dt * 3), re = new Float32Array(Dt), qt = new Float32Array(Dt);
  for (let y = 0; y < Z; y++) {
    const P = $ + y / (Z - 1) * (H - $), R = Ze(P), W = Sm(P);
    for (let Q = 0; Q < k; Q++) {
      const rt = y * k + Q, at = st + Q / (k - 1) * (ft - st), gt = Ke(at), xt = z[rt];
      Ft[rt * 3] = gt, Ft[rt * 3 + 1] = An(xt), Ft[rt * 3 + 2] = R, re[rt] = xt;
      const ut = K[rt];
      let Ct = ut === 1 ? 1 : ut >= 2 ? 2 : 0;
      Ct === 1 && P <= 24.4 && P >= 21.5 && at < W && (Ct = 2), qt[rt] = Ct;
    }
  }
  const ae = (Z - 1) * (k - 1), N = new Uint32Array(ae * 6);
  let ue = 0;
  for (let y = 0; y < Z - 1; y++)
    for (let P = 0; P < k - 1; P++) {
      const R = y * k + P, W = R + 1, Q = (y + 1) * k + P, rt = Q + 1;
      N[ue++] = R, N[ue++] = W, N[ue++] = rt, N[ue++] = R, N[ue++] = rt, N[ue++] = Q;
    }
  const Bt = new xe();
  Bt.setAttribute("position", new Ae(Ft, 3)), Bt.setAttribute("aElev", new Ae(re, 1)), Bt.setAttribute("aPlate", new Ae(qt, 1)), Bt.setIndex(new Ae(N, 1)), Bt.computeVertexNormals();
  const kt = new _n({
    vertexShader: ym,
    fragmentShader: Tm,
    uniforms: {
      uSeaLevel: { value: 0 },
      uShowPlates: { value: 0 },
      uLightDir: { value: Mt }
    },
    side: Oe
  }), At = new De(Bt, kt);
  Tt.add(At);
  const $t = Ke(st), yt = Ke(ft), T = Ze(H), g = Ze($), O = yt - $t, j = g - T, J = ($t + yt) / 2, Y = (T + g) / 2, Et = new tr(O, j, 1, 1);
  Et.rotateX(-Math.PI / 2);
  const ht = new jp({
    color: 1063779,
    roughness: 0.24,
    metalness: 0.08,
    transparent: !0,
    opacity: 0.64,
    depthWrite: !1,
    side: Oe
  }), dt = new De(Et, ht);
  dt.position.set(J, 0, Y), dt.renderOrder = 2, Tt.add(dt);
  const jt = new xe().setFromPoints([
    new U($t, 0.05, 0),
    new U(yt, 0.05, 0)
  ]), tt = new Vo({
    color: 9425900,
    transparent: !0,
    opacity: 0.28,
    dashSize: 10,
    gapSize: 7
  }), pt = new ji(jt, tt);
  pt.computeLineDistances(), pt.visible = !1, pt.renderOrder = 5, Tt.add(pt);
  const wt = new qp(new Ui(O, 0.01, j)), Lt = new Ei({ color: 2503753, transparent: !0, opacity: 0.5 }), _t = new Xp(wt, Lt);
  _t.position.set(J, An(un) - 0.5, Y), Tt.add(_t);
  const Nt = new Si();
  Nt.visible = !1, Tt.add(Nt);
  function It(y, P, R = 0.88, W = !1, Q = !1, rt = 1) {
    const at = [];
    for (let Ot = 0; Ot < y.length; Ot++) {
      const bt = y[Ot];
      if (Ot === 0)
        at.push(bt);
      else {
        const mt = y[Ot - 1], de = Math.hypot(bt[0] - mt[0], bt[1] - mt[1]), Gt = Math.max(1, Math.ceil(de / 0.07));
        for (let le = 1; le <= Gt; le++) {
          const Xe = le / Gt;
          at.push([mt[0] + (bt[0] - mt[0]) * Xe, mt[1] + (bt[1] - mt[1]) * Xe]);
        }
      }
    }
    const gt = [];
    for (const [Ot, bt] of at)
      Ot < st || Ot > ft || bt < $ || bt > H || gt.push(new U(Ke(Ot), An(St(Ot, bt)) + 1, Ze(bt)));
    if (gt.length < 2) return;
    const xt = new xe().setFromPoints(gt.map((Ot) => new U(Ot.x, Ot.y - 0.15, Ot.z))), ut = new ji(xt, new Ei({ color: 724759, transparent: !0, opacity: 0.65 }));
    ut.renderOrder = 6, Nt.add(ut);
    const Ct = new xe().setFromPoints(gt), Xt = W ? new Vo({ color: P, transparent: !0, opacity: R, dashSize: 9, gapSize: 5 }) : new Ei({ color: P, transparent: !0, opacity: R }), Ht = new ji(Ct, Xt);
    if (W && Ht.computeLineDistances(), Ht.renderOrder = 7, Nt.add(Ht), Q && gt.length > 4) {
      const Ot = [];
      let bt = 0;
      const mt = 22;
      for (let de = 1; de < gt.length; de++) {
        const Gt = gt[de - 1], le = gt[de], Xe = Gt.distanceTo(le);
        if (bt += Xe, bt >= mt) {
          bt = 0;
          const ge = new U().subVectors(le, Gt).normalize(), Nn = new U(-ge.z * rt, 0, ge.x * rt).normalize(), Qt = new U().addVectors(Gt, le).multiplyScalar(0.5), Ce = Qt.clone().addScaledVector(ge, -3.5), rn = Qt.clone().addScaledVector(ge, 3.5), Me = Qt.clone().addScaledVector(Nn, 7.5);
          Ot.push(Ce.x, Ce.y + 0.1, Ce.z, rn.x, rn.y + 0.1, rn.z, Me.x, Me.y + 0.1, Me.z);
        }
      }
      if (Ot.length >= 9) {
        const de = new xe();
        de.setAttribute("position", new Re(Ot, 3));
        const Gt = new Zi({ color: P, transparent: !0, opacity: R * 0.9, side: Oe }), le = new De(de, Gt);
        le.renderOrder = 7, Nt.add(le);
      }
    }
  }
  for (const y of C.boundaries || [])
    !Array.isArray(y.coords) || y.coords.length < 2 || (y.id === "ON-PS" ? It(y.coords, 6596840, 0.88, !1, !0, -1) : y.id === "PS/SU" ? It(y.coords, 15239002, 0.88, !1, !0, -1) : y.id === "YA-ON" && It(y.coords, 6596840, 0.55, !0, !1));
  It(Ea, 15775817, 0.95, !0, !1);
  {
    const y = [], R = Ea.map(([at, gt]) => new U(Ke(at), An(St(at, gt)) + 0.6, Ze(gt)));
    for (let at = 0; at < R.length - 1; at++) {
      const gt = R[at], xt = R[at + 1], ut = new U().subVectors(xt, gt).normalize(), Ct = new U(-ut.z, 0, ut.x).normalize(), Xt = gt.clone().addScaledVector(Ct, 4.5), Ht = gt.clone().addScaledVector(Ct, -4.5), Ot = xt.clone().addScaledVector(Ct, 4.5), bt = xt.clone().addScaledVector(Ct, -4.5);
      y.push(
        Xt.x,
        Xt.y,
        Xt.z,
        Ht.x,
        Ht.y,
        Ht.z,
        Ot.x,
        Ot.y,
        Ot.z,
        Ht.x,
        Ht.y,
        Ht.z,
        bt.x,
        bt.y,
        bt.z,
        Ot.x,
        Ot.y,
        Ot.z
      );
    }
    const W = new xe();
    W.setAttribute("position", new Re(y, 3));
    const Q = new Zi({ color: 15775817, transparent: !0, opacity: 0.08, side: Oe, depthWrite: !1 }), rt = new De(W, Q);
    rt.renderOrder = 5, Nt.add(rt);
  }
  const te = [
    { text: "歐亞大陸板塊", lon: 119.8, lat: 25.1, yOff: 12, dot: "#64a8e8", border: "rgba(100,168,232,0.55)", scale: 38 },
    { text: "菲律賓海板塊", lon: 122.95, lat: 22.25, yOff: 12, dot: "#e8875a", border: "rgba(232,135,90,0.55)", scale: 38 },
    { text: "花東縱谷（碰撞帶）", lon: 121.52, lat: 23.42, yOff: 10, dot: "#f0b849", border: "rgba(240,184,73,0.6)", scale: 32 },
    { text: "琉球海溝", lon: 123.1, lat: 23.75, yOff: 9, dot: "#64a8e8", border: "rgba(100,168,232,0.55)", scale: 32 },
    { text: "馬尼拉海溝", lon: 120.42, lat: 21.35, yOff: 9, dot: "#e8875a", border: "rgba(232,135,90,0.55)", scale: 32 }
  ];
  for (const y of te) {
    const P = Qo(y.text, y.dot, y.border, y.scale), R = St(y.lon, y.lat);
    P.position.set(Ke(y.lon), Math.max(An(R), 0) + y.yOff, Ze(y.lat)), Nt.add(P);
  }
  const D = new Si();
  Tt.add(D);
  let it = 0, G = "overview", q = !1, ot = !1, nt = null, Ut = null, Wt = !1, Jt = null, Yt = !1, oe = null;
  function ze() {
    for (; D.children.length > 0; ) {
      const y = D.children.pop();
      y.geometry && y.geometry.dispose(), y.material && (y.material.map && y.material.map.dispose(), y.material.dispose());
    }
  }
  function Jn(y, P) {
    if (ze(), !y) return;
    const R = (xt, ut) => {
      const Ct = St(xt.lon, xt.lat), Xt = An(Ct) + 1.5, Ht = new Da(3.2, 16, 16), Ot = new Zi({ color: 15775817 }), bt = new De(Ht, Ot);
      bt.position.set(Ke(xt.lon), Xt, Ze(xt.lat)), bt.renderOrder = 11, D.add(bt);
      const mt = Qo(ut, "#f0b849", "rgba(240,184,73,0.85)", 30);
      mt.position.set(Ke(xt.lon), Xt + 11, Ze(xt.lat)), D.add(mt);
    };
    if (R(y, "A"), !P) return;
    R(P, "B");
    const W = 120, Q = [];
    for (let xt = 0; xt <= W; xt++) {
      const ut = xt / W, Ct = y.lon + (P.lon - y.lon) * ut, Xt = y.lat + (P.lat - y.lat) * ut, Ht = St(Ct, Xt);
      Q.push(new U(Ke(Ct), An(Ht) + 1.3, Ze(Xt)));
    }
    const rt = new xe().setFromPoints(Q), at = new Ei({ color: 9425900 }), gt = new ji(rt, at);
    gt.renderOrder = 10, D.add(gt);
  }
  function In(y, P) {
    oe = Mm(z, S, y, P, 220), Jn(y, P), b && (b.hidden = !1), Ds(E, oe, it, B);
  }
  function Ge() {
    Jt = null, Yt = !1, oe = null, ze(), b && (b.hidden = !0), ke(!1);
  }
  function ke(y) {
    Wt = !!y, vt.enabled = !Wt, V.domElement.style.cursor = Wt ? "crosshair" : "grab", v && (v.classList.toggle("active", Wt), v.setAttribute("aria-pressed", String(Wt)), v.textContent = Wt ? "拉線模式中（點選或拖曳）" : "開啟拉線剖面"), A && (A.hidden = !Wt), w && (w.hidden = !Wt), Wt || (Jt = null, Yt = !1);
  }
  const Fi = new Qp(), Qn = new Rt();
  function gn(y, P) {
    const R = V.domElement.getBoundingClientRect();
    Qn.x = (y - R.left) / R.width * 2 - 1, Qn.y = -((P - R.top) / R.height) * 2 + 1, Fi.setFromCamera(Qn, Pt);
    const W = Fi.intersectObject(At, !1);
    if (!W.length) return null;
    const Q = W[0].point, rt = Math.max(st, Math.min(ft, _m(Q.x))), at = Math.max($, Math.min(H, gm(Q.z)));
    return { lon: rt, lat: at };
  }
  let Un = null;
  V.domElement.addEventListener("pointerdown", (y) => {
    if (!Wt || y.button !== 0) return;
    const P = gn(y.clientX, y.clientY);
    if (P)
      if (Un = { x: y.clientX, y: y.clientY }, !Jt)
        Jt = P, Yt = !0, Jn(Jt, null);
      else {
        const R = Jt;
        Jt = null, Yt = !1, In(R, P), ke(!1);
      }
  }), V.domElement.addEventListener("pointermove", (y) => {
    if (!Wt || !Yt || !Jt) return;
    const P = gn(y.clientX, y.clientY);
    P && Jn(Jt, P);
  }), V.domElement.addEventListener("pointerup", (y) => {
    if (!Wt || !Yt || !Jt || !Un) return;
    const P = Math.hypot(y.clientX - Un.x, y.clientY - Un.y);
    if (Yt = !1, P >= 12) {
      const R = gn(y.clientX, y.clientY);
      if (R) {
        const W = Jt;
        Jt = null, In(W, R), ke(!1);
      }
    }
  });
  function Ue(y, P = !0) {
    const R = Math.max(un, Math.min(0, y));
    it = R, kt.uniforms.uSeaLevel.value = R, dt.position.y = An(R), dt.visible = R > un + 1, e && (e.textContent = Ol(R)), P && n && (n.value = String(Math.round($o(R))));
    const W = Jo(R);
    W.id !== Ut && (Ut = W.id, a && (a.textContent = W.rangeLabel), l && (l.textContent = W.title), h && (h.textContent = W.desc)), oe && b && !b.hidden && Ds(E, oe, it, B);
  }
  function We(y) {
    q = y, r && (r.disabled = y), s && (s.disabled = !y);
  }
  function ti(y, P = !1) {
    const R = Dr[y];
    if (R) {
      G = y, pt.visible = y === "ew-profile";
      for (const W of d) {
        const Q = W.dataset.view === y;
        W.classList.toggle("active", Q), W.setAttribute("aria-pressed", String(Q));
      }
      if (P) {
        nt = null, Pt.position.set(...R.pos), vt.target.set(...R.target), Pt.fov = R.fov, Pt.updateProjectionMatrix(), vt.update();
        return;
      }
      nt = {
        startTime: performance.now(),
        duration: 850,
        fromPos: Pt.position.clone(),
        toPos: new U(...R.pos),
        fromTarget: vt.target.clone(),
        toTarget: new U(...R.target),
        fromFov: Pt.fov,
        toFov: R.fov
      };
    }
  }
  function Oi(y) {
    ot = !!y, kt.uniforms.uShowPlates.value = ot ? 1 : 0, Nt.visible = ot, u && (u.checked = ot), f && (f.hidden = !ot);
  }
  vt.addEventListener("start", () => {
    nt = null;
  }), n && n.addEventListener("input", () => {
    q && We(!1), Ue(Zo(Number(n.value)), !1);
  }), r && r.addEventListener("click", () => {
    it <= un + 5 && Ue(0, !0), We(!0);
  }), s && s.addEventListener("click", () => We(!1)), o && o.addEventListener("click", () => {
    We(!1), Ue(0, !0);
  });
  for (const y of d) y.addEventListener("click", () => ti(y.dataset.view, !1));
  u && u.addEventListener("change", () => Oi(u.checked));
  for (const y of document.querySelectorAll("[data-depth]"))
    y.addEventListener("click", () => {
      We(!1), Ue(Number(y.dataset.depth), !0);
    });
  v && v.addEventListener("click", () => ke(!Wt)), p && p.addEventListener("click", () => {
    ke(!1), In(Ko.a, Ko.b);
  }), c && c.addEventListener("click", () => Ge()), I && I.addEventListener("click", () => ke(!1)), window.addEventListener("keydown", (y) => {
    y.key === "Escape" && Wt && ke(!1);
  }), L && L.addEventListener("click", () => Ge());
  function Kr() {
    const y = i.clientWidth, P = Math.max(1, i.clientHeight);
    Pt.aspect = y / P, Pt.updateProjectionMatrix(), V.setSize(y, P), oe && b && !b.hidden && Ds(E, oe, it, B);
  }
  window.addEventListener("resize", Kr), Ue(0, !0), We(!1), Oi(!1), ti("overview", !0), t && (t.hidden = !0);
  let er = performance.now();
  const x = 56;
  function F(y) {
    requestAnimationFrame(F);
    const P = Math.min(0.1, (y - er) / 1e3);
    if (er = y, q) {
      const R = $o(it) + x * P;
      R >= 1e3 ? (Ue(un, !0), We(!1)) : Ue(Zo(R), !0);
    }
    if (nt) {
      const R = Math.min(1, (y - nt.startTime) / nt.duration), W = R < 0.5 ? 4 * R * R * R : 1 - Math.pow(-2 * R + 2, 3) / 2;
      Pt.position.lerpVectors(nt.fromPos, nt.toPos, W), vt.target.lerpVectors(nt.fromTarget, nt.toTarget, W), Pt.fov = nt.fromFov + (nt.toFov - nt.fromFov) * W, Pt.updateProjectionMatrix(), R >= 1 && (nt = null);
    }
    vt.update(), V.render(Tt, Pt);
  }
  requestAnimationFrame(F), window.__DRAIN_OCEAN__ = {
    isReady: () => !0,
    getState: () => ({
      seaLevel: it,
      view: G,
      isPlaying: q,
      showPlates: ot,
      drawMode: Wt,
      hasProfile: !!oe,
      profileKm: oe ? Math.round(oe.totalKm) : 0,
      minDepth: un,
      maxElev: mm,
      milestone: Jo(it)
    }),
    setSeaLevel: (y) => {
      We(!1), Ue(y, !0), V.render(Tt, Pt);
    },
    setView: (y, P = !0) => {
      ti(y, P), V.render(Tt, Pt);
    },
    setPlates: (y) => {
      Oi(y), V.render(Tt, Pt);
    },
    setProfile: (y, P) => {
      In(y, P), V.render(Tt, Pt);
    },
    clearProfile: () => {
      Ge(), V.render(Tt, Pt);
    }
  };
}
bm().catch((i) => {
  console.error(i);
  const t = document.getElementById("loading");
  t && (t.hidden = !1, t.textContent = "載入地形資料失敗：" + ((i == null ? void 0 : i.message) || String(i)));
});
