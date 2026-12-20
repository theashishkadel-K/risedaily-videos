// Day 6 remix — The Man in the Arena. Ember palette (warm black · orange · gold).
// Kinetic type from shotcraft cards on top; Manim diagram layers (arena, stands, growth, choice) beneath.
import React from 'react';
import { AbsoluteFill, useCurrentFrame } from 'remotion';
import t6 from './t6.json';
import { Bg, EMBER as P, EASE, ListRow, ManimLayer, Marker, OutlineFill, Reel, Roll, SANS, SERIF, makeClock, mix, ramp, rise, type } from './kit';

const C = makeClock(t6 as any);
export const DAY6R_DURATION = C.total;

const S1: React.FC = () => {             // lead-word-zoom-assemble
  const frame = useCurrentFrame();
  const asm = ramp(frame, 30, 20, EASE.snappy);
  const push = 1 + 0.06 * ramp(frame, 0, 30, EASE.linear);
  const big = mix(2.3, 1, asm) * (asm < 1 ? push : 1);
  const rest = ramp(frame, 36, 16, EASE.snappy);
  return (
    <AbsoluteFill>
      <Bg pal={P} />
      <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center', paddingBottom: 220 }}>
        <div style={{ transform: `scale(${big.toFixed(4)})`, display: 'flex', alignItems: 'baseline', gap: 26, whiteSpace: 'nowrap' }}>
          <span style={{ ...type(150, 800), fontFamily: SANS, color: P.ink }}>WHO</span>
          <span style={{ ...type(150, 800), fontFamily: SANS, color: P.main, opacity: rest, filter: rest < 0.99 ? `blur(${((1 - rest) * 12).toFixed(1)}px)` : undefined }}>JUDGES</span>
        </div>
        <div style={{ ...type(150, 800), fontFamily: SANS, color: P.ink, marginTop: 6, opacity: rest, transform: `translateY(${((1 - rest) * 40).toFixed(1)}px)` }}>YOU?</div>
        <div style={{ ...type(54, 500), fontFamily: SERIF, fontStyle: 'italic', color: P.ink2, marginTop: 70, ...rise(frame, C.at(0, 0.5)) }}>most of them never even tried.</div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

const S2: React.FC = () => {
  const frame = useCurrentFrame();
  const line = ramp(frame, C.at(1, 0.15), 24, EASE.out);
  return (
    <AbsoluteFill>
      <Bg pal={P} seed={5} />
      <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center', gap: 28, paddingBottom: 200 }}>
        <div style={{ ...type(40, 600, { mono: true }), letterSpacing: '0.3em', color: P.ink3, ...rise(frame, 4) }}>THE SORBONNE</div>
        <div style={{ ...type(220, 800), fontFamily: SANS, color: P.main, ...rise(frame, 8, 60) }}>1910</div>
        <div style={{ width: 640, height: 3, background: P.main, opacity: 0.6, transform: `scaleX(${line.toFixed(3)})` }} />
        <div style={{ ...type(90, 700), fontFamily: SANS, color: P.ink, ...rise(frame, C.at(1, 0.2)) }}>PARIS</div>
        <div style={{ ...type(66, 500), fontFamily: SERIF, color: P.ink2, ...rise(frame, C.at(1, 0.4)) }}>Theodore Roosevelt</div>
        <div style={{ ...type(38, 450), fontFamily: SERIF, fontStyle: 'italic', color: P.ink3, ...rise(frame, C.at(1, 0.65)) }}>“Citizenship in a Republic”</div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

const S3: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Bg pal={P} seed={7} />
      <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center', gap: 22, paddingBottom: 200 }}>
        <div style={{ ...type(78, 600), fontFamily: SERIF, color: P.ink2, ...rise(frame, 2) }}>“It is not the</div>
        <div style={{ position: 'relative', ...type(170, 800), fontFamily: SANS, color: P.ink, ...rise(frame, C.at(2, 0.25)) }}>
          CRITIC
          <Marker len={660} start={C.at(2, 0.8)} color={P.main} seed={11} bottom={74} left={-30} thick={1.3} />
        </div>
        <div style={{ ...type(78, 600), fontFamily: SERIF, color: P.ink2, ...rise(frame, C.at(2, 0.6)) }}>who counts.”</div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

const S4: React.FC = () => {             // typed quote over the Manim arena
  const frame = useCurrentFrame();
  const rows = ['“The credit belongs to the man', 'who is actually', 'in the arena,', 'whose face is marred', 'by dust and sweat and blood.”'];
  const fr = [0, 0.22, 0.34, 0.55, 0.74];
  return (
    <AbsoluteFill>
      <Bg pal={P} seed={9} pulse={0.1} />
      <ManimLayer src="m/M6_Arena.webm" top={800} size={1000} />
      <div style={{ position: 'absolute', top: 210, left: 0, right: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4 }}>
        {rows.map((r, i) => {
          const n = Math.floor(ramp(frame, C.at(3, fr[i]), Math.max(6, r.length * 0.65), EASE.linear) * r.length);
          const hero = i === 2;
          return (
            <div key={i} style={{ position: 'relative', ...type(hero ? 110 : 56, hero ? 800 : 500), fontFamily: hero ? SANS : SERIF, color: hero ? P.main : P.ink, minHeight: hero ? 150 : 70, whiteSpace: 'pre' }}>
              {r.slice(0, n)}
              {hero && <Marker len={660} start={C.at(3, 0.45)} color={P.two} seed={23} bottom={-40} left={20} thick={0.8} />}
            </div>
          );
        })}
        <div style={{ ...type(28, 500, { mono: true }), letterSpacing: '0.18em', color: P.ink3, marginTop: 20, ...rise(frame, C.at(3, 0.95)) }}>THEODORE ROOSEVELT · 23 APRIL 1910</div>
      </div>
    </AbsoluteFill>
  );
};

const S5: React.FC = () => {             // Manim stands + vote counter
  const frame = useCurrentFrame();
  const votes = Math.round(mix(150, 0, ramp(frame, C.at(4, 0.6), 26, EASE.out)));
  return (
    <AbsoluteFill>
      <Bg pal={P} seed={11} />
      <ManimLayer src="m/M6_Stands.webm" top={420} size={1060} />
      <div style={{ position: 'absolute', top: 250, left: 0, right: 0, textAlign: 'center', ...type(64, 800), fontFamily: SANS, letterSpacing: '0.16em', color: P.ink2, ...rise(frame, 4) }}>THE STANDS</div>
      <div style={{ position: 'absolute', top: 1420, left: 0, right: 0, textAlign: 'center', ...rise(frame, C.at(4, 0.4)) }}>
        <span style={{ ...type(50, 500, { mono: true }), color: P.ink3 }}>VOTES </span>
        <span style={{ ...type(130, 800), fontFamily: SANS, color: votes === 0 ? P.main : P.ink }}>{votes}</span>
      </div>
    </AbsoluteFill>
  );
};

const S6: React.FC = () => {             // Manim growth graph under outline-word-fill DARING
  const frame = useCurrentFrame();
  const pop = C.at(5, 0.86);
  return (
    <AbsoluteFill>
      <Bg pal={P} seed={13} />
      <ManimLayer src="m/M6_Growth.webm" top={420} size={1000} opacity={0.55} />
      <div style={{ position: 'absolute', top: 230, left: 0, right: 0, textAlign: 'center', ...type(80, 700), fontFamily: SERIF, color: P.ink, ...rise(frame, 4) }}>he might fail…</div>
      <div style={{ position: 'absolute', top: 340, left: 0, right: 0, textAlign: 'center', ...type(46, 500), fontFamily: SERIF, fontStyle: 'italic', color: P.ink2, ...rise(frame, C.at(5, 0.4)) }}>but he fails while</div>
      <OutlineFill word="DARING" pal={P} start={C.at(5, 0.6)} pop={pop} cy={960} />
      <div style={{ position: 'absolute', top: 1110, left: 0, right: 0, textAlign: 'center', ...type(84, 800), fontFamily: SANS, letterSpacing: '0.2em', color: P.main, opacity: frame >= pop ? ramp(frame, pop + 4, 12, EASE.snappy) : 0 }}>GREATLY</div>
    </AbsoluteFill>
  );
};

const S7: React.FC = () => {
  const frame = useCurrentFrame();
  const drift = -50 * ramp(frame, 0, 220, EASE.linear);
  return (
    <AbsoluteFill>
      <Bg pal={P} seed={15} />
      <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center', paddingBottom: 200, transform: `translateY(${drift.toFixed(2)}px)` }}>
        <div style={{ ...type(100, 800), fontFamily: SANS, color: P.ink, ...rise(frame, 2) }}>STEP INTO</div>
        <div style={{ ...type(100, 800), fontFamily: SANS, color: P.main, marginBottom: 80, ...rise(frame, 8) }}>ONE ARENA</div>
        <ListRow text="Post the thing." start={C.at(6, 0.32)} pal={P} />
        <ListRow text="Ask the question." start={C.at(6, 0.55)} pal={P} />
        <ListRow text="Start the project." start={C.at(6, 0.77)} pal={P} />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

const S8: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Bg pal={P} seed={17} />
      <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center', gap: 10, paddingBottom: 200 }}>
        <div style={{ ...type(80, 600), fontFamily: SERIF, color: P.ink2, ...rise(frame, 0) }}>Let the critics</div>
        <div style={{ position: 'relative', ...type(180, 800), fontFamily: SANS, color: P.ink, ...rise(frame, 4) }}>
          WATCH.
          <Marker len={580} start={18} color={P.main} seed={31} bottom={-34} left={0} />
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

const S9: React.FC = () => {             // Manim arena-vs-stands + word roll
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Bg pal={P} seed={19} pulse={0.1} />
      <ManimLayer src="m/M6_Choice.webm" top={120} size={760} />
      <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center', paddingTop: 380 }}>
        <div style={{ ...type(68, 600), fontFamily: SERIF, color: P.ink2, marginBottom: 10 }}>Are you in the</div>
        <Roll words={['STANDS', 'CROWD', 'ARENA']} steps={[C.at(8, 0.05), C.at(8, 0.3)]} pal={P} />
        <div style={{ ...type(66, 600), fontFamily: SERIF, color: P.ink2, marginTop: 10, ...rise(frame, C.at(8, 0.4)) }}>or in the stands?</div>
        <div style={{ ...type(46, 600, { mono: true }), letterSpacing: '0.2em', color: P.two, marginTop: 70, ...rise(frame, C.at(8, 0.72)) }}>COMMENT BELOW ↓</div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

export const Day6R: React.FC = () => <Reel pal={P} clock={C} shots={[S1, S2, S3, S4, S5, S6, S7, S8, S9]} />;
