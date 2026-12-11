import React from 'react';
import {
  AbsoluteFill, at, AvatarPreset, Burst, C, Camera, Check, Closing, Cross, FiveIntro, Glow, IconPill, KIcon, LEAF,
  NightSky, Pill, Pop, PointScene, RED, SceneProps, Stamp, useCurrentFrame, Who,
} from '../_kit/kit';

/* ---------- watak cerita (rekaan) ---------- */
export const AINA: AvatarPreset = {
  id: 'aina', skin: '#E0AC86', skinShade: '#C4906A', hair: 'hijab', hairColor: '#2A1C24', top: 'tee', topColor: '#6157C5', topShade: '#4B3C9B',
  hijabColor: '#9FD8CB', hijabShade: '#7FBCAE', accessory: null,
};

const BG = (a: string, b: string) => `linear-gradient(180deg, ${a} 0%, ${b} 100%)`;

type Mood = 'sad' | 'happy' | 'neutral' | 'shock' | 'tired' | 'curious';
type Pose = 'down' | 'wave' | 'clasp' | 'point' | 'chin';
const Aina: React.FC<{x: number; y: number; w: number; mood?: Mood; pose?: Pose}> = ({x, y, w, mood = 'sad', pose = 'clasp'}) => (
  <Who preset={AINA} x={x} y={y} w={w} mood={mood} pose={pose} seed={481} />
);

const NoIcon: React.FC<{name: React.ComponentProps<typeof KIcon>['name']; f: number; a: number; size?: number}> = ({name, f, a, size = 76}) => (
  <div style={{position: 'relative', width: size, height: size}}>
    <KIcon name={name} size={size} f={f} />
    <div style={{position: 'absolute', left: 0, top: 0}}><Cross f={f - a - 6} size={size} /></div>
  </div>
);

/* ================= 0 — Hook: ramai orang, tapi sunyi ================= */
export const Intro: React.FC<SceneProps> = (p) => {
  const f = useCurrentFrame();
  const aAnda = at(p, 'anda', 4.2);
  return (
    <Camera dur={p.dur} to={1.08} panY={-20}>
      <NightSky seed={481} glow={C.violet[3]} />
      <Glow x={540} y={1100} r={460} color={C.violet[3]} opacity={0.22} />
      <Pop at={0.1} style={{left: 0, width: 1080, top: 560, display: 'flex', justifyContent: 'center'}}>
        <IconPill icon={<KIcon name="group" size={56} f={f} />} text="Dikelilingi ramai orang…" size={44} />
      </Pop>
      <Pop at={at(p, 'tetap', 2.6)} style={{left: 0, width: 1080, top: 690, display: 'flex', justifyContent: 'center'}}>
        <Pill text="…tapi tetap rasa sunyi?" bg={C.labelPink} size={50} />
      </Pop>
      <div style={{position: 'absolute', left: 40, top: 1040, opacity: 0.45}}><KIcon name="group" size={260} f={f} /></div>
      <div style={{position: 'absolute', left: 780, top: 1040, opacity: 0.45}}><KIcon name="group" size={260} f={f + 20} /></div>
      <Aina x={330} y={1000} w={420} mood="sad" pose="down" />
      <Pop at={aAnda} style={{left: 0, width: 1080, top: 820, display: 'flex', justifyContent: 'center'}}><Pill text="Anda tidak seorang" bg={C.yellow} color={C.navy} size={50} /></Pop>
    </Camera>
  );
};

/* ================= 1 — Cik Aina, 27: jauh dari keluarga ================= */
export const AinaScene: React.FC<SceneProps> = (p) => {
  const f = useCurrentFrame();
  return (
    <Camera dur={p.dur} to={1.08} panX={-20}>
      <AbsoluteFill style={{background: BG(C.violet[0], C.pink[2])}} />
      <div style={{position: 'absolute', left: 0, top: 1420, width: 1080, height: 500, background: '#DDE3F0'}} />
      <Pop at={0} style={{left: 60, top: 560}}><Pill text="Cik Aina, 27 tahun" bg={C.navy} color={C.yellow} size={50} /></Pop>
      <Pop at={at(p, 'bandar', 2.5)} style={{left: 60, top: 680}}><IconPill icon={<KIcon name="truck" size={56} f={f} />} text="Kerja di bandar, jauh dari keluarga" size={34} /></Pop>
      <Pop at={at(p, 'tinggal', 5.0)} style={{left: 60, top: 790}}><IconPill icon={<KIcon name="door" size={56} f={f} />} text="Tinggal seorang diri" size={40} /></Pop>
      <Pop at={at(p, 'rumah', 7.0)} style={{left: 60, top: 900}}><IconPill icon={<KIcon name="laptop" size={56} f={f} />} text="Bekerja dari rumah" size={40} /></Pop>
      <Aina x={560} y={1060} w={380} mood="neutral" />
      <div style={{position: 'absolute', left: 170, top: 1230}}><KIcon name="laptop" size={260} f={f} /></div>
    </Camera>
  );
};

