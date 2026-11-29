import React from 'react';
import {
  AbsoluteFill, at, AvatarPreset, Burst, C, Camera, Check, ClinicSign, Closing, Cross, FiveIntro, Glow, IconPill, KIcon, LEAF, MIcon,
  NightSky, Pill, Pop, PointScene, RED, SceneProps, Stamp, useCurrentFrame, Who,
} from '../_kit/kit';

/* ---------- watak cerita (rekaan) ---------- */
export const HAFIZ: AvatarPreset = {
  id: 'hafiz', skin: '#C99068', skinShade: '#AD754E', hair: 'short', hairColor: '#1E1A24', top: 'tee', topColor: '#4F79C7', topShade: '#3A5E9E',
  accessory: null,
};
export const TUNANG: AvatarPreset = {
  id: 'tunang-hafiz', skin: '#DDA982', skinShade: '#C28C64', hair: 'hijab', hairColor: '#2A1C24', top: 'kurung', topColor: '#F29CBC', topShade: '#D97CA0',
  hijabColor: '#8E5BC6', hijabShade: '#6E44A0', accessory: null,
};

const BG = (a: string, b: string) => `linear-gradient(180deg, ${a} 0%, ${b} 100%)`;

/** Ikon dengan pangkah merah di atasnya. */
const NoIcon: React.FC<{name: React.ComponentProps<typeof KIcon>['name']; f: number; a: number; size?: number}> = ({name, f, a, size = 76}) => (
  <div style={{position: 'relative', width: size, height: size}}>
    <KIcon name={name} size={size} f={f} />
    <div style={{position: 'absolute', left: 0, top: 0}}><Cross f={f - a - 6} size={size} /></div>
  </div>
);

/* ================= 0 — Hook: HIV bukan lagi hukuman mati ================= */
export const Intro: React.FC<SceneProps> = (p) => {
  const f = useCurrentFrame();
  const aBukan = at(p, 'bukan', 1.3);
  const aTakut = at(p, 'takut', 4.2);
  return (
    <Camera dur={p.dur} to={1.08} panY={-20}>
      <NightSky seed={401} glow={RED} />
      <Glow x={540} y={1050} r={460} color={RED} opacity={0.2} />
      <Pop at={0.1} style={{left: 0, width: 1080, top: 560, display: 'flex', justifyContent: 'center'}}><Pill text="HIV HARI INI" bg={RED} size={72} /></Pop>
      <Pop at={aBukan} style={{left: 0, width: 1080, top: 700, display: 'flex', justifyContent: 'center'}}>
        <IconPill icon={<Check size={52} />} text="Bukan lagi hukuman mati" size={44} />
      </Pop>
      <div style={{position: 'absolute', left: 360, top: 860}}><KIcon name="ribbon" size={360} f={f} /></div>
      <Pop at={aTakut} style={{left: 0, width: 1080, top: 1300, display: 'flex', justifyContent: 'center'}}>
        <IconPill icon={<KIcon name="question" size={56} />} text="Tapi ramai takut untuk diuji" size={42} bg={C.navy} color="#fff" />
      </Pop>
    </Camera>
  );
};

/* ================= 1 — Hafiz, 32, juruteknik: saringan pra-perkahwinan ================= */
export const Hafiz: React.FC<SceneProps> = (p) => {
  const f = useCurrentFrame();
  const aKahwin = at(p, 'berkahwin', 3.4);
  const aSaring = at(p, 'saringan', 5.7);
  return (
    <Camera dur={p.dur} to={1.08} panX={-20}>
      <AbsoluteFill style={{background: BG(C.violet[0], C.pink[0])}} />
      <div style={{position: 'absolute', left: 0, top: 1420, width: 1080, height: 500, background: '#DDE3F0'}} />
      <Pop at={0} style={{left: 60, top: 560}}><Pill text="Encik Hafiz, 32 tahun" bg={C.navy} color={C.yellow} size={48} /></Pop>
      <Pop at={1.6} style={{left: 60, top: 680}}><IconPill icon={<KIcon name="bolt" size={56} />} text="Juruteknik" size={40} /></Pop>
      <Pop at={aKahwin} style={{left: 60, top: 800}}><IconPill icon={<KIcon name="ring" size={56} f={f} />} text="Sebelum berkahwin…" size={40} bg={C.labelPink} color="#fff" /></Pop>
      <Pop at={aSaring} style={{left: 60, top: 910}}><IconPill icon={<KIcon name="testkit" size={56} />} text="Saringan HIV di klinik kesihatan" size={32} /></Pop>
      <ClinicSign x={600} y={1010} w={400} />
      <Who preset={HAFIZ} x={60} y={1060} w={420} mood="happy" pose="clasp" seed={41} />
      <Who preset={TUNANG} x={440} y={1100} w={380} mood="happy" pose="clasp" seed={42} />
    </Camera>
  );
};

