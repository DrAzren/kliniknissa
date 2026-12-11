import React from 'react';
import {
  AbsoluteFill, at, AvatarPreset, Burst, C, Camera, Check, Closing, Cross, FiveIntro, Glow, IconPill, KIcon, LEAF,
  NightSky, Pill, Pop, PointScene, RED, SceneProps, Stamp, useCurrentFrame, Who,
} from '../_kit/kit';

/* ---------- watak cerita (rekaan) ---------- */
export const MIRA: AvatarPreset = {
  id: 'mira', skin: '#DDA884', skinShade: '#C18C68', hair: 'short', hairColor: '#2E1C14', top: 'tee', topColor: '#F29CBC', topShade: '#D97EA0',
  accessory: null,
};
export const IBU: AvatarPreset = {
  id: 'ibu-mira', skin: '#D49C74', skinShade: '#B9805A', hair: 'hijab', hairColor: '#2A1C24', top: 'kurung', topColor: '#2BB3A3', topShade: '#1F8F82',
  hijabColor: '#F6C945', hijabShade: '#D9AE2C', accessory: null,
};

const BG = (a: string, b: string) => `linear-gradient(180deg, ${a} 0%, ${b} 100%)`;

const Kid: React.FC<{x: number; y: number; w: number; mood?: 'sad' | 'happy' | 'neutral' | 'shock' | 'tired' | 'curious'; pose?: 'down' | 'wave' | 'clasp'}> = ({x, y, w, mood = 'neutral', pose = 'clasp'}) => (
  <Who preset={MIRA} x={x} y={y} w={w} mood={mood} pose={pose} seed={491} bow={C.labelPink} />
);

const NoIcon: React.FC<{name: React.ComponentProps<typeof KIcon>['name']; f: number; a: number; size?: number}> = ({name, f, a, size = 76}) => (
  <div style={{position: 'relative', width: size, height: size}}>
    <KIcon name={name} size={size} f={f} />
    <div style={{position: 'absolute', left: 0, top: 0}}><Cross f={f - a - 6} size={size} /></div>
  </div>
);

/* Tanda gatal: garis kecil berkelip di atas kepala */
const Itch: React.FC<{f: number; x: number; y: number}> = ({f, x, y}) => (
  <svg width={200} height={110} style={{position: 'absolute', left: x, top: y}}>
    {[0, 1, 2].map((i) => (
      <path key={i} d={`M ${30 + i * 60} ${70 - 20 * Math.abs(Math.sin(f / 4 + i))} l 14 -26`} stroke={C.yellow} strokeWidth={8} strokeLinecap="round"
        opacity={0.4 + 0.6 * Math.abs(Math.sin(f / 4 + i))} />
    ))}
  </svg>
);

/* ================= 0 — Hook: anak selalu garu kepala ================= */
export const Intro: React.FC<SceneProps> = (p) => {
  const f = useCurrentFrame();
  const aKutu = at(p, 'mungkin', 3.2);
  return (
    <Camera dur={p.dur} to={1.08} panY={-20}>
      <NightSky seed={491} glow={C.yellow} />
      <Glow x={540} y={1050} r={460} color={C.yellow} opacity={0.18} />
      <Pop at={0.1} style={{left: 0, width: 1080, top: 560, display: 'flex', justifyContent: 'center'}}>
        <IconPill icon={<KIcon name="louse" size={56} f={f} />} text="Anak selalu garu kepala?" size={46} />
      </Pop>
      <Pop at={at(p, 'malam', 2.3)} style={{left: 0, width: 1080, top: 690, display: 'flex', justifyContent: 'center'}}>
        <IconPill icon={<KIcon name="moon" size={56} f={f} />} text="Terutama waktu malam" size={40} />
      </Pop>
      <Kid x={150} y={1000} w={400} mood="tired" />
      <Itch f={f} x={250} y={900} />
      <div style={{position: 'absolute', left: 640, top: 1000}}><KIcon name="louse" size={280} f={f} /></div>
      <Pop at={aKutu} style={{left: 0, width: 1080, top: 1420, display: 'flex', justifyContent: 'center'}}><Pill text="Mungkin ada kutu" bg={C.yellow} color={C.navy} size={56} /></Pop>
    </Camera>
  );
};

