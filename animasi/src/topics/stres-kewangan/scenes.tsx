import React from 'react';
import {
  AbsoluteFill, at, AvatarPreset, Burst, C, Camera, Check, Closing, Cross, FiveIntro, Glow, IconPill, KIcon, LEAF, MIcon,
  NightSky, Pill, Pop, PointScene, RED, SceneProps, Stamp, useCurrentFrame, Who,
} from '../_kit/kit';

/* ---------- watak cerita (rekaan) ---------- */
export const AINI: AvatarPreset = {
  id: 'aini', skin: '#D9A47C', skinShade: '#BE8860', hair: 'hijab', hairColor: '#2A1C24', top: 'kurung', topColor: '#F7A23B', topShade: '#E0812A',
  hijabColor: '#2BB3A3', hijabShade: '#1F8A7E', accessory: null,
};
export const SUAMI: AvatarPreset = {
  id: 'suami-aini', skin: '#C08A62', skinShade: '#A46F48', hair: 'short', hairColor: '#1E1A24', top: 'tee', topColor: '#6157C5', topShade: '#4B3C9B',
  accessory: null, stubble: true,
};

const BG = (a: string, b: string) => `linear-gradient(180deg, ${a} 0%, ${b} 100%)`;

const NoIcon: React.FC<{name: React.ComponentProps<typeof KIcon>['name']; f: number; a: number; size?: number}> = ({name, f, a, size = 76}) => (
  <div style={{position: 'relative', width: size, height: size}}>
    <KIcon name={name} size={size} f={f} />
    <div style={{position: 'absolute', left: 0, top: 0}}><Cross f={f - a - 6} size={size} /></div>
  </div>
);

/* ================= 0 — Hook: belanja bertambah, fikiran berat ================= */
export const Intro: React.FC<SceneProps> = (p) => {
  const f = useCurrentFrame();
  const aSempit = at(p, 'sempit', 3.2);
  const aBerat = at(p, 'berat', 4.8);
  return (
    <Camera dur={p.dur} to={1.08} panY={-20}>
      <NightSky seed={481} glow={RED} />
      <Glow x={540} y={1050} r={460} color={RED} opacity={0.2} />
      <Pop at={0.1} style={{left: 0, width: 1080, top: 560, display: 'flex', justifyContent: 'center'}}>
        <IconPill icon={<KIcon name="calendar" size={56} f={f} />} text="Hujung tahun, belanja bertambah" size={40} />
      </Pop>
      <div style={{position: 'absolute', left: 200, top: 820}}><KIcon name="wallet" size={320} f={f} text={f >= aSempit ? 'empty' : undefined} /></div>
      <div style={{position: 'absolute', left: 600, top: 860}}><KIcon name="coins" size={260} f={f} /></div>
      <Pop at={aSempit} style={{left: 60, top: 1240}}><Pill text="Duit makin sempit" bg={RED} size={44} /></Pop>
      <Pop at={aBerat} style={{left: 560, top: 1240}}><IconPill icon={<KIcon name="storm" size={52} f={f} />} text="Fikiran berat" size={40} /></Pop>
    </Camera>
  );
};

/* ================= 1 — Aini, 38, kerani, 3 anak: belanja serentak ================= */
export const Aini: React.FC<SceneProps> = (p) => {
  const f = useCurrentFrame();
  const aYuran = at(p, 'yuran', 4.5);
  const aHutang = at(p, 'hutang', 6.8);
  return (
    <Camera dur={p.dur} to={1.08} panX={-20}>
      <AbsoluteFill style={{background: BG(C.violet[0], C.pink[0])}} />
      <div style={{position: 'absolute', left: 0, top: 1420, width: 1080, height: 500, background: '#DDE3F0'}} />
      <Pop at={0} style={{left: 60, top: 560}}><Pill text="Puan Aini, 38 tahun" bg={C.navy} color={C.yellow} size={48} /></Pop>
      <Pop at={1.9} style={{left: 60, top: 680}}><IconPill icon={<KIcon name="laptop" size={56} />} text="Kerani, ibu kepada 3 anak" size={38} /></Pop>
      <Pop at={aYuran} style={{left: 60, top: 800}}><IconPill icon={<KIcon name="school" size={56} />} text="Yuran & kelengkapan sekolah" size={36} bg={RED} color="#fff" /></Pop>
      <Pop at={aHutang} style={{left: 60, top: 910}}><IconPill icon={<KIcon name="card" size={56} />} text="Hutang kad kredit" size={38} bg={RED} color="#fff" /></Pop>
      <Who preset={AINI} x={540} y={1000} w={440} mood={f >= aHutang ? 'shock' : 'neutral'} pose="clasp" seed={81} />
      <div style={{position: 'absolute', left: 300, top: 1180}}><KIcon name="checklist" size={200} /></div>
    </Camera>
  );
};

