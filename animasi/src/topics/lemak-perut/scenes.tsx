import React from 'react';
import {
  AbsoluteFill, at, AvatarPreset, Burst, C, Camera, Check, Closing, Cross, FiveIntro, Glow, IconPill, KIcon, LEAF, MIcon,
  NightSky, Pill, Pop, PointScene, RED, SceneProps, Stamp, useCurrentFrame, Who,
} from '../_kit/kit';

/* ---------- watak cerita (rekaan) ---------- */
export const ROSLI: AvatarPreset = {
  id: 'rosli', skin: '#C08A62', skinShade: '#A46F48', hair: 'short', hairColor: '#1E1A24', top: 'tee', topColor: '#4F79C7', topShade: '#3A5E9E',
  accessory: null, moustache: true,
};

const BG = (a: string, b: string) => `linear-gradient(180deg, ${a} 0%, ${b} 100%)`;

const NoIcon: React.FC<{name: React.ComponentProps<typeof KIcon>['name']; f: number; a: number; size?: number}> = ({name, f, a, size = 76}) => (
  <div style={{position: 'relative', width: size, height: size}}>
    <KIcon name={name} size={size} f={f} />
    <div style={{position: 'absolute', left: 0, top: 0}}><Cross f={f - a - 6} size={size} /></div>
  </div>
);

/* ================= 0 — Hook: perut buncit, pinggang memberi amaran ================= */
export const Intro: React.FC<SceneProps> = (p) => {
  const f = useCurrentFrame();
  const aAmaran = at(p, 'pinggang', 2.6);
  return (
    <Camera dur={p.dur} to={1.08} panY={-20}>
      <NightSky seed={461} glow={RED} />
      <Glow x={540} y={1050} r={460} color={RED} opacity={0.2} />
      <Pop at={0.1} style={{left: 0, width: 1080, top: 560, display: 'flex', justifyContent: 'center'}}>
        <IconPill icon={<KIcon name="belly" size={60} f={f} />} text="Perut makin buncit?" size={48} />
      </Pop>
      <div style={{position: 'absolute', left: 340, top: 820}}><KIcon name="belly" size={400} f={f} /></div>
      <Pop at={aAmaran} style={{left: 0, width: 1080, top: 1300, display: 'flex', justifyContent: 'center'}}>
        <IconPill icon={<KIcon name="tapemeasure" size={60} f={f} />} text="Pinggang memberi amaran" size={42} bg={RED} color="#fff" />
      </Pop>
    </Camera>
  );
};

/* ================= 1 — Rosli, 45: makan besar musim cuti ================= */
export const Rosli: React.FC<SceneProps> = (p) => {
  const f = useCurrentFrame();
  const aMakan = at(p, 'makan', 4.3);
  const aKetat = at(p, 'seluarnya', 6.8);
  return (
    <Camera dur={p.dur} to={1.08} panX={-20}>
      <AbsoluteFill style={{background: BG(C.violet[0], C.pink[0])}} />
      <div style={{position: 'absolute', left: 0, top: 1420, width: 1080, height: 500, background: '#DDE3F0'}} />
      <Pop at={0} style={{left: 60, top: 560}}><Pill text="Encik Rosli, 45 tahun" bg={C.navy} color={C.yellow} size={48} /></Pop>
      <Pop at={1.9} style={{left: 60, top: 680}}><IconPill icon={<KIcon name="bolt" size={56} />} text="Penyelia kilang" size={40} /></Pop>
      <Pop at={aMakan} style={{left: 60, top: 800}}><IconPill icon={<KIcon name="burger" size={56} />} text="Makan besar hampir setiap hari" size={34} bg={RED} color="#fff" /></Pop>
      <Pop at={aKetat} style={{left: 60, top: 910}}><IconPill icon={<KIcon name="belly" size={56} f={f} />} text="Seluar makin ketat" size={38} /></Pop>
      <Who preset={ROSLI} x={560} y={1000} w={440} mood={f >= aKetat ? 'shock' : 'happy'} pose="clasp" seed={71} />
      <div style={{position: 'absolute', left: 300, top: 1160}}><KIcon name="burger" size={200} /></div>
    </Camera>
  );
};

