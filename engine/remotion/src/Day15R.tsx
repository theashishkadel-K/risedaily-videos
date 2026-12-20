// Day 15 remix — Pasang Lhamu Sherpa, first Nepali woman on Everest. Blueprint (technical drawing) ·
// graph / timeline track (a year track rides along the top and the camera tracks to each year) · cyan + amber.
import React from 'react';
import { AbsoluteFill, useCurrentFrame } from 'remotion';
import t from './t15.json';
import { BLUEPRINT, EASE, ManimLayer, OutlineFill, Pal, Reel, alpha, makeClock, mix, ramp } from './kit';
import { Col, L, Stamp, Surface } from './W51';

const P: Pal = { ...BLUEPRINT, bg: '#0b1d33' };
const C = makeClock(t as any);
export const DAY15R_DURATION = C.total;
const D = '"DejaVu Sans Condensed", "DejaVu Sans", sans-serif';
const M = '"DejaVu Sans Mono", monospace';

const YEARS = ['1990', '1991', '1992?', '1993', 'TODAY'];
const STOP = [-1, -1, 0, 1, 2, 3, 3, 4, 4, 4];   // which year each shot sits on
const XOF = (i: number) => 540 - i * 320;

const Track: React.FC<{ k: number }> = ({ k }) => {
  const frame = useCurrentFrame();
  const cur = STOP[k];
  const prev = k > 0 ? STOP[k - 1] : -1;
  const p = ramp(frame, 0, 16, EASE.snappy);
  const x = mix(XOF(Math.max(prev, 0)), XOF(Math.max(cur, 0)), p) - (cur < 0 ? 0 : 0);
  return (
    <div style={{ position: 'absolute', top: 120, left: 0, width: 1080, height: 130, opacity: cur < 0 ? 0.35 : 1 }}>
      <div style={{ position: 'absolute', left: x - 200, top: 62, width: 1700, height: 4, background: alpha(P.main, 0.5) }} />
      {YEARS.map((y, i) => {
        const on = i === cur;
        const label = i === 2 ? '' : y;
        return (
          <div key={y} style={{ position: 'absolute', left: x + i * 320 - 90, top: 0, width: 180, textAlign: 'center' }}>
            <div style={{ fontFamily: M, fontSize: on ? 46 : 34, fontWeight: 700, color: on ? P.two : P.ink3, height: 50 }}>{label}</div>
            <div style={{ width: on ? 26 : 16, height: on ? 26 : 16, borderRadius: 20, margin: '0 auto', marginTop: on ? 2 : 8, background: on ? P.two : P.bg, border: `4px solid ${on ? P.two : P.main}` }} />
          </div>
        );
      })}
    </div>
  );
};

const Sh: React.FC<{ k: number; seed: number; children: React.ReactNode; dim?: number }> = ({ k, seed, children, dim = 0 }) => (
  <AbsoluteFill>
    <Surface kind="blueprint" pal={P} seed={seed} />
    {dim > 0 && <AbsoluteFill style={{ background: `rgba(2,8,16,${dim})` }} />}
    <Track k={k} />
    {children}
  </AbsoluteFill>
);

const S1: React.FC = () => (
  <Sh k={0} seed={1}>
    <Col gap={10}>
      <L at={-14} size={90} font={D} color={P.ink}>THREE TIMES,</L>
      <L at={-10} size={90} font={D} color={P.ink}>EVEREST SAID</L>
      <div style={{ marginTop: 40 }}><Stamp at={-4} size={260} font={D} color={P.two} border={P.two} rot={-4}>NO.</Stamp></div>
      <L at={C.at(0, 0.6)} size={60} font={M} w={700} color={P.main} style={{ marginTop: 40 }}>She kept coming back.</L>
    </Col>
  </Sh>
);

const S2: React.FC = () => (
  <Sh k={1} seed={2}>
    <Col gap={12}>
      <L at={0} size={130} font={D} color={P.ink}>PASANG</L>
      <L at={3} size={130} font={D} color={P.ink}>LHAMU</L>
      <L at={6} size={130} font={D} color={P.main}>SHERPA</L>
      <L at={C.at(1, 0.4)} size={52} font={M} w={700} color={P.two} style={{ marginTop: 40 }}>SOLUKHUMBU · NEPAL</L>
      <L at={C.at(1, 0.7)} size={46} font={M} w={400} color={P.ink2}>no formal schooling</L>
    </Col>
  </Sh>
);

