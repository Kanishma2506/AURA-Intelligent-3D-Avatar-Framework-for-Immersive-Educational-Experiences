// ─── AURA Avatar · App.tsx ────────────────────────────────────────────────────
// Demo page — showcases the Avatar component with live controls.

import { useState, useCallback } from 'react';
import Avatar from './components/Avatar/Avatar';
import type { Theme, EmotionState } from './components/Avatar/types';

// ── Control button helper ─────────────────────────────────────────────────────
interface ChipProps {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
  theme: Theme;
}

function Chip({ active, onClick, children, theme }: ChipProps) {
  const isDark = theme === 'dark';
  return (
    <button
      onClick={onClick}
      className={[
        'px-4 py-2 rounded-full text-sm font-semibold transition-all duration-200 border',
        'cursor-pointer select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500',
        active
          ? isDark
            ? 'bg-indigo-600 text-white border-indigo-500 shadow-lg shadow-indigo-900/50'
            : 'bg-indigo-600 text-white border-indigo-500 shadow-md shadow-indigo-300/60'
          : isDark
            ? 'bg-indigo-950/50 text-indigo-300 border-indigo-800/60 hover:bg-indigo-900/50'
            : 'bg-white text-indigo-700 border-indigo-200 hover:bg-indigo-50',
      ].join(' ')}
    >
      {children}
    </button>
  );
}

// ── Toggle switch ─────────────────────────────────────────────────────────────
interface ToggleProps {
  checked: boolean;
  onChange: (v: boolean) => void;
  label: string;
  theme: Theme;
}

function Toggle({ checked, onChange, label, theme }: ToggleProps) {
  const isDark = theme === 'dark';
  return (
    <label className="flex items-center gap-3 cursor-pointer group">
      <div
        onClick={() => onChange(!checked)}
        className={[
          'relative w-11 h-6 rounded-full transition-colors duration-300',
          checked
            ? 'bg-indigo-600'
            : isDark ? 'bg-indigo-950 border border-indigo-800' : 'bg-indigo-100 border border-indigo-200',
        ].join(' ')}
      >
        <span
          className={[
            'absolute top-0.5 left-0.5 w-5 h-5 rounded-full bg-white shadow transition-transform duration-300',
            checked ? 'translate-x-5' : 'translate-x-0',
          ].join(' ')}
        />
      </div>
      <span className={`text-sm font-medium ${isDark ? 'text-indigo-300' : 'text-indigo-700'}`}>
        {label}
      </span>
    </label>
  );
}

// ── Section heading ───────────────────────────────────────────────────────────
function SectionLabel({ children, theme }: { children: React.ReactNode; theme: Theme }) {
  return (
    <p className={`text-xs font-bold tracking-widest uppercase mb-2.5 ${
      theme === 'dark' ? 'text-indigo-500' : 'text-indigo-400'
    }`}>
      {children}
    </p>
  );
}

// ── Main App ──────────────────────────────────────────────────────────────────
const EMOTIONS: EmotionState[]    = ['neutral', 'happy', 'thinking', 'speaking'];
const EMOTION_ICONS: Record<EmotionState, string> = {
  neutral:  '😐',
  happy:    '😊',
  thinking: '🤔',
  speaking: '💬',
};

