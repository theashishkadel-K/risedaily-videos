// Day 14 remix — Failure is data. Chalkboard (chalk on slate) · sideways drift with tilts · chalk yellow + pink.
import React from 'react';
import { AbsoluteFill, useCurrentFrame } from 'remotion';
import t from './t14.json';
import { EASE, ListRow, ManimLayer, Marker, Pal, Reel, Roll, alpha, makeClock, ramp } from './kit';
import { Col, L, Stamp, Surface, Tilt } from './W51';

const P: Pal = { bg: '#1d2a26', ink: '#f4f1e8', ink2: '#d6d2c4', ink3: '#93a79e', main: '#f6e27a', two: '#f59ac0' };
const C = makeClock(t as any);
export const DAY14R_DURATION = C.total;
const D = '"Fira Sans", "DejaVu Sans", sans-serif';
const B = '"Bitter", "DejaVu Serif", serif';
const chalk = (c: string) => ({ textShadow: `0 0 3px ${alpha(c, 0.55)}, 1px 1px 0 ${alpha(c, 0.25)}` });

const Sh: React.FC<{ k: number; seed: number; dir?: number; e0?: number; children: React.ReactNode }> = ({ k, seed, dir = 1, e0, children }) => (
  <AbsoluteFill><Surface kind="chalk" pal={P} seed={seed} /><Tilt len={C.len(k)} dir={dir} e0={e0}>{children}</Tilt></AbsoluteFill>
);

const S1: React.FC = () => (
  <Sh k={0} seed={1} e0={-12}>
    <Col gap={20}>
      <L at={-14} size={150} font={D} w={900} color={P.ink} style={chalk(P.ink)}>YOU FAILED?</L>
      <Stamp at={C.at(0, 0.25)} size={200} font={D} color={P.main} border={P.main} rot={-6}>GOOD.</Stamp>
      <div style={{ position: 'relative', marginTop: 40 }}>
        <L at={C.at(0, 0.6)} size={84} font={B} w={700} color={P.ink2} italic>Now read the data.</L>
        <Marker len={560} start={C.at(0, 0.85)} color={alpha(P.two, 0.85)} seed={3} bottom={-36} left={60} thick={0.8} />
      </div>
    </Col>
  </Sh>
);

const S2: React.FC = () => (
  <Sh k={1} seed={2} dir={-1}>
    <Col gap={18}>
      <L at={0} size={54} font={D} w={800} color={P.two} ls="0.3em" style={chalk(P.two)}>THE TRAP</L>
      <L at={4} size={80} font={B} w={700} color={P.ink2}>We learn</L>
      <L at={C.at(1, 0.3)} size={210} font={D} w={900} color={P.main} style={chalk(P.main)}>LESS</L>
      <L at={C.at(1, 0.55)} size={70} font={B} w={700} color={P.ink2}>from our own failures.</L>
    </Col>
  </Sh>
);

const S3: React.FC = () => (
  <Sh k={2} seed={3}>
    <Col pb={0} style={{ justifyContent: 'flex-start', paddingTop: 170 }} gap={8}>
      <L at={0} size={44} font={D} w={800} color={P.ink3} ls="0.12em">2019 STUDY · PSYCHOLOGICAL SCIENCE</L>
      <L at={C.at(2, 0.05)} size={50} font={B} w={700} color={P.ink}>failure feedback &lt; success feedback</L>
    </Col>
    <ManimLayer src="m/M14_Learn.webm" top={370} size={820} />
    <Col pb={0} style={{ justifyContent: 'flex-start', paddingTop: 1190 }} gap={0}>
      <L at={C.at(2, 0.6)} size={72} font={D} w={900} color={P.two} style={chalk(P.two)}>EGO STINGS → WE TUNE OUT</L>
    </Col>
  </Sh>
);

const S4: React.FC = () => (
  <Sh k={3} seed={4} dir={-1}>
    <Col gap={14}>
      <L at={0} size={46} font={D} w={800} color={P.ink3} ls="0.2em">SPANX FOUNDER</L>
      <L at={3} size={140} font={D} w={900} color={P.ink} style={chalk(P.ink)}>SARA</L>
      <L at={6} size={140} font={D} w={900} color={P.ink} style={chalk(P.ink)}>BLAKELY</L>
      <L at={C.at(3, 0.55)} size={70} font={B} w={700} color={P.main} italic style={{ marginTop: 40 }}>…grew up with one dinner question.</L>
    </Col>
  </Sh>
);

