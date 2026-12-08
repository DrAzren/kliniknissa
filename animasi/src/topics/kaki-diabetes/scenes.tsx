import React from 'react';
import {
  AbsoluteFill, at, AvatarPreset, Burst, C, Camera, Check, Closing, Cross, FiveIntro, Glow, IconPill, KIcon, LEAF,
  NightSky, Pill, Pop, PointScene, RED, SceneProps, Stamp, useCurrentFrame, Who,
} from '../_kit/kit';

/* ---------- watak cerita (rekaan) ---------- */
export const KARIM: AvatarPreset = {
  id: 'karim', skin: '#C98E66', skinShade: '#AD744E', hair: 'short', hairColor: '#B8B8B8', top: 'tee', topColor: '#6A9E7A', topShade: '#4F8060',
  accessory: null,
};

const BG = (a: string, b: string) => `linear-gradient(180deg, ${a} 0%, ${b} 100%)`;

const Karim: React.FC<{x: number; y: number; w: number; mood?: 'sad' | 'happy' | 'neutral' | 'shock' | 'tired' | 'curious'; pose?: 'down' | 'wave' | 'clasp' | 'point' | 'chin'}> = ({x, y, w, mood = 'neutral', pose = 'down'}) => (
  <Who preset={KARIM} x={x} y={y} w={w} mood={mood} pose={pose} seed={441} />
);

const NoIcon: React.FC<{name: React.ComponentProps<typeof KIcon>['name']; f: number; a: number; size?: number}> = ({name, f, a, size = 76}) => (
  <div style={{position: 'relative', width: size, height: size}}>
    <KIcon name={name} size={size} f={f} />
    <div style={{position: 'absolute', left: 0, top: 0}}><Cross f={f - a - 6} size={size} /></div>
  </div>
);

/* ================= 0 — Hook: luka kecil, tak rasa sakit ================= */
export const Intro: React.FC<SceneProps> = (p) => {
  const f = useCurrentFrame();
  const aBahaya = at(p, 'bahaya', 5.9);
  return (
    <Camera dur={p.dur} to={1.08} panY={-20}>
      <NightSky seed={441} glow={RED} />
      <Glow x={540} y={1050} r={460} color={RED} opacity={0.2} />
      <Pop at={0.1} style={{left: 0, width: 1080, top: 560, display: 'flex', justifyContent: 'center'}}>
        <IconPill icon={<KIcon name="sole" size={56} />} text="Luka kaki, tapi tak sakit?" size={44} />
      </Pop>
      <Pop at={at(p, 'kencing', 4.2)} style={{left: 0, width: 1080, top: 680, display: 'flex', justifyContent: 'center'}}>
        <IconPill icon={<KIcon name="glucometer" size={56} text="14" />} text="Pesakit kencing manis" size={40} />
      </Pop>
      <Karim x={140} y={1000} w={400} mood="curious" />
      <div style={{position: 'absolute', left: 620, top: 920}}><KIcon name="sole" size={300} /></div>
      <Pop at={aBahaya} style={{left: 0, width: 1080, top: 1400, display: 'flex', justifyContent: 'center'}}><Pill text="Tanda bahaya!" bg={RED} color="#fff" size={58} /></Pop>
    </Camera>
  );
};

/* ================= 1 — Pak Karim, 62, diabetes 10 tahun, berkaki ayam ================= */
export const KarimScene: React.FC<SceneProps> = (p) => {
  const f = useCurrentFrame();
  const aDM = at(p, 'menghidap', 3.0);
  const aAyam = at(p, 'berkaki', 6.4);
  return (
    <Camera dur={p.dur} to={1.08} panX={-20}>
      <AbsoluteFill style={{background: BG(C.violet[0], '#F6D6A8')}} />
      <div style={{position: 'absolute', left: 0, top: 1420, width: 1080, height: 500, background: '#DDE3F0'}} />
      <Pop at={0} style={{left: 60, top: 560}}><Pill text="Pak Karim, 62 tahun" bg={C.navy} color={C.yellow} size={50} /></Pop>
      <Pop at={at(p, 'pesara', 2.0)} style={{left: 60, top: 680}}><IconPill icon={<KIcon name="person" size={56} />} text="Pesara" size={38} /></Pop>
      <Pop at={aDM} style={{left: 60, top: 790}}><IconPill icon={<KIcon name="glucometer" size={56} text="12" />} text="Kencing manis 10 tahun" size={38} bg={RED} color="#fff" /></Pop>
      <Pop at={aAyam} style={{left: 60, top: 900}}><IconPill icon={<NoIcon name="slipper" f={f} a={aAyam} size={56} />} text="Berkaki ayam di rumah" size={38} /></Pop>
      <Karim x={520} y={1020} w={420} mood="happy" pose="wave" />
      <div style={{position: 'absolute', left: 200, top: 1260}}><KIcon name="sole" size={170} /></div>
    </Camera>
  );
};

