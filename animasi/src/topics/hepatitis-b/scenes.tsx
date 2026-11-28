import React from 'react';
import {
  AbsoluteFill, at, AvatarPreset, Burst, C, Camera, Check, Closing, Cross, FiveIntro, Glow, IconPill, KIcon, LEAF, MIcon,
  NightSky, Pill, Pop, PointScene, RED, SceneProps, Stamp, useCurrentFrame, Who,
} from '../_kit/kit';

/* ---------- watak cerita (rekaan) ---------- */
export const AZMAN: AvatarPreset = {
  id: 'azman', skin: '#C9926A', skinShade: '#AD774F', hair: 'short', hairColor: '#1E1A24', top: 'tee', topColor: '#F7A23B', topShade: '#E0812A',
  accessory: null, stubble: true,
};
export const ISTERI: AvatarPreset = {
  id: 'isteri-azman', skin: '#D9A47C', skinShade: '#BE8860', hair: 'hijab', hairColor: '#2A1C24', top: 'kurung', topColor: '#2BB3A3', topShade: '#1F8A7E',
  hijabColor: '#6157C5', hijabShade: '#4B3C9B', accessory: null,
};

const BG = (a: string, b: string) => `linear-gradient(180deg, ${a} 0%, ${b} 100%)`;

/* ================= 0 — Hook: hati rosak tanpa rasa sakit ================= */
export const Intro: React.FC<SceneProps> = (p) => {
  const f = useCurrentFrame();
  const aHep = at(p, 'hepatitis', 4.7);
  const sick = f >= aHep;
  return (
    <Camera dur={p.dur} to={1.08} panY={-20}>
      <NightSky seed={311} glow={RED} />
      <Glow x={540} y={1000} r={460} color={RED} opacity={0.18} />
      <Pop at={0.1} style={{left: 0, width: 1080, top: 560, display: 'flex', justifyContent: 'center'}}>
        <IconPill icon={<KIcon name="liver" size={64} />} text="Hati boleh rosak…" size={48} />
      </Pop>
      <Pop at={1.5} style={{left: 0, width: 1080, top: 680, display: 'flex', justifyContent: 'center'}}>
        <IconPill icon={<KIcon name="smile" size={56} />} text="…tanpa rasa sakit" size={44} />
      </Pop>
      <div style={{position: 'absolute', left: 340, top: 860}}><KIcon name="liver" size={400} f={f} text={sick ? 'sick' : undefined} /></div>
      <Pop at={aHep} style={{left: 0, width: 1080, top: 1340, display: 'flex', justifyContent: 'center'}}><Pill text="HEPATITIS B" bg={RED} size={72} /></Pop>
    </Camera>
  );
};

/* ================= 1 — Azman, 41, pemandu lori: derma darah, rasa sihat ================= */
export const Azman: React.FC<SceneProps> = (p) => {
  const f = useCurrentFrame();
  const aDerma = at(p, 'menderma', 3.2);
  const aSihat = at(p, 'sihat', 5.6);
  return (
    <Camera dur={p.dur} to={1.08} panX={-20}>
      <AbsoluteFill style={{background: BG(C.violet[0], C.pink[0])}} />
      <div style={{position: 'absolute', left: 0, top: 1420, width: 1080, height: 500, background: '#DDE3F0'}} />
      <Pop at={0} style={{left: 60, top: 560}}><Pill text="Encik Azman, 41 tahun" bg={C.navy} color={C.yellow} size={48} /></Pop>
      <Pop at={1.9} style={{left: 60, top: 680}}><IconPill icon={<KIcon name="truck" size={56} />} text="Pemandu lori" size={40} /></Pop>
      <Pop at={aDerma} style={{left: 60, top: 800}}><IconPill icon={<KIcon name="bloodbag" size={56} f={f} />} text="Derma darah kali pertama" size={36} bg={RED} color="#fff" /></Pop>
      <Pop at={aSihat} style={{left: 60, top: 910}}><IconPill icon={<Check size={52} />} text="Rasa sihat seperti biasa" size={36} /></Pop>
      <Who preset={AZMAN} x={540} y={980} w={460} mood="happy" pose="clasp" seed={33} />
      <div style={{position: 'absolute', left: 340, top: 1120}}><KIcon name="bloodbag" size={220} f={f} /></div>
    </Camera>
  );
};

