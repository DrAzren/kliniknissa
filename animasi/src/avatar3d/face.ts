// Muka boleh gerak: mata, kelopak, kening, mulut berongga (gigi + lidah), cermin mata, misai.
// Semua bentuk dikira semula setiap bingkai di atas FaceMap, jadi ia ikut lengkung muka dari sudut mana pun.
import * as THREE from 'three';
import {catmull, MeshData, mix, smooth, sweep, V3} from './geo';
import {FaceMap, HeadShape} from './head';
import {toGeo} from './three-util';

export type FaceParams = {
  /** bukaan mata [kiri, kanan penonton]: 0 tutup, 1 biasa, 1.25 terbeliak */
  open: [number, number];
  /** bentuk mata tertutup: +1 = ^ ^ (gembira), -1 = tenang */
  arc: number;
  /** kelopak atas turun 0..1 (letih) dan senget (+ sedih, - marah) */
  lid: number;
  lidTilt: number;
  squint: number;
  gaze: [number, number];
  browY: number;
  /** + = hujung dalam naik (sedih/risau), - = turun (marah) */
  browTilt: number;
  browArch: number;
  /** beza tinggi kening kanan (rasa ingin tahu) */
  browAsym: number;
  /** mulut: separuh lebar, bukaan atas, bukaan bawah, lengkung (+ senyum), bulat */
  mW: number;
  mU: number;
  mL: number;
  mC: number;
  round: number;
  mX: number;
  smile: number;
};
export const NEUTRAL: FaceParams = {
  open: [1, 1], arc: 1, lid: 0, lidTilt: 0, squint: 0, gaze: [0, 0], browY: 0, browTilt: 0, browArch: 1, browAsym: 0,
  mW: 0.27, mU: 0, mL: 0, mC: 0.075, round: 0, mX: 0, smile: 0.15,
};

export type FaceStyle = {
  skin: string;
  brow: string;
  browThick?: number;
  lash?: boolean;
  lip?: string;
  /** warna iris; tanpa ini mata hitam-coklat biasa */
  iris?: string;
  /** bibir berwarna juga ketika mulut tertutup */
  lips?: boolean;
  glasses?: 'round' | 'square' | null;
  glassesColor?: string;
  /** tangkai pendek yang berakhir di bawah tudung */
  glassesTucked?: boolean;
  moustache?: string | null;
};

/** Jejaring yang bucunya dikemas kini setiap bingkai. */
export class Dyn {
  mesh: THREE.Mesh;
  private p: THREE.BufferAttribute;
  private n: THREE.BufferAttribute;
  constructor(m: MeshData, mat: THREE.Material) {
    const g = toGeo(m);
    this.p = g.getAttribute('position') as THREE.BufferAttribute;
    this.n = g.getAttribute('normal') as THREE.BufferAttribute;
    this.p.setUsage(THREE.DynamicDrawUsage);
    this.n.setUsage(THREE.DynamicDrawUsage);
    this.mesh = new THREE.Mesh(g, mat);
    this.mesh.frustumCulled = false;
  }
  set(m: MeshData) {
    (this.p.array as Float32Array).set(m.pos);
    (this.n.array as Float32Array).set(m.nor);
    this.p.needsUpdate = true;
    this.n.needsUpdate = true;
  }
}

/** Grid s ∈ [-1,1] × t ∈ [0,1] di atas muka. */
const NS = 21, NT = 9;
const gridIdx = (() => {
  const a: number[] = [];
  for (let j = 0; j < NT - 1; j++)
    for (let i = 0; i < NS - 1; i++) {
      const o = j * NS + i;
      a.push(o, o + 1, o + NS, o + 1, o + NS + 1, o + NS);
    }
  return new Uint32Array(a);
})();

export const outline = (f: FaceParams, s: number, mouthY: number): {x: number; top: number; bot: number} => {
  const a = Math.abs(s);
  const n = mix(2.6, 2, f.round);
  const k = Math.pow(Math.max(0, 1 - Math.pow(a, n)), mix(0.62, 0.5, f.round));
  const c = f.mC * (a * a - 0.4) + mouthY;
  return {x: f.mX + s * f.mW, top: c + f.mU * k, bot: c - f.mL * k};
};