/* ================= 2 — Lepuh, tak rasa, kemudian merah bengkak berbau ================= */
export const Lepuh: React.FC<SceneProps> = (p) => {
  const f = useCurrentFrame();
  const aTidak = at(p, 'tidak', 3.0);
  const aMerah = at(p, 'merah', 5.9);
  return (
    <Camera dur={p.dur} to={1.07} panY={-15}>
      <AbsoluteFill style={{background: BG(C.night[1], '#5A1F3A')}} />
      <Pop at={0.8} style={{left: 60, top: 560}}><IconPill icon={<KIcon name="sole" size={56} />} text="Lepuh di tapak kaki" size={40} /></Pop>
      <Pop at={aTidak} style={{left: 60, top: 680}}><IconPill icon={<KIcon name="question" size={56} />} text="Tak rasa apa-apa" size={40} /></Pop>
      <Pop at={at(p, 'seminggu', 4.4)} style={{left: 60, top: 800}}><IconPill icon={<KIcon name="calendar" size={56} f={f} />} text="Seminggu kemudian…" size={40} /></Pop>
      <Pop at={aMerah} style={{left: 60, top: 920}}><IconPill icon={<KIcon name="swell" size={56} />} text="Merah, bengkak, berbau" size={40} bg={RED} color="#fff" /></Pop>
      <Karim x={60} y={1080} w={400} mood={f < aMerah ? 'neutral' : 'shock'} />
      <div style={{position: 'absolute', left: 600, top: 1100}}><KIcon name="sole" size={300} /></div>
    </Camera>
  );
};

/* ================= 3 — Doktor: saraf rosak, luka dijangkiti ================= */
export const Diagnosis: React.FC<SceneProps> = (p) => {
  const f = useCurrentFrame();
  const aStamp = at(p, 'saraf', 2.3);
  return (
    <Camera dur={p.dur} to={1.1} panY={-10}>
      <AbsoluteFill style={{background: BG(C.night[3], C.violet[2])}} />
      <div style={{position: 'absolute', left: 0, top: 1400, width: 1080, height: 520, background: C.night[1]}} />
      <Glow x={540} y={900} r={480} color={RED} opacity={0.3} />
      {f < aStamp - 6 ? <Pop at={0.1} style={{left: 0, width: 1080, top: 720, display: 'flex', justifyContent: 'center'}}><IconPill icon={<KIcon name="hospital" size={56} />} text="Doktor memeriksa" size={46} /></Pop> : null}
      <Who preset={p.preset} x={20} y={1040} w={460} mood="neutral" pose={f < aStamp ? 'chin' : 'point'} />
      <Karim x={560} y={1020} w={420} mood="sad" />
      <Stamp f={f} a={aStamp} top="DIAGNOSIS" big="KAKI DIABETES" sub="Saraf rosak, luka dijangkiti" bigSize={84} y={560} />
    </Camera>
  );
};

/* ================= 4 — Boleh dicegah + 5 perkara ================= */
export const Lima: React.FC<SceneProps> = (p) => (
  <FiveIntro
    p={p}
    aFive={at(p, 'lima perkara', 2.7)}
    sub="perkara anda perlu tahu"
    glow={C.green}
    head={
      <Pop at={0.1} style={{left: 0, width: 1080, top: 580, display: 'flex', justifyContent: 'center'}}>
        <IconPill icon={<Check size={52} />} text="Luka kaki diabetes boleh dicegah" size={40} />
      </Pop>
    }
  />
);

