// News 19 Dec 2026 — Lauren Macuga wins the St. Moritz World Cup super-G (18 Dec) in her 4th race back from a torn ACL.
// "Race gate" palette (slate-black · signal red · ice blue), diagonal "slope" layout (text blocks step down and to the
// right along a red fall line), camera = downhill schuss: a diagonal drift that gathers speed (ease-in), no roll
// (last week: push-in/rise, pull-out slide, crane+roll, 3D orbit swing, takeoff climb).
import React from 'react';
import { AbsoluteFill, useCurrentFrame } from 'remotion';
import tn from './t19n.json';
import { Bg, EASE, ListRow, ManimLayer, Marker, OutlineFill, Reel, SANS, SERIF, alpha, makeClock, mix, ramp, rise, type, type Pal } from './kit';

const P: Pal = { bg: '#0c0e13', ink: '#f4f6fa', ink2: '#d5dbe6', ink3: '#8b93a3', main: '#ff3d3d', two: '#8fdcff' };
const C = makeClock(tn as any);
export const NEWS19R_DURATION = C.total;
const L = 70;      // left margin of the first step
const STEP = 56;   // each block steps this far right

const Schuss: React.FC<{ k: number; children: React.ReactNode }> = ({ k, children }) => {
  const frame = useCurrentFrame();
  const u = ramp(frame, 0, C.len(k), EASE.linear);
  const e = 0.55 * u + 0.45 * u * u; // gathers speed
  return (
    <AbsoluteFill style={{ transform: `scale(${mix(1.03, 1.075, e).toFixed(4)}) translate(${mix(16, -16, e).toFixed(2)}px, ${mix(20, -28, e).toFixed(2)}px)` }}>{children}</AbsoluteFill>
  );
};

// the fall line: a red diagonal that draws itself
const Slope: React.FC<{ y0: number; y1: number; start?: number; color?: string }> = ({ y0, y1, start = 0, color = P.main }) => {
  const frame = useCurrentFrame();
  const e = ramp(frame, start, 18, EASE.snappy);
  const x0 = 40, x1 = 1040;
  return (
    <svg width={1080} height={1920} style={{ position: 'absolute', inset: 0 }}>
      <line x1={x0} y1={y0} x2={mix(x0, x1, e)} y2={mix(y0, y1, e)} stroke={color} strokeWidth={8} strokeLinecap="round" />
      <line x1={x0} y1={y0 + 22} x2={mix(x0, x1, e)} y2={mix(y0, y1, e) + 22} stroke={alpha(color, 0.4)} strokeWidth={4} strokeDasharray="18 14" />
    </svg>
  );
};

const St: React.FC<{ top: number; step: number; size: number; color: string; start: number; children: React.ReactNode; font?: string; weight?: number; italic?: boolean; glow?: boolean }> = ({ top, step, size, color, start, children, font = SANS, weight = 800, italic, glow }) => {
  const frame = useCurrentFrame();
  return <div style={{ position: 'absolute', top, left: L + step * STEP, right: 40, textAlign: 'left', ...type(size, weight), fontFamily: font, fontStyle: italic ? 'italic' : undefined, color, lineHeight: 1.02, textShadow: glow ? `0 0 50px ${alpha(color, 0.35)}` : undefined, ...rise(frame, start) }}>{children}</div>;
};

const Tag: React.FC<{ text: string; top: number; step?: number; color?: string; start?: number }> = ({ text, top, step = 0, color = P.ink3, start = 0 }) => {
  const frame = useCurrentFrame();
  return (
    <div style={{ position: 'absolute', top, left: L + step * STEP, ...rise(frame, start) }}>
      <div style={{ ...type(36, 600, { mono: true }), letterSpacing: '0.18em', color, background: alpha(color, 0.12), borderRadius: 10, padding: '10px 22px' }}>{text}</div>
    </div>
  );
};

const Hook: React.FC = () => (
  <AbsoluteFill>
    <Slope y0={1240} y1={1420} start={-30} />
    <div style={{ position: 'absolute', top: 250, left: L, ...type(150, 800), fontFamily: SANS, color: P.ink, lineHeight: 1 }}>TORN</div>
    <div style={{ position: 'absolute', top: 400, left: L + STEP, ...type(150, 800), fontFamily: SANS, color: P.ink, lineHeight: 1 }}>KNEE.</div>
    <div style={{ position: 'absolute', top: 620, left: L + 2 * STEP, ...type(80, 500), fontFamily: SERIF, fontStyle: 'italic', color: P.ink2, lineHeight: 1.1 }}>missed the<br />Olympics.</div>
    <div style={{ position: 'absolute', top: 880, left: L + 3 * STEP, ...type(110, 800), fontFamily: SANS, color: P.two, lineHeight: 1 }}>RACE 4:</div>
    <div style={{ position: 'absolute', top: 1010, left: L + 3 * STEP, ...type(170, 800), fontFamily: SANS, color: P.main, lineHeight: 1, textShadow: `0 0 70px ${alpha(P.main, 0.35)}` }}>SHE WON.</div>
  </AbsoluteFill>
);

