import React from 'react';
import {
  AbsoluteFill, at, AvatarPreset, Burst, C, Camera, Check, Closing, Cross, FiveIntro, Glow, IconPill, KIcon, LEAF,
  NightSky, Pill, Pop, PointScene, RED, SceneProps, Stamp, useCurrentFrame, Who,
} from '../_kit/kit';

/* ---------- watak cerita (rekaan) ---------- */
export const AMIR: AvatarPreset = {
  id: 'amir', skin: '#D9A47C', skinShade: '#BD8860', hair: 'short', hairColor: '#2A1C18', top: 'tee', topColor: '#4CB88A', topShade: '#36976E',
  accessory: null,
};
export const AYAH: AvatarPreset = {
  id: 'ayah-amir', skin: '#C99670', skinShade: '#AD7A54', hair: 'short', hairColor: '#1E140F', top: 'tee', topColor: '#3E5C9A', topShade: '#2E4678',
  accessory: null,
};

const BG = (a: string, b: string) => `linear-gradient(180deg, ${a} 0%, ${b} 100%)`;

type Mood = 'sad' | 'happy' | 'neutral' | 'shock' | 'tired' | 'curious';
type Pose = 'down' | 'wave' | 'clasp' | 'point' | 'chin';
const Amir: React.FC<{x: number; y: number; w: number; mood?: Mood; pose?: Pose}> = ({x, y, w, mood = 'sad', pose = 'clasp'}) => (
  <Who preset={AMIR} x={x} y={y} w={w} mood={mood} pose={pose} seed={521} />
);
const Ayah: React.FC<{x: number; y: number; w: number; mood?: Mood; pose?: Pose}> = ({x, y, w, mood = 'neutral', pose = 'clasp'}) => (
  <Who preset={AYAH} x={x} y={y} w={w} mood={mood} pose={pose} seed={522} />
);

const NoIcon: React.FC<{name: React.ComponentProps<typeof KIcon>['name']; f: number; a: number; size?: number}> = ({name, f, a, size = 76}) => (
  <div style={{position: 'relative', width: size, height: size}}>
    <KIcon name={name} size={size} f={f} />
    <div style={{position: 'absolute', left: 0, top: 0}}><Cross f={f - a - 6} size={size} /></div>
  </div>
);

/* ================= 0 — Hook ================= */
export const Intro: React.FC<SceneProps> = (p) => {
  const f = useCurrentFrame();
  return (
    <Camera dur={p.dur} to={1.08} panY={-20}>
      <NightSky seed={521} glow={C.yellow} />
      <Glow x={540} y={1100} r={460} color={C.yellow} opacity={0.18} />
      <Pop at={0.1} style={{left: 0, width: 1080, top: 560, display: 'flex', justifyContent: 'center'}}>
        <IconPill icon={<KIcon name="moon" size={56} f={f} />} text="Anak masih kencing malam?" size={44} />
      </Pop>
      <Pop at={at(p, 'walaupun', 1.5)} style={{left: 0, width: 1080, top: 690, display: 'flex', justifyContent: 'center'}}>
        <IconPill icon={<KIcon name="baby" size={56} f={f} />} text="Walaupun sudah besar" size={40} />
      </Pop>
      <div style={{position: 'absolute', left: 560, top: 1080}}><KIcon name="wetbed" size={340} f={f} /></div>
      <Amir x={140} y={1080} w={360} mood="sad" />
      <Pop at={at(p, 'jangan', 2.9)} style={{left: 0, width: 1080, top: 1460, display: 'flex', justifyContent: 'center'}}>
        <Pill text="Jangan marah dulu" bg={C.yellow} color={C.navy} size={56} />
      </Pop>
    </Camera>
  );
};