/* ================= 2 — Sukar tidur, marah, sakit kepala ================= */
export const Gejala: React.FC<SceneProps> = (p) => {
  const f = useCurrentFrame();
  const aMarah = at(p, 'marah', 1.6);
  const aKepala = at(p, 'kepala', 3.1);
  return (
    <Camera dur={p.dur} to={1.07} panY={-15}>
      <AbsoluteFill style={{background: BG(C.night[1], C.violet[1])}} />
      <NightSky seed={98} top="transparent" bottom="transparent" stars={40} glow={C.violet[3]} />
      <Pop at={0.1} style={{left: 60, top: 560}}><IconPill icon={<KIcon name="zzz" size={56} f={f} />} text="Sukar tidur" size={42} bg={RED} color="#fff" /></Pop>
      <Pop at={aMarah} style={{left: 60, top: 680}}><IconPill icon={<KIcon name="bolt" size={56} />} text="Mudah marah dengan anak-anak" size={36} /></Pop>
      <Pop at={aKepala} style={{left: 60, top: 800}}><IconPill icon={<KIcon name="headache" size={56} f={f} />} text="Sakit kepala hampir setiap hari" size={34} bg={RED} color="#fff" /></Pop>
      <Who preset={AINI} x={300} y={1020} w={460} mood={f >= aMarah ? 'angry' : 'tired'} pose="clasp" seed={81} />
    </Camera>
  );
};

/* ================= 3 — Stres berpanjangan akibat tekanan kewangan ================= */
export const Diagnosis: React.FC<SceneProps> = (p) => {
  const f = useCurrentFrame();
  const aStamp = at(p, 'stres', 2.9);
  return (
    <Camera dur={p.dur} to={1.1} panY={-10}>
      <AbsoluteFill style={{background: BG(C.night[3], C.violet[2])}} />
      <div style={{position: 'absolute', left: 0, top: 1400, width: 1080, height: 520, background: C.night[1]}} />
      <Glow x={540} y={900} r={480} color={C.labelPink} opacity={0.3} />
      {f < aStamp - 6 ? <Pop at={0.1} style={{left: 0, width: 1080, top: 720, display: 'flex', justifyContent: 'center'}}><IconPill icon={<KIcon name="checklist" size={56} />} text="Doktor menilai" size={46} /></Pop> : null}
      <Who preset={p.preset} x={20} y={1040} w={460} mood="neutral" pose={f < aStamp ? 'chin' : 'point'} />
      <Who preset={AINI} x={600} y={1060} w={420} mood={f >= aStamp ? 'curious' : 'sad'} pose="clasp" seed={81} />
      <Stamp f={f} a={aStamp} top="DOKTOR MENERANGKAN" big="STRES BERPANJANGAN" sub="Akibat tekanan kewangan" bigSize={72} y={560} />
    </Camera>
  );
};

/* ================= 4 — Masalah duit menjejaskan minda + 5 perkara ================= */
export const Lima: React.FC<SceneProps> = (p) => (
  <FiveIntro
    p={p}
    aFive={at(p, 'lima perkara', 2.9)}
    sub="perkara perlu anda tahu"
    glow={C.pink[0]}
    head={
      <Pop at={at(p, 'masalah', 0.1)} style={{left: 0, width: 1080, top: 580, display: 'flex', justifyContent: 'center'}}>
        <IconPill icon={<KIcon name="wallet" size={56} />} text="Masalah duit boleh menjejaskan minda" size={34} />
      </Pop>
    }
  />
);

