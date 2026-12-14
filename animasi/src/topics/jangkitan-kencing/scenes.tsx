import React from 'react';
import {
  AbsoluteFill, at, AvatarPreset, Burst, C, Camera, Check, Closing, Cross, FiveIntro, Glow, IconPill, KIcon, LEAF,
  NightSky, Pill, Pop, PointScene, RED, SceneProps, Stamp, useCurrentFrame, Who,
} from '../_kit/kit';

/* ---------- watak cerita (rekaan) ---------- */
export const SURAYA: AvatarPreset = {
  id: 'suraya', skin: '#DCA680', skinShade: '#C08A64', hair: 'hijab', hairColor: '#2A1C24', top: 'kurung', topColor: '#5B8DEF', topShade: '#4470C9',
  hijabColor: '#F29CBC', hijabShade: '#D97EA0', accessory: null,
};

const BG = (a: string, b: string) => `linear-gradient(180deg, ${a} 0%, ${b} 100%)`;

type Mood = 'sad' | 'happy' | 'neutral' | 'shock' | 'tired' | 'curious';
type Pose = 'down' | 'wave' | 'clasp' | 'point' | 'chin';
const Suraya: React.FC<{x: number; y: number; w: number; mood?: Mood; pose?: Pose}> = ({x, y, w, mood = 'neutral', pose = 'clasp'}) => (
  <Who preset={SURAYA} x={x} y={y} w={w} mood={mood} pose={pose} seed={501} />
);

const NoIcon: React.FC<{name: React.ComponentProps<typeof KIcon>['name']; f: number; a: number; size?: number}> = ({name, f, a, size = 76}) => (
  <div style={{position: 'relative', width: size, height: size}}>
    <KIcon name={name} size={size} f={f} />
    <div style={{position: 'absolute', left: 0, top: 0}}><Cross f={f - a - 6} size={size} /></div>
  </div>
);

/* ================= 0 — Hook: kencing pedih ================= */
export const Intro: React.FC<SceneProps> = (p) => {
  const f = useCurrentFrame();
  return (
    <Camera dur={p.dur} to={1.08} panY={-20}>
      <NightSky seed={501} glow={C.pink[1]} />
      <Glow x={540} y={1100} r={460} color={C.pink[1]} opacity={0.2} />
      <Pop at={0.1} style={{left: 0, width: 1080, top: 560, display: 'flex', justifyContent: 'center'}}>
        <IconPill icon={<KIcon name="bladder" size={56} f={f} />} text="Kencing terasa pedih?" size={46} />
      </Pop>
      <Pop at={at(p, 'asyik', 1.6)} style={{left: 0, width: 1080, top: 690, display: 'flex', justifyContent: 'center'}}>
        <IconPill icon={<KIcon name="toilet" size={56} f={f} />} text="Asyik nak ke tandas" size={40} />
      </Pop>
      <Suraya x={130} y={1000} w={420} mood="tired" />
      <div style={{position: 'absolute', left: 620, top: 1040}}><KIcon name="bladder" size={300} f={f} /></div>
      <Pop at={at(p, 'mungkin', 3.1)} style={{left: 0, width: 1080, top: 1440, display: 'flex', justifyContent: 'center'}}>
        <Pill text="Jangkitan saluran kencing?" bg={C.yellow} color={C.navy} size={50} />
      </Pop>
    </Camera>
  );
};

