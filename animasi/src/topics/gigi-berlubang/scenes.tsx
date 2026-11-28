import React from 'react';
import {
  AbsoluteFill, at, AvatarPreset, Burst, C, Camera, Check, Closing, Cross, FiveIntro, Glow, IconPill, KIcon, LEAF,
  NightSky, Pill, Pop, PointScene, RED, SceneProps, Stamp, Txt, useCurrentFrame, Who,
} from '../_kit/kit';

/* ---------- watak cerita (rekaan) ---------- */
export const SOFEA: AvatarPreset = {
  id: 'sofea', skin: '#E6B892', skinShade: '#CC9C76', hair: 'short', hairColor: '#3A2418', top: 'tee', topColor: '#8E5BC6', topShade: '#6E44A0',
  accessory: null,
};
export const IBU: AvatarPreset = {
  id: 'ibu-sofea', skin: '#D49C74', skinShade: '#B9805A', hair: 'hijab', hairColor: '#2A1C24', top: 'kurung', topColor: '#F6C945', topShade: '#D9AA2A',
  hijabColor: '#2BB3A3', hijabShade: '#1F8A7E', accessory: null,
};

const BG = (a: string, b: string) => `linear-gradient(180deg, ${a} 0%, ${b} 100%)`;

const Kid: React.FC<{x: number; y: number; w: number; mood?: 'sad' | 'happy' | 'neutral' | 'shock' | 'tired'; pose?: 'down' | 'wave' | 'clasp'}> = ({x, y, w, mood = 'neutral', pose = 'clasp'}) => (
  <Who preset={SOFEA} x={x} y={y} w={w} mood={mood} pose={pose} seed={17} bow={C.labelPink} />
);

/** Lelehan ubat gigi: "beras" atau "kacang". */
const Paste: React.FC<{big?: boolean}> = ({big}) => (
  <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8}}>
    <svg width={96} height={48} viewBox="0 0 160 80">
      <rect x={10} y={46} width={140} height={16} rx={8} fill="#4FA3FF" />
      {[0, 1, 2, 3, 4, 5, 6].map((i) => <rect key={i} x={70 + i * 10} y={30} width={6} height={16} fill="#fff" />)}
      {big ? <ellipse cx={100} cy={22} rx={16} ry={12} fill="#BFE3F7" stroke="#fff" strokeWidth={3} /> : <ellipse cx={100} cy={26} rx={7} ry={4} fill="#BFE3F7" stroke="#fff" strokeWidth={2} />}
    </svg>
  </div>
);

/* ================= 0 — Hook ================= */
export const Intro: React.FC<SceneProps> = (p) => {
  const f = useCurrentFrame();
  const aCegah = at(p, 'dicegah', 2.7);
  return (
    <Camera dur={p.dur} to={1.08} panY={-20}>
      <NightSky seed={331} glow={C.labelPink} />
      <Glow x={540} y={1000} r={460} color={C.labelPink} opacity={0.2} />
      <Pop at={0.1} style={{left: 60, top: 560}}><IconPill icon={<KIcon name="tooth" size={60} text="bad" />} text="Gigi anak hitam & berlubang?" size={40} /></Pop>
      <div style={{position: 'absolute', left: 620, top: 820}}><KIcon name="tooth" size={300} f={f} text={f >= aCegah ? undefined : 'bad'} /></div>
      <Kid x={180} y={1060} w={360} mood={f >= aCegah ? 'happy' : 'sad'} />
      <Pop at={aCegah} style={{left: 60, top: 680}}><IconPill icon={<Check size={52} />} text="Boleh dicegah!" size={44} bg={C.green} color="#fff" /></Pop>
    </Camera>
  );
};

