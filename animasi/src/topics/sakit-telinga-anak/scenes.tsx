import React from 'react';
import {
  AbsoluteFill, at, AvatarPreset, Burst, C, Camera, Check, Closing, Cross, FiveIntro, Glow, IconPill, KIcon, LEAF,
  NightSky, Pill, Pop, PointScene, RED, SceneProps, Stamp, useCurrentFrame, Who,
} from '../_kit/kit';

/* ---------- watak cerita (rekaan) ---------- */
export const HANA: AvatarPreset = {
  id: 'hana', skin: '#E2B08A', skinShade: '#C8946E', hair: 'short', hairColor: '#2E1C14', top: 'tee', topColor: '#7FD1B9', topShade: '#5CB79C',
  accessory: null,
};
export const IBU: AvatarPreset = {
  id: 'ibu-hana', skin: '#D49C74', skinShade: '#B9805A', hair: 'hijab', hairColor: '#2A1C24', top: 'kurung', topColor: '#E07A5F', topShade: '#C45F45',
  hijabColor: '#F2CC8F', hijabShade: '#D9AE6C', accessory: null,
};

const BG = (a: string, b: string) => `linear-gradient(180deg, ${a} 0%, ${b} 100%)`;

const Kid: React.FC<{x: number; y: number; w: number; mood?: 'sad' | 'happy' | 'neutral' | 'shock' | 'tired'; pose?: 'down' | 'wave' | 'clasp'}> = ({x, y, w, mood = 'neutral', pose = 'clasp'}) => (
  <Who preset={HANA} x={x} y={y} w={w} mood={mood} pose={pose} seed={461} bow={C.labelPink} />
);

const NoIcon: React.FC<{name: React.ComponentProps<typeof KIcon>['name']; f: number; a: number; size?: number}> = ({name, f, a, size = 76}) => (
  <div style={{position: 'relative', width: size, height: size}}>
    <KIcon name={name} size={size} f={f} />
    <div style={{position: 'absolute', left: 0, top: 0}}><Cross f={f - a - 6} size={size} /></div>
  </div>
);

/* ================= 0 — Hook: anak tarik-tarik telinga ================= */
export const Intro: React.FC<SceneProps> = (p) => {
  const f = useCurrentFrame();
  const aJangkit = at(p, 'mungkin', 3.7);
  return (
    <Camera dur={p.dur} to={1.08} panY={-20}>
      <NightSky seed={461} glow={C.labelPink} />
      <Glow x={540} y={1050} r={460} color={C.labelPink} opacity={0.2} />
      <Pop at={0.1} style={{left: 0, width: 1080, top: 560, display: 'flex', justifyContent: 'center'}}>
        <IconPill icon={<KIcon name="ear" size={56} f={f} />} text="Anak tarik-tarik telinga?" size={44} />
      </Pop>
      <Pop at={at(p, 'tidur', 2.8)} style={{left: 0, width: 1080, top: 680, display: 'flex', justifyContent: 'center'}}>
        <IconPill icon={<KIcon name="moon" size={56} f={f} />} text="Menangis, tak boleh tidur" size={40} />
      </Pop>
      <Kid x={160} y={1000} w={380} mood="sad" />
      <div style={{position: 'absolute', left: 620, top: 920}}><KIcon name="ear" size={300} f={f} /></div>
      <Pop at={aJangkit} style={{left: 0, width: 1080, top: 1400, display: 'flex', justifyContent: 'center'}}><Pill text="Mungkin jangkitan telinga" bg={C.yellow} color={C.navy} size={52} /></Pop>
    </Camera>
  );
};

