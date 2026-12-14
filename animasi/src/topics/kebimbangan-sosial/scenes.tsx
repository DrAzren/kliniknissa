import React from 'react';
import {
  AbsoluteFill, at, AvatarPreset, Burst, C, Camera, Check, Closing, Cross, FiveIntro, Glow, IconPill, KIcon, LEAF,
  NightSky, Pill, Pop, PointScene, RED, SceneProps, Stamp, useCurrentFrame, Who,
} from '../_kit/kit';

/* ---------- watak cerita (rekaan) ---------- */
export const FARIS: AvatarPreset = {
  id: 'faris', skin: '#D3A078', skinShade: '#B78456', hair: 'short', hairColor: '#1E140F', top: 'tee', topColor: '#7FB3E0', topShade: '#5E93C2',
  accessory: null,
};

const BG = (a: string, b: string) => `linear-gradient(180deg, ${a} 0%, ${b} 100%)`;

type Mood = 'sad' | 'happy' | 'neutral' | 'shock' | 'tired' | 'curious';
type Pose = 'down' | 'wave' | 'clasp' | 'point' | 'chin';
const Faris: React.FC<{x: number; y: number; w: number; mood?: Mood; pose?: Pose}> = ({x, y, w, mood = 'sad', pose = 'clasp'}) => (
  <Who preset={FARIS} x={x} y={y} w={w} mood={mood} pose={pose} seed={511} />
);

const NoIcon: React.FC<{name: React.ComponentProps<typeof KIcon>['name']; f: number; a: number; size?: number}> = ({name, f, a, size = 76}) => (
  <div style={{position: 'relative', width: size, height: size}}>
    <KIcon name={name} size={size} f={f} />
    <div style={{position: 'absolute', left: 0, top: 0}}><Cross f={f - a - 6} size={size} /></div>
  </div>
);

/* Mata-mata yang "memerhati" — rasa dinilai */
const Eyes: React.FC<{f: number; a: number; x: number; y: number}> = ({f, a, x, y}) => {
  const o = Math.max(0, Math.min(1, (f - a) / 12));
  return (
    <svg width={420} height={160} style={{position: 'absolute', left: x, top: y, opacity: o}}>
      {[[50, 40], [210, 20], [360, 60], [130, 120], [300, 130]].map(([cx, cy], i) => (
        <g key={i} transform={`translate(${cx} ${cy})`}>
          <ellipse rx={34} ry={20} fill="#fff" />
          <circle cx={Math.sin(f / 15 + i) * 8} r={10} fill={C.navy} />
        </g>
      ))}
    </svg>
  );
};

/* ================= 0 — Hook: takut ke jamuan ================= */
export const Intro: React.FC<SceneProps> = (p) => {
  const f = useCurrentFrame();
  return (
    <Camera dur={p.dur} to={1.08} panY={-20}>
      <NightSky seed={511} glow={C.violet[3]} />
      <Glow x={540} y={1100} r={460} color={C.violet[3]} opacity={0.22} />
      <Pop at={0.1} style={{left: 0, width: 1080, top: 560, display: 'flex', justifyContent: 'center'}}>
        <IconPill icon={<KIcon name="star" size={56} f={f} />} text="Musim jamuan akhir tahun" size={44} />
      </Pop>
      <Pop at={at(p, 'takut', 3.2)} style={{left: 0, width: 1080, top: 690, display: 'flex', justifyContent: 'center'}}>
        <Pill text="…tapi takut untuk hadir?" bg={C.labelPink} size={50} />
      </Pop>
      <div style={{position: 'absolute', left: 560, top: 1020}}><KIcon name="group" size={340} f={f} /></div>
      <Faris x={120} y={1020} w={400} mood="sad" />
      <Pop at={at(p, 'mungkin', 4.8)} style={{left: 0, width: 1080, top: 1440, display: 'flex', justifyContent: 'center'}}>
        <Pill text="Lebih daripada pemalu?" bg={C.yellow} color={C.navy} size={52} />
      </Pop>
    </Camera>
  );
};

