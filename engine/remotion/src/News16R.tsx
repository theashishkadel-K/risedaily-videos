// News 16 Dec 2026 — Oregon State's first NCAA men's soccer title: 0-0 at 85', then a solo goal.
// "Neon night" palette (indigo-black · mint · hot pink), centred stacked layout,
// camera = slow vertical crane with a gentle roll (last week: push-in/rise, tilt, drift, pull-out slide).
import React from 'react';
import { AbsoluteFill, useCurrentFrame } from 'remotion';
import tn from './t16n.json';
import { Bg, EASE, ListRow, ManimLayer, Marker, OutlineFill, Reel, SANS, SERIF, alpha, makeClock, mix, ramp, rise, type, type Pal } from './kit';

const P: Pal = { bg: '#0b0a20', ink: '#f2f0ff', ink2: '#cfcaf0', ink3: '#8a84b8', main: '#3ef0d0', two: '#ff4f8b' };
const C = makeClock(tn as any);
export const NEWS16R_DURATION = C.total;

const Crane: React.FC<{ k: number; dir?: number; children: React.ReactNode }> = ({ k, dir = 1, children }) => {
  const frame = useCurrentFrame();
  const e = ramp(frame, 0, C.len(k), EASE.linear);
  return <AbsoluteFill style={{ transform: `scale(1.05) translateY(${(dir * mix(-26, 26, e)).toFixed(2)}px) rotate(${(dir * mix(-0.7, 0.7, e)).toFixed(3)}deg)` }}>{children}</AbsoluteFill>;
};

const Ctr: React.FC<{ top: number; size: number; color: string; start: number; children: React.ReactNode; font?: string; weight?: number; italic?: boolean; glow?: boolean }> = ({ top, size, color, start, children, font = SANS, weight = 800, italic, glow }) => {
  const frame = useCurrentFrame();
  return <div style={{ position: 'absolute', top, left: 40, right: 40, textAlign: 'center', ...type(size, weight), fontFamily: font, fontStyle: italic ? 'italic' : undefined, color, lineHeight: 1.02, textShadow: glow ? `0 0 50px ${alpha(color, 0.35)}` : undefined, ...rise(frame, start) }}>{children}</div>;
};

const Tag: React.FC<{ text: string; top: number; color?: string; start?: number }> = ({ text, top, color = P.ink3, start = 0 }) => {
  const frame = useCurrentFrame();
  return (
    <div style={{ position: 'absolute', top, left: 0, right: 0, display: 'flex', justifyContent: 'center', ...rise(frame, start) }}>
      <div style={{ ...type(40, 600, { mono: true }), letterSpacing: '0.24em', color, border: `3px solid ${color}`, borderRadius: 40, padding: '12px 34px' }}>{text}</div>
    </div>
  );
};

// hook card: reused at the end so the loop is seamless
const Hook: React.FC = () => (
  <AbsoluteFill>
    <div style={{ position: 'absolute', top: 300, left: 0, right: 0, textAlign: 'center', ...type(44, 600, { mono: true }), letterSpacing: '0.16em', color: P.ink3 }}>NCAA MEN’S SOCCER FINAL</div>
    <div style={{ position: 'absolute', top: 420, left: 0, right: 0, textAlign: 'center', ...type(330, 800), fontFamily: SANS, color: P.main, lineHeight: 1, textShadow: `0 0 70px ${alpha(P.main, 0.35)}` }}>85’</div>
    <div style={{ position: 'absolute', top: 770, left: 0, right: 0, textAlign: 'center', ...type(110, 800), fontFamily: SANS, color: P.ink, lineHeight: 1 }}>MINUTES.</div>
    <div style={{ position: 'absolute', top: 940, left: 0, right: 0, textAlign: 'center', ...type(84, 700), fontFamily: SERIF, fontStyle: 'italic', color: P.ink2 }}>still</div>
    <div style={{ position: 'absolute', top: 1040, left: 0, right: 0, textAlign: 'center', ...type(250, 800), fontFamily: SANS, color: P.two, lineHeight: 1, textShadow: `0 0 60px ${alpha(P.two, 0.3)}` }}>0–0</div>
  </AbsoluteFill>
);

