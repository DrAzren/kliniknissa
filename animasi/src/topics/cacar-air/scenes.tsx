import React from 'react';
import {
  AbsoluteFill, at, AvatarPreset, Burst, C, Camera, Check, Closing, Cross, FiveIntro, Glow, IconPill, KIcon, LEAF, MIcon,
  NightSky, Pill, Pop, PointScene, RED, SceneProps, Stamp, useCurrentFrame, Who,
} from '../_kit/kit';

/* ---------- watak cerita (rekaan) ---------- */
export const IRFAN: AvatarPreset = {
  id: 'irfan', skin: '#E0AE88', skinShade: '#C6926A', hair: 'short', hairColor: '#2A1C14', top: 'tee', topColor: '#F7A23B', topShade: '#E0812A',
  accessory: null,
};
export const IBU: AvatarPreset = {
  id: 'ibu-irfan', skin: '#D49C74', skinShade: '#B9805A', hair: 'hijab', hairColor: '#2A1C24', top: 'kurung', topColor: '#2BB3A3', topShade: '#1F8A7E',
  hijabColor: '#E4629F', hijabShade: '#C24A82', accessory: null,
};

const BG = (a: string, b: string) => `linear-gradient(180deg, ${a} 0%, ${b} 100%)`;

const Kid: React.FC<{x: number; y: number; w: number; mood?: 'sad' | 'happy' | 'neutral' | 'shock' | 'tired'; pose?: 'down' | 'wave' | 'clasp'}> = ({x, y, w, mood = 'neutral', pose = 'clasp'}) => (
  <Who preset={IRFAN} x={x} y={y} w={w} mood={mood} pose={pose} seed={91} />
);

const NoIcon: React.FC<{name: React.ComponentProps<typeof KIcon>['name']; f: number; a: number; size?: number}> = ({name, f, a, size = 76}) => (
  <div style={{position: 'relative', width: size, height: size}}>
    <KIcon name={name} size={size} f={f} />
    <div style={{position: 'absolute', left: 0, top: 0}}><Cross f={f - a - 6} size={size} /></div>
  </div>
);

/* ================= 0 — Hook: demam + bintik merah gatal ================= */
export const Intro: React.FC<SceneProps> = (p) => {
  const f = useCurrentFrame();
  const aBintik = at(p, 'bintik', 1.7);
  const aCacar = at(p, 'cacar', 4.7);
  return (
    <Camera dur={p.dur} to={1.08} panY={-20}>
      <NightSky seed={491} glow={RED} />
      <Glow x={540} y={1050} r={460} color={RED} opacity={0.2} />
      <Pop at={0.1} style={{left: 60, top: 560}}><IconPill icon={<KIcon name="dthermo" size={56} text="38.5" />} text="Anak demam…" size={44} /></Pop>
      <Pop at={aBintik} style={{left: 60, top: 680}}><IconPill icon={<KIcon name="rash" size={56} f={f} />} text="…bintik merah gatal" size={42} bg={RED} color="#fff" /></Pop>
      <Kid x={160} y={1000} w={380} mood="sad" />
      <Pop at={aBintik} style={{left: 600, top: 880}}><KIcon name="rash" size={300} f={f} /></Pop>
      <Pop at={aCacar} style={{left: 0, width: 1080, top: 1380, display: 'flex', justifyContent: 'center'}}><Pill text="Mungkin cacar air?" bg={C.yellow} color={C.navy} size={52} /></Pop>
    </Camera>
  );
};

