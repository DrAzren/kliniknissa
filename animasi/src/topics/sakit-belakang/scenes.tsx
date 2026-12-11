import React from 'react';
import {
  AbsoluteFill, at, AvatarPreset, Burst, C, Camera, Check, Closing, Cross, FiveIntro, Glow, IconPill, KIcon, LEAF,
  NightSky, Pill, Pop, PointScene, RED, SceneProps, Stamp, useCurrentFrame, Who,
} from '../_kit/kit';

/* ---------- watak cerita (rekaan) ---------- */
export const HAFIZ: AvatarPreset = {
  id: 'hafiz', skin: '#CF9A72', skinShade: '#B37E56', hair: 'short', hairColor: '#241812', top: 'tee', topColor: '#3E7CB1', topShade: '#2E6292',
  accessory: null,
};
export const ANAK: AvatarPreset = {
  id: 'anak-hafiz', skin: '#D8A57E', skinShade: '#BC8962', hair: 'short', hairColor: '#2A1C18', top: 'tee', topColor: '#F2A541', topShade: '#D68A2A',
  accessory: null,
};

const BG = (a: string, b: string) => `linear-gradient(180deg, ${a} 0%, ${b} 100%)`;

type Mood = 'sad' | 'happy' | 'neutral' | 'shock' | 'tired' | 'curious';
type Pose = 'down' | 'wave' | 'clasp' | 'point' | 'chin';
const Hafiz: React.FC<{x: number; y: number; w: number; mood?: Mood; pose?: Pose}> = ({x, y, w, mood = 'neutral', pose = 'clasp'}) => (
  <Who preset={HAFIZ} x={x} y={y} w={w} mood={mood} pose={pose} seed={471} />
);

const NoIcon: React.FC<{name: React.ComponentProps<typeof KIcon>['name']; f: number; a: number; size?: number}> = ({name, f, a, size = 76}) => (
  <div style={{position: 'relative', width: size, height: size}}>
    <KIcon name={name} size={size} f={f} />
    <div style={{position: 'absolute', left: 0, top: 0}}><Cross f={f - a - 6} size={size} /></div>
  </div>
);

/* ================= 0 — Hook: sakit belakang, terus berbaring? ================= */
export const Intro: React.FC<SceneProps> = (p) => {
  const f = useCurrentFrame();
  const aLambat = at(p, 'melambatkan', 6.3);
  return (
    <Camera dur={p.dur} to={1.08} panY={-20}>
      <NightSky seed={471} glow={RED} />
      <Glow x={540} y={1050} r={460} color={RED} opacity={0.2} />
      <Pop at={0.1} style={{left: 0, width: 1080, top: 640, display: 'flex', justifyContent: 'center'}}>
        <IconPill icon={<KIcon name="back" size={56} f={f} />} text="Sakit belakang?" size={50} />
      </Pop>
      <Pop at={at(p, 'ramai', 3.3)} style={{left: 0, width: 1080, top: 770, display: 'flex', justifyContent: 'center'}}>
        <IconPill icon={<KIcon name="bed" size={56} f={f} />} text="Terus berbaring sepanjang hari?" size={40} />
      </Pop>
      <Hafiz x={120} y={1000} w={400} mood="tired" pose="down" />
      <div style={{position: 'absolute', left: 600, top: 960}}><KIcon name="back" size={300} f={f} /></div>
      <Pop at={aLambat} style={{left: 0, width: 1080, top: 1420, display: 'flex', justifyContent: 'center'}}><Pill text="Mungkin lambatkan pemulihan" bg={C.yellow} color={C.navy} size={48} /></Pop>
    </Camera>
  );
};

