// Shared surfaces, cameras and text blocks for the Days 13-19 remix reels (week of 21-27 Dec 2026).
// Built on kit.tsx's motion grammar; each day picks its own surface, palette, fonts and camera.
import React from 'react';
import { AbsoluteFill, useCurrentFrame } from 'remotion';
import { Bg, EASE, H, Pal, W, alpha, mix, mulberry32, ramp, rise } from './kit';

export type Kind = 'paper' | 'chalk' | 'blueprint' | 'neon' | 'studio' | 'cork' | 'charcoal';

const Noise: React.FC<{ id: string; opacity: number; freq?: number; blend?: any }> = ({ id, opacity, freq = 0.8, blend = 'multiply' }) => (
  <svg width={W} height={H} style={{ position: 'absolute', inset: 0, opacity, mixBlendMode: blend }}>
    <filter id={id}><feTurbulence type="fractalNoise" baseFrequency={freq} numOctaves={3} seed={4} /><feColorMatrix type="saturate" values="0" /></filter>
    <rect width={W} height={H} filter={`url(#${id})`} />
  </svg>
);

export const Surface: React.FC<{ kind: Kind; pal: Pal; seed?: number; glow?: number }> = ({ kind, pal, seed = 3, glow = 0 }) => {
  const frame = useCurrentFrame();
  if (kind === 'blueprint') return <Bg pal={pal} seed={seed} pulse={glow} />;
  const r = mulberry32(seed * 97 + 11);
  if (kind === 'paper') {
    const lines = Array.from({ length: 16 }, () => ({ x: r() * W, y: r() * H, l: 120 + r() * 260, a: -30 + r() * 12 }));
    return (
      <AbsoluteFill style={{ background: `radial-gradient(ellipse 80% 70% at 50% 40%, #f6f3ea 0%, ${pal.bg} 70%, #d9d3c4 100%)` }}>
        <svg width={W} height={H} style={{ position: 'absolute', inset: 0 }}>
          {lines.map((l, i) => <line key={i} x1={l.x} y1={l.y} x2={l.x + l.l * Math.cos((l.a * Math.PI) / 180)} y2={l.y + l.l * Math.sin((l.a * Math.PI) / 180)} stroke={alpha(pal.ink3, 0.18)} strokeWidth={2} />)}
        </svg>
        <Noise id={`n${seed}`} opacity={0.22} freq={0.9} />
      </AbsoluteFill>
    );
  }
  if (kind === 'chalk') {
    return (
      <AbsoluteFill style={{ background: `radial-gradient(ellipse 90% 60% at 40% 35%, #2c3c36 0%, ${pal.bg} 65%, #121a17 100%)` }}>
        <div style={{ position: 'absolute', inset: 0, background: `radial-gradient(ellipse 40% 18% at ${30 + 40 * r()}% ${20 + 50 * r()}%, rgba(255,255,255,0.06) 0%, transparent 70%), radial-gradient(ellipse 50% 14% at ${20 + 60 * r()}% ${50 + 30 * r()}%, rgba(255,255,255,0.05) 0%, transparent 70%)` }} />
        <Noise id={`n${seed}`} opacity={0.16} freq={1.1} blend="screen" />
        <div style={{ position: 'absolute', left: 0, right: 0, bottom: 0, height: 26, background: '#5a4632', boxShadow: '0 -6px 18px rgba(0,0,0,0.5)' }} />
      </AbsoluteFill>
    );
  }
  if (kind === 'neon') {
    const hz = 1080;
    const rows = Array.from({ length: 14 }, (_, i) => i);
    const scroll = (frame * 0.035) % 1;
    return (
      <AbsoluteFill style={{ background: `linear-gradient(180deg, #07040f 0%, ${pal.bg} 55%, #1a0a2a 100%)` }}>
        <div style={{ position: 'absolute', inset: 0, background: `radial-gradient(ellipse 60% 35% at 50% ${hz / H * 100}%, ${alpha(pal.main, 0.28 + 0.2 * glow)} 0%, transparent 70%)` }} />
        <svg width={W} height={H} style={{ position: 'absolute', inset: 0, opacity: 0.55 }}>
          {rows.map((i) => { const z = (i + scroll) / 14; const y = hz + (H - hz) * z * z; return <line key={i} x1={0} x2={W} y1={y} y2={y} stroke={alpha(pal.two, 0.5 * z)} strokeWidth={2} />; })}
          {Array.from({ length: 13 }, (_, i) => <line key={'v' + i} x1={540} y1={hz} x2={540 + (i - 6) * 420} y2={H} stroke={alpha(pal.main, 0.35)} strokeWidth={2} />)}
        </svg>
        <Noise id={`n${seed}`} opacity={0.1} blend="screen" />
      </AbsoluteFill>
    );
  }
  if (kind === 'studio') {
    return (
      <AbsoluteFill style={{ background: `radial-gradient(ellipse 85% 60% at 50% 35%, #ffffff 0%, ${pal.bg} 60%, #e6e2dc 100%)` }}>
        <div style={{ position: 'absolute', left: 120, right: 120, top: 1300, height: 90, borderRadius: '50%', background: 'radial-gradient(ellipse at center, rgba(0,0,0,0.10) 0%, transparent 70%)' }} />
        <Noise id={`n${seed}`} opacity={0.06} />
      </AbsoluteFill>
    );
  }
  if (kind === 'cork') {
    return (
      <AbsoluteFill style={{ background: `radial-gradient(ellipse 80% 70% at 50% 40%, #b98f5f 0%, ${pal.bg} 65%, #5e4228 100%)` }}>
        <Noise id={`n${seed}`} opacity={0.45} freq={1.4} />
        <div style={{ position: 'absolute', inset: 0, boxShadow: 'inset 0 0 220px rgba(30,15,5,0.6)' }} />
      </AbsoluteFill>
    );
  }
  // charcoal
  return (
    <AbsoluteFill style={{ background: `radial-gradient(ellipse 70% 55% at 50% 38%, #2a2723 0%, ${pal.bg} 60%, #070707 100%)` }}>
      <div style={{ position: 'absolute', inset: 0, background: `radial-gradient(ellipse 45% 30% at 50% 30%, ${alpha(pal.main, 0.12 + 0.15 * glow)} 0%, transparent 70%)` }} />
      <Noise id={`n${seed}`} opacity={0.14} blend="screen" />
    </AbsoluteFill>
  );
};

