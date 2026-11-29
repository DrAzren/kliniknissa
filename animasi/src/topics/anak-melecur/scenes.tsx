import React from 'react';
import {
  AbsoluteFill, at, AvatarPreset, Burst, C, Camera, Check, Closing, Cross, FiveIntro, Glow, IconPill, KIcon, LEAF,
  NightSky, Pill, Pop, PointScene, RED, SceneProps, Stamp, useCurrentFrame, Who,
} from '../_kit/kit';

/* ---------- watak cerita (rekaan) ---------- */
export const DANISH: AvatarPreset = {
  id: 'danish', skin: '#E6B892', skinShade: '#CC9C76', hair: 'short', hairColor: '#2A1C14', top: 'tee', topColor: '#2BB3A3', topShade: '#1F8A7E',
  accessory: null,
};
export const NENEK: AvatarPreset = {
  id: 'nenek-danish', skin: '#C9926A', skinShade: '#AD774F', hair: 'hijab', hairColor: '#2A1C24', top: 'kurung', topColor: '#8E5BC6', topShade: '#6E44A0',
  hijabColor: '#F2F2F2', hijabShade: '#D6D6DE', accessory: 'glasses-round',
};

const BG = (a: string, b: string) => `linear-gradient(180deg, ${a} 0%, ${b} 100%)`;

const Kid: React.FC<{x: number; y: number; w: number; mood?: 'sad' | 'happy' | 'neutral' | 'shock' | 'tired'; pose?: 'down' | 'wave' | 'clasp'}> = ({x, y, w, mood = 'neutral', pose = 'clasp'}) => (
  <Who preset={DANISH} x={x} y={y} w={w} mood={mood} pose={pose} seed={61} />
);

const NoIcon: React.FC<{name: React.ComponentProps<typeof KIcon>['name']; f: number; a: number; size?: number}> = ({name, f, a, size = 76}) => (
  <div style={{position: 'relative', width: size, height: size}}>
    <KIcon name={name} size={size} f={f} />
    <div style={{position: 'absolute', left: 0, top: 0}}><Cross f={f - a - 6} size={size} /></div>
  </div>
);

/* ================= 0 — Hook: jangan sapu ubat gigi ================= */
export const Intro: React.FC<SceneProps> = (p) => {
  const f = useCurrentFrame();
  const aJangan = at(p, 'jangan', 1.6);
  const aBetul = at(p, 'patut', 3.8);
  return (
    <Camera dur={p.dur} to={1.08} panY={-20}>
      <NightSky seed={441} glow={RED} />
      <Glow x={540} y={1050} r={460} color={RED} opacity={0.2} />
      <Pop at={0.05} style={{left: 0, width: 1080, top: 560, display: 'flex', justifyContent: 'center'}}>
        <IconPill icon={<KIcon name="coffee" size={60} f={f} />} text="Anak terkena air panas?" size={46} />
      </Pop>
      <div style={{position: 'absolute', left: 140, top: 820}}><NoIcon name="toothpaste" f={f} a={aJangan} size={300} /></div>
      <div style={{position: 'absolute', left: 620, top: 820}}><KIcon name="tap" size={320} f={f} text={f >= aBetul ? undefined : 'off'} /></div>
      <Pop at={aJangan} style={{left: 60, top: 1220}}><Pill text="Jangan ubat gigi!" bg={RED} size={46} /></Pop>
      <Pop at={aBetul} style={{left: 560, top: 1220}}><Pill text="Ini yang betul" bg={C.green} size={46} /></Pop>
    </Camera>
  );
};

