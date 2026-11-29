import React from 'react';
import {
  AbsoluteFill, at, AvatarPreset, Bubble, Burst, C, Camera, Check, Closing, Cross, FiveIntro, Glow, IconPill, KIcon, LEAF, MIcon,
  NightSky, Pill, Pop, PointScene, RED, SceneProps, Stamp, useCurrentFrame, Who,
} from '../_kit/kit';

/* ---------- watak cerita (rekaan) ---------- */
export const NADIA: AvatarPreset = {
  id: 'nadia', skin: '#E0AE88', skinShade: '#C6926A', hair: 'hijab', hairColor: '#2A1C24', top: 'kurung', topColor: '#6157C5', topShade: '#4B3C9B',
  hijabColor: '#F7A23B', hijabShade: '#E0812A', accessory: null,
};
export const KAWAN: AvatarPreset = {
  id: 'kawan-nadia', skin: '#C9926A', skinShade: '#AD774F', hair: 'hijab', hairColor: '#2A1C24', top: 'kurung', topColor: '#2BB3A3', topShade: '#1F8A7E',
  hijabColor: '#E4629F', hijabShade: '#C24A82', accessory: null,
};

const BG = (a: string, b: string) => `linear-gradient(180deg, ${a} 0%, ${b} 100%)`;

const NoIcon: React.FC<{name: React.ComponentProps<typeof KIcon>['name']; f: number; a: number; size?: number}> = ({name, f, a, size = 76}) => (
  <div style={{position: 'relative', width: size, height: size}}>
    <KIcon name={name} size={size} f={f} />
    <div style={{position: 'absolute', left: 0, top: 0}}><Cross f={f - a - 6} size={size} /></div>
  </div>
);

/* ================= 0 — Hook: "Positif je lah." ================= */
export const Intro: React.FC<SceneProps> = (p) => {
  const f = useCurrentFrame();
  const aBaik = at(p, 'niatnya', 1.7);
  const aLuka = at(p, 'melukakan', 5.2);
  return (
    <Camera dur={p.dur} to={1.08} panY={-20}>
      <NightSky seed={421} glow={C.labelPink} />
      <Glow x={540} y={1050} r={460} color={C.labelPink} opacity={0.2} />
      <Pop at={0.05} style={{left: 520, top: 860}}><Bubble tail="left" size={52}>"Positif je lah!"</Bubble></Pop>
      <Pop at={aBaik} style={{left: 60, top: 560}}><IconPill icon={<KIcon name="heart" size={56} f={f} />} text="Niatnya baik…" size={44} /></Pop>
      <Pop at={aLuka} style={{left: 60, top: 680}}><IconPill icon={<KIcon name="heartbreak" size={56} f={f} />} text="…tapi boleh melukakan" size={42} bg={RED} color="#fff" /></Pop>
      <Who preset={KAWAN} x={560} y={1060} w={400} mood="happy" pose="point" seed={52} />
      <Who preset={NADIA} x={60} y={1080} w={420} mood={f >= aLuka ? 'sad' : 'fake-smile'} pose="clasp" seed={51} />
    </Camera>
  );
};

/* ================= 1 — Nadia, 28: diberhentikan kerja; "bersyukurlah" ================= */
export const Nadia: React.FC<SceneProps> = (p) => {
  const f = useCurrentFrame();
  const aBerhenti = at(p, 'diberhentikan', 3.9);
  const aKata = at(p, 'bersyukurlah', 6.8);
  return (
    <Camera dur={p.dur} to={1.08} panX={-20}>
      <AbsoluteFill style={{background: BG(C.violet[0], C.pink[0])}} />
      <div style={{position: 'absolute', left: 0, top: 1420, width: 1080, height: 500, background: '#DDE3F0'}} />
      <Pop at={0} style={{left: 60, top: 560}}><Pill text="Cik Nadia, 28 tahun" bg={C.navy} color={C.yellow} size={48} /></Pop>
      <Pop at={1.9} style={{left: 60, top: 680}}><IconPill icon={<KIcon name="laptop" size={56} />} text="Eksekutif pemasaran" size={40} /></Pop>
      <Pop at={aBerhenti} style={{left: 60, top: 800}}><IconPill icon={<KIcon name="empty" size={56} />} text="Baru diberhentikan kerja" size={38} bg={RED} color="#fff" /></Pop>
      <Pop at={aKata} style={{left: 360, top: 930}}><Bubble tail="right" size={36}>"Bersyukurlah, orang lain lagi susah."</Bubble></Pop>
      <Who preset={NADIA} x={40} y={1080} w={420} mood={f >= aBerhenti ? 'sad' : 'neutral'} pose="clasp" seed={51} />
      <Who preset={KAWAN} x={600} y={1080} w={400} mood="happy" pose="point" seed={52} />
    </Camera>
  );
};

