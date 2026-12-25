// Tulisan 3D dengan fon jenama (Montserrat 800). Bentuk huruf disimpan dalam montserrat.json, jadi tidak bergantung pada fon pelayar.
import * as THREE from 'three';
import {TextGeometry} from 'three/examples/jsm/geometries/TextGeometry.js';
import {FontData, FontLoader} from 'three/examples/jsm/loaders/FontLoader.js';
import json from './montserrat.json';

const font = new FontLoader().parse(json as unknown as FontData);
const cache = new Map<string, THREE.BufferGeometry>();
const line = (s: string, depth: number, bevel: number) => {
  const k = `${s}|${depth}|${bevel}`;
  let g = cache.get(k);
  if (!g) {
    const miss = [...s].filter((c) => !(json as {glyphs: Record<string, unknown>}).glyphs[c]);
    if (miss.length) throw new Error(`text3: tiada bentuk huruf untuk ${JSON.stringify(miss.join(''))} dalam ${JSON.stringify(s)}`);
    // 0.72: TTFLoader menskalakan glif 100/72, jadi ini mengembalikan 1 = saiz em sebenar
    g = new TextGeometry(s, {font, size: 0.72, depth, curveSegments: 7, bevelEnabled: bevel > 0, bevelThickness: bevel, bevelSize: bevel * 0.7, bevelSegments: 3});
    g.computeBoundingBox();
    const b = g.boundingBox!;
    g.translate(-(b.min.x + b.max.x) / 2, -0.35, 0);
    cache.set(k, g);
  }
  return g;
};
const widthOf = (g: THREE.BufferGeometry) => g.boundingBox!.max.x - g.boundingBox!.min.x;

export type TextOpt = {
  /** ketebalan huruf (unit em) */ depth?: number;
  bevel?: number;
  /** lebar maksimum dalam unit dunia; huruf dikecilkan jika perlu */ maxW?: number;
  /** warna rata (tidak ikut cahaya), untuk tulisan kecil */ flat?: boolean;
  lineH?: number;
};
/** `s` boleh berbilang baris (\n). Asalan = tengah. `size` = saiz em; tinggi huruf besar ~0.7 em. */
export const text3 = (s: string, size = 1, color: THREE.ColorRepresentation = '#ffffff', o: TextOpt = {}): THREE.Group => {
  const g = new THREE.Group();
  const lines = s.split('\n').map((l) => line(l, o.depth ?? 0.2, o.bevel ?? (o.flat ? 0 : 0.03)));
  const w = Math.max(...lines.map(widthOf));
  const k = o.maxW ? Math.min(size, o.maxW / w) : size;
  const m = o.flat ? new THREE.MeshBasicMaterial({color}) : new THREE.MeshStandardMaterial({color, roughness: 0.45});
  lines.forEach((geo, i) => {
    const t = new THREE.Mesh(geo, m);
    t.position.y = ((lines.length - 1) / 2 - i) * (o.lineH ?? 1.12);
    t.castShadow = !o.flat;
    g.add(t);
  });
  g.scale.setScalar(k);
  const out = new THREE.Group();
  out.add(g);
  out.userData.w = w * k;
  return out;
};
