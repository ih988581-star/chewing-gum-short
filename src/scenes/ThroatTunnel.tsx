import React from 'react';
import { FPS } from '../data/script';
import { GumBlob } from './GumBlob';

interface ThroatTunnelProps {
  frame: number;
  localProgress: number;
}

export const ThroatTunnel: React.FC<ThroatTunnelProps> = ({ frame, localProgress }) => {
  const t = frame / FPS;
  const ringCount = 16;

  return (
    <group>
      {Array.from({ length: ringCount }, (_, i) => {
        const rawZ = ((i * 2.1 + t * 14.5) % (ringCount * 2.1)) - 22;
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
              <torusGeometry args={[2.55, 0.42, 8, 18]} />
              <meshStandardMaterial
                color={isBright ? '#ff5983' : '#d62f62'}
                emissive={isBright ? '#ff1f5a' : '#8a0f3b'}
                emissiveIntensity={isBright ? 0.38 : 0.2}
                roughness={0.35}
              />
            </mesh>
          </group>
        );
      })}

      {Array.from({ length: 12 }, (_, i) => {
        const angle = i * 2.39996 + t * 1.5;
        const radius = 1.05 + (i % 4) * 0.32;
        const z = ((i * 1.9 + t * 19.0) % 24) - 18;
        return (
          <mesh
            key={`b-${i}`}
            position={[Math.cos(angle) * radius, Math.sin(angle) * radius, z]}
          >
            <sphereGeometry args={[0.12 + (i % 3) * 0.05, 8, 8]} />
            <meshBasicMaterial color="#ffb3d1" />
          </mesh>
        );
      })}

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