/* ================= 1 — Encik Faris: mesyuarat ================= */
export const FarisScene: React.FC<SceneProps> = (p) => {
  const f = useCurrentFrame();
  return (
    <Camera dur={p.dur} to={1.08} panX={-20}>
      <AbsoluteFill style={{background: BG(C.violet[0], C.pink[0])}} />
      <div style={{position: 'absolute', left: 0, top: 1420, width: 1080, height: 500, background: '#DDE3F0'}} />
      <Pop at={0} style={{left: 60, top: 560}}><Pill text="Encik Faris, 24 tahun" bg={C.navy} color={C.yellow} size={48} /></Pop>
      <Pop at={at(p, 'baru', 2.0)} style={{left: 60, top: 680}}><IconPill icon={<KIcon name="laptop" size={56} f={f} />} text="Baru mula bekerja" size={40} /></Pop>
      <Pop at={at(p, 'mesyuarat', 4.6)} style={{left: 60, top: 790}}><IconPill icon={<KIcon name="talk" size={56} f={f} />} text="Bercakap dalam mesyuarat" size={36} /></Pop>
      <Pop at={at(p, 'jantungnya', 5.3)} style={{left: 60, top: 900}}><IconPill icon={<KIcon name="heart" size={56} f={f} />} text="Jantung berdebar, berpeluh" size={36} /></Pop>
      <Faris x={560} y={1060} w={400} mood="shock" />
      <div style={{position: 'absolute', left: 150, top: 1140}}><KIcon name="sweat" size={260} f={f} /></div>
    </Camera>
  );
};

/* ================= 2 — Risau dinilai, tolak jemputan ================= */
export const Tolak: React.FC<SceneProps> = (p) => {
  const f = useCurrentFrame();
  const aJemput = at(p, 'jemputan', 2.3);
  return (
    <Camera dur={p.dur} to={1.07} panY={-15}>
      <AbsoluteFill style={{background: BG(C.night[2], C.violet[0])}} />
      <Glow x={540} y={1100} r={420} color={C.violet[3]} opacity={0.2} />
      <Pop at={0.1} style={{left: 60, top: 560}}><IconPill icon={<KIcon name="question" size={56} f={f} />} text="Risau orang menilainya" size={40} /></Pop>
      <Pop at={aJemput} style={{left: 60, top: 680}}><IconPill icon={<NoIcon name="phone" f={f} a={at(p, 'tolak', 4.2)} size={56} />} text="Tolak jemputan makan malam" size={34} bg={RED} color="#fff" /></Pop>
      <Pop at={at(p, 'jauh', 5.4)} style={{left: 60, top: 790}}><IconPill icon={<KIcon name="empty" size={56} f={f} />} text="Semakin jauh dari rakan" size={38} /></Pop>
      <Eyes f={f} a={0.3 * 30} x={600} y={940} />
      <Faris x={80} y={1020} w={420} mood="sad" pose="down" />
      <div style={{position: 'absolute', left: 640, top: 1180}}><KIcon name="phone" size={240} f={f} /></div>
    </Camera>
  );
};

/* ================= 3 — Doktor: kebimbangan sosial ================= */
export const Diagnosis: React.FC<SceneProps> = (p) => {
  const f = useCurrentFrame();
  const aStamp = at(p, 'faris', 2.4);
  return (
    <Camera dur={p.dur} to={1.1} panY={-10}>
      <AbsoluteFill style={{background: BG(C.night[3], C.violet[2])}} />
      <div style={{position: 'absolute', left: 0, top: 1400, width: 1080, height: 520, background: C.night[1]}} />
      <Glow x={540} y={900} r={480} color={C.yellow} opacity={0.25} />
      {f < aStamp - 6 ? <Pop at={0.1} style={{left: 0, width: 1080, top: 720, display: 'flex', justifyContent: 'center'}}><IconPill icon={<KIcon name="talk" size={56} f={f} />} text="Doktor mendengar" size={44} /></Pop> : null}
      <Who preset={p.preset} x={20} y={1040} w={460} mood="neutral" pose={f < aStamp ? 'chin' : 'point'} />
      <Faris x={580} y={1040} w={420} mood="curious" />
      <Stamp f={f} a={aStamp} top="DIAGNOSIS" big="KEBIMBANGAN SOSIAL" sub="Social anxiety disorder" bigSize={56} y={640} />
    </Camera>
  );
};

