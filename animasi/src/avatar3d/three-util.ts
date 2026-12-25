import * as THREE from 'three';
import {MeshData} from './geo';

export const toGeo = (m: MeshData): THREE.BufferGeometry => {
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(m.pos, 3));
  g.setAttribute('normal', new THREE.BufferAttribute(m.nor, 3));
  if (m.col) g.setAttribute('color', new THREE.BufferAttribute(m.col, 3));
  g.setIndex(new THREE.BufferAttribute(m.idx, 1));
  return g;
};

/** Cahaya persekitaran lembut (kotak cahaya studio) untuk kilauan rambut, mata dan cermin mata. */
export const studioEnv = (r: THREE.WebGLRenderer): THREE.Texture => {
  const s = new THREE.Scene();
  const room = new THREE.Mesh(new THREE.BoxGeometry(20, 20, 20), new THREE.MeshBasicMaterial({side: THREE.BackSide, color: new THREE.Color(0.32, 0.3, 0.36)}));
  s.add(room);
  const panel = (x: number, y: number, z: number, w: number, h: number, c: THREE.Color) => {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({color: c, side: THREE.DoubleSide}));
    m.position.set(x, y, z);
    m.lookAt(0, 0, 0);
    s.add(m);
  };
  panel(-7, 6, 6, 7, 7, new THREE.Color(5, 4.8, 4.5));
  panel(8, 3, 4, 4, 8, new THREE.Color(1.8, 1.7, 2.2));
  panel(0, 9.5, 0, 9, 9, new THREE.Color(2.4, 2.4, 2.6));
  panel(5, 2, -8, 6, 8, new THREE.Color(2.2, 1.6, 3));
  panel(0, -9.5, 0, 14, 14, new THREE.Color(0.3, 0.22, 0.26));
  const pm = new THREE.PMREMGenerator(r);
  const t = pm.fromScene(s, 0.035).texture;
  pm.dispose();
  return t;
};
