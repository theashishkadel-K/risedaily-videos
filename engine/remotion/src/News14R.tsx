// News 14 Dec 2026 — Team Liquid's 0–2 reverse sweep. "Arcade" palette (violet-black · lime · magenta),
// scoreboard layout centred high, camera = slow push-in with a gentle rise (no tilt/drift as in the week before).
import React from 'react';
import { AbsoluteFill, useCurrentFrame } from 'remotion';
import tn from './t14n.json';
import { Bg, EASE, ListRow, ManimLayer, Marker, OutlineFill, Reel, Roll, SANS, SERIF, alpha, makeClock, mix, ramp, rise, type, type Pal } from './kit';

const P: Pal = { bg: '#0d0618', ink: '#f6f0ff', ink2: '#ddd0f2', ink3: '#9a88b8', main: '#c6ff3d', two: '#ff3d8b' };
const C = makeClock(tn as any);
export const NEWS14R_DURATION = C.total;

const Push: React.FC<{ k: number; children: React.ReactNode }> = ({ k, children }) => {
  const frame = useCurrentFrame();
  const e = ramp(frame, 0, C.len(k), EASE.linear);
  return <AbsoluteFill style={{ transform: `scale(${mix(1, 1.06, e).toFixed(4)}) translateY(${mix(14, -14, e).toFixed(2)}px)` }}>{children}</AbsoluteFill>;
};

const Label: React.FC<{ text: string; top: number; color?: string; start?: number }> = ({ text, top, color = P.ink3, start = 0 }) => {
  const frame = useCurrentFrame();
  return <div style={{ position: 'absolute', top, left: 0, right: 0, textAlign: 'center', ...type(40, 600, { mono: true }), letterSpacing: '0.28em', color, ...rise(frame, start) }}>{text}</div>;
};

// the hook card; used again at the end so the loop is seamless
const HookCard: React.FC<{ subStart: number; still?: boolean }> = ({ subStart, still }) => {
  const frame = useCurrentFrame();
  const e = still ? 1 : ramp(frame, subStart, 14, EASE.snappy);
  return (
    <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center', paddingBottom: 380 }}>
      <div style={{ ...type(120, 800), fontFamily: SANS, color: P.ink, letterSpacing: '0.04em' }}>DOWN</div>
      <div style={{ ...type(330, 800), fontFamily: SANS, color: P.two, lineHeight: 1, textShadow: `0 0 60px ${alpha(P.two, 0.35)}` }}>0–2</div>
      <div style={{ ...type(54, 600), fontFamily: SERIF, color: P.ink2, marginTop: 40, opacity: e, transform: `translateY(${((1 - e) * 30).toFixed(1)}px)` }}>against a team on a</div>
      <div style={{ ...type(92, 800), fontFamily: SANS, color: P.main, marginTop: 14, opacity: e, transform: `scale(${mix(1.4, 1, e).toFixed(4)})` }}>20-GAME STREAK</div>
    </AbsoluteFill>
  );
};

const S1: React.FC = () => (
  <AbsoluteFill>
    <Bg pal={P} pulse={0.1} />
    <Push k={0}><HookCard subStart={0} still /></Push>
  </AbsoluteFill>
);

const S2: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Bg pal={P} seed={5} />
      <Push k={1}>
        <Label text="SUNDAY" top={300} start={0} />
        <div style={{ position: 'absolute', top: 380, left: 0, right: 0, textAlign: 'center', ...type(120, 800), fontFamily: SANS, color: P.ink, ...rise(frame, 2) }}>DOTA 2 FINAL</div>
        <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center', paddingTop: 260, gap: 26 }}>
          <div style={{ ...type(118, 800), fontFamily: SANS, color: P.main, ...rise(frame, C.at(1, 0.5)) }}>TEAM LIQUID</div>
          <div style={{ ...type(60, 600), fontFamily: SERIF, fontStyle: 'italic', color: P.ink3, ...rise(frame, C.at(1, 0.68)) }}>vs</div>
          <div style={{ ...type(118, 800), fontFamily: SANS, color: P.two, ...rise(frame, C.at(1, 0.78)) }}>TEAM YANDEX</div>
        </AbsoluteFill>
      </Push>
    </AbsoluteFill>
  );
};

