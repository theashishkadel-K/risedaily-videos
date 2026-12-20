// News 18 Dec 2026 — 123rd anniversary of the Wright brothers' first flight (17 Dec 1903).
// "Paper plane" palette (graphite · sunflower · cobalt), left-aligned "runway" layout (text blocks sit on a
// horizontal runway line, low in the frame), camera = takeoff climb: diagonal rise to the right with a slow bank
// (last week: push-in/rise, pull-out slide, crane+roll, 3D orbit swing).
import React from 'react';
import { AbsoluteFill, useCurrentFrame } from 'remotion';
import tn from './t18n.json';
import { Bg, EASE, ListRow, ManimLayer, Marker, OutlineFill, Reel, SANS, SERIF, alpha, makeClock, mix, ramp, rise, type, type Pal } from './kit';

const P: Pal = { bg: '#101418', ink: '#f6f3ea', ink2: '#dcd6c6', ink3: '#8a929c', main: '#ffe14d', two: '#4da3ff' };
const C = makeClock(tn as any);
export const NEWS18R_DURATION = C.total;
const L = 80; // left margin

const Climb: React.FC<{ k: number; children: React.ReactNode }> = ({ k, children }) => {
  const frame = useCurrentFrame();
  const e = ramp(frame, 0, C.len(k), EASE.linear);
  return (
    <AbsoluteFill style={{ transform: `scale(${mix(1.03, 1.07, e).toFixed(4)}) translate(${mix(-18, 18, e).toFixed(2)}px, ${mix(22, -22, e).toFixed(2)}px) rotate(${mix(0.4, -0.9, e).toFixed(3)}deg)` }}>{children}</AbsoluteFill>
  );
};

const Runway: React.FC<{ top: number; w?: number; start?: number; color?: string }> = ({ top, w = 920, start = 0, color = P.main }) => {
  const frame = useCurrentFrame();
  const e = ramp(frame, start, 16, EASE.snappy);
  return (
    <div style={{ position: 'absolute', left: L, top, width: w * e, height: 8, background: color, borderRadius: 4 }}>
      <div style={{ position: 'absolute', left: 0, right: 0, top: 18, height: 0, borderTop: `4px dashed ${alpha(color, 0.45)}` }} />
    </div>
  );
};

const Lt: React.FC<{ top: number; size: number; color: string; start: number; children: React.ReactNode; font?: string; weight?: number; italic?: boolean; glow?: boolean }> = ({ top, size, color, start, children, font = SANS, weight = 800, italic, glow }) => {
  const frame = useCurrentFrame();
  return <div style={{ position: 'absolute', top, left: L, right: 60, textAlign: 'left', ...type(size, weight), fontFamily: font, fontStyle: italic ? 'italic' : undefined, color, lineHeight: 1.02, textShadow: glow ? `0 0 50px ${alpha(color, 0.35)}` : undefined, ...rise(frame, start) }}>{children}</div>;
};

const Tag: React.FC<{ text: string; top: number; color?: string; start?: number }> = ({ text, top, color = P.ink3, start = 0 }) => {
  const frame = useCurrentFrame();
  return (
    <div style={{ position: 'absolute', top, left: L, ...rise(frame, start) }}>
      <div style={{ ...type(38, 600, { mono: true }), letterSpacing: '0.2em', color, borderLeft: `8px solid ${color}`, padding: '8px 0 8px 24px' }}>{text}</div>
    </div>
  );
};

const Hook: React.FC = () => (
  <AbsoluteFill>
    <div style={{ position: 'absolute', top: 330, left: L, right: 60, ...type(84, 500), fontFamily: SERIF, fontStyle: 'italic', color: P.ink2, lineHeight: 1.1 }}>he said humans<br />won’t fly for</div>
    <div style={{ position: 'absolute', top: 520, left: L - 10, ...type(520, 800), fontFamily: SANS, color: P.main, lineHeight: 1, textShadow: `0 0 80px ${alpha(P.main, 0.3)}` }}>50</div>
    <div style={{ position: 'absolute', top: 1050, left: L, ...type(170, 800), fontFamily: SANS, color: P.ink, lineHeight: 1 }}>YEARS.</div>
    <div style={{ position: 'absolute', left: L, top: 1250, width: 920, height: 8, background: P.main, borderRadius: 4 }} />
  </AbsoluteFill>
);

