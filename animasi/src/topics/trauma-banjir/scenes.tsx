import React from 'react';
import {
  AbsoluteFill, at, AvatarPreset, Burst, C, Camera, Check, clamp, Closing, Cross, FiveIntro, Glow, IconPill, interpolate, KIcon, LEAF, MIcon,
  NightSky, Pill, Pop, PointScene, RED, SceneProps, Stamp, useCurrentFrame, Who, WATER,
} from '../_kit/kit';

/* ---------- watak cerita (rekaan) ---------- */
export const SALMAH: AvatarPreset = {
  id: 'salmah', skin: '#D49C74', skinShade: '#B9805A', hair: 'hijab', hairColor: '#2A1C24', top: 'kurung', topColor: '#E4629F', topShade: '#C24A82',
  hijabColor: '#4F79C7', hijabShade: '#3A5E9E', accessory: null,
};

const BG = (a: string, b: string) => `linear-gradient(180deg, ${a} 0%, ${b} 100%)`;

/** Air banjir naik (separuh lut sinar). */
const Water: React.FC<{f: number; level: number}> = ({f, level}) => (
  <div style={{position: 'absolute', left: 0, top: 1920 - level, width: 1080, height: level, background: WATER, opacity: 0.55}}>
    <svg width={1080} height={40} viewBox="0 0 1080 40" style={{position: 'absolute', left: 0, top: -20}}>
      <path d={`M ${-((f * 3) % 120)} 20 ${Array.from({length: 12}, (_, i) => `q 30 -16 60 0 t 60 0`).join(' ')}`} stroke="#9FD6F7" strokeWidth={8} fill="none" />
    </svg>
  </div>
);

/** Hujan turun di seluruh skrin. */
const Rain: React.FC<{f: number; o?: number}> = ({f, o = 0.6}) => (
  <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute', left: 0, top: 0, opacity: o}}>
    {Array.from({length: 60}, (_, i) => {
      const x = (i * 137) % 1080;
      const y = ((f * 28 + i * 211) % 2000) - 80;
      return <path key={i} d={`M ${x} ${y} l -10 40`} stroke="#9FD6F7" strokeWidth={4} strokeLinecap="round" />;
    })}
  </svg>
);

/* ================= 0 — Hook: banjir surut, takut belum hilang ================= */
export const Intro: React.FC<SceneProps> = (p) => {
  const f = useCurrentFrame();
  const aTakut = at(p, 'takutnya', 2.0);
  const level = interpolate(f, [0, 50], [520, 180], clamp);
  return (
    <Camera dur={p.dur} to={1.08} panY={-20}>
      <NightSky seed={321} glow={WATER} />
      <Pop at={0.1} style={{left: 60, top: 560}}><IconPill icon={<KIcon name="flood" size={60} f={f} />} text="Banjir sudah surut…" size={44} /></Pop>
      <Who preset={SALMAH} x={300} y={1000} w={480} mood={f >= aTakut ? 'sad' : 'tired'} pose="clasp" seed={44} />
      <Water f={f} level={level} />
      <Pop at={aTakut} style={{left: 60, top: 690}}><Pill text="…tapi takut belum hilang" bg={RED} size={46} /></Pop>
    </Camera>
  );
};

/* ================= 1 — Salmah, 50: rumah ditenggelami, dipindahkan ================= */
export const Salmah: React.FC<SceneProps> = (p) => {
  const f = useCurrentFrame();
  const aBanjir = at(p, 'ditenggelami', 4.3);
  const aPindah = at(p, 'dipindahkan', 6.3);
  const level = interpolate(f, [aBanjir - 10, aBanjir + 40], [0, 760], clamp);
  return (
    <Camera dur={p.dur} to={1.08} panX={-20}>
      <AbsoluteFill style={{background: f >= aBanjir ? BG(C.night[1], C.violet[1]) : BG(C.violet[0], C.pink[0])}} />
      {f >= aBanjir ? <Rain f={f} o={0.45} /> : null}
      <Pop at={0} style={{left: 60, top: 560}}><Pill text="Puan Salmah, 50 tahun" bg={C.navy} color={C.yellow} size={48} /></Pop>
      <Pop at={1.6} style={{left: 60, top: 680}}><IconPill icon={<KIcon name="bowl" size={52} />} text="Suri rumah" size={38} /></Pop>
      <Pop at={aBanjir - 4} style={{left: 60, top: 800}}><IconPill icon={<KIcon name="calendar" size={52} f={f} />} text="2 minggu lalu" size={38} /></Pop>
      <div style={{position: 'absolute', left: 560, top: 1000}}><KIcon name="flood" size={420} f={f} /></div>
      <Who preset={SALMAH} x={60} y={1000} w={440} mood={f >= aBanjir ? 'shock' : 'neutral'} pose="clasp" seed={44} />
      <Water f={f} level={level} />
      <Pop at={aPindah} style={{left: 0, width: 1080, top: 920, display: 'flex', justifyContent: 'center'}}><IconPill icon={<KIcon name="school" size={56} />} text="Dipindahkan ke pusat pemindahan" size={34} bg={RED} color="#fff" /></Pop>
    </Camera>
  );
};