const S1: React.FC = () => <AbsoluteFill><Bg pal={P} pulse={0.1} /><Schuss k={0}><Hook /></Schuss></AbsoluteFill>;

const S2: React.FC = () => (
  <AbsoluteFill>
    <Bg pal={P} seed={5} />
    <Schuss k={1}>
      <Tag text="USA · ALPINE SKIING" top={300} start={2} />
      <St top={420} step={0} size={160} color={P.ink} start={C.at(1, 0.02)}>LAUREN</St>
      <St top={590} step={1} size={160} color={P.main} start={C.at(1, 0.1)} glow>MACUGA</St>
      <Slope y0={1160} y1={1340} start={C.at(1, 0.7)} color={P.two} />
      <St top={900} step={3} size={74} color={P.ink2} start={C.at(1, 0.4)} font={SERIF} weight={500} italic>ski racer,</St>
      <St top={1000} step={4} size={120} color={P.ink} start={C.at(1, 0.7)}>AGE 24.</St>
    </Schuss>
  </AbsoluteFill>
);

const S3: React.FC = () => (
  <AbsoluteFill>
    <Bg pal={P} seed={7} pulse={0.12} />
    <Schuss k={2}>
      <Tag text="JUST OVER A YEAR AGO" top={300} start={2} />
      <St top={430} step={0} size={190} color={P.main} start={C.at(2, 0.35)} glow>TORN</St>
      <St top={630} step={1} size={190} color={P.ink} start={C.at(2, 0.4)}>ACL.</St>
      <Slope y0={1170} y1={1350} start={C.at(2, 0.85)} />
      <St top={930} step={3} size={76} color={P.ink2} start={C.at(2, 0.6)} font={SERIF} weight={500} italic>right knee,</St>
      <St top={1030} step={4} size={76} color={P.ink2} start={C.at(2, 0.85)} font={SERIF} weight={500} italic>in training.</St>
    </Schuss>
  </AbsoluteFill>
);

const S4: React.FC = () => (
  <AbsoluteFill>
    <Bg pal={P} seed={9} />
    <Schuss k={3}>
      <ManimLayer src="m/N19_Out.webm" top={180} size={1000} />
      <St top={1110} step={0} size={110} color={P.ink} start={C.at(3, 0.2)}>THE ENTIRE</St>
      <St top={1230} step={1} size={110} color={P.main} start={C.at(3, 0.45)}>SEASON.</St>
    </Schuss>
  </AbsoluteFill>
);

const S5: React.FC = () => (
  <AbsoluteFill>
    <Bg pal={P} seed={11} />
    <Schuss k={4}>
      <Tag text="FRI 18 DEC · ST. MORITZ" top={200} color={P.two} start={2} />
      <ManimLayer src="m/N19_Races.webm" top={260} size={1000} />
      <St top={1180} step={0} size={84} color={P.ink2} start={C.at(4, 0.55)} font={SERIF} weight={500} italic>only her</St>
      <St top={1280} step={0} size={100} color={P.ink} start={C.at(4, 0.65)}>4TH RACE BACK.</St>
    </Schuss>
  </AbsoluteFill>
);

const S6: React.FC = () => (
  <AbsoluteFill>
    <Bg pal={P} seed={13} pulse={0.15} />
    <Schuss k={5}>
      <Tag text="WORLD CUP SUPER-G" top={200} color={P.main} start={2} />
      <ManimLayer src="m/N19_Margin.webm" top={250} size={1000} />
      <St top={1170} step={0} size={190} color={P.main} start={C.at(5, 0.05)} glow>SHE WON.</St>
    </Schuss>
  </AbsoluteFill>
);

