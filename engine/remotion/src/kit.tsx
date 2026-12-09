// Shared kit for the shotcraft × Manim remix reels (1080x1920 @30fps).
// Motion grammar adapted from video-shotcraft cards (type-entrance, marker-underline-title,
// outline-word-fill, list-reveal, vertical-word-roll-blur-cycle); diagram layers are Manim clips
// rendered with transparency and laid in with OffthreadVideo.
import React, { useId } from 'react';
import { AbsoluteFill, OffthreadVideo, Sequence, staticFile, useCurrentFrame } from 'remotion';
import { EASE, mix, ramp } from './_fixtures/Polish';
import { Dust, LOOKS, Stage, alpha, type } from './_fixtures/Look';

export { EASE, mix, ramp, alpha, type };
export const FPS = 30;
export const W = 1080;
export const H = 1920;
export const SANS = '"Helvetica Neue", Helvetica, Arial, "Liberation Sans", sans-serif';
export const SERIF = 'Georgia, "DejaVu Serif", "Times New Roman", serif';

export type Pal = { bg: string; ink: string; ink2: string; ink3: string; main: string; two: string; grid?: boolean };
export const EMBER: Pal = { bg: '#100906', ink: '#fff5ee', ink2: '#efd9cb', ink3: '#b8998a', main: '#ff6b2c', two: '#ffc24b' };
export const BLUEPRINT: Pal = { bg: '#0a1a2c', ink: '#eaf6ff', ink2: '#d3e6f5', ink3: '#94b4cf', main: '#6fd6ff', two: '#ffb547', grid: true };

export type Timing = { segments: { start: number; end: number }[]; total_duration: number };
export const makeClock = (t: Timing) => {
  const f = (s: number) => Math.round(s * FPS);
  const n = t.segments.length;
  const total = Math.ceil(t.total_duration * FPS);
  const from = (k: number) => (k === 0 ? 0 : f(t.segments[k].start) - 8);
  const len = (k: number) => (k === n - 1 ? total : f(t.segments[k + 1].start) - 8) - from(k);
  // frame inside shot k at a fraction of its spoken line
  const at = (k: number, frac: number) => f(t.segments[k].start + (t.segments[k].end - t.segments[k].start) * frac) - from(k);
  return { total, from, len, at, n };
};

export const mulberry32 = (a: number) => () => {
  let t = (a += 0x6d2b79f5);
  t = Math.imul(t ^ (t >>> 15), t | 1);
  t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};

// type-entrance: snappy rise + blur-in
export const rise = (frame: number, start: number, dist = 40): React.CSSProperties => {
  const e = ramp(frame, start, 18, EASE.snappy);
  return { opacity: Math.min(1, e * 1.4), transform: `translateY(${((1 - e) * dist).toFixed(2)}px)`, filter: e < 0.999 ? `blur(${((1 - e) * 10).toFixed(2)}px)` : undefined };
};

const BlueprintGrid: React.FC<{ pal: Pal; drift: number }> = ({ pal, drift }) => (
  <svg width={W} height={H} style={{ position: 'absolute', inset: 0 }}>
    <defs>
      <pattern id="g1" width={60} height={60} patternUnits="userSpaceOnUse" patternTransform={`translate(${drift.toFixed(1)} 0)`}>
        <path d="M60 0H0V60" fill="none" stroke={alpha(pal.main, 0.08)} strokeWidth={1} />
      </pattern>
      <pattern id="g2" width={300} height={300} patternUnits="userSpaceOnUse" patternTransform={`translate(${drift.toFixed(1)} 0)`}>
        <path d="M300 0H0V300" fill="none" stroke={alpha(pal.main, 0.16)} strokeWidth={1.5} />
      </pattern>
    </defs>
    <rect width={W} height={H} fill="url(#g1)" />
    <rect width={W} height={H} fill="url(#g2)" />
  </svg>
);

export const Bg: React.FC<{ pal: Pal; pulse?: number; seed?: number }> = ({ pal, pulse = 0, seed = 3 }) => {
  const frame = useCurrentFrame();
  const look = { ...LOOKS.ember, bg: [pal.bg, pal.bg, '#000000'] as [string, string, string], light: pal.main, accent: pal.main, accent2: pal.two, shadow: '#000000' };
  return (
    <Stage look={look} keyLight={{ x: 0.5, y: 0.42 }} fill={{ x: 0.5, y: 1.05 }} intensity={(pal.grid ? 0.32 : 0.5) + 0.5 * pulse} grain={0.08} vignette={0.6}>
      {pal.grid && <BlueprintGrid pal={pal} drift={-frame * 0.6} />}
      <Dust look={look} count={22} seed={seed} drift={0.12} opacity={0.35} />
    </Stage>
  );
};