const S5: React.FC = () => (
  <Sh k={4} seed={5}>
    <Col gap={20}>
      <L at={0} size={56} font={B} w={700} color={P.ink3} italic>Her dad asked:</L>
      <L at={4} size={112} font={D} w={900} color={P.main} style={{ ...chalk(P.main), lineHeight: 1.08 }}>“What did you guys fail at this week?”</L>
      <L at={C.at(4, 0.75)} size={36} font={B} w={600} color={P.ink2} style={{ marginTop: 30 }}>— as told by Sara Blakely (CNBC, 2019)</L>
    </Col>
  </Sh>
);

const S6: React.FC = () => {
  const frame = useCurrentFrame();
  const x = ramp(frame, C.at(5, 0.7), 8, EASE.snappy);
  return (
    <Sh k={5} seed={6} dir={-1}>
      <Col gap={16}>
        <L at={0} size={62} font={B} w={700} color={P.ink2}>For her, failure meant</L>
        <L at={C.at(5, 0.25)} size={150} font={D} w={900} color={P.two} style={chalk(P.two)}>NOT TRYING.</L>
        <div style={{ position: 'relative', marginTop: 30 }}>
          <L at={C.at(5, 0.55)} size={90} font={D} w={800} color={P.ink3}>not the outcome</L>
          <svg width={720} height={120} style={{ position: 'absolute', left: -40, top: -6 }}>
            <line x1={10} y1={100} x2={10 + 690 * x} y2={100 - 85 * x} stroke={P.main} strokeWidth={12} strokeLinecap="round" />
          </svg>
        </div>
      </Col>
    </Sh>
  );
};

const S7: React.FC = () => (
  <Sh k={6} seed={7}>
    <Col pb={0} style={{ justifyContent: 'flex-start', paddingTop: 190 }} gap={0}>
      <L at={0} size={56} font={B} w={700} color={P.ink2}>Treat every fail like a</L>
      <L at={C.at(6, 0.05)} size={120} font={D} w={900} color={P.main} style={chalk(P.main)}>LAB RESULT</L>
    </Col>
    <ManimLayer src="m/M14_Loop.webm" top={470} size={880} />
  </Sh>
);

const S8: React.FC = () => (
  <Sh k={7} seed={8} dir={-1}>
    <Col gap={28} style={{ alignItems: 'flex-start', paddingLeft: 150 }}>
      <L at={0} size={60} font={D} w={800} color={P.ink3} ls="0.15em">TONIGHT, WRITE:</L>
      <ListRow text="1 fail" start={C.at(7, 0.15)} pal={P} width={800} />
      <ListRow text="1 lesson from it" start={C.at(7, 0.4)} pal={P} width={800} />
      <L at={C.at(7, 0.7)} size={80} font={B} w={700} color={P.two} italic>Two lines. That’s it.</L>
    </Col>
  </Sh>
);

const S9: React.FC = () => (
  <Sh k={8} seed={9}>
    <Col gap={10}>
      <L at={0} size={80} font={D} w={900} color={P.ink}>YOU FAILED? GOOD.</L>
      <L at={C.at(8, 0.4)} size={60} font={B} w={700} color={P.ink2} style={{ marginTop: 30 }}>A fail is just</L>
      <Roll words={['A VERDICT', 'FEEDBACK', 'DATA.']} steps={[C.at(8, 0.5), C.at(8, 0.75)]} pal={P} size={150} />
    </Col>
  </Sh>
);

const S10: React.FC = () => (
  <Sh k={9} seed={10} dir={-1}>
    <Col gap={12}>
      <L at={0} size={80} font={D} w={900} color={P.ink}>WHAT DID YOU</L>
      <L at={3} size={150} font={D} w={900} color={P.main} style={chalk(P.main)}>FAIL AT</L>
      <L at={6} size={80} font={D} w={900} color={P.ink}>THIS WEEK?</L>
      <L at={C.at(9, 0.5)} size={46} font={D} w={800} color={P.two} ls="0.15em" style={{ marginTop: 50 }}>COMMENT IT BELOW ↓</L>
    </Col>
  </Sh>
);

export const Day14R: React.FC = () => <Reel pal={P} clock={C} shots={[S1, S2, S3, S4, S5, S6, S7, S8, S9, S10]} />;