/* ================= 1 — Adik Hana, 3: selesema 3 hari ================= */
export const HanaScene: React.FC<SceneProps> = (p) => {
  const f = useCurrentFrame();
  return (
    <Camera dur={p.dur} to={1.08} panX={-20}>
      <AbsoluteFill style={{background: BG(C.violet[0], C.pink[0])}} />
      <div style={{position: 'absolute', left: 0, top: 1420, width: 1080, height: 500, background: '#DDE3F0'}} />
      <Pop at={0} style={{left: 60, top: 560}}><Pill text="Adik Hana, 3 tahun" bg={C.navy} color={C.yellow} size={50} /></Pop>
      <Pop at={at(p, 'selesema', 3.0)} style={{left: 60, top: 680}}><IconPill icon={<KIcon name="sneeze" size={56} f={f} />} text="Selesema 3 hari" size={40} /></Pop>
      <Pop at={at(p, 'tersumbat', 4.4)} style={{left: 60, top: 790}}><IconPill icon={<KIcon name="warning" size={56} />} text="Hidung tersumbat" size={40} bg={RED} color="#fff" /></Pop>
      <Kid x={560} y={1060} w={360} mood="tired" />
      <div style={{position: 'absolute', left: 240, top: 1200}}><KIcon name="sneeze" size={190} f={f} /></div>
    </Camera>
  );
};

/* ================= 2 — Malam: demam, menangis, pegang telinga kanan ================= */
export const Malam: React.FC<SceneProps> = (p) => {
  const f = useCurrentFrame();
  return (
    <Camera dur={p.dur} to={1.07} panY={-15}>
      <NightSky seed={462} glow={RED} />
      <Pop at={at(p, 'demam', 1.1)} style={{left: 60, top: 560}}><IconPill icon={<KIcon name="dthermo" size={56} text="38.8" />} text="Demam" size={42} bg={RED} color="#fff" /></Pop>
      <Pop at={at(p, 'menangis', 1.9)} style={{left: 60, top: 680}}><IconPill icon={<KIcon name="drop" size={56} f={f} />} text="Menangis kesakitan" size={40} /></Pop>
      <Pop at={at(p, 'memegang', 3.9)} style={{left: 60, top: 800}}><IconPill icon={<KIcon name="ear" size={56} f={f} />} text="Asyik pegang telinga kanan" size={38} /></Pop>
      <Who preset={IBU} x={40} y={960} w={420} mood="shock" pose="clasp" seed={462} />
      <Kid x={480} y={1120} w={300} mood="sad" />
      <div style={{position: 'absolute', left: 790, top: 1020}}><KIcon name="dthermo" size={220} text="38.8" /></div>
    </Camera>
  );
};

/* ================= 3 — Doktor: jangkitan telinga tengah ================= */
export const Diagnosis: React.FC<SceneProps> = (p) => {
  const f = useCurrentFrame();
  const aStamp = at(p, 'jangkitan', 3.4);
  return (
    <Camera dur={p.dur} to={1.1} panY={-10}>
      <AbsoluteFill style={{background: BG(C.night[3], C.violet[2])}} />
      <div style={{position: 'absolute', left: 0, top: 1400, width: 1080, height: 520, background: C.night[1]}} />
      <Glow x={540} y={900} r={480} color={C.labelPink} opacity={0.3} />
      {f < aStamp - 6 ? <Pop at={0.1} style={{left: 0, width: 1080, top: 720, display: 'flex', justifyContent: 'center'}}><IconPill icon={<KIcon name="otoscope" size={56} f={f} />} text="Doktor memeriksa telinga" size={44} /></Pop> : null}
      <Who preset={p.preset} x={20} y={1040} w={460} mood="neutral" pose={f < aStamp ? 'chin' : 'point'} />
      <Who preset={IBU} x={560} y={1020} w={400} mood="curious" pose="clasp" seed={462} />
      <Kid x={780} y={1240} w={230} mood="sad" />
      <Stamp f={f} a={aStamp} top="DIAGNOSIS" big="JANGKITAN TELINGA TENGAH" sub="Otitis media akut" bigSize={44} y={560} />
    </Camera>
  );
};

