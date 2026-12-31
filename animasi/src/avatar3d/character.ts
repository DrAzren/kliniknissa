// Himpunkan satu watak: kepala + muka + rambut/tudung + baju + tangan + kaki, dengan rangka dan IK lengan.
import * as THREE from 'three';
import type {AvatarPreset} from '../components/Avatar';
import {armTube, BODIES, BodyShape, buildShoe, buildStethoscope, buildTop, buildWatch, shortSleeve} from './body';
import {Dyn, FaceParams, FaceRig, JAW, jawWeight} from './face';
import {add, cone, cross, dot, ell, len, MeshData, mix, mul, norm, occlusion, SDF, smax, smin, smooth, sub, surfaceNets, V3} from './geo';
import {buildCoat} from './coat';
import {buildHair, HairStyle} from './hair';
import {buildHand, HandPose} from './hand';
import {buildHead, faceSDF, FaceMap, HEADS} from './head';
import {buildHijab, HijabStyle} from './hijab';
import {Arm, Leg, Legs, PoseDef} from './poses';
import {toGeo} from './three-util';

export type Kind = 'man' | 'woman' | 'child' | 'elder' | 'elderWoman' | 'baby';
export type Preset3D = AvatarPreset & {
  /** jenis badan; jika tiada, diteka daripada rambut */
  kind?: Kind;
  girl?: boolean;
  bottomColor?: string;
  shoeColor?: string;
  sleeve?: 'short' | 'long';
  browColor?: string;
  /** cara tudung dipakai; 'lilit' = kemas di leher, dengan anak tudung warna `capColor` */
  hijabStyle?: HijabStyle;
  capColor?: string;
  /** top 'coat' (kot makmal): warna tunik di dalam bukaan dan hujung lengan */
  innerColor?: string;
  stethoColor?: string;
  /** mata: warna iris; bibir berwarna; rona pipi 0..1 */
  iris?: string;
  lip?: string;
  blush?: number;
};

export const kindOf = (p: Preset3D): Kind => p.kind ?? (p.hair === 'hijab' ? 'woman' : p.hair === 'short-grey' ? 'elder' : 'man');

/** Jejaring dibina sekali bagi setiap jenis badan / gaya rambut / baju, kemudian dikongsi oleh semua watak. */
const meshCache = new Map<string, unknown>();
const cached = <T,>(k: string, make: () => T): T => {
  let v = meshCache.get(k) as T | undefined;
  if (v === undefined) meshCache.set(k, (v = make()));
  return v;
};
/** Salinan kedudukan bucu untuk jejaring yang diubah setiap bingkai. */
const own = (m: MeshData): MeshData => ({...m, pos: m.pos.slice()});

const shift = (hex: string, f: number) => new THREE.Color(hex).multiplyScalar(f);
const handCache = new Map<HandPose, THREE.BufferGeometry>();
const handGeo = (p: HandPose) => {
  let g = handCache.get(p);
  if (!g) handCache.set(p, (g = toGeo(buildHand(p))));
  return g;
};

const basis = (dir: V3, ref: V3): THREE.Quaternion => {
  // -y tempatan -> dir, +z tempatan -> ref (dibetulkan supaya serenjang)
  const Y = mul(norm(dir), -1);
  let Z = sub(ref, mul(Y, dot(ref, Y)));
  if (len(Z) < 1e-3) Z = Math.abs(Y[2]) < 0.9 ? [0, 0, 1] : [1, 0, 0];
  Z = norm(sub(Z, mul(Y, dot(Z, Y))));
  const X = cross(Y, Z);
  return new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(new THREE.Vector3(...X), new THREE.Vector3(...Y), new THREE.Vector3(...Z)));
};

export type CharState = {
  face: FaceParams;
  pose: PoseDef;
  /** [angguk, toleh, senget] radian, tambahan kepada pose */
  head: V3;
  lean: V3;
  breath: number;
  /** goyangan tangan kanan penonton (lambai) radian */
  wave?: number;
  /** kaki bergerak (berlari, berjalan); tanpa ini kaki berdiri tegak */
  legs?: Legs | null;
};

