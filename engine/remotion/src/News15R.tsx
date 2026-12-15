// News 15 Dec 2026 — Duke women's soccer: three lost finals, then the first national title.
// "Pitch night" palette (green-black · gold · coral), left-aligned editorial layout,
// camera = slow pull-out with a lateral slide (last week: push-in with rise / tilt / drift).
import React from 'react';
import { AbsoluteFill, useCurrentFrame } from 'remotion';
import tn from './t15n.json';
import { Bg, EASE, ListRow, ManimLayer, Marker, OutlineFill, Reel, SANS, SERIF, alpha, makeClock, mix, ramp, rise, type, type Pal } from './kit';

const P: Pal = { bg: '#04140f', ink: '#f3fff8', ink2: '#cfe6da', ink3: '#7fa391', main: '#ffd23f', two: '#ff5a4e' };
const C = makeClock(tn as any);
export const NEWS15R_DURATION = C.total;
const L = 96; // left margin

const Pull: React.FC<{ k: number; dir?: number; children: React.ReactNode }> = ({ k, dir = 1, children }) => {
  const frame = useCurrentFrame();
  const e = ramp(frame, 0, C.len(k), EASE.linear);
  return <AbsoluteFill style={{ transform: `scale(${mix(1.07, 1, e).toFixed(4)}) translateX(${(dir * mix(18, -18, e)).toFixed(2)}px)` }}>{children}</AbsoluteFill>;
};

const Kicker: React.FC<{ text: string; top: number; color?: string; start?: number }> = ({ text, top, color = P.ink3, start = 0 }) => {
  const frame = useCurrentFrame();
  return (
    <div style={{ position: 'absolute', top, left: L, display: 'flex', alignItems: 'center', gap: 22, ...rise(frame, start) }}>
      <div style={{ width: 64, height: 8, background: color }} />
      <div style={{ ...type(40, 600, { mono: true }), letterSpacing: '0.26em', color }}>{text}</div>
    </div>
  );
};

const Line: React.FC<{ top: number; size: number; color: string; start: number; children: React.ReactNode; font?: string; weight?: number; italic?: boolean }> = ({ top, size, color, start, children, font = SANS, weight = 800, italic }) => {
  const frame = useCurrentFrame();
  return <div style={{ position: 'absolute', top, left: L, right: 60, ...type(size, weight), fontFamily: font, fontStyle: italic ? 'italic' : undefined, color, lineHeight: 1.02, ...rise(frame, start) }}>{children}</div>;
};

const Chips: React.FC<{ start: number; top: number }> = ({ start, top }) => {
  const frame = useCurrentFrame();
  return (
    <div style={{ position: 'absolute', top, left: L, display: 'flex', gap: 30 }}>
      {[0, 1, 2].map((i) => {
        const e = ramp(frame, start + i * 4, 10, EASE.snappy);
        return (
          <div key={i} style={{ width: 120, height: 120, borderRadius: 60, border: `7px solid ${P.two}`, background: alpha(P.two, 0.14), display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: e, transform: `scale(${mix(1.6, 1, e).toFixed(3)})` }}>
            <span style={{ ...type(78, 800), fontFamily: SANS, color: P.two }}>✕</span>
          </div>
        );
      })}
    </div>
  );
};

