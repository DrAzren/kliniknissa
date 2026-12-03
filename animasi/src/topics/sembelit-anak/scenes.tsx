import React from 'react';
import {
  AbsoluteFill, at, AvatarPreset, Burst, C, Camera, Check, Closing, Cross, FiveIntro, Glow, IconPill, KIcon, LEAF,
  NightSky, Pill, Pop, PointScene, RED, SceneProps, Stamp, useCurrentFrame, Who,
} from '../_kit/kit';

/* ---------- watak cerita (rekaan) ---------- */
export const AISYAH: AvatarPreset = {
  id: 'aisyah', skin: '#E6B892', skinShade: '#CC9C76', hair: 'short', hairColor: '#3A2418', top: 'tee', topColor: '#F29CBC', topShade: '#D97CA0',
  accessory: null,
};
export const IBU: AvatarPreset = {
  id: 'ibu-aisyah', skin: '#D49C74', skinShade: '#B9805A', hair: 'hijab', hairColor: '#2A1C24', top: 'kurung', topColor: '#4F79C7', topShade: '#3A5E9E',
  hijabColor: '#F7A23B', hijabShade: '#E0812A', accessory: null,
};

const BG = (a: string, b: string) => `linear-gradient(180deg, ${a} 0%, ${b} 100%)`;

const Kid: React.FC<{x: number; y: number; w: number; mood?: 'sad' | 'happy' | 'neutral' | 'shock' | 'tired'; pose?: 'down' | 'wave' | 'clasp'}> = ({x, y, w, mood = 'neutral', pose = 'clasp'}) => (
  <Who preset={AISYAH} x={x} y={y} w={w} mood={mood} pose={pose} seed={121} bow={C.yellow} />
);

const NoIcon: React.FC<{name: React.ComponentProps<typeof KIcon>['name']; f: number; a: number; size?: number}> = ({name, f, a, size = 76}) => (
  <div style={{position: 'relative', width: size, height: size}}>
    <KIcon name={name} size={size} f={f} />
    <div style={{position: 'absolute', left: 0, top: 0}}><Cross f={f - a - 6} size={size} /></div>
  </div>
);

/* ================= 0 — Hook: anak menangis setiap kali buang air ================= */
export const Intro: React.FC<SceneProps> = (p) => {
  const f = useCurrentFrame();
  const aSembelit = at(p, 'sembelit', 3.2);
  return (
    <Camera dur={p.dur} to={1.08} panY={-20}>
      <NightSky seed={531} glow={C.labelPink} />
      <Glow x={540} y={1050} r={460} color={C.labelPink} opacity={0.2} />
      <Pop at={0.1} style={{left: 0, width: 1080, top: 560, display: 'flex', justifyContent: 'center'}}>
        <IconPill icon={<KIcon name="toilet" size={56} />} text="Anak menangis bila buang air?" size={42} />
      </Pop>
      <Kid x={160} y={1000} w={380} mood="sad" />
      <div style={{position: 'absolute', left: 600, top: 900}}><KIcon name="toilet" size={300} /></div>
      <Pop at={aSembelit} style={{left: 0, width: 1080, top: 1380, display: 'flex', justifyContent: 'center'}}><Pill text="Mungkin sembelit" bg={C.yellow} color={C.navy} size={54} /></Pop>
    </Camera>
  );
};