type ArmRig = {
  side: 1 | -1;
  upper: THREE.Group;
  fore: THREE.Group;
  hand: THREE.Group;
  meshes: Map<HandPose, THREE.Mesh>;
  /** tiub yang dibengkokkan setiap bingkai: [jejaring, jejari bahu, siku, hujung, bahagian lengan bawah] */
  tubes: [Dyn, number, number, number, number][];
};

const MAN = BODIES.man;
/** Petakan tinggi pada badan lelaki rujukan kepada badan watak ini. */
const mapY = (b: BodyShape, y: number) => {
  const a = [0, MAN.hem, MAN.shoulder[1], MAN.chin, MAN.eye, 9.9];
  const c = [0, Math.max(b.hem, b.hip[1]), b.shoulder[1], b.chin, b.eye, b.eye + 1.7];
  for (let i = 1; i < a.length; i++) if (y <= a[i] || i === a.length - 1) return mix(c[i - 1], c[i], (y - a[i - 1]) / (a[i] - a[i - 1]));
  return y;
};

export class Character {
  root = new THREE.Group();
  /** objek tambahan: `head` = ruang kepala (asalan paras mata, +z depan), `body` = ruang watak (asalan lantai) */
  readonly slots = {head: new THREE.Group(), body: new THREE.Group()};
  readonly body: BodyShape;
  readonly kind: Kind;
  private spine = new THREE.Group();
  private headPivot = new THREE.Group();
  private face: FaceRig;
  private headMesh: THREE.Mesh;
  private headBase: Float32Array;
  private arms: ArmRig[] = [];
  private neckY: number;
  private skinMat: THREE.MeshStandardMaterial;
  private mouthY: number;
  /** bucu baju di bawah pinggang: kekal menegak walaupun badan membongkok, supaya kain sarung tidak tertembus */
  private hems: {pos: THREE.BufferAttribute; base: Float32Array; idx: number[]; w: number[]}[] = [];
  private hemKey = '';
  private legG = new THREE.Group();
  private lower!: THREE.Mesh;
  private shoes: THREE.Group[] = [];
  private rig: {pelvis: THREE.Mesh; tubes: Dyn[]} | null = null;
  private pants!: THREE.MeshStandardMaterial;
  private skirt = false;
  private held: Record<'R' | 'L', THREE.Object3D | null> = {R: null, L: null};