/* ================= 1 — Puan Suraya: memandu 8 jam ================= */
export const SurayaScene: React.FC<SceneProps> = (p) => {
  const f = useCurrentFrame();
  return (
    <Camera dur={p.dur} to={1.08} panX={-20}>
      <AbsoluteFill style={{background: BG('#7FC4F2', '#F6D6A8')}} />
      <div style={{position: 'absolute', left: 0, top: 1400, width: 1080, height: 520, background: '#5E6B7D'}} />
      <div style={{position: 'absolute', left: 0, top: 1600, width: 1080, height: 14, background: `repeating-linear-gradient(90deg, #fff 0 80px, transparent 80px 160px)`, backgroundPositionX: -f * 6}} />
      <Pop at={0} style={{left: 60, top: 560}}><Pill text="Puan Suraya, 35 tahun" bg={C.navy} color={C.yellow} size={48} /></Pop>
      <Pop at={at(p, 'memandu', 3.2)} style={{left: 60, top: 680}}><IconPill icon={<KIcon name="car" size={56} f={f} />} text="Memandu 8 jam balik kampung" size={34} /></Pop>
      <Pop at={at(p, 'kurang', 6.9)} style={{left: 60, top: 790}}><IconPill icon={<KIcon name="nocup" size={56} f={f} />} text="Kurang minum" size={40} bg={RED} color="#fff" /></Pop>
      <Pop at={at(p, 'menahan', 7.8)} style={{left: 60, top: 900}}><IconPill icon={<KIcon name="clock" size={56} f={f} />} text="Menahan kencing" size={40} bg={RED} color="#fff" /></Pop>
      <Suraya x={560} y={1040} w={400} mood="neutral" />
      <div style={{position: 'absolute', left: 120, top: 1160, transform: `translateX(${Math.sin(f / 10) * 8}px)`}}><KIcon name="car" size={300} f={f} /></div>
    </Camera>
  );
};

/* ================= 2 — Esoknya: pedih, kerap, keruh ================= */
export const Pedih: React.FC<SceneProps> = (p) => {
  const f = useCurrentFrame();
  return (
    <Camera dur={p.dur} to={1.07} panY={-15}>
      <AbsoluteFill style={{background: BG(C.night[2], C.violet[0])}} />
      <Glow x={540} y={1100} r={420} color={RED} opacity={0.18} />
      <Pop at={0.1} style={{left: 60, top: 560}}><IconPill icon={<KIcon name="bladder" size={56} f={f} />} text="Pedih & panas bila kencing" size={38} bg={RED} color="#fff" /></Pop>
      <Pop at={at(p, 'asyik', 3.6)} style={{left: 60, top: 680}}><IconPill icon={<KIcon name="toilet" size={56} f={f} />} text="Asyik ke tandas" size={40} /></Pop>
      <Pop at={at(p, 'keruh', 5.6)} style={{left: 60, top: 790}}><IconPill icon={<KIcon name="urine" size={56} f={f} />} text="Air kencing keruh" size={40} /></Pop>
      <Suraya x={80} y={1000} w={420} mood="tired" pose="down" />
      <div style={{position: 'absolute', left: 600, top: 1060}}><KIcon name="toilet" size={300} f={f} /></div>
    </Camera>
  );
};

/* ================= 3 — Doktor: jangkitan pundi kencing ================= */
export const Diagnosis: React.FC<SceneProps> = (p) => {
  const f = useCurrentFrame();
  const aStamp = at(p, 'suraya', 3.2);
  return (
    <Camera dur={p.dur} to={1.1} panY={-10}>
      <AbsoluteFill style={{background: BG(C.night[3], C.violet[2])}} />
      <div style={{position: 'absolute', left: 0, top: 1400, width: 1080, height: 520, background: C.night[1]}} />
      <Glow x={540} y={900} r={480} color={C.yellow} opacity={0.25} />
      {f < aStamp - 6 ? <Pop at={0.1} style={{left: 0, width: 1080, top: 720, display: 'flex', justifyContent: 'center'}}><IconPill icon={<KIcon name="urine" size={56} f={f} />} text="Ujian air kencing" size={44} /></Pop> : null}
      <Who preset={p.preset} x={20} y={1040} w={460} mood="neutral" pose={f < aStamp ? 'chin' : 'point'} />
      <Suraya x={580} y={1040} w={420} mood="curious" />
      <Stamp f={f} a={aStamp} top="DIAGNOSIS" big="JANGKITAN PUNDI KENCING" sub="Sistitis" bigSize={54} y={640} />
    </Camera>
  );
};