export class FaceRig {
  group = new THREE.Group();
  private eyes: Dyn[] = [];
  private shine: Dyn[] = [];
  private brows: Dyn[] = [];
  private lashes: Dyn[] = [];
  private line: Dyn;
  private rim: Dyn;
  private mask: Dyn;
  private cavity: THREE.Mesh;
  private teeth: Dyn;
  private tongue: THREE.Mesh;
  private lash: boolean;
  private browT: number;
  private iris: THREE.Color | null;
  private lips: Dyn[] = [];
  private fullLips: boolean;

  constructor(private map: FaceMap, private h: HeadShape, st: FaceStyle, ref: number) {
    this.iris = st.iris ? new THREE.Color(st.iris) : null;
    this.fullLips = !!st.lips;
    const eyeMat = new THREE.MeshStandardMaterial({color: this.iris ? '#ffffff' : '#1a1110', roughness: 0.16, vertexColors: true});
    const white = new THREE.MeshBasicMaterial({color: '#ffffff'});
    const browMat = new THREE.MeshStandardMaterial({color: st.brow, roughness: 0.6});
    const dark = new THREE.MeshStandardMaterial({color: '#4a1f1c', roughness: 0.7});
    const skin = new THREE.Color(st.skin);
    const lip = st.lip ? new THREE.Color(st.lip) : skin.clone().multiply(new THREE.Color(0.82, 0.6, 0.56));
    this.lash = !!st.lash;
    this.browT = st.browThick ?? 1;
    const N = NEUTRAL;
    for (const s of [-1, 1]) {
      const e = new Dyn(this.eyeGeo(N, s, 0), eyeMat);
      this.eyes.push(e);
      this.group.add(e.mesh);
      const w = new Dyn(this.shineGeo(N, s), white);
      w.mesh.renderOrder = 2;
      this.shine.push(w);
      this.group.add(w.mesh);
      const b = new Dyn(this.browGeo(N, s), browMat);
      b.mesh.castShadow = false;
      this.brows.push(b);
      this.group.add(b.mesh);
      if (this.lash) {
        const l = new Dyn(this.lashGeo(N, s), new THREE.MeshStandardMaterial({color: '#1a1110', roughness: 0.5}));
        this.lashes.push(l);
        this.group.add(l.mesh);
      }
    }
    // Mulut: topeng stensil menebuk permukaan muka, kemudian rongga, lidah dan gigi dilukis di dalamnya
    const st0 = {stencilWrite: true, stencilRef: ref, stencilFunc: THREE.EqualStencilFunc} as const;
    this.mask = new Dyn(this.mouthGeo(N), new THREE.MeshBasicMaterial({colorWrite: false, depthWrite: false, stencilWrite: true, stencilRef: ref, stencilFunc: THREE.AlwaysStencilFunc, stencilZPass: THREE.ReplaceStencilOp}));
    this.mask.mesh.renderOrder = 10;
    this.cavity = new THREE.Mesh(new THREE.PlaneGeometry(2, 1.6), new THREE.MeshBasicMaterial({color: '#4a0d12', depthTest: false, depthWrite: false, ...st0}));
    this.cavity.renderOrder = 11;
    this.cavity.frustumCulled = false;
    this.tongue = new THREE.Mesh(new THREE.SphereGeometry(1, 24, 16), new THREE.MeshStandardMaterial({color: '#e2564f', roughness: 0.4, depthTest: false, depthWrite: false, ...st0}));
    this.tongue.renderOrder = 12;
    this.teeth = new Dyn(this.teethGeo(N), new THREE.MeshStandardMaterial({color: '#fffaf2', roughness: 0.3, emissive: '#6b625c', depthTest: false, depthWrite: false, ...st0}));
    this.teeth.mesh.renderOrder = 13;
    this.rim = new Dyn(this.rimGeo(N), new THREE.MeshStandardMaterial({color: lip, roughness: 0.5}));
    this.rim.mesh.renderOrder = 14;
    this.line = new Dyn(this.lineGeo(N), dark);
    this.line.mesh.renderOrder = 14;
    this.group.add(this.mask.mesh, this.cavity, this.tongue, this.teeth.mesh, this.rim.mesh, this.line.mesh);
    if (st.lips)
      for (const s of [1, -1] as const) {
        const m = new Dyn(this.lipGeo(N, s), new THREE.MeshStandardMaterial({color: s > 0 ? lip.clone().multiplyScalar(0.86) : lip, roughness: 0.42}));
        m.mesh.renderOrder = 13;
        this.lips.push(m);
        this.group.add(m.mesh);
      }
    if (st.glasses) this.group.add(this.buildGlasses(st.glasses, st.glassesColor ?? '#3b3a42', !!st.glassesTucked));
    if (st.moustache) this.group.add(this.buildMoustache(st.moustache));
  }