/* ================= 1 — Adik Mira, 7: 2 minggu garu kepala ================= */
export const MiraScene: React.FC<SceneProps> = (p) => {
  const f = useCurrentFrame();
  return (
    <Camera dur={p.dur} to={1.08} panX={-20}>
      <AbsoluteFill style={{background: BG(C.violet[0], C.pink[0])}} />
      <div style={{position: 'absolute', left: 0, top: 1420, width: 1080, height: 500, background: '#DDE3F0'}} />
      <Pop at={0} style={{left: 60, top: 560}}><Pill text="Adik Mira, 7 tahun" bg={C.navy} color={C.yellow} size={50} /></Pop>
      <Pop at={at(p, 'sejak', 2.0)} style={{left: 60, top: 680}}><IconPill icon={<KIcon name="calendar" size={56} f={f} />} text="Sejak 2 minggu" size={40} /></Pop>
      <Pop at={at(p, 'menggaru', 4.0)} style={{left: 60, top: 790}}><IconPill icon={<KIcon name="louse" size={56} f={f} />} text="Asyik garu kepala" size={40} bg={RED} color="#fff" /></Pop>
      <Pop at={at(p, 'susah', 5.4)} style={{left: 60, top: 900}}><IconPill icon={<KIcon name="zzz" size={56} f={f} />} text="Susah tidur" size={40} /></Pop>
      <Kid x={560} y={1060} w={380} mood="tired" />
      <Itch f={f} x={660} y={960} />
      <div style={{position: 'absolute', left: 220, top: 1180}}><KIcon name="school" size={260} f={f} /></div>
    </Camera>
  );
};

/* ================= 2 — Ibu menyelak rambut: telur & kutu ================= */
export const Selak: React.FC<SceneProps> = (p) => {
  const f = useCurrentFrame();
  const aGerak = at(p, 'bergerak', 6.3);
  return (
    <Camera dur={p.dur} to={1.07} panY={-15}>
      <AbsoluteFill style={{background: BG(C.night[2], C.violet[0])}} />
      <Glow x={540} y={1100} r={420} color={C.yellow} opacity={0.2} />
      <Pop at={0.1} style={{left: 60, top: 560}}><IconPill icon={<KIcon name="comb" size={56} f={f} />} text="Ibu selak rambut Mira" size={40} /></Pop>
      <Pop at={at(p, 'telur', 3.1)} style={{left: 60, top: 680}}><IconPill icon={<KIcon name="nit" size={56} f={f} />} text="Telur putih melekat pada rambut" size={34} /></Pop>
      <Pop at={aGerak} style={{left: 60, top: 790}}><IconPill icon={<KIcon name="louse" size={56} f={f} />} text="Ada yang bergerak!" size={40} bg={RED} color="#fff" /></Pop>
      <Who preset={IBU} x={40} y={1000} w={420} mood={f < at(p, 'terkejut', 1.8) ? 'curious' : 'shock'} pose="clasp" seed={492} />
      <Kid x={480} y={1140} w={300} mood="neutral" />
      <div style={{position: 'absolute', left: 790, top: 980}}><KIcon name="nit" size={200} f={f} /></div>
      <Pop at={aGerak} style={{left: 800, top: 1220}}><KIcon name="louse" size={180} f={f} /></Pop>
    </Camera>
  );
};

/* ================= 3 — Doktor: kutu kepala ================= */
export const Diagnosis: React.FC<SceneProps> = (p) => {
  const f = useCurrentFrame();
  const aStamp = at(p, 'mira', 2.5);
  return (
    <Camera dur={p.dur} to={1.1} panY={-10}>
      <AbsoluteFill style={{background: BG(C.night[3], C.violet[2])}} />
      <div style={{position: 'absolute', left: 0, top: 1400, width: 1080, height: 520, background: C.night[1]}} />
      <Glow x={540} y={900} r={480} color={C.yellow} opacity={0.25} />
      {f < aStamp - 6 ? <Pop at={0.1} style={{left: 0, width: 1080, top: 720, display: 'flex', justifyContent: 'center'}}><IconPill icon={<KIcon name="comb" size={56} f={f} />} text="Doktor memeriksa rambut" size={44} /></Pop> : null}
      <Who preset={p.preset} x={20} y={1040} w={460} mood="neutral" pose={f < aStamp ? 'chin' : 'point'} />
      <Who preset={IBU} x={560} y={1020} w={400} mood="curious" pose="clasp" seed={492} />
      <Kid x={780} y={1240} w={230} mood="neutral" />
      <Stamp f={f} a={aStamp} top="DIAGNOSIS" big="KUTU KEPALA" sub="Pediculosis capitis" bigSize={96} y={560} />
    </Camera>
  );
};

