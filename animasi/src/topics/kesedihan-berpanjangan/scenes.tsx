import React from 'react';
import {
  AbsoluteFill, at, AvatarPreset, Burst, C, Camera, Check, Closing, Cross, FiveIntro, Glow, IconPill, KIcon, LEAF,
  NightSky, Pill, Pop, PointScene, RED, SceneProps, Stamp, useCurrentFrame, Who,
} from '../_kit/kit';

/* ---------- watak cerita (rekaan) ---------- */
export const ROHANI: AvatarPreset = {
  id: 'rohani', skin: '#D8A57E', skinShade: '#BC8962', hair: 'hijab', hairColor: '#2A1C24', top: 'kurung', topColor: '#7A6BB0', topShade: '#5E5092',
  hijabColor: '#8A96B8', hijabShade: '#6E7A9C', accessory: null,
};
export const ANAK: AvatarPreset = {
  id: 'anak-rohani', skin: '#D49C74', skinShade: '#B9805A', hair: 'short', hairColor: '#2A1C18', top: 'tee', topColor: '#4F79C7', topShade: '#3A5E9E',
  accessory: null,
};

const BG = (a: string, b: string) => `linear-gradient(180deg, ${a} 0%, ${b} 100%)`;

const Rohani: React.FC<{x: number; y: number; w: number; mood?: 'sad' | 'happy' | 'neutral' | 'shock' | 'tired' | 'curious'; pose?: 'down' | 'wave' | 'clasp' | 'point' | 'chin'}> = ({x, y, w, mood = 'sad', pose = 'clasp'}) => (
  <Who preset={ROHANI} x={x} y={y} w={w} mood={mood} pose={pose} seed={451} />
);

const NoIcon: React.FC<{name: React.ComponentProps<typeof KIcon>['name']; f: number; a: number; size?: number}> = ({name, f, a, size = 76}) => (
  <div style={{position: 'relative', width: size, height: size}}>
    <KIcon name={name} size={size} f={f} />
    <div style={{position: 'absolute', left: 0, top: 0}}><Cross f={f - a - 6} size={size} /></div>
  </div>
);

/* ================= 0 — Hook: berbulan-bulan, sedih tak reda ================= */
export const Intro: React.FC<SceneProps> = (p) => {
  const f = useCurrentFrame();
  const aReda = at(p, 'reda', 5.0);
  return (
    <Camera dur={p.dur} to={1.08} panY={-20}>
      <NightSky seed={451} glow={C.violet[2]} />
      <Glow x={540} y={1050} r={460} color={C.violet[2]} opacity={0.25} />
      <Pop at={0.1} style={{left: 0, width: 1080, top: 560, display: 'flex', justifyContent: 'center'}}>
        <IconPill icon={<KIcon name="calendar" size={56} f={f} />} text="Sudah berbulan-bulan…" size={44} />
      </Pop>
      <Pop at={at(p, 'kehilangan', 3.1)} style={{left: 0, width: 1080, top: 680, display: 'flex', justifyContent: 'center'}}>
        <IconPill icon={<KIcon name="heartbreak" size={56} />} text="Kehilangan orang tersayang" size={40} />
      </Pop>
      <Rohani x={140} y={1000} w={400} />
      <div style={{position: 'absolute', left: 620, top: 900}}><KIcon name="raincloud" size={300} f={f} /></div>
      <Pop at={aReda} style={{left: 0, width: 1080, top: 1400, display: 'flex', justifyContent: 'center'}}><Pill text="Sedih tak juga reda?" bg={C.yellow} color={C.navy} size={54} /></Pop>
    </Camera>
  );
};