const S3: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Bg pal={P} seed={7} />
      <Push k={2}>
        <div style={{ position: 'absolute', top: 210, left: 0, right: 0, textAlign: 'center', ...type(96, 800), fontFamily: SANS, color: P.ink, ...rise(frame, 2) }}>BEATEN TWICE.</div>
        <ManimLayer src="m/N14_Twice.webm" top={340} size={860} />
        <div style={{ position: 'absolute', top: 1190, left: 0, right: 0, textAlign: 'center', ...type(84, 800), fontFamily: SANS, color: P.two, ...rise(frame, C.at(2, 0.72)) }}>BOTH 2–0.</div>
      </Push>
    </AbsoluteFill>
  );
};

const S4: React.FC = () => {
  const frame = useCurrentFrame();
  const t = C.at(3, 0.62);
  return (
    <AbsoluteFill>
      <Bg pal={P} seed={9} />
      <Push k={3}>
        <div style={{ position: 'absolute', top: 200, left: 0, right: 0, textAlign: 'center', ...type(96, 800), fontFamily: SANS, color: P.two, ...rise(frame, 2) }}>20 IN A ROW.</div>
        <ManimLayer src="m/N14_Streak.webm" top={330} size={860} />
        <div style={{ position: 'absolute', top: 1190, left: 0, right: 0, display: 'flex', justifyContent: 'center' }}>
          <div style={{ position: 'relative', ...type(80, 800), fontFamily: SANS, color: P.ink, ...rise(frame, t) }}>
            ONE MORE = OVER.
            <Marker len={700} start={t + 10} color={P.two} seed={23} bottom={-36} left={0} thick={0.8} />
          </div>
        </div>
      </Push>
    </AbsoluteFill>
  );
};

const Score: React.FC<{ l: string; r: string; lit: number; size?: number }> = ({ l, r, lit, size = 300 }) => (
  <div style={{ display: 'flex', alignItems: 'center', gap: 30, ...type(size, 800), fontFamily: SANS, lineHeight: 1 }}>
    <span style={{ color: P.main, transform: `scale(${mix(1.6, 1, lit).toFixed(4)})`, opacity: Math.min(1, 0.25 + lit), textShadow: `0 0 ${(70 * lit).toFixed(0)}px ${alpha(P.main, 0.45)}` }}>{l}</span>
    <span style={{ color: P.ink3 }}>–</span>
    <span style={{ color: P.two }}>{r}</span>
  </div>
);

const S5: React.FC = () => {
  const frame = useCurrentFrame();
  const lit = ramp(frame, C.at(4, 0.55), 10, EASE.snappy);
  return (
    <AbsoluteFill>
      <Bg pal={P} seed={11} pulse={0.2 * lit} />
      <Push k={4}>
        <Label text="GAME 3" top={420} color={P.main} start={2} />
        <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center', paddingBottom: 300 }}>
          <Score l="1" r="2" lit={lit} />
        </AbsoluteFill>
      </Push>
    </AbsoluteFill>
  );
};

const S6: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Bg pal={P} seed={13} pulse={0.15} />
      <Push k={5}>
        <Label text="GAME 4 · GAME 5" top={300} color={P.main} start={2} />
        <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center', paddingBottom: 300 }}>
          <Roll words={['1–2', '2–2', '3–2']} steps={[C.at(5, 0.15), C.at(5, 0.62)]} pal={P} row={250} size={250} width={980} />
        </AbsoluteFill>
      </Push>
    </AbsoluteFill>
  );
};