/* ================= 1 — Adik Amir: tak mahu tidur di rumah nenek ================= */
export const AmirScene: React.FC<SceneProps> = (p) => {
  const f = useCurrentFrame();
  return (
    <Camera dur={p.dur} to={1.08} panX={-20}>
      <AbsoluteFill style={{background: BG('#7FC4F2', '#F6D6A8')}} />
      <div style={{position: 'absolute', left: 0, top: 1400, width: 1080, height: 520, background: LEAF}} />
      <Pop at={0} style={{left: 60, top: 560}}><Pill text="Adik Amir, 7 tahun" bg={C.navy} color={C.yellow} size={50} /></Pop>
      <Pop at={at(p, 'cuti', 1.9)} style={{left: 60, top: 680}}><IconPill icon={<KIcon name="school" size={56} f={f} />} text="Cuti sekolah" size={40} /></Pop>
      <Pop at={at(p, 'mahu', 3.3)} style={{left: 60, top: 790}}><IconPill icon={<NoIcon name="bed" f={f} a={at(p, 'mahu', 3.3)} size={56} />} text="Tak mahu tidur di rumah nenek" size={34} bg={RED} color="#fff" /></Pop>
      <Pop at={at(p, 'malu', 6.0)} style={{left: 60, top: 900}}><IconPill icon={<KIcon name="smilemask" size={56} f={f} />} text="Malu, masih kencing malam" size={36} /></Pop>
      <Amir x={600} y={1120} w={340} mood="sad" pose="down" />
      <div style={{position: 'absolute', left: 140, top: 1120}}><KIcon name="door" size={280} f={f} /></div>
    </Camera>
  );
};

/* ================= 2 — Tilam basah, ayah marah ================= */
export const Basah: React.FC<SceneProps> = (p) => {
  const f = useCurrentFrame();
  const aAyah = at(p, 'ayahnya', 3.1);
  return (
    <Camera dur={p.dur} to={1.07} panY={-15}>
      <AbsoluteFill style={{background: BG(C.night[2], C.violet[0])}} />
      <Glow x={540} y={1100} r={420} color={C.violet[3]} opacity={0.2} />
      <Pop at={0.1} style={{left: 60, top: 560}}><IconPill icon={<KIcon name="wetbed" size={56} f={f} />} text="Hampir setiap pagi, tilam basah" size={34} /></Pop>
      <Pop at={aAyah} style={{left: 60, top: 680}}><IconPill icon={<KIcon name="bolt" size={56} f={f} />} text="Ayah pernah memarahinya" size={38} bg={RED} color="#fff" /></Pop>
      <Pop at={at(p, 'murung', 6.0)} style={{left: 60, top: 790}}><IconPill icon={<KIcon name="raincloud" size={56} f={f} />} text="Amir semakin murung" size={40} /></Pop>
      {f >= aAyah ? <Ayah x={60} y={980} w={440} mood="neutral" pose="point" /> : <div style={{position: 'absolute', left: 80, top: 1100}}><KIcon name="wetbed" size={360} f={f} /></div>}
      <Amir x={600} y={1140} w={320} mood="sad" pose="down" />
    </Camera>
  );
};

/* ================= 3 — Doktor: Amir sihat, kencing malam biasa ================= */
export const Diagnosis: React.FC<SceneProps> = (p) => {
  const f = useCurrentFrame();
  const aStamp = at(p, 'sihat', 2.8);
  return (
    <Camera dur={p.dur} to={1.1} panY={-10}>
      <AbsoluteFill style={{background: BG(C.night[3], C.violet[2])}} />
      <div style={{position: 'absolute', left: 0, top: 1400, width: 1080, height: 520, background: C.night[1]}} />
      <Glow x={540} y={900} r={480} color={C.yellow} opacity={0.25} />
      {f < aStamp - 6 ? <Pop at={0.1} style={{left: 0, width: 1080, top: 720, display: 'flex', justifyContent: 'center'}}><IconPill icon={<KIcon name="checklist" size={56} f={f} />} text="Doktor memeriksa Amir" size={44} /></Pop> : null}
      <Who preset={p.preset} x={20} y={1040} w={460} mood="neutral" pose={f < aStamp ? 'chin' : 'point'} />
      <Ayah x={560} y={1020} w={400} mood="curious" />
      <Amir x={790} y={1250} w={230} mood="curious" />
      <Stamp f={f} a={aStamp} top="AMIR SIHAT" big="KENCING MALAM BIASA" sub="Enuresis malam" bigSize={56} y={630} />
    </Camera>
  );
};

/* ================= 4 — Boleh diatasi + 5 perkara ================= */
export const Lima: React.FC<SceneProps> = (p) => (
  <FiveIntro
    p={p}
    aFive={at(p, 'lima perkara', 2.6)}
    sub="perkara ibu bapa perlu tahu"
    glow={C.yellow}
    head={
      <Pop at={0.1} style={{left: 0, width: 1080, top: 580, display: 'flex', justifyContent: 'center'}}>
        <IconPill icon={<Check size={52} />} text="Kencing malam boleh diatasi" size={42} />
      </Pop>
    }
  />
);

