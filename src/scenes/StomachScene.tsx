import React from 'react';
import { FPS } from '../data/script';
import { GumBlob } from './GumBlob';

interface StomachSceneProps {
  frame: number;
  acidMode: boolean;
  localProgress: number;
}

export const StomachScene: React.FC<StomachSceneProps> = ({
  frame,
  acidMode,
  localProgress,
}) => {
  const t = frame / FPS;
  const pulse = 1 + Math.sin(t * 5.2) * 0.035;
  const dropOffset = !acidMode ? Math.max(0, 1 - localProgress * 3.0) * 3.2 : 0;

  return (
    <group>
      {/* Top entry tube (esophagus connecting into the stomach) */}
      <mesh position={[-0.75, 3.85, -0.4]} rotation={[0, 0, -0.18]}>
        <cylinderGeometry args={[0.88, 1.05, 2.8, 16]} />
        <meshStandardMaterial color="#e04f7a" emissive="#7d193d" emissiveIntensity={0.35} roughness={0.42} />
      </mesh>
      <mesh position={[-0.75, 2.55, -0.4]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[1.0, 0.16, 8, 18]} />
        <meshStandardMaterial color="#ff7fa6" roughness={0.35} />
      </mesh>

      {/* Bottom exit tube (intestine leading out) */}
      <mesh position={[2.35, -2.15, -0.4]} rotation={[0, 0, 1.1]}>
        <cylinderGeometry args={[0.72, 0.85, 2.5, 14]} />
        <meshStandardMaterial color="#e04f7a" emissive="#7d193d" emissiveIntensity={0.35} roughness={0.42} />
      </mesh>

      {/* RECOGNIZABLE J-SHAPED STOMACH CUTAWAY (NO flat green screen!) */}
      <group scale={[pulse, pulse, 1]}>
        {/* Outer fleshy coral-pink stomach shell (curved back wall) */}
        <mesh position={[0, 0.15, -1.3]} scale={[1.18, 1.28, 0.65]}>
          <sphereGeometry args={[3.2, 22, 18]} />
          <meshStandardMaterial
            color={acidMode ? '#8a1f4c' : '#a82a5d'}
            emissive="#4a0d28"
            emissiveIntensity={0.4}
            roughness={0.5}
          />
        </mesh>

        {/* Thick glossy cross-section rim framing the stomach cutaway */}
        <mesh position={[0, 0.15, -0.25]} scale={[1.14, 1.24, 0.52]}>
          <torusGeometry args={[3.15, 0.42, 12, 32]} />
          <meshStandardMaterial
            color="#ff5e8e"
            emissive="#a81d4e"
            emissiveIntensity={0.38}
            roughness={0.34}
          />
        </mesh>

        {/* Inner fleshy stomach wall folds / ridges for clear organ look */}
        {[-1.5, -0.3, 0.9, 2.0].map((y, idx) => (
          <mesh
            key={`rib-${idx}`}
            position={[0, y, -0.78]}
            scale={[0.92 - Math.abs(y) * 0.1, 0.24, 0.35]}
          >
            <torusGeometry args={[2.55, 0.28, 8, 22]} />
            <meshStandardMaterial color="#d44272" roughness={0.45} />
          </mesh>
        ))}

        {/* Small stomach acid pool ONLY at the bottom inside the pouch */}
        <group position={[0, -2.0, -0.15]}>
          <mesh scale={[2.35, 0.68, 1.15]}>
            <sphereGeometry args={[1, 16, 12]} />
            <meshBasicMaterial color="#7aff1a" />
          </mesh>
          {/* Glowing surface wave rings */}
          <mesh position={[0, 0.52, 0.3]} rotation={[Math.PI / 2, 0, t * 2.2]}>
            <torusGeometry args={[1.65, 0.11, 6, 20]} />
            <meshBasicMaterial color="#eaff6b" />
          </mesh>
        </group>
      </group>

      {/* Rising green acid bubbles inside stomach (NOT covering screen!) */}
      {Array.from({ length: 12 }, (_, i) => {
        const x = ((i - 5.5) * 0.42) + Math.sin(t * 3 + i) * 0.22;
        const rise = ((t * (1.4 + (i % 3) * 0.35) + i * 0.23) % 1) * 3.8;
        const s = 0.16 + (i % 3) * 0.06;
        return (
          <mesh key={`bub-${i}`} position={[x, -1.8 + rise, 0.2]} scale={s}>
            <sphereGeometry args={[1, 8, 8]} />
            <meshBasicMaterial color="#c8ff3b" />
          </mesh>
        );
      })}

      {/* Acid Fight: bright green acid droplets & ring orbiting AROUND the centered gum! */}
      {acidMode && (
        <group position={[0, 0.15, 0.65]}>
          {/* Swirling green acid ring around gum */}
          <mesh rotation={[0.5, t * 1.8, t * 1.3]}>
            <torusGeometry args={[2.1, 0.14, 8, 28]} />
            <meshBasicMaterial color="#9eff00" />
          </mesh>
          <mesh rotation={[-0.6, -t * 2.2, t * 0.9]}>
            <torusGeometry args={[2.35, 0.09, 6, 24]} />
            <meshBasicMaterial color="#eaff6b" />
          </mesh>

          {/* Acid orbs hitting and BOINGing off gum shield! */}
          {Array.from({ length: 8 }, (_, i) => {
            const angle = (i / 8) * Math.PI * 2 + t * 2.8;
            const cycle = (t * 2.4 + i * 0.21) % 1;
            const r =
              cycle < 0.45 ? 2.45 - (cycle / 0.45) * 1.15 : 1.3 + ((cycle - 0.45) / 0.55) * 1.25;
            return (
              <mesh
                key={`orb-${i}`}
                position={[Math.cos(angle) * r, Math.sin(angle) * r, 0.25]}
                rotation={[t * 4, t * 3, 0]}
              >
                <icosahedronGeometry args={[0.28, 0]} />
                <meshBasicMaterial color="#a6ff00" />
              </mesh>
            );
          })}
        </group>
      )}

      {/* STAR PINK GUM — ALWAYS BIG, BRIGHT & RIGHT IN THE CENTER! */}
      <GumBlob
        frame={frame}
        position={[Math.sin(t * 4.5) * 0.22, dropOffset + 0.18 + Math.sin(t * 6.5) * 0.28, 0.85]}
        scale={acidMode ? 1.26 : 1.22}
        stretch={acidMode ? Math.abs(Math.sin(t * 10)) * 0.3 : 0.15}
        shieldActive={acidMode}
        speedMultiplier={acidMode ? 1.9 : 1.5}
      />
    </group>
  );
};
