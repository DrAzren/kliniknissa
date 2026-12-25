// Kit kongsi untuk topik 2026-11-14 (darah-tinggi, kemurungan-lelaki, hfmd).
// Gaya Violet Flat yang sama dengan jenis-nyamuk: Txt, Who, Bubble, Chip, Stamp, PointScene, ikon SVG (viewBox 120).
import React from 'react';
import {AbsoluteFill, Easing, interpolate, random, useCurrentFrame} from 'remotion';
import {C, FONT} from '../../theme';
import {Avatar, AvatarPreset, Mood, Pose} from '../../components/Avatar';
import {Camera, clamp, Glow, NightSky, Pill, Pop, popOpacity, popScale} from '../../components/common';
import {WordsFile, wordTime} from '../../lib/timeline';
import {MIcon, MIconName} from '../jenis-nyamuk/scenes';
import {Icon} from '../kenali-eczema/scenes';

export type SceneProps = {preset: AvatarPreset; dur: number; wf: WordsFile; start: number; fps: number};
export {Camera, clamp, Glow, NightSky, Pill, Pop, popOpacity, popScale, Avatar, MIcon, Icon, C, FONT, Easing, interpolate, random, useCurrentFrame, AbsoluteFill};
export type {AvatarPreset, Mood, Pose, MIconName};

export const RED = '#D9485F';
export const LEAF = '#3FAF6E';
export const WATER = '#4F79C7';
export const SKIN = '#F2C9A6';

/** Frame (relatif babak) bagi perkataan pertama yang sepadan selepas babak bermula. */
export const at = (p: SceneProps, phrase: string, fallbackSec: number) => {
  const t = wordTime(p.wf, phrase, p.start, p.start + fallbackSec);
  return Math.max(0, Math.round((t - p.start) * p.fps));
};

export const Txt: React.FC<{children: React.ReactNode; size?: number; color?: string; style?: React.CSSProperties}> = ({children, size = 44, color = '#fff', style}) => (
  <div style={{fontFamily: FONT, fontWeight: 800, fontSize: size, color, lineHeight: 1.12, ...style}}>{children}</div>
);

export const Who: React.FC<{preset: AvatarPreset; x: number; y: number; w: number; style?: React.CSSProperties; mood?: Mood; pose?: Pose; seed?: number; anger?: number; bow?: string}> = ({preset, x, y, w, style, bow, ...rest}) => (
  <div style={{position: 'absolute', left: x, top: y, ...style}}>
    <Avatar preset={preset} width={w} {...rest} />
    {bow ? <Bow color={bow} w={w} /> : null}
  </div>
);

/** Reben rambut untuk watak kanak-kanak perempuan (di atas kepala Avatar). */
const Bow: React.FC<{color: string; w: number}> = ({color, w}) => {
  const s = w / 600;
  return (
    <svg width={140 * s} height={100 * s} viewBox="0 0 140 100" style={{position: 'absolute', left: 380 * s, top: 40 * s, overflow: 'visible'}}>
      <path d="M 70 50 L 10 14 Q 0 50 10 86 Z" fill={color} />
      <path d="M 70 50 L 130 14 Q 140 50 130 86 Z" fill={color} />
      <circle cx={70} cy={50} r={18} fill="#fff" opacity={0.85} />
    </svg>
  );
};

export const Bubble: React.FC<{children: React.ReactNode; tail?: 'left' | 'right'; bg?: string; color?: string; size?: number}> = ({children, tail = 'left', bg = '#fff', color = C.navy, size = 46}) => (
  <div style={{position: 'relative', background: bg, color, borderRadius: 40, padding: `${size * 0.45}px ${size * 0.7}px`, fontFamily: FONT, fontWeight: 800, fontSize: size, lineHeight: 1.12, boxShadow: '0 14px 34px rgba(18,11,51,.45)', whiteSpace: 'nowrap'}}>
    {children}
    <div style={{position: 'absolute', bottom: -26, [tail === 'left' ? 'left' : 'right']: 60, width: 0, height: 0, borderLeft: '22px solid transparent', borderRight: '22px solid transparent', borderTop: `30px solid ${bg}`}} />
  </div>
);

/** Kad ikon + teks. */
export const Chip: React.FC<{icon: React.ReactNode; text: React.ReactNode; bg?: string; color?: string; w?: number; size?: number}> = ({icon, text, bg = C.navy, color = '#fff', w = 520, size = 42}) => (
  <div style={{display: 'flex', alignItems: 'center', gap: 20, width: w, background: bg, borderRadius: 34, padding: '14px 26px 14px 16px', boxShadow: '0 14px 34px rgba(18,11,51,.5)'}}>
    <div style={{width: 92, height: 92, borderRadius: 26, background: 'rgba(255,255,255,0.12)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0}}>{icon}</div>
    <Txt size={size} color={color}>{text}</Txt>
  </div>
);

/** Petak ikon besar + label (untuk grid). */
export const Tile: React.FC<{icon: React.ReactNode; text: string; bg?: string; w?: number; h?: number; size?: number}> = ({icon, text, bg = C.navy, w = 300, h = 250, size = 36}) => (
  <div style={{width: w, height: h, borderRadius: 34, background: bg, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 10, boxShadow: '0 14px 34px rgba(18,11,51,.5)', textAlign: 'center'}}>
    {icon}
    <Txt size={size}>{text}</Txt>
  </div>
);

export const Cross: React.FC<{f: number; size?: number; color?: string}> = ({f, size = 220, color = C.labelPink}) => {
  const p = interpolate(f, [0, 8], [0, 1], clamp);
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" style={{position: 'absolute', left: 0, top: 0}}>
      <path d="M 14 14 L 86 86" stroke={color} strokeWidth={12} strokeLinecap="round" strokeDasharray={102} strokeDashoffset={102 * (1 - Math.min(1, p * 2))} />
      <path d="M 86 14 L 14 86" stroke={color} strokeWidth={12} strokeLinecap="round" strokeDasharray={102} strokeDashoffset={102 * (1 - Math.max(0, p * 2 - 1))} />
    </svg>
  );
};

export const Check: React.FC<{size?: number; bg?: string}> = ({size = 48, bg = C.green}) => (
  <div style={{width: size, height: size, borderRadius: size * 0.3, background: bg, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0}}>
    <svg width={size * 0.66} height={size * 0.66} viewBox="0 0 30 30"><path d="M 5 16 L 12 23 L 25 8" stroke="#fff" strokeWidth={5} fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg>
  </div>
);

/** Cop diagnosis besar. */
export const Stamp: React.FC<{f: number; a: number; top: string; big: string; sub?: string; bigSize?: number; y?: number; out?: number}> = ({f, a, top, big, sub, bigSize = 130, y = 560, out = Infinity}) => {
  if (f < a - 6 || f >= out + 6) return null;
  const k = f < out ? 1 : 1 - (f - out) / 6;
  const s = interpolate(f - a + 6, [0, 6, 10], [1.8, 0.94, 1], clamp) * (0.6 + 0.4 * k);
  return (
    <div style={{position: 'absolute', left: 40, top: y, width: 1000, display: 'flex', justifyContent: 'center', transform: `scale(${s}) rotate(-5deg)`, opacity: interpolate(f - a + 6, [0, 3], [0, 1], clamp) * k}}>
      <div style={{background: C.navy, border: `10px solid ${C.labelPink}`, borderRadius: 40, padding: '24px 54px', textAlign: 'center', boxShadow: '0 30px 70px rgba(18,11,51,.6)'}}>
        <Txt size={38} color={C.violet[4]}>{top}</Txt>
        <Txt size={bigSize} color={C.yellow} style={{lineHeight: 1.02, whiteSpace: 'pre'}}>{big}</Txt>
        {sub ? <Txt size={44} color="#fff" style={{marginTop: 8}}>{sub}</Txt> : null}
      </div>
    </div>
  );
};

/** Percikan konfeti (babak pulih). */
export const Burst: React.FC<{f: number; a: number; x?: number; y?: number}> = ({f, a, x = 540, y = 980}) => {
  if (f < a) return null;
  const t = f - a;
  return (
    <>
      {new Array(16).fill(0).map((_, i) => {
        const ang = random(`bu${i}`) * Math.PI * 2;
        const d = interpolate(t, [0, 24], [0, 260 + random(`bd${i}`) * 180], clamp);
        return <div key={i} style={{position: 'absolute', left: x + Math.cos(ang) * d, top: y + Math.sin(ang) * d, width: 22, height: 22, borderRadius: 11, background: i % 3 === 0 ? C.green : i % 2 ? C.yellow : '#fff', opacity: interpolate(t, [0, 6, 24, 34], [0, 1, 1, 0], clamp)}} />;
      })}
    </>
  );
};

/** Papan tanda "KLINIK" generik. */
export const ClinicSign: React.FC<{x: number; y: number; w?: number}> = ({x, y, w = 420}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, display: 'flex', alignItems: 'center', gap: 18, background: '#fff', borderRadius: 26, padding: '14px 26px', boxShadow: '0 14px 34px rgba(18,11,51,.45)'}}>
    <svg width={70} height={70} viewBox="0 0 70 70">
      <rect x={24} y={6} width={22} height={58} rx={6} fill={C.green} />
      <rect x={6} y={24} width={58} height={22} rx={6} fill={C.green} />
    </svg>
    <Txt size={56} color={C.navy} style={{letterSpacing: 4}}>KLINIK</Txt>
  </div>
);

/* ===================== Ikon baharu (viewBox 120) ===================== */
export type KIconName =
  | 'person' | 'bp' | 'heart' | 'kidney' | 'salt' | 'scale' | 'couch' | 'cigarette' | 'nosmoke' | 'hourglass' | 'spoon' | 'shoe'
  | 'pill' | 'calendar' | 'truck' | 'phone' | 'laptop' | 'ball' | 'bed' | 'storm' | 'back' | 'stomach' | 'talk' | 'empty'
  | 'warning' | 'virus' | 'saliva' | 'sneeze' | 'palm' | 'sole' | 'mouth' | 'hospital' | 'toy' | 'cup' | 'nocup' | 'bowl'
  | 'zzz' | 'bolt' | 'vomit' | 'bottle' | 'question' | 'smile' | 'clock' | 'school' | 'poop' | 'lungs' | 'drop'
  | 'ambulance' | 'droop' | 'arms' | 'dizzy' | 'xray' | 'baby' | 'mask' | 'sputum' | 'scan' | 'heartbreak'
  | 'chili' | 'burger' | 'coffee' | 'keys' | 'checklist' | 'bell' | 'cart' | 'camera' | 'recovery' | 'reflux'
  | 'soda' | 'sachet' | 'soap' | 'diaper' | 'urine' | 'swell'
  | 'artery' | 'wok' | 'veg' | 'moon' | 'car' | 'sun' | 'photolamp'
  | 'battery' | 'waves' | 'lifejacket' | 'fence' | 'cpr' | 'headache'
  | 'syringe' | 'testkit' | 'cells' | 'uterus' | 'dthermo' | 'rash' | 'drawer' | 'pillbottle' | 'shirt'
  | 'stairs' | 'steak' | 'rbc' | 'spiral' | 'notebook' | 'grape' | 'nuts' | 'backblow' | 'thrust' | 'chest2'
  | 'cane' | 'grabbar' | 'mat' | 'slipper' | 'dumbbell' | 'tv' | 'book' | 'music'
  | 'liver' | 'bloodbag' | 'razor' | 'handshake' | 'raincloud' | 'flood' | 'tooth' | 'toothbrush' | 'candy'
  | 'ribbon' | 'hug' | 'mosquito' | 'shield' | 'ring' | 'smilemask' | 'ear' | 'tap' | 'toothpaste' | 'butter' | 'ice' | 'burnhand' | 'wrap' | 'tablecloth'
  | 'tapemeasure' | 'belly' | 'plate' | 'wallet' | 'coins' | 'card' | 'dice' | 'lotion' | 'clipper' | 'pregnant'
  | 'colon' | 'sausage' | 'stooltube' | 'handwash' | 'door' | 'repeat' | 'toilet' | 'footstool' | 'fruit' | 'star'
  | 'mirror' | 'glucometer' | 'flower' | 'quran' | 'otoscope' | 'cottonbud'
  | 'comb' | 'louse' | 'nit' | 'hotpack' | 'squat' | 'runner' | 'group' | 'bladder' | 'lamp' | 'sweat' | 'wetbed';