// marker-underline-title stroke: variable width, dry edge, upward slant; 10f draw
const buildStroke = (len: number, seed: number) => {
  const rand = mulberry32(seed);
  const N = 40;
  const top: string[] = [];
  const bot: string[] = [];
  const wob = Array.from({ length: N + 1 }, () => rand() - 0.5);
  for (let i = 0; i <= N; i++) {
    const t = i / N;
    const x = t * len;
    const mid = 19 - t * 9 + Math.sin(t * Math.PI * 1.6 + 0.4) * 2.6 + wob[i] * 1.6;
    const wBase = 14 + Math.sin(t * Math.PI) * 6 - Math.max(0, t - 0.86) * 46 - Math.max(0, 0.06 - t) * 70;
    const w = Math.max(2.2, wBase + wob[i] * 3);
    top.push(`${x.toFixed(1)},${(mid - w / 2).toFixed(1)}`);
    bot.push(`${x.toFixed(1)},${(mid + w / 2).toFixed(1)}`);
  }
  return `M${top.join('L')}L${bot.reverse().join('L')}Z`;
};
export const Marker: React.FC<{ len: number; start: number; color: string; seed: number; bottom?: number; left?: number; thick?: number }> = ({ len, start, color, seed, bottom = -40, left = 0, thick = 1 }) => {
  const frame = useCurrentFrame();
  const uid = useId().replace(/[^a-zA-Z0-9]/g, '');
  const draw = ramp(frame, start, 10, (t) => 1 - Math.pow(1 - t, 2.2));
  const path = React.useMemo(() => buildStroke(len, seed), [len, seed]);
  return (
    <svg width={len} height={44 * thick} viewBox={`0 0 ${len} 44`} preserveAspectRatio="none" style={{ position: 'absolute', left, bottom, overflow: 'visible' }}>
      <defs>
        <clipPath id={`r${uid}`}><rect x={0} y={-20} width={draw * (len + 6)} height={80} /></clipPath>
        <filter id={`d${uid}`} x="-5%" y="-40%" width="110%" height="180%" colorInterpolationFilters="sRGB">
          <feTurbulence type="fractalNoise" baseFrequency="0.09 0.5" numOctaves={2} seed={7} result="warp" />
          <feDisplacementMap in="SourceGraphic" in2="warp" scale={1.8} xChannelSelector="R" yChannelSelector="G" />
        </filter>
      </defs>
      {draw > 0 && <g clipPath={`url(#r${uid})`}><path d={path} fill={color} fillOpacity={0.92} filter={`url(#d${uid})`} /></g>}
    </svg>
  );
};

// outline-word-fill: hollow word 3.2x -> 1x (snappy 11f), dashed ring 2.8x -> 1x (44f), one-frame light-up at pop
export const OutlineFill: React.FC<{ word: string; pal: Pal; start: number; pop: number; cy: number; size?: number; ring?: number }> = ({ word, pal, start, pop, cy, size = 190, ring = 400 }) => {
  const frame = useCurrentFrame();
  const lf = frame - start;
  if (lf < 0) return null;
  const born = ramp(lf, 2, 6, EASE.out);
  const ws = mix(3.2, 1, ramp(lf, 2, 11, EASE.snappy));
  const shrink = ramp(lf, 8, 44, EASE.out);
  const warm = ramp(frame, pop - 10, 9, EASE.swift);
  const lit = frame >= pop ? 1 : 0;
  const flash = lit * (1 - ramp(frame, pop, 8, EASE.out));
  const shock = ramp(frame, pop, 14, EASE.out);
  const rot = 0.22 * Math.min(lf, pop - start);
  const lineC = lit ? pal.main : alpha(pal.ink3, 0.9);
  return (
    <>
      <svg width={W} height={H} style={{ position: 'absolute', inset: 0 }}>
        {lit > 0 && shock < 1 && <circle cx={540} cy={cy} r={ring + shock * 160} fill="none" stroke={alpha(pal.main, 0.55 * (1 - shock))} strokeWidth={2 + 10 * (1 - shock)} />}
        <g transform={`translate(540 ${cy}) scale(${mix(2.8, 1, shrink).toFixed(4)}) rotate(${rot.toFixed(2)})`} opacity={ramp(lf, 8, 10, EASE.out)}>
          <circle r={ring} fill="none" stroke={lineC} strokeWidth={2.5} strokeDasharray="22 18" />
          {[0, 90, 180, 270].map((a) => <line key={a} x1={0} y1={-ring - 22} x2={0} y2={-ring + 10} stroke={lineC} strokeWidth={3} transform={`rotate(${a})`} />)}
        </g>
      </svg>
      <div style={{ position: 'absolute', left: 540, top: cy, fontFamily: SANS, fontSize: size, fontWeight: 500, lineHeight: 1, opacity: born, transform: `translate(-50%, -54%) scale(${ws.toFixed(4)})`, whiteSpace: 'nowrap' }}>
        <div style={{ color: 'transparent', WebkitTextStroke: `2px ${warm > 0 ? pal.two : pal.ink3}`, opacity: 1 - lit }}>{word}</div>
        <div style={{ position: 'absolute', inset: 0, color: pal.ink, opacity: lit, textShadow: flash > 0.01 ? `0 0 ${(14 * flash).toFixed(1)}px rgba(255,255,255,${(0.7 * flash).toFixed(3)}), 0 0 ${(60 * flash).toFixed(1)}px ${alpha(pal.main, 0.65 * flash)}` : `0 0 40px ${alpha(pal.main, 0.2)}` }}>{word}</div>
      </div>
    </>
  );
};