/* ================= 2 — Saringan: pinggang 96 cm, gula naik ================= */
export const Saringan: React.FC<SceneProps> = (p) => {
  const f = useCurrentFrame();
  const aUkur = at(p, 'lilitan', 1.6);
  const aGula = at(p, 'gula', 4.8);
  return (
    <Camera dur={p.dur} to={1.07} panY={-15}>
      <AbsoluteFill style={{background: BG(C.night[1], C.violet[1])}} />
      <NightSky seed={97} top="transparent" bottom="transparent" stars={40} glow={C.violet[3]} />
      <Pop at={0.1} style={{left: 60, top: 560}}><IconPill icon={<KIcon name="checklist" size={56} />} text="Saringan kesihatan" size={42} /></Pop>
      <Pop at={aUkur} style={{left: 60, top: 680}}><IconPill icon={<KIcon name="tapemeasure" size={56} f={f} />} text="Lilitan pinggang: 96 cm" size={40} bg={RED} color="#fff" /></Pop>
      <Pop at={aGula} style={{left: 60, top: 800}}><IconPill icon={<MIcon name="tube" size={56} f={f} />} text="Gula darah mula meningkat" size={38} /></Pop>
      <Who preset={ROSLI} x={300} y={1000} w={460} mood={f >= aUkur ? 'shock' : 'curious'} pose="clasp" seed={71} />
      <Pop at={aUkur} style={{left: 700, top: 1180}}><KIcon name="tapemeasure" size={240} f={f} text="96" /></Pop>
    </Camera>
  );
};

/* ================= 3 — Lemak perut berlebihan ================= */
export const Diagnosis: React.FC<SceneProps> = (p) => {
  const f = useCurrentFrame();
  const aStamp = at(p, 'lemak', 2.2);
  return (
    <Camera dur={p.dur} to={1.1} panY={-10}>
      <AbsoluteFill style={{background: BG(C.night[3], C.violet[2])}} />
      <div style={{position: 'absolute', left: 0, top: 1400, width: 1080, height: 520, background: C.night[1]}} />
      <Glow x={540} y={900} r={480} color={C.labelPink} opacity={0.3} />
      {f < aStamp - 6 ? <Pop at={0.1} style={{left: 0, width: 1080, top: 720, display: 'flex', justifyContent: 'center'}}><IconPill icon={<KIcon name="talk" size={56} f={f} />} text="Doktor menerangkan" size={46} /></Pop> : null}
      <Who preset={p.preset} x={20} y={1040} w={460} mood="neutral" pose={f < aStamp ? 'chin' : 'point'} />
      <Who preset={ROSLI} x={600} y={1060} w={420} mood={f >= aStamp ? 'sad' : 'neutral'} pose="clasp" seed={71} />
      <Stamp f={f} a={aStamp} top="DIAGNOSIS" big="LEMAK PERUT BERLEBIHAN" sub="Risiko diabetes & penyakit jantung" bigSize={62} y={560} />
    </Camera>
  );
};

/* ================= 4 — Boleh dikurangkan + 5 perkara ================= */
export const Lima: React.FC<SceneProps> = (p) => (
  <FiveIntro
    p={p}
    aFive={at(p, 'lima perkara', 2.5)}
    sub="perkara perlu anda tahu"
    glow={C.pink[0]}
    head={
      <Pop at={at(p, 'lemak', 0.1)} style={{left: 0, width: 1080, top: 580, display: 'flex', justifyContent: 'center'}}>
        <IconPill icon={<Check size={52} />} text="Lemak perut boleh dikurangkan" size={42} />
      </Pop>
    }
  />
);

