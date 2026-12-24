import React from 'react';
import { GumBlob } from './GumBlob';

interface StomachSceneProps {
  frame: number;
  acidMode: boolean; // false = splash/spin, true = acid fight!
  localProgress: number;
}

export const StomachScene: React.FC<StomachSceneProps> = ({
  frame,
  acidMode,
  localProgress,
}) => {
  const t = frame / 30;
  const wallPulse = 1 + Math.sin(t * 6.0) * 0.055;

  // Splash drop animation at start of stomach scene
  const dropOffset = !acidMode ? Math.max(0, 1 - localProgress * 2.8) * 4.2 : 0;

  return (
    <group>
      {/* Pulsating curved stomach cavern dome */}
      <mesh scale={[wallPulse * 1.15, wallPulse * 1.32, wallPulse]}>
        <sphereGeometry args={[7.2, 32, 32]} />
        <meshStandardMaterial
          color={acidMode ? '#4a1242' : '#5e1448'}
          emissive={acidMode ? '#2f0b2c' : '#3a0a29'}
          emissiveIntensity={0.45}
          roughness={0.55}
          side={1}
        />
      </mesh>

      {/* Organic stomach lining folds (glowing rings hugging cavern) */}
      {Array.from({ length: 8 }, (_, i) => {
        const y = -3.4 + i * 1.15;
        return (
          <mesh
            key={`fold-${i}`}
            position={[0, y, 0]}
            rotation={[Math.PI / 2, 0, t * 0.4 + i]}
            scale={1 + Math.sin(t * 5 + i) * 0.05}
          >
            <torusGeometry args={[5.5 - Math.abs(y) * 0.28, 0.36, 12, 36]} />
            <meshStandardMaterial
              color="#a32968"
              emissive="#691440"
              emissiveIntensity={0.35}
              roughness={0.45}
            />
          </mesh>
        );
      })}

      {/* Churning lime-green/gold stomach acid juice pool at bottom */}
      <group position={[0, -2.55, 0]}>
        <mesh rotation={[-Math.PI / 2, 0, t * 1.6]}>
          <cylinderGeometry args={[6.2, 5.2, 2.2, 32]} />
          <meshStandardMaterial
            color="#88ff00"
            emissive="#4fd100"
            emissiveIntensity={0.65}
            roughness={0.22}
            transparent
            opacity={0.86}
          />
        </mesh>
        {/* Swirling glowing vortex ripples */}
        {[1.2, 2.2, 3.4].map((r, idx) => (
          <mesh
            key={`rip-${idx}`}
            position={[0, 1.14, 0]}
            rotation={[-Math.PI / 2, 0, t * (2.5 - idx * 0.5)]}
            scale={1 + Math.sin(t * 7 + idx) * 0.08}
          >
            <torusGeometry args={[r, 0.08, 8, 36]} />
            <meshBasicMaterial color="#eaff6b" transparent opacity={0.75} />
          </mesh>
        ))}
      </group>

      {/* 28 rising glowing acid bubbles — constantly moving! */}
      {Array.from({ length: 28 }, (_, i) => {
        const angle = i * 2.39996 + t * 0.9;
        const radius = 1.6 + (i % 5) * 0.72;
        const rise = ((t * (1.8 + (i % 4) * 0.4) + i * 0.37) % 1) * 7.2;
        const scale = (0.14 + (i % 4) * 0.07) * (1 + Math.sin(t * 10 + i) * 0.22);
        return (
          <mesh
            key={`bub-${i}`}
            position={[Math.cos(angle) * radius, -2.2 + rise, Math.sin(angle) * radius]}
            scale={scale}
          >
            <sphereGeometry args={[1, 16, 16]} />
            <meshStandardMaterial
              color="#c8ff3b"
              emissive="#7aff00"
              emissiveIntensity={0.8}
              roughness={0.12}
              transparent
              opacity={0.82}
            />
          </mesh>
        );
      })}

      {/* Acid Fight: Little angry green acid orbs attack and BOING right off the gum! */}
      {acidMode &&
        Array.from({ length: 10 }, (_, i) => {
          const angle = (i / 10) * Math.PI * 2 + t * 2.2;
          // Bounce inward then violently outward!
          const cycle = (t * 2.6 + i * 0.19) % 1;
          const dist = cycle < 0.45 ? 3.8 - (cycle / 0.45) * 2.45 : 1.35 + ((cycle - 0.45) / 0.55) * 2.9;
          const x = Math.cos(angle) * dist;
          const y = Math.sin(t * 5 + i) * 0.9 + Math.cos(angle * 2) * 0.4;
          const z = Math.sin(angle) * dist;
          return (
            <group key={`orb-${i}`} position={[x, y, z]} rotation={[t * 4, t * 3, 0]}>
              <mesh>
                <icosahedronGeometry args={[0.32, 0]} />
                <meshStandardMaterial
                  color="#9eff00"
                  emissive="#4dff00"
                  emissiveIntensity={0.95}
                  roughness={0.2}
                />
              </mesh>
            </group>
          );
        })}

      {/* Star Pink Gum bouncing & spinning right in the center! */}
      <GumBlob
        frame={frame}
        position={[
          Math.sin(t * 4.5) * 0.38,
          dropOffset + Math.sin(t * 6.8) * 0.42 - 0.1,
          Math.cos(t * 3.8) * 0.35,
        ]}
        scale={acidMode ? 1.38 : 1.24}
        stretch={acidMode ? Math.abs(Math.sin(t * 10)) * 0.35 : 0.15}
        shieldActive={acidMode}
        speedMultiplier={acidMode ? 1.9 : 1.5}
      />
    </group>
  );
};