  constructor(readonly preset: Preset3D, ref = 1) {
    const kind = (this.kind = kindOf(preset));
    const h = HEADS[kind];
    const b = (this.body = BODIES[kind]);
    const hijab = preset.hair === 'hijab';
    this.mouthY = h.mouthY;
    this.neckY = b.chin + 0.12;

    const std = (color: THREE.ColorRepresentation, roughness: number, extra: THREE.MeshStandardMaterialParameters = {}) => new THREE.MeshStandardMaterial({color, roughness, vertexColors: true, ...extra});
    const skin = (this.skinMat = std(preset.skin, 0.6));
    const top = std(preset.topColor, 0.88);
    const trim = new THREE.MeshStandardMaterial({color: shift(preset.topColor, 0.62), roughness: 0.9});
    const put = (g: THREE.Object3D, m: MeshData, mat: THREE.Material, cast = true) => {
      const o = new THREE.Mesh(toGeo(m), mat);
      if (!m.col && (mat as THREE.MeshStandardMaterial).vertexColors) o.geometry.setAttribute('color', new THREE.BufferAttribute(new Float32Array(m.pos.length).fill(1), 3));
      o.castShadow = cast;
      o.receiveShadow = true;
      g.add(o);
      return o;
    };

    /* kepala */
    const headG = new THREE.Group();
    headG.position.y = b.eye - this.neckY;
    this.headPivot.position.set(0, this.neckY - b.hip[1], 0);
    this.headPivot.add(headG);
    headG.add(this.slots.head);
    this.root.add(this.slots.body);
    let occ: SDF;
    let wrap: SDF | undefined;
    const wear = hijab ? preset.hijabStyle ?? 'bawal' : '';
    if (hijab) {
      const hj = cached(`hijab|${kind}|${wear}`, () => buildHijab(h, b, preset.hijabStyle));
      occ = hj.occluder;
      wrap = hj.wrap;
      if (hj.cap) put(headG, hj.cap, std(preset.capColor ?? '#1E3563', 0.92));
      const cm = std(preset.hijabColor ?? '#8E7CC3', 0.9);
      put(headG, hj.hood, cm);
      const dr = put(this.spine, hj.drape, cm);
      dr.position.y = -b.hip[1];
    } else {
      const style: HairStyle = (['side-part', 'short', 'short-grey', 'boy', 'girl', 'baby'] as const).find((x) => x === preset.hair) ?? 'short';
      const hair = cached(`hair|${style}|${kind}`, () => buildHair(style, h));
      occ = hair.occluder;
      const hm = std(preset.hairColor, 0.48);
      put(headG, hair.cap, std(new THREE.Color(preset.hairColor).multiplyScalar(0.55), 0.95, {envMapIntensity: 0.3}));
      put(headG, hair.locks, hm);
    }
    const blush = preset.blush ?? 0.55;
    const headData = own(cached(`head|${kind}|${preset.hair}|${wear}|${blush}`, () => buildHead(h, occ, blush, !hijab)));
    this.headBase = headData.pos.slice();
    this.headMesh = put(headG, headData, skin);
    this.headMesh.frustumCulled = false;
    const brow = preset.browColor ?? (hijab ? '#2b1c18' : preset.hairColor);
    this.face = new FaceRig(cached(`map|${kind}`, () => new FaceMap(faceSDF(h))), h, {
      skin: preset.skin,
      brow,
      browThick: kind === 'woman' || kind === 'elderWoman' || preset.girl ? 0.62 : kind === 'child' ? 0.8 : 1,
      lash: kind === 'woman' || kind === 'elderWoman' || !!preset.girl,
      lip: preset.lip ?? (kind === 'woman' || kind === 'elderWoman' ? '#C9605E' : undefined),
      lips: !!preset.lip,
      iris: preset.iris,
      glasses: preset.accessory === 'glasses-round' ? 'round' : preset.accessory ? 'square' : null,
      glassesColor: preset.glassesColor,
      glassesTucked: hijab,
      moustache: preset.moustache ? preset.hairColor : null,
    }, ref);
    headG.add(this.face.group);

    /* badan */
    const lab = preset.top === 'coat' ? cached(`coat|${kind}|${wear}`, () => buildCoat(b, wrap ?? (() => 9))) : null;
    const innerMat = std(preset.innerColor ?? '#1F3A6E', 0.9);
    const t = lab ? {main: lab.coat, trim: [], inner: [], skin: [], surf: lab.surf} : cached(`top|${kind}|${preset.top}|${hijab}`, () => buildTop(preset.top, preset.top === 'kurung' ? longTop(b) : b, hijab ? (() => 9) : (x, y, z) => Math.min(faceSDF(h)(x, y, z), 9)));
    const inBody = (m: MeshData, mat: THREE.Material, cast = true) => {
      const o = put(this.spine, m, mat, cast);
      o.position.y = -b.hip[1];
      return o;
    };
    const withHem = (o: THREE.Mesh) => {
      const pos = o.geometry.getAttribute('position') as THREE.BufferAttribute;
      const base = (pos.array as Float32Array).slice();
      const idx: number[] = [], w: number[] = [];
      for (let i = 0; i < base.length; i += 3) {
        const k = smooth(b.hip[1] + 0.15, b.hip[1] - 0.9, base[i + 1]);
        if (k > 0) idx.push(i), w.push(k);
      }
      if (idx.length) this.hems.push({pos, base, idx, w});
    };
    t.main.forEach((m) => withHem(inBody(own(m), top)));
    t.trim.forEach((m) => withHem(inBody(own(m), trim, false)));
    if (lab) {
      const line = new THREE.MeshStandardMaterial({color: shift(preset.topColor, 0.6), roughness: 0.9});
      lab.tunic.forEach((m) => withHem(inBody(own(m), innerMat)));
      lab.trim.forEach((m) => withHem(inBody(own(m), line, false)));
      lab.button.forEach((m) => withHem(inBody(own(m), new THREE.MeshStandardMaterial({color: shift(preset.topColor, 0.86), roughness: 0.45}))));
    }
    t.inner.forEach((m) => inBody(m, std('#F4F1EC', 0.9)));
    t.skin.forEach((m) => inBody(m, skin));
    if (preset.stethoscope) {
      const s = buildStethoscope(b, t.surf, wrap);
      inBody(s.tube, new THREE.MeshStandardMaterial({color: preset.stethoColor ?? '#25232b', roughness: 0.38}));
      const metal = new THREE.MeshStandardMaterial({color: '#d6d9df', roughness: 0.25, metalness: 0.55});
      inBody(s.metal, metal);
      inBody(s.disc, metal);
    }

    /* lengan */
    const long = preset.sleeve ? preset.sleeve === 'long' : preset.top === 'kurung' || preset.top === 'hoodie' || preset.top === 'blouse' || hijab;
    const a = b.arm;
    for (const side of [1, -1] as const) {
      const upper = new THREE.Group(), fore = new THREE.Group(), hand = new THREE.Group();
      const tubes: ArmRig['tubes'] = [];
      const tube = (mat: THREE.Material, r0: number, rE: number, r1: number, end: number) => {
        const m = armTube([0, 0, 0], [0, -a.upper, 0], [0, -a.upper - a.fore, 0.01], r0, rE, r1, end);
        m.col = new Float32Array(m.pos.length).fill(1);
        const d = new Dyn(m, mat);
        d.mesh.castShadow = d.mesh.receiveShadow = true;
        this.spine.add(d.mesh);
        tubes.push([d, r0, rE, r1, end]);
      };
      if (lab) {
        tube(top, a.r * 1.5, a.r * 1.38, a.r * 1.36, 0.8);
        tube(innerMat, a.r, a.r, a.r * 1.04, 0.95);
        tube(skin, a.r * 0.8, a.r * 0.8, a.wrist, 1.02);
        const R = a.r * 1.47;
        put(upper, cached(`bahu|${R}`, () => surfaceNets(ell([0, 0, 0], [R, R, R]), [-R - 0.1, -R - 0.1, -R - 0.1], [R + 0.1, R + 0.1, R + 0.1], 0.06, () => [1, 1, 1])), top);
        put(fore, cuffRing(a.fore, a.r * 1.46, 0.8), top);
        put(fore, cuffRing(a.fore, a.r * 1.1, 0.93), innerMat, false);
      } else if (long) {
        tube(top, a.r * 1.36, a.r * 1.24, a.r * 1.17, 0.92);
        tube(skin, a.r * 0.8, a.r * 0.8, a.wrist, 1.02);
        const cuff = shortSleeve(a.fore * 0.97, a.r * 1.2, a.r * 1.22);
        const cg = new THREE.Group();
        cg.scale.set(1, 1, 1);
        put(cg, cuffRing(a.fore, a.r * 1.24), top);
        put(cg, cuff.trim, trim, false);
        fore.add(cg);
      } else {
        tube(skin, a.r, a.r * 0.95, a.wrist, 1.02);
        const sl = shortSleeve(a.upper * 0.72, a.r * 1.3, a.r * 1.68);
        put(upper, sl.main, top);
        put(upper, sl.trim, trim, false);
      }
      if (preset.watch && side > 0) {
        const w = buildWatch(a.wrist * 1.04);
        const wg = new THREE.Group();
        wg.position.y = -a.fore + 0.12;
        put(wg, w.band, new THREE.MeshStandardMaterial({color: '#1d1c22', roughness: 0.55}));
        put(wg, w.face, new THREE.MeshStandardMaterial({color: '#141318', roughness: 0.18}));
        fore.add(wg);
      }
      const meshes = new Map<HandPose, THREE.Mesh>();
      this.arms.push({side, upper, fore, hand, meshes, tubes});
      this.spine.add(upper, fore, hand);
      hand.scale.set(side * b.hand, b.hand, b.hand);
      hand.userData.skin = skin;
    }

    /* pinggang, kaki, kasut */
    const pants = std(preset.bottomColor ?? (preset.top === 'scrubs' ? preset.topColor : hijab ? shift(preset.topColor, 0.82) : '#3E4A6B'), 0.9);
    const skirt = preset.top === 'kurung' && !preset.girl ? true : preset.top === 'kurung';
    this.root.add(this.spine);
    this.spine.position.y = b.hip[1];
    this.pants = pants;
    this.skirt = skirt;
    this.lower = put(this.root, cached(`lower|${kind}|${skirt}`, () => (skirt ? skirtMesh(b) : legsMesh(b))), pants);
    this.root.add(this.legG);
    const shoe = cached(`shoe|${b.shoe}`, () => buildShoe(b.shoe));
    for (const s of [1, -1]) {
      const g = new THREE.Group();
      g.position.set(b.hip[0] * s * 1.1, 0, -0.06);
      g.rotation.y = s * 0.12;
      const c = preset.shoeColor ?? (hijab ? '#5B4A57' : '#F2F1F4');
      put(g, shoe.upper, std(c, 0.6));
      put(g, shoe.sole, std(hijab ? '#E9E2DC' : '#FFFFFF', 0.7));
      put(g, shoe.lace, new THREE.MeshStandardMaterial({color: '#ffffff', roughness: 0.7}));
      this.legG.add(g);
      this.shoes.push(g);
    }
    this.spine.add(this.headPivot);
  }

