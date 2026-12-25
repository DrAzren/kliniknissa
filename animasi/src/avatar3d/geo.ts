// Teras geometri avatar 3D (semua bentuk dibina dengan kod, tiada model yang diimport):
//  - SDF (fungsi jarak bertanda) + surface nets  -> bentuk organik yang bercantum licin (kepala, tudung, baju, tangan)
//  - sweep (sapuan keratan sepanjang lengkung)    -> rambut, lengan, seluar, kening, tiub stetoskop
export type V3 = [number, number, number];
export type SDF = (x: number, y: number, z: number) => number;
export type MeshData = {pos: Float32Array; nor: Float32Array; col?: Float32Array; idx: Uint32Array};

/* ---------- vektor ---------- */
export const add = (a: V3, b: V3): V3 => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
export const sub = (a: V3, b: V3): V3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
export const mul = (a: V3, k: number): V3 => [a[0] * k, a[1] * k, a[2] * k];
export const dot = (a: V3, b: V3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
export const cross = (a: V3, b: V3): V3 => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
export const len = (a: V3) => Math.hypot(a[0], a[1], a[2]);
export const norm = (a: V3): V3 => {
  const l = len(a) || 1;
  return [a[0] / l, a[1] / l, a[2] / l];
};
export const mix = (a: number, b: number, t: number) => a + (b - a) * t;
export const mixV = (a: V3, b: V3, t: number): V3 => [mix(a[0], b[0], t), mix(a[1], b[1], t), mix(a[2], b[2], t)];
export const clamp01 = (x: number) => (x < 0 ? 0 : x > 1 ? 1 : x);
export const smooth = (a: number, b: number, x: number) => {
  const t = clamp01((x - a) / (b - a));
  return t * t * (3 - 2 * t);
};

/* ---------- gabungan ---------- */
export const smin = (a: number, b: number, k: number) => {
  if (k <= 0) return a < b ? a : b;
  const h = Math.max(k - Math.abs(a - b), 0) / k;
  return (a < b ? a : b) - h * h * k * 0.25;
};
export const smax = (a: number, b: number, k: number) => -smin(-a, -b, k);
export const union = (k: number, ...fs: SDF[]): SDF => (x, y, z) => {
  let d = fs[0](x, y, z);
  for (let i = 1; i < fs.length; i++) d = smin(d, fs[i](x, y, z), k);
  return d;
};
export const cut = (a: SDF, b: SDF, k = 0.02): SDF => (x, y, z) => smax(a(x, y, z), -b(x, y, z), k);
export const inter = (a: SDF, b: SDF, k = 0.02): SDF => (x, y, z) => smax(a(x, y, z), b(x, y, z), k);
export const offset = (a: SDF, r: number): SDF => (x, y, z) => a(x, y, z) - r;

/* ---------- bentuk asas ---------- */
/** Elipsoid (e = 2) atau superelipsoid (e > 2 = lebih kotak). */
export const ell = (c: V3, r: V3, e = 2): SDF => {
  const [cx, cy, cz] = c;
  const [rx, ry, rz] = r;
  const m = Math.min(rx, ry, rz);
  if (e === 2)
    return (x, y, z) => {
      const qx = (x - cx) / rx, qy = (y - cy) / ry, qz = (z - cz) / rz;
      const k0 = Math.sqrt(qx * qx + qy * qy + qz * qz);
      const ax = qx / rx, ay = qy / ry, az = qz / rz;
      const k1 = Math.sqrt(ax * ax + ay * ay + az * az);
      return k1 < 1e-9 ? -m : (k0 * (k0 - 1)) / k1;
    };
  return (x, y, z) => {
    const qx = Math.abs(x - cx) / rx, qy = Math.abs(y - cy) / ry, qz = Math.abs(z - cz) / rz;
    const s = qx ** e + qy ** e + qz ** e;
    const g = s ** (1 / e);
    if (g < 1e-4) return -m;
    const ax = qx ** (e - 1) / rx, ay = qy ** (e - 1) / ry, az = qz ** (e - 1) / rz;
    const gr = g ** (1 - e) * Math.sqrt(ax * ax + ay * ay + az * az);
    return (g - 1) / Math.max(gr, 1e-6);
  };
};

/** Kon bulat antara a (r1) dan b (r2). */
export const cone = (a: V3, b: V3, r1: number, r2: number): SDF => {
  const bx = b[0] - a[0], by = b[1] - a[1], bz = b[2] - a[2];
  const l2 = bx * bx + by * by + bz * bz;
  const rr = r1 - r2;
  const a2 = l2 - rr * rr;
  const il2 = 1 / l2;
  return (x, y, z) => {
    const px = x - a[0], py = y - a[1], pz = z - a[2];
    const yy = px * bx + py * by + pz * bz;
    const zz = yy - l2;
    const ux = px * l2 - bx * yy, uy = py * l2 - by * yy, uz = pz * l2 - bz * yy;
    const x2 = ux * ux + uy * uy + uz * uz;
    const y2 = yy * yy * l2, z2 = zz * zz * l2;
    const k = Math.sign(rr) * rr * rr * x2;
    if (Math.sign(zz) * a2 * z2 > k) return Math.sqrt(x2 + z2) * il2 - r2;
    if (Math.sign(yy) * a2 * y2 < k) return Math.sqrt(x2 + y2) * il2 - r1;
    return (Math.sqrt(x2 * a2 * il2) + yy * rr) * il2 - r1;
  };
};

export const box = (c: V3, h: V3, r: number): SDF => (x, y, z) => {
  const qx = Math.abs(x - c[0]) - h[0] + r, qy = Math.abs(y - c[1]) - h[1] + r, qz = Math.abs(z - c[2]) - h[2] + r;
  const ox = Math.max(qx, 0), oy = Math.max(qy, 0), oz = Math.max(qz, 0);
  return Math.sqrt(ox * ox + oy * oy + oz * oz) + Math.min(Math.max(qx, qy, qz), 0) - r;
};

/** Putar SDF pada titik c (sudut Euler radian, tertib X lalu Y lalu Z). */
export const rotated = (f: SDF, c: V3, e: V3): SDF => {
  const [cx, sx] = [Math.cos(-e[0]), Math.sin(-e[0])];
  const [cy, sy] = [Math.cos(-e[1]), Math.sin(-e[1])];
  const [cz, sz] = [Math.cos(-e[2]), Math.sin(-e[2])];
  return (x, y, z) => {
    let px = x - c[0], py = y - c[1], pz = z - c[2];
    let t = px * cz - py * sz;
    py = px * sz + py * cz;
    px = t;
    t = px * cy + pz * sy;
    pz = -px * sy + pz * cy;
    px = t;
    t = py * cx - pz * sx;
    pz = py * sx + pz * cx;
    py = t;
    return f(px + c[0], py + c[1], pz + c[2]);
  };
};
export const mirrorX = (f: SDF): SDF => (x, y, z) => f(Math.abs(x), y, z);

export const grad = (f: SDF, x: number, y: number, z: number, e = 0.004): V3 => [
  f(x + e, y, z) - f(x - e, y, z),
  f(x, y + e, z) - f(x, y - e, z),
  f(x, y, z + e) - f(x, y, z - e),
];
export const normalAt = (f: SDF, p: V3, e = 0.004): V3 => norm(grad(f, p[0], p[1], p[2], e));

/** Jejak sinar dari o ke arah d (d dinormalkan). Pulangkan jarak, atau -1 jika terlepas. */
export const trace = (f: SDF, o: V3, d: V3, max = 6): number => {
  let t = 0;
  for (let i = 0; i < 90; i++) {
    const h = f(o[0] + d[0] * t, o[1] + d[1] * t, o[2] + d[2] * t);
    if (h < 0.0006) return t;
    t += h * 0.8;
    if (t > max) break;
  }
  return -1;
};

/* ---------- surface nets ---------- */
export type VertexColor = (p: V3, n: V3) => V3;
export const surfaceNets = (f: SDF, lo: V3, hi: V3, cell: number, color?: VertexColor, nEps = 0.006): MeshData => {
  const nx = Math.ceil((hi[0] - lo[0]) / cell) + 1;
  const ny = Math.ceil((hi[1] - lo[1]) / cell) + 1;
  const nz = Math.ceil((hi[2] - lo[2]) / cell) + 1;
  const val = new Float32Array(nx * ny * nz);
  const at = (i: number, j: number, k: number) => i + nx * (j + ny * k);
  // Langkau blok yang jauh dari permukaan
  const B = 4;
  const reach = cell * B * 0.87 * 1.7 + cell;
  for (let k0 = 0; k0 < nz; k0 += B)
    for (let j0 = 0; j0 < ny; j0 += B)
      for (let i0 = 0; i0 < nx; i0 += B) {
        const h = (B - 1) / 2;
        const d = f(lo[0] + (i0 + h) * cell, lo[1] + (j0 + h) * cell, lo[2] + (k0 + h) * cell);
        const far = Math.abs(d) > reach;
        for (let k = k0; k < Math.min(k0 + B, nz); k++)
          for (let j = j0; j < Math.min(j0 + B, ny); j++)
            for (let i = i0; i < Math.min(i0 + B, nx); i++)
              val[at(i, j, k)] = far ? d : f(lo[0] + i * cell, lo[1] + j * cell, lo[2] + k * cell);
      }
  const cellIdx = new Int32Array(nx * ny * nz).fill(-1);
  const pos: number[] = [];
  const nor: number[] = [];
  const col: number[] = [];
  const c8 = [0, 1, nx, nx + 1, nx * ny, nx * ny + 1, nx * ny + nx, nx * ny + nx + 1];
  const E = [[0, 1], [2, 3], [4, 5], [6, 7], [0, 2], [1, 3], [4, 6], [5, 7], [0, 4], [1, 5], [2, 6], [3, 7]];
  let count = 0;
  for (let k = 0; k < nz - 1; k++)
    for (let j = 0; j < ny - 1; j++)
      for (let i = 0; i < nx - 1; i++) {
        const o = at(i, j, k);
        let mask = 0;
        for (let q = 0; q < 8; q++) if (val[o + c8[q]] < 0) mask |= 1 << q;
        if (mask === 0 || mask === 255) continue;
        let sx = 0, sy = 0, sz = 0, n = 0;
        for (const [a, b] of E) {
          const va = val[o + c8[a]], vb = val[o + c8[b]];
          if (va < 0 === vb < 0) continue;
          const t = va / (va - vb);
          sx += mix(a & 1, b & 1, t);
          sy += mix((a >> 1) & 1, (b >> 1) & 1, t);
          sz += mix((a >> 2) & 1, (b >> 2) & 1, t);
          n++;
        }
        let x = lo[0] + (i + sx / n) * cell, y = lo[1] + (j + sy / n) * cell, z = lo[2] + (k + sz / n) * cell;
        // Tarik titik tepat ke permukaan (Newton)
        for (let it = 0; it < 2; it++) {
          const d = f(x, y, z);
          const g = grad(f, x, y, z, 0.003);
          const g2 = (g[0] * g[0] + g[1] * g[1] + g[2] * g[2]) / (0.006 * 0.006);
          if (g2 < 0.05) break;
          const s = Math.max(-cell, Math.min(cell, d)) / g2 / 0.006;
          x -= g[0] * s;
          y -= g[1] * s;
          z -= g[2] * s;
        }
        const nn = normalAt(f, [x, y, z], nEps);
        pos.push(x, y, z);
        nor.push(nn[0], nn[1], nn[2]);
        if (color) col.push(...color([x, y, z], nn));
        cellIdx[o] = count++;
      }
  const idx: number[] = [];
  const quad = (a: number, b: number, c: number, d: number, flip: boolean) => {
    if (a < 0 || b < 0 || c < 0 || d < 0) return;
    if (flip) idx.push(a, b, c, a, c, d);
    else idx.push(a, c, b, a, d, c);
  };
  for (let k = 1; k < nz - 1; k++)
    for (let j = 1; j < ny - 1; j++)
      for (let i = 1; i < nx - 1; i++) {
        const o = at(i, j, k);
        const s = val[o] < 0;
        if (s !== val[o + 1] < 0) quad(cellIdx[o], cellIdx[at(i, j - 1, k)], cellIdx[at(i, j - 1, k - 1)], cellIdx[at(i, j, k - 1)], s);
        if (s !== val[at(i, j + 1, k)] < 0) quad(cellIdx[o], cellIdx[at(i, j, k - 1)], cellIdx[at(i - 1, j, k - 1)], cellIdx[at(i - 1, j, k)], s);
        if (s !== val[at(i, j, k + 1)] < 0) quad(cellIdx[o], cellIdx[at(i - 1, j, k)], cellIdx[at(i - 1, j - 1, k)], cellIdx[at(i, j - 1, k)], s);
      }
  return {pos: new Float32Array(pos), nor: new Float32Array(nor), col: color ? new Float32Array(col) : undefined, idx: new Uint32Array(idx)};
};

/** Bayang sentuhan (ambient occlusion) dari SDF: 1 = terbuka, 0 = tersorok. */
export const occlusion = (f: SDF, p: V3, n: V3, reach = 0.5): number => {
  let o = 0;
  let w = 1;
  for (let i = 1; i <= 5; i++) {
    const h = (reach * i * i) / 25 + 0.015;
    o += Math.max(0, h - f(p[0] + n[0] * h, p[1] + n[1] * h, p[2] + n[2] * h)) * (w / h);
    w *= 0.78;
  }
  return clamp01(1 - o * 0.3);
};

/* ---------- lengkung & sweep ---------- */
export const catmull = (pts: V3[], n: number): V3[] => {
  const out: V3[] = [];
  const m = pts.length - 1;
  for (let i = 0; i < n; i++) {
    const u = (i / (n - 1)) * m;
    const k = Math.min(m - 1, Math.floor(u));
    const t = u - k;
    const p0 = pts[Math.max(0, k - 1)], p1 = pts[k], p2 = pts[k + 1], p3 = pts[Math.min(m, k + 2)];
    const q = (a: number, b: number, c: number, d: number) =>
      0.5 * (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t * t + (3 * b - a - 3 * c + d) * t * t * t);
    out.push([q(p0[0], p1[0], p2[0], p3[0]), q(p0[1], p1[1], p2[1], p3[1]), q(p0[2], p1[2], p2[2], p3[2])]);
  }
  return out;
};

export type SweepOpts = {
  segs?: number;
  /** separuh lebar & separuh tebal di setiap titik */
  size: (t: number, i: number) => [number, number];
  /** arah "luar" di setiap titik; tanpa ini guna bingkai angkutan selari */
  up?: V3[] | V3;
  /** faktor tebal bahagian dalam (rambut: 0.35 = bawahnya leper) */
  under?: number;
  closed?: boolean;
  caps?: boolean;
  color?: (t: number, a: number) => V3;
  /** ubah jejari ikut sudut & panjang (lipatan kain, dsb.) */
  ripple?: (t: number, a: number) => number;
};
export const sweep = (pts: V3[], o: SweepOpts): MeshData => {
  const n = pts.length;
  const segs = o.segs ?? 12;
  const T: V3[] = pts.map((_, i) => {
    const a = o.closed ? pts[(i - 1 + n) % n] : pts[Math.max(0, i - 1)];
    const b = o.closed ? pts[(i + 1) % n] : pts[Math.min(n - 1, i + 1)];
    return norm(sub(b, a));
  });
  const ups: V3[] = [];
  let u: V3 = Array.isArray(o.up) && typeof (o.up as V3)[0] === 'number' ? (o.up as V3) : Math.abs(T[0][1]) > 0.9 ? [0, 0, 1] : [0, 1, 0];
  for (let i = 0; i < n; i++) {
    if (o.up && Array.isArray(o.up[0])) u = (o.up as V3[])[i];
    const v = sub(u, mul(T[i], dot(u, T[i])));
    u = norm(v);
    ups.push(u);
  }
  const rings = n;
  const extra = o.caps && !o.closed ? 2 * (segs + 1) : 0;
  const pos = new Float32Array((rings * segs + extra) * 3);
  const nor = new Float32Array((rings * segs + extra) * 3);
  const col = o.color ? new Float32Array((rings * segs + extra) * 3) : undefined;
  const under = o.under ?? 1;
  let p = 0;
  for (let i = 0; i < rings; i++) {
    const t = i / (o.closed ? rings : rings - 1);
    const [w, h] = o.size(t, i);
    const N = ups[i];
    const S = cross(T[i], N);
    for (let j = 0; j < segs; j++) {
      const a = (j / segs) * Math.PI * 2;
      const r = o.ripple ? o.ripple(t, a) : 1;
      const ca = Math.cos(a), sa = Math.sin(a);
      const hh = sa < 0 ? h * under : h;
      for (let q = 0; q < 3; q++) {
        pos[p + q] = pts[i][q] + (S[q] * ca * w + N[q] * sa * hh) * r;
        nor[p + q] = S[q] * ca * Math.max(hh, 1e-4) + N[q] * sa * Math.max(w, 1e-4);
      }
      const l = Math.hypot(nor[p], nor[p + 1], nor[p + 2]) || 1;
      nor[p] /= l;
      nor[p + 1] /= l;
      nor[p + 2] /= l;
      if (col) col.set(o.color!(t, a), p);
      p += 3;
    }
  }
  const idx: number[] = [];
  const last = o.closed ? rings : rings - 1;
  for (let i = 0; i < last; i++)
    for (let j = 0; j < segs; j++) {
      const a = i * segs + j, b = i * segs + ((j + 1) % segs);
      const c = ((i + 1) % rings) * segs + j, d = ((i + 1) % rings) * segs + ((j + 1) % segs);
      idx.push(a, c, b, b, c, d);
    }
  if (extra) {
    for (const end of [0, 1]) {
      const c = rings * segs + end * (segs + 1);
      const ring = end ? (rings - 1) * segs : 0;
      const nn = end ? T[n - 1] : mul(T[0], -1);
      pos.set(pts[end ? n - 1 : 0], c * 3);
      nor.set(nn, c * 3);
      if (col) col.set(o.color!(end, 0), c * 3);
      for (let j = 0; j < segs; j++) {
        const v = c + 1 + j;
        pos.set(pos.subarray((ring + j) * 3, (ring + j) * 3 + 3), v * 3);
        nor.set(nn, v * 3);
        if (col) col.set(col.subarray((ring + j) * 3, (ring + j) * 3 + 3), v * 3);
        const w = c + 1 + ((j + 1) % segs);
        if (end) idx.push(c, w, v);
        else idx.push(c, v, w);
      }
    }
  }
  return {pos, nor, col, idx: new Uint32Array(idx)};
};

export const mergeMesh = (ms: MeshData[]): MeshData => {
  const nv = ms.reduce((a, m) => a + m.pos.length, 0);
  const ni = ms.reduce((a, m) => a + m.idx.length, 0);
  const hasCol = ms.some((m) => m.col);
  const pos = new Float32Array(nv), nor = new Float32Array(nv), idx = new Uint32Array(ni);
  const col = hasCol ? new Float32Array(nv).fill(1) : undefined;
  let v = 0, q = 0;
  for (const m of ms) {
    pos.set(m.pos, v);
    nor.set(m.nor, v);
    if (m.col && col) col.set(m.col, v);
    for (let i = 0; i < m.idx.length; i++) idx[q + i] = m.idx[i] + v / 3;
    v += m.pos.length;
    q += m.idx.length;
  }
  return {pos, nor, col, idx};
};