/* ================= 2 — Hujung minggu: skrol telefon hingga lewat malam ================= */
export const Sendiri: React.FC<SceneProps> = (p) => {
  const f = useCurrentFrame();
  const aMesej = at(p, 'mesej', 4.0);
  return (
    <Camera dur={p.dur} to={1.07} panY={-15}>
      <NightSky seed={482} glow={C.violet[2]} />
      <Pop at={at(p, 'skrol', 1.6)} style={{left: 60, top: 560}}><IconPill icon={<KIcon name="phone" size={56} f={f} />} text="Skrol telefon hingga lewat malam" size={34} /></Pop>
      <Pop at={aMesej} style={{left: 60, top: 670}}><IconPill icon={<NoIcon name="talk" f={f} a={aMesej} size={56} />} text="Mesej kawan jarang dibalas" size={36} /></Pop>
      <Pop at={at(p, 'hatinya', 6.1)} style={{left: 60, top: 780}}><IconPill icon={<KIcon name="empty" size={56} f={f} />} text="Hati kosong" size={40} bg={RED} color="#fff" /></Pop>
      <Pop at={at(p, 'tidurnya', 7.5)} style={{left: 60, top: 890}}><IconPill icon={<KIcon name="zzz" size={56} f={f} />} text="Tidur terganggu" size={40} /></Pop>
      <div style={{position: 'absolute', left: 640, top: 1080}}><KIcon name="phone" size={300} f={f} /></div>
      <Aina x={120} y={1060} w={400} mood="tired" pose="down" />
    </Camera>
  );
};

/* ================= 3 — Doktor: kesunyian berpanjangan ================= */
export const Diagnosis: React.FC<SceneProps> = (p) => {
  const f = useCurrentFrame();
  const aStamp = at(p, 'aina', 2.4);
  return (
    <Camera dur={p.dur} to={1.1} panY={-10}>
      <AbsoluteFill style={{background: BG(C.night[3], C.violet[2])}} />
      <div style={{position: 'absolute', left: 0, top: 1400, width: 1080, height: 520, background: C.night[1]}} />
      <Glow x={540} y={900} r={480} color={C.violet[3]} opacity={0.3} />
      {f < aStamp - 6 ? <Pop at={0.1} style={{left: 0, width: 1080, top: 720, display: 'flex', justifyContent: 'center'}}><IconPill icon={<KIcon name="talk" size={56} f={f} />} text="Doktor mendengar" size={44} /></Pop> : null}
      <Who preset={p.preset} x={40} y={1040} w={460} mood="neutral" pose={f < aStamp ? 'chin' : 'point'} />
      <Aina x={580} y={1040} w={420} mood="sad" />
      <Stamp f={f} a={aStamp} top="PENILAIAN DOKTOR" big="KESUNYIAN BERPANJANGAN" sub="Boleh diatasi" bigSize={46} y={640} />
    </Camera>
  );
};

/* ================= 4 — Boleh diatasi + 5 perkara ================= */
export const Lima: React.FC<SceneProps> = (p) => (
  <FiveIntro
    p={p}
    aFive={at(p, 'lima perkara', 2.1)}
    sub="perkara perlu anda tahu"
    glow={C.violet[3]}
    head={
      <Pop at={0.1} style={{left: 0, width: 1080, top: 580, display: 'flex', justifyContent: 'center'}}>
        <IconPill icon={<Check size={52} />} text="Kesunyian boleh diatasi" size={44} />
      </Pop>
    }
  />
);

