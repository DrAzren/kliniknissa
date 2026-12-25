// Barisan watak 3D. Dr. Azren ikut helaian rasmi "Dr. Azren – Spread Positivity" (scrubs teal, cermin mata bulat, stetoskop, jam).
import type {Preset3D} from './character';

const base = {skinShade: ''} as const;
export const CAST = {
  azren: {...base, id: 'azren3d', kind: 'man', skin: '#EDB68C', hair: 'side-part', hairColor: '#1d1717', top: 'scrubs', topColor: '#17857E', accessory: 'glasses-round', glassesColor: '#6d6a72', stethoscope: true, watch: true},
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
} satisfies Record<string, Preset3D>;