/* ================= 1 — Sofea, 4 tahun: susu botol waktu tidur, gula-gula ================= */
export const Sofea: React.FC<SceneProps> = (p) => {
  const f = useCurrentFrame();
  const aBotol = at(p, 'botol', 4.3);
  const aGula = at(p, 'gulagula', 6.1);
  return (
    <Camera dur={p.dur} to={1.08} panX={-20}>
      <AbsoluteFill style={{background: BG(C.night[1], C.violet[1])}} />
      <NightSky seed={77} top="transparent" bottom="transparent" stars={40} glow={C.violet[3]} />
      <Pop at={0} style={{left: 60, top: 560}}><Pill text="Adik Sofea, 4 tahun" bg={C.navy} color={C.yellow} size={50} /></Pop>
      <Pop at={1.9} style={{left: 60, top: 680}}><IconPill icon={<KIcon name="moon" size={52} f={f} />} text="Setiap malam…" size={38} /></Pop>
      <Pop at={aBotol} style={{left: 60, top: 790}}><IconPill icon={<KIcon name="bottle" size={52} />} text="Tidur sambil minum susu botol" size={34} bg={RED} color="#fff" /></Pop>
      <Pop at={aGula} style={{left: 60, top: 900}}><IconPill icon={<KIcon name="candy" size={52} />} text="Suka gula-gula" size={38} bg={RED} color="#fff" /></Pop>
      <div style={{position: 'absolute', left: 520, top: 1140}}><KIcon name="bed" size={460} /></div>
      <Kid x={620} y={1000} w={300} mood="happy" />
      <div style={{position: 'absolute', left: 780, top: 1120}}><KIcon name="bottle" size={120} /></div>
    </Camera>
  );
};

/* ================= 2 — Gigi berubah warna, menangis bila makan ================= */
export const Warna: React.FC<SceneProps> = (p) => {
  const f = useCurrentFrame();
  const aWarna = at(p, 'warna', 1.9);
  const aNangis = at(p, 'menangis', 3.3);
  return (
    <Camera dur={p.dur} to={1.07} panY={-15}>
      <AbsoluteFill style={{background: BG(C.night[1], '#5A1F3A')}} />
      <Pop at={aWarna - 6} style={{left: 60, top: 560}}><IconPill icon={<KIcon name="tooth" size={56} text="bad" />} text="Gigi depan berubah warna" size={38} /></Pop>
      <Pop at={aNangis} style={{left: 60, top: 680}}><IconPill icon={<KIcon name="bowl" size={56} />} text="Menangis setiap kali makan" size={36} bg={RED} color="#fff" /></Pop>
      <Pop at={aWarna} style={{left: 640, top: 820}}><KIcon name="tooth" size={300} f={f} text="bad" /></Pop>
      <Who preset={IBU} x={40} y={960} w={420} mood="shock" pose="point" seed={18} />
      <Kid x={420} y={1140} w={300} mood={f >= aNangis ? 'sad' : 'tired'} />
    </Camera>
  );
};

/* ================= 3 — Klinik pergigian: gigi berlubang ================= */
export const Diagnosis: React.FC<SceneProps> = (p) => {
  const f = useCurrentFrame();
  const aStamp = at(p, 'berlubang', 3.7);
  return (
    <Camera dur={p.dur} to={1.1} panY={-10}>
      <AbsoluteFill style={{background: BG(C.night[3], C.violet[2])}} />
      <div style={{position: 'absolute', left: 0, top: 1400, width: 1080, height: 520, background: C.night[1]}} />
      <Glow x={540} y={900} r={480} color={C.labelPink} opacity={0.3} />
      {f < aStamp - 6 ? <Pop at={0.2} style={{left: 0, width: 1080, top: 720, display: 'flex', justifyContent: 'center'}}><IconPill icon={<KIcon name="tooth" size={56} />} text="Klinik pergigian" size={46} /></Pop> : null}
      <Who preset={p.preset} x={20} y={1040} w={460} mood="neutral" pose={f < aStamp ? 'chin' : 'point'} />
      <Who preset={IBU} x={560} y={1020} w={400} mood="curious" pose="clasp" seed={18} />
      <Kid x={780} y={1240} w={230} mood="sad" />
      <Stamp f={f} a={aStamp} top="DIAGNOSIS" big="GIGI BERLUBANG" sub="Beberapa batang gigi" bigSize={96} y={560} />
    </Camera>
  );
};

/* ================= 4 — Gigi susu perlu dijaga + 5 perkara ================= */
export const Lima: React.FC<SceneProps> = (p) => (
  <FiveIntro
    p={p}
    aFive={at(p, 'lima perkara', 2.9)}
    sub="perkara ibu bapa perlu tahu"
    glow={C.pink[0]}
    head={
      <Pop at={at(p, 'gigi susu', 0.1)} style={{left: 0, width: 1080, top: 580, display: 'flex', justifyContent: 'center'}}>
        <IconPill icon={<KIcon name="tooth" size={56} />} text="Gigi susu juga perlu dijaga" size={42} />
      </Pop>
    }
  />
);