const S1: React.FC = () => (
  <AbsoluteFill><Bg pal={P} pulse={0.1} /><Crane k={0}><Hook /></Crane></AbsoluteFill>
);

const S2: React.FC = () => (
  <AbsoluteFill>
    <Bg pal={P} seed={5} />
    <Crane k={1} dir={-1}>
      <Tag text="MONDAY NIGHT · 14 DEC" top={300} start={2} />
      <Ctr top={420} size={92} color={P.ink2} start={C.at(1, 0.15)}>THE NATIONAL FINAL</Ctr>
      <Ctr top={620} size={150} color={P.main} start={C.at(1, 0.55)} glow>OREGON<br />STATE</Ctr>
      <Ctr top={950} size={70} color={P.ink3} start={C.at(1, 0.72)} font={SERIF} weight={500} italic>versus</Ctr>
      <Ctr top={1050} size={150} color={P.ink} start={C.at(1, 0.82)}>MARSHALL</Ctr>
    </Crane>
  </AbsoluteFill>
);

const S3: React.FC = () => {
  const frame = useCurrentFrame();
  const n = C.at(2, 0.78);
  const hit = ramp(frame, n, 8, EASE.snappy);
  return (
    <AbsoluteFill>
      <Bg pal={P} seed={7} />
      <Crane k={2}>
        <Ctr top={330} size={70} color={P.ink3} start={2} font={SERIF} weight={500} italic>national titles, ever:</Ctr>
        <Ctr top={440} size={480} color={P.two} start={C.at(2, 0.2)} glow>0</Ctr>
        <div style={{ position: 'absolute', top: 1030, left: 0, right: 0, textAlign: 'center', ...type(170, 800), fontFamily: SANS, color: P.ink, opacity: hit, transform: `scale(${mix(1.6, 1, hit).toFixed(4)})` }}>NEVER.</div>
      </Crane>
    </AbsoluteFill>
  );
};

const S4: React.FC = () => (
  <AbsoluteFill>
    <Bg pal={P} seed={9} />
    <Crane k={3} dir={-1}>
      <Tag text="3 DAYS EARLIER · SEMIFINAL" top={250} color={P.ink2} start={2} />
      <Ctr top={360} size={96} color={P.ink} start={C.at(3, 0.3)}>BEAT THE TOP SEED</Ctr>
      <ManimLayer src="m/N16_Bracket.webm" top={430} size={980} />
    </Crane>
  </AbsoluteFill>
);

const S5: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Bg pal={P} seed={11} />
      <Crane k={4}>
        <Tag text="THE FINAL" top={240} color={P.ink3} start={2} />
        <ManimLayer src="m/N16_Clock.webm" top={330} size={880} />
        <div style={{ position: 'absolute', top: 640, left: 0, right: 0, textAlign: 'center', ...type(200, 800), fontFamily: SANS, color: P.ink, lineHeight: 1, ...rise(frame, 2) }}>0–0</div>
        <Ctr top={1230} size={110} color={P.two} start={C.at(4, 0.55)} glow>85TH MINUTE</Ctr>
      </Crane>
    </AbsoluteFill>
  );
};

const S6: React.FC = () => {
  const frame = useCurrentFrame();
  const g = C.at(5, 0.88);
  const lit = ramp(frame, g, 8, EASE.snappy);
  return (
    <AbsoluteFill>
      <Bg pal={P} seed={13} pulse={0.25 * lit} />
      <Crane k={5} dir={-1}>
        <Tag text="AIDAN MARQUEZ" top={220} color={P.main} start={2} />
        <ManimLayer src="m/N16_Run.webm" top={310} size={960} />
        <div style={{ position: 'absolute', top: 1260, left: 0, right: 0, textAlign: 'center', ...type(150, 800), fontFamily: SANS, color: P.main, opacity: lit, transform: `scale(${mix(1.5, 1, lit).toFixed(4)})`, textShadow: `0 0 ${(60 * lit).toFixed(0)}px ${alpha(P.main, 0.5)}` }}>GOAL!</div>
      </Crane>
    </AbsoluteFill>
  );
};

