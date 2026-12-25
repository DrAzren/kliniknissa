// Pencahayaan standard: cahaya utama hangat dari kiri atas, isi lembut, cahaya tepi ungu dari belakang.
import * as THREE from 'three';

export type Mood3DLight = 'studio' | 'day' | 'night' | 'warm';
const L: Record<Mood3DLight, {key: string; keyI: number; sky: string; ground: string; hemi: number; rim: string; rimI: number; env: number}> = {
  studio: {key: '#fff1e0', keyI: 2.35, sky: '#ffeede', ground: '#a87c92', hemi: 0.95, rim: '#b7a2ff', rimI: 1.5, env: 0.5},
  day: {key: '#fff3dc', keyI: 2.7, sky: '#e9f3ff', ground: '#c9a58c', hemi: 1.05, rim: '#ffe2b8', rimI: 1.1, env: 0.55},
  night: {key: '#cfd3ff', keyI: 1.45, sky: '#a9a6e8', ground: '#4a3a78', hemi: 0.85, rim: '#8f7bff', rimI: 2.0, env: 0.35},
  warm: {key: '#ffdcae', keyI: 2.3, sky: '#ffe6cc', ground: '#9a6a70', hemi: 0.95, rim: '#ffb98a', rimI: 1.3, env: 0.45},
};

export const addLights = (scene: THREE.Scene, mode: Mood3DLight, focus: THREE.Vector3, span: number, mapSize = 1536) => {
  const c = L[mode];
  const key = new THREE.DirectionalLight(c.key, c.keyI);
  key.position.set(focus.x - 7, focus.y + 9, focus.z + 13);
  key.target.position.copy(focus);
  key.castShadow = true;
  key.shadow.mapSize.set(mapSize, mapSize);
  Object.assign(key.shadow.camera, {left: -span, right: span, top: span, bottom: -span, near: 1, far: 45});
  key.shadow.bias = -0.0012;
  key.shadow.normalBias = 0.045;
  key.shadow.radius = 4;
  const hemi = new THREE.HemisphereLight(c.sky, c.ground, c.hemi);
  hemi.position.set(-0.45, 0.8, 0.45);
  const rim = new THREE.DirectionalLight(c.rim, c.rimI);
  rim.position.set(focus.x + 8, focus.y + 6, focus.z - 9);
  rim.target.position.copy(focus);
  scene.add(key, key.target, hemi, rim, rim.target);
  scene.environmentIntensity = c.env;
};