  /** Permukaan selepas rahang turun. */
  private P(x: number, y: number, off: number, jaw = 0): V3 {
    const y0 = jaw ? y + jaw * jawWeight(y, this.h.mouthY) : y;
    const p = this.map.at(x, y0, off);
    return [p[0], p[1] + (y - y0), p[2]];
  }

  /* ---------- mata ---------- */
  private lidShape(f: FaceParams, side: number, s: number) {
    const {eyeW, eyeH} = this.h;
    const o = f.open[side < 0 ? 0 : 1];
    const e = Math.max(0, Math.min(1, o));
    const w = mix(eyeW * 1.45, eyeW * mix(1, 1.08, Math.max(0, o - 1) * 4), e);
    const hh = eyeH * Math.max(1, o);
    const k = Math.sqrt(Math.max(0, 1 - Math.pow(Math.abs(s), 2.2)));
    const arcY = f.arc * 0.1 * (0.55 - s * s);
    const th = 0.03 * Math.pow(Math.max(0, 1 - s * s), 0.4) + 0.004;
    const out = s * side; // +1 = hujung luar
    let top = hh * k;
    let bot = -hh * k;
    top = Math.min(top, hh * (1 - 1.7 * f.lid) - f.lidTilt * out * hh * 0.55 + (f.lidTilt ? -Math.abs(f.lidTilt) * hh * 0.28 : 0) + (f.lid || f.lidTilt ? 0 : hh));
    bot = Math.max(bot, -hh * (1 - 1.5 * f.squint) - (f.squint ? 0 : hh) - s * s * hh * 0.18);
    if (top < bot + 0.02) top = bot + 0.02;
    const q = Math.pow(e, 0.8);
    return {x: s * w, top: mix(arcY + th, top, q), bot: mix(arcY - th, bot, q), e: q};
  }
  private eyeGeo(f: FaceParams, side: number, _: number): MeshData {
    const pos = new Float32Array(NS * NT * 3), nor = new Float32Array(NS * NT * 3), col = new Float32Array(NS * NT * 3);
    const cx = side * this.h.eyeX + f.gaze[0], cy = f.gaze[1];
    let p = 0;
    for (let j = 0; j < NT; j++)
      for (let i = 0; i < NS; i++) {
        const s0 = (i / (NS - 1)) * 2 - 1;
        const s = Math.sin((s0 * Math.PI) / 2);
        const t = j / (NT - 1);
        const L = this.lidShape(f, side, s);
        const y = mix(L.bot, L.top, t);
        const u = s, v = t * 2 - 1;
        const r2 = Math.min(1, u * u + v * v * (1 - u * u));
        const bulge = 0.012 + 0.05 * Math.sqrt(Math.max(0, 1 - r2)) * mix(0.4, 1, L.e);
        const q = this.map.at(cx + L.x, cy + y, bulge);
        const n = this.map.normal(cx + L.x, cy + y);
        const nx = n[0] + u * 0.75, ny = n[1] + v * 0.65, nz = n[2];
        const l = Math.hypot(nx, ny, nz);
        pos.set(q, p);
        nor.set([nx / l, ny / l, nz / l], p);
        if (this.iris) {
          // iris coklat: anak mata gelap di tengah, cincin gelap di tepi, lebih cerah di bawah
          const ex = L.x / (this.h.eyeW * 1.0), ey = y / (this.h.eyeH * 1.0);
          const rr = Math.hypot(ex, ey);
          const g = smooth(0.34, 0.56, rr) * smooth(1.02, 0.78, rr) * mix(0.4, 1.15, smooth(0.5, -0.6, ey)) * L.e;
          const I = this.iris;
          col.set([mix(0.012, I.r, g), mix(0.007, I.g, g), mix(0.006, I.b, g)], p);
        } else {
          const b = smooth(0.45, 0, t) * L.e; // bawah mata coklat lembut
          col.set([1 + b * 2.4, 1 + b * 1.3, 1 + b * 0.9], p);
        }
        p += 3;
      }
    return {pos, nor, col, idx: gridIdx};
  }
  private shineGeo(f: FaceParams, side: number): MeshData {
    const seg = 14;
    const spots: [number, number, number][] = [[-0.04, 0.085, 0.036], [0.038, -0.07, 0.016]];
    const pos: number[] = [], nor: number[] = [], idx: number[] = [];
    const cx = side * this.h.eyeX + f.gaze[0], cy = f.gaze[1];
    for (const [dx, dy, r0] of spots) {
      const L = this.lidShape(f, side, dx / this.h.eyeW);
      const y = dy * Math.min(1.1, Math.max(0.2, L.e)) * (this.h.eyeH / 0.19);
      const fit = Math.min(L.top - y, y - L.bot);
      const r = L.e < 0.35 ? 0 : Math.max(0, Math.min(r0, fit * 0.9));
      const c = pos.length / 3;
      const q = this.map.at(cx + dx, cy + y, 0.071);
      const n = this.map.normal(cx + dx, cy + y);
      pos.push(...q);
      nor.push(...n);
      for (let i = 0; i < seg; i++) {
        const a = (i / seg) * Math.PI * 2;
        pos.push(...this.map.at(cx + dx + Math.cos(a) * r, cy + y + Math.sin(a) * r * 1.15, 0.064));
        nor.push(...n);
        idx.push(c, c + 1 + i, c + 1 + ((i + 1) % seg));
      }
    }
    return {pos: new Float32Array(pos), nor: new Float32Array(nor), idx: new Uint32Array(idx)};
  }
  private lashGeo(f: FaceParams, side: number): MeshData {
    const cx = side * this.h.eyeX + f.gaze[0], cy = f.gaze[1];
    const pts: V3[] = [];
    for (let i = 0; i < 9; i++) {
      const s = mix(-0.55, 0.96, i / 8) * side;
      const L = this.lidShape(f, side, s);
      pts.push(this.map.at(cx + L.x, cy + mix(L.top, (L.top + L.bot) / 2, L.e < 0.3 ? 0.5 : 0) + 0.004, 0.035));
    }
    const L = this.lidShape(f, side, 0.96 * side);
    const up = L.e > 0.4 ? 0.075 : f.arc > 0 ? -0.05 : 0.02;
    pts.push(this.map.at(cx + L.x + side * 0.045, cy + L.top + up * 0.6, 0.035));
    pts.push(this.map.at(cx + L.x + side * 0.095, cy + L.top + up, 0.03));
    return sweep(pts, {segs: 6, up: [0, 0, 1], size: (t) => [mix(0.012, 0.027, smooth(0, 0.6, t)) * (t > 0.99 ? 0.15 : 1), 0.02]});
  }