/* ================= 5–9 — #1–#5 ================= */
export const Saraf: React.FC<SceneProps> = (p) => {
  const f = useCurrentFrame();
  return (
    <PointScene
      p={p}
      title="SARAF & SALUR DARAH"
      titleSize={72}
      bg={BG(C.night[0], '#5A1F3A')}
      glow={RED}
      grid
      items={[
        {a: at(p, 'gula', 0.7), icon: <KIcon name="glucometer" size={90} text="15" />, text: 'Gula tinggi berpanjangan', bg: RED, size: 24},
        {a: at(p, 'saraf', 3.4), icon: <KIcon name="bolt" size={90} />, text: 'Saraf rosak', size: 30},
        {a: at(p, 'salur', 3.9), icon: <KIcon name="artery" size={90} />, text: 'Salur darah rosak', bg: RED, size: 26},
        {a: at(p, 'kebas', 5.6), icon: <KIcon name="sole" size={90} />, text: 'Kebas, luka tak terasa', size: 24},
      ]}
    />
  );
};

export const Periksa: React.FC<SceneProps> = (p) => {
  const f = useCurrentFrame();
  return (
    <PointScene
      p={p}
      title="PERIKSA SETIAP HARI"
      titleSize={74}
      bg={BG(C.night[1], '#1F4A4A')}
      glow={C.green}
      hero={<KIcon name="mirror" size={240} f={f} />}
      items={[
        {a: at(p, 'periksa', 0.7), icon: <KIcon name="calendar" size={76} f={f} />, text: 'Periksa kaki setiap hari', bg: C.green, size: 32},
        {a: at(p, 'cari', 2.6), icon: <KIcon name="swell" size={76} />, text: 'Luka, lepuh, merah, bengkak', size: 30},
        {a: at(p, 'cermin', 6.3), icon: <KIcon name="mirror" size={76} f={f} />, text: 'Guna cermin untuk tapak kaki', bg: C.green, size: 30},
      ]}
      mood="happy"
    />
  );
};

export const Kasut: React.FC<SceneProps> = (p) => {
  const f = useCurrentFrame();
  const aJangan = at(p, 'jangan', 0.7);
  return (
    <PointScene
      p={p}
      title="JANGAN BERKAKI AYAM"
      titleSize={72}
      bg={BG(C.night[1], C.violet[0])}
      hero={<KIcon name="shoe" size={240} />}
      items={[
        {a: aJangan, icon: <NoIcon name="sole" f={f} a={aJangan} />, text: 'Walaupun di dalam rumah', bg: RED, size: 32},
        {a: at(p, 'pakai', 3.7), icon: <KIcon name="shoe" size={76} />, text: 'Pakai kasut yang selesa', bg: C.green, size: 34},
        {a: at(p, 'sebelum', 6.3), icon: <KIcon name="question" size={76} />, text: 'Periksa dalam kasut dahulu', size: 32},
      ]}
      mood="happy"
    />
  );
};

export const Cuci: React.FC<SceneProps> = (p) => {
  const f = useCurrentFrame();
  const aPanas = at(p, 'rendam', 5.5);
  return (
    <PointScene
      p={p}
      title="JAGA KEBERSIHAN KAKI"
      titleSize={70}
      bg={BG(C.night[1], '#1F4A4A')}
      glow={C.green}
      grid
      items={[
        {a: at(p, 'cuci', 0.6), icon: <KIcon name="tap" size={90} f={f} />, text: 'Cuci setiap hari', bg: C.green, size: 30},
        {a: at(p, 'keringkan', 2.4), icon: <KIcon name="sole" size={90} />, text: 'Keringkan celah jari', size: 28},
        {a: at(p, 'potong', 3.9), icon: <KIcon name="clipper" size={90} />, text: 'Potong kuku lurus', bg: C.green, size: 28},
        {a: aPanas, icon: <NoIcon name="drop" f={f} a={aPanas} size={90} />, text: 'Jangan rendam air panas', bg: RED, size: 24},
      ]}
    />
  );
};