/* ================= 1 — Puan Rohani, 58: suami meninggal 8 bulan lalu ================= */
export const RohaniScene: React.FC<SceneProps> = (p) => {
  const f = useCurrentFrame();
  return (
    <Camera dur={p.dur} to={1.08} panX={-20}>
      <AbsoluteFill style={{background: BG(C.violet[0], C.pink[0])}} />
      <div style={{position: 'absolute', left: 0, top: 1420, width: 1080, height: 500, background: '#DDE3F0'}} />
      <Pop at={0} style={{left: 60, top: 560}}><Pill text="Puan Rohani, 58 tahun" bg={C.navy} color={C.yellow} size={50} /></Pop>
      <Pop at={at(p, 'suaminya', 2.6)} style={{left: 60, top: 680}}><IconPill icon={<KIcon name="flower" size={56} f={f} />} text="Suami meninggal 8 bulan lalu" size={36} /></Pop>
      <Pop at={at(p, 'menangis', 5.7)} style={{left: 60, top: 790}}><IconPill icon={<KIcon name="drop" size={56} f={f} />} text="Masih menangis setiap hari" size={36} bg={RED} color="#fff" /></Pop>
      <Pop at={at(p, 'memikirkan', 7.9)} style={{left: 60, top: 900}}><IconPill icon={<KIcon name="heart" size={56} />} text="Sentiasa memikirkan arwah" size={36} /></Pop>
      <Rohani x={560} y={1060} w={380} />
      <div style={{position: 'absolute', left: 250, top: 1220}}><KIcon name="flower" size={190} f={f} /></div>
    </Camera>
  );
};

/* ================= 2 — Menyendiri, sukar tidur, "Mak bukan macam dulu" ================= */
export const Menyendiri: React.FC<SceneProps> = (p) => {
  const f = useCurrentFrame();
  const aKeluar = at(p, 'jarang', 0.2);
  const aMak = at(p, 'mak', 5.8);
  return (
    <Camera dur={p.dur} to={1.07} panY={-15}>
      <AbsoluteFill style={{background: BG(C.night[1], C.violet[1])}} />
      <Pop at={aKeluar} style={{left: 60, top: 560}}><IconPill icon={<NoIcon name="door" f={f} a={aKeluar} size={56} />} text="Jarang keluar rumah" size={40} /></Pop>
      <Pop at={at(p, 'mengelak', 1.4)} style={{left: 60, top: 670}}><IconPill icon={<KIcon name="handshake" size={56} />} text="Mengelak saudara-mara" size={38} /></Pop>
      <Pop at={at(p, 'sukar', 3.3)} style={{left: 60, top: 780}}><IconPill icon={<KIcon name="moon" size={56} f={f} />} text="Sukar tidur" size={40} bg={RED} color="#fff" /></Pop>
      {f >= aMak ? (
        <Pop at={aMak} style={{left: 0, width: 1080, top: 900, display: 'flex', justifyContent: 'center'}}>
          <IconPill icon={<KIcon name="talk" size={56} />} text="“Mak bukan macam dulu.”" size={42} bg={C.yellow} />
        </Pop>
      ) : null}
      <Rohani x={60} y={1080} w={380} mood="tired" />
      <Who preset={ANAK} x={560} y={1040} w={400} mood={f < aMak ? 'curious' : 'sad'} pose={f < aMak ? 'clasp' : 'chin'} seed={452} />
    </Camera>
  );
};

/* ================= 3 — Doktor: kesedihan berpanjangan ================= */
export const Diagnosis: React.FC<SceneProps> = (p) => {
  const f = useCurrentFrame();
  const aStamp = at(p, 'kesedihan', 3.7);
  return (
    <Camera dur={p.dur} to={1.1} panY={-10}>
      <AbsoluteFill style={{background: BG(C.night[3], C.violet[2])}} />
      <div style={{position: 'absolute', left: 0, top: 1400, width: 1080, height: 520, background: C.night[1]}} />
      <Glow x={540} y={900} r={480} color={C.labelPink} opacity={0.3} />
      {f < aStamp - 6 ? <Pop at={0.1} style={{left: 0, width: 1080, top: 720, display: 'flex', justifyContent: 'center'}}><IconPill icon={<KIcon name="talk" size={56} />} text="Doktor menilai" size={46} /></Pop> : null}
      <Who preset={p.preset} x={20} y={1040} w={460} mood="neutral" pose={f < aStamp ? 'chin' : 'point'} />
      <Rohani x={560} y={1020} w={420} />
      <Stamp f={f} a={aStamp} top="DIAGNOSIS" big="KESEDIHAN BERPANJANGAN" sub="Duka berterusan lebih 6 bulan" bigSize={48} y={560} />
    </Camera>
  );
};

