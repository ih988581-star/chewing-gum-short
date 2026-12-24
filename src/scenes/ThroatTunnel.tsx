import React from 'react';
import { GumBlob } from './GumBlob';

interface ThroatTunnelProps {
  frame: number;
  localProgress: number; // 0..1
}

export const ThroatTunnel: React.FC<ThroatTunnelProps> = ({ frame, localProgress }) => {
  const t = frame / 30;
  const ringCount = 26;

  return (
    <group>
      {/* Fast-moving pulsating esophagus rings rushing past camera */}
      {Array.from({ length: ringCount }, (_, i) => {
        const rawZ = ((i * 1.4 + t * 14.5) % (ringCount * 1.4)) - 22;
        const waveX = Math.sin(rawZ * 0.26 + t * 5.0) * 0.85;
        const waveY = Math.cos(rawZ * 0.22 + t * 4.2) * 0.65;
        const pulse = 1 + Math.sin(t * 9.5 + i * 0.7) * 0.12;
        const isBright = i % 2 === 0;

        return (
          <group
            key={i}
            position={[waveX, waveY, rawZ]}
            rotation={[0, 0, t * 0.9 + i * 0.25]}
          >
            <mesh scale={[pulse, pulse, 1]}>
              <torusGeometry args={[2.55, 0.42, 14, 32]} />
              <meshStandardMaterial
                color={isBright ? '#ff5983' : '#d62f62'}
                emissive={isBright ? '#ff1f5a' : '#8a0f3b'}
                emissiveIntensity={isBright ? 0.35 : 0.18}
                roughness={0.32}
                metalness={0.05}
              />
            </mesh>
            {/* Glowing mucus highlight arc */}
            <mesh position={[0, 0, 0.24]} scale={[pulse * 0.93, pulse * 0.93, 1]}>
              <torusGeometry args={[2.42, 0.08, 8, 28]} />
              <meshBasicMaterial color="#ffb3c9" transparent opacity={0.45} />
            </mesh>
          </group>
        );
      })}

      {/* Floating speed bubbles zooming past the camera */}
      {Array.from({ length: 22 }, (_, i) => {
        const angle = i * 2.39996 + t * 1.5;
        const radius = 1.05 + (i % 4) * 0.32;
        const z = ((i * 1.9 + t * 19.0) % 24) - 18;
        return (
          <mesh
            key={`b-${i}`}
            position={[Math.cos(angle) * radius, Math.sin(angle) * radius, z]}
          >
            <sphereGeometry args={[0.12 + (i % 3) * 0.05, 12, 12]} />
            <meshStandardMaterial
              color="#ffe6f0"
              emissive="#ff85b3"
              emissiveIntensity={0.6}
              transparent
              opacity={0.78}
            />
          </mesh>
        );
      })}

      {/* Pink chewing gum tumbling rapidly down the throat */}
      <GumBlob
        frame={frame}
        position={[
          Math.sin(t * 7.5) * 0.45,
          Math.cos(t * 6.5) * 0.42 - localProgress * 0.35,
          -1.8 + Math.sin(t * 4.5) * 0.55,
        ]}
        scale={1.08 + Math.sin(t * 8) * 0.08}
        stretch={0.28}
        speedMultiplier={2.2}
      />
    </group>
  );
};