/* ================= 5–9 — #1–#5 ================= */
export const Kajian: React.FC<SceneProps> = (p) => {
  const f = useCurrentFrame();
  return (
    <PointScene
      p={p}
      title="HUTANG & MINDA"
      titleSize={86}
      bg={BG(C.night[0], '#5A1F3A')}
      glow={RED}
      hero={<KIcon name="card" size={250} />}
      items={[
        {a: at(p, 'kajian', 0.8), icon: <KIcon name="book" size={76} />, text: 'Kajian menunjukkan…', size: 38},
        {a: at(p, 'kemurungan', 3.4), icon: <KIcon name="raincloud" size={76} f={f} />, text: 'Hutang berkait kemurungan', bg: RED, size: 32},
        {a: at(p, 'kebimbangan', 4.1), icon: <KIcon name="storm" size={76} f={f} />, text: '…dan kebimbangan', bg: RED, size: 36},
        {a: at(p, 'lemah', 5.5), icon: <Check size={70} />, text: 'Bukan tanda anda lemah', bg: C.green, size: 34},
      ]}
    />
  );
};

export const Senarai: React.FC<SceneProps> = (p) => {
  const f = useCurrentFrame();
  return (
    <PointScene
      p={p}
      title="SENARAIKAN SEMUANYA"
      titleSize={74}
      bg={BG(C.night[1], C.violet[0])}
      hero={<KIcon name="checklist" size={250} />}
      items={[
        {a: at(p, 'pendapatan', 1.6), icon: <KIcon name="coins" size={76} f={f} />, text: 'Pendapatan', bg: C.green},
        {a: at(p, 'perbelanjaan', 2.5), icon: <KIcon name="cart" size={76} />, text: 'Perbelanjaan'},
        {a: at(p, 'hutang', 3.3), icon: <KIcon name="card" size={76} />, text: 'Hutang', bg: RED},
        {a: at(p, 'jelas', 4.6), icon: <Check size={70} />, text: 'Jelas = mudah dirancang', size: 34, bg: C.green},
      ]}
      mood="happy"
    />
  );
};

export const Bincang: React.FC<SceneProps> = (p) => {
  const f = useCurrentFrame();
  return (
    <PointScene
      p={p}
      title="BINCANG BERSAMA"
      titleSize={84}
      bg={BG(C.night[1], '#1F4A4A')}
      glow={C.green}
      hero={<KIcon name="hug" size={240} f={f} />}
      items={[
        {a: at(p, 'pasangan', 1.3), icon: <KIcon name="talk" size={76} f={f} />, text: 'Dengan pasangan / keluarga', bg: C.green, size: 32},
        {a: at(p, 'tanggung', 3.1), icon: <KIcon name="hug" size={76} f={f} />, text: 'Jangan tanggung seorang diri', size: 32},
      ]}
      mood="happy"
    />
  );
};

export const Kaunseling: React.FC<SceneProps> = (p) => {
  const f = useCurrentFrame();
  return (
    <PointScene
      p={p}
      title="KAUNSELING KEWANGAN"
      titleSize={72}
      bg={BG(C.night[1], '#1F4A4A')}
      glow={C.green}
      hero={<KIcon name="talk" size={240} f={f} />}
      items={[
        {a: at(p, 'kaunseling', 1.0), icon: <KIcon name="talk" size={76} f={f} />, text: 'Kaunseling kewangan percuma', bg: C.green, size: 32},
        {a: at(p, 'agensi', 2.7), icon: <KIcon name="hospital" size={76} />, text: 'Contoh: AKPK (agensi kerajaan)', size: 30},
        {a: at(p, 'sebelum', 3.7), icon: <KIcon name="clock" size={76} f={f} />, text: 'Sebelum hutang bertambah', bg: C.labelPink, size: 32},
      ]}
      mood="happy"
    />
  );
};