/* ================= 2 — Keputusan reaktif: dunia terasa gelap ================= */
export const Reaktif: React.FC<SceneProps> = (p) => {
  const f = useCurrentFrame();
  const aReak = at(p, 'reaktif', 1.1);
  const aGelap = at(p, 'gelap', 3.0);
  const dark = Math.min(0.55, Math.max(0, (f - aGelap + 10) / 30) * 0.55);
  return (
    <Camera dur={p.dur} to={1.07} panY={-15}>
      <AbsoluteFill style={{background: BG(C.night[1], C.violet[1])}} />
      <NightSky seed={88} top="transparent" bottom="transparent" stars={40} glow={C.violet[3]} />
      <Pop at={0.1} style={{left: 60, top: 560}}><IconPill icon={<KIcon name="testkit" size={56} />} text="Keputusan ujian…" size={42} /></Pop>
      <Pop at={aReak} style={{left: 0, width: 1080, top: 700, display: 'flex', justifyContent: 'center'}}>
        <div style={{display: 'flex', alignItems: 'center', gap: 20}}>
          <MIcon name="tube" size={140} f={f} />
          <Pill text="REAKTIF" bg={RED} size={64} />
        </div>
      </Pop>
      <Who preset={HAFIZ} x={300} y={1000} w={480} mood={f >= aReak ? 'shock' : 'curious'} pose="clasp" seed={41} />
      <AbsoluteFill style={{background: '#0B0720', opacity: dark}} />
      <Pop at={aGelap} style={{left: 0, width: 1080, top: 880, display: 'flex', justifyContent: 'center'}}><Pill text="Dunianya terasa gelap" bg={C.navy} color={C.yellow} size={46} /></Pop>
    </Camera>
  );
};

/* ================= 3 — Ujian pengesahan: hidup dengan HIV ================= */
export const Diagnosis: React.FC<SceneProps> = (p) => {
  const f = useCurrentFrame();
  const aStamp = at(p, 'hidup', 3.8);
  return (
    <Camera dur={p.dur} to={1.1} panY={-10}>
      <AbsoluteFill style={{background: BG(C.night[3], C.violet[2])}} />
      <div style={{position: 'absolute', left: 0, top: 1400, width: 1080, height: 520, background: C.night[1]}} />
      <Glow x={540} y={900} r={480} color={C.labelPink} opacity={0.3} />
      {f < aStamp - 6 ? <Pop at={0.2} style={{left: 0, width: 1080, top: 720, display: 'flex', justifyContent: 'center'}}><IconPill icon={<MIcon name="tube" size={56} f={f} />} text="Ujian pengesahan" size={46} /></Pop> : null}
      <Who preset={p.preset} x={20} y={1040} w={460} mood="neutral" pose={f < aStamp ? 'chin' : 'point'} />
      <Who preset={HAFIZ} x={600} y={1060} w={420} mood={f >= aStamp ? 'sad' : 'neutral'} pose="clasp" seed={41} />
      <Stamp f={f} a={aStamp} top="DIAGNOSIS" big="HIDUP DENGAN HIV" sub="Disahkan doktor" bigSize={84} y={560} />
    </Camera>
  );
};

/* ================= 4 — Banyak sudah berubah + 5 perkara ================= */
export const Lima: React.FC<SceneProps> = (p) => (
  <FiveIntro
    p={p}
    aFive={at(p, 'lima perkara', 2.0)}
    sub="perkara perlu anda tahu"
    glow={C.pink[0]}
    head={
      <Pop at={at(p, 'banyak', 0.1)} style={{left: 0, width: 1080, top: 580, display: 'flex', justifyContent: 'center'}}>
        <IconPill icon={<KIcon name="ribbon" size={56} />} text="Banyak yang sudah berubah" size={42} />
      </Pop>
    }
  />
);

