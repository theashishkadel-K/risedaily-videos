// Day 7 remix — The Two-Minute Rule. Blueprint palette (navy grid · cyan · amber), per the calendar style.
// Kinetic type from shotcraft cards; Manim diagram layers: a two-minute dial, habits shrinking, a staircase of days.
import React from 'react';
import { AbsoluteFill, useCurrentFrame } from 'remotion';
import t7 from './t7.json';
import { BLUEPRINT as P, Bg, EASE, ListRow, ManimLayer, Marker, OutlineFill, Reel, Roll, SANS, SERIF, alpha, makeClock, mix, ramp, rise, type } from './kit';

const C = makeClock(t7 as any);
export const DAY7R_DURATION = C.total;

// slight sideways drift with a tilt — the calendar's camera for this day
const Tilt: React.FC<{ dir?: number; children: React.ReactNode }> = ({ dir = 1, children }) => {
  const frame = useCurrentFrame();
  const x = dir * mix(26, -26, ramp(frame, 0, 150, EASE.linear));
  const r = dir * mix(-0.8, 0.8, ramp(frame, 0, 150, EASE.linear));
  return <AbsoluteFill style={{ transform: `translateX(${x.toFixed(2)}px) rotate(${r.toFixed(3)}deg)` }}>{children}</AbsoluteFill>;
};

const S1: React.FC = () => {             // hook: small line, then the giant "2 MINUTES" lands
  const frame = useCurrentFrame();
  const t = C.at(0, 0.55);
  const asm = ramp(frame, t, 14, EASE.snappy);
  return (
    <AbsoluteFill>
      <Bg pal={P} />
      <Tilt>
        <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center', paddingBottom: 200 }}>
          <div style={{ ...type(62, 600), fontFamily: SERIF, color: P.ink2 }}>You don’t need</div>
          <div style={{ position: 'relative', ...type(96, 800), fontFamily: SANS, color: P.ink, marginTop: 10 }}>
            MORE MOTIVATION.
            <Marker len={900} start={t - 6} color={P.two} seed={5} bottom={30} left={-10} thick={0.9} />
          </div>
          <div style={{ ...type(62, 600), fontFamily: SERIF, color: P.ink2, marginTop: 70, opacity: asm }}>You need</div>
          <div style={{ ...type(230, 800), fontFamily: SANS, color: P.main, lineHeight: 0.95, opacity: Math.min(1, asm * 1.5), transform: `scale(${mix(2.2, 1, asm).toFixed(4)})`, filter: asm < 0.99 ? `blur(${((1 - asm) * 14).toFixed(1)}px)` : undefined }}>2 MIN</div>
        </AbsoluteFill>
      </Tilt>
    </AbsoluteFill>
  );
};

const S2: React.FC = () => {             // the rule + Manim dial
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Bg pal={P} seed={5} />
      <ManimLayer src="m/M7_Clock.webm" top={640} size={860} />
      <Tilt dir={-1}>
        <div style={{ position: 'absolute', top: 210, left: 0, right: 0, textAlign: 'center', ...type(40, 600, { mono: true }), letterSpacing: '0.3em', color: P.ink3, ...rise(frame, 2) }}>THE RULE</div>
        <div style={{ position: 'absolute', top: 290, left: 0, right: 0, textAlign: 'center', ...type(76, 700), fontFamily: SANS, color: P.ink, ...rise(frame, C.at(1, 0.2)) }}>Under 2 minutes?</div>
        <div style={{ position: 'absolute', top: 400, left: 0, right: 0, textAlign: 'center', ...type(120, 800), fontFamily: SANS, color: P.two, ...rise(frame, C.at(1, 0.62)) }}>DO IT NOW.</div>
      </Tilt>
    </AbsoluteFill>
  );
};

const S3: React.FC = () => {             // list-reveal of tiny tasks, stamped DONE
  const frame = useCurrentFrame();
  const done = C.at(2, 0.85);
  const s = ramp(frame, done, 8, EASE.snappy);
  return (
    <AbsoluteFill>
      <Bg pal={P} seed={7} />
      <Tilt>
        <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center', paddingBottom: 260 }}>
          <ListRow text="Reply to that message." start={C.at(2, 0.05)} pal={P} />
          <ListRow text="Wash that one cup." start={C.at(2, 0.45)} pal={P} />
          <div style={{ marginTop: 80, ...type(170, 800), fontFamily: SANS, color: P.main, border: `8px solid ${P.main}`, borderRadius: 18, padding: '10px 40px', opacity: s, transform: `rotate(-6deg) scale(${mix(1.8, 1, s).toFixed(3)})` }}>DONE.</div>
        </AbsoluteFill>
      </Tilt>
    </AbsoluteFill>
  );
};

const Name: React.FC<{ name: string; book: string; start: number; color: string }> = ({ name, book, start, color }) => {
  const frame = useCurrentFrame();
  return (
    <div style={{ textAlign: 'center', ...rise(frame, start) }}>
      <div style={{ ...type(94, 800), fontFamily: SANS, color }}>{name}</div>
      <div style={{ ...type(44, 500), fontFamily: SERIF, fontStyle: 'italic', color: P.ink2, marginTop: 8 }}>{book}</div>
    </div>
  );
};
const S4: React.FC = () => {             // sources
  const frame = useCurrentFrame();
  const line = ramp(frame, C.at(3, 0.45), 20, EASE.out);
  return (
    <AbsoluteFill>
      <Bg pal={P} seed={9} />
      <Tilt dir={-1}>
        <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center', gap: 40, paddingBottom: 220 }}>
          <Name name="DAVID ALLEN" book="Getting Things Done · 2001" start={C.at(3, 0.08)} color={P.ink} />
          <div style={{ width: 4, height: 160, background: alpha(P.main, 0.7), transform: `scaleY(${line.toFixed(3)})`, transformOrigin: 'top' }} />
          <Name name="JAMES CLEAR" book="Atomic Habits · 2018" start={C.at(3, 0.55)} color={P.main} />
        </AbsoluteFill>
      </Tilt>
    </AbsoluteFill>
  );
};