/* ================= 2 — Dipanggil semula: saringan positif ================= */
export const Panggil: React.FC<SceneProps> = (p) => {
  const f = useCurrentFrame();
  const aPanggil = at(p, 'dipanggil', 1.4);
  const aPos = at(p, 'positif', 4.0);
  return (
    <Camera dur={p.dur} to={1.07} panY={-15}>
      <AbsoluteFill style={{background: BG(C.night[1], C.violet[1])}} />
      <NightSky seed={66} top="transparent" bottom="transparent" stars={40} glow={C.violet[3]} />
      <Pop at={0.1} style={{left: 60, top: 560}}><IconPill icon={<KIcon name="calendar" size={56} f={f} />} text="Seminggu kemudian…" size={40} /></Pop>
      <Pop at={aPanggil} style={{left: 60, top: 680}}><IconPill icon={<KIcon name="phone" size={56} f={f} />} text="Dipanggil semula" size={40} /></Pop>
      <Pop at={aPos} style={{left: 0, width: 1080, top: 820, display: 'flex', justifyContent: 'center'}}>
        <div style={{display: 'flex', alignItems: 'center', gap: 20}}>
          <MIcon name="tube" size={140} f={f} />
          <Pill text="Saringan: POSITIF" bg={RED} size={52} />
        </div>
      </Pop>
      <Who preset={AZMAN} x={300} y={1040} w={460} mood={f >= aPos ? 'shock' : 'curious'} pose="clasp" seed={33} />
    </Camera>
  );
};

/* ================= 3 — Ujian lanjut: hepatitis B kronik ================= */
export const Diagnosis: React.FC<SceneProps> = (p) => {
  const f = useCurrentFrame();
  const aStamp = at(p, 'hepatitis', 3.8);
  return (
    <Camera dur={p.dur} to={1.1} panY={-10}>
      <AbsoluteFill style={{background: BG(C.night[3], C.violet[2])}} />
      <div style={{position: 'absolute', left: 0, top: 1400, width: 1080, height: 520, background: C.night[1]}} />
      <Glow x={540} y={900} r={480} color={C.labelPink} opacity={0.3} />
      {f < aStamp - 6 ? <Pop at={0.2} style={{left: 0, width: 1080, top: 720, display: 'flex', justifyContent: 'center'}}><IconPill icon={<MIcon name="tube" size={56} f={f} />} text="Ujian lanjut" size={46} /></Pop> : null}
      <Who preset={p.preset} x={20} y={1040} w={460} mood="neutral" pose={f < aStamp ? 'chin' : 'point'} />
      <Who preset={AZMAN} x={600} y={1060} w={420} mood={f >= aStamp ? 'sad' : 'neutral'} pose="clasp" seed={33} />
      <Stamp f={f} a={aStamp} top="DIAGNOSIS" big="HEPATITIS B" sub="Kronik" bigSize={120} y={560} />
    </Camera>
  );
};

/* ================= 4 — Ramai tidak tahu + 5 perkara ================= */
export const Lima: React.FC<SceneProps> = (p) => (
  <FiveIntro
    p={p}
    aFive={at(p, 'lima perkara', 2.7)}
    sub="perkara perlu anda tahu"
    glow={C.pink[0]}
    head={
      <Pop at={at(p, 'ramai', 0.1)} style={{left: 0, width: 1080, top: 580, display: 'flex', justifyContent: 'center'}}>
        <IconPill icon={<KIcon name="question" size={56} />} text="Ramai tidak tahu mereka dijangkiti" size={36} />
      </Pop>
    }
  />
);