/* ================= 2 — Senyum di depan orang, menangis sendiri ================= */
export const Senyum: React.FC<SceneProps> = (p) => {
  const f = useCurrentFrame();
  const aNangis = at(p, 'menangis', 2.3);
  const aCerita = at(p, 'berhenti', 4.0);
  const aTidur = at(p, 'tidur', 6.1);
  const alone = f >= aNangis;
  return (
    <Camera dur={p.dur} to={1.07} panY={-15}>
      <AbsoluteFill style={{background: BG(C.night[1], C.violet[1])}} />
      <NightSky seed={93} top="transparent" bottom="transparent" stars={alone ? 50 : 10} glow={C.violet[3]} />
      <Pop at={0.1} style={{left: 60, top: 560}}><IconPill icon={<KIcon name="mask" size={56} f={f} />} text="Tersenyum di depan orang" size={38} /></Pop>
      <Pop at={aNangis} style={{left: 60, top: 680}}><IconPill icon={<KIcon name="heartbreak" size={56} f={f} />} text="Menangis seorang diri" size={38} bg={RED} color="#fff" /></Pop>
      <Pop at={aCerita} style={{left: 60, top: 800}}><IconPill icon={<KIcon name="talk" size={56} f={f} />} text="Berhenti bercerita" size={38} /></Pop>
      <Pop at={aTidur} style={{left: 60, top: 920}}><IconPill icon={<KIcon name="zzz" size={56} f={f} />} text="Sukar tidur" size={40} bg={RED} color="#fff" /></Pop>
      <Who preset={NADIA} x={300} y={1060} w={460} mood={alone ? 'sad' : 'fake-smile'} pose="clasp" seed={51} />
      {!alone ? <div style={{position: 'absolute', left: 760, top: 1040}}><KIcon name="mask" size={200} f={f} /></div> : null}
    </Camera>
  );
};

/* ================= 3 — Doktor mendengar: emosi dipendam ================= */
export const Diagnosis: React.FC<SceneProps> = (p) => {
  const f = useCurrentFrame();
  const aStamp = at(p, 'dipendam', 3.8);
  return (
    <Camera dur={p.dur} to={1.1} panY={-10}>
      <AbsoluteFill style={{background: BG(C.night[3], C.violet[2])}} />
      <div style={{position: 'absolute', left: 0, top: 1400, width: 1080, height: 520, background: C.night[1]}} />
      <Glow x={540} y={900} r={480} color={C.labelPink} opacity={0.3} />
      {f < aStamp - 6 ? <Pop at={0.2} style={{left: 0, width: 1080, top: 720, display: 'flex', justifyContent: 'center'}}><IconPill icon={<KIcon name="ear" size={56} f={f} />} text="Doktor mendengar" size={46} /></Pop> : null}
      <Who preset={p.preset} x={20} y={1040} w={460} mood="neutral" pose={f < aStamp ? 'chin' : 'point'} />
      <Who preset={NADIA} x={600} y={1060} w={420} mood={f >= aStamp ? 'curious' : 'sad'} pose="clasp" seed={51} />
      <Stamp f={f} a={aStamp} top="DOKTOR MENERANGKAN" big="EMOSI DIPENDAM" sub="Perlukan sokongan, bukan disuruh positif" bigSize={84} y={560} />
    </Camera>
  );
};

/* ================= 4 — Toxic positivity + 5 perkara ================= */
export const Lima: React.FC<SceneProps> = (p) => (
  <FiveIntro
    p={p}
    aFive={at(p, 'lima perkara', 2.6)}
    sub="perkara perlu anda tahu"
    glow={C.pink[0]}
    head={
      <Pop at={at(p, 'dipanggil', 0.1)} style={{left: 0, width: 1080, top: 580, display: 'flex', justifyContent: 'center'}}>
        <IconPill icon={<KIcon name="mask" size={56} />} text="Ini dipanggil toxic positivity" size={40} />
      </Pop>
    }
  />
);