export const Elak: React.FC<SceneProps> = (p) => {
  const f = useCurrentFrame();
  const aPinjam = at(p, 'pinjaman', 0.9);
  const aJudi = at(p, 'perjudian', 2.6);
  const aAlk = at(p, 'alkohol', 3.7);
  return (
    <PointScene
      p={p}
      title="ELAK JALAN PINTAS"
      titleSize={80}
      bg={BG(C.night[0], '#5A1F3A')}
      glow={RED}
      grid
      items={[
        {a: aPinjam, icon: <NoIcon name="coins" f={f} a={aPinjam} size={90} />, text: 'Pinjaman tidak berlesen', bg: RED, size: 24},
        {a: aJudi, icon: <NoIcon name="dice" f={f} a={aJudi} size={90} />, text: 'Perjudian', size: 30},
        {a: aAlk, icon: <NoIcon name="bottle" f={f} a={aAlk} size={90} />, text: 'Alkohol', bg: RED, size: 30},
      ]}
    />
  );
};

/* ================= 10 — Bila perlu jumpa doktor ================= */
export const Doktor: React.FC<SceneProps> = (p) => {
  const f = useCurrentFrame();
  return (
    <PointScene
      p={p}
      title="BILA PERLU JUMPA DOKTOR"
      titleSize={68}
      bg={BG(C.night[1], C.violet[0])}
      hero={<KIcon name="hospital" size={240} />}
      items={[
        {a: at(p, 'sukar', 0.3), icon: <KIcon name="zzz" size={76} f={f} />, text: 'Sukar tidur', size: 40},
        {a: at(p, 'murung', 1.3), icon: <KIcon name="raincloud" size={76} f={f} />, text: 'Murung / putus asa', bg: RED, size: 36},
        {a: at(p, 'minggu', 3.9), icon: <KIcon name="calendar" size={76} f={f} />, text: 'Lebih 2 minggu', size: 40},
        {a: at(p, 'jumpa', 4.7), icon: <KIcon name="hospital" size={76} />, text: 'Jumpa doktor', bg: C.labelPink},
      ]}
    />
  );
};

/* ================= 11 — Aini lebih tenang ================= */
export const Pulih: React.FC<SceneProps> = (p) => {
  const f = useCurrentFrame();
  const aKaun = at(p, 'kaunseling', 1.6);
  const aTenang = at(p, 'tenang', 4.4);
  return (
    <Camera dur={p.dur} to={1.08} panY={-15}>
      <AbsoluteFill style={{background: BG('#7FC4F2', '#F6D6A8')}} />
      <div style={{position: 'absolute', left: 0, top: 1380, width: 1080, height: 540, background: LEAF}} />
      <Pop at={0.2} style={{left: 60, top: 560}}><IconPill icon={<KIcon name="talk" size={56} f={f} />} text="Berbincang dengan suami" size={40} /></Pop>
      <Pop at={aKaun} style={{left: 60, top: 680}}><IconPill icon={<KIcon name="checklist" size={56} />} text="Kaunseling kewangan" size={40} /></Pop>
      <Pop at={aTenang} style={{left: 60, top: 800}}><Pill text="Lebih tenang & tidur lena!" bg={C.green} size={44} /></Pop>
      <Who preset={AINI} x={80} y={960} w={460} mood="happy" pose="wave" seed={81} />
      <Who preset={SUAMI} x={580} y={980} w={440} mood="happy" pose="clasp" seed={82} />
      <Burst f={f} a={aTenang} x={540} y={1300} />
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
        {a: at(p, 'duit', 0.1), node: <IconPill icon={<KIcon name="checklist" size={60} />} text="Duit boleh dirancang semula" size={40} />},
        {a: at(p, 'kesihatan', 1.9), node: <IconPill icon={<MIcon name="brain" size={60} f={f} />} text="Kesihatan minda juga penting" size={40} bg={C.green} color="#fff" />},
      ]}
    />
  );
};

export const SCENES: Record<string, React.FC<SceneProps>> = {
  intro: Intro, aini: Aini, gejala: Gejala, diagnosis: Diagnosis, lima: Lima,
  kajian: Kajian, senarai: Senarai, bincang: Bincang, kaunseling: Kaunseling, elak: Elak,
  doktor: Doktor, pulih: Pulih, penutup: Penutup,
};