/* ================= 5–9 — #1–#5 ================= */
export const Susu: React.FC<SceneProps> = (p) => {
  const f = useCurrentFrame();
  return (
    <PointScene
      p={p}
      title="GIGI SUSU PENTING"
      titleSize={80}
      bg={BG(C.night[1], C.violet[0])}
      hero={<KIcon name="tooth" size={250} f={f} />}
      items={[
        {a: at(p, 'makan', 3.4), icon: <KIcon name="bowl" size={76} />, text: 'Untuk makan'},
        {a: at(p, 'bercakap', 4.2), icon: <KIcon name="talk" size={76} f={f} />, text: 'Untuk bercakap'},
        {a: at(p, 'ruang', 5.4), icon: <KIcon name="tooth" size={76} />, text: 'Ruang untuk gigi kekal', size: 36, bg: C.green},
      ]}
      mood="happy"
    />
  );
};

export const Berus: React.FC<SceneProps> = (p) => {
  const f = useCurrentFrame();
  const aBawah = at(p, 'bawah', 4.3);
  const aAtas = at(p, 'atas', 7.9);
  return (
    <PointScene
      p={p}
      title="BERUS 2 KALI SEHARI"
      titleSize={78}
      bg={BG(C.night[1], '#1F4A4A')}
      glow={C.green}
      hero={<KIcon name="toothbrush" size={250} f={f} />}
      items={[
        {a: at(p, 'berfluorida', 2.4), icon: <KIcon name="toothbrush" size={76} f={f} />, text: 'Ubat gigi berfluorida', bg: C.green},
        {a: aBawah, icon: <KIcon name="baby" size={76} />, text: '< 3 tahun: sebesar beras', size: 34},
        {a: aAtas, icon: <KIcon name="person" size={76} />, text: '3 tahun+: sebesar kacang', size: 34, bg: C.green},
      ]}
      mood="happy"
    />
  );
};

export const Bantu: React.FC<SceneProps> = (p) => {
  const f = useCurrentFrame();
  return (
    <PointScene
      p={p}
      title="BANTU & PANTAU"
      titleSize={88}
      bg={BG(C.night[1], C.violet[1])}
      hero={
        <div style={{position: 'relative', width: 260, height: 260}}>
          <Who preset={IBU} x={0} y={0} w={170} mood="happy" pose="clasp" seed={18} />
          <div style={{position: 'absolute', left: 130, top: 80}}><Kid x={0} y={0} w={120} mood="happy" /></div>
        </div>
      }
      items={[
        {a: at(p, 'membantu', 1.6), icon: <KIcon name="toothbrush" size={76} f={f} />, text: 'Ibu bapa bantu memberus', size: 36, bg: C.green},
        {a: at(p, 'tujuh', 5.6), icon: <KIcon name="calendar" size={76} f={f} />, text: 'Sekurang-kurangnya hingga 7 tahun', size: 30},
      ]}
      mood="happy"
    />
  );
};

export const Botol: React.FC<SceneProps> = (p) => {
  const f = useCurrentFrame();
  const aBotol = at(p, 'botol', 2.3);
  const aGula = at(p, 'kurangkan', 4.3);
  return (
    <PointScene
      p={p}
      title="ELAK GULA WAKTU TIDUR"
      titleSize={72}
      bg={BG(C.night[0], '#5A1F3A')}
      glow={RED}
      grid
      items={[
        {
          a: aBotol,
          icon: (
            <div style={{position: 'relative', width: 90, height: 90}}>
              <KIcon name="bottle" size={90} />
              <div style={{position: 'absolute', left: 0, top: 0}}><Cross f={f - aBotol - 6} size={90} /></div>
            </div>
          ),
          text: 'Tiada botol susu waktu tidur',
          bg: RED,
          size: 24,
        },
        {
          a: aGula,
          icon: (
            <div style={{position: 'relative', width: 90, height: 90}}>
              <KIcon name="candy" size={90} />
              <div style={{position: 'absolute', left: 0, top: 0}}><Cross f={f - aGula - 6} size={90} /></div>
            </div>
          ),
          text: 'Kurangkan gula-gula',
          size: 26,
        },
        {
          a: aGula + 20,
          icon: (
            <div style={{position: 'relative', width: 90, height: 90}}>
              <KIcon name="soda" size={90} />
              <div style={{position: 'absolute', left: 0, top: 0}}><Cross f={f - aGula - 26} size={90} /></div>
            </div>
          ),
          text: 'Kurangkan minuman manis',
          bg: RED,
          size: 24,
        },
      ]}
    />
  );
};