/* ================= 5–9 — #1–#5 ================= */
export const Maksud: React.FC<SceneProps> = (p) => {
  const f = useCurrentFrame();
  return (
    <PointScene
      p={p}
      title="BUKAN SEKADAR BERSENDIRIAN"
      titleSize={58}
      bg={BG(C.night[1], C.violet[0])}
      hero={<KIcon name="heartbreak" size={240} f={f} />}
      items={[
        {a: at(p, 'terputus', 3.4), icon: <KIcon name="heartbreak" size={76} f={f} />, text: 'Rasa terputus daripada orang lain', bg: C.labelPink, size: 28},
        {a: at(p, 'walaupun', 5.1), icon: <KIcon name="group" size={76} f={f} />, text: 'Walaupun dikelilingi ramai', size: 30},
      ]}
    />
  );
};

const SixPeople: React.FC<{f: number; a: number}> = ({f, a}) => (
  <div style={{display: 'flex', gap: 6}}>
    {[0, 1, 2, 3, 4, 5].map((i) => (
      <div key={i} style={{opacity: i === 2 && f > a ? 1 : 0.35, transform: `scale(${i === 2 && f > a ? 1.15 : 1})`}}>
        <KIcon name="person" size={84} f={f} />
      </div>
    ))}
  </div>
);

export const Biasa: React.FC<SceneProps> = (p) => {
  const f = useCurrentFrame();
  const aSatu = at(p, 'satu daripada', 3.5);
  return (
    <PointScene
      p={p}
      title="SANGAT BIASA"
      titleSize={90}
      bg={BG(C.night[1], '#1F4A4A')}
      glow={C.green}
      hero={<SixPeople f={f} a={aSatu} />}
      items={[
        {a: aSatu, icon: <KIcon name="person" size={76} f={f} />, text: 'WHO: 1 daripada 6 orang', bg: C.green, size: 34},
        {a: at(p, 'muda', 7.0), icon: <KIcon name="phone" size={76} f={f} />, text: 'Paling ramai orang muda', size: 32},
      ]}
    />
  );
};

export const Risiko: React.FC<SceneProps> = (p) => {
  const f = useCurrentFrame();
  return (
    <PointScene
      p={p}
      title="RISIKO KESIHATAN"
      titleSize={80}
      bg={BG(C.night[0], '#5A1F3A')}
      glow={RED}
      grid
      items={[
        {a: at(p, 'kemurungan', 3.1), icon: <KIcon name="raincloud" size={90} f={f} />, text: 'Kemurungan', bg: RED, size: 28},
        {a: at(p, 'jantung', 4.3), icon: <KIcon name="heart" size={90} f={f} />, text: 'Penyakit jantung', size: 26},
        {a: at(p, 'strok', 5.1), icon: <KIcon name="droop" size={90} f={f} />, text: 'Strok', bg: RED, size: 32},
        {a: at(p, 'kematian', 5.8), icon: <KIcon name="hourglass" size={90} f={f} />, text: 'Kematian awal', size: 28},
      ]}
    />
  );
};

export const Langkah: React.FC<SceneProps> = (p) => {
  const f = useCurrentFrame();
  return (
    <PointScene
      p={p}
      title="MULAKAN LANGKAH KECIL"
      titleSize={66}
      bg={BG(C.night[1], '#1F4A4A')}
      glow={C.green}
      hero={<KIcon name="handshake" size={240} f={f} />}
      items={[
        {a: at(p, 'hubungi', 2.4), icon: <KIcon name="phone" size={76} f={f} />, text: 'Hubungi kawan / keluarga hari ini', bg: C.green, size: 28},
        {a: at(p, 'sertai', 4.9), icon: <KIcon name="group" size={76} f={f} />, text: 'Sertai kelas', size: 34},
        {a: at(p, 'sukarelawan', 6.3), icon: <KIcon name="handshake" size={76} f={f} />, text: 'Jadi sukarelawan', bg: C.labelPink, size: 34},
      ]}
      mood="happy"
    />
  );
};

