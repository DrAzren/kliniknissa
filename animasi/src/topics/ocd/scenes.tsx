import React from 'react';
import {
  AbsoluteFill, at, AvatarPreset, Bubble, Burst, C, Camera, Check, Closing, Cross, FiveIntro, Glow, IconPill, KIcon, LEAF, MIcon,
  NightSky, Pill, Pop, PointScene, RED, SceneProps, Stamp, useCurrentFrame, Who,
} from '../_kit/kit';

/* ---------- watak cerita (rekaan) ---------- */
export const FARAH: AvatarPreset = {
  id: 'farah', skin: '#E0AE88', skinShade: '#C6926A', hair: 'hijab', hairColor: '#2A1C24', top: 'kurung', topColor: '#2BB3A3', topShade: '#1F8A7E',
  hijabColor: '#6157C5', hijabShade: '#4B3C9B', accessory: null,
};
export const KAWAN: AvatarPreset = {
  id: 'kawan-farah', skin: '#C9926A', skinShade: '#AD774F', hair: 'hijab', hairColor: '#2A1C24', top: 'kurung', topColor: '#F7A23B', topShade: '#E0812A',
  hijabColor: '#E4629F', hijabShade: '#C24A82', accessory: null,
};

const BG = (a: string, b: string) => `linear-gradient(180deg, ${a} 0%, ${b} 100%)`;

const NoIcon: React.FC<{name: React.ComponentProps<typeof KIcon>['name']; f: number; a: number; size?: number}> = ({name, f, a, size = 76}) => (
  <div style={{position: 'relative', width: size, height: size}}>
    <KIcon name={name} size={size} f={f} />
    <div style={{position: 'absolute', left: 0, top: 0}}><Cross f={f - a - 6} size={size} /></div>
  </div>
);

/* ================= 0 — Hook: "Saya OCD, sebab suka kemas" ================= */
export const Intro: React.FC<SceneProps> = (p) => {
  const f = useCurrentFrame();
  const aBerat = at(p, 'sebenarnya', 2.9);
  return (
    <Camera dur={p.dur} to={1.08} panY={-20}>
      <NightSky seed={521} glow={C.labelPink} />
      <Glow x={540} y={1050} r={460} color={C.labelPink} opacity={0.2} />
      <Pop at={0.05} style={{left: 440, top: 860}}><Bubble tail="left" size={44}>"Saya OCD, suka kemas!"</Bubble></Pop>
      <Who preset={KAWAN} x={60} y={1040} w={400} mood="happy" pose="point" seed={112} />
      <Pop at={aBerat} style={{left: 0, width: 1080, top: 600, display: 'flex', justifyContent: 'center'}}>
        <div style={{display: 'flex', alignItems: 'center', gap: 16}}>
          <NoIcon name="checklist" f={f} a={aBerat} size={80} />
          <Pill text="OCD jauh lebih berat" bg={RED} size={50} />
        </div>
      </Pop>
      <div style={{position: 'absolute', left: 600, top: 1080}}><KIcon name="repeat" size={260} f={f} /></div>
    </Camera>
  );
};

/* ================= 1 — Farah, 22: takut kuman, cuci tangan ================= */
export const Farah: React.FC<SceneProps> = (p) => {
  const f = useCurrentFrame();
  const aKuman = at(p, 'kuman', 4.0);
  const aCuci = at(p, 'mencuci', 5.0);
  const aRekah = at(p, 'merekah', 7.0);
  return (
    <Camera dur={p.dur} to={1.08} panX={-20}>
      <AbsoluteFill style={{background: BG(C.violet[0], C.pink[0])}} />
      <div style={{position: 'absolute', left: 0, top: 1420, width: 1080, height: 500, background: '#DDE3F0'}} />
      <Pop at={0} style={{left: 60, top: 560}}><Pill text="Cik Farah, 22 tahun" bg={C.navy} color={C.yellow} size={48} /></Pop>
      <Pop at={1.9} style={{left: 60, top: 680}}><IconPill icon={<KIcon name="book" size={56} />} text="Pelajar universiti" size={40} /></Pop>
      <Pop at={aKuman} style={{left: 60, top: 800}}><IconPill icon={<KIcon name="virus" size={56} f={f} />} text="Sangat takut kuman" size={40} bg={RED} color="#fff" /></Pop>
      <Pop at={aCuci} style={{left: 60, top: 910}}><IconPill icon={<KIcon name="repeat" size={56} f={f} />} text="Cuci tangan berulang kali" size={36} /></Pop>
      <Pop at={aRekah} style={{left: 60, top: 1020}}><Pill text="Kulit merekah" bg={RED} size={40} /></Pop>
      <Who preset={FARAH} x={560} y={1000} w={440} mood={f >= aRekah ? 'sad' : 'tired'} pose="clasp" seed={111} />
      <div style={{position: 'absolute', left: 380, top: 1220}}><KIcon name="handwash" size={200} f={f} /></div>
    </Camera>
  );
};