const S1: React.FC = () => <AbsoluteFill><Bg pal={P} pulse={0.1} /><Climb k={0}><Hook /></Climb></AbsoluteFill>;

const S2: React.FC = () => (
  <AbsoluteFill>
    <Bg pal={P} seed={5} />
    <Climb k={1}>
      <Tag text="1901 · WILBUR WRIGHT" top={200} start={2} />
      <ManimLayer src="m/N18_Gap.webm" top={240} size={1000} />
      <Lt top={1110} size={70} color={P.ink2} start={C.at(1, 0.1)} font={SERIF} weight={500} italic>he believed it:</Lt>
      <Lt top={1200} size={130} color={P.ink} start={C.at(1, 0.55)}>FIFTY YEARS.</Lt>
      <Runway top={1350} start={C.at(1, 0.55)} />
    </Climb>
  </AbsoluteFill>
);

const S3: React.FC = () => (
  <AbsoluteFill>
    <Bg pal={P} seed={7} pulse={0.15} />
    <Climb k={2}>
      <Tag text="17 DEC 1903 · KITTY HAWK" top={300} color={P.two} start={2} />
      <Lt top={440} size={360} color={P.main} start={C.at(2, 0.05)} glow>2</Lt>
      <Lt top={800} size={150} color={P.ink} start={C.at(2, 0.12)}>YEARS<br />LATER,</Lt>
      <Lt top={1150} size={96} color={P.two} start={C.at(2, 0.72)}>ORVILLE FLEW.</Lt>
      <Runway top={1290} start={C.at(2, 0.72)} color={P.two} />
    </Climb>
  </AbsoluteFill>
);

const S4: React.FC = () => (
  <AbsoluteFill>
    <Bg pal={P} seed={9} />
    <Climb k={3}>
      <Tag text="FLIGHT ONE" top={200} color={P.main} start={2} />
      <ManimLayer src="m/N18_Flight.webm" top={220} size={1000} />
      <Lt top={1150} size={140} color={P.ink} start={C.at(3, 0.05)}>12 SECONDS.</Lt>
      <Runway top={1320} start={C.at(3, 0.1)} />
    </Climb>
  </AbsoluteFill>
);

const S5: React.FC = () => (
  <AbsoluteFill>
    <Bg pal={P} seed={11} />
    <Climb k={4}>
      <Tag text="THE WRIGHT BROTHERS" top={330} color={P.two} start={2} />
      <Lt top={470} size={150} color={P.ink} start={C.at(4, 0.05)}>TWO<br />BICYCLE<br />SHOP<br />OWNERS.</Lt>
      <Runway top={1140} start={C.at(4, 0.55)} />
      <Lt top={1180} size={70} color={P.ink2} start={C.at(4, 0.6)} font={SERIF} weight={500} italic>from Dayton, Ohio</Lt>
    </Climb>
  </AbsoluteFill>
);

const S6: React.FC = () => {
  const frame = useCurrentFrame();
  const t = C.at(5, 0.5);
  const steps = [t, t + 5, t + 10, t + 15];
  return (
    <AbsoluteFill>
      <Bg pal={P} seed={13} />
      <Climb k={5}>
        <Lt top={330} size={110} color={P.ink} start={2}>THEY DIDN’T<br />STOP.</Lt>
        <div style={{ position: 'absolute', top: 640, left: L, display: 'flex', gap: 34 }}>
          {[0, 1, 2, 3].map((i) => {
            const e = ramp(frame, steps[i], 10, EASE.snappy);
            return <div key={i} style={{ width: 200, height: 200, borderRadius: 24, border: `6px solid ${P.main}`, background: alpha(P.main, 0.9 * e), display: 'flex', alignItems: 'center', justifyContent: 'center', ...type(120, 800), fontFamily: SANS, color: e > 0.5 ? P.bg : P.ink3, transform: `scale(${mix(0.8, 1, e).toFixed(3)})` }}>{i + 1}</div>;
          })}
        </div>
        <Lt top={930} size={130} color={P.main} start={steps[3]} glow>4 FLIGHTS</Lt>
        <Lt top={1080} size={70} color={P.ink2} start={steps[3] + 4} font={SERIF} weight={500} italic>in one day</Lt>
        <Runway top={1200} start={steps[3]} />
      </Climb>
    </AbsoluteFill>
  );
};

