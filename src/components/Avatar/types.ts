// ─── AURA Avatar · types.ts ───────────────────────────────────────────────────

export type Theme = 'dark' | 'light';

export type EmotionState = 'neutral' | 'happy' | 'thinking' | 'speaking';

export interface AvatarColors {
  /** Skin / body mesh colour */
  skin: string;
  /** Eye iris colour */
  iris: string;
  /** Pupil colour */
  pupil: string;
  /** Sclera (white of the eye) colour */
  sclera: string;
  /** Lip colour */
  lips: string;
  /** Body / torso accent colour */
  body: string;
  /** Neck colour (usually matches skin) */
  neck: string;
  /** Ambient environment colour */
  ambient: string;
}

export interface AvatarAnimationConfig {
  /** Enable idle floating animation */
  idleFloat: boolean;
  /** Enable eye blinking */
  eyeBlink: boolean;
  /** Enable head micro-rotation */
  headSway: boolean;
  /** Speed multiplier (default 1) */
  speed: number;
}

export interface AvatarProps {
  /** Visual theme – controls background card colours */
  theme?: Theme;
  /** Emotional expression preset */
  emotion?: EmotionState;
  /** Optional label shown below the canvas */
  label?: string;
  /** Override palette colours */
  colors?: Partial<AvatarColors>;
  /** Animation toggles */
  animation?: Partial<AvatarAnimationConfig>;
  /** Card width (CSS value, default '380px') */
  width?: string;
  /** Canvas height in px (default 480) */
  height?: number;
  /** Extra className for the wrapper card */
  className?: string;
}

export interface AvatarSceneProps {
  emotion: EmotionState;
  colors: AvatarColors;
  animation: AvatarAnimationConfig;
}

export interface HeadProps {
  colors: AvatarColors;
  emotion: EmotionState;
  animation: AvatarAnimationConfig;
}

export interface EyeProps {
  colors: AvatarColors;
  side: 'left' | 'right';
  blink: boolean;
}

export interface MouthProps {
  colors: AvatarColors;
  emotion: EmotionState;
}

export interface BodyProps {
  colors: AvatarColors;
}