  /* ---------- kening ---------- */
  private browGeo(f: FaceParams, side: number): MeshData {
    const {eyeX, browY} = this.h;
    const y0 = browY + f.browY + (side > 0 ? f.browAsym : -f.browAsym * 0.35);
    const pts: V3[] = [];
    for (let i = 0; i < 11; i++) {
      const s = i / 10;
      const x = side * (eyeX - 0.13 + s * 0.47);
      const y = y0 + f.browArch * 0.075 * (1 - Math.pow(s * 2 - 0.9, 2)) + f.browTilt * mix(0.16, -0.08, s) - 0.02 * s;
      pts.push(this.map.at(x, y, 0.02));
    }
    const T = this.browT;
    return sweep(pts, {
      segs: 8,
      up: [0, 0, 1],
      caps: true,
      size: (t) => {
        const k = Math.min(Math.sqrt(smooth(0, 0.16, t + 0.02)), mix(1, 0.42, smooth(0.45, 1, t))) * Math.sqrt(1 - Math.pow(Math.max(0, t - 0.93) / 0.075, 2) * 0.75);
        return [0.066 * k * T, 0.045 * k];
      },
    });
  }

  /* ---------- mulut ---------- */
  private mouthGeo(f: FaceParams): MeshData {
    const pos = new Float32Array(NS * NT * 3), nor = new Float32Array(NS * NT * 3);
    let p = 0;
    for (let j = 0; j < NT; j++)
      for (let i = 0; i < NS; i++) {
        const s = Math.sin((((i / (NS - 1)) * 2 - 1) * Math.PI) / 2);
        const o = outline(f, s, this.h.mouthY);
        pos.set(this.P(o.x, mix(o.bot, o.top, j / (NT - 1)), 0.012, f.mL * JAW), p);
        nor.set([0, 0, 1], p);
        p += 3;
      }
    return {pos, nor, idx: gridIdx};
  }
  private rimGeo(f: FaceParams): MeshData {
    const n = 44;
    const pts: V3[] = [];
    for (let i = 0; i < n; i++) {
      const a = (i / n) * Math.PI * 2;
      const s = Math.cos(a);
      const o = outline(f, s, this.h.mouthY);
      pts.push(this.P(o.x, Math.sin(a) >= 0 ? o.top : o.bot, 0.008, f.mL * JAW));
    }
    return sweep(pts, {segs: 7, closed: true, up: [0, 0, 1], size: (t) => {
      const sn = Math.sin(t * Math.PI * 2);
      const low = Math.max(0, -sn);
      // bibir berwarna: nipis di hujung, penuh di bawah
      const q = this.fullLips ? mix(0.5, 1, Math.pow(Math.abs(sn), 0.6)) : 1;
      return [(0.02 + low * 0.012) * q, (0.018 + low * 0.008) * q];
    }});
  }
  private lineGeo(f: FaceParams): MeshData {
    const pts: V3[] = [];
    for (let i = 0; i < 17; i++) {
      const o = outline({...f, mU: 0, mL: 0}, (i / 8 - 1), this.h.mouthY);
      pts.push(this.P(o.x, (o.top + o.bot) / 2, 0.006, 0));
    }
    return sweep(pts, {segs: 7, up: [0, 0, 1], caps: true, size: (t) => {
      const k = Math.pow(Math.max(0, 1 - Math.pow(Math.abs(t * 2 - 1), 3)), 0.5) * 0.75 + 0.25;
      return [0.021 * k, 0.016 * k];
    }});
  }
  /** Bibir ketika mulut tertutup: 1 = atas (nipis), -1 = bawah (penuh). */
  private lipGeo(f: FaceParams, side: 1 | -1): MeshData {
    const pts: V3[] = [];
    const n = 21;
    const T = side > 0 ? 0.027 : 0.036;
    const k = (s: number) => Math.pow(Math.max(0, 1 - Math.pow(Math.abs(s), side > 0 ? 2.2 : 2.6)), 0.75);
    for (let i = 0; i < n; i++) {
      const s = (i / (n - 1)) * 2 - 1;
      const o = outline({...f, mU: 0, mL: 0}, s * 0.94, this.h.mouthY);
      // lekuk kecil di tengah bibir atas
      const dip = side > 0 ? 0.35 * Math.exp(-((s / 0.16) ** 2)) : 0;
      pts.push(this.P(o.x, o.top + side * T * k(s) * (0.82 - dip * 0.4), 0.0, 0));
    }
    return sweep(pts, {segs: 8, up: [0, 0, 1], caps: true, size: (t) => {
      const q = k(t * 2 - 1);
      return [T * q + 0.003, 0.03 * q + 0.004];
    }});
  }
  private teethGeo(f: FaceParams): MeshData {
    const pos = new Float32Array(NS * NT * 3), nor = new Float32Array(NS * NT * 3);
    let p = 0;
    const H = Math.min(0.1, (f.mU + f.mL) * 0.42);
    for (let j = 0; j < NT; j++)
      for (let i = 0; i < NS; i++) {
        const s = (i / (NS - 1)) * 2 - 1;
        const o = outline(f, s * 0.96, this.h.mouthY);
        const t = j / (NT - 1);
        const top = o.top + 0.05;
        const bot = o.top - H * (1 - 0.35 * s * s);
        const y = mix(bot, top, t);
        const z = this.map.depth(o.x, this.h.mouthY) - 0.05 - 0.25 * s * s * f.mW;
        pos.set([o.x, y, z], p);
        nor.set([s * 0.5, mix(-0.25, 0.1, t), 0.85], p);
        p += 3;
      }
    return {pos, nor, idx: gridIdx};
  }