const S7: React.FC = () => {
  const frame = useCurrentFrame();
  const t = C.at(6, 0.3);
  return (
    <AbsoluteFill>
      <Bg pal={P} seed={15} pulse={0.2} />
      <Crane k={6}>
        <div style={{ position: 'absolute', top: 240, left: 0, right: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', ...rise(frame, 2) }}>
          {[['OREGON STATE', '1', P.main], ['MARSHALL', '0', P.ink3]].map(([n, g, col]) => (
            <div key={n} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', width: 820, height: 150 }}>
              <span style={{ ...type(84, 800), fontFamily: SANS, color: col }}>{n}</span>
              <span style={{ ...type(130, 800), fontFamily: SANS, color: col }}>{g}</span>
            </div>
          ))}
        </div>
        <Ctr top={560} size={66} color={P.ink2} start={t - 4} font={SERIF} weight={500} italic>their</Ctr>
        <div style={{ position: 'absolute', top: 650, left: 0, right: 0, display: 'flex', justifyContent: 'center', ...rise(frame, t) }}>
          <div style={{ position: 'relative', textAlign: 'center', ...type(116, 800), fontFamily: SANS, color: P.ink, lineHeight: 1.04 }}>
            FIRST NATIONAL<br />CHAMPIONSHIP
            <Marker len={520} start={t + 12} color={P.two} seed={43} bottom={-36} left={170} thick={0.8} />
          </div>
        </div>
        <Ctr top={1060} size={190} color={P.main} start={C.at(6, 0.82)} glow>EVER.</Ctr>
      </Crane>
    </AbsoluteFill>
  );
};

const S8: React.FC = () => (
  <AbsoluteFill>
    <Bg pal={P} seed={17} />
    <Crane k={7} dir={-1}>
      <Ctr top={360} size={64} color={P.ink2} start={2} font={SERIF} weight={500} italic>here’s the truth:</Ctr>
      <Ctr top={480} size={124} color={P.ink} start={C.at(7, 0.25)}>YOUR LAST</Ctr>
      <Ctr top={620} size={190} color={P.two} start={C.at(7, 0.42)} glow>FIVE<br />MINUTES</Ctr>
      <Ctr top={1030} size={124} color={P.main} start={C.at(7, 0.7)}>STILL COUNT.</Ctr>
    </Crane>
  </AbsoluteFill>
);

const S9: React.FC = () => (
  <AbsoluteFill>
    <Bg pal={P} seed={19} />
    <Crane k={8}>
      <Tag text="TODAY" top={210} color={P.main} start={2} />
      <ManimLayer src="m/N16_Five.webm" top={240} size={820} />
      <div style={{ position: 'absolute', top: 1010, left: 190, display: 'flex', flexDirection: 'column', gap: 24 }}>
        <ListRow text="One more rep." start={C.at(8, 0.6)} pal={P} width={700} />
        <ListRow text="One more page." start={C.at(8, 0.82)} pal={P} width={700} />
      </div>
    </Crane>
  </AbsoluteFill>
);

const S10: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Bg pal={P} seed={21} pulse={0.1} />
      <div style={{ position: 'absolute', top: 330, left: 0, right: 0, textAlign: 'center', ...type(72, 700), fontFamily: SERIF, color: P.ink, ...rise(frame, 2) }}>What will you do with your</div>
      <OutlineFill word="LAST 5 MINUTES?" pal={P} start={C.at(9, 0.25)} pop={C.at(9, 0.55)} cy={720} size={104} ring={300} />
      <div style={{ position: 'absolute', top: 1130, left: 0, right: 0, textAlign: 'center', ...type(46, 600, { mono: true }), letterSpacing: '0.2em', color: P.main, ...rise(frame, C.at(9, 0.72)) }}>COMMENT BELOW ↓</div>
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
          <Ctr top={600} size={76} color={P.ink2} start={0} font={SERIF} weight={500} italic>Remember, the winner</Ctr>
          <Ctr top={720} size={170} color={P.main} start={C.at(10, 0.35)} glow>CAME<br />AFTER…</Ctr>
        </div>
      ) : (
        <Hook />
      )}
    </AbsoluteFill>
  );
};

export const News16R: React.FC = () => <Reel pal={P} clock={C} shots={[S1, S2, S3, S4, S5, S6, S7, S8, S9, S10, S11]} />;