/* ================= 1 — Aisyah, 3: menahan najis, jarang makan sayur ================= */
export const Aisyah: React.FC<SceneProps> = (p) => {
  const f = useCurrentFrame();
  const aTahan = at(p, 'menahan', 4.1);
  const aSayur = at(p, 'sayur', 5.9);
  return (
    <Camera dur={p.dur} to={1.08} panX={-20}>
      <AbsoluteFill style={{background: BG(C.violet[0], C.pink[0])}} />
      <div style={{position: 'absolute', left: 0, top: 1420, width: 1080, height: 500, background: '#DDE3F0'}} />
      <Pop at={0} style={{left: 60, top: 560}}><Pill text="Adik Aisyah, 3 tahun" bg={C.navy} color={C.yellow} size={50} /></Pop>
      <Pop at={1.9} style={{left: 60, top: 680}}><IconPill icon={<KIcon name="toilet" size={56} />} text="Baru belajar ke tandas" size={38} /></Pop>
      <Pop at={aTahan} style={{left: 60, top: 800}}><IconPill icon={<KIcon name="warning" size={56} />} text="Sering menahan najis" size={38} bg={RED} color="#fff" /></Pop>
      <Pop at={aSayur} style={{left: 60, top: 910}}><IconPill icon={<NoIcon name="veg" f={f} a={aSayur} size={56} />} text="Jarang makan sayur" size={38} /></Pop>
      <Kid x={560} y={1060} w={360} mood="neutral" />
      <div style={{position: 'absolute', left: 300, top: 1200}}><KIcon name="veg" size={180} /></div>
    </Camera>
  );
};

/* ================= 2 — Najis keras, 2 kali seminggu, sakit perut ================= */
export const Keras: React.FC<SceneProps> = (p) => {
  const f = useCurrentFrame();
  const aMinggu = at(p, 'seminggu', 2.4);
  const aSakit = at(p, 'sakit', 4.4);
  return (
    <Camera dur={p.dur} to={1.07} panY={-15}>
      <AbsoluteFill style={{background: BG(C.night[1], '#5A1F3A')}} />
      <Pop at={0.1} style={{left: 60, top: 560}}><IconPill icon={<KIcon name="poop" size={56} />} text="Najis keras & besar" size={40} /></Pop>
      <Pop at={aMinggu} style={{left: 60, top: 680}}><IconPill icon={<KIcon name="calendar" size={56} f={f} />} text="Hanya 2 kali seminggu" size={40} bg={RED} color="#fff" /></Pop>
      <Pop at={aSakit} style={{left: 60, top: 800}}><IconPill icon={<KIcon name="stomach" size={56} />} text="Perut selalu sakit" size={40} /></Pop>
      <Who preset={IBU} x={40} y={960} w={420} mood="shock" pose="point" seed={122} />
      <Kid x={460} y={1120} w={300} mood="sad" />
      <div style={{position: 'absolute', left: 780, top: 1000}}><KIcon name="poop" size={220} /></div>
    </Camera>
  );
};

/* ================= 3 — Doktor: sembelit, menahan kerana takut ================= */
export const Diagnosis: React.FC<SceneProps> = (p) => {
  const f = useCurrentFrame();
  const aStamp = at(p, 'sembelit', 3.3);
  return (
    <Camera dur={p.dur} to={1.1} panY={-10}>
      <AbsoluteFill style={{background: BG(C.night[3], C.violet[2])}} />
      <div style={{position: 'absolute', left: 0, top: 1400, width: 1080, height: 520, background: C.night[1]}} />
      <Glow x={540} y={900} r={480} color={C.labelPink} opacity={0.3} />
      {f < aStamp - 6 ? <Pop at={0.1} style={{left: 0, width: 1080, top: 720, display: 'flex', justifyContent: 'center'}}><IconPill icon={<KIcon name="hospital" size={56} />} text="Doktor memeriksa" size={46} /></Pop> : null}
      <Who preset={p.preset} x={20} y={1040} w={460} mood="neutral" pose={f < aStamp ? 'chin' : 'point'} />
      <Who preset={IBU} x={560} y={1020} w={400} mood="curious" pose="clasp" seed={122} />
      <Kid x={780} y={1240} w={230} mood="sad" />
      <Stamp f={f} a={aStamp} top="DIAGNOSIS" big="SEMBELIT" sub="Menahan najis kerana takut sakit" bigSize={110} y={560} />
    </Camera>
  );
};

/* ================= 4 — Biasa berlaku, boleh dirawat + 5 perkara ================= */
export const Lima: React.FC<SceneProps> = (p) => (
  <FiveIntro
    p={p}
    aFive={at(p, 'lima perkara', 3.6)}
    sub="perkara ibu bapa perlu tahu"
    glow={C.pink[0]}
    head={
      <Pop at={at(p, 'sembelit', 0.1)} style={{left: 0, width: 1080, top: 580, display: 'flex', justifyContent: 'center'}}>
        <IconPill icon={<Check size={52} />} text="Biasa berlaku & boleh dirawat" size={42} />
      </Pop>
    }
  />
);