/* ================= 5–9 — #1–#5 ================= */
export const Organ: React.FC<SceneProps> = (p) => {
  const f = useCurrentFrame();
  return (
    <PointScene
      p={p}
      title="LEMAK SEKELILING ORGAN"
      titleSize={68}
      bg={BG(C.night[0], '#5A1F3A')}
      glow={RED}
      hero={<KIcon name="belly" size={250} f={f} />}
      items={[
        {a: at(p, 'berbahaya', 2.6), icon: <KIcon name="warning" size={76} />, text: 'Lemak dalam perut lebih bahaya', bg: RED, size: 30},
        {a: at(p, 'diabetes', 4.8), icon: <MIcon name="tube" size={76} f={f} />, text: 'Diabetes', size: 40},
        {a: at(p, 'tekanan', 5.8), icon: <KIcon name="bp" size={76} text="150/95" />, text: 'Darah tinggi', bg: RED},
        {a: at(p, 'jantung', 7.4), icon: <KIcon name="heart" size={76} f={f} />, text: 'Penyakit jantung', size: 38},
      ]}
    />
  );
};

export const Ukur: React.FC<SceneProps> = (p) => {
  const f = useCurrentFrame();
  return (
    <PointScene
      p={p}
      title="UKUR PINGGANG ANDA"
      titleSize={78}
      bg={BG(C.night[1], C.violet[0])}
      hero={<KIcon name="tapemeasure" size={250} f={f} />}
      items={[
        {a: at(p, 'lelaki', 2.2), icon: <KIcon name="person" size={76} />, text: 'Lelaki: ≥ 90 cm', bg: RED, size: 42},
        {a: at(p, 'wanita', 4.9), icon: <KIcon name="person" size={76} />, text: 'Wanita: ≥ 80 cm', bg: C.labelPink, size: 42},
        {a: at(p, 'risikonya', 7.3), icon: <KIcon name="warning" size={76} />, text: 'Risiko lebih tinggi', size: 40},
      ]}
    />
  );
};

export const Cara: React.FC<SceneProps> = (p) => {
  const f = useCurrentFrame();
  return (
    <PointScene
      p={p}
      title="CARA MENGUKUR"
      titleSize={86}
      bg={BG(C.night[1], '#1F4A4A')}
      glow={C.green}
      hero={<KIcon name="tapemeasure" size={250} f={f} />}
      items={[
        {a: at(p, 'pita', 2.3), icon: <KIcon name="tapemeasure" size={76} f={f} />, text: 'Letak pita mendatar', bg: C.green, size: 38},
        {a: at(p, 'rusuk', 3.2), icon: <KIcon name="person" size={76} />, text: 'Antara rusuk bawah & tulang pinggul', size: 26},
        {a: at(p, 'menghembus', 5.7), icon: <KIcon name="lungs" size={76} f={f} />, text: 'Selepas hembus nafas perlahan', size: 30, bg: C.green},
      ]}
      mood="happy"
    />
  );
};

export const Makan: React.FC<SceneProps> = (p) => {
  const f = useCurrentFrame();
  const aGula = at(p, 'gula', 1.2);
  const aManis = at(p, 'minuman', 1.8);
  const aGoreng = at(p, 'bergoreng', 3.3);
  return (
    <PointScene
      p={p}
      title="KURANG GULA & GORENG"
      titleSize={72}
      bg={BG(C.night[0], '#5A1F3A')}
      glow={RED}
      grid
      items={[
        {a: aGula, icon: <NoIcon name="candy" f={f} a={aGula} size={90} />, text: 'Gula', bg: RED, size: 34},
        {a: aManis, icon: <NoIcon name="soda" f={f} a={aManis} size={90} />, text: 'Minuman manis', size: 26},
        {a: aGoreng, icon: <NoIcon name="wok" f={f} a={aGoreng} size={90} />, text: 'Makanan bergoreng', bg: RED, size: 24},
        {a: at(p, 'separuh', 4.4), icon: <KIcon name="plate" size={90} />, text: 'Separuh pinggan sayur', bg: C.green, size: 24},
      ]}
    />
  );
};

