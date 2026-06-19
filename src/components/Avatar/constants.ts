// ─── AURA Avatar · constants.ts ───────────────────────────────────────────────

import type { AvatarColors, AvatarAnimationConfig, EmotionState } from './types';

// ── Palette presets ────────────────────────────────────────────────────────────

export const DEFAULT_COLORS_DARK: AvatarColors = {
  skin:    '#C8956C',
  iris:    '#5B8EF0',
  pupil:   '#0D1B4B',
  sclera:  '#F0EEE8',
  lips:    '#C0556A',
  body:    '#3B4FD8',
  neck:    '#C8956C',
  ambient: '#1A1F3C',
};

export const DEFAULT_COLORS_LIGHT: AvatarColors = {
  skin:    '#EDBA94',
  iris:    '#3D6FE0',
  pupil:   '#0A1230',
  sclera:  '#FAFAFA',
  lips:    '#C55468',
  body:    '#4A5FE8',
  neck:    '#EDBA94',
  ambient: '#D8E4FF',
};

// ── Animation defaults ─────────────────────────────────────────────────────────

export const DEFAULT_ANIMATION: AvatarAnimationConfig = {
  idleFloat: true,
  eyeBlink:  true,
  headSway:  true,
  speed:     1,
};

// ── Mouth curve shapes per emotion ─────────────────────────────────────────────
// Each entry: [scaleX, scaleY, curveY] – used to morph the mouth mesh

export interface MouthShape {
  scaleX: number;
  scaleY: number;
  /** Positive = smile, negative = frown, 0 = neutral */
  curve:  number;
}

export const MOUTH_SHAPES: Record<EmotionState, MouthShape> = {
  neutral:  { scaleX: 1.0, scaleY: 1.0, curve:  0.00 },
  happy:    { scaleX: 1.4, scaleY: 1.3, curve:  0.28 },
  thinking: { scaleX: 0.8, scaleY: 0.9, curve: -0.10 },
  speaking: { scaleX: 1.1, scaleY: 1.5, curve:  0.08 },
};

// ── Eye blink timing (ms) ──────────────────────────────────────────────────────

export const BLINK_INTERVAL_MIN = 2500;
export const BLINK_INTERVAL_MAX = 5500;
export const BLINK_DURATION      = 130;

// ── Geometry dimensions (Three.js units) ──────────────────────────────────────

export const HEAD_RADIUS   = 1.05;
export const EYE_OFFSET_X  = 0.38;
export const EYE_OFFSET_Y  = 0.18;
export const EYE_OFFSET_Z  = HEAD_RADIUS - 0.08;
export const NECK_HEIGHT   = 0.55;
export const BODY_HEIGHT   = 1.55;
export const BODY_WIDTH    = 1.45;
export const BODY_DEPTH    = 0.72;