/* ================= 4 — Boleh dirawat di rumah + 5 perkara ================= */
export const Lima: React.FC<SceneProps> = (p) => (
  <FiveIntro
    p={p}
    aFive={at(p, 'lima perkara', 2.5)}
    sub="perkara ibu bapa perlu tahu"
    glow={C.yellow}
    head={
      <Pop at={0.1} style={{left: 0, width: 1080, top: 580, display: 'flex', justifyContent: 'center'}}>
        <IconPill icon={<Check size={52} />} text="Boleh dirawat di rumah" size={44} />
      </Pop>
    }
  />
);

/* ================= 5–9 — #1–#5 ================= */
export const Sebab: React.FC<SceneProps> = (p) => {
  const f = useCurrentFrame();
  const aKotor = at(p, 'bukan', 5.9);
  return (
    <PointScene
      p={p}
      title="BUKAN KERANA KOTOR"
      titleSize={74}
      bg={BG(C.night[1], C.violet[0])}
      hero={<KIcon name="school" size={240} f={f} />}
      items={[
        {a: at(p, 'kanak-kanak', 2.4), icon: <KIcon name="school" size={76} f={f} />, text: 'Biasa pada kanak-kanak sekolah', size: 28},
        {a: at(p, 'bersentuhan', 4.9), icon: <KIcon name="group" size={76} f={f} />, text: 'Merebak bila kepala bersentuhan', bg: C.labelPink, size: 26},
        {a: aKotor, icon: <NoIcon name="soap" f={f} a={aKotor} />, text: 'Bukan tanda kotor', bg: C.green, size: 34},
      ]}
    />
  );
};

export const Tanda: React.FC<SceneProps> = (p) => {
  const f = useCurrentFrame();
  return (
    <PointScene
      p={p}
      title="TANDA KUTU"
      titleSize={92}
      bg={BG(C.night[0], '#5A1F3A')}
      glow={RED}
      grid
      items={[
        {a: at(p, 'gatal', 2.0), icon: <KIcon name="louse" size={90} f={f} />, text: 'Kepala gatal', bg: RED, size: 30},
        {a: at(p, 'telur', 3.0), icon: <KIcon name="nit" size={90} f={f} />, text: 'Telur putih melekat', size: 26},
        {a: at(p, 'telinga', 6.0), icon: <KIcon name="ear" size={90} f={f} />, text: 'Belakang telinga & tengkuk', bg: RED, size: 22},
        {a: at(p, 'rawat', 7.5), icon: <Check size={84} />, text: 'Rawat jika ada kutu hidup', bg: C.green, size: 22},
      ]}
    />
  );
};

export const Sikat: React.FC<SceneProps> = (p) => {
  const f = useCurrentFrame();
  return (
    <PointScene
      p={p}
      title="SIKAT BASAH"
      titleSize={92}
      bg={BG(C.night[1], '#1F4A4A')}
      glow={C.green}
      grid
      items={[
        {a: at(p, 'perapi', 2.4), icon: <KIcon name="bottle" size={90} f={f} />, text: 'Sapu perapi rambut', size: 26},
        {a: at(p, 'bergigi', 4.8), icon: <KIcon name="comb" size={90} f={f} />, text: 'Sikat kutu bergigi halus', bg: C.green, size: 24},
        {a: at(p, 'akar', 6.0), icon: <KIcon name="repeat" size={90} f={f} />, text: 'Dari akar ke hujung', size: 26},
        {a: at(p, 'ulang', 7.5), icon: <KIcon name="calendar" size={90} f={f} />, text: 'Setiap 3–4 hari, 2 minggu', bg: C.labelPink, size: 22},
      ]}
      mood="happy"
    />
  );
};

export const Ubat: React.FC<SceneProps> = (p) => {
  const f = useCurrentFrame();
  return (
    <PointScene
      p={p}
      title="UBAT DARI FARMASI"
      titleSize={78}
      bg={BG(C.night[1], C.violet[0])}
      hero={<KIcon name="pillbottle" size={240} />}
      items={[
        {a: at(p, 'ubat', 0.7), icon: <KIcon name="pillbottle" size={76} />, text: 'Ubat kutu dari farmasi', bg: C.green, size: 32},
        {a: at(p, 'arahan', 4.0), icon: <KIcon name="checklist" size={76} f={f} />, text: 'Ikut arahan dengan betul', size: 32},
        {a: at(p, 'tanya', 5.3), icon: <KIcon name="baby" size={76} f={f} />, text: 'Anak kecil: tanya ahli farmasi', bg: C.labelPink, size: 28},
      ]}
    />
  );
};