/* ================= 5–9 — #1–#5 ================= */
export const Tanda: React.FC<SceneProps> = (p) => {
  const f = useCurrentFrame();
  return (
    <PointScene
      p={p}
      title="TANDA SEMBELIT"
      titleSize={86}
      bg={BG(C.night[0], '#5A1F3A')}
      glow={RED}
      grid
      items={[
        {a: at(p, 'kurang', 2.3), icon: <KIcon name="calendar" size={90} f={f} />, text: '< 3 kali seminggu', bg: RED, size: 28},
        {a: at(p, 'keras', 4.9), icon: <KIcon name="poop" size={90} />, text: 'Najis keras', size: 30},
        {a: at(p, 'sakit', 5.7), icon: <KIcon name="stomach" size={90} />, text: 'Sakit ketika membuang', bg: RED, size: 24},
        {a: at(p, 'sengaja', 7.8), icon: <KIcon name="warning" size={90} />, text: 'Sengaja menahan', size: 28},
      ]}
    />
  );
};

export const Diet: React.FC<SceneProps> = (p) => {
  const f = useCurrentFrame();
  return (
    <PointScene
      p={p}
      title="AIR, BUAH & SAYUR"
      titleSize={80}
      bg={BG(C.night[1], '#1F4A4A')}
      glow={C.green}
      hero={<KIcon name="fruit" size={240} />}
      items={[
        {a: at(p, 'air', 0.9), icon: <KIcon name="cup" size={76} />, text: 'Air yang cukup', bg: C.green, size: 40},
        {a: at(p, 'buah', 2.2), icon: <KIcon name="fruit" size={76} />, text: 'Buah & sayur', size: 40},
        {a: at(p, 'bijirin', 3.5), icon: <KIcon name="bowl" size={76} />, text: 'Bijirin penuh setiap hari', bg: C.green, size: 34},
      ]}
      mood="happy"
    />
  );
};

export const Rutin: React.FC<SceneProps> = (p) => {
  const f = useCurrentFrame();
  return (
    <PointScene
      p={p}
      title="RUTIN TANDAS"
      titleSize={88}
      bg={BG(C.night[1], C.violet[0])}
      hero={<KIcon name="toilet" size={240} />}
      items={[
        {a: at(p, 'duduk', 2.2), icon: <KIcon name="clock" size={76} f={f} />, text: 'Duduk 5 minit selepas makan', bg: C.green, size: 32},
        {a: at(p, 'bangku', 5.3), icon: <KIcon name="footstool" size={76} />, text: 'Kaki berpijak pada bangku', size: 34},
      ]}
      mood="happy"
    />
  );
};

