// Day 16 remix — Kobe Bryant: "obsess over it". Night neon · map journey (the camera travels a neon route,
// one waypoint per line) · magenta + cyan.
import React from 'react';
import { AbsoluteFill, useCurrentFrame } from 'remotion';
import t from './t16.json';
import { EASE, ListRow, ManimLayer, Pal, Reel, alpha, makeClock, mix, ramp } from './kit';
import { Col, L, Stamp, Surface } from './W51';

const P: Pal = { bg: '#140a26', ink: '#f8eeff', ink2: '#d9c9f0', ink3: '#8f7bb5', main: '#ff3fb4', two: '#33e6ff' };
const C = makeClock(t as any);
export const DAY16R_DURATION = C.total;
const D = '"Anton", "DejaVu Sans Condensed", sans-serif';
const B = '"DM Sans", "DejaVu Sans", sans-serif';
const glow = (c: string, s = 1) => ({ textShadow: `0 0 ${10 * s}px ${alpha(c, 0.9)}, 0 0 ${36 * s}px ${alpha(c, 0.6)}` });

// waypoints of the route, in map pixels; the camera centres waypoint k during shot k
const WP = [[0, 0], [700, -380], [1300, 120], [1900, -520], [2500, 60], [3150, -300], [3700, 380], [4300, -120], [4900, 300], [5500, 0]];
const Map: React.FC<{ k: number }> = ({ k }) => {
  const frame = useCurrentFrame();
  const p = ramp(frame, 0, 18, EASE.snappy);
  const a = WP[Math.max(0, k - 1)], b = WP[k];
  const cx = mix(a[0], b[0], k ? p : 1), cy = mix(a[1], b[1], k ? p : 1);
  const d = WP.map((w, i) => `${i ? 'L' : 'M'}${w[0]},${w[1]}`).join(' ');
  return (
    <svg width={1080} height={1920} style={{ position: 'absolute', inset: 0 }}>
      <g transform={`translate(${540 - cx} ${1290 - cy})`}>
        <path d={d} fill="none" stroke={alpha(P.two, 0.35)} strokeWidth={6} strokeDasharray="4 22" strokeLinecap="round" />
        {WP.map((w, i) => (
          <g key={i} transform={`translate(${w[0]} ${w[1]})`}>
            <circle r={i === k ? 30 : 14} fill="none" stroke={i <= k ? P.main : alpha(P.ink3, 0.6)} strokeWidth={5} opacity={i === k ? 0.5 : 0.8} />
            {i < k && <circle r={6} fill={P.main} />}
          </g>
        ))}
      </g>
    </svg>
  );
};

const Sh: React.FC<{ k: number; seed: number; children: React.ReactNode; hot?: number }> = ({ k, seed, children, hot = 0 }) => (
  <AbsoluteFill><Surface kind="neon" pal={P} seed={seed} glow={hot} /><Map k={k} />{children}</AbsoluteFill>
);

const S1: React.FC = () => (
  <Sh k={0} seed={1}>
    <Col gap={8}>
      <L at={-14} size={120} font={D} w={400} color={P.ink} style={glow(P.two, 0.6)}>WANT TO BE</L>
      <L at={-10} size={260} font={D} w={400} color={P.main} style={glow(P.main)}>GREAT?</L>
      <L at={C.at(0, 0.5)} size={60} font={B} w={700} color={P.ink2} style={{ marginTop: 40 }}>Kobe Bryant named the price.</L>
    </Col>
  </Sh>
);

const S2: React.FC = () => {
  const frame = useCurrentFrame();
  const lit = ramp(frame, C.at(1, 0.72), 6, EASE.snappy);
  return (
    <Sh k={1} seed={2} hot={0.4 * lit}>
      <Col gap={6}>
        <L at={0} size={74} font={B} w={700} color={P.ink}>“If you want to be great</L>
        <L at={4} size={74} font={B} w={700} color={P.ink}>in a particular area,</L>
        <L at={C.at(1, 0.5)} size={74} font={B} w={700} color={P.ink2}>you have to</L>
        <div style={{ fontFamily: D, fontSize: 230, color: lit > 0 ? P.main : 'transparent', WebkitTextStroke: `3px ${P.main}`, opacity: ramp(frame, C.at(1, 0.6), 6, EASE.out), ...(lit > 0 ? glow(P.main, lit) : {}) }}>OBSESS</div>
        <L at={C.at(1, 0.8)} size={74} font={B} w={700} color={P.ink}>over it.”</L>
      </Col>
    </Sh>
  );
};

const S3: React.FC = () => (
  <Sh k={2} seed={3}>
    <Col gap={18}>
      <L at={0} size={150} font={D} w={400} color={P.ink} style={glow(P.two, 0.5)}>KOBE BRYANT</L>
      <L at={C.at(2, 0.4)} size={50} font={B} w={700} color={P.two} style={glow(P.two, 0.4)}>The Mamba Mentality: How I Play</L>
      <L at={C.at(2, 0.6)} size={56} font={B} w={500} color={P.ink2}>(2018)</L>
    </Col>
  </Sh>
);