/* ================= 5–9 — #1–#5 ================= */
export const Biasa: React.FC<SceneProps> = (p) => {
  const f = useCurrentFrame();
  const aMalas = at(p, 'malas', 3.5);
  return (
    <PointScene
      p={p}
      title="BIASA PADA KANAK-KANAK"
      titleSize={66}
      bg={BG(C.night[1], C.violet[0])}
      hero={<KIcon name="moon" size={240} f={f} />}
      items={[
        {a: at(p, 'kanak-kanak', 1.9), icon: <KIcon name="baby" size={76} f={f} />, text: 'Biasa pada kanak-kanak', bg: C.green, size: 32},
        {a: aMalas, icon: <NoIcon name="question" f={f} a={aMalas} />, text: 'Bukan malas atau degil', size: 32},
        {a: at(p, 'matang', 6.0), icon: <KIcon name="bladder" size={76} f={f} />, text: 'Badan belum matang menahan kencing', bg: C.labelPink, size: 24},
      ]}
    />
  );
};

export const Marah: React.FC<SceneProps> = (p) => {
  const f = useCurrentFrame();
  const aMarah = at(p, 'marah', 0.8);
  return (
    <PointScene
      p={p}
      title="JANGAN MARAH"
      titleSize={92}
      bg={BG(C.night[0], '#5A1F3A')}
      glow={RED}
      hero={<KIcon name="hug" size={240} f={f} />}
      items={[
        {a: aMarah, icon: <NoIcon name="bolt" f={f} a={aMarah} />, text: 'Jangan marah atau menghukum', bg: RED, size: 28},
        {a: at(p, 'memburukkan', 3.0), icon: <KIcon name="warning" size={76} />, text: 'Boleh memburukkan keadaan', size: 30},
        {a: at(p, 'puji', 4.4), icon: <KIcon name="star" size={76} f={f} />, text: 'Puji usaha anak', bg: C.green, size: 34},
      ]}
    />
  );
};

export const Minum: React.FC<SceneProps> = (p) => {
  const f = useCurrentFrame();
  const aKafein = at(p, 'berkafein', 5.7);
  return (
    <PointScene
      p={p}
      title="MINUM WAKTU SIANG"
      titleSize={76}
      bg={BG(C.night[1], '#1F4A4A')}
      glow={C.green}
      hero={<KIcon name="sun" size={240} f={f} />}
      items={[
        {a: at(p, 'siang', 2.1), icon: <KIcon name="sun" size={76} f={f} />, text: 'Minum cukup air waktu siang', bg: C.green, size: 28},
        {a: at(p, 'enam', 3.3), icon: <KIcon name="cup" size={76} f={f} />, text: 'Kira-kira 6–8 cawan', size: 34},
        {a: aKafein, icon: <NoIcon name="coffee" f={f} a={aKafein} />, text: 'Elak teh, kopi, minuman bergas', bg: C.labelPink, size: 26},
      ]}
      mood="happy"
    />
  );
};

export const Tidur: React.FC<SceneProps> = (p) => {
  const f = useCurrentFrame();
  return (
    <PointScene
      p={p}
      title="KENCING SEBELUM TIDUR"
      titleSize={70}
      bg={BG(C.night[1], C.violet[0])}
      glow={C.yellow}
      hero={<KIcon name="lamp" size={240} f={f} />}
      items={[
        {a: at(p, 'sebelum', 0.7), icon: <KIcon name="toilet" size={76} f={f} />, text: 'Kencing sebelum tidur', bg: C.green, size: 32},
        {a: at(p, 'tandas', 3.4), icon: <KIcon name="door" size={76} f={f} />, text: 'Mudah ke tandas waktu malam', size: 28},
        {a: at(p, 'lampu', 4.8), icon: <KIcon name="lamp" size={76} f={f} />, text: 'Lampu kecil di laluan', bg: C.labelPink, size: 32},
      ]}
      mood="happy"
    />
  );
};