/* ================= 5–9 — #1–#5 ================= */
export const Rebak: React.FC<SceneProps> = (p) => {
  const f = useCurrentFrame();
  const aMakan = at(p, 'makan', 10.3);
  return (
    <PointScene
      p={p}
      title="CARA MEREBAK"
      titleSize={88}
      bg={BG(C.night[0], '#5A1F3A')}
      glow={RED}
      grid
      items={[
        {a: at(p, 'darah', 2.4), icon: <KIcon name="drop" size={90} f={f} />, text: 'Darah & cecair badan', bg: RED, size: 26},
        {a: at(p, 'ibu', 4.1), icon: <KIcon name="baby" size={90} />, text: 'Ibu ke bayi', size: 30},
        {a: at(p, 'seks', 5.6), icon: <KIcon name="heart" size={90} f={f} />, text: 'Hubungan seks', bg: RED, size: 28},
        {a: at(p, 'jarum', 7.3), icon: <KIcon name="razor" size={90} />, text: 'Kongsi jarum / pisau cukur', size: 24},
        {
          a: aMakan,
          icon: <div style={{display: 'flex', gap: 4}}><KIcon name="bowl" size={70} /><KIcon name="handshake" size={70} /></div>,
          text: 'TIDAK merebak: makan / bersalam',
          bg: C.green,
          size: 22,
        },
      ]}
    />
  );
};

export const Senyap: React.FC<SceneProps> = (p) => {
  const f = useCurrentFrame();
  return (
    <PointScene
      p={p}
      title="SENYAP TANPA SIMPTOM"
      titleSize={74}
      bg={BG(C.night[0], '#5A1F3A')}
      glow={RED}
      hero={<KIcon name="liver" size={260} f={f} text="sick" />}
      items={[
        {a: at(p, 'tiada', 0.8), icon: <KIcon name="smile" size={76} />, text: 'Ramai tiada simptom'},
        {a: at(p, 'kronik', 3.3), icon: <KIcon name="hourglass" size={76} f={f} />, text: 'Rosak hati secara senyap', bg: RED, size: 36},
        {a: at(p, 'sirosis', 6.4), icon: <KIcon name="liver" size={76} f={f} text="sick" />, text: 'Sirosis / kanser hati', bg: RED},
      ]}
    />
  );
};

export const Ujian: React.FC<SceneProps> = (p) => {
  const f = useCurrentFrame();
  return (
    <PointScene
      p={p}
      title="BUAT UJIAN DARAH"
      titleSize={82}
      bg={BG(C.night[1], C.violet[0])}
      hero={<MIcon name="tube" size={250} f={f} />}
      items={[
        {a: at(p, 'ujian', 0.8), icon: <MIcon name="tube" size={76} f={f} />, text: 'Ujian darah mudah', bg: C.green},
        {a: at(p, 'keluarga', 3.0), icon: <KIcon name="person" size={76} />, text: 'Keluarga ada hepatitis B', size: 36},
        {a: at(p, 'mengandung', 5.3), icon: <KIcon name="baby" size={76} />, text: 'Semasa mengandung'},
      ]}
    />
  );
};

export const Vaksin: React.FC<SceneProps> = (p) => (
  <PointScene
    p={p}
    title="VAKSIN MELINDUNGI"
    titleSize={80}
    bg={BG(C.night[1], '#1F4A4A')}
    glow={C.green}
    hero={<KIcon name="syringe" size={250} />}
    items={[
      {a: at(p, 'bayi', 2.1), icon: <KIcon name="baby" size={76} />, text: 'Bayi: sejak lahir', bg: C.green},
      {a: at(p, 'dewasa', 4.1), icon: <KIcon name="person" size={76} />, text: 'Dewasa berisiko: tanya doktor', size: 32},
    ]}
    mood="happy"
  />
);

export const Kawal: React.FC<SceneProps> = (p) => {
  const f = useCurrentFrame();
  const aAlk = at(p, 'alkohol', 5.9);
  return (
    <PointScene
      p={p}
      title="BOLEH DIKAWAL"
      titleSize={88}
      bg={BG(C.night[1], '#1F4A4A')}
      glow={C.green}
      hero={<KIcon name="liver" size={250} f={f} />}
      items={[
        {a: at(p, 'pemantauan', 2.1), icon: <KIcon name="calendar" size={76} f={f} />, text: 'Pemantauan berkala', bg: C.green},
        {a: at(p, 'antiviral', 3.6), icon: <KIcon name="pillbottle" size={76} />, text: 'Ubat antiviral jika perlu', size: 36},
        {
          a: aAlk,
          icon: (
            <div style={{position: 'relative', width: 76, height: 76}}>
              <KIcon name="bottle" size={76} />
              <div style={{position: 'absolute', left: 0, top: 0}}><Cross f={f - aAlk - 6} size={76} /></div>
            </div>
          ),
          text: 'Elak alkohol',
          bg: RED,
        },
      ]}
      mood="happy"
    />
  );
};