/* ================= 1 — Encik Hafiz: memandu 6 jam, angkat beg berat ================= */
export const HafizScene: React.FC<SceneProps> = (p) => {
  const f = useCurrentFrame();
  const aBeg = at(p, 'beg', 6.2);
  return (
    <Camera dur={p.dur} to={1.08} panX={-20}>
      <AbsoluteFill style={{background: BG('#7FC4F2', '#F6D6A8')}} />
      <div style={{position: 'absolute', left: 0, top: 1420, width: 1080, height: 500, background: '#9A9AA8'}} />
      <Pop at={0} style={{left: 60, top: 560}}><Pill text="Encik Hafiz, 40 tahun" bg={C.navy} color={C.yellow} size={50} /></Pop>
      <Pop at={at(p, 'memandu', 3.1)} style={{left: 60, top: 680}}><IconPill icon={<KIcon name="car" size={56} f={f} />} text="Memandu 6 jam ke kampung" size={40} /></Pop>
      <Pop at={aBeg} style={{left: 60, top: 790}}><IconPill icon={<KIcon name="warning" size={56} />} text="Angkat beg berat dari bonet" size={38} bg={RED} color="#fff" /></Pop>
      <div style={{position: 'absolute', left: 560, top: 1080}}><KIcon name="car" size={420} f={f} /></div>
      <Hafiz x={90} y={1020} w={380} mood={f < aBeg ? 'neutral' : 'shock'} pose="clasp" />
    </Camera>
  );
};

/* ================= 2 — Esok paginya: sakit, tegang, berbaring ================= */
export const Sakit: React.FC<SceneProps> = (p) => {
  const f = useCurrentFrame();
  return (
    <Camera dur={p.dur} to={1.07} panY={-15}>
      <AbsoluteFill style={{background: BG(C.violet[0], C.night[2])}} />
      <Glow x={540} y={1100} r={420} color={RED} opacity={0.25} />
      <Pop at={0.1} style={{left: 60, top: 560}}><IconPill icon={<KIcon name="sun" size={56} f={f} />} text="Esok paginya…" size={42} /></Pop>
      <Pop at={at(p, 'belakangnya', 1.1)} style={{left: 60, top: 680}}><IconPill icon={<KIcon name="back" size={56} f={f} />} text="Belakang sakit & tegang" size={40} bg={RED} color="#fff" /></Pop>
      <Pop at={at(p, 'berbaring', 3.5)} style={{left: 60, top: 800}}><IconPill icon={<KIcon name="bed" size={56} f={f} />} text="Hanya berbaring di katil" size={40} /></Pop>
      <Pop at={at(p, 'takut', 4.8)} style={{left: 60, top: 920}}><Pill text="Takut makin teruk" bg={C.yellow} color={C.navy} size={44} /></Pop>
      <div style={{position: 'absolute', left: 560, top: 1160}}><KIcon name="bed" size={380} f={f} /></div>
      <Hafiz x={120} y={1080} w={360} mood="sad" pose="down" />
    </Camera>
  );
};

/* ================= 3 — Doktor: sakit belakang biasa ================= */
export const Diagnosis: React.FC<SceneProps> = (p) => {
  const f = useCurrentFrame();
  const aStamp = at(p, 'ini', 2.4);
  return (
    <Camera dur={p.dur} to={1.1} panY={-10}>
      <AbsoluteFill style={{background: BG(C.night[3], C.violet[2])}} />
      <div style={{position: 'absolute', left: 0, top: 1400, width: 1080, height: 520, background: C.night[1]}} />
      <Glow x={540} y={900} r={480} color={C.green} opacity={0.3} />
      {f < aStamp - 6 ? <Pop at={0.1} style={{left: 0, width: 1080, top: 720, display: 'flex', justifyContent: 'center'}}><IconPill icon={<KIcon name="back" size={56} f={f} />} text="Doktor memeriksa" size={44} /></Pop> : null}
      <Who preset={p.preset} x={40} y={1040} w={460} mood="neutral" pose={f < aStamp ? 'chin' : 'point'} />
      <Hafiz x={580} y={1040} w={420} mood="curious" pose="clasp" />
      <Stamp f={f} a={aStamp} top="DIAGNOSIS" big="SAKIT BELAKANG BIASA" sub="Ketegangan otot" bigSize={46} y={620} />
    </Camera>
  );
};

/* ================= 4 — Sangat biasa + 5 perkara ================= */
export const Lima: React.FC<SceneProps> = (p) => (
  <FiveIntro
    p={p}
    aFive={at(p, 'lima perkara', 2.7)}
    sub="perkara perlu anda tahu"
    glow={C.green}
    head={
      <Pop at={0.1} style={{left: 0, width: 1080, top: 580, display: 'flex', justifyContent: 'center'}}>
        <IconPill icon={<Check size={52} />} text="Sakit belakang sangat biasa" size={42} />
      </Pop>
    }
  />
);