export const backOut = (t: number) => { const c = 1.2; return 1 + (c + 1) * Math.pow(t - 1, 3) + c * Math.pow(t - 1, 2); };

// list-reveal row: scale into place with soft back overshoot, tick lands after
export const ListRow: React.FC<{ text: string; start: number; pal: Pal; width?: number }> = ({ text, start, pal, width = 860 }) => {
  const frame = useCurrentFrame();
  const e = ramp(frame, start, 14, EASE.linear);
  const sc = e <= 0 ? 0.6 : 0.6 + 0.4 * backOut(e);
  const tick = ramp(frame, start + 10, 8, EASE.snappy);
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 34, width, height: 140, opacity: Math.min(1, e * 2), transform: `scale(${sc.toFixed(4)})`, transformOrigin: 'left center' }}>
      <div style={{ width: 76, height: 76, borderRadius: 18, border: `4px solid ${pal.main}`, display: 'flex', alignItems: 'center', justifyContent: 'center', background: alpha(pal.main, 0.12 * tick) }}>
        <span style={{ ...type(58, 800), color: pal.two, opacity: tick, transform: `scale(${(0.6 + 0.4 * tick).toFixed(3)})` }}>✓</span>
      </div>
      <span style={{ ...type(66, 600), fontFamily: SANS, color: pal.ink }}>{text}</span>
    </div>
  );
};

// vertical-word-roll-blur-cycle: reel lands on the last word; adjacent rows blurred and squashed
export const Roll: React.FC<{ words: string[]; steps: number[]; pal: Pal; row?: number; size?: number; width?: number }> = ({ words, steps, pal, row = 150, size = 140, width = 940 }) => {
  const frame = useCurrentFrame();
  const at = (fr: number) => steps.reduce((p, s) => {
    const u = ramp(fr, s, 16, EASE.linear);
    return p + 0.7 * (1 - Math.pow(1 - u, 5)) + 0.3 * backOut(u);
  }, 0);
  const p = at(frame);
  const mb = Math.min(10, Math.abs(at(frame + 0.5) - at(frame - 0.5)) * row * 0.22);
  return (
    <div style={{ position: 'relative', height: row * 3, width, overflow: 'hidden', WebkitMaskImage: 'linear-gradient(180deg, transparent 0%, #000 26%, #000 74%, transparent 100%)' }}>
      <div style={{ position: 'absolute', left: 0, right: 0, top: 0, transform: `translateY(${(row - p * row).toFixed(2)}px)` }}>
        {words.map((w, i) => {
          const d = Math.abs(i - p);
          const blur = (d < 1 ? 6 * d : 6 + 4 * Math.min(d - 1, 1)) + mb;
          const op = d < 1 ? 1 - 0.65 * d : Math.max(0.1, 0.35 - 0.23 * (d - 1));
          const squash = 1 - 0.14 * Math.min(1, d / 1.4);
          const on = d < 0.2;
          return (
            <div key={w + i} style={{ height: row, display: 'flex', alignItems: 'center', justifyContent: 'center', ...type(size, 800), fontFamily: SANS, opacity: op, transform: `scaleY(${squash.toFixed(4)})`, filter: blur > 0.05 ? `blur(${(blur * 0.35).toFixed(2)}px)` : undefined, color: on ? (i === words.length - 1 ? pal.main : pal.ink) : pal.ink3 }}>{w}</div>
          );
        })}
      </div>
    </div>
  );
};

// Manim layer: a transparent square clip placed in the frame
export const ManimLayer: React.FC<{ src: string; top: number; size?: number; opacity?: number }> = ({ src, top, size = 1000, opacity = 1 }) => (
  <div style={{ position: 'absolute', left: (W - size) / 2, top, width: size, height: size, opacity }}>
    <OffthreadVideo src={staticFile(src)} transparent muted style={{ width: size, height: size }} />
  </div>
);

export const Reel: React.FC<{ pal: Pal; clock: ReturnType<typeof makeClock>; shots: React.FC[] }> = ({ pal, clock, shots }) => (
  <AbsoluteFill style={{ background: pal.bg }}>
    {shots.map((C, k) => (
      <Sequence key={k} from={clock.from(k)} durationInFrames={clock.len(k)}>
        <C />
      </Sequence>
    ))}
  </AbsoluteFill>
);