/* ================= 1 — Irfan, 5 tahun: 2 minggu selepas rakan dijangkiti ================= */
export const Irfan: React.FC<SceneProps> = (p) => {
  const f = useCurrentFrame();
  const aRakan = at(p, 'rakan', 2.7);
  const aDemam = at(p, 'demam', 4.7);
  return (
    <Camera dur={p.dur} to={1.08} panX={-20}>
      <AbsoluteFill style={{background: BG(C.violet[0], C.pink[0])}} />
      <div style={{position: 'absolute', left: 0, top: 1420, width: 1080, height: 500, background: '#DDE3F0'}} />
      <Pop at={0} style={{left: 60, top: 560}}><Pill text="Adik Irfan, 5 tahun" bg={C.navy} color={C.yellow} size={50} /></Pop>
      <Pop at={aRakan} style={{left: 60, top: 680}}><IconPill icon={<KIcon name="school" size={56} />} text="2 minggu lepas: rakan tadika dijangkiti" size={30} /></Pop>
      <Pop at={aDemam} style={{left: 60, top: 790}}><IconPill icon={<KIcon name="dthermo" size={56} text="38.5" />} text="Demam & lesu" size={40} bg={RED} color="#fff" /></Pop>
      <Kid x={380} y={1040} w={380} mood={f >= aDemam ? 'tired' : 'happy'} />
    </Camera>
  );
};

/* ================= 2 — Bintik jadi lepuh berair, asyik menggaru ================= */
export const Lepuh: React.FC<SceneProps> = (p) => {
  const f = useCurrentFrame();
  const aLepuh = at(p, 'lepuh', 2.5);
  const aGaru = at(p, 'menggaru', 4.7);
  return (
    <Camera dur={p.dur} to={1.07} panY={-15}>
      <AbsoluteFill style={{background: BG(C.night[1], '#5A1F3A')}} />
      <Pop at={0.1} style={{left: 60, top: 560}}><IconPill icon={<KIcon name="rash" size={56} f={f} />} text="Esoknya: bintik merah" size={42} /></Pop>
      <Pop at={aLepuh} style={{left: 60, top: 680}}><IconPill icon={<KIcon name="drop" size={56} f={f} />} text="Menjadi lepuh berair" size={40} bg={RED} color="#fff" /></Pop>
      <Pop at={aGaru} style={{left: 60, top: 800}}><IconPill icon={<KIcon name="palm" size={56} />} text="Asyik menggaru" size={42} /></Pop>
      <Who preset={IBU} x={40} y={960} w={420} mood="shock" pose="point" seed={92} />
      <Kid x={460} y={1120} w={300} mood="sad" />
      <div style={{position: 'absolute', left: 780, top: 980}}><KIcon name="rash" size={220} f={f} /></div>
    </Camera>
  );
};

/* ================= 3 — Doktor sahkan: cacar air ================= */
export const Diagnosis: React.FC<SceneProps> = (p) => {
  const f = useCurrentFrame();
  const aStamp = at(p, 'cacar', 3.5);
  return (
    <Camera dur={p.dur} to={1.1} panY={-10}>
      <AbsoluteFill style={{background: BG(C.night[3], C.violet[2])}} />
      <div style={{position: 'absolute', left: 0, top: 1400, width: 1080, height: 520, background: C.night[1]}} />
      <Glow x={540} y={900} r={480} color={C.labelPink} opacity={0.3} />
      {f < aStamp - 6 ? <Pop at={0.1} style={{left: 0, width: 1080, top: 720, display: 'flex', justifyContent: 'center'}}><IconPill icon={<MIcon name="search" size={56} f={f} />} text="Doktor memeriksa" size={46} /></Pop> : null}
      <Who preset={p.preset} x={20} y={1040} w={460} mood="neutral" pose={f < aStamp ? 'chin' : 'point'} />
      <Who preset={IBU} x={560} y={1020} w={400} mood="curious" pose="clasp" seed={92} />
      <Kid x={780} y={1240} w={230} mood="sad" />
      <Stamp f={f} a={aStamp} top="DIAGNOSIS" big="CACAR AIR" sub="Varicella (chickenpox)" bigSize={110} y={560} />
    </Camera>
  );
};

/* ================= 4 — Kebanyakan pulih 1–2 minggu + 5 perkara ================= */
export const Lima: React.FC<SceneProps> = (p) => (
  <FiveIntro
    p={p}
    aFive={at(p, 'lima perkara', 3.4)}
    sub="perkara ibu bapa perlu tahu"
    glow={C.pink[0]}
    head={
      <Pop at={at(p, 'kebanyakan', 0.1)} style={{left: 0, width: 1080, top: 580, display: 'flex', justifyContent: 'center'}}>
        <IconPill icon={<Check size={52} />} text="Kebanyakan pulih dalam 1–2 minggu" size={36} />
      </Pop>
    }
  />
);