/* ================= 4 — Sangat biasa + 5 perkara ================= */
export const Lima: React.FC<SceneProps> = (p) => (
  <FiveIntro
    p={p}
    aFive={at(p, 'lima perkara', 3.7)}
    sub="perkara yang perlu anda tahu"
    glow={C.pink[1]}
    head={
      <Pop at={0.1} style={{left: 0, width: 1080, top: 580, display: 'flex', justifyContent: 'center'}}>
        <IconPill icon={<KIcon name="group" size={56} />} text="Sangat biasa, terutama wanita" size={40} />
      </Pop>
    }
  />
);

/* ================= 5–9 — #1–#5 ================= */
export const Wanita: React.FC<SceneProps> = (p) => {
  const f = useCurrentFrame();
  return (
    <PointScene
      p={p}
      title="WANITA LEBIH MUDAH"
      titleSize={74}
      titleTop={575}
      bg={BG(C.night[1], C.violet[0])}
      hero={<KIcon name="bladder" size={240} f={f} />}
      items={[
        {a: at(p, 'wanita', 0.7), icon: <KIcon name="person" size={76} />, text: 'Lebih kerap pada wanita', bg: C.labelPink, size: 32},
        {a: at(p, 'pendek', 3.6), icon: <KIcon name="tapemeasure" size={76} f={f} />, text: 'Saluran kencing lebih pendek', size: 28},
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
        {a: at(p, 'pedih', 1.6), icon: <KIcon name="bladder" size={90} f={f} />, text: 'Pedih / panas', bg: RED, size: 30},
        {a: at(p, 'kerap', 3.8), icon: <KIcon name="toilet" size={90} f={f} />, text: 'Kerap nak kencing', size: 28},
        {a: at(p, 'keruh', 5.8), icon: <KIcon name="urine" size={90} f={f} />, text: 'Keruh atau berbau', size: 28},
        {a: at(p, 'perut', 7.6), icon: <KIcon name="belly" size={90} f={f} />, text: 'Sakit bawah perut', bg: RED, size: 26},
      ]}
    />
  );
};

export const Rawat: React.FC<SceneProps> = (p) => {
  const f = useCurrentFrame();
  return (
    <PointScene
      p={p}
      title="MINUM & REHAT"
      titleSize={88}
      bg={BG(C.night[1], '#1F4A4A')}
      glow={C.green}
      hero={<KIcon name="cup" size={240} f={f} />}
      items={[
        {a: at(p, 'minum', 0.8), icon: <KIcon name="cup" size={76} f={f} />, text: 'Minum air secukupnya', bg: C.green, size: 32},
        {a: at(p, 'parasetamol', 3.1), icon: <KIcon name="pill" size={76} f={f} />, text: 'Parasetamol lega sakit', size: 32},
        {a: at(p, 'ringan', 5.9), icon: <KIcon name="calendar" size={76} f={f} />, text: 'Ringan: boleh pulih sendiri', bg: C.labelPink, size: 28},
      ]}
      mood="happy"
    />
  );
};

export const Antibiotik: React.FC<SceneProps> = (p) => {
  const f = useCurrentFrame();
  return (
    <PointScene
      p={p}
      title="ANTIBIOTIK"
      titleSize={92}
      bg={BG(C.night[1], C.violet[0])}
      hero={<KIcon name="pillbottle" size={240} />}
      items={[
        {a: at(p, 'antibiotik', 0.8), icon: <KIcon name="hospital" size={76} />, text: 'Hanya jika doktor nasihatkan', size: 28},
        {a: at(p, 'arahan', 4.9), icon: <KIcon name="checklist" size={76} f={f} />, text: 'Makan ikut arahan sampai habis', bg: C.green, size: 26},
      ]}
    />
  );
};