/* ================= 5–9 — #1–#5 ================= */
export const Rebak: React.FC<SceneProps> = (p) => {
  const f = useCurrentFrame();
  const aTidak = at(p, 'tidak merebak', 6.6);
  return (
    <PointScene
      p={p}
      title="CARA MEREBAK"
      titleSize={88}
      bg={BG(C.night[0], '#5A1F3A')}
      glow={RED}
      grid
      items={[
        {a: at(p, 'darah', 2.2), icon: <KIcon name="drop" size={90} f={f} />, text: 'Darah', bg: RED, size: 32},
        {a: at(p, 'seks', 3.2), icon: <KIcon name="heart" size={90} f={f} />, text: 'Hubungan seks', size: 28},
        {a: at(p, 'jarum', 4.3), icon: <KIcon name="syringe" size={90} />, text: 'Berkongsi jarum', bg: RED, size: 26},
        {a: at(p, 'bayi', 5.9), icon: <KIcon name="baby" size={90} />, text: 'Ibu ke bayi', size: 30},
        {
          a: aTidak,
          icon: <div style={{display: 'flex', gap: 4}}><KIcon name="hug" size={64} f={f} /><KIcon name="bowl" size={64} /><KIcon name="mosquito" size={64} f={f} /></div>,
          text: 'TIDAK merebak: peluk / makan / nyamuk',
          bg: C.green,
          size: 20,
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
      title="SENYAP BERTAHUN-TAHUN"
      titleSize={70}
      bg={BG(C.night[0], '#5A1F3A')}
      glow={RED}
      hero={<KIcon name="virus" size={250} f={f} />}
      items={[
        {a: at(p, 'tiada', 1.1), icon: <KIcon name="smile" size={76} />, text: 'Ramai tiada simptom'},
        {a: at(p, 'bertahun', 2.1), icon: <KIcon name="hourglass" size={76} f={f} />, text: 'Selama bertahun-tahun', bg: RED, size: 38},
        {a: at(p, 'ujian', 5.7), icon: <KIcon name="testkit" size={76} />, text: 'Satu-satunya cara: ujian', bg: C.green, size: 36},
      ]}
    />
  );
};

export const Ujian: React.FC<SceneProps> = (p) => {
  const f = useCurrentFrame();
  return (
    <PointScene
      p={p}
      title="UJIAN MUDAH & SULIT"
      titleSize={76}
      bg={BG(C.night[1], C.violet[0])}
      hero={<KIcon name="testkit" size={250} />}
      items={[
        {a: at(p, 'mudah', 1.8), icon: <Check size={70} />, text: 'Mudah dan sulit', bg: C.green},
        {a: at(p, 'berisiko', 3.4), icon: <KIcon name="warning" size={76} />, text: 'Berisiko? Uji sekarang', size: 38},
        {a: at(p, 'ulang', 5.4), icon: <KIcon name="calendar" size={76} f={f} />, text: 'Baru terdedah? Ulang ujian', size: 34, bg: C.labelPink},
      ]}
    />
  );
};

export const Art: React.FC<SceneProps> = (p) => {
  const f = useCurrentFrame();
  return (
    <PointScene
      p={p}
      title="RAWATAN SETIAP HARI"
      titleSize={76}
      bg={BG(C.night[1], '#1F4A4A')}
      glow={C.green}
      hero={<KIcon name="pillbottle" size={250} />}
      items={[
        {a: at(p, 'antiretroviral', 0.9), icon: <KIcon name="pill" size={76} />, text: 'Ubat antiretroviral', bg: C.green},
        {a: at(p, 'setiap', 2.7), icon: <KIcon name="calendar" size={76} f={f} />, text: 'Diambil setiap hari'},
        {a: at(p, 'mengawal', 3.6), icon: <KIcon name="virus" size={76} f={f} />, text: 'Mengawal virus', size: 40},
        {a: at(p, 'melindungi', 4.6), icon: <KIcon name="shield" size={76} />, text: 'Lindungi sistem imun', bg: C.green, size: 38},
      ]}
      mood="happy"
    />
  );
};

export const Uu: React.FC<SceneProps> = (p) => {
  const f = useCurrentFrame();
  const aBerj = at(p, 'berjangkit', 3.8);
  const aUU = at(p, 'bermakna', 6.8);
  return (
    <PointScene
      p={p}
      title="TAK DIKESAN = TAK BERJANGKIT"
      titleSize={60}
      bg={BG(C.night[1], '#1F4A4A')}
      glow={C.green}
      hero={<KIcon name="shield" size={240} />}
      items={[
        {a: at(p, 'dikesan', 2.0), icon: <MIcon name="tube" size={76} f={f} />, text: 'Virus tidak dapat dikesan', bg: C.green, size: 34},
        {a: aBerj, icon: <NoIcon name="heart" f={f} a={aBerj} />, text: 'Tidak berjangkit melalui seks', size: 30},
        {a: aUU, icon: <Check size={70} />, text: 'Tak dikesan = tak berjangkit', bg: C.labelPink, size: 32},
      ]}
      mood="happy"
    />
  );
};

/* ================= 10 — Mula awal, jangan berhenti ubat ================= */
export const Awal: React.FC<SceneProps> = (p) => {
  const f = useCurrentFrame();
  const aStop = at(p, 'berhenti', 2.4);
  return (
    <PointScene
      p={p}
      title="MULA AWAL, TERUSKAN"
      titleSize={76}
      bg={BG(C.night[1], C.violet[0])}
      hero={<KIcon name="pillbottle" size={240} />}
      items={[
        {a: at(p, 'seawal', 0.8), icon: <KIcon name="clock" size={76} f={f} />, text: 'Rawatan seawal mungkin', bg: C.green, size: 36},
        {a: aStop, icon: <NoIcon name="pill" f={f} a={aStop} />, text: 'Jangan berhenti ubat sendiri', size: 32, bg: RED},
        {a: at(p, 'nasihat', 3.8), icon: <KIcon name="talk" size={76} f={f} />, text: 'Ikut nasihat doktor', size: 38},
      ]}
    />
  );
};

/* ================= 11 — Hafiz sihat, bekerja, yakin ================= */
export const Pulih: React.FC<SceneProps> = (p) => {
  const f = useCurrentFrame();
  const aSihat = at(p, 'sihat', 3.6);
  const aYakin = at(p, 'yakin', 7.3);
  return (
    <Camera dur={p.dur} to={1.08} panY={-15}>
      <AbsoluteFill style={{background: BG('#7FC4F2', '#F6D6A8')}} />
      <div style={{position: 'absolute', left: 0, top: 1380, width: 1080, height: 540, background: LEAF}} />
      <Pop at={0.2} style={{left: 60, top: 560}}><IconPill icon={<MIcon name="tube" size={56} f={f} />} text="Virus tidak dapat dikesan" size={38} /></Pop>
      <Pop at={aSihat} style={{left: 60, top: 680}}><IconPill icon={<KIcon name="bolt" size={56} />} text="Sihat & bekerja seperti biasa" size={34} /></Pop>
      <Pop at={aYakin} style={{left: 60, top: 800}}><Pill text="Merancang masa depan!" bg={C.green} size={48} /></Pop>
      <Who preset={HAFIZ} x={300} y={960} w={480} mood="happy" pose="wave" seed={41} />
      <div style={{position: 'absolute', left: 800, top: 1000}}><KIcon name="ribbon" size={180} f={f} /></div>
      <Burst f={f} a={aYakin} x={540} y={1060} />
    </Camera>
  );
};

/* ================= 12 — Penutup ================= */
export const Penutup: React.FC<SceneProps> = (p) => {
  const f = useCurrentFrame();
  return (
    <Closing
      p={p}
      aSaya={at(p, 'saya doktor', 3.5)}
      lines={[
        {a: at(p, 'bila', 0.1), node: <IconPill icon={<KIcon name="testkit" size={60} />} text="Bila kali terakhir anda uji HIV?" size={34} />},
        {a: at(p, 'jangan tunggu', 2.6), node: <Pill text="Jangan tunggu" bg={C.labelPink} size={58} />},
        {a: at(p, 'jangan tunggu', 3.0), node: <IconPill icon={<KIcon name="ribbon" size={60} f={f} />} text="Uji & rawat awal" size={46} bg={C.green} color="#fff" />},
      ]}
    />
  );
};

export const SCENES: Record<string, React.FC<SceneProps>> = {
  intro: Intro, hafiz: Hafiz, reaktif: Reaktif, diagnosis: Diagnosis, lima: Lima,
  rebak: Rebak, senyap: Senyap, ujian: Ujian, art: Art, uu: Uu,
  awal: Awal, pulih: Pulih, penutup: Penutup,
};
