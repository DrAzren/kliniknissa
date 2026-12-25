// Pentas 3D untuk Remotion: satu WebGLRenderer dikongsi setiap halaman, hasilnya disalin ke kanvas 2D babak.
// Perlu Chromium dengan WebGL perisian (chromiumOptions: {gl: 'swangle'}), sudah ditetapkan dalam scripts/.
import React, {useLayoutEffect, useRef} from 'react';
import {useCurrentFrame, useVideoConfig} from 'remotion';
import * as THREE from 'three';
import {WordsFile} from '../lib/timeline';
import {Actor, actorState, getCharacter, track, Track} from './actor';
import {mix} from './geo';
import {addLights, Mood3DLight} from './lights';
import {softDisc} from './sets';
import {getSet, SetName} from './world';
import {studioEnv} from './three-util';

/** Kamera: x,y = titik dunia di tengah bingkai; h = tinggi dunia yang nampak; yaw/pitch darjah mengelilingi titik itu. */
export type Cam = {x: number; y: number; h: number; yaw?: number; pitch?: number; z?: number};

type GL = {r: THREE.WebGLRenderer; env: THREE.Texture};
let gl: GL | null = null;
const getGL = (): GL => {
  if (gl) return gl;
  const r = new THREE.WebGLRenderer({antialias: true, alpha: true, stencil: true, preserveDrawingBuffer: true});
  r.toneMapping = THREE.NeutralToneMapping;
  r.shadowMap.enabled = true;
  r.shadowMap.type = THREE.PCFSoftShadowMap;
  return (gl = {r, env: studioEnv(r)});
};

/** Bayang sentuh lembut di bawah kaki setiap watak. */
const blobs: THREE.Mesh[] = [];
const blob = (i: number) => {
  if (!blobs[i]) {
    blobs[i] = softDisc('#150a3a', 1, 0.62);
    blobs[i].rotation.x = -Math.PI / 2;
  }
  return blobs[i];
};

let shadeMesh: THREE.Mesh | null = null;
/** Satah menghadap kamera, 2.6 unit di belakang titik tengah; legap di atas dan hilang pada ~36% tinggi bingkai. */
const captionShade = (cam: THREE.PerspectiveCamera, dist: number, h: number, a: number) => {
  if (!shadeMesh) {
    const g = new THREE.BufferGeometry();
    const N = 24, pos: number[] = [], col: number[] = [], idx: number[] = [];
    const c = new THREE.Color('#191046');
    for (let j = 0; j <= N; j++) {
      const t = j / N;
      const u = Math.max(0, Math.min(1, (t - 0.42) / 0.58));
      const al = 1 - u * u * (3 - 2 * u);
      for (const x of [-0.5, 0.5]) pos.push(x, 0.5 - t * 0.37, 0), col.push(c.r, c.g, c.b, al);
      if (j) idx.push(j * 2 - 2, j * 2, j * 2 - 1, j * 2 - 1, j * 2, j * 2 + 1);
    }
    g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    g.setAttribute('color', new THREE.Float32BufferAttribute(col, 4));
    g.setIndex(idx);
    shadeMesh = new THREE.Mesh(g, new THREE.MeshBasicMaterial({vertexColors: true, transparent: true, depthWrite: false, toneMapped: false}));
    shadeMesh.renderOrder = 1;
  }
  const d = dist + 2.6, k = d / dist;
  shadeMesh.quaternion.copy(cam.quaternion);
  shadeMesh.position.copy(cam.position).add(new THREE.Vector3(0, 0, -d).applyQuaternion(cam.quaternion));
  shadeMesh.scale.set(h * k, h * k, 1);
  (shadeMesh.material as THREE.MeshBasicMaterial).opacity = a;
  return shadeMesh;
};

const mixCam = (a: Cam, b: Cam, u: number): Cam => ({x: mix(a.x, b.x, u), y: mix(a.y, b.y, u), h: mix(a.h, b.h, u), yaw: mix(a.yaw ?? 0, b.yaw ?? 0, u), pitch: mix(a.pitch ?? 0, b.pitch ?? 0, u), z: mix(a.z ?? 0, b.z ?? 0, u)});
const FOV = 20;