export const Puji: React.FC<SceneProps> = (p) => {
  const f = useCurrentFrame();
  const aMarah = at(p, 'marah', 2.2);
  return (
    <PointScene
      p={p}
      title="PUJI, JANGAN PAKSA"
      titleSize={80}
      bg={BG(C.night[1], '#1F4A4A')}
      glow={C.green}
      hero={<KIcon name="star" size={240} f={f} />}
      items={[
        {a: at(p, 'puji', 0.6), icon: <KIcon name="star" size={76} f={f} />, text: 'Puji usaha anak', bg: C.green, size: 40},
        {a: aMarah, icon: <NoIcon name="bolt" f={f} a={aMarah} />, text: 'Jangan marah / memaksa', bg: RED, size: 34},
        {a: at(p, 'takut', 4.9), icon: <KIcon name="warning" size={76} />, text: 'Anak boleh lebih takut', size: 36},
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
      title="UBAT PELAWAS"
      titleSize={88}
      bg={BG(C.night[1], C.violet[0])}
      hero={<KIcon name="pillbottle" size={240} />}
      items={[
        {a: at(p, 'masih', 0.9), icon: <KIcon name="question" size={76} />, text: 'Masih sembelit?', size: 40},
        {a: at(p, 'pelawas', 3.0), icon: <KIcon name="pillbottle" size={76} />, text: 'Doktor beri ubat pelawas', bg: C.green, size: 34},
        {a: at(p, 'teruskan', 4.0), icon: <KIcon name="calendar" size={76} f={f} />, text: 'Teruskan walaupun sudah lega', size: 32, bg: C.labelPink},
      ]}
    />
  );
};

/* ================= 10 — Tanda bahaya ================= */
export const Bahaya: React.FC<SceneProps> = (p) => {
  const f = useCurrentFrame();
  return (
    <PointScene
      p={p}
      title="JUMPA DOKTOR SEGERA JIKA"
      titleSize={64}
      bg={BG(C.night[0], '#5A1F3A')}
      glow={RED}
      grid
      items={[
        {a: at(p, 'bayi', 2.1), icon: <KIcon name="baby" size={90} />, text: 'Sembelit sejak bayi', bg: RED, size: 26},
        {a: at(p, 'kembung', 3.2), icon: <KIcon name="vomit" size={90} f={f} />, text: 'Perut kembung & muntah', size: 22},
        {a: at(p, 'darah', 4.9), icon: <KIcon name="drop" size={90} f={f} />, text: 'Ada darah', bg: RED, size: 30},
        {a: at(p, 'berat', 5.8), icon: <KIcon name="scale" size={90} />, text: 'Berat badan menurun', size: 24},
      ]}
    />
  );
};

/* ================= 11 — Aisyah selesa ================= */
export const Pulih: React.FC<SceneProps> = (p) => {
  const f = useCurrentFrame();
  const aSelesa = at(p, 'selesa', 2.7);
  const aTakut = at(p, 'takut', 4.3);
  return (
    <Camera dur={p.dur} to={1.08} panY={-15}>
      <AbsoluteFill style={{background: BG('#7FC4F2', '#F6D6A8')}} />
      <div style={{position: 'absolute', left: 0, top: 1380, width: 1080, height: 540, background: LEAF}} />
      <Pop at={0.1} style={{left: 60, top: 560}}><IconPill icon={<KIcon name="clock" size={56} f={f} />} text="Rutin baharu" size={42} /></Pop>
      <Pop at={aSelesa} style={{left: 60, top: 680}}><Pill text="Buang air dengan selesa!" bg={C.green} size={44} /></Pop>
      <Pop at={aTakut} style={{left: 60, top: 800}}><IconPill icon={<KIcon name="star" size={56} f={f} />} text="Tak takut lagi ke tandas" size={38} /></Pop>
      <Who preset={IBU} x={60} y={980} w={420} mood="happy" pose="clasp" seed={122} />
      <Kid x={520} y={1100} w={320} mood="happy" pose="wave" />
      <Burst f={f} a={aSelesa} x={680} y={1120} />
    </Camera>
  );
};

/* ================= 12 — Penutup ================= */
export const Penutup: React.FC<SceneProps> = (p) => {
  const f = useCurrentFrame();
  return (
    <Closing
      p={p}
      aSaya={at(p, 'saya doktor', 3.4)}
      lines={[
        {a: at(p, 'perut', 0.1), node: <IconPill icon={<KIcon name="stomach" size={60} />} text="Perut anak selesa…" size={44} />},
        {a: at(p, 'ceria', 1.5), node: <IconPill icon={<KIcon name="star" size={60} f={f} />} text="…anak pun ceria" size={44} bg={C.green} color="#fff" />},
        {a: at(p, 'jangan tunggu', 2.5), node: <Pill text="Jangan tunggu" bg={C.labelPink} size={58} />},
      ]}
    />
  );
};

export const SCENES: Record<string, React.FC<SceneProps>> = {
  intro: Intro, aisyah: Aisyah, keras: Keras, diagnosis: Diagnosis, lima: Lima,
  tanda: Tanda, diet: Diet, rutin: Rutin, puji: Puji, ubat: Ubat,
  bahaya: Bahaya, pulih: Pulih, penutup: Penutup,
};