/* ================= 5–9 — #1–#5 ================= */
export const Apa: React.FC<SceneProps> = (p) => {
  const f = useCurrentFrame();
  return (
    <PointScene
      p={p}
      title="APA ITU TOXIC POSITIVITY?"
      titleSize={64}
      bg={BG(C.night[0], '#5A1F3A')}
      glow={RED}
      hero={<KIcon name="mask" size={250} f={f} />}
      items={[
        {a: at(p, 'memaksa', 2.2), icon: <KIcon name="smile" size={76} />, text: 'Paksa sentiasa positif', size: 38},
        {a: at(p, 'diri', 2.8), icon: <KIcon name="person" size={76} />, text: 'Pada diri atau orang lain', size: 34},
        {a: at(p, 'dinafikan', 6.8), icon: <KIcon name="heartbreak" size={76} f={f} />, text: 'Perasaan sedih dinafikan', bg: RED, size: 34},
      ]}
    />
  );
};

export const Pendam: React.FC<SceneProps> = (p) => {
  const f = useCurrentFrame();
  return (
    <PointScene
      p={p}
      title="MEMENDAM TAK MENGHILANGKAN"
      titleSize={60}
      bg={BG(C.night[0], '#5A1F3A')}
      glow={RED}
      hero={<KIcon name="storm" size={250} f={f} />}
      items={[
        {a: at(p, 'memendam', 0.6), icon: <KIcon name="mask" size={76} f={f} />, text: 'Emosi dipendam…'},
        {a: at(p, 'menghilangkannya', 2.0), icon: <KIcon name="question" size={76} />, text: '…tidak hilang', size: 40},
        {a: at(p, 'tekanan', 3.9), icon: <MIcon name="brain" size={76} f={f} />, text: 'Tambah tekanan: minda', bg: RED, size: 36},
        {a: at(p, 'badan', 5.7), icon: <KIcon name="heart" size={76} f={f} />, text: '…dan juga badan', bg: RED},
      ]}
    />
  );
};

export const Normal: React.FC<SceneProps> = (p) => {
  const f = useCurrentFrame();
  return (
    <PointScene
      p={p}
      title="SEMUA EMOSI NORMAL"
      titleSize={80}
      bg={BG(C.night[1], C.violet[0])}
      grid
      items={[
        {a: at(p, 'sedih', 2.8), icon: <KIcon name="raincloud" size={90} f={f} />, text: 'Sedih', size: 34},
        {a: at(p, 'marah', 3.6), icon: <KIcon name="storm" size={90} f={f} />, text: 'Marah', bg: RED, size: 34},
        {a: at(p, 'kecewa', 4.2), icon: <KIcon name="heartbreak" size={90} f={f} />, text: 'Kecewa', size: 34},
        {a: at(p, 'reaksi', 5.1), icon: <Check size={80} />, text: 'Reaksi biasa terhadap kehilangan', bg: C.green, size: 22},
      ]}
    />
  );
};

export const Validasi: React.FC<SceneProps> = (p) => {
  const f = useCurrentFrame();
  const aGanti = at(p, 'positif', 1.2);
  return (
    <PointScene
      p={p}
      title="DENGAR DAHULU"
      titleSize={88}
      bg={BG(C.night[1], '#1F4A4A')}
      glow={C.green}
      hero={<KIcon name="ear" size={240} f={f} />}
      items={[
        {a: aGanti, icon: <NoIcon name="mask" f={f} a={aGanti} />, text: 'Bukan "positif je"', bg: RED, size: 38},
        {a: at(p, 'faham', 3.1), icon: <KIcon name="talk" size={76} f={f} />, text: '"Saya faham, memang berat."', size: 30},
        {a: at(p, 'sini', 5.0), icon: <KIcon name="hug" size={76} f={f} />, text: '"Saya ada di sini."', bg: C.green, size: 36},
        {a: at(p, 'nasihat', 7.1), icon: <KIcon name="ear" size={76} f={f} />, text: 'Dengar dulu, nasihat kemudian', size: 30},
      ]}
      mood="happy"
    />
  );
};