export const KIcon: React.FC<{name: KIconName; size?: number; f?: number; text?: string}> = ({name, size = 120, f = 0, text}) => {
  const w = '#fff', nv = C.navy, y = C.yellow;
  const body = (() => {
    switch (name) {
      case 'person':
        return (
          <g>
            <circle cx={60} cy={30} r={22} fill={w} />
            <path d="M 20 114 Q 20 60 60 60 Q 100 60 100 114 Z" fill={w} />
          </g>
        );
      case 'bp': {
        // monitor digital + manset
        return (
          <g>
            <rect x={6} y={10} width={80} height={100} rx={14} fill={w} />
            <rect x={14} y={20} width={64} height={46} rx={6} fill="#1D2B33" />
            <text x={46} y={40} fontFamily={FONT} fontWeight={800} fontSize={18} fill="#7CF29A" textAnchor="middle">{(text ?? '').split('/')[0] || '---'}</text>
            <text x={46} y={60} fontFamily={FONT} fontWeight={800} fontSize={16} fill="#7CF29A" textAnchor="middle">{(text ?? '').split('/')[1] ?? ''}</text>
            <circle cx={30} cy={86} r={9} fill={C.labelPink} />
            <rect x={48} y={80} width={28} height={12} rx={6} fill={C.violet[3]} />
            <path d="M 86 60 Q 110 60 108 86" stroke="#55516A" strokeWidth={6} fill="none" />
            <rect x={96} y={84} width={22} height={34} rx={8} fill={C.violet[1]} />
          </g>
        );
      }
      case 'heart': {
        const b = 1 + 0.08 * Math.abs(Math.sin(f / 4));
        return (
          <g transform={`translate(60 62) scale(${b}) translate(-60 -62)`}>
            <path d="M 60 108 C 20 80 6 58 10 38 C 14 16 42 10 60 32 C 78 10 106 16 110 38 C 114 58 100 80 60 108 Z" fill={RED} />
            <path d="M 30 30 Q 22 40 26 52" stroke="#fff" strokeWidth={6} strokeLinecap="round" fill="none" opacity={0.6} />
          </g>
        );
      }
      case 'kidney':
        return (
          <g>
            <path d="M 70 12 C 106 12 114 52 106 80 C 98 108 64 118 48 98 C 40 86 56 76 52 64 C 48 52 28 50 26 36 C 24 18 46 12 70 12 Z" fill="#C2566E" />
            <path d="M 52 64 Q 66 70 70 60" stroke="#E8B48C" strokeWidth={7} strokeLinecap="round" fill="none" />
            <path d="M 80 30 Q 94 44 90 70" stroke="#E07A93" strokeWidth={6} strokeLinecap="round" fill="none" opacity={0.7} />
          </g>
        );
      case 'salt':
        return (
          <g>
            <path d="M 34 40 L 86 40 L 94 112 L 26 112 Z" fill={w} />
            <path d="M 36 40 Q 36 10 60 10 Q 84 10 84 40 Z" fill="#C9CED8" />
            {[[48, 22], [60, 18], [72, 22], [54, 30], [66, 30]].map(([x, yy], i) => <circle key={i} cx={x} cy={yy} r={3} fill="#55516A" />)}
            <text x={60} y={88} fontFamily={FONT} fontWeight={800} fontSize={30} fill={nv} textAnchor="middle">S</text>
            {[0, 1, 2].map((i) => <rect key={i} x={50 + i * 10} y={0 - ((f + i * 7) % 20)} width={4} height={4} fill={w} opacity={0.0} />)}
          </g>
        );
      case 'scale':
        return (
          <g>
            <rect x={10} y={30} width={100} height={80} rx={18} fill={w} />
            <rect x={30} y={42} width={60} height={30} rx={8} fill="#1D2B33" />
            <path d={`M 60 70 L ${60 + 22 * Math.cos(-Math.PI / 2 + 0.6 + Math.sin(f / 8) * 0.2)} ${70 + 22 * Math.sin(-Math.PI / 2 + 0.6 + Math.sin(f / 8) * 0.2)}`} stroke={RED} strokeWidth={5} strokeLinecap="round" />
            <rect x={22} y={84} width={30} height={18} rx={6} fill="#C9CED8" />
            <rect x={68} y={84} width={30} height={18} rx={6} fill="#C9CED8" />
          </g>
        );
      case 'couch':
        return (
          <g>
            <rect x={14} y={40} width={92} height={44} rx={14} fill={C.violet[3]} />
            <rect x={6} y={60} width={24} height={40} rx={10} fill={C.violet[1]} />
            <rect x={90} y={60} width={24} height={40} rx={10} fill={C.violet[1]} />
            <rect x={24} y={70} width={72} height={26} rx={8} fill={C.violet[1]} />
            <rect x={16} y={98} width={8} height={14} fill="#55516A" /><rect x={96} y={98} width={8} height={14} fill="#55516A" />
          </g>
        );
      case 'cigarette':
        return (
          <g>
            <rect x={10} y={70} width={78} height={18} rx={4} fill={w} />
            <rect x={88} y={70} width={22} height={18} rx={4} fill="#E08A3E" />
            <rect x={6} y={70} width={8} height={18} rx={3} fill="#FF6A3D" />
            <path d={`M 10 62 Q ${0 + Math.sin(f / 6) * 6} 46 12 34 Q ${24 + Math.sin(f / 5) * 6} 22 14 8`} stroke="#C9CED8" strokeWidth={5} fill="none" strokeLinecap="round" opacity={0.8} />
          </g>
        );
      case 'nosmoke':
        return (
          <g>
            <circle cx={60} cy={60} r={52} fill={w} />
            <rect x={22} y={52} width={58} height={16} rx={4} fill="#C9CED8" />
            <rect x={80} y={52} width={18} height={16} rx={4} fill="#E08A3E" />
            <circle cx={60} cy={60} r={46} fill="none" stroke={RED} strokeWidth={10} />
            <path d="M 28 28 L 92 92" stroke={RED} strokeWidth={10} strokeLinecap="round" />
          </g>
        );
      case 'hourglass':
        return (
          <g>
            <rect x={22} y={6} width={76} height={12} rx={5} fill={C.violet[3]} />
            <rect x={22} y={102} width={76} height={12} rx={5} fill={C.violet[3]} />
            <path d="M 30 18 L 90 18 Q 90 46 64 60 Q 90 74 90 102 L 30 102 Q 30 74 56 60 Q 30 46 30 18 Z" fill={w} />
            <path d="M 40 30 L 80 30 Q 76 46 60 56 Q 44 46 40 30 Z" fill={y} />
            <path d="M 36 100 Q 40 84 60 78 Q 80 84 84 100 Z" fill={y} />
          </g>
        );
      case 'spoon':
        return (
          <g>
            <ellipse cx={42} cy={44} rx={30} ry={22} fill="#C9CED8" transform="rotate(-30 42 44)" />
            <ellipse cx={42} cy={44} rx={22} ry={14} fill={w} transform="rotate(-30 42 44)" />
            <path d="M 62 58 L 110 106" stroke="#C9CED8" strokeWidth={12} strokeLinecap="round" />
            {[[34, 40], [44, 44], [40, 50], [50, 38]].map(([x, yy], i) => <rect key={i} x={x} y={yy} width={5} height={5} fill="#B9BED0" />)}
          </g>
        );
      case 'shoe':
        return (
          <g>
            <path d="M 10 70 L 14 34 Q 30 30 40 44 Q 60 60 96 62 Q 114 66 112 86 L 10 86 Z" fill={C.labelPink} />
            <rect x={8} y={84} width={106} height={16} rx={8} fill={w} />
            <path d="M 34 50 L 50 46 M 42 58 L 58 54" stroke={w} strokeWidth={5} strokeLinecap="round" />
          </g>
        );
      case 'pill':
        return (
          <g>
            <g transform="rotate(-35 60 60)">
              <rect x={20} y={42} width={80} height={36} rx={18} fill={w} />
              <path d="M 60 42 L 82 42 A 18 18 0 0 1 82 78 L 60 78 Z" fill={C.labelPink} />
            </g>
            <circle cx={92} cy={96} r={16} fill={y} />
            <path d="M 82 96 L 102 96" stroke="#C99A1F" strokeWidth={4} />
          </g>
        );
      case 'calendar':
        return (
          <g>
            <rect x={10} y={18} width={100} height={92} rx={14} fill={w} />
            <rect x={10} y={18} width={100} height={26} rx={12} fill={C.labelPink} />
            <rect x={30} y={8} width={8} height={20} rx={4} fill={nv} /><rect x={82} y={8} width={8} height={20} rx={4} fill={nv} />
            {new Array(9).fill(0).map((_, i) => (
              <g key={i}>
                <rect x={22 + (i % 3) * 28} y={52 + Math.floor(i / 3) * 18} width={20} height={12} rx={3} fill={i < Math.min(9, Math.floor(f / 4)) ? C.green : '#DAD6EE'} />
              </g>
            ))}
          </g>
        );
      case 'truck':
        return (
          <g>
            <rect x={4} y={30} width={72} height={56} rx={6} fill={C.violet[3]} />
            <path d="M 76 46 L 100 46 L 116 66 L 116 86 L 76 86 Z" fill={C.labelPink} />
            <rect x={84} y={52} width={18} height={14} rx={3} fill="#BFE3FF" />
            <circle cx={26} cy={92} r={13} fill="#2A2733" /><circle cx={26} cy={92} r={5} fill="#C9CED8" />
            <circle cx={96} cy={92} r={13} fill="#2A2733" /><circle cx={96} cy={92} r={5} fill="#C9CED8" />
          </g>
        );
      case 'phone':
        return (
          <g>
            <rect x={30} y={6} width={60} height={108} rx={12} fill="#2A2733" />
            <rect x={36} y={16} width={48} height={84} rx={6} fill={`hsl(${(f * 6) % 360} 70% 62%)`} />
            <rect x={52} y={104} width={16} height={4} rx={2} fill="#55516A" />
            <rect x={42} y={26} width={36} height={8} rx={4} fill="rgba(255,255,255,.6)" />
            <rect x={42} y={42} width={26} height={8} rx={4} fill="rgba(255,255,255,.6)" />
          </g>
        );
      case 'laptop':
        return (
          <g>
            <rect x={18} y={18} width={84} height={60} rx={8} fill="#2A2733" />
            <rect x={24} y={24} width={72} height={48} rx={4} fill="#8DC9F0" />
            {[0, 1, 2].map((i) => <rect key={i} x={30} y={30 + i * 13} width={20 + ((i * 17 + f) % 40)} height={6} rx={3} fill={w} opacity={0.8} />)}
            <path d="M 6 82 L 114 82 L 104 98 L 16 98 Z" fill="#C9CED8" />
          </g>
        );
      case 'ball':
        return (
          <g transform={`rotate(${f * 4} 60 60)`}>
            <circle cx={60} cy={60} r={50} fill={w} />
            <path d="M 60 40 L 79 54 L 72 76 L 48 76 L 41 54 Z" fill={nv} />
            {[0, 1, 2, 3, 4].map((i) => <path key={i} d="M 60 40 L 60 12" stroke={nv} strokeWidth={4} transform={`rotate(${i * 72} 60 60)`} />)}
          </g>
        );
      case 'bed':
        return (
          <g>
            <rect x={8} y={34} width={14} height={76} rx={5} fill="#7A5236" />
            <rect x={14} y={66} width={100} height={26} rx={8} fill={C.violet[3]} />
            <rect x={22} y={52} width={34} height={18} rx={9} fill={w} />
            <path d="M 52 66 Q 70 50 112 58 L 112 70 Z" fill={C.violet[1]} />
            <rect x={104} y={60} width={10} height={50} rx={4} fill="#7A5236" />
          </g>
        );
      case 'storm':
        return (
          <g>
            <circle cx={42} cy={48} r={26} fill="#55516A" /><circle cx={72} cy={40} r={30} fill="#55516A" /><circle cx={92} cy={58} r={20} fill="#55516A" />
            <rect x={24} y={52} width={84} height={26} rx={13} fill="#55516A" />
            <path d="M 62 74 L 48 100 L 62 100 L 54 118 L 80 88 L 66 88 L 76 74 Z" fill={y} opacity={0.6 + 0.4 * Math.abs(Math.sin(f / 3))} />
          </g>
        );
      case 'back':
        return (
          <g>
            <path d="M 34 10 Q 20 60 34 110 L 86 110 Q 100 60 86 10 Z" fill={SKIN} />
            {[0, 1, 2, 3, 4, 5].map((i) => <rect key={i} x={54} y={18 + i * 15} width={12} height={10} rx={4} fill="#E8D8C8" />)}
            <circle cx={60} cy={78} r={16} fill={RED} opacity={0.4 + 0.4 * Math.abs(Math.sin(f / 5))} />
          </g>
        );
      case 'stomach':
        return (
          <g>
            <path d="M 46 10 L 46 32 Q 14 40 18 72 Q 24 108 64 106 Q 104 102 100 66 Q 96 42 70 50 Q 60 54 60 34 L 60 10 Z" fill="#F29CBC" />
            <path d="M 34 70 Q 50 60 66 74 Q 80 86 92 72" stroke="#D2638E" strokeWidth={5} fill="none" strokeLinecap="round" />
            <path d={`M 98 24 l 8 -6 M 104 36 l 10 -2 M 90 16 l 2 -10`} stroke={y} strokeWidth={5} strokeLinecap="round" opacity={0.5 + 0.5 * Math.abs(Math.sin(f / 4))} />
          </g>
        );
      case 'talk':
        return (
          <g>
            <rect x={6} y={14} width={70} height={50} rx={18} fill={w} />
            <path d="M 22 60 L 18 80 L 40 62 Z" fill={w} />
            <rect x={46} y={52} width={68} height={46} rx={18} fill={C.yellow} />
            <path d="M 98 94 L 104 112 L 84 96 Z" fill={C.yellow} />
            {[0, 1, 2].map((i) => <circle key={i} cx={26 + i * 16} cy={39} r={5} fill={nv} opacity={0.4 + 0.6 * Math.abs(Math.sin(f / 5 + i))} />)}
          </g>
        );
      case 'empty':
        return (
          <g>
            <circle cx={60} cy={60} r={46} fill="none" stroke={w} strokeWidth={8} strokeDasharray="14 12" transform={`rotate(${f * 2} 60 60)`} />
            <circle cx={60} cy={60} r={10} fill={w} opacity={0.5} />
          </g>
        );
      case 'warning':
        return (
          <g>
            <path d="M 60 8 L 114 106 L 6 106 Z" fill={y} />
            <rect x={54} y={40} width={12} height={38} rx={6} fill={nv} />
            <circle cx={60} cy={90} r={7} fill={nv} />
          </g>
        );
      case 'virus':
        return (
          <g transform={`rotate(${f * 1.5} 60 60)`}>
            {new Array(8).fill(0).map((_, i) => (
              <g key={i} transform={`rotate(${i * 45} 60 60)`}>
                <rect x={56} y={6} width={8} height={22} fill="#7FD08A" />
                <circle cx={60} cy={8} r={8} fill="#4FB566" />
              </g>
            ))}
            <circle cx={60} cy={60} r={34} fill="#4FB566" />
            <circle cx={48} cy={52} r={7} fill="#2E8A45" /><circle cx={70} cy={66} r={9} fill="#2E8A45" /><circle cx={66} cy={44} r={4} fill="#2E8A45" />
          </g>
        );
      case 'saliva':
      case 'drop':
        return (
          <g>
            <path d="M 60 10 Q 98 60 92 80 Q 86 110 60 110 Q 34 110 28 80 Q 22 60 60 10 Z" fill="#9FD6F7" />
            <path d="M 44 78 Q 44 94 58 98" stroke="#fff" strokeWidth={6} fill="none" strokeLinecap="round" />
          </g>
        );
      case 'sneeze':
        return (
          <g>
            <circle cx={40} cy={60} r={34} fill={SKIN} />
            <path d="M 26 52 L 36 56 M 46 52 L 56 56" stroke="#1E1A24" strokeWidth={4} strokeLinecap="round" />
            <ellipse cx={58} cy={74} rx={8} ry={6} fill="#5B1F3D" />
            {[0, 1, 2, 3, 4, 5].map((i) => {
              const t = ((f + i * 5) % 30) / 30;
              return <circle key={i} cx={70 + t * 46} cy={74 + (i - 2.5) * 8 * t} r={4 - t * 2} fill="#9FD6F7" opacity={1 - t} />;
            })}
          </g>
        );
      case 'palm':
        return (
          <g>
            <rect x={28} y={50} width={62} height={60} rx={24} fill={SKIN} />
            {[0, 1, 2, 3].map((i) => <rect key={i} x={30 + i * 15} y={12 + (i === 0 || i === 3 ? 12 : 0)} width={13} height={50} rx={6.5} fill={SKIN} />)}
            <rect x={84} y={52} width={30} height={13} rx={6.5} fill={SKIN} transform="rotate(-35 84 58)" />
            {[[46, 70], [66, 82], [54, 94], [76, 64], [40, 30], [72, 26]].map(([x, yy], i) => <circle key={i} cx={x} cy={yy} r={5} fill={RED} />)}
          </g>
        );
      case 'sole':
        return (
          <g>
            <path d="M 40 30 Q 34 70 42 100 Q 52 118 70 110 Q 84 100 80 70 Q 78 40 86 30 Q 70 14 40 30 Z" fill={SKIN} />
            {[0, 1, 2, 3, 4].map((i) => <circle key={i} cx={40 + i * 11} cy={20 - (i === 0 ? 4 : 0)} r={i === 0 ? 8 : 6} fill={SKIN} />)}
            {[[54, 48], [66, 64], [52, 86], [70, 92]].map(([x, yy], i) => <circle key={i} cx={x} cy={yy} r={5} fill={RED} />)}
          </g>
        );
      case 'mouth':
        return (
          <g>
            <path d="M 10 60 Q 60 10 110 60 Q 60 112 10 60 Z" fill="#D2638E" />
            <path d="M 20 60 Q 60 30 100 60 Q 60 96 20 60 Z" fill="#7A1F3D" />
            <ellipse cx={60} cy={76} rx={28} ry={10} fill="#F29CBC" />
            {[[42, 52], [74, 58], [60, 80]].map(([x, yy], i) => <circle key={i} cx={x} cy={yy} r={6} fill="#FFF3C4" stroke={RED} strokeWidth={2} />)}
          </g>
        );
      case 'hospital':
        return (
          <g>
            <rect x={14} y={24} width={92} height={88} rx={6} fill={w} />
            <rect x={48} y={34} width={24} height={8} fill={RED} /><rect x={56} y={26} width={8} height={24} fill={RED} />
            {[0, 1, 2].map((i) => <rect key={i} x={22 + i * 28} y={60} width={18} height={14} rx={3} fill="#8DC9F0" />)}
            <rect x={48} y={86} width={24} height={26} rx={3} fill={C.violet[1]} />
          </g>
        );
      case 'toy':
        return (
          <g>
            <rect x={10} y={62} width={46} height={46} rx={8} fill={C.labelPink} />
            <rect x={64} y={62} width={46} height={46} rx={8} fill={C.green} />
            <rect x={36} y={12} width={46} height={46} rx={8} fill={y} />
            <text x={33} y={96} fontFamily={FONT} fontWeight={800} fontSize={30} fill={w} textAnchor="middle">A</text>
            <text x={87} y={96} fontFamily={FONT} fontWeight={800} fontSize={30} fill={w} textAnchor="middle">B</text>
            <text x={59} y={46} fontFamily={FONT} fontWeight={800} fontSize={30} fill={nv} textAnchor="middle">C</text>
          </g>
        );
      case 'cup':
      case 'nocup':
        return (
          <g>
            <path d="M 26 20 L 94 20 L 86 110 L 34 110 Z" fill="rgba(255,255,255,.85)" />
            <path d="M 30 50 L 90 50 L 86 106 L 34 106 Z" fill="#7CC6F2" />
            {name === 'nocup' ? <path d="M 14 14 L 106 106 M 106 14 L 14 106" stroke={RED} strokeWidth={12} strokeLinecap="round" /> : null}
          </g>
        );
      case 'bowl':
        return (
          <g>
            <path d="M 8 56 L 112 56 Q 108 106 60 108 Q 12 106 8 56 Z" fill={w} />
            <ellipse cx={60} cy={56} rx={52} ry={12} fill="#F3E2B8" />
            <path d={`M 40 40 Q 34 26 42 14 M 60 38 Q 54 24 62 10 M 80 40 Q 74 26 82 14`} stroke="#C9CED8" strokeWidth={4} fill="none" strokeLinecap="round" opacity={0.5 + 0.4 * Math.sin(f / 6)} />
            <rect x={70} y={22} width={8} height={40} rx={4} fill="#C9CED8" transform="rotate(30 74 42)" />
          </g>
        );
      case 'zzz':
        return (
          <g>
            {[0, 1, 2].map((i) => (
              <text key={i} x={20 + i * 30} y={100 - i * 30 - (f % 30) * 0.4} fontFamily={FONT} fontWeight={800} fontSize={30 + i * 10} fill={w} opacity={0.5 + i * 0.25}>Z</text>
            ))}
          </g>
        );
      case 'bolt':
        return <path d="M 70 4 L 22 68 L 56 68 L 44 116 L 98 46 L 62 46 Z" fill={y} transform={`translate(${Math.sin(f * 2) * 3} 0)`} />;
      case 'vomit':
        return (
          <g>
            <circle cx={60} cy={54} r={44} fill="#B6E3A8" />
            <path d="M 38 46 L 50 50 M 82 46 L 70 50" stroke="#1E1A24" strokeWidth={5} strokeLinecap="round" />
            <ellipse cx={60} cy={76} rx={14} ry={10} fill="#5B1F3D" />
            <path d="M 52 84 Q 50 104 60 116 Q 70 104 68 84 Z" fill="#9BCB5A" opacity={0.8} />
          </g>
        );
      case 'bottle':
        return (
          <g>
            <rect x={40} y={4} width={40} height={16} rx={6} fill={C.labelPink} />
            <path d="M 44 20 L 76 20 L 76 30 Q 92 38 92 56 L 92 104 Q 92 114 82 114 L 38 114 Q 28 114 28 104 L 28 56 Q 28 38 44 30 Z" fill={w} />
            <path d="M 30 64 L 90 64 L 90 104 Q 90 112 82 112 L 38 112 Q 30 112 30 104 Z" fill="#F7F1E3" />
            {[0, 1, 2].map((i) => <rect key={i} x={70} y={46 + i * 16} width={14} height={4} rx={2} fill={C.violet[3]} />)}
          </g>
        );
      case 'question':
        return (
          <g>
            <circle cx={60} cy={60} r={52} fill={y} />
            <text x={60} y={84} fontFamily={FONT} fontWeight={800} fontSize={70} fill={nv} textAnchor="middle">?</text>
          </g>
        );
      case 'smile':
        return (
          <g>
            <circle cx={60} cy={60} r={52} fill={y} />
            <circle cx={42} cy={48} r={7} fill={nv} /><circle cx={78} cy={48} r={7} fill={nv} />
            <path d="M 34 70 Q 60 96 86 70" stroke={nv} strokeWidth={8} fill="none" strokeLinecap="round" />
          </g>
        );
      case 'clock': {
        const a = (f * 12 * Math.PI) / 180;
        return (
          <g>
            <circle cx={60} cy={60} r={52} fill={w} />
            <circle cx={60} cy={60} r={44} fill="none" stroke={C.violet[3]} strokeWidth={4} />
            <path d={`M 60 60 L ${60 + 30 * Math.sin(a)} ${60 - 30 * Math.cos(a)}`} stroke={nv} strokeWidth={6} strokeLinecap="round" />
            <path d="M 60 60 L 60 34" stroke={RED} strokeWidth={6} strokeLinecap="round" transform="rotate(90 60 60)" />
            <circle cx={60} cy={60} r={6} fill={nv} />
          </g>
        );
      }
      case 'school':
        return (
          <g>
            <path d="M 6 50 L 60 14 L 114 50 Z" fill={C.labelPink} />
            <rect x={14} y={48} width={92} height={62} fill={w} />
            {[0, 1, 2].map((i) => <rect key={i} x={22 + i * 30} y={60} width={16} height={16} rx={3} fill="#8DC9F0" />)}
            <rect x={50} y={84} width={20} height={26} rx={3} fill={C.violet[1]} />
            <path d="M 60 14 L 60 0 L 78 6 L 60 12" fill={y} />
          </g>
        );
      case 'poop':
        return (
          <g>
            <ellipse cx={60} cy={96} rx={48} ry={16} fill="#8A5A3B" />
            <ellipse cx={60} cy={74} rx={38} ry={14} fill="#9C6A47" />
            <ellipse cx={60} cy={54} rx={26} ry={12} fill="#8A5A3B" />
            <path d="M 60 44 Q 76 30 64 18" stroke="#9C6A47" strokeWidth={12} fill="none" strokeLinecap="round" />
          </g>
        );
      case 'ambulance':
        return (
          <g>
            <rect x={4} y={40} width={80} height={52} rx={8} fill={w} />
            <path d="M 84 52 L 102 52 L 116 70 L 116 92 L 84 92 Z" fill={w} />
            <rect x={90} y={58} width={14} height={14} rx={3} fill="#8DC9F0" />
            <rect x={36} y={50} width={14} height={34} fill={RED} /><rect x={26} y={60} width={34} height={14} fill={RED} />
            <rect x={4} y={84} width={112} height={6} fill={RED} />
            <circle cx={28} cy={96} r={12} fill="#2A2733" /><circle cx={92} cy={96} r={12} fill="#2A2733" />
            <rect x={30} y={30} width={22} height={10} rx={4} fill={Math.floor(f / 6) % 2 ? '#4F9BFF' : RED} />
          </g>
        );
      case 'droop':
        return (
          <g>
            <circle cx={60} cy={60} r={50} fill={SKIN} />
            <circle cx={42} cy={48} r={6} fill="#1E1A24" />
            <path d="M 72 52 Q 80 56 88 52" stroke="#1E1A24" strokeWidth={5} strokeLinecap="round" fill="none" />
            <path d="M 34 80 Q 50 84 62 84 Q 78 90 86 98" stroke="#5B1F3D" strokeWidth={6} strokeLinecap="round" fill="none" />
            <path d="M 60 6 L 60 114" stroke={y} strokeWidth={3} strokeDasharray="6 6" opacity={0.8} />
          </g>
        );
      case 'arms':
        return (
          <g>
            <circle cx={60} cy={26} r={16} fill={SKIN} />
            <rect x={44} y={44} width={32} height={50} rx={12} fill={C.violet[3]} />
            <path d="M 46 52 L 14 30" stroke={SKIN} strokeWidth={12} strokeLinecap="round" />
            <path d={`M 74 52 L 104 ${60 + 22 * Math.min(1, f / 30)}`} stroke={SKIN} strokeWidth={12} strokeLinecap="round" />
            <path d="M 50 94 L 46 116 M 70 94 L 74 116" stroke={C.violet[1]} strokeWidth={12} strokeLinecap="round" />
          </g>
        );
      case 'dizzy':
        return (
          <g>
            <circle cx={60} cy={66} r={42} fill={SKIN} />
            <path d="M 36 60 l 12 12 M 48 60 l -12 12 M 72 60 l 12 12 M 84 60 l -12 12" stroke="#1E1A24" strokeWidth={5} strokeLinecap="round" />
            <ellipse cx={60} cy={90} rx={10} ry={6} fill="#5B1F3D" />
            <g transform={`rotate(${f * 6} 60 18)`}>
              {[0, 1, 2].map((i) => <path key={i} d="M 60 18 l 0 -12" stroke={y} strokeWidth={6} strokeLinecap="round" transform={`rotate(${i * 120} 60 18) translate(0 -4)`} />)}
            </g>
          </g>
        );
      case 'xray':
        return (
          <g>
            <rect x={8} y={8} width={104} height={104} rx={10} fill="#1D2B33" />
            <path d="M 56 20 L 56 96 M 64 20 L 64 96" stroke="#C9CED8" strokeWidth={4} />
            {[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M 56 ${34 + i * 12} Q 34 ${30 + i * 12} 22 ${44 + i * 12} M 64 ${34 + i * 12} Q 86 ${30 + i * 12} 98 ${44 + i * 12}`} stroke="#C9CED8" strokeWidth={3} fill="none" opacity={0.8} />)}
            <circle cx={84} cy={44} r={10} fill="#F6C945" opacity={0.35 + 0.35 * Math.abs(Math.sin(f / 6))} />
          </g>
        );
      case 'baby':
        return (
          <g>
            <ellipse cx={60} cy={76} rx={40} ry={34} fill="#F7D6E6" />
            <path d="M 22 80 Q 60 120 98 80" fill="#F29CBC" />
            <circle cx={60} cy={42} r={26} fill={SKIN} />
            <path d="M 50 40 Q 54 36 58 40 M 62 40 Q 66 36 70 40" stroke="#1E1A24" strokeWidth={3} fill="none" strokeLinecap="round" />
            <ellipse cx={60} cy={52} rx={5} ry={3} fill="#D2638E" />
            <path d="M 46 22 Q 60 10 74 22" stroke="#2A1C24" strokeWidth={4} fill="none" />
          </g>
        );
      case 'mask':
        return (
          <g>
            <path d="M 18 44 Q 60 28 102 44 L 98 84 Q 60 104 22 84 Z" fill="#9FD6F7" />
            <path d="M 26 56 Q 60 46 94 56 M 26 68 Q 60 58 94 68" stroke="#6BB4E0" strokeWidth={4} fill="none" />
            <path d="M 18 48 Q 2 56 14 74 M 102 48 Q 118 56 106 74" stroke={w} strokeWidth={4} fill="none" />
          </g>
        );
      case 'sputum':
        return (
          <g>
            <rect x={34} y={10} width={52} height={16} rx={5} fill={C.labelPink} />
            <path d="M 36 26 L 84 26 L 80 108 Q 60 116 40 108 Z" fill="rgba(255,255,255,.9)" />
            <ellipse cx={60} cy={92} rx={16} ry={8} fill="#E8D78C" />
            <rect x={44} y={46} width={32} height={18} rx={3} fill={C.violet[3]} />
          </g>
        );
      case 'scan':
        return (
          <g>
            <rect x={6} y={14} width={108} height={92} rx={12} fill="#1D2B33" />
            <ellipse cx={60} cy={60} rx={34} ry={38} fill="#55607A" />
            <path d="M 60 24 L 60 96" stroke="#1D2B33" strokeWidth={3} />
            <circle cx={44} cy={52} r={12} fill={RED} opacity={0.4 + 0.4 * Math.abs(Math.sin(f / 5))} />
            <rect x={6} y={14 + ((f * 3) % 92)} width={108} height={4} fill="#7CF29A" opacity={0.6} />
          </g>
        );
      case 'heartbreak':
        return (
          <g>
            <path d="M 60 108 C 20 80 6 58 10 38 C 14 16 42 10 60 32 L 52 54 L 66 68 L 56 88 Z" fill={RED} />
            <path d="M 62 32 C 78 10 106 16 110 38 C 114 58 100 80 64 106 L 72 86 L 62 68 L 74 52 Z" fill={RED} transform={`translate(${4 + Math.min(6, f / 4)} 0)`} />
          </g>
        );
      case 'chili':
        return (
          <g>
            <path d="M 30 30 Q 20 70 50 100 Q 70 116 96 106 Q 70 96 60 70 Q 52 46 44 30 Z" fill={RED} />
            <path d="M 34 30 Q 30 14 44 8 M 34 30 Q 40 24 46 30" stroke={LEAF} strokeWidth={7} fill="none" strokeLinecap="round" />
            <path d="M 40 44 Q 36 64 48 82" stroke="#fff" strokeWidth={5} fill="none" strokeLinecap="round" opacity={0.5} />
          </g>
        );
      case 'burger':
        return (
          <g>
            <path d="M 14 56 Q 14 20 60 20 Q 106 20 106 56 Z" fill="#E0A04A" />
            {[[40, 34], [60, 30], [78, 36]].map(([x, yy], i) => <ellipse key={i} cx={x} cy={yy} rx={4} ry={2.5} fill="#FFF3C4" />)}
            <rect x={10} y={56} width={100} height={10} rx={5} fill={LEAF} />
            <rect x={12} y={66} width={96} height={16} rx={6} fill="#7A3E22" />
            <path d="M 12 82 L 108 82 L 100 90 L 20 90 Z" fill={y} />
            <path d="M 14 90 L 106 90 Q 106 106 60 106 Q 14 106 14 90 Z" fill="#E0A04A" />
          </g>
        );
      case 'coffee':
        return (
          <g>
            <path d="M 20 44 L 90 44 L 82 108 L 28 108 Z" fill={w} />
            <path d="M 90 56 Q 112 56 108 76 Q 104 92 86 90" stroke={w} strokeWidth={8} fill="none" />
            <ellipse cx={55} cy={46} rx={34} ry={6} fill="#6B4226" />
            {[0, 1, 2].map((i) => <path key={i} d={`M ${40 + i * 15} 34 Q ${34 + i * 15} 22 ${42 + i * 15} 10`} stroke="#C9CED8" strokeWidth={4} fill="none" strokeLinecap="round" opacity={0.4 + 0.4 * Math.abs(Math.sin(f / 6 + i))} />)}
          </g>
        );
      case 'keys':
        return (
          <g transform={`rotate(${Math.sin(f / 5) * 10} 40 30)`}>
            <circle cx={40} cy={30} r={16} fill="none" stroke="#C9CED8" strokeWidth={6} />
            <rect x={36} y={44} width={10} height={60} rx={4} fill={y} />
            <rect x={46} y={80} width={14} height={8} fill={y} /><rect x={46} y={94} width={10} height={8} fill={y} />
            <rect x={60} y={40} width={10} height={50} rx={4} fill="#C9CED8" transform="rotate(-30 40 30)" />
          </g>
        );
      case 'checklist':
        return (
          <g>
            <rect x={18} y={10} width={84} height={104} rx={10} fill={w} />
            <rect x={42} y={4} width={36} height={14} rx={6} fill={C.violet[3]} />
            {[0, 1, 2].map((i) => (
              <g key={i}>
                <rect x={28} y={32 + i * 26} width={16} height={16} rx={4} fill={i < Math.min(3, Math.floor(f / 10)) ? C.green : '#DAD6EE'} />
                <rect x={52} y={36 + i * 26} width={40} height={8} rx={4} fill="#C9CED8" />
              </g>
            ))}
          </g>
        );
      case 'bell':
        return (
          <g transform={`rotate(${Math.sin(f / 2) * 12} 60 20)`}>
            <path d="M 60 14 Q 92 14 92 56 L 92 80 L 102 92 L 18 92 L 28 80 L 28 56 Q 28 14 60 14 Z" fill={y} />
            <circle cx={60} cy={102} r={10} fill={y} />
            <circle cx={92} cy={24} r={12} fill={RED} />
          </g>
        );
      case 'cart':
        return (
          <g>
            <path d="M 6 20 L 24 20 L 38 80 L 96 80 L 108 36 L 30 36" stroke={w} strokeWidth={7} fill="none" strokeLinejoin="round" />
            <rect x={40} y={40} width={22} height={34} fill={C.labelPink} /><rect x={66} y={46} width={30} height={28} fill={C.green} />
            <circle cx={46} cy={98} r={9} fill={w} /><circle cx={88} cy={98} r={9} fill={w} />
          </g>
        );
      case 'camera':
        return (
          <g>
            <rect x={8} y={34} width={80} height={60} rx={12} fill={w} />
            <path d="M 88 52 L 114 38 L 114 90 L 88 76 Z" fill={w} />
            <circle cx={48} cy={64} r={18} fill={C.violet[1]} /><circle cx={48} cy={64} r={8} fill="#1D2B33" />
            <circle cx={22} cy={46} r={6} fill={Math.floor(f / 10) % 2 ? RED : '#7A1F3D'} />
          </g>
        );
      case 'recovery':
        return (
          <g>
            <rect x={4} y={92} width={112} height={10} rx={5} fill={C.violet[3]} />
            <circle cx={24} cy={70} r={16} fill={SKIN} />
            <path d="M 40 70 Q 70 58 96 74 L 96 90 L 40 90 Z" fill="#7FC4F2" />
            <path d="M 50 72 L 40 50" stroke={SKIN} strokeWidth={9} strokeLinecap="round" />
            <path d="M 90 88 L 104 70" stroke="#5B6B8C" strokeWidth={10} strokeLinecap="round" />
            <path d="M 18 66 L 26 68" stroke="#1E1A24" strokeWidth={3} strokeLinecap="round" />
          </g>
        );
      case 'reflux': {
        const up = (f % 40) / 40;
        return (
          <g>
            <rect x={50} y={4} width={20} height={64} rx={10} fill="#F2B3C6" />
            <path d="M 46 62 Q 14 70 20 94 Q 30 116 64 112 Q 104 106 100 78 Q 96 58 70 62 Z" fill="#F29CBC" />
            <path d="M 30 92 Q 60 100 92 86 L 92 100 Q 60 114 30 104 Z" fill="#B6E36A" opacity={0.85} />
            {[0, 1, 2].map((i) => {
              const t = (up + i / 3) % 1;
              return <circle key={i} cx={60} cy={64 - t * 56} r={6 - t * 2} fill="#B6E36A" opacity={1 - t * 0.6} />;
            })}
          </g>
        );
      }
      case 'soda':
        return (
          <g>
            <rect x={30} y={14} width={60} height={98} rx={12} fill={RED} />
            <rect x={36} y={8} width={48} height={10} rx={5} fill="#C9CED8" />
            <rect x={30} y={44} width={60} height={30} fill="#fff" />
            <text x={60} y={66} fontFamily={FONT} fontWeight={800} fontSize={18} fill={RED} textAnchor="middle">FIZZ</text>
            {[0, 1, 2, 3].map((i) => { const t = ((f + i * 9) % 36) / 36; return <circle key={i} cx={44 + i * 10} cy={10 - t * 24} r={3 + (i % 2)} fill="#fff" opacity={1 - t} />; })}
          </g>
        );
      case 'sachet':
        return (
          <g>
            <path d="M 22 10 L 98 10 L 98 110 L 22 110 Z" fill="#fff" />
            <path d="M 22 10 L 98 10 L 98 22 L 22 22 Z" fill={C.green} />
            {[0, 1, 2, 3, 4, 5].map((i) => <path key={i} d={`M ${26 + i * 12} 22 l 6 6 l 6 -6`} stroke={C.green} strokeWidth={3} fill="none" />)}
            <text x={60} y={72} fontFamily={FONT} fontWeight={800} fontSize={30} fill={nv} textAnchor="middle">ORS</text>
            <rect x={34} y={84} width={52} height={8} rx={4} fill="#9FD6F7" />
          </g>
        );
      case 'soap':
        return (
          <g>
            <rect x={14} y={50} width={92} height={54} rx={20} fill="#F7B2CF" />
            <rect x={24} y={58} width={50} height={10} rx={5} fill="#fff" opacity={0.6} />
            {[[30, 34, 12], [58, 22, 16], [88, 34, 10], [74, 8, 8]].map(([x, yy, r], i) => (
              <circle key={i} cx={x} cy={yy - ((f + i * 6) % 30) * 0.3} r={r} fill="rgba(255,255,255,.35)" stroke="#fff" strokeWidth={3} />
            ))}
          </g>
        );
      case 'diaper':
        return (
          <g>
            <path d="M 10 30 L 110 30 L 104 62 Q 80 70 72 104 L 48 104 Q 40 70 16 62 Z" fill="#fff" />
            <rect x={10} y={30} width={100} height={12} rx={4} fill="#9FD6F7" />
            <circle cx={22} cy={50} r={6} fill={y} /><circle cx={98} cy={50} r={6} fill={y} />
          </g>
        );
      case 'urine':
        return (
          <g>
            <rect x={28} y={14} width={64} height={14} rx={5} fill="#C9CED8" />
            <path d="M 32 28 L 88 28 L 84 110 L 36 110 Z" fill="rgba(255,255,255,.85)" />
            <path d="M 34 58 L 86 58 L 84 108 L 36 108 Z" fill="#F6D54A" />
            <rect x={64} y={36} width={16} height={6} rx={3} fill={C.violet[3]} />
          </g>
        );
      case 'swell': {
        const b = 1 + 0.06 * Math.abs(Math.sin(f / 6));
        return (
          <g>
            <path d="M 40 4 L 72 4 L 74 60" fill="none" />
            <rect x={42} y={4} width={30} height={60} fill={SKIN} />
            <g transform={`translate(60 82) scale(${b}) translate(-60 -82)`}>
              <path d="M 34 52 Q 30 82 40 100 Q 50 114 96 112 Q 114 110 110 96 Q 104 86 82 82 Q 78 60 80 52 Z" fill={SKIN} />
            </g>
            <path d="M 50 84 q 6 4 12 0 M 50 94 q 6 4 12 0" stroke="#C69270" strokeWidth={4} fill="none" strokeLinecap="round" />
          </g>
        );
      }
      case 'artery': {
        const k = Math.min(1, Math.max(0, f / 90));
        return (
          <g>
            <rect x={4} y={30} width={112} height={60} rx={30} fill="#E07A93" />
            <rect x={4} y={40} width={112} height={40} rx={20} fill="#8C1C3A" />
            <path d={`M 40 40 Q 60 ${40 + 18 * k} 80 40 Z`} fill={y} />
            <path d={`M 50 80 Q 66 ${80 - 12 * k} 84 80 Z`} fill={y} />
            {[0, 1, 2].map((i) => <circle key={i} cx={((f * 2 + i * 40) % 120)} cy={60} r={5} fill="#E8475F" />)}
          </g>
        );
      }
      case 'wok':
        return (
          <g>
            <path d="M 8 56 L 96 56 Q 92 96 52 98 Q 12 96 8 56 Z" fill="#3A3550" />
            <rect x={94} y={52} width={24} height={9} rx={4} fill="#7A5230" />
            {[[30, 50], [52, 46], [72, 50]].map(([x, yy], i) => <ellipse key={i} cx={x} cy={yy} rx={10} ry={6} fill="#E7A63B" />)}
            {[0, 1, 2, 3].map((i) => { const t = ((f + i * 7) % 28) / 28; return <circle key={i} cx={24 + i * 18} cy={40 - t * 30} r={3} fill="#fff" opacity={1 - t} />; })}
          </g>
        );
      case 'veg':
        return (
          <g>
            <path d="M 60 112 Q 20 90 24 54 Q 40 64 60 100 Z" fill="#3FAF6E" />
            <path d="M 60 112 Q 100 90 96 54 Q 80 64 60 100 Z" fill="#2E8C55" />
            <path d="M 60 112 Q 50 60 60 12 Q 70 60 60 112 Z" fill="#5CC985" />
            <path d="M 60 104 L 60 30" stroke="#E8F7EE" strokeWidth={3} />
          </g>
        );
      case 'moon':
        return (
          <g>
            <path d="M 78 10 A 50 50 0 1 0 110 78 A 40 40 0 1 1 78 10 Z" fill={y} />
            {[[20, 22], [100, 30], [30, 100]].map(([x, yy], i) => <circle key={i} cx={x} cy={yy} r={3 + (i % 2)} fill="#fff" opacity={0.5 + 0.5 * Math.abs(Math.sin(f / 8 + i))} />)}
          </g>
        );
      case 'car':
        return (
          <g>
            <path d="M 10 76 L 18 50 Q 22 40 34 40 L 84 40 Q 96 40 102 50 L 112 76 Z" fill={C.labelPink} />
            <rect x={6} y={70} width={110} height={22} rx={8} fill={C.labelPink} />
            <path d="M 30 48 L 56 48 L 56 66 L 24 66 Z M 62 48 L 90 48 L 96 66 L 62 66 Z" fill="#9FD6F7" />
            <circle cx={32} cy={94} r={12} fill="#1D2B33" /><circle cx={90} cy={94} r={12} fill="#1D2B33" />
          </g>
        );
      case 'sun':
        return (
          <g transform={`rotate(${f * 1.5} 60 60)`}>
            {Array.from({length: 10}).map((_, i) => <rect key={i} x={57} y={2} width={6} height={18} rx={3} fill="#F7A23B" transform={`rotate(${i * 36} 60 60)`} />)}
            <circle cx={60} cy={60} r={30} fill={y} />
          </g>
        );
      case 'photolamp':
        return (
          <g>
            <rect x={14} y={8} width={92} height={22} rx={8} fill="#DDE3F0" />
            {[0, 1, 2, 3].map((i) => <rect key={i} x={22 + i * 20} y={14} width={14} height={10} rx={3} fill="#4FA3FF" />)}
            <path d="M 18 30 L 4 96 L 116 96 L 102 30 Z" fill="#4FA3FF" opacity={0.25 + 0.1 * Math.sin(f / 5)} />
            <rect x={6} y={96} width={108} height={14} rx={6} fill="#fff" />
          </g>
        );
      case 'battery': {
        const lvl = Math.max(0, Math.min(1, text ? Number(text) / 100 : 0.15));
        const col = lvl < 0.25 ? RED : lvl < 0.6 ? y : C.green;
        return (
          <g>
            <rect x={8} y={30} width={96} height={60} rx={12} fill="none" stroke={w} strokeWidth={8} />
            <rect x={104} y={48} width={10} height={24} rx={4} fill={w} />
            <rect x={18} y={40} width={76 * lvl} height={40} rx={6} fill={col} opacity={lvl < 0.25 ? 0.6 + 0.4 * Math.abs(Math.sin(f / 5)) : 1} />
          </g>
        );
      }
      case 'waves':
        return (
          <g>
            {[0, 1, 2].map((i) => (
              <path key={i} d={`M 0 ${40 + i * 28} q 15 -12 30 0 t 30 0 t 30 0 t 30 0`} transform={`translate(${-((f * 1.5 + i * 10) % 30)} 0)`} stroke={i === 0 ? '#9FD6F7' : WATER} strokeWidth={9} fill="none" strokeLinecap="round" />
            ))}
          </g>
        );
      case 'lifejacket':
        return (
          <g>
            <path d="M 30 14 L 50 14 Q 60 30 70 14 L 90 14 L 104 40 L 98 110 L 22 110 L 16 40 Z" fill="#F7A23B" />
            <path d="M 50 14 Q 60 34 70 14 L 70 110 L 50 110 Z" fill="#E0812A" />
            {[52, 76].map((yy) => <rect key={yy} x={22} y={yy} width={76} height={8} fill="#E8EDF5" />)}
            {[56, 80].map((yy) => <rect key={yy} x={56} y={yy - 4} width={8} height={16} rx={2} fill="#1D2B33" />)}
          </g>
        );
      case 'fence':
        return (
          <g>
            <rect x={6} y={44} width={108} height={10} rx={3} fill="#C98C64" />
            <rect x={6} y={84} width={108} height={10} rx={3} fill="#C98C64" />
            {[12, 38, 64, 90].map((x) => <path key={x} d={`M ${x} 112 L ${x} 30 L ${x + 9} 18 L ${x + 18} 30 L ${x + 18} 112 Z`} fill="#E8B48C" />)}
          </g>
        );
      case 'cpr': {
        const push = Math.abs(Math.sin(f / 3)) * 6;
        return (
          <g>
            <rect x={4} y={86} width={112} height={12} rx={6} fill={C.violet[3]} />
            <circle cx={22} cy={74} r={14} fill={SKIN} />
            <rect x={36} y={66} width={70} height={22} rx={10} fill="#7FC4F2" />
            <g transform={`translate(0 ${push})`}>
              <rect x={54} y={22} width={12} height={46} rx={6} fill={SKIN} />
              <rect x={68} y={22} width={12} height={46} rx={6} fill={SKIN} />
              <ellipse cx={67} cy={66} rx={16} ry={7} fill={SKIN} />
            </g>
          </g>
        );
      }
      case 'headache':
        return (
          <g>
            <circle cx={60} cy={64} r={40} fill={SKIN} />
            <path d="M 24 50 Q 30 18 60 18 Q 92 18 98 50 Q 86 34 60 34 Q 36 34 24 50 Z" fill="#2A1C24" />
            <path d="M 42 66 L 52 62 M 78 66 L 68 62" stroke="#1E1A24" strokeWidth={5} strokeLinecap="round" />
            <path d="M 48 86 Q 60 78 72 86" stroke="#1E1A24" strokeWidth={5} fill="none" strokeLinecap="round" />
            {[[14, 20], [96, 14], [104, 44]].map(([x, yy], i) => (
              <path key={i} d={`M ${x} ${yy} l -6 12 l 8 0 l -6 12`} stroke={RED} strokeWidth={5} fill="none" strokeLinejoin="round" opacity={0.4 + 0.6 * Math.abs(Math.sin(f / 4 + i))} />
            ))}
          </g>
        );
      case 'syringe':
        return (
          <g transform="rotate(-40 60 60)">
            <rect x={50} y={4} width={20} height={8} rx={3} fill={w} />
            <rect x={57} y={10} width={6} height={18} fill={w} />
            <rect x={36} y={26} width={48} height={8} rx={4} fill={w} />
            <rect x={42} y={34} width={36} height={58} rx={6} fill="#E8F4FF" stroke={w} strokeWidth={4} />
            <rect x={46} y={58} width={28} height={30} rx={3} fill="#4FA3FF" opacity={0.85} />
            {[44, 54, 64, 74].map((yy) => <rect key={yy} x={42} y={yy} width={12} height={3} fill={C.violet[3]} />)}
            <rect x={56} y={92} width={8} height={10} fill={w} />
            <path d="M 59 102 L 61 102 L 60 118 Z" fill="#C9D4E5" stroke="#C9D4E5" strokeWidth={2} />
          </g>
        );
      case 'testkit':
        return (
          <g>
            <g transform="rotate(14 74 62)">
              <rect x={62} y={10} width={26} height={16} rx={4} fill={C.labelPink} />
              <path d="M 64 26 L 86 26 L 86 96 Q 86 110 75 110 Q 64 110 64 96 Z" fill={w} />
              <path d="M 64 70 L 86 70 L 86 96 Q 86 110 75 110 Q 64 110 64 96 Z" fill="#BFE3F7" />
              <rect x={64} y={40} width={22} height={18} fill="#E8EDF5" />
            </g>
            <g transform={`rotate(${-28 + 4 * Math.sin(f / 6)} 30 104)`}>
              <rect x={27} y={18} width={6} height={88} rx={3} fill="#F7F1E3" />
              <ellipse cx={30} cy={16} rx={9} ry={13} fill={w} />
            </g>
          </g>
        );
      case 'cells': {
        const bad = 0.55 + 0.45 * Math.abs(Math.sin(f / 6));
        return (
          <g>
            {[[30, 34], [70, 26], [100, 56], [26, 80], [90, 96]].map(([cx, cy], i) => (
              <g key={i}><circle cx={cx} cy={cy} r={20} fill="#F7D6E6" /><circle cx={cx + 2} cy={cy - 2} r={7} fill="#D2638E" /></g>
            ))}
            <path d="M 46 52 Q 62 40 76 54 Q 88 68 72 82 Q 58 92 46 80 Q 36 66 46 52 Z" fill={y} opacity={bad} />
            <circle cx={58} cy={64} r={8} fill={RED} /><circle cx={68} cy={74} r={5} fill={RED} />
          </g>
        );
      }
      case 'uterus':
        return (
          <g>
            <path d="M 10 30 Q 12 18 24 22 Q 34 26 40 34 L 80 34 Q 86 26 96 22 Q 108 18 110 30" stroke="#F29CBC" strokeWidth={8} fill="none" strokeLinecap="round" />
            <circle cx={10} cy={36} r={8} fill="#F7B6CE" /><circle cx={110} cy={36} r={8} fill="#F7B6CE" />
            <path d="M 36 32 Q 60 26 84 32 Q 86 64 70 78 L 70 92 L 50 92 L 50 78 Q 34 64 36 32 Z" fill="#F29CBC" />
            <path d="M 46 40 Q 60 36 74 40 Q 74 60 62 70 L 58 70 Q 46 60 46 40 Z" fill="#D2638E" />
            <rect x={48} y={88} width={24} height={20} rx={8} fill={y} opacity={0.6 + 0.4 * Math.abs(Math.sin(f / 6))} />
            <rect x={54} y={104} width={12} height={14} rx={4} fill="#F29CBC" />
          </g>
        );
      case 'dthermo': {
        const hot = text ? Number(text) >= 38 : true;
        return (
          <g transform="rotate(-30 60 60)">
            <rect x={44} y={4} width={32} height={86} rx={14} fill={w} />
            <rect x={49} y={14} width={22} height={34} rx={4} fill={hot ? '#FFE3E8' : '#E3F7EA'} />
            <text x={60} y={36} fontSize={13} fontFamily="Montserrat, sans-serif" fontWeight={900} textAnchor="middle" fill={hot ? RED : C.green} transform="rotate(90 60 32)">{text ?? '39.0'}</text>
            <circle cx={60} cy={62} r={6} fill="#4FA3FF" />
            <rect x={56} y={88} width={8} height={26} rx={4} fill="#C9D4E5" />
            <circle cx={60} cy={114} r={5} fill="#C9D4E5" />
          </g>
        );
      }
      case 'rash':
        return (
          <g>
            <path d="M 8 30 Q 60 16 112 30 L 112 112 L 8 112 Z" fill={SKIN} />
            {[[28, 52], [52, 44], [80, 54], [36, 82], [66, 74], [92, 88], [50, 100]].map(([cx, cy], i) => <circle key={i} cx={cx} cy={cy} r={6} fill="#B8324B" />)}
            <g transform={`translate(${4 * Math.sin(f / 8)} 0)`}>
              <circle cx={64} cy={70} r={30} fill="#DFF3FF" opacity={0.55} stroke={w} strokeWidth={6} />
            </g>
          </g>
        );
      case 'drawer': {
        const open = Math.max(0, Math.min(1, text ? Number(text) : 1));
        return (
          <g>
            <rect x={8} y={20} width={104} height={92} rx={8} fill="#C98C64" />
            <rect x={16} y={70} width={88} height={34} rx={4} fill="#A8714D" />
            <g transform={`translate(0 ${-34 * (1 - open)})`} opacity={open > 0.05 ? 1 : 0}>
              <rect x={14} y={30} width={92} height={36} rx={4} fill="#E8B48C" />
              <rect x={30} y={36} width={22} height={16} rx={3} fill={w} />
              <rect x={30} y={36} width={22} height={6} rx={3} fill={C.labelPink} />
            </g>
            <rect x={48} y={82} width={24} height={8} rx={4} fill="#6B442C" />
          </g>
        );
      }
      case 'pillbottle':
        return (
          <g>
            <rect x={32} y={8} width={56} height={20} rx={6} fill={C.labelPink} />
            <rect x={28} y={28} width={64} height={84} rx={12} fill="#F7A23B" opacity={0.9} />
            <rect x={34} y={50} width={52} height={36} rx={4} fill={w} />
            <path d="M 42 62 L 78 62 M 42 74 L 66 74" stroke={C.violet[3]} strokeWidth={5} strokeLinecap="round" />
          </g>
        );
      case 'shirt':
        return (
          <g>
            <path d="M 40 14 Q 60 28 80 14 L 112 34 L 98 56 L 88 50 L 88 110 L 32 110 L 32 50 L 22 56 L 8 34 Z" fill="#BFE3F7" />
            <path d="M 40 14 Q 60 28 80 14" stroke={w} strokeWidth={6} fill="none" />
            {[50, 72, 94].map((yy) => <path key={yy} d={`M 40 ${yy} q 10 -6 20 0 t 20 0`} stroke={w} strokeWidth={4} fill="none" opacity={0.7} />)}
          </g>
        );
      case 'stairs':
        return (
          <g>
            <path d="M 6 112 L 6 92 L 30 92 L 30 70 L 54 70 L 54 48 L 78 48 L 78 26 L 102 26 L 102 112 Z" fill="#C9D4E5" />
            <path d="M 6 92 L 30 92 L 30 70 L 54 70 L 54 48 L 78 48 L 78 26 L 102 26" stroke={w} strokeWidth={5} fill="none" strokeLinejoin="round" />
            <path d="M 104 8 l 8 -6 M 108 20 l 10 0" stroke={y} strokeWidth={5} strokeLinecap="round" opacity={0.5 + 0.5 * Math.abs(Math.sin(f / 4))} />
          </g>
        );
      case 'steak':
        return (
          <g>
            <path d="M 18 40 Q 30 14 66 20 Q 104 26 104 58 Q 104 92 66 98 Q 26 104 16 76 Q 10 58 18 40 Z" fill="#C2414F" />
            <path d="M 30 44 Q 40 30 64 32 Q 90 36 90 58 Q 88 80 62 84 Q 36 86 30 70 Z" fill="#E0606E" />
            <circle cx={58} cy={58} r={9} fill="#F7E3E6" />
            <path d="M 40 56 Q 50 48 60 60 M 66 70 Q 76 62 84 72" stroke="#F7C1C8" strokeWidth={4} fill="none" strokeLinecap="round" />
          </g>
        );
      case 'rbc': {
        const n = Math.max(1, Math.min(5, text ? Number(text) : 5));
        const pos = [[34, 40], [80, 36], [56, 70], [26, 90], [90, 86]];
        return (
          <g>
            {pos.map(([cx, cy], i) => (
              <g key={i} opacity={i < n ? 1 : 0.15} transform={`translate(0 ${Math.sin(f / 8 + i) * 3})`}>
                <ellipse cx={cx} cy={cy} rx={22} ry={18} fill={RED} />
                <ellipse cx={cx} cy={cy} rx={10} ry={7} fill="#A8303F" />
              </g>
            ))}
          </g>
        );
      }
      case 'spiral': {
        const r = (f * 3) % 360;
        return (
          <g transform={`rotate(${r} 60 60)`}>
            <path d="M 60 60 m 0 -6 a 6 6 0 1 1 -6 6 a 12 12 0 1 1 12 12 a 20 20 0 1 1 -20 -20 a 30 30 0 1 1 30 30 a 42 42 0 1 1 -42 -42" stroke={C.violet[4]} strokeWidth={7} fill="none" strokeLinecap="round" />
          </g>
        );
      }
      case 'notebook':
        return (
          <g>
            <rect x={22} y={10} width={80} height={102} rx={8} fill={w} />
            <rect x={22} y={10} width={16} height={102} rx={6} fill={C.labelPink} />
            {[34, 52, 70, 88].map((yy, i) => <rect key={yy} x={46} y={yy} width={i === 3 ? 26 : 46} height={6} rx={3} fill="#C9D4E5" />)}
            <g transform={`translate(${Math.sin(f / 5) * 4} 0) rotate(35 96 70)`}>
              <rect x={90} y={30} width={10} height={60} rx={3} fill={y} />
              <path d="M 90 90 L 100 90 L 95 102 Z" fill="#E8B48C" />
            </g>
          </g>
        );
      case 'grape':
        return (
          <g>
            <path d="M 60 16 Q 64 6 76 4" stroke="#6B442C" strokeWidth={5} fill="none" strokeLinecap="round" />
            <path d="M 62 14 Q 80 8 88 20 Q 74 24 62 14 Z" fill={C.green} />
            {[[48, 34], [72, 34], [36, 56], [60, 56], [84, 56], [48, 78], [72, 78], [60, 100]].map(([cx, cy], i) => (
              <g key={i}><circle cx={cx} cy={cy} r={14} fill="#8E5BC6" /><circle cx={cx - 4} cy={cy - 5} r={4} fill="#fff" opacity={0.5} /></g>
            ))}
          </g>
        );
      case 'nuts':
        return (
          <g>
            {[[36, 50, -20], [76, 44, 15], [52, 84, 40], [88, 86, -10]].map(([cx, cy, r], i) => (
              <g key={i} transform={`rotate(${r} ${cx} ${cy})`}>
                <ellipse cx={cx} cy={cy} rx={20} ry={14} fill="#D9A05B" />
                <path d={`M ${cx - 12} ${cy} Q ${cx} ${cy - 6} ${cx + 12} ${cy}`} stroke="#A8713A" strokeWidth={3} fill="none" />
              </g>
            ))}
          </g>
        );
      case 'backblow': {
        const hit = Math.abs(Math.sin(f / 3));
        return (
          <g>
            <path d="M 20 70 Q 40 50 80 58 L 96 66 Q 100 78 88 82 L 30 86 Q 14 84 20 70 Z" fill="#F29CBC" />
            <circle cx={100} cy={72} r={14} fill={SKIN} />
            <path d="M 8 98 L 112 98" stroke="#C98C64" strokeWidth={8} strokeLinecap="round" />
            <g transform={`translate(0 ${-14 * hit})`}>
              <ellipse cx={54} cy={44} rx={16} ry={10} fill={SKIN} />
              <rect x={50} y={8} width={12} height={34} rx={6} fill={SKIN} />
            </g>
            <path d="M 40 38 l -10 -6 M 70 36 l 10 -6" stroke={y} strokeWidth={4} strokeLinecap="round" opacity={1 - hit} />
          </g>
        );
      }
      case 'thrust': {
        const push = Math.abs(Math.sin(f / 3)) * 6;
        return (
          <g>
            <circle cx={56} cy={22} r={14} fill={SKIN} />
            <rect x={38} y={36} width={36} height={50} rx={14} fill="#F29CBC" />
            <rect x={42} y={84} width={12} height={30} rx={6} fill="#4F79C7" />
            <rect x={58} y={84} width={12} height={30} rx={6} fill="#4F79C7" />
            <g transform={`translate(${-push} ${-push / 2})`}>
              <path d="M 112 50 Q 90 54 72 66" stroke="#C9926A" strokeWidth={12} fill="none" strokeLinecap="round" />
              <circle cx={70} cy={66} r={10} fill="#C9926A" />
            </g>
            <path d="M 60 62 l -10 -8 M 62 74 l -12 2" stroke={y} strokeWidth={4} strokeLinecap="round" />
          </g>
        );
      }
      case 'chest2': {
        const push = Math.abs(Math.sin(f / 3)) * 5;
        return (
          <g>
            <rect x={6} y={92} width={108} height={10} rx={5} fill={C.violet[3]} />
            <circle cx={28} cy={74} r={16} fill={SKIN} />
            <rect x={42} y={64} width={56} height={26} rx={12} fill="#F7D6E6" />
            <g transform={`translate(0 ${push})`}>
              <rect x={62} y={30} width={8} height={36} rx={4} fill="#C9926A" />
              <rect x={72} y={30} width={8} height={36} rx={4} fill="#C9926A" />
              <rect x={56} y={10} width={30} height={24} rx={10} fill="#C9926A" />
            </g>
          </g>
        );
      }
      case 'cane':
        return (
          <g>
            <path d="M 70 112 L 70 30 Q 70 10 52 10 Q 36 10 36 26" stroke="#A8714D" strokeWidth={10} fill="none" strokeLinecap="round" />
            <rect x={62} y={104} width={16} height={10} rx={4} fill="#2A1C24" />
          </g>
        );
      case 'grabbar':
        return (
          <g>
            <rect x={8} y={8} width={104} height={104} rx={10} fill="#DFF3FF" />
            {[0, 1, 2].map((i) => <path key={i} d={`M 8 ${40 + i * 30} L 112 ${40 + i * 30} M ${40 + i * 30} 8 L ${40 + i * 30} 112`} stroke="#B8D8EE" strokeWidth={2} />)}
            <rect x={20} y={50} width={80} height={14} rx={7} fill="#C9D4E5" stroke={w} strokeWidth={3} />
            <rect x={14} y={44} width={12} height={26} rx={4} fill="#9AA8BF" />
            <rect x={94} y={44} width={12} height={26} rx={4} fill="#9AA8BF" />
          </g>
        );
      case 'mat':
        return (
          <g>
            <rect x={10} y={40} width={100} height={60} rx={14} fill={C.green} />
            {[0, 1, 2, 3, 4].map((i) => [0, 1, 2].map((j) => <circle key={`${i}${j}`} cx={26 + i * 17} cy={56 + j * 14} r={4} fill="#2E8A57" />))}
          </g>
        );
      case 'slipper':
        return (
          <g>
            <path d="M 30 14 Q 60 6 76 30 L 96 100 Q 96 114 80 114 L 40 114 Q 24 114 22 98 Z" fill="#4F79C7" />
            <path d="M 26 46 Q 56 36 82 52 L 84 64 Q 56 52 28 60 Z" fill={y} />
            {[70, 84, 98].map((yy) => <path key={yy} d={`M 34 ${yy} L 88 ${yy}`} stroke="#3A5E9E" strokeWidth={3} />)}
          </g>
        );
      case 'dumbbell': {
        const lift = Math.sin(f / 6) * 6;
        return (
          <g transform={`translate(0 ${lift}) rotate(-15 60 60)`}>
            <rect x={30} y={54} width={60} height={12} rx={6} fill="#9AA8BF" />
            <rect x={14} y={36} width={18} height={48} rx={6} fill={C.navy} />
            <rect x={88} y={36} width={18} height={48} rx={6} fill={C.navy} />
            <rect x={4} y={44} width={12} height={32} rx={5} fill={C.violet[2]} />
            <rect x={104} y={44} width={12} height={32} rx={5} fill={C.violet[2]} />
          </g>
        );
      }
      case 'tv':
        return (
          <g>
            <rect x={8} y={20} width={104} height={70} rx={10} fill={nv} />
            <rect x={16} y={28} width={88} height={54} rx={6} fill="#4FA3FF" opacity={0.6 + 0.3 * Math.abs(Math.sin(f / 4))} />
            <circle cx={50} cy={52} r={10} fill={y} /><circle cx={74} cy={58} r={8} fill={C.labelPink} />
            <rect x={44} y={92} width={32} height={8} fill={nv} />
            <rect x={30} y={100} width={60} height={8} rx={4} fill={nv} />
          </g>
        );
      case 'book':
        return (
          <g>
            <path d="M 60 30 Q 36 18 10 24 L 10 100 Q 36 94 60 106 Z" fill={w} />
            <path d="M 60 30 Q 84 18 110 24 L 110 100 Q 84 94 60 106 Z" fill="#F7F1E3" />
            <path d="M 60 30 L 60 106" stroke="#C9D4E5" strokeWidth={3} />
            {[44, 58, 72].map((yy) => <path key={yy} d={`M 20 ${yy} Q 36 ${yy - 4} 50 ${yy + 2} M 70 ${yy + 2} Q 84 ${yy - 4} 100 ${yy}`} stroke="#C9D4E5" strokeWidth={4} fill="none" strokeLinecap="round" />)}
            <circle cx={36} cy={86} r={6} fill={C.labelPink} /><circle cx={86} cy={86} r={6} fill={y} />
          </g>
        );
      case 'music':
        return (
          <g transform={`translate(0 ${Math.sin(f / 5) * 4})`}>
            <path d="M 44 86 L 44 24 L 96 14 L 96 74" stroke={w} strokeWidth={8} fill="none" strokeLinejoin="round" />
            <path d="M 44 24 L 96 14 L 96 30 L 44 40 Z" fill={w} />
            <ellipse cx={32} cy={88} rx={16} ry={12} fill={C.labelPink} />
            <ellipse cx={84} cy={76} rx={16} ry={12} fill={y} />
          </g>
        );
      case 'liver': {
        const sick = text === 'sick';
        return (
          <g>
            <path d="M 10 46 Q 14 22 52 20 Q 96 18 110 34 Q 116 50 96 64 Q 70 84 40 92 Q 16 96 10 76 Z" fill={sick ? '#B5705A' : '#C2414F'} />
            <path d="M 52 22 Q 58 50 44 90" stroke={sick ? '#8E5242' : '#9E2F3C'} strokeWidth={4} fill="none" />
            {sick ? [[30, 50], [70, 40], [84, 56], [60, 66]].map(([cx, cy], i) => <circle key={i} cx={cx} cy={cy} r={5} fill="#8E5242" opacity={0.6 + 0.4 * Math.abs(Math.sin(f / 6 + i))} />) : <path d="M 26 44 Q 36 36 46 40" stroke="#fff" strokeWidth={4} fill="none" opacity={0.5} strokeLinecap="round" />}
          </g>
        );
      }
      case 'bloodbag':
        return (
          <g>
            <rect x={54} y={4} width={12} height={14} rx={3} fill="#C9D4E5" />
            <path d="M 26 18 L 94 18 L 94 92 Q 94 108 78 108 L 42 108 Q 26 108 26 92 Z" fill="#F7E3E6" stroke={w} strokeWidth={3} />
            <path d={`M 30 ${48 - Math.sin(f / 8) * 2} L 90 ${48 + Math.sin(f / 8) * 2} L 90 92 Q 90 104 78 104 L 42 104 Q 30 104 30 92 Z`} fill={RED} />
            <rect x={44} y={58} width={32} height={18} rx={4} fill={w} opacity={0.85} />
            <path d="M 60 108 L 60 118" stroke="#C9D4E5" strokeWidth={4} />
          </g>
        );
      case 'razor':
        return (
          <g transform="rotate(-30 60 60)">
            <rect x={54} y={40} width={12} height={74} rx={6} fill={C.violet[2]} />
            <rect x={26} y={18} width={68} height={24} rx={6} fill="#C9D4E5" />
            <rect x={26} y={18} width={68} height={6} rx={3} fill={w} />
          </g>
        );
      case 'handshake':
        return (
          <g>
            <path d="M 4 60 L 30 40 L 56 50 L 60 72 L 34 84 Z" fill={SKIN} />
            <path d="M 116 60 L 90 40 L 64 46 L 52 64 L 80 86 Z" fill="#C9926A" />
            {[0, 1, 2].map((i) => <rect key={i} x={54 + i * 9} y={60 + i * 4} width={8} height={16} rx={4} fill="#C9926A" />)}
            <rect x={0} y={52} width={14} height={30} rx={4} fill="#4F79C7" />
            <rect x={106} y={52} width={14} height={30} rx={4} fill={C.green} />
          </g>
        );
      case 'raincloud':
        return (
          <g>
            <path d="M 24 60 Q 8 60 10 44 Q 12 30 28 32 Q 32 14 54 14 Q 76 14 80 32 Q 102 28 106 46 Q 108 62 90 62 Z" fill="#8A96B8" />
            {[0, 1, 2, 3, 4].map((i) => {
              const yy = 70 + ((f * 4 + i * 11) % 40);
              return <path key={i} d={`M ${22 + i * 18} ${yy} l -5 12`} stroke="#9FD6F7" strokeWidth={5} strokeLinecap="round" />;
            })}
            <path d="M 62 36 l -10 18 l 10 0 l -8 18" stroke={y} strokeWidth={5} fill="none" strokeLinejoin="round" opacity={Math.sin(f / 5) > 0.6 ? 1 : 0} />
          </g>
        );
      case 'flood':
        return (
          <g>
            <path d="M 20 56 L 60 22 L 100 56 L 100 104 L 20 104 Z" fill="#E8B48C" />
            <path d="M 12 60 L 60 18 L 108 60" stroke="#A8714D" strokeWidth={8} fill="none" strokeLinecap="round" />
            <rect x={50} y={72} width={20} height={32} fill="#A8714D" />
            <rect x={4} y={76} width={112} height={40} fill={WATER} opacity={0.8} />
            <path d={`M 4 ${76 + Math.sin(f / 6) * 2} q 14 -8 28 0 t 28 0 t 28 0 t 28 0`} stroke="#9FD6F7" strokeWidth={5} fill="none" />
          </g>
        );
      case 'tooth': {
        const bad = text === 'bad';
        return (
          <g>
            <path d="M 24 22 Q 40 8 60 18 Q 80 8 96 22 Q 108 40 98 62 Q 92 78 88 102 Q 84 114 76 108 Q 70 90 60 88 Q 50 90 44 108 Q 36 114 32 102 Q 28 78 22 62 Q 12 40 24 22 Z" fill={w} stroke="#DDE3F0" strokeWidth={3} />
            {bad ? (
              <>
                <ellipse cx={46} cy={44} rx={10} ry={8} fill="#5A3A2A" />
                <ellipse cx={74} cy={56} rx={7} ry={6} fill="#5A3A2A" />
                <path d="M 50 60 q 10 8 20 0" stroke="#5A3A2A" strokeWidth={4} fill="none" />
              </>
            ) : (
              <>
                <circle cx={46} cy={46} r={5} fill={C.navy} /><circle cx={74} cy={46} r={5} fill={C.navy} />
                <path d="M 48 62 q 12 10 24 0" stroke={C.navy} strokeWidth={4} fill="none" strokeLinecap="round" />
                <path d="M 96 18 l 6 -8 M 104 30 l 10 -2" stroke={y} strokeWidth={4} strokeLinecap="round" opacity={0.5 + 0.5 * Math.abs(Math.sin(f / 4))} />
              </>
            )}
          </g>
        );
      }
      case 'toothbrush': {
        const scrub = Math.sin(f / 2) * 6;
        return (
          <g transform={`translate(${scrub} 0) rotate(-30 60 60)`}>
            <rect x={14} y={54} width={74} height={12} rx={6} fill="#4FA3FF" />
            <rect x={84} y={50} width={26} height={14} rx={4} fill="#4FA3FF" />
            {[0, 1, 2, 3, 4].map((i) => <rect key={i} x={86 + i * 5} y={36} width={3} height={16} fill={w} />)}
            <path d="M 86 34 q 6 -8 12 0 q 6 -8 12 0" fill="#BFE3F7" />
          </g>
        );
      }
      case 'candy':
        return (
          <g>
            <path d="M 8 44 L 30 60 L 8 76 Z" fill={C.labelPink} />
            <path d="M 112 44 L 90 60 L 112 76 Z" fill={C.labelPink} />
            <ellipse cx={60} cy={60} rx={32} ry={22} fill={y} />
            {[0, 1, 2].map((i) => <path key={i} d={`M ${42 + i * 14} 42 Q ${48 + i * 14} 60 ${42 + i * 14} 78`} stroke={C.labelPink} strokeWidth={5} fill="none" />)}
          </g>
        );
      case 'ribbon':
        return (
          <g>
            <path d="M 60 14 Q 40 14 40 36 Q 40 54 60 72 Q 80 54 80 36 Q 80 14 60 14 Z" fill="none" stroke="#E0314B" strokeWidth={14} strokeLinejoin="round" />
            <path d="M 52 64 L 26 108 L 40 112 L 62 76 Z" fill="#E0314B" />
            <path d="M 68 64 L 94 108 L 80 112 L 58 76 Z" fill="#C82A40" />
          </g>
        );
      case 'hug':
        return (
          <g>
            <circle cx={40} cy={30} r={18} fill={w} />
            <circle cx={80} cy={30} r={18} fill={y} />
            <path d="M 10 112 Q 10 60 40 56 Q 62 58 66 80 L 66 112 Z" fill={w} />
            <path d="M 110 112 Q 110 60 80 56 Q 58 58 54 80 L 54 112 Z" fill={y} />
            <path d="M 22 76 Q 60 96 98 76" stroke={C.labelPink} strokeWidth={10} fill="none" strokeLinecap="round" />
            <path d="M 56 16 q 4 -8 8 0 q 4 -8 8 0 q 0 8 -8 12 q -8 -4 -8 -12 Z" fill={C.labelPink} transform={`translate(-4 ${-4 - 3 * Math.abs(Math.sin(f / 6))})`} />
          </g>
        );
      case 'mosquito':
        return (
          <g>
            <ellipse cx={66} cy={66} rx={30} ry={11} fill="#3A3448" transform="rotate(-18 66 66)" />
            <circle cx={34} cy={74} r={11} fill="#3A3448" />
            <path d="M 24 78 L 2 92" stroke="#3A3448" strokeWidth={4} strokeLinecap="round" />
            <ellipse cx={58} cy={40} rx={16} ry={26} fill="#CFE6F7" opacity={0.85} transform={`rotate(${-30 + 10 * Math.sin(f)} 58 52)`} />
            <ellipse cx={76} cy={38} rx={14} ry={24} fill="#CFE6F7" opacity={0.7} transform={`rotate(${20 - 10 * Math.sin(f)} 76 52)`} />
            {[0, 1, 2].map((i) => <path key={i} d={`M ${52 + i * 14} 74 L ${44 + i * 18} 108`} stroke="#3A3448" strokeWidth={3} />)}
          </g>
        );
      case 'shield':
        return (
          <g>
            <path d="M 60 8 L 104 24 Q 104 84 60 112 Q 16 84 16 24 Z" fill={C.green} />
            <path d="M 60 20 L 92 32 Q 92 78 60 100 Z" fill="rgba(255,255,255,.22)" />
            <path d="M 40 60 L 54 74 L 82 44" stroke={w} strokeWidth={10} fill="none" strokeLinecap="round" strokeLinejoin="round" />
          </g>
        );
      case 'ring':
        return (
          <g>
            <circle cx={60} cy={74} r={32} fill="none" stroke={y} strokeWidth={12} />
            <path d="M 46 30 L 60 12 L 74 30 L 60 46 Z" fill="#BFE3F7" stroke={w} strokeWidth={3} />
            <path d="M 92 14 l 8 -8 M 98 28 l 12 -2" stroke={y} strokeWidth={4} strokeLinecap="round" opacity={0.5 + 0.5 * Math.abs(Math.sin(f / 4))} />
          </g>
        );
      case 'smilemask': {
        // topeng senyum menutup wajah sedih (air mata di belakang)
        const tear = (f * 2) % 40;
        return (
          <g>
            <path d="M 16 30 Q 60 6 104 30 Q 108 80 60 110 Q 12 80 16 30 Z" fill={y} />
            <ellipse cx={42} cy={50} rx={10} ry={7} fill={C.navy} />
            <ellipse cx={78} cy={50} rx={10} ry={7} fill={C.navy} />
            <path d="M 34 72 Q 60 96 86 72" stroke={C.navy} strokeWidth={7} fill="none" strokeLinecap="round" />
            <path d={`M 80 ${60 + tear} q -5 8 0 12 q 5 -4 0 -12 Z`} fill="#7FC4F2" opacity={1 - tear / 40} />
          </g>
        );
      }
      case 'ear':
        return (
          <g>
            <path d="M 40 46 Q 40 12 72 12 Q 104 12 102 48 Q 100 70 80 82 Q 72 88 72 102 Q 70 116 54 114 Q 40 112 40 96" fill={SKIN} stroke="#D9A982" strokeWidth={4} />
            <path d="M 58 48 Q 58 30 74 30 Q 88 30 86 48 Q 84 60 72 64" stroke="#C9926A" strokeWidth={6} fill="none" strokeLinecap="round" />
            {[0, 1, 2].map((i) => <path key={i} d={`M ${18 - i * 8} ${40 - i * 6} Q ${8 - i * 8} 60 ${18 - i * 8} ${80 + i * 6}`} stroke={y} strokeWidth={4} fill="none" strokeLinecap="round" opacity={0.3 + 0.7 * Math.abs(Math.sin(f / 5 - i))} />)}
          </g>
        );
      case 'tap': {
        const run = text !== 'off';
        return (
          <g>
            <rect x={14} y={22} width={60} height={20} rx={8} fill="#B8C3D6" />
            <rect x={36} y={8} width={16} height={18} rx={4} fill="#8A96B8" />
            <rect x={20} y={2} width={48} height={10} rx={5} fill="#4FA3FF" />
            <path d="M 70 26 L 92 26 Q 104 26 104 40 L 104 50 L 88 50 L 88 42 L 70 42 Z" fill="#B8C3D6" />
            {run ? [0, 1, 2].map((i) => {
              const yy = 54 + ((f * 5 + i * 20) % 60);
              return <rect key={i} x={90 + (i % 2) * 4} y={yy} width={8} height={16} rx={4} fill="#7FC4F2" />;
            }) : null}
            {run ? <rect x={90} y={52} width={12} height={62} rx={6} fill="#9FD6F7" opacity={0.6} /> : null}
          </g>
        );
      }
      case 'toothpaste':
        return (
          <g transform="rotate(-20 60 60)">
            <path d="M 14 46 L 84 40 L 84 80 L 14 74 Z" fill={w} />
            <rect x={14} y={44} width={10} height={32} fill="#D9485F" />
            <rect x={84} y={50} width={14} height={20} rx={3} fill="#4FA3FF" />
            <rect x={34} y={54} width={36} height={12} rx={4} fill="#4FA3FF" />
            <path d="M 98 56 Q 112 54 114 62 Q 112 70 100 66" fill="#BFE3F7" />
          </g>
        );
      case 'butter':
        return (
          <g>
            <path d="M 10 70 L 110 70 L 100 96 L 20 96 Z" fill="#E7EEF8" />
            <path d="M 26 44 L 86 44 L 96 70 L 30 70 Z" fill="#F6D86A" />
            <path d="M 86 44 L 100 54 L 100 70 L 96 70 Z" fill="#E8C24A" />
            <rect x={34} y={50} width={30} height={6} rx={3} fill="#FFF0A6" />
          </g>
        );
      case 'ice':
        return (
          <g>
            <path d="M 20 44 L 60 28 L 96 44 L 96 88 L 56 104 L 20 88 Z" fill="#BFE3F7" />
            <path d="M 20 44 L 56 60 L 96 44" stroke={w} strokeWidth={4} fill="none" />
            <path d="M 56 60 L 56 104" stroke={w} strokeWidth={4} />
            <path d="M 30 52 L 40 56" stroke={w} strokeWidth={5} strokeLinecap="round" />
            <path d="M 102 18 l 0 14 M 95 25 l 14 0" stroke={w} strokeWidth={4} strokeLinecap="round" opacity={0.5 + 0.5 * Math.abs(Math.sin(f / 4))} />
          </g>
        );
      case 'burnhand': {
        // tangan kecil dengan kawasan merah dan lepuh; text='cool' = air mengalir
        const cool = text === 'cool';
        return (
          <g>
            <path d="M 30 112 L 30 60 Q 30 50 38 50 Q 44 50 44 60 L 44 30 Q 44 22 51 22 Q 58 22 58 30 L 58 56 L 58 22 Q 58 14 65 14 Q 72 14 72 22 L 72 56 L 72 28 Q 72 20 79 20 Q 86 20 86 28 L 86 80 Q 86 112 60 112 Z" fill={SKIN} />
            <ellipse cx={64} cy={82} rx={18} ry={14} fill="#E35D6A" opacity={cool ? 0.55 : 0.9} />
            <circle cx={58} cy={80} r={6} fill="#FFE9E4" stroke="#F2A7A0" strokeWidth={2} />
            <circle cx={70} cy={86} r={4} fill="#FFE9E4" stroke="#F2A7A0" strokeWidth={2} />
            {cool ? [0, 1, 2, 3].map((i) => {
              const yy = ((f * 5 + i * 15) % 60);
              return <rect key={i} x={52 + i * 6} y={yy} width={6} height={14} rx={3} fill="#7FC4F2" opacity={0.85} />;
            }) : [0, 1, 2].map((i) => <path key={i} d={`M ${48 + i * 14} 10 q -6 -8 0 -14`} stroke="#F08A24" strokeWidth={4} fill="none" strokeLinecap="round" transform={`translate(0 ${-(f % 20) / 3})`} opacity={0.7} />)}
          </g>
        );
      }
      case 'wrap':
        return (
          <g>
            <rect x={10} y={30} width={100} height={24} rx={12} fill="#C9D3E6" />
            <ellipse cx={14} cy={42} rx={6} ry={12} fill="#9AA6C0" />
            <path d="M 28 54 L 102 54 L 96 106 L 34 106 Z" fill="#E7F4FF" opacity={0.75} />
            <path d="M 44 62 L 40 98 M 70 62 L 70 100" stroke={w} strokeWidth={4} opacity={0.8} />
          </g>
        );
      case 'tablecloth':
        return (
          <g>
            <rect x={8} y={40} width={104} height={10} rx={3} fill="#9A6A44" />
            <path d="M 6 40 L 114 40 L 118 74 L 2 74 Z" fill="#E0314B" />
            {[0, 1, 2, 3, 4].map((i) => <rect key={i} x={10 + i * 22} y={44} width={10} height={26} fill="#fff" opacity={0.6} />)}
            <rect x={16} y={74} width={8} height={40} fill="#7A5236" /><rect x={96} y={74} width={8} height={40} fill="#7A5236" />
            <path d="M 70 20 L 90 20 L 88 38 L 72 38 Z" fill={w} />
            <path d="M 76 14 q -4 -6 0 -12 M 84 14 q -4 -6 0 -12" stroke="#B8C3D6" strokeWidth={3} fill="none" />
          </g>
        );
      case 'tapemeasure': {
        // pita pengukur; text='96' memaparkan bacaan
        const pull = 0.5 + 0.5 * Math.sin(f / 10);
        return (
          <g>
            <rect x={6} y={44} width={44} height={44} rx={10} fill={y} />
            <circle cx={28} cy={66} r={10} fill={C.navy} />
            <rect x={48} y={58} width={20 + 50 * pull} height={16} fill="#F6E7A8" stroke="#D9B84A" strokeWidth={2} />
            {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => <rect key={i} x={52 + i * 8} y={58} width={2} height={i % 2 ? 6 : 10} fill={C.navy} opacity={52 + i * 8 < 68 + 50 * pull ? 1 : 0} />)}
            <rect x={66 + 50 * pull} y={54} width={6} height={24} rx={2} fill="#8A96B8" />
            {text ? <text x={60} y={36} fontFamily={FONT} fontWeight={800} fontSize={26} fill={w} textAnchor="middle">{text} cm</text> : null}
          </g>
        );
      }
      case 'belly':
        return (
          <g>
            <path d="M 30 10 L 90 10 L 92 30 Q 112 60 100 92 L 96 112 L 24 112 L 20 92 Q 8 60 28 30 Z" fill="#4F79C7" />
            <ellipse cx={60} cy={70} rx={40} ry={30} fill="#5B8BE0" />
            <rect x={18} y={92} width={84} height={12} rx={4} fill="#3A3448" />
            <rect x={54} y={92} width={12} height={12} rx={2} fill={y} />
            <path d="M 104 56 l 10 -4 M 106 70 l 12 0" stroke={y} strokeWidth={4} strokeLinecap="round" opacity={0.5 + 0.5 * Math.abs(Math.sin(f / 4))} />
          </g>
        );
      case 'plate':
        return (
          <g>
            <circle cx={60} cy={60} r={52} fill={w} />
            <circle cx={60} cy={60} r={42} fill="#EEF2FA" />
            <path d="M 60 18 A 42 42 0 0 0 60 102 Z" fill="#4CB872" />
            <path d="M 60 18 A 42 42 0 0 1 102 60 L 60 60 Z" fill="#F6D6A8" />
            <path d="M 102 60 A 42 42 0 0 1 60 102 L 60 60 Z" fill="#E07A5F" />
            <path d="M 60 18 L 60 102 M 60 60 L 102 60" stroke={w} strokeWidth={4} />
          </g>
        );
      case 'wallet':
        return (
          <g>
            <rect x={10} y={30} width={100} height={70} rx={14} fill="#9A6A44" />
            <rect x={10} y={30} width={100} height={20} rx={10} fill="#7A5236" />
            <rect x={70} y={56} width={40} height={26} rx={8} fill="#7A5236" />
            <circle cx={84} cy={69} r={5} fill={y} />
            <rect x={22} y={18 + 4 * Math.sin(f / 6)} width={50} height={20} rx={3} fill="#7CC489" opacity={text === 'empty' ? 0 : 1} />
          </g>
        );
      case 'coins':
        return (
          <g>
            {[0, 1, 2, 3].map((i) => <ellipse key={i} cx={46} cy={96 - i * 12} rx={30} ry={10} fill={i % 2 ? '#E8B830' : y} stroke="#C99A1E" strokeWidth={3} />)}
            {[0, 1].map((i) => <ellipse key={i} cx={88} cy={100 - i * 12} rx={22} ry={8} fill={y} stroke="#C99A1E" strokeWidth={3} />)}
            <circle cx={84} cy={34 + ((f * 2) % 30)} r={12} fill={y} stroke="#C99A1E" strokeWidth={3} opacity={1 - ((f * 2) % 30) / 40} />
          </g>
        );
      case 'card':
        return (
          <g transform="rotate(-10 60 60)">
            <rect x={8} y={26} width={104} height={68} rx={10} fill="#6157C5" />
            <rect x={8} y={40} width={104} height={14} fill="#2A2133" />
            <rect x={18} y={64} width={22} height={16} rx={3} fill={y} />
            <rect x={50} y={72} width={50} height={6} rx={3} fill={w} opacity={0.7} />
          </g>
        );
      case 'dice':
        return (
          <g>
            <rect x={14} y={30} width={56} height={56} rx={10} fill={w} transform={`rotate(${-12 + 6 * Math.sin(f / 5)} 42 58)`} />
            <rect x={58} y={46} width={50} height={50} rx={10} fill={C.labelPink} transform="rotate(14 83 71)" />
            {[[30, 46], [42, 58], [54, 70]].map(([cx, cy], i) => <circle key={i} cx={cx} cy={cy} r={5} fill={C.navy} />)}
            {[[74, 62], [92, 62], [74, 80], [92, 80]].map(([cx, cy], i) => <circle key={i} cx={cx} cy={cy} r={5} fill={w} />)}
          </g>
        );
      case 'lotion':
        return (
          <g>
            <rect x={36} y={30} width={48} height={82} rx={12} fill="#F4B6C2" />
            <rect x={48} y={12} width={24} height={20} rx={4} fill={w} />
            <rect x={56} y={4} width={8} height={10} fill={w} />
            <rect x={42} y={56} width={36} height={30} rx={6} fill={w} />
            <path d="M 50 68 L 70 68 M 50 76 L 64 76" stroke="#E4629F" strokeWidth={4} strokeLinecap="round" />
            <circle cx={96} cy={30 + 3 * Math.sin(f / 4)} r={8} fill="#F4B6C2" opacity={0.8} />
          </g>
        );
      case 'clipper':
        return (
          <g>
            <path d="M 14 70 L 100 50 Q 112 48 110 58 L 104 62 L 20 82 Z" fill="#B8C3D6" />
            <path d="M 14 70 L 96 70 Q 108 72 104 80 L 20 86 Z" fill="#8A96B8" />
            <rect x={40} y={42 - 6 * Math.abs(Math.sin(f / 3))} width={50} height={8} rx={4} fill="#DDE3F0" transform="rotate(-12 65 46)" />
            <path d="M 10 92 q 8 -8 16 0" stroke={y} strokeWidth={4} fill="none" />
          </g>
        );
      case 'pregnant':
        return (
          <g>
            <circle cx={52} cy={22} r={16} fill={SKIN} />
            <path d="M 34 22 Q 34 2 52 4 Q 70 2 70 22 L 70 34 L 34 34 Z" fill="#6157C5" />
            <path d="M 34 44 Q 52 36 66 44 Q 100 60 94 86 Q 88 104 64 104 L 36 112 Z" fill="#E4629F" />
            <path d="M 72 70 q 8 -8 14 0 q -6 8 -14 0" fill="#fff" opacity={0.6 + 0.4 * Math.abs(Math.sin(f / 6))} />
          </g>
        );
      case 'colon': {
        // usus besar; text='polyp' menunjukkan polip
        const polyp = text === 'polyp';
        return (
          <g>
            <path d="M 24 104 L 24 30 Q 24 16 38 16 L 82 16 Q 96 16 96 30 L 96 92 Q 96 104 84 104 L 64 104" fill="none" stroke="#F29CBC" strokeWidth={18} strokeLinecap="round" strokeLinejoin="round" />
            <path d="M 24 104 L 24 30 Q 24 16 38 16 L 82 16 Q 96 16 96 30 L 96 92 Q 96 104 84 104 L 64 104" fill="none" stroke="#E07A9A" strokeWidth={4} strokeDasharray="4 10" />
            {polyp ? <circle cx={96} cy={56} r={9} fill="#B8324B" stroke={w} strokeWidth={2} /> : null}
            {polyp ? <path d="M 108 44 l 8 -6 M 110 58 l 10 0" stroke={y} strokeWidth={4} strokeLinecap="round" opacity={0.5 + 0.5 * Math.abs(Math.sin(f / 4))} /> : null}
          </g>
        );
      }
      case 'sausage':
        return (
          <g>
            <path d="M 18 70 Q 10 40 40 34 L 84 30 Q 110 30 104 58 Q 100 80 74 82 L 36 86 Q 22 86 18 70 Z" fill="#C0533F" />
            <path d="M 34 46 L 80 42" stroke="#E07A5F" strokeWidth={5} strokeLinecap="round" />
            <circle cx={14} cy={74} r={5} fill="#8A3A2A" /><circle cx={108} cy={52} r={5} fill="#8A3A2A" />
            <rect x={44} y={58} width={8} height={8} rx={2} fill="#F2C9A6" /><rect x={66} y={54} width={8} height={8} rx={2} fill="#F2C9A6" />
          </g>
        );
      case 'stooltube':
        return (
          <g>
            <rect x={44} y={20} width={32} height={84} rx={14} fill="#E7EEF8" stroke={w} strokeWidth={3} />
            <rect x={40} y={8} width={40} height={18} rx={6} fill="#4CB872" />
            <rect x={48} y={52} width={24} height={26} rx={4} fill={w} />
            <path d="M 52 60 L 68 60 M 52 68 L 64 68" stroke={C.navy} strokeWidth={3} />
            {text === 'pos' ? <circle cx={60} cy={92} r={6} fill="#D9485F" /> : null}
          </g>
        );
      case 'handwash': {
        const rub = Math.sin(f / 3) * 5;
        return (
          <g>
            <path d={`M ${20 + rub} 96 L ${20 + rub} 54 Q ${20 + rub} 40 34 40 L 58 40 L 58 96 Z`} fill={SKIN} />
            <path d={`M ${100 - rub} 96 L ${100 - rub} 54 Q ${100 - rub} 40 86 40 L 62 40 L 62 96 Z`} fill="#E5B48F" />
            {[0, 1, 2, 3, 4].map((i) => <circle key={i} cx={30 + i * 16} cy={30 - ((f * 2 + i * 9) % 24)} r={6 + (i % 2) * 2} fill="#DFF3FF" stroke={w} strokeWidth={2} opacity={0.85} />)}
          </g>
        );
      }
      case 'door':
        return (
          <g>
            <rect x={26} y={8} width={68} height={108} rx={6} fill="#9A6A44" />
            <rect x={34} y={18} width={52} height={36} rx={4} fill="#B07C52" />
            <rect x={34} y={62} width={52} height={44} rx={4} fill="#B07C52" />
            <g transform={`rotate(${8 * Math.sin(f / 2)} 80 64)`}>
              <rect x={74} y={58} width={22} height={8} rx={4} fill={y} />
            </g>
            <rect x={74} y={70} width={10} height={14} rx={3} fill="#8A96B8" />
          </g>
        );
      case 'repeat':
        return (
          <g transform={`rotate(${(f * 4) % 360} 60 60)`}>
            <path d="M 60 18 A 42 42 0 1 1 22 44" fill="none" stroke={y} strokeWidth={12} strokeLinecap="round" />
            <path d="M 8 30 L 22 50 L 40 34 Z" fill={y} />
          </g>
        );
      case 'toilet':
        return (
          <g>
            <rect x={70} y={10} width={36} height={50} rx={6} fill={w} />
            <rect x={78} y={18} width={20} height={6} rx={3} fill="#B8C3D6" />
            <ellipse cx={58} cy={66} rx={44} ry={14} fill={w} stroke="#DDE3F0" strokeWidth={3} />
            <ellipse cx={58} cy={66} rx={32} ry={8} fill="#BFE3F7" />
            <path d="M 26 72 Q 30 100 46 106 L 70 106 Q 86 100 90 72 Z" fill={w} />
            <rect x={40} y={104} width={36} height={10} rx={4} fill="#DDE3F0" />
          </g>
        );
      case 'footstool':
        return (
          <g>
            <rect x={14} y={50} width={92} height={20} rx={8} fill="#4FA3FF" />
            <rect x={22} y={70} width={14} height={36} rx={4} fill="#3A7FD0" />
            <rect x={84} y={70} width={14} height={36} rx={4} fill="#3A7FD0" />
            <path d="M 40 50 Q 44 26 56 22 L 70 24 Q 76 30 70 36 L 60 36 L 60 50 Z" fill={SKIN} />
          </g>
        );
      case 'fruit':
        return (
          <g>
            <circle cx={42} cy={70} r={30} fill="#E0314B" />
            <path d="M 42 40 Q 46 28 54 24" stroke="#6B4A2E" strokeWidth={5} fill="none" strokeLinecap="round" />
            <path d="M 46 32 Q 60 22 66 34 Q 54 38 46 32 Z" fill="#4CB872" />
            <path d="M 70 92 Q 106 86 112 50 Q 116 46 112 42 Q 104 74 70 84 Z" fill={y} stroke="#D9AA2A" strokeWidth={3} />
            <circle cx={32} cy={60} r={6} fill="#fff" opacity={0.35} />
          </g>
        );
      case 'star': {
        const s = 1 + 0.08 * Math.sin(f / 4);
        return (
          <g transform={`translate(60 60) scale(${s}) translate(-60 -60)`}>
            <path d="M 60 8 L 74 44 L 112 46 L 82 70 L 92 108 L 60 86 L 28 108 L 38 70 L 8 46 L 46 44 Z" fill={y} stroke="#D9AA2A" strokeWidth={3} strokeLinejoin="round" />
            <circle cx={52} cy={56} r={4} fill={C.navy} /><circle cx={68} cy={56} r={4} fill={C.navy} />
            <path d="M 52 68 Q 60 76 68 68" stroke={C.navy} strokeWidth={4} fill="none" strokeLinecap="round" />
          </g>
        );
      }
      case 'mirror':
        return (
          <g>
            <rect x={56} y={84} width={10} height={32} rx={4} fill="#9A6A44" />
            <ellipse cx={61} cy={50} rx={38} ry={44} fill="#9A6A44" />
            <ellipse cx={61} cy={50} rx={30} ry={36} fill="#BFE3F7" />
            <path d={`M ${42 + 4 * Math.sin(f / 6)} 30 L 56 24 M ${40 + 4 * Math.sin(f / 6)} 44 L 64 32`} stroke={w} strokeWidth={6} strokeLinecap="round" />
          </g>
        );
      case 'glucometer':
        return (
          <g>
            <rect x={22} y={14} width={64} height={96} rx={16} fill={w} />
            <rect x={30} y={24} width={48} height={34} rx={6} fill="#E3F7EA" />
            <text x={54} y={50} fontSize={20} fontFamily="Montserrat, sans-serif" fontWeight={900} textAnchor="middle" fill={C.green}>{text ?? '6.5'}</text>
            <circle cx={42} cy={78} r={7} fill="#B8C3D6" />
            <circle cx={66} cy={78} r={7} fill="#B8C3D6" />
            <rect x={44} y={106} width={20} height={14} rx={2} fill={y} />
            <circle cx={96} cy={96} r={10} fill={RED} />
            <path d="M 96 78 Q 106 92 96 106 Q 86 92 96 78 Z" fill={RED} />
          </g>
        );
      case 'flower':
        return (
          <g>
            <path d="M 60 60 Q 56 90 60 116" stroke={C.green} strokeWidth={6} fill="none" />
            <path d="M 60 92 Q 80 80 92 88 Q 80 100 60 96 Z" fill={C.green} />
            {[0, 1, 2, 3, 4].map((i) => {
              const ang = (i * 72 + f * 0.6) * Math.PI / 180;
              return <circle key={i} cx={60 + 20 * Math.cos(ang)} cy={42 + 20 * Math.sin(ang)} r={15} fill={C.labelPink} />;
            })}
            <circle cx={60} cy={42} r={11} fill={y} />
          </g>
        );
      case 'quran':
        return (
          <g>
            <path d="M 14 96 L 60 78 L 106 96 L 96 104 L 60 92 L 24 104 Z" fill="#9A6A44" />
            <path d="M 60 88 L 22 70 L 22 22 L 60 40 Z" fill="#2E7D5B" />
            <path d="M 60 88 L 98 70 L 98 22 L 60 40 Z" fill="#256B4D" />
            <path d="M 60 40 L 60 88" stroke={y} strokeWidth={3} />
            <circle cx={40} cy={50} r={8} fill="none" stroke={y} strokeWidth={3} />
            <circle cx={80} cy={50} r={8} fill="none" stroke={y} strokeWidth={3} />
          </g>
        );
      case 'otoscope':
        return (
          <g>
            <rect x={20} y={50} width={30} height={64} rx={12} fill="#4F5B7A" />
            <rect x={24} y={56} width={22} height={8} rx={3} fill="#8A96B8" />
            <rect x={14} y={34} width={42} height={24} rx={8} fill="#B8C3D6" />
            <path d="M 56 38 L 96 30 L 96 62 L 56 54 Z" fill="#DDE3F0" />
            <rect x={94} y={38} width={20} height={16} rx={4} fill={w} />
            <circle cx={112} cy={46} r={4 + 2 * Math.abs(Math.sin(f / 5))} fill={y} />
          </g>
        );
      case 'cottonbud':
        return (
          <g transform="rotate(-35 60 60)">
            <rect x={56} y={18} width={8} height={84} rx={4} fill="#BFE3F7" />
            <ellipse cx={60} cy={16} rx={11} ry={15} fill={w} stroke="#DDE3F0" strokeWidth={3} />
            <ellipse cx={60} cy={104} rx={11} ry={15} fill={w} stroke="#DDE3F0" strokeWidth={3} />
          </g>
        );
      case 'comb':
        return (
          <g transform="rotate(-12 60 60)">
            <rect x={14} y={30} width={92} height={22} rx={8} fill="#E07A5F" />
            {Array.from({length: 15}).map((_, i) => <rect key={i} x={18 + i * 6} y={50} width={3} height={42} rx={1.5} fill="#E07A5F" />)}
            <rect x={14} y={30} width={92} height={8} rx={4} fill="#F4A58C" />
          </g>
        );
      case 'louse':
        return (
          <g transform={`translate(${2 * Math.sin(f / 4)} 0)`}>
            {[-1, 1].map((sd) => [0, 1, 2].map((i) => (
              <path key={`${sd}${i}`} d={`M ${60 + sd * 12} ${52 + i * 14} q ${sd * 18} ${-6 + 2 * Math.sin(f / 3 + i)} ${sd * 30} ${4 + i * 4}`} stroke="#5A3A22" strokeWidth={5} fill="none" strokeLinecap="round" />
            )))}
            <ellipse cx={60} cy={74} rx={20} ry={30} fill="#8A5A36" />
            <ellipse cx={60} cy={36} rx={13} ry={12} fill="#6E4628" />
            <circle cx={55} cy={33} r={3} fill={w} />
            <circle cx={65} cy={33} r={3} fill={w} />
            <path d="M 60 56 L 60 98" stroke="#6E4628" strokeWidth={3} />
          </g>
        );
      case 'nit':
        return (
          <g>
            <path d="M 30 8 Q 40 60 34 116" stroke="#2E1C14" strokeWidth={7} fill="none" />
            <path d="M 78 8 Q 70 60 84 116" stroke="#2E1C14" strokeWidth={7} fill="none" />
            {[[36, 34], [37, 70], [74, 50], [80, 92]].map(([x, yy], i) => <ellipse key={i} cx={x + 6} cy={yy} rx={7} ry={11} fill={w} stroke="#DDE3F0" strokeWidth={2} />)}
          </g>
        );
      case 'hotpack':
        return (
          <g>
            <rect x={14} y={50} width={92} height={56} rx={22} fill={RED} />
            <rect x={14} y={50} width={92} height={14} rx={7} fill="#F28C8C" />
            {[0, 1, 2].map((i) => (
              <path key={i} d={`M ${36 + i * 24} 44 q -8 -10 0 -18 q 8 -8 0 -18`} stroke={y} strokeWidth={5} fill="none" strokeLinecap="round" opacity={0.4 + 0.6 * Math.abs(Math.sin(f / 6 + i))} />
            ))}
          </g>
        );
      case 'squat':
        return (
          <g>
            <circle cx={50} cy={18} r={12} fill={w} />
            <path d="M 50 32 L 46 66" stroke={w} strokeWidth={10} strokeLinecap="round" />
            <path d="M 46 66 L 72 74 L 66 108 M 46 66 L 30 88 L 40 110" stroke={w} strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" fill="none" />
            <path d="M 48 44 L 76 60" stroke={w} strokeWidth={8} strokeLinecap="round" />
            <rect x={68} y={56} width={36} height={30} rx={4} fill="#C9935E" />
            <path d="M 68 70 L 104 70" stroke="#9A6A44" strokeWidth={3} />
          </g>
        );
      case 'runner': {
        const k = Math.sin(f / 4) * 12;
        return (
          <g>
            <circle cx={66} cy={18} r={12} fill={w} />
            <path d="M 62 32 L 52 70" stroke={w} strokeWidth={10} strokeLinecap="round" />
            <path d={`M 52 70 L ${70 + k} 88 L ${66 + k} 112 M 52 70 L ${36 - k} 92 L ${22 - k} 98`} stroke={w} strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" fill="none" />
            <path d={`M 60 42 L ${80 - k / 2} 58 M 60 42 L ${40 + k / 2} 56`} stroke={w} strokeWidth={8} strokeLinecap="round" fill="none" />
          </g>
        );
      }
      case 'group':
        return (
          <g>
            {[[30, '#7FD1B9'], [90, '#F2CC8F'], [60, C.labelPink]].map(([x, col], i) => (
              <g key={i} transform={`translate(0 ${i === 2 ? 8 + 3 * Math.sin(f / 6) : 0})`}>
                <circle cx={x as number} cy={i === 2 ? 46 : 38} r={15} fill={w} />
                <path d={`M ${(x as number) - 22} ${i === 2 ? 112 : 104} Q ${x} ${i === 2 ? 58 : 50} ${(x as number) + 22} ${i === 2 ? 112 : 104} Z`} fill={col as string} />
              </g>
            ))}
          </g>
        );
      case 'bladder': {
        const g = 0.5 + 0.5 * Math.abs(Math.sin(f / 5));
        return (
          <g>
            <path d="M 30 14 Q 22 34 30 44" stroke="#F2CC8F" strokeWidth={7} fill="none" strokeLinecap="round" />
            <path d="M 90 14 Q 98 34 90 44" stroke="#F2CC8F" strokeWidth={7} fill="none" strokeLinecap="round" />
            <path d="M 60 40 Q 98 40 98 74 Q 98 100 66 102 L 54 102 Q 22 100 22 74 Q 22 40 60 40 Z" fill="#F29CBC" />
            <path d="M 60 50 Q 86 52 88 74 Q 86 92 64 94" stroke="#fff" strokeWidth={5} fill="none" opacity={0.5} strokeLinecap="round" />
            <rect x={54} y={100} width={12} height={18} rx={5} fill="#F29CBC" />
            <g opacity={g}>
              <path d="M 8 66 l 10 -6 M 6 82 l 12 0 M 8 98 l 10 6" stroke={RED} strokeWidth={5} strokeLinecap="round" />
              <path d="M 112 66 l -10 -6 M 114 82 l -12 0 M 112 98 l -10 6" stroke={RED} strokeWidth={5} strokeLinecap="round" />
            </g>
          </g>
        );
      }
      case 'lamp': {
        const g = 0.75 + 0.25 * Math.sin(f / 7);
        return (
          <g>
            <circle cx={60} cy={56} r={46} fill={y} opacity={0.22 * g} />
            <rect x={36} y={74} width={48} height={40} rx={8} fill={w} />
            <rect x={50} y={84} width={20} height={10} rx={4} fill="#B8C3D6" />
            <path d="M 40 74 Q 34 34 60 26 Q 86 34 80 74 Z" fill={y} opacity={g} />
            <circle cx={60} cy={56} r={10} fill="#fff" opacity={g} />
          </g>
        );
      }
      case 'sweat': {
        const d = (f * 1.4) % 30;
        return (
          <g>
            <circle cx={60} cy={60} r={42} fill={SKIN} />
            <circle cx={46} cy={56} r={5} fill={nv} /><circle cx={74} cy={56} r={5} fill={nv} />
            <path d="M 46 82 Q 52 76 60 82 Q 68 88 74 82" stroke={nv} strokeWidth={4} fill="none" strokeLinecap="round" />
            <ellipse cx={34} cy={72} rx={8} ry={5} fill={RED} opacity={0.35} /><ellipse cx={86} cy={72} rx={8} ry={5} fill={RED} opacity={0.35} />
            <path d={`M 96 ${22 + d} q 8 12 0 16 q -8 -4 0 -16 Z`} fill="#7FC8F8" opacity={1 - d / 34} />
            <path d={`M 22 ${30 + ((d + 15) % 30)} q 7 10 0 14 q -7 -4 0 -14 Z`} fill="#7FC8F8" opacity={1 - ((d + 15) % 30) / 34} />
          </g>
        );
      }
      case 'wetbed':
        return (
          <g>
            <rect x={8} y={34} width={14} height={76} rx={5} fill="#7A5236" />
            <rect x={14} y={66} width={100} height={26} rx={8} fill={C.violet[3]} />
            <rect x={22} y={52} width={34} height={18} rx={9} fill={w} />
            <ellipse cx={78} cy={72} rx={22} ry={7} fill="#F6D54A" opacity={0.85} />
            <path d="M 52 66 Q 70 56 112 60 L 112 66 Z" fill={C.violet[1]} />
            <rect x={104} y={60} width={10} height={50} rx={4} fill="#7A5236" />
            <path d="M 74 94 q 5 8 0 11 q -5 -3 0 -11 Z" fill="#F6D54A" />
          </g>
        );
      case 'lungs':
        return (
          <g>
            <rect x={56} y={8} width={8} height={40} rx={4} fill="#E8D8C8" />
            <path d="M 54 40 Q 30 34 18 64 Q 10 96 22 108 Q 40 114 52 98 Z" fill="#F29CBC" />
            <path d="M 66 40 Q 90 34 102 64 Q 110 96 98 108 Q 80 114 68 98 Z" fill="#F29CBC" />
            <path d="M 100 14 l 12 -8 M 106 28 l 12 0" stroke={y} strokeWidth={5} strokeLinecap="round" opacity={0.5 + 0.5 * Math.abs(Math.sin(f / 3))} />
          </g>
        );
    }
  })();
  return (
    <svg width={size} height={size} viewBox="0 0 120 120" style={{overflow: 'visible'}}>
      {body}
    </svg>
  );
};

/* ===================== Babak bernombor generik ===================== */
export type PointItem = {icon: React.ReactNode; text: React.ReactNode; a: number; bg?: string; size?: number};

/**
 * Susun atur #N: tajuk (y≈470), hero (kanan atas), senarai kad (y 820–1340), label bawah (#N oleh Video),
 * Dr. Azren kecil di bawah label.
 */
export const PointScene: React.FC<{
  p: SceneProps;
  title: string;
  titleSize?: number;
  bg: string;
  glow?: string;
  hero?: React.ReactNode;
  items: PointItem[];
  grid?: boolean;
  extra?: React.ReactNode;
  mood?: Mood;
  pose?: Pose;
  itemW?: number;
  titleTop?: number;
}> = ({p, title, titleSize = 84, titleTop = 530, bg, glow = C.violet[2], hero, items, grid, extra, mood = 'neutral', pose = 'point', itemW = 660}) => {
  const f = useCurrentFrame();
  const enter = interpolate(f, [0, 14], [0, 1], {...clamp, easing: Easing.out(Easing.back(1.3))});
  const hover = Math.sin(f / 10) * 8;
  return (
    <Camera dur={p.dur} to={1.05} panY={-10}>
      <AbsoluteFill style={{background: bg}} />
      <NightSky seed={title.length * 7} top="transparent" bottom="transparent" stars={30} dim={0.6} glow={glow} />
      {extra}
      <div style={{position: 'absolute', left: 60, top: titleTop, width: 560, opacity: enter, transform: `translateX(${(1 - enter) * -40}px)`}}>
        <Txt size={titleSize} color={C.yellow} style={{textShadow: '0 8px 0 rgba(18,11,51,.6)'}}>{title}</Txt>
      </div>
      {hero ? <div style={{position: 'absolute', left: 640, top: 440 + hover, width: 400, height: 360, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${enter})`}}>{hero}</div> : null}
      {grid
        ? items.map((it, i) => (
            <Pop key={i} at={it.a} style={{left: 50 + (i % 3) * 330, top: 830 + Math.floor(i / 3) * 270}}>
              <Tile icon={it.icon} text={it.text as string} bg={it.bg ?? (i % 2 ? C.violet[1] : C.navy)} w={310} h={250} size={it.size ?? 34} />
            </Pop>
          ))
        : items.map((it, i) => (
            <Pop key={i} at={it.a} style={{left: 50, top: 830 + i * 130}} origin="left center">
              <Chip icon={it.icon} text={it.text} w={itemW} bg={it.bg ?? (i % 2 ? C.violet[1] : C.navy)} size={it.size ?? 40} />
            </Pop>
          ))}
      <Who preset={p.preset} x={grid ? 620 : 720} y={1540} w={grid ? 400 : 330} mood={mood} pose={pose} />
    </Camera>
  );
};

/** Babak "Ini 5 perkara": nombor besar + Dr. Azren. */
export const FiveIntro: React.FC<{p: SceneProps; aFive: number; head: React.ReactNode; sub: string; glow?: string; children?: React.ReactNode}> = ({p, aFive, head, sub, glow = C.green, children}) => {
  const f = useCurrentFrame();
  return (
    <Camera dur={p.dur} to={1.06} panY={-15}>
      <NightSky seed={11} glow={glow} />
      {children}
      <Pop at={aFive} style={{left: 0, width: 1080, top: 900, display: 'flex', justifyContent: 'center'}}>
        <div style={{display: 'flex', alignItems: 'center', gap: 24}}>
          <Txt size={220} color={C.yellow} style={{textShadow: '0 10px 0 rgba(18,11,51,.6)'}}>5</Txt>
          <Txt size={64} style={{width: 420}}>{sub}</Txt>
        </div>
      </Pop>
      {head}
      <Who preset={p.preset} x={300} y={1300} w={480} mood="happy" pose={f >= aFive ? 'point' : 'wave'} />
    </Camera>
  );
};

/** Penutup standard: pil berturutan + Dr. Azren + penafian pendidikan. */
export const Closing: React.FC<{p: SceneProps; lines: {a: number; node: React.ReactNode}[]; aSaya: number}> = ({p, lines, aSaya}) => {
  const f = useCurrentFrame();
  return (
    <Camera dur={p.dur} to={1.06} panY={-15}>
      <AbsoluteFill style={{background: `linear-gradient(180deg, ${C.night[1]} 0%, ${C.violet[0]} 60%, ${C.pink[2]} 100%)`}} />
      <NightSky seed={23} glow={C.pink[0]} top="transparent" bottom="transparent" stars={50} />
      <Glow x={540} y={1000} r={560} color={C.green} opacity={0.25} />
      {lines.map((l, i) => (
        <Pop key={i} at={l.a} style={{left: 0, width: 1080, top: 460 + i * 135, display: 'flex', justifyContent: 'center'}}>
          {l.node}
        </Pop>
      ))}
      <Who preset={p.preset} x={290} y={460 + lines.length * 135 + 10} w={500} mood="happy" pose={f >= aSaya ? 'wave' : 'clasp'} />
      <Pop at={aSaya} style={{left: 0, width: 1080, top: 1560, display: 'flex', justifyContent: 'center'}}>
        <Pill text="Dr. Azren" bg={C.labelPink} size={58} />
      </Pop>
      <div style={{position: 'absolute', left: 0, top: 1700, width: 1080, textAlign: 'center', opacity: interpolate(f, [aSaya, aSaya + 10], [0, 1], clamp)}}>
        <Txt size={30} color={C.violet[4]}>Video ini untuk pendidikan, bukan diagnosis.</Txt>
      </div>
    </Camera>
  );
};

/** Pil putih dengan ikon (untuk penutup / hook). */
export const IconPill: React.FC<{icon: React.ReactNode; text: string; bg?: string; color?: string; size?: number}> = ({icon, text, bg = '#fff', color = C.navy, size = 44}) => (
  <div style={{display: 'flex', alignItems: 'center', gap: 16, background: bg, padding: '12px 32px 12px 16px', borderRadius: 48, boxShadow: '0 14px 34px rgba(18,11,51,.45)'}}>
    {icon}
    <Txt size={size} color={color} style={{whiteSpace: 'nowrap'}}>{text}</Txt>
  </div>
);