const S7: React.FC = () => {
  const frame = useCurrentFrame();
  const t = C.at(6, 0.2);
  const e = ramp(frame, t, 14, EASE.overshoot);
  return (
    <AbsoluteFill>
      <Bg pal={P} seed={15} />
      <Schuss k={6}>
        <St top={330} step={0} size={84} color={P.ink2} start={2} font={SERIF} weight={500} italic>career World Cup win</St>
        <div style={{ position: 'absolute', top: 470, left: L + STEP, ...type(460, 800), fontFamily: SANS, color: P.main, lineHeight: 1, opacity: Math.min(1, e * 1.5), transform: `scale(${mix(0.7, 1, e).toFixed(3)})`, transformOrigin: 'left center', textShadow: `0 0 80px ${alpha(P.main, 0.35)}` }}>#2</div>
        <Slope y0={1030} y1={1330} start={t + 6} color={P.two} />
      </Schuss>
    </AbsoluteFill>
  );
};

const S8: React.FC = () => {
  const t = C.at(7, 0.55);
  return (
    <AbsoluteFill>
      <Bg pal={P} seed={17} />
      <Schuss k={7}>
        <St top={330} step={0} size={80} color={P.ink2} start={2} font={SERIF} weight={500} italic>the truth is:</St>
        <St top={460} step={0} size={140} color={P.ink} start={C.at(7, 0.25)}>A SETBACK</St>
        <St top={620} step={1} size={140} color={P.ink} start={C.at(7, 0.4)}>IS NOT</St>
        <div style={{ position: 'absolute', top: 790, left: L + 2 * STEP, ...rise(useCurrentFrame(), t) }}>
          <div style={{ position: 'relative', ...type(160, 800), fontFamily: SANS, color: P.main, textShadow: `0 0 60px ${alpha(P.main, 0.3)}` }}>
            THE END.
            <Marker len={700} start={t + 10} color={P.two} seed={19} bottom={-46} left={10} thick={0.8} />
          </div>
        </div>
      </Schuss>
    </AbsoluteFill>
  );
};

const S9: React.FC = () => (
  <AbsoluteFill>
    <Bg pal={P} seed={21} pulse={0.1} />
    <Schuss k={8}>
      <Tag text="TODAY" top={280} color={P.main} start={2} />
      <St top={400} step={0} size={120} color={P.ink} start={C.at(8, 0.1)}>ONE SMALL</St>
      <St top={530} step={1} size={120} color={P.main} start={C.at(8, 0.2)}>REP.</St>
      <div style={{ position: 'absolute', top: 760, left: L, display: 'flex', flexDirection: 'column', gap: 30 }}>
        <ListRow text="Toward your comeback." start={C.at(8, 0.35)} pal={P} width={960} />
        <ListRow text="Show up again tomorrow." start={C.at(8, 0.7)} pal={P} width={960} />
      </div>
    </Schuss>
  </AbsoluteFill>
);

const S10: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Bg pal={P} seed={23} pulse={0.1} />
      <div style={{ position: 'absolute', top: 330, left: 0, right: 0, textAlign: 'center', ...type(80, 700), fontFamily: SERIF, color: P.ink, ...rise(frame, 2) }}>What’s your</div>
      <OutlineFill word="COMEBACK?" pal={P} start={C.at(9, 0.15)} pop={C.at(9, 0.4)} cy={720} size={150} ring={340} />
      <div style={{ position: 'absolute', top: 1150, left: 0, right: 0, textAlign: 'center', ...type(48, 600, { mono: true }), letterSpacing: '0.2em', color: P.main, ...rise(frame, C.at(9, 0.6)) }}>COMMENT BELOW ↓</div>
    </AbsoluteFill>
  );
};

const S11: React.FC = () => {
  const frame = useCurrentFrame();
  const swap = C.at(10, 1.0) + 6;
  const out = ramp(frame, swap - 6, 6, EASE.out);
  return (
    <AbsoluteFill>
      <Bg pal={P} pulse={0.1} />
      {frame < swap ? (
        <div style={{ opacity: 1 - out }}>
          <St top={520} step={0} size={80} color={P.ink2} start={0} font={SERIF} weight={500} italic>Remember:</St>
          <St top={650} step={1} size={120} color={P.ink} start={C.at(10, 0.25)}>TORN KNEE…</St>
          <St top={820} step={2} size={80} color={P.ink2} start={C.at(10, 0.55)} font={SERIF} weight={500} italic>missed the Olympics…</St>
        </div>
      ) : (
        <Hook />
      )}
    </AbsoluteFill>
  );
};

export const News19R: React.FC = () => <Reel pal={P} clock={C} shots={[S1, S2, S3, S4, S5, S6, S7, S8, S9, S10, S11]} />;