/* ================= 1 — Danish, 2 tahun: tarik alas meja, kopi tertumpah ================= */
export const Danish: React.FC<SceneProps> = (p) => {
  const f = useCurrentFrame();
  const aTarik = at(p, 'menarik', 2.1);
  const aTumpah = at(p, 'tertumpah', 4.5);
  return (
    <Camera dur={p.dur} to={1.08} panX={-20}>
      <AbsoluteFill style={{background: BG(C.violet[0], C.pink[0])}} />
      <div style={{position: 'absolute', left: 0, top: 1420, width: 1080, height: 500, background: '#DDE3F0'}} />
      <Pop at={0} style={{left: 60, top: 560}}><Pill text="Adik Danish, 2 tahun" bg={C.navy} color={C.yellow} size={50} /></Pop>
      <Pop at={aTarik} style={{left: 60, top: 680}}><IconPill icon={<KIcon name="tablecloth" size={56} />} text="Menarik alas meja" size={40} /></Pop>
      <Pop at={aTumpah} style={{left: 60, top: 800}}><IconPill icon={<KIcon name="coffee" size={56} f={f} />} text="Kopi panas tertumpah ke tangan" size={34} bg={RED} color="#fff" /></Pop>
      <div style={{position: 'absolute', left: 520, top: 1000}}><KIcon name="tablecloth" size={440} /></div>
      <Kid x={180} y={1100} w={340} mood={f >= aTumpah ? 'shock' : 'happy'} pose="clasp" />
      {f >= aTumpah ? <div style={{position: 'absolute', left: 420, top: 1220}}><KIcon name="burnhand" size={160} f={f} /></div> : null}
    </Camera>
  );
};

/* ================= 2 — Nenek sapu ubat gigi: makin merah & melepuh ================= */
export const UbatGigi: React.FC<SceneProps> = (p) => {
  const f = useCurrentFrame();
  const aSapu = at(p, 'menyapu', 1.0);
  const aMerah = at(p, 'merah', 3.2);
  const aNangis = at(p, 'menangis', 5.5);
  return (
    <Camera dur={p.dur} to={1.07} panY={-15}>
      <AbsoluteFill style={{background: BG(C.night[1], '#5A1F3A')}} />
      <Pop at={aSapu} style={{left: 60, top: 560}}><IconPill icon={<KIcon name="toothpaste" size={56} />} text="Nenek sapu ubat gigi" size={40} /></Pop>
      <Pop at={aMerah} style={{left: 60, top: 680}}><IconPill icon={<KIcon name="burnhand" size={56} f={f} />} text="Makin merah & melepuh" size={38} bg={RED} color="#fff" /></Pop>
      <Pop at={aNangis} style={{left: 60, top: 800}}><IconPill icon={<KIcon name="warning" size={56} />} text="Terus menangis kesakitan" size={36} /></Pop>
      <Who preset={NENEK} x={40} y={980} w={420} mood={f >= aMerah ? 'shock' : 'curious'} pose="point" seed={62} />
      <Kid x={480} y={1120} w={300} mood="sad" />
      <div style={{position: 'absolute', left: 780, top: 1000}}><KIcon name="burnhand" size={220} f={f} /></div>
    </Camera>
  );
};

/* ================= 3 — Klinik: melecur tahap 2 ================= */
export const Diagnosis: React.FC<SceneProps> = (p) => {
  const f = useCurrentFrame();
  const aStamp = at(p, 'melecur', 2.1);
  return (
    <Camera dur={p.dur} to={1.1} panY={-10}>
      <AbsoluteFill style={{background: BG(C.night[3], C.violet[2])}} />
      <div style={{position: 'absolute', left: 0, top: 1400, width: 1080, height: 520, background: C.night[1]}} />
      <Glow x={540} y={900} r={480} color={C.labelPink} opacity={0.3} />
      {f < aStamp - 6 ? <Pop at={0.1} style={{left: 0, width: 1080, top: 720, display: 'flex', justifyContent: 'center'}}><IconPill icon={<KIcon name="hospital" size={56} />} text="Di klinik" size={46} /></Pop> : null}
      <Who preset={p.preset} x={20} y={1040} w={460} mood="neutral" pose={f < aStamp ? 'chin' : 'point'} />
      <Who preset={NENEK} x={560} y={1020} w={400} mood="curious" pose="clasp" seed={62} />
      <Kid x={780} y={1240} w={230} mood="sad" />
      <Stamp f={f} a={aStamp} top="DIAGNOSIS" big="MELECUR TAHAP 2" sub="Ubat gigi perlu dicuci dahulu" bigSize={88} y={560} />
    </Camera>
  );
};

/* ================= 4 — Pertolongan cemas penting + 5 perkara ================= */
export const Lima: React.FC<SceneProps> = (p) => (
  <FiveIntro
    p={p}
    aFive={at(p, 'lima perkara', 2.7)}
    sub="perkara ibu bapa perlu tahu"
    glow={C.pink[0]}
    head={
      <Pop at={at(p, 'pertolongan', 0.1)} style={{left: 0, width: 1080, top: 580, display: 'flex', justifyContent: 'center'}}>
        <IconPill icon={<KIcon name="tap" size={56} />} text="Pertolongan cemas yang betul" size={42} />
      </Pop>
    }
  />
);