/* ================= 4 — Sangat biasa + 5 perkara ================= */
export const Lima: React.FC<SceneProps> = (p) => (
  <FiveIntro
    p={p}
    aFive={at(p, 'lima perkara', 3.1)}
    sub="perkara ibu bapa perlu tahu"
    glow={C.pink[0]}
    head={
      <Pop at={0.1} style={{left: 0, width: 1080, top: 580, display: 'flex', justifyContent: 'center'}}>
        <IconPill icon={<Check size={52} />} text="Sangat biasa pada kanak-kanak" size={42} />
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
      title="TANDA JANGKITAN"
      titleSize={86}
      bg={BG(C.night[0], '#5A1F3A')}
      glow={RED}
      grid
      items={[
        {a: at(p, 'sakit', 3.8), icon: <KIcon name="ear" size={90} f={f} />, text: 'Sakit telinga', bg: RED, size: 30},
        {a: at(p, 'demam', 5.0), icon: <KIcon name="dthermo" size={90} text="38.5" />, text: 'Demam', size: 32},
        {a: at(p, 'meragam', 5.5), icon: <KIcon name="drop" size={90} f={f} />, text: 'Meragam', bg: RED, size: 32},
        {a: at(p, 'sukar', 6.4), icon: <KIcon name="moon" size={90} f={f} />, text: 'Sukar tidur', size: 30},
      ]}
    />
  );
};

export const Pulih3: React.FC<SceneProps> = (p) => {
  const f = useCurrentFrame();
  return (
    <PointScene
      p={p}
      title="PULIH DALAM 3 HARI"
      titleSize={76}
      bg={BG(C.night[1], '#1F4A4A')}
      glow={C.green}
      hero={<KIcon name="calendar" size={240} f={f} />}
      items={[
        {a: at(p, 'kebanyakan', 0.6), icon: <KIcon name="calendar" size={76} f={f} />, text: 'Kebanyakan pulih dalam 3 hari', bg: C.green, size: 30},
        {a: at(p, 'seminggu', 4.2), icon: <KIcon name="clock" size={76} f={f} />, text: 'Kadang-kadang sehingga seminggu', size: 28},
        {a: at(p, 'tanpa', 5.6), icon: <Check size={70} />, text: 'Walaupun tanpa antibiotik', bg: C.labelPink, size: 30},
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
      title="UBAT SAKIT & DEMAM"
      titleSize={76}
      bg={BG(C.night[1], C.violet[0])}
      hero={<KIcon name="pillbottle" size={240} />}
      items={[
        {a: at(p, 'parasetamol', 2.5), icon: <KIcon name="pillbottle" size={76} />, text: 'Parasetamol', bg: C.green, size: 40},
        {a: at(p, 'ibuprofen', 3.5), icon: <KIcon name="pill" size={76} />, text: 'atau Ibuprofen', size: 40},
        {a: at(p, 'dos', 5.0), icon: <KIcon name="scale" size={76} />, text: 'Dos ikut umur / berat anak', bg: C.labelPink, size: 32},
      ]}
      mood="happy"
    />
  );
};

export const Antibiotik: React.FC<SceneProps> = (p) => {
  const f = useCurrentFrame();
  const aKapas = at(p, 'putik', 4.1);
  return (
    <PointScene
      p={p}
      title="ANTIBIOTIK & TELINGA"
      titleSize={72}
      bg={BG(C.night[1], '#1F4A4A')}
      glow={C.green}
      hero={<KIcon name="ear" size={240} f={f} />}
      items={[
        {a: at(p, 'antibiotik', 0.6), icon: <KIcon name="pill" size={76} />, text: 'Antibiotik hanya atas nasihat doktor', bg: C.green, size: 28},
        {a: aKapas, icon: <NoIcon name="cottonbud" f={f} a={aKapas} />, text: 'Jangan putik kapas', bg: RED, size: 34},
        {a: at(p, 'minyak', 5.1), icon: <NoIcon name="drop" f={f} a={at(p, 'minyak', 5.1)} />, text: 'Jangan minyak / apa-apa', size: 32},
      ]}
      mood="neutral"
    />
  );
};

export const Semula: React.FC<SceneProps> = (p) => {
  const f = useCurrentFrame();
  return (
    <PointScene
      p={p}
      title="JUMPA DOKTOR SEMULA JIKA"
      titleSize={64}
      bg={BG(C.night[1], C.violet[0])}
      hero={<KIcon name="hospital" size={240} />}
      items={[
        {a: at(p, 'tiada', 2.1), icon: <KIcon name="calendar" size={76} f={f} />, text: 'Tiada perubahan selepas 3 hari', bg: C.labelPink, size: 28},
        {a: at(p, 'cecair', 4.7), icon: <KIcon name="drop" size={76} f={f} />, text: 'Cecair keluar dari telinga', size: 30},
      ]}
    />
  );
};

/* ================= 10 — Kecemasan ================= */
export const Kecemasan: React.FC<SceneProps> = (p) => {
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
        {a: at(p, 'bengkak', 2.2), icon: <KIcon name="swell" size={90} />, text: 'Bengkak belakang telinga', bg: RED, size: 22},
        {a: at(p, 'leher', 3.8), icon: <KIcon name="warning" size={90} />, text: 'Leher keras', size: 30},
        {a: at(p, 'lemah', 5.9), icon: <KIcon name="battery" size={90} f={f} />, text: 'Sangat lemah', bg: RED, size: 28},
        {a: at(p, 'mengantuk', 6.2), icon: <KIcon name="zzz" size={90} f={f} />, text: 'Sangat mengantuk', size: 26},
      ]}
    />
  );
};