export const Skrol: React.FC<SceneProps> = (p) => {
  const f = useCurrentFrame();
  const aSkrol = at(p, 'kurangkan', 0.7);
  return (
    <PointScene
      p={p}
      title="KURANGKAN SKROL"
      titleSize={82}
      bg={BG(C.night[1], C.violet[0])}
      hero={<KIcon name="talk" size={240} f={f} />}
      items={[
        {a: aSkrol, icon: <NoIcon name="phone" f={f} a={aSkrol} />, text: 'Skrol tanpa henti', bg: RED, size: 34},
        {a: at(p, 'perbualan', 3.5), icon: <KIcon name="talk" size={76} f={f} />, text: 'Perbualan sebenar', bg: C.green, size: 34},
        {a: at(p, 'panggilan', 5.3), icon: <KIcon name="phone" size={76} f={f} />, text: 'Walaupun panggilan telefon', size: 30},
      ]}
      mood="happy"
    />
  );
};

/* ================= 10 — Dapatkan bantuan ================= */
export const Bantuan: React.FC<SceneProps> = (p) => {
  const f = useCurrentFrame();
  return (
    <PointScene
      p={p}
      title="DAPATKAN BANTUAN JIKA"
      titleSize={66}
      bg={BG(C.night[0], '#5A1F3A')}
      glow={RED}
      grid
      items={[
        {a: at(p, 'sedih', 1.5), icon: <KIcon name="raincloud" size={90} f={f} />, text: 'Sedih berpanjangan', bg: RED, size: 26},
        {a: at(p, 'putus', 2.9), icon: <KIcon name="empty" size={90} f={f} />, text: 'Putus asa', size: 30},
        {a: at(p, 'fikiran', 4.1), icon: <KIcon name="warning" size={90} />, text: 'Fikiran cederakan diri', bg: RED, size: 24},
        {a: at(p, 'jumpa', 6.1), icon: <KIcon name="hospital" size={90} />, text: 'Jumpa doktor segera', bg: C.green, size: 26},
      ]}
    />
  );
};

/* ================= 11 — Kelab larian, telefon ibu ================= */
export const Pulih: React.FC<SceneProps> = (p) => {
  const f = useCurrentFrame();
  const aMakna = at(p, 'bermakna', 5.9);
  return (
    <Camera dur={p.dur} to={1.08} panY={-15}>
      <AbsoluteFill style={{background: BG('#7FC4F2', '#F6D6A8')}} />
      <div style={{position: 'absolute', left: 0, top: 1380, width: 1080, height: 540, background: LEAF}} />
      <Pop at={0.1} style={{left: 60, top: 560}}><IconPill icon={<KIcon name="runner" size={56} f={f} />} text="Sertai kelab larian" size={42} /></Pop>
      <Pop at={at(p, 'menelefon', 2.4)} style={{left: 60, top: 680}}><IconPill icon={<KIcon name="phone" size={56} f={f} />} text="Telefon ibu setiap malam" size={40} /></Pop>
      <Pop at={aMakna} style={{left: 60, top: 800}}><Pill text="Hujung minggu lebih bermakna" bg={C.green} size={44} /></Pop>
      <Aina x={80} y={1000} w={420} mood="happy" pose="wave" />
      <div style={{position: 'absolute', left: 560, top: 1080}}><KIcon name="group" size={340} f={f} /></div>
      <Burst f={f} a={aMakna} x={620} y={1120} />
    </Camera>
  );
};

/* ================= 12 — Penutup ================= */
export const Penutup: React.FC<SceneProps> = (p) => {
  const f = useCurrentFrame();
  return (
    <Closing
      p={p}
      aSaya={at(p, 'saya doktor', 5.3)}
      lines={[
        {a: at(p, 'rasa', 0.1), node: <IconPill icon={<KIcon name="heartbreak" size={60} f={f} />} text="Rasa sunyi?" size={46} />},
        {a: at(p, 'hubungi', 1.0), node: <IconPill icon={<KIcon name="phone" size={56} f={f} />} text="Hubungi seseorang hari ini" size={40} bg={C.green} color="#fff" />},
        {a: at(p, 'satu mesej', 2.6), node: <Pill text="Satu mesej kecil boleh mengubah hari anda" bg={C.labelPink} size={36} />},
      ]}
    />
  );
};

export const SCENES: Record<string, React.FC<SceneProps>> = {
  intro: Intro, aina: AinaScene, sendiri: Sendiri, diagnosis: Diagnosis, lima: Lima,
  maksud: Maksud, biasa: Biasa, risiko: Risiko, langkah: Langkah, skrol: Skrol,
  bantuan: Bantuan, pulih: Pulih, penutup: Penutup,
};
