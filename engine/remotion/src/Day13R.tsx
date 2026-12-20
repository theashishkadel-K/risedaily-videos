// Day 13 remix — Dalai Lama on compassion. Pencil sketch (graphite on paper) · vertical scroll · graphite + orange.
import React from 'react';
import { AbsoluteFill, useCurrentFrame } from 'remotion';
import t from './t13.json';
import { EASE, ManimLayer, Marker, OutlineFill, ListRow, Pal, Reel, alpha, makeClock, mix, ramp } from './kit';
import { Col, L, Stamp, Surface, VScroll } from './W51';

const P: Pal = { bg: '#ebe6da', ink: '#262624', ink2: '#45423c', ink3: '#8a8780', main: '#e8641e', two: '#c24f10' };
const C = makeClock(t as any);
export const DAY13R_DURATION = C.total;
const D = '"Archivo Black", "DejaVu Sans", sans-serif';
const B = '"Crimson Text", "DejaVu Serif", serif';

const Sh: React.FC<{ k: number; seed: number; e0?: number; children: React.ReactNode }> = ({ k, seed, e0, children }) => (
  <AbsoluteFill><Surface kind="paper" pal={P} seed={seed} /><VScroll len={C.len(k)} e0={e0}>{children}</VScroll></AbsoluteFill>
);

const S1: React.FC = () => (
  <Sh k={0} seed={1} e0={-12}>
    <Col gap={18}>
      <L at={-14} size={70} font={B} color={P.ink2} w={600} italic>Want to be</L>
      <L at={-10} size={190} font={D} color={P.main}>HAPPIER</L>
      <div style={{ position: 'relative' }}>
        <L at={-6} size={110} font={D} color={P.ink}>TONIGHT?</L>
        <Marker len={620} start={C.at(0, 0.3)} color={alpha(P.main, 0.8)} seed={13} bottom={-34} left={0} />
      </div>
      <L at={C.at(0, 0.55)} size={50} font={B} color={P.ink2} w={600} style={{ marginTop: 50 }}>The Dalai Lama answered it in one line.</L>
    </Col>
  </Sh>
);

const Quote: React.FC<{ k: number; lead: string; source?: boolean }> = ({ k, lead, source }) => {
  const frame = useCurrentFrame();
  const fill = ramp(frame, C.at(k, 0.55), 10, EASE.snappy);
  return (
    <Sh k={k} seed={k + 2}>
      <Col gap={20}>
        <L at={0} size={200} font={B} color={alpha(P.main, 0.55)} w={700} style={{ height: 110, marginBottom: 10 }}>“</L>
        <L at={2} size={66} font={B} color={P.ink} w={700}>{lead}</L>
        <div style={{ position: 'relative', marginTop: 20 }}>
          <L at={C.at(k, 0.45)} size={104} font={D} color={P.ink}>practice</L>
          <div style={{ fontFamily: D, fontSize: 124, color: P.main, opacity: Math.min(1, fill * 1.5), transform: `scale(${mix(1.6, 1, fill).toFixed(3)})` }}>COMPASSION.</div>
        </div>
        {source && <L at={C.at(k, 0.85)} size={42} font={B} color={P.ink2} w={600} italic style={{ marginTop: 40 }}>— Dalai Lama · “The purpose of life is to be happy”<br />dalailama.com (India Today, 2021)</L>}
      </Col>
    </Sh>
  );
};
const S2: React.FC = () => <Quote k={1} lead="If you want others to be happy," />;
const S3: React.FC = () => <Quote k={2} lead="If you want to be happy," source />;

const S4: React.FC = () => (
  <Sh k={3} seed={6}>
    <L at={0} size={70} font={B} color={P.ink2} w={600} style={{ position: 'absolute', top: 330, left: 0, right: 0, textAlign: 'center' }}>Same answer.</L>
    <OutlineFill word="TWICE" pal={P} start={C.at(3, 0.1)} pop={C.at(3, 0.35)} cy={760} size={200} ring={330} />
    <L at={C.at(3, 0.6)} size={66} font={D} color={P.main} style={{ position: 'absolute', top: 1170, left: 0, right: 0, textAlign: 'center' }}>THAT’S THE POINT.</L>
  </Sh>
);