/* ================= 2 — Periksa pintu & dapur berkali-kali ================= */
export const Periksa: React.FC<SceneProps> = (p) => {
  const f = useCurrentFrame();
  const aDapur = at(p, 'dapur', 2.4);
  const aLewat = at(p, 'lewat', 4.4);
  const aLetih = at(p, 'letih', 6.3);
  return (
    <Camera dur={p.dur} to={1.07} panY={-15}>
      <AbsoluteFill style={{background: BG(C.night[1], C.violet[1])}} />
      <NightSky seed={113} top="transparent" bottom="transparent" stars={40} glow={C.violet[3]} />
      <Pop at={0.3} style={{left: 60, top: 560}}><IconPill icon={<KIcon name="door" size={56} f={f} />} text="Periksa pintu berkali-kali" size={38} /></Pop>
      <Pop at={aDapur} style={{left: 60, top: 680}}><IconPill icon={<KIcon name="wok" size={56} f={f} />} text="…dan dapur" size={40} /></Pop>
      <Pop at={aLewat} style={{left: 60, top: 800}}><IconPill icon={<KIcon name="clock" size={56} f={f} />} text="Sering lewat ke kelas" size={38} bg={RED} color="#fff" /></Pop>
      <Pop at={aLetih} style={{left: 60, top: 920}}><IconPill icon={<KIcon name="battery" size={56} f={f} />} text="Sangat letih" size={40} /></Pop>
      <Who preset={FARAH} x={300} y={1060} w={460} mood={f >= aLetih ? 'tired' : 'shock'} pose="clasp" seed={111} />
      <div style={{position: 'absolute', left: 780, top: 1000}}><KIcon name="door" size={240} f={f} /></div>
    </Camera>
  );
};

/* ================= 3 — Gangguan obsesif kompulsif ================= */
export const Diagnosis: React.FC<SceneProps> = (p) => {
  const f = useCurrentFrame();
  const aStamp = at(p, 'gangguan', 3.2);
  return (
    <Camera dur={p.dur} to={1.1} panY={-10}>
      <AbsoluteFill style={{background: BG(C.night[3], C.violet[2])}} />
      <div style={{position: 'absolute', left: 0, top: 1400, width: 1080, height: 520, background: C.night[1]}} />
      <Glow x={540} y={900} r={480} color={C.labelPink} opacity={0.3} />
      {f < aStamp - 6 ? <Pop at={0.1} style={{left: 0, width: 1080, top: 720, display: 'flex', justifyContent: 'center'}}><IconPill icon={<KIcon name="checklist" size={56} />} text="Doktor menilai" size={46} /></Pop> : null}
      <Who preset={p.preset} x={20} y={1040} w={460} mood="neutral" pose={f < aStamp ? 'chin' : 'point'} />
      <Who preset={FARAH} x={600} y={1060} w={420} mood={f >= aStamp ? 'curious' : 'sad'} pose="clasp" seed={111} />
      <Stamp f={f} a={aStamp} top="DIAGNOSIS" big="OCD" sub="Gangguan obsesif kompulsif" bigSize={130} y={560} />
    </Camera>
  );
};