export const Tanda: React.FC<SceneProps> = (p) => {
  const f = useCurrentFrame();
  return (
    <PointScene
      p={p}
      title="BILA PERLU JUMPA DOKTOR"
      titleSize={68}
      bg={BG(C.night[1], C.violet[0])}
      hero={<KIcon name="hospital" size={240} />}
      items={[
        {a: at(p, 'sedih', 1.3), icon: <KIcon name="raincloud" size={76} f={f} />, text: 'Sedih / hilang minat', size: 38},
        {a: at(p, 'minggu', 3.4), icon: <KIcon name="calendar" size={76} f={f} />, text: 'Lebih 2 minggu', bg: RED},
        {a: at(p, 'mengganggu', 4.4), icon: <KIcon name="warning" size={76} />, text: 'Mengganggu hidup', size: 40},
        {a: at(p, 'jumpa', 5.3), icon: <KIcon name="hospital" size={76} />, text: 'Jumpa doktor', bg: C.labelPink},
      ]}
    />
  );
};

/* ================= 10 — Positif itu baik, jujur membantu pulih ================= */
export const Jujur: React.FC<SceneProps> = (p) => {
  const f = useCurrentFrame();
  return (
    <PointScene
      p={p}
      title="JUJUR DENGAN PERASAAN"
      titleSize={70}
      bg={BG(C.night[1], '#1F4A4A')}
      glow={C.green}
      hero={<KIcon name="heart" size={240} f={f} />}
      items={[
        {a: at(p, 'baik', 0.6), icon: <KIcon name="smile" size={76} />, text: 'Positif itu baik', size: 40},
        {a: at(p, 'kejujuran', 1.6), icon: <KIcon name="heart" size={76} f={f} />, text: 'Jujur tentang perasaan', bg: C.green, size: 36},
        {a: at(p, 'pulih', 4.6), icon: <KIcon name="recovery" size={76} f={f} />, text: 'Membantu kita pulih', size: 38},
      ]}
      mood="happy"
    />
  );
};

/* ================= 11 — Nadia bercerita, lebih tenang ================= */
export const Pulih: React.FC<SceneProps> = (p) => {
  const f = useCurrentFrame();
  const aKawan = at(p, 'kawan', 2.0);
  const aTenang = at(p, 'tenang', 4.7);
  const aKerja = at(p, 'kerja', 6.0);
  return (
    <Camera dur={p.dur} to={1.08} panY={-15}>
      <AbsoluteFill style={{background: BG('#7FC4F2', '#F6D6A8')}} />
      <div style={{position: 'absolute', left: 0, top: 1380, width: 1080, height: 540, background: LEAF}} />
      <Pop at={0.2} style={{left: 60, top: 560}}><IconPill icon={<KIcon name="talk" size={56} f={f} />} text="Bercerita dengan kaunselor" size={38} /></Pop>
      <Pop at={aKawan} style={{left: 60, top: 680}}><IconPill icon={<KIcon name="ear" size={56} f={f} />} text="Kawan yang benar-benar mendengar" size={32} /></Pop>
      <Pop at={aTenang} style={{left: 60, top: 800}}><Pill text="Lebih tenang!" bg={C.green} size={50} /></Pop>
      <Pop at={aKerja} style={{left: 520, top: 800}}><IconPill icon={<KIcon name="laptop" size={52} />} text="Cari kerja baharu" size={34} /></Pop>
      <Who preset={NADIA} x={80} y={960} w={460} mood="happy" pose="wave" seed={51} />
      <Who preset={KAWAN} x={580} y={1000} w={420} mood="happy" pose="clasp" seed={52} />
      <Burst f={f} a={aTenang} x={540} y={1060} />
    </Camera>
  );
};

/* ================= 12 — Penutup ================= */
export const Penutup: React.FC<SceneProps> = (p) => {
  const f = useCurrentFrame();
  return (
    <Closing
      p={p}
      aSaya={at(p, 'saya doktor', 3.4)}
      lines={[
        {a: at(p, 'kadang', 0.1), node: <IconPill icon={<KIcon name="ear" size={60} f={f} />} text="Kadang-kadang, kita cuma perlu didengar" size={30} />},
        {a: at(p, 'jangan pendam', 2.5), node: <Pill text="Jangan pendam" bg={C.labelPink} size={58} />},
      ]}
    />
  );
};

export const SCENES: Record<string, React.FC<SceneProps>> = {
  intro: Intro, nadia: Nadia, senyum: Senyum, diagnosis: Diagnosis, lima: Lima,
  apa: Apa, pendam: Pendam, normal: Normal, validasi: Validasi, tanda: Tanda,
  jujur: Jujur, pulih: Pulih, penutup: Penutup,
};