/* ================= 5–9 — #1–#5 ================= */
export const Biasa: React.FC<SceneProps> = (p) => {
  const f = useCurrentFrame();
  return (
    <PointScene
      p={p}
      title="BIASANYA TIDAK SERIUS"
      titleSize={70}
      bg={BG(C.night[1], '#1F4A4A')}
      glow={C.green}
      hero={<KIcon name="back" size={240} f={f} />}
      items={[
        {a: at(p, 'bukan', 2.0), icon: <Check size={70} />, text: 'Bukan tanda penyakit serius', bg: C.green, size: 30},
        {a: at(p, 'pulih', 4.6), icon: <KIcon name="calendar" size={76} f={f} />, text: 'Pulih dalam beberapa minggu', size: 30},
      ]}
      mood="happy"
    />
  );
};

export const Gerak: React.FC<SceneProps> = (p) => {
  const f = useCurrentFrame();
  const aBaring = at(p, 'berbaring', 1.8);
  return (
    <PointScene
      p={p}
      title="TERUS BERGERAK"
      titleSize={84}
      bg={BG(C.night[1], C.violet[0])}
      hero={<KIcon name="runner" size={240} f={f} />}
      items={[
        {a: aBaring, icon: <NoIcon name="bed" f={f} a={aBaring} />, text: 'Baring lama = lambat pulih', bg: RED, size: 30},
        {a: at(p, 'berjalan', 4.6), icon: <KIcon name="runner" size={76} f={f} />, text: 'Berjalan perlahan', bg: C.green, size: 34},
        {a: at(p, 'kerja', 6.3), icon: <KIcon name="checklist" size={76} f={f} />, text: 'Buat kerja ringan', size: 34},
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
      title="UBAT & TUAMAN PANAS"
      titleSize={74}
      bg={BG(C.night[1], '#5A1F3A')}
      glow={RED}
      hero={<KIcon name="hotpack" size={240} f={f} />}
      items={[
        {a: at(p, 'ubat', 0.7), icon: <KIcon name="pillbottle" size={76} />, text: 'Ubat tahan sakit', bg: C.green, size: 34},
        {a: at(p, 'tuaman', 1.8), icon: <KIcon name="hotpack" size={76} f={f} />, text: 'Tuaman panas', size: 34},
        {a: at(p, 'tanya', 3.9), icon: <KIcon name="talk" size={76} f={f} />, text: 'Tanya doktor / ahli farmasi', bg: C.labelPink, size: 30},
      ]}
    />
  );
};

export const Senaman: React.FC<SceneProps> = (p) => {
  const f = useCurrentFrame();
  return (
    <PointScene
      p={p}
      title="SENAMAN CEGAH BERULANG"
      titleSize={64}
      bg={BG(C.night[1], '#1F4A4A')}
      glow={C.green}
      hero={<KIcon name="arms" size={240} f={f} />}
      items={[
        {a: at(p, 'berkurang', 1.2), icon: <KIcon name="calendar" size={76} f={f} />, text: 'Bila sakit berkurang', size: 32},
        {a: at(p, 'regangan', 2.2), icon: <KIcon name="arms" size={76} f={f} />, text: 'Senaman regangan', bg: C.green, size: 32},
        {a: at(p, 'menguatkan', 3.1), icon: <KIcon name="dumbbell" size={76} f={f} />, text: 'Kuatkan otot', bg: C.labelPink, size: 34},
      ]}
      mood="happy"
    />
  );
};

export const Angkat: React.FC<SceneProps> = (p) => {
  const f = useCurrentFrame();
  const aPulas = at(p, 'memulas', 4.9);
  return (
    <PointScene
      p={p}
      title="ANGKAT DENGAN BETUL"
      titleSize={72}
      bg={BG(C.night[1], C.violet[0])}
      grid
      items={[
        {a: at(p, 'membengkokkan', 1.7), icon: <KIcon name="squat" size={90} f={f} />, text: 'Bengkokkan lutut', bg: C.green, size: 28},
        {a: at(p, 'rapat', 3.2), icon: <Check size={84} />, text: 'Rapat ke badan', size: 30},
        {a: aPulas, icon: <NoIcon name="spiral" f={f} a={aPulas} size={90} />, text: 'Jangan pulas pinggang', bg: RED, size: 24},
        {a: at(p, 'berhenti', 7.2), icon: <KIcon name="car" size={90} f={f} />, text: 'Memandu: rehat tiap 2 jam', bg: C.labelPink, size: 22},
      ]}
    />
  );
};

/* ================= 10 — Kecemasan ================= */
export const Bahaya: React.FC<SceneProps> = (p) => {
  const f = useCurrentFrame();
  return (
    <PointScene
      p={p}
      title="KE UNIT KECEMASAN JIKA"
      titleSize={64}
      bg={BG(C.night[0], '#5A1F3A')}
      glow={RED}
      grid
      items={[
        {a: at(p, 'kebas', 2.0), icon: <KIcon name="warning" size={90} />, text: 'Kebas celah kangkang', bg: RED, size: 24},
        {a: at(p, 'sukar', 3.6), icon: <KIcon name="toilet" size={90} />, text: 'Sukar kawal kencing / berak', size: 20},
        {a: at(p, 'kaki', 5.7), icon: <KIcon name="battery" size={90} f={f} />, text: 'Kaki lemah', bg: RED, size: 30},
        {a: at(p, 'jatuh', 7.4), icon: <KIcon name="stairs" size={90} f={f} />, text: 'Sakit selepas jatuh', size: 26},
      ]}
    />
  );
};

/* ================= 11 — Berjalan setiap pagi, main bola ================= */
export const Pulih: React.FC<SceneProps> = (p) => {
  const f = useCurrentFrame();
  const aBola = at(p, 'bermain', 4.1);
  return (
    <Camera dur={p.dur} to={1.08} panY={-15}>
      <AbsoluteFill style={{background: BG('#7FC4F2', '#F6D6A8')}} />
      <div style={{position: 'absolute', left: 0, top: 1380, width: 1080, height: 540, background: LEAF}} />
      <Pop at={0.1} style={{left: 60, top: 560}}><IconPill icon={<KIcon name="runner" size={56} f={f} />} text="Berjalan setiap pagi" size={42} /></Pop>
      <Pop at={at(p, 'minggu', 2.6)} style={{left: 60, top: 680}}><IconPill icon={<KIcon name="calendar" size={56} f={f} />} text="2 minggu kemudian" size={40} /></Pop>
      <Pop at={aBola} style={{left: 60, top: 800}}><Pill text="Main bola dengan anak!" bg={C.green} size={48} /></Pop>
      <Hafiz x={60} y={980} w={420} mood="happy" pose="wave" />
      <Who preset={ANAK} x={560} y={1130} w={290} mood="happy" pose="wave" seed={472} />
      <div style={{position: 'absolute', left: 820, top: 1440}}><KIcon name="ball" size={150} f={f} /></div>
      <Burst f={f} a={aBola} x={700} y={1150} />
    </Camera>
  );
};

/* ================= 12 — Penutup ================= */
export const Penutup: React.FC<SceneProps> = (p) => {
  const f = useCurrentFrame();
  return (
    <Closing
      p={p}
      aSaya={at(p, 'saya doktor', 3.9)}
      lines={[
        {a: at(p, 'sakit', 0.1), node: <IconPill icon={<KIcon name="back" size={60} f={f} />} text="Sakit belakang?" size={46} />},
        {a: at(p, 'jangan', 1.0), node: <IconPill icon={<KIcon name="bed" size={56} f={f} />} text="Jangan terus baring" size={42} bg={RED} color="#fff" />},
        {a: at(p, 'bergerak', 2.4), node: <Pill text="Bergerak perlahan-lahan" bg={C.green} size={52} />},
      ]}
    />
  );
};

export const SCENES: Record<string, React.FC<SceneProps>> = {
  intro: Intro, hafiz: HafizScene, sakit: Sakit, diagnosis: Diagnosis, lima: Lima,
  biasa: Biasa, gerak: Gerak, ubat: Ubat, senaman: Senaman, angkat: Angkat,
  bahaya: Bahaya, pulih: Pulih, penutup: Penutup,
};