export const Keluarga: React.FC<SceneProps> = (p) => {
  const f = useCurrentFrame();
  const aCukur = at(p, 'cukur', 5.9);
  return (
    <PointScene
      p={p}
      title="PERIKSA SEISI RUMAH"
      titleSize={74}
      bg={BG(C.night[1], '#1F4A4A')}
      glow={C.green}
      hero={<KIcon name="group" size={240} f={f} />}
      items={[
        {a: at(p, 'semua', 1.3), icon: <KIcon name="group" size={76} f={f} />, text: 'Periksa semua ahli keluarga', bg: C.green, size: 30},
        {a: at(p, 'rawat', 2.9), icon: <KIcon name="calendar" size={76} f={f} />, text: 'Rawat pada hari yang sama', size: 30},
        {a: aCukur, icon: <NoIcon name="razor" f={f} a={aCukur} />, text: 'Tak perlu cukur kepala', bg: C.labelPink, size: 30},
      ]}
      mood="happy"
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
      hero={<KIcon name="hospital" size={240} />}
      items={[
        {a: at(p, 'luka', 1.9), icon: <KIcon name="warning" size={76} />, text: 'Kulit kepala luka bernanah', bg: RED, size: 30},
        {a: at(p, 'ruam', 3.1), icon: <KIcon name="rash" size={76} f={f} />, text: 'Ruam teruk', size: 34},
        {a: at(p, 'masih', 4.6), icon: <KIcon name="louse" size={76} f={f} />, text: 'Kutu masih ada selepas rawatan', bg: RED, size: 26},
      ]}
    />
  );
};

/* ================= 11 — 2 minggu: bersih, tidur lena ================= */
export const Pulih: React.FC<SceneProps> = (p) => {
  const f = useCurrentFrame();
  const aBersih = at(p, 'bersih', 2.5);
  return (
    <Camera dur={p.dur} to={1.08} panY={-15}>
      <AbsoluteFill style={{background: BG('#7FC4F2', '#F6D6A8')}} />
      <div style={{position: 'absolute', left: 0, top: 1380, width: 1080, height: 540, background: LEAF}} />
      <Pop at={0.1} style={{left: 60, top: 560}}><IconPill icon={<KIcon name="comb" size={56} f={f} />} text="2 minggu sikat basah" size={42} /></Pop>
      <Pop at={aBersih} style={{left: 60, top: 680}}><Pill text="Bersih daripada kutu!" bg={C.green} size={50} /></Pop>
      <Pop at={at(p, 'lena', 5.5)} style={{left: 60, top: 800}}><IconPill icon={<KIcon name="zzz" size={56} f={f} />} text="Tidur lena semula" size={40} /></Pop>
      <Who preset={IBU} x={60} y={980} w={420} mood="happy" pose="clasp" seed={492} />
      <Kid x={520} y={1100} w={320} mood="happy" pose="wave" />
      <Burst f={f} a={aBersih} x={680} y={1120} />
    </Camera>
  );
};

/* ================= 12 — Penutup ================= */
export const Penutup: React.FC<SceneProps> = (p) => {
  const f = useCurrentFrame();
  return (
    <Closing
      p={p}
      aSaya={at(p, 'saya doktor', 4.6)}
      lines={[
        {a: at(p, 'anak', 0.1), node: <IconPill icon={<KIcon name="louse" size={60} f={f} />} text="Anak selalu garu kepala?" size={42} />},
        {a: at(p, 'periksa', 1.0), node: <IconPill icon={<KIcon name="comb" size={56} f={f} />} text="Periksa rambutnya malam ini" size={38} bg={C.green} color="#fff" />},
        {a: at(p, 'jangan malu', 2.7), node: <Pill text="Jangan malu, jangan tunggu" bg={C.labelPink} size={50} />},
      ]}
    />
  );
};

export const SCENES: Record<string, React.FC<SceneProps>> = {
  intro: Intro, mira: MiraScene, selak: Selak, diagnosis: Diagnosis, lima: Lima,
  sebab: Sebab, tanda: Tanda, sikat: Sikat, ubat: Ubat, keluarga: Keluarga,
  doktor: Doktor, pulih: Pulih, penutup: Penutup,
};