/* ================= 2 — Hujan lebat: berdebar, mimpi buruk, terbayang air ================= */
export const Hujan: React.FC<SceneProps> = (p) => {
  const f = useCurrentFrame();
  const items = [
    {a: at(p, 'berdebar', 2.4), t: 'Jantung berdebar', i: <KIcon name="heart" size={56} f={f * 3} />},
    {a: at(p, 'mimpi', 3.9), t: 'Mimpi buruk', i: <KIcon name="moon" size={56} f={f} />},
    {a: at(p, 'sukar', 4.9), t: 'Sukar tidur', i: <KIcon name="bed" size={56} />},
    {a: at(p, 'terbayang', 6.0), t: 'Terbayang air naik', i: <KIcon name="waves" size={56} f={f} />},
  ];
  return (
    <Camera dur={p.dur} to={1.07} panY={-15}>
      <AbsoluteFill style={{background: BG(C.night[0], C.night[2])}} />
      <Rain f={f} o={0.6} />
      <Pop at={0.4} style={{left: 640, top: 560}}><KIcon name="raincloud" size={300} f={f} /></Pop>
      {items.map((it, i) => <Pop key={i} at={it.a} style={{left: 60, top: 560 + i * 110}} origin="left center"><IconPill icon={it.i} text={it.t} size={38} bg={C.navy} color="#fff" /></Pop>)}
      <Who preset={SALMAH} x={300} y={1040} w={460} mood="shock" pose="clasp" seed={44} />
    </Camera>
  );
};

/* ================= 3 — Doktor menilai: tindak balas tekanan selepas trauma ================= */
export const Diagnosis: React.FC<SceneProps> = (p) => {
  const f = useCurrentFrame();
  const aStamp = at(p, 'tindak', 2.5);
  const aPulih = at(p, 'pulih', 5.2);
  return (
    <Camera dur={p.dur} to={1.1} panY={-10}>
      <AbsoluteFill style={{background: BG(C.night[3], C.violet[2])}} />
      <div style={{position: 'absolute', left: 0, top: 1400, width: 1080, height: 520, background: C.night[1]}} />
      <Glow x={540} y={900} r={480} color={C.green} opacity={0.25} />
      {f < aStamp - 6 ? <Pop at={0.2} style={{left: 0, width: 1080, top: 720, display: 'flex', justifyContent: 'center'}}><IconPill icon={<KIcon name="talk" size={56} f={f} />} text="Doktor menilai" size={46} /></Pop> : null}
      <Who preset={p.preset} x={20} y={1040} w={460} mood="neutral" pose={f < aStamp ? 'chin' : 'point'} />
      <Who preset={SALMAH} x={600} y={1060} w={420} mood={f >= aPulih ? 'curious' : 'sad'} pose="clasp" seed={44} />
      <Stamp f={f} a={aStamp} top="SELEPAS TRAUMA" big="TINDAK BALAS TEKANAN" sub="Ramai pulih dengan sokongan" bigSize={68} y={560} />
    </Camera>
  );
};

