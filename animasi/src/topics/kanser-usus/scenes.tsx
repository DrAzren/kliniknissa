import React from 'react';
import {
  AbsoluteFill, at, AvatarPreset, Burst, C, Camera, Check, ClinicSign, Closing, Cross, FiveIntro, Glow, IconPill, KIcon, LEAF, MIcon,
  NightSky, Pill, Pop, PointScene, RED, SceneProps, Stamp, useCurrentFrame, Who,
} from '../_kit/kit';

/* ---------- watak cerita (rekaan) ---------- */
export const KAMAL: AvatarPreset = {
  id: 'kamal', skin: '#B9845C', skinShade: '#9C6A44', hair: 'short-grey', hairColor: '#8A8A96', top: 'tee', topColor: '#F7A23B', topShade: '#E0812A',
  accessory: null, moustache: true,
};

const BG = (a: string, b: string) => `linear-gradient(180deg, ${a} 0%, ${b} 100%)`;

const NoIcon: React.FC<{name: React.ComponentProps<typeof KIcon>['name']; f: number; a: number; size?: number}> = ({name, f, a, size = 76}) => (
  <div style={{position: 'relative', width: size, height: size}}>
    <KIcon name={name} size={size} f={f} />
    <div style={{position: 'absolute', left: 0, top: 0}}><Cross f={f - a - 6} size={size} /></div>
  </div>
);

/* ================= 0 — Hook: senyap pada awal, boleh dikesan ================= */
export const Intro: React.FC<SceneProps> = (p) => {
  const f = useCurrentFrame();
  const aUjian = at(p, 'dikesan', 4.4);
  return (
    <Camera dur={p.dur} to={1.08} panY={-20}>
      <NightSky seed={501} glow={RED} />
      <Glow x={540} y={1050} r={460} color={RED} opacity={0.2} />
      <Pop at={0.1} style={{left: 0, width: 1080, top: 560, display: 'flex', justifyContent: 'center'}}>
        <IconPill icon={<KIcon name="colon" size={60} />} text="Kanser usus: senyap pada awal" size={42} />
      </Pop>
      <div style={{position: 'absolute', left: 320, top: 800}}><KIcon name="colon" size={420} f={f} /></div>
      <Pop at={aUjian} style={{left: 0, width: 1080, top: 1300, display: 'flex', justifyContent: 'center'}}>
        <IconPill icon={<KIcon name="stooltube" size={60} />} text="Boleh dikesan dengan ujian mudah" size={40} bg={C.green} color="#fff" />
      </Pop>
    </Camera>
  );
};

/* ================= 1 — Kamal, 55, pemandu teksi ================= */
export const Kamal: React.FC<SceneProps> = (p) => {
  const f = useCurrentFrame();
  const aSihat = at(p, 'sihat', 3.4);
  const aKembung = at(p, 'kembung', 5.6);
  return (
    <Camera dur={p.dur} to={1.08} panX={-20}>
      <AbsoluteFill style={{background: BG(C.violet[0], C.pink[0])}} />
      <div style={{position: 'absolute', left: 0, top: 1420, width: 1080, height: 500, background: '#DDE3F0'}} />
      <Pop at={0} style={{left: 60, top: 560}}><Pill text="Encik Kamal, 55 tahun" bg={C.navy} color={C.yellow} size={48} /></Pop>
      <Pop at={1.8} style={{left: 60, top: 680}}><IconPill icon={<KIcon name="car" size={56} f={f} />} text="Pemandu teksi" size={40} /></Pop>
      <Pop at={aSihat} style={{left: 60, top: 800}}><IconPill icon={<Check size={52} />} text="Rasa sihat" size={40} /></Pop>
      <Pop at={aKembung} style={{left: 60, top: 910}}><IconPill icon={<KIcon name="stomach" size={56} />} text="Kadang-kadang perut kembung" size={36} /></Pop>
      <Who preset={KAMAL} x={540} y={1000} w={440} mood="happy" pose="clasp" seed={101} />
      <div style={{position: 'absolute', left: 260, top: 1180}}><KIcon name="car" size={240} f={f} /></div>
    </Camera>
  );
};