export const Kawal: React.FC<SceneProps> = (p) => {
  const f = useCurrentFrame();
  return (
    <PointScene
      p={p}
      title="KAWAL & PERIKSA"
      titleSize={84}
      bg={BG(C.night[1], C.violet[0])}
      hero={<KIcon name="glucometer" size={240} text="6.5" />}
      items={[
        {a: at(p, 'kawal', 0.8), icon: <KIcon name="glucometer" size={76} text="6.5" />, text: 'Kawal gula darah', bg: C.green, size: 36},
        {a: at(p, 'merokok', 2.3), icon: <KIcon name="nosmoke" size={76} />, text: 'Berhenti merokok', size: 36},
        {a: at(p, 'setahun', 5.3), icon: <KIcon name="hospital" size={76} />, text: 'Saringan kaki setahun sekali', bg: C.labelPink, size: 30},
      ]}
      mood="happy"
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
        {a: at(p, 'sembuh', 0.9), icon: <KIcon name="calendar" size={90} f={f} />, text: 'Luka tak sembuh', bg: RED, size: 28},
        {a: at(p, 'merah', 1.9), icon: <KIcon name="swell" size={90} />, text: 'Merah & bengkak', size: 28},
        {a: at(p, 'bernanah', 3.1), icon: <KIcon name="drop" size={90} f={f} />, text: 'Bernanah', bg: RED, size: 30},
        {a: at(p, 'berbau', 4.0), icon: <KIcon name="warning" size={90} />, text: 'Berbau', size: 30},
      ]}
    />
  );
};

/* ================= 11 — Luka sembuh, periksa setiap malam ================= */
export const Pulih: React.FC<SceneProps> = (p) => {
  const f = useCurrentFrame();
  const aSembuh = at(p, 'sembuh', 2.5);
  return (
    <Camera dur={p.dur} to={1.08} panY={-15}>
      <AbsoluteFill style={{background: BG('#7FC4F2', '#F6D6A8')}} />
      <div style={{position: 'absolute', left: 0, top: 1380, width: 1080, height: 540, background: LEAF}} />
      <Pop at={0.1} style={{left: 60, top: 560}}><IconPill icon={<KIcon name="calendar" size={56} f={f} />} text="Beberapa minggu rawatan" size={40} /></Pop>
      <Pop at={aSembuh} style={{left: 60, top: 680}}><Pill text="Luka sembuh!" bg={C.green} size={50} /></Pop>
      <Pop at={at(p, 'memeriksa', 4.1)} style={{left: 60, top: 800}}><IconPill icon={<KIcon name="moon" size={56} f={f} />} text="Periksa kaki setiap malam" size={38} /></Pop>
      <Karim x={80} y={1000} w={420} mood="happy" pose="wave" />
      <div style={{position: 'absolute', left: 600, top: 1060}}><KIcon name="mirror" size={260} f={f} /></div>
      <Burst f={f} a={aSembuh} x={300} y={1120} />
    </Camera>
  );
};

/* ================= 12 — Penutup ================= */
export const Penutup: React.FC<SceneProps> = (p) => {
  const f = useCurrentFrame();
  return (
    <Closing
      p={p}
      aSaya={at(p, 'saya doktor', 3.8)}
      lines={[
        {a: at(p, 'kencing', 0.1), node: <IconPill icon={<KIcon name="glucometer" size={60} text="7" />} text="Ada kencing manis?" size={44} />},
        {a: at(p, 'periksa', 1.0), node: <IconPill icon={<KIcon name="sole" size={60} />} text="Periksa kaki malam ini" size={42} bg={C.green} color="#fff" />},
        {a: at(p, 'jangan tunggu', 2.7), node: <Pill text="Jangan tunggu" bg={C.labelPink} size={58} />},
      ]}
    />
  );
};

export const SCENES: Record<string, React.FC<SceneProps>> = {
  intro: Intro, karim: KarimScene, lepuh: Lepuh, diagnosis: Diagnosis, lima: Lima,
  saraf: Saraf, periksa: Periksa, kasut: Kasut, cuci: Cuci, kawal: Kawal,
  bahaya: Bahaya, pulih: Pulih, penutup: Penutup,
};
