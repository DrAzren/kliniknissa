// Barisan watak 3D. Dr. Azren ikut helaian rasmi "Dr. Azren – Spread Positivity" (scrubs teal, cermin mata bulat, stetoskop, jam).
// Dr. Aminah ikut reka bentuk video gout 5 Nov (tudung turquoise dililit, kot putih terbuka, tunik navy, stetoskop navy).
import type {Preset3D} from './character';

const base = {skinShade: ''} as const;
export const CAST = {
  azren: {...base, id: 'azren3d', kind: 'man', skin: '#EDB68C', hair: 'side-part', hairColor: '#1d1717', top: 'scrubs', topColor: '#17857E', accessory: 'glasses-round', glassesColor: '#6d6a72', stethoscope: true, watch: true},
  aminah: {...base, id: 'aminah3d', kind: 'woman', skin: '#E3AC88', hair: 'hijab', hairColor: '#2A1C18', browColor: '#38241c', hijabColor: '#34AEBC', hijabStyle: 'lilit', capColor: '#1E3563', top: 'coat', topColor: '#F1F3F9', innerColor: '#1F3A72', bottomColor: '#1B2E57', shoeColor: '#23283A', stethoscope: true, stethoColor: '#22386B', iris: '#6A3517', lip: '#D9707A', blush: 0.8},
  suraya: {...base, id: 'suraya', skin: '#E3AA80', hair: 'hijab', hairColor: '#2A1C18', hijabColor: '#C77B8B', top: 'kurung', topColor: '#D9A441'},
  ayah: {...base, id: 'ayah', skin: '#CF9A70', hair: 'short', hairColor: '#1E1512', top: 'tee', topColor: '#3E6FB0', accessory: null, moustache: true, bottomColor: '#4A4038'},
  atok: {...base, id: 'atok', skin: '#C99268', hair: 'short-grey', hairColor: '#C9C6C6', top: 'tee', topColor: '#7C9A6B', accessory: 'glasses', glassesColor: '#4b3a30', bottomColor: '#6B5A4A'},
  nenek: {...base, id: 'nenek', kind: 'elderWoman', skin: '#D3A078', hair: 'hijab', hairColor: '#999999', hijabColor: '#EFE9E2', top: 'kurung', topColor: '#7A5AA8', accessory: 'glasses-round', glassesColor: '#7a5a3a'},
  budak: {...base, id: 'budak', kind: 'child', skin: '#E8B088', hair: 'boy', hairColor: '#2A1D18', top: 'tee', topColor: '#F2A03D', bottomColor: '#3F5AA8'},
  adik: {...base, id: 'adik', kind: 'child', girl: true, skin: '#EFC09A', hair: 'girl', hairColor: '#2b1b17', top: 'tee', topColor: '#E77FA8', bottomColor: '#6B5BB5'},
  /* 25 Dis: berhenti merokok */
  zaki: {...base, id: 'zaki', skin: '#D2A077', hair: 'short', hairColor: '#1E1512', top: 'tee', topColor: '#C8603C', accessory: null, moustache: true, bottomColor: '#39415C'},
  anakZaki: {...base, id: 'anakZaki', kind: 'child', skin: '#DCA77F', hair: 'boy', hairColor: '#211713', top: 'tee', topColor: '#4C9FDB', bottomColor: '#39415C'},
  /* 25 Dis: demensia */
  rokiah: {...base, id: 'rokiah', kind: 'elderWoman', skin: '#D3A078', hair: 'hijab', hairColor: '#8d8d8d', browColor: '#6f625c', hijabColor: '#F1E9DF', top: 'kurung', topColor: '#7FA36B', accessory: 'glasses-round', glassesColor: '#7a5a3a'},
  aida: {...base, id: 'aida', skin: '#E0A67D', hair: 'hijab', hairColor: '#2A1C18', hijabColor: '#4E8FB5', top: 'kurung', topColor: '#E88F6C'},
  /* 25 Dis: takut ke sekolah */
  damia: {...base, id: 'damia', kind: 'child', girl: true, skin: '#EDBB93', hair: 'hijab', hairColor: '#2b1b17', hijabColor: '#F6F4F8', top: 'kurung', topColor: '#F6F4F8', bottomColor: '#2C93BD', shoeColor: '#26242B'},
  ibuDamia: {...base, id: 'ibuDamia', skin: '#E8B28A', hair: 'hijab', hairColor: '#2A1C18', hijabColor: '#E9AFC0', top: 'kurung', topColor: '#A83E72'},
  kawan: {...base, id: 'kawan', skin: '#C9966B', hair: 'short', hairColor: '#2A1C16', top: 'tee', topColor: '#5E8C5A', accessory: null, bottomColor: '#3A3A44'},
  abang: {...base, id: 'abang', skin: '#D9A277', hair: 'short', hairColor: '#1E1512', top: 'tee', topColor: '#4C74B8', accessory: 'glasses', glassesColor: '#2b2b33', bottomColor: '#45414F'},
  cucu: {...base, id: 'cucu', kind: 'child', skin: '#E2AC83', hair: 'boy', hairColor: '#241813', top: 'tee', topColor: '#F2A03D', bottomColor: '#3F5AA8'},
  damiaRumah: {...base, id: 'damiaRumah', kind: 'child', girl: true, skin: '#EDBB93', hair: 'hijab', hairColor: '#2b1b17', hijabColor: '#F2A7C3', top: 'tee', topColor: '#8C7BE0', bottomColor: '#4F5FB0'},
  cikgu: {...base, id: 'cikgu', skin: '#D9A074', hair: 'hijab', hairColor: '#2A1C18', hijabColor: '#3E7C86', top: 'kurung', topColor: '#6FB3A8'},
  murid: {...base, id: 'murid', kind: 'child', skin: '#D59F76', hair: 'boy', hairColor: '#1f1512', top: 'tee', topColor: '#F6F4F8', bottomColor: '#2E4A7A', shoeColor: '#26242B'},
  muridP: {...base, id: 'muridP', kind: 'child', girl: true, skin: '#F0C39E', hair: 'girl', hairColor: '#2b1b17', top: 'tee', topColor: '#F6F4F8', bottomColor: '#2C93BD', shoeColor: '#26242B'},
  /* ramai warga emas (babak statistik) */
  atok2: {...base, id: 'atok2', skin: '#D8A57C', hair: 'short-grey', hairColor: '#DAD8D8', top: 'tee', topColor: '#5C8FC2', accessory: null, moustache: true, bottomColor: '#4A4650'},
  atok3: {...base, id: 'atok3', skin: '#B9845C', hair: 'short-grey', hairColor: '#BDBABA', top: 'tee', topColor: '#C97B4A', accessory: 'glasses', glassesColor: '#2f2a28', bottomColor: '#55504A'},
  nenek2: {...base, id: 'nenek2', kind: 'elderWoman', skin: '#E0B08A', hair: 'hijab', hairColor: '#999999', browColor: '#7a6d66', hijabColor: '#A9C7E8', top: 'kurung', topColor: '#4F74A8'},
  nenek3: {...base, id: 'nenek3', kind: 'elderWoman', skin: '#C9946B', hair: 'hijab', hairColor: '#999999', browColor: '#6b5f59', hijabColor: '#E9C2CF', top: 'kurung', topColor: '#B0567C', accessory: 'glasses-round', glassesColor: '#5a3a3a'},
  /* 31 Dis: PMOS */
  balqis: {...base, id: 'balqis', skin: '#E6B08A', hair: 'hijab', hairColor: '#2A1C18', hijabColor: '#F4D9A0', top: 'kurung', topColor: '#D2566C', iris: '#4A2A18'},
  /* 31 Dis: kerap marah */
  intan: {...base, id: 'intan', skin: '#DDA47C', hair: 'hijab', hairColor: '#2A1C18', hijabColor: '#B24A62', top: 'kurung', topColor: '#4A6DB5'},
  harith: {...base, id: 'harith', kind: 'child', skin: '#DDA880', hair: 'boy', hairColor: '#1f1512', top: 'tee', topColor: '#F6F4F8', bottomColor: '#2E4A7A', shoeColor: '#26242B'},
  /* 31 Dis: rabun jauh */
  alya: {...base, id: 'alya', kind: 'child', girl: true, skin: '#EDBE98', hair: 'girl', hairColor: '#2b1b17', top: 'tee', topColor: '#F2B33D', bottomColor: '#4F5FB0', shoeColor: '#D9546A'},
  alyaKaca: {...base, id: 'alyaKaca', kind: 'child', girl: true, skin: '#EDBE98', hair: 'girl', hairColor: '#2b1b17', top: 'tee', topColor: '#F2B33D', bottomColor: '#4F5FB0', shoeColor: '#D9546A', accessory: 'glasses-round', glassesColor: '#D9436F'},
  alyaSek: {...base, id: 'alyaSek', kind: 'child', girl: true, skin: '#EDBE98', hair: 'girl', hairColor: '#2b1b17', top: 'tee', topColor: '#F6F4F8', bottomColor: '#2C93BD', shoeColor: '#26242B'},
  alyaSekKaca: {...base, id: 'alyaSekKaca', kind: 'child', girl: true, skin: '#EDBE98', hair: 'girl', hairColor: '#2b1b17', top: 'tee', topColor: '#F6F4F8', bottomColor: '#2C93BD', shoeColor: '#26242B', accessory: 'glasses-round', glassesColor: '#D9436F'},
  kawanAlya: {...base, id: 'kawanAlya', kind: 'child', skin: '#C98F66', hair: 'boy', hairColor: '#1f1512', top: 'tee', topColor: '#3FA796', bottomColor: '#5A4B8A', shoeColor: '#F2F2F2'},
  ibuAlya: {...base, id: 'ibuAlya', skin: '#E2AD86', hair: 'hijab', hairColor: '#2A1C18', hijabColor: '#8FB7DE', top: 'kurung', topColor: '#C4668C'},
  harithRumah: {...base, id: 'harithRumah', kind: 'child', skin: '#DDA880', hair: 'boy', hairColor: '#1f1512', top: 'tee', topColor: '#7FBCE8', bottomColor: '#4F5F9A'},
  kawanBalqis: {...base, id: 'kawanBalqis', skin: '#D9A075', hair: 'hijab', hairColor: '#2A1C18', hijabColor: '#7FC2A8', top: 'kurung', topColor: '#5A66BE'},
  ibuBayi: {...base, id: 'ibuBayi', skin: '#D9A074', hair: 'hijab', hairColor: '#2A1C18', hijabColor: '#C9A7E8', top: 'kurung', topColor: '#7C5AB8'},
  bapaBayi: {...base, id: 'bapaBayi', skin: '#C9966B', hair: 'short', hairColor: '#2A1C16', top: 'tee', topColor: '#4F9A8A', accessory: null, bottomColor: '#3A3A44'},
  bayi: {...base, id: 'bayi', kind: 'baby', skin: '#EDBE98', hair: 'baby', hairColor: '#3a2620', top: 'tee', topColor: '#FFF1D6', bottomColor: '#FFF1D6', shoeColor: '#FFF1D6', blush: 1},
} satisfies Record<string, Preset3D>;
