// Day 18 remix — Yuvraj Singh: World Cup hero, then cancer, then back. Evidence wall (pins and red string) ·
// before / after split (a pinned red-string divider slides between "2011 · the hero" and "2012 · the fight") · ink + red.
import React from 'react';
import { AbsoluteFill, useCurrentFrame } from 'remotion';
import t from './t18.json';
import { EASE, ManimLayer, Pal, Reel, alpha, makeClock, mix, ramp } from './kit';
import { Stamp, Surface } from './W51';

const P: Pal = { bg: '#8d6843', ink: '#1d1d24', ink2: '#3a3a44', ink3: '#7a7266', main: '#d62828', two: '#f2c14e' };
const PAPER = '#fbf6ea';
const C = makeClock(t as any);
export const DAY18R_DURATION = C.total;
const D = '"Bitter", "DejaVu Serif", serif';
const T = '"Courier 10 Pitch", "Courier", monospace';

const RATIO = [0.5, 0.74, 0.74, 0.5, 0.26, 0.26, 0.26, 0.5, 0.5, 0.5];   // left panel share per shot

const Split: React.FC<{ k: number }> = ({ k }) => {
  const frame = useCurrentFrame();
  const r = mix(RATIO[Math.max(0, k - 1)], RATIO[k], ramp(frame, 0, 16, EASE.snappy));
  const x = 1080 * r;
  const dimL = RATIO[k] < 0.5 ? 0.45 : 0, dimR = RATIO[k] > 0.5 ? 0.45 : 0;
  return (
    <>
      <div style={{ position: 'absolute', left: 0, top: 0, width: x, height: 1920, background: `rgba(10,6,2,${dimL})` }} />
      <div style={{ position: 'absolute', left: x, top: 0, right: 0, height: 1920, background: `rgba(10,6,2,${dimR})` }} />
      <svg width={1080} height={1920} style={{ position: 'absolute', inset: 0 }}>
        <path d={`M${x} 70 Q ${x + 14} 700 ${x - 6} 1400`} stroke={P.main} strokeWidth={5} fill="none" />
        {[70, 1400].map((y) => <circle key={y} cx={x} cy={y} r={14} fill={P.two} stroke="#6b4a12" strokeWidth={3} />)}
      </svg>
      <div style={{ position: 'absolute', left: 0, width: x, top: 110, textAlign: 'center', fontFamily: T, fontSize: 34, fontWeight: 700, color: PAPER, opacity: 0.85 }}>2011 · THE HERO</div>
      <div style={{ position: 'absolute', left: x, right: 0, top: 110, textAlign: 'center', fontFamily: T, fontSize: 34, fontWeight: 700, color: PAPER, opacity: 0.85 }}>2012 · THE FIGHT</div>
    </>
  );
};

// a paper note pinned to the wall
const Note: React.FC<{ at: number; cx: number; y: number; w: number; rot?: number; children: React.ReactNode }> = ({ at, cx, y, w, rot = 0, children }) => {
  const frame = useCurrentFrame();
  const s = ramp(frame, at, 10, EASE.snappy);
  return (
    <div style={{ position: 'absolute', left: cx - w / 2, top: y, width: w, padding: '34px 30px 30px', background: PAPER, boxShadow: '0 14px 30px rgba(0,0,0,0.35)', textAlign: 'center', opacity: Math.min(1, s * 1.5), transform: `rotate(${rot}deg) translateY(${(1 - s) * -40}px) scale(${mix(1.08, 1, s).toFixed(3)})` }}>
      <div style={{ position: 'absolute', left: w / 2 - 13, top: -10, width: 26, height: 26, borderRadius: 13, background: P.main, boxShadow: '0 3px 6px rgba(0,0,0,0.4)' }} />
      {children}
    </div>
  );
};
const tx = (size: number, color = P.ink, font = D, w = 800): React.CSSProperties => ({ fontFamily: font, fontSize: size, fontWeight: w, color, lineHeight: 1.05 });

const Sh: React.FC<{ k: number; seed: number; children: React.ReactNode }> = ({ k, seed, children }) => (
  <AbsoluteFill><Surface kind="cork" pal={P} seed={seed} /><Split k={k} />{children}</AbsoluteFill>
);
const LX = (k: number) => 540 * RATIO[k];              // centre of left panel
const RX = (k: number) => 540 + 540 * RATIO[k];        // centre of right panel

const S1: React.FC = () => (
  <Sh k={0} seed={1}>
    <Note at={-14} cx={LX(0)} y={330} w={460} rot={-3}><div style={tx(70)}>WORLD CUP</div><div style={tx(96, P.main)}>HERO.</div></Note>
    <Note at={-8} cx={RX(0)} y={430} w={460} rot={3}><div style={tx(70)}>COUGHING</div><div style={tx(96, P.main)}>BLOOD.</div></Note>
    <Note at={C.at(0, 0.6)} cx={540} y={880} w={760} rot={-1}><div style={tx(58, P.ink, T, 700)}>…and he didn’t know why.</div></Note>
  </Sh>
);

const S2: React.FC = () => (
  <Sh k={1} seed={2}>
    <Note at={0} cx={LX(1)} y={230} w={700} rot={-2}><div style={tx(76)}>YUVRAJ SINGH</div><div style={tx(40, P.ink2, T, 700)}>India · World Cup 2011</div></Note>
    <div style={{ position: 'absolute', left: 540 - 330, top: 500, width: 660, height: 660, background: alpha(PAPER, 0.94), boxShadow: '0 14px 30px rgba(0,0,0,0.35)', transform: 'rotate(1deg)' }} />
    <ManimLayer src="m/M18_Stats.webm" top={470} size={720} opacity={1} />
    <Note at={C.at(1, 0.7)} cx={LX(1)} y={1180} w={700} rot={2}><div style={tx(52, P.main)}>PLAYER OF THE TOURNAMENT</div></Note>
  </Sh>
);

