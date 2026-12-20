// Day 19 remix — Small daily rituals. Charcoal and gold · typewriter close-ups (lines type out in close-up,
// then the camera pulls back) · white + gold.
import React from 'react';
import { AbsoluteFill, useCurrentFrame } from 'remotion';
import t from './t19.json';
import { EASE, ManimLayer, Pal, Reel, alpha, makeClock, mix, ramp } from './kit';
import { Push, Stamp, Surface, Typed } from './W51';

const P: Pal = { bg: '#151413', ink: '#f5f1e6', ink2: '#d6cfbf', ink3: '#8a8170', main: '#d9ad4b', two: '#f0cf7a' };
const C = makeClock(t as any);
export const DAY19R_DURATION = C.total;
const T = '"Anonymous Pro", "DejaVu Sans Mono", monospace';
const D = '"Cardo", "DejaVu Serif", serif';

const Sh: React.FC<{ k: number; seed: number; children: React.ReactNode; glow?: number }> = ({ k, seed, children, glow = 0 }) => (
  <AbsoluteFill>
    <Surface kind="charcoal" pal={P} seed={seed} glow={glow} />
    <Push len={Math.min(C.len(k), 60)} from={1.07} to={1} origin="50% 38%">{children}</Push>
  </AbsoluteFill>
);
// typed line helper: starts at fraction a of line k, types over fraction d of it
const Ty: React.FC<{ k: number; a: number; d: number; text: string; size: number; color?: string; font?: string; w?: number; style?: React.CSSProperties }> = ({ k, a, d, text, size, color = P.ink, font = T, w = 700, style }) => {
  const span = C.at(k, Math.min(1, a + d)) - C.at(k, a);
  return <Typed text={text} at={a < 0 ? -14 : C.at(k, a)} dur={Math.max(4, span)} size={size} font={font} color={color} caret={P.main} w={w} style={style} />;
};
const Block: React.FC<{ top: number; children: React.ReactNode; gap?: number }> = ({ top, children, gap = 18 }) => (
  <div style={{ position: 'absolute', left: 110, right: 110, top, display: 'flex', flexDirection: 'column', gap }}>{children}</div>
);

const S1: React.FC = () => {
  const frame = useCurrentFrame();
  const x = ramp(frame, C.at(0, 0.3), 8, EASE.snappy);
  return (
    <Sh k={0} seed={1}>
      <Block top={330}>
        <div style={{ fontFamily: T, fontSize: 80, fontWeight: 700, color: P.ink2 }}>FORGET</div>
        <div style={{ position: 'relative', fontFamily: D, fontSize: 210, fontWeight: 700, color: P.ink, lineHeight: 1, whiteSpace: 'nowrap', alignSelf: 'flex-start' }}>
          21 DAYS
          <div style={{ position: 'absolute', left: -10, right: -10, top: '50%', height: 14, background: P.main, transform: `scaleX(${x})`, transformOrigin: 'left' }} />
        </div>
        <Ty k={0} a={0.5} d={0.35} text="That habit number is a myth." size={62} color={P.main} />
      </Block>
    </Sh>
  );
};

const S2: React.FC = () => (
  <Sh k={1} seed={2}>
    <Block top={150} gap={8}>
      <Ty k={1} a={0} d={0.2} text="UCL study, 2010:" size={50} color={P.ink3} />
      <Ty k={1} a={0.08} d={0.25} text="one small daily habit." size={58} />
    </Block>
    <ManimLayer src="m/M19_Curve.webm" top={380} size={840} />
    <Block top={1220}>
      <Ty k={1} a={0.7} d={0.2} text="median: 66 days to automatic" size={56} color={P.main} />
    </Block>
  </Sh>
);

const S3: React.FC = () => (
  <Sh k={2} seed={3}>
    <Block top={260}>
      <Ty k={2} a={0} d={0.3} text="Estimates ranged" size={70} />
    </Block>
    <ManimLayer src="m/M19_Range.webm" top={380} size={900} />
    <Block top={1180}>
      <Ty k={2} a={0.4} d={0.35} text="from 18 days to 254." size={66} color={P.main} />
    </Block>
  </Sh>
);

