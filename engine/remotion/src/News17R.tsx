// News 17 Dec 2026 — Mamelodi Sundowns: the third African club ever in FIFA's world club final; lost 2-0 to PSG.
// "Dusk" palette (plum-black · amber · sky blue), right-aligned layout with a vertical amber rule,
// camera = slow 3D orbit swing (perspective rotateY) — last week: push-in/rise, pull-out slide, crane+roll, tilt, drift.
import React from 'react';
import { AbsoluteFill, useCurrentFrame } from 'remotion';
import tn from './t17n.json';
import { Bg, EASE, ListRow, ManimLayer, Marker, OutlineFill, Reel, SANS, SERIF, alpha, makeClock, mix, ramp, rise, type, type Pal } from './kit';

const P: Pal = { bg: '#170b12', ink: '#fff3e6', ink2: '#f0d6c4', ink3: '#a98a8f', main: '#ffb21f', two: '#59b8ff' };
const C = makeClock(tn as any);
export const NEWS17R_DURATION = C.total;
const R = 90; // right margin of the text column

const Orbit: React.FC<{ k: number; dir?: number; children: React.ReactNode }> = ({ k, dir = 1, children }) => {
  const frame = useCurrentFrame();
  const e = ramp(frame, 0, C.len(k), EASE.linear);
  return (
    <AbsoluteFill style={{ perspective: 1800 }}>
      <AbsoluteFill style={{ transform: `scale(${mix(1.03, 1.07, e).toFixed(4)}) rotateY(${(dir * mix(-5, 5, e)).toFixed(3)}deg) translateX(${(dir * mix(14, -14, e)).toFixed(2)}px)` }}>{children}</AbsoluteFill>
    </AbsoluteFill>
  );
};

const Rule: React.FC<{ top: number; h: number; start?: number }> = ({ top, h, start = 0 }) => {
  const frame = useCurrentFrame();
  const e = ramp(frame, start, 14, EASE.snappy);
  return <div style={{ position: 'absolute', right: 50, top, width: 10, height: h * e, background: P.main, borderRadius: 5 }} />;
};

const Rt: React.FC<{ top: number; size: number; color: string; start: number; children: React.ReactNode; font?: string; weight?: number; italic?: boolean; glow?: boolean }> = ({ top, size, color, start, children, font = SANS, weight = 800, italic, glow }) => {
  const frame = useCurrentFrame();
  return <div style={{ position: 'absolute', top, left: 60, right: R, textAlign: 'right', ...type(size, weight), fontFamily: font, fontStyle: italic ? 'italic' : undefined, color, lineHeight: 1.02, textShadow: glow ? `0 0 50px ${alpha(color, 0.35)}` : undefined, ...rise(frame, start) }}>{children}</div>;
};

const Tag: React.FC<{ text: string; top: number; color?: string; start?: number }> = ({ text, top, color = P.ink3, start = 0 }) => {
  const frame = useCurrentFrame();
  return (
    <div style={{ position: 'absolute', top, right: R, ...rise(frame, start) }}>
      <div style={{ ...type(38, 600, { mono: true }), letterSpacing: '0.2em', color, border: `3px solid ${color}`, borderRadius: 40, padding: '12px 30px' }}>{text}</div>
    </div>
  );
};

const Hook: React.FC = () => (
  <AbsoluteFill>
    <div style={{ position: 'absolute', right: 50, top: 330, width: 10, height: 960, background: P.main, borderRadius: 5 }} />
    <div style={{ position: 'absolute', top: 340, left: 60, right: R, textAlign: 'right', ...type(150, 800), fontFamily: SANS, color: P.ink, lineHeight: 1 }}>THEY LOST<br />THE FINAL.</div>
    <div style={{ position: 'absolute', top: 720, left: 60, right: R, textAlign: 'right', ...type(84, 500), fontFamily: SERIF, fontStyle: 'italic', color: P.ink2 }}>it’s still a</div>
    <div style={{ position: 'absolute', top: 840, left: 60, right: R, textAlign: 'right', ...type(340, 800), fontFamily: SANS, color: P.main, lineHeight: 1, textShadow: `0 0 70px ${alpha(P.main, 0.35)}` }}>WIN.</div>
  </AbsoluteFill>
);

const S1: React.FC = () => <AbsoluteFill><Bg pal={P} pulse={0.1} /><Orbit k={0}><Hook /></Orbit></AbsoluteFill>;