export default function App() {
  const [theme,        setTheme]        = useState<Theme>('dark');
  const [emotion,      setEmotion]      = useState<EmotionState>('neutral');
  const [idleFloat,    setIdleFloat]    = useState(true);
  const [eyeBlink,     setEyeBlink]     = useState(true);
  const [headSway,     setHeadSway]     = useState(true);

  const toggleTheme = useCallback(() =>
    setTheme(t => t === 'dark' ? 'light' : 'dark'), []);

  const isDark = theme === 'dark';

  return (
    <div
      className={`min-h-screen transition-colors duration-500 ${
        isDark
          ? 'bg-[#070a1a]'
          : 'bg-gradient-to-br from-slate-100 via-indigo-50 to-blue-100'
      }`}
    >
      {/* ── Animated background orbs (dark mode only) ── */}
      {isDark && (
        <div className="fixed inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
          <div className="absolute top-[-20%] left-[-10%] w-[55vw] h-[55vw] rounded-full opacity-[0.07]"
               style={{ background: 'radial-gradient(circle, #6366f1, transparent 70%)' }} />
          <div className="absolute bottom-[-15%] right-[-5%] w-[45vw] h-[45vw] rounded-full opacity-[0.06]"
               style={{ background: 'radial-gradient(circle, #38bdf8, transparent 70%)' }} />
          <div className="absolute top-[40%] right-[20%] w-[30vw] h-[30vw] rounded-full opacity-[0.05]"
               style={{ background: 'radial-gradient(circle, #a78bfa, transparent 70%)' }} />
        </div>
      )}

      {/* ── Nav bar ── */}
      <nav className={`sticky top-0 z-50 border-b backdrop-blur-xl ${
        isDark
          ? 'bg-[#070a1a]/80 border-indigo-900/40'
          : 'bg-white/70 border-indigo-100'
      }`}>
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className={`w-8 h-8 rounded-xl flex items-center justify-center text-white font-bold text-sm ${
              isDark ? 'bg-indigo-600' : 'bg-indigo-500'
            }`}>A</div>
            <span className={`font-bold text-lg tracking-tight ${isDark ? 'text-white' : 'text-slate-800'}`}>
              AURA <span className={`text-xs font-medium ${isDark ? 'text-indigo-400' : 'text-indigo-500'}`}>3D Avatar</span>
            </span>
          </div>
          <button
            onClick={toggleTheme}
            aria-label="Toggle theme"
            className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold border transition-all duration-200 cursor-pointer ${
              isDark
                ? 'bg-indigo-950/60 text-indigo-300 border-indigo-800 hover:bg-indigo-900/60'
                : 'bg-white text-indigo-700 border-indigo-200 hover:bg-indigo-50 shadow-sm'
            }`}
          >
            {isDark ? '☀️ Light' : '🌙 Dark'}
          </button>
        </div>
      </nav>

      {/* ── Hero heading ── */}
      <header className="text-center pt-14 pb-10 px-6">
        <p className={`text-xs font-bold tracking-[0.3em] uppercase mb-3 ${isDark ? 'text-indigo-500' : 'text-indigo-400'}`}>
          Educational AI Assistant
        </p>
        <h1 className={`text-5xl font-extrabold tracking-tight mb-4 ${isDark ? '' : 'text-slate-900'}`}
            style={isDark ? {} : {}}>
          <span className="aura-gradient-text">AURA</span>
          <span className={isDark ? ' text-white' : ' text-slate-800'}> Avatar</span>
        </h1>
        <p className={`text-base max-w-md mx-auto leading-relaxed ${isDark ? 'text-indigo-300/70' : 'text-indigo-700/70'}`}>
          A fully interactive 3D avatar component built with React Three Fiber — no external avatar services required.
        </p>
      </header>

      {/* ── Main layout ── */}
      <main className="max-w-6xl mx-auto px-4 pb-20">
        <div className="flex flex-col lg:flex-row items-start justify-center gap-10">

          {/* ── Avatar card ── */}
          <div className="aura-card-appear flex-shrink-0 w-full flex justify-center lg:justify-end lg:sticky lg:top-28">
            {/* Glow ring behind card */}
            <div className="relative">
              <div
                className="aura-glow-ring absolute -inset-4 rounded-[2rem] pointer-events-none"
                style={{
                  background: isDark
                    ? 'radial-gradient(ellipse, rgba(99,102,241,0.25) 0%, transparent 70%)'
                    : 'radial-gradient(ellipse, rgba(99,102,241,0.15) 0%, transparent 70%)',
                }}
              />
              <Avatar
                theme={theme}
                emotion={emotion}
                label="AURA"
                animation={{ idleFloat, eyeBlink, headSway, speed: 1 }}
                width="360px"
                height={460}
              />
            </div>
          </div>

          {/* ── Control panel ── */}
          <div className={`w-full max-w-sm rounded-2xl border p-6 space-y-7 ${
            isDark
              ? 'bg-[#0c0f28]/70 border-indigo-900/50 backdrop-blur-sm'
              : 'bg-white/80 border-indigo-100 shadow-xl shadow-indigo-100/60 backdrop-blur-sm'
          }`}>

            {/* Emotion selector */}
            <div>
              <SectionLabel theme={theme}>Expression</SectionLabel>
              <div className="grid grid-cols-2 gap-2">
                {EMOTIONS.map(e => (
                  <Chip
                    key={e}
                    active={emotion === e}
                    onClick={() => setEmotion(e)}
                    theme={theme}
                  >
                    {EMOTION_ICONS[e]}&nbsp;
                    {e.charAt(0).toUpperCase() + e.slice(1)}
                  </Chip>
                ))}
              </div>
            </div>

            {/* Divider */}
            <div className={`h-px ${isDark ? 'bg-indigo-900/50' : 'bg-indigo-100'}`} />

            {/* Animation toggles */}
            <div>
              <SectionLabel theme={theme}>Animations</SectionLabel>
              <div className="space-y-4">
                <Toggle checked={idleFloat} onChange={setIdleFloat} label="Idle Float" theme={theme} />
                <Toggle checked={eyeBlink}  onChange={setEyeBlink}  label="Eye Blink"  theme={theme} />
                <Toggle checked={headSway}  onChange={setHeadSway}  label="Head Sway"  theme={theme} />
              </div>
            </div>

            {/* Divider */}
            <div className={`h-px ${isDark ? 'bg-indigo-900/50' : 'bg-indigo-100'}`} />

            {/* Info panel */}
            <div>
              <SectionLabel theme={theme}>Current State</SectionLabel>
              <div className={`rounded-xl p-4 font-mono text-xs space-y-1.5 ${
                isDark ? 'bg-[#070a1a] text-indigo-300' : 'bg-indigo-50 text-indigo-700'
              }`}>
                <div><span className="opacity-50">theme:</span>    <span className="font-bold">&quot;{theme}&quot;</span></div>
                <div><span className="opacity-50">emotion:</span>  <span className="font-bold">&quot;{emotion}&quot;</span></div>
                <div><span className="opacity-50">idleFloat:</span><span className="font-bold"> {String(idleFloat)}</span></div>
                <div><span className="opacity-50">eyeBlink:</span> <span className="font-bold">{String(eyeBlink)}</span></div>
                <div><span className="opacity-50">headSway:</span> <span className="font-bold">{String(headSway)}</span></div>
              </div>
            </div>

            {/* Usage hint */}
            <div className={`rounded-xl p-4 text-xs leading-relaxed border ${
              isDark
                ? 'bg-indigo-950/40 border-indigo-800/40 text-indigo-400'
                : 'bg-indigo-50/80 border-indigo-200/60 text-indigo-600'
            }`}>
              <p className="font-bold mb-1.5">💡 How to use</p>
              <p>Drag the avatar to rotate it freely. Toggle the controls above to change expression and animations in real-time.</p>
            </div>
          </div>
        </div>

        {/* ── Feature grid ── */}
        <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {[
            { icon: '🎭', title: 'Emotion System',    desc: 'Four expressive states with smooth morphing — neutral, happy, thinking, and speaking.' },
            { icon: '✨', title: 'Idle Animations',   desc: 'Ambient floating, eye blinking, and head micro-sway make the avatar feel alive.' },
            { icon: '🌗', title: 'Theme Support',     desc: 'Full dark and light mode with curated palettes. Swap with a single prop.' },
            { icon: '🧱', title: 'Zero Dependencies', desc: 'Built entirely from Three.js primitives — no external avatar services or 3D model files.' },
            { icon: '🎨', title: 'Custom Colours',    desc: 'Override any colour token via the `colors` prop to match your brand identity.' },
            { icon: '🖱️', title: 'Interactive',       desc: 'Drag to orbit controls let users explore the avatar from any angle.' },
          ].map(({ icon, title, desc }) => (
            <div
              key={title}
              className={`rounded-2xl p-5 border transition-colors duration-200 ${
                isDark
                  ? 'bg-[#0c0f28]/60 border-indigo-900/40 hover:border-indigo-700/60'
                  : 'bg-white/80 border-indigo-100 shadow-sm hover:shadow-md hover:border-indigo-200'
              }`}
            >
              <span className="text-3xl mb-3 block">{icon}</span>
              <h3 className={`font-bold text-base mb-1 ${isDark ? 'text-indigo-100' : 'text-slate-800'}`}>{title}</h3>
              <p className={`text-sm leading-relaxed ${isDark ? 'text-indigo-400/80' : 'text-slate-500'}`}>{desc}</p>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