/* ================= 2 — Kit ujian najis: positif ================= */
export const Ujian: React.FC<SceneProps> = (p) => {
  const f = useCurrentFrame();
  const aKit = at(p, 'kit', 1.9);
  const aPos = at(p, 'positif', 3.9);
  return (
    <Camera dur={p.dur} to={1.07} panY={-15}>
      <AbsoluteFill style={{background: BG(C.night[1], C.violet[1])}} />
      <NightSky seed={102} top="transparent" bottom="transparent" stars={40} glow={C.violet[3]} />
      <ClinicSign x={60} y={560} w={380} />
      <Pop at={aKit} style={{left: 60, top: 700}}><IconPill icon={<KIcon name="stooltube" size={56} />} text="Kit ujian najis" size={42} /></Pop>
      <Pop at={aPos} style={{left: 0, width: 1080, top: 820, display: 'flex', justifyContent: 'center'}}>
        <div style={{display: 'flex', alignItems: 'center', gap: 20}}>
          <KIcon name="stooltube" size={140} text="pos" />
          <Pill text="POSITIF: darah tersembunyi" bg={RED} size={42} />
        </div>
      </Pop>
      <Who preset={KAMAL} x={300} y={1040} w={460} mood={f >= aPos ? 'shock' : 'curious'} pose="clasp" seed={101} />
    </Camera>
  );
};

/* ================= 3 — Kolonoskopi: polip dibuang ================= */
export const Diagnosis: React.FC<SceneProps> = (p) => {
  const f = useCurrentFrame();
  const aStamp = at(p, 'polip', 3.0);
  return (
    <Camera dur={p.dur} to={1.1} panY={-10}>
      <AbsoluteFill style={{background: BG(C.night[3], C.violet[2])}} />
      <div style={{position: 'absolute', left: 0, top: 1400, width: 1080, height: 520, background: C.night[1]}} />
      <Glow x={540} y={900} r={480} color={C.labelPink} opacity={0.3} />
      {f < aStamp - 6 ? <Pop at={0.1} style={{left: 0, width: 1080, top: 720, display: 'flex', justifyContent: 'center'}}><IconPill icon={<MIcon name="search" size={56} f={f} />} text="Kolonoskopi" size={46} /></Pop> : null}
      <Who preset={p.preset} x={20} y={1040} w={460} mood="neutral" pose={f < aStamp ? 'chin' : 'point'} />
      <Who preset={KAMAL} x={600} y={1060} w={420} mood={f >= aStamp ? 'curious' : 'neutral'} pose="clasp" seed={101} />
      <Stamp f={f} a={aStamp} top="KOLONOSKOPI" big="POLIP DITEMUI" sub="Dibuang sebelum menjadi kanser" bigSize={88} y={560} />
    </Camera>
  );
};

/* ================= 4 — Saringan selamatkan nyawa + 5 perkara ================= */
export const Lima: React.FC<SceneProps> = (p) => (
  <FiveIntro
    p={p}
    aFive={at(p, 'lima perkara', 2.8)}
    sub="perkara perlu anda tahu"
    glow={C.pink[0]}
    head={
      <Pop at={at(p, 'saringan', 0.1)} style={{left: 0, width: 1080, top: 580, display: 'flex', justifyContent: 'center'}}>
        <IconPill icon={<KIcon name="heart" size={56} />} text="Saringan boleh menyelamatkan nyawa" size={36} />
      </Pop>
    }
  />
);