/* ================= 5–9 — #1–#5 ================= */
export const Jangkit: React.FC<SceneProps> = (p) => {
  const f = useCurrentFrame();
  return (
    <PointScene
      p={p}
      title="SANGAT BERJANGKIT"
      titleSize={80}
      bg={BG(C.night[0], '#5A1F3A')}
      glow={RED}
      hero={<KIcon name="virus" size={250} f={f} />}
      items={[
        {a: at(p, 'sebelum', 3.3), icon: <KIcon name="calendar" size={76} f={f} />, text: '1–2 hari sebelum bintik muncul', bg: RED, size: 30},
        {a: at(p, 'kering', 5.8), icon: <KIcon name="rash" size={76} f={f} />, text: '…hingga semua lepuh kering', size: 30},
        {a: at(p, 'rehat', 7.5), icon: <MIcon name="house" size={76} f={f} />, text: 'Rehat di rumah', bg: C.green, size: 38},
      ]}
    />
  );
};

export const Demam: React.FC<SceneProps> = (p) => {
  const f = useCurrentFrame();
  const aIbu = at(p, 'ibuprofen', 3.6);
  const aAsp = at(p, 'aspirin', 7.0);
  return (
    <PointScene
      p={p}
      title="UBAT DEMAM YANG BETUL"
      titleSize={68}
      bg={BG(C.night[1], C.violet[0])}
      hero={<KIcon name="pillbottle" size={240} />}
      items={[
        {a: at(p, 'parasetamol', 2.0), icon: <KIcon name="pillbottle" size={76} />, text: 'Parasetamol', bg: C.green, size: 40},
        {a: aIbu, icon: <NoIcon name="pill" f={f} a={aIbu} />, text: 'Tiada ibuprofen (kecuali nasihat doktor)', bg: RED, size: 26},
        {a: aAsp, icon: <NoIcon name="pill" f={f} a={aAsp} />, text: 'Tiada aspirin', bg: RED, size: 38},
      ]}
    />
  );
};

export const Gatal: React.FC<SceneProps> = (p) => {
  const f = useCurrentFrame();
  return (
    <PointScene
      p={p}
      title="KURANGKAN GATAL"
      titleSize={84}
      bg={BG(C.night[1], '#1F4A4A')}
      glow={C.green}
      hero={<KIcon name="lotion" size={250} f={f} />}
      items={[
        {a: at(p, 'mandi', 1.9), icon: <KIcon name="drop" size={76} f={f} />, text: 'Mandi air suam', bg: C.green},
        {a: at(p, 'kalamin', 3.6), icon: <KIcon name="lotion" size={76} f={f} />, text: 'Losyen kalamin', size: 40},
        {a: at(p, 'baju', 4.8), icon: <KIcon name="shirt" size={76} />, text: 'Baju longgar', bg: C.green},
      ]}
      mood="happy"
    />
  );
};

export const Kuku: React.FC<SceneProps> = (p) => {
  const f = useCurrentFrame();
  return (
    <PointScene
      p={p}
      title="POTONG KUKU PENDEK"
      titleSize={76}
      bg={BG(C.night[1], C.violet[0])}
      hero={<KIcon name="clipper" size={250} f={f} />}
      items={[
        {a: at(p, 'potong', 0.7), icon: <KIcon name="clipper" size={76} f={f} />, text: 'Kuku anak pendek', bg: C.green, size: 40},
        {a: at(p, 'jangkitan', 3.7), icon: <KIcon name="virus" size={76} f={f} />, text: 'Elak jangkitan kulit', size: 38, bg: RED},
        {a: at(p, 'parut', 4.7), icon: <KIcon name="rash" size={76} f={f} />, text: 'Elak parut', size: 40},
      ]}
      mood="happy"
    />
  );
};