/* ================= 11 — Demam kebah, tidur lena ================= */
export const Pulih: React.FC<SceneProps> = (p) => {
  const f = useCurrentFrame();
  const aKebah = at(p, 'kebah', 1.8);
  return (
    <Camera dur={p.dur} to={1.08} panY={-15}>
      <AbsoluteFill style={{background: BG('#7FC4F2', '#F6D6A8')}} />
      <div style={{position: 'absolute', left: 0, top: 1380, width: 1080, height: 540, background: LEAF}} />
      <Pop at={0.1} style={{left: 60, top: 560}}><IconPill icon={<KIcon name="calendar" size={56} f={f} />} text="Selepas 3 hari" size={42} /></Pop>
      <Pop at={aKebah} style={{left: 60, top: 680}}><Pill text="Demam kebah!" bg={C.green} size={50} /></Pop>
      <Pop at={at(p, 'lena', 4.2)} style={{left: 60, top: 800}}><IconPill icon={<KIcon name="zzz" size={56} f={f} />} text="Tidur lena semula" size={40} /></Pop>
      <Who preset={IBU} x={60} y={980} w={420} mood="happy" pose="clasp" seed={462} />
      <Kid x={520} y={1100} w={320} mood="happy" pose="wave" />
      <Burst f={f} a={aKebah} x={680} y={1120} />
    </Camera>
  );
};

/* ================= 12 — Penutup ================= */
export const Penutup: React.FC<SceneProps> = (p) => {
  const f = useCurrentFrame();
  return (
    <Closing
      p={p}
      aSaya={at(p, 'saya doktor', 4.5)}
      lines={[
        {a: at(p, 'telinga', 0.1), node: <IconPill icon={<KIcon name="ear" size={60} f={f} />} text="Telinga anak sakit?" size={44} />},
        {a: at(p, 'kenali', 1.2), node: <IconPill icon={<Check size={56} />} text="Kenali tanda, rawat betul" size={40} bg={C.green} color="#fff" />},
        {a: at(p, 'jangan tunggu', 3.6), node: <Pill text="Jangan tunggu" bg={C.labelPink} size={58} />},
      ]}
    />
  );
};

export const SCENES: Record<string, React.FC<SceneProps>> = {
  intro: Intro, hana: HanaScene, malam: Malam, diagnosis: Diagnosis, lima: Lima,
  tanda: Tanda, pulih3: Pulih3, ubat: Ubat, antibiotik: Antibiotik, semula: Semula,
  kecemasan: Kecemasan, pulih: Pulih, penutup: Penutup,
};