export const Klinik: React.FC<SceneProps> = (p) => {
  const f = useCurrentFrame();
  return (
    <PointScene
      p={p}
      title="KLINIK PERGIGIAN AWAL"
      titleSize={72}
      bg={BG(C.night[1], '#1F4A4A')}
      glow={C.green}
      hero={<KIcon name="hospital" size={240} />}
      items={[
        {a: at(p, 'seawal', 2.2), icon: <KIcon name="tooth" size={76} />, text: 'Seawal gigi pertama tumbuh', size: 34, bg: C.green},
        {a: at(p, 'sebelum', 4.3), icon: <KIcon name="baby" size={76} />, text: 'Atau sebelum umur 1 tahun', size: 34},
        {a: at(p, 'berkala', 6.4), icon: <KIcon name="calendar" size={76} f={f} />, text: 'Periksa berkala', bg: C.green},
      ]}
      mood="happy"
    />
  );
};

/* ================= 10 — Sakit / berubah warna → doktor gigi ================= */
export const Sakit: React.FC<SceneProps> = (p) => (
  <PointScene
    p={p}
    title="JUMPA DOKTOR GIGI JIKA"
    titleSize={74}
    bg={BG(C.night[1], C.violet[0])}
    hero={<KIcon name="tooth" size={240} text="bad" />}
    items={[
      {a: at(p, 'sakit', 0.6), icon: <KIcon name="tooth" size={76} text="bad" />, text: 'Sakit gigi', bg: RED},
      {a: at(p, 'warna', 2.2), icon: <KIcon name="tooth" size={76} text="bad" />, text: 'Gigi berubah warna'},
      {a: at(p, 'segera', 3.9), icon: <KIcon name="hospital" size={76} />, text: 'Segera', bg: C.labelPink},
    ]}
  />
);

/* ================= 11 — Sofea berus gigi pagi & malam, senyum ================= */
export const Pulih: React.FC<SceneProps> = (p) => {
  const f = useCurrentFrame();
  const aBerus = at(p, 'memberus', 1.3);
  const aSenyum = at(p, 'tersenyum', 4.2);
  return (
    <Camera dur={p.dur} to={1.08} panY={-15}>
      <AbsoluteFill style={{background: BG('#7FC4F2', '#F6D6A8')}} />
      <div style={{position: 'absolute', left: 0, top: 1380, width: 1080, height: 540, background: LEAF}} />
      <Pop at={0} style={{left: 60, top: 560}}><IconPill icon={<Check size={52} />} text="Selepas dirawat" size={42} /></Pop>
      <Pop at={aBerus} style={{left: 60, top: 680}}><IconPill icon={<KIcon name="toothbrush" size={56} f={f} />} text="Berus gigi pagi & malam" size={38} bg={C.green} color="#fff" /></Pop>
      <Pop at={aSenyum} style={{left: 60, top: 800}}><Pill text="Tersenyum yakin!" bg={C.yellow} color={C.navy} size={50} /></Pop>
      <Who preset={IBU} x={60} y={980} w={420} mood="happy" pose="clasp" seed={18} />
      <Kid x={520} y={1100} w={320} mood="happy" pose="wave" />
      <div style={{position: 'absolute', left: 820, top: 940}}><KIcon name="tooth" size={200} f={f} /></div>
      <Burst f={f} a={aSenyum} x={680} y={1120} />
    </Camera>
  );
};

/* ================= 12 — Penutup ================= */
export const Penutup: React.FC<SceneProps> = (p) => {
  const f = useCurrentFrame();
  return (
    <Closing
      p={p}
      aSaya={at(p, 'saya doktor', 3.6)}
      lines={[
        {a: at(p, 'senyuman', 0.1), node: <IconPill icon={<KIcon name="tooth" size={60} f={f} />} text="Senyuman anak bermula…" size={42} />},
        {a: at(p, 'berus', 1.5), node: <IconPill icon={<KIcon name="toothbrush" size={60} f={f} />} text="…dengan berus gigi" size={44} bg={C.green} color="#fff" />},
        {a: at(p, 'jangan tunggu', 2.5), node: <Pill text="Jangan tunggu" bg={C.labelPink} size={58} />},
      ]}
    />
  );
};

export const SCENES: Record<string, React.FC<SceneProps>> = {
  intro: Intro, sofea: Sofea, warna: Warna, diagnosis: Diagnosis, lima: Lima,
  susu: Susu, berus: Berus, bantu: Bantu, botol: Botol, klinik: Klinik,
  sakit: Sakit, pulih: Pulih, penutup: Penutup,
};

void Txt; void Paste;