/* ================= 4 — Bencana menjejaskan minda + 5 perkara ================= */
export const Lima: React.FC<SceneProps> = (p) => (
  <FiveIntro
    p={p}
    aFive={at(p, 'lima perkara', 2.7)}
    sub="perkara perlu anda tahu"
    glow={WATER}
    head={
      <Pop at={at(p, 'bencana', 0.1)} style={{left: 0, width: 1080, top: 580, display: 'flex', justifyContent: 'center'}}>
        <IconPill icon={<MIcon name="brain" size={56} />} text="Bencana boleh menjejaskan minda" size={38} />
      </Pop>
    }
  />
);

/* ================= 5–9 — #1–#5 ================= */
export const Biasa: React.FC<SceneProps> = (p) => {
  const f = useCurrentFrame();
  return (
    <PointScene
      p={p}
      title="REAKSI BIASA"
      titleSize={92}
      bg={BG(C.night[1], C.violet[0])}
      hero={<KIcon name="raincloud" size={250} f={f} />}
      items={[
        {a: at(p, 'takut', 0.9), icon: <KIcon name="heartbreak" size={76} f={f} />, text: 'Takut & sedih'},
        {a: at(p, 'sukar', 2.4), icon: <KIcon name="bed" size={76} />, text: 'Sukar tidur'},
        {a: at(p, 'beransur', 6.3), icon: <Check size={70} />, text: 'Kebanyakan pulih dalam beberapa minggu', size: 30, bg: C.green},
      ]}
    />
  );
};

export const Rutin: React.FC<SceneProps> = (p) => {
  const f = useCurrentFrame();
  return (
    <PointScene
      p={p}
      title="KEMBALIKAN RUTIN"
      titleSize={82}
      bg={BG(C.night[1], '#1F4A4A')}
      glow={C.green}
      grid
      items={[
        {a: at(p, 'tidur', 2.0), icon: <KIcon name="bed" size={90} />, text: 'Tidur', bg: C.green, size: 32},
        {a: at(p, 'makan', 2.6), icon: <KIcon name="bowl" size={90} />, text: 'Makan', size: 32},
        {a: at(p, 'aktiviti', 3.4), icon: <KIcon name="calendar" size={90} f={f} />, text: 'Aktiviti harian', bg: C.green, size: 30},
      ]}
      mood="happy"
    />
  );
};

export const Hubung: React.FC<SceneProps> = (p) => {
  const f = useCurrentFrame();
  return (
    <PointScene
      p={p}
      title="BERHUBUNG DENGAN ORANG"
      titleSize={70}
      bg={BG(C.night[1], '#1F4A4A')}
      glow={C.green}
      hero={<KIcon name="talk" size={240} f={f} />}
      items={[
        {a: at(p, 'keluarga', 2.6), icon: <KIcon name="person" size={76} />, text: 'Keluarga atau jiran', bg: C.green},
        {a: at(p, 'paksa', 4.9), icon: <KIcon name="heart" size={76} f={f} />, text: 'Tak perlu paksa diri bercerita', size: 32},
      ]}
      mood="happy"
    />
  );
};

export const Berita: React.FC<SceneProps> = (p) => {
  const f = useCurrentFrame();
  const aTv = at(p, 'berita', 1.3);
  return (
    <PointScene
      p={p}
      title="HADKAN BERITA BENCANA"
      titleSize={72}
      bg={BG(C.night[0], '#5A1F3A')}
      glow={RED}
      hero={
        <div style={{position: 'relative', width: 240, height: 240}}>
          <KIcon name="tv" size={240} f={f} />
          <div style={{position: 'absolute', left: 0, top: 0}}><Cross f={f - aTv - 10} size={240} /></div>
        </div>
      }
      items={[
        {a: aTv, icon: <KIcon name="phone" size={76} f={f} />, text: 'Berita & video berulang kali', size: 34, bg: RED},
      ]}
    />
  );
};

export const Tanda: React.FC<SceneProps> = (p) => {
  const f = useCurrentFrame();
  return (
    <PointScene
      p={p}
      title="TANDA PERLU BANTUAN"
      titleSize={74}
      bg={BG(C.night[0], '#5A1F3A')}
      glow={RED}
      grid
      items={[
        {a: at(p, 'mimpi', 2.3), icon: <KIcon name="moon" size={90} f={f} />, text: 'Mimpi buruk', bg: RED, size: 30},
        {a: at(p, 'terbayang', 3.2), icon: <KIcon name="waves" size={90} f={f} />, text: 'Terbayang kejadian', size: 28},
        {a: at(p, 'mengelak', 4.4), icon: <KIcon name="warning" size={90} />, text: 'Mengelak', bg: RED, size: 30},
        {a: at(p, 'berjaga', 5.9), icon: <MIcon name="eye" size={90} f={f} />, text: 'Sentiasa berjaga-jaga', size: 26},
        {a: at(p, 'sebulan', 7.2), icon: <KIcon name="calendar" size={90} f={f} />, text: 'Lebih sebulan & ganggu hidup', bg: C.labelPink, size: 24},
      ]}
    />
  );
};

