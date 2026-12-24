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
  const wallPulse = 1 + Math.sin(t * 6.0) * 0.055;
  const dropOffset = !acidMode ? Math.max(0, 1 - localProgress * 2.8) * 4.2 : 0;

  return (
    <group>
      <mesh scale={[wallPulse * 1.15, wallPulse * 1.32, wallPulse]}>
        <sphereGeometry args={[7.2, 16, 16]} />
        <meshBasicMaterial color={acidMode ? '#44113d' : '#561342'} side={1} />
      </mesh>

      {Array.from({ length: 6 }, (_, i) => {
        const y = -3.0 + i * 1.25;
        return (
          <mesh
            key={`fold-${i}`}
            position={[0, y, 0]}
            rotation={[Math.PI / 2, 0, t * 0.4 + i]}
            scale={1 + Math.sin(t * 5 + i) * 0.05}
          >
            <torusGeometry args={[5.4 - Math.abs(y) * 0.25, 0.34, 8, 20]} />
            <meshStandardMaterial color="#a32968" emissive="#691440" emissiveIntensity={0.35} roughness={0.48} />
          </mesh>
        );
      })}

      <group position={[0, -2.55, 0]}>
        <mesh rotation={[-Math.PI / 2, 0, t * 1.6]}>
          <cylinderGeometry args={[6.2, 5.2, 2.2, 18]} />
          <meshBasicMaterial color="#78eb00" />
        </mesh>
        {[1.3, 2.5, 3.6].map((r, idx) => (
          <mesh
            key={`rip-${idx}`}
            position={[0, 1.14, 0]}
            rotation={[-Math.PI / 2, 0, t * (2.5 - idx * 0.5)]}
            scale={1 + Math.sin(t * 7 + idx) * 0.08}
          >
            <torusGeometry args={[r, 0.09, 6, 20]} />
            <meshBasicMaterial color="#eaff6b" />
          </mesh>
        ))}
      </group>

      {Array.from({ length: 14 }, (_, i) => {
        const angle = i * 2.39996 + t * 0.9;
        const radius = 1.6 + (i % 5) * 0.72;
        const rise = ((t * (1.8 + (i % 4) * 0.4) + i * 0.37) % 1) * 7.2;
        const scale = (0.16 + (i % 4) * 0.07) * (1 + Math.sin(t * 10 + i) * 0.22);
        return (
          <mesh
            key={`bub-${i}`}
            position={[Math.cos(angle) * radius, -2.2 + rise, Math.sin(angle) * radius]}
            scale={scale}
          >
            <sphereGeometry args={[1, 8, 8]} />
            <meshBasicMaterial color="#c8ff3b" />
          </mesh>
        );
      })}

      {acidMode &&
        Array.from({ length: 8 }, (_, i) => {
          const angle = (i / 8) * Math.PI * 2 + t * 2.2;
          const cycle = (t * 2.6 + i * 0.19) % 1;
          const dist =
            cycle < 0.45 ? 3.8 - (cycle / 0.45) * 2.45 : 1.35 + ((cycle - 0.45) / 0.55) * 2.9;
          const x = Math.cos(angle) * dist;
          const y = Math.sin(t * 5 + i) * 0.9 + Math.cos(angle * 2) * 0.4;
          const z = Math.sin(angle) * dist;
          return (
            <group key={`orb-${i}`} position={[x, y, z]} rotation={[t * 4, t * 3, 0]}>
              <mesh>
                <icosahedronGeometry args={[0.32, 0]} />
                <meshBasicMaterial color="#9eff00" />
              </mesh>
            </group>
          );
        })}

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