const S5: React.FC = () => (
  <Sh k={4} seed={7}>
    <ManimLayer src="m/M13_Roads.webm" top={430} size={900} />
    <Col pb={0} style={{ justifyContent: 'flex-start', paddingTop: 210 }} gap={6}>
      <L at={0} size={64} font={B} color={P.ink2} w={600}>Your happiness and theirs:</L>
      <L at={C.at(4, 0.55)} size={120} font={D} color={P.main}>ONE ROAD.</L>
    </Col>
  </Sh>
);

const S6: React.FC = () => {
  const frame = useCurrentFrame();
  const strike = ramp(frame, C.at(5, 0.2), 8, EASE.snappy);
  return (
    <Sh k={5} seed={8}>
      <Col pb={0} style={{ justifyContent: 'flex-start', paddingTop: 200 }} gap={10}>
        <div style={{ position: 'relative' }}>
          <L at={0} size={84} font={D} color={P.ink3}>NOT WEAKNESS</L>
          <div style={{ position: 'absolute', left: -10, right: -10, top: '52%', height: 10, background: P.main, transform: `scaleX(${strike})`, transformOrigin: 'left' }} />
        </div>
        <L at={C.at(5, 0.35)} size={130} font={D} color={P.ink}>A SKILL.</L>
      </Col>
      <ManimLayer src="m/M13_Reps.webm" top={520} size={860} />
    </Sh>
  );
};

const S7: React.FC = () => (
  <Sh k={6} seed={9}>
    <ManimLayer src="m/M13_Ripple.webm" top={420} size={920} />
    <Col pb={0} style={{ justifyContent: 'flex-start', paddingTop: 190 }} gap={4}>
      <L at={0} size={56} font={B} color={P.ink2} w={600}>Today, one rep:</L>
      <L at={C.at(6, 0.2)} size={104} font={D} color={P.main}>ONE KIND ACT</L>
    </Col>
    <L at={C.at(6, 0.65)} size={52} font={B} color={P.ink} w={700} italic style={{ position: 'absolute', top: 1310, left: 0, right: 0, textAlign: 'center' }}>expecting nothing back.</L>
  </Sh>
);

const S8: React.FC = () => (
  <Sh k={7} seed={10}>
    <Col gap={30} style={{ alignItems: 'flex-start', paddingLeft: 110 }}>
      <ListRow text="Text the friend who’s struggling." start={C.at(7, 0.02)} pal={P} width={900} />
      <ListRow text="Thank the one nobody thanks." start={C.at(7, 0.5)} pal={P} width={900} />
    </Col>
  </Sh>
);

const S9: React.FC = () => (
  <Sh k={8} seed={11}>
    <Col gap={16}>
      <L at={0} size={64} font={B} color={P.ink2} w={600} italic>Happier tonight?</L>
      <L at={C.at(8, 0.35)} size={92} font={D} color={P.ink}>START WITH</L>
      <Stamp at={C.at(8, 0.6)} size={120} font={D} color={P.main} rot={-3}>SOMEONE ELSE.</Stamp>
    </Col>
  </Sh>
);

const S10: React.FC = () => (
  <Sh k={9} seed={12}>
    <Col gap={14}>
      <L at={0} size={84} font={D} color={P.ink}>WHO WILL</L>
      <L at={3} size={84} font={D} color={P.ink}>YOU HELP</L>
      <L at={6} size={150} font={D} color={P.main}>TODAY?</L>
      <L at={C.at(9, 0.5)} size={46} font={D} color={P.ink2} ls="0.12em" style={{ marginTop: 50 }}>COMMENT ONE NAME ↓</L>
    </Col>
  </Sh>
);

export const Day13R: React.FC = () => <Reel pal={P} clock={C} shots={[S1, S2, S3, S4, S5, S6, S7, S8, S9, S10]} />;