const S7: React.FC = () => {
  const frame = useCurrentFrame();
  const t = C.at(6, 0.7);
  return (
    <AbsoluteFill>
      <Bg pal={P} seed={15} pulse={0.2} />
      <Push k={6}>
        <Label text="STREAK: BROKEN" top={200} color={P.two} start={2} />
        <ManimLayer src="m/N14_Swing.webm" top={300} size={880} />
        <div style={{ position: 'absolute', top: 1170, left: 0, right: 0, display: 'flex', justifyContent: 'center' }}>
          <div style={{ position: 'relative', ...type(112, 800), fontFamily: SANS, color: P.main, ...rise(frame, t) }}>
            CHAMPIONS.
            <Marker len={660} start={t + 10} color={P.two} seed={31} bottom={-40} left={0} thick={0.8} />
          </div>
        </div>
      </Push>
    </AbsoluteFill>
  );
};

const S8: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Bg pal={P} seed={17} />
      <Push k={7}>
        <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center', paddingBottom: 380, gap: 26 }}>
          <div style={{ ...type(54, 500), fontFamily: SERIF, fontStyle: 'italic', color: P.ink2, ...rise(frame, 2) }}>here’s the truth:</div>
          <div style={{ ...type(96, 800), fontFamily: SANS, color: P.ink, textAlign: 'center', lineHeight: 1.05, ...rise(frame, C.at(7, 0.3)) }}>LOSING THE<br />FIRST ROUNDS</div>
          <div style={{ ...type(150, 800), fontFamily: SANS, color: P.two, ...rise(frame, C.at(7, 0.6)) }}>≠</div>
          <div style={{ ...type(96, 800), fontFamily: SANS, color: P.main, ...rise(frame, C.at(7, 0.75)) }}>LOSING THE MATCH.</div>
        </AbsoluteFill>
      </Push>
    </AbsoluteFill>
  );
};

const S9: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Bg pal={P} seed={19} />
      <Push k={8}>
        <Label text="TODAY" top={360} color={P.main} start={2} />
        <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center', paddingBottom: 300 }}>
          <ListRow text="Go back to what beat you." start={C.at(8, 0.1)} pal={P} width={900} />
          <ListRow text="One more try." start={C.at(8, 0.72)} pal={P} width={900} />
        </AbsoluteFill>
      </Push>
    </AbsoluteFill>
  );
};

const S10: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Bg pal={P} seed={21} pulse={0.1} />
      <div style={{ position: 'absolute', top: 330, left: 0, right: 0, textAlign: 'center', ...type(76, 700), fontFamily: SERIF, color: P.ink, ...rise(frame, 2) }}>What’s your</div>
      <OutlineFill word="0–2" pal={{ ...P, main: P.two }} start={C.at(9, 0.15)} pop={C.at(9, 0.4)} cy={760} size={240} ring={300} />
      <div style={{ position: 'absolute', top: 1130, left: 0, right: 0, textAlign: 'center', ...type(46, 600, { mono: true }), letterSpacing: '0.2em', color: P.main, ...rise(frame, C.at(9, 0.62)) }}>COMMENT BELOW ↓</div>
    </AbsoluteFill>
  );
};

const S11: React.FC = () => {
  const frame = useCurrentFrame();
  const swap = C.at(10, 0.6);
  const out = ramp(frame, swap - 6, 8, EASE.out);
  return (
    <AbsoluteFill>
      <Bg pal={P} pulse={0.1} />
      {frame < swap ? (
        <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center', paddingBottom: 380, gap: 20, opacity: 1 - out }}>
          <div style={{ ...type(68, 600), fontFamily: SERIF, color: P.ink2, ...rise(frame, 0) }}>Every comeback</div>
          <div style={{ ...type(120, 800), fontFamily: SANS, color: P.main, ...rise(frame, C.at(10, 0.2)) }}>STARTS HERE.</div>
        </AbsoluteFill>
      ) : (
        <HookCard subStart={0} still />
      )}
    </AbsoluteFill>
  );
};

export const News14R: React.FC = () => <Reel pal={P} clock={C} shots={[S1, S2, S3, S4, S5, S6, S7, S8, S9, S10, S11]} />;