export type StageProps = {
  actors: Actor[];
  cam: Track<Cam>;
  /** kamera bergerak perlahan ke dalam sepanjang babak: 1.06 = 6% lebih dekat pada akhir */
  push?: number;
  dur?: number;
  camFrames?: number;
  set?: SetName | null;
  light?: Mood3DLight;
  /** objek tambahan khusus babak (prop) */
  extra?: (f: number) => THREE.Object3D | null;
  voice?: {wf: WordsFile; start: number};
  /** gelapkan latar di bahagian atas untuk kapsyen (0–1); watak dan prop di depan tidak terjejas */
  shade?: number;
  width?: number;
  height?: number;
  style?: React.CSSProperties;
};

const draw = (cv: HTMLCanvasElement, f: number, fps: number, p: StageProps) => {
  const {r, env} = getGL();
  const W = cv.width, H = cv.height;
  r.setPixelRatio(1);
  const size = r.getSize(new THREE.Vector2());
  if (size.x !== W || size.y !== H) r.setSize(W, H, false);
  const scene = new THREE.Scene();
  scene.environment = env;
  const set = p.set ? getSet(p.set) : null;
  if (set) scene.add(set.group);
  r.setClearColor(set ? set.clear : '#000000', set ? 1 : 0);
  const used = new Map<string, number>();
  let nb = 0;
  for (const a of p.actors) {
    if (a.hide) continue;
    const n = used.get(a.preset.id) ?? 0;
    used.set(a.preset.id, n + 1);
    const c = getCharacter(a.preset, n);
    const s = actorState(a, f, fps, p.voice);
    c.root.position.set(a.x ?? 0, a.y ?? 0, a.z ?? 0);
    const [tx, tz] = a.tilt ?? [0, 0];
    c.root.rotation.set((tx * Math.PI) / 180, (s.yaw * Math.PI) / 180, (tz * Math.PI) / 180, 'ZYX');
    c.root.scale.setScalar(a.scale ?? 1);
    c.flush(a.flush?.color ?? null, a.flush?.amount ?? 0);
    c.update(s);
    c.hold('R', a.hold?.R ?? null);
    c.hold('L', a.hold?.L ?? null);
    c.slots.head.clear();
    c.slots.body.clear();
    a.wear?.forEach((o) => c.slots.head.add(o));
    a.carry?.forEach((o) => c.slots.body.add(o));
    scene.add(c.root);
    if ((a.y ?? 0) < 0.6 && !a.noShadow) {
      const b = blob(nb++);
      const w = c.body.shoulder[0] * (a.scale ?? 1);
      b.position.set(a.x ?? 0, (a.floor ?? 0) + 0.012 + nb * 0.001, (a.z ?? 0) + 0.1);
      b.scale.set(2.5 * w, 1.75 * w, 1);
      scene.add(b);
    }
  }
  const e = p.extra?.(f);
  if (e) scene.add(e);
  const k = track(p.cam, f, p.camFrames ?? 24, mixCam);
  const zoom = p.push ? mix(1, p.push, Math.min(1, f / Math.max(1, p.dur ?? 150))) : 1;
  const h = k.h / zoom;
  const dist = h / 2 / Math.tan((FOV * Math.PI) / 360);
  const cam = new THREE.PerspectiveCamera(FOV, W / H, 0.5, 200);
  const yaw = ((k.yaw ?? 0) * Math.PI) / 180, pitch = ((k.pitch ?? 3) * Math.PI) / 180;
  const at = new THREE.Vector3(k.x, k.y, k.z ?? 0);
  cam.position.set(at.x + Math.sin(yaw) * Math.cos(pitch) * dist, at.y + Math.sin(pitch) * dist, at.z + Math.cos(yaw) * Math.cos(pitch) * dist);
  cam.lookAt(at);
  if (p.shade) {
    cam.updateMatrixWorld();
    scene.add(captionShade(cam, dist, h, p.shade));
  }
  addLights(scene, p.light ?? set?.light ?? 'studio', new THREE.Vector3(k.x, 4.5, 0), Math.min(9, Math.max(6, k.h * 0.6)));
  r.render(scene, cam);
  const x = cv.getContext('2d')!;
  x.clearRect(0, 0, W, H);
  x.drawImage(r.domElement, 0, 0);
  for (const o of [...scene.children]) if ((o as THREE.Light).isLight) (o as THREE.Light).dispose?.();
};

export const Stage3D: React.FC<StageProps> = (p) => {
  const f = useCurrentFrame();
  const {fps, durationInFrames} = useVideoConfig();
  const ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    if (ref.current) draw(ref.current, f, fps, {...p, dur: p.dur ?? durationInFrames});
  });
  return <canvas ref={ref} width={p.width ?? 1080} height={p.height ?? 1920} style={{position: 'absolute', left: 0, top: 0, ...p.style}} />;
};
