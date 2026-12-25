// Prop 3D kecil yang diguna semula: rokok, tanda larangan, tanda soal, hati, beg sekolah.
import * as THREE from 'three';
import {put, rbox} from './sets';

const mat = (color: THREE.ColorRepresentation, roughness = 0.6, extra: THREE.MeshStandardMaterialParameters = {}) => new THREE.MeshStandardMaterial({color, roughness, ...extra});
const cyl = (r0: number, r1: number, h: number, n = 36) => new THREE.CylinderGeometry(r0, r1, h, n);
const tube = (pts: [number, number, number][], r: number, n = 60) => new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map((p) => new THREE.Vector3(...p))), n, r, 16);

/** Rokok melintang (paksi x), panjang ~3, bara di sebelah kanan. */
export const cigarette = (): THREE.Group => {
  const g = new THREE.Group();
  const z: [number, number, number] = [0, 0, Math.PI / 2];
  put(g, cyl(0.2, 0.2, 0.85), mat('#E2A35A', 0.8), [-1.05, 0, 0], z);
  put(g, cyl(0.204, 0.204, 0.07), mat('#C9853C', 0.7), [-0.62, 0, 0], z);
  put(g, cyl(0.2, 0.2, 1.75), mat('#FBF8F4', 0.75), [0.25, 0, 0], z);
  put(g, cyl(0.203, 0.203, 0.12), new THREE.MeshBasicMaterial({color: '#FF7A2E'}), [1.17, 0, 0], z, false);
  put(g, cyl(0.17, 0.195, 0.3), mat('#8D8A92', 1), [1.36, 0, 0], [0, 0, -Math.PI / 2]);
  return g;
};
/** Tanda larangan bulat merah, jejari 1. */
export const banSign = (): THREE.Group => {
  const g = new THREE.Group();
  const m = mat('#E5404B', 0.42);
  put(g, new THREE.TorusGeometry(1, 0.13, 20, 72), m);
  put(g, new THREE.CapsuleGeometry(0.115, 1.85, 8, 20), m, [0, 0, 0.12], [0, 0, Math.PI / 4]);
  return g;
};
/** Tanda soal gebu, tinggi ~2. */
export const qmark = (color = '#F6C945'): THREE.Group => {
  const g = new THREE.Group();
  const m = mat(color, 0.45);
  put(g, tube([[-0.48, 0.62, 0], [-0.4, 0.92, 0], [0, 1.12, 0], [0.42, 0.92, 0], [0.46, 0.52, 0], [0.16, 0.2, 0], [0, -0.08, 0], [0, -0.32, 0]], 0.155), m);
  const cap = new THREE.SphereGeometry(0.155, 20, 14);
  put(g, cap, m, [-0.48, 0.62, 0]);
  put(g, cap, m, [0, -0.32, 0]);
  put(g, new THREE.SphereGeometry(0.19, 24, 16), m, [0, -0.78, 0]);
  return g;
};
export const heart = (color = '#EC4B77', depth = 0.22): THREE.Mesh => {
  const s = new THREE.Shape();
  s.moveTo(0, -0.62);
  s.bezierCurveTo(-0.95, 0.02, -0.72, 0.72, -0.34, 0.66);
  s.bezierCurveTo(-0.12, 0.64, 0, 0.46, 0, 0.34);
  s.bezierCurveTo(0, 0.46, 0.12, 0.64, 0.34, 0.66);
  s.bezierCurveTo(0.72, 0.72, 0.95, 0.02, 0, -0.62);
  const geo = new THREE.ExtrudeGeometry(s, {depth, bevelEnabled: true, bevelThickness: 0.1, bevelSize: 0.09, bevelSegments: 6, curveSegments: 28});
  geo.translate(0, 0, -depth / 2);
  const m = new THREE.Mesh(geo, mat(color, 0.4));
  m.castShadow = m.receiveShadow = true;
  return m;
};
/** Beg sekolah untuk badan kanak-kanak; asalan = lantai di bawah watak, jadi letak dengan kedudukan & pusingan yang sama. */
export const backpack = (color = '#F2A03D', trim = '#D9812A'): THREE.Group => {
  const g = new THREE.Group();
  const a = mat(color, 0.75), b = mat(trim, 0.75);
  put(g, rbox(1.35, 1.6, 0.62, 0.3), a, [0, 3.05, -0.95]);
  put(g, rbox(1.0, 0.72, 0.26, 0.13), b, [0, 2.72, -1.3]);
  put(g, tube([[-0.18, 3.8, -0.85], [-0.14, 4.0, -0.85], [0.14, 4.0, -0.85], [0.18, 3.8, -0.85]], 0.05), b);
  for (const s of [-1, 1]) put(g, tube([[0.46 * s, 3.78, -0.75], [0.52 * s, 4.12, -0.3], [0.54 * s, 3.98, 0.3], [0.58 * s, 3.5, 0.62], [0.68 * s, 2.95, 0.5], [0.78 * s, 2.55, -0.05], [0.62 * s, 2.45, -0.68]], 0.105), b);
  return g;
};