  private setHand(a: ArmRig, p: HandPose) {
    for (const m of a.meshes.values()) m.visible = false;
    let m = a.meshes.get(p);
    if (!m) {
      m = new THREE.Mesh(handGeo(p), a.hand.userData.skin);
      m.castShadow = m.receiveShadow = true;
      a.meshes.set(p, m);
      a.hand.add(m);
    }
    m.visible = true;
  }

  private poseArm(a: ArmRig, d: Arm, breath: number, wave: number) {
    const b = this.body;
    const s = a.side;
    const kx = b.shoulder[0] / MAN.shoulder[0];
    const reach = (b.arm.upper + b.arm.fore) / (MAN.arm.upper + MAN.arm.fore);
    const S: V3 = [b.shoulder[0], b.shoulder[1] + breath * 0.025, b.shoulder[2]];
    // sasaran relatif bahu lelaki, diskalakan ikut panjang lengan; tinggi ikut tanda badan
    let W: V3 = [mix(d.w[0] * kx, S[0] + (d.w[0] - MAN.shoulder[0]) * reach, 0.5), mapY(b, d.w[1]), d.w[2] * mix(1, kx, 0.6)];
    if (this.preset.hair === 'hijab' && d.w[1] > MAN.chin - 0.5) W[0] += 0.2; // tangan di luar kain tudung
    if (d.w[1] < MAN.shoulder[1] - 1.9) W[1] = S[1] + (d.w[1] - MAN.shoulder[1]) * reach;
    const lift = smooth(-0.1, 1, (W[1] - S[1]) / (b.arm.upper + b.arm.fore));
    S[1] += 0.2 * lift;
    S[0] += -0.05 * lift;
    const {upper: L1, fore: L2} = b.arm;
    let v = sub(W, S);
    let D = len(v);
    if (D > L1 + L2 - 0.02) {
      W = add(S, mul(v, (L1 + L2 - 0.02) / D));
      v = sub(W, S);
      D = len(v);
    }
    const n = norm(v);
    const q = (L1 * L1 - L2 * L2 + D * D) / (2 * D);
    const hh = Math.sqrt(Math.max(0, L1 * L1 - q * q));
    let pole = sub(d.pole, mul(n, dot(d.pole, n)));
    pole = norm(pole);
    const E = add(add(S, mul(n, q)), mul(pole, hh));
    const fx = (p: V3): V3 => [p[0] * s, p[1], p[2]];
    const oy = -b.hip[1];
    const [s2, e2, w2] = [fx(S), fx(E), fx(W)];
    a.upper.position.set(s2[0], s2[1] + oy, s2[2]);
    a.upper.quaternion.copy(basis(sub(e2, s2), [0, 0, 1]));
    a.fore.position.set(e2[0], e2[1] + oy, e2[2]);
    const o = (p: V3): V3 => [p[0], p[1] + oy, p[2]];
    for (const [t, r0, rE, r1, end] of a.tubes) t.set(armTube(o(s2), o(e2), o(w2), r0, rE, r1, end));
    const palm = fx(d.palm), dir = fx(d.dir);
    a.fore.quaternion.copy(basis(sub(w2, e2), palm));
    a.hand.position.set(w2[0], w2[1] + oy, w2[2]);
    a.hand.quaternion.copy(basis(dir, palm));
    if (wave && s > 0) a.hand.quaternion.premultiply(new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 0, 1), wave));
    this.setHand(a, d.hand);
  }

  /** Letak prop dalam tangan (R/L = kanan/kiri penonton). Rujukan: pergelangan di asalan, jari ke -y, tapak ke +z. */
  hold(side: 'R' | 'L', o: THREE.Object3D | null) {
    const g = this.arms.find((a) => (side === 'R' ? a.side > 0 : a.side < 0))!.hand;
    const prev = this.held[side];
    if (prev && prev !== o && prev.parent === g) g.remove(prev);
    this.held[side] = o;
    if (o && o.parent !== g) g.add(o);
  }

  private poseLegs(l: Legs | null | undefined) {
    const b = this.body;
    const on = !!l && !this.skirt;
    this.lower.visible = !on;
    if (this.rig) for (const m of [this.rig.pelvis, ...this.rig.tubes.map((t) => t.mesh)]) m.visible = on;
    this.legG.position.y = 0;
    this.spine.position.y = b.hip[1];
    if (!on) {
      const dy = l?.dy ?? 0;
      this.lower.position.y = this.legG.position.y = dy;
      this.spine.position.y += dy;
      this.shoes.forEach((g, i) => {
        const s = i ? -1 : 1;
        const k: Leg | undefined = s > 0 ? l?.R : l?.L;
        // kain sarung: kasut melangkah ke depan/belakang di bawah kain
        g.position.set(b.hip[0] * s * 1.1, k ? Math.max(0, -k.hip) * 0.5 : 0, -0.06 + (k ? Math.sin(k.hip) * 0.55 : 0));
        g.rotation.set(k ? Math.max(0, -k.hip) * 0.9 : 0, s * 0.12, 0);
      });
      return;
    }
    const [hx, hy, hz] = b.hip;
    const L1 = hy - 0.1 - b.knee, L2 = b.knee - b.ankle;
    const joint = (s: number, k: Leg): [V3, V3, V3, number] => {
      const S: V3 = [hx * s, hy - 0.1, hz];
      const a = k.hip - k.knee, o = (k.out ?? 0) * s;
      const E = add(S, mul(norm([o, -Math.cos(k.hip), Math.sin(k.hip)]), L1));
      const W = add(E, mul(norm([o * 0.4, -Math.cos(a), Math.sin(a)]), L2));
      return [S, E, W, -a * (k.foot ?? 1)];
    };
    const js = [joint(1, l!.R), joint(-1, l!.L)] as const;
    if (!this.rig) {
      const pel = cached(`pelvis|${this.kind}`, () => pelvisMesh(b));
      const pelvis = new THREE.Mesh(toGeo(pel), this.pants);
      const tubes = js.map(([S, E, W]) => {
        const m = armTube(S, E, W, b.leg, b.leg * 0.93, b.leg * 0.97);
        m.col = new Float32Array(m.pos.length).fill(1);
        return new Dyn(m, this.pants);
      });
      for (const m of [pelvis, ...tubes.map((t) => t.mesh)]) {
        m.castShadow = m.receiveShadow = true;
        this.legG.add(m);
      }
      this.rig = {pelvis, tubes};
    }
    let low = 9;
    const sc = b.shoe;
    js.forEach(([S, E, W, th], i) => {
      this.rig!.tubes[i].set(armTube(S, E, W, b.leg, b.leg * 0.93, b.leg * 0.97));
      const g = this.shoes[i];
      g.rotation.set(th, (i ? -1 : 1) * 0.08, 0);
      g.position.set(W[0], W[1] - b.ankle * Math.cos(th), W[2] - b.ankle * Math.sin(th) - 0.02);
      low = Math.min(low, g.position.y + Math.min(0, -0.95 * sc * Math.sin(th), 0.42 * sc * Math.sin(th)));
    });
    const dy = (l!.dy ?? -low) + (l!.hop ?? 0);
    this.legG.position.y = dy;
    this.spine.position.y = b.hip[1] + dy;
  }

  /** Warna kulit sementara: demam (merah) atau pucat. */
  flush(color: string | null, amount: number) {
    this.skinMat.color.set(this.preset.skin);
    if (color && amount) this.skinMat.color.lerp(new THREE.Color(color), amount);
  }

  private straightenHem(L: V3) {
    const key = L.map((v) => v.toFixed(3)).join();
    if (!this.hems.length || key === this.hemKey) return;
    this.hemKey = key;
    const m = new THREE.Matrix4().makeRotationFromEuler(this.spine.rotation).invert();
    const v = new THREE.Vector3();
    const oy = this.body.hip[1];
    for (const h of this.hems) {
      const a = h.pos.array as Float32Array;
      h.idx.forEach((i, j) => {
        const x = h.base[i], y = h.base[i + 1] - oy, z = h.base[i + 2];
        v.set(x, y, z).applyMatrix4(m);
        a[i] = mix(x, v.x, h.w[j]);
        a[i + 1] = mix(y, v.y, h.w[j]) + oy;
        a[i + 2] = mix(z, v.z, h.w[j]);
      });
      h.pos.needsUpdate = true;
    }
  }

  update(st: CharState) {
    const {face, pose} = st;
    const L = add(st.lean, pose.lean);
    this.spine.rotation.set(L[0], L[1], L[2]);
    this.spine.scale.set(1, 1, 1 + st.breath * 0.012);
    this.poseLegs(st.legs);
    this.straightenHem(L);
    const H = add(st.head, pose.head);
    this.headPivot.rotation.set(H[0] - L[0] * 0.5, H[1], H[2] - L[2] * 0.6, 'YXZ');
    this.headPivot.position.y = this.neckY - this.body.hip[1] + st.breath * 0.012;
    this.face.update(face);
    // rahang & pipi
    const p = this.headMesh.geometry.getAttribute('position') as THREE.BufferAttribute;
    const arr = p.array as Float32Array;
    const B = this.headBase;
    const jaw = face.mL * JAW;
    for (let i = 0; i < B.length; i += 3) {
      const x = B[i], y = B[i + 1], z = B[i + 2];
      let dy = 0, dz = 0, dx = 0;
      if (z > -0.4 && y < 0.1) {
        const w = smooth(-0.35, 0.45, z);
        if (jaw) dy -= jaw * jawWeight(y, this.mouthY) * w;
        if (face.smile) {
          const ax = Math.abs(x);
          const g = Math.exp(-(((ax - 0.52) / 0.2) ** 2) - ((y + 0.42) / 0.17) ** 2) * w * face.smile;
          dz += g * 0.05;
          dx += Math.sign(x) * g * 0.035;
          dy += g * 0.025;
        }
      }
      arr[i] = x + dx;
      arr[i + 1] = y + dy;
      arr[i + 2] = z + dz;
    }
    p.needsUpdate = true;
    for (const a of this.arms) this.poseArm(a, a.side > 0 ? pose.R : pose.L, st.breath, st.wave ?? 0);
  }
}