/* ================= 4 — OCD boleh dirawat + 5 perkara ================= */
export const Lima: React.FC<SceneProps> = (p) => (
  <FiveIntro
    p={p}
    aFive={at(p, 'lima perkara', 2.0)}
    sub="perkara perlu anda tahu"
    glow={C.pink[0]}
    head={
      <Pop at={at(p, 'ocd', 0.1)} style={{left: 0, width: 1080, top: 580, display: 'flex', justifyContent: 'center'}}>
        <IconPill icon={<Check size={52} />} text="OCD boleh dirawat" size={46} />
      </Pop>
    }
  />
);

/* ================= 5–9 — #1–#5 ================= */
export const Obsesi: React.FC<SceneProps> = (p) => {
  const f = useCurrentFrame();
  return (
    <PointScene
      p={p}
      title="APA ITU OBSESI?"
      titleSize={84}
      bg={BG(C.night[0], '#5A1F3A')}
      glow={RED}
      hero={<MIcon name="brain" size={250} f={f} />}
      items={[
        {a: at(p, 'fikiran', 1.8), icon: <MIcon name="brain" size={76} f={f} />, text: 'Fikiran / gambaran', size: 38},
        {a: at(p, 'berulang', 3.6), icon: <KIcon name="repeat" size={76} f={f} />, text: 'Datang berulang kali', bg: RED, size: 36},
        {a: at(p, 'diingini', 4.9), icon: <KIcon name="question" size={76} />, text: 'Tidak diingini', size: 38},
        {a: at(p, 'kebimbangan', 6.4), icon: <KIcon name="storm" size={76} f={f} />, text: 'Timbulkan kebimbangan', bg: RED, size: 34},
      ]}
    />
  );
};

export const Kompulsi: React.FC<SceneProps> = (p) => {
  const f = useCurrentFrame();
  return (
    <PointScene
      p={p}
      title="APA ITU KOMPULSI?"
      titleSize={80}
      bg={BG(C.night[0], '#5A1F3A')}
      glow={RED}
      grid
      items={[
        {a: at(p, 'perbuatan', 1.7), icon: <KIcon name="repeat" size={90} f={f} />, text: 'Perbuatan diulang untuk kurangkan bimbang', bg: RED, size: 18},
        {a: at(p, 'mencuci', 5.1), icon: <KIcon name="handwash" size={90} f={f} />, text: 'Mencuci', size: 30},
        {a: at(p, 'memeriksa', 6.0), icon: <KIcon name="door" size={90} f={f} />, text: 'Memeriksa', bg: RED, size: 28},
        {a: at(p, 'mengira', 7.0), icon: <KIcon name="checklist" size={90} />, text: 'Mengira', size: 30},
      ]}
    />
  );
};

export const Bukan: React.FC<SceneProps> = (p) => {
  const f = useCurrentFrame();
  const aKemas = at(p, 'kemas', 2.2);
  return (
    <PointScene
      p={p}
      title="BUKAN SUKA KEMAS"
      titleSize={82}
      bg={BG(C.night[1], C.violet[0])}
      hero={<KIcon name="clock" size={240} f={f} />}
      items={[
        {a: aKemas, icon: <NoIcon name="smile" f={f} a={aKemas} />, text: 'Bukan sifat suka kemas', bg: RED, size: 34},
        {a: at(p, 'memakan', 3.2), icon: <KIcon name="hourglass" size={76} f={f} />, text: 'Memakan masa', size: 40},
        {a: at(p, 'mengganggu', 4.3), icon: <KIcon name="warning" size={76} />, text: 'Ganggu kerja, pelajaran, hubungan', size: 28, bg: C.labelPink},
      ]}
    />
  );
};

export const Rawatan: React.FC<SceneProps> = (p) => {
  const f = useCurrentFrame();
  return (
    <PointScene
      p={p}
      title="RAWATAN BERKESAN"
      titleSize={82}
      bg={BG(C.night[1], '#1F4A4A')}
      glow={C.green}
      hero={<KIcon name="talk" size={240} f={f} />}
      items={[
        {a: at(p, 'terapi', 2.0), icon: <KIcon name="talk" size={76} f={f} />, text: 'Terapi tingkah laku kognitif (CBT)', bg: C.green, size: 30},
        {a: at(p, 'pendedahan', 3.8), icon: <KIcon name="shield" size={76} />, text: 'Pendedahan & cegah tindak balas', size: 28},
        {a: at(p, 'ubat', 6.5), icon: <KIcon name="pillbottle" size={76} />, text: 'Ubat jika perlu', bg: C.green, size: 38},
      ]}
      mood="happy"
    />
  );
};