/* ================= 5–9 — #1–#5 ================= */
export const Air: React.FC<SceneProps> = (p) => {
  const f = useCurrentFrame();
  const aAis = at(p, 'ais', 3.4);
  return (
    <PointScene
      p={p}
      title="AIR PAIP 20 MINIT"
      titleSize={84}
      bg={BG(C.night[1], '#1F4A4A')}
      glow={C.green}
      hero={<KIcon name="burnhand" size={250} f={f} text="cool" />}
      items={[
        {a: at(p, 'alirkan', 1.2), icon: <KIcon name="tap" size={76} f={f} />, text: 'Air paip yang sejuk', bg: C.green},
        {a: aAis, icon: <NoIcon name="ice" f={f} a={aAis} />, text: 'Bukan air ais', bg: RED},
        {a: at(p, 'minit', 5.4), icon: <KIcon name="clock" size={76} f={f} />, text: 'Selama 20 minit', size: 40},
      ]}
      mood="happy"
    />
  );
};

export const Tanggal: React.FC<SceneProps> = (p) => {
  const f = useCurrentFrame();
  return (
    <PointScene
      p={p}
      title="TANGGALKAN PAKAIAN"
      titleSize={80}
      bg={BG(C.night[1], C.violet[0])}
      hero={<KIcon name="shirt" size={240} />}
      items={[
        {a: at(p, 'pakaian', 1.1), icon: <KIcon name="shirt" size={76} />, text: 'Pakaian di sekitarnya', size: 38},
        {a: at(p, 'kemas', 2.0), icon: <KIcon name="ring" size={76} f={f} />, text: 'Barang kemas', bg: C.green},
        {a: at(p, 'kecuali', 3.2), icon: <KIcon name="warning" size={76} />, text: 'Kecuali yang melekat pada kulit', bg: RED, size: 30},
      ]}
    />
  );
};

export const Jangan: React.FC<SceneProps> = (p) => {
  const f = useCurrentFrame();
  const aUbat = at(p, 'ubat', 1.4);
  const aMinyak = at(p, 'minyak', 2.4);
  const aMentega = at(p, 'mentega', 3.0);
  const aAis = at(p, 'ais', 3.8);
  return (
    <PointScene
      p={p}
      title="JANGAN SAPU APA-APA"
      titleSize={78}
      bg={BG(C.night[0], '#5A1F3A')}
      glow={RED}
      grid
      items={[
        {a: aUbat, icon: <NoIcon name="toothpaste" f={f} a={aUbat} size={90} />, text: 'Ubat gigi', bg: RED, size: 32},
        {a: aMinyak, icon: <NoIcon name="bottle" f={f} a={aMinyak} size={90} />, text: 'Minyak', size: 32},
        {a: aMentega, icon: <NoIcon name="butter" f={f} a={aMentega} size={90} />, text: 'Mentega', size: 32},
        {a: aAis, icon: <NoIcon name="ice" f={f} a={aAis} size={90} />, text: 'Ais', bg: RED, size: 32},
        {a: at(p, 'memburukkan', 4.7), icon: <KIcon name="warning" size={80} />, text: 'Memburukkan luka & jangkitan', bg: C.navy, size: 24},
      ]}
    />
  );
};

export const Lepuh: React.FC<SceneProps> = (p) => {
  const f = useCurrentFrame();
  const aPecah = at(p, 'pecahkan', 0.9);
  return (
    <PointScene
      p={p}
      title="JANGAN PECAHKAN LEPUH"
      titleSize={72}
      bg={BG(C.night[1], C.violet[0])}
      hero={<KIcon name="burnhand" size={240} f={f} />}
      items={[
        {a: aPecah, icon: <NoIcon name="burnhand" f={f} a={aPecah} />, text: 'Biarkan lepuh', bg: RED},
        {a: at(p, 'plastik', 2.5), icon: <KIcon name="wrap" size={76} />, text: 'Tutup: plastik pembalut / kain bersih', size: 28, bg: C.green},
        {a: at(p, 'hangat', 6.0), icon: <KIcon name="heart" size={76} f={f} />, text: 'Pastikan anak kekal hangat', size: 34},
      ]}
    />
  );
};