const S2: React.FC = () => (
  <AbsoluteFill>
    <Bg pal={P} seed={5} />
    <Orbit k={1} dir={-1}>
      <Tag text="FIFA WORLD CLUB FINAL" top={200} start={2} />
      <ManimLayer src="m/N17_Timeline.webm" top={250} size={1000} />
      <Rule top={1000} h={380} start={C.at(1, 0.3)} />
      <Rt top={1000} size={70} color={P.ink2} start={C.at(1, 0.3)} font={SERIF} weight={500} italic>African clubs ever in it:</Rt>
      <Rt top={1090} size={260} color={P.main} start={C.at(1, 0.5)} glow>ONLY 2</Rt>
    </Orbit>
  </AbsoluteFill>
);

const S3: React.FC = () => (
  <AbsoluteFill>
    <Bg pal={P} seed={7} />
    <Orbit k={2}>
      <Tag text="WEDNESDAY · 16 DEC" top={200} color={P.two} start={2} />
      <ManimLayer src="m/N17_Third.webm" top={250} size={1000} />
      <Rule top={1000} h={390} start={4} />
      <Rt top={1000} size={104} color={P.ink} start={C.at(2, 0.15)}>MAMELODI<br />SUNDOWNS</Rt>
      <Rt top={1225} size={56} color={P.ink3} start={C.at(2, 0.4)} weight={600}>SOUTH AFRICA</Rt>
      <Rt top={1300} size={86} color={P.main} start={C.at(2, 0.7)} glow>THE THIRD.</Rt>
    </Orbit>
  </AbsoluteFill>
);

const S4: React.FC = () => (
  <AbsoluteFill>
    <Bg pal={P} seed={9} />
    <Orbit k={3} dir={-1}>
      <Rule top={360} h={900} start={2} />
      <Rt top={360} size={70} color={P.ink2} start={2} font={SERIF} weight={500} italic>to get there, they beat</Rt>
      <Rt top={520} size={250} color={P.ink} start={C.at(3, 0.45)}>AL<br />AHLI</Rt>
      <Rt top={1060} size={84} color={P.two} start={C.at(3, 0.72)}>SAUDI ARABIA</Rt>
    </Orbit>
  </AbsoluteFill>
);

const S5: React.FC = () => (
  <AbsoluteFill>
    <Bg pal={P} seed={11} />
    <Orbit k={4}>
      <Tag text="THEN · BRAZIL" top={200} color={P.ink2} start={2} />
      <ManimLayer src="m/N17_Path.webm" top={260} size={1000} />
      <Rule top={1100} h={260} start={4} />
      <Rt top={1120} size={150} color={P.two} start={C.at(4, 0.6)} glow>ON PENS!</Rt>
    </Orbit>
  </AbsoluteFill>
);

const S6: React.FC = () => (
  <AbsoluteFill>
    <Bg pal={P} seed={13} pulse={0.15} />
    <Orbit k={5} dir={-1}>
      <Tag text="THE FINAL · QATAR" top={300} color={P.main} start={2} />
      <Rule top={440} h={860} start={4} />
      <Rt top={450} size={72} color={P.ink2} start={C.at(5, 0.25)} font={SERIF} weight={500} italic>the champions of Europe</Rt>
      <Rt top={600} size={180} color={P.ink} start={C.at(5, 0.6)}>PARIS<br />SAINT-<br />GERMAIN</Rt>
    </Orbit>
  </AbsoluteFill>
);

const S7: React.FC = () => {
  const frame = useCurrentFrame();
  const t = C.at(6, 0.45);
  const hit = ramp(frame, t, 8, EASE.snappy);
  return (
    <AbsoluteFill>
      <Bg pal={P} seed={15} />
      <Orbit k={6}>
        <div style={{ position: 'absolute', top: 380, right: R, display: 'flex', flexDirection: 'column', alignItems: 'flex-end', ...rise(frame, 2) }}>
          {[['PSG', '2', P.ink], ['SUNDOWNS', '0', P.ink3]].map(([n, g, col]) => (
            <div key={n} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', width: 860, height: 170 }}>
              <span style={{ ...type(96, 800), fontFamily: SANS, color: col }}>{n}</span>
              <span style={{ ...type(150, 800), fontFamily: SANS, color: col }}>{g}</span>
            </div>
          ))}
        </div>
        <div style={{ position: 'absolute', top: 860, left: 60, right: R, textAlign: 'right', ...type(190, 800), fontFamily: SANS, color: P.main, opacity: hit, transform: `scale(${mix(1.5, 1, hit).toFixed(4)})`, transformOrigin: 'right center' }}>THEY LOST.</div>
      </Orbit>
    </AbsoluteFill>
  );
};

