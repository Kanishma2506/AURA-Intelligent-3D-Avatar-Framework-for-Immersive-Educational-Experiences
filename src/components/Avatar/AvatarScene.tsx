// ─── AURA Avatar · AvatarScene.tsx ────────────────────────────────────────────
// Pure Three.js / R3F scene – no DOM, no Tailwind.

import { useRef, useState, useEffect, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { Sphere, Cylinder, RoundedBox, Environment } from '@react-three/drei';
import * as THREE from 'three';

import type { AvatarSceneProps, EyeProps, MouthProps, BodyProps, HeadProps } from './types';
import {
  HEAD_RADIUS,
  EYE_OFFSET_X, EYE_OFFSET_Y, EYE_OFFSET_Z,
  NECK_HEIGHT,
  BODY_HEIGHT, BODY_WIDTH, BODY_DEPTH,
  MOUTH_SHAPES,
  BLINK_INTERVAL_MIN, BLINK_INTERVAL_MAX, BLINK_DURATION,
} from './constants';

// ──────────────────────────────────────────────────────────────────────────────
// Utilities
// ──────────────────────────────────────────────────────────────────────────────

function lerpVal(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

// ──────────────────────────────────────────────────────────────────────────────
// Eye component
// ──────────────────────────────────────────────────────────────────────────────

function Eye({ colors, side, blink }: EyeProps) {
  const eyeGroupRef   = useRef<THREE.Group>(null!);
  const upperLidRef   = useRef<THREE.Mesh>(null!);
  const lowerLidRef   = useRef<THREE.Mesh>(null!);
  const xSign = side === 'left' ? -1 : 1;

  // Blink: close upper lid down, raise lower lid up
  useFrame(() => {
    if (!upperLidRef.current || !lowerLidRef.current) return;
    const targetUpper = blink ? -0.09 : 0.115;
    const targetLower = blink ?  0.04 : -0.065;
    upperLidRef.current.position.y = lerpVal(upperLidRef.current.position.y, targetUpper, 0.25);
    lowerLidRef.current.position.y = lerpVal(lowerLidRef.current.position.y, targetLower, 0.25);
  });

  // Slightly darken skin for lid crease
  const lidColor    = new THREE.Color(colors.skin).multiplyScalar(0.88).getStyle();
  const lashColor   = '#1a1008';
  const limbalColor = new THREE.Color(colors.iris).multiplyScalar(0.38).getStyle();

  return (
    <group ref={eyeGroupRef} position={[xSign * EYE_OFFSET_X, EYE_OFFSET_Y, EYE_OFFSET_Z]}>

      {/* ── 1. Eyeball globe (sclera) – bright white ── */}
      <Sphere args={[0.205, 48, 48]}>
        <meshStandardMaterial
          color="#f8f6f0"
          roughness={0.08}
          metalness={0.0}
          envMapIntensity={0.4}
        />
      </Sphere>

      {/* ── 2. Iris disk – flat circle on the sclera surface ── */}
      <mesh position={[0, 0, 0.188]}>
        <circleGeometry args={[0.115, 64]} />
        <meshStandardMaterial
          color={colors.iris}
          roughness={0.18}
          metalness={0.05}
          envMapIntensity={0.6}
        />
      </mesh>

      {/* ── 3. Limbal ring – dark border around iris ── */}
      <mesh position={[0, 0, 0.187]}>
        <ringGeometry args={[0.108, 0.118, 64]} />
        <meshStandardMaterial color={limbalColor} roughness={0.9} transparent opacity={0.85} />
      </mesh>

      {/* ── 4. Pupil disk – dead-centre black circle ── */}
      <mesh position={[0, 0, 0.193]}>
        <circleGeometry args={[0.055, 48]} />
        <meshStandardMaterial color="#090608" roughness={0.0} metalness={0.0} />
      </mesh>

      {/* ── 5. Cornea dome – transparent glassy hemisphere ── */}
      <mesh position={[0, 0, 0.172]}>
        <sphereGeometry args={[0.128, 48, 48, 0, Math.PI * 2, 0, Math.PI * 0.42]} />
        <meshPhysicalMaterial
          color="#ffffff"
          transparent
          opacity={0.12}
          roughness={0.0}
          metalness={0.0}
          transmission={0.92}
          thickness={0.04}
          envMapIntensity={1.8}
          side={THREE.FrontSide}
        />
      </mesh>

      {/* ── 6. Primary specular catch-light (large, soft) ── */}
      <mesh position={[0.038, 0.052, 0.204]}>
        <circleGeometry args={[0.022, 24]} />
        <meshStandardMaterial color="#ffffff" emissive="#ffffff" emissiveIntensity={2.2} roughness={0} />
      </mesh>

      {/* ── 7. Secondary specular catch-light (small) ── */}
      <mesh position={[-0.028, -0.032, 0.203]}>
        <circleGeometry args={[0.010, 16]} />
        <meshStandardMaterial color="#d8eeff" emissive="#d8eeff" emissiveIntensity={1.4} roughness={0} />
      </mesh>

      {/* ── 8. Upper eyelid skin flap (animates on blink) ── */}
      <mesh
        ref={upperLidRef}
        position={[0, 0.115, 0.158]}
        rotation={[-0.42, 0, 0]}
      >
        <capsuleGeometry args={[0.182, 0.05, 6, 28]} />
        <meshStandardMaterial color={lidColor} roughness={0.55} />
      </mesh>

      {/* ── 9. Lower eyelid skin flap ── */}
      <mesh
        ref={lowerLidRef}
        position={[0, -0.065, 0.158]}
        rotation={[0.38, 0, 0]}
      >
        <capsuleGeometry args={[0.172, 0.04, 6, 28]} />
        <meshStandardMaterial color={lidColor} roughness={0.55} />
      </mesh>

      {/* ── 10. Upper eyelashes (fan of thin tapered strands) ── */}
      {[-0.14, -0.09, -0.04, 0, 0.04, 0.09, 0.14].map((lx, i) => {
        const angle = (lx / 0.16) * 0.38;
        return (
          <mesh
            key={`lash-u-${i}`}
            position={[lx, 0.155, 0.162]}
            rotation={[-0.28 - Math.abs(lx) * 0.4, angle, 0]}
          >
            <capsuleGeometry args={[0.010, 0.065, 4, 8]} />
            <meshStandardMaterial color={lashColor} roughness={0.8} />
          </mesh>
        );
      })}

      {/* ── 11. Lower eyelashes (shorter, sparser) ── */}
      {[-0.10, -0.04, 0.04, 0.10].map((lx, i) => (
        <mesh
          key={`lash-l-${i}`}
          position={[lx, -0.1, 0.158]}
          rotation={[0.26, (lx / 0.12) * 0.22, 0]}
        >
          <capsuleGeometry args={[0.008, 0.038, 4, 8]} />
          <meshStandardMaterial color={lashColor} roughness={0.8} />
        </mesh>
      ))}
    </group>
  );
}

// ──────────────────────────────────────────────────────────────────────────────
// Eyebrow component
// ──────────────────────────────────────────────────────────────────────────────

function Eyebrow({ colors, side, emotion }: { colors: EyeProps['colors']; side: 'left' | 'right'; emotion: string }) {
  const xSign = side === 'left' ? -1 : 1;
  const rotZ  = emotion === 'thinking' ? (side === 'left' ? 0.18 : -0.18) : 0;
  const posY  = emotion === 'happy' ? 0.52 : 0.46;

  return (
    <mesh
      position={[xSign * EYE_OFFSET_X, posY, EYE_OFFSET_Z - 0.06]}
      rotation={[0.18, 0, rotZ]}
    >
      <capsuleGeometry args={[0.06, 0.28, 8, 16]} />
      <meshStandardMaterial color={colors.pupil} roughness={0.8} />
    </mesh>
  );
}

// ──────────────────────────────────────────────────────────────────────────────
// Mouth component
// ──────────────────────────────────────────────────────────────────────────────

function Mouth({ colors, emotion }: MouthProps) {
  const shape = MOUTH_SHAPES[emotion];

  return (
    <group position={[0, -0.38, EYE_OFFSET_Z - 0.04]}>
      {/* Lower lip base */}
      <mesh scale={[shape.scaleX, shape.scaleY, 1]}>
        <capsuleGeometry args={[0.065, 0.32, 8, 20]} />
        <meshStandardMaterial color={colors.lips} roughness={0.45} metalness={0.05} />
      </mesh>

      {/* Curve arc for smile/frown */}
      {shape.curve !== 0 && (
        <>
          <mesh position={[-0.21 * shape.scaleX, shape.curve * 0.55, 0]} rotation={[0, 0, shape.curve > 0 ? 0.52 : -0.52]}>
            <capsuleGeometry args={[0.048, 0.12, 6, 16]} />
            <meshStandardMaterial color={colors.lips} roughness={0.45} />
          </mesh>
          <mesh position={[0.21 * shape.scaleX, shape.curve * 0.55, 0]} rotation={[0, 0, shape.curve > 0 ? -0.52 : 0.52]}>
            <capsuleGeometry args={[0.048, 0.12, 6, 16]} />
            <meshStandardMaterial color={colors.lips} roughness={0.45} />
          </mesh>
        </>
      )}

      {/* Open gap for "speaking" */}
      {emotion === 'speaking' && (
        <mesh position={[0, -0.08, 0.02]}>
          <sphereGeometry args={[0.07, 16, 10, 0, Math.PI * 2, 0, Math.PI * 0.6]} />
          <meshStandardMaterial color="#1a0a0a" roughness={1} side={THREE.BackSide} />
        </mesh>
      )}
    </group>
  );
}

// ──────────────────────────────────────────────────────────────────────────────
// Nose component
// ──────────────────────────────────────────────────────────────────────────────

function Nose({ colors }: { colors: EyeProps['colors'] }) {
  return (
    <group position={[0, -0.1, EYE_OFFSET_Z - 0.01]}>
      <Sphere args={[0.09, 24, 24]}>
        <meshStandardMaterial color={colors.skin} roughness={0.55} />
      </Sphere>
      <Sphere args={[0.055, 18, 18]} position={[-0.085, -0.04, -0.01]}>
        <meshStandardMaterial color={colors.skin} roughness={0.55} />
      </Sphere>
      <Sphere args={[0.055, 18, 18]} position={[0.085, -0.04, -0.01]}>
        <meshStandardMaterial color={colors.skin} roughness={0.55} />
      </Sphere>
    </group>
  );
}

// ──────────────────────────────────────────────────────────────────────────────
// Ear component
// ──────────────────────────────────────────────────────────────────────────────

function Ear({ colors, side }: { colors: EyeProps['colors']; side: 'left' | 'right' }) {
  const xSign = side === 'left' ? -1 : 1;
  return (
    <group position={[xSign * (HEAD_RADIUS - 0.02), 0.05, 0]}>
      <Sphere args={[0.26, 24, 24]} scale={[0.45, 0.62, 0.38]}>
        <meshStandardMaterial color={colors.skin} roughness={0.55} />
      </Sphere>
      <Sphere args={[0.13, 16, 16]} position={[xSign * 0.02, 0, 0]} scale={[0.3, 0.4, 0.25]}>
        <meshStandardMaterial color={new THREE.Color(colors.skin).multiplyScalar(0.85).getStyle()} roughness={0.6} />
      </Sphere>
    </group>
  );
}

// ──────────────────────────────────────────────────────────────────────────────
// Head component
// ──────────────────────────────────────────────────────────────────────────────

function Head({ colors, emotion, animation }: HeadProps) {
  const headRef  = useRef<THREE.Group>(null!);
  const [blink, setBlink] = useState(false);

  // Blink scheduler
  useEffect(() => {
    if (!animation.eyeBlink) return;
    let timeout: ReturnType<typeof setTimeout>;

    const scheduleBlink = () => {
      const interval = BLINK_INTERVAL_MIN + Math.random() * (BLINK_INTERVAL_MAX - BLINK_INTERVAL_MIN);
      timeout = setTimeout(() => {
        setBlink(true);
        setTimeout(() => {
          setBlink(false);
          scheduleBlink();
        }, BLINK_DURATION);
      }, interval);
    };

    scheduleBlink();
    return () => clearTimeout(timeout);
  }, [animation.eyeBlink]);

  // Head sway
  useFrame(({ clock }) => {
    if (!headRef.current || !animation.headSway) return;
    const t = clock.getElapsedTime() * animation.speed;
    headRef.current.rotation.y = Math.sin(t * 0.42) * 0.09;
    headRef.current.rotation.z = Math.sin(t * 0.31) * 0.04;
    headRef.current.rotation.x = Math.sin(t * 0.27) * 0.03;
  });

  return (
    <group ref={headRef} position={[0, 0, 0]}>
      {/* ── Skull ── */}
      <Sphere args={[HEAD_RADIUS, 64, 64]}>
        <meshStandardMaterial color={colors.skin} roughness={0.45} metalness={0.04} />
      </Sphere>

      {/* ══════════════════════════════════════════════════
           HAIR  –  multi-layer natural volume
         ══════════════════════════════════════════════════ */}

      {/* ── A. Scalp base cap (covers crown + top) ── */}
      <Sphere args={[HEAD_RADIUS + 0.028, 64, 64]} position={[0, 0.14, -0.06]} scale={[1.02, 0.72, 1.04]}>
        <meshStandardMaterial color={colors.pupil} roughness={0.82} metalness={0.02} />
      </Sphere>

      {/* ── B. Back volume (fuller, lower at nape) ── */}
      <Sphere args={[HEAD_RADIUS + 0.055, 48, 48]} position={[0, -0.05, -0.32]} scale={[0.92, 0.88, 0.72]}>
        <meshStandardMaterial color={colors.pupil} roughness={0.80} metalness={0.02} />
      </Sphere>

      {/* ── C. Left side volume ── */}
      <Sphere args={[HEAD_RADIUS + 0.04, 40, 40]} position={[-0.72, -0.08, -0.1]} scale={[0.55, 0.80, 0.68]}>
        <meshStandardMaterial color={colors.pupil} roughness={0.82} metalness={0.02} />
      </Sphere>

      {/* ── D. Right side volume ── */}
      <Sphere args={[HEAD_RADIUS + 0.04, 40, 40]} position={[0.72, -0.08, -0.1]} scale={[0.55, 0.80, 0.68]}>
        <meshStandardMaterial color={colors.pupil} roughness={0.82} metalness={0.02} />
      </Sphere>

      {/* ── E. Crown highlight layer (lighter sheen) ── */}
      <Sphere args={[HEAD_RADIUS + 0.032, 36, 36]} position={[0, 0.52, 0.08]} scale={[0.78, 0.46, 0.82]}>
        <meshStandardMaterial
          color={new THREE.Color(colors.pupil).multiplyScalar(1.28).getStyle()}
          roughness={0.60}
          metalness={0.06}
        />
      </Sphere>

      {/* ── F. Fringe strands – natural side-swept look ── */}
      {([
        { x: -0.38, y: 0.68, z: 0.80, rx: 0.52, rz:  0.22, len: 0.30, r: 0.062 },
        { x: -0.20, y: 0.74, z: 0.88, rx: 0.40, rz:  0.10, len: 0.26, r: 0.058 },
        { x: -0.04, y: 0.76, z: 0.90, rx: 0.36, rz:  0.02, len: 0.28, r: 0.060 },
        { x:  0.12, y: 0.74, z: 0.88, rx: 0.38, rz: -0.08, len: 0.26, r: 0.056 },
        { x:  0.28, y: 0.70, z: 0.84, rx: 0.44, rz: -0.16, len: 0.28, r: 0.058 },
        { x:  0.44, y: 0.62, z: 0.76, rx: 0.54, rz: -0.24, len: 0.24, r: 0.050 },
      ] as const).map((s, i) => (
        <mesh key={`fringe-${i}`} position={[s.x, s.y, s.z]} rotation={[s.rx, 0, s.rz]}>
          <capsuleGeometry args={[s.r, s.len, 6, 14]} />
          <meshStandardMaterial color={colors.pupil} roughness={0.78} metalness={0.02} />
        </mesh>
      ))}

      {/* ── G. Side-part accent strands (left temple sweep) ── */}
      {([
        { x: -0.72, y: 0.40, z: 0.58, rx: 0.62, rz:  0.52 },
        { x: -0.78, y: 0.18, z: 0.46, rx: 0.72, rz:  0.60 },
      ] as const).map((s, i) => (
        <mesh key={`temple-l-${i}`} position={[s.x, s.y, s.z]} rotation={[s.rx, 0, s.rz]}>
          <capsuleGeometry args={[0.046, 0.22, 6, 12]} />
          <meshStandardMaterial color={colors.pupil} roughness={0.80} />
        </mesh>
      ))}

      {/* ── H. Sideburn strips ── */}
      {([-1, 1] as const).map(sign => (
        <mesh key={`sideburn-${sign}`} position={[sign * 0.82, -0.22, 0.40]} rotation={[0.55, 0, sign * 0.15]}>
          <capsuleGeometry args={[0.055, 0.28, 6, 12]} />
          <meshStandardMaterial color={colors.pupil} roughness={0.80} />
        </mesh>
      ))}

      {/* ── Features ── */}
      <Ear  colors={colors} side="left"  />
      <Ear  colors={colors} side="right" />
      <Eye  colors={colors} side="left"  blink={blink} />
      <Eye  colors={colors} side="right" blink={blink} />
      <Eyebrow colors={colors} side="left"  emotion={emotion} />
      <Eyebrow colors={colors} side="right" emotion={emotion} />
      <Nose colors={colors} />
      <Mouth colors={colors} emotion={emotion} />

      {/* ── Cheek blush ── */}
      {emotion === 'happy' && (
        <>
          <Sphere args={[0.19, 16, 16]} position={[-0.65, -0.08, 0.74]}>
            <meshStandardMaterial color="#f08090" transparent opacity={0.28} roughness={1} />
          </Sphere>
          <Sphere args={[0.19, 16, 16]} position={[0.65, -0.08, 0.74]}>
            <meshStandardMaterial color="#f08090" transparent opacity={0.28} roughness={1} />
          </Sphere>
        </>
      )}
    </group>
  );
}

// ──────────────────────────────────────────────────────────────────────────────
// Neck component
// ──────────────────────────────────────────────────────────────────────────────

function Neck({ colors }: BodyProps) {
  return (
    <Cylinder
      args={[0.34, 0.38, NECK_HEIGHT, 24]}
      position={[0, -(HEAD_RADIUS + NECK_HEIGHT / 2 - 0.08), 0]}
    >
      <meshStandardMaterial color={colors.neck} roughness={0.48} metalness={0.03} />
    </Cylinder>
  );
}

// ──────────────────────────────────────────────────────────────────────────────
// Body / Torso component
// ──────────────────────────────────────────────────────────────────────────────

function Body({ colors }: BodyProps) {
  const bodyY = -(HEAD_RADIUS + NECK_HEIGHT + BODY_HEIGHT / 2 - 0.12);

  return (
    <group position={[0, bodyY, 0]}>
      {/* Main torso */}
      <RoundedBox args={[BODY_WIDTH, BODY_HEIGHT, BODY_DEPTH]} radius={0.18} smoothness={6}>
        <meshStandardMaterial color={colors.body} roughness={0.35} metalness={0.12} />
      </RoundedBox>

      {/* Collar / neckline detail */}
      <mesh position={[0, BODY_HEIGHT / 2 - 0.12, BODY_DEPTH / 2 - 0.01]}>
        <torusGeometry args={[0.28, 0.055, 12, 32, Math.PI]} />
        <meshStandardMaterial color={new THREE.Color(colors.body).multiplyScalar(0.72).getStyle()} roughness={0.4} metalness={0.15} />
      </mesh>

      {/* Shoulder highlights */}
      {([-1, 1] as const).map((sign) => (
        <Sphere key={sign} args={[0.25, 24, 24]} position={[sign * (BODY_WIDTH / 2 - 0.02), BODY_HEIGHT / 2 - 0.14, 0]}>
          <meshStandardMaterial color={new THREE.Color(colors.body).multiplyScalar(1.22).getStyle()} roughness={0.3} metalness={0.18} />
        </Sphere>
      ))}

      {/* Subtle chest emblem */}
      <Sphere args={[0.11, 20, 20]} position={[0, 0.22, BODY_DEPTH / 2 + 0.01]}>
        <meshStandardMaterial
          color={colors.iris}
          roughness={0.1}
          metalness={0.55}
          emissive={colors.iris}
          emissiveIntensity={0.6}
        />
      </Sphere>
    </group>
  );
}

// ──────────────────────────────────────────────────────────────────────────────
// Floating particles (ambient sparkle)
// ──────────────────────────────────────────────────────────────────────────────

function Particles({ color }: { color: string }) {
  const count  = 38;
  const meshRef = useRef<THREE.InstancedMesh>(null!);

  const { positions, speeds, phases } = useMemo(() => {
    const positions: number[] = [];
    const speeds:    number[] = [];
    const phases:    number[] = [];
    for (let i = 0; i < count; i++) {
      positions.push(
        (Math.random() - 0.5) * 5.5,
        (Math.random() - 0.5) * 6.5,
        (Math.random() - 0.5) * 3.0,
      );
      speeds.push(0.3 + Math.random() * 0.7);
      phases.push(Math.random() * Math.PI * 2);
    }
    return { positions, speeds, phases };
  }, []);

  const dummy = useMemo(() => new THREE.Object3D(), []);

  useFrame(({ clock }) => {
    if (!meshRef.current) return;
    const t = clock.getElapsedTime();
    for (let i = 0; i < count; i++) {
      const px = positions[i * 3];
      const py = positions[i * 3 + 1];
      const pz = positions[i * 3 + 2];
      dummy.position.set(
        px + Math.sin(t * speeds[i] + phases[i]) * 0.18,
        py + Math.cos(t * speeds[i] * 0.7 + phases[i]) * 0.22,
        pz,
      );
      const s = 0.025 + Math.abs(Math.sin(t * speeds[i] + phases[i])) * 0.025;
      dummy.scale.setScalar(s);
      dummy.updateMatrix();
      meshRef.current.setMatrixAt(i, dummy.matrix);
    }
    meshRef.current.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh ref={meshRef} args={[undefined, undefined, count]}>
      <sphereGeometry args={[1, 8, 8]} />
      <meshStandardMaterial
        color={color}
        emissive={color}
        emissiveIntensity={1.8}
        transparent
        opacity={0.72}
        roughness={0}
      />
    </instancedMesh>
  );
}

// ──────────────────────────────────────────────────────────────────────────────
// Root scene
// ──────────────────────────────────────────────────────────────────────────────

export default function AvatarScene({ emotion, colors, animation }: AvatarSceneProps) {
  const rootRef = useRef<THREE.Group>(null!);

  // Idle float
  useFrame(({ clock }) => {
    if (!rootRef.current || !animation.idleFloat) return;
    const t = clock.getElapsedTime() * animation.speed;
    rootRef.current.position.y = Math.sin(t * 0.85) * 0.12;
  });

  return (
    <>
      {/* ── Lighting ── */}
      <ambientLight intensity={0.55} color={colors.ambient} />
      <directionalLight position={[3.5, 5, 4]}  intensity={1.6} color="#ffffff"    castShadow />
      <directionalLight position={[-3, 2, -2]}  intensity={0.55} color={colors.iris} />
      <pointLight       position={[0, -3, 3]}    intensity={0.9}  color={colors.lips} decay={2} />
      <pointLight       position={[0,  4, 1.5]}  intensity={0.4}  color="#ffffff"    decay={2} />

      {/* ── Environment preset for reflections ── */}
      <Environment preset="city" />

      {/* ── Particles ── */}
      <Particles color={colors.iris} />

      {/* ── Avatar group ── */}
      <group ref={rootRef} position={[0, 0.35, 0]}>
        <Head  colors={colors} emotion={emotion} animation={animation} />
        <Neck  colors={colors} />
        <Body  colors={colors} />
      </group>
    </>
  );
}