/** Hujung lengan panjang: gelang kain yang berongga di pergelangan. */
const cuffRing = (l: number, r: number, at = 0.88): MeshData => {
  const f: SDF = (x, y, z) => {
    const rr = Math.hypot(x, z);
    const side = Math.abs(rr - r * 0.93) - 0.035;
    return smax(side, Math.abs(y + l * at) - 0.13, 0.05);
  };
  return surfaceNets(f, [-r - 0.1, -l * at - 0.25, -r - 0.1], [r + 0.1, -l * at + 0.25, r + 0.1], 0.036, (p) => {
    const v = Math.hypot(p[0], p[2]) < r * 0.93 ? 0.5 : 1;
    return [v, v, v];
  });
};

/** Baju kurung: labuh ke lutut. */
const longTop = (b: BodyShape): BodyShape => {
  const l = b.torso[b.torso.length - 1];
  const y = b.knee + 0.15;
  return {...b, hem: y, torso: [...b.torso, [y, l[1] * 1.1, l[2] * 1.1, l[3]]]};
};

const shadeOf = (f: SDF, reach = 0.6, lo = 0.45) => (p: V3, n: V3): V3 => {
  const v = mix(lo, 1, occlusion(f, p, n, reach));
  return [v, v, v];
};

const legsMesh = (b: BodyShape): MeshData => {
  const [hx, hy, hz] = b.hip;
  const pel = ell([0, hy + 0.12, hz + 0.02], [b.torso[b.torso.length - 1][1] * 0.93, 0.62, b.torso[b.torso.length - 1][2] * 0.92], 2.4);
  const leg = (s: number): SDF => {
    const th = cone([hx * s, hy - 0.1, hz], [hx * s * 1.05, b.knee, hz + 0.05], b.leg, b.leg * 0.93);
    const sh = cone([hx * s * 1.05, b.knee, hz + 0.05], [hx * s * 1.1, 0.1, hz], b.leg * 0.93, b.leg * 0.97);
    return (x, y, z) => smin(th(x, y, z), sh(x, y, z), 0.15);
  };
  const r = leg(1), l = leg(-1);
  const f: SDF = (x, y, z) => {
    let d = Math.min(r(x, y, z), l(x, y, z));
    d = smin(d, pel(x, y, z), 0.28);
    d -= 0.014 * smooth(b.ankle + 1.1, b.ankle, y) * Math.sin(y * 13 + x * 3);
    return smax(d, b.ankle - 0.02 - y, 0.07);
  };
  return surfaceNets(f, [-1.4, b.ankle - 0.2, -1], [1.4, hy + 0.85, 1], 0.065, shadeOf(f));
};