export const Cegah: React.FC<SceneProps> = (p) => {
  const f = useCurrentFrame();
  const aAlas = at(p, 'alas', 6.1);
  return (
    <PointScene
      p={p}
      title="CEGAH DI RUMAH"
      titleSize={86}
      bg={BG(C.night[1], '#1F4A4A')}
      glow={C.green}
      hero={<KIcon name="wok" size={240} f={f} />}
      items={[
        {a: at(p, 'dapur', 2.4), icon: <KIcon name="wok" size={76} f={f} />, text: 'Jauhkan anak dari dapur', size: 36},
        {a: at(p, 'minuman', 3.6), icon: <KIcon name="coffee" size={76} f={f} />, text: 'Minuman panas di luar capaian', size: 30, bg: C.green},
        {a: aAlas, icon: <NoIcon name="tablecloth" f={f} a={aAlas} />, text: 'Elak alas meja mudah ditarik', size: 30},
      ]}
      mood="happy"
    />
  );
};

/* ================= 10 — Bila perlu ke klinik ================= */
export const Klinik: React.FC<SceneProps> = (p) => {
  const f = useCurrentFrame();
  return (
    <PointScene
      p={p}
      title="BAWA KE KLINIK JIKA"
      titleSize={78}
      bg={BG(C.night[1], C.violet[0])}
      hero={<KIcon name="hospital" size={240} />}
      items={[
        {a: at(p, 'melepuh', 1.6), icon: <KIcon name="burnhand" size={76} f={f} />, text: 'Melepuh', bg: RED},
        {a: at(p, 'besar', 2.4), icon: <KIcon name="palm" size={76} />, text: 'Besar', size: 40},
        {a: at(p, 'muka', 3.4), icon: <KIcon name="person" size={76} />, text: 'Muka, tangan, kemaluan', size: 34, bg: RED},
        {a: at(p, 'segera', 6.7), icon: <KIcon name="hospital" size={76} />, text: 'Rawat di klinik segera', bg: C.labelPink, size: 36},
      ]}
    />
  );
};

/* ================= 11 — Danish sembuh; kopi jauh dari capaian ================= */
export const Pulih: React.FC<SceneProps> = (p) => {
  const f = useCurrentFrame();
  const aSembuh = at(p, 'sembuh', 2.2);
  const aJauh = at(p, 'jauh', 4.8);
  return (
    <Camera dur={p.dur} to={1.08} panY={-15}>
      <AbsoluteFill style={{background: BG('#7FC4F2', '#F6D6A8')}} />
      <div style={{position: 'absolute', left: 0, top: 1380, width: 1080, height: 540, background: LEAF}} />
      <Pop at={0.1} style={{left: 60, top: 560}}><IconPill icon={<Check size={52} />} text="Dirawat dengan betul" size={42} /></Pop>
      <Pop at={aSembuh} style={{left: 60, top: 680}}><Pill text="Tangan sembuh dengan baik!" bg={C.green} size={44} /></Pop>
      <Pop at={aJauh} style={{left: 60, top: 800}}><IconPill icon={<KIcon name="coffee" size={56} f={f} />} text="Kopi panas jauh dari capaian" size={34} /></Pop>
      <Who preset={NENEK} x={60} y={980} w={420} mood="happy" pose="clasp" seed={62} />
      <Kid x={520} y={1100} w={320} mood="happy" pose="wave" />
      <Burst f={f} a={aSembuh} x={680} y={1120} />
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
        {a: at(p, 'anak', 0.1), node: <IconPill icon={<KIcon name="burnhand" size={60} f={f} />} text="Anak melecur?" size={46} />},
        {a: at(p, 'air', 0.9), node: <IconPill icon={<KIcon name="tap" size={60} f={f} />} text="Air paip dahulu, 20 minit" size={40} bg={C.green} color="#fff" />},
        {a: at(p, 'jangan tunggu', 2.8), node: <Pill text="Jangan tunggu" bg={C.labelPink} size={58} />},
      ]}
    />
  );
};

export const SCENES: Record<string, React.FC<SceneProps>> = {
  intro: Intro, danish: Danish, ubatgigi: UbatGigi, diagnosis: Diagnosis, lima: Lima,
  air: Air, tanggal: Tanggal, jangan: Jangan, lepuh: Lepuh, cegah: Cegah,
  klinik: Klinik, pulih: Pulih, penutup: Penutup,
};