const S4: React.FC = () => {
  const frame = useCurrentFrame();
  const x = ramp(frame, C.at(3, 0.15), 8, EASE.snappy);
  return (
    <Sh k={3} seed={4}>
      <div style={{ position: 'absolute', top: 210, left: 0, right: 0, textAlign: 'center' }}>
        <span style={{ position: 'relative', fontFamily: D, fontSize: 100, color: P.ink3 }}>
          NOT EVERYTHING
          <div style={{ position: 'absolute', left: -10, right: -10, top: '50%', height: 9, background: P.main, transform: `scaleX(${x})`, transformOrigin: 'left', boxShadow: `0 0 16px ${P.main}` }} />
        </span>
      </div>
      <ManimLayer src="m/M16_One.webm" top={380} size={820} />
      <L at={C.at(3, 0.45)} size={130} font={D} w={400} color={P.main} style={{ position: 'absolute', top: 1210, left: 0, right: 0, textAlign: 'center', ...glow(P.main) }}>ONE AREA.</L>
    </Sh>
  );
};

const S5: React.FC = () => (
  <Sh k={4} seed={5}>
    <Col gap={20}>
      <L at={0} size={120} font={D} w={400} color={P.ink}>“OBSESS” DOESN’T</L>
      <L at={3} size={120} font={D} w={400} color={P.ink3}>MEAN NO SLEEP.</L>
      <L at={C.at(4, 0.35)} size={64} font={B} w={700} color={P.ink2}>It means caring about</L>
      <L at={C.at(4, 0.5)} size={124} font={D} w={400} color={P.two} style={glow(P.two)}>THE DETAILS</L>
      <L at={C.at(4, 0.7)} size={84} font={D} w={400} color={P.main} style={glow(P.main, 0.7)}>NOBODY ELSE SEES.</L>
    </Col>
  </Sh>
);

const S6: React.FC = () => (
  <Sh k={5} seed={6}>
    <ManimLayer src="m/M16_Map.webm" top={300} size={960} />
    <L at={C.at(5, 0.82)} size={120} font={D} w={400} color={P.main} style={{ position: 'absolute', top: 1230, left: 0, right: 0, textAlign: 'center', ...glow(P.main) }}>THEN AGAIN!</L>
  </Sh>
);

const S7: React.FC = () => (
  <Sh k={6} seed={7}>
    <Col pb={0} style={{ justifyContent: 'flex-start', paddingTop: 200 }} gap={0}>
      <L at={0} size={60} font={B} w={700} color={P.ink2}>Today: one skill,</L>
      <L at={4} size={110} font={D} w={400} color={P.two} style={glow(P.two, 0.6)}>30 FOCUSED MINUTES</L>
    </Col>
    <ManimLayer src="m/M16_Timer.webm" top={500} size={820} />
  </Sh>
);

const S8: React.FC = () => (
  <Sh k={7} seed={8}>
    <Col gap={30} style={{ alignItems: 'flex-start', paddingLeft: 130 }}>
      <L at={0} size={92} font={D} w={400} color={P.ink}>THEN WRITE DOWN</L>
      <ListRow text="1 detail you got better at" start={C.at(7, 0.3)} pal={P} width={880} />
    </Col>
  </Sh>
);

const S9: React.FC = () => (
  <Sh k={8} seed={9} hot={0.3}>
    <Col gap={34}>
      <L at={0} size={84} font={D} w={400} color={P.ink2}>WANT TO BE GREAT?</L>
      <L at={C.at(8, 0.3)} size={110} font={D} w={400} color={P.ink}>PAY THE PRICE:</L>
      <Stamp at={C.at(8, 0.55)} size={128} font={D} color={P.main} rot={-3}><span style={glow(P.main)}>OBSESS OVER</span></Stamp>
      <Stamp at={C.at(8, 0.7)} size={128} font={D} color={P.two} rot={2}><span style={glow(P.two)}>ONE THING.</span></Stamp>
    </Col>
  </Sh>
);

const S10: React.FC = () => (
  <Sh k={9} seed={10} hot={0.2}>
    <Col gap={10}>
      <L at={0} size={110} font={D} w={400} color={P.ink}>WHAT’S YOUR</L>
      <L at={4} size={230} font={D} w={400} color={P.main} style={glow(P.main)}>ONE AREA?</L>
      <L at={C.at(9, 0.5)} size={50} font={B} w={800} color={P.two} ls="0.15em" style={{ marginTop: 50, ...glow(P.two, 0.4) }}>COMMENT IT BELOW ↓</L>
    </Col>
  </Sh>
);

export const Day16R: React.FC = () => <Reel pal={P} clock={C} shots={[S1, S2, S3, S4, S5, S6, S7, S8, S9, S10]} />;