/** Pinggul sahaja, untuk kaki yang boleh bergerak. */
const pelvisMesh = (b: BodyShape): MeshData => {
  const [hx, hy, hz] = b.hip;
  const l = b.torso[b.torso.length - 1];
  const pel = ell([0, hy + 0.12, hz + 0.02], [l[1] * 0.93, 0.62, l[2] * 0.92], 2.4);
  const f: SDF = (x, y, z) => smin(pel(x, y, z), Math.min(...[1, -1].map((s) => ell([hx * s, hy - 0.12, hz], [b.leg * 1.02, b.leg * 1.02, b.leg * 1.02])(x, y, z))), 0.15);
  return surfaceNets(f, [-1.4, hy - 0.9, -1], [1.4, hy + 0.85, 1], 0.07, shadeOf(f));
};

const skirtMesh = (b: BodyShape): MeshData => {
  const last = b.torso[b.torso.length - 1];
  const f: SDF = (x, y, z) => {
    const t = Math.max(0, Math.min(1, (b.hem + 0.4 - y) / (b.hem + 0.1)));
    const w = mix(last[1] * 0.9, last[1] * 1.02, t), d = mix(last[2] * 0.9, last[2] * 1.05, t);
    const a = Math.atan2(x / w, (z + 0.05) / d);
    const g = Math.hypot(x / w, (z + 0.05) / d);
    const rr = (g - 1) * Math.min(w, d) - 0.03 * t * Math.sin(a * 8 + 0.5);
    return smax(rr, Math.max(y - b.hem - 0.5, 0.32 - y), 0.08);
  };
  return surfaceNets(f, [-1.5, 0.1, -1.2], [1.5, b.hem + 0.7, 1.2], 0.07, shadeOf(f));
};