export const Cegah: React.FC<SceneProps> = (p) => {
  const f = useCurrentFrame();
  return (
    <PointScene
      p={p}
      title="CARA MENCEGAH"
      titleSize={86}
      bg={BG(C.night[1], '#1F4A4A')}
      glow={C.green}
      grid
      items={[
        {a: at(p, 'tahan', 1.9), icon: <NoIcon name="clock" f={f} a={at(p, 'tahan', 1.9)} size={84} />, text: 'Jangan tahan kencing', bg: C.green, size: 28},
        {a: at(p, 'cukup', 3.4), icon: <KIcon name="cup" size={90} f={f} />, text: 'Minum cukup air', size: 28},
        {a: at(p, 'cebok', 4.3), icon: <KIcon name="tap" size={90} f={f} />, text: 'Cebok depan ke belakang', size: 26},
        {a: at(p, 'selepas', 6.6), icon: <KIcon name="toilet" size={90} f={f} />, text: 'Kencing selepas hubungan intim', bg: C.labelPink, size: 24},
      ]}
      mood="happy"
    />
  );
};

/* ================= 10 — Jumpa doktor segera ================= */
export const Doktor: React.FC<SceneProps> = (p) => {
  const f = useCurrentFrame();
  return (
    <PointScene
      p={p}
      title="JUMPA DOKTOR SEGERA"
      titleSize={70}
      bg={BG(C.night[0], '#5A1F3A')}
      glow={RED}
      grid
      items={[
        {a: at(p, 'demam', 1.4), icon: <KIcon name="dthermo" size={90} f={f} />, text: 'Demam, menggigil, muntah', bg: RED, size: 26},
        {a: at(p, 'pinggang', 3.3), icon: <KIcon name="back" size={90} f={f} />, text: 'Sakit di pinggang', size: 26},
        {a: at(p, 'darah', 4.9), icon: <KIcon name="drop" size={90} f={f} />, text: 'Darah dalam kencing', bg: RED, size: 24},
        {a: at(p, 'hamil', 7.2), icon: <KIcon name="pregnant" size={90} f={f} />, text: 'Sedang hamil', size: 28},
      ]}
    />
  );
};

/* ================= 11 — 2 hari kemudian: pulih ================= */
export const Pulih: React.FC<SceneProps> = (p) => {
  const f = useCurrentFrame();
  const aHilang = at(p, 'hilang', 1.6);
  return (
    <Camera dur={p.dur} to={1.08} panY={-15}>
      <AbsoluteFill style={{background: BG('#7FC4F2', '#F6D6A8')}} />
      <div style={{position: 'absolute', left: 0, top: 1380, width: 1080, height: 540, background: LEAF}} />
      <Pop at={0.1} style={{left: 60, top: 560}}><IconPill icon={<KIcon name="calendar" size={56} f={f} />} text="2 hari kemudian" size={42} /></Pop>
      <Pop at={aHilang} style={{left: 60, top: 680}}><Pill text="Pedihnya hilang!" bg={C.green} size={50} /></Pop>
      <Pop at={at(p, 'tidak', 3.4)} style={{left: 60, top: 800}}><IconPill icon={<Check size={52} />} text="Tak lagi tahan kencing" size={40} /></Pop>
      <Suraya x={300} y={1000} w={460} mood="happy" pose="wave" />
      <div style={{position: 'absolute', left: 760, top: 1160}}><KIcon name="cup" size={200} f={f} /></div>
      <Burst f={f} a={aHilang} x={540} y={1060} />
    </Camera>
  );
};

/* ================= 12 — Penutup ================= */
export const Penutup: React.FC<SceneProps> = (p) => {
  const f = useCurrentFrame();
  return (
    <Closing
      p={p}
      aSaya={at(p, 'saya doktor', 2.7)}
      lines={[
        {a: at(p, 'kencing', 0.1), node: <IconPill icon={<KIcon name="bladder" size={60} f={f} />} text="Kencing pedih?" size={46} />},
        {a: at(p, 'jangan tahan', 0.9), node: <Pill text="Jangan tahan, jangan tunggu" bg={C.labelPink} size={48} />},
      ]}
    />
  );
};

export const SCENES: Record<string, React.FC<SceneProps>> = {
  intro: Intro, suraya: SurayaScene, pedih: Pedih, diagnosis: Diagnosis, lima: Lima,
  wanita: Wanita, tanda: Tanda, rawat: Rawat, antibiotik: Antibiotik, cegah: Cegah,
  doktor: Doktor, pulih: Pulih, penutup: Penutup,
};