/* ================= 10 — Positif? Jangan malu; keluarga diuji & divaksin ================= */
export const Positif: React.FC<SceneProps> = (p) => (
  <PointScene
    p={p}
    title="JIKA POSITIF"
    titleSize={92}
    bg={BG(C.night[1], C.violet[0])}
    hero={<KIcon name="heart" size={240} />}
    items={[
      {a: at(p, 'malu', 1.6), icon: <KIcon name="smile" size={76} />, text: 'Jangan malu', bg: C.green},
      {a: at(p, 'pasangan', 3.1), icon: <KIcon name="person" size={76} />, text: 'Keluarga & pasangan diuji', size: 36},
      {a: at(p, 'divaksin', 4.9), icon: <KIcon name="syringe" size={76} />, text: '…dan divaksin', bg: C.labelPink},
    ]}
  />
);

/* ================= 11 — Azman dipantau; keluarga dilindungi ================= */
export const Pulih: React.FC<SceneProps> = (p) => {
  const f = useCurrentFrame();
  const aBulan = at(p, 'bulan', 2.8);
  const aLindung = at(p, 'dilindungi', 4.5);
  return (
    <Camera dur={p.dur} to={1.08} panY={-15}>
      <AbsoluteFill style={{background: BG('#7FC4F2', '#F6D6A8')}} />
      <div style={{position: 'absolute', left: 0, top: 1380, width: 1080, height: 540, background: LEAF}} />
      <Pop at={0.2} style={{left: 60, top: 560}}><IconPill icon={<KIcon name="liver" size={56} />} text="Hati dipantau setiap 6 bulan" size={36} /></Pop>
      <Pop at={aBulan} style={{left: 60, top: 680}}><IconPill icon={<KIcon name="calendar" size={56} f={f} />} text="Rawatan susulan berkala" size={38} /></Pop>
      <Pop at={aLindung} style={{left: 60, top: 800}}><Pill text="Keluarga dilindungi!" bg={C.green} size={50} /></Pop>
      <Who preset={AZMAN} x={80} y={960} w={460} mood="happy" pose="wave" seed={33} />
      <Who preset={ISTERI} x={580} y={1000} w={420} mood="happy" pose="clasp" seed={34} />
      <Burst f={f} a={aLindung} x={540} y={1060} />
    </Camera>
  );
};

/* ================= 12 — Penutup ================= */
export const Penutup: React.FC<SceneProps> = (p) => {
  const f = useCurrentFrame();
  return (
    <Closing
      p={p}
      aSaya={at(p, 'saya doktor', 2.9)}
      lines={[
        {a: at(p, 'pernah', 0.1), node: <IconPill icon={<MIcon name="tube" size={60} f={f} />} text="Pernah buat ujian hepatitis B?" size={36} />},
        {a: at(p, 'jangan tunggu', 1.8), node: <Pill text="Jangan tunggu" bg={C.labelPink} size={58} />},
        {a: at(p, 'jangan tunggu', 2.2), node: <IconPill icon={<KIcon name="syringe" size={60} />} text="Ujian & vaksin" size={46} bg={C.green} color="#fff" />},
      ]}
    />
  );
};

export const SCENES: Record<string, React.FC<SceneProps>> = {
  intro: Intro, azman: Azman, panggil: Panggil, diagnosis: Diagnosis, lima: Lima,
  rebak: Rebak, senyap: Senyap, ujian: Ujian, vaksin: Vaksin, kawal: Kawal,
  positif: Positif, pulih: Pulih, penutup: Penutup,
};