const S8: React.FC = () => {
  const t = C.at(7, 0.75);
  return (
    <AbsoluteFill>
      <Bg pal={P} seed={17} />
      <Orbit k={7} dir={-1}>
        <Rule top={330} h={1000} start={2} />
        <Rt top={330} size={70} color={P.ink2} start={2} font={SERIF} weight={500} italic>here’s the truth:</Rt>
        <Rt top={470} size={100} color={P.ink} start={C.at(7, 0.3)}>YOU CAN’T LOSE<br />A FINAL</Rt>
        <Rt top={720} size={100} color={P.ink} start={C.at(7, 0.55)}>YOU NEVER</Rt>
        <div style={{ position: 'absolute', top: 900, right: R, ...rise(useCurrentFrame(), t) }}>
          <div style={{ position: 'relative', ...type(165, 800), fontFamily: SANS, color: P.main, textShadow: `0 0 60px ${alpha(P.main, 0.3)}` }}>
            REACHED.
            <Marker len={620} start={t + 10} color={P.two} seed={57} bottom={-40} left={60} thick={0.8} />
          </div>
        </div>
      </Orbit>
    </AbsoluteFill>
  );
};

const S9: React.FC = () => (
  <AbsoluteFill>
    <Bg pal={P} seed={19} />
    <Orbit k={8}>
      <ManimLayer src="m/N17_Stage.webm" top={170} size={1000} />
      <Rule top={1090} h={300} start={4} />
      <Rt top={1090} size={70} color={P.ink} start={C.at(8, 0.1)}>MOST NEVER STEP UP.</Rt>
      <Rt top={1190} size={62} color={P.ink2} start={C.at(8, 0.6)} font={SERIF} weight={500} italic>scared to lose up there.</Rt>
    </Orbit>
  </AbsoluteFill>
);

const S10: React.FC = () => (
  <AbsoluteFill>
    <Bg pal={P} seed={21} pulse={0.1} />
    <Orbit k={9} dir={-1}>
      <Tag text="TODAY" top={250} color={P.main} start={2} />
      <Rt top={380} size={96} color={P.ink} start={C.at(9, 0.05)}>GO FOR THE THING<br />YOU’RE “NOT READY” FOR.</Rt>
      <div style={{ position: 'absolute', top: 760, left: 260, display: 'flex', flexDirection: 'column', gap: 30 }}>
        <ListRow text="Apply." start={C.at(9, 0.66)} pal={P} width={640} />
        <ListRow text="Ask." start={C.at(9, 0.78)} pal={P} width={640} />
        <ListRow text="Send it." start={C.at(9, 0.88)} pal={P} width={640} />
      </div>
    </Orbit>
  </AbsoluteFill>
);

const S11: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Bg pal={P} seed={23} pulse={0.1} />
      <div style={{ position: 'absolute', top: 330, left: 0, right: 0, textAlign: 'center', ...type(80, 700), fontFamily: SERIF, color: P.ink, ...rise(frame, 2) }}>What’s your</div>
      <OutlineFill word="BIG STAGE?" pal={P} start={C.at(10, 0.2)} pop={C.at(10, 0.45)} cy={720} size={150} ring={330} />
      <div style={{ position: 'absolute', top: 1150, left: 0, right: 0, textAlign: 'center', ...type(48, 600, { mono: true }), letterSpacing: '0.2em', color: P.main, ...rise(frame, C.at(10, 0.65)) }}>COMMENT BELOW ↓</div>
    </AbsoluteFill>
  );
};

const S12: React.FC = () => {
  const frame = useCurrentFrame();
  const swap = C.at(11, 1.0) + 6;
  const out = ramp(frame, swap - 6, 6, EASE.out);
  return (
    <AbsoluteFill>
      <Bg pal={P} pulse={0.1} />
      {frame < swap ? (
        <div style={{ opacity: 1 - out }}>
          <Rule top={560} h={520} start={0} />
          <Rt top={570} size={80} color={P.ink2} start={0} font={SERIF} weight={500} italic>Remember:</Rt>
          <Rt top={700} size={150} color={P.ink} start={C.at(11, 0.3)}>THEY LOST<br />THE FINAL…</Rt>
        </div>
      ) : (
        <Hook />
      )}
    </AbsoluteFill>
  );
};

export const News17R: React.FC = () => <Reel pal={P} clock={C} shots={[S1, S2, S3, S4, S5, S6, S7, S8, S9, S10, S11, S12]} />;