const S3: React.FC = () => (
  <Sh k={2} seed={3}>
    <Note at={0} cx={LX(2)} y={280} w={640} rot={2}><div style={tx(44, P.ink2, T, 700)}>vs WEST INDIES · CHENNAI</div><div style={tx(220, P.main)}>113</div></Note>
    <Note at={C.at(2, 0.5)} cx={LX(2)} y={830} w={680} rot={-2}><div style={tx(54)}>dehydrated and vomiting on the field</div><div style={{ ...tx(30, P.ink3, T, 700), marginTop: 12 }}>— ESPNcricinfo, 20 Mar 2011</div></Note>
  </Sh>
);

const S4: React.FC = () => (
  <Sh k={3} seed={4}>
    <Note at={0} cx={540} y={480} w={820} rot={-1.5}><div style={tx(86)}>“I was coughing</div><div style={tx(110, P.main)}>blood.”</div><div style={{ ...tx(34, P.ink3, T, 700), marginTop: 18 }}>— Yuvraj Singh, recalling it in 2014</div></Note>
  </Sh>
);

const S5: React.FC = () => (
  <Sh k={4} seed={5}>
    <Note at={0} cx={RX(4)} y={300} w={700} rot={2}><div style={tx(48, P.ink2, T, 700)}>FEBRUARY 2012</div><div style={tx(100, P.main)}>DIAGNOSIS</div></Note>
    <Note at={C.at(4, 0.45)} cx={RX(4)} y={720} w={700} rot={-2}><div style={tx(60)}>A rare cancer:</div><div style={tx(48, P.ink2, D, 700)}>a tumour between his lungs</div><div style={{ ...tx(30, P.ink3, T, 700), marginTop: 12 }}>(mediastinal seminoma)</div></Note>
  </Sh>
);

const S6: React.FC = () => (
  <Sh k={5} seed={6}>
    <Note at={0} cx={RX(5)} y={430} w={680} rot={-2}><div style={tx(150, P.main)}>CHEMO</div><div style={tx(110)}>× 3</div><div style={{ ...tx(44, P.ink2, T, 700), marginTop: 10 }}>Indianapolis, USA</div></Note>
  </Sh>
);

const S7: React.FC = () => (
  <Sh k={6} seed={7}>
    <Note at={0} cx={RX(6)} y={200} w={700} rot={1}><div style={tx(44, P.ink2, T, 700)}>SEPTEMBER 2012</div><div style={tx(74, P.main)}>BACK FOR INDIA!</div></Note>
    <div style={{ position: 'absolute', left: RX(6) - 380, top: 460, width: 760, height: 760, background: alpha(PAPER, 0.92), boxShadow: '0 14px 30px rgba(0,0,0,0.35)', transform: 'rotate(-1deg)' }} />
    <ManimLayer src="m/M18_String.webm" top={460} size={760} />
  </Sh>
);

const S8: React.FC = () => (
  <Sh k={7} seed={8}>
    <Note at={0} cx={RX(7)} y={300} w={500} rot={2}><div style={tx(44, P.ink2, T, 700)}>2017 · vs ENGLAND</div><div style={tx(200, P.main)}>150</div></Note>
    <Note at={C.at(7, 0.55)} cx={540} y={860} w={800} rot={-1.5}><div style={tx(66)}>his best ever ODI score</div></Note>
  </Sh>
);

const S9: React.FC = () => (
  <Sh k={8} seed={9}>
    <Note at={0} cx={540} y={330} w={900} rot={-1}>
      <div style={tx(62, P.ink, D, 700)}>“I have failed more times than I have succeeded,</div>
      <div style={{ ...tx(80, P.main), marginTop: 16 }}>but I never gave up.”</div>
      <div style={{ ...tx(32, P.ink3, T, 700), marginTop: 20 }}>— Yuvraj Singh, retirement, June 2019</div>
    </Note>
  </Sh>
);

const S10: React.FC = () => (
  <Sh k={9} seed={10}>
    <Note at={0} cx={LX(9)} y={260} w={420} rot={-3}><div style={tx(90)}>HERO.</div></Note>
    <Note at={6} cx={RX(9)} y={330} w={420} rot={2}><div style={tx(72, P.ink2)}>PATIENT.</div></Note>
    <div style={{ position: 'absolute', top: 640, left: 0, right: 0, display: 'flex', justifyContent: 'center' }}>
      <Stamp at={C.at(9, 0.2)} size={130} font={D} color={PAPER} rot={-3}><span style={{ background: P.main, padding: '6px 30px' }}>HERO AGAIN!</span></Stamp>
    </div>
    <Note at={C.at(9, 0.45)} cx={540} y={940} w={820} rot={1}><div style={tx(62)}>What’s your comeback?</div><div style={{ ...tx(40, P.main, T, 700), marginTop: 10 }}>COMMENT BELOW ↓</div></Note>
  </Sh>
);

export const Day18R: React.FC = () => <Reel pal={P} clock={C} shots={[S1, S2, S3, S4, S5, S6, S7, S8, S9, S10]} />;