// hook card: used again at the end so the loop is seamless
const Hook: React.FC = () => (
  <AbsoluteFill>
    <div style={{ position: 'absolute', top: 330, left: L, ...type(60, 600, { mono: true }), letterSpacing: '0.24em', color: P.ink3 }}>DUKE · NCAA SOCCER</div>
    <div style={{ position: 'absolute', top: 430, left: L, ...type(190, 800), fontFamily: SANS, color: P.ink, lineHeight: 0.95 }}>THREE<br />FINALS.</div>
    <div style={{ position: 'absolute', top: 830, left: L, ...type(190, 800), fontFamily: SANS, color: P.two, lineHeight: 0.95, textShadow: `0 0 60px ${alpha(P.two, 0.3)}` }}>THREE<br />LOSSES.</div>
    <div style={{ position: 'absolute', top: 1250, left: L, display: 'flex', gap: 30 }}>
      {[0, 1, 2].map((i) => (
        <div key={i} style={{ width: 120, height: 120, borderRadius: 60, border: `7px solid ${P.two}`, background: alpha(P.two, 0.14), display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <span style={{ ...type(78, 800), fontFamily: SANS, color: P.two }}>✕</span>
        </div>
      ))}
    </div>
  </AbsoluteFill>
);

const S1: React.FC = () => (
  <AbsoluteFill><Bg pal={P} pulse={0.1} /><Pull k={0}><Hook /></Pull></AbsoluteFill>
);

const S2: React.FC = () => (
  <AbsoluteFill>
    <Bg pal={P} seed={5} />
    <Pull k={1} dir={-1}>
      <Kicker text="NATIONAL FINAL" top={250} start={2} />
      <Line top={320} size={104} color={P.ink} start={C.at(1, 0.05)}>DUKE WOMEN’S<br />SOCCER</Line>
      <ManimLayer src="m/N15_Finals.webm" top={520} size={900} />
      <Line top={1290} size={84} color={P.two} start={C.at(1, 0.9)}>0 FOR 3.</Line>
    </Pull>
  </AbsoluteFill>
);

const S3: React.FC = () => (
  <AbsoluteFill>
    <Bg pal={P} seed={7} />
    <Pull k={2}>
      <Kicker text="SUNDAY · 13 DEC" top={330} color={P.main} start={2} />
      <Line top={420} size={150} color={P.ink} start={C.at(2, 0.05)}>BACK IN<br />THE FINAL.</Line>
      <Line top={790} size={62} color={P.ink2} start={C.at(2, 0.55)} font={SERIF} weight={500} italic>against the No. 1 seed</Line>
      <Line top={880} size={128} color={P.two} start={C.at(2, 0.7)}>VANDERBILT</Line>
    </Pull>
  </AbsoluteFill>
);

const S4: React.FC = () => {
  const frame = useCurrentFrame();
  const a = C.at(3, 0.38), b = C.at(3, 0.78);
  return (
    <AbsoluteFill>
      <Bg pal={P} seed={9} />
      <Pull k={3} dir={-1}>
        <ManimLayer src="m/N15_Clock.webm" top={290} size={860} />
        <div style={{ position: 'absolute', top: 720 - 110, left: 0, right: 0, textAlign: 'center', ...type(220, 800), fontFamily: SANS, color: P.ink, lineHeight: 1, ...rise(frame, 2) }}>1–1</div>
        <div style={{ position: 'absolute', top: 1210, left: L, display: 'flex', gap: 40 }}>
          <div style={{ ...type(70, 800), fontFamily: SANS, color: P.main, ...rise(frame, a) }}>OVERTIME.</div>
          <div style={{ ...type(70, 800), fontFamily: SANS, color: P.two, ...rise(frame, b) }}>2ND OT.</div>
        </div>
      </Pull>
    </AbsoluteFill>
  );
};

const S5: React.FC = () => {
  const frame = useCurrentFrame();
  const g = C.at(4, 0.86);
  const lit = ramp(frame, g, 8, EASE.snappy);
  return (
    <AbsoluteFill>
      <Bg pal={P} seed={11} pulse={0.25 * lit} />
      <Pull k={4}>
        <Kicker text="AVERY ODER" top={230} color={P.ink2} start={C.at(4, 0.4)} />
        <div style={{ position: 'absolute', top: 290, left: L, ...type(210, 800), fontFamily: SANS, color: P.main, lineHeight: 1, ...rise(frame, 2) }}>103’</div>
        <ManimLayer src="m/N15_Goal.webm" top={470} size={880} />
        <div style={{ position: 'absolute', top: 1220, left: L, ...type(150, 800), fontFamily: SANS, color: P.main, opacity: lit, transform: `scale(${mix(1.5, 1, lit).toFixed(4)})`, transformOrigin: 'left center', textShadow: `0 0 ${(60 * lit).toFixed(0)}px ${alpha(P.main, 0.5)}` }}>GOAL!</div>
      </Pull>
    </AbsoluteFill>
  );
};

const S6: React.FC = () => {
  const frame = useCurrentFrame();
  const t = C.at(5, 0.5);
  return (
    <AbsoluteFill>
      <Bg pal={P} seed={13} pulse={0.2} />
      <Pull k={5} dir={-1}>
        <div style={{ position: 'absolute', top: 300, left: L, right: 60, ...rise(frame, 2) }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', width: 820 }}>
            <span style={{ ...type(96, 800), fontFamily: SANS, color: P.main }}>DUKE</span>
            <span style={{ ...type(150, 800), fontFamily: SANS, color: P.main }}>2</span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', width: 820, marginTop: 10 }}>
            <span style={{ ...type(96, 800), fontFamily: SANS, color: P.ink3 }}>VANDERBILT</span>
            <span style={{ ...type(150, 800), fontFamily: SANS, color: P.ink3 }}>1</span>
          </div>
        </div>
        <Line top={760} size={62} color={P.ink2} start={t - 4} font={SERIF} weight={500} italic>their</Line>
        <div style={{ position: 'absolute', top: 840, left: L, ...rise(frame, t) }}>
          <div style={{ position: 'relative', ...type(118, 800), fontFamily: SANS, color: P.ink, lineHeight: 1.02 }}>
            FIRST NATIONAL<br />TITLE.
            <Marker len={430} start={t + 12} color={P.two} seed={41} bottom={-34} left={0} thick={0.8} />
          </div>
        </div>
        <Line top={1180} size={150} color={P.main} start={C.at(5, 0.85)}>EVER.</Line>
      </Pull>
    </AbsoluteFill>
  );
};

const S7: React.FC = () => (
  <AbsoluteFill>
    <Bg pal={P} seed={15} />
    <Pull k={6}>
      <Line top={380} size={60} color={P.ink2} start={2} font={SERIF} weight={500} italic>here’s the truth:</Line>
      <Line top={480} size={120} color={P.two} start={C.at(6, 0.25)}>LOSING<br />A FINAL</Line>
      <Line top={760} size={64} color={P.ink2} start={C.at(6, 0.5)} font={SERIF} weight={500} italic>means you</Line>
      <Line top={850} size={120} color={P.main} start={C.at(6, 0.65)}>MADE THE<br />FINAL.</Line>
    </Pull>
  </AbsoluteFill>
);

const S8: React.FC = () => (
  <AbsoluteFill>
    <Bg pal={P} seed={19} />
    <Pull k={7} dir={-1}>
      <Kicker text="TODAY" top={420} color={P.main} start={2} />
      <div style={{ position: 'absolute', top: 540, left: L, display: 'flex', flexDirection: 'column', gap: 30 }}>
        <ListRow text="Go back to what beat you." start={C.at(7, 0.15)} pal={P} width={900} />
        <ListRow text="Take one more shot." start={C.at(7, 0.72)} pal={P} width={900} />
      </div>
    </Pull>
  </AbsoluteFill>
);

const S9: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Bg pal={P} seed={21} pulse={0.1} />
      <div style={{ position: 'absolute', top: 300, left: 0, right: 0, textAlign: 'center', ...type(76, 700), fontFamily: SERIF, color: P.ink, ...rise(frame, 2) }}>What final are you</div>
      <OutlineFill word="GOING BACK TO?" pal={{ ...P, main: P.main }} start={C.at(8, 0.25)} pop={C.at(8, 0.5)} cy={720} size={104} ring={290} />
      <div style={{ position: 'absolute', top: 1130, left: 0, right: 0, textAlign: 'center', ...type(46, 600, { mono: true }), letterSpacing: '0.2em', color: P.main, ...rise(frame, C.at(8, 0.68)) }}>COMMENT BELOW ↓</div>
    </AbsoluteFill>
  );
};

const S10: React.FC = () => {
  const frame = useCurrentFrame();
  const swap = C.at(9, 0.62);
  const out = ramp(frame, swap - 6, 8, EASE.out);
  return (
    <AbsoluteFill>
      <Bg pal={P} pulse={0.1} />
      {frame < swap ? (
        <div style={{ opacity: 1 - out }}>
          <Line top={560} size={72} color={P.ink2} start={0} font={SERIF} weight={500} italic>Because that</Line>
          <Line top={660} size={150} color={P.main} start={C.at(9, 0.2)}>WAS NEVER<br />THE END.</Line>
        </div>
      ) : (
        <Hook />
      )}
    </AbsoluteFill>
  );
};

export const News15R: React.FC = () => <Reel pal={P} clock={C} shots={[S1, S2, S3, S4, S5, S6, S7, S8, S9, S10]} />;