/* ================= 4 — Boleh dibantu + 5 perkara ================= */
export const Lima: React.FC<SceneProps> = (p) => (
  <FiveIntro
    p={p}
    aFive={at(p, 'lima perkara', 2.6)}
    sub="perkara anda perlu tahu"
    glow={C.violet[2]}
    head={
      <Pop at={0.1} style={{left: 0, width: 1080, top: 580, display: 'flex', justifyContent: 'center'}}>
        <IconPill icon={<Check size={52} />} text="Kesedihan berpanjangan boleh dibantu" size={36} />
      </Pop>
    }
  />
);

/* ================= 5–9 — #1–#5 ================= */
export const Normal: React.FC<SceneProps> = (p) => {
  const f = useCurrentFrame();
  return (
    <PointScene
      p={p}
      title="SEDIH ITU NORMAL"
      titleSize={84}
      bg={BG(C.night[1], C.violet[0])}
      hero={<KIcon name="raincloud" size={240} f={f} />}
      items={[
        {a: at(p, 'sedih', 0.7), icon: <KIcon name="heartbreak" size={76} />, text: 'Sedih selepas kehilangan', size: 34},
        {a: at(p, 'datang', 3.4), icon: <KIcon name="waves" size={76} f={f} />, text: 'Datang dan pergi', bg: C.green, size: 38},
        {a: at(p, 'ringan', 5.8), icon: <KIcon name="sun" size={76} f={f} />, text: 'Semakin ringan dengan masa', size: 32},
      ]}
      mood="neutral"
    />
  );
};

export const Beza: React.FC<SceneProps> = (p) => {
  const f = useCurrentFrame();
  return (
    <PointScene
      p={p}
      title="BILA BERPANJANGAN"
      titleSize={78}
      bg={BG(C.night[0], '#5A1F3A')}
      glow={RED}
      grid
      items={[
        {a: at(p, 'rindu', 2.9), icon: <KIcon name="heart" size={90} />, text: 'Rindu berterusan', size: 28},
        {a: at(p, 'fikiran', 3.5), icon: <KIcon name="spiral" size={90} f={f} />, text: 'Fikiran tentang arwah', bg: RED, size: 26},
        {a: at(p, 'enam', 5.6), icon: <KIcon name="calendar" size={90} f={f} />, text: 'Lebih 6 bulan', bg: RED, size: 30},
        {a: at(p, 'mengganggu', 6.5), icon: <KIcon name="warning" size={90} />, text: 'Ganggu kehidupan harian', size: 24},
      ]}
    />
  );
};

export const Asas: React.FC<SceneProps> = (p) => {
  const f = useCurrentFrame();
  return (
    <PointScene
      p={p}
      title="JAGA ASAS DIRI"
      titleSize={88}
      bg={BG(C.night[1], '#1F4A4A')}
      glow={C.green}
      hero={<KIcon name="bed" size={240} />}
      items={[
        {a: at(p, 'tidur', 2.2), icon: <KIcon name="zzz" size={76} f={f} />, text: 'Tidur yang cukup', bg: C.green, size: 38},
        {a: at(p, 'makan', 3.3), icon: <KIcon name="bowl" size={76} />, text: 'Makan dengan teratur', size: 36},
        {a: at(p, 'bergerak', 4.5), icon: <KIcon name="sun" size={76} f={f} />, text: 'Bergerak setiap hari', bg: C.green, size: 36},
      ]}
      mood="happy"
    />
  );
};

export const Cakap: React.FC<SceneProps> = (p) => {
  const f = useCurrentFrame();
  return (
    <PointScene
      p={p}
      title="JANGAN PENDAM"
      titleSize={88}
      bg={BG(C.night[1], C.violet[0])}
      hero={<KIcon name="hug" size={240} f={f} />}
      items={[
        {a: at(p, 'keluarga', 3.1), icon: <KIcon name="hug" size={76} f={f} />, text: 'Keluarga', bg: C.green, size: 40},
        {a: at(p, 'kawan', 3.9), icon: <KIcon name="talk" size={76} />, text: 'Kawan', size: 40},
        {a: at(p, 'kaunselor', 4.7), icon: <KIcon name="notebook" size={76} />, text: 'Kaunselor', bg: C.labelPink, size: 40},
      ]}
      mood="happy"
    />
  );
};