  update(f: FaceParams) {
    [-1, 1].forEach((s, i) => {
      this.eyes[i].set(this.eyeGeo(f, s, 0));
      this.shine[i].set(this.shineGeo(f, s));
      this.brows[i].set(this.browGeo(f, s));
      if (this.lash) this.lashes[i].set(this.lashGeo(f, s));
    });
    const open = f.mU + f.mL > 0.03;
    this.line.mesh.visible = !open;
    this.lips.forEach((m, i) => {
      m.mesh.visible = !open;
      if (!open) m.set(this.lipGeo(f, i ? -1 : 1));
    });
    for (const m of [this.mask.mesh, this.cavity, this.tongue, this.teeth.mesh, this.rim.mesh]) m.visible = open;
    if (!open) {
      this.line.set(this.lineGeo(f));
      return;
    }
    this.mask.set(this.mouthGeo(f));
    this.rim.set(this.rimGeo(f));
    this.teeth.set(this.teethGeo(f));
    const c = outline(f, 0, this.h.mouthY);
    const z = this.map.depth(f.mX, this.h.mouthY);
    this.cavity.position.set(f.mX, this.h.mouthY - 0.1, z - 0.25);
    this.tongue.position.set(f.mX, c.bot + 0.01 - f.mL * 0.1, z - 0.2);
    this.tongue.scale.set(f.mW * 0.66, Math.min(0.13, f.mL * 0.52) + 0.012, 0.16);
    this.teeth.mesh.visible = f.round < 0.6 && f.mU + f.mL > 0.06;
  }

