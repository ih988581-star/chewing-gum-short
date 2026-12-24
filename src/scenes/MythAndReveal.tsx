import React from 'react';
import { FPS } from '../data/script';
import { GumBlob } from './GumBlob';

interface MythAndRevealProps {
  frame: number;
  phase: 'myth' | 'reveal';
  localProgress: number;
}

export const MythAndReveal: React.FC<MythAndRevealProps> = ({
  frame,
  phase,
  localProgress,
}) => {
  const t = frame / FPS;

  if (phase === 'myth') {
    return (
      <group>
        <mesh rotation={[0, 0, t * 2.2]}>
          <torusGeometry args={[2.9, 0.22, 8, 28]} />
          <meshBasicMaterial color="#ff2a4d" />
        </mesh>
        <mesh rotation={[Math.PI / 5, t * 1.4, -t * 2.8]}>
          <torusGeometry args={[3.5, 0.14, 8, 28]} />
          <meshBasicMaterial color="#ffe600" />
        </mesh>

        <group position={[0, 0, -0.5]}>
          <mesh rotation={[0, 0, -t * 9.5]}>
            <boxGeometry args={[0.18, 2.35, 0.18]} />
            <meshBasicMaterial color="#ffe600" />
          </mesh>
          <mesh rotation={[0, 0, -t * 2.8]}>
            <boxGeometry args={[0.24, 1.55, 0.2]} />
            <meshBasicMaterial color="#ffffff" />
          </mesh>
        </group>

        {Array.from({ length: 10 }, (_, i) => {
          const angle = (i / 10) * Math.PI * 2 + t * 2.4;
          const r = 3.9 + Math.sin(t * 5 + i) * 0.45;
          return (
            <mesh
              key={`warn-${i}`}
              position={[Math.cos(angle) * r, Math.sin(angle) * r, Math.sin(t * 3 + i) * 1.2]}
              rotation={[t * 4 + i, t * 3, 0]}
            >
              <octahedronGeometry args={[0.28, 0]} />
              <meshBasicMaterial color={i % 2 === 0 ? '#ff2a4d' : '#ffe600'} />
            </mesh>
          );
        })}

        <GumBlob
          frame={frame}
          position={[0, Math.sin(t * 6) * 0.2, 0.35]}
          scale={1.32 + Math.sin(t * 14) * 0.06}
          speedMultiplier={0.75}
        />
      </group>
    );
  }

  const burst = Math.min(1, localProgress * 3.0);
  const colors = ['#00ff88', '#ffe600', '#ff4fa3', '#00d9ff', '#ffffff'];

  return (
    <group>
      {Array.from({ length: 12 }, (_, i) => {
        const rawZ = ((i * 2.3 + t * 15.0) % (12 * 2.3)) - 22;
        return (
          <mesh
            key={`exit-${i}`}
            position={[Math.sin(rawZ * 0.24 + t * 3) * 0.55, Math.cos(rawZ * 0.24 + t * 2.5) * 0.45, rawZ]}
            rotation={[0, 0, t * 1.3 + i * 0.3]}
          >
            <torusGeometry args={[2.8, 0.28, 8, 22]} />
            <meshBasicMaterial color={i % 2 === 0 ? '#00e676' : '#00c4ff'} />
          </mesh>
        );
      })}

      <mesh position={[0, 0, -14]}>
        <circleGeometry args={[3.4, 20]} />
        <meshBasicMaterial color="#fff9c4" />
      </mesh>

      {Array.from({ length: 20 }, (_, i) => {
        const a1 = i * 2.39996;
        const a2 = ((i % 9) / 9) * Math.PI - Math.PI / 2;
        const dist = 0.8 + burst * (3.2 + (i % 5) * 0.9);
        const x = Math.cos(a1) * Math.cos(a2) * dist;
        const y = Math.sin(a2) * dist + Math.sin(t * 6 + i) * 0.25;
        const z = Math.sin(a1) * Math.cos(a2) * dist * 0.65;
        return (
          <mesh
            key={`conf-${i}`}
            position={[x, y, z]}
            rotation={[t * 6 + i, t * 5 + i * 0.7, t * 4]}
            scale={1 - localProgress * 0.45}
          >
            <boxGeometry args={[0.26, 0.14, 0.08]} />
            <meshBasicMaterial color={colors[i % colors.length]} />
          </mesh>
        );
      })}

      <GumBlob
        frame={frame}
        position={[
          Math.sin(t * 5.2) * 0.45,
          Math.cos(t * 4.8) * 0.38,
          -0.6 - localProgress * 2.6,
        ]}
        scale={1.18}
        speedMultiplier={2.0}
      />
    </group>
  );
};
