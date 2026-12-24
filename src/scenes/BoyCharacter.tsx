import React from 'react';
import { FPS } from '../data/script';
import { GumBlob } from './GumBlob';

interface BoyCharacterProps {
  frame: number;
  mode: 'hook' | 'mouth' | 'loop';
  localProgress: number;
}

export const BoyCharacter: React.FC<BoyCharacterProps> = ({
  frame,
  mode,
  localProgress,
}) => {
  const t = frame / FPS;

  const headBob = Math.sin(t * 6.5) * 0.08;
  const headTilt = Math.sin(t * 3.8) * 0.05;
  const breathe = 1 + Math.sin(t * 5.0) * 0.03;

  const shock =
    mode === 'hook'
      ? Math.min(1, localProgress * 1.4)
      : mode === 'mouth'
        ? 1
        : 0.78 + Math.sin(t * 8) * 0.14;

  const mouthOpen =
    mode === 'mouth'
      ? 1.45 + Math.sin(t * 14) * 0.08
      : mode === 'hook'
        ? 0.55 + shock * 0.75 + Math.sin(t * 18) * 0.08
        : 0.65 + Math.sin(t * 12) * 0.2;

  // Gum ALWAYS stays clearly visible near center of screen!
  const gumX = mode === 'hook' ? Math.sin(t * 5) * 0.15 : 0;
  const gumY =
    mode === 'hook'
      ? 0.55 - Math.max(0, localProgress - 0.35) * 0.9
      : mode === 'mouth'
        ? 0.35 - localProgress * 0.85
        : 0.62 + Math.sin(t * 7) * 0.16;

  const gumZ =
    mode === 'hook'
      ? 2.25 - Math.max(0, localProgress - 0.35) * 0.4
      : mode === 'mouth'
        ? 2.2 - localProgress * 0.5
        : 2.35;

  const browLift = 1.98 + shock * 0.18 + Math.sin(t * 16) * 0.03;
  const pupilShakeX = Math.sin(t * 28) * 0.025 * shock;
  const pupilShakeY = Math.cos(t * 32) * 0.02 * shock;
  const eyeScale = 1 + shock * 0.18;

  // Arms wave in comedic panic!
  const leftArmRot = 0.65 + shock * 0.85 + Math.sin(t * 11) * 0.16;
  const rightArmRot = -0.65 - shock * 0.85 - Math.sin(t * 11 + 0.5) * 0.16;

  // Throat bulge pulse during swallow
  const gulpBulge =
    mode === 'hook' && localProgress > 0.45
      ? Math.sin(((localProgress - 0.45) / 0.55) * Math.PI) * 0.28
      : 0;

  return (
    <group position={[0, -0.35 + headBob, 0]}>
      {/* Colorful background studio rings behind full boy */}
      <mesh position={[0, 0.4, -3.5]} rotation={[0, 0, t * 0.9]}>
        <torusGeometry args={[4.4, 0.16, 8, 28]} />
        <meshBasicMaterial color="#ffe600" />
      </mesh>
      <mesh position={[0, 0.4, -4.0]} rotation={[0, 0, -t * 0.7]}>
        <torusGeometry args={[5.5, 0.22, 8, 28]} />
        <meshBasicMaterial color="#ff4fa3" />
      </mesh>

      {/* Floating playful background dots so frame is always alive */}
      {Array.from({ length: 8 }, (_, i) => {
        const a = (i / 8) * Math.PI * 2 + t * 0.7;
        return (
          <mesh
            key={`bgd-${i}`}
            position={[Math.cos(a) * 4.2, Math.sin(a) * 4.2 + 0.4, -2.8]}
            scale={0.18 + Math.sin(t * 6 + i) * 0.06}
          >
            <sphereGeometry args={[1, 8, 8]} />
            <meshBasicMaterial color={i % 2 === 0 ? '#00e5ff' : '#ffe600'} />
          </mesh>
        );
      })}

      {/* FULL BOY BODY — legs, shorts, hoodie torso, waving arms! */}
      {/* Legs */}
      <mesh position={[-0.58, -3.35, 0]}>
        <capsuleGeometry args={[0.3, 1.0, 6, 12]} />
        <meshStandardMaterial color="#ffbe92" roughness={0.55} />
      </mesh>
      <mesh position={[0.58, -3.35, 0]}>
        <capsuleGeometry args={[0.3, 1.0, 6, 12]} />
        <meshStandardMaterial color="#ffbe92" roughness={0.55} />
      </mesh>
      {/* Shoes */}
      <mesh position={[-0.58, -4.08, 0.24]} scale={[1, 0.55, 1.55]}>
        <sphereGeometry args={[0.36, 10, 10]} />
        <meshStandardMaterial color="#ff3d6e" roughness={0.45} />
      </mesh>
      <mesh position={[0.58, -4.08, 0.24]} scale={[1, 0.55, 1.55]}>
        <sphereGeometry args={[0.36, 10, 10]} />
        <meshStandardMaterial color="#ff3d6e" roughness={0.45} />
      </mesh>

      {/* Shorts */}
      <mesh position={[0, -2.42, 0]}>
        <cylinderGeometry args={[1.08, 1.15, 0.95, 14]} />
        <meshStandardMaterial color="#2b3a67" roughness={0.6} />
      </mesh>

      {/* Hoodie torso */}
      <group position={[0, -1.02, 0]} scale={[breathe, breathe, 1]}>
        <mesh>
          <capsuleGeometry args={[1.1, 1.15, 8, 16]} />
          <meshStandardMaterial color="#00c2ff" roughness={0.48} />
        </mesh>
        {/* Hoodie collar */}
        <mesh position={[0, 1.05, 0.08]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.78, 0.2, 8, 16]} />
          <meshStandardMaterial color="#0095d9" roughness={0.5} />
        </mesh>
        {/* Hoodie yellow pocket accent */}
        <mesh position={[0, -0.45, 0.96]}>
          <boxGeometry args={[1.0, 0.52, 0.22]} />
          <meshStandardMaterial color="#ffe600" roughness={0.45} />
        </mesh>

        {/* Waving Arms (shocked hands up!) */}
        <group position={[-1.22, 0.55, 0.05]} rotation={[0, 0, leftArmRot]}>
          <mesh position={[0, -0.58, 0]}>
            <capsuleGeometry args={[0.28, 0.9, 6, 10]} />
            <meshStandardMaterial color="#00b4f0" roughness={0.48} />
          </mesh>
          <mesh position={[0, -1.2, 0]}>
            <sphereGeometry args={[0.31, 10, 10]} />
            <meshStandardMaterial color="#ffc69c" roughness={0.48} />
          </mesh>
        </group>

        <group position={[1.22, 0.55, 0.05]} rotation={[0, 0, rightArmRot]}>
          <mesh position={[0, -0.58, 0]}>
            <capsuleGeometry args={[0.28, 0.9, 6, 10]} />
            <meshStandardMaterial color="#00b4f0" roughness={0.48} />
          </mesh>
          <mesh position={[0, -1.2, 0]}>
            <sphereGeometry args={[0.31, 10, 10]} />
            <meshStandardMaterial color="#ffc69c" roughness={0.48} />
          </mesh>
        </group>
      </group>

      {/* Neck with gulp bulge */}
      <mesh position={[0, 0.22, 0.04]}>
        <cylinderGeometry args={[0.42, 0.5, 0.72, 12]} />
        <meshStandardMaterial color="#ffbe92" roughness={0.55} />
      </mesh>
      {gulpBulge > 0.02 && (
        <mesh position={[0, 0.26 - gulpBulge * 0.4, 0.36]} scale={[1 + gulpBulge, 0.85, 1 + gulpBulge]}>
          <sphereGeometry args={[0.28, 10, 10]} />
          <meshStandardMaterial color="#ffb484" roughness={0.5} />
        </mesh>
      )}

      {/* HEAD — sized nicely so it's NEVER more than ~35% of screen height */}
      <group position={[0, 1.48, 0]} rotation={[0, Math.sin(t * 2.2) * 0.12, headTilt]}>
        <mesh scale={[1.05, 1.08, 0.98]}>
          <sphereGeometry args={[1.28, 20, 20]} />
          <meshStandardMaterial color="#ffc69c" roughness={0.48} />
        </mesh>

        {/* Ears */}
        <mesh position={[-1.32, 0.02, -0.04]}>
          <sphereGeometry args={[0.28, 10, 10]} />
          <meshStandardMaterial color="#ffb382" roughness={0.52} />
        </mesh>
        <mesh position={[1.32, 0.02, -0.04]}>
          <sphereGeometry args={[0.28, 10, 10]} />
          <meshStandardMaterial color="#ffb382" roughness={0.52} />
        </mesh>

        {/* Cheeks */}
        <mesh position={[-0.72, -0.2, 1.0]} scale={[1, 0.7, 0.5]}>
          <sphereGeometry args={[0.24, 8, 8]} />
          <meshBasicMaterial color="#ff738f" />
        </mesh>
        <mesh position={[0.72, -0.2, 1.0]} scale={[1, 0.7, 0.5]}>
          <sphereGeometry args={[0.24, 8, 8]} />
          <meshBasicMaterial color="#ff738f" />
        </mesh>

        {/* Spiky Hair */}
        <group position={[0, 0.62, -0.08]}>
          <mesh position={[0, 0.25, -0.06]} scale={[1.1, 0.78, 1.04]}>
            <sphereGeometry args={[1.18, 14, 14]} />
            <meshStandardMaterial color="#1f1b33" roughness={0.75} />
          </mesh>
          {[-0.65, -0.25, 0.15, 0.55].map((hx, idx) => (
            <mesh
              key={idx}
              position={[hx, 0.85 + (idx % 2) * 0.14, 0.36]}
              rotation={[0.35 + Math.sin(t * 7 + idx) * 0.06, 0, -hx * 0.42]}
            >
              <coneGeometry args={[0.3, 0.72, 8]} />
              <meshStandardMaterial color="#25203d" roughness={0.72} />
            </mesh>
          ))}
        </group>

        {/* Nose */}
        <mesh position={[0, -0.04, 1.24]}>
          <sphereGeometry args={[0.16, 10, 10]} />
          <meshStandardMaterial color="#ffa673" roughness={0.48} />
        </mesh>

        {/* Big Shocked Eyes */}
        {[-0.44, 0.44].map((ex, idx) => (
          <group key={idx} position={[ex, 0.26, 1.06]} scale={eyeScale}>
            <mesh>
              <sphereGeometry args={[0.32, 12, 12]} />
              <meshBasicMaterial color="#ffffff" />
            </mesh>
            <mesh position={[0, 0, -0.03]} scale={1.06}>
              <sphereGeometry args={[0.32, 10, 10]} />
              <meshBasicMaterial color="#1c1630" side={1} />
            </mesh>
            <mesh position={[pupilShakeX, pupilShakeY, 0.28]}>
              <sphereGeometry args={[0.11, 10, 10]} />
              <meshBasicMaterial color="#110d20" />
            </mesh>
            <mesh position={[0.06 + pupilShakeX, 0.07 + pupilShakeY, 0.35]}>
              <sphereGeometry args={[0.045, 8, 8]} />
              <meshBasicMaterial color="#ffffff" />
            </mesh>
          </group>
        ))}

        {/* Panicked Eyebrows */}
        <mesh position={[-0.46, browLift - 1.48, 1.18]} rotation={[0, 0, 0.34 + shock * 0.12]}>
          <boxGeometry args={[0.52, 0.11, 0.1]} />
          <meshBasicMaterial color="#1f1b33" />
        </mesh>
        <mesh position={[0.46, browLift - 1.48, 1.18]} rotation={[0, 0, -0.34 - shock * 0.12]}>
          <boxGeometry args={[0.52, 0.11, 0.1]} />
          <meshBasicMaterial color="#1f1b33" />
        </mesh>

        {/* Open Shocked "O" Mouth */}
        <group position={[0, -0.62, 1.06]} scale={[1.08, mouthOpen * 0.85, 0.8]}>
          <mesh>
            <sphereGeometry args={[0.38, 12, 12]} />
            <meshBasicMaterial color="#2a0717" />
          </mesh>
          <mesh scale={[1.08, 1.06, 0.45]}>
            <torusGeometry args={[0.35, 0.07, 8, 18]} />
            <meshStandardMaterial color="#e05a6d" roughness={0.35} />
          </mesh>
          <mesh position={[0, 0.25, 0.15]}>
            <boxGeometry args={[0.42, 0.11, 0.1]} />
            <meshBasicMaterial color="#ffffff" />
          </mesh>
        </group>

        {/* Flying Cartoon Sweat Drops */}
        {[0, 1, 2, 3].map((i) => {
          const angle = (i / 4) * Math.PI * 1.4 - 0.7;
          const cycle = (t * 2.2 + i * 0.27) % 1;
          const dist = 1.5 + cycle * 0.85;
          const sx = Math.cos(angle) * dist * (i % 2 === 0 ? 1 : -1);
          const sy = 0.5 + Math.sin(angle) * dist * 0.55 - cycle * 0.4;
          return (
            <mesh key={i} position={[sx, sy, 0.5]} rotation={[0, 0, angle]} scale={1 - cycle * 0.4}>
              <coneGeometry args={[0.12, 0.28, 8]} />
              <meshBasicMaterial color="#7ce8ff" />
            </mesh>
          );
        })}
      </group>

      {/* PINK GUM ALWAYS CLEARLY VISIBLE RIGHT IN CENTER */}
      <GumBlob
        frame={frame}
        position={[gumX, gumY, gumZ]}
        scale={mode === 'mouth' ? 0.82 : 0.76}
        stretch={mode === 'hook' ? Math.max(0, localProgress - 0.3) * 0.35 : 0.16}
        speedMultiplier={1.4}
      />
    </group>
  );
};