/* ================= 10 — Jumpa doktor; rawatan berkesan ================= */
export const Rawatan: React.FC<SceneProps> = (p) => {
  const f = useCurrentFrame();
  return (
    <PointScene
      p={p}
      title="ADA RAWATAN BERKESAN"
      titleSize={74}
      bg={BG(C.night[1], C.violet[0])}
      hero={<KIcon name="hospital" size={240} />}
      items={[
        {a: at(p, 'jumpa', 1.3), icon: <KIcon name="hospital" size={76} />, text: 'Jumpa doktor', bg: C.labelPink},
        {a: at(p, 'terapi', 3.9), icon: <KIcon name="talk" size={76} f={f} />, text: 'Terapi bercakap berfokus trauma', size: 30, bg: C.green},
      ]}
    />
  );
};

/* ================= 11 — Salmah pulih ================= */
export const Pulih: React.FC<SceneProps> = (p) => {
  const f = useCurrentFrame();
  const aKaun = at(p, 'kaunseling', 1.2);
  const aLena = at(p, 'lena', 3.6);
  const aRutin = at(p, 'rutin', 4.8);
  return (
    <Camera dur={p.dur} to={1.08} panY={-15}>
      <AbsoluteFill style={{background: BG('#7FC4F2', '#F6D6A8')}} />
      <div style={{position: 'absolute', left: 0, top: 1380, width: 1080, height: 540, background: LEAF}} />
      <Pop at={0.1} style={{left: 60, top: 560}}><IconPill icon={<KIcon name="person" size={56} />} text="Sokongan keluarga" size={40} /></Pop>
      <Pop at={aKaun} style={{left: 60, top: 680}}><IconPill icon={<KIcon name="talk" size={56} f={f} />} text="Kaunseling" size={40} /></Pop>
      <Pop at={aLena} style={{left: 60, top: 800}}><Pill text="Tidur lebih lena" bg={C.green} size={48} /></Pop>
      <Pop at={aRutin} style={{left: 60, top: 910}}><IconPill icon={<KIcon name="calendar" size={56} f={f} />} text="Kembali ke rutin" size={40} /></Pop>
      <Who preset={SALMAH} x={380} y={980} w={460} mood="happy" pose="wave" seed={44} />
      <div style={{position: 'absolute', left: 820, top: 940}}><KIcon name="sun" size={200} f={f} /></div>
      <Burst f={f} a={aLena} x={600} y={1080} />
    </Camera>
  );
};

/* ================= 12 — Penutup ================= */
export const Penutup: React.FC<SceneProps> = (p) => {
  const f = useCurrentFrame();
  return (
    <Closing
      p={p}
      aSaya={at(p, 'saya doktor', 4.2)}
      lines={[
        {a: at(p, 'trauma', 0.1), node: <IconPill icon={<KIcon name="flood" size={60} f={f} />} text="Trauma selepas banjir?" size={44} />},
        {a: at(p, 'tidak sendirian', 1.6), node: <Pill text="Anda tidak sendirian" bg={C.labelPink} size={54} />},
        {a: at(p, 'dapatkan', 2.8), node: <IconPill icon={<KIcon name="talk" size={60} f={f} />} text="Dapatkan bantuan" size={46} bg={C.green} color="#fff" />},
      ]}
    />
  );
};

export const SCENES: Record<string, React.FC<SceneProps>> = {
  intro: Intro, salmah: Salmah, hujan: Hujan, diagnosis: Diagnosis, lima: Lima,
  biasa: Biasa, rutin: Rutin, hubung: Hubung, berita: Berita, tanda: Tanda,
  rawatan: Rawatan, pulih: Pulih, penutup: Penutup,
};