/* ================= 5–9 — #1–#5 ================= */
export const Kerap: React.FC<SceneProps> = (p) => {
  const f = useCurrentFrame();
  return (
    <PointScene
      p={p}
      title="ANTARA PALING KERAP"
      titleSize={76}
      bg={BG(C.night[0], '#5A1F3A')}
      glow={RED}
      hero={<KIcon name="colon" size={250} f={f} />}
      items={[
        {a: at(p, 'kerap', 2.6), icon: <KIcon name="warning" size={76} />, text: 'Antara kanser paling kerap di Malaysia', bg: RED, size: 26},
        {a: at(p, 'lewat', 5.8), icon: <KIcon name="hourglass" size={76} f={f} />, text: 'Ramai dikesan pada peringkat lewat', size: 28},
      ]}
    />
  );
};

export const Tanda: React.FC<SceneProps> = (p) => {
  const f = useCurrentFrame();
  return (
    <PointScene
      p={p}
      title="TANDA AMARAN"
      titleSize={88}
      bg={BG(C.night[0], '#5A1F3A')}
      glow={RED}
      grid
      items={[
        {a: at(p, 'darah', 2.4), icon: <KIcon name="drop" size={90} f={f} />, text: 'Darah dalam najis', bg: RED, size: 26},
        {a: at(p, 'tabiat', 3.6), icon: <KIcon name="toilet" size={90} />, text: 'Tabiat buang air berubah', size: 22},
        {a: at(p, 'berat', 5.3), icon: <KIcon name="scale" size={90} />, text: 'Berat badan turun', bg: RED, size: 26},
        {a: at(p, 'letih', 7.1), icon: <KIcon name="battery" size={90} f={f} />, text: 'Mudah letih', size: 30},
      ]}
    />
  );
};

export const Saring: React.FC<SceneProps> = (p) => {
  const f = useCurrentFrame();
  return (
    <PointScene
      p={p}
      title="SARINGAN 50–75 TAHUN"
      titleSize={76}
      bg={BG(C.night[1], '#1F4A4A')}
      glow={C.green}
      hero={<KIcon name="stooltube" size={240} />}
      items={[
        {a: at(p, 'berumur', 1.0), icon: <KIcon name="calendar" size={76} f={f} />, text: 'Umur 50–75 tahun', bg: C.green, size: 40},
        {a: at(p, 'najis', 4.6), icon: <KIcon name="stooltube" size={76} />, text: 'Ujian saringan najis berkala', size: 32},
        {a: at(p, 'simptom', 6.9), icon: <Check size={70} />, text: 'Walaupun tiada simptom', bg: C.green, size: 36},
      ]}
      mood="happy"
    />
  );
};

export const Kolono: React.FC<SceneProps> = (p) => {
  const f = useCurrentFrame();
  return (
    <PointScene
      p={p}
      title="BILA PERLU KOLONOSKOPI"
      titleSize={68}
      bg={BG(C.night[1], C.violet[0])}
      hero={<MIcon name="search" size={240} f={f} />}
      items={[
        {a: at(p, 'positif', 1.2), icon: <KIcon name="stooltube" size={76} text="pos" />, text: 'Ujian najis positif', bg: RED, size: 38},
        {a: at(p, 'keluarga', 2.6), icon: <KIcon name="person" size={76} />, text: 'Keluarga ada kanser usus', size: 36},
        {a: at(p, 'kolonoskopi', 6.1), icon: <MIcon name="search" size={76} f={f} />, text: 'Doktor cadang kolonoskopi', bg: C.labelPink, size: 34},
      ]}
    />
  );
};

export const Risiko: React.FC<SceneProps> = (p) => {
  const f = useCurrentFrame();
  const aMerah = at(p, 'merah', 4.5);
  const aRokok = at(p, 'merokok', 7.8);
  return (
    <PointScene
      p={p}
      title="KURANGKAN RISIKO"
      titleSize={84}
      bg={BG(C.night[1], '#1F4A4A')}
      glow={C.green}
      grid
      items={[
        {a: at(p, 'sayur', 2.3), icon: <KIcon name="veg" size={90} />, text: 'Sayur & bijirin penuh', bg: C.green, size: 24},
        {a: aMerah, icon: <NoIcon name="sausage" f={f} a={aMerah} size={90} />, text: 'Kurang daging merah & proses', bg: RED, size: 20},
        {a: at(p, 'aktif', 6.2), icon: <KIcon name="shoe" size={90} f={f} />, text: 'Aktif bergerak', size: 28},
        {a: aRokok, icon: <KIcon name="nosmoke" size={90} />, text: 'Berhenti merokok', bg: C.green, size: 26},
      ]}
      mood="happy"
    />
  );
};