export const Terapi: React.FC<SceneProps> = (p) => {
  const f = useCurrentFrame();
  return (
    <PointScene
      p={p}
      title="TERAPI MEMBANTU"
      titleSize={84}
      bg={BG(C.night[1], '#1F4A4A')}
      glow={C.green}
      hero={<KIcon name="talk" size={240} />}
      items={[
        {a: at(p, 'terapi', 0.7), icon: <KIcon name="talk" size={76} />, text: 'Terapi bercakap', bg: C.green, size: 38},
        {a: at(p, 'khusus', 1.8), icon: <KIcon name="heart" size={76} />, text: 'Khusus untuk kesedihan', size: 34},
        {a: at(p, 'kemurungan', 6.2), icon: <KIcon name="checklist" size={76} f={f} />, text: 'Doktor nilai kemurungan', bg: C.labelPink, size: 32},
      ]}
      mood="happy"
    />
  );
};

/* ================= 10 — Dapatkan bantuan segera ================= */
export const Bantuan: React.FC<SceneProps> = (p) => {
  const f = useCurrentFrame();
  return (
    <PointScene
      p={p}
      title="DAPATKAN BANTUAN SEGERA"
      titleSize={64}
      bg={BG(C.night[0], '#5A1F3A')}
      glow={RED}
      items={[
        {a: at(p, 'terlalu', 1.0), icon: <KIcon name="raincloud" size={76} f={f} />, text: 'Kesedihan terlalu berat', bg: RED, size: 34},
        {a: at(p, 'mencederakan', 3.1), icon: <KIcon name="warning" size={76} />, text: 'Fikiran mencederakan diri', size: 32},
        {a: at(p, 'dapatkan', 4.3), icon: <KIcon name="hospital" size={76} />, text: 'Dapatkan bantuan segera', bg: C.green, size: 32},
      ]}
    />
  );
};

/* ================= 11 — Kaunseling, kelas mengaji, senyum ================= */
export const Pulih: React.FC<SceneProps> = (p) => {
  const f = useCurrentFrame();
  const aSenyum = at(p, 'tersenyum', 4.2);
  return (
    <Camera dur={p.dur} to={1.08} panY={-15}>
      <AbsoluteFill style={{background: BG('#7FC4F2', '#F6D6A8')}} />
      <div style={{position: 'absolute', left: 0, top: 1380, width: 1080, height: 540, background: LEAF}} />
      <Pop at={0.1} style={{left: 60, top: 560}}><IconPill icon={<KIcon name="talk" size={56} />} text="Sesi kaunseling" size={42} /></Pop>
      <Pop at={at(p, 'kelas', 3.0)} style={{left: 60, top: 680}}><IconPill icon={<KIcon name="quran" size={56} />} text="Kembali ke kelas mengaji" size={40} /></Pop>
      <Pop at={aSenyum} style={{left: 60, top: 800}}><Pill text="Tersenyum mengenang arwah" bg={C.green} size={42} /></Pop>
      <Rohani x={80} y={1000} w={420} mood={f < aSenyum ? 'neutral' : 'happy'} pose="clasp" />
      <div style={{position: 'absolute', left: 600, top: 1080}}><KIcon name="quran" size={260} /></div>
      <Burst f={f} a={aSenyum} x={300} y={1120} />
    </Camera>
  );
};

/* ================= 12 — Penutup ================= */
export const Penutup: React.FC<SceneProps> = (p) => {
  const f = useCurrentFrame();
  return (
    <Closing
      p={p}
      aSaya={at(p, 'saya doktor', 4.6)}
      lines={[
        {a: at(p, 'rindu', 0.1), node: <IconPill icon={<KIcon name="heart" size={60} />} text="Rindu itu tanda kasih" size={44} />},
        {a: at(p, 'tapi', 2.1), node: <IconPill icon={<KIcon name="hug" size={60} f={f} />} text="Anda tidak keseorangan" size={42} bg={C.green} color="#fff" />},
      ]}
    />
  );
};

export const SCENES: Record<string, React.FC<SceneProps>> = {
  intro: Intro, rohani: RohaniScene, menyendiri: Menyendiri, diagnosis: Diagnosis, lima: Lima,
  normal: Normal, beza: Beza, asas: Asas, cakap: Cakap, terapi: Terapi,
  bantuan: Bantuan, pulih: Pulih, penutup: Penutup,
};
