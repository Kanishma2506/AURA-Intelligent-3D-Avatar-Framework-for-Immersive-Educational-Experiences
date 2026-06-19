// ─── AURA Avatar · Avatar.tsx ─────────────────────────────────────────────────
// Reusable component — import this in any educational-platform page.

import { Suspense, useMemo } from 'react';
import { Canvas }            from '@react-three/fiber';
import { OrbitControls }     from '@react-three/drei';

import AvatarScene from './AvatarScene';
import type { AvatarProps, AvatarColors, AvatarAnimationConfig } from './types';
import {
  DEFAULT_COLORS_DARK,
  DEFAULT_COLORS_LIGHT,
  DEFAULT_ANIMATION,
} from './constants';

// ── Emotion badge labels ───────────────────────────────────────────────────────
const EMOTION_LABELS = {
  neutral:  '😐 Neutral',
  happy:    '😊 Happy',
  thinking: '🤔 Thinking',
  speaking: '💬 Speaking',
} as const;

// ──────────────────────────────────────────────────────────────────────────────
// Loading fallback (shown while R3F initialises)
// ──────────────────────────────────────────────────────────────────────────────

function LoadingFallback({ theme }: { theme: 'dark' | 'light' }) {
  return (
    <div className={`
      flex flex-col items-center justify-center h-full gap-3
      ${theme === 'dark' ? 'text-indigo-300' : 'text-indigo-600'}
    `}>
      <div className="w-12 h-12 rounded-full border-4 border-current border-t-transparent animate-spin" />
      <span className="text-sm font-medium tracking-widest uppercase opacity-70">
        Loading AURA…
      </span>
    </div>
  );
}

// ──────────────────────────────────────────────────────────────────────────────
// AURA Avatar — public component
// ──────────────────────────────────────────────────────────────────────────────

export default function Avatar({
  theme     = 'dark',
  emotion   = 'neutral',
  label,
  colors: colorOverrides,
  animation: animOverrides,
  width   = '380px',
  height  = 480,
  className = '',
}: AvatarProps) {

  // Merge colour palette
  const colors: AvatarColors = useMemo(() => ({
    ...(theme === 'dark' ? DEFAULT_COLORS_DARK : DEFAULT_COLORS_LIGHT),
    ...colorOverrides,
  }), [theme, colorOverrides]);

  // Merge animation config
  const animation: AvatarAnimationConfig = useMemo(() => ({
    ...DEFAULT_ANIMATION,
    ...animOverrides,
  }), [animOverrides]);

  // ── Theme-derived Tailwind classes ─────────────────────────────────────────
  const isDark = theme === 'dark';

  const cardClasses = [
    'relative flex flex-col rounded-3xl overflow-hidden',
    'shadow-2xl border',
    isDark
      ? 'bg-gradient-to-b from-[#0f1230] via-[#141840] to-[#0a0d24] border-indigo-900/50'
      : 'bg-gradient-to-b from-[#eef2ff] via-[#e0e9ff] to-[#d4dfff] border-indigo-200/70',
    className,
  ].join(' ');

  const badgeClasses = [
    'px-3 py-1 rounded-full text-xs font-semibold tracking-wider border',
    isDark
      ? 'bg-indigo-950/60 text-indigo-300 border-indigo-700/50'
      : 'bg-indigo-100 text-indigo-700 border-indigo-300/60',
  ].join(' ');

  const labelClasses = [
    'text-center font-bold text-xl tracking-wide',
    isDark ? 'text-indigo-100' : 'text-indigo-900',
  ].join(' ');

  const subLabelClasses = [
    'text-center text-xs tracking-widest uppercase mt-0.5 font-medium',
    isDark ? 'text-indigo-400/70' : 'text-indigo-500/80',
  ].join(' ');

  const footerClasses = [
    'px-5 py-4 border-t flex items-center justify-between',
    isDark
      ? 'border-indigo-900/40 bg-[#0a0d24]/60'
      : 'border-indigo-200/50 bg-indigo-50/50',
  ].join(' ');

  const dotClasses = [
    'w-2 h-2 rounded-full animate-pulse',
    isDark ? 'bg-emerald-400' : 'bg-emerald-500',
  ].join(' ');

  const statusClasses = [
    'text-xs font-medium',
    isDark ? 'text-emerald-400' : 'text-emerald-600',
  ].join(' ');

  const brandClasses = [
    'text-xs font-bold tracking-widest',
    isDark ? 'text-indigo-500' : 'text-indigo-400',
  ].join(' ');

  return (
    <div
      className={cardClasses}
      style={{ width }}
      role="region"
      aria-label="AURA 3D Avatar"
    >
      {/* ── Top bar ── */}
      <div className={`flex items-center justify-between px-5 py-3.5 ${
        isDark ? 'border-b border-indigo-900/40' : 'border-b border-indigo-200/50'
      }`}>
        <span className={brandClasses}>✦ AURA</span>
        <span className={badgeClasses}>{EMOTION_LABELS[emotion]}</span>
      </div>

      {/* ── 3-D Canvas ── */}
      <div style={{ height }} className="relative">
        {/* Radial glow backdrop */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: isDark
              ? 'radial-gradient(ellipse 70% 60% at 50% 40%, rgba(79,70,229,0.18) 0%, transparent 75%)'
              : 'radial-gradient(ellipse 70% 60% at 50% 40%, rgba(129,140,248,0.22) 0%, transparent 75%)',
          }}
        />

        <Canvas
          camera={{ position: [0, 0.3, 5.2], fov: 42 }}
          shadows
          gl={{ antialias: true, alpha: true }}
          style={{ background: 'transparent' }}
        >
          <Suspense fallback={null}>
            <AvatarScene
              emotion={emotion}
              colors={colors}
              animation={animation}
            />
            <OrbitControls
              enablePan={false}
              enableZoom={false}
              minPolarAngle={Math.PI / 4}
              maxPolarAngle={Math.PI / 1.65}
              minAzimuthAngle={-Math.PI / 5}
              maxAzimuthAngle={Math.PI / 5}
              dampingFactor={0.08}
              enableDamping
            />
          </Suspense>
        </Canvas>

        {/* Loading overlay (visible until canvas hydrates) */}
        <div
          className="absolute inset-0 flex items-center justify-center pointer-events-none"
          aria-hidden="true"
        >
          <LoadingFallback theme={theme} />
        </div>
      </div>

      {/* ── Name label ── */}
      {label && (
        <div className={`px-5 py-3 ${isDark ? 'border-t border-indigo-900/30' : 'border-t border-indigo-200/40'}`}>
          <p className={labelClasses}>{label}</p>
          <p className={subLabelClasses}>AI Learning Assistant</p>
        </div>
      )}

      {/* ── Footer status bar ── */}
      <div className={footerClasses}>
        <div className="flex items-center gap-2">
          <span className={dotClasses} />
          <span className={statusClasses}>Online</span>
        </div>
        <span className={`text-xs ${isDark ? 'text-indigo-600' : 'text-indigo-400'}`}>
          Drag to rotate
        </span>
        <span className={brandClasses}>v1.0</span>
      </div>
    </div>
  );
}