const S5: React.FC = () => {             // outline-word-fill "2 MIN"
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Bg pal={P} seed={11} />
      <div style={{ position: 'absolute', top: 300, left: 0, right: 0, textAlign: 'center', ...type(76, 700), fontFamily: SERIF, color: P.ink, ...rise(frame, 2) }}>Any new habit?</div>
      <div style={{ position: 'absolute', top: 410, left: 0, right: 0, textAlign: 'center', ...type(52, 500), fontFamily: SERIF, fontStyle: 'italic', color: P.ink2, ...rise(frame, C.at(4, 0.35)) }}>shrink it to</div>
      <OutlineFill word="2 MIN" pal={P} start={C.at(4, 0.45)} pop={C.at(4, 0.8)} cy={930} size={210} ring={380} />
    </AbsoluteFill>
  );
};

const S6: React.FC = () => {             // Manim: habits shrink
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Bg pal={P} seed={13} />
      <div style={{ position: 'absolute', top: 230, left: 0, right: 0, textAlign: 'center', ...type(100, 800), fontFamily: SANS, color: P.ink, ...rise(frame, 2) }}>SHRINK IT.</div>
      <ManimLayer src="m/M7_Shrink.webm" top={420} size={1040} />
    </AbsoluteFill>
  );
};

const S7: React.FC = () => {
  const frame = useCurrentFrame();
  const t = C.at(6, 0.5);
  return (
    <AbsoluteFill>
      <Bg pal={P} seed={15} pulse={0.1} />
      <Tilt>
        <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center', gap: 30, paddingBottom: 220 }}>
          <div style={{ ...type(130, 800), fontFamily: SANS, color: P.ink, ...rise(frame, 0) }}>TOO SMALL?</div>
          <div style={{ position: 'relative', ...type(88, 700), fontFamily: SERIF, color: P.two, ...rise(frame, t) }}>
            That’s the point.
            <Marker len={640} start={t + 12} color={P.main} seed={41} bottom={-40} left={0} />
          </div>
        </AbsoluteFill>
      </Tilt>
    </AbsoluteFill>
  );
};

const S8: React.FC = () => {             // Manim staircase of days
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Bg pal={P} seed={17} />
      <div style={{ position: 'absolute', top: 210, left: 0, right: 0, textAlign: 'center', ...type(54, 500), fontFamily: SERIF, color: P.ink2, ...rise(frame, 2) }}>not chasing results yet —</div>
      <div style={{ position: 'absolute', top: 300, left: 0, right: 0, textAlign: 'center', ...type(66, 700), fontFamily: SANS, color: P.ink, ...rise(frame, C.at(7, 0.45)) }}>becoming the person who</div>
      <div style={{ position: 'absolute', top: 390, left: 0, right: 0, textAlign: 'center', ...type(130, 800), fontFamily: SANS, color: P.main, ...rise(frame, C.at(7, 0.8)) }}>SHOWS UP.</div>
      <ManimLayer src="m/M7_Steps.webm" top={560} size={1000} />
    </AbsoluteFill>
  );
};

const S9: React.FC = () => {             // word roll: make starting ___ -> EASY
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Bg pal={P} seed={19} />
      <Tilt dir={-1}>
        <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center', paddingBottom: 220 }}>
          <div style={{ ...type(56, 500), fontFamily: SERIF, color: P.ink2, marginBottom: 30, ...rise(frame, 0) }}>Starting is the hardest part.</div>
          <div style={{ ...type(84, 700), fontFamily: SANS, color: P.ink, ...rise(frame, C.at(8, 0.45)) }}>So make starting</div>
          <Roll words={['HARD', 'SLOW', 'EASY']} steps={[C.at(8, 0.6), C.at(8, 0.8)]} pal={P} size={150} />
        </AbsoluteFill>
      </Tilt>
    </AbsoluteFill>
  );
};

const S10: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Bg pal={P} seed={21} pulse={0.15} />
      <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center', gap: 20, paddingBottom: 220 }}>
        <div style={{ ...type(70, 600), fontFamily: SERIF, color: P.ink2, ...rise(frame, 0) }}>What’s your</div>
        <div style={{ ...type(150, 800), fontFamily: SANS, color: P.main, ...rise(frame, 4) }}>2-MINUTE</div>
        <div style={{ ...type(110, 800), fontFamily: SANS, color: P.ink, ...rise(frame, 8) }}>START?</div>
        <div style={{ ...type(46, 600, { mono: true }), letterSpacing: '0.2em', color: P.two, marginTop: 60, ...rise(frame, C.at(9, 0.6)) }}>TELL ME BELOW ↓</div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

export const Day7R: React.FC = () => <Reel pal={P} clock={C} shots={[S1, S2, S3, S4, S5, S6, S7, S8, S9, S10]} />;