  /* ---------- aksesori ---------- */
  private buildGlasses(kind: 'round' | 'square', color: string, tucked: boolean): THREE.Group {
    const g = new THREE.Group();
    const metal = new THREE.MeshStandardMaterial({color, roughness: 0.28, metalness: 0.75, envMapIntensity: 1.6});
    const lens = new THREE.MeshPhysicalMaterial({color: '#ffffff', transparent: true, opacity: 0.1, roughness: 0.04, depthWrite: false});
    const glint = new THREE.MeshBasicMaterial({color: '#ffffff', transparent: true, opacity: 0.2, depthWrite: false});
    const R = kind === 'round' ? 0.375 : 0.36;
    const cx = kind === 'round' ? 0.5 : 0.47;
    const z0 = this.map.depth(0, 0) + 0.15;
    const yaw = 0.2;
    const ring = (side: number): V3[] => {
      const o: V3[] = [];
      for (let i = 0; i < 48; i++) {
        const a = (i / 48) * Math.PI * 2;
        const n = kind === 'round' ? 2 : 3.6;
        const ca = Math.cos(a), sa = Math.sin(a);
        const k = 1 / Math.pow(Math.pow(Math.abs(ca), n) + Math.pow(Math.abs(sa), n), 1 / n);
        const x = ca * k * R, y = sa * k * R * (kind === 'round' ? 1 : 0.8);
        o.push([side * (cx + x * Math.cos(yaw)), y - 0.01, z0 - (cx + x) * Math.sin(yaw) * 0.9]);
      }
      return o;
    };
    const put = (m: MeshData, mat: THREE.Material, cast = true) => {
      const o = new THREE.Mesh(toGeo(m), mat);
      o.castShadow = cast;
      g.add(o);
      return o;
    };
    for (const s of [-1, 1]) {
      const pts = ring(s);
      put(sweep(pts, {segs: 8, closed: true, up: [0, 0, 1], size: () => [0.021, 0.021]}), metal, false);
      const c: V3 = [s * cx, -0.01, z0 - cx * Math.sin(yaw) * 0.9];
      const pos: number[] = [...c], nor: number[] = [s * 0.15, 0, 0.98], idx: number[] = [];
      pts.forEach((p, i) => {
        pos.push(...p);
        nor.push(s * 0.15 + (p[0] - c[0]) * 0.4, (p[1] - c[1]) * 0.4, 0.95);
        const a = i + 1, b = ((i + 1) % pts.length) + 1;
        idx.push(...(s > 0 ? [0, a, b] : [0, b, a]));
      });
      const L = put({pos: new Float32Array(pos), nor: new Float32Array(nor), idx: new Uint32Array(idx)}, lens, false);
      L.renderOrder = 30;
      // kilauan condong pada kanta
      const q = (x: number, y: number): V3 => [c[0] + x, c[1] + y, c[2] + 0.012 - s * x * Math.sin(yaw) * 0.9];
      const strip = (x0: number, w: number) => {
        const a = q(x0 - 0.02, 0.2), b = q(x0 + w - 0.02, 0.24), d = q(x0 - 0.15, 0.0), e = q(x0 - 0.15 + w, -0.02);
        const m = put({pos: new Float32Array([...a, ...b, ...d, ...e]), nor: new Float32Array([0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1]), idx: new Uint32Array([0, 2, 1, 1, 2, 3])}, glint, false);
        m.renderOrder = 31;
      };
      strip(-0.08, 0.07);
      strip(0.03, 0.03);
      // tangkai ke telinga
      const hx = cx + R * Math.cos(yaw);
      const hz = z0 - (cx + R) * Math.sin(yaw) * 0.9;
      put(sweep(catmull([[s * hx, 0.05, hz], [s * (hx + 0.09), 0.055, hz - 0.07], ...((tucked ? [[s * 1.02, 0.03, 0.4], [s * 0.96, 0, 0.16]] : [[s * 1.07, 0.02, 0.35], [s * 1.13, -0.1, -0.12], [s * 1.12, -0.32, -0.32]]) as V3[])], 18), {segs: 7, size: () => [0.019, 0.019], caps: true}), metal, false);
    }
    // jambatan hidung
    const bx = cx - R * Math.cos(yaw) + 0.005;
    const bz = z0 - (cx - R) * Math.sin(yaw) * 0.9;
    put(sweep(catmull([[-bx, 0.03, bz], [-bx * 0.5, 0.075, bz + 0.025], [bx * 0.5, 0.075, bz + 0.025], [bx, 0.03, bz]], 12), {segs: 7, size: () => [0.02, 0.02]}), metal, false);
    return g;
  }
  private buildMoustache(color: string): THREE.Mesh {
    const y = (this.h.noseY + this.h.mouthY) / 2 - 0.03;
    const pts: V3[] = [];
    for (let i = 0; i < 21; i++) {
      const s = i / 10 - 1;
      pts.push(this.map.at(s * 0.31, y + 0.035 - Math.abs(s) ** 1.6 * 0.085 - (Math.abs(s) < 0.12 ? 0.012 : 0), 0.02));
    }
    const m = new THREE.Mesh(toGeo(sweep(pts, {segs: 8, up: [0, 0, 1], caps: true, size: (t) => {
      const a = Math.abs(t * 2 - 1);
      const k = Math.pow(Math.max(0, 1 - a ** 2.4), 0.7) * (a < 0.12 ? 0.75 : 1);
      return [0.06 * k + 0.006, 0.045 * k + 0.004];
    }})), new THREE.MeshStandardMaterial({color, roughness: 0.65}));
    return m;
  }
}

export const JAW = 0.55;
/** Berat pergerakan rahang: 0 di atas mulut, 1 di dagu. */
export const jawWeight = (y: number, mouthY: number) => smooth(mouthY + 0.06, mouthY - 0.3, y);