export const Keluarga: React.FC<SceneProps> = (p) => {
  const f = useCurrentFrame();
  const aJaminan = at(p, 'jaminan', 4.4);
  const aRitual = at(p, 'ritual', 5.7);
  return (
    <PointScene
      p={p}
      title="PERANAN KELUARGA"
      titleSize={82}
      bg={BG(C.night[1], '#1F4A4A')}
      glow={C.green}
      hero={<KIcon name="hug" size={240} f={f} />}
      items={[
        {a: at(p, 'sokongan', 2.2), icon: <KIcon name="hug" size={76} f={f} />, text: 'Beri sokongan', bg: C.green, size: 40},
        {a: aJaminan, icon: <NoIcon name="talk" f={f} a={aJaminan} />, text: 'Bukan terus beri jaminan', bg: RED, size: 34},
        {a: aRitual, icon: <NoIcon name="repeat" f={f} a={aRitual} />, text: 'Jangan ikut ritual', size: 36},
      ]}
      mood="happy"
    />
  );
};

/* ================= 10 — Jumpa doktor, tidak keseorangan ================= */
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
        {a: at(p, 'fikiran', 0.4), icon: <MIcon name="brain" size={76} f={f} />, text: 'Fikiran & ritual…', size: 40},
        {a: at(p, 'mengganggu', 1.6), icon: <KIcon name="warning" size={76} />, text: '…mengganggu hidup', bg: RED, size: 38},
        {a: at(p, 'jumpa', 3.0), icon: <KIcon name="hospital" size={76} />, text: 'Jumpa doktor', bg: C.labelPink},
        {a: at(p, 'keseorangan', 4.4), icon: <KIcon name="hug" size={76} f={f} />, text: 'Anda tidak keseorangan', size: 36},
      ]}
    />
  );
};

/* ================= 11 — Farah lebih tenang ================= */
export const Pulih: React.FC<SceneProps> = (p) => {
  const f = useCurrentFrame();
  const aTenang = at(p, 'tenang', 2.6);
  const aFokus = at(p, 'fokus', 3.8);
  return (
    <Camera dur={p.dur} to={1.08} panY={-15}>
      <AbsoluteFill style={{background: BG('#7FC4F2', '#F6D6A8')}} />
      <div style={{position: 'absolute', left: 0, top: 1380, width: 1080, height: 540, background: LEAF}} />
      <Pop at={0.1} style={{left: 60, top: 560}}><IconPill icon={<KIcon name="calendar" size={56} f={f} />} text="Beberapa bulan terapi" size={40} /></Pop>
      <Pop at={aTenang} style={{left: 60, top: 680}}><Pill text="Lebih tenang!" bg={C.green} size={48} /></Pop>
      <Pop at={aFokus} style={{left: 60, top: 800}}><IconPill icon={<KIcon name="book" size={56} />} text="Kembali fokus belajar" size={40} /></Pop>
      <Who preset={FARAH} x={300} y={960} w={480} mood="happy" pose="wave" seed={111} />
      <Burst f={f} a={aTenang} x={880} y={1100} />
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
        {a: at(p, 'ocd', 0.1), node: <Pill text="OCD bukan gurauan" bg={RED} size={54} />},
        {a: at(p, 'kenali', 1.9), node: <IconPill icon={<KIcon name="hug" size={60} f={f} />} text="Kenali & dapatkan bantuan" size={40} bg={C.green} color="#fff" />},
      ]}
    />
  );
};

export const SCENES: Record<string, React.FC<SceneProps>> = {
  intro: Intro, farah: Farah, periksa: Periksa, diagnosis: Diagnosis, lima: Lima,
  obsesi: Obsesi, kompulsi: Kompulsi, bukan: Bukan, rawatan: Rawatan, keluarga: Keluarga,
  doktor: Doktor, pulih: Pulih, penutup: Penutup,
};