export const Jauh: React.FC<SceneProps> = (p) => {
  const f = useCurrentFrame();
  return (
    <PointScene
      p={p}
      title="JAUHKAN DARIPADA"
      titleSize={84}
      bg={BG(C.night[0], '#5A1F3A')}
      glow={RED}
      grid
      items={[
        {a: at(p, 'mengandung', 2.0), icon: <KIcon name="pregnant" size={90} f={f} />, text: 'Ibu mengandung', bg: RED, size: 28},
        {a: at(p, 'bayi', 2.9), icon: <KIcon name="baby" size={90} />, text: 'Bayi baru lahir', size: 28},
        {a: at(p, 'imun', 4.9), icon: <KIcon name="shield" size={90} />, text: 'Lemah imun', bg: RED, size: 30},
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
        {a: at(p, 'merah', 2.3), icon: <KIcon name="rash" size={90} f={f} />, text: 'Lepuh merah & sakit', bg: RED, size: 26},
        {a: at(p, 'bernafas', 4.2), icon: <KIcon name="lungs" size={90} f={f} />, text: 'Sukar bernafas', size: 28},
        {a: at(p, 'mengantuk', 5.4), icon: <KIcon name="zzz" size={90} f={f} />, text: 'Sangat mengantuk', bg: RED, size: 26},
        {a: at(p, 'minum', 6.9), icon: <KIcon name="cup" size={90} />, text: 'Tidak mahu minum', size: 26},
      ]}
    />
  );
};

/* ================= 11 — Seminggu kemudian, kembali ke tadika ================= */
export const Pulih: React.FC<SceneProps> = (p) => {
  const f = useCurrentFrame();
  const aKering = at(p, 'kering', 2.3);
  const aCeria = at(p, 'ceria', 3.5);
  return (
    <Camera dur={p.dur} to={1.08} panY={-15}>
      <AbsoluteFill style={{background: BG('#7FC4F2', '#F6D6A8')}} />
      <div style={{position: 'absolute', left: 0, top: 1380, width: 1080, height: 540, background: LEAF}} />
      <Pop at={0.1} style={{left: 60, top: 560}}><IconPill icon={<KIcon name="calendar" size={56} f={f} />} text="Selepas seminggu…" size={42} /></Pop>
      <Pop at={aKering} style={{left: 60, top: 680}}><IconPill icon={<Check size={52} />} text="Lepuh sudah kering" size={42} /></Pop>
      <Pop at={aCeria} style={{left: 60, top: 800}}><Pill text="Kembali ceria ke tadika!" bg={C.green} size={46} /></Pop>
      <Who preset={IBU} x={60} y={980} w={420} mood="happy" pose="clasp" seed={92} />
      <Kid x={520} y={1100} w={320} mood="happy" pose="wave" />
      <div style={{position: 'absolute', left: 820, top: 960}}><KIcon name="school" size={200} /></div>
      <Burst f={f} a={aCeria} x={680} y={1120} />
    </Camera>
  );
};

/* ================= 12 — Penutup ================= */
export const Penutup: React.FC<SceneProps> = (p) => {
  const f = useCurrentFrame();
  return (
    <Closing
      p={p}
      aSaya={at(p, 'saya doktor', 4.0)}
      lines={[
        {a: at(p, 'cacar', 0.1), node: <IconPill icon={<KIcon name="syringe" size={60} />} text="Cacar air boleh dicegah dengan vaksin" size={32} />},
        {a: at(p, 'tanyalah', 2.7), node: <Pill text="Tanyalah doktor anda" bg={C.labelPink} size={52} />},
      ]}
    />
  );
};

export const SCENES: Record<string, React.FC<SceneProps>> = {
  intro: Intro, irfan: Irfan, lepuh: Lepuh, diagnosis: Diagnosis, lima: Lima,
  jangkit: Jangkit, demam: Demam, gatal: Gatal, kuku: Kuku, jauh: Jauh,
  bahaya: Bahaya, pulih: Pulih, penutup: Penutup,
};
