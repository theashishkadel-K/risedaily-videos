// Day 17 remix — Clean your space, clear your mind. Studio clean (light) · single hero object (one desk stays
// in frame the whole film and gets cleared) · black + coral.
import React from 'react';
import { AbsoluteFill, useCurrentFrame } from 'remotion';
import t from './t17.json';
import { EASE, ManimLayer, OutlineFill, Pal, Reel, Roll, alpha, makeClock, mix, mulberry32, ramp } from './kit';
import { Col, L, Push, Stamp, Surface } from './W51';

const P: Pal = { bg: '#f3f0eb', ink: '#141414', ink2: '#3b3936', ink3: '#8b867f', main: '#ff6f61', two: '#e2483a' };
const C = makeClock(t as any);
export const DAY17R_DURATION = C.total;
const D = '"DM Sans", "DejaVu Sans", sans-serif';
const B = '"Gelasio", "DejaVu Serif", serif';

const rnd = mulberry32(17);
const JUNK = Array.from({ length: 13 }, () => ({ x: 230 + rnd() * 620, w: 50 + rnd() * 110, h: 24 + rnd() * 70, r: -14 + rnd() * 28, c: rnd() }));

// the hero object: one desk, seen from the front
const Desk: React.FC<{ clutter: number; clearAt?: number; trio?: number; phone?: number; jiggle?: boolean }> = ({ clutter, clearAt, trio = -1, phone = -1, jiggle }) => {
  const frame = useCurrentFrame();
  const gone = clearAt === undefined ? 0 : ramp(frame, clearAt, 14, EASE.snappy);
  const shown = Math.round(JUNK.length * clutter);
  return (
    <div style={{ position: 'absolute', left: 140, top: 1150, width: 800, height: 260 }}>
      {JUNK.slice(0, shown).map((j, i) => {
        const dir = j.x < 540 ? -1 : 1;
        const jig = jiggle ? Math.sin(frame / 3 + i) * 3 : 0;
        return <div key={i} style={{ position: 'absolute', left: j.x - 140 - j.w / 2 + dir * gone * 900, top: 40 - j.h + jig, width: j.w, height: j.h, borderRadius: 6, border: `5px solid ${j.c > 0.75 ? P.main : P.ink}`, background: j.c > 0.75 ? alpha(P.main, 0.25) : 'transparent', transform: `rotate(${j.r + dir * gone * 40}deg)`, opacity: 1 - gone }} />;
      })}
      {trio >= 0 && ['BOOK', 'PEN', 'WATER'].map((n, i) => {
        const s = ramp(frame, trio + i * 9, 9, EASE.snappy);
        const w = [150, 20, 70][i], h = [110, 120, 120][i];
        return <div key={n} style={{ position: 'absolute', left: [170, 390, 560][i], top: 40 - h - (1 - s) * 60, width: w, height: h, borderRadius: i === 2 ? 18 : 6, border: `6px solid ${i === 1 ? P.ink : P.main}`, background: i === 1 ? P.ink : alpha(P.main, 0.18), opacity: s }} />;
      })}
      {phone >= 0 && (() => {
        const g = ramp(frame, phone, 12, EASE.snappy);
        return <div style={{ position: 'absolute', left: 620 + g * 600, top: -14, width: 120, height: 54, borderRadius: 10, background: P.ink, transform: `rotate(${g * 30}deg)`, opacity: 1 - g * 0.6 }} />;
      })()}
      <div style={{ position: 'absolute', left: 0, top: 40, width: 800, height: 22, borderRadius: 6, background: P.ink }} />
      <div style={{ position: 'absolute', left: 50, top: 62, width: 18, height: 190, background: P.ink }} />
      <div style={{ position: 'absolute', right: 50, top: 62, width: 18, height: 190, background: P.ink }} />
    </div>
  );
};

const Sh: React.FC<{ k: number; seed: number; children: React.ReactNode }> = ({ k, seed, children }) => (
  <AbsoluteFill><Surface kind="studio" pal={P} seed={seed} /><Push len={C.len(k)} from={1} to={1.05} origin="50% 70%">{children}</Push></AbsoluteFill>
);
const top = (y: number): React.CSSProperties => ({ position: 'absolute', top: y, left: 50, right: 50, textAlign: 'center' });

const S1: React.FC = () => (
  <Sh k={0} seed={1}>
    <Col pb={0} style={{ justifyContent: 'flex-start', paddingTop: 250 }} gap={6}>
      <L at={-14} size={104} font={D} color={P.ink}>YOUR MESSY DESK</L>
      <L at={-10} size={70} font={B} w={700} color={P.ink2} italic>is fighting for</L>
      <L at={-6} size={124} font={D} color={P.main}>YOUR ATTENTION</L>
    </Col>
    <Desk clutter={1} jiggle />
  </Sh>
);

const S2: React.FC = () => (
  <Sh k={1} seed={2}>
    <L at={0} size={40} font={D} color={P.ink3} ls="0.14em" style={top(160)}>2011 · PRINCETON BRAIN-SCAN STUDY</L>
    <L at={C.at(1, 0.45)} size={62} font={B} w={700} color={P.ink} style={top(230)}>shapes in view competed for attention</L>
    <ManimLayer src="m/M17_Compete.webm" top={330} size={800} />
    <Desk clutter={1} jiggle />
  </Sh>
);

const S3: React.FC = () => (
  <Sh k={2} seed={3}>
    <L at={0} size={60} font={B} w={700} color={P.ink2} style={top(170)}>When they were organised…</L>
    <ManimLayer src="m/M17_Group.webm" top={240} size={820} />
    <L at={C.at(2, 0.5)} size={72} font={D} color={P.main} style={top(985)}>FOCUS GOT EASIER</L>
    <Desk clutter={1} />
  </Sh>
);