const S4: React.FC = () => (
  <Sh k={3} seed={4}>
    <Block top={420} gap={34}>
      <Ty k={3} a={0} d={0.25} text="Missed one day?" size={90} />
      <Stamp at={C.at(3, 0.45)} size={100} font={D} color={P.main} rot={-2}>It didn’t really change the result.</Stamp>
    </Block>
  </Sh>
);

const S5: React.FC = () => {
  const frame = useCurrentFrame();
  const s = ramp(frame, C.at(4, 0.18), 12, EASE.snappy);
  return (
    <Sh k={4} seed={5}>
      <Block top={330} gap={24}>
        <Ty k={4} a={0} d={0.15} text="So make your ritual" size={66} color={P.ink2} />
        <div style={{ fontFamily: D, fontSize: mix(320, 170, s), fontWeight: 700, color: P.main, lineHeight: 1, opacity: Math.min(1, s * 2) }}>tiny.</div>
        <Ty k={4} a={0.45} d={0.45} text="Tie it to something you already do." size={62} />
      </Block>
    </Sh>
  );
};

const S6: React.FC = () => (
  <Sh k={5} seed={6}>
    <Block top={260} gap={14}>
      <Ty k={5} a={0} d={0.2} text="BJ Fogg calls it a recipe:" size={56} color={P.ink3} />
      <div style={{ marginTop: 30, padding: '40px 46px', border: `3px solid ${alpha(P.main, 0.7)}`, borderRadius: 8, background: alpha('#000000', 0.25), display: 'flex', flexDirection: 'column', gap: 22 }}>
        <Ty k={5} a={0.35} d={0.2} text="After I ________," size={76} />
        <Ty k={5} a={0.6} d={0.2} text="I will ________." size={76} color={P.main} />
      </div>
      <Ty k={5} a={0.8} d={0.15} text="— Tiny Habits (2019)" size={40} color={P.ink3} style={{ marginTop: 14 }} />
    </Block>
  </Sh>
);

const S7: React.FC = () => (
  <Sh k={6} seed={7}>
    <Block top={170}><Ty k={6} a={0} d={0.12} text="THE RECIPE, IN REAL LIFE" size={50} color={P.ink3} /></Block>
    <ManimLayer src="m/M19_Chain.webm" top={300} size={1000} />
  </Sh>
);

const S8: React.FC = () => (
  <Sh k={7} seed={8} glow={0.3}>
    <Block top={330} gap={10}>
      <Ty k={7} a={0} d={0.1} text="Small." size={130} font={D} />
      <Ty k={7} a={0.15} d={0.1} text="Daily." size={130} font={D} />
      <Ty k={7} a={0.3} d={0.12} text="Boring." size={130} font={D} color={P.ink3} />
      <Ty k={7} a={0.55} d={0.3} text="That’s how it sticks." size={70} color={P.main} style={{ marginTop: 30 }} />
    </Block>
  </Sh>
);

const S9: React.FC = () => (
  <Sh k={8} seed={9} glow={0.4}>
    <Block top={270} gap={14}>
      <Ty k={8} a={0} d={0.12} text="FORGET 21." size={90} color={P.ink3} />
      <Stamp at={C.at(8, 0.2)} size={150} font={D} color={P.main} rot={-2}>Give it 66.</Stamp>
      <Ty k={8} a={0.45} d={0.25} text="What’s your daily ritual?" size={70} style={{ marginTop: 40 }} />
      <Ty k={8} a={0.75} d={0.12} text="COMMENT BELOW ↓" size={50} color={P.two} />
    </Block>
  </Sh>
);

export const Day19R: React.FC = () => <Reel pal={P} clock={C} shots={[S1, S2, S3, S4, S5, S6, S7, S8, S9]} />;