// ---------- cameras ----------
export const VScroll: React.FC<{ len: number; e0?: number; children: React.ReactNode }> = ({ len, e0 = 0, children }) => {
  const frame = useCurrentFrame();
  const enter = ramp(frame, e0, 10, EASE.snappy);
  const y = mix(70, -70, ramp(frame, 0, len, EASE.linear)) + (1 - enter) * 260;
  return <AbsoluteFill style={{ transform: `translateY(${y.toFixed(2)}px)` }}>{children}</AbsoluteFill>;
};

export const Tilt: React.FC<{ len: number; dir?: number; e0?: number; children: React.ReactNode }> = ({ len, dir = 1, e0 = 0, children }) => {
  const frame = useCurrentFrame();
  const p = ramp(frame, 0, len, EASE.linear);
  const enter = ramp(frame, e0, 9, EASE.snappy);
  const x = dir * mix(30, -30, p) + dir * (1 - enter) * 220;
  const rot = dir * mix(-1.4, 1.4, p);
  return <AbsoluteFill style={{ transform: `translateX(${x.toFixed(2)}px) rotate(${rot.toFixed(3)}deg)` }}>{children}</AbsoluteFill>;
};

export const Push: React.FC<{ len: number; from?: number; to?: number; origin?: string; children: React.ReactNode }> = ({ len, from = 1, to = 1.06, origin = '50% 40%', children }) => {
  const frame = useCurrentFrame();
  const s = mix(from, to, ramp(frame, 0, len, EASE.linear));
  return <AbsoluteFill style={{ transform: `scale(${s.toFixed(4)})`, transformOrigin: origin }}>{children}</AbsoluteFill>;
};

// ---------- text blocks ----------
export type Face = { display: string; body: string };

export const Col: React.FC<{ gap?: number; pb?: number; pt?: number; children: React.ReactNode; style?: React.CSSProperties }> = ({ gap = 24, pb = 470, pt = 0, children, style }) => (
  <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center', gap, paddingBottom: pb, paddingTop: pt, paddingLeft: 60, paddingRight: 60, textAlign: 'center', ...style }}>{children}</AbsoluteFill>
);

export const L: React.FC<{ at: number; size: number; font: string; color: string; w?: number; italic?: boolean; ls?: string; dist?: number; style?: React.CSSProperties; children: React.ReactNode }> = ({ at, size, font, color, w = 800, italic, ls, dist = 40, style, children }) => {
  const frame = useCurrentFrame();
  return (
    <div style={{ position: 'relative', fontFamily: font, fontSize: size, fontWeight: w, fontStyle: italic ? 'italic' : undefined, lineHeight: 1.04, letterSpacing: ls, color, ...rise(frame, at, dist), ...style }}>{children}</div>
  );
};

// stamp: lands big and settles, one-frame flash
export const Stamp: React.FC<{ at: number; size: number; font: string; color: string; border?: string; rot?: number; children: React.ReactNode }> = ({ at, size, font, color, border, rot = -5, children }) => {
  const frame = useCurrentFrame();
  const s = ramp(frame, at, 9, EASE.snappy);
  if (frame < at) return null;
  return (
    <div style={{ fontFamily: font, fontSize: size, fontWeight: 900, color, lineHeight: 1, padding: border ? '12px 34px' : 0, border: border ? `8px solid ${border}` : undefined, borderRadius: 16, opacity: Math.min(1, s * 1.6), transform: `rotate(${rot}deg) scale(${mix(1.9, 1, s).toFixed(4)})` }}>{children}</div>
  );
};

// typewriter: reveals characters over dur frames with a block caret
export const Typed: React.FC<{ text: string; at: number; dur: number; size: number; font: string; color: string; caret?: string; w?: number; style?: React.CSSProperties }> = ({ text, at, dur, size, font, color, caret, w = 700, style }) => {
  const frame = useCurrentFrame();
  const n = Math.round(ramp(frame, at, Math.max(1, dur), EASE.linear) * text.length);
  if (frame < at) return <div style={{ height: size * 1.1 }} />;
  const blink = n >= text.length ? Math.floor(frame / 8) % 2 : 1;
  return (
    <div style={{ position: 'relative', fontFamily: font, fontSize: size, fontWeight: w, color, lineHeight: 1.1, whiteSpace: 'pre-wrap', ...style }}>
      <span style={{ opacity: 0 }}>{text}</span>
      <div style={{ position: 'absolute', left: 0, top: 0, right: 0, textAlign: 'inherit' as any }}>
        {text.slice(0, n)}
        {caret && <span style={{ display: 'inline-block', width: size * 0.09, height: size * 0.86, marginLeft: 6, background: caret, opacity: blink, verticalAlign: 'baseline', transform: `translateY(${size * 0.1}px)` }} />}
      </div>
    </div>
  );
};