export const Bantu: React.FC<SceneProps> = (p) => {
  const f = useCurrentFrame();
  return (
    <PointScene
      p={p}
      title="DOKTOR BOLEH BANTU"
      titleSize={74}
      bg={BG(C.night[1], '#1F4A4A')}
      glow={C.green}
      hero={<KIcon name="bell" size={240} f={f} />}
      items={[
        {a: at(p, 'umur', 1.1), icon: <KIcon name="calendar" size={76} f={f} />, text: 'Selepas umur 5 tahun', size: 34},
        {a: at(p, 'penggera', 3.9), icon: <KIcon name="bell" size={76} f={f} />, text: 'Alat penggera kencing malam', bg: C.green, size: 28},
        {a: at(p, 'ubat', 5.5), icon: <KIcon name="pill" size={76} f={f} />, text: 'Atau ubat jika sesuai', bg: C.labelPink, size: 32},
      ]}
    />
  );
};

/* ================= 10 — Jumpa doktor jika ================= */
export const Doktor: React.FC<SceneProps> = (p) => {
  const f = useCurrentFrame();
  return (
    <PointScene
      p={p}
      title="JUMPA DOKTOR JIKA"
      titleSize={78}
      bg={BG(C.night[0], '#5A1F3A')}
      glow={RED}
      grid
      items={[
        {a: at(p, 'kembali', 1.4), icon: <KIcon name="wetbed" size={90} f={f} />, text: 'Basah semula selepas 6 bulan kering', bg: RED, size: 24},
        {a: at(p, 'pedih', 4.4), icon: <KIcon name="bladder" size={90} f={f} />, text: 'Pedih ketika kencing', size: 24},
        {a: at(p, 'dahaga', 6.0), icon: <KIcon name="cup" size={90} f={f} />, text: 'Sering dahaga', size: 28},
        {a: at(p, 'siang', 7.1), icon: <KIcon name="sun" size={90} f={f} />, text: 'Siang pun basah', bg: RED, size: 28},
      ]}
    />
  );
};

/* ================= 11 — Kering, tidur di rumah nenek ================= */
export const Pulih: React.FC<SceneProps> = (p) => {
  const f = useCurrentFrame();
  const aKering = at(p, 'kering', 1.6);
  return (
    <Camera dur={p.dur} to={1.08} panY={-15}>
      <AbsoluteFill style={{background: BG('#7FC4F2', '#F6D6A8')}} />
      <div style={{position: 'absolute', left: 0, top: 1380, width: 1080, height: 540, background: LEAF}} />
      <Pop at={0.1} style={{left: 60, top: 560}}><IconPill icon={<KIcon name="bell" size={56} f={f} />} text="Dengan alat penggera" size={42} /></Pop>
      <Pop at={aKering} style={{left: 60, top: 680}}><Pill text="Kering beberapa minggu kemudian!" bg={C.green} size={44} /></Pop>
      <Pop at={at(p, 'nenek', 5.0)} style={{left: 60, top: 800}}><IconPill icon={<KIcon name="bed" size={56} f={f} />} text="Tidur di rumah nenek" size={40} /></Pop>
      <Ayah x={60} y={980} w={420} mood="happy" />
      <Amir x={520} y={1100} w={330} mood="happy" pose="wave" />
      <Burst f={f} a={aKering} x={680} y={1120} />
    </Camera>
  );
};

/* ================= 12 — Penutup ================= */
export const Penutup: React.FC<SceneProps> = (p) => {
  const f = useCurrentFrame();
  return (
    <Closing
      p={p}
      aSaya={at(p, 'saya doktor', 4.7)}
      lines={[
        {a: at(p, 'anak', 0.1), node: <IconPill icon={<KIcon name="moon" size={60} f={f} />} text="Anak masih kencing malam?" size={42} />},
        {a: at(p, 'bukan', 1.3), node: <Pill text="Bukan salah dia" bg={C.labelPink} size={54} />},
        {a: at(p, 'sabar', 2.7), node: <IconPill icon={<KIcon name="hug" size={56} f={f} />} text="Sabar & dapatkan bantuan" size={40} bg={C.green} color="#fff" />},
      ]}
    />
  );
};

export const SCENES: Record<string, React.FC<SceneProps>> = {
  intro: Intro, amir: AmirScene, basah: Basah, diagnosis: Diagnosis, lima: Lima,
  biasa: Biasa, marah: Marah, minum: Minum, tidur: Tidur, bantu: Bantu,
  doktor: Doktor, pulih: Pulih, penutup: Penutup,
};