const S7: React.FC = () => (
  <AbsoluteFill>
    <Bg pal={P} seed={15} />
    <Climb k={6}>
      <Tag text="THE LONGEST" top={200} color={P.main} start={2} />
      <ManimLayer src="m/N18_Longest.webm" top={240} size={1000} />
      <Lt top={1140} size={150} color={P.ink} start={C.at(6, 0.35)}>852 FEET.</Lt>
      <Runway top={1320} start={C.at(6, 0.35)} />
    </Climb>
  </AbsoluteFill>
);

const S8: React.FC = () => (
  <AbsoluteFill>
    <Bg pal={P} seed={17} pulse={0.1} />
    <Climb k={7}>
      <Tag text="17 DEC 2026" top={330} color={P.two} start={2} />
      <Lt top={460} size={80} color={P.ink2} start={C.at(7, 0.05)} font={SERIF} weight={500} italic>yesterday:</Lt>
      <Lt top={560} size={380} color={P.main} start={C.at(7, 0.3)} glow>123</Lt>
      <Lt top={960} size={120} color={P.ink} start={C.at(7, 0.55)}>YEARS SINCE.</Lt>
      <Runway top={1120} start={C.at(7, 0.55)} />
    </Climb>
  </AbsoluteFill>
);

const S9: React.FC = () => {
  const t = C.at(8, 0.6);
  return (
    <AbsoluteFill>
      <Bg pal={P} seed={19} />
      <Climb k={8}>
        <Lt top={380} size={80} color={P.ink2} start={2} font={SERIF} weight={500} italic>the truth is:</Lt>
        <Lt top={520} size={150} color={P.ink} start={C.at(8, 0.2)}>YOUR DOUBT<br />IS NOT A</Lt>
        <div style={{ position: 'absolute', top: 850, left: L, ...rise(useCurrentFrame(), t) }}>
          <div style={{ position: 'relative', ...type(175, 800), fontFamily: SANS, color: P.main, textShadow: `0 0 60px ${alpha(P.main, 0.3)}` }}>
            DEADLINE.
            <Marker len={760} start={t + 10} color={P.two} seed={18} bottom={-46} left={10} thick={0.8} />
          </div>
        </div>
      </Climb>
    </AbsoluteFill>
  );
};

const S10: React.FC = () => (
  <AbsoluteFill>
    <Bg pal={P} seed={21} pulse={0.1} />
    <Climb k={9}>
      <Tag text="TODAY" top={280} color={P.main} start={2} />
      <Lt top={400} size={110} color={P.ink} start={C.at(9, 0.05)}>TAKE YOUR<br />12 SECONDS.</Lt>
      <div style={{ position: 'absolute', top: 760, left: L, display: 'flex', flexDirection: 'column', gap: 30 }}>
        <ListRow text="One small try." start={C.at(9, 0.5)} pal={P} width={800} />
        <ListRow text="Then go again." start={C.at(9, 0.8)} pal={P} width={800} />
      </div>
      <Runway top={1120} start={C.at(9, 0.8)} />
    </Climb>
  </AbsoluteFill>
);

const S11: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Bg pal={P} seed={23} pulse={0.1} />
      <div style={{ position: 'absolute', top: 330, left: 0, right: 0, textAlign: 'center', ...type(80, 700), fontFamily: SERIF, color: P.ink, ...rise(frame, 2) }}>What’s your</div>
      <OutlineFill word="FIRST FLIGHT?" pal={P} start={C.at(10, 0.15)} pop={C.at(10, 0.4)} cy={720} size={128} ring={340} />
      <div style={{ position: 'absolute', top: 1150, left: 0, right: 0, textAlign: 'center', ...type(48, 600, { mono: true }), letterSpacing: '0.2em', color: P.main, ...rise(frame, C.at(10, 0.6)) }}>COMMENT BELOW ↓</div>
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
          <Lt top={560} size={80} color={P.ink2} start={0} font={SERIF} weight={500} italic>Remember:</Lt>
          <Lt top={690} size={150} color={P.ink} start={C.at(11, 0.3)}>HE SAID<br />50 YEARS…</Lt>
          <Runway top={1020} start={C.at(11, 0.3)} />
        </div>
      ) : (
        <Hook />
      )}
    </AbsoluteFill>
  );
};

export const News18R: React.FC = () => <Reel pal={P} clock={C} shots={[S1, S2, S3, S4, S5, S6, S7, S8, S9, S10, S11, S12]} />;