export const Gerak: React.FC<SceneProps> = (p) => {
  const f = useCurrentFrame();
  const aDuduk = at(p, 'duduk', 4.8);
  return (
    <PointScene
      p={p}
      title="BERGERAK SETIAP MINGGU"
      titleSize={68}
      bg={BG(C.night[1], '#1F4A4A')}
      glow={C.green}
      hero={<KIcon name="shoe" size={240} f={f} />}
      items={[
        {a: at(p, 'bergerak', 0.9), icon: <KIcon name="shoe" size={76} f={f} />, text: 'Jalan pantas, berbasikal…', bg: C.green, size: 34},
        {a: at(p, 'minit', 3.1), icon: <KIcon name="calendar" size={76} f={f} />, text: '≥ 150 minit seminggu', size: 38},
        {a: aDuduk, icon: <NoIcon name="couch" f={f} a={aDuduk} />, text: 'Kurangkan masa duduk', bg: RED, size: 36},
      ]}
      mood="happy"
    />
  );
};

/* ================= 10 — 5–10% berat badan pun memberi manfaat ================= */
export const Manfaat: React.FC<SceneProps> = (p) => {
  const f = useCurrentFrame();
  return (
    <PointScene
      p={p}
      title="SEDIKIT PUN MEMBANTU"
      titleSize={74}
      bg={BG(C.night[1], C.violet[0])}
      hero={<KIcon name="scale" size={240} />}
      items={[
        {a: at(p, 'turun', 0.2), icon: <KIcon name="scale" size={76} />, text: 'Turun 5–10% berat badan', bg: C.green, size: 36},
        {a: at(p, 'manfaat', 3.4), icon: <KIcon name="heart" size={76} f={f} />, text: 'Sudah beri manfaat kesihatan', size: 32},
      ]}
      mood="happy"
    />
  );
};

/* ================= 11 — 6 bulan kemudian ================= */
export const Pulih: React.FC<SceneProps> = (p) => {
  const f = useCurrentFrame();
  const aKecil = at(p, 'kecil', 2.6);
  const aBaik = at(p, 'baik', 5.2);
  return (
    <Camera dur={p.dur} to={1.08} panY={-15}>
      <AbsoluteFill style={{background: BG('#7FC4F2', '#F6D6A8')}} />
      <div style={{position: 'absolute', left: 0, top: 1380, width: 1080, height: 540, background: LEAF}} />
      <Pop at={0.1} style={{left: 60, top: 560}}><IconPill icon={<KIcon name="calendar" size={56} f={f} />} text="6 bulan kemudian…" size={42} /></Pop>
      <Pop at={aKecil} style={{left: 60, top: 680}}><IconPill icon={<KIcon name="tapemeasure" size={56} f={f} />} text="Pinggang semakin kecil" size={40} /></Pop>
      <Pop at={aBaik} style={{left: 60, top: 800}}><Pill text="Gula darah semakin baik!" bg={C.green} size={46} /></Pop>
      <Who preset={ROSLI} x={300} y={960} w={480} mood="happy" pose="wave" seed={71} />
      <div style={{position: 'absolute', left: 800, top: 1080}}><KIcon name="plate" size={180} /></div>
      <Burst f={f} a={aBaik} x={880} y={1060} />
    </Camera>
  );
};

/* ================= 12 — Penutup ================= */
export const Penutup: React.FC<SceneProps> = (p) => {
  const f = useCurrentFrame();
  return (
    <Closing
      p={p}
      aSaya={at(p, 'saya doktor', 3.0)}
      lines={[
        {a: at(p, 'bila', 0.1), node: <IconPill icon={<KIcon name="tapemeasure" size={60} f={f} />} text="Bila kali terakhir ukur pinggang?" size={34} />},
        {a: at(p, 'jangan tunggu', 2.1), node: <Pill text="Jangan tunggu" bg={C.labelPink} size={58} />},
      ]}
    />
  );
};

export const SCENES: Record<string, React.FC<SceneProps>> = {
  intro: Intro, rosli: Rosli, saringan: Saringan, diagnosis: Diagnosis, lima: Lima,
  organ: Organ, ukur: Ukur, cara: Cara, makan: Makan, gerak: Gerak,
  manfaat: Manfaat, pulih: Pulih, penutup: Penutup,
};