/* ================= 4 — Boleh dirawat + 5 perkara ================= */
export const Lima: React.FC<SceneProps> = (p) => (
  <FiveIntro
    p={p}
    aFive={at(p, 'lima perkara', 2.7)}
    sub="perkara yang perlu anda tahu"
    glow={C.violet[3]}
    head={
      <Pop at={0.1} style={{left: 0, width: 1080, top: 580, display: 'flex', justifyContent: 'center'}}>
        <IconPill icon={<Check size={52} />} text="Boleh dirawat" size={46} />
      </Pop>
    }
  />
);

/* ================= 5–9 — #1–#5 ================= */
export const Bukan: React.FC<SceneProps> = (p) => {
  const f = useCurrentFrame();
  const aPemalu = at(p, 'pemalu', 1.7);
  return (
    <PointScene
      p={p}
      title="BUKAN SEKADAR PEMALU"
      titleSize={68}
      bg={BG(C.night[1], C.violet[0])}
      hero={<KIcon name="sweat" size={240} f={f} />}
      items={[
        {a: aPemalu, icon: <NoIcon name="smile" f={f} a={aPemalu} />, text: 'Bukan sekadar pemalu', size: 32},
        {a: at(p, 'kuat', 3.5), icon: <KIcon name="bolt" size={76} f={f} />, text: 'Takut yang kuat & berterusan', bg: RED, size: 28},
        {a: at(p, 'menilai', 6.0), icon: <KIcon name="question" size={76} f={f} />, text: 'Risau dinilai orang lain', bg: C.labelPink, size: 30},
      ]}
    />
  );
};

export const Tanda: React.FC<SceneProps> = (p) => {
  const f = useCurrentFrame();
  return (
    <PointScene
      p={p}
      title="TANDANYA"
      titleSize={96}
      bg={BG(C.night[0], '#5A1F3A')}
      glow={RED}
      grid
      items={[
        {a: at(p, 'jantung', 1.6), icon: <KIcon name="heart" size={90} f={f} />, text: 'Jantung berdebar', size: 28},
        {a: at(p, 'berpeluh', 2.8), icon: <KIcon name="sweat" size={90} f={f} />, text: 'Berpeluh, menggeletar', bg: RED, size: 26},
        {a: at(p, 'muka', 4.6), icon: <KIcon name="smilemask" size={90} f={f} />, text: 'Muka merah', size: 30},
        {a: at(p, 'berhari-hari', 6.6), icon: <KIcon name="calendar" size={90} f={f} />, text: 'Risau berhari-hari sebelum majlis', size: 24},
      ]}
    />
  );
};

export const Elak: React.FC<SceneProps> = (p) => {
  const f = useCurrentFrame();
  const s = 1 + Math.max(0, Math.min(1, (f - at(p, 'semakin', 5.0)) / 40)) * 0.5;
  return (
    <PointScene
      p={p}
      title="MENGELAK? MAKIN TERUK"
      titleSize={66}
      bg={BG(C.night[1], C.violet[0])}
      glow={RED}
      hero={<div style={{transform: `scale(${s})`}}><KIcon name="storm" size={220} f={f} /></div>}
      items={[
        {a: at(p, 'mengelak', 0.6), icon: <KIcon name="door" size={76} f={f} />, text: 'Mengelak: lega seketika', size: 32},
        {a: at(p, 'lama-kelamaan', 3.0), icon: <KIcon name="storm" size={76} f={f} />, text: 'Lama-lama takut makin besar', bg: RED, size: 28},
      ]}
    />
  );
};

export const Langkah: React.FC<SceneProps> = (p) => {
  const f = useCurrentFrame();
  return (
    <PointScene
      p={p}
      title="LANGKAH KECIL"
      titleSize={92}
      bg={BG(C.night[1], '#1F4A4A')}
      glow={C.green}
      hero={<KIcon name="stairs" size={240} f={f} />}
      items={[
        {a: at(p, 'bertegur', 2.3), icon: <KIcon name="handshake" size={76} f={f} />, text: 'Tegur seorang rakan', bg: C.green, size: 32},
        {a: at(p, 'nafas', 4.4), icon: <KIcon name="lungs" size={76} f={f} />, text: 'Tarik nafas perlahan', size: 32},
        {a: at(p, 'fokus', 5.9), icon: <KIcon name="talk" size={76} f={f} />, text: 'Fokus pada perbualan', bg: C.labelPink, size: 32},
      ]}
      mood="happy"
    />
  );
};