const Alt: React.FC<{ k: number; clip: string; seed: number; title: string; sub: string }> = ({ k, clip, seed, title, sub }) => (
  <Sh k={k} seed={seed}>
    <L at={2} size={66} font={D} color={P.ink} style={{ position: 'absolute', top: 300, left: 0, right: 0, textAlign: 'center' }}>{title}</L>
    <ManimLayer src={clip} top={400} size={900} />
    <L at={C.at(k, 0.55)} size={50} font={M} w={700} color={P.two} style={{ position: 'absolute', top: 1300, left: 0, right: 0, textAlign: 'center' }}>{sub}</L>
  </Sh>
);
const S3: React.FC = () => <Alt k={2} clip="m/M15_Alt1.webm" seed={3} title="TURNED BACK" sub="around 8,000 metres" />;
const S4: React.FC = () => <Alt k={3} clip="m/M15_Alt2.webm" seed={4} title="HER OWN ALL-NEPALI TEAM" sub="~100 m from the top · wind" />;

const S5: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <Sh k={4} seed={5}>
      <Col gap={30}>
        <L at={0} size={84} font={D} color={P.ink}>ANOTHER ATTEMPT.</L>
        <div style={{ display: 'flex', gap: 50 }}>
          {[0, 1, 2].map((i) => {
            const s = ramp(frame, 4 + i * 8, 8, EASE.snappy);
            return <div key={i} style={{ fontFamily: D, fontSize: 180, fontWeight: 900, color: P.two, opacity: s, transform: `scale(${mix(2, 1, s).toFixed(3)})` }}>✕</div>;
          })}
        </div>
        <L at={C.at(4, 0.5)} size={84} font={D} color={P.two}>ANOTHER NO.</L>
      </Col>
    </Sh>
  );
};

const S6: React.FC = () => (
  <Sh k={5} seed={6}>
    <L at={0} size={60} font={M} w={700} color={P.two} style={{ position: 'absolute', top: 290, left: 0, right: 0, textAlign: 'center' }}>22 APRIL 1993</L>
    <ManimLayer src="m/M15_Summit.webm" top={360} size={860} />
    <Col pb={0} style={{ justifyContent: 'flex-start', paddingTop: 1170 }} gap={4}>
      <L at={C.at(5, 0.5)} size={62} font={D} color={P.ink}>FIRST NEPALI WOMAN</L>
      <L at={C.at(5, 0.62)} size={62} font={D} color={P.main}>ON TOP OF EVEREST</L>
    </Col>
  </Sh>
);

const S7: React.FC = () => {
  const frame = useCurrentFrame();
  const g = 0.6 + 0.4 * Math.sin(frame / 9);
  return (
    <Sh k={6} seed={7} dim={0.45}>
      <Col gap={30}>
        <div style={{ width: 22, height: 22, borderRadius: 20, background: P.two, boxShadow: `0 0 ${30 * g}px ${alpha(P.two, 0.8)}` }} />
        <L at={0} size={64} font={D} w={700} color={P.ink2}>A storm hit on the way down.</L>
        <L at={C.at(6, 0.55)} size={64} font={D} w={700} color={P.ink}>She did not come home.</L>
      </Col>
    </Sh>
  );
};

const S8: React.FC = () => {
  const items = ['A POSTAGE STAMP', 'A STATUE', 'A HIGHWAY', 'A PEAK', 'A CRATER ON THE MOON'];
  return (
    <Sh k={7} seed={8}>
      <Col gap={22}>
        <L at={0} size={58} font={M} w={700} color={P.ink3}>NEPAL HONOURS HER</L>
        {items.map((it, i) => (
          <L key={it} at={C.at(7, 0.12 + i * 0.13)} size={i === 4 ? 86 : 72} font={D} color={i === 4 ? P.two : P.ink}>{it}</L>
        ))}
      </Col>
    </Sh>
  );
};

const S9: React.FC = () => (
  <Sh k={8} seed={9}>
    <L at={0} size={90} font={D} color={P.ink2} style={{ position: 'absolute', top: 340, left: 0, right: 0, textAlign: 'center' }}>3 NOS. 1 YES.</L>
    <OutlineFill word="YES" pal={P} start={C.at(8, 0.15)} pop={C.at(8, 0.4)} cy={800} size={230} ring={330} />
    <L at={C.at(8, 0.65)} size={64} font={M} w={700} color={P.two} style={{ position: 'absolute', top: 1220, left: 0, right: 0, textAlign: 'center' }}>…and it made history.</L>
  </Sh>
);

const S10: React.FC = () => (
  <Sh k={9} seed={10}>
    <Col gap={14}>
      <L at={0} size={90} font={D} color={P.ink}>WHAT’S YOUR</L>
      <L at={4} size={170} font={D} color={P.two}>EVEREST?</L>
      <L at={C.at(9, 0.5)} size={48} font={M} w={700} color={P.main} style={{ marginTop: 50 }}>TELL ME BELOW ↓</L>
    </Col>
  </Sh>
);

export const Day15R: React.FC = () => <Reel pal={P} clock={C} shots={[S1, S2, S3, S4, S5, S6, S7, S8, S9, S10]} />;