const S4: React.FC = () => {
  const frame = useCurrentFrame();
  const x = ramp(frame, C.at(3, 0.25), 8, EASE.snappy);
  return (
    <Sh k={3} seed={4}>
      <Col pb={0} style={{ justifyContent: 'flex-start', paddingTop: 300 }} gap={30}>
        <div style={{ position: 'relative' }}>
          <L at={0} size={92} font={D} color={P.ink3}>A PERFECT ROOM</L>
          <div style={{ position: 'absolute', left: -10, right: -10, top: '52%', height: 10, background: P.main, transform: `scaleX(${x})`, transformOrigin: 'left' }} />
        </div>
        <L at={C.at(3, 0.5)} size={70} font={B} w={700} color={P.ink2} italic>You need</L>
        <L at={C.at(3, 0.6)} size={124} font={D} color={P.ink}>ONE CLEAR</L>
        <L at={C.at(3, 0.68)} size={124} font={D} color={P.main}>SURFACE.</L>
      </Col>
      <Desk clutter={1} clearAt={C.at(3, 0.6)} />
    </Sh>
  );
};

const S5: React.FC = () => (
  <Sh k={4} seed={5}>
    <L at={0} size={70} font={B} w={700} color={P.ink2} style={top(330)}>Give it</L>
    <OutlineFill word="5 MIN" pal={P} start={2} pop={C.at(4, 0.4)} cy={740} size={200} ring={300} />
    <Desk clutter={0} />
  </Sh>
);

const S6: React.FC = () => (
  <Sh k={5} seed={6}>
    <L at={0} size={84} font={D} color={P.ink} style={top(170)}>CLEAR IT ALL.</L>
    <ManimLayer src="m/M17_Clear.webm" top={300} size={760} />
    <L at={C.at(5, 0.45)} size={56} font={B} w={700} color={P.two} style={top(1040)}>Put back only what this task needs.</L>
    <Desk clutter={0} />
  </Sh>
);

const S7: React.FC = () => (
  <Sh k={6} seed={7}>
    <Col pb={0} style={{ justifyContent: 'flex-start', paddingTop: 280 }} gap={22}>
      <Stamp at={0} size={120} font={D} color={P.ink} rot={-2}>BOOK.</Stamp>
      <Stamp at={C.at(6, 0.2)} size={120} font={D} color={P.ink} rot={2}>PEN.</Stamp>
      <Stamp at={C.at(6, 0.4)} size={120} font={D} color={P.ink} rot={-2}>WATER.</Stamp>
      <Stamp at={C.at(6, 0.7)} size={130} font={D} color={P.main} border={P.main} rot={-6}>DONE!</Stamp>
    </Col>
    <Desk clutter={0} trio={0} />
  </Sh>
);

const S8: React.FC = () => (
  <Sh k={7} seed={8}>
    <Col pb={0} style={{ justifyContent: 'flex-start', paddingTop: 340 }} gap={20}>
      <L at={0} size={96} font={D} color={P.ink}>YOUR PHONE?</L>
      <L at={C.at(7, 0.35)} size={124} font={D} color={P.main}>OUT OF SIGHT.</L>
      <L at={C.at(7, 0.7)} size={70} font={B} w={700} color={P.ink2} italic>Out of the fight.</L>
    </Col>
    <Desk clutter={0} trio={-30} phone={C.at(7, 0.35)} />
  </Sh>
);

const S9: React.FC = () => (
  <Sh k={8} seed={9}>
    <Col pb={0} style={{ justifyContent: 'flex-start', paddingTop: 260 }} gap={10}>
      <L at={0} size={100} font={D} color={P.ink}>CLEAR SPACE.</L>
      <L at={C.at(8, 0.3)} size={100} font={D} color={P.ink}>CLEAR HEAD.</L>
      <Roll words={['LATER', 'MAYBE', 'START!']} steps={[C.at(8, 0.55), C.at(8, 0.72)]} pal={P} size={140} />
    </Col>
    <Desk clutter={0} trio={-30} />
  </Sh>
);

const S10: React.FC = () => (
  <Sh k={9} seed={10}>
    <Col pb={0} style={{ justifyContent: 'flex-start', paddingTop: 280 }} gap={10}>
      <L at={0} size={70} font={B} w={700} color={P.ink2} italic>Your desk is fighting for your attention.</L>
      <Stamp at={C.at(9, 0.55)} size={112} font={D} color={P.main} border={P.main} rot={-4}>WIN THE FIGHT.</Stamp>
    </Col>
    <Desk clutter={0} trio={-30} />
  </Sh>
);

const S11: React.FC = () => (
  <Sh k={10} seed={11}>
    <Col pb={0} style={{ justifyContent: 'flex-start', paddingTop: 260 }} gap={8}>
      <L at={0} size={90} font={D} color={P.ink}>WHAT’S ON</L>
      <L at={3} size={150} font={D} color={P.main}>YOUR DESK</L>
      <L at={6} size={90} font={D} color={P.ink}>RIGHT NOW?</L>
      <L at={C.at(10, 0.5)} size={46} font={D} color={P.ink2} ls="0.15em" style={{ marginTop: 40 }}>COMMENT IT BELOW ↓</L>
    </Col>
    <Desk clutter={0} trio={-30} />
  </Sh>
);

export const Day17R: React.FC = () => <Reel pal={P} clock={C} shots={[S1, S2, S3, S4, S5, S6, S7, S8, S9, S10, S11]} />;