export const Terapi: React.FC<SceneProps> = (p) => {
  const f = useCurrentFrame();
  return (
    <PointScene
      p={p}
      title="TERAPI BERCAKAP"
      titleSize={82}
      bg={BG(C.night[1], '#1F4A4A')}
      glow={C.green}
      hero={<KIcon name="talk" size={240} f={f} />}
      items={[
        {a: at(p, 'kognitif', 2.8), icon: <KIcon name="talk" size={76} f={f} />, text: 'Terapi kognitif tingkah laku (CBT)', bg: C.green, size: 24},
        {a: at(p, 'paling', 5.0), icon: <KIcon name="star" size={76} f={f} />, text: 'Rawatan paling berkesan', size: 30},
        {a: at(p, 'ubat', 6.3), icon: <KIcon name="pill" size={76} f={f} />, text: 'Ubat kadang-kadang membantu', bg: C.labelPink, size: 28},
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
        {a: at(p, 'mengganggu', 0.8), icon: <KIcon name="laptop" size={76} f={f} />, text: 'Mengganggu kerja / pelajaran', bg: RED, size: 28},
        {a: at(p, 'murung', 3.9), icon: <KIcon name="raincloud" size={76} f={f} />, text: 'Anda juga rasa murung', size: 32},
        {a: at(p, 'bantuan', 6.2), icon: <KIcon name="hug" size={76} f={f} />, text: 'Dapatkan bantuan', bg: C.green, size: 34},
      ]}
    />
  );
};

/* ================= 11 — Hadir ke jamuan ================= */
export const Pulih: React.FC<SceneProps> = (p) => {
  const f = useCurrentFrame();
  const aHadir = at(p, 'hadir', 1.9);
  return (
    <Camera dur={p.dur} to={1.08} panY={-15}>
      <AbsoluteFill style={{background: BG(C.violet[1], C.pink[1])}} />
      <Glow x={540} y={1100} r={480} color={C.yellow} opacity={0.3} />
      <Pop at={0.1} style={{left: 60, top: 560}}><IconPill icon={<KIcon name="talk" size={56} f={f} />} text="Beberapa sesi terapi" size={42} /></Pop>
      <Pop at={aHadir} style={{left: 60, top: 680}}><Pill text="Hadir ke jamuan!" bg={C.green} size={50} /></Pop>
      <Pop at={at(p, 'berbual', 5.6)} style={{left: 60, top: 800}}><IconPill icon={<KIcon name="smile" size={56} f={f} />} text="Masih gementar, tapi tersenyum" size={34} /></Pop>
      <div style={{position: 'absolute', left: 560, top: 1060}}><KIcon name="group" size={360} f={f} /></div>
      <Faris x={120} y={1020} w={420} mood="happy" pose="wave" />
      <Burst f={f} a={aHadir} x={540} y={1100} />
    </Camera>
  );
};

/* ================= 12 — Penutup ================= */
export const Penutup: React.FC<SceneProps> = (p) => {
  const f = useCurrentFrame();
  return (
    <Closing
      p={p}
      aSaya={at(p, 'saya doktor', 4.3)}
      lines={[
        {a: at(p, 'takut', 0.1), node: <IconPill icon={<KIcon name="group" size={60} f={f} />} text="Takut berdepan orang ramai?" size={40} />},
        {a: at(p, 'anda', 1.4), node: <Pill text="Anda tidak lemah" bg={C.labelPink} size={52} />},
        {a: at(p, 'dibantu', 3.0), node: <IconPill icon={<Check size={52} />} text="Ia boleh dibantu" size={44} bg={C.green} color="#fff" />},
      ]}
    />
  );
};

export const SCENES: Record<string, React.FC<SceneProps>> = {
  intro: Intro, faris: FarisScene, tolak: Tolak, diagnosis: Diagnosis, lima: Lima,
  bukan: Bukan, tanda: Tanda, elak: Elak, langkah: Langkah, terapi: Terapi,
  doktor: Doktor, pulih: Pulih, penutup: Penutup,
};