/* ================= 10 — Dikesan awal, lebih berkesan ================= */
export const Awal: React.FC<SceneProps> = (p) => {
  const f = useCurrentFrame();
  const aKesan = at(p, 'berkesan', 3.4);
  return (
    <Camera dur={p.dur} to={1.08} panY={-15}>
      <AbsoluteFill style={{background: BG(C.night[1], '#1F4A4A')}} />
      <Glow x={540} y={1000} r={480} color={C.green} opacity={0.25} />
      <Pop at={0.1} style={{left: 0, width: 1080, top: 600, display: 'flex', justifyContent: 'center'}}><IconPill icon={<KIcon name="clock" size={60} f={f} />} text="Dikesan awal…" size={48} /></Pop>
      <div style={{position: 'absolute', left: 380, top: 820}}><KIcon name="shield" size={320} /></div>
      <Pop at={aKesan} style={{left: 0, width: 1080, top: 1240, display: 'flex', justifyContent: 'center'}}><Pill text="…rawatan lebih berkesan" bg={C.green} size={50} /></Pop>
    </Camera>
  );
};

/* ================= 11 — Pemeriksaan susulan, ajak rakan ================= */
export const Pulih: React.FC<SceneProps> = (p) => {
  const f = useCurrentFrame();
  const aAjak = at(p, 'mengajak', 2.8);
  return (
    <Camera dur={p.dur} to={1.08} panY={-15}>
      <AbsoluteFill style={{background: BG('#7FC4F2', '#F6D6A8')}} />
      <div style={{position: 'absolute', left: 0, top: 1380, width: 1080, height: 540, background: LEAF}} />
      <Pop at={0.1} style={{left: 60, top: 560}}><IconPill icon={<KIcon name="calendar" size={56} f={f} />} text="Pemeriksaan susulan" size={42} /></Pop>
      <Pop at={aAjak} style={{left: 60, top: 680}}><Pill text="Ajak rakan buat saringan!" bg={C.green} size={46} /></Pop>
      <Who preset={KAMAL} x={300} y={960} w={480} mood="happy" pose="wave" seed={101} />
      <div style={{position: 'absolute', left: 800, top: 1060}}><KIcon name="stooltube" size={180} /></div>
      <Burst f={f} a={aAjak} x={880} y={1080} />
    </Camera>
  );
};

/* ================= 12 — Penutup ================= */
export const Penutup: React.FC<SceneProps> = (p) => {
  const f = useCurrentFrame();
  return (
    <Closing
      p={p}
      aSaya={at(p, 'saya doktor', 4.1)}
      lines={[
        {a: at(p, 'umur', 0.1), node: <IconPill icon={<KIcon name="calendar" size={60} f={f} />} text="Umur 50 ke atas?" size={46} />},
        {a: at(p, 'tanya', 1.3), node: <IconPill icon={<KIcon name="stooltube" size={60} />} text="Tanya doktor tentang saringan" size={38} bg={C.green} color="#fff" />},
        {a: at(p, 'jangan tunggu', 3.0), node: <Pill text="Jangan tunggu" bg={C.labelPink} size={58} />},
      ]}
    />
  );
};

export const SCENES: Record<string, React.FC<SceneProps>> = {
  intro: Intro, kamal: Kamal, ujian: Ujian, diagnosis: Diagnosis, lima: Lima,
  kerap: Kerap, tanda: Tanda, saring: Saring, kolono: Kolono, risiko: Risiko,
  awal: Awal, pulih: Pulih, penutup: Penutup,
};
